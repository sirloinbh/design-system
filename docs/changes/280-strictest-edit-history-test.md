# #280 Make edit-history.test.tsx strictest-clean

Release: none

`src/components/edit-history/edit-history.test.tsx` passed `getAllByRole('listitem')[1]` (possibly undefined under `noUncheckedIndexedAccess`) to `within` (TS2345). The test now guards the row first, so a missing row still fails. A `tsc` run over `src` and `test` with the strictest preset flags finds no other error. Listed in the unreleased 1.7.0 section, so no version of its own; tag v1.7.0 on the merge commit of this change.
