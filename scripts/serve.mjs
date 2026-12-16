// Serves build/client like a static host would: prerendered pages, and the SPA fallback for unknown paths.
// It also sends the production security headers from build/client/_headers, so tests see what visitors see.
//   node scripts/serve.mjs [port]      (default 4173)
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../' + (process.env.BUILD_DIR || 'build') + '/client');
const port = Number(process.argv[2] || process.env.PORT || 4173);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.data': 'text/x-script', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
};

/** Parses the Netlify-style _headers file: global rules under "/*". */
function globalHeaders() {
  const file = path.join(root, '_headers');
  if (!fs.existsSync(file)) return {};
  const out = {};
  let inGlobal = false;
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    if (!line.startsWith(' ')) { inGlobal = line.trim() === '/*'; continue; }
    if (!inGlobal) continue;
    const i = line.indexOf(':');
    const k = line.slice(0, i).trim();
    if (k.toLowerCase() === 'strict-transport-security') continue; // plain http on localhost
    out[k] = line.slice(i + 1).trim();
  }
  return out;
}

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]);
  const direct = path.join(root, clean);
  if (!direct.startsWith(root)) return null;
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;
  const idx = path.join(direct, 'index.html');
  if (fs.existsSync(idx)) return idx;
  return null;
}

const server = http.createServer((req, res) => {
  const headers = globalHeaders();
  let file = resolveFile(req.url || '/');
  let status = 200;
  if (!file) {
    // unknown path: like the host rule "/* /404.html 404" (see _redirects); the page starts the app, which shows "Page not found"
    const wantsData = (req.url || '').split('?')[0].endsWith('.data');
    if (wantsData) { res.writeHead(404, headers); res.end('Not found'); return; }
    file = path.join(root, '404.html');
    status = 404;
  }
  const ext = path.extname(file);
  const type = TYPES[ext] || 'application/octet-stream';
  const out = { ...headers, 'Content-Type': type, 'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600', Vary: 'Accept-Encoding' };
  // text files are gzipped, as Netlify, Vercel and Cloudflare do
  const gzip = /text|javascript|json|svg|xml|manifest|wasm/.test(type) && /gzip/.test(String(req.headers['accept-encoding'] || ''));
  if (gzip) {
    res.writeHead(status, { ...out, 'Content-Encoding': 'gzip' });
    fs.createReadStream(file).pipe(zlib.createGzip()).pipe(res);
    return;
  }
  res.writeHead(status, out);
  fs.createReadStream(file).pipe(res);
});
server.listen(port, '127.0.0.1', () => console.log(`serving build/client on http://127.0.0.1:${port}`));
