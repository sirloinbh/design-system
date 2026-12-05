# #133 Add dashboard grids and layout

- Issue: [#133](https://github.com/sirloinbh/design-system/issues/133)
- Branch: `feat/133-dashboard-grid`
- Related: epic #117, [Atlas map](../atlas-map.md)
- Release: minor

## Changes — 2026-12-05

- `src/components/dashboard/grids.tsx`: `ResponsiveGrid` (1, 2, 3 or 4 columns by width, up to `columns`), `BentoGrid` and `BentoItem` (`wide`, `tall`, `large` spans from 640px; spans ignored on a phone; markup order is the reading order).
- `src/components/dashboard/dashboard-layout.tsx`: `DashboardLayout` (sections with the section gap) and `DashboardSection` (a region named by its heading).
- The stories reuse `KpiCard` from #154.
- Tests, stories `Components/Dashboard`, `docs/ui-components.md` and `docs/ui-spec.md`; `delivery/ui/frontend/` regenerated.
- Not in this card: the apps' own dashboards.

## Verification

- `npm run check`; baselines for the new stories and the docs page from the pinned container.
