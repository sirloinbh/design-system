// Spacing comes in 4px steps: no half-step padding, margin or gap class in the kit (docs/ui-spec.md "Spacing steps", #108).
// Positions and sizes such as `translate-x-0.5`, `after:-inset-3.5` or `size-3.5` are not spacing and stay allowed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { expect, test } from 'vitest';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

// p, px, py, pt, pr, pb, pl, ps, pe, the same for m, gap, gap-x, gap-y, space-x, space-y; an optional variant prefix and minus sign.
const HALF_STEP = /(?<![\w-])-?(?:[pm][xytrblse]?|gap(?:-[xy])?|space-[xy])-\d+\.5(?![\w.])/g;

function halfSteps(text) {
  return [...text.matchAll(HALF_STEP)].map((m) => m[0]);
}

function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(tsx?|css)$/.test(entry.name) ? [full] : [];
  });
}

test('finds half-step spacing classes and leaves positions and sizes alone', () => {
  expect(halfSteps('flex gap-1.5 px-2.5 sm:py-0.5 -mt-0.5 hover:gap-x-1.5 space-y-2.5')).toEqual(['gap-1.5', 'px-2.5', 'py-0.5', '-mt-0.5', 'gap-x-1.5', 'space-y-2.5']);
  expect(halfSteps('size-3.5 translate-x-0.5 after:-inset-3.5 h-3.5 gap-2 p-1 top-0.5 leading-1.5')).toEqual([]);
});

test('no kit file uses a half-step padding, margin or gap', () => {
  const found = sourceFiles(path.join(root, 'src')).flatMap((file) =>
    halfSteps(fs.readFileSync(file, 'utf8')).map((cls) => `${path.relative(root, file).replaceAll('\\', '/')}: ${cls}`),
  );
  expect(found).toEqual([]);
});
