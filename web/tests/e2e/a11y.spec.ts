import AxeBuilder from '@axe-core/playwright';
import products from '../../src/data/products.json' with { type: 'json' };
import { expect, goto, test } from './fixtures';

const PRODUCTS: { id: string; name: string }[] = products;

// axe on every route: no serious or critical issues allowed.
const routes = [
  '/',
  '/collection',
  '/checkout',
  '/confirmation',
  '/account',
  '/atelier',
  '/journal',
  '/journal/how-to-find-your-purdah-length',
  '/help',
  '/this-page-does-not-exist',
  ...PRODUCTS.map((p) => `/product/${p.id}`),
];

for (const route of routes) {
  test(`axe: ${route}`, async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'axe runs once per viewport, in Chromium');
    await goto(page, route);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    const bad = result.violations
      .filter((v) => v.impact === 'serious' || v.impact === 'critical')
      .map((v) => `${v.impact} ${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).join(', ')})`);
    expect(bad).toEqual([]);
  });
}
