import type { HTMLAttributes } from 'react';
import styles from './Box.module.css';

/** A thin-bordered panel (orders, exchange requests, "What happens next"). */
export function Box({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={[styles.box, className ?? ''].filter(Boolean).join(' ')} {...rest} />;
}
