# #130 Group the showcase by Atlas category and link each story to its pattern

- Issue: [#130](https://github.com/sirloinbh/design-system/issues/130)
- Branch: `feat/130-showcase-categories`
- Related: epic #116, [Atlas map](../atlas-map.md)
- Release: minor (1.4.0)

## Changes — 2026-12-05

- Every file in `stories/Components/` now has `id: 'components-<name>'` and `title: 'Components/<Atlas category>/<name>'`. The sidebar shows the Atlas categories (Overlay, Lists and tables, AI, Search and discovery, and so on). The explicit `id` is the old auto-generated id, so story URLs and all screenshot baselines are unchanged: no image was renamed or re-taken.
- New docs page "Guidelines / Atlas coverage" (`stories/Guidelines/AtlasCoverage.mdx`, entry `atlas-coverage` in `showcase/guidelines/docs.ts`) renders `docs/atlas-map.md`, so the coverage per category is always current: no generated copy to go stale. Docs pages have no screenshot baselines (#226).
- `scripts/test/story-categories.test.mjs`: a component story must use `Components/<category from the Atlas map>/<name>` with the matching `id`, and ids must be unique. A new story with the old title fails the check.
- Docs: "Story titles and ids" in `docs/showcase-tests.md`.
- Atlas links: each pattern's link is in the coverage page and in the section of `docs/ui-components.md` for its component. Per-story links were not added; the stories have no autodocs pages to put them on.

## Verification

- Lint, typecheck and the script tests locally (47 pass); the full check, axe scan and the screenshot comparison in CI. If a baseline name were to change, the screenshot comparison would show it.
