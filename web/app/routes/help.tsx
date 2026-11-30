import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/help';

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'Help', description: 'Sizing, length, delivery, cash on delivery, exchanges and care.', path: '/help' });
}

// TODO: placeholder, replaced by the real page
export default function HelpRoute() {
  return (
    <main id="main" className="wrap">
      <h1>Help</h1>
    </main>
  );
}
