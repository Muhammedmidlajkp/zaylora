import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { readStorage, STORAGE_KEYS, writeStorage } from '@/lib/storage';

export interface WishState {
  ids: string[];
  hydrated: boolean;
}
export type WishAction = { type: 'hydrate'; ids: string[] } | { type: 'toggle'; id: string };
export const initialWish: WishState = { ids: [], hydrated: false };

export function wishReducer(state: WishState, action: WishAction): WishState {
  switch (action.type) {
    case 'hydrate':
      return { ids: Array.isArray(action.ids) ? action.ids : [], hydrated: true };
    case 'toggle':
      return { ...state, ids: state.ids.includes(action.id) ? state.ids.filter((x) => x !== action.id) : [...state.ids, action.id] };
  }
}

interface WishApi {
  ids: string[];
  has: (id: string) => boolean;
  toggle: (id: string) => void;
}
const WishContext = createContext<WishApi | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(wishReducer, initialWish);
  useEffect(() => dispatch({ type: 'hydrate', ids: readStorage<string[]>(STORAGE_KEYS.wish, []) }), []);
  useEffect(() => {
    if (state.hydrated) writeStorage(STORAGE_KEYS.wish, state.ids);
  }, [state.hydrated, state.ids]);
  const toggle = useCallback((id: string) => dispatch({ type: 'toggle', id }), []);
  const value = useMemo<WishApi>(() => ({ ids: state.ids, has: (id) => state.ids.includes(id), toggle }), [state.ids, toggle]);
  return <WishContext.Provider value={value}>{children}</WishContext.Provider>;
}

export function useWishlist(): WishApi {
  const ctx = useContext(WishContext);
  if (!ctx) throw new Error('useWishlist must be used inside <WishlistProvider>');
  return ctx;
}
