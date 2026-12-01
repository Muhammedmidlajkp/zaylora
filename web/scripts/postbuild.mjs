// Runs after `react-router build` (npm run build). It finishes the static site in build/client:
//  1. 404.html (served by every host for unknown paths)
//  2. a strict Content-Security-Policy: sha256 hashes of every inline <script>/<style> the prerender wrote
//     (no 'unsafe-inline' and no 'unsafe-eval' for scripts)
//  3. security headers for Netlify / Cloudflare Pages (_headers, _redirects) and Vercel (vercel.json)
//  4. robots.txt and sitemap.xml (indexable only when VITE_INDEXABLE=true and VITE_SITE_URL is set)
//  5. a check that every local image, font and script the pages point to exists
// BUILD_DIR=build-x picks another build folder (default: build).
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';

const webRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const client = path.join(webRoot, process.env.BUILD_DIR || 'build', 'client');
const env = { ...loadEnv(process.env.MODE || 'production', webRoot, 'VITE_'), ...pickVite(process.env) };
const SITE_URL = (env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
const INDEXABLE = (env.VITE_INDEXABLE || 'false').trim().toLowerCase() === 'true' && SITE_URL !== '';

function pickVite(obj) {
  return Object.fromEntries(Object.entries(obj).filter(([k]) => k.startsWith('VITE_')));
}
const write = (file, text) => fs.writeFileSync(path.join(client, file), text);
const htmlFiles = (dir = client) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return htmlFiles(p);
    return d.name.endsWith('.html') ? [p] : [];
  });

// 1. 404 page
// The SPA fallback (not the prerendered /404 page) so any unknown URL, also /product/<unknown>, starts the app without a
// hydration mismatch; the router then shows the Not found page.
const nf = path.join(client, '__spa-fallback.html');
if (!fs.existsSync(nf)) throw new Error('postbuild: __spa-fallback.html is missing');
fs.copyFileSync(nf, path.join(client, '404.html'));

// 2. CSP hashes of inline scripts and styles
const sha = (s) => `'sha256-${crypto.createHash('sha256').update(s, 'utf8').digest('base64')}'`;
const scriptHashes = new Set();
const styleHashes = new Set();
const pages = htmlFiles();
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const [, attrs, body] = m;
    if (/\bsrc\s*=/.test(attrs) || /type="application\/ld\+json"/i.test(attrs)) continue; // external file, or data (not run)
    if (body.length) scriptHashes.add(sha(body));
  }
  for (const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) if (m[1].length) styleHashes.add(sha(m[1]));
}
const styleList = ["'self'", ...[...styleHashes].sort()].join(' ');
const csp = [
  "default-src 'self'",
  `script-src ${["'self'", ...[...scriptHashes].sort()].join(' ')}`,
  `style-src ${styleList}`,
  `style-src-elem ${styleList}`,
  // style attributes carry dynamic values only (colour swatches); same rule as the old site
  "style-src-attr 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
].join('; ');

const securityHeaders = {
  'Content-Security-Policy': csp,
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  // HSTS without includeSubDomains on purpose (other subdomains of the client's domain may not be on HTTPS)
  'Strict-Transport-Security': 'max-age=31536000',
};
if (!INDEXABLE) securityHeaders['X-Robots-Tag'] = 'noindex, nofollow';
const cacheRules = [
  ['/assets/*', 'public, max-age=31536000, immutable'], // file names carry a content hash
  ['/fonts/*', 'public, max-age=31536000, immutable'],
  ['/img/*', 'public, max-age=604800'],
];

// 3a. Netlify and Cloudflare Pages
write(
  '_headers',
  ['/*', ...Object.entries(securityHeaders).map(([k, v]) => `  ${k}: ${v}`), '', ...cacheRules.flatMap(([p, v]) => [p, `  Cache-Control: ${v}`, ''])].join('\n'),
);
// Unknown paths get the 404 page (it starts the app, which shows "Page not found") with a real 404 status.
write('_redirects', '/*  /404.html  404\n');
// 3b. Vercel (used when the build/client folder itself is deployed)
const vercel = {
  cleanUrls: false,
  trailingSlash: false,
  headers: [
    { source: '/(.*)', headers: Object.entries(securityHeaders).map(([key, value]) => ({ key, value })) },
    ...cacheRules.map(([p, v]) => ({ source: p.replace('*', '(.*)'), headers: [{ key: 'Cache-Control', value: v }] })),
  ],
};
write('vercel.json', JSON.stringify(vercel, null, 2) + '\n');
// Same file at web/vercel.json for Git-connected Vercel projects (Vercel reads it from the project root).
fs.writeFileSync(path.join(webRoot, 'vercel.json'), JSON.stringify({ ...vercel, buildCommand: 'npm run build', outputDirectory: 'build/client' }, null, 2) + '\n');

// 4. robots.txt and sitemap.xml
const routes = pages
  .map((f) => '/' + path.relative(client, f).split(path.sep).join('/'))
  .filter((p) => p.endsWith('/index.html'))
  .map((p) => p.replace(/index\.html$/, '').replace(/\/$/, '') || '/')
  .filter((p) => !['/404', '/checkout', '/confirmation', '/account'].includes(p))
  .sort();
if (INDEXABLE) {
  write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /checkout\nDisallow: /confirmation\nDisallow: /account\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
  const urls = routes.map((r) => `  <url><loc>${SITE_URL}${r === '/' ? '/' : r}</loc></url>`).join('\n');
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
} else {
  write('robots.txt', 'User-agent: *\nDisallow: /\n');
  fs.rmSync(path.join(client, 'sitemap.xml'), { force: true });
}

// 5. every local file a page points to must exist
const missing = new Set();
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/(?:src|href|srcset|imagesrcset)="([^"]+)"/g)) {
    for (const part of m[1].split(',')) {
      const ref = part.trim().split(/\s+/)[0];
      if (!ref || !ref.startsWith('/') || ref.startsWith('//')) continue;
      const clean = decodeURIComponent(ref.split(/[?#]/)[0]);
      if (!/\.[a-z0-9]+$/i.test(clean)) continue; // a page route, not a file
      if (!fs.existsSync(path.join(client, clean))) missing.add(`${clean} (in ${path.relative(client, file)})`);
    }
  }
}
if (missing.size) {
  console.error(`postbuild: ${missing.size} missing file(s):\n  ${[...missing].join('\n  ')}`);
  process.exit(1);
}

console.log(
  `postbuild: ${pages.length} pages, ${scriptHashes.size} script + ${styleHashes.size} style hashes in the CSP, ` +
    `${INDEXABLE ? `indexable (sitemap: ${routes.length} urls)` : 'noindex'}`,
);
