# Research notes, batch 10

Method: WebFetch text extraction of homepages (and a few collection/product pages where not rate-limited). Fetches return text and filenames only, so typography, exact grid, colour, motion, and checkout are mostly "not verified". Playwright screenshots were not captured (no shots saved in research/shots/). Product and collection pages hit HTTP 429 after the first round, so product-page and checkout headings are mostly unverified. Treat all items marked "not verified" as to-do for a visual pass.

Heading key (used in every section): 1 header and navigation; 2 hero; 3 typography scale and pairing; 4 grid and whitespace; 5 product cards; 6 collection page and filters; 7 product page layout; 8 bag and checkout; 9 motion and micro-interactions; 10 image art direction; 11 colour use; 12 footer; 13 mobile patterns; 14 what makes it feel premium; 15 what to avoid.

---

## 1. Mahin (https://mahin.com/)
- **Access:** WebFetch failed with a TLS certificate error; a web search found no site matching this brand. Nothing about this site is verified. Revisit with a browser or confirm the correct domain.
- **Header and navigation:** not verified.
- **Hero:** not verified.
- **Typography scale and pairing:** not verified.
- **Grid and whitespace:** not verified.
- **Product cards:** not verified.
- **Collection page and filters:** not verified.
- **Product page layout (gallery, size and fit, add to bag):** not verified.
- **Bag and checkout:** not verified.
- **Motion and micro-interactions:** not verified.
- **Image art direction:** not verified.
- **Colour use:** not verified.
- **Footer:** not verified.
- **Mobile patterns:** not verified.
- **What makes it feel premium:** not verified.
- **What to avoid:** not verified.

Reusable for ZAYLORA: none verified; confirm the right URL, then review as the closest modest-fashion peer.

---

## 2. Chanel (https://www.chanel.com/)
- **Access:** blocked, HTTP 403 to automated fetch. Nothing on-site verified.
- **Header and navigation:** not verified.
- **Hero:** not verified.
- **Typography scale and pairing:** not verified.
- **Grid and whitespace:** not verified.
- **Product cards:** not verified.
- **Collection page and filters:** not verified.
- **Product page layout (gallery, size and fit, add to bag):** not verified.
- **Bag and checkout:** not verified.
- **Motion and micro-interactions:** not verified.
- **Image art direction:** not verified.
- **Colour use:** not verified.
- **Footer:** not verified.
- **Mobile patterns:** not verified.
- **What makes it feel premium:** not verified; do a manual browser pass.
- **What to avoid:** not verified.

Reusable for ZAYLORA: none verified; a manual visual pass is needed before drawing conclusions.

---

## 3. Hill House Home (https://www.hillhousehome.com/)
- **Header and navigation:** Stacked rotating promo banners sit above the nav, which makes the top heavy. The Shop mega-menu groups links (The Edit, Clothing, Accessories, Bedding and Home) with image-labelled tiles, and the mobile drawer repeats them with a row of category image tiles.
- **Hero:** A single background-image hero with a bold sale headline and one "Shop Now" button (Black Friday at the time of fetch).
- **Typography scale and pairing:** not verified (uppercase labels and heading levels are visible in the text only).
- **Grid and whitespace:** Stacked full-width modules, then three-up editorial image cards (seasonal edits and gift ideas); exact spacing not verified.
- **Product cards:** Homepage shows category and collection tiles rather than product cards; a later collection fetch was rate-limited. Not verified.
- **Collection page and filters:** not verified (a very granular edit-based collection taxonomy exists, e.g. by print, occasion, material).
- **Product page layout (gallery, size and fit, add to bag):** not verified.
- **Bag and checkout:** Header has a cart link; behaviour not verified.
- **Motion and micro-interactions:** not verified.
- **Image art direction:** Print and texture led (florals, satin, quilting, tartan), judging only by file names; not seen directly.
- **Colour use:** Hero file name suggests a plum backdrop; palette not verified.
- **Footer:** Email signup first, then Help, Brand and Policies columns, social icons and a long region/currency selector.
- **Mobile patterns:** Flat drawer list with bottom category image tiles.
- **What makes it feel premium:** Edit-led storytelling with named collections gives a curated feel, but this is inferred from the structure, not seen visually.
- **What to avoid:** Stacked rotating sale banners above the nav compete with the brand.

