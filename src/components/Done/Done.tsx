import type { ReactNode } from 'react';
import styles from './Done.module.css';

/** Centred single-column panel used for "Thank you" and the sign-in card. */
export function Done({ children, variant = 'center' }: { children: ReactNode; variant?: 'center' | 'signin' }) {
  return <div className={`${styles.done} ${variant === 'signin' ? styles.signin : ''}`.trim()}>{children}</div>;
}

/** Add to a Box inside Done so its text is left aligned. */
export const doneBox = styles.left;
