import { readFileSync } from 'node:fs';
import { endToEndHeaders } from './headers.mjs';

export const observation = JSON.parse(readFileSync(new URL('./public-observation.json', import.meta.url)));

export function checkPolicy(headers, preview = false) {
  const actual = headers['content-security-policy'];
  const filtered = endToEndHeaders(headers);
  if (filtered['content-security-policy'] !== actual || filtered['content-type'] !== headers['content-type']) {
    throw new Error('Document policy/type cannot be nominated as hop headers');
  }
  if (preview && actual === undefined) return;
  // This is an exact reviewed policy contract, not an incomplete CSP interpreter.
  // Any provider change must be reviewed rather than broadened automatically.
  if (actual !== observation.content_security_policy) throw new Error('Unreviewed or incompatible upstream CSP');
}

export function checkHtmlEncoding(headers) {
  const contentType = headers['content-type'] ?? '';
  if (!/^text\/html(?:\s*;\s*charset\s*=\s*["']?utf-8["']?)?\s*$/i.test(contentType)) {
    throw new Error('Document is not supported UTF-8 HTML');
  }
}

export function potentialDocumentRequest(request) {
  // The response type is not known yet; missing/spoofed navigation hints cannot
  // permit an old, unguarded 304 cache entry. This prototype favors refetching.
  return ['GET', 'HEAD'].includes(request.method) && request.headers.rsc === undefined;
}

export function forwardHeaders(request, upstream) {
  const headers = { ...endToEndHeaders(request.headers), host: upstream.host };
  if (potentialDocumentRequest(request)) {
    for (const name of ['if-none-match', 'if-modified-since', 'if-match', 'if-unmodified-since', 'if-range', 'range']) delete headers[name];
    headers['cache-control'] = 'no-cache';
  }
  return headers;
}

export function documentHeaders(original) {
  const headers = { ...endToEndHeaders(original), 'cache-control': 'no-store' };
  for (const name of ['content-length', 'content-encoding', 'etag', 'last-modified', 'content-md5', 'digest', 'content-digest', 'repr-digest', 'accept-ranges', 'transfer-encoding',
    'cdn-cache-control', 'cloudflare-cdn-cache-control', 'surrogate-control', 'age', 'expires']) delete headers[name];
  return headers;
}
