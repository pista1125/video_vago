// 10/100 · 2023. október, I. rész, 8. feladat (forrás: érettségi 5.2 feladatmegoldás, 3. dia)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`, B = (s, f = 104) => `<span style="font-size:${f}px">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
const vege = (say, html, d) => T([say, ELO], [C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Élő óra 🎓<br>K, Cs 17:00', pop: true }] }), rossz(html, { d }), markas(1)]);
module.exports = { id: 'erettsegi_010_ket_zarojel', cim: '10/100: Két azonosság, három pont', sorozat: { n: 10, pont: 3, ajanlo: 'elo' }, reszek: [
T(['Három pont két zárójelért! De van benne egy tag, amit nagyon sokan kifelejtenek.'], [C('Mi marad ki? 🕵️')]),
  kerdes('Bontsd fel a zárójeleket, és vonj össze! a plusz 1, szorozva a mínusz 1-gyel, plusz a plusz 4 a négyzeten.', '2023. október · I. rész, 8. feladat', 'Bontsa fel a zárójeleket az alábbi kifejezésben, és végezze el a lehetséges összevonásokat! Megoldását részletezze!<div style="text-align:center;font-size:76px;margin-top:10px"><b>(a + 1)(a − 1) + (a + 4)<sup>2</sup></b></div>', '🧮', 920),
  T(['Megvan? A négyzetes zárójelből három tag lesz, nem kettő!'], [C('(a + 4)<sup>2</sup>:<br>három tag! ☝️')]),
  A(['Az első szorzat: a négyzet mínusz 1.', 'a plusz 4 a négyzeten: a négyzet, plusz kétszer a-szor 4, vagyis 8a, plusz 16.', 'Összevonunk. Két a négyzet, 8a, és mínusz 1 meg 16, az 15.', 'Gyors ellenőrzés! Ha a egyenlő 1, az eredeti 0 meg 25, a végeredmény pedig 2 meg 8 meg 15. Mindkettő 25.', 'Az eredmény: 2 a négyzet plusz 8a plusz 15.'], [
    k(B('(a + 1)(a − 1) + (a + 4)<sup>2</sup>', 96), 60, 380, { kezdet: true, ir: false }),
    k(B('= a<sup>2</sup> − 1', 96), 60, 540, { d: 1.4, irdur: 1 }), k(B('<span style="color:var(--lila)">+ a<sup>2</sup> + 8a + 16</span>', 96), 360, 540, { s: 1, d: 2, irdur: 3.6 }),
    k(B('= 2a<sup>2</sup> + 8a + 15', 96), 60, 700, { s: 2, d: 1.2, irdur: 2.6 }),
    k(zold('a = 1:&ensp;25 = 25 ✓'), 130, 890, { s: 3, d: 5, irdur: 1.4 }),
    valasz('2a<sup>2</sup> + 8a + 15', 1090, { s: 4, d: 0.6 })]),
  vege('Ha a négyzetnél csak a négyzetet és 16-ot írsz, kimarad a 8a, vagyis a kétszeres szorzat!', '(a + 4)<sup>2</sup> = a<sup>2</sup> + 16 ✗', 0.8),
] };
