/**
 * One place for every setting that changes between the demo and the live site.
 * Values come from environment variables (see .env.example). Nothing here is secret: it all ships to the browser.
 */
const env = import.meta.env;

const siteUrl = (env.VITE_SITE_URL ?? '').trim().replace(/\/+$/, '');

export const CONFIG = {
  /** WhatsApp business number, digits only. Empty means the buttons open a chat chooser (wa.me/?text=...). */
  WA_NUMBER: (env.VITE_WA_NUMBER ?? '').replace(/\D/g, ''),
  /** true = show the Demo notice, the OTP hints and the demo buttons. Set VITE_DEMO_MODE=false to hide them all. */
  DEMO_MODE: (env.VITE_DEMO_MODE ?? 'true').trim().toLowerCase() !== 'false',
  /** Public address of the site, no trailing slash. Empty = relative URLs and no canonical links. */
  SITE_URL: siteUrl,
  /** Search engines may index the site only when this is true AND SITE_URL is set. */
  INDEXABLE: (env.VITE_INDEXABLE ?? 'false').trim().toLowerCase() === 'true' && siteUrl !== '',
  /** "mock" uses the built-in fake backend in src/api/mock. "http" is for the real backend (phase 2). */
  API_MODE: (env.VITE_API_MODE ?? 'mock').trim().toLowerCase(),
  /** Demo exchange rate used for AED prices: AED = rupees / AED_DIVISOR. Replace with real pricing in phase 2. */
  AED_DIVISOR: 22.7,
  /** The demo one-time code. A real SMS provider replaces this in phase 2. */
  DEMO_OTP: '123456',
} as const;

export const SITE_NAME = 'ZAYLORA';
