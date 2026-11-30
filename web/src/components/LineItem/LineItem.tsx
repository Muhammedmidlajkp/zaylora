import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Img } from '../Img/Img';
import styles from './LineItem.module.css';

interface LineItemProps {
  img: string;
  /** Alt text for the photo. Empty for purely decorative thumbnails. */
  alt: string;
  title: string;
  /** Grey detail lines under the title. */
  lines?: ReactNode[];
  /** Right-hand amount, already formatted. */
  amount?: ReactNode;
  /** Actions under the lines ("Remove"). */
  children?: ReactNode;
  /** Small row used in search results. */
  compact?: boolean;
  /** Muted divider colour used inside the order summary box. */
  onSummary?: boolean;
  /** Makes the whole row a link. */
  to?: string;
}

/** A picture, a name, a few detail lines and an amount: used in the bag, search, checkout summary and orders. */
export function LineItem({ img, alt, title, lines = [], amount, children, compact = false, onSummary = false, to }: LineItemProps) {
  const cls = [styles.item, compact ? styles.compact : '', onSummary ? styles.onSummary : ''].filter(Boolean).join(' ');
  const body = (
    <>
      <Img
        name={img}
        alt={alt}
        width={compact ? 56 : 72}
        height={compact ? 70 : 90}
        sizes={compact ? '56px' : '72px'}
        widths={[480]}
      />
      <div>
        <h4>{title}</h4>
        {lines.map((l, i) => (
          <div className={styles.s} key={i}>
            {l}
          </div>
        ))}
        {children}
      </div>
      {amount !== undefined ? <div className={styles.amt}>{amount}</div> : <div />}
    </>
  );
  return to ? (
    <Link className={cls} to={to}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/** Class for an action button inside a LineItem so it gets the compact spacing. */
export const lineItemAction = styles.rm;
