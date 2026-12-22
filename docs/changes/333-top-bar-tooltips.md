# #333 Add tooltips to the remaining top bar icon buttons

- Issue: [#333](https://github.com/sirloinbh/design-system/issues/333)
- Branch: `feat/333-top-bar-tooltips`
- Parent: #320 UX building blocks for every app

Release: patch

## Changes - 2026-12-23

- `theme-toggle.tsx`, `app-switcher.tsx` and `ai-shell.tsx` use `IconButton` (#325): the theme menu ("Theme: <mode>"), "Switch app", "AI assistant", and "Send" and "New conversation" in the AI panel. Each keeps its accessible name and its menu or sheet trigger behaviour.
- Tests for `AppSwitcher` and `AiShell` mount a `TooltipProvider`, as `AppShell` does; `AppShell` tests check the tooltip on keyboard focus and that the theme menu still opens.

## Verification

- Tests: each top bar button shows its tooltip on keyboard focus and keeps its name; the theme and app menus and the AI sheet still open; `AiShell` conversation tests unchanged.
