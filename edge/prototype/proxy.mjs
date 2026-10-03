import http from 'node:http';
import https from 'node:https';
import { Readable } from 'node:stream';
import { createGunzip, createBrotliDecompress } from 'node:zlib';
import { once } from 'node:events';
import { insertion } from './assets.mjs';
import { readHead, insertGuard } from './head.mjs';
import { checkPolicy, checkHtmlEncoding, potentialDocumentRequest, forwardHeaders, documentHeaders } from './policy.mjs';
import { endToEndHeaders } from './headers.mjs';
import { byteLimit, MAX_UPLOAD_BYTES, MAX_HTML_BYTES } from './limits.mjs';

// Explicit agents bypass global/environment proxy discovery, including startup flags.
const directHttp = new http.Agent({ keepAlive: false, proxyEnv: {} });
const directHttps = new https.Agent({ keepAlive: false, proxyEnv: {} });

function validateTarget(value, preview) {
  const target = new URL(value);
  const local = target.protocol === 'http:' && target.hostname === '127.0.0.1';
  if (target.username || target.password || target.pathname !== '/' || target.search || target.hash ||
      !(local || target.href === 'https://docs.rigbox.dev/')) throw new Error('Unsupported fixed upstream');
  if (preview && !local) throw new Error('Preview mode requires a literal loopback upstream');
  return { target, local };
}

function checkRequest(request, response, local) {
  if (Number(request.headers['content-length'] ?? 0) > MAX_UPLOAD_BYTES) throw new Error('Local prototype upload too large');
  const authority = request.headers.host;
  if (![ `localhost:${response.socket.localPort}`, `127.0.0.1:${response.socket.localPort}` ].includes(authority) ||
      !request.url.startsWith('/') || request.url.startsWith('//') || request.url.includes('\\')) {
    throw new Error('Untrusted local authority or request target');
  }
  if (request.headers.origin && request.headers.origin !== `http://${authority}` ||
      request.headers['sec-fetch-site'] === 'cross-site') throw new Error('Cross-origin local request refused');
  if (!local && (!['GET', 'HEAD'].includes(request.method) || request.headers.authorization || request.headers.cookie)) {
    throw new Error('Public observation mode is credential-free and read-only');
  }
  response.on('close', () => request.upstreamRequest?.destroy());
}

function upstreamResponse(request, target) {
  const url = new URL(request.url, target);
  if (url.origin !== target.origin) throw new Error('Request escaped fixed upstream');
  const transport = target.protocol === 'https:' ? https : http;
  return new Promise((resolve, reject) => {
    const outgoing = transport.request(url, { method: request.method, headers: forwardHeaders(request, target),
      agent: target.protocol === 'https:' ? directHttps : directHttp }, resolve);
    request.upstreamRequest = outgoing;
    outgoing.once('error', reject);
    outgoing.setTimeout(15_000, () => outgoing.destroy(new Error('Upstream idle deadline')));
    const upload = byteLimit(MAX_UPLOAD_BYTES);
    request.once('error', error => outgoing.destroy(error));
    upload.once('error', error => { request.unpipe(upload); outgoing.destroy(error); });
    request.pipe(upload).pipe(outgoing);
  });
}

function htmlStream(upstream) {
  const encoding = upstream.headers['content-encoding'];
  if (!encoding || encoding === 'identity') return upstream;
  const decoder = encoding === 'gzip' ? createGunzip() : encoding === 'br' ? createBrotliDecompress() : null;
  if (!decoder) throw new Error('Unsupported HTML content encoding');
  upstream.on('error', error => decoder.destroy(error));
  decoder.on('close', () => { if (!upstream.complete) upstream.destroy(); });
  return upstream.pipe(decoder);
}

