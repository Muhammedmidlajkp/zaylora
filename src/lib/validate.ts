/** Small, shared form checks. Each returns an error message, or null when the value is fine. */
export const digitsOnly = (s: string): string => s.replace(/\D/g, '');

export const isMobile10 = (s: string): boolean => digitsOnly(s).length === 10;
export const isEmail = (s: string): boolean => /\S+@\S+\.\S+/.test(s);
export const isPincode = (s: string): boolean => digitsOnly(s).length === 6;

export type Rule = (value: string) => string | null;

export const required = (message: string): Rule => (v) => (v.trim().length > 0 ? null : message);
export const minLength = (n: number, message: string): Rule => (v) => (v.trim().length >= n ? null : message);
export const mobile10 = (message: string): Rule => (v) => (isMobile10(v) ? null : message);
export const email = (message: string): Rule => (v) => (isEmail(v) ? null : message);
export const pincode = (message: string): Rule => (v) => (isPincode(v) ? null : message);

/** Runs the rules in order and returns the first error. */
export const check = (value: string, ...rules: Rule[]): string | null => {
  for (const r of rules) {
    const e = r(value);
    if (e) return e;
  }
  return null;
};

/** Runs a set of named checks and returns only the failures, e.g. { name: "Enter your name." }. */
export function validate<K extends string>(checks: Record<K, string | null>): Partial<Record<K, string>> {
  const out: Partial<Record<K, string>> = {};
  for (const k of Object.keys(checks) as K[]) {
    const e = checks[k];
    if (e) out[k] = e;
  }
  return out;
}
