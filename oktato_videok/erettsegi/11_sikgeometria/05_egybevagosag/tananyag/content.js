// Érettségi · 11. Síkgeometria · 11.5 Egybevágósági transzformációk, szimmetria · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/11-sikgeometria/05-egybevagosag (theory.tsx, examples.tsx); weboldal-kulcs: e-egybevagosag.
// Csak elmélet és kidolgozott minták; a feladatok a párjában vannak: ../feladatmegoldas.
// Visszautalás: négyszögek családfája – 11.3; felezőmerőleges – 11.1; a szimmetriás érettségi állítások – 1.3.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17. Ábrák: ../abrak115.js (GR, mozdul: az alakzat tényleg mozog).
const { sor, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, fej, tabla, cs, SZUNET, lev } = require('../../../../engine/elemek');
const T = require('../abrak115');

const { GR, U } = T;
const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const O = [0, 0];
const SK = '#5a6478';

// ---- 3. dia: egy F alakzat és négy képe ----
const F0 = [[0, 0], [0, 3], [2, 3], [2, 2.4], [0.6, 2.4], [0.6, 1.8], [1.6, 1.8], [1.6, 1.2], [0.6, 1.2], [0.6, 0]].map(([x, y]) => [x - 4.6, y + 1]);
const KE = (f) => F0.map(f);
const NEGY = GR('n', { bb: [-6, 6, -5, 5] }, [
  { t: 'szak', a: [0, -4.7], b: [0, 4.7], szin: SK, szagg: true }, { t: 'pont', p: O, szin: 'ink' },
  { t: 'mozgas', k: 'g1', p: F0, ut: U.tukor([0, 0], [0, 1]) }, { t: 'mozgas', k: 'g2', p: F0, ut: U.kozep(O) }, { t: 'mozgas', k: 'g3', p: F0, ut: U.eltol([0, -5]) },
  { t: 'sokszog', p: F0, fill: 'kek', szin: 'blue' }, { t: 'tx', p: [-3.6, 0.5], s: 'eredeti', szin: 'blue', m: 32 },
  { k: 'k1', r: true, t: 'sokszog', p: KE((p) => T.tukor([0, 0], [0, 1], p)), fill: 'sarga', szin: 'amber' }, { k: 'k1', r: true, t: 'tx', p: [3.6, 0.5], s: 'tükrözve', szin: 'amber', m: 32 },
  { k: 'k2', r: true, t: 'sokszog', p: KE((p) => T.kozepre(O, p)), fill: 'zold', szin: 'green' }, { k: 'k2', r: true, t: 'tx', p: [3.6, -4.55], s: 'elforgatva', szin: 'green', m: 32 },
  { k: 'k3', r: true, t: 'sokszog', p: KE((p) => T.eltol([0, -5], p)), fill: 'lila', szin: 'purple' }, { k: 'k3', r: true, t: 'tx', p: [-3.6, -4.55], s: 'eltolva', szin: 'purple', m: 32 },
], 'egy F alakzat, és mellette sorban a tükörképe, az elforgatottja és az eltoltja', 600);

// ---- 4. dia: tengelyes tükrözés ----
const H4 = { A: [-5, -2.4], B: [-1.4, -3.1], C: [-2.6, 2.8] };
const T4 = (p) => T.tukor([0, 0], [0, 1], p);
const TENG = GR('t', { bb: [-6.4, 6.4, -4.8, 4.8], P: { ...H4, ...T.kepek(H4, T4), Fa: [0, -2.4], Fc: [0, 2.8], Ft: [0, 4.4] } }, [
  { t: 'szak', a: [0, -4.6], b: [0, 4.5], szin: 'red' }, { t: 'tx', p: [0, 4.3], s: 't', d: [22, 0], szin: 'red' },
  { t: 'mozgas', k: 'g', p: ['A', 'B', 'C'], ut: U.tukor([0, 0], [0, 1]) },
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', szin: 'blue' }, { t: 'csucsok', p: ['A', 'B', 'C'], d: { A: 'lb', B: 'l', C: 'f' } },
  { k: 'c', r: true, t: 'szak', a: 'C', b: 'C′', szagg: true, szin: 'purple' }, { k: 'c', r: true, t: 'derek', c: 'Fc', a: 'C′', b: 'Ft', szin: 'purple' },
  { k: 'c', r: true, t: 'vonas', a: 'C', b: 'Fc', szin: 'purple' }, { k: 'c', r: true, t: 'vonas', a: 'Fc', b: 'C′', szin: 'purple' }, { k: 'c', r: true, t: 'csucsok', p: ['C′'], d: { 'C′': 'f' }, szin: 'amber' },
  { k: 'kep', r: true, t: 'szak', a: 'A', b: 'A′', szagg: true, szin: 'purple' },
  { k: 'kep', r: true, t: 'sokszog', p: ['A′', 'B′', 'C′'], fill: 'sarga', szin: 'amber' }, { k: 'kep', r: true, t: 'csucsok', p: ['A′', 'B′'], d: { 'A′': 'lj', 'B′': 'l' }, szin: 'amber' },
  { k: 'ir', rejt: true, t: 'forgonyil', c: [-3, -1.3], r: 0.75, t1: 0, t2: 290, szin: 'blue' }, { k: 'ir', rejt: true, t: 'forgonyil', c: [3, -1.3], r: 0.75, t1: 180, t2: -110, szin: 'amber' },
], 'háromszög és a t tengely; a háromszög átfordul a tengely másik oldalára', 620);

// ---- 5. dia: tükrözés koordinátákkal ----
const KOO = GR('k', { bb: [-4.8, 5, -3.6, 4.2], P: { P: [3, 2], Px: [3, -2], Py: [-3, 2] } }, [
  ...T.racs(-4, 4, -3, 3, { szamok: [[1, 0, '1'], [0, 1, '1']] }),
  { t: 'pont', p: 'P', nev: 'P(3; 2)', d: 'f', szin: 'blue' },
  { k: 'x', r: true, t: 'szak', a: 'P', b: 'Px', szagg: true, szin: 'amber' }, { k: 'x', r: true, t: 'pont', p: 'Px', nev: '(3; −2)', d: 'l', szin: 'amber' },
  { k: 'y', r: true, t: 'szak', a: 'P', b: 'Py', szagg: true, szin: 'green' }, { k: 'y', r: true, t: 'pont', p: 'Py', nev: '(−3; 2)', d: 'f', szin: 'green' },
], 'koordináta-rendszer a P(3; 2) ponttal és a két tükörképével', 600);

