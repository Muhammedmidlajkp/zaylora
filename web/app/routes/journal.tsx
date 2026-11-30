import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/journal';

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'Journal', description: 'Notes on fabric, fit and getting dressed with care.', path: '/journal' });
}

// TODO: placeholder, replaced by the real page
export default function JournalRoute() {
  return (
    <main id="main" className="wrap">
      <h1>Journal</h1>
    </main>
  );
}
