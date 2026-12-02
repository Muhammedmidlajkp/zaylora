import { useEffect, useRef } from 'react';
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation, useRouteError } from 'react-router';
import type { Route } from './+types/root';
import { BagDrawer } from '@/components/BagDrawer/BagDrawer';
import { Footer } from '@/components/Footer/Footer';
import { Header } from '@/components/Header/Header';
import { srcSetFor } from '@/components/Img/Img';
import { NotFound } from '@/components/NotFound/NotFound';
import { Overlay } from '@/components/Sheet/Sheet';
import { SearchDrawer } from '@/components/SearchDrawer/SearchDrawer';
import { ServiceBar } from '@/components/ServiceBar/ServiceBar';
import { Toast } from '@/components/Toast/Toast';
import { AppProviders } from '@/features/AppProviders';
import { useUi } from '@/features/ui/ui';
import '@/styles/tokens.css';
import '@/styles/fonts.css';
import '@/styles/globals.css';

export const links: Route.LinksFunction = () => [
  { rel: 'preload', href: '/fonts/cormorant-garamond-latin.woff2', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
  { rel: 'preload', href: '/fonts/manrope-latin.woff2', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
  { rel: 'apple-touch-icon', href: '/img/apple-touch-icon.png' },
  { rel: 'manifest', href: '/manifest.webmanifest' },
];

/**
 * The home hero photo is the largest thing on the first screen. Its preload goes first in <head>, before the scripts and
 * styles, so the browser fetches it at once (phone picture below 900px, desktop picture from 900px).
 */
function HeroPreload() {
  const { pathname } = useLocation();
  if (pathname !== '/') return null;
  return (
    <>
      <link rel="preload" as="image" imageSrcSet={srcSetFor('hero-phone')} imageSizes="100vw" media="(max-width: 899px)" fetchPriority="high" />
      <link rel="preload" as="image" imageSrcSet={srcSetFor('hero-desktop')} imageSizes="100vw" media="(min-width: 900px)" fetchPriority="high" />
    </>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <HeroPreload />
        <meta name="theme-color" content="#F8F5EF" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

/** After every page change: close any drawer, go to the top and move focus to the new page's heading. */
function RouteEffects() {
  const { pathname, search, state } = useLocation();
  const { closeSheet } = useUi();
  const first = useRef(true);
  // keepUi: an in-page change (filters on the collection page) that must not close the drawer, scroll or move focus.
  const keepUi = (state as { keepUi?: boolean } | null)?.keepUi === true;
  useEffect(() => {
    if (keepUi) return;
    closeSheet();
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    const h1 = document.querySelector<HTMLElement>('h1');
    if (h1) {
      h1.setAttribute('tabindex', '-1');
      h1.focus({ preventScroll: true });
    }
  }, [pathname, search, keepUi, closeSheet]);
  return null;
}

export default function App() {
  return (
    <AppProviders>
      <a className="sr" href="#main">
        Skip to content
      </a>
      <ServiceBar />
      <Header />
      <noscript>
        <p className="noscript">This site works best with JavaScript turned on. Your bag, filters and checkout need it.</p>
      </noscript>
      <Outlet />
      <Footer />
      <Overlay />
      <BagDrawer />
      <SearchDrawer />
      <Toast />
      <RouteEffects />
    </AppProviders>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />;
  return (
    <main id="main" className="wrap" style={{ padding: '64px 0' }}>
      <h1>Something went wrong.</h1>
      <p className="muted">Please reload the page. If it keeps happening, message us on WhatsApp.</p>
    </main>
  );
}
