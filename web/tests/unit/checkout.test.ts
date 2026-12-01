import { describe, expect, it } from 'vitest';
import { CHECKOUT_ERRORS, firstCheckoutError, payMethodsFor, validateCheckout, type CheckoutValues } from '@/lib/checkout';

const india: CheckoutValues = {
  region: 'india',
  mobile: '9876543210',
  mobileVerified: true,
  gmobile: '',
  gemail: '',
  name: 'Demo Customer',
  addr: '12 Demo Street',
  pin: '110001',
  city: 'New Delhi',
  state: 'Delhi',
};
const gulf: CheckoutValues = { ...india, region: 'gulf', mobileVerified: false, pin: '', gmobile: '+971 50 123 4567', gemail: 'demo@example.com' };

describe('checkout rules', () => {
  it('accepts a complete India and Gulf order', () => {
    expect(validateCheckout(india)).toEqual({});
    expect(validateCheckout(gulf)).toEqual({});
  });
  it('India needs a verified mobile and a 6-digit pincode', () => {
    const e = validateCheckout({ ...india, mobileVerified: false, pin: '1100' });
    expect(e).toEqual({ mobile: CHECKOUT_ERRORS.mobileVerify, pin: CHECKOUT_ERRORS.pin });
    expect(firstCheckoutError(e)).toBe('mobile');
  });
  it('Gulf needs a phone and email, not the OTP or pincode', () => {
    expect(validateCheckout({ ...gulf, gemail: 'nope', gmobile: '12' })).toEqual({ gmobile: CHECKOUT_ERRORS.gmobile, gemail: CHECKOUT_ERRORS.gemail });
  });
  it('reports empty delivery fields in page order', () => {
    const e = validateCheckout({ ...india, name: '', addr: '', city: '', state: '' });
    expect(Object.keys(e).sort()).toEqual(['addr', 'city', 'name', 'state']);
    expect(firstCheckoutError(e)).toBe('name');
  });
  it('offers no cash on delivery in the Gulf', () => {
    expect(payMethodsFor('india')).toContain('Cash on delivery');
    expect(payMethodsFor('gulf')).not.toContain('Cash on delivery');
  });
});
