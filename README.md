# ZAYLORA

Demo store for ZAYLORA. Frontend only: all data comes from a built-in mock API, nothing is paid, shipped or sent. The demo OTP is `123456`.

Needs Node.js 20.19 or newer.

## Commands
- `npm install`: first time only
- `npm run dev`: development site at http://localhost:5173
- `npm run build`: production build into `build/client`
- `npm run preview`: serves the build at http://localhost:4173
- `npm run typecheck`: TypeScript check

## Settings (copy `.env.example` to `.env`)
- `VITE_SITE_URL`: public address, no trailing slash (canonical links, sitemap)
- `VITE_INDEXABLE`: `true` lets search engines index the site (needs `VITE_SITE_URL`)
- `VITE_WA_NUMBER`: WhatsApp business number, digits only with country code
- `VITE_DEMO_MODE`: `false` hides the demo notice, OTP hints and demo buttons
- `VITE_API_MODE`: `mock` (built-in fake backend) or `http` (real backend, `src/api/http`)

## Folders
- `app`: routes
- `src`: components, data, api, styles
- `public`: images, fonts, icons
- `scripts`: build helpers
