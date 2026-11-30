# ZAYLORA research notes, batch 04

Method: Playwright in isolated browser contexts (desktop 1440x900 and mobile 390x844) for computed styles, layout measurements and internal-reference screenshots in `research/shots/<site>-<page>-<desktop|mobile>.png`, plus WebFetch where useful. Observed on 29 Nov 2026 with a clean session (no login, cookie banners left unaccepted). Anything I could not see is marked "not verified". Nothing here is copied; all wording and descriptions are my own.

---

## 1. Ulla Johnson (ullajohnson.com)

**Header and navigation:** A thin blush promo strip sits above a white bar with the wordmark at far left, five short uppercase links beside it (new, best sellers, dresses, shop, gifts) and a utility cluster (search, region and currency, account, bag) at right. Dropdowns hold the deeper categories. A region and cookie overlay appears on first load.
**Hero:** Full-bleed, edge-to-edge editorial photograph with a large serif title and one small text link; copy is sparse and sits low-left over the image. Desktop and mobile use different crops (landscape and portrait).
**Typography scale and pairing:** A high-contrast display serif (about 25 to 33px) for page titles and product names, a neutral grotesque at 13px for body, and a condensed engraved-gothic in tracked uppercase for buttons and small labels. Italic serif is used for colour names inside product titles.
**Grid and whitespace:** Collection grid is four columns, zero gutter, with images about 360 x 540 (2:3) filling their cells edge to edge. Whitespace comes from the text zone beneath each image and the generous header, not from gaps between photos.
**Product cards:** Image, serif name with an italic colourway, price, short grey descriptor, then an on-card ADD TO BAG with an inline size strip (sold-out sizes flagged). A heart wishlist sits top right on the image.
**Collection page and filters:** Centred serif title, item count at left, quick sub-category text links in the middle (gowns, short, midi, long) and a single "Filter" trigger at right. On mobile the filter opens as a full-height tinted panel listing category, colour, sleeve length, occasion, size, length and sort as drill-in rows with an Apply button.
**Product page layout (gallery, size and fit, add to bag):** Large 2:3 images stacked on the left (about half the width) and a text column on the right with name, price, colour, a size row with a size-guide link and "Add to Bag" (reads "Select a Size" until chosen). Accordions cover Details, Size and Fit, Shipping and Returns; fit and model info is not visible beyond that (not verified).
**Bag and checkout:** Bag page is a quiet empty state with a start-shopping button and a returns/shipping reassurance block, followed by a "recommended for you" carousel. Filled-bag layout and checkout steps not verified.
**Motion and micro-interactions:** Product carousels with previous and next controls, hover-revealed sizes on cards, and a slide-in filter and region drawer. Heavy motion not observed.
**Image art direction (crop, light, colour, model styling):** Full-length models shot against softly lit pale-curtain and wood-floor sets, warm and painterly, with saturated prints popping against a muted backdrop. Hero imagery is location-based and cinematic rather than studio.
**Colour use:** Almost entirely black on white with a single blush tint for the promo bar and drawers; all colour comes from the garments.
**Footer:** Newsletter signup with a first-order incentive sits above multi-column link lists (shop, contact, customer service, about), social icons and region label.
**Mobile patterns:** Two-up product grid with sizes still on card, a hamburger-led header, and a full-screen filter sheet with a pinned Apply button.
**What makes it feel premium:** Serif display type, edge-to-edge tall imagery with zero gutters, and restraint: no badges, no clutter, colour left to the clothes.
**What to avoid:** The sizes-on-card plus add-to-bag stack makes cards heavy and the grid text-dense; stacked overlays (region drawer, cookies, promo) on first load fight the hero.
Reusable for ZAYLORA: Zero-gutter 2:3 image grid with a serif product name and an italic colourway word, so cards feel like a lookbook rather than a catalogue.

---

## 2. Self-Portrait (self-portrait.com)

