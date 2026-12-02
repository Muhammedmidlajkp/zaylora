import type { ReactNode } from 'react';
import styles from './FieldRow.module.css';

/** Two fields side by side from 600px up, stacked below. */
export function FieldRow({ children }: { children: ReactNode }) {
  return <div className={styles.two}>{children}</div>;
}
