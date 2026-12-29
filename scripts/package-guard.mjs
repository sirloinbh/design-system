// Checks the shared packages in packages/* against the supply-chain rules (ADR-0004):
// no dependencies, no install scripts, exact versions, a CHANGELOG entry, GitHub Packages only.
// It also stops shipped content from changing under an existing version (#351): scripts/package-hashes.json holds one hash per version.
// Usage: node scripts/package-guard.mjs [--tag <package>/v<version>]
//        node scripts/package-guard.mjs --record   writes the hash of each current version; refuses a version that is already tagged
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const INSTALL_SCRIPTS = ['preinstall', 'install', 'postinstall', 'prepare'];
const EXACT = /^\d+\.\d+\.\d+$/;
const REGISTRY = 'https://npm.pkg.github.com';
const HASHES = 'scripts/package-hashes.json';
/** Published with the package, but an app does not load them. */
const TEXT_ONLY = ['README.md', 'CHANGELOG.md', 'LICENSE.md'];

/** One hash over the shipped files of a package (path and bytes) and its exports. README, CHANGELOG and licence text do not count. */
export function contentHash(dir) {
  const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
  const walk = (rel) => (fs.statSync(path.join(dir, rel)).isDirectory() ? fs.readdirSync(path.join(dir, rel)).flatMap((name) => walk(path.posix.join(rel, name))) : [path.posix.normalize(rel)]);
  const hash = crypto.createHash('sha256').update(JSON.stringify(pkg.exports ?? null));
  for (const file of pkg.files.filter((f) => !TEXT_ONLY.includes(f)).flatMap(walk).sort()) {
    hash.update(`\n${file}\n${crypto.createHash('sha256').update(fs.readFileSync(path.join(dir, file))).digest('hex')}`);
  }
  return hash.digest('hex');
}

/** Compares the content of a package with the hash recorded for its version. */
export function checkContent(dir, hashes) {
  const name = path.basename(dir);
  const { version } = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
  const recorded = hashes[name]?.[version];
  if (!recorded) return [`packages/${name}: ${HASHES} has no hash for ${version}; run node scripts/package-guard.mjs --record`];
  if (recorded === contentHash(dir)) return [];
  return [`packages/${name}: the shipped files changed under version ${version}; raise the version, add its CHANGELOG entry and run node scripts/package-guard.mjs --record`];
}

/** `hashes` with the current content recorded for the current version. A tagged version is published, so its hash never changes. */
export function recordContent(dir, hashes, isTagged) {
  const name = path.basename(dir);
  const { version } = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
  const hash = contentHash(dir);
  const recorded = hashes[name]?.[version];
  if (recorded && recorded !== hash && isTagged(`${name}/v${version}`)) throw new Error(`${name} ${version} is already tagged; raise the version`);
  return { ...hashes, [name]: { ...hashes[name], [version]: hash } };
}

/** Returns a list of problems for one package folder. */
export function checkPackage(dir) {
  const problems = [];
  const name = path.basename(dir);
  const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
  const say = (message) => problems.push(`packages/${name}: ${message}`);

  if (pkg.name !== `@sirloinbh/${name}`) say(`name must be @sirloinbh/${name}`);
  if (!EXACT.test(pkg.version ?? '')) say(`version must be an exact x.y.z, got ${pkg.version}`);
  if (pkg.private) say('must not be private (it is published)');
  for (const field of ['dependencies', 'optionalDependencies', 'bundleDependencies', 'bundledDependencies']) {
    if (pkg[field] && Object.keys(pkg[field]).length) say(`${field} must be empty`);
  }
  for (const s of INSTALL_SCRIPTS) if (pkg.scripts?.[s]) say(`install script "${s}" is not allowed`);
  for (const [peer, range] of Object.entries(pkg.peerDependencies ?? {})) {
    if (!EXACT.test(range)) say(`peerDependency ${peer} must be pinned exactly, got ${range}`);
  }
  if (pkg.publishConfig?.registry !== REGISTRY) say(`publishConfig.registry must be ${REGISTRY}`);
  if (!pkg.repository?.url?.includes('sirloinbh/design-system')) say('repository must point to sirloinbh/design-system');
  if (!Array.isArray(pkg.files) || !pkg.files.length) say('files must list what is published');
  else for (const f of pkg.files) if (!fs.existsSync(path.join(dir, f))) say(`files lists ${f}, which does not exist`);

  const changelog = path.join(dir, 'CHANGELOG.md');
  if (!fs.existsSync(changelog)) say('CHANGELOG.md is missing');
  else if (!fs.readFileSync(changelog, 'utf8').includes(`\n## ${pkg.version}\n`)) say(`CHANGELOG.md has no "## ${pkg.version}" entry`);
  return problems;
}

/** Checks a release tag such as "eslint-config/v1.0.0" against the package version. */
export function checkTag(root, tag) {
  const match = /^([a-z][a-z0-9-]*)\/v(\d+\.\d+\.\d+)$/.exec(tag);
  if (!match) return [`tag ${tag} must look like <package>/v<x.y.z>`];
  const [, name, version] = match;
  const file = path.join(root, 'packages', name, 'package.json');
  if (!fs.existsSync(file)) return [`tag ${tag}: packages/${name} does not exist`];
  const actual = JSON.parse(fs.readFileSync(file, 'utf8')).version;
  return actual === version ? [] : [`tag ${tag}: packages/${name} is version ${actual}`];
}

const readHashes = (root) => JSON.parse(fs.readFileSync(path.join(root, HASHES), 'utf8'));

function packageDirs(root) {
  const base = path.join(root, 'packages');
  return fs
    .readdirSync(base, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => path.join(base, e.name));
}

export function checkAll(root) {
  const hashes = readHashes(root);
  return packageDirs(root).flatMap((dir) => [...checkPackage(dir), ...checkContent(dir, hashes)]);
}

const isMain = process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url));
if (isMain) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  if (process.argv.includes('--record')) {
    const isTagged = (tag) => execFileSync('git', ['tag', '--list', tag], { cwd: root, encoding: 'utf8' }).trim() !== '';
    try {
      const hashes = packageDirs(root).reduce((all, dir) => recordContent(dir, all, isTagged), readHashes(root));
      fs.writeFileSync(path.join(root, HASHES), `${JSON.stringify(hashes, null, 2)}\n`);
    } catch (error) {
      console.error(`error: ${error.message}`);
      process.exit(1);
    }
  }
  const tagAt = process.argv.indexOf('--tag');
  const problems = [...checkAll(root), ...(tagAt > 0 ? checkTag(root, process.argv[tagAt + 1]) : [])];
  for (const p of problems) console.error(`error: ${p}`);
  if (problems.length) process.exit(1);
  console.log('package-guard: ok');
}
