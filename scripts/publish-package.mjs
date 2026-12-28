// Publishes packages/<folder>, or passes when exactly this content is already published (#349). Used by publish.yml.
// Usage: node scripts/publish-package.mjs <package-folder>
// npm pack writes the same bytes for the same files, so the registry's integrity of a published version can be compared.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const npm = (args, cwd) => execFileSync('npm', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

/** The registry's integrity of name@version, or null when the registry does not have it. Any other failure is thrown. */
function publishedIntegrity(spec, dir, run) {
  try {
    return run(['view', spec, 'dist.integrity'], dir).trim() || null;
  } catch (error) {
    if (/\bE404\b/.test(`${error.stderr ?? ''}\n${error.message}`)) return null;
    throw error;
  }
}

/** Returns 'published' or 'unchanged'; throws when the published version has other content. */
export function publishPackage(dir, run = npm) {
  const { name, version } = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
  const spec = `${name}@${version}`;
  const published = publishedIntegrity(spec, dir, run);
  if (published === null) {
    console.log(run(['publish', '--ignore-scripts'], dir));
    return 'published';
  }
  const [{ integrity }] = JSON.parse(run(['pack', '--dry-run', '--json', '--ignore-scripts'], dir));
  if (integrity !== published) throw new Error(`${spec} is already published with other content; raise the version`);
  return 'unchanged';
}

const isMain = process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url));
if (isMain) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const [folder] = process.argv.slice(2);
  try {
    if (!/^[a-z][a-z0-9-]*$/.test(folder ?? '')) throw new Error(`not a package folder: ${folder}`);
    console.log(`publish-package: ${publishPackage(path.join(root, 'packages', folder))}`);
  } catch (error) {
    console.error(`publish-package: ${error.message}`);
    process.exit(1);
  }
}
