// The top bar with every control an app can have fits a phone (#389): no sideways scroll, and no control cut off.
import { expect, test } from '@playwright/test';

import { pageReady } from './story-ready';

for (const width of [320, 360, 375]) {
  for (const navigation of ['sidebar', 'adaptive', 'bottom-tabs']) {
    test(`the full top bar fits a ${width}px touch screen with ${navigation} navigation (#389)`, async ({
      browser,
    }) => {
      const context = await browser.newContext({
        viewport: { width, height: 800 },
        hasTouch: true,
        isMobile: true,
      });
      const page = await context.newPage();
      await page.goto(
        `/iframe.html?id=layout-appshell--full-top-bar&viewMode=story&args=navigation:${navigation}`,
      );
      await page.waitForSelector('body.sb-show-main');
      await pageReady(page, { id: 'layout-appshell--full-top-bar', type: 'story' });
      const header = page.getByRole('banner');
      await expect(header.getByRole('button', { name: 'Account menu for Sam Lee' })).toBeVisible();
      await expect(header.getByRole('button', { name: 'AI assistant' })).toBeVisible();
      const menu = navigation === 'sidebar' ? 'Open menu' : 'Apps and theme';
      await expect(header.getByRole('button', { name: menu })).toBeVisible();

      const { page: pageWidth, controls } = await page.evaluate(() => ({
        page: document.documentElement.scrollWidth,
        controls: [...document.querySelectorAll('header a, header button')]
          .map((el) => ({ box: el.getBoundingClientRect(), name: el.getAttribute('aria-label') }))
          .filter(({ box }) => box.width > 0)
          .map(({ box, name }) => ({ name, left: box.left, right: box.right })),
      }));
      expect(pageWidth).toBeLessThanOrEqual(width);
      expect(controls.filter((c) => c.left < 0 || c.right > width)).toEqual([]);
      await context.close();
    });
  }
}
