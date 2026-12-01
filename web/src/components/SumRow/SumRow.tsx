import type { ReactNode } from 'react';
import styles from './SumRow.module.css';

interface SumRowProps {
  label: ReactNode;
  value: ReactNode;
  /** The bold total row with a rule above it. */
  total?: boolean;
  className?: string;
}

/** One label/amount row of an order summary (Subtotal, Delivery, Total). */
export function SumRow({ label, value, total = false, className }: SumRowProps) {
  return (
    <div className={[styles.row, total ? styles.t : '', className ?? ''].filter(Boolean).join(' ')}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
