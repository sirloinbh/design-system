# #154 Add KpiCard and Sparkline

- Issue: [#154](https://github.com/sirloinbh/design-system/issues/154)
- Branch: `feat/154-kpi-card`
- Related: epic #121, [Atlas map](../atlas-map.md)
- Release: minor

## Changes — 2026-12-05

- `src/components/kpi-card/sparkline.tsx`: `Sparkline` (`values`, `label`): a small inline SVG trend line with the last point marked; an image with `label` as its name, hidden from assistive technology without one; no animation. Written inline so it does not depend on lane-5's chart module.
- `src/components/kpi-card/kpi-card.tsx`: `KpiCard` (`label`, `value`, `unit`, `change`, `trend`, `trendLabel`, `icon`, `foot`): the value with a change (an arrow and a spoken Up, Down or No change, colored by `tone` good, bad or neutral) and the sparkline. `StatCard` is unchanged.
- Tests, stories `Components/KpiCard`, `docs/ui-components.md` and `docs/ui-spec.md` sections; `delivery/ui/frontend/` regenerated.
- Not in this card: charts with axes (#155, lane-5).

## Verification

- `npm run check`; baselines for the new stories and the docs page from the pinned container.
