import type { Product } from '@/types';
import raw from './products.json';

/** The product catalogue. Edit data/products.json to change what the shop sells. Read it through the API layer, not directly. */
export const PRODUCTS = raw as unknown as Product[];
