// Érettségi · Emelt szint · 11. Síkgeometria · 11.5 Egybevágósági transzformációk · EMELT FELADATMEGOLDÁS
// Emelt szinten 2020–2026 között nem volt ide tartozó hivatalos feladat (0/13), ezért mind a hét feladat saját, emelt szintű gyakorló feladat
// (forrás és pont nélkül), plusz a házi kihívás. Az emelt tananyag (../emelt_tananyag) és a 11.1–11.4 példáit nem ismétli.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 27. Ábrák: ../abrak115.js (GR, mozdul).
const { sor, jegyzet, valasz, eredmeny, feladat, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const T = require('../abrak115');

const { GR, U } = T;
const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const KARTYA = (say, n, szint, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5, show: [telj(feladat(n, szint, GY, null, html)), telj(SZUNET().show)] });
const O = [0, 0], S3 = Math.sqrt(3);
const jel = (k, L) => L.map((e) => ({ ...e, k, r: e.r || true }));
const PO = (r, f) => T.polar(O, r, f);

// ---- 1. feladat: tükrözések egymás után ----
const F1 = GR('k', { bb: [-8.2, 6.8, -5.2, 3.6], P: { P: [1, 2], a1: [5, 2], a2: [-7, 2], b1: [1, -4], b2: [5, -4], M: [3, -1] } }, [
  ...T.racs(-8, 6, -5, 3, { szamok: [[1, 0, '1'], [0, 1, '1']] }), { t: 'pont', p: 'P', nev: 'P', d: 'f', szin: 'blue' },
  { t: 'szak', a: [3, -4.9], b: [3, 3.2], szin: 'red' }, { t: 'tx', p: [3, 3.2], s: 'x = 3', d: [42, 4], szin: 'red', m: 28 },
  ...jel('a', [{ t: 'szak', a: [-1, -4.9], b: [-1, 3.2], szin: 'red' }, { t: 'tx', p: [-1, 3.2], s: 'x = −1', d: [-46, 4], szin: 'red', m: 28 }, { t: 'pont', p: 'a1', nev: 'P₁', d: 'l', szin: 'amber' }, { t: 'pont', p: 'a2', nev: 'P₂', d: 'f', szin: 'green' }]),
  ...jel('av', [{ t: 'nyil', a: 'P', b: 'a2', szin: 'purple' }]),
  ...jel('b', [{ t: 'szak', a: [-7.8, -1], b: [6, -1], szin: 'red' }, { t: 'tx', p: [-7, -1], s: 'y = −1', d: [10, -20], szin: 'red', m: 28 }, { t: 'pont', p: 'b1', nev: 'Q₁', d: 'b', szin: 'amber' }, { t: 'pont', p: 'b2', nev: 'Q₂', d: 'j', szin: 'green' }]),
  ...jel('bm', [{ t: 'szak', a: 'P', b: 'b2', szagg: true, szin: 'purple' }, { t: 'pont', p: 'M', nev: 'M', d: 'fj', szin: 'red' }]),
], 'koordináta-rendszer a P(1; 2) ponttal, a tengelyekkel és a képekkel', 640);

// ---- 2. feladat: szabályos háromszögbe írt háromszög (6 cm, 2 cm) ----
const P2 = { A: O, B: [6, 0], C: [3, 3 * S3], F: [2, 0], D: [5, S3], E: [2, 2 * S3] }, KZ = [3, S3];
const F2 = GR('s', { bb: [-0.9, 6.9, -0.9, 6], P: P2 }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.3, szin: 'blue' }, { t: 'mozgas', k: 'g', p: ['A', 'F', 'E'], ut: U.forgat(KZ, 120) },
  ...jel('h', [{ t: 'sokszog', p: ['A', 'F', 'E'], fill: 'sarga', szin: 'amber' }, { t: 'sokszog', p: ['B', 'D', 'F'], fill: 'sarga', szin: 'amber' }, { t: 'sokszog', p: ['C', 'E', 'D'], fill: 'sarga', szin: 'amber' }]),
  { t: 'sokszog', p: ['D', 'E', 'F'], fill: 'zold', szin: 'green' },
  ...jel('v', [...[['A', 'F'], ['B', 'D'], ['C', 'E']].map(([a, b]) => ({ t: 'vonas', a, b })), ...[['F', 'B'], ['D', 'C'], ['E', 'A']].map(([a, b]) => ({ t: 'vonas', a, b, n: 2 }))]),
  ...jel('d', [{ t: 'derek', c: 'D', a: 'B', b: 'F', szin: 'red' }, { t: 'tx', p: T.kozep(P2.B, P2.D), s: '2', d: [26, -4], szin: 'red' }, { t: 'tx', p: [4, 0], s: '4', d: [0, 32], szin: 'red' }]),
  ...jel('o', [{ t: 'pont', p: KZ, nev: 'O', d: 'j', szin: 'red' }]),
  { t: 'csucsok', p: ['A', 'B', 'C', 'D', 'E', 'F'], d: { A: 'lb', B: 'lj', C: 'f', D: 'fj', E: 'fb', F: 'l' } },
], 'szabályos háromszög, oldalain a D, E, F pont, belül a DEF háromszög', 560);

// ---- 3. feladat: híd a folyón (4 km, 3 km, 1 km széles, 24 km) ----
const XH = 24 * 4 / 7;
const F3 = GR('h', { bb: [-2.2, 26.4, -5, 7.4], P: { A: [0, 5], 'A′': [0, 4], B: [24, -3], P: [XH, 1], Q: [XH, 0], G: [0, -3] } }, [
  { t: 'sokszog', p: [[-1.8, 0], [26, 0], [26, 1], [-1.8, 1]], fill: '#bfe6f2', op: 1, szin: 'cyan' },
  { t: 'pont', p: 'A', nev: 'A', d: 'f' }, { t: 'pont', p: 'B', nev: 'B', d: 'l' }, { t: 'tx', p: [24.6, 1], s: 'folyó', d: [-10, -20], szin: 'cyan', m: 30 },
  { t: 'mozgas', k: 'g', p: ['A', [XH, 1], [0, 1]], ut: U.eltol([0, -1]) },
  ...jel('a', [{ t: 'szak', a: 'A', b: 'A′', szin: 'purple', w: 7 }, { t: 'pont', p: 'A′', nev: 'A′', d: 'b', szin: 'purple' }]),
  ...jel('e', [{ t: 'szak', a: 'A′', b: 'B', szagg: true, szin: 'purple' }]),
  ...jel('hid', [{ t: 'szak', a: 'A', b: 'P', szin: 'red', w: 6 }]), ...jel('hid2', [{ t: 'szak', a: 'P', b: 'Q', szin: '#8a5a2b', w: 14 }]), ...jel('hid3', [{ t: 'szak', a: 'Q', b: 'B', szin: 'red', w: 6 }, { t: 'tx', p: [XH, 1], s: 'híd', d: [22, -28], szin: '#8a5a2b', m: 34 }]),
  ...jel('m', [{ t: 'szak', a: 'A′', b: 'G', szagg: true, szin: 'green' }, { t: 'szak', a: 'G', b: 'B', szagg: true, szin: 'green' }, { t: 'derek', c: 'G', a: 'A′', b: 'B', szin: 'green', m: 20 }, { t: 'tx', p: [0, -1.2], s: '7', d: [-20, 0], szin: 'green' }, { t: 'tx', p: [12, -3], s: '24', d: [0, 26], szin: 'green' }]),
], 'folyó két párhuzamos parttal, fölötte A, alatta B; az A pont eltolása a folyó szélességével', 780);

