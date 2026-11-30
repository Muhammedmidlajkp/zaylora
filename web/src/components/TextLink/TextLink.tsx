import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { Link, type LinkProps } from 'react-router';
import styles from './TextLink.module.css';

const join = (...c: (string | undefined)[]) => c.filter(Boolean).join(' ');

/** Underlined small-caps link used for secondary actions ("View all", "Remove"). */
export function TextLink({ className, ...rest }: LinkProps) {
  return <Link className={join(styles.link, typeof className === 'string' ? className : undefined)} {...rest} />;
}
/** The same look on a plain <a>, for links outside the app (WhatsApp). */
export function TextAnchor({ className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  // eslint-disable-next-line jsx-a11y/anchor-has-content
  return <a className={join(styles.link, className)} {...rest} />;
}
/** The same look on a <button>, for secondary actions that do something on this page. */
export function TextButton({ className, type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={join(styles.link, className)} {...rest} />;
}
