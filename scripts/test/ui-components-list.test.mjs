import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'vitest';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

/** The files named in the first column of the table under "## List". */
function listedFiles(markdown) {
  const section = markdown.split(/^## /m).find((part) => part.startsWith('List\n')) ?? '';
  const rows = section.split('\n').filter((line) => line.startsWith('|')).slice(2);
  return rows.flatMap((row) => [...(row.split('|')[1] ?? '').matchAll(/`([^`]+)`/g)].map((match) => match[1]));
}

// The list stood in the file twice, with different rows (#369).
test('docs/ui-components.md lists every file of src/components/ui exactly once', () => {
  const markdown = fs.readFileSync(path.join(root, 'docs/ui-components.md'), 'utf8').replace(/\r\n/g, '\n');
  const files = fs.readdirSync(path.join(root, 'src/components/ui')).filter((name) => /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name));
  const listed = listedFiles(markdown).filter((name) => !name.startsWith('../'));
  assert.deepEqual(listed.toSorted(), files.toSorted());
  assert.equal(markdown.split('\n').filter((line) => /^\| File +\| Exports +\| Note +\|$/.test(line)).length, 2, 'one component list, and the list of shared helpers');
});

test('every row of the component list has a note', () => {
  const markdown = fs.readFileSync(path.join(root, 'docs/ui-components.md'), 'utf8');
  const rows = (markdown.split(/^## /m)[1] ?? '').split('\n').filter((line) => line.startsWith('| `'));
  assert.ok(rows.length > 40);
  // A `|` inside a cell is written `\|`.
  for (const row of rows) assert.match(row, /^(\| (\\\||[^|])+ ){3}\|$/, row.slice(0, 60));
});
