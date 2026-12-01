import type { Config } from '@react-router/dev/config';
import products from './src/data/products.json' with { type: 'json' };

/**
 * Static site: no runtime server (ssr: false), every route is rendered to HTML at build time (prerender).
 * Product pages are generated from products.json, so a new product in the data file becomes a new page.
 */
export default {
  // BUILD_DIR lets several builds run side by side (parallel work, tests). Default: build
  buildDirectory: process.env.BUILD_DIR || 'build',
  ssr: false,
  async prerender({ getStaticPaths }) {
    return [
      ...getStaticPaths(),
      ...products.map((p) => `/product/${p.id}`),
      '/journal/how-to-find-your-purdah-length',
      '/404', // copied to 404.html by scripts/postbuild.mjs
    ];
  },
} satisfies Config;
