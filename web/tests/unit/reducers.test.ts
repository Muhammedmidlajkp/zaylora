import { describe, expect, it } from 'vitest';
import { bagCount, bagReducer, bagSubtotal, initialBag } from '@/features/bag/bag';
import { initialRegion, regionReducer } from '@/features/region/region';
import { initialWish, wishReducer } from '@/features/wishlist/wishlist';
import { PRODUCTS } from '@/data/products';

const mehr = PRODUCTS.find((p) => p.id === 'mehr')!;
const noor = PRODUCTS.find((p) => p.id === 'noor')!;

describe('bag reducer', () => {
  it('adds a new line, then raises qty for the same size and length', () => {
    let s = bagReducer(initialBag, { type: 'add', product: mehr, size: 'M', length: 56 });
    s = bagReducer(s, { type: 'add', product: mehr, size: 'M', length: 56 });
    expect(s.items).toHaveLength(1);
    expect(s.items[0]).toMatchObject({ id: 'mehr', size: 'M', length: 56, qty: 2, price: mehr.price });
  });
  it('keeps different sizes or lengths as separate lines', () => {
    let s = bagReducer(initialBag, { type: 'add', product: mehr, size: 'M', length: 56 });
    s = bagReducer(s, { type: 'add', product: mehr, size: 'L', length: 56 });
    s = bagReducer(s, { type: 'add', product: mehr, size: 'M', length: 54 });
    expect(s.items).toHaveLength(3);
  });
  it('changes qty, removes at qty 0, removes by index and clears', () => {
    let s = bagReducer(initialBag, { type: 'add', product: mehr, size: 'M', length: 56 });
    s = bagReducer(s, { type: 'add', product: noor, size: 'S', length: null });
    s = bagReducer(s, { type: 'setQty', index: 0, qty: 3 });
    expect(bagCount(s.items)).toBe(4);
    expect(bagSubtotal(s.items)).toBe(mehr.price * 3 + noor.price);
    s = bagReducer(s, { type: 'setQty', index: 1, qty: 0 });
    expect(s.items.map((l) => l.id)).toEqual(['mehr']);
    s = bagReducer(s, { type: 'remove', index: 0 });
    expect(s.items).toEqual([]);
    s = bagReducer(bagReducer(s, { type: 'add', product: noor, size: 'S', length: null }), { type: 'clear' });
    expect(s.items).toEqual([]);
  });
  it('hydrates safely from bad storage data', () => {
    const s = bagReducer(initialBag, { type: 'hydrate', items: 'oops' as never });
    expect(s).toEqual({ items: [], hydrated: true });
  });
});

describe('region reducer', () => {
  it('switches region and ignores unknown values', () => {
    expect(regionReducer(initialRegion, { type: 'set', region: 'gulf' }).region).toBe('gulf');
    expect(regionReducer(initialRegion, { type: 'set', region: 'mars' as never }).region).toBe('india');
    expect(regionReducer(initialRegion, { type: 'hydrate', region: 'gulf' })).toEqual({ region: 'gulf', hydrated: true });
  });
});

describe('wishlist reducer', () => {
  it('toggles a piece on and off', () => {
    let s = wishReducer(initialWish, { type: 'toggle', id: 'mehr' });
    expect(s.ids).toEqual(['mehr']);
    s = wishReducer(s, { type: 'toggle', id: 'noor' });
    s = wishReducer(s, { type: 'toggle', id: 'mehr' });
    expect(s.ids).toEqual(['noor']);
  });
});
