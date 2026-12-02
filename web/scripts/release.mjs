// npm run release: a fresh production build, then two zips in ../release/
//   ZAYLORA-react-deploy.zip  the build output only (upload this to any static host)
//   ZAYLORA-react-source.zip  the web/ source without node_modules, builds and test output
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.resolve(web, '..', 'release');
fs.mkdirSync(out, { recursive: true });
const run = (cmd, cwd = web) => execSync(cmd, { stdio: 'inherit', cwd, env: { ...process.env, BUILD_DIR: 'build' } });

run('npm run build');

const deploy = path.join(out, 'ZAYLORA-react-deploy.zip');
const source = path.join(out, 'ZAYLORA-react-source.zip');
for (const f of [deploy, source]) fs.rmSync(f, { force: true });

// `tar -a` writes a .zip with bsdtar (built into Windows and macOS); fall back to `zip` elsewhere.
// On Windows use the system tar.exe by full path: Git Bash puts GNU tar first, and GNU tar cannot write zips.
const TAR = process.platform === 'win32' ? `"${process.env.SystemRoot || 'C:\\Windows'}\\System32\\tar.exe"` : 'tar';
const zip = (file, cwd, items, excludes = []) => {
  try {
    run(`${TAR} -a -c -f "${file}" ${excludes.map((e) => `--exclude="${e}"`).join(' ')} ${items.join(' ')}`, cwd);
  } catch {
    run(`zip -qr "${file}" ${items.join(' ')} ${excludes.map((e) => `-x "${e}/*"`).join(' ')}`, cwd);
  }
};
zip(deploy, path.join(web, 'build', 'client'), ['.']);
zip(source, path.dirname(web), ['web'], [
  'web/node_modules', 'web/build', 'web/build-*', 'web/.react-router', 'web/current-*', 'web/current-shots', 'web/visual-diff*',
  'web/playwright-report', 'web/test-results', 'web/.lighthouseci', 'web/.env',
]);
for (const f of [deploy, source]) console.log(`${path.relative(path.dirname(web), f)}  ${(fs.statSync(f).size / 1e6).toFixed(1)} MB`);
