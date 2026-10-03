import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { gzipSync } from 'node:zlib';
import { once } from 'node:events';
import { insertion } from '../assets.mjs';
import { createProxy, listenLoopback } from '../proxy.mjs';
import { checkPolicy } from '../policy.mjs';
import { readHead, insertGuard } from '../head.mjs';
import { MAX_UPLOAD_BYTES, MAX_HTML_BYTES } from '../limits.mjs';
import { fixture, request, html, readerFor, documentHeaders } from './helpers.mjs';

test('real HTTP HTML inserts exact guard and preserves CSP/body while invalidating old validators', async t => {
  const original = Buffer.from(html('<script>globalThis.booted=true;</script>', 'é<input>'));
  const f = await fixture(t, (_req, res) => { res.writeHead(200, { ...documentHeaders, etag: 'old', 'content-length': original.length, 'content-md5': 'old', vary: 'RSC, Accept-Encoding',
    'cdn-cache-control': 'max-age=31536000', 'cloudflare-cdn-cache-control': 'max-age=31536000', 'surrogate-control': 'max-age=31536000', age: '999', expires: 'Sat, 02 Oct 2027 00:00:00 GMT' }); res.end(original); });
  const result = await request(f.url);
  const prefix = await readHead(readerFor(original));
  assert.deepEqual(result.body, Buffer.concat([insertGuard(prefix.head, prefix.insertionOffset, insertion), original.subarray(prefix.head.length)]));
  assert.equal(result.headers['content-security-policy'], documentHeaders['content-security-policy']);
  assert.equal(result.headers['cache-control'], 'no-store'); assert.equal(result.headers.vary, 'RSC, Accept-Encoding');
  for (const key of ['etag', 'content-length', 'content-md5', 'cdn-cache-control', 'cloudflare-cdn-cache-control', 'surrogate-control', 'age', 'expires']) assert.equal(result.headers[key], undefined);
});

test('compressed HTML is decoded once and retains all original document bytes outside insertion', async t => {
  const original = Buffer.from(html('', '日本語<input>'));
  const compressed = gzipSync(original);
  const f = await fixture(t, (_req, res) => { res.writeHead(200, { ...documentHeaders, 'content-encoding': 'gzip', 'content-length': compressed.length }); res.end(compressed); });
  const result = await request(f.url);
  const at = result.body.indexOf(insertion);
  assert.deepEqual(Buffer.concat([result.body.subarray(0, at), result.body.subarray(at + insertion.length)]), original);
  assert.equal(result.headers['content-encoding'], undefined);
});

test('unreviewed/missing/multiple CSP, incompatible charset and partial HTML fail closed', async t => {
  const f = await fixture(t, (req, res) => {
    const headers = { ...documentHeaders };
    if (req.url === '/missing') delete headers['content-security-policy'];
    if (req.url === '/changed') headers['content-security-policy'] += ' script-src none;';
    if (req.url === '/multiple') headers['content-security-policy'] = [headers['content-security-policy'], "script-src 'none'"];
    if (req.url === '/charset') headers['content-type'] = 'text/html;charset=utf-16';
    if (req.url === '/hop-policy') headers.connection = 'content-security-policy';
    if (req.url === '/hop-type') headers.connection = 'content-type';
    res.writeHead(req.url === '/partial' ? 206 : 200, headers); res.end(html());
  });
  for (const path of ['/missing', '/changed', '/multiple', '/charset', '/partial', '/hop-policy', '/hop-type']) {
    const result = await request(f.url + path); assert.equal(result.status, 502); assert.ok(!result.body.includes(insertion));
  }
});

test('API, RSC and compressed static traffic retain status, headers and wire bytes', async t => {
  const binary = gzipSync(Buffer.from('binary-static\0payload'));
  let received;
  const f = await fixture(t, async (req, res) => {
    const chunks = []; for await (const chunk of req) chunks.push(chunk);
    received = { method: req.method, body: Buffer.concat(chunks), authorization: req.headers.authorization };
    res.writeHead(201, { 'content-type': req.headers.rsc ? 'text/x-component' : 'application/octet-stream', etag: 'keep', 'content-encoding': 'gzip', 'content-length': binary.length, 'content-security-policy': "script-src 'none'" }); res.end(binary);
  });
  for (const headers of [{ rsc: '1', accept: 'text/html' }, { accept: '*/*', authorization: 'Bearer nonsecret-fixture' }]) {
    const result = await request(f.url + '/api/request', { method: headers.rsc ? 'GET' : 'POST', headers, body: headers.rsc ? undefined : 'opaque-fixture-body' });
    assert.equal(result.status, 201); assert.deepEqual(result.body, binary); assert.equal(result.headers.etag, 'keep');
    assert.equal(result.headers['content-encoding'], 'gzip');
  }
  assert.equal(received.method, 'POST'); assert.equal(received.body.toString(), 'opaque-fixture-body');
  assert.equal(received.authorization, 'Bearer nonsecret-fixture');
});

