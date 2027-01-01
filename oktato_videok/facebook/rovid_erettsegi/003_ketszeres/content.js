// 3/100 · 2020. október, I. rész, 4. feladat (forrás: érettségi 4.1 tananyag, 13. dia)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
module.exports = { id: 'erettsegi_003_ketszeres', cim: '3/100: A hatvány kétszerese', sorozat: { n: 3, pont: 2, ajanlo: 'elo' }, reszek: [
T(['Mennyi a 2 a századikon kétszerese? Ha 2 a kétszázadikont mondasz, oda a két pont!'], [C('2<sup>100</sup> kétszerese?<br>Nem 2<sup>200</sup>! 😲')]),
  kerdes('Négy szám közül kell kiválasztani azt, amelyik a 2 a századikon kétszeresével egyenlő.', '2020. október · I. rész, 4. feladat', 'Az alábbi számok közül melyik az, amelyik a <b>2<sup>100</sup></b> szám <b>kétszeresével</b> egyenlő?<br><b>2<sup>101</sup> &emsp; 2<sup>102</sup> &emsp; 2<sup>200</sup> &emsp; 4<sup>100</sup></b>', '🤔', 870),
  T(['Megvan? A trükk: maga a 2 is hatvány, 2 az elsőn!'], [C('2 = 2<sup>1</sup> ☝️')]),
  A(['A kétszerese azt jelenti: 2-szer 2 a századikon.', 'A 2 helyére írjunk 2 az elsőnt!', 'Azonos alapú hatványok szorzásánál a kitevőket összeadjuk. 1 meg 100, az 101.', 'A helyes válasz tehát a 2 a százegyediken.'], [
    k('2 · 2<sup>100</sup>', 180, 380, { d: 1, irdur: 1.2 }),
    k('= 2<sup>1</sup> · 2<sup>100</sup>', 180, 540, { s: 1, d: 0.8, irdur: 1.3 }),
    k('= 2<sup>1 + 100</sup>', 180, 700, { s: 2, d: 2.2, irdur: 1.2 }),
    k('= 2<sup>101</sup>', 180, 860, { s: 2, d: 5, irdur: 0.9 }),
    valasz('2<sup>101</sup>', 1100, { s: 3, d: 0.8 })]),
  T(['A 2 a kétszázadikon nem a kétszerese, hanem a négyzete!', ELO], [
    C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Élő óra 🎓<br>K, Cs 17:00', pop: true }] }), rossz('2 · 2<sup>100</sup> = 2<sup>200</sup> ✗', { d: 0.5 }), markas(1)]),
] };
