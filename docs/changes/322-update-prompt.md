# #322 Prompt to reload when a new version is deployed

- Issue: [#322](https://github.com/sirloinbh/design-system/issues/322)
- Branch: `feat/322-update-prompt`
- Parent: #320 UX building blocks for every app

Release: minor

## Changes - 2026-12-23

- `lib/use-update-check.ts`: `useUpdateCheck({ intervalMs, url, enabled })` compares the module script addresses of the running page with those in a fresh `/index.html` (a Vite build hashes the entry script, so no app change is needed). It checks on an interval and when the tab becomes visible, pauses while hidden, and stays silent when a check fails. `pageBuildId` and `htmlBuildId` are exported.
- `update-prompt.tsx`: new `UpdatePrompt`, "A new version is ready" with "Reload" and "Later"; shown once per new version. `AppShell` mounts it under the top bar.
- The check uses `fetch` directly, not `requestJson`, because the answer is HTML and a direct fetch is not counted by the spinner (same effect as `background: true`).
- `AppErrorBoundary` already offers "Reload page" for a failed lazy import; its text is unchanged.
- Docs: `docs/ui-components.md` "New version prompt", `docs/ui-spec.md` `UpdatePrompt`, `docs/layout.md`; a story.

## Verification

- Tests: no prompt while the id is the same; one prompt when it changes; "Reload" reloads; "Later"; checks pause while the tab is hidden and run when it becomes visible; failed checks stay silent; `AppShell` shows the prompt.
