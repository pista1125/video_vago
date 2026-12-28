// Érettségi · 11. Síkgeometria · 11.2 Háromszögek, Pitagorasz-tétel · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/11-sikgeometria/02-haromszogek (theory.tsx, examples.tsx); weboldal-kulcs: e-haromszogek.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak112.js (G.rajz).
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../abrak112');

// széles levezetés: a bal (és ha kell, a jobb) hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);
const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const m = (i) => `m<sub>${i}</sub>`;
const s_ = (i) => `s<sub>${i}</sub>`;
const ix = (s, i) => `${s}<tspan dy="8" font-size="26">${i}</tspan>`;   // index az svg-feliratban
const GR = (id, o, leiras, w = 600) => ({ ...A.abra(id, G.rajz({ sz: w, ...o }), leiras), bal: true, w });
const GT = (id, o, leiras) => telj(A.abra(id, G.rajz({ sz: 1100, hmax: 290, ...o }), leiras));

// ---- az alap-háromszög (hegyesszögű) és nevezetes pontjai ----
const P0 = { A: [0, 0], B: [8, 0], C: [2.6, 4.6] };
const KP = G.sulypont(P0.A, P0.B, P0.C);
const HAR = [{ t: 'sok', p: 'ABC', fill: 'kek' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }];

// 3. dia: jelölések, párhuzamos a C-n át
const E1 = [P0.C[0] - 3.4, P0.C[1]], E2 = [P0.C[0] + 3.6, P0.C[1]];
const SZOG = { pontok: { ...P0, E1, E2 }, kozep: KP, hmax: 470, e: [
  ...HAR,
  { t: 'tx', at: 'BC', s: 'a', o: 30, c: 'kek' }, { t: 'tx', at: 'AC', s: 'b', o: 30, c: 'kek' }, { t: 'tx', at: 'AB', s: 'c', o: 30, c: 'kek' },
  { t: 'iv', p: 'BAC', nev: 'α', c: 'piros', fill: 'piros' }, { t: 'iv', p: 'CBA', nev: 'β', c: 'zold', fill: 'zold' }, { t: 'iv', p: 'ACB', ivr: 44, nev: 'γ', c: 'sarga', fill: 'sarga' },
  { k: 'e', r: true, t: 'sz', p: 'E1 E2', c: 'lila' }, { k: 'e', r: true, t: 'tx', at: 'E2', s: 'e ∥ AB', d: [-10, -30], c: 'lila', m: 32 },
  { k: 'v', r: true, t: 'iv', p: ['E1', 'C', 'A'], nev: 'α', c: 'piros', fill: 'piros', ivr: 44 },
  { k: 'v', r: true, t: 'iv', p: ['B', 'C', 'E2'], nev: 'β', c: 'zold', fill: 'zold', ivr: 44 },
] };

// 4. dia: külső szög a B csúcsnál
const KUL = { pontok: { ...P0, Bk: [11.4, 0] }, kozep: KP, hmax: 440, e: [
  { t: 'sz', p: 'B Bk', c: 'szurke', w: 4 },
  ...HAR,
  { k: 'ag', r: true, t: 'iv', p: 'BAC', nev: 'α', c: 'piros', fill: 'piros' }, { k: 'ag', r: true, t: 'iv', p: 'ACB', ivr: 44, nev: 'γ', c: 'sarga', fill: 'sarga' },
  { t: 'iv', p: 'CBA', nev: 'β', c: 'zold', ivr: 40 },
  { k: 'kul', r: true, t: 'iv', p: ['Bk', 'B', 'C'], nev: 'β′', c: 'lila', fill: 'lila', ivr: 60 },
] };

// 5. dia: háromszög-egyenlőtlenség (4, 5, 7 és 3, 4, 7)
const C1 = [40 / 14, Math.sqrt(16 - (40 / 14) ** 2)];
const EGY = { pontok: { A1: [0, 0], B1: [7, 0], C1, A2: [9.5, 0], B2: [16.5, 0], P3: [9.5, 0.3], P4: [12.5, 0.3], P5: [16.5, 0.3] }, kozep: [3, 1], e: [
  { t: 'sok', p: 'A1 B1 C1', fill: 'zold', c: 'zold' },
  { t: 'tx', at: 'A1 C1', s: '4', d: [-22, -8] }, { t: 'tx', at: 'C1 B1', s: '5', d: [22, -10] }, { t: 'tx', at: 'A1 B1', s: '7', d: [0, 26] },
  { t: 'tx', at: [3.5, 1.1], s: '✓', c: 'zold', m: 46 },
  { k: 't2', r: true, t: 'sz', p: 'A2 B2', c: 'szurke', w: 4 }, { k: 't2', r: true, t: 'sz', p: 'P3 P4', c: 'piros', w: 8 }, { k: 't2', r: true, t: 'sz', p: 'P4 P5', c: 'sarga', w: 8 },
  { k: 't2', r: true, t: 'tx', at: 'P3 P4', s: '3', d: [0, -28], c: 'piros' }, { k: 't2', r: true, t: 'tx', at: 'P4 P5', s: '4', d: [0, -28], c: 'sarga' },
  { k: 't2', r: true, t: 'tx', at: 'A2 B2', s: '7', d: [0, 26] }, { k: 't2', r: true, t: 'tx', at: [13, 1.6], s: '✗ lelapul', c: 'piros', m: 36 },
] };

// 6. dia: magasságok
const Tc = G.talp(P0.C, P0.A, P0.B), Ta = G.talp(P0.A, P0.B, P0.C), Tb = G.talp(P0.B, P0.A, P0.C), M = G.magassagpont(P0.A, P0.B, P0.C);
const MAG = { pontok: { ...P0, Tc, Ta, Tb, M }, kozep: KP, hmax: 440, e: [
  ...HAR,
  { t: 'sz', p: 'C Tc', c: 'piros' }, { t: 'der', p: 'C Tc B', c: 'piros' }, { t: 'tx', at: 'C Tc', s: ix('m', 'c'), d: [-30, 24], c: 'piros' },
  { k: 'tob', r: true, t: 'sz', p: 'A Ta', c: 'piros', szagg: true }, { k: 'tob', r: true, t: 'sz', p: 'B Tb', c: 'piros', szagg: true },
  { k: 'tob', r: true, t: 'der', p: 'A Ta C', c: 'piros', s: 22 }, { k: 'tob', r: true, t: 'der', p: 'B Tb A', c: 'piros', s: 22 },
  { k: 'mp', r: true, t: 'pt', p: 'M', c: 'piros', d: [26, -6] },
] };

