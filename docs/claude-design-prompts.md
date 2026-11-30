# Prompts for Claude Design
Paste ONE prompt per message, in order, into your existing ZAYLORA canvas in Claude Design. Each prompt is self-contained and ends with a written self-review checklist, because only /llm-council works inside Claude Design (no other skills). Upload the photos in prompt 1 after you have chosen them (they live in photos/web/ after Step 7).

---

## Prompt 1. Tokens, logo and homepage; upload photos

```text
Apply the refined design tokens to the whole existing canvas, then redesign the HOMEPAGE (desktop 1440 and phone 390).

TOKENS: type scale (Cormorant Garamond display 56/40 desktop and 40/32 phone, h2 32/28, h3 24/22; Manrope body 16/15, UI 14, caption 12; no weight 300); 8px spacing base (section padding 96 desktop / 64 phone); 12-column grid desktop (24px gutters, 64px margins), 4-column phone (16px gutters and margins); image ratios 4:5 for everything, 1:1 for details, 16:9 desktop hero; motion 200-320ms ease-out, none for reduced-motion users; hairline 1px #E8E0D6; text taupe #6F6255 or darker.

UPLOAD the new photos (the owner supplies them in the chat; use each file ONLY in its slot): hero-desktop.webp and hero-phone.webp -> hero; cat-sets.webp -> Everyday Sets tab tile; cat-pleated.webp -> Pleated Sets tile; cat-purdah.webp -> Purdah tile; cat-overlayer.webp -> Overlayers tile; cat-hijabs.webp -> Hijabs tile; hijab-match-set.webp -> Hijab match section; cat-occasion.webp -> Occasion tile; craft-hands.webp -> craft band (HIDDEN until the artisan facts are confirmed); fabric-macro-1.webp / fabric-macro-2.webp -> fabric detail on cards. All are TEMP. If a file is missing, hide that module instead of leaving a box.

HOMEPAGE, in this order (6 sections): (1) 32px service line: region-aware (India: 'Cash on delivery - Easy exchanges - WhatsApp styling help'; Gulf shows no COD wording until confirmed) + header with full logo lockup, Shop, Atelier, search, bag; (2) hero: 4:5 phone / 16:9 desktop photo with a promise headline in Cormorant, one 'Shop the Quiet Edit' button [CONFIRM name], a 'Find your size and length' text link, and the coverage chips (Full sleeve, Ankle length, Lined, Opaque) inside the hero; (3) one product grid with category tabs (New, Sets, Purdah, Overlayers, Hijabs, Occasion), 2-up on phone and 4-up on desktop, each card 4:5 with a fabric-detail image on hover/swipe, name, price, and one taupe 13-14px spec line (e.g. 'Chanderi cotton - Lined - Opaque - 54 in'); (4) Hijab match: a set with its colour-matched hijab and four swatches; (5) Order and help: four plain steps (Order - Cash on delivery - Try - Exchange) merged with a WhatsApp stylist block in a fixed row (never a floating bubble); (6) espresso footer with a one-line newsletter and region switch. CUT: carousel, lookbook, collage, category tiles, empty craft block, trust strip at the bottom.
Copy: write real, short, honest copy. Do not invent prices beyond those already in the canvas.

BRAND AND HONESTY RULES (keep all, every time):
- ZAYLORA: premium women's modest-fashion label from India (modest sets, purdah/abaya-style, hijabs and khimaars, overlayers, occasion wear, Indian craft: chikankari, Chanderi, block print). Customers: women 22-40, India and the Gulf, arriving from Instagram on phones. Modest wear for women of every faith, not a religious store.
- Colours only: ivory #F8F5EF, champagne #EFE6D9, espresso #30251F, taupe #6F6255, deep gold #7D6440, antique gold #B69A70 (diamonds and ornaments only, never text on light), line #E8E0D6. Fonts: Cormorant Garamond + Manrope. Min text 12px, no weight 300.
- Square corners. Motifs: 1px hairlines and one small gold diamond only. NO gradients, shadows, arches, crescents or religious calligraphy.
- Keep the existing logo (thin geometric Arabic mark with gold diamond dots above widely spaced ZAYLORA). Never redraw it; show the full lockup at every breakpoint.
- No fake reviews, ratings, scarcity or countdowns. Unconfirmed facts are marked [CONFIRM] in the canvas notes only (never as visible shopper copy); do not invent prices, terms, hours or artisan facts.
- Photos marked TEMP are free stock placeholders until the owner's own shoot; add a small 'TEMP' note in the artboard annotations (not on the customer-facing UI).
- Direction (council verdict): Warm atelier spine (coverage, length, COD, exchange and WhatsApp help up front) + Editorial calm type and pacing + one champagne studio backdrop and the quiet coverage filter. Fewer sections, more impact. No placeholder tiles, no ratio tags, no empty boxes: if a photo is missing, hide the section.
WHEN OPTIONS COMPETE: run /llm-council on the competing options, follow its verdict, and note it in the artboard annotations.

SELF-REVIEW CHECKLIST (answer each in writing at the end; fix anything that fails before you finish):
[ ] Every colour is from the palette; antique gold used only for diamonds/ornaments.
[ ] No text under 12px, no weight 300; contrast is at least 4.5:1 for body text and 3:1 for large text.
[ ] Square corners, 1px hairlines, at most one small gold diamond per section; no gradients, shadows, arches, crescents.
[ ] No placeholder boxes, ratio tags or visible [CONFIRM]; no fake reviews, ratings or scarcity.
[ ] Logo lockup unchanged and visible at desktop and phone widths.
[ ] Phone layout (390px) checked first; all tap targets at least 44px; focus states visible.
[ ] Where two options competed I ran /llm-council and wrote the verdict in the annotations.
```

