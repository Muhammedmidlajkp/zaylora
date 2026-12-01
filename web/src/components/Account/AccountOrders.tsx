import { CONFIG } from '@/config';
import { useOrders } from '@/features/orders/orders';
import { describeSelection, formatDate, formatMoney } from '@/lib/format';
import { Box } from '../Box/Box';
import { ButtonLink } from '../Button/Button';
import { LineItem } from '../LineItem/LineItem';
import { OrderTimeline } from '../OrderTimeline/OrderTimeline';
import { TextAnchor, TextButton } from '../TextLink/TextLink';
import styles from './Account.module.css';

/** Orders tab: every order with its status timeline and pieces. */
export function AccountOrders({ onExchange }: { onExchange: (orderIndex: number) => void }) {
  const { orders, advance } = useOrders();

  if (!orders.length) {
    return (
      <>
        <h2 className={styles.h2}>Orders</h2>
        <Box className={styles.emptyBox}>
          <p className="muted">No orders yet.</p>
          <p className={styles.mt16}>
            <ButtonLink to="/collection">Shop new pieces</ButtonLink>
          </p>
        </Box>
      </>
    );
  }

  return (
    <>
      <h2 className={`${styles.h2} ${styles.spaced}`}>Orders</h2>
      {orders.map((o, i) => (
        <Box key={`${o.num}-${i}`}>
          <div className={styles.orderHead}>
            <h3>{o.num}</h3>
            <span className={`muted ${styles.small}`}>
              {formatDate(o.date)} · {formatMoney(o.total, o.region)}
            </span>
          </div>
          <OrderTimeline status={o.status} />
          {o.items.map((l, k) => (
            <LineItem key={k} img={l.img} alt={l.name} title={l.name} lines={[`${describeSelection(l.size, l.length)} · Qty ${l.qty}`]} />
          ))}
          <p className={styles.actions}>
            <TextAnchor
              href="#exchanges"
              onClick={(e) => {
                e.preventDefault();
                onExchange(i);
              }}
            >
              Start an exchange
            </TextAnchor>
            {CONFIG.DEMO_MODE && o.status < 3 ? <TextButton onClick={() => void advance(o.num)}>Demo: move to next step</TextButton> : null}
          </p>
        </Box>
      ))}
    </>
  );
}
