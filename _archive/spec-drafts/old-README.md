# ZAYLORA redesign: final report

Everything is in `zaylora-redesign/`. Progress log: `output/log.md`.

## 1. The chosen direction (5 lines)

1. **Warm atelier is the spine.** Coverage, length, cash on delivery, easy exchanges and WhatsApp help sit up front, because the customer is a cautious first-time buyer from Instagram on a phone (`council-direction.md`).
2. **Editorial calm sets the look:** one image per screen, Cormorant display type, nothing under 12 px, no weight 300, one small gold diamond as the only ornament.
3. **Gallery minimal supplies only two things:** one champagne studio backdrop for product photos and the quiet coverage filter (sleeve, length, lining, sheerness, with a live "Show N pieces").
4. **Signature interaction:** the fit sheet on every product page: size chips, a 52"–58" length ruler with gold-diamond ticks, coverage facts, region-aware delivery and a pre-filled WhatsApp message.
5. **Fewer sections, more impact:** homepage 6 sections, collection 4, product page 3 (`council-structure.md`). Anything not ready (craft band, unconfirmed terms) is hidden, never shown as a placeholder.

## 2. Top 10 changes (current → redesign)

1. Placeholder tiles and ratio tags removed everywhere; a section with no photo is hidden.
2. Hero gets a promise headline, one button, a size-and-length link and coverage chips (it had no message).
3. Differentiators moved to the top: service line, coverage chips, order steps and a WhatsApp stylist row (they were buried in the footer strip).
4. Homepage cut from 11 sections to 6; carousel, lookbook and collage dropped.
5. Product cards: one consistent backdrop, a fabric-detail image on hover or swipe, and a readable 13–14 px spec line (sleeve, lining, opacity, length).
6. Quiet filter bottom sheet and a live count on the collection page, with a one-tap undo instead of a dead end.
7. Fit sheet with the purdah length ruler on the product page; coverage facts shown openly, not in an accordion.
8. Type raised to 12 px minimum and weight 300 removed; antique gold limited to diamonds because it fails contrast on ivory (2.46:1).
9. Logo lockup shown at every breakpoint (it disappeared on mobile); the Arabic mark is kept as your fixed brand asset.
10. Region-aware India / Gulf handling: COD and INR for India; the Gulf shows no COD or currency claims until you confirm them. Checkout adds mobile OTP, pincode auto-fill, UPI, optional GSTIN and WhatsApp updates.

## 3. Files created

**Output (`output/`)**
- `ZAYLORA-redesign-spec.md`: principles, tokens, every page desktop and phone (homepage, collection, search, product with fit sheet and size guide, bag, checkout, confirmation, account, Atelier, journal, help, 404), component list, before→after table for all 15 problems, [CONFIRM] register, image slots.
- `claude-design-prompts.md`: 8 copy-paste prompts for Claude Design, each with the brand rules and a written self-review checklist.
- `critique.md`: top 15 problems of the current homepage.
- `pattern-library.md`: 40 patterns with sources and priorities, plus 3 directions.
- `council-direction.md`, `council-structure.md`, `council-photo.md`: the three council verdicts (member answers and reviews are in `output/council-work/`).
- `log.md`, `README.md`.

