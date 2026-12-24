const { test, expect } = require('@playwright/test');
const { button } = require('./players');

test('the language changes during a game and is remembered', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('radio', { name: 'Me', exact: true }).check();
  await button(page, 'Play the computer').click();
  await button(page, /^Column 4,/).click();
  await expect(page.getByText('Your turn. Drop a disc!')).toBeVisible();

  await button(page, 'Settings').click();
  await page.getByLabel('Language').selectOption('Français');
  await button(page, 'Terminé').click();
  await expect(page.getByText('À vous. Lâchez un jeton !')).toBeVisible();
  await expect(button(page, /^Colonne 4, [45] places libres$/)).toBeVisible(); // the same game

  await page.reload();
  await expect(button(page, 'Lancer une partie')).toBeVisible();
});