Reusable for ZAYLORA: use named "edits" (occasion or fabric) as the browsing layer, shown as image tiles in the menu.

---

## 4. Doen (https://www.doen.com/ is NOT the fashion brand; the fashion site is https://www.shopdoen.com/)
- **Note:** doen.com is an Australian waterjet manufacturer. The fashion brand was fetched at shopdoen.com; its collection and product pages were then rate-limited.
- **Header and navigation:** Slim announcement line, then New, Shop, Collections, Discover and a bold sale link. Shop opens mega-menus (Clothing, Shoes and Accessories, Lingerie and Sleepwear, Featured) with promo images alongside. A search panel offers trending terms.
- **Hero:** Full-bleed campaign banner with separate desktop and mobile images and a sale message.
- **Typography scale and pairing:** not verified.
- **Grid and whitespace:** not verified; homepage has product rows and an "Explore" category tile row.
- **Product cards:** Image, uppercase product name, price, a quick "add to bag, choose a size" control; sale price shown beside original; size chips on some cards. Category tiles swap to a second image on hover.
- **Collection page and filters:** not verified.
- **Product page layout (gallery, size and fit, add to bag):** not verified.
- **Bag and checkout:** Cart link in utility bar; behaviour not verified.
- **Motion and micro-interactions:** Hover image swap on tiles; campaign video thumbnails. Rest not verified.
- **Image art direction:** Soft, filmic, vintage-tinted lifestyle shots in warm interiors, textured stone walls and plain beige studios, plus a casual mirror-selfie frame.
- **Colour use:** Muted, dusty tones in imagery (rose, cream, navy, champagne); UI palette not verified.
- **Footer:** not verified (truncated).
- **Mobile patterns:** Separate mobile menu; separate mobile hero crops.
- **What makes it feel premium:** Imagery that feels like a mood rather than a catalogue.
- **What to avoid:** A delay notice and sale banner at the very top dilute the first impression.

Reusable for ZAYLORA: a trending-search panel that opens before the user types, so search doubles as discovery.

---

## 5. Christy Dawn (https://www.christydawn.com/)
- **Header and navigation:** Repeating promo strips, then logo, search, account and a bag counter. Nav is short: New, Shop, Black Friday, Dawn Dress, Discover; Shop mega-menu has categories plus a three-tile Featured panel.
- **Hero:** No single clear hero; the page opens on promo tiles and story modules (gifting, newest silhouettes, knits), each with a "Shop Now" link.
- **Typography scale and pairing:** not verified.
- **Grid and whitespace:** Alternates image tiles and text blocks; column counts not verified.
- **Product cards:** Primary image plus second image, a "Quick View" link, size chips (including petite and extended ranges), a colour-count line ("available in N colors"), sale and original price, and fabric icons for organic or regenerative cotton.
- **Collection page and filters:** Fit-driven collections such as petites, extended sizing, and fabric-led collections; filter UI not verified.
- **Product page layout (gallery, size and fit, add to bag):** not verified (rate-limited).
- **Bag and checkout:** Header bag counter; the rest not verified.
- **Motion and micro-interactions:** Impact statistics may animate (count-up); not confirmed.
- **Image art direction:** Models in motion or relaxed poses in gardens, lakes, mountains, streets and greenhouse walls; earthy, floral, natural-light mood.
- **Colour use:** Palette not verified; imagery is earthy and floral.
- **Footer:** Shop, Discover, and help columns (size guide, shipping, care), rewards and pre-loved links, region selector.
- **Mobile patterns:** Flat mobile menu with login at the bottom.
- **What makes it feel premium:** Values stated with numbers (farm-to-closet impact) and fabric provenance on the card itself.
- **What to avoid:** Sale-heavy first screen with no single hero reads promotional rather than luxurious.

