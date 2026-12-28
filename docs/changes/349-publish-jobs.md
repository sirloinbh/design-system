# The package checks run without the write token (#349)

Release: none

| File                                    | Change                                                                                         |
| --------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `.github/workflows/publish.yml`         | `check` job (read only) and `publish` job (fresh checkout, no install, the only write access)  |
| `scripts/publish-package.mjs`           | Publishes, or compares the integrity of an already published version and fails on a difference |
| `scripts/test/publish-package.test.mjs` | Both                                                                                           |
