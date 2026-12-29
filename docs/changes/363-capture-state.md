# Quick capture keeps its state when the AI panel closes (#363)

- Issue: [#363](https://github.com/sirloinbh/design-system/issues/363)

Release: patch

- The sentence, the proposals, what was left out and the result of a confirm lived in `CapturePanel`, which unmounts when the panel closes. A confirm that finished after that had created records and never said so, which invites a second entry.
- The state is now in the hook `useCapture` (`src/lib/use-capture.ts`), held by the AI shell next to `useAiChat`.
- Cancel is disabled while a confirm runs: the records are already being created.
- Tests close and reopen the panel during review, and during a confirm that then partly fails.
- Limit: a page reload still clears the state, as it does for the chat.
