// Touch gestures on the built Storybook, through Chromium's own touch input. Synthetic pointer events in the unit tests
// never show what the browser does with a drag: it scrolls the page and cancels the pointer (#353).
import { expect, type Page, test } from '@playwright/test';

import { pageReady } from './story-ready';

test.use({ viewport: { width: 360, height: 800 }, hasTouch: true, isMobile: true });

async function openStory(page: Page, id: string) {
  await page.goto(`/iframe.html?id=${id}&viewMode=story`);
  await page.waitForSelector('body.sb-show-main');
  await pageReady(page, { id, type: 'story' });
}

/** Room above and below the story, so the page itself scrolls as it does in an app. */
async function makePageTall(page: Page, above = 0) {
  await page.evaluate((top) => {
    const root = document.querySelector<HTMLElement>('#storybook-root');
    if (!root) throw new Error('no story root');
    root.style.paddingTop = `${top}px`;
    root.style.paddingBottom = '2000px';
  }, above);
}

/** One finger from `from` to `to` in small steps, as a real drag sends them. */
async function drag(page: Page, from: { x: number; y: number }, to: { x: number; y: number }) {
  const client = await page.context().newCDPSession(page);
  const steps = 12;
  await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] });
  for (let step = 1; step <= steps; step += 1) {
    const at = (start: number, end: number) => start + ((end - start) * step) / steps;
    await client.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: at(from.x, to.x), y: at(from.y, to.y) }],
    });
  }
  await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await client.detach();
}

/** Resolves when neither the page nor an element in it has scrolled for 200 ms. */
async function scrollingStopped(page: Page) {
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        const stopped = () => {
          document.removeEventListener('scroll', onScroll, true);
          resolve();
        };
        let timer = setTimeout(stopped, 200);
        const onScroll = () => {
          clearTimeout(timer);
          timer = setTimeout(stopped, 200);
        };
        document.addEventListener('scroll', onScroll, true);
      }),
  );
}

/** Every state PullToRefresh goes through from now on; `refreshing` appears only when `onRefresh` runs. */
async function recordStates(page: Page) {
  await page.evaluate(() => {
    const area = document.querySelector('[data-slot="pull-to-refresh"]');
    if (!area) throw new Error('no PullToRefresh in this story');
    const states: string[] = [];
    Object.assign(window, { pullStates: states });
    new MutationObserver(() => states.push(area.getAttribute('data-state') ?? '')).observe(area, {
      attributeFilter: ['data-state'],
    });
  });
  return () => page.evaluate(() => (window as unknown as { pullStates: string[] }).pullStates);
}

const rowPoint = async (page: Page) => {
  const box = await page.getByText('Pull this list down').boundingBox();
  if (!box) throw new Error('the list is not visible');
  return { x: box.x + 40, y: box.y + box.height / 2 };
};

test('PullToRefresh refreshes after a long pull at the top of a page that can scroll (#353)', async ({
  page,
}) => {
  await openStory(page, 'components-touchactions--pull-list');
  await makePageTall(page);
  const states = await recordStates(page);
  const start = await rowPoint(page);
  await drag(page, start, { x: start.x, y: start.y + 240 });
  await expect.poll(states).toEqual(['pulling', 'ready', 'refreshing', 'idle']);
});

test('PullToRefresh leaves a drag on a scrolled page to the browser (#353)', async ({ page }) => {
  await openStory(page, 'components-touchactions--pull-list');
  await makePageTall(page, 400);
  await page.evaluate(() => window.scrollTo(0, 300));
  expect(await page.evaluate(() => window.scrollY)).toBe(300);
  const states = await recordStates(page);
  const start = await rowPoint(page);
  await drag(page, start, { x: start.x, y: start.y + 240 });
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(200);
  expect(await states()).toEqual([]);
});

test('a swipe on a BrushChart scrolls the page or the chart and picks nothing; taps pick a range (#356)', async ({
  page,
}) => {
  await openStory(page, 'components-brush-chart--many');
  await makePageTall(page);
  const status = page.locator('figure [role="status"]');
  const chart = page.locator('[data-slot="brush-scroll"]');
  const box = await chart.boundingBox();
  if (!box) throw new Error('the chart is not visible');
  const start = { x: box.x + 200, y: box.y + 120 };
  await drag(page, start, { x: start.x - 150, y: start.y });
  await expect.poll(() => chart.evaluate((el) => el.scrollLeft)).toBeGreaterThan(50);
  await drag(page, start, { x: start.x, y: start.y - 100 });
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(30);
  await expect(status).toHaveText('All 30 points');

  // The page glides on after a swipe, and a tap during that only stops it.
  await scrollingStopped(page);
  await page.getByRole('button', { name: /^11\/12:/ }).tap();
  await page.getByRole('button', { name: /^11\/15:/ }).tap();
  await expect(status).toHaveText('11/12 to 11/15: 4 points');
});
