# Trash: backend recipe

The kit's `TrashList` (see [ui-spec.md](ui-spec.md#trashlist)) is the screen. It needs three things from the backend. Follow this recipe so every app does it the same way.

## 1. Soft delete

- Add `deleted_at timestamptz` (null = live) to the table. Do not add a boolean.
- "Delete" sets `deleted_at = now()`. Every query for live records filters `deleted_at is null`; put the filter in the repository layer, never in a screen.
- Unique constraints that must hold only for live rows become partial unique indexes: `create unique index ... on t (name) where deleted_at is null`.
- Rows that point at the deleted record keep pointing at it; they are hidden together with it, not deleted.

## 2. Restore

- `POST /<things>/:id/restore` sets `deleted_at = null`. It is idempotent: restoring a live record succeeds and changes nothing.
- If a live record now conflicts with the restored one (the partial unique index), answer `409` with a message the screen can show; do not rename silently.
- `GET /<things>/trash` lists `id`, a label, and `deleted_at` for the person's deleted records, newest first. `TrashList` computes the days left from `deleted_at`.

## 3. Purge

- Records stay for 30 days (`TrashList`'s `retentionDays`; keep both in step). A nightly job deletes rows with `deleted_at < now() - interval '30 days'` in batches. Use the app's existing job runner and the idempotent purge pattern of `templates/idempotency/` (`schedulePurge`).
- "Delete forever" and "Empty trash" call `DELETE /<things>/:id?permanent=1` and `DELETE /<things>/trash`. Both only touch rows that already have `deleted_at` set.
- Backups: a purged row is still in older backups. Say so in the app's backup notes if the data is personal.

## Screen flow

1. The person deletes: show `toastWithUndo` (the delete already happened; Undo calls restore).
2. The trash screen shows `TrashList`.
3. Use `TypeToConfirm` only for what truly cannot be undone, such as deleting the whole account.
