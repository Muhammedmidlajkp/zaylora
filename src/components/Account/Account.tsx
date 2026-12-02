import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useOrders } from '@/features/orders/orders';
import { useSession } from '@/features/session/session';
import { AccountDetails } from './AccountDetails';
import { AccountExchanges } from './AccountExchanges';
import { AccountOrders } from './AccountOrders';
import { AccountSaved } from './AccountSaved';
import { AccountSignIn } from './AccountSignIn';
import styles from './Account.module.css';

const TABS = [
  ['orders', 'Orders'],
  ['exchanges', 'Exchanges'],
  ['wishlist', 'Saved'],
  ['details', 'Details'],
] as const;
type Tab = (typeof TABS)[number][0];
const isTab = (s: string): s is Tab => TABS.some(([k]) => k === s);

/** The account page: sign in, then Orders / Exchanges / Saved / Details. The tab lives in the URL hash (/account#exchanges). */
export function Account() {
  const { user, hydrated } = useSession();
  const { loaded } = useOrders();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const raw = hash.slice(1);
  const tab: Tab = isTab(raw) ? raw : 'orders';
  const [pre, setPre] = useState<number | null>(null);

  // Wait for the saved session and orders so a signed-in shopper never sees the sign-in form flash.
  if (!hydrated || (user && !loaded)) return null;
  if (!user) return <AccountSignIn />;

  const show = (k: Tab, preOrder: number | null = null) => {
    setPre(preOrder);
    void navigate({ hash: '#' + k }, { replace: true, preventScrollReset: true });
  };

  return (
    <div className={styles.acct}>
      <nav aria-label="Account">
        {TABS.map(([k, label]) => (
          <button key={k} type="button" data-t={k} aria-pressed={k === tab} onClick={() => show(k)}>
            {label}
          </button>
        ))}
      </nav>
      <section id="panel">
        {tab === 'exchanges' ? (
          <AccountExchanges pre={pre} />
        ) : tab === 'wishlist' ? (
          <AccountSaved />
        ) : tab === 'details' ? (
          <AccountDetails />
        ) : (
          <AccountOrders onExchange={(i) => show('exchanges', i)} />
        )}
      </section>
    </div>
  );
}
