# #164 Rebuild the AI shell chat with streaming text and a thinking indicator

- Issue: [#164](https://github.com/sirloinbh/design-system/issues/164)
- Branch: `feat/164-ai-chat`
- Related: epic #124, [Atlas map](../atlas-map.md)
- Release: minor (1.4.0)

## Changes — 2026-12-05

- `src/components/ai-chat/`: `ChatInterface` (named log, sender names, follows the newest text), `StreamingText` (caret while streaming, `aria-busy`), `ThinkingIndicator` (status with words, static with reduced motion) and `PromptInput` (Enter sends, Shift+Enter adds a line, IME-safe, Send turns into Stop while busy). They are new files; `layout/ai-shell` is not changed here.
- Tests, the story `Components/AiChat`, `docs/ui-components.md` section "AI chat", the four rows in `docs/atlas-map.md`; `delivery/ui/frontend/` regenerated.

## Verification

- Lint, typecheck and the new tests locally; the full check, axe scan and baselines in CI.