Reusable for ZAYLORA: a small fabric/craft icon on each product card (for example the weave or origin) to carry provenance at a glance.

---

## 6. Rixo (https://www.rixo.co.uk/ redirects to https://rixolondon.com/)
- **Header and navigation:** Delivery and signup announcement, then a search control and mega-menu: Shop, New in, Dresses, World of RIXO, Archive. Utilities: account, wishlist, find a store, phone, region/currency, bag.
- **Hero:** Sale-led at the time (up to 30% off), followed by a grid of category tiles (dresses, outerwear, skirts and trousers, tops, accessories, knitwear), each with "Shop now".
- **Typography scale and pairing:** not verified.
- **Grid and whitespace:** not verified.
- **Product cards:** Each card carries a three-image set, name, price and a percent-off badge when discounted. Hover behaviour not verified.
- **Collection page and filters:** not verified.
- **Product page layout (gallery, size and fit, add to bag):** not verified.
- **Bag and checkout:** "My bag" in header; the rest not verified.
- **Motion and micro-interactions:** not verified.
- **Image art direction:** Models on plain light or white backgrounds, full-length plus close-ups; accessories styled in (gold jewellery, bags, earrings); prints (leopard, polka dot, lace) are the hero.
- **Colour use:** not verified.
- **Footer:** About, Support, Services (bridal appointments, rental, alterations, pre-loved, size guide, gift cards), and follow links.
- **Mobile patterns:** not verified.
- **What makes it feel premium:** Service links such as alterations and appointments signal care beyond the transaction.
- **What to avoid:** Sale-first hero blocks the brand story.

Reusable for ZAYLORA: a "services" column in the footer (alterations, made-to-measure, styling help) to signal concierge-level care.

---

## 7. Rouje (https://www.rouje.com/)
- **Header and navigation:** Three-message promo strip, then six French nav items with mega-menus carrying featured images and collab or gift sections; utilities for search, account, region/language, wishlist and bag with counts.
- **Hero:** Opens on a new-collection block, then a sale block, then editorial tiles (dresses, bags, skirts, coats, a collaboration), each with a short "discover" link.
- **Typography scale and pairing:** not verified.
- **Grid and whitespace:** Horizontal rows of product cards; spacing not verified.
- **Product cards:** Main image, "new" tag or sale badge, colour swatches with a "+N" count, a size selector right on the card, name and price; added state says "added to cart" with a link to the bag.
- **Collection page and filters:** Very fine-grained collections (by jean cut, shoe type, drop number); filter UI not verified (rate-limited).
- **Product page layout (gallery, size and fit, add to bag):** not verified. Alt text suggests worn shots, back views, detail close-ups (sleeves, collars, stitching) and flat packshots.
- **Bag and checkout:** Add-to-cart confirmation inline, then "view cart"; checkout not verified.
- **Motion and micro-interactions:** Inline add-confirmation state; others not verified.
- **Image art direction:** Parisian fashion photography with detail close-ups; packshots secondary.
- **Colour use:** Palette not verified; product colours lean red, blush, navy, black, chocolate, aubergine.
- **Footer:** not verified (truncated).
- **Mobile patterns:** not verified.
- **What makes it feel premium:** A strong brand identity expressed through naming (each style has a name) and a single recurring colour story.
- **What to avoid:** Many simultaneous promo messages at the top.

Reusable for ZAYLORA: pick size directly on the card, with a clear added state and a "view bag" link.

---

## 8. Vince (https://www.vince.com/)
- **Header and navigation:** Utility bar with region (India), language, search, account, store locator and bag; main nav is only Women, Men, Collections, Gift Guide, with multi-level menus and thumbnail tiles. Mobile has a clear "Back" step.
- **Hero:** Full-width seasonal banner ("Holiday" campaign) with two links, then stacked modules.
- **Typography scale and pairing:** not verified.
- **Grid and whitespace:** Rows of four image tiles, then a two-tile row for a change of rhythm; spacing not verified.
- **Product cards:** not verified (none in the extract).
- **Collection page and filters:** not verified; collections are seasonal lookbooks.
- **Product page layout (gallery, size and fit, add to bag):** not verified.
- **Bag and checkout:** Bag count in header; rest not verified.
- **Motion and micro-interactions:** "Shop the Look" overlays with close icons hint at lookbook hotspots; not confirmed.
- **Image art direction:** Campaign and lookbook imagery per season, with separate mobile crops (from file names only).
- **Colour use:** not verified.
- **Footer:** Company, Customer Care, Privacy and Legal columns, newsletter, social.
- **Mobile patterns:** Dedicated mobile image set and a drill-down menu with Back.
- **What makes it feel premium:** Restrained four-item nav and seasonal lookbooks rather than constant promotion.
- **What to avoid:** Not verified.

