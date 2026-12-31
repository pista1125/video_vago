// Forrás: érettségi 4.2 feladatmegoldás (gyökök, becslés)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
const negyzet = (html, o) => ({ cls: 'kert', html, x: 300, y: 380, w: 420, h: 420, ...o });
module.exports = { id: 'rovid_06_kerites', cim: 'Elég a kerítés?', reszek: [
  T(['200 négyzetméteres, négyzet alakú kert, és 56 méter kerítés. Elég lesz?'], [cim('Elég lesz<br>a kerítés? 🌷')]),
  A(['A kert területe 200 négyzetméter. A négy oldalára 56 méter kerítésed van.', ['Számológép nélkül! Elég, vagy nem?', 3]], [
    fo('Négyzet alakú kert', 250, { kezdet: true }), negyzet('200 m²', { d: 0.6 }),
    k('kerítés: 56 m', 230, 850, { d: 3 }), ora(1110, 1, 2.3)]),
  T(['Majdnem elég. De a kerítésnél a majdnem, az kevés!'], [cim('Majdnem… 😬')]),
  A(['Az 56 méter négy oldalra jut: oldalanként 14 méter.', 'Egy 14 méteres négyzet területe 14-szer 14, az 196.', 'Nekünk viszont 200 kell! Ezért az oldal hosszabb, mint 14 méter.', 'Az 56 méter tehát nem elég.'], [
    fo('Számoljunk visszafelé!', 250, { kezdet: true }), negyzet('?', { kezdet: true, kf: [{ s: 0, d: 2, html: '14 m × 14 m', pop: true }, { s: 1, d: 1.8, html: '196 m²', pop: true }] }),
    sor('56 : 4', '14', 830, { d: 1, irdur: 1 }), sor('14 · 14', '196', 960, { s: 1, d: 1, irdur: 1.1 }),
    k('<span style="color:var(--piros)">196 &lt; 200</span>', 285, 1085, { s: 2, d: 0.4 }),
    hiba('56 m kerítés nem elég', 1225, { x: 80, w: 840, s: 3 })]),
  T(['Gyököt sem kellett vonni! Az ilyen becslés az érettségin is időt spórol.', 'Kövess be, holnap jön a következő!'],
    [cim('Gyökvonás nélkül ✅', { kf: [{ s: 1, html: 'Holnap új<br>fejtörő! 🔔', pop: true }] }), markas(1)]),
] };
