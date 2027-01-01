// 15/100 · 2024. október, I. rész, 3. feladat (forrás: érettségi 1.1 tananyag, 16. dia)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`, B = (s, f = 104) => `<span style="font-size:${f}px">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
const vege = (say, html, d) => T([say, VIDEO[1]], [C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Érettségi<br>videóanyag 🎬', pop: true }] }), rossz(html, { d }), markas(1)]);
module.exports = { id: 'erettsegi_015_ket_kenyer', cim: '15/100: Fehér és rozskenyér', sorozat: { n: 15, pont: 2, ajanlo: 'video' }, reszek: [
T(['30 vevő, 22 fehér kenyeret vett, 17 rozskenyeret. De hát az 39! Hogy lehet ez?'], [C('22 + 17 = 39<br>De csak 30! 🍞')]),
  kerdes('Az első 30 vevő közül 22-en fehér kenyeret, 17-en rozskenyeret vettek. Hányan vettek mindkettőből, ha mindenki vett valamelyikből?', '2024. október · I. rész, 3. feladat', 'Az első <b>30</b> vevő közül <b>22</b>-en fehér kenyeret, <b>17</b>-en rozskenyeret vettek. Hányan vettek <b>mindkettőből</b>, ha mind a 30 vevő vett valamelyikből?', '🍞', 870),
  T(['Megvan? Aki mindkettőből vett, azt kétszer számoltuk!'], [C('Kit számoltunk<br>kétszer? ☝️')]),
  A(['Itt van a 30 vevő. 22-en fehéret vettek, 17-en rozst.', 'A kettő együtt 39. Ez 9-cel több, mint ahány vevő van.', 'Ezt a 9 embert számoltuk kétszer: ők vettek mindkettőből.', 'Ellenőrizzük! Csak fehéret 13-an, csak rozst 8-an, mindkettőt 9-en. Ez összesen pont 30.', 'Tehát 9 vevő vett mindkettőből.'], [
    { ...sav('30 vevő', 60, 360, 960, { kezdet: true }), cls: 'sav szurke' },
    sav('<span style="margin-right:290px">fehér: 22</span>', 60, 500, 704, { d: 1.8 }), sarga('<span style="margin-left:280px">rozs: 17</span>', 476, 640, 544, { d: 3.4 }),
    { cls: 'keret', html: '', x: 468, y: 490, w: 304, h: 280, s: 2, d: 0.3 },
    ...[[502, '#fff'], [642, '#1f2a44']].map(([y, c]) => ({ cls: '', html: '<b style="font-size:84px;color:' + c + '">9</b>', x: 596, y, s: 2, d: 0.9 })),
    k(B('22 + 17 = 39'), 150, 785, { s: 1, d: 0.5, irdur: 1.4 }), k(B('39 − 30 = 9'), 150, 910, { s: 1, d: 2.6, irdur: 1.4 }),
    k(zold('13 + 9 + 8 = 30 ✓'), 150, 1045, { s: 3, d: 5, irdur: 1.6 }),
    valasz('9 vevő', 1190, { s: 4, d: 0.4 })]),
  vege('Ne 22-ből vonj ki 17-et! Az csak azt mondja meg, mennyivel többen vettek fehéret.', '22 − 17 = 5 ✗', 0.5),
] };
