import { useSyncExternalStore } from 'react';

const subscribe = (): (() => void) => () => {};

/**
 * false while React takes over the prerendered HTML, true right after.
 * Use it for anything that depends on the URL query or the browser, so the first render matches the static HTML exactly.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
