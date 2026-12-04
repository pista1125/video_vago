// Megjelenési sorrend: sorrend.txt elejéről, utána ABC szerint.
const fs = require('fs');
const path = require('path');
module.exports = function ordered(elves) {
  const first = fs.readFileSync(path.join(__dirname, 'sorrend.txt'), 'utf8')
    .split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith('#'));
  const missing = first.filter((n) => !elves.some((e) => e.name === n));
  if (missing.length) throw new Error('Nincs ilyen kép: ' + missing.join(', '));
  const list = elves.map((e, idx) => ({ ...e, idx }));
  const rank = (e) => { const i = first.indexOf(e.name); return i < 0 ? 1e9 : i; };
  return list.sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, 'hu'));
};
