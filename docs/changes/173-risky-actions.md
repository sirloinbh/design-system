# #173 Unsaved changes guard and type-to-confirm

Release: minor

Leaving a changed form asks first, and a large irreversible action needs the name typed.

## Change

| File                                                                                                      | Content                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/unsaved-changes/`                                                                         | `useUnsavedChanges({ dirty, onSave })` returns `guard(leave)` and `dialogProps`; `UnsavedChangesDialog` asks Keep editing, Discard or Save; the browser prompt guards tab close |
| `src/components/type-to-confirm/type-to-confirm.tsx`                                                      | `TypeToConfirm`: the destructive button is inert until the typed text equals `expected`; Enter confirms once it matches                                                         |
| tests, `stories/Components/RiskyActions.stories.tsx`, `docs/ui-spec.md`, `docs/atlas-map.md`, `delivery/` | 10 tests with axe, three stories, spec sections, atlas rows `unsaved-changes` and `type-to-confirm` now `have`                                                                  |

## Notes

- The guard knows no router: apps call `guard(() => navigate(...))`.
- Keep editing has focus when the dialog opens, so a stray Enter never discards.
