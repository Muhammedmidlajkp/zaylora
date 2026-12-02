import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { readStorage, STORAGE_KEYS, writeStorage } from '@/lib/storage';
import type { Region } from '@/types';

export interface RegionState {
  region: Region;
  hydrated: boolean;
}
export type RegionAction = { type: 'hydrate'; region: Region } | { type: 'set'; region: Region };

export const initialRegion: RegionState = { region: 'india', hydrated: false };
const clean = (r: unknown): Region => (r === 'gulf' ? 'gulf' : 'india');

export function regionReducer(state: RegionState, action: RegionAction): RegionState {
  switch (action.type) {
    case 'hydrate':
      return { region: clean(action.region), hydrated: true };
    case 'set':
      return { ...state, region: clean(action.region) };
  }
}

interface RegionApi {
  region: Region;
  setRegion: (r: Region) => void;
}
const RegionContext = createContext<RegionApi | null>(null);

export function RegionProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(regionReducer, initialRegion);
  // Read the saved choice after the first render, so the server-rendered HTML and the first client render match.
  useEffect(() => dispatch({ type: 'hydrate', region: readStorage<Region>(STORAGE_KEYS.region, 'india') }), []);
  useEffect(() => {
    if (state.hydrated) writeStorage(STORAGE_KEYS.region, state.region);
  }, [state.hydrated, state.region]);
  const setRegion = useCallback((region: Region) => dispatch({ type: 'set', region }), []);
  const value = useMemo(() => ({ region: state.region, setRegion }), [state.region, setRegion]);
  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>;
}

export function useRegion(): RegionApi {
  const ctx = useContext(RegionContext);
  if (!ctx) throw new Error('useRegion must be used inside <RegionProvider>');
  return ctx;
}