// ---- 6. dia: középpontos tükrözés ----
const H6 = { A: [-5, -0.9], B: [-2, -3], C: [-2.4, 2.4] };
const KOZ = GR('o', { bb: [-6.4, 6.4, -4.2, 4.2], P: { ...H6, ...T.kepek(H6, (p) => T.kozepre(O, p)), O } }, [
  { t: 'mozgas', k: 'g', p: ['A', 'B', 'C'], ut: U.kozep(O) },
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', szin: 'blue' }, { t: 'csucsok', p: ['A', 'B', 'C'], d: { A: 'b', B: 'l', C: 'f' } },
  { k: 'a', r: true, t: 'szak', a: 'A', b: 'A′', szagg: true, szin: 'purple' }, { k: 'a', r: true, t: 'vonas', a: 'A', b: 'O', szin: 'purple' }, { k: 'a', r: true, t: 'vonas', a: 'O', b: 'A′', szin: 'purple' },
  { k: 'a', r: true, t: 'csucsok', p: ['A′'], d: { 'A′': 'j' }, szin: 'amber' },
  { k: 'kep', r: true, t: 'szak', a: 'B', b: 'B′', szagg: true, szin: 'purple' }, { k: 'kep', r: true, t: 'szak', a: 'C', b: 'C′', szagg: true, szin: 'purple' },
  { k: 'kep', r: true, t: 'sokszog', p: ['A′', 'B′', 'C′'], fill: 'sarga', szin: 'amber' }, { k: 'kep', r: true, t: 'csucsok', p: ['B′', 'C′'], d: { 'B′': 'f', 'C′': 'l' }, szin: 'amber' },
  { t: 'pont', p: 'O', nev: 'O', d: 'l', szin: 'red', pr: 10 },
], 'háromszög és az O pont; a háromszög 180 fokkal körbefordul az O körül', 620);

// ---- 7. dia: eltolás ----
const H7 = { A: [-4, -1], B: [-1, -2], C: [-2, 1] }, V7 = [5, 3], B7 = { bb: [-5, 5.6, -3, 5] };
const ELT = GR('e', { ...B7, P: { ...H7, ...T.kepek(H7, (p) => T.eltol(V7, p)) } }, [
  ...T.racs(-4, 5, -2, 4, { szamok: [[1, 0, '1'], [0, 1, '1']] }),
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', szin: 'blue' }, { t: 'csucsok', p: ['A', 'B', 'C'], d: { A: 'b', B: 'l', C: 'f' } },
  { k: 'm', t: 'sokszog', p: ['A', 'B', 'C'], fill: 'sarga', szin: 'amber', op: 0.6 },
  { k: 'v', r: true, t: 'nyil', a: 'A', b: 'A′', szin: 'red' }, { k: 'v', r: true, t: 'tx', p: [-3.2, 2.9], s: 'v(5; 3)', szin: 'red' },
  { k: 'kep', r: true, t: 'csucsok', p: ['A′', 'B′', 'C′'], d: { 'A′': 'fb', 'B′': 'lj', 'C′': 'f' }, szin: 'amber' },
], 'háromszög a koordináta-rendszerben, a sárga másolata az 5; 3 vektorral arrébb csúszik', 620);

// ---- 8. dia: elforgatás ----
const H8 = { P: [4, 1], Q: [4, 3], R: [2, 1] };
const FOR = GR('f', { bb: [-4.8, 5.6, -5, 5.2], P: { ...H8, ...T.kepek(H8, (p) => T.forgat(O, 90, p)), Pm: [1, -4], O } }, [
  ...T.racs(-4, 4, -4, 4, { szamok: [[1, 0, '1'], [0, 1, '1']] }),
  { t: 'mozgas', k: 'g', p: ['P', 'Q', 'R'], ut: U.forgat(O, 90) },
  { t: 'sokszog', p: ['P', 'Q', 'R'], fill: 'kek', szin: 'blue' }, { t: 'pont', p: 'P', nev: 'P(4; 1)', d: 'l', szin: 'blue', dd: 26 },
  { k: 'kep', r: true, t: 'sokszog', p: ['P′', 'Q′', 'R′'], fill: 'sarga', szin: 'amber' }, { k: 'kep', r: true, t: 'pont', p: 'P′', nev: 'P′', d: 'fb', szin: 'amber' },
  { k: 'sug', r: true, t: 'szak', a: O, b: 'P', szin: 'purple', szagg: true }, { k: 'sug', r: true, t: 'szak', a: O, b: 'P′', szin: 'purple', szagg: true }, { k: 'sug', r: true, t: 'derek', c: O, a: 'P', b: 'P′', szin: 'purple' },
  { k: 'mi', r: true, t: 'szak', a: O, b: 'Pm', szin: 'green', szagg: true }, { k: 'mi', r: true, t: 'pont', p: 'Pm', nev: '(1; −4)', d: 'j', dd: 62, szin: 'green' },
], 'a kék háromszög az origó körül 90 fokkal elfordul az óramutatóval ellentétesen', 580);

// ---- 9. dia: Most te jössz! ----
const MT = GR('m', { bb: [-5.4, 4.6, -5.4, 5], P: { P: [-1, 4], a: [-1, -4], b: [1, -4], c: [2, 2], d: [-4, -1] } }, [
  ...T.racs(-5, 3, -5, 4, { szamok: [[1, 0, '1'], [0, 1, '1']] }), { t: 'pont', p: 'P', nev: 'P', d: 'b', szin: 'blue' },
  { k: 'a', r: true, t: 'szak', a: 'P', b: 'a', szagg: true, szin: 'amber' }, { k: 'a', r: true, t: 'pont', p: 'a', nev: 'a)', d: 'b', szin: 'amber' },
  { k: 'b', r: true, t: 'szak', a: 'P', b: 'b', szagg: true, szin: 'green' }, { k: 'b', r: true, t: 'pont', p: 'b', nev: 'b)', d: 'j', szin: 'green' },
  { k: 'c', r: true, t: 'nyil', a: 'P', b: 'c', szin: 'red' }, { k: 'c', r: true, t: 'pont', p: 'c', nev: 'c)', d: 'j', szin: 'red' },
  { k: 'd', r: true, t: 'szak', a: O, b: 'P', szagg: true, szin: 'purple' }, { k: 'd', r: true, t: 'szak', a: O, b: 'd', szagg: true, szin: 'purple' }, { k: 'd', r: true, t: 'pont', p: 'd', nev: 'd)', d: 'f', szin: 'purple' },
], 'a P(−1; 4) pont és sorban a négy képe', 540);

