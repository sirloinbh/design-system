# The release plan does not miss a kit fix marked none (#350)

Release: none

- Issue: [sirloinbh/design-system#350](https://github.com/sirloinbh/design-system/issues/350)
- `scripts/release-plan.mjs` said "no release" when every record said `Release: none`, also when delivered components had changed. It now compares `delivery/` with the last tag and plans at least a patch. If no record asks for a release, it names the records.
- Chose to raise the bump over failing, because old records then need no edit.
- `docs/release.md` says that `none` is only for changes that touch no delivered file.

## Verification

- Tests for a batch of only `none` records, with and without a delivery change.
