import { CONFIG } from '@/config';
import { PRODUCTS } from '@/data/products';
import { PINCODES } from '@/data/pincodes';
import { emptyFilters, filterProducts } from '@/lib/filters';
import { readStorage, STORAGE_KEYS, writeStorage } from '@/lib/storage';
import type { ExchangeRequest, Order, OrderStatus } from '@/types';
import { ApiError } from '../errors';
import type { Api, CreateExchangePayload, CreateOrderPayload, StylingRequestPayload } from '../types';

/**
 * A fake backend that lives in the browser. Orders and exchange requests are kept in localStorage
 * (same keys as the old demo), everything else is read from the data files.
 * Small delays make loading states visible, like a real network. Tests set the delay to 0.
 */
let delayMs = 120;
export const setMockDelay = (ms: number): void => {
  delayMs = ms;
};
const wait = (ms = delayMs): Promise<void> => (ms > 0 ? new Promise((r) => setTimeout(r, ms)) : Promise.resolve());

const digits = (s: string): string => s.replace(/\D/g, '');
const isEmail = (s: string): boolean => /\S+@\S+\.\S+/.test(s);

export const mockApi: Api = {
  products: {
    async list(filters) {
      await wait(0);
      return filterProducts(PRODUCTS, { ...emptyFilters(), ...filters });
    },
    async get(id) {
      await wait(0);
      return PRODUCTS.find((p) => p.id === id) ?? null;
    },
  },

  async search(query) {
    await wait(0);
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) => `${p.name} ${p.spec} ${p.cat}`.toLowerCase().includes(q));
  },

  pincode: {
    async lookup(code) {
      await wait(60);
      return PINCODES[code] ?? null;
    },
  },

  otp: {
    async send(phone) {
      await wait();
      if (digits(phone).length !== 10) throw new ApiError('INVALID_PHONE', 'Enter a 10-digit mobile number.');
    },
    async verify(phone, code) {
      await wait();
      if (digits(phone).length !== 10) throw new ApiError('INVALID_PHONE', 'Enter a 10-digit mobile number.');
      if (code !== CONFIG.DEMO_OTP) throw new ApiError('OTP_INVALID', 'That code is not right. Try again.');
    },
  },

  orders: {
    async create(p: CreateOrderPayload) {
      await wait(250);
      if (p.items.length === 0) throw new ApiError('EMPTY_BAG', 'Add something to your bag first.');
      if (!p.name.trim() || !p.address.trim() || !p.city.trim() || !p.state.trim()) {
        throw new ApiError('INVALID_ORDER', 'Some delivery details are missing.');
      }
      const order: Order = {
        num: 'ZAY-' + (100000 + Math.floor(Math.random() * 899999)),
        date: new Date().toISOString(),
        items: p.items,
        total: p.items.reduce((n, l) => n + l.price * l.qty, 0),
        region: p.region,
        pay: p.pay,
        name: p.name,
        city: p.city,
        wa: p.whatsappUpdates,
        status: 0,
      };
      const all = readStorage<Order[]>(STORAGE_KEYS.orders, []);
      writeStorage(STORAGE_KEYS.orders, [order, ...all]);
      return order;
    },
    async list() {
      await wait(0);
      return readStorage<Order[]>(STORAGE_KEYS.orders, []);
    },
    async get(num) {
      await wait(0);
      return readStorage<Order[]>(STORAGE_KEYS.orders, []).find((o) => o.num === num) ?? null;
    },
    async demoAdvance(num) {
      await wait(0);
      const all = readStorage<Order[]>(STORAGE_KEYS.orders, []);
      const order = all.find((o) => o.num === num);
      if (!order) return null;
      order.status = Math.min(3, order.status + 1) as OrderStatus;
      writeStorage(STORAGE_KEYS.orders, all);
      return order;
    },
  },

  exchanges: {
    async create(p: CreateExchangePayload) {
      await wait(150);
      const req: ExchangeRequest = { item: p.item, why: p.why, size: p.size, len: p.len };
      writeStorage(STORAGE_KEYS.exchanges, [req, ...readStorage<ExchangeRequest[]>(STORAGE_KEYS.exchanges, [])]);
      return req;
    },
    async list() {
      await wait(0);
      return readStorage<ExchangeRequest[]>(STORAGE_KEYS.exchanges, []);
    },
  },

  newsletter: {
    async subscribe(email) {
      await wait(200);
      if (!isEmail(email)) throw new ApiError('INVALID_EMAIL', 'Please enter a valid email.');
    },
  },

  styling: {
    async request(p: StylingRequestPayload) {
      await wait(200);
      if (p.name.trim().length < 2 || digits(p.mobile).length < 8) {
        throw new ApiError('INVALID_ORDER', 'Please enter your name and mobile number.');
      }
    },
  },
};
