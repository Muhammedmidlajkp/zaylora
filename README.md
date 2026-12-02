# ZAYLORA: demo website

A frontend-only website for ZAYLORA, a modest-fashion label from India, built to show the client. There is no backend: nothing is paid, shipped or sent, and the one-time code is always `123456`.

The site is a React app in `web/`. It looks and works the same as the earlier static site, which is kept in `_archive/static-site/`.

## Folder map
| Folder | What is in it |
|---|---|
| `web/` | **The only source of truth for the website.** How to run, build, deploy and go live: `web/README.md` |
| `docs/` | `spec.md` (full design spec), `decisions.md`, `critique.md`, `confirm-list.md` (open business questions), `claude-design-prompts.md`, `photo-credits.md` |
| `original/` | The original homepage file and two screenshots of it |
| `release/` | `ZAYLORA-react-deploy.zip` (upload-ready) and `ZAYLORA-react-source.zip` (the `web/` source). Made by `npm run release` in `web/` |
| `_archive/` | The old static site (`static-site/`), research, council work, photo candidates, the old prototype and spec drafts. Not deployed |

## Quick start
```bash
cd web
npm install
npm run dev
```

## What is demo-only
Orders, bag, saved pieces and sign-in live in the visitor's browser only. Payment, OTP, pincode lookup, the AED price conversion and the order status are simulated through a mock API (`web/src/api/mock`). Eight demo products use temporary stock photos, and one photo appears twice.

## Phase 2: backend (after client approval)
The website calls a small, typed API (`web/src/api`). Build the real version in `web/src/api/http` following `web/docs/api-contract.md`:
- Payments (for example Razorpay) and refunds
- Real OTP and SMS, and WhatsApp order updates
- Products, stock, orders and customer accounts in a database
- GST invoices and tax rules per region
- Shipping rates, courier tracking and cash-on-delivery rules
- Legal pages (Terms, Privacy, Shipping, Returns), cookie notice if needed
- Email for receipts and the newsletter
