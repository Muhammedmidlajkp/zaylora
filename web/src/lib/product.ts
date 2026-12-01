import type { Product, Region } from '@/types';

/** True when the piece needs a length as well as a size. */
export const needsLength = (p: Pick<Product, 'lengths'>): boolean => p.lengths.length > 0;

/** The size picked when the page opens: the only size if there is just one, otherwise none. */
export const initialSize = (p: Pick<Product, 'sizes'>): string | null =>
  p.sizes.length === 1 ? (p.sizes[0] ?? null) : null;

/** True once everything needed to add the piece to the bag is chosen. */
export const isReady = (size: string | null, length: number | null, needLen: boolean): boolean =>
  !!size && (!needLen || length !== null);

/** Text of the add-to-bag button (same rules as the old site). */
export function addButtonLabel(size: string | null, length: number | null, needLen: boolean): string {
  if (!size && needLen && length === null) return 'Select size and length';
  if (!size) return 'Select a size';
  if (needLen && length === null) return 'Select a length';
  return 'Add to bag';
}

/** The pre-filled WhatsApp message for "Ask about fit". */
export function fitMessage(name: string, size: string | null, length: number | null): string {
  const s = size && size !== 'One size' ? `, size ${size}` : '';
  const l = length !== null ? `, length ${length} in` : '';
  return `Hi ZAYLORA, I'm looking at the ${name}${s}${l}. Can you help me with fit?`;
}

/** The "Size and length guide" text for one piece. */
export function guideText(p: Pick<Product, 'sizes' | 'lengths'>): string {
  if (needsLength(p)) {
    return `Choose your usual size, then a length from ${p.lengths[0]} to ${p.lengths[p.lengths.length - 1]} inches. To find your length, measure from the top of your shoulder to the floor in the shoes you will wear. Unsure? Message our stylists on WhatsApp and we will help you pick.`;
  }
  return p.sizes.length === 1
    ? 'This piece comes in one size. Unsure how it will sit with your outfit? Message our stylists on WhatsApp.'
    : 'Choose your usual size. Unsure? Message our stylists on WhatsApp and we will help you pick.';
}

/** Short delivery line and the longer accordion text, per region. */
export function deliveryText(region: Region): { short: string; more: string } {
  return region === 'india'
    ? {
        short: 'Cash on delivery available.',
        more: 'Cash on delivery, and easy exchanges if the size or length is not right. Full terms are shown here once confirmed.',
      }
    : {
        short: 'Gulf delivery: details are shown at checkout.',
        more: 'Delivery details for the Gulf are shown at checkout. Easy exchanges if the size is not right.',
      };
}

/** "Wear it with": a matched hijab first (or a set, if this is a hijab), then the next piece in the range. */
export function wearWith(p: Product, all: Product[]): Product[] {
  const others = all.filter((x) => x.id !== p.id);
  const lead =
    p.cat === 'hijabs' ? others.find((x) => x.cat === 'sets') : others.find((x) => x.cat === 'hijabs');
  const rest = others.filter((x) => x !== lead);
  const idx = all.findIndex((x) => x.id === p.id);
  const next = rest.find((x) => all.indexOf(x) > idx) ?? rest[0];
  return [lead, next].filter((x): x is Product => !!x);
}
