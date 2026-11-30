import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/confirmation';

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'Order placed', description: 'Thank you for your ZAYLORA order.', path: '/confirmation', noindex: true });
}

// TODO: placeholder, replaced by the real page
export default function ConfirmationRoute() {
  return (
    <main id="main" className="wrap">
      <h1>Confirmation</h1>
    </main>
  );
}
