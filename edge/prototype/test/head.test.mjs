import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { readHead, insertGuard, VIEWPORT, MAX_HEAD_BYTES } from '../head.mjs';
import { insertion } from '../assets.mjs';
import { html, readerFor } from './helpers.mjs';

test('public hosted head supports the exact insertion before bootstrap', async () => {
  const bytes = await readFile(new URL('./public-head.html.txt', import.meta.url));
  const head = await readHead(readerFor(bytes, 13));
  const guarded = insertGuard(head.head, head.insertionOffset, insertion);
  assert.deepEqual(Buffer.concat([guarded.subarray(0, head.insertionOffset), guarded.subarray(head.insertionOffset + insertion.length)]), bytes);
  assert.equal(guarded.indexOf(insertion), head.insertionOffset);
  assert.ok(guarded.indexOf(Buffer.from('<script src=')) > head.insertionOffset + insertion.length);
});

test('UTF-8, BOM and fake tags in comments retain source bytes at arbitrary chunk boundaries', async () => {
  const bytes = Buffer.from('\ufeff' + html('<!--é <meta name="viewport">--><script>const x="</head>";</script>', '日本語'));
  const result = await readHead(readerFor(bytes, 1));
  const modified = insertGuard(result.head, result.insertionOffset, insertion);
  const original = Buffer.concat([modified.subarray(0, result.insertionOffset), modified.subarray(result.insertionOffset + insertion.length), result.tail]);
  assert.deepEqual(original, bytes.subarray(0, original.length));
});

test('missing, duplicate, late and restricted viewports fail before releasing a head', async () => {
  const viewport = `<meta name="viewport" content="${VIEWPORT}">`;
  const cases = [
    '<!doctype html><html><head></head><body>' + viewport,
    '<!doctype html><html><head><!--' + viewport + '--></head>',
    '<!doctype html><html><head><script></script>' + viewport + '</head>',
    '<!doctype html><html><head><style>@layer first{}</style>' + viewport + '</head>',
    '<!doctype html><html><head><link rel="stylesheet" href="x.css">' + viewport + '</head>',
    html(viewport), html('<meta NAME=" VIEWPORT " content="' + VIEWPORT + '">'),
    html('').replace(VIEWPORT, VIEWPORT + ', user-scalable=no'),
    html('').replace('name="viewport"', 'name="viewport" name="other"'),
    html('<template>' + viewport + '</template>'),
  ];
  for (const input of cases) await assert.rejects(readHead(readerFor(Buffer.from(input), 7)));
});

test('meta policies, redirects, malformed structure and non-UTF8 encoding fail closed', async () => {
  for (const input of [html('<meta http-equiv=" Content-Security-Policy " content="script-src none">'),
    html('<meta http-equiv="refresh" content="0;url=https://example.com">'),
    html('<meta charset="utf-16">'), html('<div>outside head</div>'),
    html('<title>unclosed'), html('').replace('<head>', '<head><head>')]) {
    await assert.rejects(readHead(readerFor(Buffer.from(input))));
  }
  await assert.rejects(readHead(readerFor(Buffer.from([0xff, 0xff]))));
});

test('incomplete and oversized heads cannot bypass the buffering budget', async () => {
  await assert.rejects(readHead(readerFor(Buffer.from('<!doctype html><html><head>'))), /Incomplete/);
  await assert.rejects(readHead(readerFor(Buffer.from('<!doctype html><html><head>' + ' '.repeat(MAX_HEAD_BYTES)))), /byte limit/);
});

test('body is not accumulated or read ahead after a verified head', async () => {
  const source = Buffer.from(html('', 'body'));
  const end = source.indexOf('</head>') + '</head>'.length;
  let reads = 0;
  const reader = { async read() { reads++; if (reads > 1) throw new Error('Body was read ahead'); return { value: source, done: false }; } };
  const result = await readHead(reader);
  assert.equal(reads, 1); assert.deepEqual(result.head, source.subarray(0, end));
  assert.deepEqual(result.tail, source.subarray(end));
});