// ---- 8. dia: a fejtörő (nagyapa ládája): T kút, F pad, X cseresznyefa ----
const TT = O, FF = [6, 0], X1 = [1.5, 4.5], X2 = [4, 2], KP = (x) => T.forgat(TT, 90, x), KQ = (x) => T.forgat(FF, -90, x);
const F0 = GR('l', { bb: [-5.6, 11.6, -1.5, 6.2], P: { T: TT, F: FF, X: X1, P: KP(X1), Q: KQ(X1), M: [3, 3], Y: X2, R: KP(X2), S: KQ(X2), G: [3, 0] } }, [
  { t: 'pont', p: 'T', nev: 'kút', d: 'l', szin: 'blue' }, { t: 'pont', p: 'F', nev: 'pad', d: 'l', szin: 'blue' },
  ...jel('x', [{ t: 'pont', p: 'X', nev: 'fa', d: 'f', szin: 'amber' }, { t: 'szak', a: 'X', b: 'T', szin: 'amber' }, { t: 'szak', a: 'T', b: 'P', szin: 'amber' }, { t: 'derek', c: 'T', a: 'X', b: 'P', szin: 'amber' }, { t: 'pont', p: 'P', nev: '1. karó', d: 'f', szin: 'amber', m: 30 }]),
  ...jel('x2', [{ t: 'szak', a: 'X', b: 'F', szin: 'amber' }, { t: 'szak', a: 'F', b: 'Q', szin: 'amber' }, { t: 'derek', c: 'F', a: 'X', b: 'Q', szin: 'amber' }, { t: 'pont', p: 'Q', nev: '2. karó', d: 'f', szin: 'amber', m: 30 }]),
  ...jel('m', [{ t: 'szak', a: 'P', b: 'Q', szagg: true, szin: 'red' }, { t: 'pont', p: 'M', nev: 'M', d: 'lb', szin: 'red', pr: 12 }]),
  ...jel('y', [{ t: 'pont', p: 'Y', nev: 'fa?', d: 'j', szin: 'green' }, { t: 'szak', a: 'Y', b: 'T', szin: 'green' }, { t: 'szak', a: 'T', b: 'R', szin: 'green' }, { t: 'szak', a: 'Y', b: 'F', szin: 'green' }, { t: 'szak', a: 'F', b: 'S', szin: 'green' }, { t: 'szak', a: 'R', b: 'S', szagg: true, szin: 'red' }, { t: 'pont', p: 'R', szin: 'green' }, { t: 'pont', p: 'S', szin: 'green' }]),
  ...jel('hol', [{ t: 'szak', a: 'T', b: 'F', szin: 'purple' }, { t: 'szak', a: 'G', b: 'M', szin: 'purple' }, { t: 'derek', c: 'G', a: 'F', b: 'M', szin: 'purple' }, { t: 'vonas', a: 'T', b: 'G', szin: 'purple' }, { t: 'vonas', a: 'G', b: 'F', szin: 'purple' }, { t: 'vonas', a: 'G', b: 'M', szin: 'purple' }]),
], 'kert felülnézetben: a kút, a pad, a fa két lehetséges helye, a karók és a felezőpont', 760);

// ---- 4. feladat: háromszög az oldalfelező pontokból ----
const F4 = GR('f', { bb: [-1.6, 7.6, -2, 5.9], P: { K: [2, 1], L: [5, 2], M: [3, 4], A: [0, 3], B: [4, -1], C: [6, 5] } }, [
  ...T.racs(-1, 7, -1, 5, { szamok: [[1, 0, '1'], [0, 1, '1']] }), { t: 'csucsok', p: ['K', 'L', 'M'], d: { K: 'lb', L: 'j', M: 'f' }, szin: 'red' },
  ...jel('a', [{ t: 'pont', p: 'A', nev: 'A', d: 'b', szin: 'blue' }]),
  ...jel('b', [{ t: 'szak', a: 'A', b: 'B', szin: 'blue' }, { t: 'pont', p: 'B', nev: 'B', d: 'j', szin: 'blue' }]), ...jel('c', [{ t: 'szak', a: 'B', b: 'C', szin: 'blue' }, { t: 'pont', p: 'C', nev: 'C', d: 'fj', szin: 'blue' }]),
  ...jel('z', [{ t: 'szak', a: 'C', b: 'A', szin: 'blue' }]),
], 'koordináta-rendszer a K, L, M felezőpontokkal, és a visszaszerkesztett háromszög', 580);

// ---- 5. feladat: legrövidebb kör egy 30°-os szögtartományban ----
const P5 = { O, P: PO(10, 12), P1: PO(10, -12), P2: PO(10, 48) }; P5.X = T.metsz(P5.P1, P5.P2, O, PO(1, 0)); P5.Y = T.metsz(P5.P1, P5.P2, O, PO(1, 30));
const F5 = GR('u', { bb: [-1.3, 12, -3.4, 8.7], P: { ...P5, U: PO(6, 0), V: PO(8.4, 30) } }, [
  { t: 'szak', a: O, b: PO(11.4, 0), szin: 'blue', w: 6 }, { t: 'szak', a: O, b: PO(11.8, 30), szin: 'blue', w: 6 }, { t: 'szog', c: O, a: PO(1, 0), b: PO(1, 30), r: 74, nev: '30°', szin: 'amber', m: 30 },
  ...jel('q', [{ t: 'szak', a: 'P', b: 'U', szin: 'szurke' }, { t: 'szak', a: 'U', b: 'V', szin: 'szurke' }, { t: 'szak', a: 'V', b: 'P', szin: 'szurke' }]),
  { t: 'mozgas', k: 'g1', p: ['P', 'U', PO(10 * Math.cos(12 * Math.PI / 180), 0)], ut: U.tukor(O, PO(1, 0)) }, { t: 'mozgas', k: 'g2', p: ['P', 'V', PO(10 * Math.cos(18 * Math.PI / 180), 30)], ut: U.tukor(O, PO(1, 30)) },
  ...jel('p1', [{ t: 'szak', a: 'P', b: 'P1', szagg: true, szin: 'purple' }, { t: 'pont', p: 'P1', nev: 'P₁', d: 'l', szin: 'purple' }]), ...jel('p2', [{ t: 'szak', a: 'P', b: 'P2', szagg: true, szin: 'purple' }, { t: 'pont', p: 'P2', nev: 'P₂', d: 'f', szin: 'purple' }]),
  ...jel('e', [{ t: 'szak', a: 'P1', b: 'P2', szin: 'red', w: 6 }, { t: 'pont', p: 'X', nev: 'X', d: 'lb', szin: 'red' }, { t: 'pont', p: 'Y', nev: 'Y', d: 'b', szin: 'red' }]), ...jel('e2', [{ t: 'szak', a: 'P', b: 'X', szin: 'red', w: 6 }, { t: 'szak', a: 'P', b: 'Y', szin: 'red', w: 6 }]),
  ...jel('o', [{ t: 'szak', a: O, b: 'P1', szin: 'green', szagg: true }, { t: 'szak', a: O, b: 'P2', szin: 'green', szagg: true }, { t: 'szak', a: O, b: 'P', szin: 'green', szagg: true }, { t: 'szog', c: O, a: 'P1', b: 'P2', r: 130, nev: '60°', szin: 'green', fill: '#ffffff00', m: 30 }]),
  { t: 'pont', p: 'P', nev: 'P', d: 'j' }, { t: 'pont', p: O, nev: 'O', d: 'b' },
], '30 fokos szögtartomány, benne a P pont és a két tükörképe', 600);

