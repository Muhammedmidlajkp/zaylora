# ZAYLORA website (React)

The ZAYLORA demo store, built with React. It looks and works the same as the old static site. It is **frontend only**: nothing is paid, shipped or sent. The one-time code is always `123456` in the demo.

Every page is built to plain HTML ahead of time (fast, works on any static host), and React takes over in the browser.

## Run it on your computer
You need [Node.js](https://nodejs.org) 20.19 or newer.

```bash
cd web
npm install
npm run dev
```
Open the address it prints (usually http://localhost:5173). Changes show up as you save.

## Build and check
| Command | What it does |
|---|---|
| `npm run build` | Builds the site into `build/client/` (HTML, JS, CSS, images, security headers) |
| `npm run preview` | Serves `build/client/` at http://127.0.0.1:4173, with the real security headers |
| `npm test` | Unit and component tests (Vitest) |
| `npm run test:e2e` | Full journeys in Chrome and Safari (WebKit), desktop and phone size. Run `npm run build` first |
| `npm run test:visual` | Screenshots every page and compares them with the old site (`reference-shots/`). Needs `npm run preview` running |
| `npm run lint` / `npm run typecheck` | Code checks. Both must show 0 errors |
| `npm run lhci` | Lighthouse scores (phone) for home, collection, a product and checkout |
| `npm run release` | Fresh build, then `../release/ZAYLORA-react-deploy.zip` (upload this) and `ZAYLORA-react-source.zip` |

The first time you run the browser tests: `npx playwright install chromium webkit`.

## Deploy
Upload the **contents of `build/client/`** (or `release/ZAYLORA-react-deploy.zip`, unzipped). The security headers and the "page not found" rule are already inside.
- **Netlify:** drag the folder onto app.netlify.com/drop. Or connect the Git repository, set the base directory to `web`, and Netlify reads `netlify.toml`.
- **Vercel:** `npx vercel build/client`. Or connect the repository with the root directory `web` (it reads `web/vercel.json`).
- **Cloudflare Pages:** upload the folder. `_headers` and `_redirects` are picked up automatically. With Git: build command `npm run build`, output `build/client`, root `web`.
- Always use HTTPS.

If you change any page and deploy through Git with Vercel, run `npm run build` once and commit the updated `web/vercel.json` (it holds the security policy for the current pages).

## Go live
Copy `.env.example` to `.env` and fill in:
| Setting | Set it to |
|---|---|
| `VITE_SITE_URL` | Your address, for example `https://zaylora.com` (no slash at the end) |
| `VITE_INDEXABLE` | `true`, so search engines may list the site (also writes `sitemap.xml`) |
| `VITE_WA_NUMBER` | The business WhatsApp number, digits only with the country code, for example `919000000000` |
| `VITE_DEMO_MODE` | `false`. This hides the "Demo" notice, the code hints and the demo buttons |

Then `npm run release` and upload the new deploy zip. On Netlify, Vercel or Cloudflare you can set the same values in the dashboard instead of a `.env` file.

The default build is hidden from search engines on purpose (robots `noindex` and `Disallow: /`).

Before going live, also answer the open business questions in `../docs/confirm-list.md`.

## Where to change things
| What | Where |
|---|---|
| Products (names, prices, sizes, lengths, colours, facts) | `src/data/products.json`. A new product gets its own page on the next build |
| Photos | `public/img/`. Same file names, WebP, in widths 480, 800, 1200 and 1600 |
| Journal articles, help questions, demo pincodes | `src/data/journal.ts`, `src/data/faq.ts`, `src/data/pincodes.ts` |
| Page text | The page's file in `app/routes/` and its parts in `src/components/<Name>/` |
| Colours, fonts, sizes, spacing | `src/styles/tokens.css` |
| Settings (WhatsApp, demo mode, AED demo rate) | `.env` and `src/config.ts` |

## How it is put together
```
web/
├── app/root.tsx          page frame: header, footer, drawers, fonts, providers
├── app/routes/           one file per page
├── src/components/       the building blocks (each with its own .module.css)
├── src/features/         shared state: bag, region, wishlist, session, orders (saved in the browser)
├── src/api/              the backend seam (see below)
├── src/data/             products, journal, FAQ, pincodes
├── src/lib/              helpers: prices, filters, WhatsApp links, storage, validation, SEO
├── public/               images, fonts, icons
├── scripts/              postbuild (security policy, robots, sitemap), preview server, release
└── tests/                unit/, e2e/, visual/
```
The bag, region, saved pieces, sign-in and orders are kept in the visitor's browser under the same `zay_*` keys as the old site.

## Phase 2: backend
The pages never talk to storage or data files directly. Everything goes through a small set of functions in `src/api/` (products, search, pincode, OTP, orders, exchanges, newsletter, styling call).
- Today: `src/api/mock/` is a fake backend in the browser.
- Later: fill in `src/api/http/index.ts` (it has a TODO for each function), then set `VITE_API_MODE=http`.
- Every function's inputs, outputs and errors: `docs/api-contract.md`.

Typical pieces: a payment provider such as Razorpay for UPI and cards, an SMS provider for the one-time code, a database for products, orders and customers, and GST invoices.
