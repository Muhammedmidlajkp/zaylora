# Supplemental research B (verified pass)

Method: isolated Playwright contexts, 1440x900 desktop and 390x844 mobile (touch, 2x), 2026-11-29. Computed styles read from the live DOM. Screenshots in `research/shots/<site>-<home|collection|product>-<desktop|mobile>.png` (plus `*-bag-*`, `eka-home-desktop`, `abadia-product-*`). No login, no form submits, nothing added to a bag. Cookie banners were not accepted (a few remained visible in shots). Things I did not see are marked "not verified".

Caveats: header heights are the sticky/fixed stack at the top (often includes the announcement bar). "Grid cols" come from card positions and can be unreliable on carousel rows; trust collection pages over home. Test products: Anita Dongre = Evren Green Kurta Set; Aab = Two Piece Open Abaya Taupe; Haute Hijab = Everyday Chiffon Hijab Navy (a hijab, not a garment); Modanisa = Alia Modest Dress Black; Gulabo = Shriya Peach Kurta Set; Eka = Arabella Dress; Ounass = Jovani Peplum Sequin Column Gown; Raw Mango = Teej & Rohi kurta set; Abadia = Topstitch Panelled Bisht.

---

## Anita Dongre (anitadongre.com)

- **Header/nav**: Green announcement bar ("Free Shipping Across India | Free International Shipping on Orders Above $400"), then white header, about 127px total on desktop (119px mobile). Logo centred; "Ship to: India Rs" country/currency switch top-left; search, account, wishlist, bag and a green WhatsApp icon top-right; nav row centred underneath: Women, Men, Wedding, Jewelry, Accessories, Gifting, Grassroot, Discover. Nav is Montserrat 12px/500, normal tracking, sentence case.
- **Hero**: Not fully verified (home has a looping carousel and a rail of silhouette chips: lehengas, gowns, sarees, skirt sets, sherwanis, etc.). Silhouette-led browsing is the cue.
- **Type**: Body Montserrat 16px/500. Product title H1 is "Crimson Pro" serif, 35px desktop / 28px mobile, weight 300, tracking 3px, uppercase. Price 28px desktop / 20px mobile, Montserrat 400. Home H1 32px/700 Montserrat. Colours: text #252525, white page, warm cream product page, gold accents on brand name and "MRP inclusive of all taxes".
- **Grid**: Collection 4 columns desktop (about 341x512 images, 8px gutter), 2 columns mobile (8px gutter). Card image ratio 2:3 (0.667).
- **Product card**: Brand line "Anita Dongre", name 16px/500, price INR; small "READY TO SHIP" tag on some cards. No hover add-to-bag observed.
- **Collection/filters**: Breadcrumb, "139 Results", filter bar Category / Price / Color / Size / Brand (desktop dropdown row), Sort; mobile has Filters and Sort buttons. A "Ready To Ship" chip sits near the top.
- **Product page**: Thumbnail rail left + large image, details right. Colour swatch; size boxes XS to XXL with "View Size Guide"; **"Delivery Method: Home Delivery / Store Pick-up"** radio; black full-width Add To Cart (50px desktop, 44px mobile, 0 radius, 15px/14px Montserrat, sentence case); wishlist heart. Made-to-order note: about 45 business days to produce, ships in India and internationally. Accordions: Product Details, Contact Our Stylist, Delivery & Returns, Disclaimer. "Contact our stylist" is a WhatsApp/assist cue. No fit/model height or coverage line seen (not verified in accordions).
- **Bag/checkout cues**: Currency/country switch in header (INR default, USD link seen in markup). Free shipping India. COD, UPI, pincode checker: not verified on the page (the delivery accordion was not opened).
- **Motion**: Home carousel with pause control; product image carousel with arrows and dots. Nothing else verified.
- **Mobile**: Header 119px; collection 2-up; sticky-style add button 44px. Cookie/tracking consent modal (Yes/No) is large and covers the buy area on first load, so avoid that pattern.
- **Premium cues**: Serif spaced uppercase title paired with a clean sans; price displayed big and light; clear "made to order vs ready to ship" status; "inclusive of all taxes" line.
- **Avoid**: Large blocking consent modal; two-row header plus announcement (127px) eats the viewport; 16px/500 body is heavy-feeling.