---

## Prompt 2. Collection and search

```text
Redesign the COLLECTION page and SEARCH overlay (desktop and phone), keeping the tokens from the homepage.

COLLECTION (4 sections): (1) title row with category tabs and a single 'Filter' link plus piece count; (2) the quiet filter: bottom sheet on phone, right drawer on desktop, with chip groups Sleeve (Full, Three-quarter), Length (Ankle, Floor, Knee), Lining (Lined, Unlined), Sheerness (Opaque, Semi-sheer), plus Colour, a live 'Show N pieces' button that updates as chips toggle, 'Clear all', and a one-tap undo message when nothing matches (never an empty dead end); (3) grid: 2-up phone / 4-up desktop, 4:5 cards, fabric-detail image on hover/swipe, name, price, one spec line; no quick add, no density or worn/flat toggles; (4) closing line with a WhatsApp link ('Not sure of your length? Ask our stylists on WhatsApp').
Show states: default, filters applied (chips shown as removable hairline tags), loading (hairline skeleton, no shimmer gradient), no results, error.
SEARCH overlay: full-screen on phone, panel on desktop; input autofocus; suggestions (Purdah, Hijabs, Chikankari, Full sleeve), two 'New in' thumbnails (56px wide, 4:5), results as rows with thumbnail, name, price, spec line; empty state text only; loading and error states.
Use TEMP photos already uploaded; product cards use the same TEMP files; do not add new stock.

BRAND AND HONESTY RULES (keep all, every time):
- ZAYLORA: premium women's modest-fashion label from India (modest sets, purdah/abaya-style, hijabs and khimaars, overlayers, occasion wear, Indian craft: chikankari, Chanderi, block print). Customers: women 22-40, India and the Gulf, arriving from Instagram on phones. Modest wear for women of every faith, not a religious store.
- Colours only: ivory #F8F5EF, champagne #EFE6D9, espresso #30251F, taupe #6F6255, deep gold #7D6440, antique gold #B69A70 (diamonds and ornaments only, never text on light), line #E8E0D6. Fonts: Cormorant Garamond + Manrope. Min text 12px, no weight 300.
- Square corners. Motifs: 1px hairlines and one small gold diamond only. NO gradients, shadows, arches, crescents or religious calligraphy.
- Keep the existing logo (thin geometric Arabic mark with gold diamond dots above widely spaced ZAYLORA). Never redraw it; show the full lockup at every breakpoint.
- No fake reviews, ratings, scarcity or countdowns. Unconfirmed facts are marked [CONFIRM] in the canvas notes only (never as visible shopper copy); do not invent prices, terms, hours or artisan facts.
- Photos marked TEMP are free stock placeholders until the owner's own shoot; add a small 'TEMP' note in the artboard annotations (not on the customer-facing UI).
- Direction (council verdict): Warm atelier spine (coverage, length, COD, exchange and WhatsApp help up front) + Editorial calm type and pacing + one champagne studio backdrop and the quiet coverage filter. Fewer sections, more impact. No placeholder tiles, no ratio tags, no empty boxes: if a photo is missing, hide the section.
WHEN OPTIONS COMPETE: run /llm-council on the competing options, follow its verdict, and note it in the artboard annotations.

SELF-REVIEW CHECKLIST (answer each in writing at the end; fix anything that fails before you finish):
[ ] Every colour is from the palette; antique gold used only for diamonds/ornaments.
[ ] No text under 12px, no weight 300; contrast is at least 4.5:1 for body text and 3:1 for large text.
[ ] Square corners, 1px hairlines, at most one small gold diamond per section; no gradients, shadows, arches, crescents.
[ ] No placeholder boxes, ratio tags or visible [CONFIRM]; no fake reviews, ratings or scarcity.
[ ] Logo lockup unchanged and visible at desktop and phone widths.
[ ] Phone layout (390px) checked first; all tap targets at least 44px; focus states visible.
[ ] Where two options competed I ran /llm-council and wrote the verdict in the annotations.
```

