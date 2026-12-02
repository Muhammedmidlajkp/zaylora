/** Safe wrapper around localStorage. Never throws (private mode, blocked storage, server-side rendering). */
export const STORAGE_KEYS = {
  bag: 'zay_bag',
  region: 'zay_region',
  wish: 'zay_wish',
  user: 'zay_user',
  orders: 'zay_orders',
  exchanges: 'zay_ex',
  details: 'zay_details',
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key: string, value: unknown): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage is full or blocked: the demo keeps working for this visit */
  }
}
