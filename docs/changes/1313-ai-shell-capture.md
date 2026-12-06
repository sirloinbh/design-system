# Quick capture inside the AI shell (sirloinbh/project-standards#1313)

Release: minor

## Why

The home app has a quick-capture card (home#6): one sentence such as "bench 60kg 5x5" becomes proposed records in the apps, and only the ones you approve run. The same box belongs in the AI shell, so it is one tap away in every app.

## Changes

- `src/components/layout/capture-panel.tsx` (new): the capture box. One input, a Review button that asks shared-ai what the sentence would record (nothing runs), a list of proposals each with a checkbox, "Record N items" that runs only the approved ones, and a list of what each one did. Failures and "nothing to record" show as a message.
- `src/lib/ai-capture.ts` (new): `POST /api/chat/capture` and `POST /api/chat/capture/confirm` with the shared cookie and guard header, the same behaviour as home's `capture-data.ts`.
- `src/components/layout/ai-shell.tsx`: the panel has a Chat / Quick capture switch (`SegmentedControl`). The capture part is hidden, not unmounted, so a sentence being typed or a list waiting for confirmation survives a switch. Where there is no AI service the button is still absent.
- `delivery/ui/frontend/`: regenerated with `npm run delivery`.
- Tests in `src/components/layout/ai-shell.test.tsx`: propose, approve some, run only those; nothing runs before confirmation and Cancel; nothing to record and a refusal; the typed sentence survives a switch.

## App changes

None needed: apps with `features.aiShell` receive the new files with the next sync. Home keeps its own card on the Overview.

## Checks

- `npm run test -- src/components/layout/ai-shell.test.tsx` (17 passed), eslint, prettier, `tsc --noEmit`, `npm run delivery`. CI runs the full check.
