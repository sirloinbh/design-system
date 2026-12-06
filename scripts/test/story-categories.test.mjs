// Every component story sits under an Atlas category (#130): `Components/<category>/<name>`, where the category is a
// heading of docs/atlas-map.md. The story `id` keeps the old id (`components-<name>`), so story links and the screenshot
// baselines, which are named after the id, do not change when a story moves to another category.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { expect, test } from 'vitest';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const map = fs.readFileSync(path.join(root, 'docs/atlas-map.md'), 'utf8');
const categories = [...map.matchAll(/^## (.+?) \(`[\w-]+`, \d+\)$/gm)].map((m) => m[1]);
const dir = path.join(root, 'stories/Components');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.stories.tsx'));
const sanitize = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

test('the Atlas map has its categories', () => {
  expect(categories.length).toBeGreaterThan(30);
  expect(categories).toContain('Overlay');
});

test('every component story is titled Components/<Atlas category>/<name> and keeps a components-<name> id', () => {
  const problems = [];
  for (const file of files) {
    const source = fs.readFileSync(path.join(dir, file), 'utf8');
    const m = source.match(/id: '([^']+)',\s*title: 'Components\/([^'/]+)\/([^'/]+)'/);
    if (!m) {
      problems.push(`${file}: give the default export \`id: 'components-<name>', title: 'Components/<Atlas category>/<name>'\``);
      continue;
    }
    const [, id, category, name] = m;
    if (!categories.includes(category)) problems.push(`${file}: "${category}" is not a category of docs/atlas-map.md`);
    if (id !== sanitize(`Components/${name}`)) problems.push(`${file}: id "${id}" should be "${sanitize(`Components/${name}`)}"`);
  }
  expect(problems).toEqual([]);
});

test('story ids are unique', () => {
  const ids = files.map((f) => fs.readFileSync(path.join(dir, f), 'utf8').match(/id: '(components-[^']+)',\s*title:/)?.[1]);
  expect(new Set(ids).size).toBe(ids.length);
});
