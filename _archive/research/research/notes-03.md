# Research notes, batch 03

Method and limits: homepage text was read for all 10 sites via WebFetch (text-only, no CSS or rendered visuals). Collection pages were read for Loewe and Alaia only; a product page was read for Loewe and Alaia only. Other collection fetches failed (404, 429 rate limit, 500, one timeout for Prada). The Playwright browser was shared and navigated to unrelated sites, so no screenshots were saved to research/shots/. Anything about type, colour, motion, photography or spacing that could not be read from page text is marked "not verified". Lines tagged "(inference)" are my reasoning, not observed fact.

---

## 1. Prada
- **Header and navigation:** not verified (homepage fetch timed out; site blocked or slow for automated access).
- **Hero:** not verified.
- **Typography scale and pairing:** not verified.
- **Grid and whitespace:** not verified.
- **Product cards:** not verified.
- **Collection page and filters:** not verified.
- **Product page layout:** not verified.
- **Bag and checkout:** not verified.
- **Motion and micro-interactions:** not verified.
- **Image art direction:** not verified.
- **Colour use:** not verified.
- **Footer:** not verified.
- **Mobile patterns:** not verified.
- **What makes it feel premium:** not verified; no evidence gathered.
- **What to avoid:** not verified.

Reusable for ZAYLORA: none gathered; revisit Prada with a real browser session before using it as a reference.

---

## 2. Chloé
- **Header and navigation:** A slim promo bar sits above a minimal row (Menu, Search, centred logo, wishlist, bag count). Categories live behind a mega-menu where each group has a "View all" link and image thumbnails, so the header itself stays quiet.
- **Hero:** The first big block is a set of three campaign tiles for festive looks, shoes and accessories, rather than one slider. Each tile is a single link into a category.
- **Typography scale and pairing:** not verified.
- **Grid and whitespace:** A 12-card "iconic gifts" grid is followed by three editorial tiles, so product rows alternate with image-led storytelling blocks.
- **Product cards:** Each card shows only image, name and price, with no badges or extra text mentioned.
- **Collection page and filters:** not verified (collection URL guessed returned 404).
- **Product page layout:** not verified.
- **Bag and checkout:** Cart is a header icon with a count; the markup includes a "Removed from your shopping bag" notice, so the bag gives inline feedback. Checkout not verified.
- **Motion and micro-interactions:** not verified.
- **Image art direction:** not verified from text.
- **Colour use:** not verified.
- **Footer:** Grouped into client relations, boutiques (with appointment booking), company and legal, plus a newsletter form and region selector. Service links are prominent, not hidden.
- **Mobile patterns:** not verified.
- **What makes it feel premium:** (inference) very few elements compete: menu, logo, bag, then large campaign tiles and plain product cards.
- **What to avoid:** The newsletter form asks for title, first name, surname and consent, which is a heavy form for a footer.

Reusable for ZAYLORA: a header of just Menu, Search, centred wordmark, wishlist and bag, with all categories inside one image-thumbnail mega-menu.

---

## 3. Loewe
- **Header and navigation:** Only five text links (Women, Men, Gifts, Art & Craft, Stories), a Search control and a wordmark link; skip-to-content links are present. Very short top level.
- **Hero:** One large 16:9 image linking to a single product (a bag), with a two-word headline ("Fresh classics") and two small links.
- **Typography scale and pairing:** Section headings are short sentence-case phrases and body copy is a single short line. Font families and sizes not verified.
- **Grid and whitespace:** Image-file naming indicates 3:4 portrait tiles for product rows and 16:9 for banners, so portrait cards sit under a wide banner. Spacing not verified.
- **Product cards:** Image, name with material in the title (for example "in suede"), price, and a "+ Colour" label where more colours exist.
- **Collection page and filters:** Women's bags has Filters, Sort by, In stock and View controls, sub-category links (shoulder, crossbody, mini, tote, bucket, pouches), numbered pagination to page 25, and campaign banners between product rows. A short editorial intro on the line and materials sits at the end. Filter options not verified.
- **Product page layout:** Multiple images with a "View more images" link, breadcrumb, colour label, description and an "All details" expander; shipping time and an extended-returns date shown near the product. Size and add-to-bag were not in the fetched text (not verified).
- **Bag and checkout:** not verified.
- **Motion and micro-interactions:** not verified.
- **Image art direction:** not verified visually; product shots and lookbook shots are separate image types in the markup (lookbook 3:4, product "1F" style).
- **Colour use:** not verified; colour names in products are earthy (camel, khaki green, black).
- **Footer:** Two promotional tiles for booking an appointment and special packaging and holiday services, rather than a long link wall on the homepage section read.
- **Mobile patterns:** not verified.
- **What makes it feel premium:** (inference) tiny nav, one hero, short copy, and services (packaging, appointments, returns) promoted as part of the brand.
- **What to avoid:** A stray unexplained text string appeared near the footer in the text extraction; keep legal and credit lines tidy.

