import { expect, test } from '@playwright/test';

test.describe('studio home', () => {
  test('lists the available and planned music modules', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Music Studio/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Tu estudio de teoría musical' }),
    ).toBeVisible();

    await expect(page.getByRole('heading', { level: 4 })).toHaveCount(12);
    await expect(
      page.getByRole('heading', { level: 4, name: 'Circle of Fifths Explorer' }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { level: 4, name: 'Chord Explorer' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 4, name: 'Rhythm Trainer' })).toBeVisible();

    // Only implemented modules are links; planned modules are not focusable.
    await expect(page.getByRole('link', { name: 'Circle of Fifths Explorer' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Chord Explorer' })).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Music Quiz' })).toHaveCount(0);
  });

  test('opens the circle module and keeps the legacy practice link working', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'Circle of Fifths Explorer' }).click();
    await expect(page).toHaveURL(/\/circle-of-fifths$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Círculo de quintas' })).toBeVisible();

    await page.goto('/learn');
    await expect(page).toHaveURL(/\/circle-of-fifths\/practice$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Practica teoría musical' }),
    ).toBeVisible();
  });

  test('has no horizontal overflow across the studio on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const hasOverflow = () =>
      page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);

    expect(await hasOverflow()).toBe(false);

    await page.getByRole('link', { name: 'Circle of Fifths Explorer' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Círculo de quintas' })).toBeVisible();
    expect(await hasOverflow()).toBe(false);

    await page.getByRole('link', { name: 'Practicar', exact: true }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Practica teoría musical' }),
    ).toBeVisible();
    expect(await hasOverflow()).toBe(false);
  });
});
