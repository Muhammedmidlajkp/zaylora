import { api } from '@/api';
import { NotFound } from '@/components/NotFound/NotFound';
import { ProductDetail } from '@/components/ProductDetail/ProductDetail';
import { wearWith } from '@/lib/product';
import { pageMeta, productJsonLd } from '@/lib/seo';
import type { Route } from './+types/product.$id';

export async function loader({ params }: Route.LoaderArgs) {
  const [product, all] = await Promise.all([api.products.get(params.id), api.products.list()]);
  if (!product) throw new Response('Not found', { status: 404 });
  return { product, wear: wearWith(product, all) };
}

export function meta({ data }: Route.MetaArgs) {
  if (!data) return [{ title: 'Page not found | ZAYLORA' }];
  const p = data.product;
  return pageMeta({
    title: p.name,
    description: `${p.name}. ${p.spec}. Choose your size${p.lengths.length ? ' and length' : ''}.`,
    path: `/product/${p.id}`,
    jsonLd: productJsonLd(p),
  });
}

export default function ProductRoute({ loaderData }: Route.ComponentProps) {
  const { product, wear } = loaderData;
  // key: a fresh page (no size or length picked) when moving to another piece from "Wear it with"
  return <ProductDetail key={product.id} product={product} wear={wear} />;
}

export function ErrorBoundary() {
  return <NotFound />;
}
