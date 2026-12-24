const { test, expect, button, joinWith } = require('./players');
const { column, expectStatus, startWithFriend, playColumns } = require('./helpers');

test('a player who drops out comes back to the same game', async ({ newPlayer }) => {
  const { host, guest, code } = await startWithFriend(newPlayer);
  await playColumns(host, guest, [4, 4, 3]);

  await guest.goto('about:blank'); // their tab goes away
  await expectStatus(host, `Away. They can rejoin with ${code}`);
  await guest.goto('/');
  await joinWith(guest, code);

  await expectStatus(host, 'Connected');
  await expect(column(guest, 4)).toHaveAccessibleName('Column 4, 4 spaces left');
  await expect(column(guest, 3)).toHaveAccessibleName('Column 3, 5 spaces left');
  await expectStatus(guest, 'Your turn. Drop a disc!');
  await playColumns(guest, host, [2]);
});

test('when the host leaves, the guest is told and goes back to the start', async ({ newPlayer }) => {
  const { host, guest } = await startWithFriend(newPlayer);
  await button(host, 'Leave game').click();
  await host.getByRole('dialog', { name: 'Leave this game?' }).getByRole('button', { name: 'Leave' }).click();
  await expect(guest.getByText('Your opponent left the game.')).toBeVisible();
  await expect(button(guest, 'Start a game')).toBeVisible();
});
