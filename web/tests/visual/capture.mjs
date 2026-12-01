// Captures every page and state of the ZAYLORA site as PNG files.
//   node tests/visual/capture.mjs static   -> reference-shots/   (the old static site, the visual truth)
//   node tests/visual/capture.mjs react    -> current-shots/     (the React app, compared against the reference)
// Both targets use the same ids/labels, so one script drives both.
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const target = process.argv[2] || 'static';
const here = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(here, '../..');
const outDir = process.env.OUT_DIR ? path.resolve(process.env.OUT_DIR) : path.join(webRoot, target === 'static' ? 'reference-shots' : 'current-shots');
// ONLY=home,checkout   captures only states whose name contains one of these words (the journeys still run)
const ONLY = (process.env.ONLY || '').split(',').map((x) => x.trim()).filter(Boolean);
const wanted = (name) => ONLY.length === 0 || ONLY.some((w) => name.includes(w));
const BASE = process.env.BASE_URL || (target === 'static' ? 'http://127.0.0.1:8790' : 'http://127.0.0.1:4173');
const PRODUCT_IDS = ['noor', 'inaya', 'mehr', 'safa', 'amara', 'sand-hijab', 'blush-khimaar', 'zoya'];

const S = target === 'static';
const url = {
  home: S ? '/index.html' : '/',
  collection: S ? '/collection.html' : '/collection',
  product: (id) => (S ? `/product.html?id=${id}` : `/product/${id}`),
  checkout: S ? '/checkout.html' : '/checkout',
  confirmation: S ? '/confirmation.html' : '/confirmation',
  account: S ? '/account.html' : '/account',
  atelier: S ? '/atelier.html' : '/atelier',
  journal: S ? '/journal.html' : '/journal',
  article: S ? '/journal-article.html' : '/journal/how-to-find-your-purdah-length',
  help: S ? '/help.html' : '/help',
  notFound: S ? '/404.html' : '/this-page-does-not-exist',
};

fs.mkdirSync(outDir, { recursive: true });
if (ONLY.length === 0) for (const f of fs.readdirSync(outDir)) if (f.endsWith('.png')) fs.unlinkSync(path.join(outDir, f));

const VIEWPORTS = [
  ['desktop', { width: 1440, height: 900 }, false],
  ['mobile', { width: 390, height: 844 }, true],
];

// Same random numbers and same clock on every run, so order numbers and dates match between old and new.
const initScript = () => {
  let seed = 12345;
  Math.random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
};

const count = { n: 0 };
async function prepare(page) {
  await page.waitForLoadState('networkidle');
  // let any toast message fade out so every capture is the same
  await page.waitForFunction(() => { const t = document.getElementById('toast'); return !t || !t.classList.contains('show'); }, null, { timeout: 6000 }).catch(() => {});
  // below-the-fold sections skip rendering until scrolled to; switch that off for the capture only
  await page.evaluate(() => {
    const s = new CSSStyleSheet();
    s.replaceSync('*{content-visibility:visible!important}');
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, s];
  });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 70));
    }
    window.scrollTo(0, 0);
    await document.fonts.ready;
  });
  await page.waitForTimeout(350);
}
const shot = async (page, name, vpName, { full = true } = {}) => {
  if (!wanted(name)) return;
  await prepare(page);
  await page.screenshot({ path: path.join(outDir, `${name}-${vpName}.png`), fullPage: full, animations: 'disabled' });
  count.n++;
};
const viewShot = async (page, name, vpName) => {
  if (!wanted(name)) return;
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(outDir, `${name}-${vpName}.png`), animations: 'disabled' });
  count.n++;
};

// A failing journey is reported and skipped, so the other screenshots are still taken.
const journey = async (label, fn) => {
  try { await fn(); } catch (e) { console.error(`journey "${label}" failed: ${String(e.message || e).split('\n')[0]}`); process.exitCode = 1; }
};

