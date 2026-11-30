# ZAYLORA redesign: clickable demo site

Open `index.html` in Chrome or Safari (double-click). Needs an internet connection for the fonts. Everything is plain HTML, CSS and JavaScript; no build step.

## Pages
| Page | File | What works |
|---|---|---|
| Homepage | `index.html` | Service line, hero with coverage chips, category tabs, hijab match swatches, order steps |
| Collection | `collection.html` | Filter sheet (sleeve, length, lining, sheerness) with a live "Show N pieces", removable tags, undo when nothing matches |
| Product | `product.html` | Size chips, 52"–58" length ruler, add to bag, WhatsApp message that updates live, save for later, accordions |
| Bag + search | (drawers on every page) | Bag count and total, remove, search suggestions and results |
| Checkout | `checkout.html` | India: mobile OTP (code **123456**), pincode auto-fill (110001, 400001, 560001, 600001, 226001, 500001, 700001), UPI / card / cash on delivery, optional GSTIN, WhatsApp updates. Gulf (switch region at the top): AED, no COD |
| Confirmation | `confirmation.html` | Order number, items, what happens next |
| Account | `account.html` | OTP sign-in (123456), orders with a status timeline (demo button advances it), exchange requests, saved pieces, details |
| The Atelier | `atelier.html` | Story and "Book a styling call" form |
| Journal | `journal.html`, `journal-article.html` | Index and one article |
| Help | `help.html` | Searchable FAQ |
| 404 | `404.html` | Not-found page |

## Demo data
All content is sample content so the client can see the experience. Product names and prices come from the current homepage. Photos are temporary stock (see `../photos/CREDITS.md`). Your real logo is reused from the original file, not redrawn. No payment is taken and nothing is sent. Orders, bag, saved pieces and sign-in live in the browser's local storage only.

## When real data arrives
- Products: edit the `PRODUCTS` list at the top of `app.js` (name, price, category, image, spec line, sleeve/length/lining/sheerness).
- Photos: replace the files in `img/` keeping the same names.
- WhatsApp: links use `https://wa.me/?text=...`. Put your number in `waLink()` in `app.js` as `https://wa.me/<number>?text=...`.
- Delivery, COD and exchange wording: `help.html`, `product.html` and the service line in `app.js`.
