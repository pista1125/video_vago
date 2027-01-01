// 14/100 · 2021. október, II. rész, 18. d) (forrás: érettségi 3.1 feladatmegoldás, 18. dia, ott házi kihívás)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`, B = (s, f = 104) => `<span style="font-size:${f}px">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
const vege = (say, html, d) => T([say, VIDEO[2]], [C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Érettségi<br>videóanyag 🎬', pop: true }] }), rossz(html, { d }), markas(1)]);
module.exports = { id: 'erettsegi_014_faktorialis', cim: '14/100: 24 faktoriális és a négy nulla', sorozat: { n: 14, pont: 3, ajanlo: 'video' }, reszek: [
T(['Honnan tudod, hogy a 24 faktoriális négy nullára végződik, ha ki sem számolod?'], [C('24! = …0000<br>Miért? 🤯')]),
  kerdes('Mutasd meg, hogy a 24 faktoriális osztható 10 000-rel!', '2021. október · II. rész, 18. d)', 'A 24 bejelentkező személyt a képernyőn 24!-féleképpen lehet elrendezni. Mutassa meg, hogy a <b>24!</b> osztható <b>10&nbsp;000</b>-rel!', '🖥️', 850),
  T(['Megvan? A kulcs: a 10 000 csak kettesekből és ötösökből áll!'], [C('Keresd<br>az ötösöket! ☝️')]),
  A(['A 10 000 az 10 a negyediken, vagyis 2 a negyediken, szorozva 5 a negyediken.', 'A 24 faktoriális az egész számok szorzata 1-től 24-ig.', 'Ötös van az 5-ben, a 10-ben, a 15-ben és a 20-ban. Ez pont négy darab ötös.', 'Kettes pedig bőven van: már a 2, a 4, a 6 és a 8 is ad legalább négyet.', 'Megvan a négy ötös és a négy kettes, tehát a 24 faktoriális osztható 10 000-rel.'], [
    k(B('10 000 = 10<sup>4</sup> = 2<sup>4</sup> · 5<sup>4</sup>', 96), 60, 370, { d: 0.8, irdur: 4 }),
    k(B('24! = 1 · 2 · 3 · … · 24', 96), 60, 530, { s: 1, d: 0.5, irdur: 2.4 }),
    ...[5, 10, 15, 20].map((x, i) => sarga(x, 60 + 165 * i, 710, 150, { s: 2, d: 0.9 + 0.55 * i })), k(B('5<sup>4</sup> ✓'), 740, 700, { s: 2, d: 3.6, irdur: 0.8 }),
    ...[2, 4, 6, 8].map((x, i) => sav(x, 60 + 165 * i, 860, 150, { s: 3, d: 1.6 + 0.4 * i })), k(B('2<sup>4</sup> ✓'), 740, 850, { s: 3, d: 3.6, irdur: 0.8 }),
    valasz('24! osztható 10 000-rel', 1110, { s: 4, d: 2.4, x: 80, w: 840 })]),
  vege('Számológéppel ne próbáld igazolni! Csak kerekített értéket ír ki, abból nem látszik az oszthatóság.', '24! ≈ 6,2 · 10<sup>23</sup> ✗', 0.8),
] };
