import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { Link, type LinkProps } from 'react-router';
import styles from './Chip.module.css';

const join = (...c: (string | undefined)[]) => c.filter(Boolean).join(' ');

/** A toggle chip (size, filter option). `pressed` is announced to screen readers. */
export function Chip({ className, pressed, type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { pressed?: boolean }) {
  return <button type={type} aria-pressed={pressed} className={join(styles.chip, className)} {...rest} />;
}
/** A chip that links to a page ("Full sleeve" on the home page). */
export function ChipLink({ className, ...rest }: LinkProps) {
  return <Link className={join(styles.chip, typeof className === 'string' ? className : undefined)} {...rest} />;
}
export function ChipAnchor({ className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  // eslint-disable-next-line jsx-a11y/anchor-has-content
  return <a className={join(styles.chip, className)} {...rest} />;
}
