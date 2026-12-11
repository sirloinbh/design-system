# #296 DataTable ignores selected rows that no longer exist

Release: none (goes into the next patch)

`DataTable` kept the selected keys as given. After a bulk action removed the rows, the bar still said "3 selected" while `selectedRows` was empty. The keys are now matched against the current rows before they are counted, so the count equals `selectedRows.length`, in the controlled and the uncontrolled case. A test removes selected rows and expects the bar to go; the delivered copy is regenerated.
