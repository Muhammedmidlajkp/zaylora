import { Article } from '@/components/Article/Article';
import { NotFound } from '@/components/NotFound/NotFound';
import { findArticle } from '@/data/journal';
import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/journal.$slug';

export function meta({ params }: Route.MetaArgs) {
  const article = findArticle(params.slug);
  if (!article) return pageMeta({ title: 'Page not found', description: 'This page is not here. Shop new pieces or get help.', path: '/404', noindex: true });
  return pageMeta({ title: article.title, description: article.summary, path: `/journal/${article.slug}` });
}

export default function JournalArticleRoute({ params }: Route.ComponentProps) {
  const article = findArticle(params.slug);
  return article ? <Article article={article} /> : <NotFound />;
}
