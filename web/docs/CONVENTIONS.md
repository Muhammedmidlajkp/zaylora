# Conventions for the React conversion (read this first)

This is a **conversion, not a redesign**. The React app must look pixel-for-pixel like the old static site and keep every feature.
Never change a colour, font, size, spacing, copy, logo, photo or business fact. Never add scripts, trackers, CDNs or Google Fonts.

## Where the truth is
| What | Where |
|---|---|
| Old page markup (copy, structure, classes) | `../_archive/static-site/src/pages/<page>.html` and `../_archive/static-site/src/partials/*.html` |
| Old page behaviour | `../_archive/static-site/src/js/pages/<page>.js` and `../_archive/static-site/src/js/app.js` |
| Old CSS (all of it, one file) | `../_archive/static-site/src/css/styles.css` |
| Old built site (open it to compare) | `../_archive/static-site/dist/*.html` |
| Reference screenshots (visual truth) | `reference-shots/<state>-<desktop|mobile>.png` (63 files) |
| Spec and decisions | `../docs/spec.md`, `../docs/decisions.md`, `../docs/confirm-list.md` |

## What already exists (do not rewrite, import and use)
- `src/types.ts`, `src/config.ts` (CONFIG.DEMO_MODE, WA_NUMBER...), `src/lib/*` (format, filters, whatsapp, storage, validate, seo, escape).
- `src/api` (typed async API with a mock backend). **Pages never touch localStorage or the JSON files directly: use `api.*`** (`api.products.get`, `api.search`, `api.pincode.lookup`, `api.otp.send/verify`, `api.orders.*`, `api.exchanges.*`, `api.styling.request`).
- State hooks in `src/features`: `useBag`, `useRegion`, `useWishlist`, `useSession`, `useOrders`, `useUi` (`openSheet`, `closeSheet`, `toast`). All persist to localStorage with the same `zay_*` keys as the old site.
- Components in `src/components`: `Img`, `Button`/`ButtonLink`/`ButtonAnchor`, `TextLink`/`TextAnchor`/`TextButton`, `Chip`/`ChipLink`, `TextField`/`SelectField`/`TextAreaField`, `Sheet`/`SheetBody`, `Accordion`, `LineItem`, `ProductCard`, `ProductGrid`, `NotFound`, plus the shell (ServiceBar, Header, Footer, BagDrawer, SearchDrawer, Toast). The shell is rendered by `app/root.tsx`; a page route renders only its own `<main id="main">`.
- Route files live in `app/routes/` (placeholders exist; replace the component, **keep the `meta` export** or improve it with `pageMeta` from `src/lib/seo.ts`).

