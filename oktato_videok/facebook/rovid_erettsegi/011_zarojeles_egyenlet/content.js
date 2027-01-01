// 11/100 · 2021. május, II. rész, 13. a) (forrás: érettségi 5.2 feladatmegoldás, 6. dia)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`, B = (s, f = 104) => `<span style="font-size:${f}px">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
const vege = (say, html, d) => T([say, VIDEO[2]], [C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Érettségi<br>videóanyag 🎬', pop: true }] }), rossz(html, { d }), markas(1)]);
module.exports = { id: 'erettsegi_011_zarojeles_egyenlet', cim: '11/100: Zárójelekből másodfokú egyenlet', sorozat: { n: 11, pont: 6, ajanlo: 'video' }, reszek: [
T(['Hat pont egyetlen egyenletért! Mutatom, hogyan viheted haza mindet.'], [C('1 egyenlet<br>= 6 pont 💰')]),
  kerdes('Oldd meg az egyenletet! x plusz 4 a négyzeten, plusz x plusz 1-szer x plusz 2, egyenlő 9.', '2021. május · II. rész, 13. a)', 'Oldja meg az alábbi egyenletet a valós számok halmazán!<div style="text-align:center;white-space:nowrap;font-size:52px;margin-top:10px"><b>(x + 4)<sup>2</sup> + (x + 1) · (x + 2) = 9</b></div>', '⚖️', 790),
  T(['Megvan? Három lépés: zárójelbontás, rendezés nullára, megoldóképlet!'], [C('Bontsd ki,<br>rendezd 0-ra! ☝️')]),
  A(['Bontsuk ki a négyzetet: x négyzet plusz 8x plusz 16. A szorzat pedig x négyzet plusz 3x plusz 2.', 'Összevonva: 2x négyzet plusz 11x plusz 18 egyenlő 9.', 'Mindkét oldalból kivonunk 9-et, így jobb oldalon 0 marad.', 'Jöhet a megoldóképlet! A gyök alatt 121 mínusz 72, vagyis 49 van, ennek a gyöke 7.', 'Az egyik megoldás mínusz 1, a másik mínusz 4,5. Visszahelyettesítve mindkettő jó.'], [
    ...lev('(x + 4)<sup>2</sup> + (x + 1)(x + 2)', '9', '', 350, { kezdet: true, ir: false, fs: 74, egyenlo: 765 }),
    ...lev('x<sup>2</sup> + 8x + 16 + x<sup>2</sup> + 3x + 2', '9', '', 465, { d: 1.6, irdur: 5, fs: 74, egyenlo: 765 }),
    ...lev('2x<sup>2</sup> + 11x + 18', '9', '− 9', 580, { s: 1, d: 0.8, irdur: 2, fs: 74, egyenlo: 765, mx: 895 }),
    ...lev('2x<sup>2</sup> + 11x + 9', '0', '', 695, { s: 2, d: 1.6, irdur: 1.6, fs: 74, egyenlo: 765 }),
    k(B('x<sub>1, 2</sub> = ' + tort('−11 ± √<span style="border-top:5px solid">121 − 72</span>', '4') + ' = ' + tort('−11 ± 7', '4'), 66), 60, 825, { s: 3, d: 1.4, irdur: 3.6 }),
    valasz('x = −1 vagy x = −4,5', 1130, { s: 4, d: 1.5, x: 80, w: 840 })]),
  vege('A megoldóképlethez csak akkor állj neki, ha a másik oldalon már 0 van! Különben a 18-cal számolnál 9 helyett.', '2x<sup>2</sup> + 11x + 18 = 9 → c = 18 ✗', 3),
] };