**Header and navigation:** A strong red promo bar tops a clean white header with a heavy lowercase wordmark at left, just two primary links (shop, edits) plus a red sale link, and search, region, help, account, wishlist and bag icons at right. Mega-menu depth is hidden behind "shop".
**Hero:** Full-bleed autoplaying video with pause and unmute controls, a saturated colour-blocked scene (cobalt backdrop with yellow flowers) and a short all-caps title. Quick sections follow as large edit tiles.
**Typography scale and pairing:** One neutral grotesque (ABC Diatype style) used at small sizes, uppercase for titles and product names (14 to 16px, bold, slightly negative tracking) and a heavier display weight for page headings. Prices are tiny (10 to 12px).
**Grid and whitespace:** Four-up edge-to-edge grid (about 360px cells, roughly 5:7) with tight text strips under each image; a "view" toggle switches between larger and denser grids.
**Product cards:** Uppercase name and price under the image, a small "exclusive" tag top left, a second image on hover (inferred from duplicated images, not directly seen), and a bookmark icon.
**Collection page and filters:** Breadcrumb trail, sub-category pills (all, mini, midi, maxi), view-density toggle and a "Filter and Sort" control at right that opens a panel.
**Product page layout (gallery, size and fit, add to bag):** Vertical thumbnail rail at far left, one large square-ish main image, and a narrow right column with name, price, a single row of size chips, a grey "Select size" bar that becomes the add-to-bag action, then accordions (details and fit, delivery and returns). A "complete the look" row of three accessories sits below.
**Bag and checkout:** Bag page has a line item with size selector and minus/plus quantity, a summary block (subtotal, shipping "calculated in the next step", total) and a checkout button. Later steps not verified.
**Motion and micro-interactions:** Video hero, hover image swap, density toggle that re-flows the grid, and an in-page bag counter that updates after add.
**Image art direction (crop, light, colour, model styling):** Product shots are full-length, head-to-toe on a flat pale grey studio sweep with even light; campaign imagery is bold, saturated and playful.
**Colour use:** Near-black text on white with red reserved for promo and sale; the product grey backdrop is deliberately neutral so embellished garments carry the colour.
**Footer:** Not captured in the viewport (below the fold); newsletter incentive block is present above it. Details not verified.
**Mobile patterns:** Two-up grid (about 194 x 272 per card), compact header, same filter control; sticky add behaviour not verified.
**What makes it feel premium:** Confident uppercase minimalism, consistent studio backdrop and a clean, uncluttered size and add-to-bag flow.
**What to avoid:** Loud red promo bars and cookie walls that dim the whole page; tiny 10px prices reduce legibility.
Reusable for ZAYLORA: A single size-chip row where the add-to-bag bar reads "Select size" until a size is chosen, then becomes the button.

---

## 3. Simone Rocha (simonerocha.com)