// 7. dia: súlyvonalak, súlypont, középvonal
const Fa = G.felezo(P0.B, P0.C), Fb = G.felezo(P0.A, P0.C), Fc = G.felezo(P0.A, P0.B), S = KP;
const SUL = { pontok: { ...P0, Fa, Fb, Fc, S }, kozep: KP, hmax: 440, e: [
  ...HAR,
  { t: 'vonas', p: 'A Fc' }, { t: 'vonas', p: 'Fc B' }, { t: 'pt', p: 'Fc', nev: ix('F', 'c'), d: [0, 30] },
  { t: 'sz', p: 'C Fc', c: 'zold' },
  { k: 'sv', r: true, t: 'sz', p: 'A Fa', c: 'zold' }, { k: 'sv', r: true, t: 'sz', p: 'B Fb', c: 'zold' },
  { k: 'sv', r: true, t: 'pt', p: 'Fa', nev: ix('F', 'a'), d: [28, -12] }, { k: 'sv', r: true, t: 'pt', p: 'Fb', nev: ix('F', 'b'), d: [-30, -12] },
  { k: 'sp', r: true, t: 'pt', p: 'S', c: 'piros', d: [30, 4] },
  { k: 'ar', r: true, t: 'tx', at: 'C S', s: '2x', d: [-34, 0], c: 'piros' }, { k: 'ar', r: true, t: 'tx', at: 'S Fc', s: 'x', d: [-24, 0], c: 'piros' },
  { k: 'kv', r: true, t: 'sz', p: 'Fb Fa', c: 'lila', w: 6 }, { k: 'kv', r: true, t: 'tx', at: 'Fb Fa', s: 'c/2', d: [56, -24], c: 'lila', m: 34 },
] };

// 8. dia: oldalfelező merőlegesek, köré írt kör
const P8 = { A: [0, 0], B: [8, 0], C: [3.5, 5.5] }, O = G.koreirt(P8.A, P8.B, P8.C), Rk = G.tav(O, P8.A);
const merol = (P, Q, ki = 1.2) => { const F = G.felezo(P, Q), d = G.tav(F, O) || 1e-9, n = [-(Q[1] - P[1]), Q[0] - P[0]], l = Math.hypot(...n);
  let u = [n[0] / l, n[1] / l]; if ((O[0] - F[0]) * u[0] + (O[1] - F[1]) * u[1] < 0) u = [-u[0], -u[1]];
  return [[F[0] - u[0] * 0.8, F[1] - u[1] * 0.8], [F[0] + u[0] * (d + ki), F[1] + u[1] * (d + ki)]]; };
