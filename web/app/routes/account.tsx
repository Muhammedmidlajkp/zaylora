import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/account';

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'Your account', description: 'Track orders, request exchanges and view saved pieces.', path: '/account', noindex: true });
}

// TODO: placeholder, replaced by the real page
export default function AccountRoute() {
  return (
    <main id="main" className="wrap">
      <h1>Account</h1>
    </main>
  );
}
