// 13/100 · 2025. május, I. rész, 2. feladat (forrás: érettségi 3.1 feladatmegoldás, 2. dia)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`, B = (s, f = 104) => `<span style="font-size:${f}px">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
const vege = (say, html, d) => T([say, VIDEO[0]], [C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Érettségi<br>videóanyag 🎬', pop: true }] }), rossz(html, { d }), markas(1)]);
module.exports = { id: 'erettsegi_013_lkkt', cim: '13/100: Legkisebb közös többszörös', sorozat: { n: 13, pont: 2, ajanlo: 'video' }, reszek: [
T(['Mennyi a 12 és a 20 legkisebb közös többszöröse? Nem 240, és nem is 4!'], [C('12 és 20<br>Nem 240! 🤔')]),
  kerdes('Add meg a 12 és a 20 legkisebb közös többszörösét!', '2025. május · I. rész, 2. feladat', 'Adja meg a <b>12</b> és a <b>20</b> legkisebb közös többszörösét!', '🔗', 760),
  T(['Megvan? Bontsd fel mindkét számot prímszámok szorzatára!'], [C('Prímtényezőkre<br>bontunk ☝️')]),
  A(['A 12 az 2 a négyzeten, szorozva 3-mal.', 'A 20 az 2 a négyzeten, szorozva 5-tel.', 'Minden prímszámot leírunk, a legnagyobb kitevőjével: 2 a négyzeten, 3 és 5. 4-szer 3-szor 5, az 60.', 'Ellenőrizzük! A 60 a 12-nek az ötszöröse, a 20-nak a háromszorosa.', 'A legkisebb közös többszörös tehát 60.'], [
    ...lev('12', '2<sup>2</sup> · 3', '', 380, { d: 0.6, egyenlo: 300 }), ...lev('20', '2<sup>2</sup> · 5', '', 520, { s: 1, d: 0.6, egyenlo: 300 }),
    k(B('2<sup>2</sup> · 3 · 5 = 60'), 150, 720, { s: 2, d: 3.6, irdur: 3 }),
    k(zold('60 = 5 · 12 = 3 · 20 ✓'), 130, 900, { s: 3, d: 1.5, irdur: 2.2 }),
    valasz('60', 1090, { s: 4, d: 1.2 })]),
  vege('12-szer 20, az 240. Ez is közös többszörös, de nem a legkisebb! A 2 a négyzetent csak egyszer kell venni.', '12 · 20 = 240 ✗', 0.6),
] };
