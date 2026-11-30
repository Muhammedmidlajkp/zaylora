# Prompt: clean up ZAYLORA and build a single-file production frontend

Paste everything below the line into Claude Code, opened in the `zayora` folder.

---

You are working in my `zayora` project folder. It holds the ZAYLORA modest-wear redesign: research, spec documents, stock photos, an old prototype and a production build in `zaylora-redesign/site/` (made from `src/` with `build.py`, output in `dist/`). The frontend is approved for a client demo. **The backend is out of scope:** no payments, real OTP, database or server code. Keep everything as a static frontend.

Do the job in the 6 phases below, in order. After each phase, print a short summary of what changed. Do not ask me for permission between phases. The one exception: **before you delete anything, print the full list of what will be deleted and what will be moved to `_archive/`, then wait for my "yes".**

## Phase 1: Audit (read only)
1. List every top-level folder and its size. Mark each one KEEP, ARCHIVE or DELETE using the rules in Phase 2.
2. Read `zaylora-redesign/output/README.md`, `site/DEPLOY.md`, `site/build.py`, everything in `site/src/` and `src/data/products.json`.
3. Write down every page, shared partial, CSS block, JS function and image the live site actually uses. Anything not on that list is a candidate for removal.

## Phase 2: Clean and restructure
Target structure:

```
zayora/
├── README.md                  ← one short overview of the whole project (see Phase 6)
├── site/                      ← THE DEPLOYABLE FRONTEND (upload this folder only)
│   ├── index.html             ← all pages in one file (Phase 3)
│   ├── 404.html               ← tiny copy that redirects to index.html#/404
│   ├── assets/
│   │   ├── img/               ← only the responsive WebP sizes actually referenced
│   │   ├── fonts/             ← the 4 self-hosted woff2 files
│   │   └── icons/             ← favicon.svg, favicon.ico, apple-touch-icon, icon-192/512, og-image.jpg
│   ├── manifest.webmanifest
│   ├── robots.txt
│   ├── _headers               ← Netlify / Cloudflare Pages
│   ├── netlify.toml
│   └── vercel.json
├── tools/
│   └── build.py               ← rebuilds site/index.html from src/ (optional; see Phase 3)
├── src/                       ← editable source: pages/, partials/, css/, js/, data/products.json
├── docs/
│   ├── redesign-spec.md       ← the merged ZAYLORA-redesign-spec.md
│   ├── claude-design-prompts.md
│   ├── decisions.md           ← the 3 council verdicts merged into one file, short
│   ├── critique.md
│   ├── pattern-library.md
│   ├── confirm-list.md        ← all open [CONFIRM] business questions in one checklist
│   └── photo-credits.md       ← from photos/CREDITS.md
└── _archive/                  ← not deployed, kept in case it is needed again
    ├── research/              ← notes, CSVs, screenshots of other sites
    ├── council-work/
    ├── prototype/             ← superseded by site/
    ├── photos-originals/      ← photos/originals + photos/candidates + briefs/json
    └── original-homepage/     ← "ZAYLORA Homepage.html" + current/*.png
```

