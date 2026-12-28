// Érettségi · 11. Síkgeometria · 11.5 Egybevágósági transzformációk, szimmetria · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) feladat ehhez az altémához 2020–2026 között csak a 2024. okt. 15. c), d) (2 + 3 pont) volt, és az már az 1.3 feladatmegoldójában
// (ahogy a 2026. okt. 9. II. állítása is) szerepel (../../../01_halmazok_logika/03_logika/feladatmegoldas) – itt csak rövid visszautalás ábrával (17. dia). Ezért mind a nyolc feladat saját,
// érettségi szintű gyakorló feladat (forrás és pont nélkül), plusz a házi kihívás. A tananyag és a 11.1–11.4 példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22. Ábrák: ../abrak115.js (GR, mozdul).
const { sor, jegyzet, eredmeny, valasz, feladat, igaz, hamis, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const T = require('../abrak115');

const { GR, U } = T;
// széles levezetés: a bal (és ha kell, a jobb) hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);
const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const KARTYA = (say, n, szint, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5, show: [telj(feladat(n, szint, GY, null, html)), telj(SZUNET().show)] });
const O = [0, 0], SK = '#5a6478';
const jel = (k, L) => L.map((e) => ({ ...e, k, r: e.r || true }));
const szab = (n, r, c = O, k = 90) => Array.from({ length: n }, (_, i) => T.polar(c, r, k + 360 * i / n));

// ---- 1. feladat: a P(−4; 1) pont képei ----
const F1 = GR('p', { bb: [-5.4, 5.8, -2.6, 5.2], P: { P: [-4, 1], a: [-4, -1], b: [4, -1], c: [2, 3], d: [1, 4] } }, [
  ...T.racs(-5, 5, -2, 4, { szamok: [[1, 0, '1'], [0, 1, '1']] }), { t: 'pont', p: 'P', nev: 'P', d: 'f', szin: 'blue' },
  ...jel('a', [{ t: 'szak', a: 'P', b: 'a', szagg: true, szin: 'amber' }, { t: 'pont', p: 'a', nev: 'P₁', d: 'l', szin: 'amber' }]),
  ...jel('b', [{ t: 'szak', a: 'P', b: 'b', szagg: true, szin: 'green' }, { t: 'pont', p: 'b', nev: 'P₂', d: 'l', szin: 'green' }]),
  ...jel('c', [{ t: 'nyil', a: 'P', b: 'c', szin: 'red' }, { t: 'pont', p: 'c', nev: 'P₃', d: 'j', szin: 'red' }]),
  ...jel('d', [{ t: 'szak', a: O, b: 'P', szagg: true, szin: 'purple' }, { t: 'szak', a: O, b: 'd', szagg: true, szin: 'purple' }, { t: 'derek', c: O, a: 'P', b: 'd', szin: 'purple' }, { t: 'pont', p: 'd', nev: 'P₄', d: 'j', szin: 'purple' }]),
], 'koordináta-rendszer a P(−4; 1) ponttal, és sorban a négy képe', 620);

// ---- 2. feladat: szabályos kilencszög ----
const K9 = szab(9, 5);
const F2 = GR('k', { bb: [-6.4, 6.4, -6.2, 6.4] }, [
  { t: 'mozgas', k: 'g', p: K9, ut: U.forgat(O, 40) }, { t: 'sokszog', p: K9, fill: 'kek', op: 0.35, szin: 'blue' }, { t: 'pont', p: O, nev: 'O', d: 'l' }, { t: 'pont', p: K9[0], nev: 'A', d: 'f' }, { t: 'pont', p: K9[1], nev: 'B', d: 'fb' },
  ...jel('sug', [{ t: 'szak', a: O, b: K9[0], szin: 'purple' }, { t: 'szak', a: O, b: K9[1], szin: 'purple' }, { t: 'szog', c: O, a: K9[0], b: K9[1], r: 70, nev: '40°', szin: 'purple' }]),
  ...jel('t', K9.map((q) => ({ t: 'szak', a: q, b: T.kozepre(O, q), ki: [0.6, 0.9], szin: 'red', w: 3, szagg: '9 8' }))),
], 'szabályos kilencszög, 40 fokkal elfordul és önmagába megy át', 540);

// ---- 6. dia: a fejtörő, óra a tükörben (8:20 ⟶ 3:40) ----
const OB = [-6.2, 0], OJ = [6.2, 0];
const mut = (c, l, fok, sz = 0.22) => [T.polar(c, 0.7, fok + 180), T.polar(c, sz * 1.6, fok + 90), T.polar(c, l, fok), T.polar(c, sz * 1.6, fok - 90)];
const szamlap = (c, szin) => [{ t: 'kor', c, r: 5, szin }, ...Array.from({ length: 12 }, (_, i) => ({ t: 'szak', a: T.polar(c, i % 3 ? 4.5 : 4.1, 30 * i), b: T.polar(c, 4.8, 30 * i), szin: SK, w: i % 3 ? 4 : 8 }))];
const ORA = GR('o', { bb: [-11.8, 11.8, -7, 6] }, [
  ...szamlap(OB, 'blue'), { t: 'sokszog', p: mut(OB, 4, -30), fill: 'kek', szin: 'blue', op: 1 }, { t: 'sokszog', p: mut(OB, 2.7, 200, 0.3), fill: 'kek', szin: 'blue', op: 1 },
  { t: 'tx', p: [-6.2, -6.2], s: 'a tükörben: 8:20', szin: 'blue', m: 36 },
  { t: 'szak', a: [0, -5.6], b: [0, 5.6], szin: 'red', w: 6 },
  { t: 'mozgas', k: 'g', p: mut(OB, 4, -30), ut: U.tukor([0, 0], [0, 1]) }, { t: 'mozgas', k: 'g', p: mut(OB, 2.7, 200, 0.3), ut: U.tukor([0, 0], [0, 1]) },
  ...jel('lap', szamlap(OJ, 'amber')),
  ...jel('kep', [{ t: 'sokszog', p: mut(OJ, 4, 210), fill: 'sarga', szin: 'amber', op: 1 }, { t: 'sokszog', p: mut(OJ, 2.7, -20, 0.3), fill: 'sarga', szin: 'amber', op: 1 }]),
  ...jel('ido', [{ t: 'tx', p: [6.2, -6.2], s: 'valójában: 3:40', szin: 'amber', m: 36 }]),
], 'óra a tükörben és a valódi óra, köztük a tükör síkja mint tengely', 700);

