# #114 Release v1.2.1: CHANGELOG for the 4px spacing steps

- Issue: [sirloinbh/design-system#114](https://github.com/sirloinbh/design-system/issues/114)
- Branch: `docs/114-release-1-2-1`

Release: none

## Changes — 2026-11-29

- `CHANGELOG.md` has the `## 1.2.1` section: #108 (patch) and this record, no app edit needed.
- After the merge the user pushes the tag `v1.2.1` on the merge commit; `release.yml` then creates the Release and opens the pin PR in project-standards.

## Verification

- `node scripts/release-plan.mjs`: bump patch, next 1.2.1, records #108 (patch), #114 (none).
- `npm run check`: passes.