test('RSC markers and POST cannot bypass document validation when upstream returns HTML', async t => {
  const f = await fixture(t, (_req, res) => {
    res.writeHead(200, documentHeaders); res.end(html('<script>unprotected_bootstrap()</script>'));
  });
  for (const options of [{ headers: { rsc: '1' } }, { headers: { rsc: '0' } }, { method: 'POST' }]) {
    const result = await request(f.url, options);
    assert.equal(result.status, 502); assert.ok(!result.body.includes('unprotected_bootstrap'));
  }
});

test('document conditionals/ranges cannot return an old unguarded cache entry; HEAD validators match transformed GET', async t => {
  let received;
  const f = await fixture(t, (req, res) => {
    received = req.headers;
    res.writeHead(req.url === '/bad304' ? 304 : 200, { ...documentHeaders, etag: 'old', 'content-length': Buffer.byteLength(html()) });
    res.end(req.method === 'HEAD' || req.url === '/bad304' ? undefined : html());
  });
  const result = await request(f.url, { headers: { accept: 'text/html', 'if-none-match': 'old', range: 'bytes=0-0' } });
  assert.equal(result.status, 200); assert.equal(received['if-none-match'], undefined); assert.equal(received.range, undefined);
  assert.equal(received['cache-control'], 'no-cache');
  assert.equal((await request(f.url + '/bad304')).status, 502);
  const head = await request(f.url, { method: 'HEAD' });
  assert.equal(head.headers.etag, undefined); assert.equal(head.headers['content-length'], undefined);
  assert.equal(head.headers['cache-control'], 'no-store'); assert.equal(head.body.length, 0);
});

test('missing navigation hints cannot revalidate an old HTML cache entry through a typeless304', async t => {
  let received;
  const f = await fixture(t, (req, res) => { received = req.headers; res.writeHead(304, { etag: 'old-unguarded' }); res.end(); });
  for (const method of ['GET', 'HEAD']) {
    const result = await request(f.url, { method, headers: { 'if-none-match': 'old', 'if-modified-since': 'yesterday', range: 'bytes=0-1' } });
    assert.equal(result.status, 502); assert.equal(received['if-none-match'], undefined);
    assert.equal(received['if-modified-since'], undefined); assert.equal(received.range, undefined);
  }
});

test('malformed and stalled heads never release bootstrap or app bytes', async t => {
  const f = await fixture(t, (req, res) => {
    res.writeHead(200, documentHeaders);
    if (req.url === '/stalled') res.write('<!doctype html><html><head>');
    else res.end('<!doctype html><html><head><script>unprotected_bootstrap()</script></head>');
  }, { headTimeoutMs: 40 });
  for (const path of ['/stalled', '/malformed']) {
    const result = await request(f.url + path); assert.equal(result.status, 502); assert.ok(!result.body.includes('unprotected_bootstrap'));
  }
});

test('client disconnect cancels upstream and uncertain requests are not retried', async t => {
  let calls = 0;
  let closed;
  const closure = new Promise(resolve => { closed = resolve; });
  const f = await fixture(t, (req, res) => {
    calls++;
    if (req.url === '/uncertain') { req.socket.destroy(); return; }
    res.writeHead(200, documentHeaders); res.write(html('', ''));
    const interval = setInterval(() => res.write('x'.repeat(8192)), 10);
    res.on('close', () => { clearInterval(interval); closed(); });
  });
  const client = http.get(f.url, { headers: { accept: 'text/html' } });
  client.on('error', () => {});
  const [response] = await once(client, 'response');
  response.once('data', () => response.destroy());
  await Promise.race([closure, new Promise((_, reject) => setTimeout(() => reject(new Error('Upstream was not canceled')), 1000))]);
  assert.equal((await request(f.url + '/uncertain')).status, 502); assert.equal(calls, 2);
});

test('a static/RSC upstream abort closes only that response and keeps the proxy alive', async t => {
  let calls = 0;
  const f = await fixture(t, (req, res) => {
    calls++;
    res.writeHead(200, { 'content-type': 'text/x-component' });
    if (req.url === '/abort') {
      res.write('partial'); setTimeout(() => res.destroy(), 10);
    } else res.end('healthy');
  });
  const client = http.get(f.url + '/abort', { headers: { rsc: '1' } });
  client.on('error', () => {});
  const [response] = await once(client, 'response');
  response.resume();
  await assert.rejects(once(response, 'end'));
  const after = await request(f.url + '/healthy', { headers: { rsc: '1' } });
  assert.equal(after.status, 200); assert.equal(after.body.toString(), 'healthy'); assert.equal(calls, 2);
});

