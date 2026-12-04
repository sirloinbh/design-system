# #138 Inline validation and an error summary for forms

## Why

Forms had `FieldError` for one message but no shared way to decide when to show it, or to list everything wrong after a submit (UI Pattern Atlas: Inline Validation, Error Summary).

## Changes

| File                                                    | Change                                                                                                                                                 |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/components/form-errors/use-inline-validation.ts`   | `useInlineValidation({ name, value, validate })`: the error shows after the first blur, follows the value, and `check()` shows it on submit            |
| `src/components/form-errors/error-summary.tsx`          | `ErrorSummary`: heading plus one link per error; takes focus, and each link focuses its field (found through `aria-describedby` set by `invalidProps`) |
| `src/components/form-errors/form-errors.test.tsx`       | 7 tests, including tabbing out, a failed submit, the link focusing the field, and a second failed submit                                               |
| `stories/Components/FormErrors.stories.tsx`             | An interactive form and the summary after a submit                                                                                                     |
| `docs/ui-components.md`, `docs/ui-spec.md`, `delivery/` | The use guide, the spec entry and the regenerated delivery folder                                                                                      |

## Atlas map decisions kept

`shake-on-error` is skipped in `docs/atlas-map.md` (decorative; the message is the signal), so no shake animation is built.

## Verification

`npm run check` passes. Baselines for the two stories and the `ui-components` docs page were made in the pinned Playwright container.
