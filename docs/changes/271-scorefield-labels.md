# #271 ScoreField: names for each value

Release: minor

`ScoreField` showed only the number and the two end captions. The new optional prop `valueLabels` names every value in order (for example Poor, Fair, Good): the text sits under the number and is part of the radio's name, so a screen reader reads "3 Good". Without the prop nothing changes.

## Change

| File                                              | Content                         |
| ------------------------------------------------- | ------------------------------- |
| `src/components/score-field/score-field.tsx`      | `valueLabels` and the text line |
| `src/components/score-field/score-field.test.tsx` | Two tests                       |
| `stories/Components/ScoreField.stories.tsx`       | Story `ValueLabels`             |
| `docs/ui-spec.md`                                 | One phrase in the States line   |
| `delivery/`                                       | Regenerated copy                |
