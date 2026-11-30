import { api } from '@/api';
import { NotFound } from '@/components/NotFound/NotFound';
import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/product.$id';

export async function loader({ params }: Route.LoaderArgs) {
  const product = await api.products.get(params.id);
  if (!product) throw new Response('Not found', { status: 404 });
  return { product };
}

export function meta({ data }: Route.MetaArgs) {
  if (!data) return [{ title: 'Page not found | ZAYLORA' }];
  const p = data.product;
  return pageMeta({ title: p.name, description: `${p.name}. ${p.spec}. Choose your size.`, path: `/product/${p.id}` });
}

// TODO: placeholder, replaced by the real page
export default function ProductRoute({ loaderData }: Route.ComponentProps) {
  return (
    <main id="main" className="wrap">
      <h1>{loaderData.product.name}</h1>
    </main>
  );
}

export function ErrorBoundary() {
  return <NotFound />;
}