**Header and navigation:** A three-zone bar on black or ivory: primary links left (highlights, women's, men's, collaboration), a typewriter-style monospace wordmark centred and archive-style links right (collections, projects, archive). On shop pages a second line carries "E-SHOP" breadcrumb at left and "Checkout 000" counter at right.
**Hero:** Three tall arch-topped image panels side by side on a black page, each with a small label and subtitle at the lower middle (a women's, holiday and runway entry). No headline, no CTA button.
**Typography scale and pairing:** A single geometric sans in small sizes (11 to 16px, light tracking, uppercase for nav) paired only with the monospace wordmark and panel labels, which give an artisanal, typed feel.
**Grid and whitespace:** Collection grid is four columns with narrow gutters inside a roomy page margin (about 40px), images about 334 x 445 (3:4), plenty of air above and below.
**Product cards:** Image, then a centred name and price in the brand's accent crimson; nothing else. No badges or quick-add.
**Collection page and filters:** Breadcrumb, a quiet "Filter +" toggle at right and no sort chrome; the grid does the work.
**Product page layout (gallery, size and fit, add to bag):** Two-column image grid on the left (four images visible in a 2x2 block, each about 436 x 581) and a slim right column with name, price, colour, size boxes (unavailable sizes greyed), a pale pink add-to-bag bar and accordions for description, details, and size and fit.
**Bag and checkout:** Cart is a "checkout" counter in the header; a direct /cart route did not render a bag (it fell back to the shop page), so the bag UI is not verified.
**Motion and micro-interactions:** Hover states on arch panels (label legibility shifts as the image changes); other motion not verified.
**Image art direction (crop, light, colour, model styling):** Soft, slightly hazy daylight on warm beige seamless; young, unglamorous models with layered ruffles, tulle, bows and sock-and-flat styling; arch masks turn the hero into a soft, devotional shape language.
**Colour use:** Black or warm off-white pages with one raspberry-crimson accent for names, prices and the add-to-bag text; the pink tint on the CTA matches the brand's romantic tone.
**Footer:** A single centred line of small uppercase links (shop, stores, contact, about, FAQs, terms, refund, privacy, subscribe), no big columns.
**Mobile patterns:** Two-up grid with 20px outer margin; menu collapses to a hamburger; other patterns not verified.
**What makes it feel premium:** Art-gallery restraint: arch crops, few words, a monospace wordmark with character, and a colour accent used sparingly.
**What to avoid:** Hidden or confusing cart (counter reads "Checkout 000"); no price-in-context when nav is this sparse can disorient first-time shoppers.
Reusable for ZAYLORA: Arch-topped image masks for hero and collection tiles, a soft shape tied to the brand's feminine and architectural modesty story.

---

## 4. Emilia Wickstead (emiliawickstead.com)

**Header and navigation:** A near-black thin promo strip, then a three-part header: five airy uppercase links left (women, bridal, homeware, stories, sale in red), a refined serif-caps wordmark centred and search, region/currency, account and bag right. A white search overlay shows popular products, collections and helpful pages.
**Hero:** Not fully captured; the home hero carries a tracked uppercase campaign title over full-bleed imagery. Collection pages open with a split hero (portrait left, centred text and "see more" right).
**Typography scale and pairing:** A light grotesque (Untitled Sans style) in tiny uppercase with very wide tracking (about 2.3 to 3px) for headings and product titles, 12px light prices, plus a serif logotype as the only expressive element.
**Grid and whitespace:** Three-up grid (about 445px cells) on a pale grey card background with a fine outer margin of about 26px, so each dress floats in tinted space; density toggle in the top bar.
**Product cards:** Cut-out product on pale grey, name in tracked caps and price below, heart at top right on hover; very quiet.
**Collection page and filters:** Breadcrumb at left, "showing 67 products", a Filter (+) control, a Featured sort and two grid-density icons at right.
**Product page layout (gallery, size and fit, add to bag):** Large single image on pale grey left, a roomy text column right: tracked-caps name, price, an editorial paragraph, a size dropdown with size guide, a solid dark Add to Bag and an "or Try Before You Buy" secondary option; delivery, share and customer care links below.
**Bag and checkout:** /cart did not render a bag view in my run (landed on a collections page); not verified.
**Motion and micro-interactions:** Search overlay, density toggle, cookie banner at base; further animation not verified.
**Image art direction (crop, light, colour, model styling):** Hero portraits are moody studio sets, dusty grey-blue backgrounds, couture hair and styling; ecommerce shots are clean cut-outs on pale grey that foreground fabric texture and pattern.
**Colour use:** Black, white and soft grey with a vivid red sale link; the garments (powder blues, creams) supply colour.
**Footer:** Not captured; below fold. Store address (a London boutique) shown in the search overlay. Details not verified.
**Mobile patterns:** Two-up grid (about 174 x 261), full-width hero image; other patterns not verified.
**What makes it feel premium:** Very wide letter-spacing in light uppercase, a refined serif logo, and soft grey backgrounds that look like a boutique wall.
**What to avoid:** Thin 12px light-weight text on grey can fail contrast; the persistent chat bubble and cookie bar crowd product images.
Reusable for ZAYLORA: Tracked, light uppercase product titles on pale warm-grey cut-out backgrounds for a calm, boutique-wall feel.

---

## 5. Roksanda (roksanda.com)

**Header and navigation:** A pale-pink promo strip, then a transparent header over the hero: four tracked links left (shop, runway, about, sale), a thin geometric wordmark dead centre and region, search, account, wishlist and bag icons right. It turns dark on white once you leave the hero.
**Hero:** A split full-bleed diptych (sculpture left, model right) in cool grey light with centred white text and a small tracked subtitle; below it, a three-up row of full-bleed tiles.
**Typography scale and pairing:** One light geometric sans (Brown-style) used for everything: 46 to 55px light headings with generous tracking, 15px tracked uppercase nav, 13px prices. The consistency is itself the pairing.
**Grid and whitespace:** Home uses 50/50 and three-up tiles with hairline white gutters; collection is four columns (about 356 x 534, 2:3) with tight gutters.
**Product cards:** Uppercase tracked name, regular price (sale price shown separately), a model/product image toggle, and nothing else.
**Collection page and filters:** Large centred "Dresses" title, a product/model view toggle ("Product | Model") and a "Filter and sort" control.
**Product page layout (gallery, size and fit, add to bag):** Left half is a full-height image (720 x 1080), sticky; right half centres everything: name, price, UK size row (sold-out sizes greyed), outlined Add to Cart, wishlist link, centred description with "model wears size ...", then plus-sign accordions (details and care, customer service, shipping and returns).
**Bag and checkout:** Clean empty-bag page with a large light heading, footer links below; full bag and checkout not verified.
**Motion and micro-interactions:** Transparent-to-solid header transition, hero image crossfade (inferred), accordion plus icons; a sliding promo pop-up bottom left.
**Image art direction (crop, light, colour, model styling):** Cool, gallery-white studios with sculptural objects, models in architectural silk and bold colour-blocking (burgundy against pink), calm direct gaze, tall crops that keep the full silhouette.
**Colour use:** Mostly white, grey and black with a soft blush accent (promo bar, buttons); colour belongs to the garments, which are strong and saturated.
**Footer:** Short: company, information and legal link columns, social links and copyright; small and quiet.
**Mobile patterns:** Two-up product grid (about 193 x 289), compact header; sticky behaviour not verified.
**What makes it feel premium:** A single airy light-weight typeface, huge uncluttered images, centred product text and a clear architectural art-direction idea.
**What to avoid:** A placeholder-sounding hero heading ("Heading") shows what happens when CMS content goes live without polish; a floating discount pop-up covers the lower image.
Reusable for ZAYLORA: Sticky full-height image on the left with a centred, symmetrical text column on the right for the product page.

---

## 6. Erdem (erdem.com)

**Header and navigation:** On the homepage a very large high-contrast serif wordmark takes the top-left, with a single row of tracked uppercase links below it (sale in red, new arrivals, ready to wear, bags, accessories, gifts, collections). On inner pages the logo shrinks and a secondary sticky sub-nav lists the category tabs.
**Hero:** A full-bleed, close crop of a red satin gown with a brooch, one centred serif word ("Sale") and no button; a carousel of seasonal story panels follows.
**Typography scale and pairing:** A serif display (Garamond style) for the logo and product titles on product pages and a neutral grotesque (Neue-style) for nav, prices and UI at 13 to 16px with mild tracking.
**Grid and whitespace:** Four-column grid (about 332 x 408 cards) with 30px outer margins; cards sit on a light grey tile so each look is isolated.
**Product cards:** Cut-out product on grey, name and price below in small sans, and an "Exclusive" label where relevant.
**Collection page and filters:** A sticky second bar holds the category name, sub-category links with an underlined active one, and "Sort and filter" at the right.
**Product page layout (gallery, size and fit, add to bag):** I sampled a book item (a signed edition), not a garment, so apparel size and fit is not verified. The layout is a horizontal image carousel with large images (about 581 x 677), serif title, price and Add to cart beside it.
**Bag and checkout:** Empty cart page with "continue shopping", an account log-in nudge and a recommended grid; checkout not verified.
**Motion and micro-interactions:** Horizontal carousels with previous and next controls, sticky sub-nav, a chat widget.
**Image art direction (crop, light, colour, model styling):** Cinematic close crops with hard directional light and rich red and black; shop shots are clean cut-outs with soft shadows on grey. Florals and embroidery are always legible in the crop.
**Colour use:** White and black with red as the only UI accent (sale); garments add colour.
**Footer:** Store information (London boutique) and standard link blocks; detail not verified.
**Mobile patterns:** Two-up grid with 15px margins; hero scales down; other patterns not verified.
**What makes it feel premium:** The enormous serif logotype and one-word hero make the brand feel like a masthead, supported by a quiet grey product grid.
**What to avoid:** The oversized logo eats the first viewport on desktop before any imagery appears; the chat bubble overlaps the grid.
Reusable for ZAYLORA: A masthead-style oversized serif wordmark on the home page that shrinks to a compact header after scroll.

---

## 7. Oscar de la Renta (oscardelarenta.com)

Access note: the browser run for this site was redirected away from the real pages (blank home, then unrelated content), and WebFetch returned a rate-limit (429) for the collection and product pages. I did not retry aggressively, so most items below rely on one successful text fetch of the homepage and are mostly "not verified". No usable screenshots were saved for this site.

**Header and navigation:** Slim promo strip about complimentary US ground shipping, then a logo with a mega-menu (sale, ready-to-wear, accessories, discover) and a utility row of search, customer care, sign in and bag. A mobile menu mirrors this with back buttons. Visual styling not verified.
**Hero:** A sale promo block ("up to 50% off", Shop Now) rather than a clean full-bleed hero in the fetched text; visual treatment not verified.
**Typography scale and pairing:** Not verified.
**Grid and whitespace:** Horizontal product carousels (sale row, recently viewed) rather than static grids; column counts not verified.
**Product cards:** Model image, name, regular price struck through beside the sale price, a colour-swatch note and a size selector from 00 to 16 on the card.
**Collection page and filters:** Not verified (page not retrievable).
**Product page layout (gallery, size and fit, add to bag):** Not verified; the home text hints at multiple views (front, back, side, zoom).
**Bag and checkout:** Not verified.
**Motion and micro-interactions:** Carousels with keyboard-arrow hints and as-you-type search suggestions; animation itself not verified.
**Image art direction (crop, light, colour, model styling):** Floral prints and neutral grey studio backdrops are mentioned in the fetched text; visuals not verified.
**Colour use:** Not verified.
**Footer:** Customer care links, contact block with phone and hours, live chat, returns and contact quick links.
**Mobile patterns:** Menu with a "back" drill-down; other patterns not verified.
**What makes it feel premium:** Not verified visually; the structured sale carousels and size-on-card imply a conversion-first rather than editorial layout.
**What to avoid:** Ensure bots or slow loads do not break the first impression (my run could not load the page reliably); sale-first homepage dilutes brand story.
Reusable for ZAYLORA: Show the full size range (and out-of-stock states) directly on cards in carousels such as "recently viewed" to shorten the path to bag.

---

## 8. Mytheresa (mytheresa.com)

**Header and navigation:** A bright red promo bar, a gender and "life" switcher (women, men, kids, life) at far left, a light-weight uppercase-feeling wordmark centred, region and language right, then a second row of category links (new arrivals, designers, clothing, shoes, bags, accessories, jewellery, holiday, sale in red) with an underlined search field and account, wishlist, bag icons at the right.
**Hero:** Home content is a designer-led feed (a hero banner of the current campaign and product carousels); the sampled home view was an editorial product page rather than a clean hero, so layout not fully verified.
**Typography scale and pairing:** An Optima-style humanist serif for page titles and prices (28px titles, 20px prices) paired with a Gill-like sans for UI (12 to 16px, mild tracking); designer name on product pages is in large serif.
**Grid and whitespace:** Four-up grid (about 326 x 369 cards, 30px outer margin) on a pale blue-grey tile colour, with a roomy header stack; the collection first shows four large sub-category tiles.
**Product cards:** Designer name, product title, price, heart wishlist top right, and a pale lavender-grey image background; a "new" tag appears at the top left of imagery.
**Collection page and filters:** Breadcrumb, serif "Dresses" title, four visual sub-category tiles, then a single row of dropdown filters (categories, designer, size, material, colour, sleeve, pattern, sale) with product count and sort at the right.
**Product page layout (gallery, size and fit, add to bag):** Left: large product images in a scrolling/horizontal stack (about 708 x 801 each); right: breadcrumb, designer name in serif, descriptor, price with "excl. duties, taxes and shipping", a "Choose your size" dropdown and "true to size" note, a black Add to bag with a heart, a free-shipping banner and an expandable Product Details section.
**Bag and checkout:** The route I guessed returned a "page not found"; actual bag and checkout not verified.
**Motion and micro-interactions:** Product images scroll horizontally on mobile with a small progress bar under the image; wishlist toggles and dropdown filters; other motion not verified.
**Image art direction (crop, light, colour, model styling):** Consistent, neutral, pale blue-grey studio backdrop and full-frame cut-outs across thousands of designers, which unifies a multi-brand catalogue; editorial campaigns come from the designers.
**Colour use:** White, black, a lavender-grey photo background and a bold red for sale messaging.
**Footer:** Not captured (below fold); not verified.
**Mobile patterns:** Hamburger plus search icon in a compact header, full-width square-ish product image with a swipe progress bar, price and name immediately beneath, two-up listing grid.
**What makes it feel premium:** Large clean imagery, serif titles and prices, and a restrained black-and-white UI that lets multiple luxury brands sit together.
**What to avoid:** Multi-level header plus a red promo bar uses a lot of vertical space; the small dropdown size selector adds a click versus visible size chips.
Reusable for ZAYLORA: Visual sub-category tiles (four big cards: day, evening, and so on) above the product grid to guide shoppers before filters.

---

## 9. Moda Operandi (modaoperandi.com)

**Header and navigation:** A lavender promo bar (currency, email offer, stylist link), then a top-level switcher (fashion, beauty, home) at left, a wide-spaced serif-caps wordmark centred and search, account, favourites and bag at right; a second centred row lists categories (new, sale, holiday, trunkshows, edits, designers, clothing, dresses, shoes, bags, jewellery, accessories, stylists) with coloured sale and holiday links.
**Hero:** A three-panel carousel: two full-height editorial still-life photos flank a centred sage-green text card with a small tracked kicker, a big serif headline and an underlined "Shop now"; dots below.
**Typography scale and pairing:** A modern serif for headlines (32px page titles, 20px product titles) and a clean geometric sans for navigation, prices and buttons (13 to 16px, tracked), with all-caps for primary buttons.
**Grid and whitespace:** Collection is a four-column grid (about 318 x 509 images, 36px outer margin) with decent gutters; sections on the homepage use large centred serif headings like "What's new".
**Product cards:** Designer name, product name and price under the image; an "Exclusive" or "Preorder" label; favourites heart. Prices are 13px.
**Collection page and filters:** A serif "Women's Designer Dresses" title, breadcrumbs, a "Show filters" toggle with active count, the item count and a "Sort by: Featured" control.
**Product page layout (gallery, size and fit, add to bag):** Vertical thumbnail rail at left, a large central image, and a right column with an Exclusive tag, designer, serif product title, price, colour selector, size guide with a "fits true to size" recommendation, a size dropdown, a delivery-date ZIP field, a solid dark ADD TO BAG and an outlined "add to favourites", then an editor's note.
**Bag and checkout:** The bag page asks you to sign in to see items; items and checkout flow not verified. A newsletter modal (15% off) appears on first product view.
**Motion and micro-interactions:** Hero carousel with arrows and dots, modal pop-up with a fade overlay; further motion not verified.
**Image art direction (crop, light, colour, model styling):** Rich still-life flat lays and moody editorial portraits for features; product images use white backgrounds with model shots, plus occasional street-style location photography in modals.
**Colour use:** White with ink-black text; a muted pastel scheme for panels (lavender bar, sage hero card) and brand purple accents on links.
**Footer:** Client services (private concierge, contact, FAQs, shipping, tracking) in link columns; detail not verified.
**Mobile patterns:** Four items visible in a horizontal row on the home mobile view; collection is a two-up grid of tall (about 183 x 293) cards.
**What makes it feel premium:** Editorial still-life photography and a serif headline voice that feel like a magazine rather than a store.
**What to avoid:** A newsletter modal over the product page before the shopper has even seen the dress; top nav with 13 links is overloaded.
Reusable for ZAYLORA: A centred pastel text card flanked by two tall editorial images for the home hero, giving a calm editorial rhythm.

---

## 10. Atticus Finch Clothing (atticusfinchclothing.com.au)

Note: this is a men's and unisex multi-brand boutique in Melbourne, not womenswear, so patterns apply to structure and not styling. Product sampled was a boot, not a dress.

**Header and navigation:** A transparent header on the home hero with "Menu" and a search icon at left, a thin tracked two-line wordmark ("Atticus Finch / Clothing") centred, and wishlist, account and bag with small navy count badges at right. A full-screen menu opens from "Menu".
**Hero:** A full-viewport dark video or film still (a collaboration drop) with a huge centred collaboration lockup and one underlined line with an arrow ("Available 10am November 10"); no clutter.
**Typography scale and pairing:** A single Helvetica-style grotesque throughout: 13px body, 22px uppercase bold page titles, 56px bold on the hero logo text, tight and utilitarian.
**Grid and whitespace:** Four-column grid (about 315 x 394 images, 4:5) with 36px margins, small gap and plenty of white; the product page uses a large 738 x 923 image with a thumbnail rail.
**Product cards:** Image, uppercase name, price, a "Quickshop" action and an "N sizes available" line, which gives stock urgency without clutter.
**Collection page and filters:** Bold uppercase collection title and a results list; filters not captured in the first view (not verified).
**Product page layout (gallery, size and fit, add to bag):** Left thumbnail rail (four images) and a large central image on a warm blush backdrop; right column has the name, price, a "free shipping over $150" note, colour swatches with thumbnails, large size boxes (selected one tinted) and a deep navy "Add to basket" with a heart; description and shipping accordions below.
**Bag and checkout:** Empty "Basket" page with a "Start shopping" button, payment-method row and store hours; full cart not verified.
**Motion and micro-interactions:** Autoplaying hero video, quickshop overlay on cards, and cart counter badges; other motion not verified.
**Image art direction (crop, light, colour, model styling):** Hero is dark, shallow-focus and cinematic; product shots are tight, centred cut-outs on a warm blush seamless with soft shadow, consistently lit.
**Colour use:** White and black with a deep navy for primary action and badges; the blush product backdrop adds warmth.
**Footer:** Boutique address, opening hours and phone number, free-shipping note and newsletter block; strong local-boutique character.
**Mobile patterns:** Two-up grid (about 170 x 213), hamburger-style Menu label, same quickshop pattern; other patterns not verified.
**What makes it feel premium:** A cinematic full-bleed hero with almost no text and a boutique voice (hours, address) that feels personal.
**What to avoid:** Bold 56px grotesque on the hero feels streetwear rather than luxury modest-fashion; heavy bold product titles are less refined than light or serif ones.
Reusable for ZAYLORA: A quiet "Quickshop" overlay on cards with an "N sizes available" line, giving fast add without leaving the grid.
