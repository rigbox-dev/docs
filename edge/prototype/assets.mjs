import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const directory = new URL('./assets/', import.meta.url);
export const source = JSON.parse(readFileSync(new URL('source.json', directory)));

function verifiedAsset(name, closingTag) {
  const record = source.files.find(file => file.asset === name);
  const bytes = readFileSync(new URL(name, directory));
  if (createHash('sha256').update(bytes).digest('hex') !== record?.sha256) {
    throw new Error('Shared guard source hash changed');
  }
  if (bytes.toString('utf8').toLowerCase().includes(closingTag)) {
    throw new Error('Shared guard contains an HTML closing delimiter');
  }
  return bytes;
}

export const guard = verifiedAsset('touch-forms.js.txt', '</script');
export const css = verifiedAsset('forms.css.txt', '</style');
export const version = createHash('sha256').update(guard).update(css).digest('hex');
export const insertion = Buffer.concat([
  Buffer.from(`<script data-rigbox-touch-forms="${version}">`), guard,
  Buffer.from(`</script><style data-rigbox-touch-forms="${version}">`), css,
  Buffer.from('</style>'),
]);
