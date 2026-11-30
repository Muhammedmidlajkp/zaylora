# Research notes, batch 02

Method and limits: Pages were read as text through WebFetch (structure, labels, URLs, copy patterns) plus WebSearch. WebFetch cannot see CSS, so font families, sizes, colours, motion and exact grid columns are "not verified" unless stated. The Playwright browser was shared with other sessions (it navigated to unrelated sites mid-run), so no trustworthy screenshots were saved; research/shots/ has nothing from this batch. Several fetches returned HTTP 429 (Studio Nicholson collection and product, Casablanca collection and product, Rejina Pyo collection and product, Acne collection) and Celine returned 403. Bag and checkout were not reachable for any site, so that heading says "not verified" throughout, except where a drawer was seen in navigation text. Observed 2026-11-29; regional storefronts (HK, IN, GB) were served.

---

## 1. Zimmermann (zimmermann.com; zimmermannwear.com redirects here)

**Header and navigation:** Centred wordmark with a utility strip above (region, currency, boutiques, contact) and a long primary list (New Arrivals, Ready To Wear, Swim & Resort, Dresses, Denim, Bags, Shoes, Accessories, Collections, Sale), each opening a mega menu of sub-categories. Mobile collapses to a short Shop / Help / About / Follow list.
**Hero:** Full-width campaign image (seaside model, Resort Swim 2027) with two plain calls to action, "Shop" and "Explore the Collection".
**Typography scale and pairing:** Headings appear uppercase and widely spaced with underline rules; families and sizes not verified.
**Grid and whitespace:** Full-bleed image blocks alternate with a numbered product row; column counts not verified.
**Product cards:** Primary image swaps to a larger or on-model alternate; bold product name with colourway in the title; some cards carry a small "Campaign" or "Runway" tag; Add to Bag and a "select a size" prompt sit on the card.
**Collection page and filters:** Left "Refine" panel with Category, Colour, Size, Material, Sleeve, In Stock and Clear All; sort by price only; a "Model view / Item view" toggle above the grid is a nice detail.
**Product page layout (gallery, size and fit, add to bag):** Numbered thumbnails beside a main image, sizes 0-4 plus a size-guide modal with AU/UK/EU/US/IT/FR conversions, a "fits true to size" line with the model's height and size, then Add to Bag and "Find in Boutique". Accordions for details, care, shipping, returns; a "Shop the Look" block with mini add-to-bag rows; Recently Viewed below.
**Bag and checkout:** Bag icon in header; the rest not verified.
**Motion and micro-interactions:** Image swap on cards implied; anything else not verified.
**Image art direction:** Sun-lit, romantic resort imagery with a model in landscape; flat-lay and detail shots paired with on-model ones; precise crop not verified.
**Colour use:** Not verified from code; imagery is warm, cream and soft-print led.
**Footer:** "Join Us" email sign-up first, then Shop / Help / About / Follow columns and country selector; legal notices in collapsible panels.
**Mobile patterns:** Simplified menu list; other behaviour not verified.
**What makes it feel premium:** Campaign photography does the selling, copy is minimal, and fit information is very precise (model stats, multi-region size tables).
**What to avoid:** Unrendered template placeholders ("[GEOIP_DETECTED_COUNTRY]") appeared in overlays, and the long mega-menu list is heavy.
Reusable for ZAYLORA: A "model view / item view" toggle on the collection grid so shoppers choose between styled and clean imagery.

---

## 2. Brunello Cucinelli (brunellocucinelli.com)

**Header and navigation:** The corporate homepage uses a single "Menu" toggle opening numbered, nested sections (life, family, company, press) rather than a shop nav; the logo has light and dark variants for different backgrounds. The shop lives on a separate boutique domain (shop.brunellocucinelli.com), not checked.
**Hero:** Full-width image with one centred philosophical quote and a single uppercase "Explore" button.
**Typography scale and pairing:** Sentence-case section titles with a thin rule underneath, uppercase button labels; families and sizes not verified.
**Grid and whitespace:** Single-column stack of full-bleed modules (image, title, tagline, button), mobile-first; very generous vertical rhythm.
**Product cards:** None on the homepage; boutique not verified.
**Collection page and filters:** Not verified.
**Product page layout:** Not verified (separate boutique domain).
**Bag and checkout:** Not verified.
**Motion and micro-interactions:** Logo colour switching by background is the only behaviour indicated; not verified further.
**Image art direction:** Not verified visually; text suggests campaign and values-led imagery.
**Colour use:** Not verified; only black and white logo variants are indicated.
**Footer:** Short link list (boutique, investor relations, contacts, legal), social icons, language selector (English, Italian, Chinese, Japanese).
**Mobile patterns:** One-column modules and a single menu toggle.
**What makes it feel premium:** Restraint: one idea per screen, a quote instead of a sale banner, one button.
**What to avoid:** Hiding the shop on a different domain breaks continuity and makes the storefront unreachable from the brand page.
Reusable for ZAYLORA: A hero with one short line of brand philosophy and one uppercase button, with no promo clutter.

