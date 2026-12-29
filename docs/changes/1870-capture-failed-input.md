# Quick capture keeps what was not recorded (project-standards#1870)

- Issue: [project-standards#1870](https://github.com/sirloinbh/project-standards/issues/1870)

Release: patch

- After a partly failed confirm, the sentence stays in the input, and each failed record shows its app and values. Before, both were gone and the person had to remember them.
- A full record clears the input only when it still holds the submitted sentence, so text typed during the request stays.
- The checkboxes are disabled while the records are written. Cancel was already locked by #363.
- Same behavior as the capture card of `home` (home#60).
