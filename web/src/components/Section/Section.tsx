import type { ReactNode } from 'react';
import styles from './Section.module.css';

interface SectionProps {
  id?: string;
  labelledBy: string;
  /** No space above (used when a hairline or the section before already gives it). */
  flush?: boolean;
  children: ReactNode;
}

/** A home page section: page margins and vertical rhythm. */
export function Section({ id, labelledBy, flush = false, children }: SectionProps) {
  return (
    <section id={id} className={`${styles.sec} ${flush ? styles.flush : ''} wrap`.replace(/\s+/g, ' ')} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}

/** Section title on the left, an optional link on the right. */
export function SectionHead({ children }: { children: ReactNode }) {
  return <div className={styles.head}>{children}</div>;
}
