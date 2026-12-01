# API contract (the backend seam)

The website talks to a backend **only** through the functions below. Pages never read `localStorage` or the data files directly.

- The functions and their types: `src/api/types.ts` (the `Api` interface)
- Today's fake backend: `src/api/mock/` (runs in the browser, keeps orders in `localStorage`)
- The real backend goes in: `src/api/http/` (same functions, now each one says "not connected yet")
- Which one is used: `VITE_API_MODE=mock` (default) or `VITE_API_MODE=http`

Every function is `async`. When something goes wrong it throws an `ApiError` (`src/api/errors.ts`) with a stable `code` and a `message` that is safe to show to a shopper. The pages show `message` as an inline error or a toast.

| Error code | Meaning |
|---|---|
| `INVALID_PHONE` | The mobile number is not 10 digits |
| `OTP_INVALID` | Wrong or expired one-time code |
| `INVALID_EMAIL` | The email address is not valid |
| `INVALID_ORDER` | Required order or form details are missing |
| `EMPTY_BAG` | An order was placed with no items |
| `NOT_FOUND` | The thing asked for does not exist |
| `NOT_IMPLEMENTED` | The http backend for this function is not built yet |
| `NETWORK` | The server could not be reached (for the http backend) |

All prices are whole **Indian rupees**. The Gulf view converts for display only (`CONFIG.AED_DIVISOR`, a demo rate). A real backend should return prices per region; the `Product.price` field and `formatMoney()` are the places to change.

## Products

### `products.list(filters?) → Product[]`
- In: optional `{ cat?: 'all' | 'sets' | 'purdah' | 'overlayers' | 'occasion' | 'hijabs', sleeve?: string[], length?: string[], lining?: string[], sheer?: string[] }`. Values are the same words as the collection URL (`?sleeve=full&length=ankle,floor`).
- Out: the matching products. A piece must match every group that has a selection; inside one group any value is enough (see `src/lib/filters.ts`).
- Note: the collection page loads the full list once at build time and filters in the browser. Keep that behaviour or call this function on every filter change.

### `products.get(id) → Product | null`
- In: the product id from the URL (`/product/mehr` → `"mehr"`).
- Out: the product, or `null` when there is no such id (the page then shows "Page not found").
- Product pages are prerendered from `src/data/products.json` at build time. With a live catalogue, rebuild the site when products change, or switch those routes to load in the browser.

### `search(query) → Product[]`
- In: free text. Empty or spaces only → `[]`.
- Out: products whose name, coverage line or category contain the text (case-insensitive).

## Delivery

### `pincode.lookup(code) → { city, state } | null`
- In: a 6-digit Indian pincode.
- Out: the city and state to fill in, or `null` when unknown (the shopper then types them).
- Demo: only the pincodes in `src/data/pincodes.ts` are known.

## Sign-in and checkout codes

### `otp.send(phone) → void`
- In: a mobile number; spaces and dashes are ignored. Must be 10 digits after that.
- Errors: `INVALID_PHONE`.
- Real backend: send an SMS through a provider; rate-limit per number and per IP.

### `otp.verify(phone, code) → void`
- In: the same number and the 6-digit code.
- Errors: `INVALID_PHONE`, `OTP_INVALID`.
- Demo: the code is always `123456` (`CONFIG.DEMO_OTP`). Real backend: compare with the code sent, expire it after a few minutes, and return or set a session.

## Orders

### `orders.create(payload) → Order`
- In (`CreateOrderPayload`): `items` (the bag lines: `id, name, price, img, size, length, qty`), `region` (`'india' | 'gulf'`), `pay` (`"UPI" | "Card" | "Cash on delivery"`; no cash on delivery for the Gulf), `name`, `address`, `city`, `state`, `contact` (mobile or phone), optional `gstin`, `whatsappUpdates` (boolean).
- Out (`Order`): `num` (for example `ZAY-482913`), `date` (ISO), `items`, `total` (rupees), `region`, `pay`, `name`, `city`, `wa`, `status` (`0` Placed, `1` Packed, `2` Shipped, `3` Delivered).
- Errors: `EMPTY_BAG`, `INVALID_ORDER`.
- Real backend: check prices and stock on the server (never trust the prices sent by the browser), create the order, then start the payment (for example a Razorpay order for UPI or card) and return the order once it is confirmed. Cash on delivery skips payment.

### `orders.list() → Order[]`
- Out: the signed-in customer's orders, newest first. Demo: every order placed in this browser.

### `orders.get(num) → Order | null`
- In: the order number from `/confirmation?o=ZAY-123456`.
- Out: the order, or `null` if it is not found (or not the customer's own).

### `orders.demoAdvance(num) → Order | null`
- Demo only: moves the order to its next status so the account timeline can be shown. Only called when `VITE_DEMO_MODE=true`. A real backend updates status from the courier and does not need this.

## Exchanges

### `exchanges.create(payload) → ExchangeRequest`
- In: `{ item, why, size, len }` (all text, from the account page form).
- Out: the saved request.

### `exchanges.list() → ExchangeRequest[]`
- Out: the customer's exchange requests, newest first.

## Forms

### `newsletter.subscribe(email) → void`
- Errors: `INVALID_EMAIL`. Today the footer shows a confirmation and nothing is sent.

### `styling.request(payload) → void`
- In: `{ name, mobile, time, message? }` from the atelier styling-call form.
- Errors: `INVALID_ORDER` when the name or number is missing.
- Until a backend is confirmed, the form opens WhatsApp with the details filled in.

## Phase 2 checklist
1. Build each function in `src/api/http/index.ts` against your server, with the same inputs, outputs and error codes.
2. Set `VITE_API_MODE=http` and rebuild.
3. Add your API's origin to `connect-src` in the CSP (`scripts/postbuild.mjs`), and the payment provider's script and frame origins if its checkout needs them.
4. Remove the demo code hint and the demo buttons by setting `VITE_DEMO_MODE=false`.
