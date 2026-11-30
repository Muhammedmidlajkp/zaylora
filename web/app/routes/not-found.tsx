import { NotFound } from '@/components/NotFound/NotFound';
import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/not-found';

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'Page not found', description: 'This page is not here. Shop new pieces or get help.', path: '/404', noindex: true });
}

export default function NotFoundRoute() {
  return <NotFound />;
}