// ---- 3. feladat: tó (OA = 60, OB = 45, AB = 68 m; 1 egység = 10 m) ----
const TETA = Math.acos((36 + 20.25 - 46.24) / 54) * 180 / Math.PI;
const PT = { O, A: T.polar(O, 6, 90 + TETA / 2 + 4), B: T.polar(O, 4.5, 90 - TETA / 2 + 4) }; PT.C = T.kozepre(O, PT.A); PT.D = T.kozepre(O, PT.B);
const TK = T.kozep(PT.A, PT.B), TF = Math.atan2(PT.B[1] - PT.A[1], PT.B[0] - PT.A[0]);
const TO = Array.from({ length: 40 }, (_, i) => { const a = i * Math.PI / 20, x = 3.05 * Math.cos(a), y = 1.0 * Math.sin(a); return [TK[0] + x * Math.cos(TF) - y * Math.sin(TF), TK[1] + 0.35 + x * Math.sin(TF) + y * Math.cos(TF)]; });
const F3 = GR('t', { bb: [-5.6, 5.6, -5.6, 5.8], P: PT }, [
  { t: 'sokszog', p: TO, fill: '#bfe6f2', op: 1, szin: 'cyan' }, { t: 'szak', a: 'A', b: 'B', szin: 'red', szagg: true },
  { t: 'mozgas', k: 'g', p: ['A', 'B', 'O'], ut: U.kozep(O) },
  { t: 'szak', a: 'A', b: 'O' }, { t: 'szak', a: 'B', b: 'O' },
  ...jel('cd', [{ t: 'szak', a: 'O', b: 'C' }, { t: 'szak', a: 'O', b: 'D' }, { t: 'vonas', a: 'A', b: 'O' }, { t: 'vonas', a: 'O', b: 'C' }, { t: 'vonas', a: 'B', b: 'O', n: 2 }, { t: 'vonas', a: 'O', b: 'D', n: 2 }, { t: 'pont', p: 'C', nev: 'C', d: 'lj' }, { t: 'pont', p: 'D', nev: 'D', d: 'lb' }]),
  ...jel('szog', [{ t: 'szog', c: 'O', a: 'A', b: 'B', r: 42, szin: 'amber' }, { t: 'szog', c: 'O', a: 'C', b: 'D', r: 42, szin: 'amber' }]),
  ...jel('kep', [{ t: 'szak', a: 'C', b: 'D', szin: 'red', w: 7 }, { t: 'tx', p: T.kozep(PT.C, PT.D), s: '68 m', d: [0, 32], szin: 'red' }]),
  { t: 'pont', p: 'O', nev: 'O', d: 'j' }, { t: 'pont', p: 'A', nev: 'A', d: 'fb' }, { t: 'pont', p: 'B', nev: 'B', d: 'fj' },
], 'tó két partján az A és a B pont, az O ponton át meghosszabbított szakaszok', 560);

// ---- 4. feladat: háromszög tükrözése a BC felezőpontjára ----
const F4 = GR('h', { bb: [-0.9, 7.4, -0.9, 5.4], P: { A: [1, 1], B: [5, 1], C: [2, 4], F: [3.5, 2.5], 'A′': [6, 4], T: [2, 1] } }, [
  ...T.racs(0, 6, 0, 4, { szamok: [[1, 0, '1'], [0, 1, '1']] }),
  { t: 'mozgas', k: 'g', p: ['A', 'B', 'C'], ut: U.kozep([3.5, 2.5]) },
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', szin: 'blue' }, { t: 'csucsok', p: ['A', 'B', 'C'], d: { A: 'lb', B: 'lj', C: 'f' } },
  ...jel('f', [{ t: 'pont', p: 'F', nev: 'F', d: 'fj', szin: 'red' }, { t: 'vonas', a: 'B', b: 'F', szin: 'red' }, { t: 'vonas', a: 'F', b: 'C', szin: 'red' }]),
  ...jel('kep', [{ t: 'sokszog', p: ['A′', 'C', 'B'], fill: 'sarga', op: 0.5, szin: 'amber' }, { t: 'pont', p: 'A′', nev: 'A′', d: 'f', szin: 'amber' }]),
  ...jel('m', [{ t: 'szak', a: 'C', b: 'T', szagg: true, szin: 'purple' }, { t: 'derek', c: 'T', a: 'C', b: 'B', szin: 'purple' }, { t: 'tx', p: [2, 2.5], s: '3', d: [18, 0], szin: 'purple' }, { t: 'tx', p: [3.6, 1], s: '4', d: [0, -20], szin: 'purple' }]),
], 'az ABC háromszög a koordináta-rendszerben, a BC felezőpontja körül fél fordulatot tesz', 600);

// ---- 5. feladat: biliárd ----
const F5 = GR('b', { bb: [-0.9, 11.6, -3.2, 5.6], P: { A: [1, 4], B: [10, 2], 'B′': [10, -2], P: [7, 0], G: [1, -2] } }, [
  { t: 'sokszog', p: [[0, 0], [11, 0], [11, 5], [0, 5]], fill: 'zold', op: 0.45, szin: 'green' }, { t: 'nyil', a: [0, 0], b: [11.5, 0], szin: SK, w: 4 }, { t: 'nyil', a: [0, 0], b: [0, 5.5], szin: SK, w: 4 },
  { t: 'pont', p: 'A', nev: 'A(1; 4)', d: 'j', dd: 66 }, { t: 'pont', p: 'B', nev: 'B(10; 2)', d: 'f', szin: 'red' },
  { t: 'mozgas', k: 'g', p: ['B', [10.45, 2.45], [9.55, 2.45]], ut: U.tukor([0, 0], [1, 0]) },
  ...jel('b', [{ t: 'szak', a: 'B', b: 'B′', szagg: true, szin: 'purple' }, { t: 'pont', p: 'B′', nev: 'B′(10; −2)', d: 'l', szin: 'purple' }]),
  ...jel('e', [{ t: 'szak', a: 'A', b: 'B′', szagg: true, szin: 'purple' }]),
  ...jel('p', [{ t: 'pont', p: 'P', nev: 'P(7; 0)', d: 'lb', dd: 48, szin: 'red', pr: 11 }, { t: 'szak', a: 'A', b: 'P', szin: 'red', w: 6 }]), ...jel('p2', [{ t: 'szak', a: 'P', b: 'B', szin: 'red', w: 6 }]),
  ...jel('h', [{ t: 'szak', a: 'A', b: 'G', szagg: true, szin: 'cyan' }, { t: 'szak', a: 'G', b: 'B′', szagg: true, szin: 'cyan' }, { t: 'derek', c: 'G', a: 'A', b: 'B′', szin: 'cyan' }, { t: 'tx', p: [1, -1], s: '6', d: [-20, 0], szin: 'cyan' }, { t: 'tx', p: [4.5, -2], s: '9', d: [0, 26], szin: 'cyan' }]),
], 'biliárdasztal, az A golyó a falról visszapattanva jut B-be; B tükörképe az asztalon kívül', 660);

