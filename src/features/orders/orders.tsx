import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { api, type CreateExchangePayload, type CreateOrderPayload } from '@/api';
import type { ExchangeRequest, Order } from '@/types';

/** Orders and exchange requests are loaded and saved through the API layer, never straight from storage. */
export interface OrdersState {
  orders: Order[];
  exchanges: ExchangeRequest[];
  loaded: boolean;
}
export type OrdersAction = { type: 'loaded'; orders: Order[]; exchanges: ExchangeRequest[] } | { type: 'orders'; orders: Order[] } | { type: 'exchanges'; exchanges: ExchangeRequest[] };
export const initialOrders: OrdersState = { orders: [], exchanges: [], loaded: false };

export function ordersReducer(state: OrdersState, action: OrdersAction): OrdersState {
  switch (action.type) {
    case 'loaded':
      return { orders: action.orders, exchanges: action.exchanges, loaded: true };
    case 'orders':
      return { ...state, orders: action.orders };
    case 'exchanges':
      return { ...state, exchanges: action.exchanges };
  }
}

interface OrdersApi extends OrdersState {
  createOrder: (payload: CreateOrderPayload) => Promise<Order>;
  advance: (num: string) => Promise<void>;
  createExchange: (payload: CreateExchangePayload) => Promise<void>;
  refresh: () => Promise<void>;
}
const OrdersContext = createContext<OrdersApi | null>(null);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(ordersReducer, initialOrders);

  const refresh = useCallback(async () => {
    const [orders, exchanges] = await Promise.all([api.orders.list(), api.exchanges.list()]);
    dispatch({ type: 'loaded', orders, exchanges });
  }, []);
  useEffect(() => {
    void refresh().catch(() => dispatch({ type: 'loaded', orders: [], exchanges: [] }));
  }, [refresh]);

  const createOrder = useCallback(async (payload: CreateOrderPayload) => {
    const order = await api.orders.create(payload);
    dispatch({ type: 'orders', orders: await api.orders.list() });
    return order;
  }, []);
  const advance = useCallback(async (num: string) => {
    await api.orders.demoAdvance(num);
    dispatch({ type: 'orders', orders: await api.orders.list() });
  }, []);
  const createExchange = useCallback(async (payload: CreateExchangePayload) => {
    await api.exchanges.create(payload);
    dispatch({ type: 'exchanges', exchanges: await api.exchanges.list() });
  }, []);

  const value = useMemo<OrdersApi>(
    () => ({ ...state, createOrder, advance, createExchange, refresh }),
    [state, createOrder, advance, createExchange, refresh],
  );
  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders(): OrdersApi {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error('useOrders must be used inside <OrdersProvider>');
  return ctx;
}
