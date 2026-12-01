import { useCallback, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { api, ApiError, type PincodeResult } from '@/api';
import { CONFIG } from '@/config';
import { useBag } from '@/features/bag/bag';
import { useOrders } from '@/features/orders/orders';
import { useRegion } from '@/features/region/region';
import { useUi } from '@/features/ui/ui';
import { CHECKOUT_ERRORS, firstCheckoutError, validateCheckout, type CheckoutField, type PayMethod } from '@/lib/checkout';
import { describeSelection, formatMoney } from '@/lib/format';
import { digitsOnly, isMobile10 } from '@/lib/validate';
import { Button } from '../Button/Button';
import { TextField } from '../Field/Field';
import { FieldRow } from '../FieldRow/FieldRow';
import { LineItem } from '../LineItem/LineItem';
import { OtpInput } from '../OtpInput/OtpInput';
import { PaymentOptions, StandardDelivery } from '../PaymentOptions/PaymentOptions';
import { PincodeField } from '../PincodeField/PincodeField';
import { SumRow } from '../SumRow/SumRow';
import { TextButton, TextLink } from '../TextLink/TextLink';
import styles from './Checkout.module.css';

type Errors = Partial<Record<CheckoutField | 'otp', string>>;

/** The checkout page: contact (OTP in India), delivery, payment, and the order summary. */
export function Checkout() {
  const { region } = useRegion();
  const gulf = region === 'gulf';
  const bag = useBag();
  const { createOrder } = useOrders();
  const { toast } = useUi();
  const navigate = useNavigate();
  const money = (n: number) => formatMoney(n, region);

  const [mobile, setMobile] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [verified, setVerified] = useState(false);
  const [gmobile, setGmobile] = useState('');
  const [gemail, setGemail] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [addr, setAddr] = useState('');
  const [pin, setPin] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pay, setPay] = useState<PayMethod>('UPI');
  const [upi, setUpi] = useState('demo@upi');
  const [gstOpen, setGstOpen] = useState(false);
  const [gstin, setGstin] = useState('');
  const [waUpd, setWaUpd] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const sending = useRef(false);

  // Cash on delivery is India only: switching to the Gulf moves the choice back to UPI (as the old page did).
  if (gulf && pay === 'Cash on delivery') setPay('UPI');

  const setError = (field: keyof Errors, message: string | null) =>
    setErrors((e) => {
      const next = { ...e };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });

  const sendOtp = async () => {
    if (!isMobile10(mobile)) {
      setError('mobile', CHECKOUT_ERRORS.mobile);
      return;
    }
    setError('mobile', null);
    if (sending.current) return;
    sending.current = true;
    // Like the old page, the code field and the message appear at once; a failed send takes them back.
    setOtpSent(true);
    toast(CONFIG.DEMO_MODE ? 'OTP sent (demo code 123456).' : 'We have sent you a code.');
    try {
      await api.otp.send(mobile);
    } catch (err) {
      setOtpSent(false);
      setError('mobile', err instanceof ApiError ? err.message : CHECKOUT_ERRORS.mobile);
    } finally {
      sending.current = false;
    }
  };

  const changeOtp = (code: string) => {
    setOtp(code);
    if (code.length !== 6) return;
    api.otp.verify(mobile, code).then(
      () => {
        setVerified(true);
        setError('otp', null);
      },
      () => {
        setVerified(false);
        setError('otp', CHECKOUT_ERRORS.otp);
      },
    );
  };

  const changeMobile = (v: string) => {
    // A verified number that is edited must be verified again.
    if (verified && digitsOnly(v) !== digitsOnly(mobile)) {
      setVerified(false);
      setOtpSent(false);
      setOtp('');
    }
    setMobile(v);
  };

  const fillPlace = useCallback((place: PincodeResult) => {
    setCity(place.city);
    setState(place.state);
    setErrors((e) => {
      const next = { ...e };
      delete next.pin;
      return next;
    });
  }, []);

  const addSample = async () => {
    const p = await api.products.get('mehr');
    if (p) bag.add(p, 'M', 56);
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    if (!bag.items.length) {
      toast('Add something to your bag first.');
      return;
    }
    const found = validateCheckout({ region, mobile, mobileVerified: verified, gmobile, gemail, name, addr, pin, city, state });
    setErrors((prev) => (prev.otp ? { ...found, otp: prev.otp } : found));
    const first = firstCheckoutError(found);
    if (first) {
      const wrap = document.getElementById(`f-${first}`);
      wrap?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      wrap?.querySelector('input')?.focus({ preventScroll: true });
      return;
    }
    setBusy(true);
    try {
      const order = await createOrder({
        items: bag.items,
        region,
        pay,
        name,
        address: addr,
        city,
        state,
        contact: gulf ? gmobile : mobile,
        gstin: !gulf && gstin.trim() ? gstin.trim() : undefined,
        whatsappUpdates: waUpd,
      });
      bag.clear();
      void navigate(`/confirmation?o=${encodeURIComponent(order.num)}`);
    } catch (err) {
      toast(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.');
      setBusy(false);
    }
  };

  const sub = bag.subtotal;

  return (
    <div className={styles.co} id="co">
      <form id="form" noValidate onSubmit={(e) => void submit(e)}>
        <h1>Checkout</h1>
        <p className="muted" id="region-note">
          {gulf ? 'Shipping to the Gulf. Delivery details are confirmed at order time.' : 'Shipping across India.'}
        </p>

        <h2>
          <span className={styles.n}>1</span>Contact
        </h2>
        {gulf ? (
          <div id="contact-gulf">
            <FieldRow>
              <TextField id="gmobile" wrapId="f-gmobile" label="Mobile number" inputMode="tel" placeholder="+971 50 000 0000" autoComplete="tel" value={gmobile} onChange={(e) => setGmobile(e.target.value)} error={errors.gmobile} />
              <TextField id="gemail" wrapId="f-gemail" label="Email" type="email" placeholder="you@example.com" autoComplete="email" value={gemail} onChange={(e) => setGemail(e.target.value)} error={errors.gemail} />
            </FieldRow>
          </div>
        ) : (
          <div id="contact-in">
            <TextField id="mobile" wrapId="f-mobile" label="Mobile number" inputMode="numeric" maxLength={10} placeholder="10-digit mobile number" autoComplete="tel-national" value={mobile} onChange={(e) => changeMobile(e.target.value)} error={errors.mobile} />
            {/* The row stays in the page (empty) once verified: it stops the margins around it collapsing, as on the old page. */}
            <div className={styles.otpRow}>
              {verified ? null : (
                <Button variant="ghost" id="send-otp" onClick={() => void sendOtp()}>
                  Send OTP
                </Button>
              )}
              {otpSent && !verified ? <OtpInput id="otp" wrapId="f-otp" className={styles.otpField} value={otp} onChange={changeOtp} error={errors.otp} /> : null}
            </div>
            {otpSent && !verified && CONFIG.DEMO_MODE ? (
              <p className={`muted ${styles.otpHint}`} id="otp-hint">
                Demo: use code <b>123456</b>.
              </p>
            ) : null}
            {verified ? (
              <p className={styles.ok} id="otp-ok" role="status">
                ✓ Mobile number verified
              </p>
            ) : null}
          </div>
        )}
        <TextField
          id="email"
          label={
            <>
              Email <span className={`muted ${styles.labelNote}`}>(optional, for your receipt)</span>
            </>
          }
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <h2>
          <span className={styles.n}>2</span>Delivery
        </h2>
        <TextField id="name" wrapId="f-name" label="Full name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
        <TextField id="addr" wrapId="f-addr" label="Address" autoComplete="street-address" placeholder="House, street, area" value={addr} onChange={(e) => setAddr(e.target.value)} error={errors.addr} />
        <FieldRow>
          <PincodeField region={region} value={pin} onChange={setPin} onFound={fillPlace} error={gulf ? undefined : errors.pin} />
          <TextField id="city" wrapId="f-city" label="City" autoComplete="address-level2" value={city} onChange={(e) => setCity(e.target.value)} error={errors.city} />
        </FieldRow>
        <TextField id="state" wrapId="f-state" label={gulf ? 'Emirate / region' : 'State'} autoComplete="address-level1" value={state} onChange={(e) => setState(e.target.value)} error={errors.state} />
        <StandardDelivery />

        <h2>
          <span className={styles.n}>3</span>Payment
        </h2>
        <PaymentOptions region={region} value={pay} onChange={setPay} />
        {pay === 'UPI' ? <TextField id="upi" wrapId="upi-field" className={styles.upiField} label="UPI ID" placeholder="name@bank" value={upi} onChange={(e) => setUpi(e.target.value)} /> : null}

        {gulf ? null : (
          <>
            <p className={styles.gstRow}>
              <TextButton id="gst-toggle" aria-expanded={gstOpen} aria-controls="gst" onClick={() => setGstOpen((o) => !o)}>
                Add GSTIN (optional)
              </TextButton>
            </p>
            {gstOpen ? <TextField id="gstin" wrapId="gst" label="GSTIN" placeholder="15-character GSTIN" maxLength={15} value={gstin} onChange={(e) => setGstin(e.target.value)} /> : null}
          </>
        )}
        <label className={styles.check}>
          <input type="checkbox" id="wa-upd" checked={waUpd} onChange={(e) => setWaUpd(e.target.checked)} /> <span>Send my order updates on WhatsApp.</span>
        </label>

        <Button type="submit" block id="place" aria-busy={busy || undefined}>
          Place order
        </Button>
        {CONFIG.DEMO_MODE ? <p className={`muted ${styles.demoNote}`}>This is a demo store. No payment is taken and nothing is shipped.</p> : null}
      </form>

      <aside className={styles.summary} aria-label="Order summary">
        <h2>Order summary</h2>
        <div id="lines">
          {!bag.hydrated ? null : bag.items.length === 0 ? (
            <>
              <p className={`muted ${styles.empty}`}>Your bag is empty.</p>
              <Button variant="ghost" id="addsample" onClick={() => void addSample()}>
                Add a sample item
              </Button>{' '}
              <TextLink className={styles.shop} to="/collection">
                Shop
              </TextLink>
            </>
          ) : (
            bag.items.map((l, i) => (
              <LineItem key={`${l.id}-${l.size}-${l.length ?? ''}-${i}`} onSummary img={l.img} alt={l.name} title={l.name} lines={[`${describeSelection(l.size, l.length)} · Qty ${l.qty}`]} amount={money(l.price * l.qty)} />
            ))
          )}
        </div>
        <div id="totals">
          {bag.items.length ? (
            <>
              <SumRow label="Subtotal" value={money(sub)} />
              <SumRow label="Delivery" value="Confirmed after order" />
              <SumRow total label="Total" value={money(sub)} />
            </>
          ) : null}
        </div>
      </aside>
    </div>
  );
}
