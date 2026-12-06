import { expect, test } from '@playwright/test';

test('serves the studio while offline after the service worker takes control', async ({
  page,
  context,
}) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Tu estudio de teoría musical' }),
  ).toBeVisible();

  // Warm both lazy module chunks while the network is still available.
  await page.getByRole('link', { name: 'Círculo de quintas', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Círculo de quintas' })).toBeVisible();
  await page.getByRole('link', { name: 'Practicar', exact: true }).click();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Practica teoría musical' }),
  ).toBeVisible();
  await page.getByRole('link', { name: 'Studio', exact: true }).click();

  await page.waitForFunction(
    async () => {
      if (!('serviceWorker' in navigator)) {
        return false;
      }

      const registration = await navigator.serviceWorker.ready;
      return Boolean(registration.active);
    },
    undefined,
    { timeout: 30_000 },
  );

  if (!(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)))) {
    await page.reload();
  }

  await expect
    .poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)))
    .toBe(true);

  await context.setOffline(true);
  await page.reload();

  await expect(
    page.getByRole('heading', { level: 1, name: 'Tu estudio de teoría musical' }),
  ).toBeVisible();

  await page.getByRole('link', { name: 'Círculo de quintas', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Círculo de quintas' })).toBeVisible();

  await page.getByRole('link', { name: 'Practicar', exact: true }).click();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Practica teoría musical' }),
  ).toBeVisible();

  await context.setOffline(false);
});
