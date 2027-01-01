// 5/100 · 2024. május, I. rész, 5. feladat (forrás: érettségi 4.1 feladatmegoldás, 7. dia)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
module.exports = { id: 'erettsegi_005_tort_kitevo', cim: '5/100: Egyketted a kitevőben', sorozat: { n: 5, pont: 2, ajanlo: 'elo' }, reszek: [
T(['Egyketted a kitevőben? Sokan itt feladják, pedig ez csak egy gyökjel!'], [C('a<sup>½</sup> = 4<br>Mi ez? 😳')]),
  kerdes('Add meg az a értékét, ha tudjuk, hogy a az egykettediken egyenlő 4-gyel!', '2024. május · I. rész, 5. feladat', 'Adja meg <b>a</b> értékét, ha tudjuk, hogy<div style="text-align:center;font-size:100px;margin-top:6px"><b>a<sup>' + tort('1', '2') + '</sup> = 4</b></div>', '🌱', 850),
  T(['Megvan? Az egykettedik hatvány ugyanaz, mint a négyzetgyök!'], [C('a<sup>½</sup> = √a ☝️')]),
  A(['Írjuk át gyökjellel: gyök a egyenlő 4.', 'Emeljük négyzetre mindkét oldalt!', 'Így a egyenlő 4 a négyzeten, vagyis 16.', 'Ellenőrizzük! Gyök 16 az 4. Stimmel.', 'Az a értéke tehát 16.'], [
    ...lev('a<sup>' + tort('1', '2') + '</sup>', '4', '', 360, { kezdet: true, ir: false, fs: 116 }),
    ...lev('√a', '4', '', 540, { d: 1.2, fs: 116 }), { cls: 'muv', html: '( )<sup>2</sup>', x: 700, y: 550, s: 1, d: 0.6 },
    ...lev('a', '16', '', 690, { s: 2, d: 1.6, fs: 116 }),
    k(zold('√16 = 4 ✓'), 290, 880, { s: 3, d: 1, irdur: 1 }),
    valasz('a = 16', 1100, { s: 4, d: 0.4 })]),
  T(['Ne 2-t írj! A 4-ből itt nem gyököt vonunk, hanem négyzetre emeljük.', ELO], [
    C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Élő óra 🎓<br>K, Cs 17:00', pop: true }] }), rossz('a = √4 = 2 ✗', { d: 0.4 }), markas(1)]),
] };
