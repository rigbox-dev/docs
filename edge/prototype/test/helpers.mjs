import http from 'node:http';
import { once } from 'node:events';
import { createProxy, listenLoopback } from '../proxy.mjs';
import { VIEWPORT } from '../head.mjs';
import { observation } from '../policy.mjs';

export function html(head = '', body = '<input style="font-size:14px">') {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="${VIEWPORT}">${head}</head><body>${body}</body></html>`;
}

export const documentHeaders = { 'content-type': 'text/html; charset=utf-8', 'content-security-policy': observation.content_security_policy };

export function readerFor(buffer, size = 17) {
  let offset = 0;
  return { async read() {
    if (offset === buffer.length) return { done: true };
    const value = buffer.subarray(offset, offset + size); offset += value.length;
    return { done: false, value };
  } };
}

export async function fixture(test, handler, options = {}) {
  const upstream = http.createServer(handler);
  const address = await listenLoopback(upstream, 0);
  const proxy = createProxy(`http://127.0.0.1:${address.port}/`, options);
  const local = await listenLoopback(proxy, 0);
  test.after(async () => {
    const closed = [upstream, proxy].map(server => once(server, 'close'));
    upstream.closeAllConnections(); proxy.closeAllConnections(); upstream.close(); proxy.close();
    await Promise.all(closed);
  });
  return { upstream, proxy, url: `http://127.0.0.1:${local.port}` };
}

export function request(url, { headers = { accept: 'text/html' }, method = 'GET', body } = {}) {
  return new Promise((resolve, reject) => {
    const outgoing = http.request(url, { headers, method }, response => {
      const chunks = [];
      response.on('data', chunk => chunks.push(chunk));
      response.once('error', reject);
      response.once('end', () => resolve({ status: response.statusCode, headers: response.headers, body: Buffer.concat(chunks) }));
    });
    outgoing.once('error', reject); outgoing.end(body);
  });
}
