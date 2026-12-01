// Lighthouse CI (mobile, the default form factor). Run with `npm run lhci`, which first makes an indexable test build
// in build-lhci/ (SEO can only score on a page that search engines may index) and serves it on port 4199.
module.exports = {
  ci: {
    collect: {
      startServerCommand: 'node scripts/serve.mjs 4199',
      startServerReadyPattern: 'serving',
      url: ['http://127.0.0.1:4199/', 'http://127.0.0.1:4199/collection', 'http://127.0.0.1:4199/product/mehr', 'http://127.0.0.1:4199/checkout'],
      numberOfRuns: 1,
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['error', { minScore: 0.9 }],
        // checkout is noindex on purpose, so its SEO score is lower by design
        'categories:seo': ['warn', { minScore: 0.9 }],
      },
    },
    upload: { target: 'filesystem', outputDir: '.lighthouseci/reports' },
  },
};
