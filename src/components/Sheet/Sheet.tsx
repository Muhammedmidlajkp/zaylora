import { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { useUi, type SheetId } from '@/features/ui/ui';
import styles from './Sheet.module.css';

interface SheetProps {
  id: SheetId;
  /** DOM id of the drawer, kept for tests and anchors. */
  domId?: string;
  variant: 'bag' | 'search' | 'filter' | 'tryon';
  labelledBy: string;
  /** CSS selector of the element that gets focus when the drawer opens. Defaults to the first button, link or field. */
  initialFocus?: string;
  children: ReactNode;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea';

/**
 * A drawer: bag, search or filter. While open it traps Tab inside, closes with Esc (handled in UiProvider),
 * moves focus in on open, and the page behind is made inert by the UiProvider.
 */
export function Sheet({ id, domId, variant, labelledBy, initialFocus, children }: SheetProps) {
  const { sheet } = useUi();
  const open = sheet === id;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(() => {
      const root = ref.current;
      const target = (initialFocus ? root?.querySelector<HTMLElement>(initialFocus) : null) ?? root?.querySelector<HTMLElement>(FOCUSABLE);
      target?.focus();
    }, 60);
    return () => clearTimeout(t);
  }, [open, initialFocus]);

  // Keep Tab and Shift+Tab inside the drawer.
  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== 'Tab' || !ref.current) return;
    const items = [...ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.getClientRects().length > 0);
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    // The dialog handles Tab itself to keep focus inside (the standard modal focus-trap pattern).
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <aside
      ref={ref}
      id={domId ?? id}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onKeyDown={onKeyDown}
      data-print-hide
      className={[styles.sheet, styles[variant], open ? styles.open : ''].filter(Boolean).join(' ')}
    >
      {open ? children : null}
    </aside>
  );
}

/** The dark layer behind an open drawer. Clicking it closes the drawer. */
export function Overlay() {
  const { sheet, closeSheet } = useUi();
  // Mouse-only convenience: keyboard users close the drawer with Esc or its Close button.
  return <div id="overlay" aria-hidden="true" data-print-hide className={`${styles.overlay} ${sheet ? styles.overlayOpen : ''}`.trim()} onClick={closeSheet} />;
}

/** The scrolling middle part of a drawer, between its header and footer. */
export function SheetBody({ children, id, className }: { children: ReactNode; id?: string; className?: string }) {
  return (
    <div id={id} className={[styles.body, className ?? ''].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}
