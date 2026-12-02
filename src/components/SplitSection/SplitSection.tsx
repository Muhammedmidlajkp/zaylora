import type { ReactNode } from 'react';
import styles from './SplitSection.module.css';

/** Class for a 4:5 photo inside a split section. */
export const splitPortrait = styles.portrait;

interface SplitSectionProps {
  id?: string;
  /** Put the text first on phones and the picture first on desktop. */
  reverse?: boolean;
  /** Thin line above the section. */
  ruled?: boolean;
  as?: 'div' | 'section';
  children: ReactNode;
}

/** A two-column block: picture and text side by side on desktop, stacked on phones. */
export function SplitSection({ id, reverse = false, ruled = false, as: Tag = 'div', children }: SplitSectionProps) {
  const cls = [styles.split, reverse ? styles.rev : '', ruled ? styles.ruled : ''].filter(Boolean).join(' ');
  return (
    <Tag id={id} className={cls}>
      {children}
    </Tag>
  );
}

/** The list of ruled points ("Coverage you can read." ...). */
export function Points({ children }: { children: ReactNode }) {
  return <div className={styles.points}>{children}</div>;
}
