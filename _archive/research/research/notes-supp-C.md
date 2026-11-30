# ZAYLORA research notes, supplement C

Method: HTTP checks with curl, then Playwright in an isolated context per capture (1440x900 desktop, 390x844 mobile with touch). Computed fonts, sizes and colours were read from the DOM; screenshots are in shots/ as `suppC-<site>-<home|product|collection>-<desktop|mobile>.png` (internal reference only). Cookie, country and newsletter overlays were not dismissed, so several shots show the overlay and the page behind it dimmed. Nothing was added to the bag; motion, bag and checkout are "not verified" unless stated. Sites are chosen from sites-replacements.csv (Awwwards listings: Stine Goya, Fabienne Chapot) plus best-fit shops. Notes are in my own words.

---

## 1. Hanifa (hanifa.co) - shop
**Header and navigation:** Slim 60px bar in a muted mauve on collection and product pages: grid icon, Shop and Explore on the left, centred wordmark, Search and Bag count on the right, all small tracked uppercase mono type (Chivo Mono, 13px, about 2px tracking). A vertical side strip carries an anniversary line.
**Hero:** Home opens on a deep oxblood field with an enormous white wide-set wordmark spanning most of the width, then a full-bleed film of a brick building below it; no headline copy or button above the fold.
**Typography scale and pairing:** Instrument Sans for headings (product title about 29px semibold, collection banner 61px regular), Chivo for body at 16px, Chivo Mono for labels and nav. Grotesque plus monospace pairing.
**Grid and whitespace:** Four-column product grid divided by hairline rules, with an inset left edge and a filter-and-sort strip with an item count ("107 pieces"). Warm off-white background (about #FDFCFA).
**Product card:** Full-length figure cut out on a pale tile, name left and price right in small type, a small plus control at the bottom right of the tile (quick add, inferred from the icon). Prices were shown in rupees for the India region.
**Collection page and filters:** Single filter-and-sort trigger with piece count; filter contents not verified.
**Product page:** Two-pane layout: thumbnail rail plus large image left, details right with stock line ("ships within 1-3 business days"), colour, size row (up to 3XL, extended sizing), size guide link, full-width add to bag, bullet feature list and accordions. Newsletter modal blocked part of the view.
**Motion:** Home uses video; other motion not verified.
**Mobile:** Not verified beyond the screenshots captured (suppC-hanifa-*-mobile.png).
**Premium cues:** Oversized wordmark as the whole hero, one oxblood and one blush tone, mono micro-labels, extended sizing shown plainly.
**Avoid:** A 10% off modal that fires on first load over the product and collection views; sale-tinted banner at the top of the collection.

## 2. Fabienne Chapot (fabiennechapot.com) - shop (Awwwards-listed)
**Header and navigation:** Purple countdown promo strip, then a bar with menu icon and three links left, bold sans wordmark centred, Search, Sign in, Wishlist and Bag right. Helvetica Neue 12px uppercase.
**Hero:** Home hero not captured clearly (country modal on top); on mobile the first view is a model photo with a "Shop the look" tag.
**Typography scale and pairing:** Helvetica Neue in light weight throughout (18px headings, 12px body), product title in a different light grotesque (PP Eiko, 18px).
**Grid and whitespace:** Four-up edge-to-edge image grid with no gutters, sub-category chip row under the title, and a view switch for 4 or 6 columns and Model or Product imagery.
**Product card:** Full-bleed studio photo on warm grey, name plus a small "New" tag and price below, a tiny colour swatch at right and a thin progress bar showing image count.
**Collection page and filters:** Title with count (21), "Filter & Sort" expander, chip row of categories, columns toggle and Model/Product toggle: a useful pattern.
**Product page:** Title, add to bag, wishlist and notify-me-when-back-in-stock actions; many images (about 30). Layout details not verified beyond the DOM.
**Motion:** Not verified.
**Mobile:** Header folds to menu plus search icon, centred wordmark, wishlist and bag; country and language sheet rises from the bottom.
**Premium cues:** Edge-to-edge photography, light weight type, calm neutral backdrop for models.
**Avoid:** Country modal blocking first view, a countdown promo strip.

## 3. Stine Goya (stinegoya.com) - shop (Awwwards-listed)
**Header and navigation:** Dark promo bar, then a transparent header over the hero with a light serif wordmark left and uppercase links (news, clothing, accessories, dresses, festive edit, gift guide, journal) plus utility icons. Danish locale served first.
**Hero:** Full-bleed photograph of a model against a harbour scene; heavily covered by a region prompt and a large cookie panel in my capture.
**Typography scale and pairing:** Rise (a high-contrast serif) in uppercase at 12px nav, 24-28px headings; body in AkkuratMono at 14px. Serif and monospace pairing.
**Grid and whitespace:** not verified (overlays).
**Product card:** not verified.
**Collection page and filters:** not verified (guessed collection URL returned 404).
**Product page:** Title in uppercase serif 24px, a "notify me" state for an unavailable item, wishlist heart, and about 21 images on the page.
**Motion:** not verified.
**Mobile:** not verified beyond screenshots.
**Premium cues:** Serif wordmark and uppercase serif headings against a mono body, giving an editorial voice.
**Avoid:** Cookie panel that takes half the screen with long uppercase legal copy in mono; stacked region and cookie dialogs.

## 4. Gabriela Hearst (gabrielahearst.com) - shop
**Header and navigation:** Announcement strip with arrows; a header with Menu on the left, a thin spaced-out serif wordmark centred, Search and Cart right. The nav is minimal and menu-first.
**Hero:** Full-bleed, full-height campaign photograph (a model in a long shearling coat) with a short centred title and an outlined "Explore the Collection" button; on mobile the same image fills the viewport.
**Typography scale and pairing:** Univers throughout (16px body, 18px product title light), with an airy wordmark. Pairing not verified beyond that.
**Grid and whitespace:** not verified.
**Product card:** not verified.
**Collection page and filters:** not verified.
**Product page:** Title in light 18px Univers; images and buttons were not found by my selectors, so gallery, size and bag controls are not verified.
**Motion:** not verified.
**Mobile:** Header compresses to Menu, wordmark, Search, Cart; full-viewport hero image with centred caption.
**Premium cues:** One large image, one outlined button, spaced wordmark, no clutter.
**Avoid:** An accessibility launcher badge floating over the hero (third-party widget look).

## 5. Dries Van Noten (driesvannoten.com) - shop
**Header and navigation:** 55px header, Akzidenz-Grotesk 11px uppercase with about 1px tracking, with account, contact and stores utilities and mega-menu panels listing collections and gifts. A cookie layer covers the first view.
**Hero:** Not verified (cookie layer plus blur); the home shows two large tiles side by side, one a floral image and one a product close-up.
**Typography scale and pairing:** Akzidenz-Grotesk Pro at 13px body with 0.5px tracking; very small scale throughout.
**Grid and whitespace:** Image-heavy pages (more than 100 images on the product page).
**Product card:** not verified.
**Collection page and filters:** not verified (guessed URL was 404).
**Product page:** Large price plus an "Add to bag" button seen on a fragrance item; further layout not verified.
**Motion:** two video elements on home; behaviour not verified.
**Mobile:** not verified beyond screenshots.
**Premium cues:** Tiny, tracked grotesque and a split two-image home.
**Avoid:** Heavy cookie banner that blurs the whole first screen.

## 6. Anamika Khanna (anamikakhanna.com) - editorial-brand shop
**Header and navigation:** Hamburger left and search right over a full-viewport hero; menu entries include Women, Men, Bags, Collaborations and a list of past show pages.
**Hero:** Full-bleed runway video (India Couture Week 2026) with left-aligned caption, unmute button, arrows and two-dot pager.
**Typography scale and pairing:** One serif-style display face (ABChanel Corpo) in 16-30px; sparse.
**Grid and whitespace:** not verified.
**Product card:** not verified.
**Collection page and filters:** not verified (guessed URL returned 404).
**Product page:** not verified.
**Motion:** Autoplaying runway video with sound toggle and carousel.
**Mobile:** Captured home only (suppC-anamika-home-mobile.png); detail not verified.
**Premium cues:** Show-first presentation, runway as hero.
**Avoid:** Chat-widget bubble with unread badge over the hero.
