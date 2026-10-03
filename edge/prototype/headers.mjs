// RFC 9110 section 7.6.1: remove both known hop headers and Connection nominees.
export function endToEndHeaders(original) {
  const headers = { ...original };
  const nominated = String(headers.connection ?? '').split(',').map(name => name.trim().toLowerCase());
  for (const name of [...nominated, 'connection', 'proxy-connection', 'keep-alive',
    'transfer-encoding', 'upgrade', 'te', 'trailer', 'proxy-authorization', 'proxy-authenticate']) delete headers[name];
  return headers;
}
