import { index, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('collection', 'routes/collection.tsx'),
  route('product/:id', 'routes/product.$id.tsx'),
  route('checkout', 'routes/checkout.tsx'),
  route('confirmation', 'routes/confirmation.tsx'),
  route('account', 'routes/account.tsx'),
  route('atelier', 'routes/atelier.tsx'),
  route('journal', 'routes/journal.tsx'),
  route('journal/:slug', 'routes/journal.$slug.tsx'),
  route('help', 'routes/help.tsx'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
