import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/collection';

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'Shop all pieces', description: 'Browse ZAYLORA modest sets, purdah, overlayers and occasion wear. Filter by sleeve, length, lining and sheerness.', path: '/collection' });
}

// TODO: placeholder, replaced by the real page
export default function CollectionRoute() {
  return (
    <main id="main" className="wrap">
      <h1>Collection</h1>
    </main>
  );
}