## Aab (aabcollection.com)

- **Header/nav**: Black announcement strip ("Free UK delivery over 120 GBP", underlined). Cream header with script-style "aab" logo left, region selector "UK" beside it, nav centred (uppercase, Narin 14px/500, tracking 1.47px): Black Friday, New Arrivals, Clothing, Hijabs, Journal, Lookbook, Collabs. Icons right: search, account, wishlist, bag. **At 1440px the last item "Collabs" wraps to a second line (visible bug)**; fine to note as an avoid.
- **Hero**: Split screen, black-and-white portrait left, black panel right with spaced uppercase promo and a small text-link "Shop now". Below, a statement block about "size and length options to fit your silhouette" with coverage language (no plunging necklines, no awkward slits).
- **Type**: Narin (geometric sans) everywhere. Body 16px/400, tracking 0.48px. H1 25px/500 uppercase with 2.6px tracking on collection (18px on mobile); product H1 21px/500 uppercase, 2.2px tracking. Price on product 18px/500; sale price red (#D60707) on cards, 14px uppercase. Button 12px/500, 1.68px tracking, uppercase. Colours: bg #F4F2EA (warm cream), ink #252423, button fill #252423 with cream text.
- **Grid**: Collection 3 columns desktop (card about 303x423, 46px column gap, 64px row gap), 2 columns mobile (4px gap, about 189x264). Image ratio about 5:7 (0.715). Product page "you may also like" 4 columns.
- **Product card**: Image, small "NEW IN" and "30% OFF" labels, uppercase name, struck-through original + sale price. 
- **Collection/filters**: Long descriptive SEO paragraph under H1; "Sort by" and "Filters" controls (drawer pattern); no inline filter rail.
- **Product page**: Product title, price, short description, "Size & Length Options" note, colour, **size XS to XXL buttons with "Size guide" link**, black Add to Bag (44px, 0 radius) plus "Add to wishlist". Below: collapsible "Fabric & Fit" with fit scale (Slim / Regular / Loose), Description & Details, Materials & Care, Delivery & Returns ("Free delivery on orders over 120 GBP", easy returns). **Length is a selectable option on two-piece sets** (the copy says available with size and length options) but I did not open the length selector (not verified how it is shown). Page text also mentions instalments (EMI/Klarna-type) and a chat widget; WhatsApp mention is in text only (not verified as a button).
- **Bag/checkout cues**: Region switch (UK); free-delivery threshold; bag drawer not opened.
- **Motion**: Not verified.
- **Mobile**: Cards 2-up with tight 4px gutter; collection H1 18px.
- **Premium cues**: Warm cream canvas with near-black ink, wide letter-spacing on small caps, script logo, explicit coverage promise, fit scale showing loose vs slim.
- **Avoid**: Nav wrap at 1440; red discount text everywhere during sale (cheapens); long SEO block above products.

## Haute Hijab (hautehijab.com)

- **Header/nav**: About 107px tall on desktop, 66px mobile. Nav left to right: Just In, New to Hijab?, Hijabs, Accessories, Collections, Gift Guide, Black Friday; Log in, Cart, and a **country selector showing "India"**. Nav is "nobel" font 14px/300, 0.6px tracking, sentence case. Mobile header collapses to hamburger plus Cart.
- **Hero**: Full-bleed lifestyle image with white H1 (nobel 40px/500; 30px mobile) and a "Shop now" button. Promo-driven (Black Friday).
- **Type**: Single sans (nobel) at light weight 300; body 16px (15px mobile), tracking 0.6px, colour rgba(18,18,18,.75) on white. Price 16px (18px on product), tracking 1 to 1.3px. Product H1 40px/500.
- **Grid**: Collection grids not reliably measured (carousel rows). Product recommendation tiles about 243x250 (near square) on desktop. Hijab cards show swatch/colour variants (not verified in detail).
- **Collection/filters**: Collection page opens with a descriptive paragraph on the fabric (opaque, breathable), then filters/sort (not opened).
- **Product page**: Price in INR ("Rs. 1,900.00 INR, tax included, shipping calculated at checkout"). **Option group "Size": Rectangle 68 x 27 inches / Square 40 x 40 inches** (dimensions in the option label); colour and material options; quantity stepper; Add to cart. Fabric guide sliders (texture, thickness), "Sheer fabric is opaque when folded", "Underscarf and magnets recommended" guidance; accordions Materials & Care, Shipping & Returns; reviews with filters; "How to wear it" video/media; "Pair it with" cross-sell. Page text mentions instalments (EMI-like) and COD only in boilerplate (not verified as an option).
- **Bag/checkout cues**: Country switcher defaults to India with INR, shows "shipping calculated at checkout". Bag drawer not opened.
- **Motion**: Video on the product gallery ("Play video"); other motion not verified.
- **Mobile**: Gallery with 5 to 6 media; 2-up related tiles; sticky add-to-cart not verified.
- **Premium cues**: Practical fabric education (a "fabric guide" with texture/thickness scales) turns modest-wear specs into a trust feature; photo reviews with filters by quality/colour/fabric.
- **Avoid**: Heavy promo emoji in nav; very light 300 weight at 16px grey reads weak; relying on "shipping calculated at checkout".

## Modanisa (modanisa.com)

- **Header/nav**: Fixed header about 135px (top utility strip: Help & Support, Sign up or Login, language/currency "English - USD"; main row: logo, search, Favourites, Basket; category row: New Arrivals, Hijab, Clothing, Evening Wear, Outerwear, Plus Size, Shoes/Bag, Accessory/Cosmetic, Outlet). A **"Shipping To" country and language modal** appears on first visit.
- **Hero**: Banner pair (about 590x250 tiles, 2 columns); dense campaign rows. Marketplace feel.
- **Type**: Body Trebuchet MS 12px; headings HankenSans 24px/700 (18px mobile); product title "function_probook" 22px/400, card title 20px/600. Page bg #F9F9F9.
- **Grid**: Collection 4 columns desktop (225x300 images, 20px gap, ratio 3:4 = 0.75), 2 columns mobile (about 175 wide, ratio varies up to 0.56). Header "3337 items found", sort options: Editor's Picks, Bestsellers, Price High to Low, Price Low to High, New Arrivals. Filter facets: Category, Size, Color, Brand, Fabric, Style. Toggle chip "Shipped in 24 hrs".
- **Product card**: Name, percent-off badge ("50% OFF"), price in USD, small "Running out!" scarcity tag on the product page.
- **Product page**: Breadcrumb; colours; size selector with **EU sizes 46 to 52 and a Size Chart with EU / UK / US tabs**; the page states product labels use EU measurements; Add to Basket button (small, 14px); "Estimated Delivery Time: 03 December to 09 December", "Worldwide Shipping", "Shipping in 24 hours"; product details include fabric info, **model/garment measurements (Bust 63 cm, front length 142 cm)**, editor's note with silhouette and coverage wording (full-length, high neckline, balloon sleeve).
- **Bag/checkout cues**: Currency and ship-to country selectable; dated delivery estimate; bag not opened.
- **Motion**: Not verified.
- **Mobile**: 2-up grid with Filter and Sort buttons; sort sheet.
- **Premium cues**: None in the visual sense; useful functionally: size chart tabs by region, dated delivery estimate, garment measurements stated in cm, per-product modest-coverage description.
- **Avoid**: Dense marketplace layout, 12px body, discount badges, scarcity tags, tiny add button.

## Gulabo Jaipur (gulabojaipur.com)

- **Header/nav**: Dark brown promo strip (Black Friday codes, extra 5 percent off prepaid, a scrolling marquee: wedding season, free shipping above Rs 3,000) then cream header: hamburger left on mobile, wordmark "GULABO / JAIPUR" centred (serif caps, small spaced "JAIPUR" beneath), search/wishlist/bag right. Desktop nav row: New In, Ready to Ship, Express, Women, Kids, Wedding, Accessories, BF Sale, Celebrities (dropdown carets on some). Total stack about 104 to 133px (69px header element alone).
- **Hero**: Full-bleed model image with huge Cormorant Garamond H1 in white (105px desktop, 50px mobile), subline "Handcrafted shararas, anarkalis & festive sets from Jaipur", two CTAs (Shop the Wedding Edit, Ready to Ship), "Scroll" cue.
- **Type**: Display Cormorant Garamond 400 (H1 collection 74px, product 46px desktop / 32px mobile); UI Jost 300, 16px; prices 14.4px with 0.58px tracking; button 11.8px/500 uppercase with 2.4px tracking. Colours: page cream #FBF6EF, ink #2A201B, panel beige #F3E8DC, CTA rose/berry #AE3F58 with white text (0 radius, 46px tall).
- **Grid**: Collection 4 columns desktop (300x400 images, 16px gutter), 2 columns mobile (168x224, 14px gutter). Image ratio 3:4. Cards carry "10% OFF" and "Add to bag" overlay control and small uppercase label tag.
- **Collection/filters**: "125 styles", "Filters" button and "Sort by" dropdown with Featured / Most relevant / Best selling / A-Z / Z-A / price / date. Collections are shopped by garment type, occasion, fabric and kids.
- **Product page**: Breadcrumb, gallery with arrows and 5 thumbnails, star rating, price with struck-through MRP and "10% OFF", **"First order? Pay Rs 5,778 with code WELCOME15"**, **"In stock and ready to dispatch. Leaves our Jaipur studio within 24 to 48 hours"**, **"Model is wearing size small. She is 5.8"."**, size grid **XXS to 6XL (11 sizes incl. plus sizes)** with Size Guide, colour, qty stepper, berry ADD TO BAG, wishlist, trust trio (Handcrafted in Jaipur / Free Shipping / Quality Checked), accordions: Description (lengths in inches: kurta 45, pant 38, dupatta 2.5 m), Fabric & Care, Shipping & Returns. Page text also has instalment/EMI, UPI, COD and WhatsApp wording.
- **Bag/checkout cues**: **Floating green WhatsApp chat button** bottom-right on mobile and desktop; prepaid discount; coupon codes in the strip; free shipping threshold Rs 3,000; "Express" nav entry (fast delivery). Pincode checker and COD toggle: not verified as UI (words appear in page text).
- **Motion**: Marquee in strip; hero scroll cue; gallery arrows. Not otherwise verified.
- **Mobile**: Header 133px with strip; hamburger drawer; gallery near full width with thumbnails; WhatsApp bubble overlaps thumbnails.
- **Premium cues**: Large serif display on a warm cream/rose palette; short reassurance trio; precise garment lengths and model height; "dispatch within 24 to 48 hours" statement.
- **Avoid**: Three-line sale strip on mobile (about 125px), discount badges and sale codes on every surface, the WhatsApp bubble covering content.

## Sabyasachi (sabyasachi.com)

- **Header/nav**: Tall header (about 140px desktop, 52px mobile). Centred wordmark, nav in futura-pt 14px/500 with 1px tracking, uppercase-style labels: What's New, High Jewellery, Fine Jewellery, Womenswear, Menswear, Weddings, Accessories, The Met | Sabyasachi, World of Sabyasachi. Cart icon and account link; locale/region redirect in links (US region seen).
- **Hero**: Full-bleed film/lookbook (title "Bengal Byzantine Broadway", Watch now), then a stack of full-width editorial tiles each with a single "Explore" link (Evening Collection, Autumn/Winter, Heritage Menswear, High Jewellery, Bridal Couture, etc.).
- **Type**: futura-pt throughout; hero H1 36px/600 desktop (28px mobile) with 4px tracking, white over image. Body 18px/400 black on white.
- **Grid / product card / filters / product page / bag**: **Not verified.** Womenswear and other category pages are editorial (quote-led essay plus lookbook), with no product links, prices or add-to-bag found on the pages I tried, so there was no real garment page to measure (the bag icon links to /cart). Treat the site as a pure editorial/inquiry model.
- **Motion**: Auto-playing hero film; scroll-linked tile reveal not verified.
- **Mobile**: Header collapses to 52px; same tiles stacked.
- **Premium cues**: No prices, no sale language, no badges; full-bleed image tiles with one quiet link; long poetic copy; extreme restraint.
- **Avoid**: Copying the no-commerce structure: it hides price, size and delivery, which Zaylora needs.

## Eka (ekadesignstudio.com, redirects to ekadesignstudio.in with Rs pricing)

- **Header/nav**: About 80px desktop, 55px mobile, sticky, transparent over the hero. Square "EKA" logo left, nav in a spaced uppercase display sans ("Forma DJR Display", 14px, 1.4px tracking): Shop, New Arrivals, Campaign, Craft, About; search and bag with a small count badge right. Nav and body grey (#545454, nav at lower opacity over image).
- **Hero**: Full-width stacked image/video sections, each with a "Discover the Collection" label and a thin rule; sound toggle; closing links Crafts and Techniques, Explore Our Stores. Scroll-driven sections (hero image slid out of the top in my screenshot after scroll reset).
- **Type**: Forma DJR Display only, 14px/400, tracking 1.4px, uppercase for nav and button. Page bg #F5F5F5. Price 14px grey (#696969). Product page has no visible H1 style found (title appears as uppercase text).
- **Grid**: Collection 6 columns desktop at about 225x338 with **0px column gap** (images butt together) and a 130px row gap; mobile 2 columns, 15px gap, 163x244. Image ratio 2:3.
- **Product card**: Uppercase name, "Sale price Rs.32,500.00". No badges seen; very sparse.
- **Collection/filters**: Heading "Women - Shop all - Dresses", "Sort by" and "Filters" only.
- **Product page**: Product title, price "Rs.", "Available in" size buttons **XS to XL**, Size Guide, grey "Add to cart" (40px, 0 radius, uppercase, white on grey #949494), short brand statement, "Garment description", fabric spec ("handwoven cotton silk"), accordions Size & Fit, Shipping, Product Care, Share; "Style it with" (lining pieces sold separately: a **lining add-on** is a modest-wear-relevant pattern) and "You may also like".
- **Bag/checkout cues**: Domain redirects to India store in INR (currency switch not seen). COD/WhatsApp/pincode: not verified.
- **Motion**: Scroll-driven hero sections and sound toggle video; other not verified.
- **Mobile**: Sticky 55px header; 2-up grid; image-led.
- **Premium cues**: Zero-gutter edge-to-edge grid, tiny uppercase tracking, muted grey, no sale language, huge row gaps, "style it with lining" cross-sell.
- **Avoid**: Low-contrast grey on grey (nav at 40 percent opacity, add button grey on grey fails accessibility); too sparse for conversion on mobile.

## Ounass (ounass.ae)

- **Header/nav**: Dark top strip ("2 hour delivery in Dubai / Free gift packaging / Go seamless with Apple Pay") then header with Women / Men / Kids toggle, **"UAE Change" country selector, Arabic language switch**, Account, Wishlist (0), Bag (0), and a category row: Cyber Sale, New In, Designers, Clothing, Dresses, Shoes, Bags, Beauty, Jewellery, Accessories, Gifts, Home, Pre-loved. Stack about 145px home / 185px on listing pages; 48px on mobile.
- **Hero**: Full-bleed home banner tiles with three entry buttons (Shop Women / Men / Kids) and an app-install promo code line.
- **Type**: NunitoSans 16px/400 body; collection H1 uses "Portrait" serif 30px (22px mobile); product title is small 16px sans. Card text 14px, **price in terracotta (#B87253)**; add button 13px/700 uppercase, terracotta fill, 2px radius, 44px tall.
- **Grid**: Collection 3 columns desktop (about 297x445 images, 30px gutter, 50px row gap), 2 columns mobile (173x259, 15px gap). Ratio 2:3.
- **Product card**: Brand (small caps-ish), name, price in AED; "New season" and "Cyber sale" tags, percent-off badge with struck-through price.
- **Collection/filters**: "Filter by Dress Type" facets with counts incl. **Abayas & Jalabiyas (7)**, sort, brand A to Z rail on mobile.
- **Product page**: Brand, name, price in AED, "Interest-free instalments available", loyalty points line, "We offer price match", **size selector with region (US) and Size Guide**, "Shipping from UAE: 2-hour and same-day delivery to Dubai" with a **city select (Dubai, Abu Dhabi, Al Ain, Sharjah, Ras Al Khaimah, Rest of UAE)**, ADD TO BAG, accordions (Editor's advice, Size & Fit, Design details, Delivery & Free Returns), "Need help? Call / WhatsApp / email", Shop the Look, You May Also Like.
- **Bag/checkout cues**: Bag page is /cart (empty state tested only: "Your shopping bag is currently empty" with a Start Shopping button; footer shows WhatsApp customer care number, payment and returns links). Bag drawer not opened. Apple Pay and instalments promoted; **COD and pincode: not verified** (word appears in text only).
- **Motion**: Not verified.
- **Mobile**: 48px header; strip text 11px; 2-up grid; add button fixed height 44px.
- **Premium cues**: Serif collection titles, city-level delivery promises, WhatsApp care, Apple Pay and instalment messages near the CTA, Arabic toggle.
- **Avoid**: Heavy badges (new season, sale, percent off), loyalty points noise near price, tall 185px stack.

## Raw Mango (rawmango.com)

- **Header/nav**: Fixed white header 56px (desktop and mobile). Nav (D-DIN Regular 13px uppercase, 0.5px tracking, **green #00552E**): Shop, Campaign, Craft, "Raw Mango" in Devanagari, About, Search, Cart (0). Mobile: wordmark left, Cart right.
- **Hero**: Edge-to-edge editorial image tiles with tiny uppercase labels (Festive Edit, Ready to Ship, Jackets, Bhitti Chitra) each with "Shop now". No headline copy.
- **Type**: Only D-DIN Regular, 13px for body, nav, titles and prices, 0.5px tracking; product H1 15px (13px mobile) sentence case; button 16px uppercase green text on transparent (no fill, 44px tall).
- **Grid**: Collection about 8 columns? Measured 8 tiles per row at 180x270 with **0 gutter** in the first row of the kurta-sets page at 1440 (likely a tight dense mosaic; not reliable) and 2 columns on mobile (195x293, 0 gap). Ratio 2:3.
- **Product card**: Name in uppercase 13px, "INR 32,800" price line, small "READY TO SHIP" label on some.
- **Collection/filters**: Heading "KURTAS", a single "Sort & Filter [1]" link.
- **Product page**: Name, "Regular price INR 32,800 [Inclusive of all taxes]", colour, **size S / M / L plus "CUSTOM" and "SIZE CHART"** links, green-outlined ADD TO BAG, accordions Description, Shipping, Care, "Need assistance?" link, related products. Handwoven textile note ("natural variations in colour and weave").
- **Bag/checkout cues**: Cart page /cart tested empty only: "Shopping bag, items in the bag: your cart is empty, Continue shopping". INR with tax-inclusive note. Pincode/COD/WhatsApp: not verified.
- **Motion**: Not verified.
- **Mobile**: 56px header, 2-up edge-to-edge grid.
- **Premium cues**: One typeface at one size, no sale vocabulary, no borders, near-zero gutters, a single brand colour used for text and buttons, Devanagari wordmark.
- **Avoid**: 13px everywhere with no hierarchy hurts scanning; ghost (outline-only) CTA on product page has low visual weight.

## Abadia (shop.abadia.me)

- **Header/nav**: Sticky 54px desktop (42px mobile). Wordmark "Abadia" left, nav (futura-pt 14px, 81 percent black): Shop, About, Contact; right: currency "INR", Search, Basket with count text. Cream background (#FEFCFA).
- **Hero**: Full-bleed image with white Halant serif H1 (40px) and one "Shop" link; short brand blurb ("Saudi luxury fashion house celebrating culture through timeless design"). Then "PS27" feature cards with name, price and "More info".
- **Type**: Halant serif for titles and price (product H1 32px desktop / 24px mobile; price 24px Halant!), futura-pt for body at **12px**. Colour: ink rgba(0,0,0,.81). Price in INR (e.g. 88,556 INR).
- **Grid**: Collection has a "Column grid" toggle (changes the number of columns), category tabs (Skirts, Outerwear, Abaya, Dresses, Farwas, Pants, Tops), Filters drawer with **Size XS S M L XL O/S plus US 2/4/6/8**, Category, Availability, Price slider (shown in AED symbol then INR), Colour. Image ratio about 4:5 (339x424). Mobile 2-up (161x202).
- **Product card**: Image, name, price "INR", "More info" link; no badges.
- **Product page**: Large vertical image column, title (Halant 32px), price (Halant 24px), "About the item", colour, **size selector with "Find your size" (O/S shown here)**, Add to Cart (text-only 14px), "Chat with us", accordions Specification, Fit & Size, Materials, Shipping & Returns, "Style with". Gallery 3 images; hover zoom, "Open image in full screen".
- **Bag/checkout cues**: /cart is a page ("Your cart is empty, Have an account? Log in to check out faster, Continue shopping", then "You may also like"). Currency switch INR/AED present; region detected as India. COD/WhatsApp/pincode: not verified.
- **Motion**: Basket "Adding to basket" state exists; image zoom; not otherwise verified.
- **Mobile**: 42px header; 2-up grid; sticky "Add to Cart" label appears at top of text on mobile (sticky bar not verified).
- **Premium cues**: Serif price and title; tiny 12px sans; generous whitespace; no sale vocabulary; abaya/farwa/bisht as first-class categories; "Find your size" helper.
- **Avoid**: 12px body, text-only add-to-cart with no button chrome (low affordance), "More info" repeated on every card.

---

## Cross-site takeaways for Zaylora (verified items only)

- Size plus length as two explicit choices: Aab states it (size and length options, "we don't believe one length fits all"); Gulabo lists garment lengths in inches plus model height and size worn; Modanisa gives cm measurements and EU/UK/US size chart tabs. Aim for: size chips, length chips (where offered), "model is X cm wearing Y", a coverage line (neckline, sleeve, sheerness, lining).
- India cues seen: Anita Dongre (Ship to India Rs, Home delivery vs Store pick-up, made-to-order lead time), Gulabo (dispatch in 24 to 48 hours, WhatsApp floating button, prepaid discount, Express), Raw Mango (INR, tax-inclusive note, Custom size link), Haute Hijab (India country selector, INR).
- Gulf cues seen: Ounass (UAE selector, Arabic toggle, city list, same-day/2-hour delivery, Apple Pay, instalments, WhatsApp), Abadia (INR/AED switch).
- Not verified anywhere in this pass: UPI/COD/pincode as actual UI controls (only as text), bag drawers (only empty /cart pages seen), hover or scroll motion details.
- Type pairings that read luxury here: Cormorant or Halant or Crimson serif display plus Jost, futura or Montserrat small sans with 1 to 3px tracking on uppercase labels; warm cream backgrounds (#F4F2EA, #FBF6EF, #FEFCFA) rather than pure white; 2:3 or 3:4 image ratio; 0 radius buttons.