Reusable for ZAYLORA: put material or fabric in the product name and a "+ Colour" cue on the card instead of showing swatch rows.

---

## 4. Maison Alaïa
- **Header and navigation:** Promo bar, then logo, menu toggle, search, login and bag count. Seven uppercase top items (Highlights, Prêt-à-porter, Sacs, Chaussures, Accessoires, Collections, About) with dropdowns that include image tiles; account panel offers wishlist, appointment booking and store finder.
- **Hero:** No distinct hero was identifiable in the text; first content is a "latest arrivals" product block (not verified as a hero).
- **Typography scale and pairing:** Product names and section labels in uppercase. Fonts not verified.
- **Grid and whitespace:** Editorial tiles use mixed ratios (4:5, 2:3, 16:9). On the bags page, 24 products per page and image banners inserted between product rows.
- **Product cards:** Two images (main and second view on hover or second), name with colour and material, euro price, badges ("Nouveauté", "Iconique"), links to more colours and sizes, and a quick-add button. Sold-out items swap quick add for "notify me".
- **Collection page and filters:** Bags page shows 134 products; filters for category, colour (with counts) and a price range slider, an "Afficher 134 produits" apply button and a clear-all; sort has just Newest, Price high to low, Price low to high.
- **Product page layout:** Multiple views plus colour swatch thumbnails; size selector (34 to 46) with notify-me per size, a "find your size" prompt and size guide link; quantity 1 to 10; add to bag, express payment, wishlist and find in store; accordions for details, materials and care, size and fit, delivery and returns, customer service; a recommended-for-you block. Gallery arrangement not verified.
- **Bag and checkout:** A cart overlay exists and also lists latest arrivals; express payment is offered on the product page. Checkout not verified.
- **Motion and micro-interactions:** Hover or second-image on cards (inferred from two images). Otherwise not verified.
- **Image art direction:** Imagery appears black and white at logo level; photography not verified.
- **Colour use:** Black and white logo variants; palette beyond that not verified.
- **Footer:** Newsletter (title, names, email, consent), service links, legal, Instagram and a language and currency selector.
- **Mobile patterns:** not verified.
- **What makes it feel premium:** (inference) restrained uppercase labelling, "Iconique" badges used sparingly, and service tools (appointments, find in store).
- **What to avoid:** Quick add and "view product" buttons on every card add clutter to an otherwise sparse page.

Reusable for ZAYLORA: a filter panel with counts beside each colour and a live "Show N products" apply button.

---

## 5. Stella McCartney
- **Header and navigation:** Promo bar with two messages, a utility row (region, search, account, wishlist, bag), then ten main items with flyouts, plus a row of quick links to signature products. Dense for luxury.
- **Hero:** A seasonal banner ("Stellabration") with two buttons (gift guide, shop the collection).
- **Typography scale and pairing:** not verified.
- **Grid and whitespace:** A product row follows the hero, then stacked campaign modules each with heading, one line of copy and buttons; a vegan bags grid shows struck-through prices.
- **Product cards:** Image, name, price in pounds, with original prices struck through on sale items.
- **Collection page and filters:** not verified (fetch failed).
- **Product page layout:** not verified.
- **Bag and checkout:** Bag counter in header; free express shipping stated in promo bar. Checkout not verified.
- **Motion and micro-interactions:** not verified.
- **Image art direction:** not verified.
- **Colour use:** not verified.
- **Footer:** Contact with phone and hours, a newsletter with preference checkboxes, and link columns for service, corporate and categories. A failed-signup error string appeared in the captured page.
- **Mobile patterns:** not verified.
- **What makes it feel premium:** (inference) the brand's own named product lines and a values section ("Stella's World") give it identity beyond discounts.
- **What to avoid:** Ten nav items plus a quick-link row, a sale in the main nav and several buttons per module make the page busy and promotional.

