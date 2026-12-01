import { describe, expect, it } from 'vitest';
import { PRODUCTS } from '@/data/products';
import { jsonLdString } from '@/lib/escape';
import { activeKeys, emptyFilters, filterProducts, parseFilters, serializeFilters, toggleFilter } from '@/lib/filters';
import { describeSelection, formatAED, formatINR, formatMoney } from '@/lib/format';
import { readStorage, writeStorage } from '@/lib/storage';
import { check, minLength, mobile10, required } from '@/lib/validate';
import { DEFAULT_WA_MESSAGE, waLink } from '@/lib/whatsapp';

describe('format', () => {
  it('formats rupees with Indian grouping and AED with the demo rate', () => {
    expect(formatINR(124290)).toBe('₹1,24,290');
    expect(formatAED(2270)).toBe('AED 100');
    expect(formatMoney(4290, 'india')).toBe('₹4,290');
    expect(formatMoney(4290, 'gulf')).toBe('AED 189');
  });
  it('describes a selection', () => {
    expect(describeSelection('M', 56)).toBe('Size M · Length 56 in');
    expect(describeSelection('One size', null)).toBe('One size');
  });
});

describe('filters', () => {
  it('filters by category and by every group with a selection', () => {
    const sets = filterProducts(PRODUCTS, emptyFilters('sets'));
    expect(sets.length).toBeGreaterThan(0);
    expect(sets.every((p) => p.cat === 'sets')).toBe(true);
    const full = filterProducts(PRODUCTS, { ...emptyFilters(), sleeve: ['full'] });
    expect(full.every((p) => p.sleeve === 'Full sleeve')).toBe(true);
    const none = filterProducts(PRODUCTS, { ...emptyFilters(), length: ['knee'], lining: ['lined'] });
    expect(none).toEqual([]);
  });
  it('any value inside one group is enough', () => {
    const one = filterProducts(PRODUCTS, { ...emptyFilters(), length: ['ankle'] }).length;
    const two = filterProducts(PRODUCTS, { ...emptyFilters(), length: ['ankle', 'floor'] }).length;
    expect(two).toBeGreaterThanOrEqual(one);
  });
  it('round-trips through the URL and drops unknown values', () => {
    const f = parseFilters(new URLSearchParams('cat=hijabs&length=ankle,floor,ankle,<script>&sleeve=nope'));
    expect(f).toEqual({ cat: 'hijabs', sleeve: [], length: ['ankle', 'floor'], lining: [], sheer: [] });
    expect(serializeFilters(f).toString()).toBe('cat=hijabs&length=ankle%2Cfloor');
    expect(parseFilters(new URLSearchParams('cat=evil')).cat).toBe('all');
  });
  it('toggles values and lists active keys in a fixed order', () => {
    let f = toggleFilter(emptyFilters(), 'sheer', 'opaque');
    f = toggleFilter(f, 'sleeve', 'full');
    expect(activeKeys(f)).toEqual(['sleeve:full', 'sheer:opaque']);
    expect(toggleFilter(f, 'sleeve', 'full').sleeve).toEqual([]);
  });
});

describe('whatsapp link', () => {
  it('encodes the message and uses the given number', () => {
    expect(waLink('Hi & hello?', '919000000000')).toBe('https://wa.me/919000000000?text=Hi%20%26%20hello%3F');
  });
  it('opens a chat chooser with the default message when no number is set', () => {
    expect(waLink(undefined, '')).toBe(`https://wa.me/?text=${encodeURIComponent(DEFAULT_WA_MESSAGE)}`);
  });
});

describe('storage, escaping and validation', () => {
  it('never throws on broken JSON', () => {
    localStorage.setItem('zay_bag', '{broken');
    expect(readStorage('zay_bag', [])).toEqual([]);
    writeStorage('zay_bag', [1]);
    expect(readStorage('zay_bag', [])).toEqual([1]);
  });
  it('JSON-LD cannot close its script tag', () => {
    expect(jsonLdString({ name: '</script><script>alert(1)</script>' })).not.toContain('</script>');
  });
  it('runs validation rules in order', () => {
    expect(check('', required('Enter your name.'), minLength(2, 'Too short.'))).toBe('Enter your name.');
    expect(check('a', required('x'), minLength(2, 'Too short.'))).toBe('Too short.');
    expect(check('98765 43210', mobile10('Bad'))).toBeNull();
  });
});
