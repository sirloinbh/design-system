# #106 Release v1.2.0: CHANGELOG for the NavItem option

- Issue: [sirloinbh/design-system#106](https://github.com/sirloinbh/design-system/issues/106)

Release: none

## Changes — 2026-11-29

- The #104 change record now has `Release: minor` on its own line, so `node scripts/release-plan.mjs` proposes 1.2.0 (it had read the bullet form as a patch).
- `CHANGELOG.md` has the `## 1.2.0` section: #104 only, no app edit needed.
- After the merge the user pushes the tag `v1.2.0` on the merge commit; `release.yml` then creates the Release and opens the pin PR in project-standards.
