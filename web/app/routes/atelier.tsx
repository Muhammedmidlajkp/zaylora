import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/atelier';

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'The Atelier', description: 'How ZAYLORA designs for coverage, fit and fabric. Book a styling call with our stylists.', path: '/atelier' });
}

// TODO: placeholder, replaced by the real page
export default function AtelierRoute() {
  return (
    <main id="main" className="wrap">
      <h1>Atelier</h1>
    </main>
  );
}
