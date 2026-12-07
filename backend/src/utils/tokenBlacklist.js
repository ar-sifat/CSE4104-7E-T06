// Tokens of users who logged out. A token in this list can no longer be used.
// Kept in memory for simplicity: the list is cleared when the server restarts.
const blacklist = new Set();

module.exports = {
  add: (token) => blacklist.add(token),
  has: (token) => blacklist.has(token),
};
