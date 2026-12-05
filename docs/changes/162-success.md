# #162 Success checkmark, confetti and a reduced-motion helper

- Issue: [#162](https://github.com/sirloinbh/design-system/issues/162)
- Branch: `feat/162-success`
- Related: epic #123, #163 (motion tokens), the [atlas map](../atlas-map.md)
- Release: minor

Saving a record can show a short checkmark, and reaching a goal level can show confetti, both still under reduced motion.

## Changes

| File                                                                                                                   | Content                                                                                                                                                                     |
| ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/lib/use-reduced-motion.ts`                                                                                        | `useReducedMotion()`: the `prefers-reduced-motion` setting, following changes, false on the server                                                                          |
| `src/components/success/success-checkmark.tsx`                                                                         | `SuccessCheckmark`: drawn circle and check on the motion tokens, a polite "Saved" status (`label`), or `decorative`                                                         |
| `src/components/success/confetti.tsx`                                                                                  | `Confetti`: one burst, pieces placed by a fixed formula (no randomness), at most 60, hidden from screen readers, nothing rendered and `onDone` at once under reduced motion |
| `src/components/success/success-screen.tsx`                                                                            | `SuccessScreen`: checkmark, title, line, next step; `celebrate` adds one burst                                                                                              |
| `src/components/success/success.test.tsx`                                                                              | 10 tests: hook, drawing, reduced motion, decorative, burst and its end, cap, screen, announcements                                                                          |
| `stories/Components/Success.stories.tsx`, `docs/ui-components.md`, `docs/ui-spec.md`, `docs/atlas-map.md`, `delivery/` | Stories, guidance, spec, 4 atlas rows now `have` (`success-screen` moved from `skip`)                                                                                       |

## Notes

- No library and no randomness in render. Confetti is for goal levels only; an ordinary save stays a toast (the atlas row for `success-screen` said skip because of this, now `have` for the end of a flow).
- The showcase screenshots disable animations, so they show the settled state.
