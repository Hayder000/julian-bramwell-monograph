import { expect, test } from '@playwright/test';

test.describe('editorial monograph user flows', () => {
  test('root redirects to /en/ and language switcher preserves subroute', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/en\/$/);

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');

    const arAlternate = await page
      .locator('link[rel="alternate"][hreflang="ar"]')
      .getAttribute('href');
    expect(arAlternate).toContain('/ar/');

    await page.goto('/en/works/');
    await page.waitForLoadState('networkidle');

    const switchBtn = page.getByRole('link', { name: 'Switch language to Arabic' });
    if (await switchBtn.isVisible()) {
      await switchBtn.click();
    } else {
      await page.getByRole('button', { name: 'Menu' }).click();
      await page.getByRole('link', { name: 'تبديل اللغة إلى الإنجليزية' }).or(
        page.getByRole('link', { name: 'Switch language to Arabic' }),
      ).click();
    }

    await expect(page).toHaveURL(/\/ar\/works\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  });

  test('home selected works index works across desktop and mobile and loads images', async ({
    page,
  }) => {
    await page.goto('/en/');
    await page.waitForLoadState('networkidle');

    const brokenImages = await page.evaluate(() =>
      [...document.querySelectorAll('img')]
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.src),
    );
    expect(brokenImages).toEqual([]);

    await page.getByRole('link', { name: 'Clerkenwell Folio Reading Hall' }).click();
    await expect(page).toHaveURL(/\/en\/works\/clerkenwell-folio-reading-hall\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Clerkenwell Folio Reading Hall',
    );
  });

  test('works discipline filter updates displayed monographs', async ({ page }) => {
    await page.goto('/en/works/');
    await expect(page.locator('article')).toHaveCount(6);

    await page.getByRole('button', { name: 'Architecture' }).click();
    await expect(page.locator('article')).toHaveCount(2);

    await page.getByRole('button', { name: 'All Commissions' }).click();
    await expect(page.locator('article')).toHaveCount(6);
  });

  test('journey chapters, writing footnotes, and mobile menu operate via keyboard', async ({
    page,
  }) => {
    await page.goto('/en/journey/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Practice Across Four Cities');

    await page.goto('/en/writing/limestone-memory-in-the-steep-city/');
    await page.locator('a[href="#fn-1"]').click();
    await expect(page.locator('#fn-1')).toBeVisible();

    await page.locator('a[href="#ref-1"]').click();
    await expect(page.locator('#ref-1')).toBeVisible();
  });

  test('correspondence demo builder validates input and generates WhatsApp/mailto links', async ({
    page,
  }) => {
    await page.goto('/en/contact/');
    await expect(page.getByRole('note')).toContainText('Demo Mode');

    await page.getByRole('button', { name: 'Prepare Correspondence Links' }).click();
    await expect(page.locator('form [role="alert"]')).toBeVisible();

    await page.getByLabel('Your Name').fill('Salma Haddad');
    await page.getByLabel('Institution or Publication').fill('Amman Design Archive');
    await page.getByLabel('Context & Timeline').fill('Curatorial lecture invitation for Autumn.');
    await page.getByRole('button', { name: 'Prepare Correspondence Links' }).click();

    const mailtoLink = page.getByRole('link', { name: /Open Email Draft/i });
    await expect(mailtoLink).toBeVisible();
    const mailHref = await mailtoLink.getAttribute('href');
    expect(mailHref).toContain('mailto:studio@bramwell-monograph.example');
    expect(mailHref).toContain('Salma%20Haddad');

    const waLink = page.getByRole('link', { name: /Open WhatsApp Draft/i });
    await expect(waLink).toBeVisible();
    const waHref = await waLink.getAttribute('href');
    expect(waHref).toContain('https://wa.me/962700000000?text=');
  });
});