// ---- 6. feladat: egyenlő szárú háromszög, C = 40°, CAD = 25° ----
const sn = (f) => Math.sin(f * Math.PI / 180), cc = 10 * sn(25) / sn(115);
const P6 = { C: O, A: T.polar(O, 10, 250), B: T.polar(O, 10, 290), E: T.polar(O, cc, 250), D: T.polar(O, cc, 290) }; P6.M = T.metsz(P6.A, P6.D, P6.B, P6.E);
const F6 = GR('e', { bb: [-5.6, 5.6, -10.8, 1.2], P: P6 }, [
  { t: 'mozgas', k: 'g', p: ['A', 'D', 'C'], ut: U.tukor([0, 0], [0, 1]) },
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.25, szin: 'blue' }, { t: 'szak', a: 'A', b: 'D', szin: 'red' }, { t: 'szak', a: 'B', b: 'E', szin: 'purple' },
  ...jel('adc', [{ t: 'sokszog', p: ['A', 'D', 'C'], fill: 'piros', op: 0.5, szin: 'red' }]),
  ...jel('v', [{ t: 'vonas', a: 'C', b: 'E' }, { t: 'vonas', a: 'C', b: 'D' }]),
  ...jel('c', [{ t: 'szog', c: 'C', a: 'A', b: 'B', r: 60, nev: '40°', szin: 'amber' }]),
  ...jel('sz', [{ t: 'szog', c: 'A', a: 'D', b: 'C', r: 84, nev: '25°', ld: 28, szin: 'green', m: 30 }, { t: 'szog', c: 'B', a: 'E', b: 'C', r: 84, nev: '25°', ld: 28, szin: 'green', m: 30 }]),
  ...jel('m', [{ t: 'szog', c: 'A', a: 'B', b: 'D', r: 54, nev: '45°', szin: 'cyan', m: 30 }, { t: 'szog', c: 'B', a: 'A', b: 'E', r: 54, nev: '45°', szin: 'cyan', m: 30 }, { t: 'derek', c: 'M', a: 'A', b: 'B', szin: 'red' }]),
  { t: 'pont', p: 'M', nev: 'M', d: 'f' }, { t: 'csucsok', p: ['A', 'B', 'C', 'D', 'E'], d: { A: 'lb', B: 'lj', C: 'f', D: 'j', E: 'b' } },
], 'egyenlő szárú háromszög, az A-ból és a B-ből a szemközti szár egy-egy pontjába húzott szakasszal', 560);

// ---- 7. feladat: igaz–hamis ----
const ho = (x, y, L) => L.map(([a, b]) => [x + a, y + b]);
const F7 = GR('i', { bb: [0, 12, 0, 10.6] }, [
  ...jel('a', [{ t: 'sokszog', p: ho(3, 8, [[-2, -1.2], [2, -1.2], [2, 1.2], [-2, 1.2]]), fill: 'kek', szin: 'blue' }, { t: 'szak', a: [0.4, 8], b: [5.6, 8], szagg: true, szin: 'red' }, { t: 'szak', a: [3, 6.1], b: [3, 9.9], szagg: true, szin: 'red' }, { t: 'derek', c: [3, 8], a: [5, 8], b: [3, 9], szin: 'red' }]),
  ...jel('b', [{ t: 'sokszog', p: szab(3, 1.9, [9, 7.6]), fill: 'sarga', szin: 'amber' }, ...[90, 210, 330].map((f) => ({ t: 'szak', a: T.polar([9, 7.6], 2.3, f), b: T.polar([9, 7.6], 1.6, f + 180), szagg: true, szin: 'red' }))]),
  ...jel('c', [{ t: 'sokszog', p: [[0.5, 3.2], [2.9, 3.2], [0.5, 5]], fill: 'zold', szin: 'green' }, { t: 'sokszog', p: [[5.5, 1], [5.5, 3.4], [3.7, 1]], fill: 'zold', szin: 'green' }, { t: 'derek', c: [0.5, 3.2], a: [2.9, 3.2], b: [0.5, 5], m: 18 }, { t: 'derek', c: [5.5, 1], a: [5.5, 3.4], b: [3.7, 1], m: 18 },
    { t: 'vonas', a: [2.9, 3.2], b: [0.5, 5] }, { t: 'vonas', a: [5.5, 3.4], b: [3.7, 1] }, { t: 'vonas', a: [0.5, 3.2], b: [2.9, 3.2], n: 2 }, { t: 'vonas', a: [5.5, 1], b: [5.5, 3.4], n: 2 }]),
  ...jel('d', [{ t: 'sokszog', p: [[6.9, 3.4], [11.7, 3.4], [6.9, 5]], fill: 'lila', szin: 'purple' }, { t: 'sokszog', p: [[6.9, 0.7], [10.1, 0.7], [6.9, 3.1]], fill: 'piros', szin: 'red' },
    { t: 'tx', p: [9.3, 3.4], s: '6', d: [0, 18], m: 28 }, { t: 'tx', p: [6.9, 4.2], s: '2', d: [-14, 0], m: 28 }, { t: 'tx', p: [8.5, 0.7], s: '4', d: [0, 18], m: 28 }, { t: 'tx', p: [6.9, 1.9], s: '3', d: [-14, 0], m: 28 }]),
], 'négy kis ábra, állításonként egy', 560);

// ---- 17. dia: 2024. okt. 15. c), d) – visszautalás ----
const REF = GR('r', { bb: [0, 13, -0.6, 5.2] }, [
  { t: 'sokszog', p: [[0.6, 0.6], [6, 0.6], [4.8, 4], [1.8, 4]], fill: 'kek', szin: 'blue' }, ...jel('a', [{ t: 'szak', a: [3.3, 0], b: [3.3, 4.8], szagg: true, szin: 'red' }]),
  ...jel('p', [{ t: 'sokszog', p: [[7, 0.8], [11, 0.8], [12.5, 3.8], [8.5, 3.8]], fill: 'zold', szin: 'green' }]), { t: 'mozgas', k: 'g', p: [[7, 0.8], [11, 0.8], [12.5, 3.8], [8.5, 3.8]], ut: U.kozep([9.75, 2.3]) },
  ...jel('o', [{ t: 'pont', p: [9.75, 2.3], nev: 'O', d: 'f', szin: 'red' }]),
], 'húrtrapéz a tengelyével és paralelogramma a középpontjával', 660);