## How to build a page
1. Read the old HTML + JS + the screenshots of that page.
2. Make components in `src/components/<Name>/<Name>.tsx` with a `<Name>.module.css` next to it. Copy the old CSS rules **verbatim** into the module (same values; class names become camelCase). Keep the same DOM structure (wrappers, order) so layout is identical. Keep the cascade: if the old rule was `.a .b {}` write it the same way inside one module, or pass a `className` into the shared component.
3. Colours/spacing come from the CSS variables in `src/styles/tokens.css` (`var(--espresso)`, `var(--m)`...). Do not hard-code new values. Avoid inline `style=` (use classes); the only allowed inline style is a truly dynamic value (a colour swatch's background).
4. Text is escaped by React. Never use `dangerouslySetInnerHTML`.
5. Images: always `<Img name="cat-sets" ... />` (srcset, width/height, lazy). Above-the-fold hero: `priority`. Files are in `public/img/<name>-<480|800|1200|1600>.webp`.
6. Prices use `formatMoney(price, region)` from `src/lib/format.ts` (region from `useRegion()`), Indian rupees by default.
7. TypeScript strict, no `any`. ESLint (incl. jsx-a11y) must stay clean: labels on inputs, buttons have text, no click handlers on non-interactive elements.

## Keep these ids (the visual and end-to-end tests drive the page with them)
`#region` `#bag-btn` `#bag-count` `#search-btn` `#menu-btn` `#q` `#results` `#toast` `#overlay` `#bag` `#checkout` `#search` (already in the shell).
Collection: `#tabs` (each tab a button with `data-t="<category>"`), `#open-filter`, `#filter` (the drawer), `[data-k="<group>"] [data-v="<value>"]` inside it, `#clear` (Clear all), `#show` (Show N pieces button), `#count`, `#applied`, `#undo`, `#undo-btn`, `#grid`.
Product: `#sizes [data-s="M"]`, `#ticks [data-l="56"]`, `#add`, `#save`, `#wa`, `#sticky`, `#fit`, `#p-name`, `#facts`, `#deliv-text`, `#wear`.
Checkout: `#form` `#mobile` `#send-otp` `#otp` `#otp-ok` `#gmobile` `#gemail` `#email` `#name` `#addr` `#pin` `#city` `#state` `[name=pay][value="UPI|Card|Cash on delivery"]` `#upi` `#gst-toggle` `#gstin` `#wa-upd` `#place` `#cod-opt` `#totals` `#lines`.
Account: `#m` `#o` `#go` (sign in), buttons named Orders / Exchanges / Saved / Details, `#x-item` `#x-why` `#x-size` `#x-len` `#x-go`, `#d-n` `#d-a` `#d-save` `#out`.
Help: `#hq` (search), details ids `sizing` `delivery` `cod` `exchanges` `care`. Atelier: `#book` (the section), `#call` (form), `#n` `#m` `#t` `#w`.
Journal / 404: `#nf-form`, `#s`.
Elements may carry extra ids/classes; keep the ones above exactly.

## Routes and URLs (old -> new)
`index.html` -> `/` · `collection.html?tab=hijabs` -> `/collection?cat=hijabs` · `collection.html?f=sleeve:full` -> `/collection?sleeve=full` (also `length`, `lining`, `sheer`; several values with commas) · `product.html?id=mehr` -> `/product/mehr` · `checkout.html` -> `/checkout` · `confirmation.html?o=ZAY-123456` -> `/confirmation?o=ZAY-123456` · `account.html#exchanges` -> `/account#exchanges` · `atelier.html#book` -> `/atelier#book` · `help.html#sizing` -> `/help#sizing` · `journal.html` -> `/journal` · `journal-article.html` -> `/journal/how-to-find-your-purdah-length` · `404.html` -> any unknown path.
Use `<Link>` from `react-router` for internal links, a plain `<a>` (`target="_blank" rel="noopener noreferrer"`) for WhatsApp (`waLink()`).

## Commands (run inside `web/`)
- `npm run typecheck` and `npm run lint` must be clean (0 errors) before you finish.
- Build your own copy so you do not clobber other builds: `BUILD_DIR=build-<yourname> npm run build`.
- Preview it: `BUILD_DIR=build-<yourname> node scripts/serve.mjs <port>` (use the port given in your brief), in the background.
- Capture your pages: `BASE_URL=http://127.0.0.1:<port> OUT_DIR=current-<yourname> ONLY=home,product node tests/visual/capture.mjs react` (ONLY = words contained in the screenshot names; list in `reference-shots/`).
- Compare: `CUR_DIR=current-<yourname> VIS_OUT=visual-diff-<yourname> ONLY=home,product node tests/visual/compare.mjs`. Target: every shot of your pages within 2% (the old site's own text is the reference). Look at the PNGs in `visual-diff-<yourname>/` and fix real differences. Note any difference you accept and why.
- Delete your own `build-<yourname>`, `current-<yourname>`, `visual-diff-<yourname>` folders at the end.

## Rules for parallel work
Other helpers are building other pages at the same time. Only create and edit files for your own pages and components. If you must change a shared file (anything in `src/components` you did not create, `src/styles`, `src/lib`, `src/features`, `src/api`, `app/root.tsx`), keep the change minimal and additive and list it in your final report. Do not run `git commit`; the lead commits.
