# #335 Tooltip and IconButton work without a TooltipProvider

- Issue: [#335](https://github.com/sirloinbh/design-system/issues/335)
- Branch: `fix/335-tooltip-provider`
- Parent: #320 UX building blocks for every app

Release: patch

## Changes - 2026-12-23

- Fix: Radix throws when a tooltip has no provider above it. An `IconButton` in an app's page content (`AppShell` mounted its provider around the header only) crashed the page into the error screen, and `ThemeToggle`, `AppSwitcher` and `AiShell` crashed outside `AppShell`.
- `Tooltip` wraps its own provider, so `Tooltip` and `IconButton` need nothing above them. `TooltipProvider` stays for sharing one delay.
- `AppShell` mounts its `TooltipProvider` around the whole shell, not only the header.
- The provider wrappers that tests and the `layout-appshell--controls` story added only for this are removed.
- Docs: `docs/ui-components.md` and `docs/ui-spec.md` say no provider is needed.

## Verification

- Tests: an `IconButton` in `AppShell` page content renders with no error screen and shows its tooltip on focus; `Tooltip`, `IconButton`, `ThemeToggle` and `AppSwitcher` with no provider render, show the tooltip and open their menus.
