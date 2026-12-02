import { CONFIG } from '@/config';

export const DEFAULT_WA_MESSAGE = "Hi ZAYLORA, I'd like some styling help.";

/**
 * Builds a WhatsApp link with a ready-to-send message.
 * While no business number is set, wa.me opens a chat chooser, so the button still works in the demo.
 */
export function waLink(message?: string, number: string = CONFIG.WA_NUMBER): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message ?? DEFAULT_WA_MESSAGE)}`;
}
