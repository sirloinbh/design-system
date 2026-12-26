# #339 Keep the page when a translated button shows its spinner

- Issue: [#339](https://github.com/sirloinbh/design-system/issues/339)
- Branch: `fix/339-translated-spinner`
- Same fix in one app: [cert-manager#384](https://github.com/sirloinbh/cert-manager/pull/384)

Release: patch

## Changes - 2026-12-26

- Fix: page translation replaces a bare text node with a `<font>` element. A button that then put its spinner in front of that text threw `NotFoundError`, and the whole app unmounted.
- The label sits in its own `<span>` in `ConfirmDialog`, `TypeToConfirm`, `UnsavedChangesDialog`, `FeedbackButton`, `LoadMore` and `SessionTimeoutWarning`. The last two are not named in the issue but had the same pattern.
- `BusyButton` and `RetryButton` take any children, for example an icon and text. A `<span>` around them would drop the gap between the two, so the spinner gets its own slot (`<span className="contents">`) instead. While busy, a text-only button keeps its normal side padding (16px) where it used to shrink to 12px.
- Docs: `docs/ui-components.md` says to put the label of a hand-made spinner button in its own element.

## Verification

- `translated-spinner.test.tsx` swaps the label for `<font>`, then starts the wait, for all eight components. All eight cases failed with `NotFoundError` before the fix and pass with it.
- Every step of `npm run check` passes (904 tests passed, 4 skipped).

## Limits and follow-up

- Components that remove bare text (not a spinner in front of a label) can still fail on a translated page: `AutosaveIndicator`, `OfflineBanner` and the over-limit text of `Textarea`. Follow-up: [#340](https://github.com/sirloinbh/design-system/issues/340).
