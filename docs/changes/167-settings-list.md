# #167 Add SettingsGroup, SettingsRow, ThemeSwitcher and NotificationSettings

- Issue: [#167](https://github.com/sirloinbh/design-system/issues/167)
- Branch: `feat/167-settings-list`
- Related: epic #125, [Atlas map](../atlas-map.md)
- Release: minor (1.4.0)

## Changes

- `src/components/settings/settings-list.tsx`: `SettingsGroup` (titled section and list) and `SettingsRow` (label, description, one control or value; `controlId` makes the label name the control).
- `src/components/settings/theme-switcher.tsx`: `ThemeSwitcher`, a segmented Light, Dark, System control; uses the stored theme when uncontrolled; renders nothing with fewer than two choices (dark-only apps).
- `src/components/settings/notification-settings.tsx`: `NotificationSettings`, one switch per category; off and disabled until push permission is `granted`, with a hint for `default` and `denied`; `pending` disables a switch while its change is saved.
- Tests, stories `Components/Settings`, `docs/ui-components.md`, `docs/ui-spec.md`; `delivery/ui/frontend/` regenerated.
- Not in this card: wiring into an app, and the permission priming and recovery screens (#168).

## Verification

- eslint, tsc and the settings tests locally; the full check, visual baselines (refreshed by a temporary CI commit, reverted) and the docs baselines run in CI.