---

## Prompt 3. Product page and size guide

```text
Redesign the PRODUCT PAGE and SIZE GUIDE (desktop and phone) for the Noor Chikankari Kurta Set and a purdah example.

PRODUCT PAGE (3 sections): (1) Buy section: gallery (4:5 front, 1:1 fabric detail, 4:5 back; thumbnails desktop, dots phone), then a nine-item buy column in this order: name and price; colour swatches (label with the colour name); 'Size and length' FIT SHEET (signature interaction): size chips XS-XL; for purdah a 52 in to 58 in LENGTH RULER, a hairline ruler with small gold-diamond ticks, keyboard operable; model stats ('Model is 5 ft 6 in and wears size S' [CONFIRM per product]); coverage facts shown openly, not in an accordion (sleeve, length, lining, opacity, fabric, care); region-aware delivery line (India: cash on delivery available [CONFIRM terms]; Gulf: no COD wording until confirmed; NO pincode field here); one state-aware primary button (Select size - Add to bag - Notify me when sold-out); a 'Save' text control for the wishlist; a pre-filled WhatsApp link ('Hi, I'm looking at the Noor Kurta Set in Ivory, size M, length 54 in - can you help with fit?') that updates live as the shopper chooses; a sticky add-to-bag bar on phone; ordered accordions: Fabric and care, Delivery and exchanges (7-day exchange [CONFIRM]); (2) 'Wear it with': at most 3 pieces, matched hijab first; (3) footer.
SIZE GUIDE page: size and length tables in inches and cm, how-to-measure steps with simple hairline diagrams, read-only ruler, WhatsApp link. No photos needed.
Show states: no size chosen, size chosen, sold-out size (Notify me), added to bag, error. If options compete (for example sticky bar vs inline button), run /llm-council.

BRAND AND HONESTY RULES (keep all, every time):
- ZAYLORA: premium women's modest-fashion label from India (modest sets, purdah/abaya-style, hijabs and khimaars, overlayers, occasion wear, Indian craft: chikankari, Chanderi, block print). Customers: women 22-40, India and the Gulf, arriving from Instagram on phones. Modest wear for women of every faith, not a religious store.
- Colours only: ivory #F8F5EF, champagne #EFE6D9, espresso #30251F, taupe #6F6255, deep gold #7D6440, antique gold #B69A70 (diamonds and ornaments only, never text on light), line #E8E0D6. Fonts: Cormorant Garamond + Manrope. Min text 12px, no weight 300.
- Square corners. Motifs: 1px hairlines and one small gold diamond only. NO gradients, shadows, arches, crescents or religious calligraphy.
- Keep the existing logo (thin geometric Arabic mark with gold diamond dots above widely spaced ZAYLORA). Never redraw it; show the full lockup at every breakpoint.
- No fake reviews, ratings, scarcity or countdowns. Unconfirmed facts are marked [CONFIRM] in the canvas notes only (never as visible shopper copy); do not invent prices, terms, hours or artisan facts.
- Photos marked TEMP are free stock placeholders until the owner's own shoot; add a small 'TEMP' note in the artboard annotations (not on the customer-facing UI).
- Direction (council verdict): Warm atelier spine (coverage, length, COD, exchange and WhatsApp help up front) + Editorial calm type and pacing + one champagne studio backdrop and the quiet coverage filter. Fewer sections, more impact. No placeholder tiles, no ratio tags, no empty boxes: if a photo is missing, hide the section.
WHEN OPTIONS COMPETE: run /llm-council on the competing options, follow its verdict, and note it in the artboard annotations.

SELF-REVIEW CHECKLIST (answer each in writing at the end; fix anything that fails before you finish):
[ ] Every colour is from the palette; antique gold used only for diamonds/ornaments.
[ ] No text under 12px, no weight 300; contrast is at least 4.5:1 for body text and 3:1 for large text.
[ ] Square corners, 1px hairlines, at most one small gold diamond per section; no gradients, shadows, arches, crescents.
[ ] No placeholder boxes, ratio tags or visible [CONFIRM]; no fake reviews, ratings or scarcity.
[ ] Logo lockup unchanged and visible at desktop and phone widths.
[ ] Phone layout (390px) checked first; all tap targets at least 44px; focus states visible.
[ ] Where two options competed I ran /llm-council and wrote the verdict in the annotations.
```

