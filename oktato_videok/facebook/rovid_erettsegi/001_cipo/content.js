// 1/100 · 2026. október, I. rész, 1. feladat (forrás: érettségi 7.2 feladatmegoldás, 2. dia)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
module.exports = { id: 'erettsegi_001_cipo', cim: '1/100: A leárazott cipő', sorozat: { n: 1, pont: 2, ajanlo: 'video' }, reszek: [
T(['100 nap múlva matekérettségi! Mostantól minden nap megoldunk egy igazi érettségi feladatot, két percen belül.', 'Kezdjük egy könnyűvel: ez volt az első feladat 2026 októberében.'],
    [C('100 nap,<br>100 feladat 🎓', { kf: [{ s: 1, html: 'Az 1. feladat 👟', pop: true }] })]),
  kerdes('Egy 35 000 forintos cipőt leáraznak 30 százalékkal. Mennyibe kerül a cipő a leárazás után?', '2026. október · I. rész, 1. feladat', 'Egy <b>35&nbsp;000&nbsp;Ft</b>-os cipőt leáraznak <b>30%</b>-kal. Mennyibe kerül a cipő a leárazás után?', '👟'),
  T(['Megvan? Ha 30 százalékot elengednek, 70 százalékot fizetsz.'], [C('100% − 30%<br>= 70% ☝️')]),
  A(['A cipő ára a 100 százalék. Ebből neked a 70 százalékot kell kifizetned.', 'A 70 százalék szorzóként 0,7. 35 000-szer 0,7, az 24 500.', 'Ellenőrizzük! A 30 százalék 10 500 forint. Ha ezt levonod a 35 000-ből, ugyanúgy 24 500 marad.', 'A cipő tehát 24 500 forintba kerül.'], [
    sav('35 000 Ft', 60, 370, 960, { kezdet: true }),
    sav('70% = ?', 60, 510, 668, { d: 3, kf: [{ s: 1, d: 4, html: '<span>70% = 24 500 Ft</span>', pop: true }] }), sarga('−30%', 736, 510, 284, { d: 1.6 }),
    k('<span style="font-size:112px">35 000 · 0,7 = 24 500</span>', 60, 690, { s: 1, d: 1.8, irdur: 2 }),
    k(zold('35 000 − 10 500 = 24 500 ✓'), 60, 880, { s: 2, d: 3, irdur: 2 }),
    valasz('24 500 Ft', 1100, { s: 3, d: 0.5 })]),
  T(['Ne a 10 500-at írd válasznak! Az csak az engedmény, a kérdés viszont az új ár.', VIDEO[0]], [
    C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Érettségi<br>videóanyag 🎬', pop: true }] }), rossz('Válasz: 10 500 Ft ✗', { d: 0.8 }), markas(1)]),
] };
