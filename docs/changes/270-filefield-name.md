# #270 FileField: show the chosen file name

Release: minor

`FileField` clears its input right after a choice, so nothing showed which file was picked. The new optional prop `showFileName` keeps the chosen name (or "N files") beside the button as a polite status, with the full list in its `title`. Without the prop the markup is unchanged.

## Change

| File                                            | Content                             |
| ----------------------------------------------- | ----------------------------------- |
| `src/components/file-field/file-field.tsx`      | `showFileName` and the name readout |
| `src/components/file-field/file-field.test.tsx` | Two tests                           |
| `stories/Components/FileField.stories.tsx`      | Story `ShowFileName`                |
| `docs/ui-components.md`, `docs/ui-spec.md`      | One phrase each                     |
| `delivery/`                                     | Regenerated copy                    |
