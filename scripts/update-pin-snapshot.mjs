// Commits the regenerated sync snapshot to the pin PR branch in project-standards (#1248; project-standards issue 1248).
// Usage (release.yml only, after open-pin-pr.mjs): PIN_APP_ID=<id> PIN_APP_PRIVATE_KEY=<pem> node scripts/update-pin-snapshot.mjs <version>
// A release that adds or removes kit files changes `scripts/test/fixtures/sync-snapshot.json` in project-standards, and its `check` fails on the
// pin PR until that file is committed. This script checks the pin branch out, runs the snapshot test in update mode (it renders the pinned
// release), and, when the file changed, commits it to the branch as its own commit so the change shows in the PR. The App token is never printed.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CENTRAL, githubRequest, installationToken } from './open-pin-pr.mjs';

export const SNAPSHOT = 'scripts/test/fixtures/sync-snapshot.json';

/** Commits `text` as the snapshot on the pin branch when it differs; returns true when a commit was made. */
export async function pushSnapshot({ request, version, text }) {
  const branch = `chore/design-system-${version}`;
  const current = await request('GET', `/repos/${CENTRAL}/contents/${SNAPSHOT}?ref=${branch}`);
  if (Buffer.from(current.content, 'base64').toString('utf8') === text) return false;
  await request('PUT', `/repos/${CENTRAL}/contents/${SNAPSHOT}`, {
    message: `test: update the sync snapshot for design-system v${version} (#1248)`,
    content: Buffer.from(text).toString('base64'),
    sha: current.sha,
    branch,
  });
  return true;
}

/** The environment of a child process: everything but the App id and key, which only this process uses (#348). */
export function childEnv(extra = {}, env = process.env) {
  const rest = { ...env };
  delete rest.PIN_APP_ID;
  delete rest.PIN_APP_PRIVATE_KEY;
  return { ...rest, ...extra };
}

/** Runs the snapshot test of a project-standards checkout in update mode and returns the regenerated file text. */
export function regenerate(dir, run = execFileSync) {
  run(process.execPath, ['--test', '--test-name-pattern=matches the reviewed snapshot', 'scripts/test/sync.test.mjs'], { cwd: dir, env: childEnv({ UPDATE_SNAPSHOT: '1' }), stdio: 'inherit' });
  return fs.readFileSync(path.join(dir, SNAPSHOT), 'utf8');
}

/** Checks the pin branch out with the token passed as a git config environment, so it never appears in a command line. */
export function checkout({ token, version, dir, run = execFileSync }) {
  const header = `AUTHORIZATION: basic ${Buffer.from(`x-access-token:${token}`).toString('base64')}`;
  const env = childEnv({ GIT_CONFIG_COUNT: '1', GIT_CONFIG_KEY_0: 'http.https://github.com/.extraheader', GIT_CONFIG_VALUE_0: header });
  run('git', ['clone', '--quiet', '--depth', '1', '--branch', `chore/design-system-${version}`, `https://github.com/${CENTRAL}.git`, dir], { env, stdio: ['ignore', 'ignore', 'inherit'] });
}

const isMain = process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url));
if (isMain) {
  const [version] = process.argv.slice(2);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pin-snapshot-'));
  try {
    if (!/^\d+\.\d+\.\d+$/.test(version ?? '')) throw new Error(`not a version: ${version}`);
    const token = await installationToken({ appId: process.env.PIN_APP_ID, privateKey: process.env.PIN_APP_PRIVATE_KEY });
    checkout({ token, version, dir });
    const text = regenerate(dir);
    console.log((await pushSnapshot({ request: githubRequest(token), version, text })) ? 'update-pin-snapshot: committed the regenerated snapshot' : 'update-pin-snapshot: the snapshot is unchanged');
  } catch (error) {
    console.error(`update-pin-snapshot: ${error.message}`);
    process.exit(1);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
