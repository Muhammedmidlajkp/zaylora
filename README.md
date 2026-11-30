# ZAYLORA: demo website

A static, frontend-only website for ZAYLORA, a modest-fashion label from India. It is built to show the client. There is no backend: nothing is paid, shipped or sent, and the OTP code is always `123456`.

## Folder map
| Folder | What is in it |
|---|---|
| `site/` | **The only source of truth for the website.** `src/` (pages, partials, css, js, data), `assets/` (images, fonts), `build.py`, `dist/` (generated), `shots/` (screenshots) |
| `docs/` | `spec.md` (full design spec), `decisions.md`, `critique.md`, `confirm-list.md` (open business questions), `claude-design-prompts.md`, `photo-credits.md` |
| `original/` | The original homepage file and two screenshots of it |
| `release/` | `ZAYLORA-site-deploy.zip` (upload-ready) and `ZAYLORA-site-source.zip` (source for later edits) |
| `_archive/` | Research, council work, photo candidates, the old prototype and spec drafts. Not deployed and not in the zips |

## Run it locally
```bash
python3 -m http.server -d site/dist
```
Then open http://localhost:8000. Rebuild after any change in `site/src`:
```bash
python3 site/build.py
```

## Deploy
Upload the **contents of `site/dist/`** (or `release/ZAYLORA-site-deploy.zip`) to any static host:
- **Netlify:** drag the folder onto app.netlify.com/drop.
- **Vercel:** `vercel site/dist`, or upload it in the dashboard.
- **Cloudflare Pages:** create a project and upload the folder.
- Any other host: copy the files to the web root and copy the headers from `dist/_headers` into the server config. Use HTTPS.

## Go live (checklist)
1. Put the business number in `CONFIG.WA_NUMBER` at the top of `site/src/js/app.js`.
2. Set `CONFIG.DEMO_MODE = false` in the same block. This hides the "Demo" notice, the OTP hints and the demo buttons.
3. Replace the temporary photos in `site/assets/img/` (same file names; sizes 480, 800, 1200 and 1600 px wide, WebP) and the products in `site/src/data/products.json`.
4. Confirm the open questions in `docs/confirm-list.md` and update the wording they affect.
5. Build for production and let search engines in:
   ```bash
   python3 site/build.py --url https://yourdomain.com --index
   ```
   The default build is hidden from search engines on purpose.
6. Upload `site/dist/` again.

## What is demo-only
Orders, bag, saved pieces and sign-in live in the visitor's browser only. Payment, OTP, pincode lookup, the AED price conversion and the order status are simulated. Eight demo products use temporary stock photos, and one photo appears twice.

## Quality checks (last run)
- 11 pages, 2 screen sizes (1440 and 390 px): no console errors, no failed requests, no security-policy violations.
- Full flows tested: home → every product → size and length → bag → checkout (India with OTP, pincode and COD; Gulf with AED) → confirmation → account. Unknown product ids open the 404 page.
- Lighthouse (mobile): Performance 97–98, Accessibility 100, Best Practices 100, SEO 100. Desktop: 100 on all four.
- Keyboard-only use works for the bag, search, filter and checkout, and drawers keep focus inside.
- Not yet tested: Safari, real phones, a screen reader.

## Phase 2: backend (after client approval)
- Payments (for example Razorpay) and refunds
- Real OTP and SMS, and WhatsApp order updates
- Products, stock, orders and customer accounts in a database
- GST invoices and tax rules per region
- Shipping rates, courier tracking and cash-on-delivery rules
- Legal pages (Terms, Privacy, Shipping, Returns), cookie notice if needed
- Email for receipts and the newsletter