// ---- 6. feladat: négyzet, 45° ----
const F6 = GR('n', { bb: [-3, 7.3, -1, 7.2], P: { A: O, B: [6, 0], C: [6, 6], D: [0, 6], E: [6, 2], F: [3, 6], 'E′': [-2, 6] } }, [
  { t: 'mozgas', k: 'g', p: ['A', 'B', 'E'], ut: U.forgat(O, 90) },
  { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'kek', op: 0.25, szin: 'blue' }, { t: 'szak', a: 'A', b: 'E' }, { t: 'szak', a: 'A', b: 'F' }, { t: 'szak', a: 'E', b: 'F', szin: 'red', w: 7 },
  { t: 'szog', c: 'A', a: 'E', b: 'F', r: 76, nev: '45°', szin: 'red', m: 30 },
  ...jel('kep', [{ t: 'sokszog', p: ['A', 'D', 'E′'], fill: 'sarga', szin: 'amber' }, { t: 'pont', p: 'E′', nev: 'E′', d: 'f', szin: 'amber' }]),
  ...jel('sz', [{ t: 'szog', c: 'A', a: 'F', b: 'E′', r: 100, nev: '45°', szin: 'green', m: 30 }]),
  ...jel('h', [{ t: 'szak', a: 'E′', b: 'F', szin: 'red', w: 7 }]),
  ...jel('sm', [{ t: 'tx', p: [6, 1], s: '2', d: [22, 0], szin: 'amber' }, { t: 'tx', p: [-1, 6], s: '2', d: [0, -24], szin: 'amber' }, { t: 'tx', p: [6, 4], s: '4', d: [22, 0], szin: 'blue' }, { t: 'tx', p: [1.5, 6], s: 'x', d: [0, -24], szin: 'green' }, { t: 'tx', p: [4.6, 6], s: '6 − x', d: [0, -24], szin: 'blue' }]),
  { t: 'csucsok', p: ['A', 'B', 'C', 'D', 'E', 'F'], d: { A: 'l', B: 'lj', C: 'fj', D: 'f', E: 'j', F: 'f' } },
], 'négyzet, az A csúcsból induló 45 fokos szög, az ABE háromszög A körüli elforgatásával', 580);

// ---- 7. feladat: PA = 3, PB = 4, PC = 5 ----
const s7 = Math.sqrt(25 + 12 * S3), px7 = (9 - 16 + s7 * s7) / (2 * s7), P7 = { A: O, B: [s7, 0], C: PO(s7, 60), P: [px7, Math.sqrt(9 - px7 * px7)] };
P7['P′'] = T.forgat(O, 60, P7.P); { const t = 1 + 1.5 * S3 / 4; P7.T = [P7.B[0] + t * (P7.P[0] - P7.B[0]), P7.B[1] + t * (P7.P[1] - P7.B[1])]; }
const F7 = GR('z', { bb: [-1, 7.8, -1, 6.8], P: P7 }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.25, szin: 'blue' }, { t: 'mozgas', k: 'g', p: ['A', 'B', 'P'], ut: U.forgat(O, 60) },
  { t: 'szak', a: 'P', b: 'A', szin: 'red' }, { t: 'szak', a: 'P', b: 'B', szin: 'green' }, { t: 'szak', a: 'P', b: 'C', szin: 'purple' },
  ...jel('l', [{ t: 'tx', p: T.kozep(P7.P, P7.A), s: '3', d: [8, 22], szin: 'red' }, { t: 'tx', p: T.kozep(P7.P, P7.B), s: '4', d: [6, -22], szin: 'green' }, { t: 'tx', p: T.kozep(P7.P, P7.C), s: '5', d: [22, 4], szin: 'purple' }]),
  ...jel('kep', [{ t: 'sokszog', p: ['A', 'C', 'P′'], fill: 'sarga', op: 0.6, szin: 'amber' }, { t: 'pont', p: 'P′', nev: 'P′', d: 'b', szin: 'amber' }, { t: 'tx', p: T.kozep(P7['P′'], P7.C), s: '4', d: [-22, -6], szin: 'green' }, { t: 'tx', p: T.kozep(P7['P′'], P7.A), s: '3', d: [-20, 0], szin: 'red' }]),
  ...jel('pp', [{ t: 'szak', a: 'P', b: 'P′', szin: 'red', szagg: true }, { t: 'tx', p: T.kozep(P7['P′'], P7.P), s: '3', d: [0, 20], szin: 'red' }]),
  ...jel('sz', [{ t: 'derek', c: 'P′', a: 'P', b: 'C', szin: 'red', m: 22 }]),
  ...jel('t', [{ t: 'szak', a: 'P', b: 'T', szagg: true, szin: 'cyan' }, { t: 'szak', a: 'A', b: 'T', szagg: true, szin: 'cyan' }, { t: 'derek', c: 'T', a: 'A', b: 'P', szin: 'cyan', m: 18 }, { t: 'pont', p: 'T', nev: 'T', d: 'f', szin: 'cyan' }]),
  { t: 'csucsok', p: ['A', 'B', 'C', 'P'], d: { A: 'lb', B: 'lj', C: 'f', P: 'l' } },
], 'szabályos háromszög, belül a P pont, a csúcsoktól 3, 4 és 5 egységre', 600);

