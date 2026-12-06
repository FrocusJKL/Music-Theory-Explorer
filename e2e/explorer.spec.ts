import { expect, test } from '@playwright/test';

test.describe('circle explorer', () => {
  test('loads the circle and keeps the key detail in sync', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));

    await page.goto('/circle-of-fifths');

    await expect(page).toHaveTitle(/Círculo de quintas/);
    await expect(page.getByRole('heading', { level: 1, name: 'Círculo de quintas' })).toBeVisible();

    const keys = page.getByRole('group', { name: 'Círculo de quintas' }).getByRole('button');
    await expect(keys).toHaveCount(12);

    await page.getByRole('button', { name: /^G Em/ }).click();

    await expect(page.getByRole('heading', { level: 2, name: 'G mayor' })).toBeVisible();
    await expect(page.locator('p.sr-only[role="status"]')).toContainText('1 sostenido');
    await expect(page.getByRole('button', { name: /^G Em/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await page.getByRole('button', { name: 'Dominante: D mayor' }).click();
    await expect(page.getByRole('heading', { level: 2, name: 'D mayor' })).toBeVisible();
    await expect(page.getByRole('button', { name: /^D Bm/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    const pianoKeys = page
      .getByRole('group', { name: 'Piano interactivo con las notas de la escala resaltadas' })
      .getByRole('button');
    await expect(pianoKeys).toHaveCount(24);
    await expect(page.getByRole('button', { name: 'D, tónica, en la escala' })).toHaveCount(2);

    expect(pageErrors).toEqual([]);
  });

  test('supports keyboard navigation across the circle', async ({ page }) => {
    await page.goto('/circle-of-fifths');

    const cMajor = page.getByRole('button', { name: /^C Am/ });
    await cMajor.focus();
    await page.keyboard.press('ArrowRight');

    const gMajor = page.getByRole('button', { name: /^G Em/ });
    await expect(gMajor).toBeFocused();
    await expect(gMajor).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('heading', { level: 2, name: 'G mayor' })).toBeVisible();
  });

  test('persists language, notation and theme preferences', async ({ page }) => {
    await page.goto('/circle-of-fifths');

    await page.getByRole('button', { name: 'English' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Circle of fifths' })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).toHaveTitle(/Circle of fifths/);

    await expect(page.getByRole('button', { name: /^G Em/ })).toBeVisible();
    await page.getByRole('button', { name: 'Solfege (Do Re Mi)' }).click();
    await expect(page.getByRole('button', { name: /^Sol Mim/ })).toBeVisible();

    await page.getByRole('button', { name: 'Letters (C D E)' }).click();
    await expect(page.getByRole('button', { name: /^G Em/ })).toBeVisible();

    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await page.reload();

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.getByRole('heading', { level: 1, name: 'Circle of fifths' })).toBeVisible();
    await expect(page.getByRole('button', { name: /^G Em/ })).toBeVisible();
  });

  test('ships a valid installable manifest', async ({ page }) => {
    await page.goto('/circle-of-fifths');

    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute(
      'href',
      'manifest.webmanifest',
    );

    const response = await page.request.get('/manifest.webmanifest');
    expect(response.ok()).toBeTruthy();

    const manifest = (await response.json()) as {
      name?: string;
      display?: string;
      icons?: { sizes?: string; purpose?: string }[];
    };

    expect(manifest.name).toBe('Music Studio');
    expect(manifest.display).toBe('standalone');
    expect(manifest.icons?.some((icon) => icon.purpose === 'maskable')).toBe(true);
    expect(manifest.icons?.some((icon) => icon.sizes === '512x512')).toBe(true);
  });

  test('has no horizontal overflow on a mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/circle-of-fifths');

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(hasOverflow).toBe(false);

    await page.getByRole('link', { name: 'Practicar', exact: true }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Practica teoría musical' }),
    ).toBeVisible();
  });
});
