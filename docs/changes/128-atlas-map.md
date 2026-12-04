# #128 Map every UI Pattern Atlas pattern to the kit

- Issue: [#128](https://github.com/sirloinbh/design-system/issues/128)
- Branch: `docs/128-atlas-map`
- Related: epic #116, sirloinbh/project-standards#1330
- Release: none (docs only)

## Changes — 2026-12-04

- `docs/atlas-map.md`: all 445 pattern pages of the [UI Pattern Atlas](https://ui-pattern-atlas.pages.dev/) in 35 categories, each with a decision (have 62, build 121, skip 262), the kit component or card, and a reason. Only names, categories and our decisions are recorded, not the site's text or code. The 11 reference categories (laws of UX, biases, and so on) are out of the map.
- The epic quoted 362 patterns in 40 categories; the site now lists 445 patterns in 35 pattern categories.
- Every build row points to an existing card (#131 to #174). Four patterns had no card (`radio-group`, `radio-card`, `slider`, `range-slider`), so #186 was added under #120.
- `README.md` links the map (not `docs/ui-components.md`: that page is a showcase story with a visual baseline).

## Verification

- `npm run check:docs` equivalent: format and link checks; the row counts come from the generator that read the site's data.
