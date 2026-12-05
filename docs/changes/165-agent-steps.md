# #165 Show tool approval and agent steps in the AI shell

- Issue: [#165](https://github.com/sirloinbh/design-system/issues/165)
- Branch: `feat/165-agent-steps`
- Related: epic #124, [Atlas map](../atlas-map.md)
- Release: minor (1.4.0)

## Changes — 2026-12-05

- `src/components/ai-agent/`: `ToolApproval` (tool and app name, a list of what will change, Allow and Refuse, focus on Allow, outcome line after the answer, a destructive variant) and `AgentSteps` (a numbered list with an icon and the state in words, plus a "done of total" status line). New files; `layout/ai-shell` is not changed here.
- Tests, the story `Components/AiAgent`, `docs/ui-components.md` section "AI tool approval and steps", two rows in `docs/atlas-map.md`; `delivery/ui/frontend/` regenerated.

## Verification

- Lint, typecheck and the new tests locally; the full check, axe scan and baselines in CI.
