import type { Order } from '@/types';
import { describeSelection, formatMoney } from '@/lib/format';
import { waLink } from '@/lib/whatsapp';
import { Box } from '../Box/Box';
import { ButtonAnchor, ButtonLink } from '../Button/Button';
import { Done, doneBox } from '../Done/Done';
import { LineItem } from '../LineItem/LineItem';
import { SumRow } from '../SumRow/SumRow';
import { TextLink } from '../TextLink/TextLink';
import styles from './OrderPlaced.module.css';

/** "Thank you" panel after checkout: order number, pieces, total and what happens next. */
export function OrderPlaced({ order }: { order: Order }) {
  const money = (n: number) => formatMoney(n, order.region);
  return (
    <Done>
      <span className="diamond" />
      <h1>Thank you. Your order is placed.</h1>
      <p className="muted">
        Order number <b className={styles.num}>{order.num}</b>
      </p>
      <Box className={`${doneBox} ${styles.first}`}>
        <h3>Your pieces</h3>
        {order.items.map((l, i) => (
          <LineItem key={`${l.id}-${i}`} img={l.img} alt={l.name} title={l.name} lines={[`${describeSelection(l.size, l.length)} · Qty ${l.qty}`]} amount={money(l.price * l.qty)} />
        ))}
        <SumRow total label="Total" value={money(order.total)} />
        <p className={`muted ${styles.payNote}`}>
          Payment: {order.pay}. Delivering to {order.city}.
        </p>
      </Box>
      <Box className={doneBox}>
        <h3>What happens next</h3>
        <div className={`${styles.points} ${styles.flush}`}>
          <div>
            <b>1.</b> We pack your order and confirm dispatch.
          </div>
          <div>
            <b>2.</b> {order.wa ? 'We will send updates on WhatsApp.' : 'We will email you updates.'}
          </div>
          <div>
            <b>3.</b> Not the right size or length? Exchanges are easy. <TextLink to="/help#exchanges">How exchanges work</TextLink>
          </div>
        </div>
      </Box>
      <p className={styles.actions}>
        <ButtonLink to="/account#orders">Track your order</ButtonLink>
        <ButtonAnchor variant="ghost" href={waLink(`Hi ZAYLORA, I just placed order ${order.num}. Can you help me?`)} target="_blank" rel="noopener noreferrer">
          Message us on WhatsApp
        </ButtonAnchor>
      </p>
    </Done>
  );
}

/** Shown when there is no order to display. */
export function NoOrder() {
  return (
    <Done>
      <h1>No order found</h1>
      <p className="muted">This is a demo. Place an order from the checkout to see this page.</p>
      <p className={styles.cta}>
        <ButtonLink to="/collection">Shop new pieces</ButtonLink>
      </p>
    </Done>
  );
}
