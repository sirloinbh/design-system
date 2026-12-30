# Releasing the design system

A release is how a change here reaches every app (ADR-0031, delivery model A). The apps never read this repository: the central sync in `sirloinbh/project-standards` delivers a **pinned release** with the per-app values filled in.

## What a release holds

- A tag `v<major>.<minor>.<patch>` (not the `design-tokens/v*` package tags) and a GitHub Release with the CHANGELOG section as notes.
- A folder `delivery/ui/` with the files the apps receive, laid out like an app (`frontend/src/...`, `.tmpl` files carry the per-app variables). It also holds `delivery/ui/skills/std-ux-audit/SKILL.md.tmpl`, the UX audit skill (#1168), which is written there and not generated. Stories, showcase files and docs never go in `delivery/`.

## Choosing the version

Each change record (`docs/changes/<issue>-<slug>.md`) may carry one line `Release: major`, `minor`, `patch` or `none`; a record without it counts as `patch`. The bump levels are the ADR-0031 table (major = an app edit is needed, minor = backward-compatible addition, patch = fix). Use `none` only for a change that touches no file in `delivery/`, such as docs, tests of the scripts or CI.

`node scripts/release-plan.mjs` reads the records added since the last `v*` tag and prints the highest bump, the next version (`1.0.0` for the first release) and a CHANGELOG draft. When `delivery/` changed since that tag, it plans at least a patch and names the records if all of them say `none` (#350).

## Token package version

The kit uses tokens from `@sirloinbh/design-tokens`, which has its own version and tag. **A kit release needs at least the token version in `packages/design-tokens/package.json` at its tag** (now 1.3.0; kit 1.13.0 needs 1.3.0; kit 1.12.0 needs 1.2.0; kit 1.1.0 to 1.11.0 already used tokens that 1.1.1 does not have). The pin PR says that version. With an older package the newer classes do nothing: the text of a destructive badge was unreadable in the apps that way (#351).

- When a token, a utility or a font file changes: raise the version, add the entry to `packages/design-tokens/CHANGELOG.md` and run `node scripts/package-guard.mjs --record`. `npm run check` fails when the shipped files change under a recorded version. The hashes are in `scripts/package-hashes.json`.
- The user pushes `design-tokens/v<version>` before the `v<version>` tag of a kit release that needs it. `publish.yml` publishes the package.
- Then raise `@sirloinbh/design-tokens` under `packages` in `versions.json` of project-standards. The sync changes `frontend/package.json` in each app but not the lockfile, so every sync PR needs a lockfile commit (project-standards `docs/dependency-policy.md`, "Pin-bump checklist").

## Steps

1. Open a release PR: run `node scripts/release-plan.mjs`, paste the draft as the newest `## <version>` section of `CHANGELOG.md`, and name the app changes a **major** release needs under it. `npm run check` and review as usual.
2. After the merge, the user pushes the tag `v<version>` on the merge commit (user step, like the package tags).
3. `release.yml` runs in two jobs (#348). `check` (read access) installs the dependencies, runs `npm run check` and checks the tag against the newest CHANGELOG version. `release` starts from a fresh checkout, installs nothing, and alone gets `contents: write` and the `PIN_APP_*` values. It creates the Release, and opens or updates the PR `chore/design-system-<version>` in project-standards that raises `versions.json` `design-system` to that version and commit. When the release changes the files the apps receive, `scripts/update-pin-snapshot.mjs` then commits the regenerated `scripts/test/fixtures/sync-snapshot.json` to that branch as a second commit, so `check` passes without a manual commit (#175); review that file list in the PR.
4. project-standards reviews that PR (and checks the release against every app, #1178). After the merge its sync opens a PR in each app, in wave order (ADR-0029).

A major release is merged in project-standards only together with the app changes it needs.

## One-time setup (user steps)

- Install the sync GitHub App on `sirloinbh/project-standards` with Contents and Pull requests write, then set the variable `PIN_APP_ID` and the secret `PIN_APP_PRIVATE_KEY` in this repository. Without them `release.yml` still creates the Release and warns that the pin PR was not opened.
