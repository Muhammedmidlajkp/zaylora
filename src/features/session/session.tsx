import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { readStorage, STORAGE_KEYS, writeStorage } from '@/lib/storage';
import type { Session, UserDetails } from '@/types';

export interface SessionState {
  user: Session | null;
  details: UserDetails;
  hydrated: boolean;
}
export type SessionAction =
  | { type: 'hydrate'; user: Session | null; details: UserDetails }
  | { type: 'signIn'; mobile: string }
  | { type: 'signOut' }
  | { type: 'saveDetails'; details: UserDetails };
export const initialSession: SessionState = { user: null, details: {}, hydrated: false };

export function sessionReducer(state: SessionState, action: SessionAction): SessionState {
  switch (action.type) {
    case 'hydrate':
      return { user: action.user, details: action.details ?? {}, hydrated: true };
    case 'signIn':
      return { ...state, user: { mobile: action.mobile } };
    case 'signOut':
      return { ...state, user: null };
    case 'saveDetails':
      return { ...state, details: action.details };
  }
}

interface SessionApi {
  user: Session | null;
  details: UserDetails;
  hydrated: boolean;
  signIn: (mobile: string) => void;
  signOut: () => void;
  saveDetails: (details: UserDetails) => void;
}
const SessionContext = createContext<SessionApi | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(sessionReducer, initialSession);
  useEffect(
    () =>
      dispatch({
        type: 'hydrate',
        user: readStorage<Session | null>(STORAGE_KEYS.user, null),
        details: readStorage<UserDetails>(STORAGE_KEYS.details, {}),
      }),
    [],
  );
  useEffect(() => {
    if (!state.hydrated) return;
    writeStorage(STORAGE_KEYS.user, state.user);
    writeStorage(STORAGE_KEYS.details, state.details);
  }, [state.hydrated, state.user, state.details]);

  const signIn = useCallback((mobile: string) => dispatch({ type: 'signIn', mobile }), []);
  const signOut = useCallback(() => dispatch({ type: 'signOut' }), []);
  const saveDetails = useCallback((details: UserDetails) => dispatch({ type: 'saveDetails', details }), []);
  const value = useMemo<SessionApi>(
    () => ({ user: state.user, details: state.details, hydrated: state.hydrated, signIn, signOut, saveDetails }),
    [state.user, state.details, state.hydrated, signIn, signOut, saveDetails],
  );
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionApi {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used inside <SessionProvider>');
  return ctx;
}
