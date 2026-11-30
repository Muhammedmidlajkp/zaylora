import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/journal.$slug';

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'How to find your purdah length', description: 'Measure once and choose the right purdah length from 52 to 58 inches.', path: '/journal/how-to-find-your-purdah-length' });
}

// TODO: placeholder, replaced by the real page
export default function JournalArticleRoute() {
  return (
    <main id="main" className="wrap">
      <h1>Article</h1>
    </main>
  );
}
