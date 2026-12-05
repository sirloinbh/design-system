# #169 Add WelcomeScreen, SetupChecklist, CoachMark and WhatsNew

- Issue: [#169](https://github.com/sirloinbh/design-system/issues/169)
- Branch: `feat/169-onboarding`
- Related: epic #125, [Atlas map](../atlas-map.md)
- Release: minor (1.4.0)

## Changes

- `src/components/onboarding/welcome-screen.tsx`: `WelcomeScreen` (title, sentence, up to three highlights, start and skip).
- `src/components/onboarding/setup-checklist.tsx`: `SetupChecklist` (steps with done state and action, a named progress bar, done message).
- `src/components/onboarding/coach-mark.tsx`: `CoachMark`, a Radix popover anchored to the wrapped control; no focus take-over; "Got it" or a tour with Next, Skip tour and a step count.
- `src/components/onboarding/whats-new.tsx`: `WhatsNew`, a dialog of release notes, newest first.
- Tests, stories `Components/Onboarding`, `docs/ui-components.md`, `docs/ui-spec.md`; `delivery/ui/frontend/` regenerated.
- Not in this card: the "seen once" storage (the app owns it) and wiring into an app.

## Verification

- eslint, tsc and the onboarding tests locally; full check and baselines in CI.

## Follow-up

- The stories are grouped by Atlas category: `Components/Onboarding/Onboarding` with id `components-onboarding` (docs/showcase-tests.md); the baseline file names do not change.
