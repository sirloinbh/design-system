# Focus returns after a recent search and a closed confirm dialog (#374)

Release: patch

- Issue: [sirloinbh/design-system#374](https://github.com/sirloinbh/design-system/issues/374)
- `SearchDialog`: choosing, removing or clearing recent searches puts focus back in the search field, so the arrow keys and Enter keep working.
- `TrashList`: cancelling "Delete forever" or "Empty trash" returns focus to the button that opened it. After a confirmed delete that button is gone, so focus goes to the trash itself, which is now a named group and stays on the page when it becomes empty.
- `BackupSection`: closing the import question returns focus to the import button.

## Verification

- Focus tests in the three test files, including the delete of the last record.
