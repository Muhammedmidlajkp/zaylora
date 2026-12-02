import { useRef, useState, type FormEvent } from 'react';
import { api } from '@/api';
import { CONFIG } from '@/config';
import { useUi } from '@/features/ui/ui';
import { waLink } from '@/lib/whatsapp';
import { Button } from '../Button/Button';
import { SelectField, TextAreaField, TextField } from '../Field/Field';
import { TextAnchor } from '../TextLink/TextLink';
import styles from './StylingCallForm.module.css';

/** The "Book a styling call" form. Shows a thank-you card once the request has gone through the API. */
export function StylingCallForm() {
  const { toast } = useUi();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [time, setTime] = useState('Morning');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name: boolean; mobile: boolean }>({ name: false, mobile: false });
  const [done, setDone] = useState(false);
  const busy = useRef(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nameOk = name.trim().length > 1;
    const mobileOk = mobile.replace(/\D/g, '').length >= 8;
    setErrors({ name: !nameOk, mobile: !mobileOk });
    if (!nameOk || !mobileOk || busy.current) return;
    busy.current = true;
    try {
      await api.styling.request({ name: name.trim(), mobile, time, message: message.trim() || undefined });
      setDone(true);
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      busy.current = false;
    }
  };

  if (done) {
    return (
      <div className={styles.box} id="ok" role="status">
        <h3>Thank you</h3>
        <p className="muted">We have your request and will be in touch.{CONFIG.DEMO_MODE ? ' (Demo: nothing is sent.)' : ''}</p>
      </div>
    );
  }

  return (
    <form id="call" className={styles.form} noValidate onSubmit={onSubmit}>
      <TextField id="n" wrapId="c-n" label="Name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name ? 'Enter your name.' : null} />
      <TextField
        id="m"
        wrapId="c-m"
        label="Mobile number"
        inputMode="tel"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        error={errors.mobile ? 'Enter your mobile number.' : null}
      />
      <SelectField id="t" label="Preferred time" value={time} onChange={(e) => setTime(e.target.value)}>
        <option>Morning</option>
        <option>Afternoon</option>
        <option>Evening</option>
      </SelectField>
      <TextAreaField
        id="w"
        label="What are you looking for?"
        placeholder="For example: a purdah for everyday, around 56 inches"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <Button type="submit" block>
        Request a call
      </Button>
      <p className={`muted ${styles.chat}`}>
        Prefer to chat?{' '}
        <TextAnchor href={waLink("Hi ZAYLORA, I'd like a styling call.")} target="_blank" rel="noopener noreferrer">
          Message us on WhatsApp
        </TextAnchor>
      </p>
    </form>
  );
}
