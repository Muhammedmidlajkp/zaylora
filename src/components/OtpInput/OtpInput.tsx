import { useEffect, useRef, type ReactNode } from 'react';
import { digitsOnly } from '@/lib/validate';
import { TextField } from '../Field/Field';

interface OtpInputProps {
  id: string;
  value: string;
  onChange: (digits: string) => void;
  error?: string | null;
  hint?: ReactNode;
  wrapId?: string;
  className?: string;
  /** Move focus into the field when it first appears. */
  focusOnMount?: boolean;
}

/** The 6-digit one-time-code field. Keeps digits only. */
export function OtpInput({ id, value, onChange, error, hint, wrapId, className, focusOnMount = true }: OtpInputProps) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (focusOnMount) ref.current?.focus();
  }, [focusOnMount]);
  return (
    <TextField
      ref={ref}
      id={id}
      wrapId={wrapId}
      className={className}
      label="OTP"
      hint={hint}
      error={error}
      inputMode="numeric"
      maxLength={6}
      placeholder="6-digit code"
      autoComplete="one-time-code"
      value={value}
      onChange={(e) => onChange(digitsOnly(e.target.value))}
    />
  );
}
