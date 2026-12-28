// Érettségi · 11. Síkgeometria · 11.4 Kör: Thalész-tétel, kerületi szög, körcikk · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/11-sikgeometria/04-kor (theory.tsx, examples.tsx); weboldal-kulcs: e-kor.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Visszautalás: Pitagorasz-tétel – 11.2; körcikk, körgyűrű a összetett síkidomokban – 11.7; szögfüggvények – 12.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../abrak114.js (rajz).
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const K = require('../abrak114');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const CM2 = 'cm<sup>2</sup>';
const GR = (id, o, L, leiras, w = 600) => ({ ...A.abra(id, K.rajz({ ...o, W: w }, L), leiras), bal: true, w });
const p = K.polar, O = [0, 0];

// ---- 3. dia: a kör részei ----
const T45 = p(O, 4, 45), U45 = [-Math.SQRT1_2, Math.SQRT1_2];
const RESZEK = GR('r', { bb: [-6.4, 6.6, -5.2, 6.4] }, [
  { t: 'kor', c: O, r: 4, szin: 'blue' }, { t: 'pont', p: O, nev: 'O', d: 'lb' },
  { k: 'sug', r: true, t: 'szak', a: O, b: p(O, 4, 210), szin: 'red' }, { k: 'sug', r: true, t: 'tx', p: p(O, 2, 210), s: 'r', d: [-6, 26], szin: 'red' },
  { k: 'atm', r: true, t: 'szak', a: p(O, 4, 100), b: p(O, 4, 280), szin: 'purple' }, { k: 'atm', r: true, t: 'tx', p: p(O, 2.6, 100), s: 'd = 2r', d: [70, 0], szin: 'purple' },
  { k: 'hur', r: true, t: 'szak', a: p(O, 4, 290), b: p(O, 4, 350), szin: 'green' }, { k: 'hur', r: true, t: 'tx', p: K.kozep(p(O, 4, 290), p(O, 4, 350)), s: 'húr', d: [-44, -14], szin: 'green' },
  { k: 'szelo', r: true, t: 'szak', a: p(O, 4, 130), b: p(O, 4, 175), ki: [1.6, 1.6], szin: 'cyan' }, { k: 'szelo', r: true, t: 'tx', p: p(O, 5.2, 120), s: 'szelő', d: [-20, -10], szin: 'cyan' },
  { k: 'eri', r: true, t: 'szak', a: [T45[0] - 2.6 * U45[0], T45[1] - 2.6 * U45[1]], b: [T45[0] + 2.6 * U45[0], T45[1] + 2.6 * U45[1]], szin: 'amber' },
  { k: 'eri', r: true, t: 'pont', p: T45, nev: 'T', d: 'fj' }, { k: 'eri', r: true, t: 'tx', p: [T45[0] + 2.2 * Math.SQRT1_2, T45[1] - 2.2 * Math.SQRT1_2], s: 'érintő', d: [40, 0], szin: 'amber' },
  { k: 'meroleges', r: true, t: 'szak', a: O, b: T45, szagg: true }, { k: 'meroleges', r: true, t: 'derek', c: T45, a: O, b: [T45[0] + U45[0], T45[1] + U45[1]] },
], 'kör a középponttal, sugárral, átmérővel, húrral, szelővel és érintővel', 560);

// ---- 4. dia: érintőszakasz külső pontból (r = 5, OP = 13) ----
const T1 = [25 / 13, 60 / 13], T2 = [25 / 13, -60 / 13], P13 = [13, 0];
const ERINTO = GR('e', { bb: [-6, 14.6, -6.4, 6.6], P: { O, P: P13, T1, T2 } }, [
  { t: 'kor', c: O, r: 5, szin: 'blue' }, { t: 'pont', p: 'O', nev: 'O', d: 'b' }, { t: 'pont', p: 'P', nev: 'P', d: 'j' },
  { k: 'e1', r: true, t: 'szak', a: 'P', b: 'T1', ki: [0, 1.5], szin: 'amber' }, { k: 'e1', r: true, t: 'pont', p: 'T1', nev: 'T₁', d: 'f' },
  { k: 'sug', r: true, t: 'szak', a: 'O', b: 'T1', szin: 'red' }, { k: 'sug', r: true, t: 'derek', c: 'T1', a: 'O', b: 'P' }, { k: 'sug', r: true, t: 'tx', p: K.kozep(O, T1), s: '5', d: [-26, -6], szin: 'red' },
  { k: 'op', r: true, t: 'szak', a: 'O', b: 'P', szagg: true }, { k: 'op', r: true, t: 'tx', p: [6.5, 0], s: '13', d: [0, 26] },
  { k: 'pt', r: true, t: 'tx', p: K.kozep(P13, T1), s: '12', d: [16, -24], szin: 'amber' },
  { k: 'e2', r: true, t: 'szak', a: 'P', b: 'T2', ki: [0, 1.5], szin: 'amber' }, { k: 'e2', r: true, t: 'pont', p: 'T2', nev: 'T₂', d: 'l' },
  { k: 'e2', r: true, t: 'szak', a: 'O', b: 'T2', szin: 'red' }, { k: 'e2', r: true, t: 'derek', c: 'T2', a: 'O', b: 'P' },
  { k: 'e2', r: true, t: 'vonas', a: 'P', b: 'T1', n: 2 }, { k: 'e2', r: true, t: 'vonas', a: 'P', b: 'T2', n: 2 },
  { k: 'szog', r: true, t: 'szog', c: 'P', a: 'T1', b: 'T2', r: 70, nev: 'φ', szin: 'purple' }, { k: 'szog', r: true, t: 'szog', c: 'O', a: 'T1', b: 'T2', r: 44, nev: '180° − φ', ld: 70, szin: 'green' },
], 'kör, külső P pontból két érintő, érintési sugarak derékszöggel', 620);

