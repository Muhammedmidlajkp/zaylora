import { CONFIG } from '@/config';
import type { Region } from '@/types';

/** ₹4,290 (Indian digit grouping) */
export const formatINR = (n: number): string => '₹' + n.toLocaleString('en-IN');

/** AED 66 (demo conversion, see CONFIG.AED_DIVISOR) */
export const formatAED = (n: number): string => 'AED ' + Math.round(n / CONFIG.AED_DIVISOR).toLocaleString('en-US');

/** Price in the visitor's region. All prices are stored in rupees. */
export const formatMoney = (n: number, region: Region): string => (region === 'gulf' ? formatAED(n) : formatINR(n));

/** "30 Nov 2026" */
export const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/** "Size M · Length 56 in" (one-size pieces say "One size") */
export function describeSelection(size: string, length: number | null): string {
  const s = size === 'One size' ? 'One size' : 'Size ' + size;
  return length ? `${s} · Length ${length} in` : s;
}
