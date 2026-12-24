const { test, expect, button, gameCode } = require('./players');
const { column, expectStatus, startWithFriend, playColumns } = require('./helpers');

test('two friends join by code and see each other\'s discs', async ({ newPlayer }) => {
  const { host, guest } = await startWithFriend(newPlayer);
  await expectStatus(host, 'You go first. Drop a disc!');
  await expectStatus(guest, 'They go first. Get ready…');

  await playColumns(host, guest, [4, 4]);
  await expect(column(host, 4)).toHaveAccessibleName('Column 4, 4 spaces left');
  await expect(column(guest, 4)).toHaveAccessibleName('Column 4, 4 spaces left');
  await expectStatus(host, 'Your turn. Drop a disc!');
  await expectStatus(guest, 'Waiting for your opponent…');
  await expect(column(guest, 1)).toHaveAttribute('aria-disabled', 'true'); // not their turn
});

test('a friend can join with the copied link, but a third person can\'t', async ({ newPlayer }) => {
  const host = await newPlayer();
  await button(host, 'Start a game').click();
  await gameCode(host);
  await button(host, 'Copy link').click();
  await expect(host.getByText('Copied').first()).toBeVisible();
  const link = new URL(await host.evaluate(() => navigator.clipboard.readText()));

  const guest = await newPlayer(link.pathname + link.hash);
  await expectStatus(guest, 'Connected');
  const stranger = await newPlayer(link.pathname + link.hash);
  await expect(stranger.getByText('That game already has two players.')).toBeVisible();
});

test('a wrong code is explained', async ({ newPlayer }) => {
  const page = await newPlayer();
  await page.getByRole('textbox', { name: 'Game code' }).fill('zzz-zzz');
  await page.getByRole('button', { name: 'Join', exact: true }).click();
  await expect(page.getByText('No game found with that code. Check it and try again.')).toBeVisible();
});
