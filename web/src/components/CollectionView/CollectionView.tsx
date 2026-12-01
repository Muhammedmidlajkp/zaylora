import { ProductGrid } from '../ProductGrid/ProductGrid';
import { Button } from '../Button/Button';
import { CategoryTabs } from '../CategoryTabs/CategoryTabs';
import { TextAnchor, TextButton } from '../TextLink/TextLink';
import { activeKeys, TAG_LABELS, type ProductFilters } from '@/lib/filters';
import { waLink } from '@/lib/whatsapp';
import type { CategoryTab, Product } from '@/types';
import styles from './CollectionView.module.css';

interface CollectionViewProps {
  filters: ProductFilters;
  products: Product[];
  onCategory: (cat: CategoryTab) => void;
  onOpenFilter: () => void;
  /** Takes one tag key such as "length:ankle" off the filters. */
  onRemoveTag: (key: string) => void;
  onUndo: () => void;
}

/** Everything on the collection page except the filter drawer: title, tabs, filter button and tags, count, grid, undo line. */
export function CollectionView({ filters, products, onCategory, onOpenFilter, onRemoveTag, onUndo }: CollectionViewProps) {
  const n = products.length;
  return (
    <>
      <div className={styles.titleRow}>
        <h1>All pieces</h1>
      </div>
      <CategoryTabs value={filters.cat} onChange={onCategory} />
      <div className={styles.toolsRow}>
        <div className={styles.left}>
          <Button variant="ghost" id="open-filter" className={styles.filterBtn} onClick={onOpenFilter}>
            Filter
          </Button>
          <div className={styles.removable} id="applied" role="group" aria-label="Applied filters">
            {activeKeys(filters).map((key) => (
              <button key={key} type="button" data-r={key} aria-label={`Remove ${TAG_LABELS[key] ?? key}`} onClick={() => onRemoveTag(key)}>
                {TAG_LABELS[key] ?? key}
              </button>
            ))}
          </div>
        </div>
        <div className={`muted ${styles.count}`} id="count" aria-live="polite">
          {`${n} ${n === 1 ? 'piece' : 'pieces'}`}
        </div>
      </div>

      <h2 className="sr">Pieces</h2>
      <ProductGrid id="grid" products={products} />
      {n === 0 && (
        <div className={styles.undo} id="undo">
          <p>No pieces match all of these.</p>
          <p>
            <TextButton id="undo-btn" onClick={onUndo}>
              Remove the last filter
            </TextButton>
          </p>
        </div>
      )}

      <p className={`muted ${styles.closing}`}>
        Not sure of your length?{' '}
        <TextAnchor href={waLink()} target="_blank" rel="noopener noreferrer">
          Ask our stylists on WhatsApp
        </TextAnchor>
      </p>
    </>
  );
}