---

## 3. Studio Nicholson (studionicholson.com)

**Header and navigation:** Rotating announcement bar above a main bar (Woman, Man, Looks, Journal; search, wishlist, account, bag) with a small utility row and region selector; mega menus include "By Collection", a "Featured" column and image tiles; mobile uses nested panels with back arrows.
**Hero:** A pair of large image tiles (Women / Men New Collection), followed by an editorial feature with a one-line caption.
**Typography scale and pairing:** Banner and section titles in uppercase, body in sentence case with short editorial blurbs; families not verified.
**Grid and whitespace:** Two-up image grid, then four-up product rows, then horizontal rollover cards and stacked journal teasers.
**Product cards:** Second image on hover, small "New In" tag, name, price; size chips and "Quick Add" appear on hover with dual UK/IT sizing.
**Collection page and filters:** Not verified (429 error); collection URLs follow /collections/<name> with separate women's and men's lists.
**Product page layout:** Not verified (429 error).
**Bag and checkout:** Bag at /cart; payment note lists Apple Pay, PayPal, Klarna; rest not verified.
**Motion and micro-interactions:** Hover image swap, hover size chips; a 10% newsletter modal fires on load.
**Image art direction:** Not verified visually; product names are muted colourways (Parchment, Loden, Charcoal), suggesting a quiet tonal palette.
**Colour use:** Likely neutral and monochrome (inference from colour names and logo asset names).
**Footer:** Newsletter, then Company / Support / Legal / Social columns, loyalty and "Try before you buy" cards, secure payment row.
**Mobile patterns:** Layered slide menu with back arrows.
**What makes it feel premium:** Product naming (Freeman, Walton, Barrow), tonal colour names and short editorial lines instead of discount language.
**What to avoid:** Newsletter modal on first load and a busy announcement bar dilute the calm.
Reusable for ZAYLORA: Hover-reveal size chips with a "Quick Add" so a card can convert without a page load.

---

## 4. Nanushka (nanushka.com)

**Header and navigation:** Not verified; the fetch returned only the page title, and web search found no usable review.
**Hero:** Not verified.
**Typography scale and pairing:** Not verified.
**Grid and whitespace:** Not verified.
**Product cards:** Not verified.
**Collection page and filters:** Not verified.
**Product page layout:** Not verified.
**Bag and checkout:** Not verified.
**Motion and micro-interactions:** Not verified; a search result mentions an "about us" page with a click-on-the-notes interaction, details not seen.
**Image art direction:** Not verified.
**Colour use:** Not verified.
**Footer:** Not verified.
**Mobile patterns:** Not verified.
**What makes it feel premium:** Not verified. Site appears to be JavaScript rendered and not readable by the text fetcher.
**What to avoid:** Not verified.
Reusable for ZAYLORA: Not verified; revisit with a live browser (suggest a manual pass).

---

## 5. Ganni (ganni.com, en-in storefront)

