import products from '../../src/data/products.json' with { type: 'json' };
import { addToBag, expect, goto, isMobile, test } from './fixtures';

const PRODUCTS: { id: string; name: string }[] = products;

test.describe('purchase journeys', () => {
  test('1. India: home → filtered collection → product → bag → checkout (OTP, pincode, COD) → confirmation → account', async ({ page, problems }) => {
    await goto(page, '/');
    // a coverage chip on the hero links to a pre-filtered collection
    const chip = page.locator('main a[href^="/collection?"]').first();
    await chip.click();
    await expect(page).toHaveURL(/\/collection\?/);
    await expect(page.locator('#applied button, #tabs [aria-selected="true"], #tabs [aria-pressed="true"]').first()).toBeVisible();

    // filter in the sheet, then open a product
    await goto(page, '/collection');
    await page.locator('#open-filter').click();
    await page.locator('#filter [data-k="sleeve"] [data-v="full"]').click();
    await expect(page).toHaveURL(/sleeve=full/);
    await page.locator('#show').click();
    await expect(page.locator('#filter')).toBeHidden();
    const first = page.locator('#grid a[href^="/product/"]').first();
    await expect(first).toBeVisible();

    await addToBag(page, 'mehr', 'M', 56);
    await expect(page.locator('#bag-count')).toHaveText('1');
    await page.getByRole('dialog', { name: 'Your bag' }).getByRole('button', { name: /checkout/i }).click();
    await expect(page).toHaveURL(/\/checkout$/);

    await page.locator('#mobile').fill('9876543210');
    await page.locator('#send-otp').click();
    await page.locator('#otp').fill('123456');
    await expect(page.locator('#otp-ok')).toBeVisible();
    await page.locator('#name').fill('Demo Customer');
    await page.locator('#addr').fill('12 Demo Street');
    await page.locator('#pin').fill('110001');
    await expect(page.locator('#city')).toHaveValue('New Delhi');
    await expect(page.locator('#state')).toHaveValue('Delhi');
    await page.locator('[name=pay][value="Cash on delivery"]').check();
    await page.locator('#place').click();

    await expect(page).toHaveURL(/\/confirmation\?o=ZAY-\d{6}/);
    const num = new URL(page.url()).searchParams.get('o')!;
    await expect(page.getByText(num).first()).toBeVisible();
    await expect(page.locator('#bag-count')).toHaveText('0');

    await goto(page, '/account');
    await page.locator('#m').fill('9876543210');
    await page.locator('#go').click();
    await page.locator('#o').fill('123456');
    await page.locator('#go').click();
    await expect(page.getByText(num).first()).toBeVisible();
    expect(problems.list).toEqual([]);
  });

  test('2. Gulf: prices in AED and no cash on delivery', async ({ page, problems }) => {
    await goto(page, '/product/mehr');
    await page.locator('#region').selectOption('gulf');
    await expect(page.locator('main').getByText(/AED \d/).first()).toBeVisible();
    await page.locator('#sizes [data-s="M"]').click();
    await page.locator('#ticks [data-l="56"]').click();
    await page.locator('#add').click();
    await goto(page, '/checkout');
    await expect(page.locator('#totals')).toContainText('AED');
    await expect(page.locator('[name=pay][value="Cash on delivery"]')).toBeHidden();
    await page.locator('#gmobile').fill('+971 50 123 4567');
    await page.locator('#gemail').fill('demo@example.com');
    await page.locator('#name').fill('Demo Customer');
    await page.locator('#addr').fill('Villa 1, Demo Road');
    await page.locator('#city').fill('Dubai');
    await page.locator('#state').fill('Dubai');
    await page.locator('#place').click();
    await expect(page).toHaveURL(/\/confirmation\?o=ZAY-\d{6}/);
    await expect(page.locator('main')).toContainText('AED');
    expect(problems.list).toEqual([]);
  });
});

