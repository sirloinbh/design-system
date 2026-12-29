# Current lint and TypeScript packages, and the managed files checked in CI (#456)

Release: none

- Issue: [sirloinbh/design-system#456](https://github.com/sirloinbh/design-system/issues/456)
- `@sirloinbh/eslint-config` 1.2.0 to 1.3.0 and `@sirloinbh/tsconfig` 1.0.0 to 1.1.0, with the lockfile. No other package changes. The owner approved both on 2026-12-30.
- The newer rules report nothing. The one that matters here, no `dangerouslySetInnerHTML`, is active in `src/` and `showcase/`. Story files turn off the whole `no-restricted-syntax` rule because Storybook needs default exports, so it does not cover them.
- CI runs `node .standards/check.mjs` after `npm ci`. An edited managed file, or a shared package with another version than `.standards/manifest.json`, now fails the required check.

## Verification

- Both packages were published by the tag-triggered `publish` run in project-standards (runs 47602791134 and 47602791200, success, commit 968e296). They have no dependencies and no install scripts.
- With one line added to `.editorconfig`, the check named the file and ended with exit code 1. Restored, it passes.
