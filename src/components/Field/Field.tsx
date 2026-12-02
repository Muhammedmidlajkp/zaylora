import type { InputHTMLAttributes, ReactNode, Ref, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import styles from './Field.module.css';

interface FieldShellProps {
  id: string;
  label: ReactNode;
  /** Small helper text under the control. */
  hint?: ReactNode;
  /** Error message. When set the field is marked invalid and the message is announced. */
  error?: string | null;
  /** Hide the visible label (still read by screen readers). */
  hideLabel?: boolean;
  className?: string;
  children: ReactNode;
  /** Id for the wrapper, kept for tests and anchors. */
  wrapId?: string;
}

/** Label + control + hint + error, the way every form on the site is laid out. */
export function FieldShell({ id, label, hint, error, hideLabel, className, children, wrapId }: FieldShellProps) {
  const joined = [styles.field, error ? styles.bad : '', className ?? ''].filter(Boolean).join(' ');
  return (
    <div className={joined} id={wrapId}>
      <label htmlFor={id} className={hideLabel ? 'sr' : undefined}>
        {label}
      </label>
      {children}
      {hint ? <span className={styles.hint}>{hint}</span> : null}
      {error ? (
        <span className={styles.err} id={`${id}-error`} role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}

type Shared = Omit<FieldShellProps, 'children'>;

export function TextField({ id, label, hint, error, hideLabel, className, wrapId, ref, ...input }: Shared & InputHTMLAttributes<HTMLInputElement> & { ref?: Ref<HTMLInputElement> }) {
  return (
    <FieldShell {...{ id, label, hint, error, hideLabel, className, wrapId }}>
      <input ref={ref} id={id} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} {...input} />
    </FieldShell>
  );
}

export function SelectField({ id, label, hint, error, hideLabel, className, wrapId, children, ...select }: Shared & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <FieldShell {...{ id, label, hint, error, hideLabel, className, wrapId }}>
      <select id={id} {...select}>
        {children}
      </select>
    </FieldShell>
  );
}

export function TextAreaField({ id, label, hint, error, hideLabel, className, wrapId, ...area }: Shared & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldShell {...{ id, label, hint, error, hideLabel, className, wrapId }}>
      <textarea id={id} {...area} />
    </FieldShell>
  );
}
