import { expect, test as base, type Page } from '@playwright/test';

/** Problems seen while a test ran: console errors, page errors, failed requests and CSP violations. */
export interface Problems {
  list: string[];
  /** Document responses that are meant to be 404 (the Not found page). */
  allow404: (urlPart: string) => void;
}

export const test = base.extend<{ problems: Problems }>({
  problems: async ({ page }, use) => {
    const list: string[] = [];
    const allowed: string[] = [];
    await page.addInitScript(() => {
      document.addEventListener('securitypolicyviolation', (e) => {
        console.error(`CSP violation: ${e.violatedDirective} ${e.blockedURI}`);
      });
    });
    page.on('console', (m) => {
      if (m.type() !== 'error') return;
      const text = m.text();
      // the browser logs the intended 404 status of the Not found page as a console error
      if (/status of 404/.test(text) && allowed.length) return;
      list.push(`console: ${text}`);
    });
    page.on('pageerror', (e) => list.push(`pageerror: ${e.message}`));
    page.on('requestfailed', (r) => {
      // a navigation that replaces a page cancels its pending requests; that is not a failure
      if (r.failure()?.errorText.includes('ERR_ABORTED') || r.failure()?.errorText.includes('cancelled')) return;
      list.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`);
    });
    page.on('response', (r) => {
      if (r.status() < 400) return;
      if (allowed.some((a) => r.url().includes(a))) return;
      list.push(`http ${r.status()}: ${r.url()}`);
    });
    await use({ list, allow404: (u) => allowed.push(u) });
  },
});
export { expect };

export const isMobile = (page: Page): boolean => (page.viewportSize()?.width ?? 1440) < 768;

/** Waits until React has hydrated the page (the bag count is driven by React state). */
export async function ready(page: Page): Promise<void> {
  await page.waitForLoadState('networkidle');
  await page.waitForFunction(() => document.querySelector('#bag-count') !== null);
}

export async function goto(page: Page, path: string): Promise<void> {
  await page.goto(path);
  await ready(page);
}

/** Opens a product, picks a size (and a length when it has one) and adds it to the bag. */
export async function addToBag(page: Page, id: string, size = 'M', length: number | null = 56): Promise<void> {
  await goto(page, `/product/${id}`);
  await page.locator(`#sizes [data-s="${size}"]`).click();
  if (length !== null) await page.locator(`#ticks [data-l="${length}"]`).click();
  await expect(page.locator('#add')).toHaveText(/Add to bag/);
  await page.locator('#add').click();
  await expect(page.getByRole('dialog', { name: 'Your bag' })).toBeVisible();
}