Rules:
- **DELETE:** `.playwright-mcp/` (browser logs and scripts), `site/shots/`, `prototype/shots/`, `ZAYLORA-site-deploy.zip`, `ZAYLORA-site-source.zip` (regenerated in Phase 6), `spec-part1.md` and `spec-part2.md` (already merged into the main spec), `src/img/*.dims`, `photos/TEMP-manifest.csv` once its content is in `docs/photo-credits.md`, `.DS_Store`, and any image size nothing references.
- **ARCHIVE** (move, don't delete): research, council-work, prototype, photo originals and candidates, the original homepage HTML and its screenshots, and `photos/contact-sheet.html`.
- Screenshots of other brands' websites must **never** end up inside `site/`.
- Rename files to lowercase-kebab-case. Use no spaces in any path.
- After moving files, fix every path that pointed to them.

## Phase 3: All pages in one HTML file
Combine the 11 pages (home, collection, product, checkout, confirmation, account, atelier, journal, journal article, help, 404), the bag and search drawers, and the header and footer into **one `site/index.html`**:
- **Routing:** a small hash router (`#/`, `#/collection`, `#/collection?cat=purdah`, `#/product/noor`, `#/checkout`, `#/confirmation`, `#/account`, `#/atelier`, `#/journal`, `#/journal/<slug>`, `#/help`, `#/404`). Each page is a `<section data-route>` that is shown or hidden. An unknown route shows the 404 section.
- **On every route change:** update `<title>` and `meta description`, move focus to the page `<h1>`, scroll to the top, mark the active nav link and send a screen-reader announcement. Back and forward buttons must work.
- **Inline everything except binary files:** one `<style>` block holding all CSS (merge `styles.css` and `fonts.css`, remove duplicate and unused rules), one `<script type="application/json" id="products">` holding the product data, and one `<script>` holding all JS (merge `app.js` and `js/pages/*.js` into modules that each init once on first visit). Images and fonts stay as files in `assets/`. Do not base64 them.
- **Old URLs:** keep `collection.html`, `product.html` and the other old file names as tiny redirect files to the matching hash route, so old links still work.
- **CSP:** inline script breaks the current `script-src 'self'`. Calculate the sha256 hash of the inline script and JSON blocks, then put `script-src 'self' 'sha256-…'` in `_headers`, `vercel.json` and `netlify.toml`. Do not use `'unsafe-inline'` for scripts. `build.py` must recalculate the hashes on every build.
- **`tools/build.py`:** takes `src/` and writes `site/index.html`, keeping the existing options `--url https://domain` and `--index`. Without `--index`, the build stays hidden from search engines (noindex plus `Disallow: /`).
- **Size budget:** the first load of `index.html` should stay under 150 KB gzipped, not counting images. Preload only the fonts used above the fold. Use `loading="lazy"` and `decoding="async"` on every image below the fold, and give every image a width and height.

## Phase 4: Fix the known frontend gaps
1. **Each product gets its own page.** `#/product/<id>` renders from the product data: name, price, gallery, colour, sizes, the length ruler (only for categories that have lengths), spec rows, accordions, a WhatsApp message with that product's name and "Wear it with" showing 2 other products. Cards, search results, the bag and account must all link to the correct product.
2. **Product data:** give `products.json` the fields `id, name, price, cat, images[], sizes[], lengths[], sleeve, length, lining, sheer, fabric, care, isNew, demo:true`. Add 3 demo hijab or khimaar products that use the existing hijab images, so every category tab has items. Mark every demo product `demo:true`.
3. **Grid gaps:** the homepage "New" row shows 4 items on desktop and 2 on phones. On the collection page, a final row that isn't full should not look broken: the last card stays aligned left and no empty frames are drawn.
4. **Mobile (check at 360, 390 and 430 px):**
   - Hero coverage chips stay on one line; scroll them sideways if needed.
   - Category tabs scroll sideways with a fade at the edge, so it's clear there are more.
   - The footer is a single column on phones.
   - The sticky add-to-bag bar never covers the size chips, and the page has bottom padding the height of the bar.
5. **WhatsApp:** put one `WA_NUMBER` constant at the top of the script. When it is empty, the button text says "WhatsApp (number coming soon)" and the button does not open WhatsApp with no recipient.
6. **Demo mode:** one `DEMO = true` constant controls the footer demo notice, the "Demo" buttons on the account page and the OTP hint (123456). With `DEMO = false`, all three disappear and checkout shows "Online ordering opens soon. Message us on WhatsApp" instead of the fake payment step. Leave it set to `true`.
7. **Gulf:** keep showing no COD or delivery-time claims until they are confirmed. Add `dir` and `lang` support to the HTML so an Arabic version can be added later, and keep CSS on logical properties (`margin-inline`, `padding-inline`). Don't translate anything yet.
8. Do not change the approved visual direction: ivory and espresso palette, Cormorant + Manrope, nothing smaller than 12 px, no weight 300, gold used only as the small diamond, and the Arabic logo never redrawn.

## Phase 5: Production checks (fix anything that fails)
- Serve `site/` with `npx serve` or `python3 -m http.server` and use Playwright to visit every route at 1440 px and 390 px. Both should show no console errors, no failed requests and no horizontal scroll.
- Run the full flow: home → collection → filter → product → choose size and length → bag → checkout (India: OTP, pincode, UPI or COD; Gulf: AED, no COD) → confirmation → account order. Then do it again for a second product, to prove each product page works.
- Keyboard only: skip link, visible focus, drawers trap focus and close with Esc, all controls reachable.
- Run Lighthouse (mobile) on `#/`, `#/collection` and `#/product/noor`. Target Performance ≥ 90 and Accessibility, Best Practices and SEO ≥ 95. Report the scores.
- Run an HTML validator and a broken-link check across all routes.
- Injection test: put `<img src=x onerror=alert(1)>` in the URL, search and form fields. Nothing may execute.
- Take fresh screenshots into `_archive/qa-shots/`, not into `site/`.

## Phase 6: Deliverables
1. `zayora/README.md`, short and in plain English: what the project is, the folder map, how to preview the site locally, how to deploy (drag `site/` to Netlify Drop, or Vercel / Cloudflare Pages), what is demo-only, and what the later backend phase needs (Razorpay or Shopify, real OTP/SMS, orders, GST invoices, legal pages).
2. `docs/confirm-list.md`: every open business question as a checkbox list.
3. A fresh `zaylora-site.zip` that contains only `site/`.
4. A final report: the folder size before and after, the list of what was deleted and archived, the Lighthouse scores, the results of the checks, and anything that is still a known gap.

Do not add any third-party scripts, analytics, trackers or CDNs. Do not invent business facts such as delivery times, COD limits or exchange terms. Leave each one hidden or marked "shown once confirmed".