---

## Prompt 4. Bag, checkout and confirmation

```text
Design the BAG DRAWER, CHECKOUT and ORDER CONFIRMATION (desktop and phone).

BAG DRAWER: right drawer (full height phone); lines with 72px 4:5 thumbnail, name, size and length chosen, quantity stepper, price, remove; subtotal; hairline threshold line toward free shipping only if the threshold is confirmed [CONFIRM], otherwise omit; helpful empty state with links to New and WhatsApp; clear 'Added to bag' state. No upsell clutter.
CHECKOUT (single page, steps as hairline-separated sections, guest by default): INDIA: mobile number + OTP (OTP 123456 in the prototype), email optional, address with PINCODE auto-fill of city and state, delivery method, payment: UPI, cards, cash on delivery (clear note of any COD fee [CONFIRM]), optional GSTIN field (collapsed link 'Add GSTIN'), checkbox for WhatsApp order updates (unchecked by default); GULF: AED prices, region-aware delivery, COD only where [CONFIRM]ed (otherwise absent), no pincode. Order summary column desktop / collapsed summary phone. States: field errors (espresso text + icon, no red colour), OTP sent/invalid/verified, pincode not found, payment failed, processing.
ORDER CONFIRMATION: plain message with order number, items, delivery estimate [CONFIRM], what happens next (WhatsApp confirmation, exchange info), a 'Message us on WhatsApp' link. No upsell, no gifs.
Keep all copy honest: do not invent delivery times, fees or terms.

BRAND AND HONESTY RULES (keep all, every time):
- ZAYLORA: premium women's modest-fashion label from India (modest sets, purdah/abaya-style, hijabs and khimaars, overlayers, occasion wear, Indian craft: chikankari, Chanderi, block print). Customers: women 22-40, India and the Gulf, arriving from Instagram on phones. Modest wear for women of every faith, not a religious store.
- Colours only: ivory #F8F5EF, champagne #EFE6D9, espresso #30251F, taupe #6F6255, deep gold #7D6440, antique gold #B69A70 (diamonds and ornaments only, never text on light), line #E8E0D6. Fonts: Cormorant Garamond + Manrope. Min text 12px, no weight 300.
- Square corners. Motifs: 1px hairlines and one small gold diamond only. NO gradients, shadows, arches, crescents or religious calligraphy.
- Keep the existing logo (thin geometric Arabic mark with gold diamond dots above widely spaced ZAYLORA). Never redraw it; show the full lockup at every breakpoint.
- No fake reviews, ratings, scarcity or countdowns. Unconfirmed facts are marked [CONFIRM] in the canvas notes only (never as visible shopper copy); do not invent prices, terms, hours or artisan facts.
- Photos marked TEMP are free stock placeholders until the owner's own shoot; add a small 'TEMP' note in the artboard annotations (not on the customer-facing UI).
- Direction (council verdict): Warm atelier spine (coverage, length, COD, exchange and WhatsApp help up front) + Editorial calm type and pacing + one champagne studio backdrop and the quiet coverage filter. Fewer sections, more impact. No placeholder tiles, no ratio tags, no empty boxes: if a photo is missing, hide the section.
WHEN OPTIONS COMPETE: run /llm-council on the competing options, follow its verdict, and note it in the artboard annotations.

SELF-REVIEW CHECKLIST (answer each in writing at the end; fix anything that fails before you finish):
[ ] Every colour is from the palette; antique gold used only for diamonds/ornaments.
[ ] No text under 12px, no weight 300; contrast is at least 4.5:1 for body text and 3:1 for large text.
[ ] Square corners, 1px hairlines, at most one small gold diamond per section; no gradients, shadows, arches, crescents.
[ ] No placeholder boxes, ratio tags or visible [CONFIRM]; no fake reviews, ratings or scarcity.
[ ] Logo lockup unchanged and visible at desktop and phone widths.
[ ] Phone layout (390px) checked first; all tap targets at least 44px; focus states visible.
[ ] Where two options competed I ran /llm-council and wrote the verdict in the annotations.
```

