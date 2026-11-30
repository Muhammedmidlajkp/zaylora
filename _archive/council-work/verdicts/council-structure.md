# ZAYLORA page structure: council verdict (Chairman)

Sources: `council-work/b-expert.md`, `b-pragmatist.md`, `b-skeptic.md`, `b-creative.md`, `b-reviews-summary.md`, `b-review-expert.md`, `b-review-pragmatist.md`, `b-review-creative.md` (`b-review-skeptic.md` discarded, see Leaderboard). Context: `../council-direction.md`, `../critique.md` (C#), `../pattern-library.md` (P#).

## 1. Verdict in one paragraph

Build on the **Expert's 6 / 4 / 3 skeleton**, which all three valid reviewers ranked first. Add the **Skeptic's honesty about data and photo dependencies** as explicit gates, not as cuts. Keep two small **Creative** details: model height against the length worn, and the reserved NEW row. The Creative's hero ruler inset is cut. This compresses the ten-block homepage in `council-direction.md` §1 into six sections without losing a differentiator. Coverage chips move into the hero. One tabbed grid replaces New arrivals, the category tiles and the carousel. Service and stylist help become one section. The newsletter becomes a footer line. Every section that survives either shows a differentiator (coverage, size and length, matched hijab, COD, exchange, WhatsApp) or completes a purchase (C3). The product page is counted honestly: three sections, but its buy column holds an ordered list of nine items, and all nine are written out below.

**Brand rules for all three pages.** These apply everywhere: the full Arabic-script logo lockup at every breakpoint, never redrawn (C4); nothing under 12px, and no weight 300 (C9); no placeholder tiles, ratio labels or shot notes; no visible `[CONFIRM]`; no reviews, ratings or scarcity of any kind; no floating WhatsApp bubble; square corners, 1px hairlines and the small gold diamond only; no gradients, shadows, arches or crescents; antique gold only on diamonds, never on text. A section whose facts or photos aren't ready is **hidden, not stubbed** (C1, C7).

---

## 2. Homepage: 6 sections (was 11 on the current site)

| # | Section | Phone (390px) | Desktop (1440px) | Fixes |
|---|---|---|---|---|
| 1 | Service line + header | 32px line, then menu / centred full logo lockup / search / bag; 44px targets | 32px line, then logo + nav + search, Help, bag | C4, C12, C13; P1, P2, P4, P6 |
| 2 | Hero with coverage chips | 4:5 image capped at about 56vh, headline, CTA, link, one scrolling chip row | 7/5 split, image left, text column right, chips under the CTA | C2, C3; P7, P8, P11, P24 |
| 3 | Shop grid with category tabs | Scrolling tabs, 2-up grid, 8 cards | Tabs on one row, 4-up grid, 8 cards | C5, C8, C11; P19, P20, P21 |
| 4 | Hijab match | Set image, 4 swatches beneath | Image 7 cols, swatches + copy 5 cols | C3; P32 |
| (4b) | Craft band, **hidden until facts are confirmed** | One image, one paragraph | Image 6 / text 5, max 640px tall | C1, C7; P13 |
| 5 | Ordering and stylist help | 2x2 steps, then a full-width WhatsApp button | 4-up steps on one row, WhatsApp button + hours below | C3, C14; P11, P12, P38 |
| 6 | Espresso footer | Accordion columns, newsletter line, region switch | 4 left-aligned columns, newsletter line, payment row | C14, C15 |

### Section contents

**1. Service line + header.**
- **Service line:** 12px Manrope at weight 500, one message for the selected region, no rotation, no codes. For India: "Cash on delivery across India. 7-day exchanges." For the Gulf, only facts that are confirmed (see §6).
- **Desktop nav:** New, Sets, Purdah, Hijabs, Overlayers, Occasion. Utilities: search, Help (opens WhatsApp), bag. About moves to the footer and the phone menu so the nav stays at six words (C12).
- **Phone:** Help lives in the menu, in section 5 and in the footer, rather than squeezing a fifth control in beside the logo.
- **Logo:** the full lockup is shown scaled, never as a bare wordmark.

**2. Hero with coverage chips.**
- **Photo:** one real photograph in the ivory grade.
- **Headline:** Cormorant at 36px on phone and 56px on desktop, stating the promise ("Modest, cut for full coverage").
- **Actions:** one square espresso button, "Shop the Quiet Edit", and one text link, "Find your size and length", which goes to the size and length guide.
- **Chips:** Full sleeve, Ankle length, Lined, Opaque. Each opens the collection with that filter already applied.
- **Cut:** the second fabric panel, the "WINTER 26" eyebrow and the 11px caps (C2, C9).

**3. Shop grid with category tabs.**
- **Tabs:** New (default), Sets, Purdah, Hijabs, Overlayers, Occasion. A tab swaps the 8 cards in place, with no page load. Below the grid sits one link, "Shop all [category]".
- **Card spec** (from `council-direction.md` §1):
  - 4:5 image on the champagne sweep;
  - name and price;
  - coverage and fabric line in 13 to 14px taupe;
  - square colour swatch plus the colour name;
  - the NEW row reserved on every card so baselines align.
- **What it replaces:** the Quiet Edit carousel, the fabric-swatch category tiles and the Lookbook carousel. It also gives Purdah and Hijabs a real way in for the first time (C8).

**4. Hijab match.**
- **Content:** one set photographed on a model, 4 square swatches with colour names, and one link to the matched pair.
- **v1 rule:** a swatch swaps the image only when all 4 matched photos exist. Otherwise the image stays fixed and each swatch links to its pair.
- **Placement:** this section stays separate from the grid because colour-matched hijabs are a named differentiator with no other entry point (C3).

**4b. Craft band.**
- **Placement:** sits between sections 4 and 5, but only once the artisan partner, city and technique are confirmed.
- **Copy:** confirmed facts only, with no "centuries-old" and no "no two alike".
- **Until then:** the section does not render, and section 5 moves up. No `[CONFIRM]` text and no empty tile ever appear (C1, C7).

**5. Ordering and stylist help.** The direction listed the four steps and the stylist block as two sections. They are merged here.
- **Steps:** Order, Cash on delivery, Try, Exchange, each with one line of description. A diamond sits *between* items, not trailing after them (C14).
- **Button:** one WhatsApp button, square with a hairline border, showing staffed hours.
- **Region rules:** the COD step shows only for regions where COD is confirmed. A response time appears only if the team can keep it.

**6. Espresso footer.**
- **Columns:** Shop; Help (Shipping and returns, Size and length guide, COD, Exchanges); About; WhatsApp as a real button.
- **Region:** region and currency switch.
- **Newsletter:** one line with a concrete promise ("New pieces and restocks, once a week"), a 48px field and a square button.
- **Payment row:** shown only for methods that are actually accepted.

**Cut from the homepage:**
- intro paragraph (the hero now says it);
- Edits tiles;
- "Find your fit" quiz;
- Lookbook carousel (C11);
- "Dressed with intention" collage (C10);
- fabric-swatch category tiles (C8);
- standalone trust strip and standalone newsletter band (C14);
- floating WhatsApp bubble;
- all carousels;
- the Creative's ruler inset in the hero.

---

## 3. Collection page: 4 sections

| # | Section | Phone | Desktop | Fixes |
|---|---|---|---|---|
| 1 | Title row | Title, piece count, scrolling tabs; sticky "Filter · Sort" bar under the header after scroll | Title + count left, tabs below, "Filter" and "Sort" links right | P21, P23 |
| 2 | Quiet filter | Bottom sheet | Right-side drawer, about 400px wide, hairline left edge | C3; P23, P24 |
| 3 | Grid | 2-up, 4:5, 8px gutter | 4-up, 4:5, 16px gutter | C5, C6; P19, P20, P27 |
| 4 | Closing line | "Can't find your length? Ask a stylist", with WhatsApp | Same, centred, one line | P12 |

**1. Title row.**
- **Contents:** category name in Cormorant, "N pieces", and tabs (All, Sets, Purdah, Hijabs, Overlayers, Occasion).
- **Taxonomy:** it matches the nav. There is no "Abayas" tab, because purdah is the site's term.
- **Promise line:** one optional line under the title (the Creative's idea, e.g. "Full sleeve, full length") only if it is true for every piece in the category.

**2. Quiet filter.**
- **Facets, in this order:** Sleeve, Length (purdah 52 to 58 in), Lining, Sheerness, Size, Colour (P24).
- **Controls:** square ticks, a live "Show N pieces" button and one-tap "Clear".
- **Chosen filters:** appear as removable chips above the grid.
- **Sort:** inside the sheet on phone, a separate quiet link on desktop.
- **Zero results:** the page shows "No pieces match. Remove 'Lined'?" with one-tap undo, never a blank page.
- **Honest counts:** a SKU missing coverage data is left out of that facet's count, so the counts never overstate.

**3. Grid.**
- **Cards:** the same card spec as the homepage.
- **Second image:** the fabric detail, shown on hover (desktop) or swipe (phone, with a thin progress hairline). A card with no detail shot simply doesn't swap.
- **Loading more:** "Showing 24 of N", then "Load more", which keeps the shopper's place.

**4. Closing line.** One sentence and a WhatsApp link. There are no editorial bands.

**Cut:**
- sub-category tiles (P22; the tabs cover them);
- Worn/Flat and density toggles (P25, P26; already cut by the direction council);
- quick add (P28; it skips the length choice and invites exchanges);
- mid-grid editorial bands, including the Creative's conditional "pause" (P10);
- wishlist hearts in v1 (C5 suggested them; they add an account dependency and fix no named problem).

---

## 4. Product page: 3 sections (the buy column written out in full)

| # | Section | Phone | Desktop | Fixes |
|---|---|---|---|---|
| 1 | Buy | Swipe gallery, then the buy column; sticky bottom bar | Images stacked left (7 cols), sticky text column right (5 cols) | C3, C5, C6, C13; P29 to P36, P39 |
| 2 | Wear it with | One row, horizontal scroll, up to 3 items | One row of 3 | P32 |
| 3 | Footer | As on the homepage | As on the homepage | C15 |

**1. Buy section, in this order:**
1. **Gallery.** Full-length shot first, then the fabric detail, then the back view (P27, P29). On phone, a "1 / 3" counter (P39); on desktop, the images are stacked.
2. **Name, then price.** The price is in Cormorant, followed by "Inclusive of taxes" in 12px taupe (P35).
3. **Coverage sentence.** For example "Chanderi cotton, lined, opaque, 54 in" (Creative).
4. **Colour.** A square swatch plus its name.
5. **"Size and length" control.** It opens the **fit sheet**:
   - size chips;
   - the 52 to 58 in ruler, for Purdah only;
   - "Model is 165 cm and wears S, 56 in";
   - a pre-filled WhatsApp button whose text updates as size and length change.

   The sheet changes by category. Sets get size chips plus garment measurements. Hijabs get dimensions measured by the team and no ruler (P30, direction §4).
6. **Stock-aware primary button** (P33). It reads "Choose size and length" until both are picked, then "Add to bag". A sold-out combination is greyed out and offers "Notify me on WhatsApp". There is never a stock count.
7. **Delivery line for the selected region.** One or two lines: dispatch time, and COD only where confirmed, plus "Exchange within 7 days" once those terms are confirmed (P34). There is **no pincode field in v1.**
8. **Coverage facts, shown inline rather than in an accordion.** Five lines: sleeve, length in inches, lining, sheerness in daylight, and a fabric-for-heat note (P31). This is the return-reducer, so it is always visible.
9. **Two accordions, closed by default:** Fabric and care; Delivery and exchanges (P36).

**Phone sticky bar:** one bar holding the button from item 6. It is plain, with no promo text. It appears once the buy button scrolls out of view.

**2. Wear it with.** At most 3 pieces: the matched hijab first, then an underlayer or slip. This is the page's only recommendation row (P32).

**Cut:**
- reviews and ratings;
- scarcity cues;
- "You may also like" and "Recently viewed";
- hotspots;
- video (P40);
- size quiz;
- pincode checker;
- any second recommendation row.

---

## 5. Disagreements and rulings

| Question | Positions | Ruling, and who I side with |
|---|---|---|
| How many homepage sections | Expert 6; Skeptic 7; Creative 7; Pragmatist 8 | **6 (Expert).** The brief is "fewer sections, more impact", and every merge keeps the content: chips into the hero, the stylist block into the service section, the newsletter into the footer. All three valid reviewers ranked this first. |
| Coverage chips in the hero, or their own row | Expert: in the hero. Others: separate row. The Skeptic-reviewer's notes call "one screen" optimistic. | **In the hero, but honest about the fold.** On a 390x844 phone, service line + header (about 90px) + a 56vh image + headline + CTA leaves the chips at or just below the fold. The CTA must be above the fold; the chips must be visible within the first short scroll. If a test shows they are missed, cap the image at 50vh before splitting the section. |
| Tabbed grid vs separate New arrivals + category entry | Expert: tabs. Pragmatist-reviewer: build complexity. Skeptic and Creative: coverage chips replace the category tiles. | **Tabs (Expert).** The chips alone drop the Hijab and Overlayer routes, a gap the Expert-reviewer flagged in the Skeptic's plan. The build risk is kept small by preloading 8 cards per tab, with no live querying. |
| Hijab match: interactive or a static row | Expert: swatches swap the image. Pragmatist and Skeptic: swatch row. | **Interactive only when 4 matched photos exist; otherwise a static image and linked swatches.** Same section, two fidelity levels, chosen by the shoot. |
| Fit sheet and ruler in v1 | Skeptic: plain chips first, ruler as a prototype. Others: fit sheet in v1. | **Fit sheet in the structure, prototype before build (Skeptic's process, Expert's structure).** The "Size and length" slot is the same either way. If the prototype fails, the fallback is the direction council's: inline size and length chips plus the WhatsApp row. The page order does not change. |
| Delivery on the product page | Skeptic: cut the pincode field. Pragmatist and Creative: delivery line. Expert-reviewer: cutting it weakens a differentiator. | **Keep one region-aware delivery line; cut the pincode field (Skeptic).** P34 itself says COD and pincode UI were never verified (caveat 4). |
| Coverage facts: open or in an accordion | Expert: inside the accordions. Skeptic: open by default. Pragmatist: their own block. | **Inline and always visible (Skeptic / Pragmatist).** P36 already puts coverage first and open; it is the main answer to returns (C3, C5). Only Fabric and care and Delivery and exchanges collapse. |
| Filter container on desktop | Expert: right drawer. Pragmatist: side drawer. Creative: left drawer. Skeptic: bottom sheet on both. | **Right drawer (Expert).** A bottom sheet on a 1440px screen is odd (Expert-reviewer). On the right it keeps the grid's reading start fixed. |
| Hover/swipe fabric swap | Skeptic: hold it until a fabric shot exists for every piece. Others: ship it. | **Ship it, per card.** The direction's launch gate already requires a fabric detail for every piece (direction §5). Any card missing one just doesn't swap, so there is never a broken state. |
| Newsletter | Skeptic: cut. Pragmatist: merge with the stylist band. Expert and Creative: footer line. | **Footer line with a concrete promise (Expert / Creative).** C14 says the problem is that there is "no reason to join", which is fixed by the promise, not by deleting the sign-up. It does not deserve a band. |
| "Style it with" count | Expert: up to 4. Pragmatist and Creative: 3. Skeptic: the hijab only. | **At most 3, hijab first.** The Expert-reviewer noted that 4 contradicts "one row is enough"; hijab-only drops the underlayer that P32 names. |
| Creative's hero ruler inset and editorial pause | Creative: in. All three reviewers: extra build or asset dependency. | **Cut both.** The ruler appears once, in the fit sheet, where it does real work. |

---

## 6. Preconditions (built into the structure; nothing ships as a stub)

- **Photography:** one champagne-sweep shoot. Every piece gets a full-length shot, a fabric detail and a back view, with model height and the size and length worn recorded. Purdah and Hijab pieces must be shot on models. 4 matched hijab-and-set photos are needed for the interactive hijab section.
- **Product data:** sleeve, length in inches, lining and sheerness for every SKU, plus hijab dimensions measured by the team. The filter, the card coverage line and the coverage facts depend on this data.
- **Facts still to confirm, all hidden until confirmed:**
  - Gulf countries, currency, delivery times and COD;
  - India COD limits and 7-day exchange terms;
  - WhatsApp staffed hours and response time;
  - artisan partner and city;
  - accepted payment methods.

## 7. Remaining uncertainty

1. **Does the hero hold the chips on a phone?** Measure on a real 390x844 Android, then test it.
2. **Fit sheet and ruler.** There is no verified precedent (caveat 5); prototype it with 5 to 8 target users before building.
3. **Sticky bottom bar on phone.** No verified example exists (caveat 6). It is low-risk but unproven.
4. **Logo legibility at phone scale.** Check the full Arabic lockup's legibility and the header height at 390px (raised in the Skeptic-reviewer's notes). If it is cramped, the fix is tighter utilities, never dropping the mark.
5. **Lining and sheerness filters.** They are a ZAYLORA bet, not a copied pattern (P24 gap); confirm that shoppers use the words.
6. **Mobile order.** It is partly inferred from desktop evidence, and no conversion data exists for any pattern (caveats 6, 10).

---

## Leaderboard

Peer review mapping: R1 = Pragmatist, R2 = Skeptic, R3 = Expert, R4 = Creative. **The Skeptic's review (`b-review-skeptic.md`) was discarded:** its final ranking was an unfilled template ("Response X, Y, Z, W"). Averages therefore use 3 valid reviews.

| Rank | Member | Avg peer rank | Stage-1 shape | What made it into the final |
|---|---|---|---|---|
| 1 | Expert (R3) | 1.00 | 6 / 4 / 3 | The skeleton: hero + chips, tabbed grid, merged service and stylist section, right drawer, zero-result and honest-count rules, category-specific fit sheet, gated sticky button, quick add cut |
| 2 | Skeptic (R2) | 2.33 | 7 / 4 / 5 | Prototype the ruler first, no pincode field, coverage facts open, hide (never stub) unconfirmed sections, "Notify me on WhatsApp", data and photo gates |
| 3 | Creative (R4) | 3.00 | 7 / 5 / 6 | Coverage sentence under the price, model height against length worn, reserved NEW row, optional true promise line on collections, ruler only in the fit sheet (hero inset cut) |
| 4 | Pragmatist (R1) | 3.67 | 8 / 4 / 6 | Section-by-section critique citations, "differentiators in the first two screens" rule, phone 2x2 service grid, coverage facts as their own visible block |

Individual rankings: Expert-reviewer 3, 2, 4, 1. Pragmatist-reviewer 3, 2, 1, 4. Creative-reviewer 3, 4, 2, 1.

## Who said what

| Idea | Pragmatist (R1) | Skeptic (R2) | Expert (R3) | Creative (R4) | Final |
|---|---|---|---|---|---|
| Homepage section count | 8 | 7 | 6 | 7 | 6 (+ hidden craft band) |
| Coverage chips | Own row | Own row (replaces tiles) | Inside the hero | Own row | Inside the hero |
| Category entry | Nav only | Chips only | Tabbed grid | Nav + chips | Tabbed grid |
| Hijab match | Swatch row | Swatch row | Image + swatches swap | Row under New arrivals | Swap if photos exist, else row |
| Craft band | Cut until confirmed | Hidden until confirmed | Only when confirmed | Hidden; hijab row moves up | Hidden until confirmed |
| Stylist block | Merged with newsletter | WhatsApp in footer | Merged with service steps | Under service steps | Merged with service steps |
| Newsletter | In the stylist band | Cut | In the footer | Footer line | Footer line with a promise |
| Desktop filter | Side drawer | Bottom sheet | Right drawer | Left drawer | Right drawer |
| Hover fabric swap | Yes | Hold until shots exist | Yes | Yes | Yes, per card |
| Zero-result / honest counts | - | - | Yes | - | Adopted |
| Collection editorial pause | No | No | No | If a shoot exists | Cut |
| Fit sheet with ruler | v1 | Prototype; chips first | v1, by category | v1 + hero teaser | Prototype, then v1; chips as fallback |
| Pincode field | In the fit sheet | Cut | - | - | Cut |
| Coverage facts | Own block | Open by default | Accordion | Accordion | Inline, always visible |
| Sticky phone button | Yes | Yes | Gated label | Unclear | Gated label, plain |
| Style it with | 3 | Hijab only | Up to 4 | 3 | At most 3, hijab first |
| Model height against length | In the fit sheet | - | - | Yes | In the fit sheet |
| Reviews, scarcity, recently viewed | Cut | Cut | Cut | Cut | Cut |
