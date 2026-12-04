# #182 Give focus back after a busy action when the button is disabled while busy

- Issue: [#182](https://github.com/sirloinbh/design-system/issues/182)
- Branch: `fix/182-busy-focus`
- Related: sirloinbh/project-standards#1404, sirloinbh/study-log#610
- Release: patch

## Changes — 2026-12-04

- `src/components/busy-button/use-busy.ts`: `run` no longer calls `focus()` in `finally`. A control written as `disabled={busy}` is still disabled at that moment, so the call did nothing and focus stayed on the page. The element is remembered, and an effect after the commit that follows the task (a counter of finished tasks, so it also runs when `busy` never rendered as true) gives focus back when it fell to the page and the element is still on the page. Focus the user moved elsewhere while the task ran is left alone.
- `src/components/busy-button/busy-button.test.tsx`: a test with `disabled={busy}` where focus must return (fails on the old hook), and one where the user focused another control.
- `delivery/`: regenerated.
- App changes: none needed. An app that restores focus itself (study-log's effect from #613) can drop it after the next release.
