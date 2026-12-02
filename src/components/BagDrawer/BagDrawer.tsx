import { useNavigate } from 'react-router';
import { useBag } from '@/features/bag/bag';
import { useRegion } from '@/features/region/region';
import { useUi } from '@/features/ui/ui';
import { describeSelection, formatMoney } from '@/lib/format';
import { waLink } from '@/lib/whatsapp';
import { Button } from '../Button/Button';
import { LineItem, lineItemAction } from '../LineItem/LineItem';
import { Sheet, SheetBody } from '../Sheet/Sheet';
import { TextAnchor, TextButton, TextLink } from '../TextLink/TextLink';
import styles from './BagDrawer.module.css';

/** The slide-in bag: what the shopper has chosen, the subtotal and the way to checkout. */
export function BagDrawer() {
  const { items, subtotal, remove } = useBag();
  const { region } = useRegion();
  const { closeSheet, toast } = useUi();
  const navigate = useNavigate();

  const checkout = () => {
    if (items.length === 0) {
      toast('Your bag is empty.');
      return;
    }
    closeSheet();
    navigate('/checkout');
  };

  return (
    <Sheet id="bag" variant="bag" labelledBy="bag-h">
      <header>
        <h2 id="bag-h">Your bag</h2>
        <button type="button" className={styles.close} onClick={closeSheet}>
          Close<span className="sr"> bag</span>
        </button>
      </header>
      <SheetBody id="bag-body">
        {items.length === 0 ? (
          <div className={styles.empty}>
            Your bag is empty.
            <br />
            <br />
            <TextLink to="/collection" onClick={closeSheet}>Shop new pieces</TextLink>
            <br />
            <br />
            <TextAnchor href={waLink()} target="_blank" rel="noopener noreferrer">Ask our stylists on WhatsApp</TextAnchor>
          </div>
        ) : (
          items.map((l, i) => (
            <LineItem
              key={`${l.id}-${l.size}-${l.length ?? 'x'}`}
              img={l.img}
              alt={l.name}
              title={l.name}
              lines={[describeSelection(l.size, l.length), `Qty ${l.qty}`]}
              amount={formatMoney(l.price * l.qty, region)}
            >
              <TextButton className={lineItemAction} onClick={() => remove(i)}>
                Remove
              </TextButton>
            </LineItem>
          ))
        )}
      </SheetBody>
      <footer>
        <div>
          <div className="caps muted">Subtotal</div>
          <div id="bag-total" className={styles.bagTotal}>{formatMoney(subtotal, region)}</div>
        </div>
        <Button className={styles.grow} id="checkout" onClick={checkout}>
          Checkout
        </Button>
      </footer>
    </Sheet>
  );
}
