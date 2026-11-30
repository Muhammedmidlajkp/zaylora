# ZAYLORA redesign spec (v1)

Built from: council-direction.md (direction), council-structure.md (page structure), council-photo.md (photo art direction), critique.md (15 problems) and pattern-library.md (P#). Every choice cites its source (P# pattern, C# critique problem, DIR/STR/PHO council section).

**How this file is organised.** Part 1: principles, tokens, homepage, collection, search, product page and size guide, image slots. Part 2: bag, checkout, confirmation, account, The Atelier, journal, help, 404, components (keep/change/add), before-and-after table for all 15 critique problems, [CONFIRM] register, image slots for the remaining pages.

**Known reconciliation notes (read before building).**
1. Two [CONFIRM] lists exist: Part 1 section 5 (CF-01 to CF-15) and Part 2 section D (C01 to C24). Treat their union as the register; the README lists the open ones. None is ever shown in the UI.
2. Desktop hero ratio: Part 1 says 7:6 crop, Part 2 and the photo council say 16:9. Decision: use 16:9 where the source is wide enough, otherwise crop from the 4:5 master (max 1.5x).
3. Product-card photos: council says owner photos only. The owner asked for free-stock TEMP placeholders in the demo canvas, so TEMP stock is used for category tiles, hero and a small demo set, always marked TEMP and inside the council cap of 16 images (max 5 with people, max 3 on the homepage).
4. The brand palette has no error colour. Proposal: use espresso text with a 1px espresso underline and an icon, no red. [CONFIRM with owner]
5. Part 2 adds a small "Save" text control on the product page (wishlist); hearts stay cut.

---

# ZAYLORA redesign spec, Part 1: principles, tokens, pages, image slots

Author: Art Director. Scope of Part 1: design principles, refined tokens, and the four page specs (Homepage, Collection with filter sheet, Search overlay, Product page with fit sheet and size guide), plus the image-slot list. Part 2 covers the remaining pages, bag, build order and QA.

**Trace keys.** `P#` = pattern in `pattern-library.md`. `C#` = problem in `critique.md`. `DIR §` = `council-direction.md`. `STR §` = `council-structure.md`. `PHO §` = `council-photo.md`. `BR` = brand rule from `council-work/ctx.md`. Every choice below cites at least one of these.

**Words in `{{double braces}}`** are data fields filled from the product or site database. Facts that are not yet confirmed carry an id like `CF-03`. They are listed in section 5, and **never appear in the UI** (the line is hidden or a safe fallback shows; see each place).

---

## 1. Design principles

1. **Coverage is the product.** Sleeve, length, lining and opacity are shown in plain words next to every price, never hidden in a tab (C3, P24, P31, DIR §1).
2. **One light, one backdrop, one ratio.** Every catalogue image is 4:5 on the champagne sweep, full length; mixed sources only ever sit in a hero or craft slot (C6, P19, PHO §1, PHO §2.1).
3. **Calm and quiet.** One idea per screen, hairlines and one small diamond as the only ornament, no gradients, shadows, arches or crescents, no sale noise (BR, P18, P20, DIR §1).
4. **Honest by construction.** No reviews, ratings, scarcity or stock counts; no unconfirmed fact on screen; a section that is not ready is hidden, not stubbed (BR, C1, C7, STR §1).
5. **Phone first, help one tap away.** 390px is the base, targets are 44px or more, and WhatsApp help lives in fixed places (header "Help", fit sheet, stylist block, footer), never as a floating bubble (C13, P12, DIR §2).

---

## 2. Refined tokens

### 2.1 Type (Cormorant Garamond = CG, Manrope = M)

Rules: nothing under 12px; **no weight 300 anywhere**; CG weights 400 and 500 only; M weights 400, 500, 600 only; no italic, no roman/italic mix, no all-caps eyebrows (DIR §2, C9, P16). Body and UI text never use letter-spacing above 0.02em. Form inputs are always 16px so phones do not zoom on focus.

Sizes are `size/line-height` in px. Phone is below 768px, desktop is 1024px and up; tablet (768 to 1023) uses the desktop size unless a third value is shown.

| Token | Font, weight | Desktop | Tablet | Phone | Use |
|---|---|---|---|---|---|
| `display` | CG 400 | 56/60 | 44/50 | 36/42 | Homepage hero headline only (STR §2 item 2) |
| `h1` | CG 400 | 40/46 | 36/42 | 32/38 | Page titles (Collection, PDP name, guide) |
| `h2` | CG 400 | 32/38 | 30/36 | 26/32 | Section headings |
| `h3` | CG 500 | 24/30 | 22/28 | 22/28 | Sub-headings, sheet titles, menu items on phone use 28/34 |
| `price` | CG 500 | 24/30 | 24/30 | 24/30 | PDP price, fit-sheet numerals use 40/44 |
| `body` | M 400 | 15/24 | 15/24 | 16/24 | Paragraphs, delivery line |
| `body-s` | M 400 | 14/20 | 14/20 | 14/20 | Accordion content, helper text |
| `card-meta` | M 400 | 14/20 | 13/18 | 13/18 | Card name, price, coverage line (DIR §1 "13 to 14px") |
| `ui` | M 500 | 14/20 | 14/20 | 14/20 | Buttons, tabs, nav, chips, links |
| `label` | M 500 | 12/16 | 12/16 | 12/16 | Service line, facet labels, counters, "New" tag |
| `input` | M 400 | 16/24 | 16/24 | 16/24 | All form fields and search |

Cards: name in `card-meta` weight 500, price `card-meta` 400. Sentence case everywhere. The only caps are inside the fixed logo.

### 2.2 Spacing (8px base)

Scale: `4` (icon gaps only), `8`, `16`, `24`, `32`, `48`, `64`, `96`, `128`. Nothing else.

| Use | Phone | Desktop |
|---|---|---|
| Section vertical padding (top and bottom each) | 64 | 96 |
| Heading to content | 24 | 32 |
| Paragraph to button | 24 | 24 |
| Card image to text | 16 | 16 |
| Between text lines in a card | 4 | 4 |
| Control height: button, input, chip, tab, row | 48 (chips 44) | 48 (chips 44) |
| Header | 56 | 64 |
| Service line | 32 | 32 |

### 2.3 Grid

| Breakpoint | Width | Columns | Margin | Gutter | Product grid |
|---|---|---|---|---|---|
| Phone | under 768 (base 390) | 4 | 20 | 8 | 2-up, 8px gutter (STR §3) |
| Tablet | 768 to 1023 | 8 | 32 | 16 | 3-up (homepage shows the first 6 of the 8 loaded) |
| Desktop | 1024 and up | 12 | 48 | 16 | 4-up, 16px gutter (STR §3) |

Max content width 1440, centred; wider screens add outer margin only. Text measure max 560px (about 65 characters). Inline desktop nav starts at **1280**; from 1023 down to 1279 the header uses the phone menu (six words need about 480px each side of a centred logo). Source: P19, P29, STR §2.

### 2.4 Colour

Brand palette unchanged (BR, P17, P18). No colours are added: no red, no WhatsApp green. Contrast ratios (WCAG 2.x, computed; same values as `critique.md` plus new pairs):

| Token | Hex | Role | Allowed pairings and ratio |
|---|---|---|---|
| `ivory` | #F8F5EF | Page background, text on espresso | espresso on ivory 13.69; taupe on ivory 5.43; deep gold on ivory 5.12 |
| `champagne` | #EFE6D9 | Image backdrop, skeleton blocks, service line, sheet header, inputs fill | espresso on champagne 12.05; taupe on champagne 4.78; deep gold on champagne 4.51 |
| `espresso` | #30251F | Text, primary button, selected state, footer, focus ring | ivory on espresso 13.69; footer links #CFC4B6 on espresso 8.67 |
| `taupe` | #6F6255 | Secondary text, **all interactive borders** (unselected chip, input, swatch), disabled | taupe on ivory 5.43; ivory on taupe 5.43 (button hover) |
| `deep-gold` | #7D6440 | Text accent, only at 16px or larger and only on ivory | 5.12 on ivory; on champagne only at 18px or larger (4.51) |
| `antique-gold` | #B69A70 | **Diamonds and ruler ticks only; never text** | 2.46 on ivory and 2.17 on champagne, so decorative only; 5.56 on espresso (footer diamond) |
| `line` | #E8E0D6 | Decorative hairlines only | 1.2 on ivory, so it must never be the only edge of a control |

Usage rules:
- **Meaning is never carried by colour alone.** Selected = espresso fill plus ivory text (13.69) or a 2px espresso outline; disabled = taupe text plus a label or strike line; error = words plus a 2px espresso left rule. Because antique gold fails 3:1, a diamond or ruler tick that means "available" or "selected" always has a second cue (numeral, outline or text).
- Unselected chips, inputs and swatches use a **1px taupe border** (5.43 passes the 3:1 control-edge rule); `line` is for dividers and the footer rule only.
- Scrim behind sheets: flat espresso at 40% opacity (not a gradient, not a shadow).
- Page background is ivory; champagne is used for image backdrops, the service line, skeleton blocks and the sheet title bar. Footer is espresso with ivory and #CFC4B6 text (C15).

### 2.5 Image ratios (from PHO §2.1)

| Use | Ratio | Notes |
|---|---|---|
| Product card image 1, PDP gallery 1 and 3 | 4:5 | Full length; garment about 70% of frame height; owner photos only |
| Card hover or swipe image, PDP fabric detail | 4:5 on cards, 1:1 on PDP | Fabric macro, same light |
| Hero, phone | 4:5, height capped at 56vh | Cropped by object-fit with the focal point kept; crop never over 1.5x; text zone clear (STR §5, PHO §2.1) |
| Hero, desktop | 7:6 crop from the 4:5 master (7 of 12 columns, height `clamp(560px, 100vh - 96px, 760px)`) | About 1.28x crop, under the 1.5x limit |
| Craft band | 4:5 | Hands, needle, fabric only (PHO §2.1) |
| Search thumbnails | 4:5, 56px wide | Reuse the card image 1 |
| Corners | 0 radius everywhere | BR |

Every `<img>` has a fixed `aspect-ratio`, `width`/`height` attributes, `alt` that describes the image (never a product claim on a stock image, PHO §3), `loading="lazy"` except the hero (eager, `fetchpriority="high"`). Serve AVIF or WebP at 800, 1200 and 1600 widths (PHO §5.9). TEMP images carry `data-temp="true"` and are never labelled to customers (PHO §4.29).

### 2.6 Motion

Calm, short, and nothing decorative (BR, P39).

| Token | Duration | Easing | Use |
|---|---|---|---|
| `micro` | 120ms | `cubic-bezier(0.2, 0, 0, 1)` | Hover colour, underline, chip select |
| `base` | 240ms | same | Tab swap (cross-fade), accordion open, image cross-fade on card hover |
| `enter` | 320ms | `cubic-bezier(0.22, 1, 0.36, 1)` | Sheet and drawer slide in, menu, search overlay |
| `exit` | 200ms | `cubic-bezier(0.4, 0, 1, 1)` | Sheet and drawer close |
| `snap` | 160ms | `cubic-bezier(0.2, 0, 0, 1)` | Ruler handle snapping to a tick |
| `skeleton` | 1200ms loop | ease-in-out | Opacity pulse 1 to 0.6 on flat champagne blocks (no shimmer gradient) |

Rules: no autoplay, no parallax, no scroll-jacking, no looping animation except the skeleton, no motion that moves more than 24px except sheets. **`prefers-reduced-motion: reduce`:** sheets and drawers appear with a 120ms opacity fade (no slide), the ruler handle jumps to the tick, tab swaps and image swaps become instant, skeleton becomes a static block, smooth scrolling is off. Animate only `transform` and `opacity`.

### 2.7 Hairline and diamond

- **Hairline:** 1px `line`, used as section dividers, row dividers, header bottom edge, sheet top edge (BR, P18).
- **Diamond:** a 6px square rotated 45 degrees, `antique-gold` (8px on the ruler). Placed **only** (a) between the four order steps, (b) on available ruler ticks, (c) centred in the footer rule. Diamonds are never used on product cards. Maximum one diamond motif per section. Never trailing after items (C14). Always `aria-hidden`, decorative.
- No other ornament: no icons beyond the functional ones below (menu, search, bag, close, plus/minus, arrow, WhatsApp glyph in espresso monochrome), all drawn as 1.5px strokes.

### 2.8 Interaction sizing and states (global)

- **Tap target at least 44 x 44px** for every control on every breakpoint, with at least 8px between targets (C9, C12; accessibility notes in `critique.md`). A 28px swatch or a text link still has a 44px hit area through padding.
- **Focus:** 2px espresso outline, 2px offset, on every focusable element; on espresso (footer, scrim) 2px ivory. Never removed. Focus order follows visual order. Sheets trap focus and return it to the trigger on close; `Esc` closes.
- **Hover (pointer only):** links get a 1px underline at 4px offset; secondary buttons fill champagne; primary buttons turn taupe (ivory on taupe 5.43); cards cross-fade to the fabric image. No scale, no shadow.
- **Active:** primary button opacity 0.9 for 120ms.
- **Buttons:** primary = espresso fill, ivory text, 48px high, min 160px wide, square, `ui` text. Secondary = 1px espresso border, transparent, espresso text. Text link = espresso, 1px underline. Disabled = ivory fill, 1px taupe border, taupe text, plus text that explains why. All buttons show their loading state by changing the label (for example "Adding"), never a spinner.
- **Errors:** inline, below the field, `body-s` espresso weight 500 with a 2px espresso left rule and words that say what to do. No red (not in the palette, BR).
- **Skeleton:** flat champagne block at the final size of the content (4:5 images, text lines 14px high), so nothing jumps.

---

## 3. Pages

Shared across pages (specified once here, referenced below).

### 3.1 Header and service line (all pages)

Fixes C4, C12, C13; P1, P2, P4, P6, P15; STR §2 item 1.

**Service line** (32px, champagne, scrolls away, not sticky): `label` text centred, one message for the selected region, no rotation, no codes, no close button needed (it is one line).
- India: "Cash on delivery across India. Easy exchanges." After CF-02 is confirmed: "Cash on delivery across India. 7-day exchanges." (exact days from CF-02).
- Gulf: "Delivery to the Gulf: details at checkout." After CF-01: the confirmed countries, time and COD wording.
- The line links to "Delivery and exchanges" on Help. 44px hit area is the full strip width.

**Header** (sticky, ivory, 1px `line` bottom edge, no shadow): **56px phone, 64px desktop**. The full Arabic-script logo lockup is centred on every breakpoint and is never redrawn or reduced to a wordmark (C4, BR).
- Phone: left menu button (44px, 20px margin) | centred logo, lockup 28px high | right search and bag buttons (44px each). Side zones are each 88px wide so the logo stays centred; logo box is at most 174px wide at 390px. Test legibility on a real 390px phone (STR §7 item 4); if cramped, tighten utilities, never drop the mark.
- Desktop at 1280 and up: left nav in `ui`: **New, Sets, Purdah, Hijabs, Overlayers, Occasion** (six words, no "Abayas", no About; STR §2); centred logo; right: Search, Help (opens WhatsApp), Bag with a plain numeral, each with 44px height and 16px padding.
- 1024 to 1279 and tablet: phone layout plus a visible "Help" text link left of search.
- **Bag** shows a plain numeral `ui` (for example "Bag 2"), no badge. The bag drawer follows P37 and is specified in Part 2.
- **Menu (phone and mid widths):** full-height ivory panel from the left (`enter`), hairline right edge, rows 56px: New, Sets, Purdah, Hijabs, Overlayers, Occasion in CG 28/34; hairline; then Size and length guide, Help on WhatsApp, About in `ui`; at the bottom the region switch. Close button top right. Item states: hover underline, focus ring, current page underlined with 1px.
- **Region switch** (footer and menu only, no modal; P6): a button "India, INR" that opens a small sheet with two radio rows, "India (INR)" and "Gulf (details at checkout)", the Gulf row is replaced by the confirmed countries after CF-01. Choice is remembered on the device. Prices in INR until CF-01.

### 3.2 Footer (all pages)

Fixes C14, C15; STR §2 item 6. Espresso background, ivory headings (`ui` weight 600, not caps), links #CFC4B6 `body-s` with 44px rows.
- Phone: accordion columns (Shop, Help, About), each row 56px with plus/minus; then the newsletter, WhatsApp button, region switch, payment row, legal. Desktop: four columns left-aligned (Shop; Help; About; WhatsApp and newsletter), then a bottom bar.
- **Shop:** New, Sets, Purdah, Hijabs, Overlayers, Occasion. **Help:** Shipping and returns, Size and length guide, Cash on delivery, Exchanges, Contact. **About:** Our story. "Craft" appears here only after CF-05.
- **WhatsApp:** secondary button (ivory border, ivory text), label "Chat with a stylist on WhatsApp".
- **Newsletter:** `h3` "New pieces and restocks, once a week." Field label "Email address" (visible label, 48px field, 16px text, 1px ivory border), button "Join" (ivory fill, espresso text). Helper: "Only used for this. Unsubscribe any time." Success: "Thank you. You're on the list." Error: "That email doesn't look right. Check it and try again." Loading: button label "Joining". Provider and consent text: CF-11.
- **Payment row:** shown only for methods in CF-06; otherwise the row is not rendered.
- A 1px `line` rule with a centred 6px diamond sits above the legal line. Legal: "(c) ZAYLORA" with the year.

---

### 3.3 Homepage

Six sections plus one hidden (STR §2). Sections separated by 64px (phone) or 96px (desktop) of ivory and, between sections, nothing else (no boxed panels, DIR §1). One idea per screen.

**Order:** (1) Service line and header, (2) Hero with coverage chips, (3) Shop grid with category tabs, (4) Hijab match, (4b) Craft band (hidden until CF-05), (5) Ordering and stylist help, (6) Footer.

#### Section 2. Hero with coverage chips (C2, C3, C6; P7, P8, P11, P24)

**Desktop (1024+):** 12 columns. Image 7 columns left (7:6 crop of the 4:5 master, height `clamp(560px, 100vh - 96px, 760px)`), text column 5 columns right with 48px inner padding, content vertically centred. Stack in the text column: `h1`-size `display` headline, `body` line, primary button, text link, then the chip row 48px below.
**Phone:** image 4:5 full-bleed, height capped at 56vh; below it, 24px, headline, line, button; the link and the chip row follow. The primary button must be above the fold at 390x844; the chips are visible within the first short scroll (STR §5 ruling; if testing shows they are missed, cap the image at 50vh before splitting the section).

**Copy**
- Label above headline: none (the eyebrow and "WINTER 26" are cut, C2, C9).
- Headline (`display`): "Modest, cut for full coverage"
- Line (`body`, taupe, max 28 words): "Full sleeves, full lengths and fabrics that breathe in Indian heat. Tell us your size and length, and we will help you choose."
- Primary button: "Shop the Quiet Edit"
- Text link: "Find your size and length" (goes to the size guide, 3.7)
- Chip row label (`label`, taupe): "Shop by coverage"
- Chips (44px, 1px taupe border, `ui`, 16px side padding, 8px gap; scrolling row on phone with the next chip peeking): **Full sleeve, Ankle length, Lined, Opaque.** Each opens the Collection with that filter applied (3.4).
- Image alt: describes the photograph (for example "Woman in a long cream tunic and trousers standing by a plaster wall in window light"). Never "ZAYLORA model" for a stock image.

**Interactions and states**
- Chip: hover champagne fill; focus ring; pressed = espresso fill, ivory text for 120ms before navigation. Selected state is not needed on this page.
- Image loads eager. While loading: flat champagne block at the final ratio. If the image fails: the champagne block stays (it is the backdrop colour) and the text is unaffected. No broken-image icon.
- No carousel, no autoplay, no overlay text on the photo (C2, DIR §2).

#### Section 3. Shop grid with category tabs (C5, C8, C11; P19, P20, P21, P27)

- **Heading** (`h2`): "Shop by piece".
- **Tabs** (`ui`, 48px high, scrolling row on phone; underline 1px espresso under the selected tab; the row has a 1px `line` baseline): New (default), Sets, Purdah, Hijabs, Overlayers, Occasion. `role="tablist"`; arrow keys move; a tab swaps the 8 cards in place with a `base` cross-fade, no page load; 8 cards per tab are preloaded.
- **Grid:** 2-up (phone), 3-up showing 6 cards (tablet), 4-up (desktop). 8 cards loaded in every case.
- **Link below the grid** (`ui`, text link, centred): "Shop all {{category}}" (for New: "Shop all new pieces").
- **Product card** (used here, Collection, search results and "Wear it with"): per DIR §1, STR §2 item 3.
  1. Image, 4:5, champagne backdrop. Desktop hover (or phone swipe, with a 1px espresso progress segment under the image) shows the fabric detail; if the product has no detail image, nothing swaps (STR §3, P27).
  2. 16px gap.
  3. "New" tag row: **always 16px high** so baselines align (C5); the word "New" in `label` taupe appears only for pieces in their first {{new_days}} days (set by the shop, default 30), otherwise the row is empty.
  4. Name (`card-meta` 500, espresso, up to two lines).
  5. Price (`card-meta`, espresso, for example "Rs 4,800"; currency by region).
  6. Coverage and fabric line (`card-meta`, taupe 5.43): "{{fabric}}, {{lining}}, {{sheerness}}, {{length}} in", for example "Chanderi cotton, lined, opaque, 54 in".
  7. Colour: 12px square swatch with a 1px taupe border plus the colour name in `label` taupe (C5, DIR §1).
  Whole card is one link (44px+ target); the name is the accessible name.
- **States:** loading = 8 skeleton cards (4:5 block, then three 14px text lines at 80%, 40%, 60% width); tab with no pieces = `body` taupe "No pieces here yet." and a link "Shop all new pieces"; error = `body` "We couldn't load the pieces." plus button "Try again" and link "Ask a stylist on WhatsApp"; sold-out piece = card stays, price line replaced by "Sold out" in taupe, image unchanged. No stock counts, no sale badges (BR).

#### Section 4. Hijab match (C3; P32)

- **Heading** (`h2`): "Hijabs matched to your set"
- **Line** (`body`): "Colour-matched hijabs, chosen to sit with each set. Pick a colour to see the pair."
- **Desktop:** image 7 columns left (4:5), swatches and copy 5 columns right. **Phone:** image, then copy, then swatches.
- **Swatches:** 4 square swatches, 32px visible with 44px hit area, 1px taupe border, selected = 2px espresso outline with 2px offset; each followed by the colour name in `label`. Swatch colour is a flat fill from `{{swatch_hex}}` and is not a photograph.
- **Link:** "See the matched pair" (text link, goes to the set's product page with the hijab shown in "Wear it with").
- **Rule (STR §5):** a swatch swaps the image only when all four matched photos exist; otherwise the image is fixed and each swatch links to its pair. The swap is a `base` cross-fade; reduced motion = instant.
- **States:** loading = champagne 4:5 block; if fewer than 4 colours exist, show only those that do; if none, hide the section.

#### Section 4b. Craft band (C1, C7; P13). **Hidden until CF-05 is confirmed.**

When shown: image 4:5 left, 6 of 12 columns, max 640px tall; text 5 columns (phone: image, then text). `h2`: "Made by hand in {{city}}". Body: "{{technique}}, made with {{partner}}." plus at most two sentences, all from the confirmed facts. No "centuries-old", no "no two alike". Link "Read more" only if a real page exists. Until then the section does not render and section 5 moves up. No `[CONFIRM]` text and no empty tile appears (C1, C7).

#### Section 5. Ordering and stylist help (C3, C14; P11, P12, P38)

- **Heading** (`h2`): "How ordering works"
- **Steps** (phone 2x2 grid; desktop 4 across; step number in CG 24 and name in `h3`, one line `body-s` below; a 6px diamond sits **between** items on desktop and a 1px hairline between rows on phone, never trailing):
  1. "Order" — "Choose your size and length, or ask us first."
  2. "Cash on delivery" — "Pay when it arrives." Shown only for regions where COD is confirmed (India now; Gulf after CF-01).
  3. "Try" — "Try it on at home."
  4. "Exchange" — "Not the right fit? We will exchange it." After CF-02: "Exchange within {{n}} days."
  If a step is hidden for a region, the grid reflows to the remaining steps.
- **Stylist block** below, 48px gap: `body` "Not sure of your size or length? Message a stylist." Button (secondary, full width on phone, auto on desktop): "Chat with a stylist on WhatsApp". Under it, `label` taupe: "Replies {{whatsapp_hours}}" only after CF-04; otherwise no line.
- **WhatsApp message (this entry point):** "Hi ZAYLORA, I need help choosing my size and length."
- **States:** the button opens `wa.me` in a new tab; if the number is not confirmed (CF-04) the whole stylist block is hidden, and the steps remain.

#### Section 6. Footer: see 3.2.

#### Homepage: cut list (do not build)
Intro paragraph, Edits tiles, fit quiz, Lookbook, collage, fabric-swatch category tiles, standalone trust strip, standalone newsletter band, floating WhatsApp bubble, all carousels (C8, C10, C11, C14, STR §2).

---

### 3.4 Collection page (with quiet filter sheet)

Four sections (STR §3). Used for category pages (Sets, Purdah, Hijabs, Overlayers, Occasion), All, New, and links from hero chips (`?sleeve=full`, `?length=ankle`, `?lining=lined`, `?sheer=opaque`).

#### Section 1. Title row (P21, P23)

- **Desktop:** left: `h1` category name in CG, then `body-s` taupe "N pieces" (the count is live and honest). Tabs row below (`ui`, All, Sets, Purdah, Hijabs, Overlayers, Occasion; same tab spec as the homepage). Right, on the tabs row: text buttons "Filter" and "Sort" (48px high, with the active count if any: "Filter (2)").
- **Phone:** `h1`, count, scrolling tabs, then a **sticky bar** (48px, ivory, 1px `line` top and bottom) that appears below the 56px header once the title row scrolls out: "Filter" on the left half, "Sort" on the right half, divided by a hairline.
- **Promise line** (optional, `body` taupe, one line under the title): shown **only** if true for every piece in the category, for example Purdah: "Full sleeve, full length." The line is computed from the data; if any piece breaks it, it does not show.
- Tab names match the nav; there is no "Abayas" tab.
- **Active-filter chips** (`ui`, 44px, 1px taupe border, name plus a close mark) appear above the grid and wrap. Tapping one removes it. A "Clear all" text link follows when 2 or more are active.

#### Section 2. Quiet filter sheet (C3; P23, P24)

One trigger, one sheet, no sidebar (P23). **Phone:** bottom sheet, up to 85vh, ivory, 1px `line` top edge, square corners, no handle. **Desktop:** right-side drawer, 400px wide, 1px `line` left edge, full height, `enter` from the right (STR §5). Scrim: 40% espresso.

**Sheet layout**
- **Title bar** (champagne, 56px): "Filter" in `h3`; right: "Close" text button (44px).
- **Body** (scrolls): facets in this order, each a 56px collapsible row with the facet name in `ui` weight 600 and the current selection summary in `label` taupe, expanded by default: **Sleeve, Length, Lining, Sheerness, Size, Colour** (P24, STR §3). Hairline between facets.
  - **Sleeve:** "Full sleeve (to the wrist)", "Three-quarter".
  - **Length:** "Ankle length", then for Purdah the inch values that exist in the data, from **52 in to 58 in** (for example 52, 54, 56, 58) as chips.
  - **Lining:** "Lined", "Unlined".
  - **Sheerness:** "Opaque", "Slightly sheer", "Sheer (overlayer)". The word list is confirmed against real data (CF-14).
  - **Size:** the sizes in the data (CF-07).
  - **Colour:** swatch plus name rows, 48px.
- **Options:** square 20px tick boxes (1px taupe border; checked = espresso fill with ivory tick) in rows of 48px, label `ui`, **count in `label` taupe** on the right (for example "Lined (14)"). Chips for Length use the chip style. Options with 0 matches are shown in taupe with count (0), `aria-disabled`, not selectable. Within a facet choices are OR; across facets they are AND.
- **Honest counts:** a SKU missing coverage data is left out of that facet's counts, so counts never overstate (STR §3).
- **Sort** on phone lives at the top of this sheet as a facet "Sort" (Newest, Price: low to high, Price: high to low); on desktop it is a separate small menu from the "Sort" button. No "Best selling" (it implies popularity data we do not show).
- **Pinned footer** (ivory, 1px `line` top, 80px): left text button "Clear" (disabled when nothing is chosen, taupe); right primary button "Show {{N}} pieces". The count updates live within 300ms of a change (debounced), with `aria-live="polite"`. If N is 0 the button reads "No pieces match" and is disabled, and the sheet shows `body-s`: "Try removing one of your choices."

**Sheet states:** loading counts = the button shows "Show pieces" with no number for up to 1 second, then the number; error counting = button "Show pieces" still works and applies the filter; closing with Esc, the Close button, the scrim or the phone back gesture keeps the pending choices (nothing is lost). Filters are written to the URL so a link can be shared and back works.

#### Section 3. Grid (C5, C6; P19, P20, P27)

- Cards as in 3.3. Phone 2-up with 8px gutter, tablet 3-up, desktop 4-up with 16px gutter, row gap 48 (phone 32).
- **Loading more:** "Showing 24 of {{N}}" in `label` taupe, a 1px hairline progress bar beneath (width = shown/total), then a secondary button "Load more", which appends and keeps the scroll place and focus on the first new card (STR §3).
- **States:** 
  - loading = 8 skeleton cards;
  - **zero results from filters:** `h3` "No pieces match." `body` "Remove '{{last chosen filter}}'?" with a one-tap text button "Remove" that undoes the last filter, and a "Clear all" link; never a blank page (STR §3);
  - empty category: `body` "No pieces here yet." with a link to All;
  - error: "We couldn't load the pieces." plus "Try again" button and WhatsApp link.

#### Section 4. Closing line (P12)

A hairline, then one centred sentence `body`: "Can't find your length? Ask a stylist." with the text link "Message us on WhatsApp". Message text: "Hi ZAYLORA, I'm looking for {{category}} in a length of ____ in. Can you help?" with the blank removed if the shopper has an active Length filter (then it fills in that value). No editorial bands (STR §3).

**Cut:** sub-category tiles, Worn/Flat and density toggles, quick add (P28), wishlist hearts in v1, mid-grid bands (STR §3).

---

### 3.5 Search (overlay)

The header search button opens a **full-screen overlay on phone** and a **full-width panel under the header on desktop** (max 70vh, with the scrim below it). It slides or fades per section 2.6. Fixes C12; P3, P5.

**Anatomy**
- **Top row** (phone 56px; desktop 64px): the field fills the row. 16px input text, placeholder "Search pieces, lengths, fabrics" (taupe, weight 400), a visible text label "Search" for screen readers (`aria-label`), a clear mark when there is text, and a "Close" text button at the right (44px). `role="combobox"`, focus goes to the field on open (on phones this raises the keyboard).
- **Before typing** (P5): `label` taupe "Popular searches" then chips (44px, 1px taupe border): **Purdah, 52 to 58 in; Full sleeve sets; Lined and opaque; Matching hijabs; Chikankari.** A chip fills the field and runs the search. A chip appears only if the term returns at least one result in the live catalogue. Below it: "Shop by piece" with text links (Sets, Purdah, Hijabs, Overlayers, Occasion; one per 48px row) and then, if there are at least 2 new pieces, two product thumbnails (4:5, card image 1) labelled "New in".
- **While typing** (from 2 characters, 200ms debounce, typo tolerant): up to **6 result rows** (56px wide 4:5 thumbnail, name `ui`, price and coverage line `body-s` taupe), then a link "See all {{N}} results" (opens Collection-style results page at `/search?q=`). A "Pieces" group first; then, if matched, one "Help" row, for example "Size and length guide". Matched text is **not** highlighted with colour (underline 1px only).
- **Keyboard:** up and down move through rows (`aria-activedescendant`), Enter opens the row or runs the search, Esc closes and returns focus to the search button; the overlay traps focus; the page behind does not scroll.
- **Recent searches:** none in v1 (privacy, and no evidence it helps).

**States**
- **Loading:** after 300ms with no result show three skeleton rows (56px thumbnail block, two text lines); under 300ms show nothing, to avoid flicker.
- **Empty (no results):** `h3` "Nothing found for '{{query}}'." `body` "Try a shorter word, or browse by piece." then the "Shop by piece" links, then a secondary button "Ask a stylist on WhatsApp". WhatsApp message: "Hi ZAYLORA, I'm looking for '{{query}}'. Can you help?" If CF-04 is not confirmed the WhatsApp button is hidden and a "Contact" link shows instead.
- **Error:** `body` "Search isn't working right now." with button "Try again" and the "Shop by piece" links, so the shopper is never stuck.
- **Offline:** same as error, with "You appear to be offline."
- **Focus and a11y:** the result count is announced ("6 results") through `aria-live="polite"`.

---

### 3.6 Product page (with fit sheet)

Three sections (STR §4): Buy, Wear it with, Footer. Page title `<title>`: "{{name}} | ZAYLORA".

#### Section 1. Buy (C3, C5, C6, C13; P27 to P36, P39)

**Layout.** *Desktop (1024+):* images stacked in the left 7 columns (no side thumbnails, no carousel); the text column fills the right 5 columns with 48px left padding, sticky at `top: 88px` (64 header + 24), and scrolls internally only if taller than the viewport. *Phone:* swipe gallery full-bleed at 4:5 (CSS scroll-snap), then the buy column with 20px margins. *Tablet:* phone layout, 8 columns.

**Buy column, in this order** (STR §4 items 1 to 9):

1. **Gallery** (P27, P29, P39). Images in order: full-length front (4:5), fabric detail (1:1), back or three-quarter (4:5); an optional fourth (cuff or hem, 1:1). Phone counter under the image, right aligned, `label` taupe: "1 / 3" (no dots, no diamonds, no arrows). Tap or click opens a full-screen viewer with pinch and double-tap zoom, a visible "Close" button and `Esc`. If the fabric or back image is missing, the gallery simply has fewer images; image 1 is required (a piece without it is not listed, PHO §6).
2. **Name and price.** `h1` name; price in `price` (CG 500) with a `label` taupe "Inclusive of taxes" right after it on the same baseline (P35; wording only after CF-13).
3. **Coverage sentence** (`body`, taupe): "{{fabric}}, {{lining}}, {{sheerness}}, {{length}} in", for example "Chanderi cotton, lined, opaque, 54 in". This is one line the shopper can read without opening anything.
4. **Colour.** `label` taupe "Colour: {{name}}", then square swatches (32px visible, 44px hit, 1px taupe border; current = 2px espresso outline, 2px offset); each swatch links to that colour's page. An unavailable colour is shown with a hairline diagonal and the text "Sold out" in its tooltip and in its accessible name.
5. **Size and length control.** A row button, 56px, full width, 1px taupe border, `ui`: left "Size and length", right either "Choose" (before selection) or "M · 54 in · Change" (after). It opens the **fit sheet** (3.6.1).
6. **Primary button** (P33; 48px, full width in the column). States:
   - Before both size and length are chosen: label **"Choose size and length"**; it is enabled and opens the fit sheet.
   - After: **"Add to bag"**.
   - Pressed: label "Adding" for up to 800ms, then the bag drawer opens (P37) and the label returns.
   - Failed: `body-s` error under the button "We couldn't add this to your bag. Try again."
   - Chosen combination sold out: the sheet disables it; if the whole piece is sold out the button reads **"Notify me on WhatsApp"** and opens the message in 3.6.2.
   - Never a stock count or "only N left" (BR, P33).
7. **Delivery line** for the selected region (`body-s`, 1 to 2 lines, P34; no pincode field in v1):
   - India: "Delivered across India in {{dispatch_days}}. Cash on delivery available. Exchange within {{n}} days." Until CF-03 and CF-02 are confirmed: "Delivered across India. Cash on delivery available. Easy exchanges." (the days and the day-count are removed, not guessed).
   - Gulf: "Delivery to the Gulf: details at checkout." After CF-01: the confirmed countries and time; **no COD wording** unless CF-01 says so.
8. **Coverage facts**, always visible, never in an accordion (P31, P36; STR §5). A five-row list, each row 48px with a 1px `line` divider; label `card-meta` taupe (left, 40%), value `body` espresso (right):
   - Sleeve: "{{sleeve}}" (for example "Full sleeve, to the wrist")
   - Length: "{{length}} in"
   - Lining: "{{Lined or Unlined}}"
   - Sheerness: "{{Opaque or Slightly sheer}} in daylight"
   - Made for heat: "{{fabric_heat_note}}" (for example "Light, breathable cotton")
   Section label (`h3`): "Coverage". Rows with no data are omitted rather than showing a dash; if fewer than 3 rows have data, the piece is not published.
9. **Two accordions**, closed by default (P36): **"Fabric and care"** (fabric, composition, care steps from CF-09) and **"Delivery and exchanges"** (the confirmed terms from CF-01, CF-02, CF-03; any unconfirmed part is omitted). Row 56px, `ui` weight 600, a plus and minus drawn as 1.5px lines; `aria-expanded`; open with `base` height animation; reduced motion = instant.

**Phone sticky bar** (STR §4): one bar, 64px plus the safe-area inset, ivory, 1px `line` top edge, holding the same primary button at full width with 16px padding. It appears (fade, `base`) only once the main button has scrolled out of view, mirrors the same label and states, carries no promo text, and hides while any sheet is open. Desktop has no sticky bar (the column is already sticky).

**Whole-page states**
- **Loading:** gallery skeleton (4:5 block on phone; two 4:5 blocks on desktop), then text-line skeletons for name, price, the coverage sentence and the button.
- **Not found or removed:** `h1` "We couldn't find this piece." `body` "It may have sold out or moved." Links: "Shop all pieces" and "Ask a stylist on WhatsApp".
- **Error loading:** "We couldn't load this piece." with "Try again".
- **Entire piece sold out:** the button is "Notify me on WhatsApp"; the delivery line is replaced by "Currently sold out." in `body-s`.

#### 3.6.1 Fit sheet (the signature interaction; DIR §4, P30)

**Container.** Phone: bottom sheet up to 90vh; tablet and desktop: right drawer, 400px, full height. 1px `line` edge, square corners, scrim 40% espresso. Title bar (champagne, 56px): `h3` "Size and length", right "Close" (44px). Pinned footer 120px (see below). Focus trap, Esc closes, focus returns to the "Size and length" row.

**Content order, by category** (STR §4 item 5):

| Block | Sets and Overlayers | Purdah | Hijabs | Occasion |
|---|---|---|---|---|
| A. Size chips | Yes | Yes | No | Yes |
| B. Length ruler | No | **Yes** | No | No (chips if the product has lengths) |
| C. Garment measurements table | Yes | Yes | Hijab dimensions only | Yes |
| D. Model line | Yes | Yes | No | Yes |
| E. Height (optional) | Yes | Yes | No | Yes |

**A. Size chips.** `label` taupe "Size". Chips 48 x 56px minimum, 8px gap, wrapping, 1px taupe border, `ui`; selected = espresso fill, ivory text; sold out = taupe text with a 1px strike line and the accessible name "{{size}}, sold out". Sizes come from the data (CF-07).
**B. Length ruler (Purdah, 52 to 58 in).** `label` taupe "Length". The ruler is a horizontal scale across the sheet width (about 352px at 400px sheet):
- Base: a 1px taupe line. One tick per inch from 52 to 58 (58px apart at 352px, so each hit area is over 44px). Even inches (52, 54, 56, 58) have a 16px tall tick and a CG 20px numeral under it; odd inches have an 8px tick.
- **Available lengths** (those that exist for this colour and size) get an 8px diamond in antique gold above the tick **and** an espresso numeral; unavailable lengths have a taupe numeral and no diamond. Diamond is decorative only, so the numeral carries the meaning (contrast, section 2.4).
- **Selected length** is shown large above the ruler in CG 40/44, "54 in"; the ruler handle (a 2px espresso tick, 24px tall) sits on it and the diamond fills. Select by tapping a tick, dragging the handle, or keyboard: the ruler is `role="slider"`, arrows move between **available** lengths only, `aria-valuetext="54 inches"`. The handle snaps in `snap` 160ms (reduced motion: instant).
- **Model marker:** a small 1px taupe tick and `label` taupe text "Model wears 56 in" under the matching tick, from `{{model_length_worn}}` (CF-08).
- Range is built from the data; if a piece has only one length, show it as a single statement "Length: 54 in" and no ruler.
**C. Measurements.** `h3`-less 3-column table (label `label` taupe, value `body-s`), 40px rows, 1px `line` dividers: for Sets, bust, waist, hip, kurta length, sleeve length, trouser length; for Purdah, bust, shoulder, sleeve, length; for Hijabs, length by width in inches measured by the team. All values come from CF-07; a row with no data is omitted; if the table would be empty it is not shown.
**D. Model line:** `body-s` taupe "Model is {{model_height_cm}} cm and wears {{size}}, {{length}} in." (CF-08). Omit unknown parts; if all unknown, omit the line.
**E. Height (optional):** label "Your height (optional)", numeric input 16px with a unit toggle "cm | ft in". Used only to fill the WhatsApp message; it is not stored on a server and not used to recommend a size (no recommendation data exists; do not guess). Kept in session storage on the device.
**F. Coverage recap (one line, `body-s` taupe):** same sentence as the page, so a shopper in the sheet can confirm "Full sleeve, lined, opaque".

**Pinned footer**
- Primary button, 48px, full width. Label by state: **"Choose a size"** (no size), **"Choose a length"** (Purdah, no length), **"Confirm size M and 54 in"** (both chosen; for Sets "Confirm size M"). Tapping the disabled-state label scrolls to and focuses the missing block, with an inline message "Please choose a size." in `body-s`. Confirm closes the sheet, writes the summary into the page row ("M · 54 in · Change"), and flips the page button to "Add to bag".
- Secondary button, 48px, full width, 8px below: **"Ask a stylist about this fit"** opens WhatsApp with the text in 3.6.2. Hidden if CF-04 is not confirmed.

#### 3.6.2 WhatsApp pre-filled messages (text updates live as the shopper chooses)

Template, English, plain text, URL-encoded in `https://wa.me/{{whatsapp_number}}?text=...`. Missing parts are left out, never shown as blanks. The shopper can edit before sending; nothing is sent automatically.

- **Fit question** (fit sheet):
  `Hi ZAYLORA, I'm looking at {{product_name}} in {{colour}}. I am {{height}}, thinking size {{size}}, length {{length}} in. Could you help me check the fit? {{page_url}}`
  - Example with everything chosen: "Hi ZAYLORA, I'm looking at {{product_name}} in Sand. I am 160 cm, thinking size M, length 54 in. Could you help me check the fit? https://..."
  - Only size chosen: "...I am 160 cm, thinking size M. Could you help me check the fit? ..."
  - Nothing chosen: "Hi ZAYLORA, I'm looking at {{product_name}} in {{colour}} and need help choosing my size and length. {{page_url}}"
- **Notify** (sold-out combination or piece): `Hi ZAYLORA, please let me know when {{product_name}} in {{colour}}, size {{size}}, length {{length}} in is available again. {{page_url}}`
- **Hijab question:** `Hi ZAYLORA, I'm looking at {{product_name}} in {{colour}} and would like to know the size and how it matches with {{matched_piece}}. {{page_url}}`
- Phone numbers, hours and response time: CF-04. If the number is missing, WhatsApp buttons are hidden and a "Contact" link shows instead.

#### Section 2. Wear it with (P32)

`h2`: "Wear it with". One row, up to **3** cards (the matched hijab first, then an underlayer or slip), using the standard card; phone = horizontal scroll with the next card peeking and 8px gutter; desktop = one row of 3 in the 12-column grid starting at column 1, each 4 columns. If there are none, the section is hidden. It is the only recommendation row; no "You may also like" or "Recently viewed" (STR §4).

#### Section 3. Footer: see 3.2.

**PDP cut list:** reviews, ratings, scarcity, recommendation rows beyond one, hotspots, video (P40), size quiz, pincode checker.

---

### 3.7 Size and length guide (target of the "Find your size and length" links)

Simple page, same header and footer, 12-column on desktop (text 7 columns, centred) and a single column on phone. Fixes C3; P30, P38.
- `h1`: "Size and length"
- Intro (`body`): "Choose your size by measuring one garment you already wear, and your length by your height. Not sure? A stylist will help."
- Tabs (same tab spec): Sets, Purdah, Overlayers, Hijabs. Each tab shows a size table (CF-07) in the table style above; for Purdah also the 52 to 58 in ruler, **interactive but read-only** (tap a length to see "{{range of heights}}"; the height ranges appear only if the owner provides them in CF-07, otherwise the ruler only explains the numbers).
- "How to measure": 3 numbered steps in `body` with one hairline between each ("1. Lay a garment you like flat." etc. ; final wording after CF-07).
- Closing line: "Still not sure?" with the WhatsApp button, message "Hi ZAYLORA, I need help with my size and length."
- States: loading = skeleton table; missing data for a tab = the tab is hidden; page never shows a half-empty table.

---

## 4. Cross-page behaviour notes

- **Phase 0 (ship before the redesign, DIR §3):** hide placeholders and `[CONFIRM]` text, rewrite the hero line, show the logo on phone, raise the type floor to 12px and remove weight 300 (C1, C4, C9).
- **Launch gate:** the redesign launches only after one consistent product shoot (DIR §5, PHO §6). Until then product cards use plain phone photos of real pieces by one window against one wall; a piece with no real photograph is not listed.
- **Test with 5 to 8 target users before building:** fit sheet and ruler (fallback: inline size and length chips plus a WhatsApp link, same page order), the filter vocabulary, the hero and chips in 10 seconds, the trust steps (DIR §6, STR §7).
- **Accessibility floor:** semantic landmarks, one `h1` per page, visible focus, 44px targets, text 4.5:1 or better, control edges 3:1 or better, reduced-motion support, alt text on every non-decorative image, live regions for counts and results.

---

## 5. [CONFIRM] list (never shown in the UI; see fallbacks in the pages)

| Id | Fact to confirm | Where it is used | Fallback until confirmed |
|---|---|---|---|
| CF-01 | Gulf: countries shipped to, currency (AED or SAR or INR), delivery times, duties, whether COD is offered | Service line, region switch, PDP delivery line, footer | "Delivery to the Gulf: details at checkout." No COD wording for the Gulf; INR only |
| CF-02 | India COD limits; exchange window (7 days?) and whether pickup is free; free-shipping threshold (the current site says Rs 2,999; unverified) | Service line, order steps, PDP, accordion | "Cash on delivery across India. Easy exchanges."; no day count, no threshold |
| CF-03 | Dispatch and delivery time in India | PDP delivery line | "Delivered across India." |
| CF-04 | WhatsApp number, staffed hours, response time | Header Help, stylist block, fit sheet, search empty state, footer | WhatsApp buttons hidden and a "Contact" link shows; no hours or response time |
| CF-05 | Artisan partner, city and technique per craft claim | Homepage craft band, footer "Craft" link | Craft band hidden; no "Craft" link |
| CF-06 | Accepted payment methods | Footer payment row | Row not rendered |
| CF-07 | Size charts and garment measurements per category; hijab dimensions; height ranges per purdah length (optional) | Fit sheet, size guide, size facet | Size chips only, no measurement table; no height guidance |
| CF-08 | Model height and the size and length worn, per photo | Fit sheet model line and ruler marker | Model line and marker hidden |
| CF-09 | Fabric composition and care steps per product | PDP accordion | Row omitted |
| CF-10 | Stock-photo licence terms at the time of selection (Unsplash and Pexels); no model release or endorsement allowed | All TEMP images | Do not use the image |
| CF-11 | Newsletter provider, consent wording, unsubscribe link | Footer newsletter | Newsletter field hidden |
| CF-12 | Whether the "Quiet Edit" collection name and URL stay | Hero button | Button reads "Shop new pieces" |
| CF-13 | Whether prices include taxes | PDP "Inclusive of taxes" | Line hidden |
| CF-14 | Sheerness vocabulary and facet values that match the data ("Opaque", "Slightly sheer", "Sheer") | Filter, coverage facts | Show only "Opaque" if that is the only value in the data |
| CF-15 | Hijab colour-match claim ("Colour-matched, same dye lot") | Hijab match section | Say only "Colour-matched hijabs, chosen to sit with each set" (no dye-lot claim) |

Product data required for every piece before it can be published: sleeve, length in inches, lining, sheerness, fabric, colour with `swatch_hex`, sizes and lengths available, `new` start date, model height and size and length worn per photo (CF-08).

---

## 6. Image slots

Rules applied (PHO §2.6, §4.30): **TEMP stock is limited to 16 images site-wide, at most 5 showing people, at most 3 on the homepage, one per section.** Product cards, PDP, search thumbnails and the matched hijab set use **real ZAYLORA photographs only** (owner shoot, or plain phone shots by one window until the shoot). On these four pages TEMP stock is used in **at most 2 slots** (homepage hero, craft band), leaving 14 of the 16 for other pages in Part 2. If no image passes the PHO §4 checklist, follow the fallback ladder PHO §6 (a still-life, hands only, a type-only tile, or hide the section). Never use a person on a slot that fails the modest-garment gates.

`category` values: `owner-product` (real ZAYLORA piece, owner or phone shot), `owner-model` (real piece on a model), `TEMP-still-life` (stock texture or garment-free scene), `TEMP-people` (stock person; counts to the 5), `TEMP-hands` (stock hands and fabric), `UI-fill` (flat colour in CSS, no photo). `priority`: `P0` blocks launch, `P1` needed at launch, `P2` optional, hide if missing.

```csv
page,slot,ratio,must_show,category,priority
home,hero-phone,4:5 (max 56vh),"One clean scene in window light on plaster or linen; clear text zone in lower or left third; ivory grade; no text or logos; if a person: modest and passes all gates (face half-turned)",TEMP-still-life,P1
home,hero-desktop,7:6 (crop of the 4:5 master; max 1.5x),"Same scene as hero-phone; master at least 2400px long side; subject stays in the left 60% so the crop is safe",TEMP-still-life,P1
home,grid-card-primary (8 per tab; 6 tabs; New overlaps),4:5,"Full length head to toe; hem and cuffs uncropped; garment about 70% of frame; champagne sweep; one soft key light",owner-model,P0
home,grid-card-fabric-detail (one per card),4:5,"Fabric macro in the same light: weave, stitch or cuff; shows how opaque the fabric is",owner-product,P1
home,hijab-match-set (photo of the set on a model),4:5,"A real ZAYLORA set with its matched hijab; full drape visible; same sweep and grade",owner-model,P0
home,hijab-match-pair (x4 colourways; only if all 4 exist),4:5,"Same set in four colours with the matched hijab; identical framing so the swap does not jump",owner-model,P1
home,hijab-swatch (x4),32px square,"Flat colour from swatch_hex matching the photo; no photograph",UI-fill,P1
home,craft-band (hidden until CF-05),4:5,"Hands; needle and fabric only; real chikankari or Chanderi or block print (never lace); correctly named",TEMP-hands,P2
collection,card-primary (24 per page),4:5,"Full length head to toe; hem and cuffs uncropped; garment about 70% of frame; champagne sweep",owner-model,P0
collection,card-fabric-detail (one per card; optional per card),4:5,"Fabric macro at the same light angle; card does not swap if missing",owner-product,P1
collection,title-row,none,"No image on the title row (type only)",UI-fill,P2
search,suggest-thumbnail (x2 New in),4:5 (56px wide),"Reuse card-primary of two new pieces",owner-model,P1
search,result-row-thumbnail (x6),4:5 (56px wide),"Reuse card-primary; garment still readable at 56px",owner-model,P1
pdp,gallery-1-front,4:5,"Full length front; head to feet; hem cuffs and hijab drape visible; model height and size and length worn recorded",owner-model,P0
pdp,gallery-2-fabric-detail,1:1,"Fabric macro: weave, chikankari stitch or hem; shows opacity",owner-product,P0
pdp,gallery-3-back-or-three-quarter,4:5,"Back or three-quarter full length; sleeve and hem visible",owner-model,P0
pdp,gallery-4-cuff-or-hem-detail (optional),1:1,"Cuff or hem close-up showing finish and lining",owner-product,P2
pdp,colour-variant-sets (one set of gallery 1 to 3 per colour),4:5 and 1:1,"Each colour has its own full-length front and fabric detail; swatch colour matches",owner-model,P0
pdp,wear-it-with (x3),4:5,"Matched hijab first (shoulders-up or full drape on a model, or folded flat); then underlayer or slip; same sweep and grade",owner-model,P1
pdp,fit-sheet,none,"No photograph in the fit sheet; the ruler is UI and the length is measured off camera",UI-fill,P1
size-guide,tabs,none,"No photograph; tables and the read-only ruler only",UI-fill,P2
```

Notes on the slots:
- The 8 homepage cards per tab are references to the same product images used on Collection and PDP, so a real owner photo of each piece is shot once and reused (one shoot, one grade).
- The `hijab-swatch` slot is CSS, not an image, so it never counts toward the TEMP cap or the people cap.
- Search thumbnails reuse card photos, so no new image is created.
- Total TEMP images on these pages: **2 of 16**, **0 or 1 showing a person** (only if a model frame passes every gate), well inside the homepage cap of 3 and one per section.


---

# ZAYLORA redesign spec, Part 2

Covers: bag, checkout, confirmation, account, The Atelier, Journal, Help, 404 (A); component list (B); before and after for all 15 critique problems (C); [CONFIRM] register (D); image slots (E).

Part 1 (see Tokens, Part 1) owns colour, type, spacing and motion tokens, the principles, and the homepage, collection, search and product pages. This part uses token names only and never restates values. Where a value is quoted here it is a floor taken from the council: type minimum 12px, no weight 300, body 15 to 16px, gold text only at 16px or larger, antique gold on diamonds only (council-direction §2 and §5; critique #9).

Sources are cited as P# (pattern-library), C# (critique problem), D§ (council-direction), S§ (council-structure), Ph§ (council-photo).

---

## 0. Rules used on every page below

1. **Breakpoints.** Phone is designed at 390px, desktop at 1440px. Gutter and grid come from Tokens, Part 1.
2. **Shell.** Every page has the service line, the header with the full Arabic-script logo lockup (never redrawn, never dropped, C4), and the espresso footer from Part 1. Pages below describe only what sits between them.
3. **Gate notation.** `gate:C07` means the line or element renders only when register item C07 (section D) is confirmed. Until then it is hidden, not stubbed. No `[CONFIRM]` text ever appears in the UI (D§5, C1, C7). Gate notation is for the build team, not copy.
4. **No fake proof.** No reviews, ratings, star counts, "N people viewing", stock counts, countdowns or discount badges (D§2, P4 anti-patterns).
5. **No floating WhatsApp bubble.** WhatsApp is a fixed row or button inside the content (P12, D§2).
6. **No modal over the first view.** Region, consent and newsletter never open as modals. Consent is a small bottom bar (P6, anti-patterns).
7. **Targets.** Every tap target is at least 44px on phone. Whole card or row is the link.
8. **Errors.** Never colour alone. Each error is a sentence beginning "Please", placed under the field, plus a left rule on the field using the error treatment in Tokens, Part 1. Focus moves to the first error on submit.
9. **Forms.** Labels sit above fields, always visible, 14px or larger, weight 400 to 500. Placeholder text is never the only label. Fields are 48px tall with a 1px line border and square corners.
10. **Region.** Region (India, UAE and other Gulf countries) is chosen from the footer or menu chip, remembered silently, and read by bag, checkout and delivery lines (P6, C13). Gulf copy shows only gate-cleared facts.

---

## A. Pages

### A1. Bag drawer

**Pattern basis:** P3 (drawer, not page load), P37 (threshold line, empty state, added state), P34 (delivery line), P38 (exchange reminder), P6 (region).

**Where it opens:** from the bag icon in the header, and automatically for 4 seconds after "Add to bag" on the product page (the added state, see below). It is not a separate page. Direct URL `/bag` opens the same drawer over the last page, or over the homepage on a cold visit.

**Desktop.** Right-side sheet, 440px wide, full height, ivory, 1px hairline on the left edge, no shadow. The page behind dims to a flat 40% espresso overlay (flat colour, no blur). Closing: close text button top right, Esc, click on the overlay.

**Phone.** Bottom sheet, up to 88vh, hairline top edge, a 1px 40px-wide grab line. Closing: "Close" text button, swipe down, tap the overlay.

**Sections, in order**

1. **Header row.** "Bag" in Cormorant, "(N pieces)" beside it in 14px taupe, "Close" at right.
2. **Threshold line** (only when a free-delivery threshold is confirmed, `gate:C03`). One text line in taupe, no bar: "Add Rs. 800 more for free delivery." Once met: "Delivery is free on this order." Region aware: hidden for regions without a confirmed threshold (P37).
3. **Line items.** One row per item: 4:5 product thumbnail 72px wide (real ZAYLORA photo only, Ph§2.6), name, then the coverage line in 13px taupe, then colour swatch plus name, then "Size M, length 54 in" (length only for purdah), then price. Controls under the row: quantity stepper (square, minus and plus, 44px) and text links "Edit size or length" (re-opens the fit sheet from the product page) and "Move to wishlist" (see A4). "Remove" is a text link at far right. Removing shows an inline "Removed. Undo" line for 6 seconds.
4. **Estimated delivery line** (region aware). India: "Delivery to your pincode is checked at checkout." (There is no pincode field in the drawer, S§5 ruling.) Gulf: "Delivery to UAE: details at checkout." until `gate:C10` is cleared, then the confirmed time.
5. **Subtotal.** "Subtotal" and amount in the selected currency (Rs. or AED). Under it, 12px taupe: "Inclusive of taxes. Delivery calculated at checkout." (P35). Do not show a tax split in the drawer.
6. **Reassurance lines** (P37, P38), two lines, 13px taupe, each shown only if its gate is cleared: "Cash on delivery available at checkout" (`gate:C01`, India only unless `gate:C09`); "Exchange within 7 days" (`gate:C02`).
7. **Primary button.** Full width square espresso button "Checkout". Under it a text link "Continue shopping".
8. **Stylist row.** "Not sure of size or length? Ask our stylist on WhatsApp" (P12). Pre-fills the bag contents. Shows staffed hours only (`gate:C06`).

**States**

| State | What the shopper sees |
|---|---|
| Empty | "Your bag is empty." Two text links, "Shop new arrivals" and "Shop by coverage", and the WhatsApp row. No illustration (P37). |
| Added | After "Add to bag", the drawer opens with the new row highlighted by a 1px deep gold left rule for 2 seconds, and the line "Added to your bag." at top. Checkout button gains focus. On phone the sheet opens at 60vh. |
| Item sold out since adding | Row is dimmed to taupe, text "No longer available in this size." and links "Choose another size" and "Remove". Checkout is disabled until resolved. |
| Price or stock changed | One line at top: "Some items changed since you added them. Please review." |
| Loading (quantity change) | Row shows "Updating..." in taupe, subtotal holds its last value. No spinner animation beyond a 1px moving hairline under the header row. |
| Error | "We couldn't update your bag. Please try again." with a "Try again" link. |
| Region mismatch | If the region switches while the bag is full: "Prices are now shown in AED. Your bag has been updated." Items unavailable in that region are listed and held, not deleted. |

**Interactions.** Focus is trapped inside the drawer; Esc closes; focus returns to the bag icon. Opening and closing is a 200ms slide (motion tokens in Part 1), reduced to a fade under reduced-motion. Scrolling the line items scrolls only the middle; the header row, subtotal and button are pinned.

---

### A2. Checkout

**Pattern basis:** P3 and P37 (calm, reassuring), P34 (delivery), P6 (region), P12 (human help). The India flow (OTP, pincode, UPI, COD, GSTIN, WhatsApp) is a requirement from the owner and was not tested in the pattern library (caveat 4 in the pattern notes). It is the standard Indian pattern, so no unverified feature is promoted as a differentiator.

**Layout, desktop.** Two columns inside the page grid: 7 columns left (steps), 5 columns right (order summary, sticky). Header is reduced to the logo lockup centred, "Back to bag" at left and "Need help? Chat on WhatsApp" at right. No main navigation, no footer columns (only a thin footer with Help, Shipping and returns, Privacy).

**Layout, phone.** One column. Order summary is a collapsed row at the top ("Order summary, Rs. 8,450" with a chevron) that expands in place. Steps stack as an accordion: a completed step collapses to a one-line summary with "Edit". Button is full width and sticks to the bottom once the form is valid.

**Progress.** Four steps shown as text with small gold diamonds between them (not after the last): Contact, Delivery, Payment, Review. The current step is espresso weight 500; others taupe. Never numbered circles.

#### Step 1. Contact (India)

- **Heading:** "Your mobile number"
- **Helper:** "We'll send a 6-digit code to confirm it. Your order updates come here too."
- **Fields:** Country code +91 (fixed text, not a dropdown, in India region), mobile number (10 digits, numeric keypad, auto-advance).
- **Button:** "Send code".
- **OTP state:** field changes to a single 6-digit input with `autocomplete="one-time-code"` so Android and iOS offer the SMS code. Copy: "Enter the code sent to +91 98XXXXXX10." Link "Change number". "Resend code" is disabled with a 30 second countdown shown as text ("Resend in 24s").
- **Errors:** wrong code, "Please check the code and try again."; 5 wrong attempts, "Too many tries. Please wait 10 minutes or chat with us on WhatsApp."; invalid number, "Please enter a 10-digit mobile number."
- **Returning customers:** after OTP, saved addresses appear in step 2. A new customer continues as a guest; their mobile number becomes their account (explained once in step 4 and on confirmation, see A3).
- **Email:** optional here, labelled "Email (optional, for your receipt)". Mobile alone is enough to order.
- **WhatsApp updates:** an unticked checkbox: "Send my order updates on WhatsApp too" (`gate:C05`). Never pre-ticked. Helper: "Dispatch and delivery messages only. No offers unless you ask."

#### Step 1. Contact (Gulf)

- Country code selector (+971 default for UAE, +966, +965, +974, +973, +968 for the Gulf countries confirmed in `gate:C08`), mobile number, same OTP pattern. SMS coverage per country is confirmed in `gate:C08` before any country is listed.
- Email is required for the Gulf region only if the confirmed courier needs it (`gate:C10`); otherwise optional.
- WhatsApp updates checkbox is identical.

#### Step 2. Delivery

**India**
- **Heading:** "Where should we deliver?"
- **Fields, in order:** Full name; Pincode (6 digits, numeric keypad); City and State (auto-filled from pincode, editable); House, flat or building; Road, area or landmark; Address type as two square chips, "Home" and "Work".
- **Pincode behaviour.** At 6 digits, look up City and State and fill them with a 1px gold-diamond tick beside the field. Show serviceability immediately under the field: "We deliver to this pincode." or "We don't deliver to this pincode yet. Chat with us and we'll look for an option." If the lookup fails, the fields unlock for manual entry and a line reads "We couldn't look this up. Please type your city and state."
- **COD and pincode.** If COD is not available at this pincode, step 3 shows COD as unavailable with the reason (see Step 3).
- **Saved addresses** (returning shopper) appear as selectable rows above the form; "Add a new address" opens the form.
- **Optional GSTIN.** A collapsed text row, "Need a business invoice? Add GSTIN" (`gate:C04`). Expands to: GSTIN (15 characters, auto-capitalised, format check), Registered business name. Valid-format hint: "Please check the GSTIN. It has 15 characters." We never claim to verify it with the government. Value carries to the invoice.
- **Delivery method:** a single read-only row: "Standard delivery, 3 to 6 working days" using the confirmed time only (`gate:C10`). If not confirmed: "Delivery time shown after you place the order." No choice list in v1.

**Gulf**
- **Fields, in order:** Full name; Country (preselected by region, switching it triggers the region change message, A1); Emirate or city (dropdown of the confirmed list); Area or district; Street and building; Apartment or villa; Delivery notes (optional, 140 characters); Postcode shown only if the courier requires it (`gate:C10`). No pincode lookup.
- **Duties.** Shows exactly one line, from `gate:C11`: either "Duties and taxes are included." or "Duties may be collected on delivery." Hidden until confirmed.

**Both:** "Continue to payment" button, square espresso, full width on phone.

#### Step 3. Payment

**Heading:** "How would you like to pay?" Options appear as full-width rows (radio, label, one-line note). A selected row gets a 1px espresso border; unselected rows a 1px line border. No logos from third parties unless licensed; payment method names are text.

**India, in this order:**

1. **UPI.** Note: "Pay with any UPI app." Selecting reveals, on phone, buttons for installed UPI apps via intent ("Pay with UPI app") and a "Enter UPI ID" field (format `name@bank`; error "Please enter a valid UPI ID."); on desktop, a UPI ID field and "Show QR code" (QR for scanning from a phone). A 5 minute payment window is shown as text ("Complete payment within 5:00"), then the order is held, not lost.
2. **Cards, netbanking, wallets** (`gate:C12`: which methods the payment partner supports). One row each only for confirmed methods; card form fields are hosted by the payment partner, never styled-in-page.
3. **Cash on delivery** (`gate:C01`). Note: "Pay when your order arrives." If the order is above the COD limit or the pincode is not served for COD (`gate:C01`): row is disabled with the reason, "Cash on delivery isn't available for this pincode." or "Cash on delivery is available up to Rs. X." If a COD fee exists (`gate:C01`), it is shown on this row before selection and in the summary after, never hidden. Selecting COD adds one line: "We may message you to confirm your order before dispatch." (`gate:C13`, only if the process exists).

**Gulf, in this order:** card (and wallets that are confirmed, `gate:C12`), then Cash on delivery only if `gate:C09` is cleared for that country; otherwise the COD row does not appear at all. Prices and totals show in AED (or the confirmed local currency).

**Errors and states:** payment declined, "Your payment didn't go through. You haven't been charged. Please try another method." (only shown when the partner confirms no charge); timeout, "We're still waiting for your bank. Please don't pay again, we'll update this page."; partner unavailable, "Online payment is unavailable right now. You can try again in a few minutes or chat with us on WhatsApp." A failed online payment never empties the bag.

**Billing address:** "Same as delivery address" ticked by default. GSTIN invoices use the GSTIN business name.

#### Step 4. Review and place

- **Content:** items with thumbnail, coverage line, size and length; delivery address; payment method; the summary below; the optional "WhatsApp updates" checkbox repeated if not yet answered.
- **Summary lines:** Subtotal, Delivery ("Free" or amount), COD fee (only if applicable), Total in bold at Cormorant size. Under it: "Inclusive of taxes." Totals are never recalculated silently: any change shows "Your total changed to ... Please review."
- **Consent line:** "By placing your order you agree to our Terms and Privacy policy." with both as links. No pre-ticked marketing consent.
- **Button:** "Place order" for COD; "Pay Rs. 8,450" (amount) for online payment. Disabled while processing, label changes to "Placing your order..." and the form is locked to prevent double submit.
- **Reassurance, under the button:** the same two lines as the bag (COD and exchange, each gated), and "Questions? Chat with us on WhatsApp".

#### Checkout states summary

| State | Behaviour |
|---|---|
| Empty bag | Redirects to the bag drawer's empty state. |
| Item unavailable | Banner at top of the step: "Size M in Sand is no longer available." with "Choose another size" and "Remove". Place order disabled. |
| Region changed mid-checkout | Returns to step 2 with the message "We changed your delivery country. Please check your address." |
| Session timeout | After 30 minutes idle, bag and typed fields are kept in the browser; OTP is asked again. |
| Offline | "You appear to be offline. We'll continue when you're back." Nothing is lost. |
| Reduced motion / no JS | Steps render as one long form; pincode lookup falls back to manual entry. |

**Interactions.** Next step opens on button press; keyboard focus moves to the new heading. Edit on a completed step re-opens it without losing later data. Browser back returns to the previous step, not out of checkout. No upsell, no timer, no "only N left" (D§2).

---

### A3. Order confirmation

**Pattern basis:** P37 (reassurance at commitment), P38 (service made visible), P12 (human help).

**Sections, in order (same on phone and desktop; desktop uses two columns after the header block, phone is one column)**

1. **Header block.** Cormorant headline "Thank you. Your order is placed." Under it: "Order ZAY-10482" (real order number; the example number shown here is a format only), "Placed on 29 Nov 2026".
2. **What happens next.** Three plain steps with diamond separators between them:
   1. "We pack your order" with the line "We'll message you on [+91 98XXXXXX10 / WhatsApp if chosen] when it ships."
   2. "It's on its way" with the confirmed delivery estimate (`gate:C10`), otherwise "You'll get your tracking link when it ships."
   3. "Try it. Exchange if needed." with "Exchange within 7 days" (`gate:C02`).
3. **Cash on delivery note** (COD orders only, `gate:C01`): "Please keep Rs. 8,450 ready when your order arrives."
4. **Order summary.** Thumbnails, names, coverage line, size and length, quantity, price; subtotal, delivery, total; payment method; delivery address; GSTIN (if given).
5. **Actions.** "Track your order" (opens A4 order detail), "Download invoice" (`gate:C04`, when invoicing is ready; for GSTIN orders the invoice carries the GSTIN), "Continue shopping" (text link).
6. **Your account note** (new customers only): "Your mobile number is your ZAYLORA account. Sign in with a code any time to see your orders and start exchanges." No password creation.
7. **Stylist row.** "Need to change the size or address? Message us on WhatsApp within [window]" shows only if `gate:C14` (change window) is confirmed; otherwise "Questions about your order? Chat with us on WhatsApp."

**States:** online payment pending, "We're confirming your payment. This usually takes a minute. Please don't pay again." with an auto-refresh; payment failed after redirect, the page becomes the checkout payment step with the bag intact. Confirmation page is reachable again from the order history; it never shows card data. A copy of this page content is emailed if an email was given, and sent as an SMS to the mobile number, plus WhatsApp if opted in.

---

### A4. Account (orders, tracking, exchanges, wishlist)

**Pattern basis:** P3 (panel, not page maze), P38 (exchange in plain steps), P33 (honest stock state), P12 (help). Wishlist: P20 cut hearts from cards in v1 (S§3), so wishlist is saved from the product page and the bag only; this is a small addition to Part 1's product page, listed in B.

**Sign-in.** One screen: "Sign in with your mobile number." Mobile field plus "Send code", same OTP pattern as checkout (A2). Gulf: country code selector. Below: "No password to remember." After sign-in, land on Orders.

**Layout, desktop.** Left column (3 cols) vertical text nav: Orders, Exchanges, Wishlist, Addresses, Details, Sign out. Right (9 cols) content. **Phone:** a horizontally scrolling tab row under the page title; content stacks.

#### Orders

- **List.** Newest first. Each row: order number, date, thumbnails (up to 3), status word, total, and a "View order" link. Status words: Placed, Packed, Dispatched, Out for delivery, Delivered, Exchange requested, Cancelled.
- **Order detail.** Items; address; payment; and **tracking**:
  - A horizontal timeline on desktop, vertical on phone: Placed, Packed, Dispatched, Out for delivery, Delivered. Completed steps use a filled small diamond and a date; the current step a filled diamond with espresso text; future steps a hollow diamond in taupe. Status is also stated in words ("Dispatched on 2 Dec") so meaning never relies on the diamond (accessibility, C9).
  - "Courier: [name]" and "Track on courier site" (opens the courier tracking page in a new tab) when a tracking number exists (`gate:C15`). Before that: "Your tracking link will appear here when your order ships."
  - Delivery problems: "Order delayed? Chat with us on WhatsApp" is shown if the order is past its estimate.
- **Order actions:** "Download invoice" (`gate:C04`), "Start an exchange" (when eligible), "Cancel order" (only before dispatch, `gate:C14`; otherwise hidden and the WhatsApp row appears).
- **Empty:** "You haven't placed an order yet." Links "Shop new arrivals", "Shop by coverage".

#### Exchanges (P38)

Hidden for orders outside the confirmed window (`gate:C02`); the tab remains and explains.

- **Start:** from a delivered order, "Start an exchange". Three plain steps shown at the top: "1. Choose the piece. 2. We collect it. 3. You get the new size or length."
- **Form (one page):** choose items (checkboxes with thumbnails); reason as chips: "Size is too small", "Size is too large", "Length is wrong", "Not as expected", "Other" (free text, 300 characters); preferred size and length (chips, only combinations in stock; a sold-out combination shows "Not available. Ask a stylist on WhatsApp"); pickup address (default: delivery address); optional note.
- **Terms line**, under the button: "Exchange within 7 days of delivery. Pieces must be unworn, with tags." (`gate:C02`, wording confirmed by customer care). Pickup cost line (`gate:C02`): "Pickup is free." or the confirmed charge.
- **Button:** "Request exchange". After submit: "Exchange requested. We'll message you within [time] to confirm pickup." (`gate:C06` for a time the team can keep, otherwise "We'll message you to confirm pickup.")
- **Exchange statuses:** Requested, Pickup scheduled, Picked up, Received, New piece dispatched, Completed, Not approved (with reason, and a WhatsApp link). Each has a date and a one-line explanation.
- **Refunds:** no refund promise in the UI until `gate:C16` is cleared. The copy offers exchange only.

#### Wishlist

- **Content.** A 2-up (phone) / 4-up (desktop) grid using the standard product card (Part 1) with 4:5 real photos, coverage line, price. No hearts on cards in v1; the card shows a text link "Remove" under it.
- **How items get here.** A text control "Save" beside the product name on the product page (toggles to "Saved") and "Move to wishlist" in the bag. A guest's saved list lives on the device and is merged into the account on sign-in, with the line "We saved 3 pieces from this device."
- **Sold-out item:** card shows "Sold out in your size. Notify me on WhatsApp" (P33), never a stock count.
- **Selecting size:** "Choose size and length" opens the fit sheet from the product page, then "Add to bag".
- **Empty:** "Nothing saved yet. Tap Save on any piece to keep it here."

#### Addresses and Details

- **Addresses:** list of saved addresses; add, edit, delete, set default. Same fields as checkout step 2, same pincode behaviour. Deleting asks "Delete this address?" with Delete and Cancel.
- **Details:** name, email, mobile (changing it needs a new OTP), WhatsApp updates on or off, language later. "Delete my account" is a text link which opens a plain explanation and a request via WhatsApp or email (process confirmed in `gate:C17`).

**Account states:** loading (a 1px moving hairline under the title); error ("We couldn't load your orders. Please try again."); signed out (redirect to sign-in with "Please sign in to see your orders"); session length is 30 days on the device (`gate:C17` for legal approval).

---

### A5. The Atelier (with "Book a styling call")

**Pattern basis:** P12 (human styling help), P13 (craft as content, only with confirmed facts), P38 (service made visible), P7 (one image, one quiet call to action). The Atelier is the brand's own page, not a store; the page is short.

**Sections, in order (desktop and phone share the order; desktop uses 7/5 splits where noted)**

1. **Intro.** Cormorant headline "The Atelier". One paragraph (confirmed facts only, `gate:C18` for studio details): "ZAYLORA makes modest clothing for women of every faith: full sleeves, full lengths, opaque fabrics and sizing that includes length. The Atelier is where we answer your questions about all of it." No claim about a physical location unless `gate:C18`. Image: one still-life or hands frame, 16:9 desktop and 4:5 phone (Ph§2.1, Ph§6 fallback ladder).
2. **What we help with.** Four short blocks in a row (desktop) or stacked (phone), diamonds between: "Size and length" (how to choose a purdah length between 52 and 58 in), "Coverage" (sleeve, lining, sheerness, in daylight), "Matching a hijab", "Exchanges". Each links to its Help article.
3. **Book a styling call** (the one primary action, anchor `#book`, also linked from the header Help menu and the product page stylist row).
   - **Heading:** "Book a styling call".
   - **Intro:** "A 20-minute conversation with a ZAYLORA stylist about size, length and what to wear it with." (Duration and format `gate:C19`: call type, length, who answers, free or paid.)
   - **Form fields:** Name; Mobile number (with country code); Where are you? (India or the Gulf country; this sets time zone); Preferred day (next 7 days, text list, not a calendar widget); Preferred time (Morning, Afternoon, Evening, in the chosen time zone); "What would you like help with?" chips (Size and length, Coverage, Matching a hijab, Planning an occasion, Something else); Piece you're asking about (optional, product name or link); Note (optional, 300 characters); WhatsApp consent checkbox (unticked): "Confirm my booking on WhatsApp".
   - **Button:** "Request a call". It is a request, not an instant booking, unless `gate:C19` confirms live scheduling.
   - **After submit:** "Thank you, [name]. We've received your request for Thursday evening. A stylist will message you on WhatsApp to confirm the time." (a time promise only if `gate:C06`). Confirmation also sent by SMS. A "Add to calendar" link only for a confirmed time.
   - **Errors/states:** no slots in the chosen window ("Our stylists aren't available that evening. Please choose another time."); form errors per section 0; offline; spam protection without CAPTCHA puzzles (honeypot and rate limit).
   - **Fallback:** a text link "Prefer to message now? Chat on WhatsApp".
   - If the team cannot staff calls at launch (`gate:C19`), the whole section is replaced by the WhatsApp button with staffed hours, and "Book a styling call" is not shown.
4. **Craft** (hidden until artisan partner, city and technique are confirmed, `gate:C20`). Image 4:5 or 1:1 (hands and fabric only, real technique, Ph§2.1) and one paragraph of confirmed facts. Desktop: image 6 cols, text 5 cols, max 640px tall (C7). No "centuries-old", no "no two alike" unless `gate:C20` backs it.
5. **Exchanges in three steps** (P38): "Message us. We collect it. You exchange the size or length." with a link to Help.
6. **Footer.**

**States:** the page works with only sections 1, 2, 5 and 6 until the gates clear.

---

### A6. Journal

**Pattern basis:** P13 (craft and fabric as content), P7 (calm, one image). The council cut editorial bands, lookbooks and collage until real shoots exist (D§2), so the Journal is plain articles, not a campaign gallery. It is hidden from the nav until it has at least 3 published articles; it launches in the footer only.

**Journal index.**
- **Header:** Cormorant "Journal"; one line: "Guides on fit, fabric and care."
- **Tabs:** All, Fit and sizing, Fabric and care, Craft, Styling.
- **List.** Desktop: 3-up grid. Phone: single column. Each item: 4:5 or 1:1 cover (still-life, hands or fabric only, no stock people on covers, Ph§2.6), a category word in 13px taupe (sentence case, not caps), title in Cormorant, one-line summary, "Read" as the whole-card link, read time, date. No author portraits, no social counts.
- **Empty:** the page is not linked until it has content.
- **Pagination:** "Load more" after 9 articles.

**Article page.** Single column, 680px text measure on desktop. Order: title, summary, date and read time, cover image, body (headings in Cormorant, text 16px Manrope weight 400, line height from Tokens, Part 1), inline images with one-line captions that describe what is shown, a "Pieces mentioned" row of up to 3 product cards (the one allowed shop link), then "Ask our stylist on WhatsApp" row (P12). Craft articles contain only facts cleared by `gate:C20`.

**First articles to write (all can be written from facts the team controls, no craft claims):** "How to choose your purdah length", "What 'opaque' means: how we test fabric in daylight" (`gate:C21`, test method must be real), "Caring for chikankari and Chanderi at home" (`gate:C20`), "Matching a hijab to your set".

**States:** loading skeleton as flat champagne blocks (no shimmer); article not found goes to A8.

---

### A7. Help

**Pattern basis:** P12 (human help), P38 (service), P36 (ordered accordions), P5 (search before typing), P6 (region), C15 (footer lacked help content).

**Sections, in order**

1. **Title and search.** "How can we help?" and a search field with suggestions before typing (P5): "Size and length guide", "Cash on delivery", "Exchanges", "Track my order". Results are Help articles only.
2. **Region line.** "Showing help for India. Change to UAE" (links to the footer region switch). Content that differs by region swaps in place.
3. **Topics, 6 plain links** (2x3 grid on phone, 3x2 on desktop): Size and length; Delivery and payment; Cash on delivery; Exchanges; Care; Your order.
4. **Common questions.** Accordions, closed by default, the first one open (P36). Copy below is real and fact-checked against the council docs; any answer with a gated fact shows only the gate-cleared sentence.
   - **How do I choose my size and length?** "Pick your size, then for purdah pick a length from 52 to 58 in. The size and length sheet on each product page shows the model's height and the length she wears. If you're between lengths, message our stylist on WhatsApp."
   - **Can I see through the fabric?** "Every product page states the sheerness of the fabric in daylight, along with sleeve length, lining and length in inches." (`gate:C21`)
   - **Which sizes match my hijab?** "Hijab dimensions are on each hijab page, measured by our team. You can pair a hijab with a set from the product page."
   - **How do I pay?** India: "You can pay by UPI" plus whatever `gate:C12` confirms, "or pay cash on delivery where it is available" (`gate:C01`). Gulf: only confirmed methods.
   - **Is cash on delivery available?** Only rendered with `gate:C01` for India (and `gate:C09` for any Gulf country). "Yes. Choose cash on delivery at checkout. It is available up to Rs. X [`gate:C01`]. [Fee line if any]."
   - **When will my order arrive?** Confirmed times only (`gate:C10`); otherwise "You'll see the delivery estimate at checkout and in your confirmation."
   - **Do you ship to the Gulf?** Only the gate-cleared sentence (`gate:C08`): "We ship to [countries]. Prices are in AED." otherwise "Details at checkout."
   - **How do exchanges work?** "Message us or start an exchange in your account. We collect the piece, and you get your new size or length." Window and pickup cost from `gate:C02`.
   - **How do I care for my piece?** Links to the care article in the Journal and the care line on each product page.
   - **How do I get an invoice with my GSTIN?** "Add your GSTIN at checkout under 'Need a business invoice?'. The invoice is emailed to you and appears in your account." (`gate:C04`)
5. **Policies.** Plain links: Shipping and returns (named "Shipping and exchanges"), Privacy, Terms. Each page is a plain text page at the 680px measure. Text is supplied and approved by Legal (`gate:C22`).
6. **Talk to a person.** A real button "Chat with our stylist on WhatsApp" (P12), staffed hours shown (`gate:C06`), and "Book a styling call" link to A5. Email as a secondary text link. A phone number only if staffed (`gate:C06`).

**States:** search no result: "We couldn't find that. Try different words or chat with us on WhatsApp."; offline cached articles stay readable.

---

### A8. 404

**Pattern basis:** P5 (search), P12 (human help), no illustration (type-only is brand-safe, Ph§6 step 5).

**Layout (desktop and phone identical order; centred on desktop, left aligned on phone).**
1. Small gold diamond (the one ornament).
2. Cormorant headline: "This page isn't here."
3. One line: "It may have moved, or the link may be wrong."
4. Search field (48px, placeholder "Search the shop").
5. Three links: "Shop new arrivals", "Shop by coverage", "Ask our stylist on WhatsApp".

**Variants.** Sold-out or removed product: "This piece is no longer available." plus up to 3 pieces from the same category. Journal article missing: the same, with a link to the Journal. Server error (5xx): "Something went wrong on our side. Please try again in a moment." with a "Reload" button and the WhatsApp link. The page returns HTTP 404 (or 5xx), not 200. No image slots, so it never needs photography.

---

## B. Component list

Components come from the current site as read in critique.md and from Part 1's homepage, collection and product pages. "Keep" means unchanged in role; "Change" lists what changes; "Add" is new. All components use Tokens, Part 1.

### B1. Keep

| Component | Purpose | States |
|---|---|---|
| Espresso footer | Firm close; 8:1+ contrast works (critique "what works") | default, link hover, link focus, accordion open/closed on phone |
| Cormorant section headings | Brand voice (critique "what works") | default only |
| Gold diamond | The one ornament; section separator and timeline marker | filled, hollow |
| Hairline divider (1px line) | Separation with no panels | default |
| Square text button, espresso | Primary action | default, hover, focus, pressed, disabled, loading |
| Plain text link with underline | Secondary action | default, hover, focus, visited |
| Horizontal scroll with peeking next card (phone only) | Only for the tab row and wear-it-with row; not a carousel pattern for stories (C11) | default, scrolled |

### B2. Change

| Component | What changes | Why | States |
|---|---|---|---|
| Header | Full logo lockup at every breakpoint; search, Help, bag icons with 44px targets; no text-only SEARCH or WISHLIST links (C4, C12; P2) | | default, scrolled (compacts, P15), menu open, bag with count |
| Service line | One 32px line, region-aware, no codes (C12, C13; P4) | | default, dismissed |
| Product card | Reserved NEW row; coverage line 13 to 14px taupe; colour swatch plus name; whole-card link; second image on hover or swipe (C5; P20, P27) | | default, hover/focus, sold-out in all sizes, image loading |
| Hero | One image, headline, one button, one link; no ratio labels (C2; P7) | | default, image loading |
| Footer content | Left-aligned columns, Help links, WhatsApp button, payment row, region switch, newsletter line (C14, C15; P6) | | default, newsletter success, newsletter error |
| Newsletter | One-line promise, 48px field, square button (C14) | | default, focus, error, success |
| Typography | Floors at 12px/14px, weights 400 to 500, sentence case labels (C9) | | n/a |
| Bag | From a page link to a drawer (P3, P37) | | see A1 |
| Search | Full-screen overlay with suggestions (P3, P5) | | default, typing, no results |

### B3. Add

| Component | Purpose | States | Where used |
|---|---|---|---|
| Coverage chips | Entry to filtered collections from the hero (C3; P11, P24) | default, focus, pressed | Homepage hero (Part 1) |
| Quiet filter sheet / drawer | Sleeve, Length, Lining, Sheerness, Size, Colour with a live count (P23, P24) | closed, open, applied, zero results | Collection (Part 1) |
| Fit sheet with length ruler | Size, purdah length 52 to 58 in, model stats, WhatsApp pre-fill (D§4; P30) | closed, open, size chosen, length chosen, sold-out combination | Product page (Part 1), bag "Edit size or length" |
| Stylist row (WhatsApp) | One real button with hours; pre-filled text (P12) | default, hours-hidden (gate off) | Product, bag, help, footer |
| Bag drawer | See A1 | empty, added, loading, error, sold-out line | Global |
| Region chip | Country and currency, footer and menu (P6) | default, changed | Global |
| Region-aware delivery line | One or two lines of delivery and COD facts per region (P34) | India, UAE, hidden | Product, bag, checkout |
| Threshold line | "Add Rs. 800 more" text line (P37) | hidden, below, met | Bag |
| OTP input | 6-digit with autofill and resend countdown | idle, sending, entering, error, locked, success | Checkout, account |
| Pincode field with lookup | 6 digits, auto-fills city and state, serviceability line | idle, looking up, filled, not served, failed | Checkout, address book |
| UPI block | UPI app intent, UPI ID, QR on desktop, payment timer | idle, ID error, waiting, paid, expired | Checkout |
| Payment row (radio card) | Payment method with a one-line note | default, selected, disabled with reason | Checkout |
| Optional GSTIN row | Collapsed business invoice details | collapsed, open, format error | Checkout |
| Opt-in checkbox with helper | Unticked consent for WhatsApp updates | unticked, ticked | Checkout, booking, account |
| Step progress text | Contact, Delivery, Payment, Review with diamonds between | current, done, upcoming | Checkout |
| Order status timeline | Placed through Delivered with dates | each step done, current, upcoming; delayed | Account, confirmation |
| Exchange request form | Item, reason chips, preferred size and length, pickup | idle, validation error, submitted, not eligible | Account |
| Wishlist "Save" text control | Saves a piece without a heart icon on cards (S§3) | Save, Saved | Product page, bag |
| Booking form | "Book a styling call" request form | idle, error, submitted, slot unavailable, gated off | The Atelier |
| Journal card | Cover, category word, title, read link | default, hover/focus | Journal |
| Accordion (ordered) | Help answers, product details (P36) | closed, open | Help, product |
| Inline notice | Banner line for changes (stock, region, price) | info, change | Bag, checkout |
| Undo line | "Removed. Undo" for 6 seconds | visible, expired | Bag, wishlist |
| Type-only tile | Category name in Cormorant on champagne with hairline and diamond when no photo qualifies (Ph§6 step 5) | default, hover | Fallback only |
| Consent bar | Small bottom bar, no modal (anti-patterns) | shown, accepted, declined | Global |
| Image with data-temp | Marks stock images for replacement; TEMP badge in dev only (Ph§4.29) | production, dev | Global |

---

## C. Before and after: all 15 critique problems

"Part 1" means spec-part1.md; section numbers follow council-structure.

| # | Before | After | Where in spec |
|---|---|---|---|
| 1 | Six empty placeholder tiles with ratio labels and shot notes shipped as UI. | No placeholder is ever rendered. A slot with no qualifying photo follows the fallback ladder (qualifying model, garment-only, hands, macro for craft/detail only, type-only tile) and otherwise the section is hidden. Launch is gated on the real shoot. | Part 0 rule 3; B3 Type-only tile; E; Part 1 Homepage §3, §4b |
| 2 | Hero is dark and text-free, with a 975px picture and an 11px "DISCOVER" link. | One ivory-grade image, promise headline, one "Shop the Quiet Edit" button and one "Find your size and length" link, above the fold on phone. | Part 1 Homepage §2; E rows home/hero |
| 3 | Differentiators (coverage filters, size and length, matched hijab, COD, exchange, WhatsApp) buried at page bottom or absent. | Coverage chips in the hero; coverage line on every card; matched hijab section; service line at top; stylist and exchange steps in the bag, checkout, confirmation, account and Help; no floating bubble. | Part 1 Homepage §2, §4, §5; A1 items 6 and 8; A2 reassurance; A3 §2; A4 Exchanges; A7; A5 §2 |
| 4 | Logo missing in the mobile header; the critique's removal of the Arabic mark was overruled. | Full lockup at every breakpoint on every page, never redrawn, including the reduced checkout header and 404. | Part 0 rule 2; A2 Layout; B2 Header |
| 5 | Product cards: shifted baselines from NEW tag, text colour, bare size string, tiny coverage line, no wishlist. | Reserved NEW row, swatch plus colour name, coverage line at 13 to 14px taupe, no fake size chips on the card, whole-card link, wishlist moved to a "Save" text control and the account wishlist (hearts stay cut in v1). | B2 Product card; A4 Wishlist; Part 1 Collection §3 |
| 6 | Five backdrops and grades across product images. | Product card images are real ZAYLORA photos on one champagne sweep with one grade (`ZAY-TEMP-v1` for TEMP), full length plus a fabric detail. No stock on cards; bag, wishlist and confirmation thumbnails use the same photos. | E; A1 item 3; A4 Wishlist; Ph§2, Ph§5 |
| 7 | Craft section oversized, copy stranded, visible [CONFIRM], unsupported claims. | Craft shows only when artisan facts are confirmed; max 640px tall; no "centuries-old" or "no two alike"; no [CONFIRM] text anywhere, only the register. | A5 §4; A6; D (C20); Part 1 Homepage §4b |
| 8 | Collection tiles were fabric swatches and omitted hijabs and overlayers. | Category entry is a tabbed grid with Hijabs and Overlayers; fallback tiles use a model, garment-only image or a type-only tile, never a texture as a category image; whole tile is the link. | Part 1 Homepage §3; B3 Type-only tile; E |
| 9 | Text at 11 to 13px, weight 300, caps on everything, low contrast tags. | Floors 12px minimum, 14px for working text, weights 400 to 500, sentence case, caps only for nav and buttons; taupe or espresso only; gold text 16px and above. All forms in this part follow it. | Part 0 header; Part 0 rule 9; Tokens, Part 1; A2 fields |
| 10 | "Dressed with intention" collage unbalanced; copy detached; mobile stagger. | Collage removed; no collage anywhere; editorial images return only when a real campaign exists. Journal and Atelier use a single image per section. | Part 1 Homepage cut list; A5 §1; A6 |
| 11 | Lookbook strip showed props, not looks; a second carousel. | Lookbook removed. Carousels limited to the phone tab row and wear-it-with row. Outfit-looks are not offered until a shoot exists. | B1 scroll rule; Part 1 Homepage cut list |
| 12 | Vague nav, hidden search, no announcement bar, text-only utilities. | Nav in Part 1 (New, Sets, Purdah, Hijabs, Overlayers, Occasion); icons with 44px targets; one 32px region-aware service line; search overlay with suggestions. | B2 Header, Service line, Search; Part 1 Homepage §1; A7 §1 |
| 13 | INR only; India-only promises; no Gulf message. | Region chip; checkout is region-aware (AED, Gulf address fields, no pincode, COD only where cleared); the Gulf service line states only confirmed facts or "details at checkout"; duties line when confirmed. | Part 0 rule 10; A1 items 4 and 8; A2 Gulf steps; A7 FAQ; D (C08 to C11) |
| 14 | Trust strip and newsletter small and generic. | Trust content becomes four plain steps (Order, Cash on delivery, Try, Exchange) with diamonds between and not trailing; newsletter gets a concrete promise, 48px field and square button; trust lines also appear in the bag, checkout and confirmation. | Part 1 Homepage §5, §6; A1 item 6; A2 Step 4; A3 §2; B2 Newsletter |
| 15 | Footer thin on help; WhatsApp and social underplayed; no payment row. | Left-aligned columns; Shipping and exchanges, Size and length, COD and Help links; a real WhatsApp button with hours; payment row of accepted methods only; full Help page. | Part 1 Homepage §6; A7; B2 Footer content |

---

## D. [CONFIRM] register

None of these appear in the UI. Each item has a gate ID used in section A. "Owner" is the person who must confirm; "Until then" says what the UI shows instead.

| ID | Unconfirmed fact | Must confirm | Until then the UI |
|---|---|---|---|
| C01 | Cash on delivery in India: availability by pincode, order limit, any COD fee, how COD orders are confirmed | Founder and Operations (with courier) | Hides every COD line; checkout shows no COD row |
| C02 | Exchange terms: 7-day window, who pays pickup, condition of piece, whether refunds are offered | Founder and Customer care (Legal reviews wording) | Hides "7-day exchange" lines and the exchange eligibility copy; Help says "Message us" only |
| C03 | Free-delivery threshold (the current site shows Rs. 2,999) | Founder and Finance | No threshold line in the bag |
| C04 | GSTIN invoicing: ZAYLORA's GST registration, invoice generation, whether invoices appear in the account | Finance and an accountant | Hides GSTIN row and invoice downloads |
| C05 | WhatsApp order updates: Business API provider, template approval, consent wording | Operations and Legal | Hides the opt-in checkbox; SMS only |
| C06 | WhatsApp staffed hours, response-time promises, whether a phone number is staffed, stylist-call confirmation time | Customer care lead | Shows no hours or time; hides response promises |
| C07 | Which published claims are true (e.g. "Exchange within 7 days", any craft or fabric claim) | Founder | Removed |
| C08 | Gulf: which countries ship, SMS coverage for OTP, currency (AED/SAR or INR), country list | Founder and Operations | Region chip shows India only, or "UAE: details at checkout" |
| C09 | Gulf: COD, which countries, limits and fee | Operations (with courier) | No COD for any Gulf region |
| C10 | Delivery times by region, courier names, whether a postcode or email is required at checkout | Logistics | Shows "Delivery time shown after you place the order" |
| C11 | Gulf duties and taxes: included or collected on delivery | Finance and Logistics | Hides duties line |
| C12 | Payment partner and which methods are accepted (UPI, cards, netbanking, wallets, Gulf wallets) | Payments lead and Finance | Shows UPI only if the partner confirms; payment row of accepted methods hidden |
| C13 | COD order confirmation process (message or call before dispatch) | Operations | Hides the "we may message you to confirm" line |
| C14 | Order change and cancel window, before dispatch | Operations | Hides cancel button; WhatsApp row appears |
| C15 | Courier tracking links per courier | Logistics | Hides "Track on courier site"; shows "Your tracking link will appear here" |
| C16 | Refund policy | Founder and Legal | No refund copy |
| C17 | Account rules: session length, how deletion requests are handled | Legal and Engineering | Uses the defaults described in A4; deletion link hidden |
| C18 | Atelier details: any physical studio, address, visiting rules | Founder | Atelier page makes no physical-location claim |
| C19 | Styling call: format (WhatsApp video or phone), length, staffing, free or paid, whether live booking is possible | Customer care lead and Founder | Replaces "Book a styling call" with the WhatsApp button |
| C20 | Craft facts: artisan partner, city, technique per product; whether any claim like "hand-embroidered in Lucknow" is true; ZAYLORA's own chikankari/Chanderi images | Founder with artisan partner | Craft band and craft articles hidden |
| C21 | Sheerness and opacity test method and per-SKU data (sleeve, length in inches, lining, sheerness) | Product team and Founder | Hides "opaque" language and the facet counts that depend on missing data |
| C22 | Terms, Privacy and Shipping policy text and region-specific variants | Legal | Links removed from the footer until text exists |
| C23 | Stock photo licence terms at selection time (Unsplash and Pexels) and any model-release concerns | Creative lead | Uses owner photos only; TEMP images restricted by caps in E |
| C24 | Product price display: tax inclusive wording for each region (India GST, Gulf VAT) | Finance | Uses "Inclusive of taxes" only where true |

Two items outside the register need decisions rather than facts: (1) the account wishlist adds a "Save" control to the product page, a small change to Part 1; (2) the error colour in Tokens, Part 1 (not in the brand palette).

---

## E. Image slots

Rules from council-photo applied here:
- House ratio is 4:5; details 1:1; desktop hero 16:9 (Ph§2.1). 2:3 is not used.
- Product-card images are real ZAYLORA photos only, owner shoot or phone shoot by a window, never stock (Ph§2.6).
- TEMP stock caps: 16 images site-wide, at most 5 with people, at most 3 on the homepage and one per section (Ph§4.30).
- Priority P0 is needed at launch; P1 is needed within the first month; P2 is later. Section rows marked `gated` stay hidden until their gate clears.
- Slot ranges (for example `card-01..08`) mean one image per slot. Each category (the six tabs) draws from the same shared product pool.
- Categories: `product` (owner), `model-person`, `still-life`, `craft-hands`, `fabric-macro`, `type-only` (no photo).
- Part 1's pages are listed so the file is the single list; Part 1 owns their layout.

```csv
page,slot,ratio,must_show,category,priority
home,hero-phone,4:5,"Clean plaster or linen zone in lower or left third for headline; one calm still-life in window light, or one modest full-length figure only if it passes every gate",still-life,P0
home,hero-desktop,16:9,"Same scene as phone hero; used only if the source has the width (no more than 1.5x crop)",still-life,P0
home,grid-card-01..08,4:5,"Full-length front on champagne sweep; garment 70% of frame height; hems and cuffs never cut; owner photo only",product,P0
home,grid-card-01..08-detail,4:5,"Fabric macro at same light angle: weave, stitch, cuff or hem; shows opacity",fabric-macro,P0
home,hijab-match-set,4:5,"Hijab worn with the matching set, drape and edge of face; one woman",model-person,P1
home,hijab-swatch-01..04,1:1,"Folded hijab on linen, one colour per frame, same light",still-life,P1
home,craft-band,4:5,"Hands, needle and real chikankari/Chanderi/block print on fabric; gated",craft-hands,P2
collection,card-image-01..24,4:5,"Same as home grid cards; owner photos only",product,P0
collection,card-hover-01..24,4:5,"Fabric detail as second image",fabric-macro,P0
collection,tab-tile-sets,4:5,"One kurta-set figure, standing, hands visible; only if a type-only tile does not suit",model-person,P1
collection,tab-tile-purdah,4:5,"One abaya-style full-length outer garment on plain wall",model-person,P1
collection,tab-tile-hijabs,4:5,"Shoulders up, full drape plus edge of face",model-person,P1
search,empty-state,1:1,"None; text only",type-only,P2
product,gallery-1,4:5,"Full-length front, head to feet, hem and cuffs visible",product,P0
product,gallery-2,1:1,"Fabric detail",fabric-macro,P0
product,gallery-3,4:5,"Back or three-quarter view",product,P0
product,wear-with-01..03,4:5,"Matched hijab first, then underlayer; same sweep",product,P1
bag,thumb,4:5,"Product thumbnail 72px wide; reuse gallery-1",product,P0
checkout,thumb,4:5,"Same as bag thumb",product,P0
confirmation,thumb,4:5,"Same as bag thumb",product,P0
account,order-thumb,4:5,"Same as bag thumb",product,P0
account,wishlist-card,4:5,"Same as home grid cards",product,P0
atelier,intro,16:9,"Still-life or hands in window light on plaster; no people required",still-life,P1
atelier,intro-phone,4:5,"Same scene as intro, cropped for phone",still-life,P1
atelier,craft,4:5,"Hands and fabric only; real technique; gated until facts confirmed",craft-hands,P2
journal,cover-01,1:1,"Still-life or fabric macro relevant to the article; no stock person",still-life,P1
journal,cover-02,1:1,"Still-life or fabric macro",fabric-macro,P1
journal,cover-03,1:1,"Hands or folded fabric on linen",craft-hands,P1
journal,article-inline-01..06,4:5,"Captioned image of what the text describes; no stock person implying a customer",still-life,P2
help,none,,"No photography; text only",type-only,P2
404,none,,"No photography; one gold diamond and text",type-only,P2
```

**TEMP budget check for the slots above.** People appear in at most: home/hijab-match-set, collection tile-purdah, tile-hijabs, tile-sets, plus the optional home/hero. That is a maximum of 5 and the homepage uses 2 (hero, hijab match), under the cap of 3 with one per section. If more than 5 are tempted, the extra slot uses fallback ladder step 2 or 5.
