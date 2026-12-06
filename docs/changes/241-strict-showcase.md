# #241 Restore the strict showcase screenshot check on main

- Issue: [#241](https://github.com/sirloinbh/design-system/issues/241)
- Branch: `fix/241-strict-showcase`
- Release: none (CI only)

## What happened

To make baselines for new stories in CI, the card branches (#164 to #171, #153, #151) each got a temporary commit that changed `.github/workflows/showcase-tests.yml` to run `npm run showcase:test -- --update-snapshots` and upload `showcase/tests/__screenshots__`, followed by a revert commit after the artifact was downloaded. On #212 (card #165) the branch needed a second refresh round after a merge of main; the revert step took the older temporary commit again instead of the newest one, so the newest one (945406b) stayed and went to main with the PR. From then on the screenshot comparison on main could not fail.

## Changes — 2026-12-05

- `.github/workflows/showcase-tests.yml` is back to the original: `npm run showcase:test`, and only `playwright-report` and `test-results` are uploaded.
- Rule from now on: no temporary workflow change on a branch that will be merged to main. Take new baselines from the CI artifact of a branch-only change (a throwaway branch or a workflow_dispatch run), then copy the images into the PR branch.

## Verification

- `git diff 30e9333 -- .github/workflows/showcase-tests.yml` is empty. The first strict run on main after this merge is checked and any visual regression is reported to the lane that merged it.
