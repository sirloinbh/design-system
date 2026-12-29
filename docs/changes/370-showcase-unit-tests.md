# The showcase unit tests run in npm test (#370)

- Issue: [#370](https://github.com/sirloinbh/design-system/issues/370)

Release: none

- Six test files under `showcase/` matched neither Vitest nor Playwright, so they never ran. `vitest.config.ts` now includes them. All 20 tests passed on the first run: nothing had drifted while they were off.
- `scripts/test/test-files-run.test.mjs` reads the patterns from both runner configs and fails when a test file in the repository matches none of them, committed or not.