Reusable for ZAYLORA: a newsletter signup with simple interest checkboxes so subscribers choose what they receive.

---

## 6. Mansur Gavriel
- **Header and navigation:** Rotating promo bar, logo, wishlist, sign in, country selector, search panel and bag. Only five nav items (Bags, Shoes, Featured, About, Sale), with dropdowns using image promo tiles.
- **Hero:** A sale promo (Black Friday) with two linked tiles and play/pause controls, suggesting a slider. Desktop hero not verified.
- **Typography scale and pairing:** Uppercase headline phrasing and mixed-case nav. Fonts not verified.
- **Grid and whitespace:** not verified.
- **Product cards:** not verified.
- **Collection page and filters:** not verified (429 rate limit).
- **Product page layout:** not verified.
- **Bag and checkout:** Bag drawer shows an empty state ("Your cart is empty"). Checkout not verified.
- **Motion and micro-interactions:** Pausable slider is a verified accessibility touch; other motion not verified.
- **Image art direction:** not verified.
- **Colour use:** not verified (brand is known for colour-blocked leather, but that was not checked on-page).
- **Footer:** Four groups (About, Customer Care, Connect, Legal) plus newsletter above, with resale and care pages listed under About.
- **Mobile patterns:** Separate mobile image tiles exist (filename labelled mobile); a Pause control on the slider.
- **What makes it feel premium:** (inference) very short navigation and resale and care pages signal longevity.
- **What to avoid:** Sale-led homepage during promotions drowns the brand voice.

Reusable for ZAYLORA: a visible Care and Resale or Alterations link in the footer to signal long-lived garments.

---

## 7. Everlane
- **Header and navigation:** Logo, search, account, help; a Women/Men switch changes the whole nav. Each nav item opens grouped links with a call to action. A cart drawer states free-shipping threshold ($75).
- **Hero:** Sale banner with separate desktop and mobile images and two links (Shop Women, Shop Men) plus a fine-print footnote.
- **Typography scale and pairing:** Uppercase calls to action, title-case headings. Fonts not verified.
- **Grid and whitespace:** A 2x2 block of large tiles, then a row of six category tiles, a horizontally scrolling product carousel, editorial blocks on fibres and sustainability, a store block and a four-image social grid.
- **Product cards:** not verified (carousel with prev/next arrows).
- **Collection page and filters:** not verified (429 rate limit).
- **Product page layout:** not verified.
- **Bag and checkout:** Slide-out bag with empty state, two shop shortcuts and the free-shipping nudge.
- **Motion and micro-interactions:** Carousel arrows and a cart drawer; other motion not verified.
- **Image art direction:** not verified.
- **Colour use:** not verified.
- **Footer:** Newsletter offering a first-order discount, four link columns (Account, Company, Get Help, Connect), region selector and legal links.
- **Mobile patterns:** Dedicated mobile hero image; header markup duplicated for mobile.
- **What makes it feel premium:** (inference) not luxury; it reads as clear and honest, with a sustainability story and impact report.
- **What to avoid:** Discount-led banners, exclusions fine print and a 20%-off newsletter hook cheapen a premium feel.

Reusable for ZAYLORA: an empty bag drawer that offers two direct shop links and a delivery-threshold message.

---

