import type { Region } from '@/types';
import { digitsOnly, isEmail } from './validate';

/** Payment methods offered at checkout. Cash on delivery is India only. */
export const PAY_METHODS = ['UPI', 'Card', 'Cash on delivery'] as const;
export type PayMethod = (typeof PAY_METHODS)[number];

export const payMethodsFor = (region: Region): PayMethod[] => (region === 'gulf' ? ['UPI', 'Card'] : [...PAY_METHODS]);

/** Everything the checkout form holds. */
export interface CheckoutValues {
  region: Region;
  /** India: 10-digit mobile, verified with the OTP. */
  mobile: string;
  mobileVerified: boolean;
  /** Gulf contact fields. */
  gmobile: string;
  gemail: string;
  name: string;
  addr: string;
  pin: string;
  city: string;
  state: string;
}

export type CheckoutField = 'mobile' | 'gmobile' | 'gemail' | 'name' | 'addr' | 'pin' | 'city' | 'state';

/** Error copy, word for word from the old checkout. */
export const CHECKOUT_ERRORS = {
  mobile: 'Enter a 10-digit mobile number.',
  mobileVerify: 'Verify your mobile number with the OTP.',
  otp: 'That code is not right. Try again.',
  gmobile: 'Enter your mobile number.',
  gemail: 'Enter a valid email.',
  name: 'Enter your name.',
  addr: 'Enter your address.',
  pin: 'Enter a 6-digit pincode.',
  city: 'Enter your city.',
  state: 'Enter your state.',
} as const;

/** The order fields are checked in, so the first error is the one nearest the top of the page. */
export const CHECKOUT_FIELD_ORDER: CheckoutField[] = ['mobile', 'gmobile', 'gemail', 'name', 'addr', 'pin', 'city', 'state'];

/**
 * The checkout rules (same as the old site): returns only the failing fields with their message.
 * An empty object means the order can be placed.
 */
export function validateCheckout(v: CheckoutValues): Partial<Record<CheckoutField, string>> {
  const e: Partial<Record<CheckoutField, string>> = {};
  if (v.region === 'gulf') {
    if (v.gmobile.trim().length <= 5) e.gmobile = CHECKOUT_ERRORS.gmobile;
    if (!isEmail(v.gemail)) e.gemail = CHECKOUT_ERRORS.gemail;
  } else {
    if (!v.mobileVerified) e.mobile = CHECKOUT_ERRORS.mobileVerify;
    if (digitsOnly(v.pin).length !== 6) e.pin = CHECKOUT_ERRORS.pin;
  }
  if (v.name.trim().length <= 1) e.name = CHECKOUT_ERRORS.name;
  if (v.addr.trim().length <= 3) e.addr = CHECKOUT_ERRORS.addr;
  if (v.city.trim().length <= 1) e.city = CHECKOUT_ERRORS.city;
  if (v.state.trim().length <= 1) e.state = CHECKOUT_ERRORS.state;
  return e;
}

/** First failing field in page order, for scrolling to it. */
export const firstCheckoutError = (errors: Partial<Record<CheckoutField, string>>): CheckoutField | null =>
  CHECKOUT_FIELD_ORDER.find((f) => errors[f]) ?? null;
