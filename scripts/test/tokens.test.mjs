import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'vitest';
import { fileURLToPath } from 'node:url';
import { contrastRatio, textPairs } from '../../showcase/foundations/contrast.ts';
import { renderTokens } from '../build-token-docs.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tokens = JSON.parse(fs.readFileSync(path.join(root, 'tokens/tokens.json'), 'utf8'));
const names = (list) => list.map((x) => x.name);
const ascending = (values) => values.every((v, i) => i === 0 || v > values[i - 1]);

test('font sizes, weights, breakpoints, and z-index layers are unique and ascending', () => {
  for (const list of [tokens.fontSize, tokens.fontWeight, tokens.breakpoints, tokens.zIndex, tokens.icon, tokens.radius]) {
    assert.equal(new Set(names(list)).size, list.length);
  }
  assert.ok(ascending(tokens.fontSize.map((s) => s.px)));
  assert.ok(ascending(tokens.fontWeight.map((w) => w.value)));
  assert.ok(ascending(tokens.breakpoints.map((b) => b.px)));
  assert.ok(ascending(tokens.zIndex.map((z) => z.value)));
});

test('text styles only use defined sizes and weights and keep a heading order', () => {
  const sizes = new Map(tokens.fontSize.map((s) => [s.name, s.px]));
  const weights = new Set(names(tokens.fontWeight));
  for (const s of tokens.textStyles) {
    assert.ok(sizes.has(s.size) && sizes.has(s.sizeMd), s.name);
    assert.ok(weights.has(s.weight), s.name);
    assert.ok(sizes.get(s.sizeMd) >= sizes.get(s.size), `${s.name} does not shrink on wider screens`);
  }
  const heading = (n) => tokens.textStyles.find((s) => s.name === n);
  for (const [bigger, smaller] of [['h1', 'h2'], ['h2', 'h3'], ['h3', 'h4']]) {
    assert.ok(sizes.get(heading(bigger).sizeMd) > sizes.get(heading(smaller).sizeMd), `${bigger} > ${smaller}`);
  }
});

test('radius steps follow the shadcn/ui base radius', () => {
  const base = tokens.radius.find((r) => r.name === 'base').px;
  const px = Object.fromEntries(tokens.radius.map((r) => [r.name, r.px]));
  assert.deepEqual([px.sm, px.md, px.lg, px.xl], [base - 4, base - 2, base, base + 4]);
});

test('light and dark both cover every shadcn/ui token with the same names and no app theme slots', () => {
  const shadcn = ['background', 'foreground', 'card', 'card-foreground', 'popover', 'popover-foreground', 'primary', 'primary-foreground', 'secondary', 'secondary-foreground', 'muted', 'muted-foreground', 'accent', 'accent-foreground', 'destructive', 'border', 'input', 'ring', 'sidebar', 'sidebar-foreground', 'sidebar-primary', 'sidebar-primary-foreground', 'sidebar-accent', 'sidebar-accent-foreground', 'sidebar-border', 'sidebar-ring'];
  for (const mode of ['light', 'dark']) {
    const colors = names(tokens.color[mode]);
    assert.equal(new Set(colors).size, colors.length, mode);
    for (const n of shadcn) assert.ok(colors.includes(n), `${mode} ${n}`);
    assert.ok(tokens.color[mode].every((c) => /^oklch\(/.test(c.value)), `${mode}: every value is a fixed oklch color (ADR-0008)`);
  }
  assert.deepEqual(names(tokens.color.dark), names(tokens.color.light));
});

test('every text and background pair meets WCAG AA in both modes (#377)', () => {
  for (const mode of ['light', 'dark']) {
    const c = Object.fromEntries(tokens.color[mode].map((x) => [x.name, x.value]));
    const pairs = [{ text: 'foreground', on: 'background' }, ...textPairs(Object.keys(c))];
    for (const name of ['destructive', 'success', 'warning', 'accent', 'popover', 'muted', 'sidebar-accent']) {
      assert.ok(pairs.some((p) => p.text === `${name}-foreground` && p.on === name), `${mode}: ${name} is checked`);
    }
    for (const { text, on } of pairs) {
      const min = ['foreground', 'card-foreground', 'sidebar-foreground'].includes(text) ? 7 : 4.5;
      const ratio = contrastRatio(c[text], c[on]);
      assert.ok(ratio !== null && ratio >= min, `${mode} ${text} on ${on}: ${ratio?.toFixed(2)} < ${min}`);
    }
  }
});

test('touch targets and the smallest screen are fixed', () => {
  assert.equal(tokens.responsive.touchTarget, '44px');
  assert.equal(tokens.responsive.minWidth, '360px');
});

test('the generated document lists every token and the workout-memo mapping', () => {
  const text = renderTokens(tokens);
  for (const s of tokens.textStyles) assert.ok(text.includes(`| \`${s.name}\` |`), s.name);
  for (const c of tokens.color.light) assert.ok(text.includes(`\`--${c.name}\``), c.name);
  assert.ok(text.includes('`--color-ink`'));
  const committed = fs.readFileSync(path.join(root, 'docs/design-tokens.md'), 'utf8').replace(/\r\n/g, '\n');
  assert.equal(committed, text, 'run `npm run tokens:docs` after editing tokens/tokens.json');
});

test('the focus ring and the control border reach 3:1 on every surface in both modes (WCAG 1.4.11, #375)', () => {
  const surfaces = ['background', 'card', 'popover', 'secondary', 'muted', 'accent', 'sidebar', 'sidebar-accent'];
  for (const mode of ['light', 'dark']) {
    const c = Object.fromEntries(tokens.color[mode].map((x) => [x.name, x.value]));
    for (const line of ['ring', 'sidebar-ring', 'input', 'destructive']) {
      for (const on of surfaces) {
        const ratio = contrastRatio(c[line], c[on]);
        assert.ok(ratio !== null && ratio >= 3, `${mode}: ${line} on ${on} is ${ratio?.toFixed(2)}:1`);
      }
    }
    // The ring touches the filled button it belongs to.
    assert.ok(contrastRatio(c.ring, c.primary) >= 3, `${mode}: ring on primary`);
    assert.ok(contrastRatio(c['destructive-foreground'], c.destructive) >= 3, `${mode}: inset ring on destructive`);
  }
});

test('no component fades the focus ring or the control border (#375)', () => {
  const faded = fs
    .readdirSync(path.join(root, 'src'), { recursive: true })
    .filter((f) => /\.tsx?$/.test(f))
    .flatMap((f) => (fs.readFileSync(path.join(root, 'src', f), 'utf8').match(/(?:ring-(?:ring|sidebar-ring|destructive)|border-input)\/\d+/g) ?? []).map((m) => `${f}: ${m}`));
  assert.deepEqual(faded, []);
});
