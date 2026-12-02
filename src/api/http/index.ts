import { ApiError } from '../errors';
import type { Api } from '../types';

/**
 * PHASE 2: the real backend goes here.
 * Every function below must keep the same inputs and outputs as the contract in ../types.ts
 * (the Api interface and its notes are in src/api/types.ts). Switch to it with VITE_API_MODE=http.
 *
 * Suggested building blocks:
 *   products, search ........ a catalogue service or the commerce platform's product API
 *   pincode.lookup .......... a pincode directory API
 *   otp.send / otp.verify ... an SMS provider (the demo code 123456 must go away)
 *   orders.create ........... create the order, then take payment (for example Razorpay), return the saved order
 *   orders.list / get ....... orders of the signed-in customer only
 *   exchanges, newsletter, styling ... small form endpoints
 */
const notYet = (name: string): never => {
  throw new ApiError('NOT_IMPLEMENTED', `${name} is not connected to a backend yet.`);
};

export const httpApi: Api = {
  products: {
    list: async () => notYet('products.list'), // TODO: GET /products?cat=&sleeve=&length=&lining=&sheer=
    get: async () => notYet('products.get'), // TODO: GET /products/:id
  },
  search: async () => notYet('search'), // TODO: GET /search?q=
  pincode: {
    lookup: async () => notYet('pincode.lookup'), // TODO: GET /pincode/:code
  },
  otp: {
    send: async () => notYet('otp.send'), // TODO: POST /otp/send
    verify: async () => notYet('otp.verify'), // TODO: POST /otp/verify
  },
  orders: {
    create: async () => notYet('orders.create'), // TODO: POST /orders (and start the payment)
    list: async () => notYet('orders.list'), // TODO: GET /orders
    get: async () => notYet('orders.get'), // TODO: GET /orders/:num
    demoAdvance: async () => notYet('orders.demoAdvance'), // demo only: remove or leave unsupported
  },
  exchanges: {
    create: async () => notYet('exchanges.create'), // TODO: POST /exchanges
    list: async () => notYet('exchanges.list'), // TODO: GET /exchanges
  },
  newsletter: {
    subscribe: async () => notYet('newsletter.subscribe'), // TODO: POST /newsletter
  },
  styling: {
    request: async () => notYet('styling.request'), // TODO: POST /styling-requests
  },
};
