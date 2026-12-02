import { CONFIG } from '@/config';
import { httpApi } from './http';
import { mockApi } from './mock';
import type { Api } from './types';

/** The only thing the rest of the app imports. Chosen by VITE_API_MODE (mock | http). */
export const api: Api = CONFIG.API_MODE === 'http' ? httpApi : mockApi;

export { ApiError } from './errors';
export type { ApiErrorCode } from './errors';
export type { Api, CreateExchangePayload, CreateOrderPayload, PincodeResult, StylingRequestPayload } from './types';
export { setMockDelay } from './mock';