test('3. every product card opens its own page; an unknown id shows Not found', async ({ page, problems }) => {
  await goto(page, '/collection');
  const hrefs = await page.locator('#grid a[href^="/product/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect(new Set(hrefs)).toEqual(new Set(PRODUCTS.map((p) => `/product/${p.id}`)));
  for (const p of PRODUCTS) {
    await goto(page, '/collection');
    await page.locator(`#grid a[href="/product/${p.id}"]`).click();
    await expect(page).toHaveURL(new RegExp(`/product/${p.id}$`));
    await expect(page.locator('h1')).toHaveText(p.name);
  }
  problems.allow404('/product/nope');
  const res = await page.goto('/product/nope');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('This page is not here.');
  expect(problems.list).toEqual([]);
});

test('4. search, help FAQ search and the journal article', async ({ page, problems }) => {
  if (!isMobile(page)) {
    await goto(page, '/');
    await page.locator('#search-btn').click();
    await page.locator('#q').fill('purdah');
    await expect(page.locator('#results a[href^="/product/"]').first()).toBeVisible();
    await page.keyboard.press('Escape');
  }
  await goto(page, '/help');
  await page.locator('#hq').fill('length');
  await expect(page.locator('#sizing')).toBeVisible();
  await expect(page.locator('#care')).toBeHidden();

  await goto(page, '/journal');
  await page.locator('main a[href^="/journal/"]').first().click();
  await expect(page).toHaveURL(/\/journal\/how-to-find-your-purdah-length$/);
  await expect(page.locator('h1')).toHaveText('How to find your purdah length');
  expect(problems.list).toEqual([]);
});

test('5. keyboard only: bag drawer, filter sheet and checkout', async ({ page, browserName }) => {
  test.skip(isMobile(page), 'keyboard run is for desktop');
  // Safari only tabs to links with "Option+Tab"; Playwright's WebKit follows that setting
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  // blush-khimaar is one size, so "Add to bag" is ready at once
  await goto(page, '/product/blush-khimaar');
  await page.locator('#add').focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog', { name: 'Your bag' })).toBeVisible();
  await page.keyboard.press('Escape');
  // focus goes back to the button that opened the drawer
  await expect(page.locator('#add')).toBeFocused();

  // bag drawer: focus inside, Tab stays inside, Esc returns focus
  await page.locator('#bag-btn').focus();
  await page.keyboard.press('Enter');
  const bag = page.getByRole('dialog', { name: 'Your bag' });
  await expect(bag).toBeVisible();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press(tab);
    expect(await bag.evaluate((d) => d.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(page.locator('#bag-btn')).toBeFocused();

  // filter sheet with the keyboard
  await goto(page, '/collection');
  await page.locator('#open-filter').focus();
  await page.keyboard.press('Enter');
  const chip = page.locator('#filter [data-k="sleeve"] [data-v="full"]');
  await chip.focus();
  await page.keyboard.press('Space');
  await expect(chip).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Escape');
  await expect(page.locator('#open-filter')).toBeFocused();

  // checkout with the keyboard only
  await goto(page, '/checkout');
  await page.locator('#mobile').focus();
  await page.keyboard.type('9876543210');
  await page.keyboard.press(tab);
  await expect(page.locator('#send-otp')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#otp')).toBeFocused();
  await page.keyboard.type('123456');
  for (const [id, text] of [
    ['#name', 'Demo Customer'],
    ['#addr', '12 Demo Street'],
    ['#pin', '400001'],
  ] as const) {
    await page.locator(id).focus();
    await page.keyboard.type(text);
  }
  await expect(page.locator('#city')).toHaveValue('Mumbai');
  await page.locator('#place').focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/confirmation\?o=ZAY-\d{6}/);
});

test('6. no console errors, failed requests or CSP violations on any route', async ({ page, problems }) => {
  const routes = ['/', '/collection', '/collection?cat=hijabs&sleeve=full', '/checkout', '/confirmation', '/account', '/atelier', '/journal', '/journal/how-to-find-your-purdah-length', '/help', ...PRODUCTS.map((p) => `/product/${p.id}`)];
  for (const r of routes) {
    await goto(page, r);
    // scroll so lazy images load
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((res) => setTimeout(res, 40));
      }
    });
    await page.waitForLoadState('networkidle');
  }
  problems.allow404('/this-page-does-not-exist');
  await page.goto('/this-page-does-not-exist');
  await expect(page.locator('h1')).toHaveText('This page is not here.');
  const res = await page.request.get('/');
  expect(res.headers()['content-security-policy']).toContain("script-src 'self' 'sha256-");
  expect(res.headers()['content-security-policy']).not.toContain('unsafe-eval');
  expect(res.headers()['x-frame-options']).toBe('DENY');
  expect(problems.list).toEqual([]);
});
