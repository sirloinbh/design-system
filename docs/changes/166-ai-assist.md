# #166 Add suggested prompts, context pills, response feedback and regenerate

- Issue: [#166](https://github.com/sirloinbh/design-system/issues/166)
- Branch: `feat/166-ai-assist`
- Related: epic #124, [Atlas map](../atlas-map.md)
- Release: minor (1.4.0)

## Changes — 2026-12-05

- `src/components/ai-assist/`: `SuggestedPrompts`, `ContextPills` (removable pills), `ResponseFeedback` (good and bad answer toggles with `aria-pressed`) and `RegenerateResponse` (busy state keeps focus). New files only.
- Tests, the story `Components/AiAssist`, `docs/ui-components.md` section "AI suggestions, context and feedback", four rows in `docs/atlas-map.md`, four sections in `docs/ui-spec.md`; `delivery/ui/frontend/` regenerated.

## Verification

- Lint, typecheck and the new tests locally; the full check, axe scan and baselines in CI.
