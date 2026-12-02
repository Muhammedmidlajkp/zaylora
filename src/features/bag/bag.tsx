import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { readStorage, STORAGE_KEYS, writeStorage } from '@/lib/storage';
import type { BagItem, Product } from '@/types';

export interface BagState {
  items: BagItem[];
  hydrated: boolean;
}
export type BagAction =
  | { type: 'hydrate'; items: BagItem[] }
  | { type: 'add'; product: Product; size: string; length: number | null }
  | { type: 'remove'; index: number }
  | { type: 'setQty'; index: number; qty: number }
  | { type: 'clear' };

export const initialBag: BagState = { items: [], hydrated: false };

export function bagReducer(state: BagState, action: BagAction): BagState {
  switch (action.type) {
    case 'hydrate':
      return { items: Array.isArray(action.items) ? action.items : [], hydrated: true };
    case 'add': {
      const { product: p, size, length } = action;
      const i = state.items.findIndex((l) => l.id === p.id && l.size === size && l.length === length);
      if (i >= 0) return { ...state, items: state.items.map((l, k) => (k === i ? { ...l, qty: l.qty + 1 } : l)) };
      const item: BagItem = { id: p.id, name: p.name, price: p.price, img: p.img, size, length, qty: 1 };
      return { ...state, items: [...state.items, item] };
    }
    case 'remove':
      return { ...state, items: state.items.filter((_, k) => k !== action.index) };
    case 'setQty':
      return action.qty < 1
        ? { ...state, items: state.items.filter((_, k) => k !== action.index) }
        : { ...state, items: state.items.map((l, k) => (k === action.index ? { ...l, qty: action.qty } : l)) };
    case 'clear':
      return { ...state, items: [] };
  }
}

export const bagCount = (items: BagItem[]): number => items.reduce((n, l) => n + l.qty, 0);
export const bagSubtotal = (items: BagItem[]): number => items.reduce((n, l) => n + l.price * l.qty, 0);

interface BagApi {
  items: BagItem[];
  /** false until the saved bag has been read from storage (avoids flashing an empty bag). */
  hydrated: boolean;
  count: number;
  subtotal: number;
  add: (product: Product, size: string, length: number | null) => void;
  remove: (index: number) => void;
  setQty: (index: number, qty: number) => void;
  clear: () => void;
}
const BagContext = createContext<BagApi | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bagReducer, initialBag);
  useEffect(() => dispatch({ type: 'hydrate', items: readStorage<BagItem[]>(STORAGE_KEYS.bag, []) }), []);
  useEffect(() => {
    if (state.hydrated) writeStorage(STORAGE_KEYS.bag, state.items);
  }, [state.hydrated, state.items]);

  const add = useCallback((product: Product, size: string, length: number | null) => dispatch({ type: 'add', product, size, length }), []);
  const remove = useCallback((index: number) => dispatch({ type: 'remove', index }), []);
  const setQty = useCallback((index: number, qty: number) => dispatch({ type: 'setQty', index, qty }), []);
  const clear = useCallback(() => dispatch({ type: 'clear' }), []);
  const value = useMemo<BagApi>(
    () => ({ items: state.items, hydrated: state.hydrated, count: bagCount(state.items), subtotal: bagSubtotal(state.items), add, remove, setQty, clear }),
    [state.items, state.hydrated, add, remove, setQty, clear],
  );
  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): BagApi {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error('useBag must be used inside <BagProvider>');
  return ctx;
}
