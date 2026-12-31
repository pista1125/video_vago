// Érettségi · Emelt szint · 11. Síkgeometria · 11.7 Síkidomok kerülete és területe · EMELT SZINTŰ FELADATMEGOLDÁS
// Hét hivatalos (OH) emelt szintű feladat: 2024. máj. 4. a) (4 p), 2023. máj. 6. b) (5 p), 2024. okt. 4. b) (5 p), 2023. okt. 5. b) (8 p),
// 2022. máj. 3. b) (8 p), 2024. okt. 6. a) (8 p), 2026. okt. 5. a) (10 p) – összesen 48 pont, a pontozás a javítási-értékelési útmutatókból. A házi kihívás saját feladat.
// Csak visszautalás: 2021. okt. 6. a) – 6.4 E; 2023. máj. 3. a), 2026. okt. 3. b) – 11.3 E; 2026. máj. 8. a), 9. a) – 11.4 E.
// Más témakörnek hagyva: 2021. okt. 4. b), 2026. máj. 4. b) – 12 (szinusz-, koszinusztétel); 2020. okt. 4. c), 7. b) – 14 (térgeometria).
// Párja: ../emelt_tananyag (annak példáit nem ismétli). Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 26. Ábrák: ../abrak117.js (gr).
const { sor, jegyzet, eredmeny, valasz, pontok, tort, cs, lev } = require('../../../../engine/elemek');
const T = require('../abrak117');
const { gr, telj, N, CM2, M2, GYF, ELL, KARTYA, ivp, keret, oszt } = T;