## 8. Cult Gaia
- **Header and navigation:** Sale announcement, logo, login, saved and bag count; eleven uppercase top items with dropdowns showing subcategory lists and image tiles. Search panel suggests terms (for example "Perfume", "Evening Sandals").
- **Hero:** Full-width sale banner with separate desktop and mobile images and a single "Shop" link. Imagery not described.
- **Typography scale and pairing:** Uppercase for nav, section headings and product names. Fonts not verified.
- **Grid and whitespace:** Stacked promo blocks (gift guide, new clothing, knits, shoes, bags, pants) each followed by a row of six product thumbnails.
- **Product cards:** Image, name, price, a "25% OFF" badge and a Quick Add control that shows sizes.
- **Collection page and filters:** not verified (429 rate limit).
- **Product page layout:** not verified.
- **Bag and checkout:** Bag counter; checkout not verified.
- **Motion and micro-interactions:** Quick Add with size choice; search suggestions. Others not verified.
- **Image art direction:** not verified.
- **Colour use:** not verified.
- **Footer:** Newsletter, shipping and duties notes, contact email, boutique list by city, social icons. Page also holds a custom-gown inquiry form and size tables (not part of homepage design).
- **Mobile patterns:** Separate mobile banner image.
- **What makes it feel premium:** (inference) named boutiques by city and a custom-gown service.
- **What to avoid:** Eleven nav items, a sale item first in the nav and discount badges on cards feel crowded.

Reusable for ZAYLORA: Quick Add that opens a size picker directly on the card, so shoppers can add without leaving the grid.

---

## 9. A.P.C.
- **Header and navigation:** Promo bar, logo, then lowercase French labels (cadeaux, surplus, denim, sacs, femme, homme, lifestyle, l'univers) with mega-menus and image tiles; search, login and bag count. Mobile menu uses "retour" back links.
- **Hero:** A 16:9 holiday banner with a femme/homme switch and previous/next carousel controls.
- **Typography scale and pairing:** not verified (lowercase nav labels observed in text).
- **Grid and whitespace:** Product carousel ("La Sélection"), then a row of image tiles linking to gifts, denim, stores, magazine and commitments, then a row of trust points.
- **Product cards:** Several images, colour options, size selectors on the card and a euro price.
- **Collection page and filters:** not verified (fetch not completed).
- **Product page layout:** not verified.
- **Bag and checkout:** Bag count; trust points (secure payment, free returns, free delivery over a threshold). Checkout not verified.
- **Motion and micro-interactions:** Carousel with prev/next controls; others not verified.
- **Image art direction:** not verified.
- **Colour use:** not verified.
- **Footer:** Newsletter (title and email only), country and language selector (FR, EN, DE), help, legal and brand links, social.
- **Mobile patterns:** Full separate mobile menu with back links.
- **What makes it feel premium:** (inference) lowercase, restrained nav and a magazine link give it an editorial, understated voice.
- **What to avoid:** Surplus and multi-buy discount messaging in the promo bar.

Reusable for ZAYLORA: a one-row trust strip (secure payment, free returns, delivery) under the main sections, kept to plain text with small icons.

---

## 10. Margaret Howell
- **Header and navigation:** Delivery promo line, region and currency, language, sign in and bag count. Thirteen mostly text items including Campaign, Lookbooks, Articles & Exhibitions and Find a shop, so editorial content is in the main nav.
- **Hero:** A banner with a heading, short description and one "Shop the collection" link. Full-bleed image not verified.
- **Typography scale and pairing:** Some headings in capitals. Fonts not verified.
- **Grid and whitespace:** Modules stack in a single vertical sequence (gifts by person, an occasion edit, shop finders). Counts not verified.
- **Product cards:** not verified.
- **Collection page and filters:** not verified (404 for the guessed URL).
- **Product page layout:** not verified.
- **Bag and checkout:** Bag count; checkout not verified.
- **Motion and micro-interactions:** not verified.
- **Image art direction:** not verified.
- **Colour use:** not verified.
- **Footer:** Two link sets (customer service, care and repair, accessibility, sustainability; corporate, careers, legal), a mailing list "Join" button, Instagram and Pinterest.
- **Mobile patterns:** A separate mobile navigation panel mirroring the desktop structure.
- **What makes it feel premium:** (inference) services such as "Try for 5 days", a concierge appointment and care and repair add trust; contact options include live chat, email and phone with hours.
- **What to avoid:** A 13-item nav with long labels is wordy.

Reusable for ZAYLORA: a "Try at home for 5 days" and concierge appointment block that explains how it works in three plain steps.