const browser = await chromium.launch();
for (const [vpName, viewport, mobile] of VIEWPORTS) {
  const newCtx = async () => {
    const ctx = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
    await ctx.addInitScript(initScript);
    return ctx;
  };
  const go = async (page, p) => {
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
  };

  // ---- plain pages (fresh visitor)
  let ctx = await newCtx();
  let page = await ctx.newPage();
  await page.clock.setFixedTime(new Date('2026-11-30T10:00:00'));
  await go(page, url.home); await shot(page, 'home', vpName);
  await go(page, url.collection); await shot(page, 'collection', vpName);
  await go(page, url.collection); await page.click('#open-filter'); await viewShot(page, 'collection-filter-open', vpName);
  await page.click('#filter [data-k="length"] [data-v="knee"]');
  await page.click('#filter [data-k="lining"] [data-v="lined"]');
  await page.keyboard.press('Escape');
  await shot(page, 'collection-no-results', vpName);
  for (const id of PRODUCT_IDS) { await go(page, url.product(id)); await shot(page, `product-${id}`, vpName); }
  await go(page, url.atelier); await shot(page, 'atelier', vpName);
  await go(page, url.journal); await shot(page, 'journal', vpName);
  await go(page, url.article); await shot(page, 'journal-article', vpName);
  await go(page, url.help); await page.fill('#hq', 'length'); await shot(page, 'help-search', vpName);
  await go(page, url.notFound); await shot(page, '404', vpName);
  await go(page, url.account); await shot(page, 'account-signed-out', vpName);
  if (!mobile) {
    await go(page, url.home); await page.click('#search-btn'); await page.fill('#q', 'purdah'); await viewShot(page, 'search-results', vpName);
  }
  await ctx.close();

  // ---- India purchase journey in one browser session
  await journey(`india ${vpName}`, async () => {
  ctx = await newCtx();
  page = await ctx.newPage();
  await page.clock.setFixedTime(new Date('2026-11-30T10:00:00'));
  await go(page, url.product('mehr'));
  await page.click('#sizes [data-s="M"]');
  await page.click('#ticks [data-l="56"]');
  if (wanted('product-selected')) { await page.screenshot({ path: path.join(outDir, `product-selected-${vpName}.png`), animations: 'disabled' }); count.n++; }
  await page.click('#save');
  await page.click('#add');
  await viewShot(page, 'bag-drawer', vpName);
  await go(page, url.checkout);
  await page.fill('#mobile', '9876543210');
  await page.click('#send-otp');
  await shot(page, 'checkout-otp-step', vpName);
  await page.fill('#otp', '123456');
  await page.fill('#name', 'Demo Customer');
  await page.fill('#addr', '12 Demo Street');
  await page.fill('#pin', '110001');
  await shot(page, 'checkout-pincode-filled', vpName);
  await page.check('[name=pay][value="Card"]'); await shot(page, 'checkout-pay-card', vpName);
  await page.check('[name=pay][value="Cash on delivery"]'); await shot(page, 'checkout-pay-cod', vpName);
  await page.check('[name=pay][value="UPI"]'); await shot(page, 'checkout-pay-upi', vpName);
  await page.check('[name=pay][value="Cash on delivery"]');
  await page.click('#place');
  await page.waitForURL(/confirmation/);
  await shot(page, 'confirmation', vpName);
  await go(page, url.account);
  await page.fill('#m', '9876543210'); await page.click('#go'); await page.fill('#o', '123456'); await page.click('#go');
  await page.waitForTimeout(300);
  await shot(page, 'account-orders', vpName);
  const tab = async (label, name) => { await page.getByRole('button', { name: label, exact: true }).first().click(); await shot(page, name, vpName); };
  await tab('Exchanges', 'account-exchanges');
  await tab('Saved', 'account-saved');
  await tab('Details', 'account-details');
  await ctx.close();
  });

  // ---- Gulf checkout
  await journey(`gulf ${vpName}`, async () => {
  ctx = await newCtx();
  page = await ctx.newPage();
  await page.clock.setFixedTime(new Date('2026-11-30T10:00:00'));
  await go(page, url.product('blush-khimaar'));
  await page.selectOption('#region', 'gulf');
  await page.click('#add');
  await page.keyboard.press('Escape');
  await go(page, url.checkout);
  await shot(page, 'checkout-gulf', vpName);
  await ctx.close();
  });
}
await browser.close();
console.log(`${target}: ${count.n} screenshots in ${outDir}`);
