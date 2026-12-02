import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router';
import styles from './Button.module.css';

type Variant = 'primary' | 'ghost';
const cls = (variant: Variant, block: boolean, extra?: string) =>
  [styles.cta, variant === 'ghost' ? styles.ghost : '', block ? styles.block : '', extra ?? ''].filter(Boolean).join(' ');

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  /** Full width, as used for the main action in a form. */
  block?: boolean;
}
/** The main call-to-action button (espresso block, or an outlined "ghost"). */
export function Button({ variant = 'primary', block = false, className, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={cls(variant, block, className)} {...rest} />;
}

interface ButtonLinkProps extends Omit<LinkProps, 'className'> {
  variant?: Variant;
  block?: boolean;
  className?: string;
  children?: ReactNode;
}
/** A link that looks like Button. Use it for navigation. */
export function ButtonLink({ variant = 'primary', block = false, className, ...rest }: ButtonLinkProps) {
  return <Link className={cls(variant, block, className)} {...rest} />;
}

/** An <a> that looks like Button, for links outside the app (WhatsApp). */
export function ButtonAnchor({
  variant = 'primary',
  block = false,
  className,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; block?: boolean }) {
  // eslint-disable-next-line jsx-a11y/anchor-has-content
  return <a className={cls(variant, block, className)} {...rest} />;
}
