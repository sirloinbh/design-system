# #168 Add PermissionPriming, PermissionRecovery and useNotificationPermission

- Issue: [#168](https://github.com/sirloinbh/design-system/issues/168)
- Branch: `feat/168-permission-priming`
- Related: epic #125, [Atlas map](../atlas-map.md)
- Release: minor (1.4.0)

## Changes

- `src/components/permission/permission-priming.tsx`: `PermissionPriming`, a card that explains the reason and examples before the browser asks; only its "Turn on" button leads to the browser prompt.
- `src/components/permission/permission-recovery.tsx`: `PermissionRecovery`, shown after "Block": what stays off, the browser steps, and "Check again".
- `src/components/permission/use-notification-permission.ts`: `useNotificationPermission` (`state`, `refresh`, `request`); re-reads on window focus; `unsupported` without the Notification API.
- Tests, stories `Components/Permission`, `docs/ui-components.md`, `docs/ui-spec.md`; `delivery/ui/frontend/` regenerated.
- Not in this card: wiring into an app; `NotificationSettings` (#167) already handles the `default` and `denied` states in the settings page.

## Verification

- eslint, tsc and the permission tests locally; full check, visual baselines and the docs baselines run in CI.
