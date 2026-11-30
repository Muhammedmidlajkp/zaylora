# Research notes, batch 06

Method and limits: pages were read through WebFetch, which returns structure and copy only, without CSS or rendered visuals. Typefaces, exact colours, spacing values and animation behaviour are therefore "not verified" unless stated, and anything inferred from markup is flagged as inferred. No Playwright screenshots were taken (research/shots/ is empty). Several collection and product pages returned HTTP 429 (rate limit) and were not read; those are marked.

---

## 1. Seed Jewelry (seedjewelry.com)

**Header and navigation:** Slim announcement bar above a header with logo, search, region selector (UAE, AED, EN), wishlist and bag. A mega-menu splits into named collections, jewellery by category and About, with a contact panel offering WhatsApp, appointment booking and boutique finder.
**Hero:** Full-width image with a short poetic headline about the earth and refinement, plus two calls to action (explore collections, view all jewellery). Exact crop and overlay treatment not verified.
**Typography scale and pairing:** Large display section titles with smaller taglines beneath, short body copy and small price text. Typefaces not verified.
**Grid and whitespace:** A four-card best-seller row, then alternating image-and-text collection bands with previous/next controls, a three-point trust strip and a two-column story block. Spacing values not verified.
**Product cards:** Image with a second alternate view, linked title, a one-line spec (metal, weight, cut), price in "Dhs.", and a "Choose options" button on configurable pieces. A launch-price tag marks promoted items.
**Collection page and filters:** Not verified (429 error); only the collection URL structure by line and by category is confirmed.
**Product page layout:** Not verified (429 error).
**Bag and checkout:** Not verified; bag icon in header only.
**Motion and micro-interactions:** Carousel controls for collections; hover image names in the markup suggest hover swaps (inferred).
**Image art direction:** Not verified visually; alt text suggests pieces shown in more than one wear mode (pendant and brooch).
**Colour use:** Not verified; a white logo variant hints at a dark or image-led header (inferred).
**Footer:** Logo plus four columns (collections, about, contact, Instagram) and a legal row with shipping and returns.
**Mobile patterns:** Not verified.
**What makes it feel premium:** Complimentary delivery and no-duties messaging, appointment booking and spec-led product detail signal a considered, service-driven jewellery house.
**What to avoid:** A launch discount bar and a "Launch Price" label cheapen a luxury tone.

Reusable for ZAYLORA: a three-point trust strip (delivery, duties, craft) placed right after best sellers.

---

## 2. Deadly Ponies (deadlyponies.com)

**Header and navigation:** Promo bar, then four primary items (Bags, Shoes, Accessories, Gift Shop) each opening a mega-menu with a category list and two image tiles. Utilities are search, account, cart and a currency switcher.
**Hero:** No single hero identified; entry points are image tiles (new arrivals, wallets, shoes, gifts). Not verified visually.
**Typography scale and pairing:** Not verified.
**Grid and whitespace:** A four-tile category grid followed by a row of feature cards (loyalty, transparency, stores, journal, shipping).
**Product cards:** Not verified (no card data in the text).
**Collection page and filters:** Not verified (429 error).
**Product page layout:** Not verified (429 error).
**Bag and checkout:** The cart appears to be a dismissible drawer with an order-note field and a "Saving..." state (inferred from strings).
**Motion and micro-interactions:** Async "Loading availability..." for in-store stock suggests live stock panels.
**Image art direction:** Not verified.
**Colour use:** Not verified.
**Footer:** Four columns (care, about, legal, follow), newsletter with a first-order offer, B Corp mark.
**Mobile patterns:** Separate mobile banner tiles are served from the markup (the "Black Friday" tile appears only in the mobile set).
**What makes it feel premium:** Free express shipping, virtual styling booking and a transparency blog read as confident, service-rich retail.
**What to avoid:** Stacked promos (Black Friday, first-order discount) and many top-level shortcuts dilute focus.

Reusable for ZAYLORA: a "Book virtual styling" entry in the footer care column.

---

