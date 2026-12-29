# PullToRefresh works on a real touch screen (#353)

- Issue: [#353](https://github.com/sirloinbh/design-system/issues/353)

Release: patch

## Confirmed first

In Chrome with touch emulation, on the code before this change: a pull at the top went `pulling` and back to `idle` before the threshold, because the browser took the drag for scrolling and cancelled the pointer; and a drag on a page scrolled to 300px did start a pull.

## Changes

- `PullToRefresh` listens to touch events instead of pointer events, with a `touchmove` listener that is not passive. Once a drag from the top goes down, the browser no longer gets it. An upward or sideways drag, and a second finger, are left alone, so a `SwipeToDelete` row inside still works.
- "At the top" now looks at what really scrolls: scroll areas inside the list, the nearest one around it, or the page.
- `overscroll-behavior-y: contain` for a list that scrolls itself.
- A pen counts only when the browser reports it as touch. The "Refresh" button is unchanged.

## Verification

- New `showcase/tests/touch.pw.ts` sends real touch input to the built Storybook: a long pull ends in `refreshing`; a drag on a scrolled page scrolls it and starts nothing. Both tests fail on the old code. They run in CI with the other showcase tests.
- Not tried on a physical phone or in Safari.