// ---- 10. dia: a fejtörő (folyó): A 3 km, B 5 km a folyótól, a talppontok 6 km-re ----
const FOLYO = GR('w', { bb: [-1.6, 8.2, -6.2, 6.2], P: { A: [0, 3], B: [6, 5], 'B′': [6, -5], Q: [4.4, 0], P: [2.25, 0], G: [0, -5] } }, [
  { t: 'szak', a: [-1.5, 0], b: [8.1, 0], szin: 'cyan', w: 12 }, { t: 'tx', p: [7.3, 0], s: 'folyó', d: [0, 30], szin: 'cyan', m: 34 },
  { t: 'pont', p: 'A', nev: 'A falu', d: 'f' }, { t: 'pont', p: 'B', nev: 'B tanya', d: 'f' },
  { k: 'q', r: true, t: 'szak', a: 'A', b: 'Q', szin: 'szurke' }, { k: 'q', r: true, t: 'szak', a: 'Q', b: 'B', szin: 'szurke' }, { k: 'q', r: true, t: 'pont', p: 'Q', nev: 'Q', d: 'lj', szin: SK },
  { t: 'mozgas', k: 'g', p: ['Q', 'B', [6, 0]], ut: U.tukor([0, 0], [1, 0]) },
  { k: 'b', r: true, t: 'szak', a: 'Q', b: 'B′', szin: 'purple', szagg: true }, { k: 'b', r: true, t: 'pont', p: 'B′', nev: 'B′', d: 'l', szin: 'purple' },
  { k: 'jo', r: true, t: 'szak', a: 'A', b: 'B′', szin: 'red', w: 6 }, { k: 'jo', r: true, t: 'pont', p: 'P', nev: 'P', d: 'lb', szin: 'red', pr: 11 },
  { k: 'jo2', r: true, t: 'szak', a: 'P', b: 'B', szin: 'red', w: 6 },
  { k: 'h', r: true, t: 'szak', a: 'A', b: 'G', szin: 'green', szagg: true }, { k: 'h', r: true, t: 'szak', a: 'G', b: 'B′', szin: 'green', szagg: true }, { k: 'h', r: true, t: 'derek', c: 'G', a: 'A', b: 'B′', szin: 'green' },
  { k: 'h', r: true, t: 'tx', p: [0, -2], s: '8', d: [-24, 0], szin: 'green' }, { k: 'h', r: true, t: 'tx', p: [3, -5], s: '6', d: [0, 26], szin: 'green' }, { k: 'h10', r: true, t: 'tx', p: [3.9, -2.2], s: '10', d: [30, -8], szin: 'red' },
], 'folyó, fölötte az A falu és a B tanya, a B tükörképe a folyó túloldalán', 520);

// ---- 11. dia: szimmetrikus alakzatok ----
const TR = [[-7.2, -2], [-1.2, -2], [-2.6, 1.8], [-5.8, 1.8]], PA = [[1, -1.7], [5.6, -1.7], [7.2, 1.7], [2.6, 1.7]], PO = [4.1, 0];
const SZIM = GR('s', { bb: [-8, 8, -3.4, 3.4] }, [
  { t: 'sokszog', p: TR, fill: 'kek', szin: 'blue' }, { t: 'mozgas', k: 'g1', p: TR, ut: U.tukor([-4.2, 0], [-4.2, 1]) },
  { k: 't', r: true, t: 'szak', a: [-4.2, -2.9], b: [-4.2, 2.8], szin: 'red' }, { k: 't', r: true, t: 'tx', p: [-4.2, 2.8], s: 't', d: [20, 0], szin: 'red' },
  { k: 'pa', r: true, t: 'sokszog', p: PA, fill: 'zold', szin: 'green' },
  { t: 'mozgas', k: 'g2', p: PA, ut: U.kozep(PO) }, { k: 'o', r: true, t: 'pont', p: PO, nev: 'O', d: 'f', szin: 'red', pr: 10 },
  { t: 'mozgas', k: 'g3', p: PA, ut: U.tukor(PA[0], PA[2]) }, { k: 'at', r: true, t: 'szak', a: PA[0], b: PA[2], ki: [0.6, 0.6], szin: 'red', szagg: true },
  { k: 'rossz', r: true, t: 'szak', a: PA[0], b: T.tukor(PA[0], PA[2], PA[1]), szin: 'red' }, { k: 'rossz', r: true, t: 'szak', a: T.tukor(PA[0], PA[2], PA[1]), b: PA[2], szin: 'red' },
  { k: 'rossz', r: true, t: 'szak', a: PA[2], b: T.tukor(PA[0], PA[2], PA[3]), szin: 'red' }, { k: 'rossz', r: true, t: 'szak', a: T.tukor(PA[0], PA[2], PA[3]), b: PA[0], szin: 'red' },
], 'balra húrtrapéz a tengelyével, jobbra paralelogramma a középpontjával', 700);