**Header and navigation:** Two stacked promo banners, then a horizontal nav (New Arrivals, Bags, Ready-to-Wear, Shoes, Accessories, Gifts, Ganni World) with grouped mega menus (Categories, Icons, Collections, Collaborations); utilities include wishlist, account, bag count, store locator, search, region selector.
**Hero:** Carousel of full-width lifestyle slides, each with a short heading and a "Discover now" link.
**Typography scale and pairing:** Not verified.
**Grid and whitespace:** Horizontal product carousels on the homepage; collection grid is 20 products per page.
**Product cards:** Multi-image carousel (packshot plus model), "Quick buy" overlay, "New" badge, up to about four colour swatches with a "+N" overflow, name and price.
**Collection page and filters:** Filters for colour, print and material with a live "View Items (N)" count; sort (Recommended, price, Most Popular, Newest); numbered pagination plus "Show more products"; sub-category chip bar, editorial "Must-haves" copy, FAQ accordion and "Keep Exploring" links for SEO.
**Product page layout:** Thumbnail set beside larger views, "Shop The Look", colour swatches that link to separate pages, size dropdown with size-guide link, quantity 1-10, then Add to cart; accordions for Size & Fit (dimensions), Details, Care guide with icons; "Complete the look" carousels; stock-alert and in-store availability options.
**Bag and checkout:** Not verified.
**Motion and micro-interactions:** Carousels, image-swipe on cards, quick-buy overlay; details not verified.
**Image art direction:** Playful, colour-forward lifestyle shots with bold seasonal styling (inferred from slide titles; not visually verified).
**Colour use:** Not verified from code.
**Footer:** Newsletter with a long form (birthday, phone, SMS), Help / legal / corporate columns, B Corp mark, social links.
**Mobile patterns:** "Open Main Navigation" control; carousels skip links; deeper behaviour not verified.
**What makes it feel premium:** Strong icon-product storytelling (Bou, Kat, Posy bags) and care/fit detail rendered as icons.
**What to avoid:** Stacked promo banners, 15% first-order line repeated on every card, and a very long sign-up form feel discount-led, not luxurious.
Reusable for ZAYLORA: Live "View Items (N)" count on each filter so shoppers see the result before applying.

---

## 6. Casablanca (casablancaparis.com)

**Header and navigation:** Dismissible announcement bar (private sale, complimentary delivery), main nav (New Arrivals, Men, Women, Kidswear, Gift Cards, Fashion Shows, The World of Casablanca), utilities for login, stores, search and cart; mega menus by Clothing, Footwear, Bags, Accessories.
**Hero:** Single large image linking to New Arrivals; desktop layout not verified.
**Typography scale and pairing:** Uppercase section headings ("Autumn Winter 2026", "The Gift Edit"), title-case product names; families not verified.
**Grid and whitespace:** Horizontal product rows and category tile blocks; columns not verified.
**Product cards:** Several image views, name, price in euros, colour count, small tags (New In, Exclusive, Unisex).
**Collection page and filters:** Not verified (429 error); collection URLs by season (aw26, pre-fall) and by line (polo, kidswear).
**Product page layout:** Not verified (429 error). Product slugs are long and code-led.
**Bag and checkout:** Cart icon; rest not verified.
**Motion and micro-interactions:** Not verified.
**Image art direction:** Not verified visually.
**Colour use:** Not verified from code; product names mention navy, white, green, brown.
**Footer:** Support, Company, Legal columns, members-club sign-up, payment icons, country selector.
**Mobile patterns:** Mobile-specific hero image served; rest not verified.
**What makes it feel premium:** "The World of Casablanca" and Fashion Shows sections frame the brand as a universe, not just a shop.
**What to avoid:** Sale and code promotions in the top bar compete with the brand tone.
Reusable for ZAYLORA: A "World of ZAYLORA" nav item for stories and runway, separate from shopping categories.

---

## 7. Rejina Pyo (rejinapyo.com)

**Header and navigation:** Skip link, mega-menu with Shop, Artwork & Furniture, Explore, Campaigns, Archive, Collaborations, Exhibitions, Stores; search, wishlist, login, bag; region selector. Sticky behaviour not verified.
**Hero:** A seasonal headline ("The Shape of Winter") over two images with an uppercase "Explore new arrivals" link.
**Typography scale and pairing:** Title-case headings, uppercase call to action; families not verified.
**Grid and whitespace:** Horizontal image-tile carousels with arrows for shoes and objects; journal article cards.
**Product cards:** Image plus a descriptive name carrying material and colour ("Panelled Strap Boot Leather Smoke Grey"); price and add controls not shown in the fetch.
**Collection page and filters:** Not verified (429 error).
**Product page layout:** Not verified (429 error).
**Bag and checkout:** Bag counter in header; rest not verified.
**Motion and micro-interactions:** Arrow-driven carousels; rest not verified.
**Image art direction:** Not verified visually; mixes fashion with art, furniture and Korean objects.
**Colour use:** Not verified.
**Footer:** Store addresses, returns portal, size guide, FAQ, social links, large country selector.
**Mobile patterns:** Not verified.
**What makes it feel premium:** Cross-category storytelling (art, objects, journal, stores) gives a curated, gallery-like feel.
**What to avoid:** A very broad top nav (eight items) dilutes focus on shopping.
Reusable for ZAYLORA: Product names that state material and colour in plain words, in a consistent order.

---

## 8. Acne Studios (acnestudios.com, India storefront)

