import type { OrderStatus } from '@/types';
import styles from './OrderTimeline.module.css';

export const ORDER_STEPS = ['Placed', 'Packed', 'Shipped', 'Delivered'] as const;

/** Four-step order status bar: every step up to the current one is marked. */
export function OrderTimeline({ status }: { status: OrderStatus }) {
  return (
    <div className={styles.timeline} role="group" aria-label="Order status">
      {ORDER_STEPS.map((s, k) => (
        <div key={s} className={k <= status ? styles.on : undefined}>
          {s}
        </div>
      ))}
    </div>
  );
}
