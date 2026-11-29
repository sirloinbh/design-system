# #111 Read list-style Release lines and list #109 in the 1.2.0 notes

- Issue: [#111](https://github.com/sirloinbh/design-system/issues/111)
- Branch: `fix/111-release-line-list-item`
- Related: #109 (the record that was misread), #106 (the 1.2.0 section)

Release: none

## Changes — 2026-11-29

- `scripts/release-plan.mjs`: `parseBump` accepts an optional list marker (`- Release: minor`) and a trailing note (`- Release: none (documentation only)`). 32 records use the list form; before this they counted as patch. Only records since the last tag are read, so released versions do not change: since `v1.1.0` the plan now reads #104 minor, #106 none, #109 minor, and this record none, and the next version stays 1.2.0.
- `CHANGELOG.md`: the 1.2.0 section, not tagged yet, lists #109 and this change and mentions the Level menu components in its summary.
- Tests: list item, trailing note, a level that is not a whole word, and a line that does not start with `Release:`.

## Verification

- `node scripts/release-plan.mjs`: bump minor, next 1.2.0, records #104, #106, #109 (minor), #111.
- `npm run check`: passes (Tests 410 passed | 3 skipped; Storybook build completed).