// ---- 5. dia: húr (r = 13, húr = 24) ----
const HUR = GR('h', { bb: [-15, 15, -15.2, 14.6], P: { O, A: [-12, -5], B: [12, -5], F: [0, -5] } }, [
  { t: 'kor', c: O, r: 13, szin: 'blue' }, { t: 'pont', p: 'O', nev: 'O', d: 'f' },
  { t: 'szak', a: 'A', b: 'B', szin: 'green', w: 6 }, { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' },
  { k: 'sug', r: true, t: 'szak', a: 'O', b: 'A', szin: 'red' }, { k: 'sug', r: true, t: 'szak', a: 'O', b: 'B', szin: 'red' },
  { k: 'sug', r: true, t: 'tx', p: [-6, -2.5], s: '13', d: [-10, -24], szin: 'red' }, { k: 'sug', r: true, t: 'tx', p: [6, -2.5], s: '13', d: [10, -24], szin: 'red' },
  { k: 'mer', r: true, t: 'szak', a: 'O', b: 'F', szagg: true, szin: 'purple' }, { k: 'mer', r: true, t: 'derek', c: 'F', a: 'O', b: 'B' }, { k: 'mer', r: true, t: 'pont', p: 'F', nev: 'F', d: 'l' },
  { k: 'mer', r: true, t: 'vonas', a: 'A', b: 'F' }, { k: 'mer', r: true, t: 'vonas', a: 'F', b: 'B' },
  { k: 'fel', r: true, t: 'tx', p: [-6, -5], s: '12', d: [0, 30], szin: 'green' }, { k: 'fel', r: true, t: 'tx', p: [6, -5], s: '12', d: [0, 30], szin: 'green' },
  { k: 'm', r: true, t: 'tx', p: [0, -2.5], s: 'm = ?', d: [62, 0], szin: 'purple' },
], 'kör egy húrral, a középpontból a húrra bocsátott merőlegessel', 520);

// ---- 6. dia: Thalész-tétel ----
const C1 = p(O, 5, 65), C2 = p(O, 5, 140), C3 = p(O, 5, 22);
const THALESZ = GR('t', { bb: [-6.3, 6.3, -1.3, 6.4], P: { O, A: [-5, 0], B: [5, 0], C: C1, C2, C3 } }, [
  { t: 'iv', c: O, r: 5, t1: 0, t2: 180, szin: 'blue', w: 5 }, { t: 'szak', a: 'A', b: 'B', szin: 'ink' },
  { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' }, { t: 'pont', p: 'O', nev: 'O', d: 'l' },
  { k: 'c1', r: true, t: 'sokszog', p: ['A', 'C', 'B'], fill: 'kek', op: 0.3, szin: 'blue' }, { k: 'c1', r: true, t: 'pont', p: 'C', nev: 'C', d: 'f' },
  { k: 'd1', r: true, t: 'derek', c: 'C', a: 'A', b: 'B', szin: 'red', m: 30 },
  { k: 'tobb', r: true, t: 'szak', a: 'A', b: 'C2', szagg: true }, { k: 'tobb', r: true, t: 'szak', a: 'C2', b: 'B', szagg: true }, { k: 'tobb', r: true, t: 'derek', c: 'C2', a: 'A', b: 'B', szin: 'red' },
  { k: 'tobb', r: true, t: 'szak', a: 'A', b: 'C3', szagg: true }, { k: 'tobb', r: true, t: 'szak', a: 'C3', b: 'B', szagg: true }, { k: 'tobb', r: true, t: 'derek', c: 'C3', a: 'A', b: 'B', szin: 'red' },
  { k: 'oc', r: true, t: 'szak', a: 'O', b: 'C', szin: 'red' }, { k: 'oc', r: true, t: 'vonas', a: 'O', b: 'A' }, { k: 'oc', r: true, t: 'vonas', a: 'O', b: 'B' }, { k: 'oc', r: true, t: 'vonas', a: 'O', b: 'C' },
  { k: 'al', r: true, t: 'szog', c: 'A', a: 'B', b: 'C', r: 56, nev: 'α', szin: 'amber' }, { k: 'al', r: true, t: 'szog', c: 'C', a: 'A', b: 'O', r: 48, nev: 'α', szin: 'amber' },
  { k: 'be', r: true, t: 'szog', c: 'B', a: 'C', b: 'A', r: 56, nev: 'β', szin: 'green' }, { k: 'be', r: true, t: 'szog', c: 'C', a: 'O', b: 'B', r: 70, nev: 'β', szin: 'green' },
], 'félkör az AB átmérő fölött, rajta C pont, derékszöggel', 640);

// ---- 7. dia: a fejtörő (asztallap, derékszögű vonalzó) ----
const F = { O, C: p(O, 5, 205), A: p(O, 5, 60), B: p(O, 5, 240), C2: p(O, 5, 345), D: p(O, 5, 140), E: p(O, 5, 320) };
const vonalzo = (c, a, b, k) => [
  { k, r: true, t: 'szak', a: c, b: a, ki: [0, 1.3], szin: '#b98a3a', w: 16 }, { k, r: true, t: 'szak', a: c, b: b, ki: [0, 1.3], szin: '#b98a3a', w: 16 },
  { k, r: true, t: 'derek', c, a, b, m: 34 }];
const FEJTORO = GR('f', { bb: [-7, 7, -7, 7], P: F }, [
  { t: 'kor', c: O, r: 5, szin: '#b98a3a', fill: '#f3dfb8', op: 0.9 },
  ...vonalzo('C', 'A', 'B', 'v1'),
  { k: 'ab', r: true, t: 'pont', p: 'A', nev: 'A', d: 'fj', szin: 'red' }, { k: 'ab', r: true, t: 'pont', p: 'B', nev: 'B', d: 'lb', szin: 'red' },
  { k: 'ab', r: true, t: 'szak', a: 'A', b: 'B', szin: 'red', szagg: true },
  ...vonalzo('C2', 'D', 'E', 'v2'),
  { k: 'de', r: true, t: 'pont', p: 'D', nev: 'D', d: 'fb', szin: 'blue' }, { k: 'de', r: true, t: 'pont', p: 'E', nev: 'E', d: 'lj', szin: 'blue' },
  { k: 'de', r: true, t: 'szak', a: 'D', b: 'E', szin: 'blue', szagg: true },
  { k: 'o', r: true, t: 'pont', p: 'O', nev: 'O', d: 'j', pr: 12, szin: 'purple' },
], 'kör alakú asztallap, a derékszögű vonalzó csúcsa a kerületen', 520);

// ---- 8. dia: derékszögű háromszög köré írt köre (6, 8, 10) ----
const KORE = GR('k', { bb: [-6.2, 6.2, -5.6, 6.2], P: { O, A: [-5, 0], B: [5, 0], C: [-1.4, 4.8] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.3, szin: 'blue' }, { t: 'derek', c: 'C', a: 'A', b: 'B', szin: 'red' },
  { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' }, { t: 'pont', p: 'C', nev: 'C', d: 'f' },
  { t: 'tx', p: [-3.2, 2.4], s: '6', d: [-24, -6] }, { t: 'tx', p: [1.8, 2.4], s: '8', d: [22, -6] },
  { k: 'o', r: true, t: 'pont', p: 'O', nev: 'O', d: 'l', szin: 'purple' }, { k: 'o', r: true, t: 'vonas', a: 'A', b: 'O' }, { k: 'o', r: true, t: 'vonas', a: 'O', b: 'B' },
  { k: 'kor', r: true, t: 'kor', c: O, r: 5, szin: 'purple' },
  { k: 'sc', r: true, t: 'szak', a: 'O', b: 'C', szin: 'red', szagg: true }, { k: 'sc', r: true, t: 'tx', p: [-0.7, 2.4], s: '5', d: [22, 8], szin: 'red' },
], 'derékszögű háromszög 6 és 8 befogóval, köré írt kör az átfogó felezőpontja körül', 540);

// ---- 9–10. dia: középponti és kerületi szög ----
const KK = { O, A: p(O, 5, 212), B: p(O, 5, 328), C: p(O, 5, 100), C2: p(O, 5, 35), C3: p(O, 5, 160), D: p(O, 5, 270) };
const KOZEPPONTI = GR('s', { bb: [-6.2, 6.2, -6.4, 6.4], P: KK }, [
  { t: 'kor', c: O, r: 5, szin: 'blue' },
  { k: 'iv', r: true, t: 'iv', c: O, r: 5, t1: 212, t2: 328, szin: 'red', w: 10 },
  { t: 'pont', p: 'A', nev: 'A', d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'O', nev: 'O', d: 'f' },
  { k: 'kp', r: true, t: 'szak', a: 'O', b: 'A', szin: 'purple' }, { k: 'kp', r: true, t: 'szak', a: 'O', b: 'B', szin: 'purple' },
  { k: 'kp', r: true, t: 'szog', c: 'O', a: 'A', b: 'B', r: 52, nev: '116°', ld: 38, szin: 'purple' },
  { k: 'ke', r: true, t: 'szak', a: 'C', b: 'A', szin: 'amber' }, { k: 'ke', r: true, t: 'szak', a: 'C', b: 'B', szin: 'amber' }, { k: 'ke', r: true, t: 'pont', p: 'C', nev: 'C', d: 'f' },
  { k: 'ke2', r: true, t: 'szog', c: 'C', a: 'A', b: 'B', r: 64, nev: '58°', szin: 'amber' },
  { k: 'tobb', r: true, t: 'szak', a: 'C2', b: 'A', szagg: true, szin: 'green' }, { k: 'tobb', r: true, t: 'szak', a: 'C2', b: 'B', szagg: true, szin: 'green' },
  { k: 'tobb', r: true, t: 'szog', c: 'C2', a: 'A', b: 'B', r: 56, nev: '58°', szin: 'green' }, { k: 'tobb', r: true, t: 'pont', p: 'C2', nev: 'C′', d: 'fj' },
  { k: 'tobb', r: true, t: 'szak', a: 'C3', b: 'A', szagg: true, szin: 'green' }, { k: 'tobb', r: true, t: 'szak', a: 'C3', b: 'B', szagg: true, szin: 'green' },
  { k: 'tobb', r: true, t: 'szog', c: 'C3', a: 'A', b: 'B', r: 56, nev: '58°', szin: 'green' }, { k: 'tobb', r: true, t: 'pont', p: 'C3', nev: 'C″', d: 'b' },
], 'kör, a piros AB ívhez tartozó középponti és kerületi szögek', 560);

const SZ = { O, A: p(O, 5, 214), B: p(O, 5, 326), C: p(O, 5, 90), D: p(O, 5, 270) };
const SZEMKOZTI = GR('z', { bb: [-6.2, 6.2, -6.6, 6.4], P: SZ }, [
  { t: 'kor', c: O, r: 5, szin: 'blue' },
  { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' }, { t: 'pont', p: 'O', nev: 'O', d: 'f' },
  { k: 'kp', r: true, t: 'szak', a: 'O', b: 'A', szin: 'purple' }, { k: 'kp', r: true, t: 'szak', a: 'O', b: 'B', szin: 'purple' },
  { k: 'kp', r: true, t: 'szog', c: 'O', a: 'A', b: 'B', r: 44, nev: '112°', ld: 34, szin: 'purple' },
  { k: 'c', r: true, t: 'szak', a: 'C', b: 'A', szin: 'amber' }, { k: 'c', r: true, t: 'szak', a: 'C', b: 'B', szin: 'amber' }, { k: 'c', r: true, t: 'pont', p: 'C', nev: 'C', d: 'f' },
  { k: 'c', r: true, t: 'szog', c: 'C', a: 'A', b: 'B', r: 64, nev: '56°', szin: 'amber' }, { k: 'c', r: true, t: 'iv', c: O, r: 5, t1: 214, t2: 326, szin: 'amber', w: 10 },
  { k: 'd', r: true, t: 'szak', a: 'D', b: 'A', szin: 'green' }, { k: 'd', r: true, t: 'szak', a: 'D', b: 'B', szin: 'green' }, { k: 'd', r: true, t: 'pont', p: 'D', nev: 'D', d: 'l' },
  { k: 'd', r: true, t: 'szog', c: 'D', a: 'A', b: 'B', r: 34, nev: '124°', ld: 22, szin: 'green' }, { k: 'd', r: true, t: 'iv', c: O, r: 5, t1: 326, t2: 214, szin: 'green', w: 10 },
], 'kör, az AB húr két oldalán egy-egy kerületi szög', 560);

// ---- 12. dia: körív és körcikk (r = 8 cm, α = 72°) ----
const CIKK = GR('c', { bb: [-5.4, 5.4, -4.8, 5.6] }, [
  { t: 'kor', c: O, r: 4, szin: 'szurke', szagg: true, w: 4 },
  { k: 'cikk', r: true, t: 'cikk', c: O, r: 4, t1: 54, t2: 126, fill: 'sarga' },
  { k: 'cikk', r: true, t: 'szog', c: O, a: p(O, 4, 54), b: p(O, 4, 126), r: 50, nev: '72°', szin: 'purple' },
  { k: 'iv', r: true, t: 'iv', c: O, r: 4, t1: 54, t2: 126, szin: 'red', w: 10 }, { k: 'iv', r: true, t: 'tx', p: p(O, 4.6, 90), s: 'i', szin: 'red' },
  { k: 'r', r: true, t: 'szak', a: O, b: p(O, 4, 54), szin: 'blue', w: 8 }, { k: 'r', r: true, t: 'szak', a: O, b: p(O, 4, 126), szin: 'blue', w: 8 },
  { k: 'r', r: true, t: 'tx', p: p(O, 2.4, 54), s: 'r = 8', d: [56, 10], szin: 'blue' },
  { t: 'pont', p: O, nev: 'O', d: 'l' },
], 'kör, benne egy 72 fokos körcikk, kiemelt ívvel', 520);

// ---- 14. dia: körgyűrű és körszelet ----
const G0 = [-5.2, 0], S0 = [5.3, -3.6];
const GYURU = GR('g', { bb: [-9.8, 9.6, -4.6, 4.6] }, [
  { t: 'gyuru', c: G0, R: 4, r: 2.4, fill: 'sarga' }, { t: 'kor', c: G0, r: 4, szin: 'amber' }, { t: 'kor', c: G0, r: 2.4, szin: 'amber' },
  { k: 'Rr', r: true, t: 'szak', a: G0, b: p(G0, 4, 30), szin: 'red' }, { k: 'Rr', r: true, t: 'tx', p: p(G0, 3.4, 30), s: 'R', d: [-4, -26], szin: 'red' },
  { k: 'Rr', r: true, t: 'szak', a: G0, b: p(G0, 2.4, 230), szin: 'blue' }, { k: 'Rr', r: true, t: 'tx', p: p(G0, 1.4, 230), s: 'r', d: [-22, 8], szin: 'blue' },
  { k: 'sz', r: true, t: 'cikk', c: S0, r: 5.6, t1: 45, t2: 135, fill: '#ffffff00', szin: 'blue' },
  { k: 'tri', r: true, t: 'sokszog', p: [S0, p(S0, 5.6, 45), p(S0, 5.6, 135)], fill: 'kek', op: 0.4, szin: 'blue' }, { k: 'tri', r: true, t: 'derek', c: S0, a: p(S0, 5.6, 45), b: p(S0, 5.6, 135) },
  { k: 'szelet', r: true, t: 'szelet', c: S0, r: 5.6, t1: 45, t2: 135, fill: 'piros', szin: 'red' },
], 'balra körgyűrű, jobbra derékszögű körcikk és a belőle kivágott körszelet', 640);

module.exports = {
  id: 'erettsegi_11_4_kor',
  course: 'Érettségi · 11. Síkgeometria',
  lesson: 'Kör: Thalész-tétel, kerületi szög, körcikk',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a körről lesz szó: Thalész-tétel, kerületi szög és körcikk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Van egy kör alakú asztallapod, és csak egy derékszögű vonalzód. Hogyan találod meg az asztallap középpontját? Körző nincs, mérni sem kell!',
      show: [{ t: 'emoji', e: '📐', at: 0.2 }, { t: 'iras', text: 'Hol a kör középpontja?', at: 0.5 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Ha nem jön az ötlet, ne aggódj: a videó közepén megmutatom, és egy kétezer-hatszáz éves tétel lesz a kulcs.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: a kör részei és az érintő, a Thalész-tétel, a középponti és a kerületi szög, végül a körív, a körcikk és a körgyűrű.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A kör részei, érintő', szo: 'részei' },
        { html: 'Thalész-tétel', szo: 'Thalész' },
        { html: 'Középponti és kerületi szög', szo: 'kerületi' },
        { html: 'Körív, körcikk, körgyűrű', szo: 'körgyűrű' }] } },
    { say: 'Füzetet, tollat, körzőt elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 11. Síkgeometria · 11.4', title: 'Kör: Thalész-tétel, kerületi szög, körcikk', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A kör az elmúlt hét év középszintű feladatsorai közül négyben szerepelt, emelt szinten hatban. Ritkán áll egyedül: legtöbbször egy háromszög vagy egy gyakorlati helyzet része.',
        show: kiemelt('blue', 'Kör a feladatban', 'Középszinten 4, emelt szinten 6 feladatsorban (2020–2026) – általában egy nagyobb feladat része.') },
      { say: 'A leggyakoribb kérdés: egy derékszögű háromszög köré írt köre. A kulcsa a Thalész-tétel, ez jött 2020 októberében, 2021 májusában és 2026 októberében is.',
        show: sor('green', '1', 'derékszögű háromszög köré írt köre: <b>Thalész-tétel</b> – 2020. okt., 2021. máj., 2026. okt.') },
      { say: 'A második: körcikk, körgyűrű, körszelet területe. 2026 májusában egy világítótorony fényének tengeri területe volt a kérdés.',
        show: sor('purple', '2', 'körív, körcikk, körgyűrű, körszelet – pl. 2026. máj.: a világítótorony fénye') },
      { say: 'A harmadik: szögszámítás középponti és kerületi szögekkel. Ez rövid kérdésként is előjön.',
        show: sor('amber', '3', 'középponti és kerületi szög: rövid kérdés az I. részben') },
      { say: 'Egy jó hír: a szelő- és érintőszakaszok tétele 2024 óta nincs a követelmények között, erre nem kell készülnöd.',
        show: jegyzet('A szelő- és érintőszakaszok tétele 2024 óta <b>nem</b> követelmény.') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'A kör részei', steps: [
      { say: 'A kör azoknak a pontoknak a halmaza, amelyek egy adott ponttól, a középponttól, ugyanakkora távolságra vannak. Ez a távolság a sugár.',
        show: [RESZEK, cs('r', { mutat: ['sug'] }), sor('blue', '1', '<b>kör:</b> az O-tól r távolságra lévő pontok')] },
      { say: 'A húr a kör két pontját köti össze. A középponton átmenő húr az átmérő: ez a leghosszabb húr, és kétszer akkora, mint a sugár.',
        show: [cs('r', { mutat: ['hur', 'atm'] }), sor('green', '2', '<b>húr:</b> két körpont között;   <b>átmérő:</b> d = 2r')] },
      { say: 'A szelő két pontban metszi a kört, az érintőnek pedig pontosan egy közös pontja van vele, az érintési pont.',
        show: [cs('r', { mutat: ['szelo', 'eri'] }), sor('purple', '3', '<b>szelő:</b> 2 közös pont;   <b>érintő:</b> 1 közös pont (T)')] },
      { say: 'És a legfontosabb tulajdonság: az érintő merőleges az érintési pontba húzott sugárra. Ezt sokszor használjuk!',
        show: [cs('r', { mutat: ['meroleges'] }), eredmeny('érintő ⊥ OT (az érintési sugár)')] },
      { say: 'Egyenes és kör helyzetét a középpont távolsága dönti el. Ha ez nagyobb a sugárnál, nincs közös pont. Ha egyenlő, érintő. Ha kisebb, szelő.',
        show: sor('amber', '!', 'O távolsága az egyenestől:   &gt; r: 0 pont   = r: érintő   &lt; r: szelő') },
    ] },
    // 4
    { kicker: 'Érintő', title: 'Érintőszakasz külső pontból', steps: [
      { say: 'Egy 5 centi sugarú kör középpontjától 13 centire van a P pont. Húzzunk P-ből érintőt a körhöz! Milyen hosszú az érintőszakasz?',
        show: [ERINTO, cs('e', { mutat: ['e1'] }), sor('blue', '❓', 'r = 5 cm,   OP = 13 cm,   PT₁ = ?')] },
      { say: 'Az ötlet: húzd be az érintési sugarat! Az érintő merőleges rá, így az O, T1, P háromszög derékszögű, az átfogója az OP.',
        show: [cs('e', { mutat: ['sug', 'op'] }), sor('purple', '1', 'OT₁ ⊥ PT₁   ⟶   derékszögű háromszög, átfogó: OP')] },
      { say: 'Pitagorasz-tétel: PT egy négyzet plusz 5 négyzet egyenlő 13 négyzet. Kivonok 25-öt: PT egy négyzet egyenlő 144. Gyököt vonok: az érintőszakasz 12 centi.',
        show: [lev(`PT₁² + ${N(5)}`, N(13), '− 25'), lev('PT₁²', '144', '√'), lev('PT₁', '12 cm'), cs('e', { mutat: ['pt'] })] },
      { say: 'P-ből két érintő húzható, és a két érintőszakasz egyenlő hosszú. Az ábra az OP egyenesre szimmetrikus.',
        show: [cs('e', { mutat: ['e2'] }), sor('blue', '2', 'PT₁ = PT₂   (az OP egyenesre szimmetrikus)')] },
      { say: 'Az O, T1, P, T2 négyszögben két derékszög van, ezért a másik két szög összege 180 fok. Ha a két érintő 60 fokos szöget zár be, a középponti szög 120 fok.',
        show: [cs('e', { mutat: ['szog'] }), jegyzet('∠T₁PT₂ + ∠T₁OT₂ = 180°   (két derékszög a négyszögben)')] },
    ] },
    // 5
    { kicker: 'Húr', title: 'Milyen messze van a húr a középponttól?', steps: [
      { say: 'Egy 13 centi sugarú körben egy húr 24 centi hosszú. Milyen messze van a húr a középponttól?',
        show: [HUR, sor('blue', '❓', 'r = 13 cm,   AB = 24 cm,   m = ?')] },
      { say: 'Kösd össze a középpontot a húr két végével! Mindkettő sugár, tehát az O, A, B háromszög egyenlő szárú.',
        show: [cs('h', { mutat: ['sug'] }), sor('purple', '1', 'OA = OB = r   ⟶   egyenlő szárú háromszög')] },
      { say: 'A középpontból a húrra bocsátott merőleges felezi a húrt. Így két derékszögű háromszöget kapunk, a fél húr 12 centi.',
        show: [cs('h', { mutat: ['mer', 'fel', 'm'] }), sor('purple', '2', 'a merőleges <b>felezi</b> a húrt:   AF = FB = 12 cm')] },
      { say: 'Pitagorasz-tétel: m négyzet plusz 12 négyzet egyenlő 13 négyzet. Kivonok 144-et: m négyzet egyenlő 25. Gyököt vonok: m egyenlő 5. A húr 5 centire van a középponttól.',
        show: [lev(`${N('m')} + ${N(12)}`, N(13), '− 144'), lev(N('m'), '25', '√'), lev('m', '5'), valasz('a húr <b>5 cm</b>-re van a középponttól')] },
      { say: 'Jegyezd meg ezt az összefüggést: a távolság négyzete plusz a fél húr négyzete egyenlő a sugár négyzetével.',
        show: eredmeny(`${N('m')} + ${N('(h/2)')} = ${N('r')}`) },
    ] },
    // 6
    { kicker: 'Thalész-tétel', title: 'Thalész-tétel: derékszög a félkörben', steps: [
      { say: 'Vegyél egy kört, és benne egy AB átmérőt. Válassz a körön egy tetszőleges C pontot, és kösd össze A-val és B-vel!',
        show: [THALESZ, cs('t', { mutat: ['c1'] }), sor('blue', '1', 'AB átmérő, C a körön')] },
      { say: 'A C-nél lévő szög mindig derékszög! Akárhová teszed a C pontot a körön, A és B kivételével.',
        show: [cs('t', { mutat: ['d1', 'tobb'] }), eredmeny('Thalész-tétel:   ∠ACB = 90°')] },
      { say: 'Miért igaz? Húzd be az OC sugarat! OA, OB és OC is sugár, tehát két egyenlő szárú háromszöget kapunk.',
        show: [cs('t', { rejt: ['tobb'], mutat: ['oc'] }), sor('purple', '2', 'OA = OB = OC = r   ⟶   két egyenlő szárú háromszög')] },
      { say: 'Az egyenlő szárú háromszögben az alapon fekvő szögek egyenlők: bal oldalt kétszer alfa, jobb oldalt kétszer béta.',
        show: [cs('t', { mutat: ['al', 'be'] }), sor('purple', '3', 'OAC: két α szög;   OBC: két β szög')] },
      { say: 'Az A, B, C háromszög szögeinek összege: alfa plusz alfa plusz béta plusz béta, vagyis 2 alfa plusz 2 béta egyenlő 180 fok. Osztok 2-vel: alfa plusz béta 90 fok, és éppen ez a C-nél lévő szög.',
        show: [lev('2α + 2β', '180°', ': 2'), lev('α + β', '90° ✓')] },
    ] },
    // 7
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: hol az asztal közepe?', steps: [
      { say: 'És itt a videó eleji kérdés! Hogyan találod meg a kerek asztallap középpontját egy derékszögű vonalzóval? Tedd a vonalzó derékszögű csúcsát az asztal szélére!',
        show: [FEJTORO, cs('f', { mutat: ['v1'] }), sor('blue', '1', 'a derékszög csúcsa a kör kerületén')] },
      { say: 'A két szár ott metszi a kör szélét, ahol egy átmérő két vége van. Ez a Thalész-tétel megfordítása: a derékszög átfogója átmérő. Húzd meg az A, B szakaszt!',
        show: [cs('f', { mutat: ['ab'] }), sor('purple', '2', 'derékszög a körön ⟶ <b>AB átmérő</b>   (Thalész megfordítása)')] },
      { say: 'Tedd le a vonalzót egy másik helyen is! Így kapsz egy második átmérőt, a D, E szakaszt.',
        show: [cs('f', { mutat: ['v2', 'de'] }), sor('purple', '3', 'második helyzet ⟶ <b>DE átmérő</b>')] },
      { say: 'Minden átmérő átmegy a középponton, ezért a két átmérő metszéspontja éppen a középpont.',
        show: [cs('f', { mutat: ['o'] }), valasz('két átmérő metszéspontja: a <b>középpont</b>')] },
    ] },
    // 8
    { kicker: 'Thalész megfordítása', title: 'Derékszögű háromszög köré írt köre', steps: [
      { say: 'A Thalész-tétel megfordítva is igaz: ha egy háromszög derékszögű, akkor a derékszögű csúcs rajta van az átfogó fölé rajzolt körön.',
        show: [KORE, kiemelt('purple', 'Thalész-tétel megfordítása', 'Ha ∠ACB = 90°, akkor C rajta van az AB átmérőjű körön.')] },
      { say: 'Ebből jön az érettségi kedvenc kérdése. A derékszögű háromszög köré írt körének középpontja az átfogó felezőpontja.',
        show: [cs('k', { mutat: ['o', 'kor'] }), sor('blue', '1', 'köré írt kör középpontja = <b>az átfogó felezőpontja</b>')] },
      { say: 'Legyenek a befogók 6 és 8 centisek. Pitagorasz-tétel: 6 négyzet plusz 8 négyzet egyenlő c négyzet, vagyis 100 egyenlő c négyzet. Gyököt vonok: az átfogó 10 centi.',
        show: [lev(`${N(6)} + ${N(8)}`, N('c')), lev('100', N('c'), '√'), lev('10', 'c')] },
      { say: 'A sugár az átfogó fele, vagyis 5 centi.', show: sor('green', '2', `R = ${tort('c', 2)} = ${tort(10, 2)} = <b>5 cm</b>`) },
      { say: 'Bónusz: a derékszögű csúcsból az átfogó felezőpontjába húzott súlyvonal is sugár, tehát szintén az átfogó fele, 5 centi.',
        show: [cs('k', { mutat: ['sc'] }), sor('purple', '3', `súlyvonal az átfogóhoz: s<sub>c</sub> = ${tort('c', 2)} = 5 cm`)] },
      { say: 'Koordinátás feladatnál ugyanez: a kör középpontja az átfogó két végpontjának felezőpontja. Ezt a feladatmegoldó videóban kétszer is látod.',
        show: jegyzet('Koordinátákkal: középpont = az átfogó felezőpontja, sugár = az átfogó fele.') },
    ] },
    // 9
    { kicker: 'Szögek a körben', title: 'Középponti és kerületi szög', steps: [
      { say: 'Nézzük a piros AB ívet! A középponti szög csúcsa a középpont, a szárai a két sugár. Itt 116 fok.',
        show: [KOZEPPONTI, cs('s', { mutat: ['iv', 'kp'] }), sor('purple', '1', '<b>középponti szög:</b> csúcsa O, szárai sugarak – 116°')] },
      { say: 'A kerületi szög csúcsa a körvonalon van, a szárai húrok, és a nyílása ugyanerre az ívre néz.',
        show: [cs('s', { mutat: ['ke'] }), sor('amber', '2', '<b>kerületi szög:</b> csúcsa a körön, szárai húrok')] },
      { say: 'A tétel: az ugyanahhoz az ívhez tartozó kerületi szög a középponti szög fele. Itt 116 fele, 58 fok.',
        show: [cs('s', { mutat: ['ke2'] }), eredmeny('kerületi szög = középponti szög : 2')] },
      { say: 'Ebből következik: ugyanarra az ívre néző kerületi szögek mind egyenlők. Bárhová teszed a csúcsot a nagyobbik íven, mindig 58 fok.',
        show: [cs('s', { mutat: ['tobb'] }), sor('green', '3', 'ugyanarra az ívre néző kerületi szögek <b>egyenlők</b>')] },
      { say: 'A Thalész-tétel is ennek egy esete: a félkörívhez 180 fokos középponti szög tartozik, a kerületi szög ennek fele, 90 fok.',
        show: jegyzet('Thalész: félkör ⟶ 180° : 2 = 90°') },
    ] },
    // 10
    { kicker: 'Szögek a körben', title: 'A húr két oldalán: a szemközti ív', steps: [
      { say: 'Egy körben az A, O, B középponti szög 112 fok. Mekkora az A, C, B szög, ha C a nagyobbik íven van? És az A, D, B szög, ha D a kisebbiken?',
        show: [SZEMKOZTI, cs('z', { mutat: ['kp'] }), sor('blue', '❓', '∠AOB = 112°,   ∠ACB = ?   ∠ADB = ?')] },
      { say: 'A C-nél lévő szög a kisebbik AB ívre néz, ehhez tartozik a 112 fok. A fele 56 fok.',
        show: [cs('z', { mutat: ['c'] }), sor('amber', '1', '∠ACB = 112° : 2 = <b>56°</b>')] },
      { say: 'A D-nél lévő szög viszont a másik, a nagyobbik ívre néz! Ahhoz 360 mínusz 112, vagyis 248 fokos középponti szög tartozik. A fele 124 fok.',
        show: [cs('z', { mutat: ['d'] }), sor('green', '2', '∠ADB = (360° − 112°) : 2 = 248° : 2 = <b>124°</b>')] },
      { say: 'Vedd észre: 56 plusz 124 az 180. A húr két oldalán lévő kerületi szögek összege mindig 180 fok. Az A, C, B, D négyszög húrnégyszög.',
        show: eredmeny('a húr két oldalán: α + γ = 180°   (húrnégyszög)') },
      { say: 'A tipp: kövesd végig a szög két szárát a körig, és nézd meg, melyik ív esik a szög belsejébe. Ahhoz az ívhez tartozó középponti szög felét keresed.',
        show: jegyzet('Melyik ívre néz a szög? Színezd ki az ívet!') },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Az a) részben az AB átmérőjű kör C pontjára a C, A, B szög 34 fok. Mekkora az A, B, C szög? A b) részben a kör sugara 8,5 centi, és A, C egyenlő 8 centi. Milyen hosszú a B, C húr, és mekkora a háromszög területe? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: 'Az AB átmérőjű kör C pontjára:\na)  ∠CAB = 34°.   ∠ABC = ?\nb)  r = 8,5 cm,  AC = 8 cm.   BC = ?   T(ABC) = ?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben: Thalész miatt a C-nél derékszög van. A szögek összege: 34 plusz 90 plusz az A, B, C szög egyenlő 180 fok. Kivonok 124-et: 56 fok.',
        show: [sor('blue', 'a', '∠ACB = 90°   (Thalész)'), lev('34° + 90° + ∠ABC', '180°', '− 124°'), lev('∠ABC', '56°')] },
    ] },
    // 12
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.: a b) rész', steps: [
      { say: 'Jöjjön a b) rész! A C-nél derékszög van, ezért az átfogó az AB átmérő: 2-szer 8,5, az 17 centi. Az egyik befogó AC, 8 centi.',
        show: sor('blue', 'b', 'átfogó: AB = 2 · 8,5 = 17 cm,   befogó: AC = 8 cm') },
      { say: 'Pitagorasz-tétel: BC négyzet plusz 8 négyzet egyenlő 17 négyzet. Kivonok 64-et: BC négyzet egyenlő 225. Gyököt vonok: BC 15 centi.',
        show: [lev(`${N('BC')} + ${N(8)}`, N(17), '− 64'), lev(N('BC'), '225', '√'), lev('BC', '15')] },
      { say: 'A derékszögű háromszög területe a két befogó szorzatának fele: 8-szor 15 per 2, az 60 négyzetcenti.',
        show: [lev('T', `${tort('8 · 15', 2)} = 60`, null, { uj: true }), valasz(`BC = <b>15 cm</b>,   T = <b>60 ${CM2}</b>`)] },
      { say: 'Ha BC-re gyök 8,25 jött ki, a 8,5-öt vetted átfogónak. De az a sugár! Az átfogó az átmérő, 17 centi.', show: jegyzet('Ha BC-re √(8,5² − 8²) jött ki: a sugár helyett az átmérő az átfogó!') },
    ] },
    // 13
    { kicker: 'Körív, körcikk', title: 'Körív hossza és körcikk területe', steps: [
      { say: 'Egy 8 centi sugarú körben vegyünk egy 72 fokos középponti szöget. A hozzá tartozó körív és körcikk a teljes kör hányad része?',
        show: [CIKK, cs('c', { mutat: ['cikk'] }), sor('blue', '1', `72° a teljes kör ${tort(72, 360)} = ${tort(1, 5)} része`)] },
      { say: 'A körív hossza a kerület ennyied része: 2-szer 8-szor pí, szorozva 72 per 360-nal. Ez 16 pí ötöde, 3,2 pí, körülbelül 10,05 centi.',
        show: [cs('c', { mutat: ['iv'] }), lev('i', `2rπ · ${tort('α', '360°')}`), lev('i', `2 · 8π · ${tort(1, 5)}`), lev('i', '3,2π', '≈ 10,05 cm')] },
      { say: 'A körcikk területe a körlap területének ugyanennyied része: 64 pí szorozva egyötöddel, az 12,8 pí, körülbelül 40,21 négyzetcenti.',
        show: [lev('T', `${N('r')}π · ${tort('α', '360°')}`, null, { uj: true }), lev('T', `64π · ${tort(1, 5)}`), lev('T', '12,8π', `≈ 40,21 ${CM2}`)] },
      { say: 'Egy kényelmes képlet: a körcikk területe a sugár szorozva az ívhosszal, osztva 2-vel. Pont olyan, mint a háromszög területe. 8-szor 3,2 pí per 2, az is 12,8 pí.',
        show: eredmeny(`T<sub>cikk</sub> = ${tort('r · i', 2)}`) },
      { say: 'A körcikk kerületéhez ne felejtsd el a két sugarat! 10,05 plusz 16, az 26,05 centi.',
        show: [cs('c', { mutat: ['r'] }), jegyzet('K<sub>cikk</sub> = i + 2r = 10,05 + 16 = 26,05 cm   – a két sugár is a kerület része!')] },
    ] },
    // 14
    { kicker: 'Körív, körcikk', title: 'Visszafelé: a területből a szög', steps: [
      { say: 'Most visszafelé! Egy 9 centi sugarú körcikk területe 27 pí négyzetcenti. Mekkora a középponti szöge, az ívhossza és a kerülete?',
        show: sor('blue', '❓', 'r = 9 cm,   T = 27π cm²,   α = ?   i = ?   K = ?') },
      { say: 'A teljes körlap területe 9 négyzet pí, vagyis 81 pí. Ennek alfa per 360-ad része a körcikk: 81 pí szorozva alfa per 360, egyenlő 27 pí.',
        show: lev(`81π · ${tort('α', '360°')}`, '27π', ': 81π') },
      { say: 'Osztok 81 píval: alfa per 360 egyenlő egyharmad. Szorzok 360 fokkal: alfa egyenlő 120 fok.', show: [lev(tort('α', '360°'), tort(1, 3), '· 360°'), lev('α', '120°')] },
      { say: 'Az ívhossz a kerület harmada: 18 pí per 3, az 6 pí, körülbelül 18,85 centi. A körcikk kerületéhez hozzáadom a két sugarat: 6 pí plusz 18, körülbelül 36,85 centi.',
        show: [lev('i', `18π · ${tort(1, 3)} = 6π`, '≈ 18,85 cm', { uj: true }), lev('K', '6π + 2 · 9', '≈ 36,85 cm')] },
    ] },
    // 15
    { kicker: 'Körív, körcikk', title: 'Ívhossz és terület radiánban', steps: [
      { say: 'Ha a szöget radiánban adják meg, még rövidebbek a képletek: az ív a sugár szorozva a szöggel, a terület a sugár négyzetének fele szorozva a szöggel. A 120 fok kétharmad pí.',
        show: eredmeny(`radiánban:   i = r · α        T = ${tort(1, 2)} ${N('r')} · α        (120° = ${tort('2π', 3)})`) },
      { say: 'Ellenőrizzük az előző feladatot radiánban! A sugár 9, a szög kétharmad pí. Az ív: 9-szer kétharmad pí, az 6 pí. Ugyanaz jött ki!',
        show: [lev('i', `9 · ${tort('2π', 3)}`), lev('i', '6π ✓')] },
      { say: 'A terület: egyketted-szer 81-szer kétharmad pí, az 27 pí. Ez is stimmel!', show: [lev('T', `${tort(1, 2)} · 81 · ${tort('2π', 3)}`, null, { uj: true }), lev('T', '27π ✓')] },
    ] },
    // 16
    { kicker: 'Körgyűrű, körszelet', title: 'Körgyűrű', steps: [
      { say: 'A körgyűrű két közös középpontú kör közötti rész. A területe a nagy körlap mínusz a kis körlap.',
        show: [GYURU, cs('g', { mutat: ['Rr'] }), eredmeny(`T<sub>gyűrű</sub> = ${N('R')}π − ${N('r')}π = π(${N('R')} − ${N('r')})`)] },
      { say: 'Legyen a külső sugár 5, a belső 3 centi! Pí szorozva 5 négyzet mínusz 3 négyzettel: 25 mínusz 9 az 16, tehát a terület 16 pí, körülbelül 50,27 négyzetcenti.',
        show: [lev('T', `π(${N(5)} − ${N(3)})`), lev('T', 'π(25 − 9)'), lev('T', '16π', `≈ 50,27 ${CM2}`)] },
      { say: 'Vigyázz: nem 5 mínusz 3 a négyzeten! Az csak 4 pí lenne.', show: jegyzet(`π(R − r)<sup>2</sup> = 4π <b>rossz</b>! Előbb négyzetre emelj, aztán vonj ki.`) },
    ] },
    // 17
    { kicker: 'Körgyűrű, körszelet', title: 'Körszelet', steps: [
      { say: 'A körszelet egy körív és a húrja közötti rész. Az ábrán jobb oldalt látod. A területe: a körcikk területéből kivonjuk a háromszöget, amelyet a két sugár és a húr alkot.',
        show: [GYURU, cs('g', { mutat: ['sz', 'tri', 'szelet'] }), eredmeny('T<sub>szelet</sub> = T<sub>cikk</sub> − T<sub>háromszög</sub>')] },
      { say: 'Nézzük egy 6 centi sugarú kör negyedét! A körcikk 36 pí per 4, a derékszögű háromszög 6-szor 6 per 2. A körszelet tehát 9 pí mínusz 18, körülbelül 10,27 négyzetcenti.',
        show: [sor('blue', '•', 'r = 6 cm,   α = 90°'), lev('T', `${tort('36π', 4)} − ${tort('6 · 6', 2)}`), lev('T', '9π − 18', `≈ 10,27 ${CM2}`)] },
      { say: 'Más szögnél a háromszög területéhez a magasságát Pitagorasz-tétellel vagy szögfüggvénnyel számolod. Ezt a feladatmegoldó videóban, a világítótoronynál látod.',
        show: jegyzet('Nem derékszögnél a háromszög magassága kell: Pitagorasz vagy szögfüggvény (12. témakör).') },
    ] },
    // 18
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: átmérőt adnak meg, és azzal számolsz sugár helyett. Egy 20 centis pizza sugara 10 centi.',
        show: sor('red', '1', '„20 cm átmérőjű” ⟶ r = <b>10 cm</b>: írd ki külön!') },
      { say: 'A második: felcseréled a középponti és a kerületi szöget. A középponti a nagyobb, a kétszerese.',
        show: sor('red', '2', 'középponti = 2 · kerületi   (nem fordítva!)') },
      { say: 'A harmadik: a húr két oldalán lévő kerületi szögeket egyenlőnek veszed. Azok kiegészítik egymást 180 fokra.',
        show: sor('red', '3', 'a húr két oldalán: α + γ = 180°,   nem α = γ') },
      { say: 'A negyedik: körgyűrűnél R mínusz r a négyzeten. A helyes: R négyzet mínusz r négyzet.',
        show: sor('red', '4', `π(${N('R')} − ${N('r')}),   nem π(R − r)<sup>2</sup>`) },
      { say: 'Az ötödik: a körcikk kerületéből lehagyod a két sugarat.',
        show: sor('red', '5', 'K<sub>cikk</sub> = i + 2r,   nem csak i') },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Az a) részben egy körgyűrű külső sugara 10, a belső 6 centi. Mekkora a területe? A b) részben egy 12 centi sugarú kör 60 fokos körcikkének mekkora az ívhossza, a területe és a kerülete? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  Körgyűrű: R = 10 cm,  r = 6 cm.   T = ?\nb)  Körcikk: r = 12 cm,  α = 60°.   i = ?   T = ?   K = ?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben: pí szorozva 10 négyzet mínusz 6 négyzettel. 100 mínusz 36 az 64, tehát 64 pí, körülbelül 201,06 négyzetcenti.',
        show: [lev('T', `π(${N(10)} − ${N(6)})`), lev('T', 'π(100 − 36)'), lev('T', '64π', `≈ 201,06 ${CM2}`)] },
      { say: 'Ha 16 pí jött ki, a 10 mínusz 6-ot emelted négyzetre.',
        show: jegyzet('16π? Ez a π(10 − 6)²: előbb négyzetre emelj, aztán vonj ki!') },
    ] },
    // 20
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.: a b) rész', steps: [
      { say: 'A b) részben r egyenlő 12, a szög 60 fok. A 60 fok a teljes kör hatoda.', show: sor('blue', 'b', `r = 12 cm,   ${tort('60°', '360°')} = ${tort(1, 6)}`) },
      { say: 'Az ív a kerület hatoda: 24 pí per 6, az 4 pí, körülbelül 12,57 centi.', show: [lev('i', `2 · 12π · ${tort(1, 6)}`), lev('i', '4π', '≈ 12,57 cm')] },
      { say: 'A terület a körlap hatoda: 144 pí per 6, az 24 pí, körülbelül 75,40 négyzetcenti.', show: [lev('T', `${N(12)}π · ${tort(1, 6)}`, null, { uj: true }), lev('T', '24π', `≈ 75,40 ${CM2}`)] },
      { say: 'A kerület az ív és a két sugár: 4 pí plusz 24, körülbelül 36,57 centi.', show: lev('K', '4π + 2 · 12', '≈ 36,57 cm', { uj: true }) },
      { say: 'Ellenőrzés: a sugár szorozva az ívvel, per 2: 12-szer 4 pí per 2, az 24 pí. Stimmel!', show: sor('green', '✓', `Ellenőrzés: T = ${tort('r · i', 2)} = ${tort('12 · 4π', 2)} = 24π ✓`) },
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Az érintő merőleges az érintési sugárra, a középpontból a húrra bocsátott merőleges felezi a húrt. Mindkettőből derékszögű háromszög lesz, jöhet Pitagorasz.',
        show: sor('blue', '1', `érintő ⊥ sugár;   ${N('m')} + ${N('(h/2)')} = ${N('r')};   PT = √(${N('OP')} − ${N('r')})`) },
      { say: 'Thalész-tétel: az átmérő fölötti félkör minden pontjából az átmérő derékszögben látszik. Megfordítva: a derékszögű háromszög köré írt körének középpontja az átfogó felezőpontja.',
        show: sor('purple', '2', `Thalész: ∠ACB = 90°;   derékszögű háromszögnél R = ${tort('c', 2)}`) },
      { say: 'A kerületi szög a középponti szög fele, ha ugyanarra az ívre néznek. A húr két oldalán a kerületi szögek összege 180 fok.',
        show: sor('amber', '3', 'kerületi = középponti : 2;   a húr két oldalán: α + γ = 180°') },
      { say: 'Körív, körcikk: a teljes kör alfa per 360-ad része. Körgyűrű: pí szorozva R négyzet mínusz r négyzettel. Körszelet: körcikk mínusz háromszög.',
        show: sor('green', '4', `i = 2rπ · ${tort('α', '360°')},   T = ${N('r')}π · ${tort('α', '360°')} = ${tort('r · i', 2)},   π(${N('R')} − ${N('r')}),   cikk − háromszög`) },
      { say: 'A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Megvan a kör! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
