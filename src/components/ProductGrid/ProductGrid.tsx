import type { Product } from '@/types';
import { ProductCard } from '../ProductCard/ProductCard';
import styles from './ProductGrid.module.css';

interface ProductGridProps {
  products: Product[];
  /** "two" keeps two columns on every screen (used for "Wear it with" and saved pieces). */
  columns?: 'auto' | 'two';
  id?: string;
}

/** Two columns on phones, four on larger screens. */
export function ProductGrid({ products, columns = 'auto', id }: ProductGridProps) {
  return (
    <div id={id} className={`${styles.grid} ${columns === 'two' ? styles.two : ''}`.trim()}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