---

## Prompt 5. Store prototype (shared state)

```text
Create ONE new artboard called 'Store Prototype' that stitches the redesigned pages into a clickable prototype with SHARED STATE: bag count (header updates when adding), wishlist (the Save control), filters (chips set on the collection page persist and the count updates), search overlay, product options (size and length) carried into the bag, and the checkout flow with mobile OTP 123456 (any other code shows the invalid state), COD option, and confirmation with the order number. Use existing components; do not duplicate screens. Include a small state panel off-canvas (not on the page) listing bag items, wishlist items and active filters for testing. Add 'prefers-reduced-motion' behaviour. Test the full path on a 390px viewport: homepage -> collection -> filter -> product -> choose size and length -> add to bag -> checkout -> OTP -> confirmation, and report any broken step.

BRAND AND HONESTY RULES (keep all, every time):
- ZAYLORA: premium women's modest-fashion label from India (modest sets, purdah/abaya-style, hijabs and khimaars, overlayers, occasion wear, Indian craft: chikankari, Chanderi, block print). Customers: women 22-40, India and the Gulf, arriving from Instagram on phones. Modest wear for women of every faith, not a religious store.
- Colours only: ivory #F8F5EF, champagne #EFE6D9, espresso #30251F, taupe #6F6255, deep gold #7D6440, antique gold #B69A70 (diamonds and ornaments only, never text on light), line #E8E0D6. Fonts: Cormorant Garamond + Manrope. Min text 12px, no weight 300.
- Square corners. Motifs: 1px hairlines and one small gold diamond only. NO gradients, shadows, arches, crescents or religious calligraphy.
- Keep the existing logo (thin geometric Arabic mark with gold diamond dots above widely spaced ZAYLORA). Never redraw it; show the full lockup at every breakpoint.
- No fake reviews, ratings, scarcity or countdowns. Unconfirmed facts are marked [CONFIRM] in the canvas notes only (never as visible shopper copy); do not invent prices, terms, hours or artisan facts.
- Photos marked TEMP are free stock placeholders until the owner's own shoot; add a small 'TEMP' note in the artboard annotations (not on the customer-facing UI).
- Direction (council verdict): Warm atelier spine (coverage, length, COD, exchange and WhatsApp help up front) + Editorial calm type and pacing + one champagne studio backdrop and the quiet coverage filter. Fewer sections, more impact. No placeholder tiles, no ratio tags, no empty boxes: if a photo is missing, hide the section.
WHEN OPTIONS COMPETE: run /llm-council on the competing options, follow its verdict, and note it in the artboard annotations.

SELF-REVIEW CHECKLIST (answer each in writing at the end; fix anything that fails before you finish):
[ ] Every colour is from the palette; antique gold used only for diamonds/ornaments.
[ ] No text under 12px, no weight 300; contrast is at least 4.5:1 for body text and 3:1 for large text.
[ ] Square corners, 1px hairlines, at most one small gold diamond per section; no gradients, shadows, arches, crescents.
[ ] No placeholder boxes, ratio tags or visible [CONFIRM]; no fake reviews, ratings or scarcity.
[ ] Logo lockup unchanged and visible at desktop and phone widths.
[ ] Phone layout (390px) checked first; all tap targets at least 44px; focus states visible.
[ ] Where two options competed I ran /llm-council and wrote the verdict in the annotations.
```

