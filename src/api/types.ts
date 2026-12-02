import type { BagItem, ExchangeRequest, Order, Product, Region } from '@/types';
import type { ProductFilters } from '@/lib/filters';

export interface PincodeResult {
  city: string;
  state: string;
}

export interface CreateOrderPayload {
  items: BagItem[];
  region: Region;
  /** "UPI", "Card" or "Cash on delivery" */
  pay: string;
  name: string;
  address: string;
  city: string;
  state: string;
  /** Mobile number (India) or phone (Gulf) */
  contact: string;
  gstin?: string;
  /** The shopper agreed to receive order updates on WhatsApp. */
  whatsappUpdates: boolean;
}

export interface CreateExchangePayload {
  item: string;
  why: string;
  size: string;
  len: string;
}

export interface StylingRequestPayload {
  name: string;
  mobile: string;
  time: string;
  message?: string;
}

/**
 * The contract between the website and a backend. The site only ever calls these functions.
 * src/api/mock implements them with a fake backend; src/api/http is where the real one goes (phase 2).
 * The inputs, outputs and errors of each function are described by the types in this file (src/api/types.ts).
 */
export interface Api {
  products: {
    list(filters?: Partial<ProductFilters>): Promise<Product[]>;
    get(id: string): Promise<Product | null>;
  };
  search(query: string): Promise<Product[]>;
  pincode: {
    lookup(code: string): Promise<PincodeResult | null>;
  };
  otp: {
    send(phone: string): Promise<void>;
    verify(phone: string, code: string): Promise<void>;
  };
  orders: {
    create(payload: CreateOrderPayload): Promise<Order>;
    list(): Promise<Order[]>;
    get(num: string): Promise<Order | null>;
    /** Demo only: moves an order to its next status so the timeline can be shown. A real backend does this itself. */
    demoAdvance(num: string): Promise<Order | null>;
  };
  exchanges: {
    create(payload: CreateExchangePayload): Promise<ExchangeRequest>;
    list(): Promise<ExchangeRequest[]>;
  };
  newsletter: {
    subscribe(email: string): Promise<void>;
  };
  styling: {
    request(payload: StylingRequestPayload): Promise<void>;
  };
}
