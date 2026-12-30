# The strictest type check uses the shared preset (#379)

Release: none

- Issue: [sirloinbh/design-system#379](https://github.com/sirloinbh/design-system/issues/379)
- `tsconfig.strictest.json` extends `@sirloinbh/tsconfig/strictest.json` (1.1.0, #456) instead of repeating its five options. A new strict option in the package now reaches the kit when the version is raised.
- The rest of the card was done before: the two type errors and `typecheck:strictest` in `check` ([379-strictest-kit-types.md](379-strictest-kit-types.md)).

## Verification

- `tsc --showConfig` prints the same options and files before and after.
- `npm run typecheck:strictest` passes, and still reports an unchecked array index and an explicit `undefined` for an optional property.
