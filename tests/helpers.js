// Shared helpers for playing Four. Changes to this file need the user's approval (see .claude/hooks).
const { expect, button, gameCode, joinWith } = require('./players');

/** The button for a column, named like "Column 4, 6 spaces left". */
const column = (page, n) => button(page, new RegExp(`^Column ${n},`));
const expectStatus = (page, text) => expect(page.getByText(text, { exact: true })).toBeVisible();

/** Start a game as host and have a friend join it with the code. */
async function startWithFriend(newPlayer, { first = 'Me' } = {}) {
  const host = await newPlayer();
  await host.getByRole('radio', { name: first, exact: true }).check();
  await button(host, 'Start a game').click();
  const code = await gameCode(host);
  const guest = await newPlayer();
  await joinWith(guest, code);
  for (const page of [host, guest]) await expectStatus(page, 'Connected');
  return { host, guest, code };
}

/** Drop discs in these columns, taking turns. Each disc must land on the other player's board too. */
async function playColumns(first, second, columns) {
  for (const [i, n] of columns.entries()) {
    const [player, other] = i % 2 ? [second, first] : [first, second];
    const before = await column(other, n).getAttribute('aria-label');
    await column(player, n).click();
    await expect(column(other, n)).not.toHaveAttribute('aria-label', before);
  }
}

module.exports = { column, expectStatus, startWithFriend, playColumns };
