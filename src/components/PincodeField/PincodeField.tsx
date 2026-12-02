import { useEffect, useRef, useState } from 'react';
import { api, type PincodeResult } from '@/api';
import { digitsOnly } from '@/lib/validate';
import type { Region } from '@/types';
import { TextField } from '../Field/Field';

const HINT_DEFAULT = 'Your city and state are filled in for you.';
const HINT_FOUND = '✓ City and state filled in';
const HINT_MISSING = 'We could not find that pincode in the demo. Type your city and state.';

interface PincodeFieldProps {
  region: Region;
  value: string;
  onChange: (digits: string) => void;
  /** Called with the city and state when a 6-digit Indian pincode is found. */
  onFound: (place: PincodeResult) => void;
  error?: string | null;
  className?: string;
}

/**
 * Pincode (India) or optional postcode (Gulf). In India a full 6-digit pincode is looked up
 * through the API and the city and state are filled in.
 */
export function PincodeField({ region, value, onChange, onFound, error, className }: PincodeFieldProps) {
  const gulf = region === 'gulf';
  const [hint, setHint] = useState(HINT_DEFAULT);
  const latest = useRef('');
  const found = useRef(onFound);
  useEffect(() => {
    found.current = onFound;
  }, [onFound]);

  const change = (raw: string) => {
    const v = digitsOnly(raw);
    onChange(v);
    latest.current = v;
    if (gulf || v.length !== 6) return;
    void api.pincode
      .lookup(v)
      .then((place) => {
        if (latest.current !== v) return;
        if (place) {
          found.current(place);
          setHint(HINT_FOUND);
        } else {
          setHint(HINT_MISSING);
        }
      })
      .catch(() => {
        if (latest.current === v) setHint(HINT_MISSING);
      });
  };

  return (
    <TextField
      id="pin"
      wrapId="f-pin"
      className={className}
      label={gulf ? 'Postcode (optional)' : 'Pincode'}
      hint={gulf ? undefined : <span id="pin-hint">{hint}</span>}
      error={error}
      inputMode="numeric"
      maxLength={6}
      placeholder="6 digits"
      autoComplete="postal-code"
      value={value}
      onChange={(e) => change(e.target.value)}
    />
  );
}
