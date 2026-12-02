import { Account } from '@/components/Account/Account';
import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/account';

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'Your account', description: 'Track orders, request exchanges and view saved pieces.', path: '/account', noindex: true });
}

export default function AccountRoute() {
  return (
    <main id="main" className="wrap">
      <Account />
    </main>
  );
}