## 3. Agnes Toth (agnestoth.com)

**Header and navigation:** Wordmark with an "est. Budapest" tagline, four items (Bespoke Atelier, Our World, The Artist, Shop), login, cart count, currency selector and a persistent "Enquire" link.
**Hero:** A headline reading as a house statement about embroidery with italic emphasis, a founder quote, a full-width image and two large category cards (handbags, accessories).
**Typography scale and pairing:** Large display headings with short rule lines, spare body copy, italics for emphasis, oversized numerals and Roman numerals for steps. Typefaces not verified.
**Grid and whitespace:** Alternating sections: carousel plus five-card grid per collection, a four-step bespoke strip, a stats band, a three-up collection row, a timeline and a ten-tile Instagram grid.
**Product cards:** Front and detail images, name and collection label.
**Collection page and filters:** Not verified (not fetched).
**Product page layout:** Not verified (not fetched).
**Bag and checkout:** Not verified; cart counter in header only.
**Motion and micro-interactions:** Carousels; front-to-detail image pairs suggest hover reveals (inferred).
**Image art direction:** Not verified visually; colourways are named like pigments (peach and cream, ultramarine, sage).
**Colour use:** Not verified for the interface.
**Footer:** Four link columns, showroom address and hours, newsletter with a human check.
**Mobile patterns:** Separate mobile menu markup (inferred).
**What makes it feel premium:** Craft proof as numbers (stitch counts, one piece per edition) and a four-step commission journey make effort visible.
**What to avoid:** Very long homepage with duplicated Instagram grid and a bureaucratic funding notice in the footer.

Reusable for ZAYLORA: a numbered craft strip (consultation, design, make, delivery) for made-to-order pieces.

---

## 4. Zeyra Glow (zeyraglow.com)

**Header and navigation:** Minimal: logo, "Our story", "Shop" and a cart drawer with an empty state.
**Hero:** Star-rating row, plain-language headline, one line of ritual-led subcopy, a "Shop now" button and a scroll cue to the shop anchor.
**Typography scale and pairing:** Large headline, short intro, product names as sub-headings. Typefaces not verified.
**Grid and whitespace:** Four product cards in a row, an editorial brand block and a three-tile Instagram row.
**Product cards:** Two images (jar and texture), name, short descriptor and AED price.
**Collection page and filters:** Shop page has two small sections of two cards each; no filters or sorting found.
**Product page layout:** Four-image gallery (jar, texture, in use, box), subtitle with volume, price, quantity stepper and "Add to cart", a "Pair with" card, short feature claims, "Good to know", "Application" and "Ingredients" blocks with small images, and a "Complete the collection" row.
**Bag and checkout:** Cart drawer only; checkout not reached.
**Motion and micro-interactions:** Not verified.
**Image art direction:** Jar-plus-texture pairing on every card is confirmed; lighting and palette not verified.
**Colour use:** Not verified.
**Footer:** Logo, products, pages, legal, phone, email, Instagram.
**Mobile patterns:** Not verified.
**What makes it feel premium:** Small, edited range and calm copy; no discount noise.
**What to avoid:** No filters is fine at four products but would not scale; star rating above the headline is a mass-market cue.

Reusable for ZAYLORA: pair every product card with a second texture or fabric detail image shown on hover.

---

## 5. Thebe Magugu (thebemagugu.com)