module.exports = {
  id: 'erettsegi_11_5_emelt_egybevagosag_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 11. Síkgeometria',
  lesson: 'Egybevágósági transzformációk – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban láttad, mi történik, ha egymás után transzformálunk. Most hét emelt szintű gyakorló feladaton mutatom meg, mekkora fegyver ez.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Nagyapa elásott egy ládát. Az útmutatója: a cseresznyefától menj a kútig, fordulj jobbra, menj még ugyanannyit, és tűzz le egy karót! Aztán a fától a padig, ott balra, megint ugyanannyit, második karó. A láda a két karó között félúton van. Csakhogy a fát rég kivágták! Megtalálható a láda?',
      show: [{ t: 'emoji', e: '🌳', at: 0.1 }, { t: 'iras', text: 'nincs meg a fa ⟶ hol a láda?', at: 0.6 }, { t: 'jel', text: '?', at: 0.92 }] },
    { say: 'A válasz a harmadik feladat után jön. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesznek koordináták, hídépítés, legrövidebb út, és a végén két klasszikus bizonyítás forgatással.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Tükrözések koordinátákkal', szo: 'koordináták' }, { html: 'Hídépítés eltolással', szo: 'hídépítés' },
        { html: 'Legrövidebb út', szo: 'legrövidebb' }, { html: 'Bizonyítás forgatással', szo: 'forgatással' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 11.5', title: 'Egybevágósági transzformációk – emelt feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Tükrözések egymás után', steps: [
      KARTYA('Az első feladatban a P 1; 2 pontot kétszer tükrözzük. a) Előbb az x egyenlő 3, majd az x egyenlő mínusz 1 egyenesre. b) Előbb az y egyenlő mínusz 1, majd az x egyenlő 3 egyenesre. Add meg mindkét végső képet, és azt az egyetlen transzformációt, amely helyettesíti a kettőt! c) Az x egyenlő 3 után melyik függőleges egyenesre tükrözzünk, hogy a P a 11; 2 pontba kerüljön?',
        1, 1, 'A P(1; 2) pontot két egyenesre tükrözzük egymás után. Add meg a végső képet és a helyettesítő transzformációt!\na) előbb x = 3, majd x = −1;      b) előbb y = −1, majd x = 3.\nc) Az x = 3 után melyik függőleges egyenesre tükrözzünk, hogy P képe (11; 2) legyen?'),
      { say: 'Az ötlet: az a) részben a két tengely párhuzamos, a b) részben merőleges.', show: sor('blue', '💡', 'a) párhuzamos tengelyek ⟶ eltolás      b) merőleges tengelyek ⟶ középpontos tükrözés') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: eltolás és középpontos tükrözés', steps: [
      { say: 'Az a) rész: az x egyenlő 3-ra tükrözve 5; 2, majd az x egyenlő mínusz 1-re mínusz 7; 2.', show: [F1, cs('k', { mutat: ['a'] }), sor('amber', 'a', '(1; 2) → (5; 2) → <b>(−7; 2)</b>')] },
      { say: 'A tengelyek távolsága 4, a 3-tól a mínusz 1 felé, vagyis balra haladunk. Az eltolás tehát 8 balra: mínusz 8; 0.', show: [cs('k', { mutat: ['av'] }), valasz('a) eltolás a <b>(−8; 0)</b> vektorral')] },
      { say: 'A b) rész: az y egyenlő mínusz 1-re tükrözve 1; mínusz 4, majd az x egyenlő 3-ra 5; mínusz 4.', show: [cs('k', { rejt: ['a', 'av'], mutat: ['b'] }), sor('amber', 'b', '(1; 2) → (1; −4) → <b>(5; −4)</b>')] },
      { say: 'A két tengely merőleges, a metszéspontjuk 3; mínusz 1. Erre a pontra való középpontos tükrözés az eredmény. A PQ 2 szakasz felezőpontja valóban ez.',
        show: [cs('k', { mutat: ['bm'] }), valasz('b) középpontos tükrözés az <b>M(3; −1)</b> pontra')] },
    ] },
    // 4
    { kicker: '1. feladat', title: '1. megoldás: c) a második tengely', steps: [
      { say: 'A c) részben megint párhuzamos a két tengely, tehát az eredmény eltolás. Az első tengely az x egyenlő 3, a második legyen az x egyenlő k!',
        show: sor('blue', 'c', 'P(1; 2) ⟶ (11; 2),   t₁: x = 3,   t₂: x = k,   d = k − 3') },
      { say: 'Az eltolás hossza a tengelyek távolságának kétszerese. A P az 1-ből a 11-be jut, tehát 2d egyenlő 11 mínusz 1, vagyis 10.', show: [lev('2d', '11 − 1', 'összevonás'), lev('2d', '10', ': 2')] },
      { say: 'Osztok 2-vel: a tengelyek távolsága 5.', show: lev('d', '5') },
      { say: 'Jobbra toltunk, ezért a második tengely 5-tel jobbra van az elsőtől: k egyenlő 3 meg 5, az 8.', show: [lev('k', '3 + 5', null, { uj: true }), lev('k', '8'), valasz('c) az <b>x = 8</b> egyenesre')] },
      { say: 'Ellenőrzés: az 1-ből az x egyenlő 3-ra tükrözve 5 lesz, abból kétszer 8 mínusz 5, vagyis 11. Stimmel!', show: ELL('1 → 5 → 2 · 8 − 5 = 11 ✓') },
    ] },
    // 5
    { kicker: '2. feladat', title: 'Háromszög a háromszögben', steps: [
      KARTYA('A második feladat. A 6 centi oldalú ABC szabályos háromszög AB, BC és CA oldalán rendre az F, a D és az E pontra AF, BD és CE is 2 centi. a) Bizonyítsd be, hogy a DEF háromszög szabályos! b) Mekkora a DEF háromszög oldala? c) Hányad része a területe az ABC háromszög területének?',
        2, 2, 'Az ABC szabályos háromszög oldala 6 cm. Az AB, BC, CA oldalon rendre az F, D, E pontra AF = BD = CE = 2 cm.\na) Bizonyítsd be, hogy a DEF háromszög szabályos!\nb) Mekkora a DEF háromszög oldala? (Két tizedesjegyre is add meg!)\nc) Hányad része a DEF területe az ABC területének?'),
      { say: 'Az ötlet: a sarkokban három kis háromszög marad. Vagy: forgasd el az egész ábrát a középpont körül 120 fokkal!', show: sor('blue', '💡', 'három sarokháromszög, vagy 120°-os forgatás') },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: a) egybevágó sarkok', steps: [
      { say: 'A sarokháromszögek: AFE, BDF és CED. Mindegyikben van egy 2 centis oldal, egy 6 mínusz 2, vagyis 4 centis oldal, és köztük 60 fok. Tehát egybevágók.',
        show: [F2, cs('s', { mutat: ['h', 'v'] }), sor('amber', '1', '2 cm, 4 cm és közte 60° ⟶ AFE ≅ BDF ≅ CED')] },
      { say: 'Ezért a harmadik oldalaik is egyenlők: FE, DF és ED. A DEF háromszög szabályos.', show: valasz('a) FE = DF = ED ⟶ DEF <b>szabályos</b>') },
      { say: 'Transzformációval: a középpont körüli 120 fokos forgatás A-t B-be, B-t C-be viszi, és ugyanígy F-et D-be, D-t E-be. A DEF háromszög tehát önmagába megy át.',
        show: [cs('s', { mutat: ['o'] }), ...T.mozdul('s', 'g', null, 'az AFE sarok 120 fokkal elfordulva a BDF helyére kerül', 'purple', 0.8), sor('purple', '2', '120°-os forgatás O körül:   F → D → E → F')] },
    ] },
    // 7
    { kicker: '2. feladat', title: '2. megoldás: b) az oldal hossza', steps: [
      { say: 'A b) részben nézd a BDF sarkot! BF 4, BD 2 centi, és köztük 60 fok van: ez egy 4 centi oldalú szabályos háromszög fele. Ezért a D-nél derékszög van.',
        show: [{ ...F2, id: 's2' }, cs('s2', { mutat: ['v', 'd'] }), sor('red', 'b', 'BDF derékszögű a D-nél,   átfogó: BF = 4')] },
      { say: 'Írjuk fel a Pitagorasz-tételt a DF befogóra! DF négyzet egyenlő 4 négyzet mínusz 2 négyzet, az 12.', show: [lev(N('DF'), `${N(4)} − ${N(2)}`), lev(N('DF'), '12', '√   (DF &gt; 0)')] },
      { say: 'Gyököt vonok: DF egyenlő gyök 12, vagyis 2 gyök 3, körülbelül 3,46 centi.', show: [lev('DF', '√12 = 2√3'), valasz('b) DF = 2√3 ≈ <b>3,46 cm</b>')] },
    ] },
    // 8
    { kicker: '2. feladat', title: '2. megoldás: c) a területek aránya', steps: [
      { say: 'A c) rész: mindkét háromszög szabályos, tehát hasonlók. A területük úgy aránylik, mint az oldalak négyzete: DF négyzet az AB négyzethez.',
        show: [{ ...F2, id: 's3' }, sor('blue', 'c', 'két szabályos háromszög ⟶ hasonlók'), lev(tort('T(DEF)', 'T(ABC)'), tort(N('DF'), N('AB')))] },
      { say: 'DF négyzet 12, AB négyzet 36. A hányados 12 harminchatod, egyszerűsítve egyharmad.', show: [lev(tort('T(DEF)', 'T(ABC)'), tort(12, 36), 'egyszerűsítés 12-vel'), valasz(`c) az <b>${tort(1, 3)}</b> része`)] },
    ] },
    // 9
    { kicker: '3. feladat', title: 'Hol épüljön a híd?', steps: [
      KARTYA('A harmadik feladat. Egy folyó két partja párhuzamos egyenes, a folyó 1 kilométer széles. Az A város 4 kilométerre van az egyik parttól, a B város a túloldalon 3 kilométerre a másik parttól. A partok irányában mérve 24 kilométerre vannak egymástól. A hídnak merőlegesnek kell lennie a partokra. Hol épüljön, hogy az A-ból B-be vezető út a legrövidebb legyen, és mennyi ez az út?',
        3, 2, 'Egy folyó két partja párhuzamos, a folyó 1 km széles. Az A város 4 km-re van az egyik parttól, a B város a túloldalon 3 km-re a másik parttól. A partok irányában mérve A és B távolsága 24 km. A híd merőleges a partokra.\na) Milyen hosszú a legrövidebb út A-ból B-be a hídon át?\nb) A partok irányában mérve hány km-re legyen a híd az A várostól? (Egy tizedesjegyre kerekíts!)'),
      { say: 'Az ötlet: a híd hossza mindig 1 kilométer, bárhová épül. Ha ezt az egy kilométert előre megteszed, a folyó el is tűnik. Ez egy eltolás!', show: sor('blue', '💡', 'a híd mindig 1 km ⟶ tedd meg <b>előre</b>: told el A-t!') },
    ] },
    // 10
    { kicker: '3. feladat', title: '3. megoldás: eltolás a folyó szélességével', steps: [
      { say: 'Told el az A pontot 1 kilométerrel a folyó felé, merőlegesen! Így kapod az A vesszőt.', show: [F3, ...T.mozdul('h', 'g', ['a'], 'az A pont és az út eleje 1 km-rel a folyó felé csúszik', 'purple'), sor('purple', '1', 'AA′ = a híd vektora (1 km)')] },
      { say: 'Az A, P, Q, A vessző négyszög paralelogramma, ezért AP egyenlő A vessző Q. Az út tehát 1 meg A vessző Q meg QB.', show: sor('blue', '2', 'út = AP + PQ + QB = 1 + (A′Q + QB)') },
      { say: 'A zárójel akkor a legkisebb, ha A vessző, Q és B egy egyenesen van. Ahol ez az egyenes a túlsó partot metszi, ott végződik a híd.',
        show: [cs('h', { mutat: ['e', 'hid', 'hid2', 'hid3'] }), sor('red', '3', 'Q = A′B és a túlsó part metszéspontja')] },
    ] },
    // 11
    { kicker: '3. feladat', title: '3. megoldás: a) az út hossza', steps: [
      { say: 'Az A vessző 4, a B 3 kilométerre van a túlsó parttól, ez összesen 7. Vízszintesen 24 kilométer a távolság. Az A vessző B szakasz tehát egy 7 és 24 befogójú derékszögű háromszög átfogója.',
        show: [{ ...F3, id: 'h2' }, cs('h2', { mutat: ['a', 'e', 'hid', 'hid2', 'hid3', 'm'] }), sor('green', 'a', 'befogók: 24 és 4 + 3 = 7')] },
      { say: 'A Pitagorasz-tétel: A vessző B négyzete egyenlő 24 négyzet meg 7 négyzet. Ez 576 meg 49, vagyis 625.', show: [lev(N('A′B'), `${N(24)} + ${N(7)}`), lev(N('A′B'), '625', '√   (A′B &gt; 0)')] },
      { say: 'Gyököt vonok: A vessző B egyenlő 25. Ehhez jön még a híd, 1 kilométer: az egész út 26 kilométer.', show: [lev('A′B', '25'), valasz('a) az út: 1 + 25 = <b>26 km</b>')] },
    ] },
    // 12
    { kicker: '3. feladat', title: '3. megoldás: b) hol legyen a híd?', steps: [
      { say: 'A b) részben legyen a híd és az A távolsága a part mentén x! A kis és a nagy derékszögű háromszög hasonló: x úgy aránylik a 24-hez, mint a 4 a 7-hez.',
        show: [{ ...F3, id: 'h3' }, cs('h3', { mutat: ['a', 'e', 'hid', 'hid2', 'hid3', 'm'] }), sor('blue', 'b', 'két hasonló derékszögű háromszög'), lev(tort('x', 24), tort(4, 7), '· 24')] },
      { say: 'Szorzok 24-gyel: x egyenlő 96 heted, ami körülbelül 13,7 kilométer.', show: [lev('x', tort(96, 7)), valasz('b) x ≈ <b>13,7 km</b>')] },
    ] },
    // 13
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: nagyapa ládája', steps: [
      { say: 'És itt a videó eleji kérdés! Tegyük fel, hogy itt állt a fa. A kútnál jobbra fordulva, ugyanannyit menve kapjuk az első karót. Ez a fa 90 fokos elforgatottja a kút körül.',
        show: [F0, cs('l', { mutat: ['x'] }), sor('amber', '1', '1. karó = a fa elforgatottja a <b>kút</b> körül +90°-kal')] },
      { say: 'A padnál balra fordulva a második karó a fa elforgatottja a pad körül, a másik irányba. A láda a két karó felezőpontja, M.',
        show: [cs('l', { mutat: ['x2', 'm'] }), sor('amber', '2', '2. karó = a fa elforgatottja a <b>pad</b> körül −90°-kal')] },
      { say: 'Hogyan jutunk az első karótól a másodikhoz? A kút körül vissza a fához, az mínusz 90 fok, aztán a pad körül megint mínusz 90. Összesen mínusz 180 fok: ez egy középpontos tükrözés!',
        show: sor('purple', '3', '1. karó → fa → 2. karó:   −90° − 90° = −180° ⟶ középpontos tükrözés') },
      { say: 'Ennek a középpontja csak a kúttól és a padtól függ, a fától nem. Próbáljuk ki egy másik fával: a felezőpont ugyanott van!', show: [cs('l', { mutat: ['y'] }), sor('green', '4', 'M nem függ a fa helyétől')] },
      { say: 'A helye: a kút és a pad felezőpontjából merőlegesen indulj, és menj fele annyit, mint a kút és a pad távolsága. A láda megvan, fa nélkül is!',
        show: [cs('l', { rejt: ['x', 'x2', 'y'], mutat: ['hol'] }), valasz('<b>igen</b>: a felezőponttól merőlegesen, a kút–pad távolság felére')] },
    ] },
    // 14
    { kicker: '4. feladat', title: 'Háromszög az oldalfelező pontokból', steps: [
      KARTYA('A negyedik feladat. Egy háromszögnek csak az oldalfelező pontjait ismerjük: az AB oldalé K 2; 1, a BC oldalé L 5; 2, a CA oldalé M 3; 4. Határozd meg a háromszög csúcsait középpontos tükrözések segítségével!',
        4, 2, 'Az ABC háromszög oldalfelező pontjai: K(2; 1) az AB, L(5; 2) a BC, M(3; 4) a CA oldalon.\nHatározd meg a háromszög csúcsainak koordinátáit!'),
      { say: 'Az ötlet: K-ra tükrözve A-ból B lesz, L-re tükrözve B-ből C, M-re tükrözve C-ből megint A. Az A pont tehát három tükrözés után önmagába jut!', show: sor('blue', '💡', 'A → B → C → A:   az A a három tükrözés <b>fixpontja</b>') },
    ] },
    // 15
    { kicker: '4. feladat', title: '4. megoldás: a fixpont', steps: [
      { say: 'Legyen A az x; y. K-ra tükrözve: 4 mínusz x; 2 mínusz y. Ez a B.', show: [F4, sor('blue', '1', 'B = (4 − x; 2 − y)')] },
      { say: 'B-t az L-re tükrözve: 10 mínusz 4 meg x, vagyis 6 meg x, és 4 mínusz 2 meg y, vagyis 2 meg y. Ez a C.', show: sor('blue', '2', 'C = (10 − (4 − x); 4 − (2 − y)) = (6 + x; 2 + y)') },
      { say: 'C-t az M-re tükrözve: 6 mínusz 6 mínusz x, vagyis mínusz x, és 8 mínusz 2 mínusz y, vagyis 6 mínusz y. Ennek kell az eredeti A-nak lennie, tehát mindkét koordináta egyenlő.',
        show: sor('purple', '3', '(−x; 6 − y) = (x; y)   ⟶   két egyenlet') },
      { say: 'Az első koordináta: mínusz x egyenlő x. Hozzáadok x-et: 0 egyenlő 2x. Osztok 2-vel: x egyenlő 0.', show: [lev('−x', 'x', '+ x'), lev('0', '2x', ': 2'), lev('0', 'x')] },
      { say: 'A második koordináta: 6 mínusz y egyenlő y. Hozzáadok y-t: 6 egyenlő 2y. Osztok 2-vel: y egyenlő 3.', show: [lev('6 − y', 'y', '+ y', { uj: true }), lev('6', '2y', ': 2'), lev('3', 'y')] },
    ] },
    // 16
    { kicker: '4. feladat', title: '4. megoldás: a csúcsok', steps: [
      { say: 'Az A pont tehát a 0; 3.', show: [{ ...F4, id: 'f2' }, cs('f2', { mutat: ['a'] }), sor('blue', '•', 'A = (x; y) = <b>(0; 3)</b>')] },
      { say: 'Ezt beírom a másik két pontba. A B: 4 mínusz 0; 2 mínusz 3, vagyis 4; mínusz 1. A C: 6 meg 0; 2 meg 3, vagyis 6; 5.',
        show: [cs('f2', { mutat: ['b', 'c', 'z'] }), sor('blue', '•', 'B = (4 − 0; 2 − 3) = <b>(4; −1)</b>'), sor('blue', '•', 'C = (6 + 0; 2 + 3) = <b>(6; 5)</b>')] },
      { say: 'A háromszög csúcsai tehát megvannak.', show: valasz('A<b>(0; 3)</b>,   B<b>(4; −1)</b>,   C<b>(6; 5)</b>') },
      { say: 'Ellenőrzés: CA felezőpontja 3; 4, ez az M. Érdekes: három középpontos tükrözés egymás után megint középpontos tükrözés, és a középpontja éppen az A.',
        show: [ELL('CA felezőpontja: (3; 4) = M ✓'), jegyzet('Három középpontos tükrözés = egy középpontos tükrözés (itt az A-ra).')] },
    ] },
    // 17
    { kicker: '5. feladat', title: 'A legrövidebb körút', steps: [
      KARTYA('Az ötödik feladat. Egy 30 fokos szög csúcsa O, a szög belsejében lévő P pontra OP 10 centi. Az egyik száron az X, a másikon az Y pontot úgy választjuk, hogy a PXY háromszög kerülete a lehető legkisebb legyen. Mekkora ez a legkisebb kerület?',
        5, 3, 'Egy 30°-os szög csúcsa O. A szög belsejében lévő P pontra OP = 10 cm. Az egyik szárról az X, a másikról az Y pontot választjuk.\nMekkora a PXY háromszög legkisebb lehetséges kerülete? Válaszodat indokold!'),
      { say: 'Az ötlet: mint a folyónál, csak itt két folyó van. Tükrözd P-t mindkét szárra!', show: sor('blue', '💡', 'két szár ⟶ <b>két</b> tükrözés: P₁ és P₂') },
    ] },
    // 18
    { kicker: '5. feladat', title: '5. megoldás: két tükörkép', steps: [
      { say: 'Vegyünk fel egy tetszőleges X-et és Y-t. Tükrözzük P-t az X szárára: P 1. A tükrözés miatt PX egyenlő P 1 X.', show: [F5, cs('u', { mutat: ['q'] }), ...T.mozdul('u', 'g1', ['p1'], 'a P pont átfordul az alsó száron', 'purple', 0.8), sor('purple', '1', 'PX = P₁X')] },
      { say: 'A másik szárra tükrözve P 2, és PY egyenlő P 2 Y.', show: [...T.mozdul('u', 'g2', ['p2'], 'a P pont átfordul a felső száron', 'purple'), sor('purple', '2', 'PY = P₂Y')] },
      { say: 'A kerület tehát P 1 X meg XY meg Y P 2. Ez egy P 1-ből P 2-be vezető töröttvonal, akkor a legrövidebb, ha egyenes.', show: [cs('u', { rejt: ['q'], mutat: ['e', 'e2'] }), sor('red', '3', 'K = P₁X + XY + YP₂ ≥ <b>P₁P₂</b>')] },
      { say: 'Két tükrözés egymás után kétszer 30, vagyis 60 fokos forgatás. Ezért a P 1, O, P 2 szög 60 fok, és OP 1 egyenlő OP 2 egyenlő 10. Ez szabályos háromszög!',
        show: [cs('u', { mutat: ['o'] }), sor('green', '4', '∠P₁OP₂ = 2 · 30° = 60°,   OP₁ = OP₂ = 10 ⟶ szabályos')] },
      { say: 'A legkisebb kerület tehát 10 centi, akárhol is van P a szög belsejében, ha OP 10 centi.', show: valasz('a legkisebb kerület: P₁P₂ = <b>10 cm</b>') },
    ] },
    // 19
    { kicker: '6. feladat', title: '45 fok a négyzetben', steps: [
      KARTYA('A hatodik feladat egy klasszikus. Az ABCD négyzet BC oldalán az E, a CD oldalán az F pontra az EAF szög 45 fok. a) Bizonyítsd be, hogy BE meg DF egyenlő EF! b) A négyzet oldala 6 centi, BE 2 centi. Milyen hosszú a DF és az EF szakasz?',
        6, 3, 'Az ABCD négyzet BC oldalán az E, CD oldalán az F pontot úgy vettük fel, hogy ∠EAF = 45°.\na) Bizonyítsd be, hogy BE + DF = EF!\nb) A négyzet oldala 6 cm, BE = 2 cm. Milyen hosszú a DF és az EF szakasz?'),
      { say: 'Az ötlet: a BE és a DF messze van egymástól. Vidd őket egymás mellé egy 90 fokos forgatással az A körül!', show: sor('blue', '💡', 'négyzet ⟶ 90°-os forgatás az A csúcs körül: BE a DF mellé kerül') },
    ] },
    // 20
    { kicker: '6. feladat', title: '6. megoldás: a) a bizonyítás', steps: [
      { say: 'Forgassuk el az ABE háromszöget az A körül 90 fokkal! B a D-be kerül, E az E vesszőbe.', show: [F6, ...T.mozdul('n', 'g', ['kep'], 'az ABE háromszög negyed fordulattal az AD oldalhoz kerül'), sor('amber', '1', 'forgatás A körül +90°-kal:   B → D,   E → E′')] },
      { say: 'A D-nél két derékszög van egymás mellett, ezért E vessző, D és F egy egyenesen van. DE vessző egyenlő BE.', show: sor('green', '2', '∠E′DF = 90° + 90° = 180° ⟶ E′F = BE + DF') },
      { say: 'Az E vessző A E szög 90 fok, ebből az EAF 45 fok. Marad az E vessző A F szögre is 45 fok.', show: [cs('n', { mutat: ['sz'] }), sor('purple', '3', '∠E′AF = 90° − 45° = 45°')] },
      { say: 'Az AE vessző F és az AEF háromszögben tehát AE vessző egyenlő AE, AF közös, és a közbezárt szög mindkettőben 45 fok. Egybevágók, ezért E vessző F egyenlő EF.',
        show: [cs('n', { mutat: ['h'] }), sor('purple', '4', 'AE′ = AE,   AF közös,   45° = 45° ⟶ AE′F ≅ AEF')] },
      { say: 'Összerakva: EF egyenlő E vessző F, ami BE meg DF. Kész!', show: valasz('a) EF = E′F = <b>BE + DF</b> ✓') },
    ] },
    // 21
    { kicker: '6. feladat', title: '6. megoldás: b) a számolás', steps: [
      { say: 'A b) részben legyen DF egyenlő x. Az a) rész miatt EF egyenlő 2 meg x.', show: [{ ...F6, id: 'n2' }, cs('n2', { mutat: ['kep', 'sm'] }), sor('blue', '1', 'DF = x   ⟶   EF = 2 + x')] },
      { say: 'Az ECF háromszög derékszögű: EC 6 mínusz 2, vagyis 4, CF pedig 6 mínusz x. Írjuk fel a Pitagorasz-tételt: 4 négyzet meg 6 mínusz x a négyzeten egyenlő 2 meg x a négyzeten.',
        show: lev(`${N(4)} + ${N('(6 − x)')}`, N('(2 + x)'), 'négyzetre emelés') },
      { say: 'Kibontom a két négyzetet: 16 meg 36 mínusz 12x meg x négyzet egyenlő 4 meg 4x meg x négyzet. Kivonok x négyzetet, és a négyzetes tag kiesik.',
        show: [lev(`16 + 36 − 12x + ${N('x')}`, `4 + 4x + ${N('x')}`, `− ${N('x')}`), lev('52 − 12x', '4 + 4x', '+ 12x')] },
      { say: 'Hozzáadok 12x-et: 52 egyenlő 4 meg 16x. Kivonok 4-et: 48 egyenlő 16x. Osztok 16-tal: x egyenlő 3.', show: [lev('52', '4 + 16x', '− 4'), lev('48', '16x', ': 16'), lev('3', 'x')] },
      { say: 'DF 3 centi, EF 5 centi. Ellenőrzés: az ECF háromszög oldalai 4, 3 és 5. Stimmel!', show: [valasz('b) DF = <b>3 cm</b>,   EF = <b>5 cm</b>'), ELL('4² + 3² = 5² ✓')] },
      { say: 'A tipikus hiba, hogy a mérőszámokból az a) részt is igazoltnak tekinted. Egy példa nem bizonyítás! A bizonyításhoz a forgatás kell.', show: jegyzet('Egy számpélda <b>nem</b> bizonyítás: az a) részhez általános érvelés kell.') },
    ] },
    // 22
    { kicker: '7. feladat', title: 'Távolságok: 3, 4, 5', steps: [
      KARTYA('A hetedik, a legnehezebb. Az ABC szabályos háromszög belsejében lévő P pontra PA egyenlő 3, PB egyenlő 4, PC egyenlő 5 centi. a) Bizonyítsd be, hogy az APB szög 150 fok! b) Mekkora a háromszög oldala?',
        7, 3, 'Az ABC szabályos háromszög belsejében lévő P pontra PA = 3 cm, PB = 4 cm és PC = 5 cm.\na) Bizonyítsd be, hogy ∠APB = 150°!\nb) Mekkora a háromszög oldala? (Két tizedesjegyre kerekíts!)'),
      { say: 'Az ötlet: 3, 4, 5, ez derékszögű háromszöget sugall! De a három szakasz egy pontból indul. Hozd össze őket egy háromszögbe egy 60 fokos forgatással!', show: sor('blue', '💡', 'szabályos háromszög ⟶ 60°-os forgatás az A csúcs körül') },
    ] },
    // 23
    { kicker: '7. feladat', title: '7. megoldás: a) a 60°-os forgatás', steps: [
      { say: 'Forgassuk el az APB háromszöget az A körül 60 fokkal! B a C-be, P a P vesszőbe kerül. Így P vessző C egyenlő PB, vagyis 4.',
        show: [F7, cs('z', { mutat: ['l'] }), ...T.mozdul('z', 'g', ['kep'], 'az APB háromszög 60 fokkal elfordul az A körül', 'amber', 0.9), sor('amber', '1', 'B → C,   P → P′   ⟶   P′C = 4,   AP′ = 3')] },
      { say: 'Az APP vessző háromszögben AP egyenlő AP vessző, és köztük 60 fok van: szabályos. Tehát PP vessző is 3.', show: [cs('z', { mutat: ['pp'] }), sor('red', '2', 'APP′ szabályos ⟶ PP′ = 3,   ∠AP′P = 60°')] },
      { say: 'A PP vessző C háromszög oldalai 3, 4 és 5. A Pitagorasz-tétel megfordítása miatt a P vesszőnél derékszög van.', show: [cs('z', { mutat: ['sz'] }), sor('purple', '3', '3² + 4² = 5² ⟶ ∠PP′C = 90°')] },
      { say: 'Az AP vessző C szög tehát 60 meg 90, vagyis 150 fok. Ennek az eredetije az APB szög, tehát az is 150 fok.', show: valasz('a) ∠APB = ∠AP′C = 60° + 90° = <b>150°</b> ✓') },
    ] },
    // 24
    { kicker: '7. feladat', title: '7. megoldás: b) a segédháromszög', steps: [
      { say: 'Az APB háromszögben az APB szög 150 fok. Húzzunk merőlegest A-ból a PB egyenesére, a talppont T. Az APT szög 180 mínusz 150, vagyis 30 fok.',
        show: [{ ...F7, id: 'z2' }, cs('z2', { mutat: ['l', 't'] }), sor('cyan', '1', 'AT ⊥ BP,   ∠APT = 30°')] },
      { say: 'Egy 30 fokos derékszögű háromszögben a 30 fokkal szemközti befogó az átfogó fele. AP 3, tehát AT 3 ketted, vagyis 1,5.', show: sor('purple', '2', `AT = ${tort('AP', 2)} = ${tort(3, 2)}`) },
      { say: 'A PT a másik befogó. A Pitagorasz-tétellel: PT négyzet egyenlő 3 négyzet mínusz 3 ketted a négyzeten. Ez 9 mínusz 9 negyed, vagyis 27 negyed.',
        show: [lev(N('PT'), `${N(3)} − (${tort(3, 2)})<sup>2</sup>`), lev(N('PT'), tort(27, 4), '√   (PT &gt; 0)')] },
      { say: 'Gyököt vonok: PT egyenlő 3 gyök 3 per 2, körülbelül 2,60.', show: [lev('PT', tort('3√3', 2)), sor('green', '✓', 'PT ≈ 2,60')] },
    ] },
    // 25
    { kicker: '7. feladat', title: '7. megoldás: b) az oldal hossza', steps: [
      { say: 'Most nézd az ABT háromszöget! Ez is derékszögű, a befogói AT és TB. A TB a PT és a PB összege: 3 gyök 3 per 2, meg 4.',
        show: [{ ...F7, id: 'z3' }, cs('z3', { mutat: ['l', 't'] }), sor('cyan', '3', `AT = ${tort(3, 2)},   TB = 4 + ${tort('3√3', 2)}`)] },
      { say: 'A Pitagorasz-tétel: AB négyzet egyenlő 3 ketted a négyzeten, meg a TB négyzete.', show: lev(N('AB'), `(${tort(3, 2)})<sup>2</sup> + (4 + ${tort('3√3', 2)})<sup>2</sup>`, 'négyzetre emelés') },
      { say: 'Kibontom a négyzeteket: 9 negyed, meg 16, meg 12 gyök 3, meg 27 negyed. A 9 negyed meg a 27 negyed az 9, tehát AB négyzet egyenlő 25 meg 12 gyök 3.',
        show: [lev(N('AB'), `${tort(9, 4)} + 16 + 12√3 + ${tort(27, 4)}`, 'összevonás'), lev(N('AB'), '25 + 12√3', '√   (AB &gt; 0)')] },
      { say: 'Gyököt vonok: az oldal körülbelül 6,77 centi. A 12. témakörben a koszinusztétellel ez egy sor lesz.', show: [lev('AB', '√(25 + 12√3)'), valasz('b) AB ≈ <b>6,77 cm</b>'), jegyzet('Koszinusztétellel (12. témakör) egyetlen sor – de nélküle is megy!')] },
    ] },
    // 26
    { kicker: 'Vizsgatipp', title: 'Melyik transzformációt válaszd?', steps: [
      { say: 'Gyűjtsük össze, mikor mire gondolj! Legrövidebb út, amely egy egyenest érint: tengelyes tükrözés.', show: sor('blue', '1', 'legrövidebb út egyenes érintésével ⟶ <b>tengelyes tükrözés</b>') },
      { say: 'Állandó hosszúságú, állandó irányú szakasz, mint a híd: eltolás.', show: sor('green', '2', 'állandó szakasz (híd) ⟶ <b>eltolás</b>') },
      { say: 'Felezőpontok: középpontos tükrözés.', show: sor('amber', '3', 'felezőpontok, paralelogramma ⟶ <b>középpontos tükrözés</b>') },
      { say: 'Négyzet: 90 fokos, szabályos háromszög: 60 vagy 120 fokos forgatás.', show: sor('purple', '4', 'négyzet ⟶ <b>90°</b>;   szabályos háromszög ⟶ <b>60°</b> vagy <b>120°</b> forgatás') },
      { say: 'A leírásban mindig add meg a transzformációt pontosan, és sorold fel, melyik pontnak mi a képe!', show: jegyzet('Írd le: középpont vagy tengely, szög, és minden pont képe.') },
    ] },
    // 27
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, ez hét komoly feladat volt! A házi kihívás: egy ABC háromszög AB és AC oldalára kifelé megrajzoljuk az ABD és az ACE szabályos háromszöget. Bizonyítsd be, hogy CD egyenlő BE!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Az ABC háromszög AB és AC oldalára kifelé megrajzoljuk az ABD és az ACE szabályos háromszöget.\nBizonyítsd be, hogy CD = BE!' } },
      { say: 'Segítség: melyik pont a közös csúcs, és hány fokkal kell elforgatni, hogy D a B-be kerüljön?', show: jegyzet('Tipp: 60°-os forgatás a közös csúcs, A körül.') },
      { say: 'A következő téma a hasonlóság: ott már a méret is változhat. Szia!', show: eredmeny('Megvan az egybevágóság emelt szinten is! 💪') },
    ] },
  ],
};
