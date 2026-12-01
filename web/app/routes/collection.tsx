import { useCallback } from 'react';
import { useSearchParams, type ShouldRevalidateFunction } from 'react-router';
import { api } from '@/api';
import { CollectionView } from '@/components/CollectionView/CollectionView';
import { FilterSheet } from '@/components/FilterSheet/FilterSheet';
import { useUi } from '@/features/ui/ui';
import { useHydrated } from '@/lib/useHydrated';
import { activeKeys, emptyFilters, filterProducts, parseFilters, serializeFilters, toggleFilter, type FilterGroup, type ProductFilters } from '@/lib/filters';
import { pageMeta } from '@/lib/seo';
import type { CategoryTab } from '@/types';
import type { Route } from './+types/collection';

export async function loader() {
  return { products: await api.products.list() };
}

/** Filters live in the URL query and are applied here in the browser, so a change never needs the loader again. */
export const shouldRevalidate: ShouldRevalidateFunction = ({ currentUrl, nextUrl }) => currentUrl.pathname !== nextUrl.pathname;

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'Shop all pieces', description: 'Browse ZAYLORA modest sets, purdah, overlayers and occasion wear. Filter by sleeve, length, lining and sheerness.', path: '/collection' });
}

export default function CollectionRoute({ loaderData }: Route.ComponentProps) {
  const [params, setParams] = useSearchParams();
  const { openSheet, closeSheet } = useUi();
  // The prerendered HTML has no filters; read the URL only after hydration so the first render matches it.
  const hydrated = useHydrated();
  const filters = hydrated ? parseFilters(params) : emptyFilters();
  const shown = filterProducts(loaderData.products, filters);

  // Every change is a new history entry (back and forward work). keepUi tells the shell not to close the drawer or scroll to the top.
  const apply = useCallback(
    (next: ProductFilters) => setParams(serializeFilters(next), { preventScrollReset: true, state: { keepUi: true } }),
    [setParams],
  );
  const removeTag = (key: string) => {
    const [group, value] = key.split(':');
    if (group && value) apply(toggleFilter(filters, group as FilterGroup, value));
  };
  const undo = () => {
    const last = activeKeys(filters).pop();
    if (last) removeTag(last);
  };

  return (
    <>
      <main id="main" className="wrap" data-bg>
        <CollectionView
          filters={filters}
          products={shown}
          onCategory={(cat: CategoryTab) => apply({ ...filters, cat })}
          onOpenFilter={() => openSheet('filter')}
          onRemoveTag={removeTag}
          onUndo={undo}
        />
      </main>
      <FilterSheet
        filters={filters}
        count={shown.length}
        onToggle={(group, value) => apply(toggleFilter(filters, group, value))}
        onClear={() => apply({ ...filters, sleeve: [], length: [], lining: [], sheer: [] })}
        onClose={closeSheet}
      />
    </>
  );
}
