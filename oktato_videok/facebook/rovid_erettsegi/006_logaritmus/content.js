// 6/100 · 2024. május, I. rész, 8. feladat (forrás: érettségi 4.3 tananyag, 11. dia)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
module.exports = { id: 'erettsegi_006_logaritmus', cim: '6/100: A kétszeres logaritmusa', sorozat: { n: 6, pont: 2, ajanlo: 'video' }, reszek: [
T(['Egy szám 2-es alapú logaritmusa 6. Mennyi a kétszereséé? Nem 12!'], [C('A duplájáé?<br>Nem 12! 😲')]),
  kerdes('Egy szám 2-es alapú logaritmusa 6. Mennyi a szám kétszeresének a 2-es alapú logaritmusa?', '2024. május · I. rész, 8. feladat', 'Egy szám 2-es alapú logaritmusa <b>6</b>. Mennyi a szám <b>kétszeresének</b> a 2-es alapú logaritmusa?', '🧐'),
  T(['Megvan? A logaritmus egy kitevő: 2-t hányadikra emeljük?'], [C('A logaritmus<br>egy kitevő ☝️')]),
  A(['Legyen a szám a. A 2-es alapú logaritmusa 6.', 'Vagyis a egyenlő 2 a hatodikon. Ez 64.', 'A kétszerese 128.', 'A 128 az 2 a hetediken, ezért a logaritmusa 7.'], [
    ...lev('log<sub>2</sub> a', '6', '', 370, { d: 1.2 }),
    ...lev('a', '2<sup>6</sup> = 64', '', 520, { s: 1, d: 0.7, irdur: 1.8 }),
    ...lev('2a', '128 = 2<sup>7</sup>', '', 670, { s: 2, d: 0.3, irdur: 1.8 }),
    ...lev('log<sub>2</sub> 2a', '7', '', 820, { s: 3, d: 1.8 }),
    valasz('7', 1080, { s: 3, d: 3.6 })]),
  T(['Ne a 6-ot duplázd! A szám a kétszeresére nőtt, a logaritmusa viszont csak 1-gyel.', VIDEO[0]], [
    C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Érettségi<br>videóanyag 🎬', pop: true }] }), rossz('2 · 6 = 12 ✗', { d: 0.5 }), markas(1)]),
] };
