# AI requests that end, and proposals people can read (#381, #388)

Release: minor

- Issues: [#381](https://github.com/sirloinbh/design-system/issues/381), [#388](https://github.com/sirloinbh/design-system/issues/388)
- **Time limits.** Allow or Refuse ends after 30 seconds without an answer, Quick capture after 2 minutes, and a chat answer after 60 seconds of silence. The AI service writes to an open chat stream every 15 seconds, also while a change waits for its answer, so a slow answer or a slow person does not end the turn.
- **Buttons come back.** After a lost connection, a timeout or a server error, Allow and Refuse are shown again. Only a 4xx answer marks the call failed. The service takes one answer per call, so a second press cannot run a change twice. A result that already came through the stream stays.
- **Quick capture confirm.** Its timeout message says that some records may already be saved: the service writes them one after another and answers at the end.
- **Readable proposals.** `weightKg` reads "Weight kg", and a nested list has one line per entry ("Reps: 5, Weight kg: 60") instead of JSON. The values are a labelled list under the checkbox, which they describe.
- `valueLines` in `lib/ai-capture` became `valueRows`. No app imported it from the kit; home has its own copy in `capture-data.ts`.
