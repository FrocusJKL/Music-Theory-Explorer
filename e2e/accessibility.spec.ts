import AxeBuilder from '@axe-core/playwright';
import { expect, Page, test } from '@playwright/test';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function analyze(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();

  return results.violations.map((violation) => ({
    rule: violation.id,
    impact: violation.impact,
    targets: violation.nodes.map((node) => node.target.join(' ')),
  }));
}

test.describe('accessibility', () => {
  for (const pageUnderTest of [
    { name: 'home', path: '/' },
    { name: 'explorer', path: '/circle-of-fifths' },
    { name: 'learning', path: '/circle-of-fifths/practice' },
  ]) {
    test(`${pageUnderTest.name} page has no detectable WCAG violations`, async ({ page }) => {
      await page.goto(pageUnderTest.path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

      expect(await analyze(page)).toEqual([]);
    });
  }

  test('light theme has no detectable WCAG violations', async ({ page }) => {
    await page.goto('/circle-of-fifths');
    await page.getByRole('button', { name: 'Cambiar al tema claro' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    expect(await analyze(page)).toEqual([]);
  });

  test('feedback state has no detectable WCAG violations', async ({ page }) => {
    await page.goto('/circle-of-fifths/practice');

    const firstOption = page
      .getByRole('group', { name: 'Opciones de respuesta' })
      .getByRole('button')
      .first();
    await firstOption.click();
    await expect(firstOption).toHaveClass(/option--(correct|incorrect)/);

    expect(await analyze(page)).toEqual([]);
  });
});
