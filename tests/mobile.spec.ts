import { expect, test } from '@playwright/test';

const routes = [
  '/en/',
  '/ar/',
  '/en/works/',
  '/ar/works/',
  '/en/works/dar-al-athar-courtyard-annex/',
  '/ar/works/dar-al-athar-courtyard-annex/',
  '/en/journey/',
  '/ar/journey/',
  '/en/writing/',
  '/ar/writing/',
  '/en/writing/limestone-memory-in-the-steep-city/',
  '/ar/writing/limestone-memory-in-the-steep-city/',
  '/en/contact/',
  '/ar/contact/',
];

for (const route of routes) {
  test.describe(`mobile checks ${route}`, () => {
    test('has no horizontal overflow and clean console', async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => consoleErrors.push(err.message));

      await page.goto(route);
      await page.waitForLoadState('networkidle');

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
      expect(consoleErrors).toEqual([]);
    });

    test('form fields are at least 16px', async ({ page }) => {
      await page.goto(route);
      const small = await page.evaluate(() =>
        [...document.querySelectorAll('input, select, textarea')]
          .filter((el) => parseFloat(getComputedStyle(el).fontSize) < 16)
          .map((el) => el.outerHTML.slice(0, 80)),
      );
      expect(small).toEqual([]);
    });

    test('tap targets are at least 44px', async ({ page }) => {
      await page.goto(route);
      const tiny = await page.evaluate(() =>
        [...document.querySelectorAll('a, button, [role="button"]')]
          .filter((el) => !(el.tagName === 'A' && el.closest('p, sup')))
          .filter((el) => !el.classList.contains('sr-only'))
          .map((el) => ({ el, r: el.getBoundingClientRect() }))
          .filter(({ r }) => r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44))
          .map(({ el, r }) => `${Math.round(r.width)}x${Math.round(r.height)} ${el.outerHTML.slice(0, 80)}`),
      );
      expect(tiny).toEqual([]);
    });

    test('viewport meta allows zoom and covers safe areas', async ({ page }) => {
      await page.goto(route);
      const content = await page.locator('meta[name="viewport"]').getAttribute('content');
      expect(content).toContain('viewport-fit=cover');
      expect(content).not.toMatch(/user-scalable=no|maximum-scale/);
    });
  });
}

test.describe('responsive mobile widths 320 to 430px', () => {
  const widths = [320, 360, 390, 430] as const;

  for (const locale of ['en', 'ar'] as const) {
    for (const width of widths) {
      test(`no overflow and full screenshot ${locale} at ${width}px`, async ({ page }, info) => {
        test.skip(info.project.name !== 'Mobile Safari', 'Run width sweep once on Mobile Safari WebKit');
        await page.setViewportSize({ width, height: 844 });
        await page.goto(`/${locale}/`);
        await page.waitForLoadState('networkidle');

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);

        await page.screenshot({
          path: `test-results/mobile-${locale}-${width}.png`,
          fullPage: true,
        });
      });
    }
  }
});
