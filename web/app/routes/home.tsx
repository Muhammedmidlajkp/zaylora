import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/home';

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'ZAYLORA: modest fashion from India', description: 'Modest sets, purdah, overlayers and occasion wear in breathable fabrics, finished with Indian craft. See the sleeve, length and lining before you order.', path: '/', fullTitle: true });
}

// TODO: placeholder, replaced by the real page
export default function HomeRoute() {
  return (
    <main id="main" className="wrap">
      <h1>Home</h1>
    </main>
  );
}