const [m1, m2] = merol(P8.A, P8.B, 2.6), [m3, m4] = merol(P8.B, P8.C), [m5, m6] = merol(P8.A, P8.C);
const Fc8 = G.felezo(P8.A, P8.B);
const KOR = { pontok: { ...P8, O, Fc: Fc8, m1, m2, m3, m4, m5, m6 }, kozep: G.sulypont(P8.A, P8.B, P8.C), hmax: 470, e: [
  { t: 'sok', p: 'ABC', fill: 'kek' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' },
  { t: 'sz', p: 'm1 m2', c: 'lila', szagg: true }, { t: 'der', p: 'B Fc m2', c: 'lila', s: 22 }, { t: 'vonas', p: 'A Fc' }, { t: 'vonas', p: 'Fc B' },
  { k: 'tob', r: true, t: 'sz', p: 'm3 m4', c: 'lila', szagg: true }, { k: 'tob', r: true, t: 'sz', p: 'm5 m6', c: 'lila', szagg: true },
  { k: 'tob', r: true, t: 'pt', p: 'O', c: 'lila', d: [26, -20] },
  { k: 'kor', r: true, t: 'kor', o: 'O', sug: Rk, c: 'kek' }, { k: 'kor', r: true, t: 'sz', p: 'O C', c: 'kek', w: 4 }, { k: 'kor', r: true, t: 'tx', at: 'O C', s: 'R', d: [-24, 0], c: 'kek' },
] };

// 9. dia: szögfelezők, beírt kör (6, 8, 10)
const BA = { A: [0, 6], B: [8, 0], C: [0, 0] }, BI = G.beirt(BA.A, BA.B, BA.C), I = BI.I;
const P1 = [I[0], 0], P2 = [0, I[1]], P3 = G.talp(I, BA.A, BA.B);
const BEI = { pontok: { ...BA, I, P1, P2, P3 }, kozep: [2.6, 2], hmax: 450, e: [
  { k: 'negy', r: true, t: 'sok', p: 'C P1 I P2', fill: 'sarga', c: 'sarga', w: 3 },
  { t: 'sok', p: 'ABC', fill: 'kek' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }, { t: 'der', p: 'B C A' },
  { t: 'tx', at: 'C A', s: '6', d: [-26, 0] }, { t: 'tx', at: 'C B', s: '8', d: [0, 28] }, { t: 'tx', at: 'A B', s: '10', o: 28 },
  { t: 'sz', p: 'A I', c: 'lila', szagg: true }, { t: 'sz', p: 'B I', c: 'lila', szagg: true }, { t: 'sz', p: 'C I', c: 'lila', szagg: true },
  { t: 'pt', p: 'I', c: 'lila', d: [26, -20] },
  { k: 'kor', r: true, t: 'kor', o: 'I', sug: BI.r, c: 'zold' },
  { k: 'kor', r: true, t: 'sz', p: 'I P3', c: 'zold', w: 4 }, { k: 'kor', r: true, t: 'der', p: 'I P3 B', c: 'zold', s: 20 }, { k: 'kor', r: true, t: 'tx', at: 'I P3', s: 'r', d: [-6, -22], c: 'zold' },
  { k: 'negy', r: true, t: 'tx', at: 'C P1', s: 'r', d: [0, 26], c: 'sarga' }, { k: 'negy', r: true, t: 'tx', at: 'C P2', s: 'r', d: [-24, 0], c: 'sarga' },
] };

// 11. dia: a kötél (3, 4, 5) és a négyzetek
const PI = { C: [0, 0], B: [4, 0], A: [0, 3] };
const KOT = { pontok: PI, kozep: [1.3, 1], hmax: 640, e: [
  { k: 'nk', r: true, t: 'negyzet', p: 'C B', fill: 'kek', c: 'kek', nev: '16' }, { k: 'nk', r: true, t: 'negyzet', p: 'A C', fill: 'zold', c: 'zold', nev: '9' },
  { k: 'nk', r: true, t: 'negyzet', p: 'B A', fill: 'sarga', c: 'sarga', nev: '25' },
  { t: 'sok', p: 'ABC', fill: '#fbf3e4', c: '#9a6a2a', w: 6 },
  { t: 'pontsor', p: 'CBAC', lep: 1, c: 'piros', m: 8 },
  { t: 'tx', at: 'C B', s: '4', d: [34, -24] }, { t: 'tx', at: 'A C', s: '3', d: [26, 6] }, { t: 'tx', at: 'A B', s: '5', d: [-30, 14] },
  { k: 'der', r: true, t: 'der', p: 'B C A', c: 'piros', s: 30 },
] };

// 12–13. dia: derékszögű háromszög (8, 15, 17) és az átfogóhoz tartozó magasság
const DH = { A: [0, 8], B: [15, 0], C: [0, 0] }, DT = G.talp(DH.C, DH.A, DH.B);
const DER = { pontok: { ...DH, T: DT }, kozep: [5, 2.7], hmax: 400, e: [
  { t: 'sok', p: 'ABC', fill: 'kek' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }, { t: 'der', p: 'B C A' },
  { t: 'tx', at: 'C B', s: 'a', d: [0, 28], c: 'kek' }, { t: 'tx', at: 'C A', s: 'b', d: [-26, 0], c: 'kek' }, { t: 'tx', at: 'A B', s: 'c', o: 30, c: 'piros' },
  { k: 'mc', r: true, t: 'sz', p: 'C T', c: 'lila' }, { k: 'mc', r: true, t: 'der', p: 'C T B', c: 'lila', s: 20 }, { k: 'mc', r: true, t: 'tx', at: 'C T', s: ix('m', 'c'), d: [22, 14], c: 'lila' },
] };

// 14–15. dia: egyenlő szárú (16, 10, 10) és szabályos (12) háromszög magassága
const h12 = 6 * Math.sqrt(3);
const MAG2 = { pontok: { A1: [0, 0], B1: [16, 0], C1: [8, 6], T1: [8, 0], A2: [20, 0], B2: [32, 0], C2: [26, h12], T2: [26, 0], S2: [26, h12 / 3] }, kozep: [16, 3], hmax: 300, e: [
  { t: 'sok', p: 'A1 B1 C1', fill: 'kek' }, { t: 'vonas', p: 'A1 C1' }, { t: 'vonas', p: 'C1 B1' },
  { t: 'tx', at: 'A1 C1', s: '10', d: [-24, -14] }, { t: 'tx', at: 'C1 B1', s: '10', d: [24, -14] }, { t: 'tx', at: 'A1 T1', s: '8', d: [0, 26] }, { t: 'tx', at: 'T1 B1', s: '8', d: [0, 26] },
  { t: 'sz', p: 'C1 T1', c: 'piros', szagg: true }, { t: 'der', p: 'C1 T1 B1', c: 'piros', s: 20 }, { t: 'tx', at: 'C1 T1', s: 'm', d: [18, 10], c: 'piros' },
  { k: 'sz2', r: true, t: 'sok', p: 'A2 B2 C2', fill: 'zold', c: 'zold' }, { k: 'sz2', r: true, t: 'vonas', p: 'A2 C2', n: 2 }, { k: 'sz2', r: true, t: 'vonas', p: 'C2 B2', n: 2 }, { k: 'sz2', r: true, t: 'vonas', p: 'A2 B2', n: 2 },
  { k: 'sz2', r: true, t: 'tx', at: 'A2 C2', s: 'a', d: [-24, -10] }, { k: 'sz2', r: true, t: 'tx', at: 'A2 T2', s: 'a/2', d: [0, 26] },
  { k: 'sz2', r: true, t: 'sz', p: 'C2 T2', c: 'piros', szagg: true }, { k: 'sz2', r: true, t: 'der', p: 'C2 T2 B2', c: 'piros', s: 20 }, { k: 'sz2', r: true, t: 'tx', at: 'C2 T2', s: 'm', d: [-22, 0], c: 'piros' },
  { k: 'sp2', r: true, t: 'pt', p: 'S2', nev: 'S', c: 'lila', d: [22, -4] },
] };

const EGYSZ = { pontok: { A1: [0, 0], B1: [16, 0], C1: [8, 6], T1: [8, 0] }, kozep: [8, 2], hmax: 420, e: MAG2.e.slice(0, 10) };
const SZAB = { pontok: { A2: [20, 0], B2: [32, 0], C2: [26, h12], T2: [26, 0], S2: [26, h12 / 3] }, kozep: [26, 3], hmax: 440, e: MAG2.e.slice(10).map((x) => (x.k === 'sp2' ? x : { ...x, k: undefined, r: false })) };

// 16. dia: félnégyzet és félszabályos háromszög
const NEV = { pontok: { A1: [0, 0], B1: [5, 0], C1: [0, 5], A2: [8, 0], B2: [8 + 7 * Math.sqrt(3), 0], C2: [8, 7] }, kozep: [8, 2], hmax: 300, e: [
  { t: 'sok', p: 'A1 B1 C1', fill: 'kek' }, { t: 'der', p: 'B1 A1 C1' }, { t: 'vonas', p: 'A1 B1' }, { t: 'vonas', p: 'A1 C1' },
  { t: 'iv', p: 'A1 B1 C1', nev: '45°', ivr: 46, c: 'kek', m: 30 }, { t: 'iv', p: 'B1 C1 A1', nev: '45°', ivr: 46, c: 'kek', m: 30 },
  { t: 'tx', at: 'A1 B1', s: 'a', d: [0, 26] }, { t: 'tx', at: 'A1 C1', s: 'a', d: [-24, 0] }, { t: 'tx', at: 'B1 C1', s: 'a√2', d: [34, -16], c: 'piros' },
  { k: 'f2', r: true, t: 'sok', p: 'A2 B2 C2', fill: 'zold', c: 'zold' }, { k: 'f2', r: true, t: 'der', p: 'B2 A2 C2' },
  { k: 'f2', r: true, t: 'iv', p: 'A2 B2 C2', nev: '30°', ivr: 60, c: 'zold', m: 30 }, { k: 'f2', r: true, t: 'iv', p: 'B2 C2 A2', nev: '60°', ivr: 40, c: 'zold', m: 30 },
  { k: 'f2', r: true, t: 'tx', at: 'A2 C2', s: 'a', d: [-24, 0] }, { k: 'f2', r: true, t: 'tx', at: 'A2 B2', s: 'a√3', d: [0, 26] }, { k: 'f2', r: true, t: 'tx', at: 'B2 C2', s: '2a', d: [20, -24], c: 'piros' },
] };

module.exports = {
  id: 'erettsegi_11_2_haromszogek',
  course: 'Érettségi · 11. Síkgeometria',
  lesson: 'Háromszögek, Pitagorasz-tétel',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a háromszögekről és a Pitagorasz-tételről lesz szó: szinte minden geometriai érettségi feladatban ott vannak.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Az ókori Egyiptomban a kötélvetők egy 12 egyenlő részre csomózott kötéllel raktak ki derékszöget a földön. Hogyan csinálták?',
      show: [{ t: 'emoji', e: '🪢', at: 0.15 }, { t: 'iras', text: '12 egyenlő rész ⟶ derékszög?', at: 0.5 }] },
    { say: 'Gondolkodj el rajta! A videó közepén megmutatom a megoldást, és azt is, miért működik.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: a háromszög szögei és oldalai, a nevezetes vonalak és pontok, a beírt és a köré írt kör, és a Pitagorasz-tétel.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Szögek és oldalak', szo: 'szögei' },
        { html: 'Nevezetes vonalak és pontok', szo: 'nevezetes' },
        { html: 'Beírt és köré írt kör', szo: 'beírt' },
        { html: 'Pitagorasz-tétel', szo: 'Pitagorasz' }] } },
    { say: 'Füzetet, vonalzót elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '📐'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 11. Síkgeometria · 11.2', title: 'Háromszögek, Pitagorasz-tétel', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A háromszög a geometria alapköve: minden sokszög felbontható háromszögekre, és a legtöbb távolság végül egy derékszögű háromszögből jön ki.', show: kiemelt('blue', 'Minden geometriai feladat mélyén', 'egy háromszög, nagyon gyakran egy <b>derékszögű</b> háromszög.') },
      { say: 'Az első részben 2-3 pontos rövid kérdés: egy hiányzó oldal Pitagorasz-tétellel, egy súlyvonal, vagy hogy melyik nevezetes vonal megy át az oldalfelező ponton.', show: sor('green', '1', 'I. rész: hiányzó oldal, súlyvonal, nevezetes vonalak – 2–3 pont') },
      { say: 'A második részben egy nagyobb feladat része: rombusz egy téglalapban, egy trapéz átlója, egy burkolókő szögei.', show: sor('purple', '2', 'II. rész: téglalap, trapéz, ötszög – benne egy derékszögű háromszög') },
      { say: 'A kulcs mindig ugyanaz: rajzolj ábrát, és keresd meg benne a derékszögű háromszöget!', show: sor('amber', '3', 'ábra – adatok – összefüggés – számolás – válasz') },
      { say: 'A leggyakoribb pontvesztés: a befogó helyett átfogóval számolsz. Ezt ma rendbe tesszük!', show: jegyzet('A leggyakoribb hiba: befogónál is összeadás a kivonás helyett!') },
    ] },
    // 3
    { kicker: 'Szögek', title: 'Jelölések és a belső szögek összege', steps: [
      { say: 'Először a jelölés. A csúcsok A, B és C. Az A-val szemközti oldal a kis a, a B-vel szemközti a kis b, a C-vel szemközti a kis c. A szögek alfa, béta és gamma.',
        show: [GR('h', SZOG, 'az ABC háromszög oldalaival és szögeivel', 620), sor('blue', '1', 'csúcs <b>A</b> ⟷ szemközti oldal <b>a</b> ⟷ szög <b>α</b>')] },
      { say: 'Miért 180 fok a belső szögek összege? Húzz a C csúcson át egy egyenest, amely párhuzamos az AB oldallal!', show: [cs('h', { mutat: ['e'] }), sor('purple', '2', 'C-n át: e ∥ AB')] },
      { say: 'A párhuzamos szelők miatt a bal oldali szög egyenlő alfával, a jobb oldali bétával. Ezek váltószögek.', show: [cs('h', { mutat: ['v'] }), sor('purple', '3', 'váltószögek: a C-nél újra α és β')] },
      { say: 'A C csúcsnál tehát egymás mellett ott van az alfa, a gamma és a béta, és együtt egy egyenesszöget adnak.', show: eredmeny('α + β + γ = 180°') },
      { say: 'A szögek szerint a háromszög hegyesszögű, derékszögű vagy tompaszögű. Az oldalak szerint lehet egyenlő szárú, vagy szabályos, ha mindhárom oldala egyenlő.', show: sor('green', '4', 'hegyes-, derék-, tompaszögű · egyenlő szárú · szabályos (60°, 60°, 60°)') },
    ] },
    // 4
    { kicker: 'Szögek', title: 'Külső szögek és szögszámítás', steps: [
      { say: 'Hosszabbítsd meg az AB oldalt a B-n túl! A meghosszabbítás és a BC oldal közötti szög a B csúcsnál lévő külső szög. Ez a belső szög mellékszöge.',
        show: [GR('k', KUL, 'az ABC háromszög a B csúcsnál lévő külső szöggel', 620), cs('k', { mutat: ['kul'] }), sor('blue', '1', "β′ = 180° − β   (mellékszög)")] },
      { say: 'És a lényeg: a külső szög egyenlő a nem mellette fekvő két belső szög összegével. Béta vessző egyenlő alfa plusz gamma.', show: [cs('k', { mutat: ['ag'] }), sor('purple', '2', "β′ = α + γ")] },
      { say: 'A három külső szög összege mindig 360 fok.', show: sor('purple', '3', "α′ + β′ + γ′ = 360°") },
      { say: 'Példa: ha két belső szög 48 és 75 fok, a harmadik csúcsnál a külső szög egyszerűen 48 plusz 75, vagyis 123 fok.', show: sor('green', '4', 'két szög 48° és 75°   ⟶   a harmadik külső szög: 48° + 75° = 123°') },
      { say: 'Figyelj az egyenlő szárú háromszögre! Ha az egyik szög 40 fok, az lehet az alapon fekvő szög, ekkor 40, 40 és 100 fok, de lehet a szárszög is, ekkor 40, 70 és 70 fok. Két megoldás van!',
        show: sor('amber', '5', 'egyenlő szárú, egy szöge 40°:   40°, 40°, 100°   <b>vagy</b>   40°, 70°, 70°') },
    ] },
    // 5
    { kicker: 'Oldalak', title: 'Háromszög-egyenlőtlenség', steps: [
      { say: 'Bármely három szakaszból lehet háromszöget építeni? A 4, 5 és 7 centiméteres szakaszokból igen: a háromszög bezárul.',
        show: [GT('e', EGY, 'a 4, 5, 7 oldalú háromszög és a 3, 4, 7 hosszú szakaszok'), sor('green', '1', 'bármely két oldal összege nagyobb a harmadiknál:   a + b &gt; c')] },
      { say: 'A 3, 4 és 7 centiméteresből viszont nem: 3 plusz 4 pontosan 7, a két rövidebb szakasz rálapul a leghosszabbra.', show: [cs('e', { mutat: ['t2'] }), sor('red', '2', '3 + 4 = 7:   nem háromszög, a szakaszok egy egyenesre esnek')] },
      { say: 'Nem kell mindhárom egyenlőtlenséget ellenőrizni: elég, ha a két rövidebb oldal összege nagyobb a leghosszabbnál.', show: sor('purple', '3', 'gyors próba: a két <b>rövidebb</b> összege &gt; a leghosszabb') },
      { say: 'Ha két oldal 7 és 12 centiméter, a harmadik nagyobb a különbségüknél és kisebb az összegüknél: 5 és 19 között van. Egész centiméterben ez 6-tól 18-ig 13 lehetőség.', show: sor('blue', '4', '7 és 12:   5 &lt; c &lt; 19   ⟶   c = 6, 7, …, 18:   13 lehetőség') },
      { say: 'És még egy szabály: nagyobb oldallal szemben nagyobb szög van. Ha az oldalak 9, 12 és 7, a legkisebb szög a 7-es oldallal szemközti gamma.', show: sor('green', '5', 'nagyobb oldallal szemben nagyobb szög:   a = 9, b = 12, c = 7   ⟶   γ a legkisebb') },
    ] },
    // 6
    { kicker: 'Nevezetes vonalak', title: 'Magasság és magasságpont', steps: [
      { say: 'A magasság a csúcsból a szemközti oldal egyenesére bocsátott merőleges szakasz. Itt a C-ből húzott m c.',
        show: [GR('m', MAG, 'az ABC háromszög a C-ből húzott magassággal', 600), sor('blue', '1', 'magasság: csúcsból merőleges a szemközti oldal <b>egyenesére</b>')] },
      { say: 'Húzd be a másik két magasságot is! A három magasságvonal egy pontban metszi egymást: ez a magasságpont, M.', show: [cs('m', { mutat: ['tob', 'mp'] }), sor('purple', '2', 'a három magasságvonal egy pontban: <b>M</b>')] },
      { say: 'Hegyesszögű háromszögben M belül van. Derékszögűben éppen a derékszögű csúcs, mert a két befogó egymás magassága. Tompaszögűben kívül esik.', show: sor('purple', '3', 'M: hegyesszögűben belül · derékszögűben a derékszögű csúcs · tompaszögűben kívül') },
      { say: 'A terület bármelyik oldallal felírható: az oldal szorozva a hozzá tartozó magassággal, osztva 2-vel.', show: sor('green', '4', `T = ${tort(`a · ${m('a')}`, 2)} = ${tort(`b · ${m('b')}`, 2)} = ${tort(`c · ${m('c')}`, 2)}`) },
      { say: 'Ebből kapsz egy másik magasságot. Legyen a egyenlő 10, m a egyenlő 9, és b egyenlő 15. A terület 10-szer 9 per 2, vagyis 45.',
        show: [sor('green', '5', `a = 10, ${m('a')} = 9, b = 15:   ${m('b')} = ?`), lev('T', `${tort('10 · 9', 2)} = 45`)] },
      { say: 'A b oldallal is ugyanennyi: 15-ször m b, osztva 2-vel, egyenlő 45. Szorzok 2-vel, aztán osztok 15-tel: m b egyenlő 6. A hosszabb oldalhoz rövidebb magasság tartozik.',
        show: [lev(tort(`15 · ${m('b')}`, 2), '45', '· 2', { uj: true }), lev(`15 · ${m('b')}`, '90', ': 15'), lev(m('b'), '6')] },
    ] },
    // 7
    { kicker: 'Nevezetes vonalak', title: 'Súlyvonal, súlypont, középvonal', steps: [
      { say: 'A súlyvonal a csúcsot a szemközti oldal felezőpontjával köti össze. Itt a C-t az AB oldal F c felezőpontjával.',
        show: [GR('s', SUL, 'az ABC háromszög a súlyvonalakkal', 600), sor('blue', '1', 'súlyvonal: csúcs ⟶ a szemközti oldal <b>felezőpontja</b>')] },
      { say: 'A három súlyvonal egy pontban metszi egymást, ez a súlypont, S. A súlypont mindig a háromszög belsejében van.', show: [cs('s', { mutat: ['sv', 'sp'] }), sor('purple', '2', 'a három súlyvonal egy pontban: <b>S</b> (mindig belül)')] },
      { say: 'A legfontosabb tulajdonsága: a súlypont minden súlyvonalat a csúcstól számítva 2 : 1 arányban oszt. A hosszabb darab a csúcs felől van.', show: [cs('s', { mutat: ['ar'] }), sor('purple', '3', 'CS : SF<sub>c</sub> = 2 : 1   (a csúcstól ⅔, a felezőponttól ⅓)')] },
      { say: 'Ha a súlyvonal 15 centiméter, a súlypont a csúcstól 10, a felezőponttól 5 centiméterre van.', show: sor('green', '4', `${s_('c')} = 15:   CS = ⅔ · 15 = 10,   SF<sub>c</sub> = 5`) },
      { say: 'A két oldalfelező pontot összekötő szakasz a középvonal. Párhuzamos a harmadik oldallal, és fele olyan hosszú. Ha c egyenlő 14, a középvonal 7.', show: [cs('s', { mutat: ['kv'] }), sor('green', '5', 'középvonal: F<sub>a</sub>F<sub>b</sub> ∥ AB,   F<sub>a</sub>F<sub>b</sub> = c/2:   14 ⟶ 7')] },
    ] },
    // 8
    { kicker: 'Nevezetes körök', title: 'Oldalfelező merőlegesek és a köré írt kör', steps: [
      { say: 'Az oldalfelező merőleges az oldal felezőpontjában merőleges az oldalra. Minden pontja egyenlő messze van az oldal két végpontjától.',
        show: [GR('o', KOR, 'az ABC háromszög az oldalfelező merőlegesekkel és a köré írt körrel', 600), sor('blue', '1', 'oldalfelező merőleges: minden pontja egyenlő távol A-tól és B-től')] },
      { say: 'A három oldalfelező merőleges egy pontban metszi egymást, ez az O pont. Ez mindhárom csúcstól egyenlő messze van.', show: [cs('o', { mutat: ['tob'] }), sor('purple', '2', 'egy pontban: <b>O</b>,   OA = OB = OC = R')] },
      { say: 'Ezért az O középpontú, R sugarú kör átmegy mindhárom csúcson: ez a köré írt kör.', show: [cs('o', { mutat: ['kor'] }), sor('purple', '3', 'köré írt kör: középpontja O, sugara R')] },
      { say: 'Hegyesszögű háromszögben O belül van, tompaszögűben kívül. Derékszögűben pontosan az átfogó felezőpontja: ez Thalész tétele.', show: sor('amber', '4', 'O: hegyesszögűben belül · tompaszögűben kívül · derékszögűben az <b>átfogó felezőpontja</b>') },
      { say: 'Példa: a befogók 9 és 12 centiméter. A Pitagorasz-tétellel c négyzet egyenlő 81 plusz 144, az 225. Gyököt vonok: az átfogó 15.', show: [lev(`${N(9)} + ${N(12)}`, N('c')), lev('225', N('c'), '√'), lev('15', 'c')] },
      { say: 'A köré írt kör sugara az átfogó fele, 7,5 centiméter. Ugyanennyi az átfogóhoz tartozó súlyvonal is.', show: sor('green', '5', `R = c/2 = 15/2 = 7,5 cm = ${s_('c')}`) },
    ] },
    // 9
    { kicker: 'Nevezetes körök', title: 'Szögfelezők és a beírt kör', steps: [
      { say: 'A három belső szögfelező is egy pontban metszi egymást. Ez az I pont, és mindig a háromszög belsejében van.',
        show: [GR('b', BEI, 'a 6, 8, 10 oldalú derékszögű háromszög a szögfelezőkkel és a beírt körrel', 560), sor('blue', '1', 'a belső szögfelezők egy pontban: <b>I</b> (mindig belül)')] },
      { say: 'Az I pont mindhárom oldaltól egyenlő messze van, ezért az I középpontú kör mindhárom oldalt érinti. Ez a beírt kör. Az érintési pontba húzott sugár merőleges az oldalra.', show: [cs('b', { mutat: ['kor'] }), sor('purple', '2', 'beírt kör: minden oldalt érinti, a sugár ⊥ az oldalra')] },
      { say: 'A sugarát a területből kapod: a terület egyenlő r szorozva a félkerülettel. Tehát r egyenlő a terület osztva a félkerülettel.', show: sor('purple', '3', `T = r · s   ⟶   r = ${tort('T', 's')}   (s: a félkerület)`) },
      { say: 'A 6, 8, 10-es háromszögben a terület 6-szor 8 per 2, az 24. A félkerület 24 per 2, vagyis 12.', show: [lev('T', `${tort('6 · 8', 2)} = 24`), lev('s', `${tort('6 + 8 + 10', 2)} = 12`)] },
      { say: 'Beírom a képletbe: 24 egyenlő r-szer 12. Osztok 12-vel: a beírt kör sugara 2.', show: [lev('24', 'r · 12', ': 12', { uj: true }), lev('2', 'r')] },
      { say: 'Derékszögű háromszögben van gyorsabb út is: a derékszögnél egy r oldalú négyzet keletkezik, és r egyenlő a plusz b mínusz c, osztva 2-vel. 6 plusz 8 mínusz 10 az 4, a fele 2. Ugyanaz!',
        show: [cs('b', { mutat: ['negy'] }), sor('green', '4', `derékszögűben: r = ${tort('a + b − c', 2)} = ${tort('6 + 8 − 10', 2)} = 2 ✓`)] },
    ] },
    // 10
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Az a) részben egy háromszög szögeinek aránya 2 : 3 : 4. Mekkorák a belső és a külső szögei? A b) részben két oldal 5 és 8 centiméter. Hányféle egész centiméter lehet a harmadik? A c) részben egy súlyvonal 12 centiméter. Milyen messze van a súlypont a csúcstól és a felezőponttól? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: 'a)  Egy háromszög szögeinek aránya 2 : 3 : 4. Mekkorák a belső és a külső szögei?\nb)  Két oldal 5 cm és 8 cm. Hányféle egész cm lehet a harmadik oldal?\nc)  Egy súlyvonal 12 cm. Milyen messze van a súlypont a csúcstól és a felezőponttól?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben legyen egy rész x. A szögek 2x, 3x és 4x, az összegük 180 fok. Összevonok: 9x egyenlő 180. Osztok 9-cel: egy rész 20 fok.', show: [lev('2x + 3x + 4x', '180°', 'összevonás'), lev('9x', '180°', ': 9'), lev('x', '20°')] },
      { say: 'A szögek 40, 60 és 80 fok. A külső szögek 140, 120 és 100 fok, összesen 360.', show: sor('blue', 'a', '40°, 60°, 80°;   külső szögek: 140°, 120°, 100° (Σ = 360° ✓)') },
      { say: 'A b) részben a harmadik oldal 3 és 13 között van, a határok nélkül. Egészként 4-től 12-ig, ez 9 lehetőség.', show: sor('purple', 'b', '8 − 5 &lt; c &lt; 8 + 5   ⟶   c = 4, 5, …, 12:   9 lehetőség') },
      { say: 'A c) részben a súlyvonal kétharmada a csúcsig, az 8 centiméter, egyharmada a felezőpontig, az 4 centiméter.', show: sor('green', 'c', '⅔ · 12 = 8 cm a csúcstól,   ⅓ · 12 = 4 cm a felezőponttól') },
      { say: 'Ha a b) részben 11 jött ki, beleszámoltad a 3-at és a 13-at. De 3 plusz 5 pontosan 8, abból nincs háromszög!', show: jegyzet('A határ nem jó: 3 + 5 = 8 lelapul, 5 + 8 = 13 is.') },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a kötélvetők', steps: [
      { say: 'És itt a videó eleji kérdés! Hogyan raktak ki a kötélvetők derékszöget egy 12 egyenlő részre osztott kötéllel? Úgy, hogy 3, 4 és 5 résznyi oldalú háromszöget feszítettek ki.',
        show: [GR('p', KOT, 'a 3, 4, 5 egység oldalú háromszög a kötél csomóival, az oldalakra rajzolt négyzetekkel', 600), sor('blue', '1', '3 + 4 + 5 = 12 rész:   a kötél egy 3, 4, 5 oldalú háromszög')] },
      { say: 'Rajzolj négyzetet mindegyik oldalra! A két kisebb területe 9 és 16, együtt 25. Ez pontosan a legnagyobb négyzet területe.', show: [cs('p', { mutat: ['nk'] }), sor('purple', '2', `${N(3)} + ${N(4)} = 9 + 16 = 25 = ${N(5)}`)] },
      { say: 'Ez a Pitagorasz-tétel: derékszögű háromszögben a két befogó négyzetének összege egyenlő az átfogó négyzetével.', show: eredmeny(`${N('a')} + ${N('b')} = ${N('c')}`) },
      { say: 'A kötélvetők a megfordítását használták: ha egy háromszög oldalaira a négyzet plusz b négyzet egyenlő c négyzet, akkor a háromszög derékszögű. A derékszög a leghosszabb oldallal szemben van.',
        show: [cs('p', { mutat: ['der'] }), sor('green', '3', `megfordítás: ha ${N('a')} + ${N('b')} = ${N('c')}, akkor derékszögű (a c-vel szemben)`)] },
      { say: 'Tehát a 3 és a 4 résznyi oldal között derékszög keletkezik. Egyszerű, és ma is működik: kerti ágyásnál, burkolásnál ma is így ellenőrzik.', show: valasz('3, 4, 5 egységnyi oldal: a <b>3</b> és a <b>4</b> között derékszög') },
    ] },
    // 12
    { kicker: 'Pitagorasz-tétel', title: 'Átfogó vagy befogó?', steps: [
      { say: 'Az átfogó a derékszöggel szemközti, leghosszabb oldal. Ha a két befogó ismert, összeadsz.',
        show: [GR('d', DER, 'derékszögű háromszög a, b befogókkal, c átfogóval', 600), sor('blue', '1', 'átfogó a kérdés: a = 6, b = 8 ⟶ <b>összeadás</b>')] },
      { say: 'Ha a két befogó 6 és 8: 6 négyzet plusz 8 négyzet egyenlő c négyzet. 36 plusz 64 az 100. Gyököt vonok: az átfogó 10.', show: [lev(`${N(6)} + ${N(8)}`, N('c')), lev('100', N('c'), '√'), lev('10', 'c')] },
      { say: 'Ha az átfogó és egy befogó ismert, kivonsz! Az átfogó 13, az egyik befogó 5: 5 négyzet plusz b négyzet egyenlő 13 négyzet.', show: [sor('purple', '2', 'befogó a kérdés: a = 5, c = 13 ⟶ <b>kivonás</b>'), lev(`${N(5)} + ${N('b')}`, N(13), '− 25', { tone: 'purple' })] },
      { say: 'Kivonok 25-öt: b négyzet egyenlő 169 mínusz 25, az 144. Gyököt vonok: a másik befogó 12.', show: [lev(N('b'), '144', '√', { tone: 'purple' }), lev('b', '12', null, { tone: 'purple' })] },
    ] },
    // 13
    { kicker: 'Pitagorasz-tétel', title: 'Milyen a háromszög?', steps: [
      { say: 'A tétel megfordítása a szögfajtát is eldönti. Ha c a leghosszabb oldal, hasonlítsd össze a négyzet plusz b négyzetet c négyzettel: ha nagyobb, hegyesszögű, ha egyenlő, derékszögű, ha kisebb, tompaszögű.',
        show: [GR('d', DER, 'derékszögű háromszög a, b befogókkal, c átfogóval', 600), sor('amber', '1', `${N('a')} + ${N('b')}  &gt;  =  &lt;  ${N('c')}   ⟶   hegyes-, derék-, tompaszögű`)] },
      { say: 'A 7, 8, 11-es háromszög: 49 plusz 64 az 113, a 11 négyzete 121. Kisebb, tehát tompaszögű.', show: sor('red', '2', `7, 8, 11:   49 + 64 = 113 &lt; 121   ⟶   tompaszögű`) },
      { say: 'A 8, 15, 17-es: 64 plusz 225 az 289, és 17 négyzete is 289, tehát derékszögű.', show: sor('green', '3', `8, 15, 17:   64 + 225 = 289 = ${N(17)}   ⟶   derékszögű`) },
      { say: 'Mekkora itt az átfogóhoz tartozó magasság? Írd fel a területet kétféleképpen: 17-szer m c per 2 egyenlő 8-szor 15 per 2.',
        show: [cs('d', { mutat: ['mc'] }), lev(tort(`17 · ${m('c')}`, 2), tort('8 · 15', 2), '· 2')] },
      { say: 'Szorzok 2-vel: 17-szer m c egyenlő 120. Osztok 17-tel: m c körülbelül 7,06.', show: [lev(`17 · ${m('c')}`, '120', ': 17'), lev(m('c'), '7,06', null, { jel: '≈' })] },
      { say: 'Érdemes fejből tudni a leggyakoribb pitagoraszi számhármasokat: 3, 4, 5; 5, 12, 13; 8, 15, 17; 7, 24, 25, és a többszöröseiket.', show: telj(jegyzet('Pitagoraszi hármasok: 3–4–5 · 5–12–13 · 8–15–17 · 7–24–25 (és többszöröseik: 6–8–10, 9–12–15)')) },
    ] },
    // 14
    { kicker: 'Pitagorasz-tétel', title: 'Az egyenlő szárú háromszög magassága', steps: [
      { say: 'Egyenlő szárú háromszögben az alaphoz tartozó magasság felezi az alapot. Két egybevágó derékszögű háromszöget kapsz: ezt a magasságot mindig húzd be először!',
        show: [GR('q', EGYSZ, 'egyenlő szárú háromszög (alap 16, szár 10) az alaphoz tartozó magassággal', 600), sor('blue', '•', 'az alaphoz tartozó magasság <b>felezi</b> az alapot')] },
      { say: 'Ha az alap 16, a szár 10 centiméter, a fél alap 8. A derékszögű háromszögben az átfogó a szár: m négyzet plusz 8 négyzet egyenlő 10 négyzet.', show: lev(`${N('m')} + ${N(8)}`, N(10), '− 64') },
      { say: 'Kivonok 64-et: m négyzet egyenlő 36. Gyököt vonok: a magasság 6 centiméter.', show: [lev(N('m'), '36', '√'), lev('m', '6')] },
      { say: 'A terület az alap szorozva a magassággal, osztva 2-vel: 16-szor 6 per 2, az 48 négyzetcentiméter.', show: [lev('T', `${tort('16 · 6', 2)} = 48`, null, { uj: true }), valasz('m = <b>6 cm</b>,   T = <b>48 cm²</b>')] },
    ] },
    // 15
    { kicker: 'Pitagorasz-tétel', title: 'A szabályos háromszög magassága', steps: [
      { say: 'A szabályos háromszögben ugyanez a gondolat: a szár a, a fél alap a per 2. Tehát m négyzet, plusz a per 2 a négyzeten, egyenlő a négyzet.',
        show: [GR('q', SZAB, 'szabályos háromszög a magasságával', 560), SZ(300, 430)(`${N('m')} + ${N(`(${tort('a', 2)})`)}`, N('a'), `− ${tort(N('a'), 4)}`)] },
      { say: 'Kivonok a négyzet per 4-et: m négyzet egyenlő 3 a négyzet per 4. Gyököt vonok: m egyenlő gyök 3 per 2-ször a.', show: [SZ(300, 430)(N('m'), tort(`3${N('a')}`, 4), '√'), SZ(300, 430)('m', `${tort('√3', 2)} · a`)] },
      { say: 'Ha a egyenlő 12, a magasság 6 gyök 3, körülbelül 10,39 centiméter. A terület 12-szer 6 gyök 3 per 2, az 36 gyök 3, körülbelül 62,35 négyzetcentiméter.', show: [SZ(300, 430)('m', `${tort('√3', 2)} · 12 = 6√3 ≈ 10,39`, null, { uj: true }), SZ(300, 430)('T', `${tort('12 · 6√3', 2)} = 36√3 ≈ 62,35`)] },
      { say: 'Szabályos háromszögben mind a négy nevezetes pont egybeesik. A súlypont harmadolja a magasságot, így a köré írt kör sugara a magasság kétharmada, 4 gyök 3, a beírt köré az egyharmada, 2 gyök 3.',
        show: [cs('q', { mutat: ['sp2'] }), sor('green', '•', 'M = S = O = I: a súlypont harmadolja a magasságot'), sor('green', '•', 'R = ⅔m = 4√3 ≈ 6,93 cm,   r = ⅓m = 2√3 ≈ 3,46 cm')] },
    ] },
    // 16
    { kicker: 'Pitagorasz-tétel', title: 'A két nevezetes derékszögű háromszög', steps: [
      { say: 'Két derékszögű háromszöget érdemes fejből tudni. Az első a félnégyzet: egy négyzet átlója vágja ketté. A szögei 45, 45 és 90 fok, az átfogója a gyök 2-ször a.',
        show: [GT('n', NEV, 'a félnégyzet és a félszabályos háromszög'), sor('blue', '1', '45°–45°–90°:   a : a : a√2')] },
      { say: 'Ha a befogó 5 centiméter, az átfogó 5 gyök 2, körülbelül 7,07 centiméter. Ez egyben az 5 centis négyzet átlója.', show: sor('blue', '2', 'a = 5:   átfogó 5√2 ≈ 7,07 cm   (a négyzet átlója)') },
      { say: 'A második a félszabályos háromszög: egy szabályos háromszög fele. A szögei 30, 60 és 90 fok, az oldalai a, gyök 3-szor a, és 2a.', show: [cs('n', { mutat: ['f2'] }), sor('purple', '3', '30°–60°–90°:   a : a√3 : 2a')] },
      { say: 'Ha az átfogó 14 centiméter: 2a egyenlő 14. Osztok 2-vel: a rövidebb befogó 7. A hosszabb befogó 7 gyök 3, körülbelül 12,12 centiméter.', show: [lev('2a', '14', ': 2', { tone: 'purple' }), lev('a', '7', 'a rövidebb befogó', { tone: 'purple' }), lev('a√3', '7√3 ≈ 12,12', 'a hosszabb befogó', { tone: 'purple' })] },
      { say: 'Jegyezd meg: a 30 fokos szöggel szemközti befogó az átfogó fele!', show: jegyzet('A 30°-kal szemközti befogó = az átfogó fele!') },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Egy egyenlő szárú háromszög alapja 12, szárai 10 centiméteresek. Az a) részben számítsd ki az alaphoz tartozó magasságot és a területet! A b) részben a beírt kör sugarát! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Egy egyenlő szárú háromszög alapja 12 cm, szárai 10 cm hosszúak.\na)  Számítsd ki az alaphoz tartozó magasságát és a területét!\nb)  Számítsd ki a beírt körének sugarát!' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'A magasság felezi az alapot, a fél alap 6. Pitagorasz-tétel: m négyzet plusz 6 négyzet egyenlő 10 négyzet.', show: lev(`${N('m')} + ${N(6)}`, N(10), '− 36') },
      { say: 'Kivonok 36-ot: m négyzet egyenlő 64. Gyököt vonok: a magasság 8 centiméter.', show: [lev(N('m'), '64', '√'), lev('m', '8 cm')] },
      { say: 'A terület 12-szer 8 per 2, az 48 négyzetcentiméter.', show: lev('T', `${tort('12 · 8', 2)} = 48 cm²`) },
      { say: 'Ha a magasságra gyök 136 jött ki, a 6-ot és a 10-et összeadtad. A magasság befogó, ezért kivonás kell!', show: jegyzet('√(10² + 6²)? A magasság befogó: kivonás kell!') },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.: a b) rész', steps: [
      { say: 'Jöjjön a b) rész, a beírt kör sugara! A terület 48, és tudjuk, hogy a terület egyenlő r-szer a félkerület.', show: sor('blue', 'b', 'T = 48 cm²,   T = r · s   (s: a félkerület)') },
      { say: 'A félkerület 10 plusz 10 plusz 12 per 2, az 16.', show: lev('s', `${tort('10 + 10 + 12', 2)} = 16`) },
      { say: 'Beírom a képletbe: 48 egyenlő r-szer 16. Osztok 16-tal: a beírt kör sugara 3 centiméter.', show: [lev('48', 'r · 16', ': 16', { uj: true }), lev('3', 'r')] },
      { say: 'Tehát a magasság 8, a terület 48, a beírt kör sugara pedig 3 centiméter.', show: valasz('a) m = <b>8 cm</b>, T = <b>48 cm²</b>      b) r = <b>3 cm</b>') },
    ] },
    // 19
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a befogót is összeadással számolod. Ha az átfogó adott, kivonás kell.', show: sor('red', '1', `befogó: √(${N(13)} − ${N(5)}) = 12,   <b>nem</b> √(${N(13)} + ${N(5)})`) },
      { say: 'A második: elfogadod az egyenlőséget a háromszög-egyenlőtlenségben. A 3, 4, 7 nem háromszög.', show: sor('red', '2', '3 + 4 = 7: <b>nem</b> háromszög, szigorúan nagyobb kell') },
      { say: 'A harmadik: a külső szöget 360 mínusz alfának veszed. A külső szög a mellékszög: 180 mínusz alfa.', show: sor('red', '3', "α′ = 180° − α,   <b>nem</b> 360° − α") },
      { say: 'A negyedik: a súlypont arányát fordítva használod. A csúcs felőli darab a hosszabb, a súlyvonal kétharmada.', show: sor('red', '4', 'a csúcstól ⅔, a felezőponttól ⅓ – nem fordítva!') },
      { say: 'Az ötödik: egyenlő szárú háromszögnél csak az egyik esetet adod meg. Ha nem derül ki, melyik szögről van szó, két megoldás lehet!', show: sor('red', '5', 'egyenlő szárú, 40°:   40°, 40°, 100°   és   40°, 70°, 70°') },
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A belső szögek összege 180 fok, a külső szög a nem mellette fekvő két belső szög összege.', show: sor('blue', '1', "α + β + γ = 180°,   β′ = α + γ,   a külső szögek összege 360°") },
      { say: 'Háromszög csak akkor van, ha a két rövidebb oldal összege nagyobb a leghosszabbnál.', show: sor('purple', '2', 'a + b &gt; c   (a két rövidebb &gt; a leghosszabb)') },
      { say: 'A nevezetes pontok: a magasságpont, a súlypont, ami 2 : 1 arányban oszt, a köré írt kör középpontja, és a beírt kör középpontja.', show: sor('green', '3', 'M (magasságok) · S (2 : 1) · O (köré írt kör, R) · I (beírt kör, r = T/s)') },
      { say: 'A Pitagorasz-tétel: a négyzet plusz b négyzet egyenlő c négyzet, és a megfordítása is igaz. Befogóhoz kivonás kell.', show: sor('amber', '4', `${N('a')} + ${N('b')} = ${N('c')}  ⟺  derékszögű;   befogó: kivonás`) },
      { say: 'Mindig rajzolj ábrát, és keresd meg a derékszögű háromszöget! A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Ábra + derékszögű háromszög = pont! 💪') },
    ] },
  ],
};
