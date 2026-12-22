# #325 Add a shared tooltip for icon buttons

- Issue: [#325](https://github.com/sirloinbh/design-system/issues/325)
- Branch: `feat/325-tooltip`
- Parent: #320 UX building blocks for every app

Release: minor

## Changes — 2026-12-23

- `Tooltip` and `TooltipProvider` already exist (#136, on `radix-ui`); no new package.
- New `ui/icon-button.tsx`: `IconButton` takes one `label` that is both the `aria-label` and the tooltip text, so the two cannot differ. It is a ghost icon `Button` (40px, 48px on touch), takes `side` and `defaultOpen`, and passes every other `Button` prop and the ref through.
- `AppShell` mounts a `TooltipProvider` in the top bar and uses `IconButton` for "Open menu" and "Search this app". The other top bar buttons (mode, AI, app switcher) live in other files and are not changed here.
- Docs: `docs/ui-spec.md` Tooltip section, `docs/ui-components.md` overlay notes; story "Icon button with tooltip".

## Verification

- Tests: the label is the accessible name; the tooltip shows on keyboard focus and on hover, and hides on Escape and blur; click and other props pass through; the top bar buttons show a tooltip on focus and keep their names.