// ---- 12. dia: szimmetriák táblája ----
const cella = (i, j) => [2.2 + 4.4 * i, 10.8 - 4.2 * j];
const el = (c, L) => L.map(([x, y]) => [c[0] + x, c[1] + y]);
const szab = (n, r, c) => Array.from({ length: n }, (_, i) => T.polar(c, r, 90 + 360 * i / n));
const teng = (c, fokok, l = 1.95) => fokok.map((f) => ({ t: 'szak', a: T.polar(c, l, f), b: T.polar(c, l, f + 180), szin: 'red', w: 3, szagg: '9 8' }));
const C = [0, 1, 2].map((j) => [0, 1, 2].map((i) => cella(i, j)));
const jel = (k, L) => L.map((e) => ({ ...e, k, r: e.r || true }));
const RO = Math.atan2(1.05, 1.7) * 180 / Math.PI;
const SOROK = GR('z', { bb: [0, 13.2, 0, 13.2] }, [
  ...jel('h1', [{ t: 'sokszog', p: el(C[0][0], [[-1.7, -1.1], [1.7, -1.1], [0.9, 1.1], [-0.9, 1.1]]), szin: 'blue' }, { t: 'sokszog', p: el(C[0][1], [[0, -1.7], [1.2, 0.5], [0, 1.5], [-1.2, 0.5]]), szin: 'blue' }, ...teng(C[0][0], [90], 1.6), ...teng(C[0][1], [90])]),
  ...jel('h2', [{ t: 'sokszog', p: el(C[0][2], [[-1.8, -0.9], [0.8, -0.9], [1.8, 0.9], [-0.8, 0.9]]), fill: 'zold', szin: 'green' }, { t: 'pont', p: C[0][2], szin: 'red' }]),
  ...jel('h3', [{ t: 'sokszog', p: el(C[1][0], [[-1.7, -1], [1.7, -1], [1.7, 1], [-1.7, 1]]), fill: 'sarga', szin: 'amber' }, { t: 'sokszog', p: el(C[1][1], [[0, -1.7], [1.05, 0], [0, 1.7], [-1.05, 0]]), fill: 'sarga', szin: 'amber' },
    ...teng(C[1][0], [0, 90]), ...teng(C[1][1], [0, 90]), { t: 'pont', p: C[1][0], szin: 'red' }, { t: 'pont', p: C[1][1], szin: 'red' }]),
  ...jel('h4', [{ t: 'sokszog', p: el(C[1][2], [[-1.25, -1.25], [1.25, -1.25], [1.25, 1.25], [-1.25, 1.25]]), fill: 'lila', szin: 'purple' }, ...teng(C[1][2], [0, 45, 90, 135]), { t: 'pont', p: C[1][2], szin: 'red' }]),
  ...jel('h5', [{ t: 'sokszog', p: szab(3, 1.6, C[2][0]), szin: 'blue' }, { t: 'sokszog', p: szab(5, 1.55, C[2][1]), szin: 'blue' }, { t: 'sokszog', p: szab(6, 1.55, C[2][2]), szin: 'blue' },
    ...teng(C[2][0], [90, 210, 330], 1.8), ...teng(C[2][1], [90, 162, 234, 306, 18]), ...teng(C[2][2], [0, 30, 60, 90, 120, 150]), { t: 'pont', p: C[2][2], szin: 'red' }]),
], 'kilenc síkidom, sorban megjelenő szimmetriatengelyekkel és középpontokkal', 600);
const OSZ = '1.7fr 1fr 1.3fr';

// ---- 13. dia: a négy alapeset ----
const HAR = (i) => ({ A: [7.6 * i + 0.9, 0.9], B: [7.6 * i + 6.7, 0.9], C: [7.6 * i + 2.9, 5.0] });
const ALAP = T.SZELES('a', { bb: [0, 30.4, 0, 6] }, [0, 1, 2, 3].flatMap((i) => {
  const { A, B, C: Cs } = HAR(i), k = 'e' + (i + 1), o = (a, b, n) => [{ t: 'szak', a, b, szin: 'red', w: 8 }, { t: 'vonas', a, b, n, szin: 'red' }], sz = (c, a, b) => ({ t: 'szog', c, a, b, r: 46, szin: 'amber' });
  const R = [[...o(A, B, 1), ...o(A, Cs, 2), ...o(B, Cs, 3)], [sz(A, B, Cs), ...o(A, B, 1), ...o(A, Cs, 2)], [sz(A, B, Cs), sz(B, Cs, A), ...o(A, B, 1)], [sz(A, B, Cs), ...o(A, Cs, 1), ...o(B, Cs, 2)]][i];
  return jel(k, [{ t: 'sokszog', p: [A, B, Cs], fill: 'kek', op: 0.35, szin: 'blue' }, ...R, { t: 'tx', p: [A[0] + 4.6, 5.0], s: ['1.', '2.', '3.', '4.'][i], szin: 'blue', m: 44 }]);
}), 'négy háromszög, bennük kiemelve az alapeset adatai', 1300);

// ---- 14. dia: amikor két háromszög is van (AB = 10, BC = 6, az A-nál 30°) ----
const rr = Math.sqrt(36 - 25), C1 = T.polar(O, 10 * Math.cos(Math.PI / 6) - rr, 30), C2 = T.polar(O, 10 * Math.cos(Math.PI / 6) + rr, 30);
const KET = GR('b', { bb: [-1.2, 12.4, -1.3, 7.4], P: { A: O, B: [10, 0], C1, C2 } }, [
  { t: 'szak', a: 'A', b: 'C2', ki: [0, 0.9], szin: 'szurke', szagg: true }, { t: 'szak', a: 'A', b: 'B' }, { t: 'szog', c: 'A', a: 'B', b: 'C2', r: 70, nev: '30°', szin: 'amber' },
  { t: 'tx', p: [5, 0], s: '10', d: [0, 28] }, { t: 'csucsok', p: ['A', 'B'], d: { A: 'lb', B: 'lj' } },
  { k: 'c1', r: true, t: 'sokszog', p: ['A', 'B', 'C1'], fill: 'kek', op: 0.5, szin: 'blue' }, { k: 'c1', r: true, t: 'pont', p: 'C1', nev: 'C₁', d: 'f', szin: 'blue' }, { k: 'c1', r: true, t: 'tx', p: T.kozep(C1, [10, 0]), s: '6', d: [-14, 26], szin: 'blue' },
  { k: 'c2', r: true, t: 'sokszog', p: ['A', 'B', 'C2'], fill: 'sarga', op: 0.35, szin: 'amber' }, { k: 'c2', r: true, t: 'pont', p: 'C2', nev: 'C₂', d: 'f', szin: 'amber' }, { k: 'c2', r: true, t: 'tx', p: T.kozep(C2, [10, 0]), s: '6', d: [26, 0], szin: 'amber' },
], 'egy 30 fokos szög, 10-es oldal, és két különböző helyre is beforduló 6-os oldal', 620);

