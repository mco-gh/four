const { test, expect, button } = require('./players');
const { expectStatus, startWithFriend, playColumns } = require('./helpers');

test('resigning ends the game for both, after a second thought', async ({ newPlayer }) => {
  const { host, guest } = await startWithFriend(newPlayer);
  await playColumns(host, guest, [4]);

  const sure = guest.getByRole('dialog', { name: 'Resign this game?' });
  await button(guest, 'Resign').click();
  await sure.getByRole('button', { name: 'Keep playing' }).click();
  await expect(sure).toBeHidden();
  await playColumns(guest, host, [5]); // still playing

  await button(guest, 'Resign').click();
  await sure.getByRole('button', { name: 'Resign' }).click();
  await expect(guest.getByText('You resigned')).toBeVisible();
  await expect(host.getByText('You win!')).toBeVisible();
  await expect(host.getByText('Your opponent resigned.')).toBeVisible();
  await expectStatus(host, '1 win');
});
