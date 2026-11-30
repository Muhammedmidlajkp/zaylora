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
