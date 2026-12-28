import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'vitest';
import { publishPackage } from '../publish-package.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const dir = path.join(root, 'packages/design-tokens');

const registry = (published) => {
  const calls = [];
  const run = (args) => {
    calls.push(args[0]);
    if (args[0] === 'view') {
      if (published instanceof Error) throw published;
      return published ? `${published}\n` : '';
    }
    return args[0] === 'pack' ? JSON.stringify([{ integrity: 'sha512-local' }]) : '';
  };
  return { calls, run };
};

test('a new version is published; an identical one passes; a different one fails (#349)', () => {
  for (const missing of [null, Object.assign(new Error('failed'), { stderr: 'npm error code E404' })]) {
    const fresh = registry(missing);
    assert.equal(publishPackage(dir, fresh.run), 'published');
    assert.deepEqual(fresh.calls, ['view', 'publish']);
  }
  const same = registry('sha512-local');
  assert.equal(publishPackage(dir, same.run), 'unchanged');
  assert.ok(!same.calls.includes('publish'));
  const other = registry('sha512-other');
  assert.throws(() => publishPackage(dir, other.run), /already published with other content/);
  assert.ok(!other.calls.includes('publish'));
  assert.throws(() => publishPackage(dir, registry(new Error('E401')).run), /E401/);
});

test('only the publish job can write, and it runs no dependency code (#349)', () => {
  const text = fs.readFileSync(path.join(root, '.github/workflows/publish.yml'), 'utf8').replace(/\r\n/g, '\n').replace(/#.*/g, '');
  const [head, check, publish] = text.split(/\n {2}(?:check|publish):\n/);
  assert.doesNotMatch(head, /: write/);
  assert.match(check, /persist-credentials: false/);
  assert.match(check, /npm ci\n\s+npm run check/);
  assert.doesNotMatch(check, /: write/);
  assert.match(publish, /needs: check/);
  assert.match(publish, /packages: write/);
  assert.match(publish, /contents: write/);
  assert.doesNotMatch(publish, /npm (ci|install|run)/);
});
