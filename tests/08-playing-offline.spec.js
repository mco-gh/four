const { test, expect } = require('@playwright/test');
const { button } = require('./players');
const { column } = require('./helpers');

test.use({ serviceWorkers: 'allow' });

test('after one visit the computer can be played without a network', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(() => navigator.serviceWorker.ready); // the offline copy is saved
  await context.setOffline(true);
  await page.reload();
  await page.getByRole('radio', { name: 'Me', exact: true }).check();
  await button(page, 'Play the computer').click();
  await column(page, 1).click();
  await expect(column(page, 1)).toHaveAccessibleName(/^Column 1, [45] spaces left$/);
  await expect(page.getByText('Your turn. Drop a disc!')).toBeVisible();
});
