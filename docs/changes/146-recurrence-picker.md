# #146 Add a recurrence picker for repeating schedules

- Issue: [#146](https://github.com/sirloinbh/design-system/issues/146)
- Branch: `feat/146-recurrence-picker`
- Related: epic #120, [Atlas map](../atlas-map.md)
- Release: minor (1.4.0)

## Changes — 2026-12-05

- `src/components/recurrence-picker/recurrence.ts`: the `Recurrence` value (`frequency`, `interval`, `weekdays`, `monthDay`), `NO_RECURRENCE`, `describeRecurrence` (a plain sentence) and `normalizeRecurrence`.
- `src/components/recurrence-picker/recurrence-picker.tsx`: `RecurrencePicker`, built from `SegmentedControl`, `NumberInput` and `ToggleChips`; the sentence under the controls is a live status. The last weekday cannot be switched off.
- Tests, stories `Components/RecurrencePicker`, the "Repeating schedules" section in `docs/ui-components.md`, an entry in `docs/ui-spec.md`, and the Atlas map row moved from build to have.
- `docs/ui-components.md` also gets the "Choosing and tagging" section that #144 described in its change record but did not include.
- `delivery/ui/frontend/` regenerated.

## Verification

- `npm run check`; baselines for the new stories and the docs page from the pinned container.
