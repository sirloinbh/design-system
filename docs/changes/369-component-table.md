# One component list, and a declared test package (#369, #378)

Release: none

- Issues: [#369](https://github.com/sirloinbh/design-system/issues/369), [#378](https://github.com/sirloinbh/design-system/issues/378)
- `docs/ui-components.md` had the component list twice, each with rows the other lacked. It is one list now, with a note in every row. Seven files that were in neither copy are added.
- The list and the shared helpers table are not padded any more. The file went from 177,000 to about 102,000 characters.
- `scripts/test/ui-components-list.test.mjs` fails when a file of `src/components/ui` is missing from the list or is in it twice.
- `@testing-library/user-event` is a dev dependency at 14.6.8, the version the apps use. Five tests of the kit import it; until now it came only through Storybook, at 14.6.13.
