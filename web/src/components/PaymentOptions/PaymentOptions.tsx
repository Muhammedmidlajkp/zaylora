import { payMethodsFor, type PayMethod } from '@/lib/checkout';
import type { Region } from '@/types';
import styles from './PaymentOptions.module.css';

const NOTES: Record<PayMethod, string> = {
  UPI: 'Pay with any UPI app',
  Card: 'Credit or debit card',
  'Cash on delivery': 'Pay when your order arrives (India)',
};

interface PaymentOptionsProps {
  region: Region;
  value: PayMethod;
  onChange: (method: PayMethod) => void;
}

/** UPI / Card / Cash on delivery as bordered radio cards. Cash on delivery is left out for the Gulf. */
export function PaymentOptions({ region, value, onChange }: PaymentOptionsProps) {
  const methods = payMethodsFor(region);
  return (
    <div className={styles.pay} id="pay" role="radiogroup" aria-label="Payment method">
      {methods.map((m) => (
        // eslint-disable-next-line jsx-a11y/label-has-associated-control -- the input is inside the label and its text is in the nested <b>
        <label className={styles.opt} data-on={value === m} key={m} id={m === 'Cash on delivery' ? 'cod-opt' : undefined}>
          <input type="radio" name="pay" value={m} checked={value === m} onChange={() => onChange(m)} />
          <div>
            <b>{m}</b>
            <span>{NOTES[m]}</span>
          </div>
        </label>
      ))}
    </div>
  );
}

/** The single delivery method, shown in the same card style. */
export function StandardDelivery() {
  return (
    <div className={styles.pay} role="radiogroup" aria-label="Delivery method">
      {/* eslint-disable-next-line jsx-a11y/label-has-associated-control -- the input is inside the label and its text is in the nested <b> */}
      <label className={styles.opt} data-on="true">
        <input type="radio" name="ship" checked readOnly />
        <div>
          <b>Standard delivery</b>
          <span id="ship-note">Delivery details are confirmed after you place the order.</span>
        </div>
      </label>
    </div>
  );
}
