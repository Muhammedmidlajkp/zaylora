import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/checkout';

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'Checkout', description: 'Secure checkout for ZAYLORA orders. Pay by UPI, card or cash on delivery in India.', path: '/checkout', noindex: true });
}

// TODO: placeholder, replaced by the real page
export default function CheckoutRoute() {
  return (
    <main id="main" className="wrap">
      <h1>Checkout</h1>
    </main>
  );
}
