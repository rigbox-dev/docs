import { Transform } from 'node:stream';

export const MAX_UPLOAD_BYTES = 1024 * 1024;
export const MAX_HTML_BYTES = 16 * 1024 * 1024;

export function byteLimit(maximum) {
  let used = 0;
  return new Transform({ transform(bytes, _encoding, done) {
    used += bytes.length;
    done(used > maximum ? new Error('Local prototype byte budget exceeded') : null, bytes);
  } });
}
