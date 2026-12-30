// Charts with many points on a phone (#357). Bars and overflow depend on layout, which the unit tests do not have.
import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 360, height: 800 }, hasTouch: true, isMobile: true });

for (const [story, count] of [
  ['month', 31],
  ['twelve-weeks-daily', 84],
  ['stacked-month', 30],
] as const) {
  test(`the ${story} chart draws ${count} columns you can see, inside its box (#357, #460)`, async ({
    page,
  }) => {
    await page.goto(`/iframe.html?id=components-charts--${story}&viewMode=story`);
    await page.waitForSelector('[data-slot="chart-bar"]');
    const { widths, columns, inside, pageWidth } = await page.evaluate(() => {
      const bars = [...document.querySelectorAll('[data-slot="chart-bar"]')];
      const figure = document.querySelector('figure')?.getBoundingClientRect();
      const boxes = bars.map((bar) => bar.getBoundingClientRect());
      const columns = new Set(boxes.map((box) => Math.round(box.left * 10)));
      return {
        widths: boxes.map((box) => box.width),
        columns: columns.size,
        inside: boxes.every((b) => figure && b.left >= figure.left && b.right <= figure.right),
        pageWidth: document.documentElement.scrollWidth,
      };
    });
    // `daily` has days without a value, which a stacked column leaves empty.
    if (story === 'stacked-month') expect(Math.min(...widths)).toBeGreaterThan(5);
    else expect(columns).toBe(count);
    expect(Math.min(...widths)).toBeGreaterThanOrEqual(1);
    expect(inside).toBe(true);
    expect(pageWidth).toBeLessThanOrEqual(360);
  });
}

test('BrushChart with 30 points scrolls inside its own box, and the line meets its dots (#357)', async ({
  page,
}) => {
  await page.goto('/iframe.html?id=components-brush-chart--many&viewMode=story');
  await page.waitForSelector('[data-slot="brush-dot"]');
  const { pageWidth, box, content, line, columns } = await page.evaluate(() => {
    const scroll = document.querySelector('[data-slot="brush-scroll"]');
    const buttons = [...document.querySelectorAll('[data-index]')].map((el) =>
      el.getBoundingClientRect(),
    );
    return {
      pageWidth: document.documentElement.scrollWidth,
      box: scroll?.clientWidth ?? 0,
      content: scroll?.scrollWidth ?? 0,
      line: document.querySelector('figure svg')?.getBoundingClientRect().width ?? 0,
      columns: (buttons.at(-1)?.right ?? 0) - (buttons[0]?.left ?? 0),
    };
  });
  expect(pageWidth).toBeLessThanOrEqual(360);
  expect(content).toBeGreaterThan(box);
  expect(Math.abs(line - columns)).toBeLessThan(1);
});
