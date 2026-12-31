// Érettségi · Emelt szint · 11. Síkgeometria · 11.7 Síkidomok kerülete és területe · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/11-sikgeometria/07-kerulet-terulet (theory.tsx emelt része); weboldal-kulcs: e-kerulet-terulet.
// Csak elmélet, bizonyítás és kidolgozott minták; a hivatalos feladatok a párjában: ../emelt_feladatmegoldas.
// Visszautalás: T = r · s érintősokszögre – 11.3 emelt; hasonlóság – 11.6; középszintű képletek – ../tananyag; a szinuszos területképlet – 12.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 29. Ábrák: ../abrak117.js (gr).
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const T = require('../abrak117');
const { gr, telj, N, CM2, M2, ELL, oszt, keret } = T;

// széles levezetés: a bal és a jobb hasáb minden sorban ugyanakkora, így egyik sor sem törik meg, és az egyenlőségjelek egymás alatt maradnak
const SZL = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>`, muv, o);
const O = [0, 0], S3 = Math.sqrt(3);
const pontok_ = (L) => L.map(([p, d, o]) => ({ t: 'pont', p, nev: p, d, ...o }));

// ---- 3. dia: a paralelogramma, ha a magasság kívülre esik (a = 4, m = 6) ----
const PP = { A: O, B: [4, 0], C: [11, 6], D: [7, 6], E: [7, 0], F: [11, 0] };
const PARA = gr('p', { bb: [-1.2, 12.4, -1.5, 7.4], P: PP }, [
  { k: 'par', t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'sarga', op: 0.9, szin: 'amber', w: 5 },
  { k: 'm', r: true, t: 'szak', a: 'B', b: 'F', szagg: true }, { k: 'm', r: true, t: 'szak', a: 'D', b: 'E', szin: 'red', szagg: true }, { k: 'm', r: true, t: 'szak', a: 'C', b: 'F', szin: 'red', szagg: true },
  { k: 'm', r: true, t: 'derek', c: 'E', a: 'D', b: 'F', m: 22 }, { k: 'm', r: true, t: 'derek', c: 'F', a: 'C', b: 'E', m: 22 }, { k: 'm', r: true, t: 'tx', p: [11, 3], s: 'm', d: [24, 0], szin: 'red' },
  { k: 'm', r: true, t: 'pont', p: 'E', nev: 'E', d: 'l' }, { k: 'm', r: true, t: 'pont', p: 'F', nev: 'F', d: 'l' },
  { k: 'h1', r: true, t: 'sokszog', p: ['A', 'E', 'D'], fill: 'kek', op: 0.55, szin: 'blue', w: 6 },
  { k: 'h2', r: true, t: 'sokszog', p: ['B', 'F', 'C'], fill: 'zold', op: 0.55, szin: 'green', w: 6 },
  { k: 'tg', r: true, t: 'sokszog', p: ['E', 'F', 'C', 'D'], fill: 'piros', op: 0.5, szin: 'red', w: 6 },
  { t: 'tx', p: [2, 0], s: 'a', d: [0, 30] }, ...pontok_([['A', 'b'], ['B', 'l'], ['C', 'f'], ['D', 'f']]),
], 'ferde paralelogramma, a magasság talppontja az alapon kívülre esik', 600);

// ---- 4. dia: trapéz egy átlóval, és négyszög merőleges átlókkal ----
const TQ = { A: O, B: [10, 0], C: [7, 5], D: [2, 5], P: [12, 2.5], R: [22, 2.5], Q: [15.5, -0.8], S: [15.5, 6], X: [15.5, 2.5] };
const TRNE = gr('t', { bb: [-1, 23, -2.4, 7.4], P: TQ }, [
  { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'kek', op: 0.35 }, { t: 'tx', p: [5, 0], s: 'a', d: [0, 28] }, { t: 'tx', p: [4.5, 5], s: 'c', d: [0, -26] },
  { k: 'a1', r: true, t: 'sokszog', p: ['A', 'B', 'C'], fill: 'sarga', op: 0.8, szin: 'amber' }, { k: 'a1', r: true, t: 'szak', a: 'C', b: [7, 0], szin: 'red', szagg: true }, { k: 'a1', r: true, t: 'tx', p: [7, 1.7], s: 'm', d: [-20, 0], szin: 'red', m: 32 },
  { k: 'a2', r: true, t: 'sokszog', p: ['A', 'C', 'D'], fill: 'zold', op: 0.7, szin: 'green' },
  { k: 'n', r: true, t: 'sokszog', p: ['P', 'Q', 'R'], fill: 'sarga', op: 0.8, szin: 'amber' }, { k: 'n', r: true, t: 'sokszog', p: ['P', 'R', 'S'], fill: 'zold', op: 0.7, szin: 'green' },
  { k: 'n', r: true, t: 'szak', a: 'P', b: 'R', szin: 'purple', w: 6 }, { k: 'n', r: true, t: 'szak', a: 'Q', b: 'S', szin: 'red', szagg: true }, { k: 'n', r: true, t: 'derek', c: 'X', a: 'R', b: 'S', m: 18 },
  { k: 'n', r: true, t: 'tx', p: [18.7, 2.5], s: 'e', d: [0, 22], szin: 'purple', m: 32 }, { k: 'n', r: true, t: 'tx', p: [15.5, 4], s: 'f₁', d: [-24, 0], szin: 'red', m: 30 }, { k: 'n', r: true, t: 'tx', p: [15.5, 1], s: 'f₂', d: [-24, -4], szin: 'red', m: 30 },
], 'trapéz egy átlóval két háromszögre bontva, mellette négyszög merőleges átlókkal', 640);

// ---- 5–7. dia: a 17, 25, 28 oldalú háromszög ----
const HE = { A: O, B: [28, 0], C: [20, 15], F: [20, 0], I: [18, 6], M: [14, 65 / 30], K: [8, 65 / 15 - 15] };
const alapH = [{ t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.4, w: 6 }, ...pontok_([['A', 'b'], ['B', 'j'], ['C', 'f']])];
const HERON = gr('h', { bb: [-3, 31, -3.4, 18.4], P: HE }, [
  ...alapH, { t: 'tx', p: [14, 0], s: 'c = 28', d: [-20, 32] }, { t: 'tx', p: [10, 7.5], s: 'b = 25', d: [-52, -18] }, { t: 'tx', p: [24, 7.5], s: 'a = 17', d: [54, -8] },
  { k: 'm', r: true, t: 'szak', a: 'C', b: 'F', szin: 'red', szagg: true }, { k: 'm', r: true, t: 'derek', c: 'F', a: 'C', b: 'B' }, { k: 'm', r: true, t: 'tx', p: [20, 11.6], s: '15', d: [-20, 14], szin: 'red', m: 32 },
  { k: 'kor', r: true, t: 'kor', c: 'I', r: 6, szin: 'green' }, { k: 'kor', r: true, t: 'szak', a: 'I', b: [18, 0], szin: 'green' }, { k: 'kor', r: true, t: 'pont', p: 'I', szin: 'green' }, { k: 'kor', r: true, t: 'tx', p: [18, 3], s: 'r', d: [-18, 0], szin: 'green' },
], '17, 25, 28 centis háromszög magassággal és beírt körrel', 620);
const BIZ = gr('b', { bb: [-3, 31, -3.4, 18.4], P: HE }, [
  ...alapH, { t: 'tx', p: [10, 7.5], s: 'b', d: [-24, -16] }, { t: 'tx', p: [24, 7.5], s: 'a', d: [24, -10] },
  { t: 'szak', a: 'C', b: 'F', szin: 'red', szagg: true }, { t: 'derek', c: 'F', a: 'C', b: 'B' }, { t: 'tx', p: [20, 6], s: 'm', d: [-24, 0], szin: 'red' },
  { k: 'x', r: true, t: 'szak', a: 'A', b: 'F', szin: 'purple', w: 8 }, { k: 'x', r: true, t: 'tx', p: [10, 0], s: 'x', d: [0, 30], szin: 'purple' }, { k: 'x', r: true, t: 'tx', p: [24, 0], s: 'c − x', d: [0, 30], szin: 'amber' },
], 'háromszög a c oldalhoz tartozó magassággal, a talppont x és c mínusz x részre osztja a c oldalt', 600);
const KORE = gr('k', { bb: [-3.4, 31.4, -14.4, 18.6], P: HE }, [
  { t: 'kor', c: 'M', r: 170 / 12, szin: 'blue', w: 4 }, ...alapH, { t: 'tx', p: [10, 7.5], s: 'b', d: [-20, -18] }, { t: 'tx', p: [24, 7.5], s: 'a', d: [-22, 6] },
  { k: 'm', r: true, t: 'sokszog', p: ['C', 'F', 'B'], fill: 'zold', op: 0.65, szin: 'green' }, { k: 'm', r: true, t: 'szak', a: 'C', b: 'F', szin: 'red', w: 6 }, { k: 'm', r: true, t: 'derek', c: 'F', a: 'C', b: 'B' }, { k: 'm', r: true, t: 'tx', p: [20, 5], s: 'm', d: [-22, 0], szin: 'red' },
  { k: 'ck', r: true, t: 'sokszog', p: ['C', 'A', 'K'], fill: 'sarga', op: 0.55, szin: 'amber' }, { k: 'ck', r: true, t: 'pont', p: 'K', nev: 'K', d: 'lb' }, { k: 'ck', r: true, t: 'derek', c: 'A', a: 'C', b: 'K' },
  { k: 'ck', r: true, t: 'pont', p: 'M', nev: 'O', d: 'j', m: 32 }, { k: 'ck', r: true, t: 'tx', p: oszt(HE.K, HE.C, 0.2), s: '2R', d: [34, 0], szin: 'purple' },
  { k: 'sz', r: true, t: 'szog', c: 'B', a: 'C', b: 'A', r: 40, nev: 'β', ld: 20, szin: 'red' }, { k: 'sz', r: true, t: 'szog', c: 'K', a: 'C', b: 'A', r: 44, nev: 'β', ld: 20, szin: 'red' },
], 'háromszög a köré írt körével, a C-ből induló átmérővel és magassággal', 560);

// ---- 8. és 10. dia: közös magasság, közös szög (AB = 15, m = 8, T = 60) ----
const KP = { A: O, B: [15, 0], C: [5, 8], D: [6, 0], E: [3.75, 6], G: [5, 0] };
const KOZM = gr('g', { bb: [-1.4, 16.4, -2, 9.8], P: KP }, [
  { k: 't1', t: 'sokszog', p: ['A', 'D', 'C'], fill: 'sarga', op: 0.85, szin: 'amber' }, { k: 't2', t: 'sokszog', p: ['D', 'B', 'C'], fill: 'kek', op: 0.6 },
  ...pontok_([['A', 'b'], ['B', 'j'], ['C', 'f'], ['D', 'l']]), { t: 'tx', p: [3, 0], s: '2x', d: [0, 30] }, { t: 'tx', p: [10.5, 0], s: '3x', d: [0, 30] },
  { k: 'm', r: true, t: 'szak', a: 'C', b: 'G', szin: 'red', szagg: true }, { k: 'm', r: true, t: 'derek', c: 'G', a: 'C', b: 'A', m: 20 }, { k: 'm', r: true, t: 'tx', p: [5, 3.6], s: 'm', d: [-20, 0], szin: 'red', m: 32 },
  { k: 'e', r: true, t: 'tx', p: [2.9, 2], s: '24', szin: 'amber' }, { k: 'e', r: true, t: 'tx', p: [8.8, 2.4], s: '36', szin: 'blue' },
], 'háromszög, az AB oldalt a D pont 2 a 3-hoz arányban osztja', 600);
const KOZSZ = gr('z', { bb: [-1.4, 16.4, -2, 9.8], P: KP }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.4 },
  { k: 'cd', r: true, t: 'szak', a: 'C', b: 'D', szagg: true, szin: 'purple' },
  { k: 'kis', t: 'sokszog', p: ['A', 'D', 'E'], fill: 'sarga', op: 0.85, szin: 'amber', w: 5 }, { t: 'szog', c: 'A', a: 'D', b: 'E', r: 44, nev: 'α', ld: 18, szin: 'red', m: 32 },
  ...pontok_([['A', 'b'], ['B', 'j'], ['C', 'f'], ['D', 'l'], ['E', 'fb']]),
], 'háromszög, a D pont az AB, az E pont az AC oldalon; a kis háromszögnek közös az A-nál lévő szöge', 600);

// ---- 9. dia: súlyvonalak ----
const SV = { A: O, B: [12, 0], C: [4, 9], F: [6, 0], D: [8, 4.5], E: [2, 4.5], S: [16 / 3, 3] };
const HAT = [['A', 'F', 'x', 'sarga'], ['F', 'B', 'x', 'sarga'], ['B', 'D', 'y', 'zold'], ['D', 'C', 'y', 'zold'], ['C', 'E', 'z', 'kek'], ['E', 'A', 'z', 'kek']];
const SULY = gr('s', { bb: [-1.5, 13.5, -1.6, 10.6], P: SV }, [
  ...HAT.map(([a, b, , c]) => ({ t: 'sokszog', p: ['S', a, b], fill: c, op: 0.75, szin: 'ink', w: 4 })),
  ...pontok_([['A', 'b'], ['B', 'j'], ['C', 'f'], ['F', 'l'], ['D', 'fj'], ['E', 'fb']]), { t: 'pont', p: 'S', szin: 'red' },
  ...HAT.map(([a, b, s]) => ({ k: 'xyz', r: true, t: 'tx', p: [(SV[a][0] + SV[b][0] + SV.S[0]) / 3, (SV[a][1] + SV[b][1] + SV.S[1]) / 3], s, m: 40 })),
], 'háromszög a három súlyvonalával, hat kis háromszögre bontva', 560);

// ---- 11. dia: párhuzamosok a harmadolópontokon át ----
const PH = { A: O, B: [12, 0], C: [4, 9] };
PH.P1 = oszt(PH.C, PH.A, 1 / 3); PH.Q1 = oszt(PH.C, PH.B, 1 / 3); PH.P2 = oszt(PH.C, PH.A, 2 / 3); PH.Q2 = oszt(PH.C, PH.B, 2 / 3);
const HARMAD = gr('l', { bb: [-1.5, 13.5, -1.4, 10.6], P: PH }, [
  { t: 'sokszog', p: ['A', 'B', 'Q2', 'P2'], fill: 'kek', op: 0.6 }, { t: 'sokszog', p: ['P2', 'Q2', 'Q1', 'P1'], fill: 'zold', op: 0.6 }, { t: 'sokszog', p: ['P1', 'Q1', 'C'], fill: 'sarga', op: 0.9 },
  ...['P1-P2', 'P2-A', 'C-P1'].map((s) => { const [a, b] = s.split('-'); return { t: 'vonas', a, b }; }), ...pontok_([['A', 'b'], ['B', 'j'], ['C', 'f']]),
  { k: 's1', r: true, t: 'tx', p: [4.2, 6.9], s: 'T₁' }, { k: 's2', r: true, t: 'tx', p: [4.7, 4.5], s: '3T₁' }, { k: 's3', r: true, t: 'tx', p: [5.3, 1.5], s: '5T₁' },
], 'háromszög, az alappal párhuzamos két egyenes három sávra bontja', 560);

// ---- 12. dia: trapéz átlói (20, 12, 8) ----
const TP = { A: O, B: [20, 0], C: [15, 8], D: [3, 8], M: [9.375, 5] };
const TRATL = gr('r', { bb: [-1.8, 21.8, -2.4, 10.2], P: TP }, [
  { t: 'sokszog', p: ['A', 'B', 'M'], fill: 'sarga', op: 0.85 }, { t: 'sokszog', p: ['C', 'D', 'M'], fill: 'sarga', op: 0.5 }, { t: 'sokszog', p: ['B', 'C', 'M'], fill: 'kek', op: 0.6 }, { t: 'sokszog', p: ['A', 'D', 'M'], fill: 'kek', op: 0.6 },
  ...pontok_([['A', 'b'], ['B', 'j'], ['C', 'fj'], ['D', 'fb']]), { t: 'pont', p: 'M' }, { t: 'tx', p: [10, 0], s: 'a = 20', d: [0, 32] }, { t: 'tx', p: [9, 8], s: 'c = 12', d: [0, -26] },
  { k: 'fa', r: true, t: 'tx', p: [9.8, 1.8], s: '50' }, { k: 'fa', r: true, t: 'tx', p: [9.1, 6.9], s: '18', m: 32 }, { k: 'ol', r: true, t: 'tx', p: [4, 4.4], s: '30', szin: 'blue' }, { k: 'ol', r: true, t: 'tx', p: [14.8, 4.4], s: '30', szin: 'blue' },
], 'trapéz a két átlóval, négy háromszögre bontva', 620);

// ---- 13. dia: két adott oldal ----
const CK = T.polar(O, 8, 38), CA = [0, 8];
const KETO = gr('o', { bb: [-9.4, 11.6, -1.7, 9.8] }, [
  { t: 'iv', c: O, r: 8, t1: 0, t2: 180, szin: 'szurke', szagg: true, w: 3 },
  { k: 'fer', t: 'sokszog', p: [O, [10, 0], CK], fill: 'kek', op: 0.6 }, { k: 'fer', t: 'szak', a: CK, b: [CK[0], 0], szin: 'red', szagg: true }, { k: 'fer', t: 'tx', p: [CK[0], CK[1] / 2], s: 'm', d: [22, 10], szin: 'red' }, { k: 'fer', t: 'tx', p: T.kozep(O, CK), s: '8', d: [-10, -24] },
  { k: 'der', r: true, t: 'sokszog', p: [O, [10, 0], CA], fill: 'sarga', op: 0.85, szin: 'amber', w: 5 }, { k: 'der', r: true, t: 'derek', c: O, a: CA, b: [10, 0] }, { k: 'der', r: true, t: 'tx', p: [0, 4], s: 'm = 8', d: [-54, 0], szin: 'red' },
  { t: 'pont', p: O, nev: 'C', d: 'lb' }, { t: 'pont', p: [10, 0], nev: 'B', d: 'l' }, { t: 'tx', p: [5, 0], s: '10', d: [0, 30] },
], '10 és 8 centis oldalak: a harmadik csúcs egy félkörön mozoghat', 620);

// ---- 14. dia: háromszögbe írt téglalap (a = 12, m = 8) ----
const BE = { A: O, B: [12, 0], C: [4, 8] };
const BEIRT = gr('i', { bb: [-1.5, 13.5, -1.9, 9.6], P: BE }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.4 }, { t: 'sokszog', p: [[2, 0], [8, 0], [8, 4], [2, 4]], fill: 'sarga', op: 0.9, szin: 'amber', w: 5 },
  { t: 'tx', p: [5.6, 4], s: 'x', d: [0, 22] }, { t: 'tx', p: [8, 2], s: 'y', d: [-20, 0] }, { t: 'tx', p: [6, 0], s: '12', d: [0, 30] },
  { k: 'm', r: true, t: 'szak', a: 'C', b: [4, 4], szin: 'red', szagg: true }, { k: 'm', r: true, t: 'tx', p: [4, 5.4], s: '8 − y', d: [46, 0], szin: 'red', m: 32 },
  ...pontok_([['A', 'b'], ['B', 'j'], ['C', 'f']]),
], 'háromszög, az egyik oldalára állított beírt téglalappal', 560);

// ---- 15. dia: a fejtörő – 120 m kerületű alakzatok ----
const DR = 60 / Math.PI;
const DIDO = gr('d', { bb: [-3, 97, -9, 93] }, [
  { k: 'd3', r: true, t: 'sokszog', p: [[2, 55], [42, 55], [22, 55 + 20 * S3]], fill: 'kek' }, { k: 'd3', r: true, t: 'tx', p: [22, 55], s: '693', d: [0, 26] },
  { k: 'd4', r: true, t: 'sokszog', p: [[58, 55], [88, 55], [88, 85], [58, 85]], fill: 'zold', szin: 'green' }, { k: 'd4', r: true, t: 'tx', p: [73, 55], s: '900', d: [0, 26] },
  { k: 'd6', r: true, t: 'sokszog', p: T.szabalyos(6, 20, 0, [22, 1 + 10 * S3]), fill: 'lila', szin: 'purple' }, { k: 'd6', r: true, t: 'tx', p: [22, 1], s: '1039', d: [0, 26] },
  { k: 'd0', r: true, t: 'kor', c: [73, 1 + DR], r: DR, fill: 'sarga', op: 0.9, szin: 'amber' }, { k: 'd0', r: true, t: 'tx', p: [73, 1], s: '1146', d: [0, 26] },
], 'azonos kerületű szabályos háromszög, négyzet, szabályos hatszög és kör', 560);

module.exports = {
  id: 'erettsegi_11_7_emelt_kerulet_terulet',
  course: 'Érettségi · Emelt szint · 11. Síkgeometria',
  lesson: 'Terület: bizonyítások, Hérón, területarányok, szélsőérték',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma emelt szinten folytatjuk a területet: bizonyítunk, arányokat keresünk, és megnézzük, mikor a legnagyobb.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő, egy legenda! Didó hercegnő annyi földet kapott a tengerparton, amennyit egy ökörbőrrel körbe tud keríteni. Vékony csíkokra vágta, és hosszú szíjat kötött belőle. Ha a szíj 120 méter, milyen alakú telket kerítsen vele, hogy a legnagyobb legyen?',
      show: [{ t: 'emoji', e: '👑', at: 0.08 }, { t: 'iras', text: 'K = 120 m:  melyik alak a legnagyobb?', at: 0.6 }, { t: 'jel', text: '?', at: 0.92 }] },
    { say: 'Háromszög, négyzet, hatszög, vagy valami más? A választ a videó végén számokkal is megnézzük.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'A témák: a képletek bizonyítása, a Hérón-képlet, a területarányok és a legnagyobb terület.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A képletek bizonyítása', szo: 'bizonyítása' }, { html: 'Hérón-képlet, r és R', szo: 'Hérón' },
        { html: 'Területarányok', szo: 'területarányok' }, { html: 'A legnagyobb terület', szo: 'legnagyobb' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 11.7', title: 'Terület: bizonyítások, Hérón, területarányok, szélsőérték', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Tizenhárom emelt szintű feladatsorból tízben volt kerület- vagy területszámítás. Ez az egyik legbiztosabb téma.',
        show: kiemelt('purple', 'Terület az emelt szintű feladatsorokban', '13-ból 10 alkalommal (2020–2026): körívvel határolt tartomány, ötszög, területarány') },
      { say: 'Az írásbelin összetett síkidomok jönnek: felbontás, körcikk, körszelet, sokszor szögfüggvénnyel.', show: sor('blue', '1', 'írásbeli: több lépéses felbontás, körcikk, körszelet') },
      { say: 'Külön feladattípus a területarány: hányadrésze egy kis háromszög az egésznek? Itt sokszor egyetlen hosszt sem kell kiszámolni.', show: sor('green', '2', 'területarány: <b>hányadrésze</b>? – hosszak nélkül is megy') },
      { say: 'A szóbelin pedig a területképletek bizonyítását kérhetik. Ezzel kezdünk.', show: sor('purple', '3', 'szóbeli: a területképletek <b>bizonyítása</b>') },
    ] },
    // 3
    { kicker: 'Bizonyítás', title: 'A paralelogramma, ha a magasság kívülre esik', steps: [
      { say: 'A téglalap területéből indulunk: a-szor b. A középszintű videóban levágtunk egy háromszöget, és áttoltuk. De mi van, ha a paralelogramma ennyire ferde, és a magasság talppontja kívülre esik?',
        show: [PARA, sor('blue', '1', 'kiindulás: téglalap, T = a · b.   Itt nem lehet levágni!')] },
      { say: 'Bocsáss merőlegest D-ből és C-ből az alap egyenesére! A talppontok E és F. Az E, F, C, D téglalap, az oldalai a és m.',
        show: [cs('p', { mutat: ['m'] }), sor('purple', '2', 'EFCD téglalap: EF = a, magassága m')] },
      { say: 'Az A, E, D és a B, F, C háromszög egybevágó: derékszögűek, az átfogójuk egyenlő, és az egyik befogójuk m.',
        show: [cs('p', { mutat: ['h1', 'h2'] }), sor('green', '3', 'AED ≅ BFC   (derékszög, AD = BC, DE = CF = m)')] },
      { say: 'Az egész A, F, C, D trapézt kétféleképpen rakjuk össze. Paralelogramma plusz a zöld háromszög, vagy téglalap plusz a kék háromszög.',
        show: [cs('p', { rejt: ['h1', 'h2'], mutat: ['tg'] }), sor('amber', '4', 'AFCD = paralelogramma + BFC = téglalap + AED')] },
      { say: 'A két háromszög területe egyenlő, tehát a paralelogramma területe egyenlő a téglalapéval: a-szor m. Ez a bizonyítás minden esetben működik!',
        show: eredmeny('T<sub>paralelogramma</sub> = T<sub>téglalap</sub> = a · m ✓') },
    ] },
    // 4
    { kicker: 'Bizonyítás', title: 'Háromszög és trapéz', steps: [
      { say: 'Innen már gyors a lánc. A háromszöget az egyik oldalának felezőpontjára tükrözöd: paralelogrammát kapsz, a háromszög ennek a fele.',
        show: [TRNE, sor('blue', '1', `háromszög + tükörképe = paralelogramma<br>⟶   T = ${tort('a · m', 2)}`)] },
      { say: 'A trapézt az egyik átlója két háromszögre bontja. Az alapjuk a és c, a magasságuk közös, m. A két területet összeadom.',
        show: [cs('t', { mutat: ['a1', 'a2'] }), sor('green', '2', 'trapéz = két háromszög, közös m magassággal'), lev('T', `${tort('a · m', 2)} + ${tort('c · m', 2)}`, 'kiemelés')] },
      { say: 'Kiemelem az m-et: a plusz c per 2, szorozva m-mel. Ez a trapéz területképlete.', show: lev('T', `${tort('a + c', 2)} · m`) },
    ] },
    // 5
    { kicker: 'Bizonyítás', title: 'Ha az átlók merőlegesek', steps: [
      { say: 'Ha egy konvex négyszög átlói merőlegesek, az e átló két háromszögre bontja. A magasságaik f egy és f kettő, ezek összege f. Összeadom a két területet.',
        show: [{ ...TRNE, id: 't2' }, cs('t2', { mutat: ['a1', 'a2', 'n'] }), sor('purple', '3', 'e ⊥ f:   két háromszög, közös alap: e'), lev('T', `${tort('e · f<sub>1</sub>', 2)} + ${tort('e · f<sub>2</sub>', 2)}`, 'kiemelés')] },
      { say: 'Kiemelem az e felét: e per 2, szorozva f egy plusz f kettővel. A zárójelben éppen f áll, tehát a terület e-szer f per 2.',
        show: [lev('T', `${tort('e', 2)} · (f<sub>1</sub> + f<sub>2</sub>)`, 'f<sub>1</sub> + f<sub>2</sub> = f'), lev('T', tort('e · f', 2))] },
      { say: 'Vedd észre: ehhez a felezés nem kellett, csak a merőlegesség. Ezért deltoidra, rombuszra, négyzetre is igaz.', show: jegyzet('Csak a <b>merőlegesség</b> kell: deltoid, rombusz, négyzet is ilyen.') },
      { say: 'A szóbelin mindig mondd ki, mire építesz: téglalap, paralelogramma, háromszög, trapéz.', show: telj(eredmeny('téglalap ⟶ paralelogramma ⟶ háromszög ⟶ trapéz, négyszög')) },
    ] },
    // 6
    { kicker: 'Hérón-képlet', title: 'Három oldalból terület', steps: [
      { say: 'Egy háromszög oldalai 17, 25 és 28 centisek. Mekkora a területe? A Hérón-képlethez a félkerület kell: 70 fele, 35.',
        show: [HERON, sor('blue', '1', `s = ${tort('17 + 25 + 28', 2)} = <b>35</b>   (a kerület <b>fele</b>!)`)] },
      { say: 'A Hérón-képlet: T egyenlő gyök alatt s-szer s mínusz a, szorozva s mínusz b-vel és s mínusz c-vel. Behelyettesítek: 35-ször 18-szor 10-szer 7.',
        show: [SZL(40, 440)('T', '√(s(s − a)(s − b)(s − c))'), SZL(40, 440)('T', '√(35 · 18 · 10 · 7)')] },
      { say: 'Ez 44 ezer 100. A gyöke pontosan 210.', show: [SZL(40, 440)('T', '√44 100'), SZL(40, 440)('T', '210'), valasz(`T = <b>210 ${CM2}</b>`)] },
    ] },
    // 7
    { kicker: 'Hérón-képlet', title: 'A területből: magasság és beírt kör', steps: [
      { say: 'Ha megvan a terület, minden magasság megvan. A 28 centis oldallal felírva: 28-szor m per 2 egyenlő 210. Szorzok 2-vel: 28-szor m egyenlő 420.',
        show: [{ ...HERON, id: 'h2' }, cs('h2', { mutat: ['m'] }), lev(tort('28 · m<sub>c</sub>', 2), '210', '· 2'), lev('28 · m<sub>c</sub>', '420', ': 28')] },
      { say: 'Osztok 28-cal: a magasság 15 centi.', show: lev('m<sub>c</sub>', '<b>15</b>') },
      { say: 'A beírt kör sugarához a T egyenlő r-szer s képlet kell, ezt a 11.3-as emelt videóban bizonyítottuk. Behelyettesítek: 210 egyenlő r-szer 35. Osztok 35-tel: r egyenlő 6 centi.',
        show: [cs('h2', { mutat: ['kor'] }), lev('T', 'r · s', null, { uj: true }), lev('210', 'r · 35', ': 35'), lev('6', 'r')] },
      { say: 'A magasság tehát 15, a beírt kör sugara 6 centi.', show: valasz('m<sub>c</sub> = <b>15 cm</b>,   r = <b>6 cm</b>') },
      { say: 'A tipikus hiba: 35 helyett 70-et írni. Akkor a gyök alatt hatalmas szám lesz. Ellenőrzés: 28-szor 15 per 2 is 210.', show: ELL(`${tort('28 · 15', 2)} = 210 ✓      (s = 35, nem 70!)`) },
    ] },
    // 8
    { kicker: 'Hérón-képlet', title: 'Miért igaz? Két Pitagorasz-tétel', steps: [
      { say: 'Bizonyítsuk be! A C-ből induló magasság a c oldalt x és c mínusz x részre osztja. Vegyük a leghosszabb oldalt c-nek, így a talppont biztosan belül van. A két derékszögű háromszögből kétféleképpen kapjuk meg az m négyzetet.',
        show: [BIZ, cs('b', { mutat: ['x'] }), sor('blue', '1', `${N('m')} = ${N('b')} − ${N('x')}   és   ${N('m')} = ${N('a')} − ${N('(c − x)')}`)] },
      { say: 'A két jobb oldal egyenlő. Kibontom a négyzetet, vigyázva az előjelekre: b négyzet mínusz x négyzet egyenlő a négyzet mínusz c négyzet plusz 2cx mínusz x négyzet.',
        show: [SZL(240, 330)(`${N('b')} − ${N('x')}`, `${N('a')} − ${N('(c − x)')}`, 'zárójelbontás'), SZL(240, 330)(`${N('b')} − ${N('x')}`, `${N('a')} − ${N('c')} + 2cx − ${N('x')}`, `+ ${N('x')}`)] },
      { say: 'Hozzáadok x négyzetet, és a négyzetes tag kiesik. Aztán hozzáadok c négyzetet, és kivonok a négyzetet: a jobb oldalon csak 2cx marad.',
        show: [SZL(240, 330)(N('b'), `${N('a')} − ${N('c')} + 2cx`, `+ ${N('c')} − ${N('a')}`), SZL(240, 330)(`${N('b')} + ${N('c')} − ${N('a')}`, '2cx', ': 2c')] },
      { say: 'Osztok 2c-vel, és megvan az x.', show: SZL(240, 330)(tort(`${N('b')} + ${N('c')} − ${N('a')}`, '2c'), 'x') },
    ] },
    // 9
    { kicker: 'Hérón-képlet', title: 'A magasság négyzete szorzatként', steps: [
      { say: 'Az m négyzet két négyzet különbsége, ezért szorzattá alakítható: b plusz x-szer b mínusz x. Kiszámoljuk mindkét tényezőt.',
        show: [sor('purple', '2', `${N('m')} = ${N('b')} − ${N('x')} = (b + x)(b − x)`), lev('b + x', `b + ${tort(`${N('b')} + ${N('c')} − ${N('a')}`, '2c')}`, 'közös nevező')] },
      { say: 'Közös nevezőn a számlálóban 2bc plusz b négyzet plusz c négyzet mínusz a négyzet áll. Az első három tag b plusz c a négyzeten.',
        show: [lev('b + x', tort(`2bc + ${N('b')} + ${N('c')} − ${N('a')}`, '2c'), 'teljes négyzet'), lev('b + x', tort(`${N('(b + c)')} − ${N('a')}`, '2c'))] },
      { say: 'A másik tényező ugyanígy megy: 2bc mínusz b négyzet mínusz c négyzet plusz a négyzet per 2c, vagyis a négyzet mínusz b mínusz c a négyzeten, per 2c.',
        show: [lev('b − x', tort(`2bc − ${N('b')} − ${N('c')} + ${N('a')}`, '2c'), 'teljes négyzet', { uj: true }), lev('b − x', tort(`${N('a')} − ${N('(b − c)')}`, '2c'))] },
    ] },
    // 10
    { kicker: 'Hérón-képlet', title: 'Összerakjuk a képletet', steps: [
      { say: 'A terület c-szer m per 2, tehát 4T egyenlő 2-szer c-szer m. Négyzetre emelek: 16-szor T négyzet egyenlő 4-szer c négyzet-szer m négyzet.', show: [SZL(80, 800)('4T', '2cm', 'négyzetre emelés'), SZL(80, 800)(`16${N('T')}`, `4${N('c')}${N('m')}`, `${N('m')} = (b + x)(b − x)`)] },
      { say: 'Az m négyzet helyére beírom a szorzatot. A nevezők szorzata 4-szer c négyzet, ez éppen kiesik, és marad a két számláló szorzata.', show: SZL(80, 800)(`16${N('T')}`, `(${N('(b + c)')} − ${N('a')}) · (${N('a')} − ${N('(b − c)')})`, 'szorzattá alakítás') },
      { say: 'Mindkettő megint két négyzet különbsége. Így négy tényezőt kapunk.', show: SZL(80, 800)(`16${N('T')}`, '(a + b + c)(b + c − a)(a + b − c)(a − b + c)', 'a + b + c = 2s') },
      { say: 'A négy tényező: 2s, 2-ször s mínusz a, 2-ször s mínusz c, 2-ször s mínusz b. Osztok 16-tal, majd gyököt vonok, és készen vagyunk.',
        show: [SZL(80, 800)(`16${N('T')}`, '2s · 2(s − a) · 2(s − c) · 2(s − b)', ': 16'), SZL(80, 800)(N('T'), 's(s − a)(s − b)(s − c)', '√   (T &gt; 0)')] },
      { say: 'Ez a Hérón-képlet.', show: eredmeny('T = √(s(s − a)(s − b)(s − c))   ∎') },
    ] },
    // 11
    { kicker: 'Köré írt kör', title: 'A köré írt kör sugara a területből', steps: [
      { say: 'A beírt kör sugarát a területből kaptuk. És a köré írté? Húzd meg a C-ből induló átmérőt, a másik vége K! Az A-nál Thalész miatt derékszög van.',
        show: [KORE, cs('k', { mutat: ['ck'] }), sor('blue', '1', 'CK = 2R átmérő   ⟶   ∠CAK = 90°')] },
      { say: 'A C-ből induló magasság is derékszöget ad, az alapnál.', show: [cs('k', { mutat: ['m'] }), sor('green', '2', 'm ⊥ AB:   itt is derékszög')] },
      { say: 'A K-nál és a B-nél lévő szög ugyanahhoz az A, C ívhez tartozó kerületi szög, tehát egyenlő. A két derékszögű háromszög hasonló!',
        show: [cs('k', { mutat: ['sz'] }), sor('red', '3', 'azonos íven lévő kerületi szögek ⟶ <b>hasonló</b> háromszögek')] },
      { say: 'Ezért m per a egyenlő b per 2R. Szorzok a-val: a magasság a-szor b per 2R.', show: [lev(tort('m', 'a'), tort('b', '2R'), '· a'), lev('m', tort('ab', '2R'))] },
      { say: 'Ezt beírjuk a területképletbe: c-szer m per 2, vagyis a-szor b-szer c per 4R.', show: [lev('T', tort('c · m', 2), `m = ${tort('ab', '2R')}`, { uj: true }), lev('T', `<b>${tort('abc', '4R')}</b>`)] },
    ] },
    // 12
    { kicker: 'Köré írt kör', title: 'Számoljunk a képlettel!', steps: [
      { say: 'Fejezzük ki a sugarat! T egyenlő abc per 4R. Szorzok 4R-rel, aztán osztok 4T-vel: R egyenlő abc per 4T.',
        show: [{ ...KORE, id: 'k2' }, cs('k2', { mutat: ['ck', 'm'] }), lev('T', tort('abc', '4R'), '· 4R'), lev('4R · T', 'abc', ': 4T'), lev('R', tort('abc', '4T'))] },
      { say: 'A 17, 25, 28-as háromszög területe 210. A három oldal szorzata 11 ezer 900, a nevező 4-szer 210, vagyis 840.', show: [lev('R', tort('17 · 25 · 28', '4 · 210'), null, { uj: true }), lev('R', tort('11 900', 840))] },
      { say: 'A sugár körülbelül 14,17 centi. Ha a B-nél tompaszög van, a két szög 180 fokra egészíti ki egymást, de a számolás ugyanígy megy.', show: valasz('R ≈ <b>14,17 cm</b>') },
    ] },
    // 13
    { kicker: 'Területarányok', title: 'Közös magasság: az alapok aránya számít', steps: [
      { say: 'Az A, B, C háromszög területe 60. A D pont az A, B oldalt 2 a 3-hoz arányban osztja. Mekkora a két rész területe?',
        show: [KOZM, sor('blue', '❓', 'T = 60,   AD : DB = 2 : 3')] },
      { say: 'A két háromszögnek közös a C-ből induló magassága! A területük aránya ezért pontosan az alapok aránya.',
        show: [cs('g', { mutat: ['m'] }), eredmeny(`${tort('T<sub>1</sub>', 'T<sub>2</sub>')} = ${tort('a<sub>1</sub> · m / 2', 'a<sub>2</sub> · m / 2')} = ${tort('a<sub>1</sub>', 'a<sub>2</sub>')}`)] },
      { say: 'Összesen 5 egyenlő rész van. A bal oldali háromszög 60-nak a kétötöde, 24, a jobb oldali a háromötöde, 36.',
        show: [cs('g', { mutat: ['e'] }), sor('green', '✓', `T<sub>1</sub> = ${tort(2, 5)} · 60 = <b>24</b>,   T<sub>2</sub> = ${tort(3, 5)} · 60 = <b>36</b>`)] },
      { say: 'Külön eset, ha D felezőpont: a súlyvonal mindig felezi a területet.', show: sor('purple', '!', 'súlyvonal: 1 : 1   ⟶   <b>felezi</b> a területet') },
      { say: 'Figyelj: a 2 a 3-hoz arány nem azt jelenti, hogy a kis háromszög kétharmada az egésznek! Az egész 5 rész.', show: jegyzet(`2 : 3 ⟶ ${tort(2, 5)} és ${tort(3, 5)},   nem ${tort(2, 3)}!`) },
    ] },
    // 14
    { kicker: 'Területarányok', title: 'Három súlyvonal, hat egyenlő rész', steps: [
      { say: 'Húzd be mindhárom súlyvonalat! Hat kis háromszög keletkezik. Az állítás: mind a hat területe egyenlő.',
        show: [SULY, sor('blue', '❓', 'a hat kis háromszög területe egyenlő – miért?')] },
      { say: 'Az azonos színűek egyenlők, mert közös a súlypontból induló magasságuk, és az alapjuk egyforma, egy oldal fele. Legyenek x, y és z.',
        show: [cs('s', { mutat: ['xyz'] }), sor('purple', '1', 'egyenlő alap, közös magasság:   x, x,  y, y,  z, z')] },
      { say: 'A C, F súlyvonal felezi az egész háromszöget: x plusz 2z egyenlő x plusz 2y. Kivonok x-et, aztán osztok 2-vel: z egyenlő y.',
        show: [sor('purple', '2', 'a CF súlyvonal felezi a területet:'), lev('x + 2z', 'x + 2y', '− x'), lev('2z', '2y', ': 2'), lev('z', 'y')] },
    ] },
    // 15
    { kicker: 'Területarányok', title: 'Hat egyenlő rész: a másik súlyvonal', steps: [
      { say: 'Az A, D súlyvonallal ugyanígy: y plusz 2x egyenlő y plusz 2z. Kivonok y-t, osztok 2-vel: x egyenlő z.',
        show: [{ ...SULY, id: 's2' }, cs('s2', { mutat: ['xyz'] }), sor('purple', '3', 'az AD súlyvonal is felezi:'), lev('y + 2x', 'y + 2z', '− y'), lev('2x', '2z', ': 2'), lev('x', 'z')] },
      { say: 'Mind a hat rész a terület hatoda. A súlypontot csak a csúcsokkal összekötve három egyenlő rész lesz, mindegyik a terület harmada.',
        show: eredmeny(`x = y = z = ${tort('T', 6)}      T<sub>ABS</sub> = T<sub>BCS</sub> = T<sub>CAS</sub> = ${tort('T', 3)}`) },
    ] },
    // 16
    { kicker: 'Területarányok', title: 'Közös szög: két arány szorzata', steps: [
      { say: 'Ugyanaz a háromszög, T egyenlő 60. A D az A, B oldalon van, A, D az A, B kétötöde. Az E az A, C oldalon, A, E az A, C háromnegyede. Mekkora az A, D, E háromszög?',
        show: [KOZSZ, sor('blue', '❓', `AD = ${tort(2, 5)} AB,   AE = ${tort(3, 4)} AC,   T<sub>ADE</sub> = ?`)] },
      { say: 'Két lépésben, közös magassággal! Húzd be a C, D szakaszt. Az A, D, C háromszög az egésznek a kétötöde: 24.',
        show: [cs('z', { mutat: ['cd'] }), sor('purple', '1', `T<sub>ADC</sub> = ${tort(2, 5)} · 60 = 24   (közös magasság C-ből)`)] },
      { say: 'Az A, D, E háromszög ennek a háromnegyede: 18.', show: sor('purple', '2', `T<sub>ADE</sub> = ${tort(3, 4)} · 24 = <b>18</b>   (közös magasság D-ből)`) },
      { say: 'Általánosan: ha két háromszögnek közös egy szöge, a területek aránya a szöget közrefogó oldalak arányainak szorzata.',
        show: eredmeny(`${tort('T<sub>ADE</sub>', 'T<sub>ABC</sub>')} = ${tort('AD', 'AB')} · ${tort('AE', 'AC')} = ${tort(2, 5)} · ${tort(3, 4)} = ${tort(3, 10)}`) },
      { say: 'A maradék négyszög területe 60 mínusz 18, az 42. Négyszögnél szinte mindig ez a leggyorsabb: az egészből vond ki a háromszöget.', show: jegyzet('A DBCE négyszög: 60 − 18 = <b>42</b> – kivonással a leggyorsabb.') },
    ] },
    // 17
    { kicker: 'Területarányok', title: 'Párhuzamos egyenesek: λ²', steps: [
      { say: 'Ha párhuzamost húzol az alappal, a levágott kis háromszög hasonló az egészhez. Hasonlóságnál a terület az arány négyzetével változik, ezt a 11.6-os videóban láttad.',
        show: [HARMAD, sor('blue', '1', 'párhuzamos ⟶ hasonló háromszögek ⟶ a terület λ<sup>2</sup>-szeres')] },
      { say: 'Itt a két szárat a harmadolópontokban kötjük össze. A felső kis háromszög legyen T egy.',
        show: [cs('l', { mutat: ['s1'] }), sor('amber', '2', `λ = ${tort(1, 3)}:   T<sub>1</sub> = ${tort(1, 9)} T`)] },
      { say: 'Kétharmadnál a háromszög 4-szer T egy, ebből a középső sáv 3-szor T egy.', show: [cs('l', { mutat: ['s2'] }), sor('green', '3', `λ = ${tort(2, 3)}:   ${tort(4, 9)} T = 4T<sub>1</sub>   ⟶   középső sáv: 3T<sub>1</sub>`)] },
      { say: 'Az egész 9-szer T egy, tehát az alsó sáv 5-ször T egy. A három sáv aránya 1, 3, 5!', show: [cs('l', { mutat: ['s3'] }), valasz('T<sub>1</sub> : T<sub>2</sub> : T<sub>3</sub> = <b>1 : 3 : 5</b>')] },
      { say: 'Mikor kell négyzetre emelni? Ha az alap és a magasság is változik. Ha a magasság közös, az arány sima.', show: jegyzet('Közös magasság: <b>λ</b>.   Hasonló háromszögek: <b>λ<sup>2</sup></b>.') },
    ] },
    // 18
    { kicker: 'Területarányok', title: 'A trapéz átlói', steps: [
      { say: 'Egy trapéz alapjai 20 és 12, a magassága 8 centi, a területe 128. Az átlók négy háromszögre bontják. Melyik mekkora?',
        show: [TRATL, sor('blue', '❓', `a = 20,  c = 12,  m = 8   ⟶   T = 16 · 8 = 128 ${CM2}`)] },
      { say: 'Az alapokon fekvő két háromszög hasonló, az arányuk 20 a 12-höz, vagyis 5 a 3-hoz. A 8 centis magasság is így oszlik: 5 és 3. A területek 50 és 18.',
        show: [cs('r', { mutat: ['fa'] }), sor('amber', '1', `${tort('20 · 5', 2)} = <b>50</b>,   ${tort('12 · 3', 2)} = <b>18</b>   (arányuk 25 : 9)`)] },
      { say: 'A két oldalsó mindig egyenlő! Az A, B, C és az A, B, D háromszög területe ugyanaz, 80, és mindkettőből ugyanazt az 50-et vesszük el. Marad 30 és 30.',
        show: [cs('r', { mutat: ['ol'] }), sor('blue', '2', `T<sub>ABC</sub> = T<sub>ABD</sub> = ${tort('20 · 8', 2)} = 80`), lev('T<sub>oldalsó</sub>', '80 − 50'), lev('T<sub>oldalsó</sub>', '<b>30</b>')] },
    ] },
    // 19
    { kicker: 'Területarányok', title: 'A trapéz átlói: a mértani közép', steps: [
      { say: 'És egy szép összefüggés! Az alsó és az oldalsó háromszög aránya közös magassággal ugyanaz, mint az oldalsó és a felső háromszög aránya. Legyen az oldalsó területe t!',
        show: [{ ...TRATL, id: 'r2' }, cs('r2', { mutat: ['fa', 'ol'] }), sor('purple', '3', 'T<sub>1</sub>, T<sub>2</sub>: az alapokon,   t: oldalt'), lev(tort('T<sub>1</sub>', 't'), tort('t', 'T<sub>2</sub>'), '· t · T<sub>2</sub>')] },
      { say: 'Szorzok a nevezőkkel: T egy-szer T kettő egyenlő t négyzet. Gyököt vonok: t a két terület mértani közepe.', show: [lev('T<sub>1</sub> · T<sub>2</sub>', N('t'), '√   (t &gt; 0)'), lev('√(T<sub>1</sub>T<sub>2</sub>)', 't')] },
      { say: 'Nálunk 50-szer 18, az 900, a gyöke 30. Stimmel!', show: sor('green', '✓', 't = √(50 · 18) = √900 = 30') },
      { say: 'Az egész trapéz ezért gyök T egy plusz gyök T kettő a négyzeten. Így két részterületből megvan az egész.', show: telj(eredmeny(`T = T<sub>1</sub> + T<sub>2</sub> + 2√(T<sub>1</sub>T<sub>2</sub>) = ${N('(√T<sub>1</sub> + √T<sub>2</sub>)')}      50 + 18 + 60 = 128 ✓`)) },
    ] },
    // 20
    { kicker: 'Szélsőérték', title: 'Két adott oldal: mikor a legnagyobb?', steps: [
      { say: 'Egy háromszög két oldala 10 és 8 centi. Mekkora lehet legfeljebb a területe? A 10 centis oldal legyen az alap. A harmadik csúcs egy 8 centi sugarú körön mozog.',
        show: [KETO, sor('blue', '1', `T = ${tort('10 · m', 2)} = 5m   ⟶   minél nagyobb m kell`)] },
      { say: 'Az m magasság merőleges távolság, ezért nem lehet hosszabb a 8 centis oldalnál.', show: sor('purple', '2', 'm ≤ 8   (a merőleges a legrövidebb út)') },
      { say: 'Egyenlőség akkor van, ha a két oldal merőleges. Ekkor a terület 40 négyzetcenti.',
        show: [cs('o', { rejt: ['fer'], mutat: ['der'] }), valasz(`T<sub>max</sub> = ${tort('10 · 8', 2)} = <b>40 ${CM2}</b>, ha a két oldal <b>merőleges</b>`)] },
      { say: 'Ugyanígy a négyszögnél: adott e és f átlóval a terület legfeljebb e-szer f per 2, és ez éppen a merőleges átlóknál jön ki.', show: sor('green', '3', `négyszög adott átlókkal:   T ≤ ${tort('e · f', 2)},   egyenlőség: e ⊥ f`) },
      { say: 'Egy ilyen feladatnál mindig két dolgot írj le: a becslést, és hogy mikor teljesül az egyenlőség.', show: jegyzet('Két pont jár érte: a <b>becslés</b> ÉS az <b>egyenlőség</b> esete!') },
    ] },
    // 21
    { kicker: 'Szélsőérték', title: 'Háromszögbe írt téglalap: az összefüggés', steps: [
      { say: 'Egy háromszög alapja 12, a magassága 8 centi. Téglalapot írunk bele úgy, hogy az egyik oldala az alapon van. Mekkora lehet legfeljebb a területe?',
        show: [BEIRT, sor('blue', '1', 'a = 12,   m = 8,   T(téglalap) = x · y')] },
      { say: 'A téglalap fölötti kis háromszög hasonló az egészhez, a magassága 8 mínusz y. Az alapok aránya egyenlő a magasságok arányával: x per 12 egyenlő 8 mínusz y per 8.',
        show: [cs('i', { mutat: ['m'] }), sor('purple', '2', 'kis háromszög ~ egész,   magassága 8 − y'), lev(tort('x', 12), tort('8 − y', 8), '· 12')] },
      { say: 'Szorzok 12-vel. 12 per 8 az 1,5, tehát x egyenlő 1,5-ször 8 mínusz y, vagyis 12 mínusz 1,5y.', show: [lev('x', '1,5 · (8 − y)', 'zárójelbontás'), lev('x', '12 − 1,5y')] },
    ] },
    // 22
    { kicker: 'Szélsőérték', title: 'Mikor legnagyobb a téglalap?', steps: [
      { say: 'A terület x-szer y. Beírom az x-et: 12 mínusz 1,5y, szorozva y-nal. Ez 12y mínusz 1,5y négyzet, az y másodfokú függvénye.',
        show: [{ ...BEIRT, id: 'i2' }, cs('i2', { mutat: ['m'] }), SZL(40, 340)('T', 'x · y', 'x = 12 − 1,5y'), SZL(40, 340)('T', '(12 − 1,5y) · y', 'zárójelbontás'), SZL(40, 340)('T', `−1,5${N('y')} + 12y`, 'kiemelés')] },
      { say: 'Alakítsuk teljes négyzetté! Kiemelek mínusz 1,5-öt: y négyzet mínusz 8y marad. Ez y mínusz 4 a négyzeten, mínusz 16.',
        show: [SZL(40, 340)('T', `−1,5(${N('y')} − 8y)`, 'teljes négyzet'), SZL(40, 340)('T', `−1,5(${N('(y − 4)')} − 16)`, 'zárójelbontás')] },
      { say: 'Felbontom a külső zárójelet: mínusz 1,5-ször y mínusz 4 a négyzeten, plusz 24. A négyzetes tag legfeljebb nulla.', show: SZL(40, 340)('T', `−1,5${N('(y − 4)')} + 24`) },
      { say: 'A legnagyobb érték 24, ha y egyenlő 4. Ekkor x egyenlő 12 mínusz 1,5-ször 4, az 6: a téglalap a magasság felénél áll meg.', show: valasz(`T<sub>max</sub> = <b>24 ${CM2}</b>, ha y = 4 cm, x = 6 cm`) },
      { say: 'Érdekes: a háromszög területe 48, a legnagyobb téglalap ennek pontosan a fele. Ez minden háromszögnél így van!', show: jegyzet('A legnagyobb beírt téglalap <b>mindig</b> a háromszög fele.') },
    ] },
    // 23
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: Didó telke', steps: [
      { say: 'És itt a videó eleji kérdés! 120 méter szíj, a legnagyobb telket keressük. A szabályos háromszög oldala 40 méter, a területe 1600 gyök 3 per 4, körülbelül 693 négyzetméter.',
        show: [DIDO, cs('d', { mutat: ['d3'] }), sor('blue', '3', `a = 40:   ${tort('1600√3', 4)} ≈ <b>693 ${M2}</b>`)] },
      { say: 'A négyzet oldala 30 méter, a területe már 900.', show: [cs('d', { mutat: ['d4'] }), sor('green', '4', `a = 30:   ${N(30)} = <b>900 ${M2}</b>`)] },
      { say: 'A szabályos hatszögé 20 méter: hat szabályos háromszög, 600 gyök 3, körülbelül 1039.', show: [cs('d', { mutat: ['d6'] }), sor('purple', '6', `a = 20:   6 · ${tort('400√3', 4)} ≈ <b>1039 ${M2}</b>`)] },
    ] },
    // 24
    { kicker: 'A fejtörő', title: 'Didó telke: a kör', steps: [
      { say: 'Minél több az oldal, annál nagyobb a terület. A határeset a kör, a kerülete 120 méter: 2-ször r-szer pí egyenlő 120. Osztok 2 pível: r egyenlő 60 per pí, körülbelül 19,1 méter.',
        show: [{ ...DIDO, id: 'd2' }, cs('d2', { mutat: ['d3', 'd4', 'd6', 'd0'] }), lev('2rπ', '120', ': 2π'), lev('r', tort(60, 'π')), lev('r', '19,1', null, { jel: '≈' })] },
      { say: 'A területe r négyzet pí: 3600 per pí négyzet, szorozva pível. Egyszerűsítek: 3600 per pí, körülbelül 1146 négyzetméter.',
        show: [lev('T', `${N('r')}π`, null, { uj: true }), lev('T', `${tort(3600, N('π'))} · π`, 'egyszerűsítés π-vel'), lev('T', tort(3600, 'π')), sor('amber', '∞', `kör:   T ≈ <b>1146 ${M2}</b>`)] },
      { say: 'Tehát kör alakú telket kerítsen! Azonos kerületű síkidomok közül a körnek a legnagyobb a területe. Ennek a teljes bizonyítása már egyetemi anyag, a négy számot viszont te is ki tudod számolni.',
        show: valasz('adott kerületnél a <b>kör</b> területe a legnagyobb') },
      { say: 'És ha a tengerpart egyenes, és ott nem kell szíj, akkor félkört érdemes keríteni. Didó a legenda szerint ezt is tudta!', show: jegyzet('A tengerparton: <b>félkör</b> – ott a part az átmérő.') },
    ] },
    // 25
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az a) részben egy háromszög oldalai 10, 17 és 21 centisek. Mekkora a területe, a beírt és a köré írt körének sugara? A b) részben egy trapéz átlói négy háromszögre bontják a trapézt. Az alapokon fekvő kettő területe 36 és 16. Mekkora a trapéz? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `a)  Háromszög: 10 cm, 17 cm, 21 cm.   T = ?   r = ?   R = ?\nb)  Trapéz átlói: az alapokon fekvő háromszögek területe 36 ${CM2} és 16 ${CM2}.   T(trapéz) = ?` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a félkerület 48 fele, 24. A gyök alatt 24-szer 14-szer 7-szer 3, az 7056, a gyöke 84.',
        show: [sor('blue', 'a', `s = ${tort('10 + 17 + 21', 2)} = 24`), lev('T', '√(24 · 14 · 7 · 3)'), lev('T', '√7056'), lev('T', `<b>84</b>`)] },
    ] },
    // 26
    { kicker: 'Gyakorlás', title: 'Most te jössz! – a) a két kör sugara', steps: [
      { say: 'A beírt kör: T egyenlő r-szer s, vagyis 84 egyenlő r-szer 24. Osztok 24-gyel: r egyenlő 3,5 centi.', show: [sor('blue', 'a', `T = 84 ${CM2},   s = 24 cm`), lev('84', 'r · 24', ': 24'), lev('3,5', 'r')] },
      { say: 'A köré írt kör: T egyenlő abc per 4R, vagyis 84 egyenlő 3570 per 4R. Szorzok 4R-rel: 336R egyenlő 3570. Osztok 336-tal: R körülbelül 10,63 centi.',
        show: [lev('84', tort('10 · 17 · 21', '4R'), '· 4R', { uj: true }), lev('336R', '3570', ': 336'), lev('R', '10,63', null, { jel: '≈' })] },
      { say: 'Megvan a két sugár.', show: valasz('r = <b>3,5 cm</b>,   R ≈ <b>10,63 cm</b>') },
    ] },
    // 27
    { kicker: 'Gyakorlás', title: 'Most te jössz! – b) a trapéz', steps: [
      { say: 'A b) részben az oldalsó háromszög területe a másik kettő mértani közepe: 36-szor 16 gyöke, az 24.', show: sor('green', 'b', 'T<sub>oldalsó</sub> = √(36 · 16) = √576 = 24') },
      { say: 'A trapéz a négy háromszög összege: 36 plusz 16 plusz kétszer 24, az 100. Vagy rövidebben: 6 plusz 4 a négyzeten.', show: [lev('T', '36 + 16 + 2 · 24'), lev('T', '100'), valasz(`T = <b>100 ${CM2}</b>   (= ${N('(6 + 4)')})`)] },
      { say: 'Ha 52 jött ki, a két oldalsó háromszöget hagytad le.', show: jegyzet(`52 ${CM2}? Hiányzik a két oldalsó háromszög!`) },
    ] },
    // 28
    { kicker: 'Csapdák', title: 'Tipikus hibák emelt szinten', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a Hérón-képletbe a kerület kerül a félkerület helyére.', show: sor('red', '1', `Hérón és T = r · s:   s a kerület <b>fele</b>`) },
      { say: 'A második: 2 a 3-hoz aránynál kétharmaddal számolsz kétötöd helyett.', show: sor('red', '2', `AD : DB = 2 : 3   ⟶   AD az oldal ${tort(2, 5)} része`) },
      { say: 'A harmadik: hasonló háromszögeknél lemarad a négyzet, vagy közös magasságnál feleslegesen emelsz négyzetre.', show: sor('red', '3', 'hasonló: λ<sup>2</sup>;   közös magasság: λ') },
      { say: 'A negyedik: a szélsőértéknél nem írod le, mikor teljesül az egyenlőség.', show: sor('red', '4', 'szélsőérték: becslés + <b>mikor egyenlő</b>') },
      { say: 'Az ötödik: a bizonyításnál csak azt az esetet nézed, amikor a magasság belül van.', show: sor('red', '5', 'bizonyítás: gondolj a <b>tompaszögű</b> esetre is') },
    ] },
    // 29
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A képletek lánca a téglalapból indul: paralelogramma, háromszög, trapéz.', show: sor('blue', '1', 'téglalap ⟶ paralelogramma ⟶ háromszög ⟶ trapéz') },
      { say: 'Három oldalból Hérón-képlet, a területből pedig megvan a magasság, a beírt és a köré írt kör sugara.', show: sor('purple', '2', `T = √(s(s − a)(s − b)(s − c)) = r · s = ${tort('abc', '4R')}`) },
      { say: 'Területarány: közös magasságnál az alapok aránya, közös szögnél a két arány szorzata, hasonlóságnál az arány négyzete.', show: sor('green', '3', 'közös magasság: λ;   közös szög: λ<sub>1</sub> · λ<sub>2</sub>;   hasonlóság: λ<sup>2</sup>') },
      { say: 'A súlyvonalak hat egyenlő részre bontanak. A trapéz oldalsó háromszögei egyenlők, a másik kettő mértani közepe.', show: sor('amber', '4', `súlyvonalak: 6 · ${tort('T', 6)};   trapéz: T = ${N('(√T<sub>1</sub> + √T<sub>2</sub>)')}`) },
      { say: 'A következő videóban hét emelt szintű érettségi feladat vár. Ügyes voltál, szia!', show: eredmeny('Megvan az emelt szintű terület! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
