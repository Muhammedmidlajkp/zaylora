/** Text is escaped by React automatically. These helpers are for the few places that build strings by hand. */
const MAP: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escapeHtml = (s: string): string => s.replace(/[&<>"']/g, (c) => MAP[c] ?? c);

/** JSON for a <script type="application/ld+json"> block: "<" is escaped so the data can never close the tag. */
export const jsonLdString = (data: unknown): string => JSON.stringify(data).replace(/</g, '\\u003c');