---

## Prompt 6. Account, orders and exchanges

```text
Design the ACCOUNT area (desktop and phone): sign-in with mobile number + OTP (123456 in the prototype); Orders list with a plain status timeline (Placed - Packed - Shipped - Delivered) and tracking link; Order detail; EXCHANGES: start an exchange within the window [CONFIRM 7 days], choose item, reason (size, length, other), replacement size/length, confirmation and status; WISHLIST (saved pieces as 4:5 cards, move to bag); Addresses and Details. States: no orders yet, no wishlist, exchange not eligible (explain why, offer WhatsApp), loading, error. Thumbnails reuse product photos. No loyalty points, no gamification, no fake urgency. Wire it into the Store Prototype artboard's shared state.

BRAND AND HONESTY RULES (keep all, every time):
- ZAYLORA: premium women's modest-fashion label from India (modest sets, purdah/abaya-style, hijabs and khimaars, overlayers, occasion wear, Indian craft: chikankari, Chanderi, block print). Customers: women 22-40, India and the Gulf, arriving from Instagram on phones. Modest wear for women of every faith, not a religious store.
- Colours only: ivory #F8F5EF, champagne #EFE6D9, espresso #30251F, taupe #6F6255, deep gold #7D6440, antique gold #B69A70 (diamonds and ornaments only, never text on light), line #E8E0D6. Fonts: Cormorant Garamond + Manrope. Min text 12px, no weight 300.
- Square corners. Motifs: 1px hairlines and one small gold diamond only. NO gradients, shadows, arches, crescents or religious calligraphy.
- Keep the existing logo (thin geometric Arabic mark with gold diamond dots above widely spaced ZAYLORA). Never redraw it; show the full lockup at every breakpoint.
- No fake reviews, ratings, scarcity or countdowns. Unconfirmed facts are marked [CONFIRM] in the canvas notes only (never as visible shopper copy); do not invent prices, terms, hours or artisan facts.
- Photos marked TEMP are free stock placeholders until the owner's own shoot; add a small 'TEMP' note in the artboard annotations (not on the customer-facing UI).
- Direction (council verdict): Warm atelier spine (coverage, length, COD, exchange and WhatsApp help up front) + Editorial calm type and pacing + one champagne studio backdrop and the quiet coverage filter. Fewer sections, more impact. No placeholder tiles, no ratio tags, no empty boxes: if a photo is missing, hide the section.
WHEN OPTIONS COMPETE: run /llm-council on the competing options, follow its verdict, and note it in the artboard annotations.

SELF-REVIEW CHECKLIST (answer each in writing at the end; fix anything that fails before you finish):
[ ] Every colour is from the palette; antique gold used only for diamonds/ornaments.
[ ] No text under 12px, no weight 300; contrast is at least 4.5:1 for body text and 3:1 for large text.
[ ] Square corners, 1px hairlines, at most one small gold diamond per section; no gradients, shadows, arches, crescents.
[ ] No placeholder boxes, ratio tags or visible [CONFIRM]; no fake reviews, ratings or scarcity.
[ ] Logo lockup unchanged and visible at desktop and phone widths.
[ ] Phone layout (390px) checked first; all tap targets at least 44px; focus states visible.
[ ] Where two options competed I ran /llm-council and wrote the verdict in the annotations.
```

