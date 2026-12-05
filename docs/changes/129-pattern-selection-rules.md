# #129 Pattern selection rules in the guidelines and the UX audit skill

- Issue: [sirloinbh/design-system#129](https://github.com/sirloinbh/design-system/issues/129) (epic #116)
- Branch: `docs/129-pattern-selection-rules`
- Related: [atlas map](../atlas-map.md), [guidelines](../guidelines.md)
- Release: minor (1.4.0)

## Changes — 2026-12-05

- `docs/guidelines.md`: new "Selection rules" section. Eight rows say which kit component to use when two patterns look alike (bottom sheet or modal, toast or banner, skeleton or spinner, tabs or segmented control, select or combobox, confirm or undo, drawer or sheet, disclosure or dialog), each with a link to a showcase baseline image, and four cross-cutting rules.
- `delivery/ui/skills/std-ux-audit/SKILL.md.tmpl`: a "Pattern choice" row in the per-page measurements, so each app audit checks the rows. The skill reaches the apps through the central sync of `delivery/ui/`.

## Verification

- `npm run check`.
