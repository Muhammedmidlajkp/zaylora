import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

/** Which drawer is open. Only one at a time. */
export type SheetId = 'bag' | 'search' | 'filter' | 'tryon';

interface UiApi {
  sheet: SheetId | null;
  openSheet: (id: SheetId) => void;
  closeSheet: () => void;
  toastMessage: string;
  toastVisible: boolean;
  toast: (message: string) => void;
}
const UiContext = createContext<UiApi | null>(null);

/** Everything behind an open drawer is made inert (not clickable, not reachable with Tab). */
const setBackgroundInert = (on: boolean): void => {
  document.querySelectorAll('[data-bg]').forEach((el) => (on ? el.setAttribute('inert', '') : el.removeAttribute('inert')));
};

export function UiProvider({ children }: { children: ReactNode }) {
  const [sheet, setSheet] = useState<SheetId | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const lastFocus = useRef<HTMLElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const openSheet = useCallback((id: SheetId) => {
    lastFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSheet(id);
  }, []);
  const closeSheet = useCallback(() => setSheet(null), []);

  const toast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastVisible(false), 3200);
  }, []);

  // Background inert + scroll lock while a drawer is open; give focus back to the button that opened it afterwards.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (sheet) {
      setBackgroundInert(true);
      const gap = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      if (gap > 0) document.body.style.paddingRight = `${gap}px`;
      wasOpen.current = true;
      return () => {
        setBackgroundInert(false);
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
      };
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      lastFocus.current?.focus();
    }
    return undefined;
  }, [sheet]);

  // Escape closes the open drawer.
  useEffect(() => {
    if (!sheet) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSheet();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [sheet, closeSheet]);

  const value = useMemo<UiApi>(
    () => ({ sheet, openSheet, closeSheet, toastMessage, toastVisible, toast }),
    [sheet, openSheet, closeSheet, toastMessage, toastVisible, toast],
  );
  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi(): UiApi {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error('useUi must be used inside <UiProvider>');
  return ctx;
}
