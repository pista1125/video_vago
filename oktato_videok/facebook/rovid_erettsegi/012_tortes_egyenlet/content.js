// 12/100 · 2020. május, II. A rész, 13. a) (forrás: érettségi 5.3 feladatmegoldás, 11. dia)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`, B = (s, f = 104) => `<span style="font-size:${f}px">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
const vege = (say, html, d) => T([say, ELO], [C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Élő óra 🎓<br>K, Cs 17:00', pop: true }] }), rossz(html, { d }), markas(1)]);
module.exports = { id: 'erettsegi_012_tortes_egyenlet', cim: '12/100: Törtes egyenlet', sorozat: { n: 12, pont: 6, ajanlo: 'elo' }, reszek: [
T(['Ijesztő tört, hat pont. Pedig egyetlen ötlettel szinte semmi sem marad belőle!'], [C('Ijesztő tört?<br>6 pont! 😎')]),
  kerdes('Oldd meg az egyenletet! A számláló x négyzet mínusz 4x plusz 4, a nevező x négyzet mínusz 4, és a tört értéke 2.', '2020. május · II. A rész, 13. a)', 'Oldja meg az alábbi egyenletet a valós számok halmazán!<div style="text-align:center;font-size:76px;margin-top:10px"><b>' + tort('x<sup>2</sup> − 4x + 4', 'x<sup>2</sup> − 4') + ' = 2</b></div>', '🧊', 880),
  T(['Megvan? Alakítsd szorzattá a számlálót és a nevezőt is!'], [C('Előbb<br>szorzattá! ☝️')]),
  A(['A nevező nem lehet nulla, ezért x nem lehet se 2, se mínusz 2.', 'A számláló x mínusz 2 a négyzeten. A nevező x mínusz 2, szorozva x plusz 2-vel.', 'Egyszerűsítünk x mínusz 2-vel. Ennyi maradt!', 'Szorzunk x plusz 2-vel: x mínusz 2 egyenlő 2x plusz 4.', 'Kivonunk x-et és 4-et: mínusz 6 egyenlő x.', 'Ez nem tiltott érték, tehát x egyenlő mínusz 6.'], [
    ...lev(tort('x<sup>2</sup> − 4x + 4', 'x<sup>2</sup> − 4'), '2', '', 335, { kezdet: true, ir: false, fs: 76, egyenlo: 520 }),
    k('<span style="font-size:76px;color:var(--piros)">x ≠ 2, x ≠ −2</span>', 680, 375, { s: 0, d: 2.6, irdur: 1.4 }),
    ...lev(tort('(x − 2)<sup>2</sup>', '(x − 2)(x + 2)'), '2', '', 530, { s: 1, d: 1.2, irdur: 3.6, fs: 76, egyenlo: 520 }),
    ...lev(tort('x − 2', 'x + 2'), '2', '· (x + 2)', 725, { s: 2, d: 1.5, irdur: 1, fs: 76, egyenlo: 520, mx: 660 }),
    ...lev('x − 2', '2x + 4', '− x − 4', 915, { s: 3, d: 2, fs: 76, egyenlo: 420, mx: 690 }),
    ...lev('−6', 'x', '', 1025, { s: 4, d: 2, fs: 76, egyenlo: 420 }),
    valasz('x = −6', 1180, { s: 5, d: 1.6 })]),
  vege('Az x négyzeteket ne húzd ki egymással! Összegből nem lehet egyszerűsíteni, csak szorzatból.', 'Az x<sup>2</sup>-ek kihúzása ✗', 0.6),
] };
