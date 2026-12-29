# The kit compiles under the strictest preset again, and check tests it (#379)

Release: patch

- `IconButton` and the error screens passed an `undefined` that `exactOptionalPropertyTypes` refuses. Nine apps compile the kit with that option, so the app check of 1.11.0 failed in all of them.
- `EmptyState` variants accept `className={undefined}` too, like the error screens now do.
- The `SearchDialog` test stubbed the page address without a host name, so it failed in every app with the AI panel.
- `npm run check` runs `typecheck:strictest`. The options are written in `tsconfig.strictest.json`, because the installed `@sirloinbh/tsconfig` 1.0.0 has no strictest preset.
- Still open on #379: raise that package to 1.1.0 and extend its preset instead.