// ---- 8. feladat: papírhajtás (B az origó) ----
const F8 = GR('l', { bb: [-1.4, 11.6, -1.7, 9.4], P: { B: O, C: [10, 0], A: [0, 8], D: [10, 8], 'D′': [6, 0], E: [10, 3] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: '#fff8e4', op: 1, szin: 'ink' },
  { t: 'szak', a: 'A', b: 'E', szin: 'red', szagg: true }, { t: 'mozgas', k: 'g', p: ['A', 'D', 'E'], ut: U.tukor([0, 8], [10, 3]) },
  ...jel('kep', [{ t: 'sokszog', p: ['A', 'D′', 'E'], fill: 'sarga', op: 0.7, szin: 'amber' }, { t: 'pont', p: 'D′', nev: 'D′', d: 'l', szin: 'amber' }, { t: 'derek', c: 'D′', a: 'A', b: 'E', szin: 'amber' }]),
  ...jel('b', [{ t: 'tx', p: [3, 4], s: '10', d: [-24, 18], szin: 'amber' }, { t: 'derek', c: 'B', a: 'A', b: 'C' }, { t: 'tx', p: [3, 0], s: '6', d: [0, 28], szin: 'blue' }]),
  ...jel('c', [{ t: 'tx', p: [8, 0], s: '4', d: [0, 28], szin: 'blue' }, { t: 'derek', c: 'C', a: 'B', b: 'D' }, { t: 'tx', p: [8, 1.5], s: 'x', d: [-10, -24], szin: 'amber' }, { t: 'tx', p: [10, 1.5], s: '8 − x', d: [54, 0], szin: 'blue' }, { t: 'tx', p: [10, 5.5], s: 'x', d: [24, 0], szin: 'amber' }]),
  { t: 'tx', p: [0, 4], s: '8', d: [-24, 0] }, { t: 'tx', p: [5, 8], s: '10', d: [0, -24] },
  { t: 'csucsok', p: ['A', 'B', 'C', 'D', 'E'], d: { A: 'fb', B: 'lb', C: 'lj', D: 'fj', E: 'j' } },
], 'téglalap alakú papír, a D sarok az AE hajtásvonal mentén a BC oldalra fordul', 600);

