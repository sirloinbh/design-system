# #247 Fix the DateStepper overflow at 320px

- Issue: [#247](https://github.com/sirloinbh/design-system/issues/247)
- Branch: `fix/247-date-stepper-320`
- Release: patch

## Changes — 2026-12-06

- `src/components/ui/date-stepper.tsx`: the date field is `max-[359px]:w-40` (160px) below 360px; it stays `w-52` from 360px up. The stepper was 296px wide, which with 16px page padding on each side scrolled a 320px screen sideways by 8px.
- `src/components/ui/date-stepper.test.tsx`: checks both width classes.

## Verification

- Checked in workout-memo at 320px with Playwright (`e2e/layout.spec.ts`, mobile project): the overflow test passed with the change and failed without it.
- `npm run check`: see the PR.
