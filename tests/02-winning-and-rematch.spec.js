const { test, expect, button } = require('./players');
const { column, expectStatus, startWithFriend, playColumns } = require('./helpers');

test('four in a row wins, the score is kept, and the loser starts the rematch', async ({ newPlayer }) => {
  const { host, guest } = await startWithFriend(newPlayer);
  await playColumns(host, guest, [1, 7, 2, 7, 3, 7, 4]); // four across the bottom
  await expect(host.getByText('Four in a row! You win')).toBeVisible();
  await expect(guest.getByText('They got four in a row')).toBeVisible();
  for (const page of [host, guest]) await expectStatus(page, '1 win');

  await button(guest, 'Play again').click();
  await expectStatus(guest, 'You go first. Drop a disc!');
  await expect(column(host, 1)).toHaveAccessibleName('Column 1, 6 spaces left');

  await playColumns(guest, host, [5, 1, 5, 1, 5, 2, 5]); // four up
  await expect(guest.getByText('Four in a row! You win')).toBeVisible();
  await expect(host.getByText('1 win', { exact: true })).toHaveCount(2); // one each
});

test('a full board is a draw', async ({ newPlayer }) => {
  test.slow();
  const { host, guest } = await startWithFriend(newPlayer);
  // Columns fill in pairs, offset so that nobody ever lines up four.
  await playColumns(host, guest, [
    1, 2, 1, 2, 2, 1, 2, 1, 1, 2, 1, 2,
    3, 4, 3, 4, 4, 3, 4, 3, 3, 4, 3, 4,
    5, 6, 5, 6, 6, 5, 6, 5, 5, 6, 5, 6,
    7, 7, 7, 7, 7, 7,
  ]);
  for (const page of [host, guest]) await expect(page.getByText('It’s a draw', { exact: true })).toBeVisible();
});
