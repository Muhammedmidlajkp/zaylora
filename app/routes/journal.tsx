import { JournalGrid } from '@/components/JournalCard/JournalCard';
import { PageHead } from '@/components/PageHead/PageHead';
import { JOURNAL_CARDS } from '@/data/journal';
import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/journal';

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'Journal', description: 'Notes on fabric, fit and getting dressed with care.', path: '/journal' });
}

export default function JournalRoute() {
  return (
    <main id="main" className="wrap">
      <PageHead>
        <h1>Journal</h1>
        <p>Notes on fabric, fit and getting dressed with care.</p>
      </PageHead>
      <JournalGrid cards={JOURNAL_CARDS} />
    </main>
  );
}
