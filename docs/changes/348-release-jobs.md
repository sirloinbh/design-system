# The release checks run apart from the App key (#348)

Release: none

| File                                 | Change                                                                                               |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `.github/workflows/release.yml`      | `check` job (read only) and `release` job (fresh checkout, no install, write access and the App key) |
| `scripts/update-pin-snapshot.mjs`    | git and the snapshot test run without `PIN_APP_ID` and `PIN_APP_PRIVATE_KEY`                         |
| `scripts/test/release-jobs.test.mjs` | Job separation and the child environment                                                             |
| `docs/release.md`                    | The two jobs                                                                                         |