---

## Prompt 7. The Atelier, journal, help and 404

```text
Design four pages (desktop and phone):
THE ATELIER: calm introduction (atelier-intro.webp or atelier-intro-phone), how ZAYLORA designs for coverage and fit (three short points: coverage details, size plus length, fabrics for Indian heat), the craft story using ONLY confirmed facts (keep the craft block hidden if facts are not confirmed: [CONFIRM] artisan partner and city), a 'Book a styling call' form (name, mobile, preferred time, what you are looking for; confirmation state; WhatsApp alternative), no stock testimonials.
JOURNAL: index with 3 article cards (1:1 covers: journal-cover-01.webp, journal-cover-02.webp), one article template (headline in Cormorant, 65-character measure, captions, related pieces), no authors invented.
HELP: search + five topics (Sizing and length, Delivery, Cash on delivery, Exchanges and returns, Care), accordions with short honest answers using [CONFIRM] placeholders in notes only, WhatsApp contact row.
404: one gold diamond, a plain sentence, links to Shop and Help, search field.
Keep every page to a few sections and real copy.

BRAND AND HONESTY RULES (keep all, every time):
- ZAYLORA: premium women's modest-fashion label from India (modest sets, purdah/abaya-style, hijabs and khimaars, overlayers, occasion wear, Indian craft: chikankari, Chanderi, block print). Customers: women 22-40, India and the Gulf, arriving from Instagram on phones. Modest wear for women of every faith, not a religious store.
- Colours only: ivory #F8F5EF, champagne #EFE6D9, espresso #30251F, taupe #6F6255, deep gold #7D6440, antique gold #B69A70 (diamonds and ornaments only, never text on light), line #E8E0D6. Fonts: Cormorant Garamond + Manrope. Min text 12px, no weight 300.
- Square corners. Motifs: 1px hairlines and one small gold diamond only. NO gradients, shadows, arches, crescents or religious calligraphy.
- Keep the existing logo (thin geometric Arabic mark with gold diamond dots above widely spaced ZAYLORA). Never redraw it; show the full lockup at every breakpoint.
- No fake reviews, ratings, scarcity or countdowns. Unconfirmed facts are marked [CONFIRM] in the canvas notes only (never as visible shopper copy); do not invent prices, terms, hours or artisan facts.
- Photos marked TEMP are free stock placeholders until the owner's own shoot; add a small 'TEMP' note in the artboard annotations (not on the customer-facing UI).
- Direction (council verdict): Warm atelier spine (coverage, length, COD, exchange and WhatsApp help up front) + Editorial calm type and pacing + one champagne studio backdrop and the quiet coverage filter. Fewer sections, more impact. No placeholder tiles, no ratio tags, no empty boxes: if a photo is missing, hide the section.
WHEN OPTIONS COMPETE: run /llm-council on the competing options, follow its verdict, and note it in the artboard annotations.

SELF-REVIEW CHECKLIST (answer each in writing at the end; fix anything that fails before you finish):
[ ] Every colour is from the palette; antique gold used only for diamonds/ornaments.
[ ] No text under 12px, no weight 300; contrast is at least 4.5:1 for body text and 3:1 for large text.
[ ] Square corners, 1px hairlines, at most one small gold diamond per section; no gradients, shadows, arches, crescents.
[ ] No placeholder boxes, ratio tags or visible [CONFIRM]; no fake reviews, ratings or scarcity.
[ ] Logo lockup unchanged and visible at desktop and phone widths.
[ ] Phone layout (390px) checked first; all tap targets at least 44px; focus states visible.
[ ] Where two options competed I ran /llm-council and wrote the verdict in the annotations.
```

