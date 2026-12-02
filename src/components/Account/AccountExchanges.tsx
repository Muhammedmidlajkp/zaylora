import { useState } from 'react';
import { useOrders } from '@/features/orders/orders';
import { useUi } from '@/features/ui/ui';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { SelectField } from '../Field/Field';
import { FieldRow } from '../FieldRow/FieldRow';
import styles from './Account.module.css';

const REASONS: string[] = ['Size is not right', 'Length is not right', 'Something else'];
const SIZES: string[] = ['XS', 'S', 'M', 'L', 'XL'];
const LENGTHS = ['52', '54', '56', '58'];

/** The exchange request form. Remounted (key) after each request so it starts fresh, like the old page. */
function ExchangeForm({ pre }: { pre: number | null }) {
  const { orders, createExchange } = useOrders();
  const { toast } = useUi();
  const [item, setItem] = useState(pre !== null && orders[pre] ? `${pre}:0` : '0:0');
  const [why, setWhy] = useState('Size is not right');
  const [size, setSize] = useState('XS');
  const [len, setLen] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    const [oi = -1, li = -1] = item.split(':').map(Number);
    const line = orders[oi]?.items[li];
    if (!line || busy) return;
    setBusy(true);
    try {
      await createExchange({ item: line.name, why, size, len });
      toast('Exchange requested.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box>
      <h3>Start an exchange</h3>
      <p className={`muted ${styles.intro}`}>Choose the piece, tell us why, and pick the size and length you would like instead.</p>
      <SelectField id="x-item" label="Piece" value={item} onChange={(e) => setItem(e.target.value)}>
        {orders.flatMap((o, oi) =>
          o.items.map((l, li) => (
            <option key={`${oi}:${li}`} value={`${oi}:${li}`}>
              {`${o.num}: ${l.name} (size ${l.size}${l.length ? `, ${l.length} in` : ''})`}
            </option>
          )),
        )}
      </SelectField>
      <SelectField id="x-why" label="Reason" value={why} onChange={(e) => setWhy(e.target.value)}>
        {REASONS.map((r) => (
          <option key={r}>{r}</option>
        ))}
      </SelectField>
      <FieldRow>
        <SelectField id="x-size" label="New size" value={size} onChange={(e) => setSize(e.target.value)}>
          {SIZES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </SelectField>
        <SelectField id="x-len" label="New length (purdah)" value={len} onChange={(e) => setLen(e.target.value)}>
          <option value="">Not needed</option>
          {LENGTHS.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </SelectField>
      </FieldRow>
      <Button id="x-go" onClick={() => void submit()} aria-busy={busy || undefined}>
        Request exchange
      </Button>
    </Box>
  );
}

/** Exchanges tab: the request form and the shopper's earlier requests. */
export function AccountExchanges({ pre }: { pre: number | null }) {
  const { orders, exchanges } = useOrders();
  return (
    <>
      <h2 className={`${styles.h2} ${styles.spaced}`}>Exchanges</h2>
      {orders.length ? (
        <ExchangeForm key={`${exchanges.length}-${pre ?? ''}`} pre={pre} />
      ) : (
        <Box>
          <p className="muted">You can start an exchange once you have an order.</p>
        </Box>
      )}
      {exchanges.length ? (
        <>
          <h3 className={styles.requestsH}>Your requests</h3>
          {exchanges.map((x, i) => (
            <Box key={i}>
              <b>{x.item}</b>
              <div className={`muted ${styles.small}`}>
                {x.why}. New size {x.size}
                {x.len ? `, length ${x.len} in` : ''}
              </div>
              <div className={styles.ok}>Status: Requested</div>
            </Box>
          ))}
        </>
      ) : null}
    </>
  );
}