Reusable for ZAYLORA: a four-item top nav with a lookbook-style "Shop the look" tag layer on editorial images.

---

## 9. Issey Miyake (https://www.isseymiyake.com/)
- **Header and navigation:** Logo with search, favourites, my page and cart; a menu with brand, item, colour and price filters, and links to the online store, stores, news, membership and app. Brands are the primary taxonomy.
- **Hero:** Four featured banners, each naming a sub-brand and a theme; likely a slider, not confirmed.
- **Typography scale and pairing:** not verified (Latin capitals alongside Japanese text).
- **Grid and whitespace:** Row of brand tiles; not otherwise verified.
- **Product cards:** not verified; the brand site mainly routes to separate store pages.
- **Collection page and filters:** Colour and price filters sit in the menu; page-level filters not verified.
- **Product page layout (gallery, size and fit, add to bag):** not verified.
- **Bag and checkout:** Cart icon only; not verified.
- **Motion and micro-interactions:** Modal with close and "Page Top" button visible; rest not verified.
- **Image art direction:** not verified.
- **Colour use:** not verified.
- **Footer:** Brand and project links, galleries, store search, policies, a counterfeit notice and a language switcher (Japanese, English, Chinese).
- **Mobile patterns:** not verified.
- **What makes it feel premium:** Each sub-brand has its own identity and story rather than a single catalogue.
- **What to avoid:** Not verified; a filter-heavy mega-menu could feel dense.

Reusable for ZAYLORA: a language switcher in the footer (English, Hindi, Arabic) as a quiet sign of global care.

---

## 10. Cecilie Bahnsen (https://ceciliebahnsen.com/)
- **Header and navigation:** Tax and duties note and loyalty prompt at the top; three main items (Shop, Highlights, About) plus Visit Us; Shop mega-menu lists category columns with sub-filters such as Mini, Midi and Maxi; utilities for account, wishlist, search, cart; an appointment-booking link and a free-shipping threshold line.
- **Hero:** Full-width pre-spring campaign image with one quiet link, then "Discover New Arrivals" with a single button.
- **Typography scale and pairing:** not verified.
- **Grid and whitespace:** Three category tiles (dresses, skirts, outerwear), then alternating editorial modules (season, bridal, boutique, made-to-order), each with heading, one line and a link.
- **Product cards:** not verified.
- **Collection page and filters:** Collections accept URL filters by sub-category; filter UI not verified (rate-limited).
- **Product page layout (gallery, size and fit, add to bag):** not verified.
- **Bag and checkout:** Cart count; "taxes and duties included" message up front; rest not verified.
- **Motion and micro-interactions:** not verified.
- **Image art direction:** Editorial campaign look-images; photographic style not verified.
- **Colour use:** not verified.
- **Footer:** Customer care (payments, shipping and returns, material and care, FAQ), brand links, newsletter framed as a weekly journal, currency selector, legal links.
- **Mobile patterns:** not verified.
- **What makes it feel premium:** Very few words and links per module; bridal, boutique and made-to-order lines add service depth.
- **What to avoid:** Not verified.

Reusable for ZAYLORA: end each homepage module with one heading, one line and a single text link, with duties and shipping stated up front.

---

## Summary of gaps
Mahin (cert error, no match found), Chanel (403) and Doen (wrong domain at the given URL) need a manual pass. Visual details (type, motion, colour, checkout) are unverified across the batch.
