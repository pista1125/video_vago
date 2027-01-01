// 9/100 · 2026. október, I. rész, 6. feladat (forrás: érettségi 5.2 feladatmegoldás, 2. dia)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`, B = (s, f = 104) => `<span style="font-size:${f}px">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
const vege = (say, html, d) => T([say, VIDEO[1]], [C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Érettségi<br>videóanyag 🎬', pop: true }] }), rossz(html, { d }), markas(1)]);
module.exports = { id: 'erettsegi_009_ket_azonossag', cim: '9/100: Zárójelbontás azonossággal', sorozat: { n: 9, pont: 2, ajanlo: 'video' }, reszek: [
T(['Mennyi 3b a négyzeten? Ha azt mondod, hogy 3 b négyzet, most elveszítettél egy pontot!'], [C('(3b)<sup>2</sup> = 3b<sup>2</sup> ?<br>Nem! 😲')]),
  kerdes('Hozd egyszerűbb alakra! a plusz b, szorozva a mínusz b-vel, plusz 3b a négyzeten.', '2026. október · I. rész, 6. feladat', 'A zárójelek felbontásával és összevonással hozza egyszerűbb alakra az alábbi algebrai kifejezést!<div style="text-align:center;font-size:76px;margin-top:10px"><b>(a + b)(a − b) + (3b)<sup>2</sup></b></div>', '✂️', 910),
  T(['Megvan? Az első szorzat egy híres azonosság, azt fejből is tudni kell!'], [C('(a + b)(a − b)<br>= a<sup>2</sup> − b<sup>2</sup> ☝️')]),
  A(['Az első szorzat azonosság: a négyzet mínusz b négyzet.', 'A 3b négyzeténél a 3-at is négyzetre emeljük. Ez 9 b négyzet.', 'Összevonunk: mínusz b négyzet meg 9 b négyzet, az 8 b négyzet.', 'Az eredmény tehát a négyzet plusz 8 b négyzet.'], [
    k(B('(a + b)(a − b) + (3b)<sup>2</sup>'), 60, 380, { kezdet: true, ir: false }),
    k(B('= a<sup>2</sup> − b<sup>2</sup>'), 60, 560, { d: 2, irdur: 1.2 }), k(B('<span style="color:var(--lila)">+ 9b<sup>2</sup></span>'), 405, 560, { s: 1, d: 3, irdur: 0.8 }),
    k(B('= a<sup>2</sup> + 8b<sup>2</sup>'), 60, 740, { s: 2, d: 2.6, irdur: 1.3 }),
    valasz('a<sup>2</sup> + 8b<sup>2</sup>', 1050, { s: 3, d: 0.8 })]),
  vege('A négyzet a zárójelben mindenre vonatkozik, a 3-asra is! 3b-szer 3b, az 9 b négyzet.', '(3b)<sup>2</sup> = 3b<sup>2</sup> ✗', 0.5),
] };