**Research (`research/`)**
- `sites-final.csv` (100 sites after the audit), `sites.csv` (Scout's original), `sites-audit.csv`, `sites-replacements.csv`.
- `notes-01..10.md`, `notes-supp-A/B/C.md`, and screenshots in `research/shots/` (internal reference only).

**Current design (`current/`)**: `homepage-desktop.png`, `homepage-mobile.png`, rendered by me from `ZAYLORA Homepage.html`.

**Photos (`photos/`)**
- `slots.csv`, `contact-sheet.html`, `candidates-*.json`
- `originals/` (16 downloaded originals), `web/` (16 WebP files, 1600–2400 px, each under 350 KB, named by slot)
- `CREDITS.md`, `TEMP-manifest.csv`

## 4. Photo credits summary

All 16 images are **TEMP** free-stock placeholders (option 1 on each slot, as you chose). Sources: Pexels for 11 and Unsplash for 5. The photographer, source link and licence for each are in `photos/CREDITS.md`. Neither licence requires attribution, but I read only the "Free" or licence label on each page, not the full text: **[CONFIRM] re-read current licence terms.**

Known weak spots, which you should replace first with your own shoot:
- **S09 hijab-match-set, S10 cat-occasion, S11 craft-hands:** off-palette (terracotta backdrop, saturated blue with green palms, saturated yellow). I only lowered saturation lightly.
- **S11 craft-hands, S13 fabric-macro-2, S16 journal-cover-02:** not verifiably chikankari, block print or hijabs. Do not caption them as those.
- **S05 cat-pleated:** a white dress on a hanger, not a co-ord set, with a framed print visible.
- **S04 cat-sets:** a lavender set on a busy chequered floor.
- **S01 hero-desktop and S02 hero-phone:** still-life only, because no suitable South Asian or Gulf woman was found.
- **People in photos:** I cannot verify that anyone is South Asian or Gulf, and the hijab models may not be.
- **Unsplash originals:** fetched from Unsplash's image CDN at up to 3000 px, because the official download button sat behind a bot check that I did not bypass.

## 5. [CONFIRM] items waiting on you

None of these show in the UI; the spec says what appears until you answer.
- **Gulf:** countries shipped to, currency (AED / SAR / INR), delivery times, duties and VAT, and whether COD exists there.
- **India COD:** availability, order limit, fee, how COD orders are confirmed.
- **Exchanges and refunds:** the 7-day window, who pays pickup, refund policy, order change and cancel window.
- **Free-shipping threshold:** the current site says Rs 2,999, which is unverified.
- **WhatsApp:** number, staffed hours, response time, Business API provider and consent wording.
- **Craft facts:** artisan partner, city and technique per product. The craft band stays hidden until you confirm them.
- **Payments:** which methods are accepted (UPI, cards, netbanking, wallets) and whether prices include taxes.
- **GSTIN invoicing:** your GST registration and invoice process.
- **Product data per piece:** sleeve, length in inches, lining, sheerness, fabric, colours, sizes and lengths, model height and size worn.
- **The "Quiet Edit" name:** keep it for the hero button, or use "Shop new pieces".
- **Styling call:** format, length, staffing and whether it is free; until confirmed, "Book a styling call" becomes a WhatsApp button.
- **Atelier:** any physical studio or address (none is claimed).
- **Legal:** Terms, Privacy and Shipping text, and newsletter provider and consent wording.
- **Stock-photo licences:** re-read current terms for Unsplash and Pexels.
- **Error colour:** the brand palette has none. The spec proposes espresso text with an icon and no red. Please approve or choose.

The full registers are `spec` section 5 (CF-01 to CF-15) and Part 2 section D (C01 to C24).

## 6. What was not possible, and how reliable this is

- **Current design:** your `./current/` screenshots were not in the folder, so I rendered the homepage myself. **Collection and search were never reviewed**, and the redesign of those pages rests on the council and the pattern library, not on a critique of what exists.
- **Skills:** of your six review skills, only `frontend-design` was available. The accessibility, UX-copy and brand reviews were done by hand.
- **Research evidence is uneven.** Only about 27 of the 100 sites have rendered screenshots and computed styles; the rest is text-only, and many details are marked "not verified". Sources are Awwwards and direct luxury stores only. CSS Design Awards, The FWA, Siteinspire, Godly and Land-book could not be fetched. 22 of the Scout's 100 sites were not real fashion shops (real estate, B2B, a sneaker marketplace and similar) and were replaced after an audit.
- **No verified examples** exist anywhere in the research for the fit sheet, the lining and sheerness filter, or a combined size-length-coverage sheet. These are the thinnest bets in the design, so **prototype and test them with 5–8 women from Instagram, on their own phones**, before building fully.
- **Photography is the gate:** the council agreed no redesign can look premium without one consistent shoot of your real pieces. TEMP stock is capped at 16 images (max 5 with people) and product cards are meant to use only your own photos.
- **Council:** one council reviewer (Skeptic, round b) returned an unfilled template and was discarded; the others are in `output/council-work/`.

## 7. What to do next, in order

1. Answer the [CONFIRM] items in section 5, starting with Gulf COD and currency, India COD, exchange terms and the WhatsApp hours.
2. Shoot your own photos in one day: full-length front on one champagne sweep, a fabric macro, a cuff or hem detail, model height and size noted per photo. Replace the weak TEMP slots first (S09, S10, S11, S05, S04).
3. Open Claude Design and paste the eight prompts from `output/claude-design-prompts.md` one per message. Upload the photos from `photos/web/` with prompt 1 (the file names match the slots).
4. Use prompt 5 to build the clickable prototype and test it on a 390 px phone. Test the fit sheet and the filter wording with 5–8 target users.
5. Run prompt 8 (final QA and handoff) and check the result against the before→after table in the spec.
6. Collect the product data in section 5 for every piece before anything is published.
7. Build only once a shoot exists and the [CONFIRM] items for the features you ship are answered.