module.exports = {
  id: 'erettsegi_11_5_egybevagosag_feladatmegoldas',
  course: 'Érettségi · 11. Síkgeometria',
  lesson: 'Egybevágóság, szimmetria – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban tükröztünk, eltoltunk és forgattunk. Most nyolc feladaton megmutatom, mire jó mindez.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! A borbélynál ülsz, és a tükörben egy faliórát látsz, amin nincsenek számok, csak vonások. A tükörben 8 óra 20-at mutat. Mennyi az idő valójában?',
      show: [{ t: 'emoji', e: '🪞', at: 0.15 }, { t: 'iras', text: 'a tükörben 8:20 ⟶ valójában?', at: 0.5 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ a második feladat után megkapod. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesznek koordináták és egy kilencszög, megmérünk egy tavat a partjáról, biliárdozunk, bizonyítunk, és a végén papírt hajtogatunk.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Koordináták, kilencszög', szo: 'kilencszög' }, { html: 'Tó és biliárd', szo: 'biliárdozunk' },
        { html: 'Egybevágó háromszögek', szo: 'bizonyítunk' }, { html: 'Papírhajtás', szo: 'papírt' }] } },
    { say: 'Papírt, ceruzát, vonalzót elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 11. Síkgeometria · 11.5', title: 'Egybevágóság, szimmetria – feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Egy pont négy képe', steps: [
      KARTYA('Bemelegítésnek egy gyakorló feladat. Adott a P mínusz 4; 1 pont. Add meg a képét, ha a) az x tengelyre tükrözzük; b) az origóra tükrözzük; c) eltoljuk a 6; 2 vektorral; d) az origó körül mínusz 90 fokkal elforgatjuk!',
        1, 1, 'Adott a P(−4; 1) pont. Add meg a képének koordinátáit, ha\na) az x tengelyre tükrözzük (P₁);      b) az origóra tükrözzük (P₂);\nc) eltoljuk a v(6; 2) vektorral (P₃);      d) az origó körül −90°-kal elforgatjuk (P₄)!'),
      { say: 'Az ötlet: vázolj egy koordináta-rendszert, és mindegyiknél előbb tippeld meg, melyik síknegyedbe kerül a pont!', show: sor('blue', '💡', 'vázlat először: melyik síknegyedbe kerül a kép?') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: négy rövid szabály', steps: [
      { say: 'Az x tengelyre tükrözve az x marad, az y vált előjelet: mínusz 4; mínusz 1.', show: [F1, cs('p', { mutat: ['a'] }), sor('amber', 'a', 'P₁(<b>−4; −1</b>)')] },
      { say: 'Az origóra tükrözve mindkettő előjelet vált: 4; mínusz 1.', show: [cs('p', { mutat: ['b'] }), sor('green', 'b', 'P₂(<b>4; −1</b>)')] },
      { say: 'Az eltolásnál összeadunk: mínusz 4 meg 6 az 2, 1 meg 2 az 3.', show: [cs('p', { mutat: ['c'] }), sor('red', 'c', 'P₃(−4 + 6; 1 + 2) = (<b>2; 3</b>)')] },
      { say: 'A mínusz 90 fok az óramutató iránya. A szabály: y; mínusz x. Tehát 1; és mínusz mínusz 4, vagyis 4.', show: [cs('p', { mutat: ['d'] }), sor('purple', 'd', '(y; −x) = (1; −(−4)) = P₄(<b>1; 4</b>)')] },
      { say: 'Ellenőrzés a forgatásra: a P és a P 4 ugyanolyan messze van az origótól, 16 plusz 1 és 1 plusz 16. A tipikus hiba a mínusz 1; mínusz 4: az a plusz 90 fokos forgatás.',
        show: [ELL(`OP² = 16 + 1 = 17,   OP₄² = 1 + 16 = 17 ✓`), jegyzet('(−1; −4)? Az a +90°! A −90° az óramutató iránya.')] },
    ] },
    // 4
    { kicker: '2. feladat', title: 'A szabályos kilencszög', steps: [
      KARTYA('A második feladat a szabályos kilencszögről szól. a) Legalább hány fokkal kell elforgatni a középpontja körül, hogy önmagába menjen át? b) Hány szimmetriatengelye van? c) Középpontosan szimmetrikus-e?',
        2, 1, 'Tekintsünk egy szabályos kilencszöget!\na) Legalább hány fokkal kell elforgatni a középpontja körül, hogy önmagába menjen át?\nb) Hány szimmetriatengelye van?\nc) Középpontosan szimmetrikus-e? Válaszodat indokold!'),
      { say: 'Az ötlet: a szomszédos csúcsokhoz húzott sugarak egyenlő szögeket zárnak be. A c) részben gondolj arra, hogy a középpontos tükrözés 180 fokos forgatás!',
        show: sor('blue', '💡', 'a) 9 egyenlő középponti szög      c) középpontos tükrözés = 180°-os forgatás') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: forgatás és tengelyek', steps: [
      { say: 'A 360 fokot kilenc egyenlő részre osztjuk: egy középponti szög 40 fok.', show: [F2, cs('k', { mutat: ['sug'] }), sor('purple', '1', '360° : 9 = <b>40°</b>')] },
      { say: 'Ha 40 fokkal elforgatjuk, minden csúcs a szomszédja helyére kerül, és a sokszög önmagába megy át. Kisebb szög nem jó.',
        show: [...T.mozdul('k', 'g', null, 'a kilencszög 40 fokkal elfordul: az A csúcs a B helyére kerül'), valasz('a) legalább <b>40°</b>')] },
      { say: 'Szimmetriatengelyből annyi van, ahány csúcs. Páratlan oldalszámnál minden tengely egy csúcsot köt össze a szemközti oldal felezőpontjával. Ez kilenc tengely.',
        show: [cs('k', { mutat: ['t'] }), valasz('b) <b>9</b> tengely')] },
      { say: 'A középpontos szimmetriához a 180 foknak a 40 fok többszörösének kellene lennie. De 180 osztva 40-nel 4,5, nem egész. Tehát nem szimmetrikus középpontosan.',
        show: valasz('c) <b>nem</b>, mert 180° : 40° = 4,5 nem egész') },
      { say: 'Az ábrán is látszik: az A csúccsal szemben nem csúcs van, hanem egy oldal felezőpontja. A tipikus hiba, hogy a kilenc tengely miatt középpontosan is szimmetrikusnak gondolod.',
        show: jegyzet('Sok tengely ≠ középpontos szimmetria: páratlan n-nél nincs középpont!') },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: óra a tükörben', steps: [
      { say: 'És itt a videó eleji kérdés! A tükörben 8 óra 20-at látsz. A tükör egy függőleges tengelyre tükröz.',
        show: [ORA, sor('blue', '1', 'a tükörkép: 8:20')] },
      { say: 'Tükrözzük vissza a mutatókat! A nagymutató a 4-esről a 8-asra kerül, ez 40 perc.',
        show: [cs('o', { mutat: ['lap'] }), ...T.mozdul('o', 'g', ['kep'], 'a két mutató átfordul a tükör síkján', 'amber', 0.6), sor('purple', '2', 'nagymutató: 4-es ⟶ 8-as, vagyis <b>40 perc</b>')] },
      { say: 'A kismutató a 8 és a 9 közül a 3 és a 4 közé kerül. Tehát valójában 3 óra 40 perc van.', show: [cs('o', { mutat: ['ido'] }), valasz('valójában <b>3:40</b> van')] },
      { say: 'És egy gyors trükk: a látott és a valódi idő összege mindig 12 óra. 8 óra 20 meg 3 óra 40 az éppen 12.', show: sor('green', '✓', 'gyorsan: 12:00 − 8:20 = 3:40') },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Milyen széles a tó?', steps: [
      KARTYA('A harmadik feladat. Egy tó két partján van az A és a B pont, közvetlenül nem tudjuk megmérni a távolságukat. Kitűzünk a parton egy O pontot. Az AO szakaszt meghosszabbítjuk ugyanannyival, így kapjuk a C pontot, a BO szakaszt is ugyanannyival, így kapjuk a D pontot. A CD távolság 68 méter. Mekkora az AB távolság? Indokold!',
        3, 2, 'Egy tó két partján van az A és a B pont. A parton kitűzünk egy O pontot. Az AO szakaszt O-n túl meghosszabbítjuk önmagával (C), a BO szakaszt szintén (D). A CD távolságot megmérjük: 68 m.\na) Milyen messze van egymástól A és B? Válaszodat indokold!\nb) Milyen helyzetű egymáshoz képest az AB és a CD egyenes?'),
      { say: 'Az ötlet: keress két egybevágó háromszöget! Vagy vedd észre, hogy az O pont mindkét szakasz felezőpontja.', show: sor('blue', '💡', 'két egybevágó háromszög, vagy: O <b>felezi</b> az AC és a BD szakaszt') },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: két egybevágó háromszög', steps: [
      { say: 'Rajzold le! AO egyenlő OC, és BO egyenlő OD, hiszen így tűztük ki a pontokat.', show: [F3, cs('t', { mutat: ['cd'] }), sor('blue', '1', 'AO = OC,   BO = OD')] },
      { say: 'Az O-nál lévő két szög csúcsszög, tehát egyenlő.', show: [cs('t', { mutat: ['szog'] }), sor('amber', '2', '∠AOB = ∠COD   (csúcsszögek)')] },
      { say: 'Két oldal és a közbezárt szög egyenlő: a két háromszög egybevágó. Ezért AB egyenlő CD, vagyis 68 méter.',
        show: [cs('t', { mutat: ['kep'] }), sor('purple', '3', 'két oldal + közbezárt szög ⟶ ABO ≅ CDO'), valasz('a) AB = CD = <b>68 m</b>')] },
      { say: 'Ugyanez transzformációval: az O-ra való középpontos tükrözés A-t C-be, B-t D-be viszi. Ezért nemcsak egyenlők, hanem párhuzamosak is.',
        show: [...T.mozdul('t', 'g', null, 'az ABO háromszög fél fordulattal a CDO helyére kerül'), valasz('b) AB ∥ CD   (középpontos tükrözés O-ra)')] },
      { say: 'A tipikus hiba: csak annyit írsz, hogy látszik az ábráról. Az indoklásban nevezd meg a három egyenlő adatot és az alapesetet!', show: jegyzet('Indoklás = három egyenlő adat + az alapeset neve.') },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Tükrözés az oldal felezőpontjára', steps: [
      KARTYA('A negyedik feladat. Egy háromszög csúcsai: A 1; 1, B 5; 1, C 2; 4. A háromszöget tükrözzük a BC oldal F felezőpontjára. a) Add meg A képének koordinátáit! b) Milyen négyszög az ABA vessző C, és mekkora a területe?',
        4, 2, 'Egy háromszög csúcsai: A(1; 1), B(5; 1), C(2; 4). A háromszöget tükrözzük a BC oldal F felezőpontjára.\na) Add meg az A pont A′ képének koordinátáit!\nb) Milyen négyszög az ABA′C? Válaszodat indokold, és számítsd ki a területét!'),
      { say: 'Az ötlet: F-re tükrözve B és C helyet cserél. Elég tehát az A képét kiszámolni.', show: sor('blue', '💡', 'F-re tükrözve <b>B ⇄ C</b>, csak A képe új pont') },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: paralelogramma', steps: [
      { say: 'Az F felezőpont a két végpont átlaga: 5 meg 2 per 2 az 3,5, és 1 meg 4 per 2 az 2,5.', show: [F4, cs('h', { mutat: ['f'] }), sor('red', '1', `F = (${tort('5 + 2', 2)}; ${tort('1 + 4', 2)}) = (3,5; 2,5)`)] },
      { say: 'Az A képe: kétszer 3,5 mínusz 1 az 6, kétszer 2,5 mínusz 1 az 4. A háromszög fél fordulatot tesz az F körül.',
        show: [...T.mozdul('h', 'g', ['kep'], 'a háromszög fél fordulatot tesz az F körül'), sor('amber', '2', 'A′ = (2 · 3,5 − 1; 2 · 2,5 − 1) = <b>(6; 4)</b>')] },
      { say: 'A középpontos tükrözés minden szakaszt vele párhuzamos szakaszba visz. Ezért AB párhuzamos A vessző C-vel, és AC párhuzamos A vessző B-vel: a négyszög paralelogramma.',
        show: sor('green', '3', 'AB ∥ A′C,   AC ∥ A′B   ⟶   <b>paralelogramma</b>') },
      { say: 'A területe két egybevágó háromszög. Egy háromszög alapja 4, magassága 3, a területe 4-szer 3 per 2, vagyis 6. A paralelogrammáé ennek a kétszerese, 12 területegység.',
        show: [cs('h', { mutat: ['m'] }), lev('T', `2 · ${tort('4 · 3', 2)}`), lev('T', '12'), valasz('a) A′<b>(6; 4)</b>      b) paralelogramma, T = <b>12</b>')] },
      { say: 'Rombusz nem lehet, mert AB 4, AC pedig gyök 10. A tipikus hiba, hogy az ábra alapján többet mondasz, mint ami igaz.', show: jegyzet('AB = 4, AC = √10 ≈ 3,16: nem rombusz, „csak” paralelogramma.') },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Biliárd: egy falat érintve', steps: [
      KARTYA('Az ötödik feladat. Egy biliárdasztal alsó fala az x tengely. Az A 1; 4 pontból kell ellökni a golyót úgy, hogy egyszer visszapattanjon az alsó falról, és eltalálja a B 10; 2 pontban lévő golyót. a) Az alsó fal melyik pontját célozd meg? b) Milyen hosszú a golyó útja? Két tizedesjegyre kerekíts!',
        5, 2, 'Egy biliárdasztal alsó fala az x tengely. Az A(1; 4) pontban lévő golyót úgy kell meglökni, hogy az alsó falról egyszer visszapattanva eltalálja a B(10; 2) pontban lévő golyót.\na) Az alsó fal melyik P pontját kell megcélozni?\nb) Milyen hosszú a golyó útja? (Két tizedesjegyre kerekíts!)'),
      { say: 'Az ötlet ugyanaz, mint a folyónál: tükrözd a célt a falra, és célozd meg a tükörképet!', show: sor('blue', '💡', 'tükrözd <b>B</b>-t a falra, és célozd meg a tükörképét!') },
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: célozd meg a tükörképet!', steps: [
      { say: 'B tükörképe az x tengelyre: 10; mínusz 2.', show: [F5, ...T.mozdul('b', 'g', ['b'], 'a B jelölése átfordul az asztal alsó falán', 'purple'), sor('purple', '1', 'B′(10; −2)')] },
      { say: 'Az A-t és a B vesszőt összekötő egyenes 9 egység alatt 6-ot süllyed. Egységenként kétharmadot.', show: [cs('b', { mutat: ['e'] }), sor('blue', '2', `9 egységen 6-ot süllyed ⟶ meredekség: −${tort(2, 3)}`)] },
      { say: 'Az A pont 4 magasan van. Legyen x, hogy mennyit kell jobbra menni, amíg az egyenes eléri a falat: x-szer kétharmad egyenlő 4. Szorzok 3-mal: 2x egyenlő 12. Osztok 2-vel: x egyenlő 6. Az 1-ről tehát a 7-re jutunk: P a 7; 0.',
        show: [cs('b', { mutat: ['p', 'p2'] }), lev(`x · ${tort(2, 3)}`, '4', '· 3'), lev('2x', '12', ': 2'), lev('x', '6', 'P: 1 + 6 = 7')] },
      { say: 'Az út hossza AB vessző, mert PB egyenlő PB vessző. Pitagorasz-tétellel: AB vessző négyzete egyenlő 9 négyzet plusz 6 négyzet, vagyis 81 meg 36, az 117. Gyököt vonunk: körülbelül 10,82.',
        show: [cs('b', { mutat: ['h'] }), lev('AB′²', `${N(9)} + ${N(6)}`, null, { uj: true }), lev('AB′²', '117', '√'), lev('AB′', '10,82', null, { jel: '≈' }), valasz('a) <b>P(7; 0)</b>      b) kb. <b>10,82</b>')] },
      { say: 'Ellenőrzés: AP az 52 gyöke, PB a 13 gyöke, az összegük 7,21 meg 3,61, vagyis 10,82. Stimmel!', show: ELL('AP + PB = √52 + √13<br>≈ 7,21 + 3,61 = 10,82 ✓') },
    ] },
    // 13
    { kicker: '6. feladat', title: 'Két egyenlő szakasz', steps: [
      KARTYA('A hatodik feladat. Az ABC háromszögben AC egyenlő BC. A BC száron a D, az AC száron az E pontot úgy vesszük fel, hogy CD egyenlő CE. a) Igazold, hogy AD egyenlő BE! b) Az AD és a BE metszéspontja M. A C-nél lévő szög 40, a CAD szög 25 fok. Mekkora az AMB szög?',
        6, 3, 'Az ABC háromszögben AC = BC. A BC szár D és az AC szár E pontjára CD = CE.\na) Igazold, hogy AD = BE!\nb) Az AD és a BE szakasz metszéspontja M. Mekkora az AMB szög, ha ∠ACB = 40° és ∠CAD = 25°?'),
      { say: 'Az ötlet: melyik két háromszögnek oldala az AD és a BE? Az ADC és a BEC háromszögnek. Ezeket hasonlítsd össze!', show: sor('blue', '💡', 'AD az <b>ADC</b>, BE a <b>BEC</b> háromszög oldala') },
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: egybevágó háromszögek', steps: [
      { say: 'Az a) rész. AC egyenlő BC, mert egyenlő szárú. CD egyenlő CE, ezt megadták. A C-nél lévő szög pedig közös.',
        show: [F6, cs('e', { mutat: ['v', 'c'] }), sor('blue', '1', 'AC = BC,   CD = CE,   a C-nél lévő szög közös')] },
      { say: 'Két oldal és a közbezárt szög: az ADC és a BEC háromszög egybevágó. Az egyik a másik tükörképe a szimmetriatengelyre. Tehát AD egyenlő BE.',
        show: [cs('e', { mutat: ['adc'] }), ...T.mozdul('e', 'g', null, 'az ADC háromszög a tengelyen átfordulva a BEC helyére kerül', 'purple', 1), sor('purple', '2', 'ADC ≅ BEC   ⟶   <b>AD = BE</b> ✓')] },
      { say: 'A b) részben az egybevágóság miatt a CBE szög is 25 fok.', show: [cs('e', { rejt: ['adc'], mutat: ['sz'] }), sor('green', '3', '∠CBE = ∠CAD = 25°')] },
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: az AMB szög', steps: [
      { say: 'Az ABC háromszög alapján fekvő két szög egyenlő, legyen mindkettő béta. Kétszer béta plusz 40 egyenlő 180. Kivonunk 40-et, és osztunk 2-vel: béta egyenlő 70 fok.',
        show: [F6, cs('e', { mutat: ['v', 'c', 'sz'] }), lev('2β + 40°', '180°', '− 40°'), lev('2β', '140°', ': 2'), lev('β', '70°')] },
      { say: 'Ebből levonjuk a 25 fokot: az AMB háromszögben az A-nál és a B-nél is 45 fok van.', show: [cs('e', { mutat: ['m'] }), sor('cyan', '•', '∠MAB = ∠MBA = 70° − 25° = 45°')] },
      { say: 'A harmadik szöget is a szögösszegből kapjuk: az AMB szög plusz kétszer 45, vagyis plusz 90 egyenlő 180. Kivonunk 90-et: az AMB szög 90 fok. A csapda: ne az ábráról olvasd le, a derékszöget is számolni kell!',
        show: [lev('∠AMB + 90°', '180°', '− 90°', { uj: true }), lev('∠AMB', '90°'), valasz('b) ∠AMB = <b>90°</b>')] },
    ] },
    // 16
    { kicker: '7. feladat', title: 'Igaz vagy hamis?', steps: [
      KARTYA('A hetedik feladat négy állítás. Döntsd el, melyik igaz és melyik hamis, és indokold is! Egy: ha egy négyszögnek két szimmetriatengelye van, akkor középpontosan is szimmetrikus. Kettő: minden egyenlő szárú háromszögnek pontosan egy szimmetriatengelye van. Három: ha két derékszögű háromszög átfogója és egyik befogója egyenlő, akkor egybevágók. Négy: ha két háromszög területe egyenlő, akkor egybevágók.',
        7, 2, 'Igaz vagy hamis? Válaszodat indokold!\nI. Ha egy négyszögnek két szimmetriatengelye van, akkor középpontosan is szimmetrikus.\nII. Minden egyenlő szárú háromszögnek pontosan egy szimmetriatengelye van.\nIII. Ha két derékszögű háromszög átfogója és egyik befogója egyenlő, akkor egybevágók.\nIV. Ha két háromszög területe egyenlő, akkor egybevágók.'),
      { say: 'Az ötlet: próbálj ellenpéldát keresni! Egyetlen ellenpélda elég ahhoz, hogy egy állítás hamis legyen.', show: sor('blue', '💡', 'keress ellenpéldát: egyetlenegy is elég!') },
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: ellenpélda vagy indoklás', steps: [
      { say: 'Az első: két tengelye a téglalapnak és a rombusznak van, a négyzetnek még több is. Mindegyik paralelogramma, tehát középpontosan szimmetrikus. Ez igaz.',
        show: [F7, cs('i', { mutat: ['a'] }), igaz('<b>I.</b> téglalap, rombusz, négyzet: mind paralelogramma')] },
      { say: 'A második: a szabályos háromszög is egyenlő szárú, és neki három tengelye van. Ez hamis.', show: [cs('i', { mutat: ['b'] }), hamis('<b>II.</b> ellenpélda: szabályos háromszög, 3 tengely')] },
      { say: 'A harmadik: két oldal egyenlő, és a derékszög a nagyobbikkal, az átfogóval szemben van. Ez a negyedik alapeset, tehát igaz.',
        show: [cs('i', { mutat: ['c'] }), igaz('<b>III.</b> két oldal + a nagyobbikkal szemközti szög (90°)')] },
      { say: 'A negyedik: egy 6-os és 2-es, meg egy 4-es és 3-as befogójú derékszögű háromszög területe is 6, mégsem egybevágók. Ez hamis.',
        show: [cs('i', { mutat: ['d'] }), hamis('<b>IV.</b> befogók 6, 2 és 4, 3: T = 6 mindkettő')] },
      { say: 'Ahol indoklást kérnek, a puszta igaz vagy hamis szó csak a pontok egy részét éri.', show: jegyzet('Hamis ⟶ ellenpélda.   Igaz ⟶ rövid indoklás vagy tétel.') },
    ] },
    // 18
    { kicker: 'Érettségin volt', title: 'Ismerős? 2024. október, 15. c), d)', steps: [
      { say: 'Az utóbbi évek legtöbbet érő szimmetriás érettségi kérdése is állítás volt: ha egy négyszög tengelyesen szimmetrikus, akkor középpontosan is az? A teljes megoldást az 1.3-as logika videóban találod, itt csak az ábrát nézzük meg.',
        show: [REF, sor('blue', '↺', '2024. okt. 15. c), d) – 5 pont, megoldva az <b>1.3</b> videóban')] },
      { say: 'A húrtrapéznak van tengelye, de középpontja nincs. Az állítás tehát hamis.', show: [cs('r', { mutat: ['a'] }), hamis('tengelyes ⟹ középpontos      ellenpélda: húrtrapéz')] },
      { say: 'A megfordítása: ha középpontosan szimmetrikus, akkor tengelyesen is. A ferde paralelogramma fél fordulattal önmagába megy, de tengelye nincs. Ez is hamis.',
        show: [cs('r', { mutat: ['p', 'o'] }), ...T.mozdul('r', 'g', null, 'a paralelogramma fél fordulattal önmagába megy át', 'amber', 1.8), hamis('középpontos ⟹ tengelyes      ellenpélda: paralelogramma')] },
    ] },
    // 19
    { kicker: '8. feladat', title: 'Papírhajtás', steps: [
      KARTYA('A nyolcadik, a legnehezebb. Egy téglalap alakú papírlap 10 centi széles és 8 centi magas. A D sarkát ráhajtjuk a BC oldalra úgy, hogy a hajtásvonal átmegy az A csúcson. A D sarok a BC oldal D vessző pontjába kerül, a hajtásvonal a CD oldalt E-ben metszi. a) Milyen messze van D vessző a B csúcstól? b) Milyen hosszú a DE szakasz? c) Milyen hosszú az AE hajtásvonal?',
        8, 3, 'Az ABCD téglalap alakú papírlapon BC = AD = 10 cm, AB = CD = 8 cm. A D sarkot ráhajtjuk a BC oldalra úgy, hogy a hajtásvonal átmegy az A csúcson; a sarok a D′ pontba kerül. A hajtásvonal a CD oldalt az E pontban metszi.\na) Milyen hosszú a BD′ szakasz?   b) Milyen hosszú a DE szakasz?\nc) Milyen hosszú az AE hajtásvonal? (Két tizedesjegyre kerekíts!)'),
      { say: 'Az ötlet: a hajtás tengelyes tükrözés, a tengely a hajtásvonal! Ezért AD vessző egyenlő AD, és ED vessző egyenlő ED.', show: sor('blue', '💡', 'hajtás = <b>tengelyes tükrözés</b> az AE egyenesre') },
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: a) a hajtás mint tükrözés', steps: [
      { say: 'A D sarok a hajtásvonalon átfordulva a BC oldalra kerül.', show: [F8, ...T.mozdul('l', 'g', ['kep'], 'a papír sarka átfordul a hajtásvonalon'), sor('amber', '1', 'AD′ = AD = 10,   ED′ = ED = x')] },
      { say: 'Az ABD vessző háromszögben a B-nél derékszög van, AB 8, az átfogó 10.', show: [cs('l', { mutat: ['b'] }), sor('blue', '2', 'ABD′ derékszögű: befogó 8, átfogó 10')] },
      { say: 'Pitagorasz-tétel: BD vessző négyzete plusz 8 négyzet egyenlő 10 négyzet. Kivonunk 64-et: 36 marad. Gyököt vonunk: BD vessző 6 centi.',
        show: [lev(`BD′² + ${N(8)}`, N(10), '− 64'), lev('BD′²', '36', '√'), lev('BD′', '6'), valasz('a) BD′ = <b>6 cm</b>')] },
      { say: 'Akkor D vessző C 10 mínusz 6, vagyis 4 centi. Az EC pedig 8 mínusz x.', show: [cs('l', { mutat: ['c'] }), sor('purple', '3', 'D′C = 4,   EC = 8 − x')] },
    ] },
    // 21
    { kicker: '8. feladat', title: '8. megoldás: b), c) a hajtásvonal', steps: [
      { say: 'Az ECD vessző háromszög derékszögű, az átfogója x. Pitagorasz-tétel: 4 négyzet plusz 8 mínusz x a négyzeten egyenlő x négyzet. A zárójelet kibontjuk: 16 plusz 64 mínusz 16x plusz x négyzet egyenlő x négyzet.',
        show: [lev(`${N(4)} + ${N('(8 − x)')}`, N('x'), 'zárójelbontás'), lev(`16 + 64 − 16x + ${N('x')}`, N('x'), `− ${N('x')}`)] },
      { say: 'Az x négyzet kiesik: 80 mínusz 16x egyenlő 0. Hozzáadunk 16x-et: 80 egyenlő 16x. Osztunk 16-tal: x egyenlő 5.',
        show: [lev('80 − 16x', '0', '+ 16x'), lev('80', '16x', ': 16'), lev('5', 'x', 'DE = 5 cm')] },
      { say: 'Az AE az ADE derékszögű háromszög átfogója. AE négyzet egyenlő 10 négyzet plusz 5 négyzet, vagyis 125. Gyököt vonunk: körülbelül 11,18 centi.',
        show: [lev('AE²', `${N(10)} + ${N(5)} = 125`, '√', { uj: true }), lev('AE', '11,18', null, { jel: '≈' }), valasz('b) DE = <b>5 cm</b>      c) AE ≈ <b>11,18 cm</b>')] },
      { say: 'Ellenőrzés: EC 3, D vessző C 4, az átfogó 5. Ez a 3, 4, 5-ös háromszög!', show: ELL('EC = 8 − 5 = 3:   3² + 4² = 25 = 5² ✓') },
      { say: 'A tipikus hiba, hogy nem jelölöd be az egyenlő szakaszokat, és túl sok ismeretlened lesz. Hajtásnál mindig a tükörképpel egyenlő szakaszokat keresd!', show: jegyzet('Hajtogatásnál először a tükrös, egyenlő szakaszokat jelöld be!') },
    ] },
    // 22
    { kicker: 'Zárás', title: 'Vizsgatipp és házi kihívás', steps: [
      { say: 'Három dolog a vizsgára! Ha legrövidebb utat, visszapattanást vagy hajtást látsz, tükrözz. Ha két szakasz egyenlőségét kérik, keress két egybevágó háromszöget. És az alapesetet mindig nevezd meg!',
        show: [sor('blue', '1', 'legrövidebb út, visszapattanás, hajtás ⟶ <b>tükrözés</b>'), sor('purple', '2', 'egyenlő szakaszok ⟶ két <b>egybevágó</b> háromszög, az alapeset nevével')] },
      { say: 'És a házi kihívás! Az A 2; 5 pontot tükrözd a K 3; 1 pontra, majd a kapott pontot told el a mínusz 4; 2 vektorral! Hova kerül, és milyen messze van az A ponttól?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Az A(2; 5) pontot tükrözzük a K(3; 1) pontra, majd a képet eltoljuk a v(−4; 2) vektorral.\nMelyik pontba kerül, és milyen messze van az A ponttól? (Két tizedesjegyre kerekíts!)' } },
      { say: 'Segítség: a tükrözésnél K felezőpont, és a távolsághoz Pitagorasz-tétel kell. A következő témakörrész a hasonlóság lesz. Ügyes voltál, szia!', show: jegyzet('Tipp: K az AA′ felezőpontja;   a távolság Pitagorasz-tétellel.') },
    ] },
  ],
};
