import { useEffect, useState } from 'react';
import { api } from '@/api';
import { useWishlist } from '@/features/wishlist/wishlist';
import type { Product } from '@/types';
import { Box } from '../Box/Box';
import { ProductGrid } from '../ProductGrid/ProductGrid';
import { TextLink } from '../TextLink/TextLink';
import styles from './Account.module.css';

/** Saved tab: the pieces saved with "Save for later", in the order they were saved. */
export function AccountSaved() {
  const { ids } = useWishlist();
  const [all, setAll] = useState<Product[] | null>(null);
  useEffect(() => {
    let live = true;
    void api.products.list().then((p) => {
      if (live) setAll(p);
    });
    return () => {
      live = false;
    };
  }, []);

  const saved = ids.map((id) => all?.find((p) => p.id === id)).filter((p): p is Product => Boolean(p));
  return (
    <>
      <h2 className={`${styles.h2} ${styles.spaced}`}>Saved pieces</h2>
      {ids.length ? (
        <ProductGrid products={saved} columns="two" />
      ) : (
        <Box>
          <p className="muted">Nothing saved yet. Use “Save for later” on a product page.</p>
          <p className={styles.mt16}>
            <TextLink to="/collection">View a product</TextLink>
          </p>
        </Box>
      )}
    </>
  );
}
