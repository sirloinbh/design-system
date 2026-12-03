# #175 Commit the sync snapshot to the project-standards pin PR

- Issue: [#175](https://github.com/sirloinbh/design-system/issues/175)
- Branch: `feat/175-pin-pr-snapshot`
- Related: sirloinbh/project-standards#1248
- Release: none

## Changes — 2026-12-03

- `scripts/update-pin-snapshot.mjs`: checks the pin branch out of project-standards with the App token (passed as git config in the environment, never on a command line), runs the snapshot test in update mode so it renders the pinned release, and commits `scripts/test/fixtures/sync-snapshot.json` to the branch when it changed.
- `.github/workflows/release.yml`: runs it right after the pin PR step.
- `scripts/open-pin-pr.mjs`: the pin PR body tells the reviewer about the second commit.
- `docs/release.md` describes the step. A test covers the commit-only-when-changed rule.

## Not checked here

- The whole flow needs a real tag and the App secrets, so it is verified on the next release whose kit files change. An unchanged snapshot (such as v1.2.1) makes no commit.
