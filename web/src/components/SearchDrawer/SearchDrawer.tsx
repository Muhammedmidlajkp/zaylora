import { useEffect, useState } from 'react';
import { api } from '@/api';
import { useRegion } from '@/features/region/region';
import { useUi } from '@/features/ui/ui';
import { formatMoney } from '@/lib/format';
import type { Product } from '@/types';
import { ChipLink } from '../Chip/Chip';
import { LineItem } from '../LineItem/LineItem';
import { Sheet, SheetBody } from '../Sheet/Sheet';
import styles from './SearchDrawer.module.css';

/** The search panel: type to see matching pieces; suggestions link to the collection. */
export function SearchDrawer() {
  const { sheet, closeSheet } = useUi();
  const { region } = useRegion();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const q = query.trim().toLowerCase();

  useEffect(() => {
    let cancelled = false;
    void api.search(q).then((r) => {
      if (!cancelled) setResults(r);
    });
    return () => {
      cancelled = true;
    };
  }, [q]);

  // Start fresh each time the panel opens.
  useEffect(() => {
    if (sheet === 'search') setQuery('');
  }, [sheet]);

  return (
    <Sheet id="search" variant="search" labelledBy="search-h" initialFocus="#q">
      <header>
        <h2 id="search-h">Search</h2>
        <button type="button" className={styles.close} onClick={closeSheet}>
          Close<span className="sr"> search</span>
        </button>
      </header>
      <SheetBody>
        <label className="sr" htmlFor="q">Search ZAYLORA</label>
        <input
          className={styles.sinput}
          id="q"
          name="q"
          placeholder="Search pieces, fabrics, lengths"
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className={styles.sugs}>
          <ChipLink to="/collection?cat=purdah" onClick={closeSheet}>Purdah</ChipLink>
          <ChipLink to="/collection?cat=overlayers" onClick={closeSheet}>Overlayers</ChipLink>
          <ChipLink to="/collection?cat=hijabs" onClick={closeSheet}>Hijabs</ChipLink>
          <ChipLink to="/collection?sleeve=full" onClick={closeSheet}>Full sleeve</ChipLink>
          <ChipLink to="/collection" onClick={closeSheet}>Chanderi</ChipLink>
        </div>
        <div id="results" className={styles.results} aria-live="polite">
          {q === '' ? null : results.length > 0 ? (
            results.map((p) => (
              <LineItem key={p.id} compact to={`/product/${p.id}`} img={p.img} alt="" title={p.name} lines={[p.spec]} amount={formatMoney(p.price, region)} />
            ))
          ) : (
            <p className="muted">
              No pieces match “{q}”. Try “purdah” or “full sleeve”, or ask our stylists on WhatsApp.
            </p>
          )}
        </div>
      </SheetBody>
    </Sheet>
  );
}