---

## Prompt 8. Final QA and handoff

```text
Run a FINAL QA and prepare the HANDOFF for the whole canvas.
1. Walk every artboard at 1440 and 390px and fix: contrast (4.5:1 body), text below 12px, weight 300, tap targets under 44px, missing focus states, inconsistent spacing, any placeholder box or ratio tag, any visible [CONFIRM], any fake review/rating/scarcity, any gradient/shadow/arch/crescent/rounded corner, logo missing at any breakpoint.
2. Check consistency: one photo grade and backdrop, all images 4:5/1:1/16:9, all TEMP photos annotated and within the cap (16 images, 5 with people, 3 on the homepage).
3. Produce a HANDOFF artboard: token table (type, spacing, grid, colour with contrast, motion), component inventory with states, page list, an image slot list with file names and TEMP status, and a [CONFIRM] register (COD terms and fees, 7-day exchange window, Gulf countries/currency/duties, WhatsApp hours, artisan partner and city, free-shipping threshold, 'Quiet Edit' button name) with who must confirm each.
4. Run /llm-council on any remaining open design choice and record the verdict.
5. Give a written pass/fail on every checklist item before and after your fixes.

BRAND AND HONESTY RULES (keep all, every time):
- ZAYLORA: premium women's modest-fashion label from India (modest sets, purdah/abaya-style, hijabs and khimaars, overlayers, occasion wear, Indian craft: chikankari, Chanderi, block print). Customers: women 22-40, India and the Gulf, arriving from Instagram on phones. Modest wear for women of every faith, not a religious store.
- Colours only: ivory #F8F5EF, champagne #EFE6D9, espresso #30251F, taupe #6F6255, deep gold #7D6440, antique gold #B69A70 (diamonds and ornaments only, never text on light), line #E8E0D6. Fonts: Cormorant Garamond + Manrope. Min text 12px, no weight 300.
- Square corners. Motifs: 1px hairlines and one small gold diamond only. NO gradients, shadows, arches, crescents or religious calligraphy.
- Keep the existing logo (thin geometric Arabic mark with gold diamond dots above widely spaced ZAYLORA). Never redraw it; show the full lockup at every breakpoint.
- No fake reviews, ratings, scarcity or countdowns. Unconfirmed facts are marked [CONFIRM] in the canvas notes only (never as visible shopper copy); do not invent prices, terms, hours or artisan facts.
- Photos marked TEMP are free stock placeholders until the owner's own shoot; add a small 'TEMP' note in the artboard annotations (not on the customer-facing UI).
- Direction (council verdict): Warm atelier spine (coverage, length, COD, exchange and WhatsApp help up front) + Editorial calm type and pacing + one champagne studio backdrop and the quiet coverage filter. Fewer sections, more impact. No placeholder tiles, no ratio tags, no empty boxes: if a photo is missing, hide the section.
WHEN OPTIONS COMPETE: run /llm-council on the competing options, follow its verdict, and note it in the artboard annotations.

SELF-REVIEW CHECKLIST (answer each in writing at the end; fix anything that fails before you finish):
[ ] Every colour is from the palette; antique gold used only for diamonds/ornaments.
[ ] No text under 12px, no weight 300; contrast is at least 4.5:1 for body text and 3:1 for large text.
[ ] Square corners, 1px hairlines, at most one small gold diamond per section; no gradients, shadows, arches, crescents.
[ ] No placeholder boxes, ratio tags or visible [CONFIRM]; no fake reviews, ratings or scarcity.
[ ] Logo lockup unchanged and visible at desktop and phone widths.
[ ] Phone layout (390px) checked first; all tap targets at least 44px; focus states visible.
[ ] Where two options competed I ran /llm-council and wrote the verdict in the annotations.
```
