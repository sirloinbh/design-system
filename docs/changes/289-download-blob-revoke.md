# #289 #290 Two small fixes in the file helpers

Release: patch

- #289 `downloadBlob` releases the temporary address 1 s after the click instead of at once, so browsers that start the download after `click()` returns do not lose the file.
- #290 `formatBytes` picks the unit from the rounded size, so 1048575 bytes reads "1 MB" and not "1024 KB".

No app change is needed. The delivered copy is regenerated.