test('listener and upstream stay fixed; cross-origin authority cannot turn prototype into a public proxy', async t => {
  let calls = 0;
  const f = await fixture(t, (_req, res) => { calls++; res.writeHead(200, documentHeaders); res.end(html()); });
  assert.equal(f.proxy.address().address, '127.0.0.1');
  for (const headers of [{ host: 'evil.example' }, { host: 'localhost:1' }, { origin: 'https://evil.example' }, { 'sec-fetch-site': 'cross-site' }]) {
    assert.equal((await request(f.url, { headers })).status, 502);
  }
  assert.equal(calls, 0);
  for (const target of ['http://localhost:3000/', 'http://127.0.0.1:3000/base', 'http://192.168.1.1/', 'https://evil.example/']) assert.throws(() => createProxy(target));
  assert.throws(() => createProxy('https://docs.rigbox.dev/', { preview: true }));
  assert.throws(() => createProxy('https://docs.rigbox.dev/', { extra: Buffer.from('diagnostic') }));
  assert.throws(() => checkPolicy({ 'content-security-policy': "script-src 'none'" }, true));
});

test('absolute-form and scheme-relative targets are rejected; normalization cannot replace upstream', async t => {
  let calls = 0;
  const f = await fixture(t, (_req, res) => { calls++; res.writeHead(200, documentHeaders); res.end(html()); });
  const address = new URL(f.url);
  for (const path of ['http://evil.example/', '//evil.example/', '/\\evil.example/', 'https://evil.example/']) {
    const result = await new Promise((resolve, reject) => {
      const req = http.request({ hostname: address.hostname, port: address.port, path }, res => {
        res.resume(); res.on('end', () => resolve(res.statusCode));
      });
      req.on('error', reject); req.end();
    });
    assert.equal(result, 502);
  }
  assert.equal(calls, 0);
  assert.equal((await request(f.url + '/%2f%2fevil.example/')).status, 200);
  assert.equal(calls, 1);
});

test('redirects are never followed or exposed as a route around the guarded local origin', async t => {
  let calls = 0;
  const f = await fixture(t, (_req, res) => {
    calls++; res.writeHead(302, { location: 'https://evil.example/', 'content-type': 'application/json' }); res.end('{}');
  });
  assert.equal((await request(f.url)).status, 502); assert.equal(calls, 1);
});

test('connection-nominated headers and proxy credentials are stripped in both directions', async t => {
  let received;
  const f = await fixture(t, (req, res) => {
    received = req.headers;
    res.writeHead(200, { 'content-type': 'application/octet-stream', connection: 'x-local-secret',
      'x-local-secret': 'remove', 'x-end-to-end': 'retain' }); res.end('opaque');
  });
  const result = await request(f.url, { headers: { connection: 'X-Hop, Host', 'x-hop': 'remove',
    'proxy-authorization': 'Bearer nonsecret-fixture', 'x-end-to-end': 'retain' } });
  assert.equal(received['x-hop'], undefined); assert.equal(received['proxy-authorization'], undefined);
  assert.equal(received['x-end-to-end'], 'retain'); assert.equal(received.host, f.upstream.address().address + ':' + f.upstream.address().port);
  assert.equal(result.headers['x-local-secret'], undefined); assert.equal(result.headers['x-end-to-end'], 'retain');
  assert.equal(result.body.toString(), 'opaque');
});

test('declared uploads fail before delivery and decoded HTML bodies have a byte ceiling', async t => {
  let calls = 0;
  const f = await fixture(t, (_req, res) => {
    calls++; res.writeHead(200, { ...documentHeaders, 'content-encoding': 'gzip' });
    res.end(gzipSync(Buffer.from(html('', 'x'.repeat(MAX_HTML_BYTES)))));
  });
  const blocked = await request(f.url, { method: 'POST', headers: { 'content-length': String(MAX_UPLOAD_BYTES + 1) } });
  assert.equal(blocked.status, 502); assert.equal(calls, 0);
  await assert.rejects(request(f.url)); assert.equal(calls, 1);
});

test('global proxy discovery cannot replace the explicitly direct upstream agent', async t => {
  const original = http.globalAgent;
  const poisoned = new http.Agent();
  poisoned.addRequest = () => { throw new Error('Global/environment proxy agent was used'); };
  t.after(() => { http.globalAgent = original; poisoned.destroy(); });
  const f = await fixture(t, (_req, res) => { res.writeHead(200, documentHeaders); res.end(html()); });
  http.globalAgent = poisoned;
  const result = await new Promise((resolve, reject) => {
    const req = http.request(f.url, { agent: original }, res => {
      res.resume(); res.on('end', () => resolve(res.statusCode));
    });
    req.on('error', reject); req.end();
  });
  assert.equal(result, 200);
});
