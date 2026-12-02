import { useState } from 'react';
import { api, ApiError } from '@/api';
import { CONFIG } from '@/config';
import { useSession } from '@/features/session/session';
import { digitsOnly } from '@/lib/validate';
import { Button } from '../Button/Button';
import { Done } from '../Done/Done';
import { TextField } from '../Field/Field';
import { OtpInput } from '../OtpInput/OtpInput';
import styles from './Account.module.css';

const MOBILE_ERR = 'Enter a 10-digit mobile number.';
const OTP_ERR = 'That code is not right.';

/** Sign in with a mobile number and a one-time code. One button (#go) drives both steps. */
export function AccountSignIn() {
  const { signIn } = useSession();
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [sent, setSent] = useState(false);
  const [mobileErr, setMobileErr] = useState(false);
  const [otpErr, setOtpErr] = useState(false);
  const [busy, setBusy] = useState(false);

  const go = async () => {
    if (busy) return;
    const m = digitsOnly(mobile);
    setBusy(true);
    try {
      if (!sent) {
        if (m.length !== 10) {
          setMobileErr(true);
          return;
        }
        setMobileErr(false);
        await api.otp.send(m);
        setSent(true);
        return;
      }
      await api.otp.verify(m, otp);
      signIn(m);
    } catch (e) {
      if (e instanceof ApiError && e.code === 'INVALID_PHONE') setMobileErr(true);
      else setOtpErr(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Done variant="signin">
      <h1>Sign in</h1>
      <p className="muted">Use your mobile number. We will send a one-time code.</p>
      <TextField
        id="m"
        wrapId="f-m"
        className={styles.mobileField}
        label="Mobile number"
        inputMode="numeric"
        maxLength={10}
        placeholder="10-digit mobile number"
        autoComplete="tel-national"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        error={mobileErr ? MOBILE_ERR : null}
      />
      {sent ? (
        <OtpInput
          id="o"
          wrapId="f-o"
          value={otp}
          onChange={setOtp}
          hint={CONFIG.DEMO_MODE ? `Demo: use code ${CONFIG.DEMO_OTP}` : undefined}
          error={otpErr ? OTP_ERR : null}
        />
      ) : null}
      <Button block id="go" onClick={() => void go()} aria-busy={busy || undefined}>
        {sent ? 'Verify and sign in' : 'Send OTP'}
      </Button>
    </Done>
  );
}
