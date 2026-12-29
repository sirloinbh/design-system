// Dialogs, sheets and toasts together, in a real browser: focus and layout are not computed in the unit tests.
import { expect, type Page, test } from '@playwright/test';

async function openStory(page: Page, id: string) {
  await page.goto(`/iframe.html?id=${id}&viewMode=story`);
  await page.waitForSelector('body.sb-show-main', { state: 'attached' });
}

for (const panel of ['sheet', 'dialog']) {
  test(`the keyboard reaches Undo while a ${panel} is open (#446)`, async ({ page }) => {
    await openStory(page, 'components-toasts--undo-over-panel');
    await page.getByRole('button', { name: `Open ${panel}` }).press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Edit workout' });
    const remove = dialog.getByRole('button', { name: 'Delete set' });
    await remove.press('Enter');
    const undo = page.getByRole('button', { name: 'Undo' });
    await expect(undo).toBeVisible();

    await page.keyboard.press('Alt+t');
    for (let i = 0; i < 3 && !(await undo.evaluate((el) => el === document.activeElement)); i += 1)
      await page.keyboard.press('Tab');
    await expect(undo).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByText('Restored')).toBeVisible();
    await expect(dialog).toBeVisible();

    // The trap still holds: Tab goes round inside the panel.
    await remove.focus();
    for (let i = 0; i < 4; i += 1) {
      await page.keyboard.press('Tab');
      expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
    }
  });
}

const SEARCH_BOXES = [
  { name: 'command palette', story: 'components-commandpalette--palette' },
  { name: 'search dialog', story: 'layout-appshell--search', opener: /^Search/ },
];

for (const { name, story, opener } of SEARCH_BOXES) {
  for (const touch of [false, true]) {
    test(`the ${name} fits a 360px ${touch ? 'touch' : 'pointer'} screen (#447)`, async ({
      browser,
    }) => {
      const context = await browser.newContext({
        viewport: { width: 360, height: 800 },
        hasTouch: touch,
        isMobile: touch,
      });
      const page = await context.newPage();
      await openStory(page, story);
      if (opener) await page.getByRole('button', { name: opener }).click();
      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible();
      // The dialog opens with a zoom, which would change the measured sizes.
      await dialog.evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
      const field = dialog.getByRole('combobox');
      expect((await field.boundingBox())?.height).toBe(touch ? 48 : 40);
      // The box around the field adds only its 1px borders: it does not take the spare height of the screen.
      expect((await field.locator('..').boundingBox())?.height).toBe(touch ? 50 : 42);
      const right = await dialog.evaluate((el) =>
        Math.max(
          ...[...el.querySelectorAll('*')].map((child) => child.getBoundingClientRect().right),
        ),
      );
      expect(right).toBeLessThanOrEqual(360);
      await context.close();
    });
  }
}
