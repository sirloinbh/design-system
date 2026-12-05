# #145 Inline edit with an autosave indicator

Release: minor

A simple field is edited in place and saved without a Save button, with a visible saving and saved state.

## Change

| File                                                                                                    | Content                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/inline-edit/inline-edit.tsx`                                                            | `InlineEdit`: text on a button, an Input on press; Enter or leaving saves, Escape restores, `validate`, async `onSave` with a retry on failure |
| `src/components/inline-edit/autosave-indicator.tsx`                                                     | `AutosaveIndicator`: an always present polite status: Saving, Saved, Could not save with Retry                                                 |
| tests, `stories/Components/InlineEdit.stories.tsx`, `docs/ui-spec.md`, `docs/atlas-map.md`, `delivery/` | 9 tests, three stories, atlas rows `inline-edit` and `autosave-indicator` now `have`                                                           |

## Notes

- One line of text only. Several fields that belong together stay a form.
- Nothing is sent when the value did not change, and Escape never saves, even though the field then loses focus.
