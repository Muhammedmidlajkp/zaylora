import type { ReactNode } from 'react';
import styles from './PageHead.module.css';

interface PageHeadProps {
  /** Centre the block (the Atelier page). */
  centered?: boolean;
  children: ReactNode;
}

/** The big page heading block with its intro line. */
export function PageHead({ centered = false, children }: PageHeadProps) {
  return <div className={centered ? `${styles.pagehead} ${styles.centered}` : styles.pagehead}>{children}</div>;
}
