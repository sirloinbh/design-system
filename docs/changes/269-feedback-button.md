# #269 FeedbackButton

Release: minor

`FeedbackButton` is a button that opens a feedback dialog: a category (Bug, Idea, Other), a message of 1 to 2000 characters with a counter, and Send. It calls `onSend({ category, message })`; an app passes its `sendFeedback` from project-standards `features.feedback` (#1328). Sent shows a status, a failure shows an alert and keeps the text for a retry.

## Change

| File                                                      | Content                                                       |
| --------------------------------------------------------- | ------------------------------------------------------------- |
| `src/components/feedback-button/feedback-button.tsx`      | The component                                                 |
| `src/components/feedback-button/feedback-button.test.tsx` | Four tests: validation, send, failure and retry, limit, reset |
| `stories/Components/FeedbackButton.stories.tsx`           | Showcase story (button)                                       |
| `docs/ui-components.md`, `docs/ui-spec.md`                | Usage and the spec block                                      |
| `delivery/`                                               | Regenerated copy                                              |
