# #180 Release v1.2.2: CHANGELOG for the AppShell 320px fix

- Issue: [sirloinbh/design-system#180](https://github.com/sirloinbh/design-system/issues/180)
- Branch: `docs/180-release-1-2-2`

Release: none

## Changes — 2026-12-04

- `CHANGELOG.md` has the `## 1.2.2` section: #175 (none), #178 (patch) and this record. No app edit needed.
- After the merge the user pushes the tag `v1.2.2` on the merge commit; `release.yml` then creates the Release and opens the pin PR in project-standards.

## Verification

- `node scripts/release-plan.mjs`: bump patch, next 1.2.2.
