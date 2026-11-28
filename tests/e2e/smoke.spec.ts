/** The main learning paths in a real browser. */
import { expect, test } from '@playwright/test';
import { PAGES } from './pages';

for (const { path, heading } of PAGES) {
  test(`${path} loads without errors or sideways scrolling`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });

    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    await page.waitForLoadState('networkidle');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test('draws the map and explains a picked block', async ({ page }) => {
  await page.goto('/#/');
  const picture = page.getByRole('img', { name: /request lines/ });
  await expect(picture.locator('canvas, svg').first()).toBeVisible();

  await page.getByRole('button', { name: 'Cache', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Cache', exact: true })).toBeVisible();
});

test('shows an animated solution diagram that can be paused', async ({ page }) => {
  await page.goto('/#/questions?name=pastebin');
  const diagram = page.getByRole('img', { name: 'Pastebin: core write and read path' });
  await expect(diagram).toBeVisible();
  await expect(page.getByRole('button', { name: 'Pause motion' }).first()).toBeVisible();

  await page.getByRole('button', { name: 'Pause motion' }).first().click();
  await expect(page.getByRole('button', { name: 'Play motion' }).first()).toBeVisible();
});

test('illustrates a topic in 3D with a choice of destination', async ({ page }) => {
  await page.goto('/#/topics?section=cache');
  const picture = page.getByRole('img', {
    name: /Cache: a request moves from the source through a router/,
  });
  await expect(picture.locator('canvas, svg').first()).toBeVisible();

  await page.getByRole('button', { name: 'Queue' }).click();
  await expect(page.getByRole('button', { name: 'Queue' })).toHaveAttribute('aria-pressed', 'true');
});

test('shows server B as down in the lesson', async ({ page }) => {
  await page.goto('/#/lesson');
  await page.getByRole('button', { name: 'Take server B down' }).click();
  await expect(page.getByText('Down', { exact: true })).toBeVisible();
});

test('solves the lab by following the suggestions', async ({ page }) => {
  await page.goto('/#/lab');
  for (let step = 0; step < 3; step += 1) {
    await page.getByRole('button', { name: 'Add suggested part' }).click();
  }
  await expect(page.getByText('Every part is within its limit.')).toBeVisible();
});

test('remembers the theme and the flashcard schedule after a reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/#/review');
  await page.getByRole('button', { name: 'Use night theme' }).click();
  await page.getByRole('button', { name: 'See answer' }).click();
  await page.getByRole('button', { name: 'Repeat in 1 day' }).click();
  await page.reload();

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night');
  await expect(page.getByRole('heading', { name: /^Card 2 of \d+$/ })).toBeVisible();
});
