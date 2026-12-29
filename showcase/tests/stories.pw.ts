// Browser checks over every story of the built Storybook: a screenshot per theme and width, an accessibility
// scan, the 12px text floor and the English-only rule. Run with `npm run showcase:test` (builds Storybook first).
import fs from 'node:fs';

import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

type IndexEntry = { id: string; title: string; type: 'story' | 'docs' };

const index = JSON.parse(fs.readFileSync('.local/storybook-static/index.json', 'utf8')) as {
  entries: Record<string, IndexEntry>;
};
const entries = Object.values(index.entries);
const THEMES = ['light', 'dark'] as const;
const WIDTHS = [360, 1280] as const;
const visual = !!process.env.SHOWCASE_VISUAL;

// Accessibility issues that are tracked and not fixed yet. Remove an entry when its issue is closed.
const KNOWN_AXE_ISSUES: { rule: string; target: string; issue: string }[] = [];

function isKnownIssue(rule: string, target: string): boolean {
  return KNOWN_AXE_ISSUES.some((k) => k.rule === rule && target.includes(k.target));
}

const HANGUL = /[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]/;
const MIN_TEXT_PX = 12;
// Stories that show no text at all. Every other page must have some, or the two text checks would pass on nothing.
const NO_TEXT = new Set([
  'components-button--icon-only',
  'components-date-range-and-month--month',
  'components-feedback--skeletons',
  'components-feedback--spinners',
  'components-kpicard--sparkline-only',
  'components-loadstate--card',
  'components-loadstate--cards',
  'components-loadstate--rows',
  'components-pickers--date-field-default',
  'components-pickers--number-input-default',
  'components-pickers--time-field-default',
  'layout-accountmenu--with-picture',
  'layout-appshell--controls',
]);

for (const entry of entries) {
  for (const theme of THEMES) {
    for (const width of WIDTHS) {
      test(`${entry.id} ${theme} ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        // The accessibility addon scans each story by itself once it has rendered. Axe runs one scan at a time per page,
        // so that scan is set to manual here and only the scan below runs (#401).
        const globals = encodeURIComponent(`theme:${theme};a11y.manual:!true`);
        await page.goto(`/iframe.html?id=${entry.id}&viewMode=${entry.type}&globals=${globals}`);
        // Storybook marks the body once the story has rendered (an open dialog leaves the story root empty).
        await page.waitForSelector('body.sb-show-main, body.sb-show-errordisplay', {
          state: 'attached',
        });
        await expect(
          page.locator('body.sb-show-errordisplay'),
          'the story failed to render',
        ).toHaveCount(0);
        await page.evaluate(() => document.fonts.ready);
        // Let content that loads after the first render (for example the search index) settle.
        await page.waitForLoadState('networkidle');

        // Accessibility: no serious or critical issues.
        // The whole page: open dialogs render in a portal outside the story root.
        const axe = await new AxeBuilder({ page }).analyze();
        const blocking = axe.violations
          .filter((v) => v.impact === 'serious' || v.impact === 'critical')
          .map((v) => ({
            ...v,
            nodes: v.nodes.filter((n) => !isKnownIssue(v.id, n.target.join(' '))),
          }))
          .filter((v) => v.nodes.length > 0);
        expect(
          blocking.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
          'serious or critical accessibility issues',
        ).toEqual([]);

        // Every text a person can see: the story or docs page and what it opens in a portal on the body (dialogs, menus,
        // toasts). Storybook's own messages are in the body too, but hidden (#383).
        const texts = await page.evaluate(() => {
          const out: { text: string; line: string; px: number }[] = [];
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const text = node.textContent?.trim();
            const el = node.parentElement;
            if (!text || !el || el.closest('script, style, noscript, template')) continue;
            // Also false inside a hidden parent, which the element's own style does not tell.
            if (!el.checkVisibility({ visibilityProperty: true })) continue;
            out.push({
              text,
              // The block around the text, where a `korean-ok` mark may stand.
              line: el.closest('p, li, td, th, pre, h1, h2, h3, h4')?.textContent ?? text,
              px: parseFloat(getComputedStyle(el).fontSize),
            });
          }
          return out;
        });
        if (!NO_TEXT.has(entry.id))
          expect(texts.length, 'texts found on the page').toBeGreaterThan(0);

        // 12px floor: no visible text smaller than 12px.
        const small = texts.filter(({ px }) => px < MIN_TEXT_PX);
        expect(
          small.map(({ text, px }) => `${text.slice(0, 40)} (${px}px)`),
          'text under 12px',
        ).toEqual([]);

        // English only: no Hangul in rendered text, except content marked korean-ok.
        const hangul = texts.filter(
          ({ text, line }) => HANGUL.test(text) && !line.includes('korean-ok'),
        );
        expect(
          hangul.map(({ text }) => text),
          'Hangul in the rendered page',
        ).toEqual([]);

        // Docs pages are markdown with no visual logic of their own, and editing one would change its baseline in every parallel PR (#226).
        // Their checks above still run; the component stories carry the visuals.
        if (visual && entry.type !== 'docs') {
          await expect(page).toHaveScreenshot(`${entry.id}-${theme}-${width}.png`, {
            fullPage: true,
          });
        }
      });
    }
  }
}

// The shell's top bar fits a 320px phone: no sideways scroll (#178).
test('layout-appshell--default has no horizontal overflow at 320px on a touch screen', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 320, height: 800 },
    hasTouch: true,
    isMobile: true,
  });
  const page = await context.newPage();
  await page.goto('/iframe.html?id=layout-appshell--default&viewMode=story');
  await page.waitForSelector('body.sb-show-main');
  await page.waitForLoadState('networkidle');
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
  await context.close();
});
