# Business questions to confirm

None of these are shown as facts on the demo site. Each line says what the site shows until you answer. Tick them off as you confirm.

## Delivery and the Gulf
- [ ] Which Gulf countries do you ship to, and in which currency (AED, SAR or INR)? *Site shows: "Gulf delivery: details at checkout". The AED price in the demo uses a made-up exchange rate.*
- [ ] Gulf delivery times, couriers, and whether duties and VAT are included. *Site shows: "Confirmed after order".*
- [ ] Is cash on delivery offered in the Gulf, where, and with what limit or fee? *Site shows no COD for the Gulf.*
- [ ] Delivery time and courier for India, and the tracking link for each courier. *Site shows: "Confirmed after order".*
- [ ] Free-delivery threshold (the old site said Rs 2,999, unverified). *Site shows no threshold.*

## India payments and cash on delivery
- [ ] Cash on delivery in India: which pincodes, order limit, any fee, and how COD orders are confirmed. *Site shows "Cash on delivery" with no limits.*
- [ ] Payment partner and accepted methods (UPI, cards, netbanking, wallets). *Site lists UPI, card and COD as a demo.*
- [ ] Do prices include tax? (India GST, Gulf VAT.) *Site shows no tax wording.*
- [ ] GSTIN invoicing: your GST registration and invoice process. *Optional GSTIN field is a demo.*

## Exchanges and refunds
- [ ] Exchange rules: time window, who pays pickup, condition of the piece. *Site says only "easy exchanges", with no number of days.*
- [ ] Refund policy. *Site shows no refund copy.*
- [ ] Order change and cancel window before dispatch.

## WhatsApp and styling help
- [ ] Business WhatsApp number. *Set `WA_NUMBER` in `site/src/js/app.js`. Until then, buttons open a chat chooser.*
- [ ] Staffed hours and response time. *Site promises none.*
- [ ] WhatsApp order updates: business API provider, message templates and consent wording.
- [ ] Styling call: format (WhatsApp video or phone), length, who takes it, free or paid. *Site shows a request form that is a demo.*

## Craft, atelier and products
- [ ] Craft facts: artisan partner, city, technique for each craft piece. *The craft band stays hidden.*
- [ ] Any physical atelier or studio address. *Site claims none.*
- [ ] Real product data for every piece: sleeve, length in inches, lining, sheerness, fabric, colours, sizes, lengths, price. *Edit `site/src/data/products.json`.*
- [ ] Fabric composition and care steps for each piece. *Product page says these are added later.*
- [ ] Model height and the size worn, for each photo.
- [ ] Hijab claim: are hijabs really colour-matched to each set (same dye lot)? *Site says "colour-matched" only.*

## Legal, accounts and content
- [ ] Terms, Privacy, Shipping and Returns text for each region. *No legal pages exist yet.*
- [ ] Newsletter provider, consent wording and unsubscribe link.
- [ ] Account rules: session length and how deletion requests are handled.
- [ ] Re-read the current Unsplash and Pexels licence terms for the temporary photos (see `photo-credits.md`), then replace them with your own shoot.

## Design decisions for you
- [ ] Hero button name: keep "Quiet Edit" or use "Shop new pieces" (the demo uses "Shop new pieces").
- [ ] Error colour: the palette has none. The demo uses espresso text with a warning icon and no red. Approve or choose one.
