# The showcase check runs in two shards with 4 workers (#403)

Release: none

- Issue: [sirloinbh/design-system#403](https://github.com/sirloinbh/design-system/issues/403)
- The same tests, themes, widths and screenshots run. They are split over two jobs, `showcase (1)` and `showcase (2)`, and each uses the 4 cores of its runner. Before, one job used 2 workers.
- A trace is recorded only for the retry of a failed test. Recording it for every test cost about 10 % (58 tests on a PC: 48.4 s and 43.6 s).
- 4 workers alone were not enough: 13.2 minutes for 1220 tests, against 14.5 to 18.8 with 2 workers.
- The slow checkout in the card (195 s) did not come back: 1 to 5 seconds in 36 runs on 2026-12-29. It was not a property of the repository.
- The reports are now `showcase-test-report-1` and `showcase-test-report-2`.
