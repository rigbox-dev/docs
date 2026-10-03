import { SAXParser } from 'parse5-sax-parser';
import { parse } from 'parse5';

export const MAX_HEAD_BYTES = 256 * 1024;
export const VIEWPORT = 'width=device-width, initial-scale=1, viewport-fit=cover';
const HEAD_TAGS = new Set(['meta', 'link', 'style', 'script', 'title']);

export class HeadScanner {
  constructor() {
    this.parser = new SAXParser({ sourceCodeLocationInfo: true });
    this.parser.resume();
    this.headStarted = false;
    this.viewportEnd = null;
    this.headEnd = null;
    this.failure = null;
    this.parser.on('startTag', tag => this.start(tag));
    this.parser.on('endTag', tag => this.end(tag));
  }

  reject(message) {
    this.failure = new Error(message);
    this.parser.stop();
  }

  start(tag) {
    if (tag.tagName === 'html' && !this.headStarted) return;
    if (tag.tagName === 'head' && !this.headStarted) {
      this.headStarted = true;
      return;
    }
    if (!this.headStarted || !HEAD_TAGS.has(tag.tagName)) {
      this.reject('Unexpected or malformed document head');
      return;
    }
    const attrs = Object.fromEntries(tag.attrs.map(attr => [attr.name, attr.value]));
    if (tag.tagName === 'meta' && attrs['http-equiv'] !== undefined) {
      this.reject('Meta policy, encoding or redirect is unsupported');
    } else if (tag.tagName === 'meta' && attrs.charset !== undefined && attrs.charset.toLowerCase() !== 'utf-8') {
      this.reject('Only UTF-8 HTML is supported');
    } else if (tag.tagName === 'meta' && attrs.name?.trim().toLowerCase() === 'viewport') {
      if (this.viewportEnd !== null || attrs.content !== VIEWPORT) {
        this.reject('Duplicate or incompatible viewport');
      } else {
        this.viewportEnd = tag.sourceCodeLocation.endOffset;
      }
    } else if (this.viewportEnd === null && (['script', 'style'].includes(tag.tagName) ||
        tag.tagName === 'link' && attrs.rel?.toLowerCase().split(/\s+/).includes('stylesheet'))) {
      this.reject('Viewport must precede bootstrap and styles');
    }
  }

  end(tag) {
    if (tag.tagName !== 'head') return;
    if (!this.headStarted || this.viewportEnd === null) {
      this.reject('Missing early viewport');
      return;
    }
    this.headEnd = tag.sourceCodeLocation.endOffset;
    this.parser.stop();
  }

  write(text) {
    this.parser.write(text);
    if (this.failure) throw this.failure;
  }
}

function validateParsedHead(text, scanner) {
  const errors = [];
  // Browser UTF-8 decoding consumes the BOM; byte slicing still preserves it.
  const bom = text.startsWith('\ufeff') ? 1 : 0;
  const document = parse(text.slice(bom), { sourceCodeLocationInfo: true, onParseError: error => errors.push(error) });
  const html = document.childNodes.find(node => node.tagName === 'html');
  const head = html?.childNodes.find(node => node.tagName === 'head');
  if (errors.length || !head?.sourceCodeLocation?.endTag ||
      head.sourceCodeLocation.endOffset !== scanner.headEnd - bom) {
    throw new Error('HTML parser rejected the document head');
  }
}

export async function readHead(reader, maxBytes = MAX_HEAD_BYTES) {
  const scanner = new HeadScanner();
  const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
  const pieces = [];
  let bytes = 0;
  let text = '';
  while (scanner.headEnd === null) {
    const chunk = await reader.read();
    if (chunk.done) throw new Error('Incomplete document head');
    const buffer = Buffer.from(chunk.value);
    for (let offset = 0; offset < buffer.length; offset += 4096) {
      const slice = buffer.subarray(offset, Math.min(offset + 4096, buffer.length));
      if (bytes + slice.length > maxBytes) throw new Error('Document head exceeds byte limit');
      bytes += slice.length;
      pieces.push(slice);
      const decoded = decoder.decode(slice, { stream: true });
      text += decoded;
      scanner.write(decoded);
      if (scanner.headEnd !== null) {
        const headText = text.slice(0, scanner.headEnd);
        validateParsedHead(headText, scanner);
        const prefix = Buffer.concat(pieces);
        const end = Buffer.byteLength(headText);
        return { head: prefix.subarray(0, end),
          insertionOffset: Buffer.byteLength(headText.slice(0, scanner.viewportEnd)),
          tail: Buffer.concat([prefix.subarray(end), buffer.subarray(offset + slice.length)]) };
      }
    }
  }
}

export function insertGuard(head, offset, insertion) {
  return Buffer.concat([head.subarray(0, offset), insertion, head.subarray(offset)]);
}
