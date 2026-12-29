// Every test file is matched by a runner. Six files under showcase/ matched none for weeks, so the guards they describe
// were off without anyone noticing (#370). The patterns are read from the runner configs, not repeated here.
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { expect, test } from 'vitest';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
// The configs load in a Node process of their own: the esbuild inside them refuses to run next to jsdom.
const patterns = JSON.parse(
  execFileSync(
    process.execPath,
    [
      '--input-type=module',
      '-e',
      `const { default: vitest } = await import('./vitest.config.ts');
       const { default: playwright } = await import('./playwright.config.ts');
       console.log(JSON.stringify([...vitest.test.projects.flatMap((p) => p.test.include), playwright.testDir + '/' + playwright.testMatch]));`,
    ],
    { cwd: root, encoding: 'utf8' },
  ),
);
// The delivered copies run in the apps; here their sources in src/ run.
const COPIES = 'delivery/ui/';

const isTest = (file) => /\.(test|spec|pw)\.[cm]?[jt]sx?$/.test(file) && !file.startsWith(COPIES);
const unmatched = (files) => files.filter((f) => isTest(f) && !patterns.some((p) => path.posix.matchesGlob(f, p)));

test('every test file in the repository is run by Vitest or Playwright (#370)', () => {
  // Files that are not committed yet count too, so a new test in the wrong place fails before the commit.
  const files = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8' })
    .split('\0')
    .filter(Boolean);
  expect(files.filter(isTest).length).toBeGreaterThan(50);
  expect(unmatched(files), 'no runner matches these files: move them, or add their folder to vitest.config.ts').toEqual([]);
});

test('a test file outside every pattern is found', () => {
  expect(
    unmatched([
      'src/lib/format.test.ts',
      'showcase/search/index.test.ts',
      'showcase/tests/stories.pw.ts',
      'delivery/ui/frontend/src/lib/format.test.ts',
      'packages/design-tokens/index.test.mjs',
      'stories/Button.test.tsx',
      'showcase/other.pw.ts',
    ]),
  ).toEqual(['packages/design-tokens/index.test.mjs', 'stories/Button.test.tsx', 'showcase/other.pw.ts']);
});
