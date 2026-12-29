// "Reduce motion" is a rule of the browser's CSS, so the unit tests cannot see whether it wins (#449).
import { expect, type Page, test } from '@playwright/test';

const button = (name: string | RegExp) => (page: Page) =>
  page.getByRole('button', { name }).click();

const OVERLAYS: { story: string; slot: string; open?: (page: Page) => Promise<void> }[] = [
  {
    story: 'components-overlays--dialog-closed',
    slot: 'dialog-content',
    open: button('Open dialog'),
  },
  { story: 'components-overlays--sheet-right', slot: 'sheet-content', open: button('Open sheet') },
  {
    story: 'components-overlays--drawer-bottom',
    slot: 'drawer-content',
    open: button('Open drawer'),
  },
  { story: 'components-overlays--menu', slot: 'dropdown-menu-content', open: button('Actions') },
  {
    story: 'components-pickers--select-default',
    slot: 'select-content',
    open: (page) => page.getByRole('combobox').click(),
  },
  { story: 'components-smalloverlays--popover-open', slot: 'popover-content' },
  { story: 'components-smalloverlays--tooltip-open', slot: 'tooltip-content' },
  { story: 'components-smalloverlays--hover-card-open', slot: 'hover-card-content' },
  {
    story: 'components-smalloverlays--context-menu-closed',
    slot: 'context-menu-content',
    open: (page) => page.getByText('Right click or long press here').click({ button: 'right' }),
  },
];

/** Opens and closes the overlay; returns every animation, and every move or zoom by transition, that started. */
async function motionOf(page: Page, { story, slot, open }: (typeof OVERLAYS)[number]) {
  await page.addInitScript(() => {
    const started: string[] = [];
    (window as unknown as { started: string[] }).started = started;
    const note = (event: Event, name: string) => {
      if (name.startsWith('sb-')) return; // Storybook's own loading spinner
      const el = event.target as HTMLElement;
      started.push(`${el.dataset.slot ?? el.tagName}: ${name}`);
    };
    document.addEventListener('animationstart', (e) => note(e, e.animationName), true);
    document.addEventListener(
      'transitionrun',
      (e) => /^(transform|translate|scale)$/.test(e.propertyName) && note(e, e.propertyName),
      true,
    );
  });
  await page.goto(`/iframe.html?id=${story}&viewMode=story`);
  await page.waitForSelector('body.sb-show-main', { state: 'attached' });
  await open?.(page);
  const overlay = page.locator(`[data-slot="${slot}"]`);
  await expect(overlay).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(overlay).toHaveCount(0);
  return page.evaluate(() => (window as unknown as { started: string[] }).started);
}

for (const overlay of OVERLAYS) {
  test(`${overlay.slot} opens and closes without motion under reduced motion (#449)`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect(await motionOf(page, overlay)).toEqual([]);
  });
}

test('the same check sees the motion when it is not reduced (#449)', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const started = await motionOf(page, OVERLAYS[0]);
  expect(started).toContain('dialog-content: enter');
  expect(started).toContain('dialog-content: exit');
});
