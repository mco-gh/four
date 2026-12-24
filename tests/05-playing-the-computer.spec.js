const { test, expect } = require('@playwright/test');
const { button } = require('./players');
const { column, expectStatus } = require('./helpers');

test.beforeEach(async ({ page }) => {
  // With luck fixed at zero, the Easy computer never blocks and always plays column 4.
  await page.addInitScript(() => { Math.random = () => 0; });
  await page.goto('/');
  await page.getByRole('radio', { name: 'Easy' }).check();
});

/** Drop a disc and wait for the computer's answer in column 4, which then has `left` spaces. */
async function dropAndWait(page, n, left) {
  await column(page, n).click();
  await expect(column(page, 4)).toHaveAccessibleName(new RegExp(`^Column 4, ${left} spaces? left$`));
}

test('beating the computer, then trying again', async ({ page }) => {
  await page.getByRole('radio', { name: 'Me', exact: true }).check();
  await button(page, 'Play the computer').click();
  for (const left of [5, 4, 3]) await dropAndWait(page, 1, left);
  await column(page, 1).click();
  await expect(page.getByText('Four in a row! You win')).toBeVisible();

  await button(page, 'Play again').click();
  await expect(column(page, 1)).toHaveAccessibleName('Column 1, 6 spaces left');
  await expectStatus(page, 'Your turn. Drop a disc!'); // the loser, the computer, has moved first
});

test('the computer can win too, and the level is remembered', async ({ page }) => {
  await page.getByRole('radio', { name: 'Them', exact: true }).check();
  await button(page, 'Play the computer').click();
  await expect(column(page, 4)).toHaveAccessibleName('Column 4, 5 spaces left');
  for (const [n, left] of [[1, 4], [2, 3], [1, 2]]) await dropAndWait(page, n, left);
  await expect(page.getByText('The computer got four in a row')).toBeVisible();

  await page.reload();
  await expect(page.getByRole('radio', { name: 'Easy' })).toBeChecked();
});
