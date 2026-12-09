# Make the feedback button reopen test independent of timing (#292)

- `src/components/feedback-button/feedback-button.test.tsx`: after the dialog closes the test waits for the "Send feedback" trigger (`findByRole`) and for the cleared textarea (`waitFor`) instead of clicking and reading in the same tick. The delivered copy is regenerated.
- Release: patch
