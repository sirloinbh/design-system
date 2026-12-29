# Escape cancels a pointer drag in Sortable (#358)

Release: patch

- Issue: [sirloinbh/design-system#358](https://github.com/sirloinbh/design-system/issues/358)
- Escape during a drag in `SortableList` or `KanbanBoard` announced a cancel but left the drag running, so the next pointer move and the release still saved a new order. Escape now ends the drag.
- The key is caught on the window while a drag runs, so it works when the grip has no focus (Safari) and does not also close a dialog around the list.

## Verification

- A test drags, presses Escape, moves on and releases: the order stays and `onChange` is not called.
