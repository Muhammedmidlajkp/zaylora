/** Shared types for the ZAYLORA store. These shapes match what the current demo already saves in localStorage. */

export type Region = 'india' | 'gulf';
export type Category = 'sets' | 'purdah' | 'overlayers' | 'occasion' | 'hijabs';
export type CategoryTab = Category | 'all';

export interface Colour {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  /** Price in Indian rupees. The Gulf view converts it with the demo rate in config.ts. */
  price: number;
  cat: Category;
  /** Image base name in /public/img, for example "cat-sets" (files are cat-sets-480.webp, -800, -1200, -1600). */
  img: string;
  /** Second image shown on hover. */
  hover: string;
  gallery: string[];
  spec: string;
  sleeve: string | null;
  length: string | null;
  lining: string | null;
  sheer: string | null;
  facts: [string, string][];
  sizes: string[];
  /** Lengths in inches. Empty when the piece has no length choice. */
  lengths: number[];
  colour: Colour;
  featured: boolean;
  demo: boolean;
}

export interface BagItem {
  id: string;
  name: string;
  price: number;
  img: string;
  size: string;
  length: number | null;
  qty: number;
}

/** 0 Placed, 1 Packed, 2 Shipped, 3 Delivered */
export type OrderStatus = 0 | 1 | 2 | 3;

export interface Order {
  num: string;
  /** ISO date string */
  date: string;
  items: BagItem[];
  /** Total in Indian rupees */
  total: number;
  region: Region;
  pay: string;
  name: string;
  city: string;
  wa: boolean;
  status: OrderStatus;
}

export interface ExchangeRequest {
  item: string;
  why: string;
  size: string;
  len: string;
}

export interface Session {
  mobile: string;
}

export interface UserDetails {
  name?: string;
  addr?: string;
}

export interface JournalArticle {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  cover: string;
  coverAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
