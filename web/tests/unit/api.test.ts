import { describe, expect, it } from 'vitest';
import { api, ApiError } from '@/api';
import { PRODUCTS } from '@/data/products';
import type { BagItem } from '@/types';

const line: BagItem = { id: 'mehr', name: 'Mehr', price: 4290, img: 'x', size: 'M', length: 56, qty: 2 };
const order = {
  items: [line],
  region: 'india' as const,
  pay: 'Cash on delivery',
  name: 'Demo',
  address: '12 Demo Street',
  city: 'New Delhi',
  state: 'Delhi',
  contact: '9876543210',
  whatsappUpdates: true,
};

describe('mock api', () => {
  it('lists, filters and gets products', async () => {
    expect(await api.products.list()).toHaveLength(PRODUCTS.length);
    expect((await api.products.list({ cat: 'hijabs' })).every((p) => p.cat === 'hijabs')).toBe(true);
    expect((await api.products.get('mehr'))?.id).toBe('mehr');
    expect(await api.products.get('nope')).toBeNull();
  });
  it('searches by name, spec and category', async () => {
    expect((await api.search('purdah')).length).toBeGreaterThan(0);
    expect(await api.search('   ')).toEqual([]);
  });
  it('looks up the demo pincodes', async () => {
    expect(await api.pincode.lookup('110001')).toMatchObject({ city: expect.any(String), state: expect.any(String) });
    expect(await api.pincode.lookup('000000')).toBeNull();
  });
  it('accepts only the demo OTP and a 10-digit number', async () => {
    await expect(api.otp.send('123')).rejects.toMatchObject({ code: 'INVALID_PHONE' });
    await expect(api.otp.send('98765 43210')).resolves.toBeUndefined();
    await expect(api.otp.verify('9876543210', '000000')).rejects.toBeInstanceOf(ApiError);
    await expect(api.otp.verify('9876543210', '123456')).resolves.toBeUndefined();
  });
  it('creates, lists, gets and advances orders', async () => {
    const o = await api.orders.create(order);
    expect(o.num).toMatch(/^ZAY-\d{6}$/);
    expect(o.total).toBe(8580);
    expect(o.status).toBe(0);
    expect(await api.orders.list()).toHaveLength(1);
    expect((await api.orders.get(o.num))?.name).toBe('Demo');
    expect((await api.orders.demoAdvance(o.num))?.status).toBe(1);
    expect(JSON.parse(localStorage.getItem('zay_orders')!)[0].num).toBe(o.num);
  });
  it('rejects an empty bag or missing details', async () => {
    await expect(api.orders.create({ ...order, items: [] })).rejects.toMatchObject({ code: 'EMPTY_BAG' });
    await expect(api.orders.create({ ...order, city: ' ' })).rejects.toMatchObject({ code: 'INVALID_ORDER' });
  });
  it('stores exchange requests and checks newsletter and styling input', async () => {
    await api.exchanges.create({ item: 'Mehr', why: 'Size', size: 'L', len: '56' });
    expect(await api.exchanges.list()).toHaveLength(1);
    await expect(api.newsletter.subscribe('nope')).rejects.toMatchObject({ code: 'INVALID_EMAIL' });
    await expect(api.newsletter.subscribe('a@b.co')).resolves.toBeUndefined();
    await expect(api.styling.request({ name: 'A', mobile: '1', time: 'Morning' })).rejects.toBeInstanceOf(ApiError);
  });
});