**Header and navigation:** Links to Shop, Collections, Projects and "visit us"; dropdowns carry thumbnails of looks. Search, account and cart (opens as a side panel) at the right.
**Hero:** Full-width image, a short uppercase headline and one button, followed by editorial bands (large image, uppercase title, one or two sentences, one button such as shop, pre-order, watch the film).
**Typography scale and pairing:** Uppercase titles with a dashed underline, sentence-case body, uppercase buttons. Typefaces not verified.
**Grid and whitespace:** Product sections titled by drop (new arrivals, holiday, essentials) interleaved with editorial bands; some bands use two side-by-side images.
**Product cards:** Image carousel per card, uppercase name, rand price and a Quick View link.
**Collection page and filters:** Not verified (429 error).
**Product page layout:** Not verified (not fetched).
**Bag and checkout:** Side-panel cart; account redirects to a Shopify-hosted login.
**Motion and micro-interactions:** Card image carousels; dropdown thumbnails.
**Image art direction:** Colour comes from garments (soft blue, ochre, deep red, black), implying a neutral interface that lets the clothes carry colour (inferred).
**Colour use:** Possibly monochrome or dark interface (inferred from white logo variants).
**Footer:** Uppercase brand statement, four columns, newsletter.
**Mobile patterns:** Desktop and mobile blocks duplicated in markup.
**What makes it feel premium:** Collections named like chapters, with film and journal links, treat clothing as cultural work.
**What to avoid:** Quick View and many carousels per card add friction; sale-price fields duplicating regular price.

Reusable for ZAYLORA: editorial bands that alternate a story image with a single shop button between product rows.

---

## 6. Cartier Into the Wild (cartier.com/en-fr/intothewild)

**Header and navigation:** Utility bar (country, language, contact, services), centred logo with a boutique locator, eight-item main menu with mega-menus of columns, featured tiles and "View all" links.
**Hero:** Only the campaign title was readable; layout and imagery not verified.
**Typography scale and pairing:** Uppercase labels in the footer suggest a restrained hierarchy; fonts not verified.
**Grid and whitespace:** Multi-column mega-menu grids confirmed; page grid not verified.
**Product cards:** Not verified.
**Collection page and filters:** Not verified.
**Product page layout:** Not verified.
**Bag and checkout:** Not verified.
**Motion and micro-interactions:** Transparent placeholder images imply lazy-loading with fade-in (inferred); overlays for location and newsletter.
**Image art direction:** Not verified.
**Colour use:** Not verified.
**Footer:** Four blocks (customer, company, legal, follow), social icons, foundation logos, location selector.
**Mobile patterns:** Not verified.
**What makes it feel premium:** Centred logo, boutique locator beside it and generous menu structure convey a maison.
**What to avoid:** Stacked modals (location, newsletter, shipping welcome) on arrival.

Reusable for ZAYLORA: a centred wordmark header with a "Find a boutique / book a fitting" icon beside it.

---

## 7. ANML KNDM (anmlkndm.com)

**Header and navigation:** Minimal top bar with five links (Home, Our Stories, News, Contact us, Founders Pack).
**Hero:** Large cause-led headline, a short tagline and a call to action for a limited pack with a "Sold out" badge and a 1-of-50 counter.
**Typography scale and pairing:** Bold display headings, small eyebrow labels (series number), huge numerals for stats. Fonts not verified.
**Grid and whitespace:** Single-column flow of full-width sections, two-up data comparisons and preset-amount pills.
**Product cards:** Paired thumbnails with captions; no conventional grid.
**Collection page and filters:** Not applicable / not verified.
**Product page layout:** Not verified.
**Bag and checkout:** Not verified.
**Motion and micro-interactions:** Loading screen; a light-reactive hidden print is described for a product (not confirmed on the site).
**Image art direction:** Not verified.
**Colour use:** Dark or high-contrast with an iridescent accent (inferred).
**Footer:** Statement, explore, help and legal links, closing slogan.
**Mobile patterns:** Not verified.
**What makes it feel premium:** Scarcity numbers and a single-minded story.
**What to avoid:** Cause statistics and donation pills would clash with a quiet luxury tone.

Reusable for ZAYLORA: a small "edition 12 of 50" counter on limited pieces.

---

## 8. Estudio Niksen (estudioniksen.com)

