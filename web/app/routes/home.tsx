import { api } from '@/api';
import { CategoryNav } from '@/components/CategoryTabs/CategoryTabs';
import { Hero } from '@/components/Hero/Hero';
import { HijabMatch } from '@/components/HijabMatch/HijabMatch';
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

// The hero photo preload lives in app/root.tsx (HeroPreload) so it comes first in <head>.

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
