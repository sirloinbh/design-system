# #340 Keep the page when translated text is removed

- Issue: [#340](https://github.com/sirloinbh/design-system/issues/340)
- Branch: `fix/340-translated-text-removal`
- Related: [#339](339-translated-spinner.md), the same cause in buttons that show a spinner

Release: patch

## Changes - 2026-12-28

- Fix: page translation replaces a bare text node with a `<font>` element. When React later removed that text, or inserted an element before it, it threw `NotFoundError` and the app unmounted.
- Every component in `src/` was checked with a script that lists the children React adds or removes next to bare text. Besides the three components in the issue, six more had the problem.
- Each text has its own element: `OfflineBanner` (in every app on `AppShell`), `AutosaveIndicator`, `PullToRefresh`, the title of `TimelineItem`, and a text-only `empty` hint in `ChatInterface`.
- Several text parts are now one string: the `Textarea` counter, the `UploadQueue` status and the `SubGoalList` target. React then replaces the whole text, so these also show the current value on a translated page.
- `CompletedText` takes any children, so a hidden element before them is the place where React inserts "Done:".

## Verification

- `translated-text.test.tsx` replaces each text node with `<font>`, then changes the state. All 12 cases for the nine components failed with `NotFoundError` before the fix and pass with it.
- `npm run check`: every step passes.

## Limits and follow-up

- `children` and other content that an app passes in is not wrapped. An app that adds or removes bare text there needs its own element around it.
- `GroupedList` and `RangeSummary` add or remove a node that holds only a space. They are unchanged, because there is nothing to translate in it.