module.exports = {
  id: 'erettsegi_11_5_egybevagosag',
  course: 'Érettségi · 11. Síkgeometria',
  lesson: 'Egybevágósági transzformációk, szimmetria',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma mozgatni fogunk: tükrözünk, eltolunk és forgatunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Az A falu és a B tanya a folyó ugyanazon a partján van. A-ból indulsz, vizet merítesz a folyóból, és B-be viszed. Hol merítsd meg a vödröt, hogy a lehető legrövidebb legyen az utad?',
      show: [{ t: 'emoji', e: '🪣', at: 0.15 }, { t: 'iras', text: 'A ⟶ folyó ⟶ B: hol a legrövidebb?', at: 0.5 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Tippelj, és rajzold le! A videó közepén egyetlen tükrözéssel megoldjuk.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ezek jönnek ma: a két tükrözés, az eltolás és az elforgatás, aztán a szimmetrikus alakzatok, végül a háromszögek egybevágósága.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Tengelyes és középpontos tükrözés', szo: 'tükrözés' },
        { html: 'Eltolás, elforgatás', szo: 'eltolás' },
        { html: 'Szimmetrikus alakzatok', szo: 'szimmetrikus' },
        { html: 'Háromszögek egybevágósága', szo: 'háromszögek' }] } },
    { say: 'Füzetet, tollat, vonalzót elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 11. Síkgeometria · 11.5', title: 'Egybevágósági transzformációk, szimmetria', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Önálló feladatként ritkán jön: 2020 és 2026 között a szimmetria állításokban, igaz vagy hamis kérdésként került elő. De segédeszközként rengetegszer kell.',
        show: kiemelt('blue', 'Ritka kérdés, gyakori eszköz', 'Önállóan főleg igaz–hamis állításokban szerepel, segédeszközként viszont szinte minden síkgeometriai feladatban.') },
      { say: 'Az állítások ilyenek: ha egy négyszög tengelyesen szimmetrikus, akkor középpontosan is az? Ezt 2024 októberében kérdezték, és a logika videóban meg is oldottuk.',
        show: sor('green', '1', 'állítások szimmetriáról: 2024. okt. 15., 2026. okt. 9. (megoldva az 1.3-ban)') },
      { say: 'Koordináta-rendszerben egy pont tükörképét vagy elforgatottját kell megadni. Ehhez négy rövid szabály elég.',
        show: sor('purple', '2', 'koordinátás feladat: tükörkép, eltolt és elforgatott pont') },
      { say: 'A leggyakoribb pedig a rejtett szimmetria: egyenlő szárú háromszögben, deltoidban, húrtrapézban ezért egyenlő két szög vagy két oldal.',
        show: sor('amber', '3', 'rejtve: egyenlő szárú háromszög, deltoid, húrtrapéz, paralelogramma') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mi az egybevágósági transzformáció?', steps: [
      { say: 'Itt egy F alakzat. Olyan mozgatásokat keresünk, amelyek közben az alakzat nem nyúlik és nem torzul. Az első a tengelyes tükrözés: az F átfordul a tengely túloldalára.',
        show: [NEGY, ...T.mozdul('n', 'g1', ['k1'], 'az F átfordul a függőleges tengelyen'), sor('amber', '1', '<b>tengelyes tükrözés</b>')] },
      { say: 'A második a forgatás: a fél fordulatnak külön neve is van, ez a középpontos tükrözés.',
        show: [...T.mozdul('n', 'g2', ['k2'], 'az F fél fordulatot tesz a középpont körül', 'green'), sor('green', '2', '<b>elforgatás</b> (fél fordulat: <b>középpontos tükrözés</b>)')] },
      { say: 'A harmadik az eltolás: az F egyszerűen arrébb csúszik.',
        show: [...T.mozdul('n', 'g3', ['k3'], 'az F lefelé csúszik', 'purple'), sor('purple', '3', '<b>eltolás</b>')] },
      { say: 'Mindegyikben közös, hogy bármely két pont távolsága megmarad. Ezért hívjuk őket egybevágósági transzformációnak.',
        show: eredmeny('távolságtartó:   A′B′ = AB') },
      { say: 'Ha a távolságok megmaradnak, akkor a szögek, a kerület és a terület is. Két alakzat egybevágó, ha ilyen mozgatással fedésbe hozható.',
        show: jegyzet('Megmarad: hossz, szög, kerület, terület.   Jele: ABC ≅ A′B′C′') },
    ] },
    // 4
    { kicker: 'Tükrözés', title: 'Tengelyes tükrözés', steps: [
      { say: 'Adott a t egyenes, a tengely. Hogyan kapod meg a C pont tükörképét? Állíts merőlegest C-ből a tengelyre, és mérd fel a távolságot a túloldalon is!',
        show: [TENG, cs('t', { mutat: ['c'] }), sor('blue', '1', 'CC′ ⊥ t,   és t felezi a CC′ szakaszt')] },
      { say: 'Ugyanígy megy minden pont. Az egész háromszög átfordul a tengely másik oldalára.',
        show: [...T.mozdul('t', 'g', ['kep'], 'a háromszög átfordul a tengelyen'), sor('purple', '2', 't a <b>felezőmerőlegese</b> minden PP′ szakasznak')] },
      { say: 'A tengely pontjai a helyükön maradnak. Az ilyen pontot fixpontnak hívjuk.', show: sor('green', '3', 'fixpontok: a tengely pontjai') },
      { say: 'Figyeld a körüljárást! Az eredetin az A, B, C sorrend az óramutatóval ellentétes, a tükörképen viszont vele megegyező. A tükrözés megfordítja az irányt, ezért látod fordítva az írást a tükörben.',
        show: [cs('t', { mutat: ['ir'], leir: 'a két háromszög ellentétes körüljárását mutató nyilak' }), eredmeny('a tengelyes tükrözés <b>megfordítja</b> a körüljárást')] },
    ] },
    // 5
    { kicker: 'Tükrözés', title: 'Tükrözés koordinátákkal', steps: [
      { say: 'Legyen a P pont a 3; 2. Tükrözzük az x tengelyre! A pont a tengely alá kerül, ugyanolyan messze: 3; mínusz 2.',
        show: [KOO, cs('k', { mutat: ['x'] }), sor('amber', '1', 'x tengelyre:   (3; 2) ⟶ (3; −2)')] },
      { say: 'Az y tengelyre tükrözve jobbról balra kerül: mínusz 3; 2.', show: [cs('k', { mutat: ['y'] }), sor('green', '2', 'y tengelyre:   (3; 2) ⟶ (−3; 2)')] },
      { say: 'Általánosan: amelyik tengelyre tükrözöl, az a koordináta marad, a másik előjelet vált.',
        show: eredmeny('x tengely: (x; −y)        y tengely: (−x; y)') },
      { say: 'És ha a tengely egy másik függőleges egyenes, például x egyenlő 4? Akkor a két pont közepe van a tengelyen. A 3 egyet kap jobbra a 4-ig, és még egyet: a képe 5; 2.',
        show: sor('purple', '3', 'x = 4 egyenesre:   (3; 2) ⟶ (5; 2),   mert (3 + 5) : 2 = 4') },
    ] },
    // 6
    { kicker: 'Tükrözés', title: 'Középpontos tükrözés', steps: [
      { say: 'Most egy pontra tükrözünk, az O-ra. Kösd össze A-t O-val, és menj tovább ugyanannyit! Ott van A vessző, és O a szakasz felezőpontja.',
        show: [KOZ, cs('o', { mutat: ['a'] }), sor('blue', '1', 'O az AA′ szakasz <b>felezőpontja</b>')] },
      { say: 'Nézd, mi történik az egész háromszöggel! Fél fordulatot tesz az O körül. A középpontos tükrözés ugyanaz, mint a 180 fokos elforgatás.',
        show: [...T.mozdul('o', 'g', ['kep'], 'a háromszög fél fordulatot tesz az O körül'), sor('purple', '2', 'középpontos tükrözés = <b>180°-os elforgatás</b>')] },
      { say: 'Az irány itt megmarad, és minden szakasz képe párhuzamos az eredetivel. Nézd meg: az AB és az A vessző B vessző párhuzamos.',
        show: sor('green', '3', 'körüljárás megmarad,   AB ∥ A′B′') },
      { say: 'Koordinátákkal az origóra tükrözve mindkét szám előjelet vált. A 3; 2 képe mínusz 3; mínusz 2.', show: eredmeny('origóra:   (x; y) ⟶ (−x; −y)') },
      { say: 'Ha a középpont nem az origó, a felezőpontból számolsz. A 3; 2 képe az 1; 5 pontra: kétszer 1 mínusz 3 az mínusz 1, kétszer 5 mínusz 2 az 8.',
        show: sor('amber', '4', 'K(1; 5)-re:   (2 · 1 − 3; 2 · 5 − 2) = (−1; 8)') },
    ] },
    // 7
    { kicker: 'Eltolás', title: 'Eltolás vektorral', steps: [
      { say: 'Az eltolást egy vektor adja meg: merre és mennyit mozduljon minden pont. Legyen a vektor 5; 3, vagyis 5 jobbra és 3 fel.',
        show: [ELT, cs('e', { mutat: ['v'] }), sor('red', '1', 'v(5; 3): 5 jobbra, 3 fel')] },
      { say: 'Minden pont ugyanazt a lépést teszi meg. A háromszög elfordulás nélkül csúszik a helyére.',
        show: [cs('e', { mozgat: { m: T.px(B7, 620, V7) }, leir: 'a sárga háromszög a vektor mentén a helyére csúszik' }), cs('e', { mutat: ['kep'], delay: 1.2 }), sor('blue', '2', 'minden pont <b>ugyanannyit</b> mozdul, ugyanarra')] },
      { say: 'Koordinátákkal csak össze kell adni. Az A pont mínusz 4; mínusz 1. Hozzáadva az 5-öt és a 3-at: 1; 2.', show: sor('green', '3', 'A(−4; −1) ⟶ A′(−4 + 5; −1 + 3) = (1; 2)') },
      { say: 'Az eltolásnak nincs fixpontja: mindenki elmozdul. Ha pedig visszafelé kérdezik a vektort, a végpontból vonod ki a kezdőpontot.',
        show: [eredmeny('(x; y) ⟶ (x + v₁; y + v₂)'), jegyzet('Melyik vektor viszi A-t A′-be? Végpont mínusz kezdőpont.')] },
    ] },
    // 8
    { kicker: 'Forgatás', title: 'Elforgatás', steps: [
      { say: 'Az elforgatáshoz kell egy középpont és egy szög. A pozitív irány az óramutató járásával ellentétes. Forgassuk el ezt a háromszöget az origó körül plusz 90 fokkal!',
        show: [FOR, ...T.mozdul('f', 'g', ['kep'], 'a háromszög negyed fordulatot tesz az origó körül'), sor('blue', '1', 'középpont: O,   szög: +90° (↺ pozitív irány)')] },
      { say: 'A P pont ugyanolyan messze marad az origótól, és a két sugár között 90 fok van.', show: [cs('f', { mutat: ['sug'] }), sor('purple', '2', 'OP = OP′,   ∠POP′ = 90°')] },
      { say: 'A 4; 1 képe mínusz 1; 4. A két koordináta helyet cserél, és az első előjelet vált.', show: eredmeny('+90°:   (x; y) ⟶ (−y; x)') },
      { say: 'Mínusz 90 foknál, az óramutató irányában, a 4; 1 képe 1; mínusz 4. Itt a második vált előjelet.', show: [cs('f', { mutat: ['mi'] }), sor('green', '3', '−90°:   (x; y) ⟶ (y; −x),   (4; 1) ⟶ (1; −4)')] },
      { say: 'Ha elbizonytalanodsz, próbáld ki az 1; 0 ponton! Plusz 90 fokkal a 0; 1-be kell jutnia.', show: jegyzet('Gyors próba: +90° az (1; 0) pontot a (0; 1)-be viszi.') },
    ] },
    // 9
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! A P pont a mínusz 1; 4. Add meg a képét, ha a) az x tengelyre tükrözöd; b) az origóra tükrözöd; c) eltolod a 3; mínusz 2 vektorral; d) az origó körül plusz 90 fokkal elforgatod! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: 'A P(−1; 4) pont képe:\na) tükrözés az x tengelyre      b) tükrözés az origóra\nc) eltolás a v(3; −2) vektorral      d) elforgatás az origó körül +90°-kal' }), telj(SZUNET().show)], pause: 5 },
      { say: 'Rajzoljuk is le! Az x tengelyre tükrözve az y vált előjelet: mínusz 1; mínusz 4.', show: [MT, cs('m', { mutat: ['a'] }), sor('amber', 'a', '(−1; <b>−4</b>)')] },
      { say: 'Az origóra tükrözve mindkettő előjelet vált: 1; mínusz 4.', show: [cs('m', { mutat: ['b'] }), sor('green', 'b', '(<b>1</b>; <b>−4</b>)')] },
      { say: 'Az eltolásnál összeadunk: mínusz 1 plusz 3 az 2, 4 mínusz 2 az 2. A kép a 2; 2.', show: [cs('m', { mutat: ['c'] }), sor('red', 'c', '(−1 + 3; 4 − 2) = (<b>2</b>; <b>2</b>)')] },
      { say: 'A forgatásnál csere, és az első előjelet vált: mínusz 4; mínusz 1.', show: [cs('m', { mutat: ['d'] }), sor('purple', 'd', '(−y; x) = (<b>−4</b>; <b>−1</b>)')] },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: vödörrel a folyóhoz', steps: [
      { say: 'És itt a videó eleji kérdés! Az A falu 3, a B tanya 5 kilométerre van a folyótól. Ha mondjuk a Q pontnál merítesz, az utad AQ meg QB. Hogyan lesz ez a legrövidebb?',
        show: [FOLYO, cs('w', { mutat: ['q'] }), sor('blue', '1', 'út = AQ + QB,   Q a parton')] },
      { say: 'Tükrözd B-t a folyó vonalára! A tükrözés távolságtartó, ezért QB ugyanakkora, mint QB vessző. Az út hossza tehát AQ meg QB vessző.',
        show: [...T.mozdul('w', 'g', ['b'], 'a B tanya átfordul a folyó túloldalára', 'purple'), sor('purple', '2', 'QB = QB′   ⟶   út = AQ + QB′')] },
      { say: 'Két pont között a legrövidebb út az egyenes! Kösd össze A-t B vesszővel: ahol átmetszi a folyót, ott merítsd meg a vödröt.',
        show: [cs('w', { rejt: ['q'], mutat: ['jo', 'jo2'] }), sor('red', '3', 'a legjobb hely: <b>P = AB′ és a folyó metszéspontja</b>')] },
      { say: 'Legyen a folyó mentén 6 kilométer a távolság. A merőleges befogó 3 meg 5, vagyis 8 kilométer. Pitagorasz-tétel: AB vessző négyzete egyenlő 6 négyzet plusz 8 négyzet.',
        show: [cs('w', { mutat: ['h'] }), lev('AB′²', `${N(6)} + ${N('(3 + 5)')}`)] },
      { say: 'A 36 meg 64 az 100. Gyököt vonunk: az út hossza 10 kilométer.', show: [lev('AB′²', '100', '√'), lev('AB′', '10'), cs('w', { mutat: ['h10'] }), valasz('a legrövidebb út: <b>10 km</b>')] },
    ] },
    // 11
    { kicker: 'Szimmetria', title: 'Szimmetrikus alakzatok', steps: [
      { say: 'Egy alakzat tengelyesen szimmetrikus, ha van olyan tengely, amelyre tükrözve önmagát kapod vissza. A húrtrapéz ilyen: átfordítom, és pontosan fedi önmagát.',
        show: [SZIM, cs('s', { mutat: ['t'] }), ...T.mozdul('s', 'g1', null, 'a húrtrapéz átfordul a tengelyén, és fedi önmagát', 'amber', 0.9), sor('blue', '1', '<b>tengelyesen szimmetrikus:</b> a tükörképe önmaga')] },
      { say: 'Középpontosan szimmetrikus, ha van olyan pont, amely körül fél fordulattal önmagába megy át. A paralelogramma ilyen, a középpontja az átlók metszéspontja.',
        show: [cs('s', { mutat: ['pa', 'o'] }), ...T.mozdul('s', 'g2', null, 'a paralelogramma fél fordulattal önmagába fordul', 'amber', 1.6), sor('green', '2', '<b>középpontosan szimmetrikus:</b> 180°-os forgatással önmaga')] },
      { say: 'És tengelyesen szimmetrikus a paralelogramma? Sokan az átlóra tippelnek. Hajtsuk át az átló mentén! Nem fedi önmagát.',
        show: [cs('s', { mutat: ['at'] }), ...T.mozdul('s', 'g3', ['rossz'], 'a paralelogramma átfordul az átlóján, és kilóg', 'red', 0.8), sor('red', '3', 'a paralelogramma átlója <b>nem</b> szimmetriatengely')] },
      { say: 'Az általános paralelogrammának egyetlen szimmetriatengelye sincs. Ez a témakör leggyakoribb csapdája!', show: jegyzet('Paralelogramma: középpontos igen, tengelyes nem!') },
    ] },
    // 12
    { kicker: 'Szimmetria', title: 'Melyiknek hány tengelye van?', steps: [
      { say: 'Gyűjtsük össze! A húrtrapéznak és a deltoidnak egy tengelye van, és nem szimmetrikusak középpontosan.',
        show: [SOROK, cs('z', { mutat: ['h1'] }), fej(['síkidom', 'tengely', 'középpontos'], OSZ), tabla(['húrtrapéz, deltoid', '1', 'nem'], OSZ)] },
      { say: 'A paralelogrammának nincs tengelye, de van középpontja.', show: [cs('z', { mutat: ['h2'] }), tabla(['paralelogramma', '0', 'igen'], OSZ)] },
      { say: 'A téglalapnak és a rombusznak két tengelye van. A téglalapnál az oldalak felezőmerőlegesei, a rombusznál az átlók. Mindkettő középpontosan is szimmetrikus.',
        show: [cs('z', { mutat: ['h3'] }), tabla(['téglalap, rombusz', '2', 'igen'], OSZ)] },
      { say: 'A négyzet egyszerre téglalap és rombusz, ezért négy tengelye van.', show: [cs('z', { mutat: ['h4'] }), tabla(['négyzet', '4', 'igen'], OSZ)] },
      { say: 'A szabályos sokszögnek annyi tengelye van, ahány oldala. Középpontosan viszont csak akkor szimmetrikus, ha az oldalak száma páros: a hatszög igen, az ötszög nem.',
        show: [cs('z', { mutat: ['h5'] }), tabla(['szabályos n-szög', 'n', 'ha n páros'], OSZ)] },
      { say: 'A körnek végtelen sok tengelye van: minden, a középpontján átmenő egyenes.', show: tabla(['kör', 'végtelen sok', 'igen'], OSZ) },
    ] },
    // 13
    { kicker: 'Háromszögek', title: 'Mikor egybevágó két háromszög?', steps: [
      { say: 'Két háromszögnek hat adata van: három oldal és három szög. Szerencsére elég három jól választott adat. Az első eset: mindhárom oldal egyenlő.',
        show: [ALAP, cs('a', { mutat: ['e1'] }), sor('blue', '1', '<b>három oldal</b>')] },
      { say: 'A második: két oldal és a közbezárt szög egyenlő.', show: [cs('a', { mutat: ['e2'] }), sor('blue', '2', '<b>két oldal és a közbezárt szög</b>')] },
      { say: 'A harmadik: egy oldal és a rajta fekvő két szög egyenlő. Mivel a szögek összege 180 fok, bármelyik két megfelelő szög jó.',
        show: [cs('a', { mutat: ['e3'] }), sor('blue', '3', '<b>egy oldal és két szög</b> (ugyanúgy elhelyezkedő szögek)')] },
      { say: 'A negyedik: két oldal és a nagyobbikkal szemközti szög. A nagyobbik szó itt kötelező!', show: [cs('a', { mutat: ['e4'] }), sor('blue', '4', '<b>két oldal és a nagyobbikkal szemközti szög</b>')] },
      { say: 'Derékszögű háromszögnél már két adat is elég, például az átfogó és az egyik befogó, mert a derékszög a legnagyobb oldallal, az átfogóval szemben van.',
        show: jegyzet('Derékszögű háromszögnél elég az átfogó és egy befogó: a derékszög a 4. eset szöge.') },
    ] },
    // 14
    { kicker: 'Háromszögek', title: 'Amikor három adat sem elég', steps: [
      { say: 'Miért kell a nagyobbik szó? Legyen AB 10, BC 6, és az A-nál lévő szög 30 fok. Ez a szög a kisebbik oldallal, a 6-ossal van szemben.',
        show: [KET, sor('blue', '1', 'AB = 10,   BC = 6,   α = 30° (a <b>kisebbik</b> oldallal szemben)')] },
      { say: 'A 6-os oldal kétféleképpen is elérheti a szög másik szárát. Az egyik a C 1 pontban.', show: [cs('b', { mutat: ['c1'] }), sor('blue', '2', 'az egyik háromszög: ABC₁ (tompaszögű)')] },
      { say: 'A másik a C 2 pontban. Ugyanaz a három adat, mégis két különböző háromszög!', show: [cs('b', { mutat: ['c2'] }), sor('amber', '3', 'a másik: ABC₂ (hegyesszögű) – <b>nem egybevágók</b>')] },
      { say: 'A másik csapda a három szög. Egy 3 centis és egy 10 centis szabályos háromszög minden szöge 60 fok, de nem egybevágók. Ezek csak hasonlók, erről szól a következő téma.',
        show: sor('red', '4', 'három egyenlő szög ⟶ csak <b>hasonló</b> (11.6)') },
      { say: 'Ha viszont megvan az egybevágóság, ajándékba kapod a többi adatot: a megfelelő oldalak és szögek mind egyenlők.', show: eredmeny('egybevágó ⟶ minden megfelelő oldal és szög egyenlő') },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Az a) kérdés: hány szimmetriatengelye van a szabályos nyolcszögnek, és középpontosan szimmetrikus-e? A b) és a c) részben az ABC és a DEF háromszögben AB és DE 9 centi, AC és DF 6 centi. Biztosan egybevágók-e, ha b) az A-nál és a D-nél is 50 fok van; c) a B-nél és az E-nél is 40 fok van? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a) Hány szimmetriatengelye van a szabályos nyolcszögnek? Középpontosan szimmetrikus-e?\nAB = DE = 9 cm,   AC = DF = 6 cm.   Biztosan egybevágó-e az ABC és a DEF háromszög, ha\nb) ∠A = ∠D = 50°      c) ∠B = ∠E = 40°?' }), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben: nyolc oldal, nyolc tengely. A nyolc páros szám, ezért középpontosan is szimmetrikus.', show: sor('blue', 'a', '<b>8 tengely</b>;   8 páros ⟶ középpontosan <b>is</b> szimmetrikus') },
      { say: 'A b) részben az A-nál lévő szög éppen az AB és az AC oldal között van. Két oldal és a közbezárt szög: biztosan egybevágók.',
        show: sor('green', 'b', 'két oldal és a <b>közbezárt</b> szög ⟶ biztosan egybevágók') },
      { say: 'A c) részben a B-nél lévő szöggel szemben az AC oldal van, a 6 centis. Ez a kisebbik oldal, tehát nem biztos, hogy egybevágók.',
        show: sor('red', 'c', '∠B-vel szemben AC = 6, a <b>kisebbik</b> oldal ⟶ nem biztos') },
      { say: 'A módszer mindig ugyanaz: rajzold le, jelöld be a három adatot, és nézd meg, melyik oldallal van szemben a szög!', show: jegyzet('Vázlat, bejelölt adatok, és csak utána a döntés!') },
    ] },
    // 16
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a paralelogrammának szimmetriatengelyt rajzolsz. Nincs neki!', show: sor('red', '1', 'a paralelogrammának <b>0</b> tengelye van (ha nem téglalap és nem rombusz)') },
      { say: 'A második: az x tengelyre tükrözve az x-nek váltasz előjelet. Fordítva van: az x marad.', show: sor('red', '2', 'x tengelyre: az <b>x marad</b>, az y vált előjelet') },
      { say: 'A harmadik: összekevered a forgatás irányát. A plusz 90 fok az óramutatóval ellentétes.', show: sor('red', '3', '+90° = az óramutatóval <b>ellentétes</b> irány') },
      { say: 'A negyedik: három egyenlő szögből egybevágóságra következtetsz. Az csak hasonlóság.', show: sor('red', '4', 'három szög ⟶ hasonló, <b>nem</b> egybevágó') },
      { say: 'Az ötödik: két oldal és egy szög egyenlő, és nem nézed meg, hol van a szög. Vagy közbezárt, vagy a nagyobbik oldallal szemben kell lennie!',
        show: sor('red', '5', 'két oldal + szög: <b>közbezárt</b>, vagy a <b>nagyobbikkal szemközti</b>') },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A tükrözések, az eltolás és az elforgatás távolságtartó: a hossz, a szög és a terület megmarad.', show: sor('blue', '1', 'egybevágósági transzformáció: hossz, szög, terület megmarad') },
      { say: 'Koordinátákkal: x tengelyre x; mínusz y. Origóra mínusz x; mínusz y. Plusz 90 fok: mínusz y; x. Eltolásnál összeadsz.',
        show: sor('purple', '2', 'x teng.: (x; −y) · y teng.: (−x; y) · origó: (−x; −y) · +90°: (−y; x) · eltolás: +v') },
      { say: 'A szabályos n-szögnek n tengelye van, középpontja csak páros n-nél. A paralelogramma csak középpontosan szimmetrikus.', show: sor('green', '3', 'szabályos n-szög: n tengely;   paralelogramma: 0 tengely, de van középpont') },
      { say: 'Két háromszög egybevágó, ha egyenlő három oldaluk; két oldaluk és a közbezárt szögük; egy oldaluk és két szögük; vagy két oldaluk és a nagyobbikkal szemközti szögük.',
        show: sor('amber', '4', '3 oldal · 2 oldal + közbezárt szög · 1 oldal + 2 szög · 2 oldal + nagyobbikkal szemközti szög') },
      { say: 'A következő videóban feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Megvan a szimmetria! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
