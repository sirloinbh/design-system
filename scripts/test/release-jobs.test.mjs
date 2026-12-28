import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'vitest';
import { checkout, regenerate, SNAPSHOT } from '../update-pin-snapshot.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('the checks and the App key never share a job (#348)', () => {
  const text = fs.readFileSync(path.join(root, '.github/workflows/release.yml'), 'utf8').replace(/\r\n/g, '\n').replace(/#.*/g, '');
  const [head, check, release] = text.split(/\n {2}(?:check|release):\n/);
  assert.doesNotMatch(head, /: write/);
  assert.match(check, /npm ci\n\s+npm run check/);
  assert.doesNotMatch(check, /PIN_APP|: write/);
  assert.match(release, /needs: check/);
  assert.match(release, /contents: write/);
  assert.match(release, /PIN_APP_PRIVATE_KEY/);
  assert.doesNotMatch(release, /\bnpm\b|NODE_AUTH_TOKEN/);
});

test('git and the snapshot test run without the App id and key (#348)', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pin-env-'));
  const envs = [];
  const run = (_command, _args, options) => envs.push(options.env);
  const before = { ...process.env };
  process.env.PIN_APP_ID = '1';
  process.env.PIN_APP_PRIVATE_KEY = 'key';
  try {
    fs.mkdirSync(path.dirname(path.join(dir, SNAPSHOT)), { recursive: true });
    fs.writeFileSync(path.join(dir, SNAPSHOT), '{}');
    checkout({ token: 't', version: '1.0.0', dir, run });
    regenerate(dir, run);
    assert.equal(envs.length, 2);
    for (const env of envs) {
      assert.ok(!('PIN_APP_ID' in env) && !('PIN_APP_PRIVATE_KEY' in env));
    }
    assert.equal(envs[0].GIT_CONFIG_COUNT, '1');
    assert.equal(envs[1].UPDATE_SNAPSHOT, '1');
  } finally {
    for (const key of ['PIN_APP_ID', 'PIN_APP_PRIVATE_KEY']) {
      if (before[key] === undefined) delete process.env[key];
      else process.env[key] = before[key];
    }
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
