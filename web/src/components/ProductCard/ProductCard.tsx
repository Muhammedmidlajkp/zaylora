import { Link } from 'react-router';
import { useRegion } from '@/features/region/region';
import { formatMoney } from '@/lib/format';
import type { Product } from '@/types';
import { Img } from '../Img/Img';
import styles from './ProductCard.module.css';

const SIZES = '(min-width:900px) 25vw, 50vw';
const WIDTHS = [480, 800, 1200] as const;

/** One piece in a grid: photo (a fabric detail on hover), name, price and the coverage line. Opens /product/:id. */
export function ProductCard({ product: p }: { product: Product }) {
  const { region } = useRegion();
  return (
    <article className={styles.card} data-cat={p.cat}>
      <Link to={`/product/${p.id}`}>
        <div className={styles.ph}>
          <Img name={p.img} alt={p.name} width={800} height={1000} sizes={SIZES} widths={WIDTHS} />
          <Img name={p.hover} alt="" width={800} height={800} sizes={SIZES} widths={WIDTHS} />
        </div>
        <h3>{p.name}</h3>
        <div className={styles.price}>{formatMoney(p.price, region)}</div>
        <div className={styles.spec}>{p.spec}</div>
      </Link>
    </article>
  );
}