**Header and navigation:** Announcement bar (free shipping threshold), logo, search, EN/FR toggle, cart count; Shop opens a multi-level dropdown of categories and collections. A newsletter overlay appears.
**Hero:** Seasonal banner ("Fall Winter '26", drop number) with one button and two preview images.
**Typography scale and pairing:** Large editorial headings, conversational taglines, title-case product names. Fonts not verified.
**Grid and whitespace:** Long sequence: new arrivals carousel, shop-the-look, outerwear promo, projects, restocks, a denim feature, a collaboration and a newsletter.
**Product cards:** Uniform, with image, name, price and a "Bestseller" or "Just restocked" badge; two images (hover swap inferred).
**Collection page and filters:** Not verified (429 error).
**Product page layout:** Not verified.
**Bag and checkout:** "Added to cart" confirmation message exists; bag itself not verified.
**Motion and micro-interactions:** Carousel arrows, progressive image loading, modal overlays.
**Image art direction:** Lookbook imagery with model sizing notes beside looks.
**Colour use:** Clothing is earthy (brown, charcoal, khaki, navy, indigo, ivory); interface palette not verified.
**Footer:** Newsletter with a hand-drawn line illustration, store address and hours, grouped links.
**Mobile patterns:** Not verified.
**What makes it feel premium:** Seasonal drops and model sizing notes feel honest and considered.
**What to avoid:** A long page with many promotional blocks and a pop-up.

Reusable for ZAYLORA: "model is 175 cm, wears size S" captions on lookbook images.

---

## 9. OTTO Objects (ottoobjects.com)

**Header and navigation:** Small wordmark with a percent indicator (likely loader), numbered categories (01, 02, 03) with variant sub-menus, and Store, About, Cart (n) at the right.
**Hero:** Full-width product image with a one-line poetic headline, then multi-angle numbered images and a spec block ending in "Buy now".
**Typography scale and pairing:** Strong hierarchy, numbered steps, Roman numerals and a consistent dimension notation. Fonts not verified.
**Grid and whitespace:** Story beats alternating image and text, a three-up in-use row and a three-thumbnail closing collection row.
**Product cards:** Closing thumbnails only; no full card detail.
**Collection page and filters:** Not verified; the catalogue is only three object families.
**Product page layout:** Gallery plus a purchase column (price, description, "Details", "Delivery and Returns", "Add to Cart") with a waiting-list modal; sticky behaviour is described only as "sticky-style" and not confirmed.
**Bag and checkout:** Slide-out cart with a close control.
**Motion and micro-interactions:** Interactive "click a flower, make a composition" prompt; page loader; likely scroll reveals (inferred). Built by an agency (Obys credit).
**Image art direction:** Not verified visually; materials are polished steel and glass (stated).
**Colour use:** Neutral, metallic (inferred).
**Footer:** Repeats navigation and object links, an About blurb, agency credit.
**Mobile patterns:** Not verified.
**What makes it feel premium:** Few objects, numbered system, exact dimensions and unhurried storytelling per product.
**What to avoid:** A visible loading percentage can frustrate on slow mobile.

Reusable for ZAYLORA: numbered chapter labels (01 Fabric, 02 Fit, 03 Care) in the product story.

---

## 10. Maserati Trident Stars (tridentstars.maserati.com/en)

**Header and navigation:** Almost nothing: a "the manifesto" link and an EN label.
**Hero:** Full-viewport background image with a large logo over it, a title about a constellation, and a "Start the experience" button.
**Typography scale and pairing:** All caps, short stacked lines ("100 years / of the trident / logo"). Fonts not verified.
**Grid and whitespace:** Single centred composition (inferred); no grid in the text.
**Product cards:** None; this is a campaign microsite.
**Collection page and filters:** Not applicable.
**Product page layout:** Not applicable.
**Bag and checkout:** Not applicable.
**Motion and micro-interactions:** Run-on repeated headline text suggests a marquee or animated reveal (inferred); the experience is gated by a start button.
**Image art direction:** Dark cinematic background (inferred).
**Colour use:** Dark scheme (inferred).
**Footer:** None found.
**Mobile patterns:** Not verified.
**What makes it feel premium:** Restraint: one message, one action, no navigation clutter.
**What to avoid:** A gated "start" screen would hide shopping content from search and slow purchase.

Reusable for ZAYLORA: a single-message campaign landing with a header cut down to a logo and one link.
