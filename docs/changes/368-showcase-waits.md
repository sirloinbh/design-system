# Showcase tests wait for the story, not for a quiet network (#368)

Release: none

- Issue: [sirloinbh/design-system#368](https://github.com/sirloinbh/design-system/issues/368)
- Every test waited for `networkidle`, which is at least 500 ms of silence. A story is now ready when Storybook reports its render as finished and its opening animations have ended. Docs pages and the search page, which load after the render, still wait for the network.
- Compared on all 295 stories at 360px in Chrome: the visible text, the number of elements and the running animations are the same right after the new wait and after the old one.
- A story that throws while it renders fails at once with "the story failed to render".
- The BrushChart touch test tapped while the page was still gliding from a swipe, and lost the tap about one time in three on a PC. It now waits until scrolling stops: 15 of 15 runs pass.
- The trace part of the card was already done in #403.
- `check` keeps the Storybook build. It takes 11 seconds of about 110 in CI, and `check` is the only required check: without it a broken Storybook build could be merged.

Run time of the showcase step in CI (Storybook build and tests), in seconds:

| Runs                                  | Shard 1    | Shard 2    | Both together                |
| ------------------------------------- | ---------- | ---------- | ---------------------------- |
| Before: 12 successful runs since #403 | 240 to 363 | 251 to 363 | 522 to 701, median about 598 |
| After: first full run of #455         | 254        | 322        | 576                          |

The time saved is not visible in CI. The first run is a little under the old median, but the same code differs by more than that from run to run. On a PC the wait itself is about 380 ms shorter per story. The certain gain is that a test no longer depends on the network being quiet.
