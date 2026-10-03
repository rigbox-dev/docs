import { writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import https from 'node:https';
import { Readable } from 'node:stream';
import { readHead } from './head.mjs';

const url = 'https://docs.rigbox.dev/introduction';
const response = await new Promise((resolve, reject) => {
  const outgoing = https.get(url, { agent: new https.Agent({ keepAlive: false, proxyEnv: {} }),
    signal: AbortSignal.timeout(15_000), headers: {
      'user-agent': 'Rigbox-readonly-docs-head-review', accept: 'text/html', 'accept-encoding': 'identity'
    } }, resolve);
  outgoing.once('error', reject);
});
if (response.statusCode !== 200 || response.headers['content-encoding'] && response.headers['content-encoding'] !== 'identity') {
  response.destroy(); throw new Error('Public documentation fetch did not return supported200HTML');
}
const reader = Readable.toWeb(response).getReader();
const result = await readHead(reader);
await reader.cancel();
const record = { url, recorded_at: new Date().toISOString(), status: response.statusCode,
  content_type: response.headers['content-type'],
  content_security_policy: response.headers['content-security-policy'],
  head_bytes: result.head.length, head_sha256: createHash('sha256').update(result.head).digest('hex'),
  viewport_byte_offset: result.insertionOffset,
  request_credentials: 'none; fixed public GET; redirects rejected' };
if (!record.content_security_policy) throw new Error('Public documentation CSP is missing');
await writeFile(new URL('./public-observation.json', import.meta.url), JSON.stringify(record, null, 2) + '\n');
await writeFile(new URL('./test/public-head.html.txt', import.meta.url), result.head);
console.log(JSON.stringify(record, null, 2));
