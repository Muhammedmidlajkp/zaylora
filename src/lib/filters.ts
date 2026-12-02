import type { Category, CategoryTab, Product } from '@/types';

export type FilterGroup = 'sleeve' | 'length' | 'lining' | 'sheer';
export interface ProductFilters {
  cat: CategoryTab;
  sleeve: string[];
  length: string[];
  lining: string[];
  sheer: string[];
}

export const CATEGORY_TABS: { key: CategoryTab; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'sets', label: 'Sets' },
  { key: 'purdah', label: 'Purdah' },
  { key: 'overlayers', label: 'Overlayers' },
  { key: 'hijabs', label: 'Hijabs' },
  { key: 'occasion', label: 'Occasion' },
];

export const CATEGORY_LABELS: Record<Category, string> = {
  sets: 'Everyday sets',
  purdah: 'Purdah',
  overlayers: 'Overlayers',
  occasion: 'Occasion wear',
  hijabs: 'Hijabs',
};

/** The filter groups, their allowed values and the label shown on the chip. Order here is the order of the tags. */
export const FILTER_GROUPS: { group: FilterGroup; title: string; options: { value: string; label: string }[] }[] = [
  { group: 'sleeve', title: 'Sleeve', options: [{ value: 'full', label: 'Full sleeve' }] },
  {
    group: 'length',
    title: 'Length',
    options: [
      { value: 'ankle', label: 'Ankle' },
      { value: 'floor', label: 'Floor' },
      { value: 'knee', label: 'Knee' },
    ],
  },
  { group: 'lining', title: 'Lining', options: [{ value: 'lined', label: 'Lined' }] },
  {
    group: 'sheer',
    title: 'Sheerness',
    options: [
      { value: 'opaque', label: 'Opaque' },
      { value: 'semi', label: 'Semi-sheer' },
    ],
  },
];

/** The text of a removable tag, for example "Ankle length". */
export const TAG_LABELS: Record<string, string> = {
  'sleeve:full': 'Full sleeve',
  'length:ankle': 'Ankle length',
  'length:floor': 'Floor length',
  'length:knee': 'Knee length',
  'lining:lined': 'Lined',
  'sheer:opaque': 'Opaque',
  'sheer:semi': 'Semi-sheer',
};

export const emptyFilters = (cat: CategoryTab = 'all'): ProductFilters => ({ cat, sleeve: [], length: [], lining: [], sheer: [] });

/** The value a product has for each group, in the same words as the filter values. */
function valueOf(p: Product, group: FilterGroup): string | null {
  switch (group) {
    case 'sleeve':
      return p.sleeve === 'Full sleeve' ? 'full' : null;
    case 'length':
      return p.length ? p.length.toLowerCase() : null;
    case 'lining':
      return p.lining === 'Lined' ? 'lined' : null;
    case 'sheer':
      return p.sheer === 'Opaque' ? 'opaque' : p.sheer === 'Semi-sheer' ? 'semi' : null;
  }
}

/** A piece must match every group that has a selection; within one group any chosen value is enough. */
export function filterProducts(products: Product[], f: ProductFilters): Product[] {
  return products.filter((p) => {
    if (f.cat !== 'all' && p.cat !== f.cat) return false;
    return (['sleeve', 'length', 'lining', 'sheer'] as FilterGroup[]).every((g) => {
      const chosen = f[g];
      if (chosen.length === 0) return true;
      const v = valueOf(p, g);
      return v !== null && chosen.includes(v);
    });
  });
}

/** Selected filters as "group:value" keys, in a fixed order. */
export function activeKeys(f: ProductFilters): string[] {
  return FILTER_GROUPS.flatMap(({ group }) => f[group].map((v) => `${group}:${v}`));
}

export function toggleFilter(f: ProductFilters, group: FilterGroup, value: string): ProductFilters {
  const has = f[group].includes(value);
  return { ...f, [group]: has ? f[group].filter((v) => v !== value) : [...f[group], value] };
}

/** Reads ?cat=sets&sleeve=full&length=ankle,floor. Unknown values are ignored, so a bad link can never break the page. */
export function parseFilters(params: URLSearchParams): ProductFilters {
  const cat = params.get('cat');
  const f = emptyFilters(CATEGORY_TABS.some((t) => t.key === cat) ? (cat as CategoryTab) : 'all');
  for (const { group, options } of FILTER_GROUPS) {
    const allowed = options.map((o) => o.value);
    const raw = (params.get(group) ?? '').split(',').filter((v) => allowed.includes(v));
    f[group] = [...new Set(raw)];
  }
  return f;
}

export function serializeFilters(f: ProductFilters): URLSearchParams {
  const p = new URLSearchParams();
  if (f.cat !== 'all') p.set('cat', f.cat);
  for (const { group } of FILTER_GROUPS) if (f[group].length) p.set(group, f[group].join(','));
  return p;
}
