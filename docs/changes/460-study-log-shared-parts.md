# Tab counts, an always-there More, and a leave guard for links and Back (#460)

Release: minor

- Issue: [#460](https://github.com/sirloinbh/design-system/issues/460)
- Model: the local versions in study-log (`frontend/src/ui-local/`).

## Changes

- `BottomTabBar`: `count` and `countLabel` on an item (shown as a badge, spoken as "Reviews, 3 due"), `more.always` and `more.active`. The "More" button has `aria-haspopup="dialog"`. In every app on the adaptive shell it now looks current while the menu is open and on a page without a tab.
- `useUnsavedChanges`: `navigate` turns on the question for in-app links and Back, with the history entry technique of study-log. `onUnsavedEntry()` is its `onSentinel()`. It is opt-in because an app that already guards its navigation would ask twice.
- Different from study-log: Discard first takes the extra entry off and then follows the link, and a save from the dialog waits for the same. `history.back()` answers later, so a navigation made at once could be undone.
- `StackedBarChart`: no change. The fixed padding was removed in #357, which is in 1.12.0. A 30-day story and a browser check at 360px now cover it.

## Verification

- Unit tests per part. The guard tests use the real history of jsdom, in StrictMode.
- `showcase/tests/unsaved-changes.pw.ts` presses Back and a link in Chromium at 360px.

## For study-log

- The bar is not fixed or hidden from 768px by itself: pass `className="fixed inset-x-0 bottom-0 z-[var(--z-sticky)] md:hidden"`.
- The dialog texts are props: `title`, `keepLabel`, `discardLabel`. There is no description line.
- Icons are 16px instead of 20px. The stacked chart shows the totals in the tooltip and has a value axis, instead of a number above each bar.
