import type { ReactNode } from 'react';
import styles from './Accordion.module.css';

interface AccordionProps {
  id?: string;
  title: ReactNode;
  /** Controlled open state (for example when a link opens this item). Leave out for a plain item. */
  open?: boolean;
  defaultOpen?: boolean;
  onToggle?: (open: boolean) => void;
  children: ReactNode;
  /** Hidden when false, used by the help search. */
  visible?: boolean;
}

/** One question/answer or "+ more" item, built on the native <details> element so it works with the keyboard. */
export function Accordion({ id, title, open, defaultOpen, onToggle, children, visible = true }: AccordionProps) {
  return (
    <details
      id={id}
      className={styles.details}
      hidden={!visible}
      {...(open !== undefined ? { open } : { open: defaultOpen })}
      onToggle={(e) => onToggle?.((e.currentTarget as HTMLDetailsElement).open)}
    >
      <summary>{title}</summary>
      <p>{children}</p>
    </details>
  );
}
