import { parseArgs } from 'node:util';
import { createProxy, listenLoopback } from './proxy.mjs';
import { measurement, diagnosticHandler } from './measurement.mjs';
import { version } from './assets.mjs';

const { values } = parseArgs({ options: { upstream: { type: 'string', default: 'http://127.0.0.1:3000/' },
  port: { type: 'string', default: '3001' }, preview: { type: 'boolean', default: false },
  'measurement-file': { type: 'string' } } });
const port = Number(values.port);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid loopback port');
const file = values['measurement-file'];
if (file && !values.preview) throw new Error('Native diagnostics require explicit loopback preview mode');
const server = createProxy(values.upstream, { preview: values.preview,
  extra: file ? measurement : Buffer.alloc(0), diagnostic: file ? diagnosticHandler(file) : undefined });
await listenLoopback(server, port);
console.log(`Local prototype http://localhost:${port}; verified guard ${version}`);
for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => { server.closeAllConnections(); server.close(); });
