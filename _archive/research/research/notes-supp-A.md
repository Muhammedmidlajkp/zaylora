# Supplemental verified pass A (Playwright, isolated contexts, 1440x900 and 390x844 mobile)

Method: live DOM computed styles, read on 2026-11-29 from an India IP. No login, no bag actions, no UA changes; no site blocked. Screenshots in `shots/<site>-<home|collection|product>-<desktop|mobile>.png` (all 8 sites x 3 pages x 2 viewports, plus Polene product re-shot).
Caveats: geo/cookie modals sit over some shots (The Row "we don't ship to India", Lemaire country prompt, Polene redirect prompt, Loewe cookie sheet, Zimmermann cookie bar). The generic card detector mis-read grid columns on Khaite/Toteme/Zimmermann (counted carousel/duplicate links), so per-row counts for those come from the screenshots, not the numbers. Currency/prices are local-market (INR/HK/EU). Hover/motion was not tested anywhere unless stated.

## The Row (therow.com)
- header/nav: Slim 48px white bar, non-sticky ("relative"). Black 30px announcement strip above. Left: Women/Men/Handbags/Sale/Home/Collections/Special Projects/Galerie as plain 13px text; wordmark centred in wide-tracked small caps; right: Search/Stores/Saved/Login/Bag (0). No icons, no hamburger visible on desktop.
- hero: Full-bleed (1440x810) greyscale portrait, no headline or CTA over it on first view (not verified past the modal). 
- type: Basic Commercial (grotesque) at 13px/400 everywhere: body, nav, h1, product title, price, card text. Letter-spacing normal, no uppercase. Body text colour near-black (28,27,27) on pure white. Zero type hierarchy by size; hierarchy is purely space.
- grid: 4 columns of 320px, 40px column gap, 100px row gap, 20px side margin. Mobile: 2 columns of 190px, 10px column gap, 30px row gap, edge-to-edge (0 margin).
- product card: image ratio 2:3 (0.667); two lines under the image, name then price, both 13px black, left aligned, no badges/swatches seen.
- collection/filters: h1 is just "Dresses" at 13px, same as body (nearly invisible title). Filter UI not verified.
- product page: Sticky-feeling two-column: large image column ~617x926 (2:3) on left, text column right. Title 13px, price 13px, colour swatch + size numerals, full-width outlined (not filled) "Add to Shopping Bag" button, then accordion rows Details / Size & Fit / Material & Care / Shipping & Returns. Mobile image is 390x585 full bleed.
- motion: not verified.
- mobile: 48px header, same 13px type, 2-up grid.
- premium cues: single size, single weight, no tracking, no colour accent, extreme whitespace (136px between rows on desktop), restrained prices in plain text.
- avoid (for us): the geo-block modal before browsing; unusable-small 13px at mobile touch targets; invisible h1.

