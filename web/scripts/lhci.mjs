// npm run lhci: builds an indexable test copy into build-lhci/ and runs Lighthouse CI on it (see lighthouserc.cjs).
import { execSync } from 'node:child_process';

const env = {
  ...process.env,
  BUILD_DIR: 'build-lhci',
  VITE_INDEXABLE: 'true',
  VITE_SITE_URL: process.env.VITE_SITE_URL || 'https://zaylora.example',
};
const run = (cmd) => execSync(cmd, { stdio: 'inherit', env });
run('npm run build');
run('npx lhci autorun --config=lighthouserc.cjs');
