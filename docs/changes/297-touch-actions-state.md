# #297 Touch actions: stuck swipe drag and long press after unmount

Release: none (goes into the next patch)

`SwipeToDelete` now captures the pointer on press and ends the drag when the capture is lost, so a mouse release outside the row no longer leaves the row following the pointer. `useLongPress` clears its timer when the element unmounts, so `onLongPress` cannot run for a row that is gone. Two tests cover them; the delivered copy is regenerated.
