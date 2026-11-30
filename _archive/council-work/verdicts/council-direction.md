# ZAYLORA redesign direction: council verdict (Chairman)

Sources: `council-work/direction-stage1-r1..r4.md`, `direction-reviews-summary.md`, `../critique.md`, `../pattern-library.md` Part 2.

## 1. Verdict

**Spine: Warm atelier (Direction 3).** It decides the page order, the content and the signature interaction, because it is the only direction built around what ZAYLORA sells that others don't: coverage, size and length together, COD, WhatsApp help and exchanges (critique #3). All four council members put Atelier's modules on the homepage, including the two who called Editorial their "base".

**Borrowed, and nothing else:**
1. **From Editorial calm: the type scale and pacing.** CG 40/56 display, body Manrope 15/16, labels 12px or larger at weight 400 to 500, one image per screen, one-line captions, no collage. This replaces Atelier's roman/italic display mix and its card-heavy panels.
2. **From Gallery minimal: one product backdrop.** Every catalogue image is shot on the same champagne studio sweep with the same light, full-length, plus a fabric detail as the second image (fixes critique #6).
3. **From Gallery minimal: the quiet filter on the collection page.** One "Filter" link opens a bottom sheet with Sleeve, Length, Lining and Sheerness chips, a live "Show N pieces" count and a one-tap clear.

Everything else is Atelier, simplified. Nothing more is borrowed, so this is one decision, not a mix of three.

**Homepage (phone, top to bottom):** one-line service bar for the selected region (32px) / header with the full Arabic-script logo lockup at every breakpoint, search, "Help" (WhatsApp) and bag / 4:5 hero with a promise headline, a "Shop the Quiet Edit" button and a "Find your size and length" link / "Shop by coverage" chips / New arrivals, 2-up / colour-matched hijab row with swatches / one craft band (confirmed facts only) / Order, COD, Try, Exchange in four plain steps / WhatsApp stylist block / espresso footer with region switch. Each block gets one screen, with hairline separators only and no boxed panels.

**Product card:** image, name, price, then a coverage and fabric line in 13 to 14px taupe #6F6255 ("Chanderi cotton, lined, opaque, 54 in"). The NEW tag row is reserved on every card so baselines align, and colour is shown as a square swatch plus its name.

## 2. Cut from v1

- "Find your fit" height-and-size quiz on the homepage (thin evidence; the length selector in the fit sheet does this job).
- "Look to pieces" hotspots on editorial images (hotspot behaviour is only inferred, caveat 3).
- Worn/Flat toggle and grid density toggle (they add complexity and don't fix a named problem).
- Per-Instagram-post `/look` landing pages (good idea, extra scope; see section 6).
- Separate craft pages for chikankari, Chanderi and block print. v1 gets one craft band, with copy only once facts are confirmed.
- Full-bleed editorial bands, the Lookbook carousel and the "Dressed with intention" collage. Editorial images return only when a real campaign shoot exists.
- Roman/italic display mix, all-caps eyebrows on every section, and any text under 12px or at weight 300.
- Floating WhatsApp bubble over photos. WhatsApp lives in the header "Help" link, the fit sheet and the stylist block.
- Every placeholder tile, ratio label, shot note and visible `[CONFIRM]`.
- Reviews, ratings, wearer captions or scarcity cues of any kind, unless they are genuine and credited.

## 3. Where the council disagreed, and the ruling

| Disagreement | Positions | Ruling and why |
|---|---|---|
| Which direction is the spine | Pragmatist and Creative: Atelier. Skeptic and Expert: Editorial as base, with Atelier as the content layer. | **Atelier.** The spine decides content and order, and every member's homepage order is Atelier's. The real Editorial contribution is the look (type, pacing), which is borrowed as a rule. Calling Editorial the base would invite the silent hero and the buried differentiators again (critique #2, #3). |
| Blend vs one direction | Skeptic: blending is a trap. Expert and Pragmatist: three-part hybrids. | **Side with the Skeptic on form:** one spine and three named borrowings, each tied to a critique item (#9, #6, #3). Reviewers marked down the long borrowed lists for the same reason. |
| Worn/Flat and density toggles | Pragmatist: keep. Expert: cut. | **Cut** (Expert). They don't fix a critique problem and they double the photo shoot. |
| Service strip at the top | Expert: strip above the header. Reviewers: may crowd the hero. | **Keep it, but as one 32px line** for the selected region (critique #12). The full four-step explanation sits lower on the page. |
| Gallery's role | Skeptic: drop Gallery entirely. Others: keep its filter and photography. | **Keep only the backdrop and the filter.** The single backdrop is the cheapest fix for inconsistent images. The filter gives the coverage chips somewhere to land. |
| Redesign vs fix in place | Skeptic: fix the top five problems on the existing layout first. | **Adopt as phase 0**, not as the answer. Hide placeholders and `[CONFIRM]`, rewrite the hero, restore the mobile logo and raise the type floor now. These ship before the redesign, whatever happens next. |
| Launch gating | Skeptic and Expert: no launch without real photography. | **Agree.** The redesign launches only after one consistent product shoot. |

## 4. Signature interaction: the fit sheet with a length ruler

On every product page, a "Size and length" control opens a bottom sheet with:

- size chips;
- a **purdah length ruler** from 52 to 58 in: a hairline scale with small gold-diamond ticks, the selected length in Cormorant numerals, and the model's height and length worn shown on it (Creative's idea, kept because it is just how the length selector looks, not a new feature);
- coverage facts: sleeve, lining, sheerness;
- delivery and payment for the selected region (COD only where confirmed);
- a pre-filled WhatsApp button, e.g. "I am 160 cm, thinking size M, length 54 in". The text updates as size and length change.

Motion is limited to the sheet sliding up and the ruler snapping to each tick: no shadow, square corners, hairline top edge. This is the Awwwards moment: one precise, useful object rather than spectacle. It has no verified single precedent (caveat 5), so prototype it before building it (section 6). Fallback if testing fails: plain size and length chips on the product page plus a WhatsApp link.

## 5. Preconditions

- **Photography (blocks launch).** One shoot brief: one champagne studio sweep, one colour grade, product filling about 70% of frame height, hems and cuffs never cropped. Each piece gets a full-length shot plus a fabric detail, with the model's height and the size and length worn recorded for every image. Model shots for every category tile, including Purdah and Hijabs. Campaign or editorial images are optional; their sections stay hidden until they exist.
- **[CONFIRM] Gulf.** Which countries ZAYLORA ships to, whether prices show in AED/SAR or INR, delivery times, duties, and whether COD is offered. Until confirmed, the Gulf service line says only what is true (for example "Shipping to UAE and KSA: details at checkout" or "coming soon"), and no COD claim appears for the Gulf.
- **[CONFIRM] India terms.** COD limits, the 7-day exchange terms (free pickup or not), the free-shipping threshold.
- **[CONFIRM] WhatsApp.** Staffed hours and a response time the team can actually meet. If it can't be promised, show hours only.
- **[CONFIRM] Artisan facts.** Partner, city and technique for each craft claim. Remove "centuries-old" and "no two alike" unless they can be backed up. The craft band stays hidden until these facts are confirmed.
- **Product data.** Sleeve, length (in inches), lining and sheerness for every SKU, in a consistent form. Without this the quiet filter and the card coverage line don't work.
- **Brand rules hold throughout.** Ivory, champagne, espresso and gold only; gold text only at 16px or larger, and no antique-gold text (diamonds only); hairlines and the small diamond as the only ornament; no gradients, shadows, arches or crescents; the fixed Arabic-script logo on every breakpoint.

## 6. Remaining uncertainty and what to user-test

Test with 5 to 8 target users (women 22 to 40, mixed India and Gulf, arriving from an Instagram post, on their own phones):

1. **Fit sheet and ruler.** Can they choose a length with confidence? Do they understand the model's height against the length worn? Do they tap WhatsApp, and is the pre-filled message useful or intrusive?
2. **Quiet filter.** Do they find "Filter", and do Sleeve, Length, Lining and Sheerness match how they describe their needs (for example "not see-through", "covers the wrist")? Lining and sheerness filters have no verified precedent.
3. **Hero and coverage chips.** In 10 seconds, can they say what ZAYLORA is and how to shop by coverage?
4. **Trust.** Is the four-step COD and exchange block enough to order a first time without reviews? For Gulf users, is the region line clear?
5. **Premium feel.** Does it read as premium on a mid-range Android phone in daylight? Premium judgements in the library are subjective (caveat 11).

Still open: no measured conversion evidence exists for any of these patterns (caveat 10). Mobile behaviour is mostly inferred from desktop (caveat 6). Per-post `/look` pages are the strongest v2 candidate if Instagram drop-off from homepage to product proves high.

## Leaderboard

| Rank | Member | Avg peer rank | Stage-1 stance | What made it into the final |
|---|---|---|---|---|
| 1 | Expert | 1.00 | Editorial look, Atelier content, Gallery photography and filter | Homepage order, type floors and contrast rules, v1 cut list, region switch, no floating WhatsApp, fit sheet as the main advantage |
| 2 | Creative | 2.50 | Atelier spine, Editorial pacing, Gallery filter; lead with the length selector | Atelier as the spine, purdah length ruler, fabric-and-coverage line on cards, one system with a per-region service line, `/look` pages as v2 |
| 3 | Pragmatist | 2.75 | Atelier skeleton, Editorial skin, Gallery filter plus Worn/Flat and density | Atelier as the spine, build order (shoot, then homepage, filter, fit sheet), minimum type sizes; Worn/Flat rejected |
| 4 | Skeptic | 3.75 | Editorial base plus Atelier service row; drop Gallery; gate on photography | One spine with few borrowings, phase-0 fixes on the current site, photography gate, unproven features held for testing, Gulf gap |

## Who said what

| Idea | Pragmatist | Creative | Skeptic | Expert | Final |
|---|---|---|---|---|---|
| Spine | Atelier | Atelier | Editorial | Editorial (look) / Atelier (content) | Atelier |
| Editorial type and pacing | Yes (skin) | Yes (pacing) | Yes (base) | Yes (look) | Borrowed |
| Single studio backdrop | Yes | - | Gate on a shoot | Yes, ship before the editorial shoot | Borrowed |
| Quiet filter | Yes | Yes | Unproven, test it | Yes | Borrowed, tested |
| Worn/Flat and density toggles | Keep | Worn/Flat | - | Cut | Cut |
| Fit sheet | Signature | Yes | Unproven | The main advantage, test early | Signature, prototype first |
| Purdah length ruler | - | Proposed | - | - | Inside the fit sheet |
| `/look` per-post pages | - | Proposed | - | - | v2 candidate |
| Fabric-for-heat line on cards | Fabric and length lines | Proposed | - | Coverage facts | Adopted (card spec) |
| Hotspots and fit quiz | Skip hotspots | - | Don't build untested | Cut both | Cut |
| Fix top five on current site first | - | - | Proposed | - | Phase 0 |
| Gulf region switch | Don't promise Gulf COD | Swap service strip | Flagged the gap | Region switch | Adopted |
| Block launch until real photos | Photography is the gating item | Hold the editorial layer | Yes | Yes | Adopted |
