import { Faq } from '@/components/Faq/Faq';
import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/help';

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'Help', description: 'Sizing, length, delivery, cash on delivery, exchanges and care.', path: '/help' });
}

export default function HelpRoute() {
  return <Faq />;
}
