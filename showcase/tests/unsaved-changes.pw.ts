// The Back button of a real browser on a changed form (#460). The unit tests use the history of jsdom, which handles a
// step back and a navigation at the same moment differently.
import { expect, type Page, test } from '@playwright/test';

test.use({ viewport: { width: 360, height: 800 }, hasTouch: true, isMobile: true });

const FORM =
  '/iframe.html?id=components-risky-actions--unsaved-changes-link-and-back&viewMode=story';

async function openForm(page: Page) {
  await page.goto('/index.json');
  await page.goto(FORM);
  await page.getByText('The form has unsaved changes.').tap();
}

const back = (page: Page) => page.evaluate(() => window.history.back());

test('Back asks every time, and Discard leaves for the page before', async ({ page }) => {
  await openForm(page);
  for (let i = 0; i < 2; i += 1) {
    await back(page);
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: 'Keep editing' }).tap();
    await expect(page.getByRole('dialog')).toBeHidden();
    expect(page.url()).toContain('unsaved-changes-link-and-back');
  }
  await back(page);
  // The browser asks nothing more here: the story page is left through its own dialog.
  page.on('dialog', (dialog) => void dialog.accept());
  await page.getByRole('button', { name: 'Discard' }).tap();
  await page.waitForURL('**/index.json');
});

test('a link asks, and Discard follows it with one entry in the history', async ({ page }) => {
  await openForm(page);
  const before = await page.evaluate(() => window.history.length);
  await page.getByRole('link', { name: 'Another page' }).tap();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Discard' }).tap();
  await page.waitForURL('**/other');
  // The new page took the place of the extra entry.
  expect(await page.evaluate(() => window.history.length)).toBe(before);
});
