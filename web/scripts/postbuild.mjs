// Runs after `react-router build`. (Filled in fully in step 5: CSP hashes, sitemap, robots, headers.)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const client = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../' + (process.env.BUILD_DIR || 'build') + '/client');
const nf = path.join(client, '404', 'index.html');
if (fs.existsSync(nf)) fs.copyFileSync(nf, path.join(client, '404.html'));
console.log('postbuild: 404.html written');