## Khaite (khaite.com)
- header/nav: 56px, transparent over white, black announcement bar (free shipping) with close. Desktop: left nav Featured/Shop/Gifts/Leather Goods/Collections/Sale at 12px Fakt Pro; centre logo as a high-contrast serif wordmark image; right Search icon, Stores, Wishlist, Account, Cart (0). Mobile: "Menu" left, logo centre, search + Cart right, 13px.
- hero: homepage first view is a dark/photographic full-bleed with white "KHAITE" overlay and small "Shop" links (detail not fully verified).
- type: Fakt Pro 12px/400 (350 on price) for UI; H1 on collections in ITC Galliard italic serif (20px desktop, 14px mobile, sentence case), product title in the same serif at 16px/350. Serif italic + small grotesque pairing is the signature. Letter-spacing normal; card names are uppercase small.
- grid: collection is 4-up on desktop, side margin 64px, ~4px gutter between tiles (almost flush), tile image 325x455 (5:7, 0.714) on a pale grey (~#f7f7f7) panel with the garment cut-out centred. Mobile: 2-up flush, 195x273, 0.714.
- product card: name left (uppercase 12px) and price right on the same line, colour dots (small squares) below when variants exist; "Coming Soon" label top-left on image; bottom progress/underline bar on mobile tiles.
- collection/filters: sub-category row of text tabs under the serif title (All Ready-to-Wear, Dresses, Shirts & Tops...), active one underlined, inactive ones 50% grey; "Filter | Sort By" top right.
- product page: title in serif 16px, price 12px/350, Add to cart button black fill, 42px high, 0 radius, 14px capitalised label, padding 13/24. Desktop document is 32px wider than viewport (1472 vs 1440) = horizontal overflow bug.
- motion: not verified (images have a hover swap on some sites; untested).
- mobile: 56px header, tabs scroll horizontally, 2-up grid.
- premium cues: serif italic titles, hairline underlines, pale grey product panels, tiny colour squares instead of text swatches.
- avoid: horizontal overflow; chat bubble overlapping tiles; 12px greyed tabs low contrast.

## Totême (toteme.com/en-ap)
- header/nav: 72px fixed desktop, 64px mobile, transparent (white text over hero on home, black on inner pages). Left: Women/Men/About; centre: wordmark; right: Search, Account, wishlist and bag icons. A second row on collections: breadcrumb left, sub-category links centre (Outerwear, Knitwear, Shirts, Dresses, Trousers), "View 2 4 8" density switch and Filter right.
- hero: homepage stacks full-bleed 390x694 portrait images on mobile (one per screen); desktop shows a row of 344x459 cards at first scroll (not verified beyond that).
- type: custom "Toteme Sans" light (300) throughout: nav 12px, product title (PDP h1) 14px, body 16px, card text ~12px. Letter-spacing normal, sentence case, no uppercase. Colour near-black (9,9,9) on white.
- grid: 4-up flush, no gutters: 344px tiles from a 32px margin to 32px; ~116px vertical gap between rows (text included). The user can switch to 2 or 8 columns. Mobile: 2-up with 16px margin, tiles 179x251.
- product card: image 0.714 (5:7) on light grey (~#ebebeb) panel; centred two-line caption below (name, then price like "1 280 €") at ~12px; small tag top-right ("Garderob"); arrows appear on hover to cycle images.
- collection/filters: View density toggle is a distinctive, minimal touch. Filter is a text link.
- product page: title 14px light, Add to cart is a white button with black text (capitalised, 40px high, 0 radius, 0 32px padding) on desktop, 31px text-style on mobile; price not detected by the script (not verified numerically).
- motion: hover arrows on card image seen in screenshot; other motion not verified.
- mobile: 64px fixed header, 16px type.
- premium cues: no gutters, centred captions, a density switch, grey panel background, light weight.
- avoid: 12px/300 light type is low contrast; fixed transparent header on white pages can collide with content.

## Polène (polene-paris.com)
- header/nav: ~53px fixed (49 mobile), transparent over the hero with a thin hairline, announcement strip in deep red (free delivery for the holidays). Left: A offrir/Best-sellers/Sacs/Bijoux/Accessoires; centre: serif wordmark; right: International, Boutiques, Compte, Recherche, heart and bag counters.
- hero: full-viewport (1440x900) video, serif headline bottom-left over the film, a thin underlined text CTA, mute and pause buttons bottom-right. Hero text is light serif (a Cormorant-like face) in cream.
- type: three families: "Primary" serif (PDP h1 18px at weight 250), "Secondary" (body 16px), "Tertiary" geometric sans for all UI at tiny 8px desktop / 10px mobile, uppercase, weight 500, wide spacing; prices and buttons are the same tiny uppercase.
- grid: collection is 3-up on desktop (tiles ~345px wide, 12px gutters, 12px margin, left edge at 12); mobile 2-up (12px margin, 189px tiles). Card image ratio roughly 0.87-0.93 (almost square-ish, product-on-cream).
- product card: name (uppercase), edition/colour line, price, and an "Ajouter au panier" quick-add on every card.
- collection/filters: category pills by collection name (bag models); detailed filters not verified.
- product page: stacked full-width images (1440x2016 each, edge to edge on desktop); h1 serif 18px light; price 10px uppercase; add-to-cart black fill, 40px (50 mobile), 0 radius, white 8-10px uppercase label.
- motion: auto-play hero video; other not verified.
- mobile: 49px fixed header; 100%-width text and CTAs.
- premium cues: video-led hero, serif+tiny-caps contrast, full-bleed PDP imagery, red seasonal bar used sparingly.
- avoid: 8px type is below readable; home redirect modal ("local store") on first load.

## Lemaire (lemaire.fr)
- header/nav: Unusual 109px sticky header (desktop): wordmark left in thin spaced capitals, then four columns of small uppercase links (NEW ARRIVALS, WOMEN, MEN, BAGS, SHOES, ACCESSORIES, OBJECTS, SHOWS, PROJECTS, STORES, ABOUT...), cart/search/account stacked at right. On mobile the header element reads 844px (full-screen menu container), not a bar.
- hero: not verified (country modal covered it).
- type: BrownStd grotesque 12px uppercase, letter-spacing 0.72px for nav, filters and h1 on collections (h1 "WOMEN'S DRESSES" ~24px per screenshot), body 16px; prices in GaramondPremrPro serif 16px (18 mobile) - sans caps names with serif numerals is the signature. Background warm off-white rgb(253,251,249), text near-black brown (16,10,13).
- grid: collection 4-up with 8px gutters and 10px side margin, 349x483 tiles (0.72), warm grey-blue photo backdrops, model shots. Mobile 2-up, 8px gutter, 191x265, edge to edge.
- product card: two-line uppercase name left (wraps), serif price right; no badges seen.
- collection/filters: sub-category row in small caps, one-line serif intro, "FILTER +" left and "SORT BY" right above the grid.
- product page: title 12px uppercase tracked, serif price, Add to cart small 24px-high box button (10px uppercase) desktop; mobile uses a larger black "Shop now"-style bar (not fully checked). Size chips in a 173px two-column block.
- motion: not verified.
- premium cues: warm off-white instead of white, serif price numerals, high-density tiny caps nav, full-bleed gutters.
- avoid: desktop header too tall (109px) and multi-column; 10px add-to-cart too small.

## Zimmermann (zimmermann.com/hk)
- header/nav: 57px, white, fixed on home and relative on inner pages; top row has locale (flag + INR), store/phone/mail icons left, centred wordmark, search/account/wishlist/bag icons right; second row centred uppercase category list separated by pipes (NEW ARRIVALS | READY TO WEAR | SWIM & RESORT | DRESSES ... | SALE in red) at 11px. Mobile header 50px.
- hero: not verified (home screenshot not inspected closely).
- type: ProximaNova throughout: nav 11px/400 (mobile 12px/600 tracked 1.2px uppercase), h1 12px uppercase tracked 1.2px, product title PDP 16px uppercase 0.5px tracking, cards 11px uppercase 0.4px; prices 11px normal case, colour grey on cards. Text colour dark grey (48,48,48).
- grid: collection has left filter rail (~250px: CATEGORY radios, COLOUR, SIZE, MATERIAL) and 4-up product area; tile photos ~ 0.78 (about 4:5) on white. Mobile 2-up with 15px margin, 178x230.
- product card: name upper-case, price below, star (wishlist) and bag icons at the right of each card, "CAMPAIGN" outlined tag over the image.
- collection/filters: category radio list, colour, size, material - the most "ecommerce-heavy" filter set of the eight; "Model view" toggle top right.
- product page: title 16px uppercase; add-to-bag is a grey (97,97,97) filled button, 35px high, 3px radius, 9px/600 uppercase label, padding 0 32px (16 mobile). 360x468 images on mobile.
- motion: not verified.
- premium cues: centred wordmark and ruled nav; small outlined tags.
- avoid: tiny 9-11px uppercase type, grey button with weak contrast, big cookie bar covering the lower viewport, pipe-separated mega-list.

## Loewe (loewe.com/int/en)
- header/nav: 72px sticky white header below a bright cyan announcement bar (closable); desktop: Women/Men/Gifts/Art & Craft/Stories left, underlined Search field, icons for account/wishlist/bag right. Mobile header measures 0px; instead a fixed bottom tab bar (menu, search, account, bag icons) was visible.
- hero: collection and home start with a large campaign image (923x519 / 1385x779) with an oversized serif LOEWE logotype cropped across the picture; right-hand column holds the category sub-links.
- type: "Avus" sans 14px/400 body and nav, h1 on collection/product 18px/400 sentence case, home h1 28px/700, card meta 12px (tag) and 14px (name+price). No uppercase or tracking.
- grid: collection 4-up, 346x523 tiles (0.662, 2:3), 24px side margin, no gutter (tiles touch), ~1144px between rows in the first test is an artefact. Mobile 2-up, 195x294 flush. Document is 7px wider than viewport on desktop (1433 vs 1440 shows a scrollbar width, fine).
- product card: neutral light-grey gradient tile, badge top-left ("New in", "3D View"), name and price below (14px).
- collection/filters: "Filters" and "Sort by" at left, "In stock" checkbox and "View" density control at right, above the grid.
- product page: two tall images side by side (462x699 each) with a 923x1399 one below; h1 18px; Add button not detected by the script (not verified).
- motion: image skeletons while loading; hero other motion not verified.
- premium cues: oversized cropped logotype, flush 2:3 grid, 3D view tag, big whitespace.
- avoid: cookie sheet that covers more than half the mobile screen, a saturated cyan bar.

## Alaïa (maison-alaia.com/fr-fr)
- header/nav: 86px desktop (74 mobile). Left: two-dot mark + "MENU", icons right (search, "SE CONNECTER", "CART"); black announcement bar (extended returns) with slide dots and close. The category list (HIGHLIGHTS / PRÊT-À-PORTER / SACS / CHAUSSURES / ACCESSOIRES / COLLECTIONS) lives in the opened menu.
- hero: home first image is 1440x1800 (taller than the viewport) full-bleed, then 452x678 cards at 2210px scroll.
- type: TT Norms Pro: nav 16px/400 (mobile 14px/500 uppercase), collection h1 24px/500 uppercase (20px mobile), prices 14px/400; PDP price on a black button. Letter-spacing normal.
- grid: collection has an optional layout toggle (4-dot vs single) top right; default is 4-up, 360x450 tiles (0.8, 4:5), edge to edge, row gap ~158px; the single-column mode centres one 696px model image. Mobile 2-up, 183x229, 8px margin/gutter.
- product card: video previews on cards (VIDEO elements 696x1049 found), counts "70" under h1. Name/price lines under the image (14px).
- collection/filters: a solid black "FILTRES" button top-left (44px high, rectangular), the view toggle top-right; centred bold h1 plus product count.
- product page: 675x844 (4:5) stacked images; h1 24px/500 uppercase; price integrated inside a full-width black button (white 16px text, 44px high, 8px padding, 0 radius) - a price-in-CTA pattern.
- motion: video tiles on listings; hero other motion not verified.
- premium cues: bold black rectangular controls, centred h1 with count, price inside the add-to-bag button, video on grid, oversized hero.
- avoid: auto-playing video on every tile (bandwidth), French locale redirect to /fr-fr.

## Cross-site takeaways (verified numbers)
- Desktop product grid: 4 columns on all except Polène (3). Side margin 20-64px (median ~24-32). Gutters 0-12px for Khaite/Totême/Loewe/Lemaire/Alaïa/Polène; The Row is the outlier at 40px. Row gaps 99-158px (including text), giving air.
- Mobile product grid: 2 columns on all eight; gutters 0-12px; margin 0-16px.
- Card image ratios: 2:3 (The Row, Loewe), 5:7 (Khaite, Totême, Lemaire), 4:5 (Zimmermann, Alaïa), ~0.9 (Polène). 5:7 and 4:5 are the safest for modest silhouettes.
- Header height: 48-86px (Lemaire 109px outlier). Nav text 11-16px; 12-13px is typical. Uppercase tracked nav is used by Lemaire, Polène, Zimmermann, Alaïa (mobile); sentence-case plain nav by The Row, Khaite, Totême, Loewe.
- Add-to-cart: all rectangular, 0 radius except Zimmermann (3px), 40-50px tall, black fill (Khaite, Lemaire, Polène, Alaïa, Zimmermann grey) or outline (The Row, Totême white).
- Typographic pairings that read "premium": serif italic title + small grotesque UI (Khaite); sans caps names + serif numerals (Lemaire); serif display + 8-10px tracked caps (Polène).
- Prices are 12-16px, never bold, never coloured; no sale red except Zimmermann nav.
- Not verified on any site: scroll/page-transition motion, hover states beyond Totême arrows, filter drawer behaviour, sticky add-to-cart on mobile PDP, hero beyond first view where modals covered it.
