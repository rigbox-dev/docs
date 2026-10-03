import { appendFile } from 'node:fs/promises';

// Local instrumentation records geometry/style metadata, never control values.
export const measurement = Buffer.from(`<script data-rigbox-local-measurement>
(()=>{
  const fields='input,textarea,select,[contenteditable],[role="textbox"]';
  document.addEventListener('pointerdown',event=>{
    const field=event.target.closest(fields);if(!field)return;
    const proof={tag:field.tagName,type:field.type||null,id:field.id,
      font:getComputedStyle(field).fontSize,before:visualViewport.scale,
      layout:document.documentElement.clientWidth,outer:outerWidth,
      screen:[screen.width,screen.height],orientation:screen.orientation?.type||window.orientation,
      floor:getComputedStyle(document.documentElement).getPropertyValue('--touch-form-font-floor')};
    setTimeout(()=>{proof.after=visualViewport.scale;proof.focused=document.activeElement===field;
      fetch('/__rigbox-local-proof',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(proof)});
    },1100);
  },true);
})();</script>`);

const KEYS = new Set(['tag', 'type', 'id', 'font', 'before', 'layout', 'outer', 'screen', 'orientation', 'floor', 'after', 'focused']);

export function diagnosticHandler(file) {
  return async (request, response) => {
    if (request.url !== '/__rigbox-local-proof') return false;
    if (request.method !== 'POST') throw new Error('Diagnostics accept metadata POST only');
    let bytes = Buffer.alloc(0);
    for await (const chunk of request) {
      if (bytes.length + chunk.length > 2048) throw new Error('Diagnostic metadata too large');
      bytes = Buffer.concat([bytes, chunk]);
    }
    const record = JSON.parse(bytes.toString('utf8'));
    if (!record || Array.isArray(record) || Object.keys(record).some(key => !KEYS.has(key))) throw new Error('Unexpected diagnostic fields');
    await appendFile(file, JSON.stringify(record) + '\n');
    response.writeHead(204, { 'cache-control': 'no-store' }); response.end();
    return true;
  };
}