async function write(response, bytes) {
  if (bytes.length && !response.write(bytes)) await new Promise((resolve, reject) => {
    const clean = () => { response.off('drain', drained); response.off('close', closed); response.off('error', failed); };
    const drained = () => { clean(); resolve(); };
    const closed = () => { clean(); reject(new Error('Client disconnected')); };
    const failed = error => { clean(); reject(error); };
    response.once('drain', drained); response.once('close', closed); response.once('error', failed);
  });
}

async function guardedDocument(upstream, response, preview, extra, headTimeoutMs) {
  checkPolicy(upstream.headers, preview);
  checkHtmlEncoding(upstream.headers);
  const decoded = htmlStream(upstream);
  const stream = byteLimit(MAX_HTML_BYTES);
  decoded.once('error', error => stream.destroy(error));
  stream.once('close', () => { if (!decoded.readableEnded) decoded.destroy(); });
  decoded.pipe(stream);
  const reader = Readable.toWeb(stream).getReader();
  const deadline = setTimeout(() => stream.destroy(new Error('Document head deadline')), headTimeoutMs);
  let prefix;
  try { prefix = await readHead(reader); } finally { clearTimeout(deadline); }
  response.writeHead(upstream.statusCode, documentHeaders(upstream.headers));
  await write(response, insertGuard(prefix.head, prefix.insertionOffset, Buffer.concat([insertion, extra])));
  await write(response, prefix.tail);
  for (;;) {
    const chunk = await reader.read();
    if (chunk.done) break;
    await write(response, chunk.value);
  }
  response.end();
}

export function createProxy(value, { preview = false, extra = Buffer.alloc(0), diagnostic, headTimeoutMs = 5_000 } = {}) {
  const { target, local } = validateTarget(value, preview);
  if (!Number.isInteger(headTimeoutMs) || headTimeoutMs < 1 || headTimeoutMs > 5_000) throw new Error('Invalid head deadline');
  if ((extra.length || diagnostic) && !preview) throw new Error('Diagnostics require loopback preview mode');
  return http.createServer(async (request, response) => {
    try {
      checkRequest(request, response, local);
      if (diagnostic && await diagnostic(request, response)) return;
      const upstream = await upstreamResponse(request, target);
      if (upstream.statusCode >= 300 && upstream.statusCode < 400 && upstream.statusCode !== 304) {
        throw new Error('Upstream redirects are unsupported by this local prototype');
      }
      const html = /^text\/html(?:;|$)/i.test(upstream.headers['content-type'] ?? '');
      if (html && (request.headers.rsc !== undefined || !['GET', 'HEAD'].includes(request.method))) {
        throw new Error('Unexpected HTML on a non-document protocol');
      }
      if (potentialDocumentRequest(request) && upstream.statusCode === 304) throw new Error('Unvalidated document cache response');
      if (request.method === 'GET' && html && request.headers.rsc === undefined) {
        if (upstream.statusCode !== 200) throw new Error('Unvalidated HTML status');
        await guardedDocument(upstream, response, preview, extra, headTimeoutMs);
      } else if (request.method === 'HEAD' && html && request.headers.rsc === undefined) {
        checkPolicy(upstream.headers, preview);
        checkHtmlEncoding(upstream.headers);
        response.writeHead(upstream.statusCode, documentHeaders(upstream.headers));
        upstream.resume();
        response.end();
      } else {
        upstream.once('error', () => response.destroy());
        response.writeHead(upstream.statusCode, endToEndHeaders(upstream.headers));
        upstream.pipe(response);
      }
    } catch (error) {
      request.upstreamRequest?.destroy();
      if (response.headersSent) response.destroy();
      else {
        response.once('finish', () => { if (!request.complete) request.destroy(); });
        response.writeHead(502, { 'content-type': 'text/plain', 'cache-control': 'no-store', connection: 'close' });
        response.end('Documentation guard contract rejected this response.\n');
      }
    }
  });
}

export async function listenLoopback(server, port = 3001) {
  server.listen(port, '127.0.0.1');
  await once(server, 'listening');
  return server.address();
}