// széles levezetés: a bal és a jobb hasáb minden sorban ugyanakkora, így egyik sor sem törik meg, és az egyenlőségjelek egymás alatt maradnak
const SZL = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>`, muv, o);
const O = [0, 0], S3 = Math.sqrt(3), RAD = T.RAD;
const nevek = (L) => L.map(([p, d, o]) => ({ t: 'pont', p, nev: p, d, ...o }));

// ---- 1. feladat: 2024. máj. 4. a) – négyzet átlója (24) ----
const NE = { A: O, B: [24, 0], C: [24, 24], D: [0, 24], F: [12, 0], P: [8, 8], Q: [18, 18] };
const F1 = gr('a', { bb: [-3, 27, -3.2, 27], P: NE }, [
  { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'kek', op: 0.25, w: 6 }, { t: 'szak', a: 'A', b: 'C' },
  { k: 'abc', r: true, t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.6 }, { k: 'afc', r: true, t: 'sokszog', p: ['A', 'F', 'C'], fill: 'zold', op: 0.7, szin: 'green' },
  { k: 'afq', t: 'sokszog', p: ['A', 'F', 'Q'], fill: 'sarga', op: 0.85, szin: 'amber', w: 5 }, { t: 'szak', a: 'F', b: 'P', szin: 'szurke', w: 3 },
  ...nevek([['A', 'lb'], ['B', 'lj'], ['C', 'fj'], ['D', 'fb'], ['F', 'l'], ['P', 'fb'], ['Q', 'fb']]),
], 'négyzet az AC átlóval, az átlón a P és a Q pont, F az AB felezőpontja', 540);

// ---- 2. feladat: 2023. máj. 6. b) – a doboz hálója ----
const F2 = gr('h', { bb: [-1.6, 17.6, -2, 16], P: {} }, [
  { t: 'sokszog', p: [O, [16, 0], [16, 15], [0, 15]], fill: 'piros', op: 0.25, szin: 'red' },
  { t: 'sokszog', p: [[5, 13], [11, 13], [11, 15], [5, 15]], fill: 'sarga', op: 1 }, { t: 'sokszog', p: [[5, 5], [11, 5], [11, 13], [5, 13]], fill: 'sarga', op: 1 }, { t: 'sokszog', p: [[5, 0], [11, 0], [11, 5], [5, 5]], fill: 'sarga', op: 1 },
  { t: 'sokszog', p: [[5, 5], [0, 5], [3, 13], [5, 13]], fill: 'zold', op: 1 }, { t: 'sokszog', p: [[11, 5], [16, 5], [13, 13], [11, 13]], fill: 'zold', op: 1 },
  { t: 'tx', p: [8, 0], s: '16', d: [0, 30] }, { t: 'tx', p: [16, 7.5], s: '15', d: [28, 0] },
  { k: 'm', r: true, t: 'tx', p: [8, 9], s: '6 × 8' }, { k: 'm', r: true, t: 'tx', p: [8, 2.5], s: '6 × 5' }, { k: 'm', r: true, t: 'tx', p: [8, 14], s: '6 × 2', m: 34 },
  { k: 'tr', r: true, t: 'tx', p: [2.5, 5], s: '5', d: [0, 20], szin: 'green', m: 32 }, { k: 'tr', r: true, t: 'tx', p: [4, 13], s: '2', d: [0, -20], szin: 'green', m: 32 }, { k: 'tr', r: true, t: 'tx', p: [3.6, 9], s: '8', szin: 'green', m: 34 }, { k: 'tr', r: true, t: 'tx', p: [12.4, 9], s: '8', szin: 'green', m: 34 },
  { k: 'hu', r: true, t: 'tx', p: [2.5, 2.2], s: '25', szin: 'red' }, { k: 'hu', r: true, t: 'tx', p: [13.5, 2.2], s: '25', szin: 'red' }, { k: 'hu', r: true, t: 'tx', p: [1, 14], s: '10', szin: 'red', m: 32 }, { k: 'hu', r: true, t: 'tx', p: [15, 14], s: '10', szin: 'red', m: 32 },
  { k: 'hu', r: true, t: 'tx', p: [0.9, 10.7], s: '12', szin: 'red', m: 30 }, { k: 'hu', r: true, t: 'tx', p: [15.1, 10.7], s: '12', szin: 'red', m: 30 },
], 'a doboz kiterített hálója egy 16-szor 15-ös téglalapban', 560);

// ---- 3. feladat: 2024. okt. 4. b) – 16, 20, 24 ----
const HA = { A: O, B: [24, 0], C: [15, Math.sqrt(175)], F: [15, 0] };
const F3 = gr('b', { bb: [-2, 26, -2.8, 15.6], P: HA }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'sarga', op: 0.7, w: 6 }, ...nevek([['A', 'b'], ['B', 'j'], ['C', 'f']]),
  { t: 'tx', p: [12, 0], s: 'c = 24', d: [-20, 32] }, { k: 'o', r: true, t: 'tx', p: [7.5, 6.6], s: '20', d: [-26, -18], szin: 'purple' }, { k: 'o', r: true, t: 'tx', p: [19.5, 6.6], s: '16', d: [28, -14], szin: 'purple' },
  { k: 'm', r: true, t: 'szak', a: 'C', b: 'F', szin: 'red', szagg: true }, { k: 'm', r: true, t: 'derek', c: 'F', a: 'C', b: 'B' }, { k: 'm', r: true, t: 'tx', p: [15, 5], s: 'm', d: [-22, 0], szin: 'red' },
], 'háromszög 16, 20 és 24 centis oldalakkal', 580);

// ---- 4. feladat: 2023. okt. 5. b) – ötszög ----
const BF = 10 * S3, X5 = (2 * BF) / (1 + 2 * Math.cos(40 * RAD));
const OT = { A: [0, 10], B: [BF, 0], E: [-BF, 0], F: O }; OT.C = T.polar(OT.B, X5, 220); OT.D = [-OT.C[0], OT.C[1]]; OT.G = [OT.C[0], 0]; OT.H = [OT.D[0], 0];
const otszog = (id) => gr(id, { bb: [-21.5, 21.5, -12.4, 13.6], P: OT }, [
  { k: 'abe', r: true, t: 'sokszog', p: ['A', 'B', 'E'], fill: 'sarga', op: 0.8, szin: 'amber' }, { k: 'trap', r: true, t: 'sokszog', p: ['B', 'C', 'D', 'E'], fill: 'zold', op: 0.6, szin: 'green' },
  keret(['A', 'B', 'C', 'D', 'E'], { szin: 'blue', w: 6 }), { t: 'szak', a: 'E', b: 'B', szagg: true }, ...nevek([['A', 'f'], ['B', 'j'], ['C', 'lj'], ['D', 'lb'], ['E', 'b']]),
  { t: 'tx', p: T.kozep(OT.A, OT.B), s: '20', d: [14, -24] }, { t: 'tx', p: T.kozep(OT.A, OT.E), s: '20', d: [-14, -24] },
  { t: 'szog', c: 'B', a: 'C', b: 'E', r: 46, nev: '40°', ld: 34, szin: 'purple', m: 30 },
  { k: 'af', r: true, t: 'szak', a: 'A', b: 'F', szin: 'red', szagg: true }, { k: 'af', r: true, t: 'derek', c: 'F', a: 'A', b: 'B', m: 20 }, { k: 'af', r: true, t: 'tx', p: [0, 5], s: '10', d: [-24, 0], szin: 'red' }, { k: 'af', r: true, t: 'tx', p: [8, 0], s: '10√3', d: [0, -20], szin: 'amber', m: 32 },
  { k: 'x', r: true, t: 'tx', p: [0, OT.C[1]], s: 'x', d: [0, 26], szin: 'green' }, { k: 'x', r: true, t: 'tx', p: T.kozep(OT.B, OT.C), s: 'x', d: [20, 18], szin: 'green' }, { k: 'x', r: true, t: 'tx', p: T.kozep(OT.D, OT.E), s: 'x', d: [-20, 18], szin: 'green' },
  { k: 'm', r: true, t: 'szak', a: 'C', b: 'G', szin: 'red', szagg: true }, { k: 'm', r: true, t: 'szak', a: 'D', b: 'H', szin: 'red', szagg: true }, { k: 'm', r: true, t: 'derek', c: 'G', a: 'C', b: 'B', m: 18 }, { k: 'm', r: true, t: 'derek', c: 'H', a: 'D', b: 'E', m: 18 }, { k: 'm', r: true, t: 'tx', p: [OT.C[0], -4.6], s: 'm', d: [-22, 0], szin: 'red', m: 34 },
], 'ötszög az EB átlóval háromszögre és húrtrapézra bontva', 600);

// ---- fejtörő: háromszög alakú telek felezése ----
const TEL = { A: O, B: [12, 0], C: [4, 8], P: [3, 0] }; TEL.Q = oszt(TEL.B, TEL.C, 2 / 3);
const FJ = gr('f', { bb: [-1.5, 13.5, -1.8, 9.6], P: TEL }, [
  { k: 'bal', r: true, t: 'sokszog', p: ['A', 'P', 'Q', 'C'], fill: 'zold', op: 0.7 }, { k: 'jobb', r: true, t: 'sokszog', p: ['P', 'B', 'Q'], fill: 'sarga', op: 0.85, szin: 'amber' },
  keret(['A', 'B', 'C'], { szin: 'ink', w: 6 }), ...nevek([['A', 'b'], ['B', 'j'], ['C', 'f'], ['P', 'l', { szin: 'blue' }]]),
  { k: 'pc', r: true, t: 'szak', a: 'P', b: 'C', szin: 'purple', szagg: true }, { k: 'q', r: true, t: 'szak', a: 'P', b: 'Q', szin: 'red', w: 7 }, { k: 'q', r: true, t: 'pont', p: 'Q', nev: 'Q', d: 'fj', szin: 'red' },
  { t: 'tx', p: [1.5, 0], s: '1', d: [0, 26], m: 32 }, { t: 'tx', p: [7.5, 0], s: '3', d: [0, 26], m: 32 },
], 'háromszög alakú telek, az AB oldalon a P kút, innen indul a kerítés', 560);

// ---- 5. feladat: 2022. máj. 3. b) – öntöző ----
const GAM = 90 - (180 - 2 * Math.atan(1.5) / RAD), KE = { D: O, C: [15, 0], B: [15, 10], A: [0, 10], M: T.polar(O, 10, GAM), N: [10, 0] };
const kert = (id) => gr(id, { bb: [-1.6, 16.6, -1.8, 11.8], P: KE }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'lila', op: 0.35, szin: 'szurke' }, { t: 'tx', p: [10.8, 7], s: 'virágágyás', m: 32, szin: 'purple' }, { t: 'sokszog', p: ['A', 'D', 'C'], fill: 'zold', op: 0.6, szin: 'green' },
  { k: 'viz', t: 'cikk', c: O, r: 10, t1: 0, t2: 90, fill: 'kek', op: 0.45, szin: 'blue' },
  { k: 'cdm', r: true, t: 'sokszog', p: ['C', 'D', 'M'], fill: 'sarga', op: 0.6, szin: 'amber' },
  { k: 'cikk', r: true, t: 'cikk', c: O, r: 10, t1: 0, t2: GAM, fill: 'kek', op: 0.8, szin: 'blue' },
  { k: 'mar', r: true, t: 'sokszog', p: [...ivp(O, 10, 0, GAM), KE.C], fill: 'piros', op: 0.95, szin: 'red', w: 5 },
  ...nevek([['A', 'fb'], ['B', 'fj'], ['C', 'lj'], ['D', 'lb']]), { t: 'tx', p: [7.5, 0], s: '15', d: [0, 32] }, { t: 'tx', p: [0, 5], s: '10', d: [-28, 0] },
  { k: 'dm', r: true, t: 'szak', a: 'D', b: 'M', szin: 'red' }, { k: 'dm', r: true, t: 'pont', p: 'M', nev: 'M', d: 'f', szin: 'red' }, { k: 'dm', r: true, t: 'tx', p: T.kozep(O, KE.M), s: '10', d: [6, -22], szin: 'red', m: 32 },
  { k: 'al', r: true, t: 'szog', c: 'A', a: 'D', b: 'C', r: 48, nev: 'α', ld: 18, szin: 'purple' }, { k: 'be', r: true, t: 'szog', c: 'D', a: 'A', b: 'M', r: 44, nev: 'β', ld: 18, szin: 'purple' },
  { k: 'ga', r: true, t: 'szog', c: 'D', a: 'M', b: 'C', r: 92, nev: 'γ', ld: 20, szin: 'red' },
], 'téglalap alakú kert, a füves háromszög derékszögű csúcsából 10 méter sugarú negyedkört locsolnak', 620);

// ---- 6. feladat: 2024. okt. 6. a) – háromszög és körív ----
const KI = { O, A: [12, 0], B: T.polar(O, 12, 75), C: [8, 0], D: T.polar(O, 8, 75) }; KI.F = T.kozep(KI.A, KI.B);
const SZURKE = [[12, 0], KI.B, KI.D, ...ivp(O, 8, 75, 0)];
const iv6 = (id) => gr(id, { bb: [-1.6, 13.6, -1.8, 13.2], P: KI }, [
  { k: 'har', r: true, t: 'sokszog', p: ['O', 'A', 'B'], fill: 'kek', op: 0.5, szin: 'blue' }, { t: 'sokszog', p: SZURKE, fill: '#c9d0de', op: 1, szin: 'ink', w: 4 },
  keret(['O', 'A', 'B'], { szin: 'ink', w: 5 }), { t: 'iv', c: O, r: 8, t1: 0, t2: 75, szin: 'ink', w: 5 },
  { k: 'cikk', r: true, t: 'cikk', c: O, r: 8, t1: 0, t2: 75, fill: 'sarga', op: 0.85 },
  { t: 'szog', c: 'O', a: 'A', b: 'B', r: 46, nev: '75°', ld: 28, szin: 'purple', m: 32 }, ...nevek([['O', 'lb'], ['A', 'lj'], ['B', 'f'], ['C', 'l'], ['D', 'b']]), { t: 'tx', p: [4, 0], s: '8', d: [0, 28] },
  { k: 'of', r: true, t: 'szak', a: 'O', b: 'F', szin: 'red', szagg: true }, { k: 'of', r: true, t: 'derek', c: 'F', a: 'O', b: 'A', szin: 'red' }, { k: 'of', r: true, t: 'pont', p: 'F', nev: 'F', d: 'fj', szin: 'red' },
  { k: 'ker', r: true, t: 'szak', a: 'C', b: 'A', szin: 'red', w: 10 }, { k: 'ker', r: true, t: 'szak', a: 'A', b: 'B', szin: 'red', w: 10 }, { k: 'ker', r: true, t: 'szak', a: 'B', b: 'D', szin: 'red', w: 10 }, { k: 'ker', r: true, t: 'iv', c: O, r: 8, t1: 0, t2: 75, szin: 'red', w: 10 },
  { k: 'ker', r: true, t: 'tx', p: [10, 0], s: '4', d: [0, 28], szin: 'red' }, { k: 'ker', r: true, t: 'tx', p: T.kozep(KI.B, KI.D), s: '4', d: [-24, -6], szin: 'red' },
], 'OAB egyenlő szárú háromszög, az O középpontú 8 centis körív levágja a csúcsát', 540);

// ---- 7. feladat: 2026. okt. 5. a) – Hősök tere ----
const KH = [48, 88], FI = Math.atan2(20, 48) / RAD, HT = { A: [0, 108], D: [96, 108], K: KH, M: [48, 108], N: [48, 140] };
const hosok = (id) => gr(id, { bb: [-24, 116, -14, 150], P: HT }, [
  { t: 'sokszog', p: [O, [96, 0], [96, 108], [0, 108]], fill: 'kek', op: 0.4 }, { t: 'szelet', c: KH, r: 52, t1: FI, t2: 180 - FI, fill: 'sarga', op: 0.85 },
  { t: 'nyil', a: [106, 70], b: [106, 140], szin: 'szurke', w: 3 }, { t: 'nyil', a: [106, 70], b: [106, 0], szin: 'szurke', w: 3 }, { t: 'tx', p: [106, 58], s: '140' }, { t: 'tx', p: [48, 0], s: '96', d: [0, 28] },
  { k: 'kor', r: true, t: 'kor', c: KH, r: 52, szin: 'szurke', szagg: true, w: 3 }, { k: 'kor', r: true, t: 'pont', p: 'K', nev: 'K', d: 'l' }, { k: 'kor', r: true, t: 'pont', p: 'A', nev: 'A', d: 'b' }, { k: 'kor', r: true, t: 'pont', p: 'D', nev: 'D', d: 'fj' },
  { k: 'cikk', r: true, t: 'sokszog', p: ['A', 'K', 'D'], fill: 'lila', op: 0.6, szin: 'purple' },
  { k: 'akm', r: true, t: 'szak', a: 'A', b: 'K', szin: 'red', w: 6 }, { k: 'akm', r: true, t: 'szak', a: 'K', b: 'M', szin: 'red', w: 6 }, { k: 'akm', r: true, t: 'derek', c: 'M', a: 'A', b: 'K', m: 18 }, { k: 'akm', r: true, t: 'pont', p: 'M', nev: 'M', d: 'fj', m: 32, dd: 28 },
  { k: 'akm', r: true, t: 'tx', p: T.kozep([0, 108], KH), s: '52', d: [-8, 22], szin: 'red', m: 32 }, { k: 'akm', r: true, t: 'tx', p: [26, 108], s: '48', d: [0, -18], szin: 'red', m: 32 }, { k: 'akm', r: true, t: 'tx', p: [48, 98], s: '20', d: [24, 0], szin: 'red', m: 32 },
  { k: 'mn', r: true, t: 'szak', a: 'M', b: 'N', szin: 'green', szagg: true }, { k: 'mn', r: true, t: 'pont', p: 'N', nev: 'N', d: 'f', m: 32, dd: 28 }, { k: 'mn', r: true, t: 'tx', p: [48, 124], s: '32', d: [26, 0], szin: 'green', m: 32 }, { k: 'mn', r: true, t: 'tx', p: [0, 54], s: '108', d: [-36, 0], szin: 'green' },
], 'téglalap és a tetejéhez illesztett körszelet, a kör sugara 52 méter', 540);

module.exports = {
  id: 'erettsegi_11_7_emelt_kerulet_terulet_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 11. Síkgeometria',
  lesson: 'Kerület, terület – emelt szintű érettségi feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Ma hét emelt szintű érettségi feladatot oldunk meg a területről, összesen 48 pontért.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Két testvér egy háromszög alakú telket örököl. A közös kút az egyik oldalon van, és ezt az oldalt 1 a 3-hoz arányban osztja. A kúttól induljon az egyenes kerítés, és felezze a telket! Hol érjen véget?',
      show: [{ t: 'emoji', e: '🏡', at: 0.1 }, { t: 'iras', text: 'Kerítés a kúttól: hol felezi a telket?', at: 0.55 }, { t: 'jel', text: '?', at: 0.9 }] },
    { say: 'A választ a negyedik feladat után megkapod. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz területarány a négyzetben, egy doboz hálója, háromszög három oldalból, ötszög, öntözött kert, körív és a Hősök tere.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Területarány, a doboz hálója', szo: 'hálója' }, { html: 'Háromszög és ötszög', szo: 'ötszög' },
        { html: 'Öntözött kert, körív', szo: 'öntözött' }, { html: 'A Hősök tere', szo: 'Hősök' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 11.7', title: 'Kerület, terület – emelt szintű érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Háromszög a négyzet átlóján', steps: [
      KARTYA('Az első 2024 májusából való, 4 pontért. Az A, B, C, D négyzet A, C átlóját a P és a Q pont három szakaszra bontja: A, P, P, Q és Q, C aránya 4, 5, 3. F az A, B oldal felezőpontja. Az A, F, Q háromszög területe hányadrésze a négyzet területének?',
        1, 1, '2024. május · emelt, I. rész, 4. a)', 4, 'Az ABCD négyzet AC átlóját a P és a Q pont három szakaszra bontja, mégpedig úgy, hogy AP : PQ : QC = 4 : 5 : 3 teljesül. Jelölje F a négyzet AB oldalának felezőpontját.\na) Határozza meg, hogy az AFQ háromszög területe hányadrésze az ABCD négyzet területének!'),
      { say: 'Az ötlet: nem kell hosszakat számolni! Közös magasságú háromszögeken át lépegetünk: a négyzettől az A, B, C-ig, onnan az A, F, C-ig, végül az A, F, Q-ig.', show: sor('blue', '💡', 'közös magasság:   négyzet ⟶ ABC ⟶ AFC ⟶ AFQ') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: három lépés', steps: [
      { say: 'Az átló felezi a négyzetet, tehát az A, B, C háromszög a négyzet fele.', show: [F1, cs('a', { rejt: ['afq'], mutat: ['abc'] }), sor('blue', '1', `T<sub>ABC</sub> = ${tort(1, 2)} T`)] },
      { say: 'F az A, B felezőpontja, így a C, F súlyvonal. Az A, F, C háromszög az A, B, C fele.', show: [cs('a', { mutat: ['afc'] }), sor('green', '2', `T<sub>AFC</sub> = ${tort(1, 2)} · ${tort(1, 2)} T = ${tort(1, 4)} T`)] },
      { say: 'Az A, F, Q és az A, F, C háromszögnek közös az F-ből induló magassága. A, Q az átló 12 részéből 9, tehát háromnegyede.',
        show: [cs('a', { rejt: ['abc'], mutat: ['afq'] }), sor('amber', '3', `${tort('AQ', 'AC')} = ${tort('4 + 5', '4 + 5 + 3')} = ${tort(9, 12)} = ${tort(3, 4)}`)] },
      { say: 'A terület tehát háromnegyedszer egynegyed, az három tizenhatod.', show: valasz(`T<sub>AFQ</sub> = ${tort(3, 4)} · ${tort(1, 4)} T = <b>${tort(3, 16)}</b> T`) },
      { say: 'Ellenőrizzük egy 24 egység oldalú négyzeten! A, F 12, a Q magassága 24-nek a háromnegyede, 18. A terület 108, a négyzeté 576. A hányados 3 tizenhatod. Stimmel!',
        show: telj(ELL(`a = 24:   ${tort('12 · 18', 2)} = 108,   ${tort(108, 576)} = ${tort(3, 16)} ✓`)) },
      { say: 'A pontozás: a felezés, a súlyvonal, a háromnegyed és az eredmény 1-1 pont. Vigyázz: ha csak egy konkrét számmal számolsz, írd oda, hogy az arány nem függ az oldaltól, különben pontot veszíthetsz!',
        show: telj(pontok('½: 1 + ¼: 1 + ¾: 1 + 3/16: 1      (konkrét oldallal: indokold, hogy szabad!)')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'A doboz hálója', steps: [
      KARTYA('A második 2023 májusából, 5 pontért. Egy felül nyitott dobozt három téglalap és két derékszögű trapéz határol. Az alja 8-szor 6 centis, két szemközti lapja 6-szor 5, illetve 6-szor 2 centis téglalap. A kiterített hálóját egy 15-ször 16 centis téglalapból vágjuk ki. Hány százalék hulladék keletkezik?',
        2, 1, '2023. május · emelt, II. rész, 6. b)', 5, 'Egy felül nyitott dobozt három téglalap és két derékszögű trapéz határol. A vízszintes síkra illeszkedő lapja 8 cm × 6 cm méretű, két egymással szemközti függőleges síkú lapja pedig 6 cm × 5 cm, illetve 6 cm × 2 cm méretű téglalap. A test kiterített hálóját egy 15 cm × 16 cm-es téglalapból vágjuk ki (ennek oldalai párhuzamosak a test 8 cm × 6 cm-es alaplapjának oldalaival).\nb) Hány százalék hulladék keletkezik?'),
      { say: 'Az ötlet: a hálóban minden lap igazi méretében látszik. Rajzold le, írd rá a méreteket, és add össze a területeket!', show: sor('blue', '💡', 'hulladék % = (téglalap − háló) : téglalap') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: háló és hulladék', steps: [
      { say: 'A teljes téglalap 15-ször 16, az 240 négyzetcenti.', show: [F2, sor('red', '1', `15 · 16 = <b>240 ${CM2}</b>`)] },
      { say: 'A középső oszlop három téglalapja együtt 6 centi széles és 15 magas: 90 négyzetcenti.', show: [cs('h', { mutat: ['m'] }), sor('amber', '2', `6 · (2 + 8 + 5) = 6 · 15 = <b>90 ${CM2}</b>`)] },
      { say: 'A két trapéz párhuzamos oldalai 5 és 2, a magasságuk 8 centi. Egy trapéz 28, a kettő 56.', show: [cs('h', { mutat: ['tr'] }), sor('green', '3', `2 · ${tort('5 + 2', 2)} · 8 = <b>56 ${CM2}</b>`)] },
      { say: 'A háló 146 négyzetcenti, a hulladék 94. Ez a 240-nek körülbelül 39,2 százaléka.', show: [sor('blue', '4', 'háló: 90 + 56 = 146,   hulladék: 240 − 146 = 94'), valasz(`${tort(94, 240)} ≈ 0,392   ⟶   <b>39,2%</b>`)] },
      { say: 'Ellenőrzés a hulladék darabjaiból: két 25-ös négyzet, két 10-es téglalap és két 12-es háromszög, összesen 94. Stimmel!',
        show: [cs('h', { mutat: ['hu'] }), telj(ELL('2 · 25 + 2 · 10 + 2 · 12 = 94 ✓'))] },
      { say: 'A pontozás: 240, 90, 56, 146 és a 39,2 százalék, 1-1 pont. A csapda: a 60,8 százalék a háló, nem a hulladék!', show: telj(pontok('240: 1 + 90: 1 + 56: 1 + 146: 1 + 39,2%: 1      (60,8% a háló, nem a hulladék!)')) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Három oldalból terület', steps: [
      KARTYA('A harmadik 2024 októberéből, 5 pontért. Azokat a háromszögeket nézzük, amelyek oldalaira centiméterben b egyenlő a plusz 4, és c egyenlő a plusz 8. Egy ilyen háromszög leghosszabb oldala 24 centi. Mekkora a területe?',
        3, 1, '2024. október · emelt, I. rész, 4. b)', 5, 'Tekintsük azokat a háromszögeket, amelyeknek a, b és c oldalaira teljesül, hogy (centiméterben mérve) b = a + 4 és c = a + 8.\nb) Adott egy ilyen tulajdonságú háromszög, melynek leghosszabb oldala 24 cm hosszú. Határozza meg a háromszög területét!'),
      { say: 'Az ötlet: a leghosszabb oldal a c. Ebből megvan mind a három oldal, és három oldalból Hérón-képlet.', show: sor('blue', '💡', 'c = a + 8 a leghosszabb ⟶ mindhárom oldal ⟶ <b>Hérón</b>') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: az oldalak', steps: [
      { say: 'A leghosszabb oldal a plusz 8, és ez 24. Kivonok 8-at: a egyenlő 16.', show: [F3, cs('b', { mutat: ['o'] }), lev('a + 8', '24', '− 8'), lev('a', '16')] },
      { say: 'A középső oldal a plusz 4, vagyis 16 meg 4, az 20.', show: [lev('b', '16 + 4', null, { uj: true }), lev('b', '20')] },
      { say: 'A három oldal: 16, 20 és 24 centi. A félkerület 60 fele, 30.', show: [sor('blue', '1', 'a = <b>16</b>,   b = <b>20</b>,   c = <b>24</b>'), sor('purple', '2', `s = ${tort('16 + 20 + 24', 2)} = <b>30</b>`)] },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: a Hérón-képlet', steps: [
      { say: 'Behelyettesítek a Hérón-képletbe: gyök alatt 30-szor 30 mínusz 16, szorozva 30 mínusz 20-szal és 30 mínusz 24-gyel. Ez 30-szor 14-szer 10-szer 6.',
        show: [{ ...F3, id: 'b2' }, cs('b2', { mutat: ['o'] }), SZL(40, 610)('T', '√(30 · (30 − 16)(30 − 20)(30 − 24))'), SZL(40, 610)('T', '√(30 · 14 · 10 · 6)')] },
      { say: 'A szorzat 25 ezer 200. Ez 3600-szor 7, ezért a gyöke 60 gyök 7, körülbelül 158,7 négyzetcenti.', show: [SZL(40, 610)('T', '√25 200', '25 200 = 3600 · 7'), SZL(40, 610)('T', '60√7'), valasz(`T ≈ <b>158,7 ${CM2}</b>`)] },
      { say: 'Ellenőrizzük a magassággal! Két Pitagorasz-tételből a talppont 15 centire van az A csúcstól, a magasság gyök 175, körülbelül 13,23. 24-szer 13,23 per 2, az 158,7. Stimmel!',
        show: [cs('b2', { mutat: ['m'] }), ELL(`m = √(${N(20)} − ${N(15)}) = √175 ≈ 13,23;   ${tort('24 · 13,23', 2)} ≈ 158,7 ✓`)] },
      { say: 'A pontozás: a két oldal 1, a félkerület 1, a képlet behelyettesítve 2, az eredmény 1 pont.', show: telj(pontok('16 és 20: 1 + s = 30: 1 + behelyettesítés: 2 + ≈ 158,7: 1')) },
      { say: 'Ennek a feladatnak az a) részét a másodfokú egyenletnél, a c) részét a 11.2-es emelt videóban találod.', show: telj(jegyzet('Az a) rész: 6.3 emelt,   a c) rész: 11.2 emelt feladatmegoldó')) },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Az ötszög területe', steps: [
      KARTYA('A negyedik 2023 októberéből, 8 pontért. Az A, B, C, D, E konvex ötszögben A, B és A, E 20 centi, és B, C, C, D és D, E egyenlő. A B, C, D, E négyszög húrtrapéz, a B-nél fekvő belső szöge 40 fokos. Az A csúcs és az E, B átló távolsága 10 centi. Mekkora az ötszög területe?',
        4, 2, '2023. október · emelt, II. rész, 5. b)', 8, 'Az ABCDE konvex ötszögben AB = AE = 20 cm és BC = CD = DE. A BCDE négyszög egy húrtrapéz, amelynek a B-nél fekvő belső szöge 40°-os. Az A csúcs és az EB átló távolsága 10 cm.\nb) Mekkora az ötszög területe?'),
      { say: 'Az ötlet: az E, B átló két ismerős síkidomra bont, egy egyenlő szárú háromszögre és egy húrtrapézra. A kettő közös oldala, E, B köti össze őket.', show: sor('blue', '💡', 'az EB átló: <b>háromszög + húrtrapéz</b>;   a híd az EB hossza') },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: a háromszög', steps: [
      { say: 'Az A, B, E háromszög egyenlő szárú, a magassága 10 centi. A magasság felezi az E, B alapot.',
        show: [otszog('o'), cs('o', { mutat: ['abe', 'af'] }), sor('blue', '1', 'AB = 20,   AF = 10,   F az EB felezőpontja')] },
      { say: 'Az A, F, B háromszögben a Pitagorasz-tétel: FB négyzet egyenlő 20 négyzet mínusz 10 négyzet, az 300. Gyököt vonok: FB egyenlő 10 gyök 3.',
        show: [lev(N('FB'), `${N(20)} − ${N(10)}`), lev(N('FB'), '300', '√   (FB &gt; 0)'), lev('FB', '10√3')] },
      { say: 'Az E, B ennek a kétszerese: 20 gyök 3, körülbelül 34,64 centi.', show: sor('purple', '2', 'EB = 2 · 10√3 = 20√3 ≈ <b>34,64 cm</b>') },
      { say: 'A háromszög területe 20 gyök 3-szor 10 per 2, az 100 gyök 3, körülbelül 173,2 négyzetcenti.', show: sor('amber', '3', `T<sub>ABE</sub> = ${tort('20√3 · 10', 2)} = 100√3 ≈ <b>173,2 ${CM2}</b>`) },
      { say: 'Ez a rész 2 pontot ér. Az ötszög szögeit, az a) részt, a 11.3-as emelt feladatmegoldóban számoltuk ki.', show: jegyzet('Az a) rész (a szögek): 11.3 emelt feladatmegoldó') },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: a húrtrapéz oldala', steps: [
      { say: 'A trapéz három egyenlő oldala legyen x. Húzd be a két magasságot! A levágott kis háromszögek vízszintes befogója x-szer koszinusz 40 fok. Az E, B tehát x plusz kétszer ennyi.',
        show: [otszog('o2'), cs('o2', { mutat: ['trap', 'x', 'm'] }), SZL(90, 330)('EB', 'x + 2 · x · cos 40°', 'kiemelés')] },
      { say: 'Kiemelem az x-et. Az E, B 34,64, a zárójel értéke pedig körülbelül 2,532.', show: [SZL(90, 330)('34,64', 'x · (1 + 2 cos 40°)', '1 + 2 cos 40° ≈ 2,532'), SZL(90, 330)('34,64', '2,532 · x', ': 2,532', { jel: '≈' })] },
      { say: 'Osztok 2,532-vel: x körülbelül 13,68 centi.', show: [SZL(90, 330)('13,68', 'x', null, { jel: '≈' }), valasz('x ≈ <b>13,68 cm</b>')] },
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás: a trapéz és az ötszög területe', steps: [
      { say: 'Az x tehát 13,68 centi. A magasság x-szer szinusz 40 fok, körülbelül 8,79 centi.', show: [otszog('o3'), cs('o3', { mutat: ['trap', 'x', 'm'] }), sor('red', '1', 'm = 13,68 · sin 40° ≈ <b>8,79 cm</b>')] },
      { say: 'A trapéz területe a két alap számtani közepe, szorozva a magassággal: körülbelül 212,4 négyzetcenti.', show: sor('green', '2', `T<sub>trapéz</sub> = ${tort('34,64 + 13,68', 2)} · 8,79 ≈ <b>212,4 ${CM2}</b>`) },
      { say: 'Az ötszögé 173,2 plusz 212,4, vagyis 385,6 négyzetcenti.', show: valasz(`T ≈ 173,2 + 212,4 = <b>385,6 ${CM2}</b>`) },
      { say: 'A pontozás: az E, B és a háromszög 1-1, az E, B x-szel felírva 1, az egyenlet 1, az x 1, a magasság 1, a trapéz 1, az összeg 1 pont.', show: telj(pontok('EB: 1 + háromszög: 1 + EB x-szel: 1 + egyenlet: 1 + x: 1 + m: 1 + trapéz: 1 + összeg: 1')) },
    ] },
    // 13
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: igazságos kerítés', steps: [
      { say: 'És itt a videó eleji kérdés! A telek az A, B, C háromszög, a kút a P pont, és A, P a P, B-hez úgy aránylik, mint 1 a 3-hoz. Hova fusson a kerítés, hogy felezze a telket?',
        show: [FJ, sor('blue', '❓', `AP : PB = 1 : 3   ⟶   BP = ${tort(3, 4)} AB`)] },
      { say: 'Ha a C csúcsba húznád, a jobb oldali rész a telek háromnegyede lenne. Az túl sok, tehát a kerítés a B, C oldalon ér véget, egy Q pontban.',
        show: [cs('f', { mutat: ['pc'] }), sor('purple', '1', `T<sub>PBC</sub> = ${tort(3, 4)} T > ${tort(1, 2)} T   ⟶   Q a BC oldalon`)] },
      { say: 'A P, B, Q háromszögnek és a teleknek közös a B-nél lévő szöge. A területarány a két oldalarány szorzata, és ennek egy félnek kell lennie.',
        show: [cs('f', { rejt: ['pc'], mutat: ['q', 'jobb', 'bal'] }), sor('green', '2', 'közös szög a B-nél:   T<sub>PBQ</sub> a telek fele'), lev(`${tort('BP', 'AB')} · ${tort('BQ', 'BC')}`, tort(1, 2)), lev(`${tort(3, 4)} · ${tort('BQ', 'BC')}`, tort(1, 2), `· ${tort(4, 3)}`)] },
      { say: 'Szorzok négyharmaddal: BQ a BC oldal kétharmada.', show: lev(tort('BQ', 'BC'), tort(2, 3)) },
      { say: 'Tehát a kerítés a B, C oldal C-hez közelebbi harmadolópontjában ér véget.', show: valasz('Q a BC oldal <b>C-hez közelebbi harmadolópontja</b>') },
      { say: 'Figyeld meg: a telek alakja nem is számított, csak az arányok!', show: jegyzet('Bármilyen háromszögnél ugyanez a válasz: csak az <b>arány</b> számít.') },
    ] },
    // 14
    { kicker: '5. feladat', title: 'Az öntözött kert', steps: [
      KARTYA('Az ötödik 2022 májusából, 8 pontért. Egy kert 15 méter hosszú, 10 méter széles téglalap, az egyik átlója mentén ketté van osztva: az egyik fele füves, a másik virágágyás. A füves rész derékszögű csúcsában egy öntöző 10 méter sugarú negyedkört locsol a kertben. Mekkora az a füves terület, amelyet nem ér el az öntöző?',
        5, 3, '2022. május · emelt, I. rész, 3. b)', 8, 'A társasház kertje egy 15 méter hosszú, 10 méter széles téglalap alakú földterület, amely az egyik átlója mentén ketté van osztva: az egyik fele füvesítve van, a másik felén virágágyás található. A füvesített rész derékszögű csúcsában van egy öntöző, amely egy 10 méter sugarú negyedkör alakú területet locsol a kertben.\nb) Mekkora az a füvesített terület, amelyet nem ér el az öntöző?'),
      { say: 'Az ötlet: rajzolj pontosan! A kör átmegy az A csúcson, és az átlót még egy M pontban metszi. A száraz rész a C csúcsnál van: egy háromszög mínusz egy körcikk.', show: sor('blue', '💡', 'száraz rész = <b>CDM háromszög − körcikk</b>') },
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás: az ábra és az első szög', steps: [
      { say: 'D az öntöző. Az A csúcs éppen 10 méterre van, tehát rajta van a körön. A másik metszéspont az átlón M.',
        show: [kert('g'), cs('g', { mutat: ['dm'] }), sor('blue', '1', 'DA = DM = 10 m (sugár),   DC = 15 m')] },
      { say: 'Az A-nál lévő szög tangense a szemközti és a melletti befogó hányadosa: 15 per 10, az 1,5. A szög körülbelül 56,3 fok.',
        show: [cs('g', { mutat: ['al'] }), lev('tg α', tort(15, 10)), lev('tg α', '1,5'), lev('α', '<b>56,3°</b>', null, { jel: '≈' })] },
    ] },
    // 16
    { kicker: '5. feladat', title: '5. megoldás: a másik két szög', steps: [
      { say: 'A D, A, M háromszög egyenlő szárú, mert két oldala sugár. A szögeinek összege 180 fok: béta plusz kétszer alfa. Kivonok kétszer 56,3 fokot: béta 67,4 fok.',
        show: [kert('g3'), cs('g3', { mutat: ['dm', 'al', 'be'] }), sor('purple', '2', 'DAM egyenlő szárú: két α és egy β szög'), lev('β + 2α', '180°', '− 2 · 56,3°'), lev('β', '<b>67,4°</b>', null, { jel: '≈' })] },
      { say: 'A D-nél derékszög van: béta és gamma összege 90 fok. Kivonok 67,4 fokot: gamma 22,6 fok.', show: [cs('g3', { mutat: ['ga'] }), sor('red', '3', 'a D csúcsnál derékszög van'), lev('γ + β', '90°', '− 67,4°'), lev('γ', '<b>22,6°</b>', null, { jel: '≈' })] },
      { say: 'Eddig ez 4 pont: az ábra és a három szög. A kulcs az egyenlő szárú háromszög volt: ha két sugár van az ábrán, mindig keresd!', show: jegyzet('Két sugár az ábrán = <b>egyenlő szárú</b> háromszög!') },
    ] },
    // 17
    { kicker: '5. feladat', title: '5. megoldás: háromszög mínusz körcikk', steps: [
      { say: 'A C, D, M háromszög alapja 15, a magassága 10-szer szinusz gamma, körülbelül 3,85 méter. A területe körülbelül 28,8 négyzetméter.',
        show: [kert('g2'), cs('g2', { rejt: ['viz'], mutat: ['dm', 'ga', 'cdm'] }), sor('amber', '4', `T<sub>CDM</sub> = ${tort('15 · 10 · sin 22,6°', 2)} ≈ <b>28,8 ${M2}</b>`)] },
      { say: 'A gamma középponti szögű körcikk területe körülbelül 19,7 négyzetméter.', show: [cs('g2', { mutat: ['cikk'] }), sor('blue', '5', `T<sub>cikk</sub> = ${tort('22,6', 360)} · ${N(10)}π ≈ <b>19,7 ${M2}</b>`)] },
      { say: 'A kettő különbsége a száraz füves rész: 9,1 négyzetméter.', show: [cs('g2', { mutat: ['mar'] }), valasz(`28,8 − 19,7 = <b>9,1 ${M2}</b>`)] },
      { say: 'Ellenőrzés a másik úton: az egész füves háromszög 75. Ebből öntözött a D, A, M háromszög, ami 46,2, és a körcikk, 19,7. Marad 9,1. Stimmel!', show: ELL('75 − (46,2 + 19,7) = 9,1 ✓') },
      { say: 'A pontozás: ábra 1, a tangens és alfa 2, béta 1, a háromszög, a körcikk, a D, M adatok és a különbség 4 pont. A tipikus hiba: 75-ből a teljes negyedkört vonják ki. Az 78,5, több, mint a füves rész! A negyedkör egy darabja a virágágyásra lóg.',
        show: [telj(pontok('ábra: 1 + α: 2 + β: 1 + DM = 10, DC = 15, γ: 1 + háromszög: 1 + körcikk: 1 + 9,1: 1')), telj(jegyzet(`75 − 25π < 0!  A negyedkör egy része a <b>virágágyásra</b> esik.`))] },
    ] },
    // 18
    { kicker: '6. feladat', title: 'Háromszög és körív', steps: [
      KARTYA('A hatodik 2024 októberéből, 8 pontért. Az O, A, B egyenlő szárú háromszög O, A és O, B szára 12 centi, az O-nál lévő szög 75 fok. Az O, A szakasz C pontját és az O, B szakasz D pontját egy O középpontú, 8 centi sugarú körív köti össze. Határozd meg a szürke tartomány területét és kerületét! A szürke tartomány az A, B szakasz és a körív között van.',
        6, 3, '2024. október · emelt, II. rész, 6. a)', 8, 'Az OAB egyenlőszárú háromszög OA és OB szárai 12 cm hosszúak, AOB szöge 75°. Az OA szakasz C pontját és az OB szakasz D pontját egy O középpontú, 8 cm sugarú körív köti össze.\na) Határozza meg a szürkére színezett tartomány területét és kerületét! (A szürke tartományt az AB szakasz, a körív, valamint a CA és a DB szakasz határolja.)'),
      { say: 'Az ötlet: a terület háromszög mínusz körcikk. A kerülethez járd körbe: két rövid szakasz, egy hosszú és egy ív.', show: sor('blue', '💡', 'T = háromszög − körcikk;   K = CA + AB + BD + ív') },
    ] },
    // 19
    { kicker: '6. feladat', title: '6. megoldás: a terület', steps: [
      { say: 'Az O, A, B háromszög területe két oldalból és a közbezárt szögből: 12-szer 12-szer szinusz 75 fok, per 2, körülbelül 69,55 négyzetcenti.',
        show: [iv6('i'), cs('i', { mutat: ['har'] }), sor('blue', '1', `T<sub>OAB</sub> = ${tort(`${N(12)} · sin 75°`, 2)} ≈ <b>69,55 ${CM2}</b>`)] },
      { say: 'A körcikk sugara 8, a szöge ugyanaz a 75 fok. A területe körülbelül 41,89 négyzetcenti.',
        show: [cs('i', { mutat: ['cikk'] }), sor('amber', '2', `T<sub>cikk</sub> = ${tort(75, 360)} · ${N(8)}π ≈ <b>41,89 ${CM2}</b>`)] },
      { say: 'A szürke tartomány a kettő különbsége, körülbelül 27,7 négyzetcenti.', show: valasz(`T ≈ 69,55 − 41,89 = 27,66 ≈ <b>27,7 ${CM2}</b>`) },
      { say: 'Az útmutatóban 27,6 szerepel, mert ott már a részeredményeket egy tizedesre kerekítették. Mindkettő elfogadható, de a pontosabb út, ha a végén kerekítesz.',
        show: jegyzet('Az útmutató: 69,5 − 41,9 = 27,6 – ugyanaz, korábban kerekítve.') },
      { say: 'Ez a rész 3 pont: a háromszög, a körcikk és a különbség.', show: telj(pontok('háromszög: 1 + körcikk: 1 + különbség: 1')) },
    ] },
    // 20
    { kicker: '6. feladat', title: '6. megoldás: az AB oldal', steps: [
      { say: 'Az A, B oldal hiányzik. Húzd be az O-ból a magasságot! Felezi a 75 fokos szöget is, és az alapot is.',
        show: [iv6('i2'), cs('i2', { mutat: ['of'] }), sor('purple', '1', 'OF ⊥ AB:   ∠AOF = 37,5°,   AF = FB')] },
      { say: 'A derékszögű háromszögben szinusz 37,5 fok egyenlő A, F per 12. Szorzok 12-vel: A, F egyenlő 12-szer szinusz 37,5 fok, körülbelül 7,305.',
        show: [lev('sin 37,5°', tort('AF', 12), '· 12'), lev('12 · sin 37,5°', 'AF'), lev('7,305', 'AF', null, { jel: '≈' })] },
      { say: 'Az A, B ennek a kétszerese, körülbelül 14,61 centi. Koszinusztétellel is ennyi, az útmutató azzal számol.', show: sor('purple', '2', 'AB = 2 · AF ≈ <b>14,61 cm</b>') },
    ] },
    // 21
    { kicker: '6. feladat', title: '6. megoldás: az ív és a kerület', steps: [
      { say: 'Az ív hossza 16 pí 75 per 360-ad része, körülbelül 10,47 centi. A két rövid szakasz 12 mínusz 8, vagyis 4-4 centi.',
        show: [iv6('i3'), sor('red', '3', `ív: ${tort(75, 360)} · 2 · 8π ≈ <b>10,47 cm</b>`), sor('red', '4', 'CA = DB = 12 − 8 = <b>4 cm</b>')] },
      { say: 'Járd körbe! 14,61 plusz 10,47 plusz 4 plusz 4, körülbelül 33,1 centi.', show: [cs('i3', { mutat: ['ker'] }), valasz('K ≈ 14,61 + 10,47 + 4 + 4 ≈ <b>33,1 cm</b>')] },
      { say: 'A pontozás: az A, B 2, az ív 1, a két szakasz 1, a kerület 1 pont. A tipikus hiba: a körív helyett a 8 centis sugarakat adják hozzá. Azok nem határolják a szürke részt!',
        show: [telj(pontok('AB: 2 + ív: 1 + CA = DB = 4: 1 + kerület: 1')), telj(jegyzet('OC és OD <b>nem</b> a határvonal része!'))] },
    ] },
    // 22
    { kicker: '7. feladat', title: 'A Hősök tere', steps: [
      KARTYA('Az utolsó 2026 októberéből, 10 pontért. A Hősök tere központi részét egy téglalapnak és a téglalap egyik oldalához illesztett körszeletnek tekintjük. A körszelet egy 52 méter sugarú körből származik. A síkidom szélessége 96, a teljes hosszúsága 140 méter. Számítsd ki a területét!',
        7, 3, '2026. október · emelt, II. rész, 5. a)', 10, 'A budapesti Hősök tere központi részét tekinthetjük egy olyan síkidomnak, amely egy téglalapból és a téglalap egyik oldalához illesztett körszeletből áll. A körszelet egy 52 méter sugarú körből származik. A síkidom szélessége 96 méter, teljes hosszúsága 140 méter.\na) Számítsa ki a síkidom területét!'),
      { say: 'Az ötlet: a 140 méter a téglalap és a körszelet együttes magassága. Előbb a körszelet magassága kell, ahhoz pedig a kör középpontja.', show: sor('blue', '💡', '140 = téglalap + körszelet magassága ⟶ előbb a <b>kör középpontja</b>') },
    ] },
    // 23
    { kicker: '7. feladat', title: '7. megoldás: a téglalap', steps: [
      { say: 'Rajzold be a kör K középpontját, és bocsáss belőle merőlegest a húrra! A húr 96 méter, a fele, A, M 48. A sugár 52.',
        show: [hosok('t'), cs('t', { mutat: ['kor', 'akm'] }), sor('blue', '1', 'AM = 96 : 2 = <b>48 m</b>,   AK = 52 m')] },
      { say: 'Az A, K, M háromszögben a Pitagorasz-tétel: K, M négyzet egyenlő 52 négyzet mínusz 48 négyzet. Ez 2704 mínusz 2304, vagyis 400. A gyöke 20 méter.',
        show: [lev(N('KM'), `${N(52)} − ${N(48)}`), lev(N('KM'), '400', '√   (KM &gt; 0)'), lev('KM', '20')] },
      { say: 'A körszelet magassága a sugár maradéka: 52 mínusz 20, az 32 méter. A téglalap másik oldala 140 mínusz 32, vagyis 108.',
        show: [cs('t', { mutat: ['mn'] }), sor('green', '2', 'körszelet magassága: MN = 52 − 20 = <b>32 m</b>'), sor('green', '3', 'téglalap oldala: 140 − 32 = <b>108 m</b>')] },
      { say: 'A téglalap területe 96-szor 108, az 10 ezer 368 négyzetméter.', show: sor('blue', '4', `T<sub>téglalap</sub> = 96 · 108 = <b>10 368 ${M2}</b>`) },
      { say: 'Ez már 6 pont a tízből! A csapda: a 140 nem a téglalap oldala, abból le kell vonni a 32 métert.', show: jegyzet('A 140 m a <b>teljes</b> hossz – a körszelet magassága is benne van!') },
    ] },
    // 24
    { kicker: '7. feladat', title: '7. megoldás: a körszelet', steps: [
      { say: 'Az A, K, M szög szinusza 48 per 52, a szög körülbelül 67,4 fok. A körcikk középponti szöge ennek a kétszerese, 134,8.',
        show: [hosok('t2'), cs('t2', { mutat: ['kor', 'akm'] }), lev('sin α', tort(48, 52)), lev('α', '67,4°', null, { jel: '≈' }), lev('2α', '<b>134,8°</b>', null, { jel: '≈' })] },
      { say: 'A körcikk területe körülbelül 3181 négyzetméter, az A, D, K háromszögé 96-szor 20 per 2, az 960.',
        show: [cs('t2', { mutat: ['cikk'] }), sor('purple', '5', `körcikk: ${tort('134,8', 360)} · ${N(52)}π ≈ <b>3181 ${M2}</b>`), sor('purple', '6', `háromszög: ${tort('96 · 20', 2)} = <b>960 ${M2}</b>`)] },
      { say: 'A körszelet a különbségük, 2221 négyzetméter.', show: sor('amber', '7', `T<sub>szelet</sub> ≈ 3181 − 960 = <b>2221 ${M2}</b>`) },
      { say: 'A tér területe 10 ezer 368 plusz 2221, vagyis körülbelül 12 ezer 589 négyzetméter.', show: valasz(`T ≈ 10 368 + 2221 = <b>12 589 ${M2}</b>`) },
      { say: 'Becslésnek: az egész egy 96-szor 140-es téglalapban van, az 13 ezer 440. A mi eredményünk ennél kicsit kevesebb, reális. Pontosabb szöggel egyébként 12 ezer 588 jön ki, az is jó.',
        show: telj(ELL(`96 · 140 = 13 440 > 12 589 ✓      (kerekítés nélküli szöggel ≈ 12 588)`)) },
      { say: 'A pontozás: a téglalapig 6 pont, a körszelet 3, az összeg 1 pont.', show: telj(pontok('ábra és AM: 2 + KM: 1 + MN: 1 + 108: 1 + téglalap: 1 + körszelet: 3 + összeg: 1')) },
    ] },
    // 25
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Körös tartománynál rajzold be a középpontot és a sugarakat: egyenlő szárú és derékszögű háromszögek jelennek meg.', show: sor('blue', '1', 'középpont + sugarak ⟶ egyenlő szárú és <b>derékszögű</b> háromszögek') },
      { say: 'Területaránynál ne számolj hosszakat, keress közös magasságot vagy közös szöget.', show: sor('purple', '2', 'arány: közös magasság vagy közös szög') },
      { say: 'Bontás előtt keresd meg a hidat: azt a szakaszt, ami mindkét részben benne van.', show: sor('green', '3', 'felbontás: a <b>közös szakasz</b> köti össze a részeket') },
      { say: 'A szögeket legalább egy tizedesre tartsd meg, és a végén kerekíts.', show: sor('amber', '4', 'kerekítés csak a <b>végén</b>, a szög legalább egy tizedesre') },
      { say: 'További gyakorlásra ajánlom a 2020 májusi 3. feladat a) részét: egy kereszt alakú lemezből kivágott gúlaháló hulladékát kell becsülni. Más területes feladatokat korábbi videókban oldottunk meg, a szinusz- és koszinusztételesek pedig a 12. témakörben jönnek.',
        show: telj(jegyzet('Gyakorlásra: 2020. máj. 3. a) · Már volt: 2021. okt. 6. a) (6.4 E), 2023. máj. 3. a), 2026. okt. 3. b) (11.3 E), 2026. máj. 8. a), 9. a) (11.4 E)')) },
    ] },
    // 26
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hét emelt szintű érettségi feladat, 48 pont! Jöjjön a házi kihívás: egy háromszög oldalai 26, 28 és 30 centisek. Mekkora a területe, a beírt és a köré írt körének sugara?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GYF, html: 'Egy háromszög oldalai 26 cm, 28 cm és 30 cm.\na) Mekkora a területe?   b) Mekkora a beírt körének sugara?   c) Mekkora a köré írt körének sugara?' } },
      { say: 'Segítség: Hérón-képlet, aztán T egyenlő r-szer s, végül T egyenlő a-szor b-szer c per 4R.', show: jegyzet(`Tipp: s = 42;   T = r · s;   T = ${tort('abc', '4R')}`) },
      { say: 'Ezzel a kerület és a terület emelt szinten is a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan az emelt szintű terület! 💪') },
    ] },
  ],
};
