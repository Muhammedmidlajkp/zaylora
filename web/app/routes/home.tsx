import { api } from '@/api';
import { CategoryNav } from '@/components/CategoryTabs/CategoryTabs';
import { Hero } from '@/components/Hero/Hero';
import { HijabMatch } from '@/components/HijabMatch/HijabMatch';
import { srcSetFor } from '@/components/Img/Img';
import { OrderSteps } from '@/components/OrderSteps/OrderSteps';
import { ProductGrid } from '@/components/ProductGrid/ProductGrid';
import { Section, SectionHead } from '@/components/Section/Section';
import { TextLink } from '@/components/TextLink/TextLink';
import { pageMeta } from '@/lib/seo';
import type { Route } from './+types/home';

export async function loader() {
  const products = await api.products.list();
  return { featured: products.filter((p) => p.featured) };
}

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'ZAYLORA: modest fashion from India', description: 'Modest sets, purdah, overlayers and occasion wear in breathable fabrics, finished with Indian craft. See the sleeve, length and lining before you order.', path: '/', fullTitle: true });
}

/** Start loading the hero photo early: the phone picture on phones, the desktop picture from 900px up. */
export const links: Route.LinksFunction = () => [
  { rel: 'preload', as: 'image', imageSrcSet: srcSetFor('hero-phone'), imageSizes: '100vw', media: '(max-width: 899px)' },
  { rel: 'preload', as: 'image', imageSrcSet: srcSetFor('hero-desktop'), imageSizes: '100vw', media: '(min-width: 900px)' },
];

export default function HomeRoute({ loaderData }: Route.ComponentProps) {
  return (
    <main id="main" data-bg>
      <Hero />
      <Section labelledBy="shop-h">
        <SectionHead>
          <h2 id="shop-h">The Quiet Edit</h2>
          <TextLink to="/collection">View all</TextLink>
        </SectionHead>
        <CategoryNav />
        <ProductGrid id="grid" products={loaderData.featured} />
      </Section>
      <HijabMatch />
      <OrderSteps />
    </main>
  );
}
