// Compares current-shots/ (React app) against reference-shots/ (the old static site).
//   npm run build && npm run preview &      then      node tests/visual/capture.mjs react && npm run test:visual
// Writes difference images to visual-diff/ and a report to visual-diff/report.md. Exits 1 if any shot differs by more than MAX_DIFF %.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const refDir = path.join(root, 'reference-shots');
const curDir = process.env.CUR_DIR ? path.resolve(process.env.CUR_DIR) : path.join(root, 'current-shots');
const outDir = process.env.VIS_OUT ? path.resolve(process.env.VIS_OUT) : path.join(root, 'visual-diff');
// ONLY=home,checkout   compares only screenshots whose name contains one of these words
const ONLY = (process.env.ONLY || '').split(',').map((x) => x.trim()).filter(Boolean);
const MAX_DIFF = Number(process.env.MAX_DIFF ?? 2); // percent
fs.mkdirSync(outDir, { recursive: true });
if (ONLY.length === 0) for (const f of fs.readdirSync(outDir)) fs.unlinkSync(path.join(outDir, f));

const rows = [];
let failed = 0;
for (const f of fs.readdirSync(refDir).filter((x) => x.endsWith('.png') && (ONLY.length === 0 || ONLY.some((w) => x.includes(w)))).sort()) {
  const curFile = path.join(curDir, f);
  if (!fs.existsSync(curFile)) { rows.push({ f, pct: 100, note: 'missing in current-shots' }); failed++; continue; }
  const a = PNG.sync.read(fs.readFileSync(path.join(refDir, f)));
  const b = PNG.sync.read(fs.readFileSync(curFile));
  const w = Math.max(a.width, b.width), h = Math.max(a.height, b.height);
  // pad both to the same canvas so a height difference counts as difference instead of crashing
  const pad = (img) => { const o = new PNG({ width: w, height: h }); o.data.fill(255); PNG.bitblt(img, o, 0, 0, img.width, img.height, 0, 0); return o; };
  const A = pad(a), B = pad(b), diff = new PNG({ width: w, height: h });
  const n = pixelmatch(A.data, B.data, diff.data, w, h, { threshold: 0.12, includeAA: false });
  const pct = (n / (w * h)) * 100;
  const sizeNote = a.width !== b.width || a.height !== b.height ? `size ${a.width}x${a.height} vs ${b.width}x${b.height}` : '';
  rows.push({ f, pct, note: sizeNote });
  if (pct > MAX_DIFF) { failed++; fs.writeFileSync(path.join(outDir, f.replace('.png', '-diff.png')), PNG.sync.write(diff)); }
}
rows.sort((x, y) => y.pct - x.pct);
const md = ['# Visual parity report', '', `Allowed difference: ${MAX_DIFF}% of pixels per screenshot.`, '', '| Screenshot | Difference | Note |', '|---|---|---|', ...rows.map((r) => `| ${r.f} | ${r.pct.toFixed(2)}% ${r.pct > MAX_DIFF ? '**FAIL**' : ''} | ${r.note} |`)];
fs.writeFileSync(path.join(outDir, 'report.md'), md.join('\n') + '\n');
console.log(rows.slice(0, 15).map((r) => `${r.pct.toFixed(2).padStart(6)}%  ${r.f} ${r.note}`).join('\n'));
console.log(`\n${rows.length - failed}/${rows.length} within ${MAX_DIFF}%`);
process.exit(failed ? 1 : 0);
