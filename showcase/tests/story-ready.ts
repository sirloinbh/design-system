import type { Page } from '@playwright/test';

// Pages that load something after they have rendered: the search page reads Storybook's index.json.
const LOADS_LATER = new Set(['guidelines-search--page']);

/**
 * Waits until an opened page shows its final content. A story is ready when Storybook reports its render as finished and
 * its opening animations have ended; a story that threw is ready too, and shows Storybook's error screen. Waiting for a quiet network instead costs at least 500 ms in every test (#368), so
 * only the docs pages, which report no render phase, and the pages in `LOADS_LATER` do that.
 */
export async function pageReady(page: Page, { id, type }: { id: string; type: 'story' | 'docs' }) {
  if (type === 'docs' || LOADS_LATER.has(id)) {
    await page.waitForLoadState('networkidle');
  } else {
    // Not an async function: a promise counts as true here, and the wait would end at once.
    await page.waitForFunction(() => {
      const preview = (
        window as unknown as { __STORYBOOK_PREVIEW__?: { currentRender?: { phase?: string } } }
      ).__STORYBOOK_PREVIEW__;
      return ['completed', 'finished', 'errored'].includes(preview?.currentRender?.phase ?? '');
    });
  }
  await page.evaluate(async () => {
    // Effects that run after the render, such as placing a popover, take a frame or two.
    for (let i = 0; i < 2; i += 1) await new Promise((done) => requestAnimationFrame(done));
    // A spinner never ends; everything else does. A cancelled animation rejects, and has ended too.
    const ending = document
      .getAnimations()
      .filter((animation) => animation.effect?.getComputedTiming().endTime !== Infinity);
    await Promise.allSettled(ending.map((animation) => animation.finished));
    await document.fonts.ready;
  });
}
