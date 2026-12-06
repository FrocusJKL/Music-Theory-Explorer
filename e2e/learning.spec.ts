import { expect, Page, test } from '@playwright/test';

function optionButtons(page: Page) {
  return page.getByRole('group', { name: 'Opciones de respuesta' }).getByRole('button');
}

function statValue(page: Page, label: string) {
  return page
    .locator('.stat')
    .filter({ has: page.locator('dt', { hasText: new RegExp(`^${label}$`, 'i') }) })
    .locator('dd');
}

async function solveCurrentRound(page: Page): Promise<void> {
  const options = optionButtons(page);
  const count = await options.count();

  for (let index = 0; index < count; index += 1) {
    const option = options.nth(index);
    if ((await option.getAttribute('aria-disabled')) === 'true') {
      continue;
    }

    await option.click();
    await expect(option).toHaveClass(/option--(correct|incorrect)/);

    if ((await option.getAttribute('class'))?.includes('option--correct')) {
      return;
    }

    await expect(page.locator('.feedback__message--retry')).toBeVisible();
  }

  throw new Error('No correct option was available');
}

test.describe('learning mode', () => {
  test('answers a round, shows retry feedback and advances', async ({ page }) => {
    await page.goto('/circle-of-fifths/practice');

    await expect(page).toHaveTitle(/Practicar teoría musical/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Practica teoría musical' }),
    ).toBeVisible();
    await expect(page.locator('.round-pill')).toHaveText('Ronda 1');
    await expect(optionButtons(page)).toHaveCount(4);

    const firstOption = optionButtons(page).first();
    await firstOption.click();
    await expect(firstOption).toHaveClass(/option--(correct|incorrect)/);

    if ((await firstOption.getAttribute('class'))?.includes('option--incorrect')) {
      await expect(page.locator('.feedback__message--retry')).toContainText('Intenta nuevamente');
      await expect(firstOption).toHaveAttribute('aria-disabled', 'true');
      await solveCurrentRound(page);
      await expect(statValue(page, 'Puntos')).toHaveText('5');
      await expect(statValue(page, 'Racha')).toHaveText('0');
    } else {
      await expect(page.locator('.feedback__message--correct')).toContainText('¡Correcto!');
      await expect(statValue(page, 'Puntos')).toHaveText('10');
      await expect(statValue(page, 'Racha')).toHaveText('1');
    }

    const next = page.getByRole('button', { name: 'Siguiente pregunta' });
    await expect(next).toBeFocused();
    await next.click();

    await expect(page.locator('.round-pill')).toHaveText('Ronda 2');
    await expect(page.locator('.question h3')).toContainText('relativa menor');
    await expect(page.locator('.question h3')).toBeFocused();
  });

  test('restarts a session while keeping the persisted best streak', async ({ page }) => {
    await page.goto('/circle-of-fifths/practice');
    await page.evaluate(() =>
      localStorage.setItem('cof:v1:learning', JSON.stringify({ bestStreak: 7 })),
    );
    await page.reload();

    await expect(statValue(page, 'Mejor racha')).toHaveText('7');
    await solveCurrentRound(page);
    await expect(page.getByRole('button', { name: 'Siguiente pregunta' })).toBeFocused();

    await page.getByRole('button', { name: 'Reiniciar sesión' }).click();

    await expect(page.locator('.round-pill')).toHaveText('Ronda 1');
    await expect(statValue(page, 'Puntos')).toHaveText('0');
    await expect(statValue(page, 'Racha')).toHaveText('0');
    await expect(statValue(page, 'Mejor racha')).not.toHaveText('0');
    await expect(page.locator('.question h3')).toBeFocused();
  });

  test('switches the exercise UI to English and letter notation', async ({ page }) => {
    await page.goto('/circle-of-fifths/practice');

    await page.getByRole('button', { name: 'English' }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Practice music theory' }),
    ).toBeVisible();
    await expect(page).toHaveTitle(/Practice music theory/);

    await page.getByRole('button', { name: 'Solfege (Do Re Mi)' }).click();
    await expect(page.locator('.option__label').first()).toHaveText(
      /^(Do|Re|Mi|Fa|Sol|La|Si)[♯♭]? major$/,
    );

    await page.getByRole('button', { name: 'Letters (C D E)' }).click();
    await expect(page.getByRole('group', { name: 'Answer options' })).toBeVisible();
    await expect(page.locator('.option__label').first()).toHaveText(/^[A-G][♯♭]? major$/);

    const labels = await page.locator('.option__label').allTextContents();
    expect(labels.every((label) => /^[A-G][♯♭]? major$/.test(label.trim()))).toBe(true);
  });

  test('keeps the quiz usable on a mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/circle-of-fifths/practice');

    await expect(optionButtons(page)).toHaveCount(4);

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(hasOverflow).toBe(false);

    await solveCurrentRound(page);
    await expect(page.getByRole('button', { name: 'Siguiente pregunta' })).toBeVisible();
  });
});