**Header and navigation:** Skip links, centred logo, short primary nav (Woman, Man, Bags, Scarves, Gifts, Search) opening mega panels with Back and Close controls; Account and Bag open as slide-in panels; chat, phone and email options in a secondary row.
**Hero:** No single banner; a set of large image tiles (gift guides, new arrivals, scarves), each with a plain "> Shop" link.
**Typography scale and pairing:** Title-case headings with a dashed underline, uppercase for a few banners; families not verified.
**Grid and whitespace:** Multi-column image tile grid, four-up "Discover More", image-with-caption news items; columns not verified.
**Product cards:** Image, title and "> Shop" link at module level; card details not verified.
**Collection page and filters:** Not verified (404 on the guessed URL). Real paths follow /woman/new-arrivals/ style.
**Product page layout:** Not verified.
**Bag and checkout:** Bag opens as a slide-in panel (from navigation text); checkout not verified.
**Motion and micro-interactions:** Slide-in panels for bag and account; rest not verified.
**Image art direction:** Not verified visually; alt text describes seasonal still life of garments.
**Colour use:** Not verified.
**Footer:** Contact block with service hours, Help / Client services / Company columns, newsletter, social, cookie settings.
**Mobile patterns:** Not verified.
**What makes it feel premium:** Few nav items, tile-led home with one-word actions, and a human contact block in the footer.
**What to avoid:** Bag counter shown as "00" and dashed rules are stylistic quirks that only work with a strong identity.
Reusable for ZAYLORA: Bag and account as slide-in side panels so shoppers never leave the page.

---

## 9. Celine (celine.com)

**Header and navigation:** Not verified; site blocked automated access (HTTP 403).
**Hero:** Not verified.
**Typography scale and pairing:** Not verified.
**Grid and whitespace:** Not verified.
**Product cards:** Not verified.
**Collection page and filters:** Not verified.
**Product page layout:** Not verified; a 2017 trade article notes multiple angle shots per bag.
**Bag and checkout:** Not verified.
**Motion and micro-interactions:** Not verified.
**Image art direction:** Not verified.
**Colour use:** Not verified.
**Footer:** Not verified.
**Mobile patterns:** Not verified.
**What makes it feel premium:** Per secondary sources only: a deliberately minimal, flexible design system (from the 2017 launch), and a 2026 audit calls the site beautiful but thin on product data.
**What to avoid:** Thin product data hurts discovery and AI shopping agents (per the 2026 audit; not independently verified).
Reusable for ZAYLORA: Not verified; keep a spare design-system principle: minimal frame, rich product data.

---

## 10. Valentino (valentino.com, en-in storefront)

**Header and navigation:** Top bar with logo, country selector, store locator, customer care; uppercase main nav (Sale, New Arrivals, Rockstud, Women, Men, Bags, Gifts, V-Universe) with multi-column mega menus plus image tiles; My Account opens a drawer.
**Hero:** Slide carousel, each slide with a headline, short description and "Shop Now" or "Discover More"; a separate Cruise 2027 block with Women / Men entries.
**Typography scale and pairing:** Uppercase for nav, calls to action and labels; families not verified.
**Grid and whitespace:** "Highlights" grid of image tiles by gender and category; columns not verified.
**Product cards:** Status tag (Online exclusive, New arrival), name, price, and an action that changes by stock (Add To Bag, Pre-order, Notify me, Check availability).
**Collection page and filters:** Not verified.
**Product page layout:** Main image with zoom controls and "Shop the Look", seven or more thumbnails, colour swatch, sizes 35-42 in half steps with size guide, then stock-aware buttons; PayPal, Apple Pay and Klarna express options, boutique availability and a gift option; description accordion.
**Bag and checkout:** Express wallets on the product page; full checkout not verified.
**Motion and micro-interactions:** Hero slides, zoom controls; rest not verified.
**Image art direction:** Not verified visually.
**Colour use:** Not verified; icon names suggest black on light (inference).
**Footer:** Help, Services, Company, Legal columns, app badges, WeChat block, cookie settings.
**Mobile patterns:** Not verified.
**What makes it feel premium:** Stock-aware actions (notify, pre-order, boutique check) and a hero-led home with one named icon product line.
**What to avoid:** Raw template strings ("{0} and {1}", error keys) and a contact form with file uploads embedded in the product page add noise.
Reusable for ZAYLORA: A single primary button that adapts to stock (Add to Bag, Notify me, Pre-order) so the page never dead-ends.
