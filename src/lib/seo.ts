import type { MetaDescriptor } from 'react-router';
import { CONFIG, SITE_NAME } from '@/config';

interface PageMeta {
  /** Page title. The brand name is added ("Help | ZAYLORA") except on the home page. */
  title: string;
  description: string;
  /** Path of this page, for example "/help". Used for canonical and social URLs. */
  path: string;
  /** Pages that should never appear in search (checkout, account, ...). */
  noindex?: boolean;
  /** Share image path, default is the shop card. */
  image?: string;
  /** Structured data (JSON-LD), for example a Product. */
  jsonLd?: Record<string, unknown>;
  /** Home page uses the full title as written. */
  fullTitle?: boolean;
}

export const absoluteUrl = (path: string): string => (CONFIG.SITE_URL ? CONFIG.SITE_URL + path : path);

export const pageTitle = (title: string): string => `${title} | ${SITE_NAME}`;

/**
 * Title, description, robots, Open Graph and Twitter tags for one page.
 * The site is hidden from search engines unless VITE_INDEXABLE=true and VITE_SITE_URL is set.
 * Canonical and absolute share links appear only when VITE_SITE_URL is set.
 */
export function pageMeta({ title, description, path, noindex = false, image = '/img/og-image.jpg', jsonLd, fullTitle = false }: PageMeta): MetaDescriptor[] {
  const full = fullTitle ? title : pageTitle(title);
  const index = CONFIG.INDEXABLE && !noindex;
  const meta: MetaDescriptor[] = [
    { title: full },
    { name: 'description', content: description },
    { name: 'robots', content: index ? 'index,follow' : 'noindex,nofollow' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:title', content: full },
    { property: 'og:description', content: description },
    { property: 'og:image', content: absoluteUrl(image) },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ];
  if (CONFIG.SITE_URL) {
    meta.push({ tagName: 'link', rel: 'canonical', href: absoluteUrl(path) });
    meta.push({ property: 'og:url', content: absoluteUrl(path) });
  }
  if (jsonLd) meta.push({ 'script:ld+json': jsonLd });
  return meta;
}

/**
 * schema.org Product data for a product page (name, image, price in INR, availability; no reviews or ratings).
 * Pass it to pageMeta({ jsonLd }); React Router writes it as <script type="application/ld+json"> with "<" escaped as \u003c.
 */
export function productJsonLd(p: {
  id: string;
  name: string;
  img: string;
  spec: string;
  price: number;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.spec,
    image: absoluteUrl(`/img/${p.img}-1200.webp`),
    sku: p.id,
    brand: { '@type': 'Brand', name: SITE_NAME },
    offers: {
      '@type': 'Offer',
      price: p.price,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: absoluteUrl(`/product/${p.id}`),
    },
  };
}
