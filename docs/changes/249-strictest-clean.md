# #249 Make the kit compile under the strictest tsconfig preset

Release: none

`src/` and `test/` now compile with `@sirloinbh/tsconfig/strictest.json` (`exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`, `noPropertyAccessFromIndexSignature`, `noImplicitOverride`) with no change in behaviour.

## Why

Apps that adopt the strictest preset (project-standards `features.strictestTsconfig`) compile the delivered kit with it. Before this change 172 errors came from the kit itself.

## Change

| File                                                        | Content                                                                                                                                                                |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tsconfig.strictest.json`, `package.json`                   | New config for `src` and `test`; new script `typecheck:strictest`                                                                                                      |
| optional props and options in `src/components/`, `src/lib/` | `x?: T` became `x?: T \| undefined`, so callers may pass `undefined` (public props only get wider)                                                                     |
| `src/lib/utils.ts`                                          | `omitUndefined(props)` for third-party props (Radix, vaul, sonner, react-router) that do not accept an explicit `undefined`: `<Dialog {...omitUndefined({ open })} />` |
| unchecked index reads                                       | `??`, `?.` or a guard instead of an unchecked read; `chart-looks.ts` `lookOf` falls back to the first look                                                             |
| `dataset['itemId']`, `override state`, `override render()`  | Bracket access for index signatures; `override` on `ChartBoundary`                                                                                                     |
| tests                                                       | `?.` and `?? fallback` reads so a missing element still fails the assertion                                                                                            |
| `delivery/ui/frontend/`                                     | Regenerated with `npm run delivery`                                                                                                                                    |

## Notes

- Not added to `check`: the installed `@sirloinbh/tsconfig` is 1.0.0 and has no `strictest.json`. After the pin is raised to 1.1.0 or later, append `&& npm run typecheck:strictest` after `npm run typecheck`.
- Small guards replace reads that could only fail by throwing: `CommandPalette` Enter with no result does nothing; `Slider` formats a missing value as 0.
- `send()` in `src/lib/api.ts` keeps passing `headers: undefined` to `fetch` (the tests pin it) through one documented cast.

## Verified

- `tsc -p tsconfig.strictest.json --noEmit`: 0 errors (was 172); `tsc --noEmit`, ESLint and Prettier on the changed files: clean.
- `vitest run`: 135 files, 771 tests pass (3 skipped) after `npm run delivery`.
