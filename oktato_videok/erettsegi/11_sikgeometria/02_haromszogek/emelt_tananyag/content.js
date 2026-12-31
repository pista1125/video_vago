// Érettségi · Emelt szint · 11. Síkgeometria · 11.2 Háromszögek, Pitagorasz-tétel · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/11-sikgeometria/02-haromszogek (theory.tsx, examples.tsx); weboldal-kulcs: e-haromszogek.
// A Pitagorasz-tétel bizonyítása átdarabolással és a megfordítása, a nevezetes pontok tételei bizonyítással, a súlypont 2 : 1 aránya,
// a szögfelezőtétel, magasság és súlyvonal az oldalakból (két Pitagorasz-tétel), derékszögű háromszögben 2R + 2r = a + b.
// Csak elmélet és kidolgozott minták; a hivatalos emelt szintű feladatok a párjában vannak: ../emelt_feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../abrak112.js (G.rajz, G.atdarabolas).
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../abrak112');
// széles levezetés: a bal (és ha kell, a jobb) hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZL = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const s_ = (i) => `s<sub>${i}</sub>`;
const m_ = (i) => `m<sub>${i}</sub>`;
const ix = (s, i) => `${s}<tspan dy="8" font-size="26">${i}</tspan>`;
const GR = (id, o, leiras, w = 600) => ({ ...A.abra(id, G.rajz({ sz: w, ...o }), leiras), bal: true, w });
const GT = (id, o, leiras) => telj(A.abra(id, G.rajz({ sz: 1100, hmax: 290, ...o }), leiras));

// ---- 3–4. dia: átdarabolás (a = 3, b = 5) ----
const ATD = { a: 3, b: 5, sz: 540 };

// ---- 5. dia: a megfordítás (két egybevágó háromszög) ----
const MEG = { pontok: { A: [0, 3], B: [4, 0], C: [0, 0], A2: [7, 3], B2: [11, 0], C2: [7, 0] }, kozep: [5.5, 1], hmax: 280, e: [
  { t: 'sok', p: 'ABC', fill: 'kek' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' },
  { t: 'tx', at: 'C B', s: 'a', d: [0, 28] }, { t: 'tx', at: 'C A', s: 'b', d: [-24, 0] }, { t: 'tx', at: 'A B', s: 'c', d: [16, -18] },
  { t: 'iv', p: 'B C A', nev: 'γ = ?', ivr: 30, c: 'piros', m: 30, tav: 30 },
  { k: 'mas', r: true, t: 'sok', p: 'A2 B2 C2', fill: 'zold', c: 'zold' }, { k: 'mas', r: true, t: 'der', p: 'B2 C2 A2', c: 'zold' },
  { k: 'mas', r: true, t: 'pt', p: 'A2', nev: 'A′' }, { k: 'mas', r: true, t: 'pt', p: 'B2', nev: 'B′' }, { k: 'mas', r: true, t: 'pt', p: 'C2', nev: 'C′' },
  { k: 'mas', r: true, t: 'tx', at: 'C2 B2', s: 'a', d: [0, 28] }, { k: 'mas', r: true, t: 'tx', at: 'C2 A2', s: 'b', d: [-24, 0] },
  { k: 'c2', r: true, t: 'tx', at: 'A2 B2', s: 'c′ = c', d: [44, -22], c: 'zold' },
] };

// ---- az alap-háromszög a bizonyításokhoz ----
const P0 = { A: [0, 0], B: [8, 0], C: [3.2, 5.2] };
const KP = G.sulypont(P0.A, P0.B, P0.C);
const HAR = [{ t: 'sok', p: 'ABC', fill: 'kek' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }];

// 6. dia: oldalfelező merőlegesek
const O = G.koreirt(P0.A, P0.B, P0.C), Rk = G.tav(O, P0.A);
const merol = (P, Q, ki = 1.3) => { const F = G.felezo(P, Q), d = G.tav(F, O) || 1e-9, n = [-(Q[1] - P[1]), Q[0] - P[0]], l = Math.hypot(...n);
  let u = [n[0] / l, n[1] / l]; if ((O[0] - F[0]) * u[0] + (O[1] - F[1]) * u[1] < 0) u = [-u[0], -u[1]];
  return [[F[0] - u[0] * 0.8, F[1] - u[1] * 0.8], [F[0] + u[0] * (d + ki), F[1] + u[1] * (d + ki)]]; };
const [fa1, fa2] = merol(P0.B, P0.C), [fb1, fb2] = merol(P0.A, P0.C), [fc1, fc2] = merol(P0.A, P0.B, 2.4);
const OFM = { pontok: { ...P0, O, fa1, fa2, fb1, fb2, fc1, fc2, Fa: G.felezo(P0.B, P0.C), Fb: G.felezo(P0.A, P0.C) }, kozep: KP, hmax: 460, e: [
  ...HAR,
  { t: 'sz', p: 'fa1 fa2', c: 'lila', szagg: true }, { t: 'vonas', p: 'B Fa' }, { t: 'vonas', p: 'Fa C' }, { t: 'tx', at: 'fa1', s: ix('f', 'a'), d: [20, 20], c: 'lila' },
  { t: 'sz', p: 'fb1 fb2', c: 'lila', szagg: true }, { t: 'vonas', p: 'A Fb', n: 2 }, { t: 'vonas', p: 'Fb C', n: 2 }, { t: 'tx', at: 'fb1', s: ix('f', 'b'), d: [-22, 16], c: 'lila' },
  { k: 'o', r: true, t: 'pt', p: 'O', c: 'lila', d: [28, 10] },
  { k: 'ob', r: true, t: 'sz', p: 'O B', c: 'kek', w: 4 }, { k: 'ob', r: true, t: 'sz', p: 'O C', c: 'kek', w: 4 },
  { k: 'oa', r: true, t: 'sz', p: 'O A', c: 'kek', w: 4 },
  { k: 'fc', r: true, t: 'sz', p: 'fc1 fc2', c: 'piros', szagg: true }, { k: 'fc', r: true, t: 'tx', at: 'fc1', s: ix('f', 'c'), d: [22, 14], c: 'piros' },
] };

// 7. dia: szögfelezők
const BI = G.beirt(P0.A, P0.B, P0.C), I = BI.I;
const Ta = G.talp(I, P0.B, P0.C), Tb = G.talp(I, P0.A, P0.C), Tc = G.talp(I, P0.A, P0.B);
const kiny = (V) => [V[0] + (I[0] - V[0]) * 1.35, V[1] + (I[1] - V[1]) * 1.35];
const SZF = { pontok: { ...P0, I, Ta, Tb, Tc, ea: kiny(P0.A), eb: kiny(P0.B), ec: kiny(P0.C) }, kozep: KP, hmax: 460, e: [
  ...HAR,
  { t: 'iv', p: 'B A C', ivr: 56, c: 'piros', n: 2 }, { t: 'iv', p: 'C B A', ivr: 50, c: 'zold' },
  { t: 'sz', p: 'A ea', c: 'piros', szagg: true }, { t: 'sz', p: 'B eb', c: 'zold', szagg: true },
  { k: 'i', r: true, t: 'pt', p: 'I', c: 'lila', d: [-28, -22] },
  { k: 'dc', r: true, t: 'sz', p: 'I Tc', c: 'lila', w: 4 }, { k: 'dc', r: true, t: 'der', p: 'I Tc B', c: 'lila', s: 18 },
  { k: 'db', r: true, t: 'sz', p: 'I Tb', c: 'lila', w: 4 }, { k: 'db', r: true, t: 'der', p: 'I Tb A', c: 'lila', s: 18 },
  { k: 'da', r: true, t: 'sz', p: 'I Ta', c: 'lila', w: 4 }, { k: 'da', r: true, t: 'der', p: 'I Ta C', c: 'lila', s: 18 },
  { k: 'gc', r: true, t: 'sz', p: 'C ec', c: 'sarga', szagg: true },
  { k: 'kor', r: true, t: 'kor', o: 'I', sug: BI.r, c: 'zold' },
] };

// 8. dia: súlyvonalak, 2 : 1
const Fa = G.felezo(P0.B, P0.C), Fb = G.felezo(P0.A, P0.C), Fc = G.felezo(P0.A, P0.B), S = KP;
const SUL = { pontok: { ...P0, Fa, Fb, Fc, S }, kozep: KP, hmax: 460, e: [
  { k: 'hs', r: true, t: 'sok', p: 'A B S', fill: 'sarga', c: 'nincs' }, { k: 'hs', r: true, t: 'sok', p: 'Fa Fb S', fill: 'zold', c: 'nincs' },
  { t: 'sok', p: 'ABC', fill: 'none' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' },
  { t: 'sz', p: 'A Fa', c: 'zold' }, { t: 'sz', p: 'B Fb', c: 'zold' },
  { t: 'pt', p: 'Fa', nev: ix('F', 'a'), d: [30, -10] }, { t: 'pt', p: 'Fb', nev: ix('F', 'b'), d: [-32, -10] }, { t: 'pt', p: 'S', c: 'piros', d: [0, 30] },
  { k: 'kv', r: true, t: 'sz', p: 'Fb Fa', c: 'lila', w: 6 }, { k: 'kv', r: true, t: 'tx', at: 'Fb Fa', s: 'c/2', d: [0, -26], c: 'lila', m: 32 },
  { k: 'cc', r: true, t: 'sz', p: 'C Fc', c: 'piros', szagg: true }, { k: 'cc', r: true, t: 'pt', p: 'Fc', nev: ix('F', 'c'), d: [0, 30] },
] };

// 9. dia: a fejtörő – kartonháromszög, csíkok a BC-vel párhuzamosan
const csikok = [];
for (let t = 0.2; t < 0.99; t += 0.13) csikok.push([G.oszt(P0.A, P0.B, t), G.oszt(P0.A, P0.C, t)]);
const KAR = { pontok: { ...P0, Fa, S }, kozep: KP, hmax: 460, e: [
  { t: 'sok', p: 'ABC', fill: '#f3dfb8', c: '#b98a3a' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' },
  ...csikok.map(([p, q]) => ({ k: 'csik', r: true, t: 'sz', p: [p, q], c: 'szurke', w: 4 })),
  ...csikok.map(([p, q]) => ({ k: 'kp', r: true, t: 'pt', p: G.felezo(p, q), nev: '', c: 'piros', rr: 6 })),
  { k: 'sv', r: true, t: 'sz', p: 'A Fa', c: 'piros', w: 5 }, { k: 'sv', r: true, t: 'pt', p: 'Fa', nev: ix('F', 'a'), d: [30, -6] },
  { k: 'sp', r: true, t: 'pt', p: 'S', nev: '✏️', c: 'lila', rr: 10, d: [10, 34] },
] };

// 10. dia: magasságvonalak – a csúcsokon át húzott párhuzamosok
const A1 = [P0.B[0] + P0.C[0] - P0.A[0], P0.B[1] + P0.C[1] - P0.A[1]], B1 = [P0.A[0] + P0.C[0] - P0.B[0], P0.A[1] + P0.C[1] - P0.B[1]], C1 = [P0.A[0] + P0.B[0] - P0.C[0], P0.A[1] + P0.B[1] - P0.C[1]];
const M = G.magassagpont(P0.A, P0.B, P0.C), Ha = G.talp(P0.A, P0.B, P0.C), Hb = G.talp(P0.B, P0.A, P0.C), Hc = G.talp(P0.C, P0.A, P0.B);
const MAG = { pontok: { ...P0, A1, B1, C1, M, Ha, Hb, Hc }, kozep: KP, hmax: 470, e: [
  { k: 'nagy', r: true, t: 'sok', p: 'A1 B1 C1', fill: 'szurke', c: 'szurke', w: 4 },
  { k: 'nagy', r: true, t: 'pt', p: 'A1', nev: 'A′' }, { k: 'nagy', r: true, t: 'pt', p: 'B1', nev: 'B′' }, { k: 'nagy', r: true, t: 'pt', p: 'C1', nev: 'C′' },
  ...HAR,
  { k: 'fel', r: true, t: 'vonas', p: 'B1 C', n: 1 }, { k: 'fel', r: true, t: 'vonas', p: 'C A1', n: 1 },
  { k: 'm', r: true, t: 'sz', p: 'C Hc', c: 'piros' }, { k: 'm', r: true, t: 'der', p: 'C Hc B', c: 'piros', s: 18 },
  { k: 'm', r: true, t: 'sz', p: 'A Ha', c: 'piros', szagg: true }, { k: 'm', r: true, t: 'sz', p: 'B Hb', c: 'piros', szagg: true },
  { k: 'mp', r: true, t: 'pt', p: 'M', c: 'piros', d: [24, -14] },
] };

// 11. dia: a szögfelezőtétel bizonyítása (a = 10, b = 6, c = 12)
const SZ = { A: [0, 0], B: [12, 0], C: [10 / 3, Math.sqrt(36 - 100 / 9)] };
const uBC = [(SZ.C[0] - SZ.B[0]) / 10, (SZ.C[1] - SZ.B[1]) / 10], E = [SZ.C[0] + 6 * uBC[0], SZ.C[1] + 6 * uBC[1]], Dp = [4.5, 0];
const SFT = { pontok: { ...SZ, D: Dp, E }, kozep: [5, 1.7], hmax: 460, e: [
  { k: 'ace', r: true, t: 'sok', p: 'A C E', fill: 'sarga', c: 'sarga', w: 4 },
  { t: 'sok', p: 'ABC', fill: 'kek' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C', d: [26, -14] },
  { t: 'sz', p: 'C D', c: 'piros' }, { t: 'pt', p: 'D', d: [0, 30] },
  { t: 'iv', p: 'A C D', ivr: 40, c: 'piros' }, { t: 'iv', p: 'D C B', ivr: 48, c: 'piros' },
  { t: 'tx', at: 'B C', s: 'a', o: 26 }, { t: 'tx', at: 'A C', s: 'b', d: [28, 8] },
  { t: 'tx', at: 'D B', s: 'x', d: [0, 30], c: 'piros' }, { t: 'tx', at: 'A D', s: 'y', d: [0, 30], c: 'piros' },
  { k: 'e', r: true, t: 'sz', p: 'C E', c: 'szurke', szagg: true }, { k: 'e', r: true, t: 'sz', p: 'A E', c: 'lila' }, { k: 'e', r: true, t: 'pt', p: 'E', d: [-24, -16] },
  { k: 'szog', r: true, t: 'iv', p: 'C E A', ivr: 50, c: 'lila', nev: 'γ/2', m: 28 }, { k: 'szog', r: true, t: 'iv', p: 'E A C', ivr: 44, c: 'lila', nev: 'γ/2', m: 28 },
  { k: 'ace', r: true, t: 'tx', at: 'C E', s: 'b', d: [22, 6], c: 'sarga' },
] };

// 12. dia: alkalmazás (a = 10, b = 14, c = 12)
const AL = { A: [0, 0], B: [12, 0], C: [10, Math.sqrt(96)], D: [7, 0] };
const SFA = { pontok: AL, kozep: [7, 3], hmax: 440, e: [
  { k: 'ter', r: true, t: 'sok', p: 'A D C', fill: 'sarga', c: 'nincs' }, { k: 'ter', r: true, t: 'sok', p: 'D B C', fill: 'zold', c: 'nincs' },
  { t: 'sok', p: 'ABC', fill: 'none' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' },
  { t: 'tx', at: 'B C', s: '10', o: 26 }, { t: 'tx', at: 'A C', s: '14', o: 26 },
  { t: 'sz', p: 'C D', c: 'piros' }, { t: 'pt', p: 'D', d: [0, 30] },
  { k: 'xy', r: true, t: 'tx', at: 'A D', s: '7', d: [0, 30], c: 'piros' }, { k: 'xy', r: true, t: 'tx', at: 'D B', s: '5', d: [0, 30], c: 'piros' },
] };

// 13–14. dia: a 13, 14, 15 oldalú háromszög
const H3 = { B: [0, 0], C: [14, 0], A: [5, 12], T: [5, 0], F: [7, 0] };
const H13 = { pontok: H3, kozep: [6, 4], hmax: 440, e: [
  { t: 'sok', p: 'ABC', fill: 'kek' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' },
  { t: 'tx', at: 'B A', s: '13', o: 26 }, { t: 'tx', at: 'A C', s: '15', o: 26 },
  { t: 'sz', p: 'A T', c: 'piros', szagg: true }, { t: 'der', p: 'A T C', c: 'piros', s: 20 }, { t: 'pt', p: 'T', d: [0, 30] },
  { t: 'tx', at: 'A T', s: 'm', d: [-22, 0], c: 'piros' },
  { k: 'x', r: true, t: 'tx', at: 'B T', s: 'x', d: [0, 30], c: 'lila' }, { k: 'x', r: true, t: 'tx', at: 'T C', s: '14 − x', d: [0, 30], c: 'lila' },
] };
const H14 = { pontok: H3, kozep: [6, 4], hmax: 440, e: [
  { t: 'sok', p: 'ABC', fill: 'kek' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' },
  { t: 'tx', at: 'B A', s: 'c', o: 26 }, { t: 'tx', at: 'A C', s: 'b', d: [28, 8] },
  { t: 'sz', p: 'A T', c: 'piros', szagg: true }, { t: 'der', p: 'A T C', c: 'piros', s: 20 }, { t: 'pt', p: 'T', d: [-4, 30] },
  { t: 'tx', at: 'A T', s: 'm', d: [-22, 0], c: 'piros' },
  { t: 'vonas', p: 'B F' }, { t: 'vonas', p: 'F C' }, { t: 'pt', p: 'F', d: [8, 30] },
  { k: 'sa', r: true, t: 'sz', p: 'A F', c: 'zold', w: 6 }, { k: 'sa', r: true, t: 'tx', at: 'A F', s: ix('s', 'a'), d: [26, 0], c: 'zold' },
  { k: 'd', r: true, t: 'sz', p: 'T F', c: 'sarga', w: 8 }, { k: 'd', r: true, t: 'tx', at: 'T F', s: 'd', d: [10, -44], c: 'sarga' },
] };

// 15. dia: derékszögű háromszög köré írt és beírt köre (5, 12, 13)
const D5 = { C: [0, 0], B: [12, 0], A: [0, 5] }, Ok = G.felezo(D5.A, D5.B), I5 = G.beirt(D5.A, D5.B, D5.C);
const DRR = { pontok: { ...D5, O: Ok, I: I5.I, P1: [I5.I[0], 0], P2: [0, I5.I[1]] }, kozep: [4, 1.7], hmax: 460, e: [
  { k: 'kk', r: true, t: 'kor', o: 'O', sug: 6.5, c: 'kek' },
  { t: 'sok', p: 'ABC', fill: 'kek' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C', d: [-24, 24] }, { t: 'der', p: 'B C A' },
  { k: 'kk', r: true, t: 'pt', p: 'O', c: 'kek', d: [10, -28] },
  { k: 'bk', r: true, t: 'kor', o: 'I', sug: I5.r, c: 'zold' }, { k: 'bk', r: true, t: 'sok', p: 'C P1 I P2', fill: 'zold', c: 'zold', w: 3, op: 0.5 },
  { k: 'bk', r: true, t: 'tx', at: 'C P1', s: 'r', d: [0, 26], c: 'zold' },
] };

module.exports = {
  id: 'erettsegi_11_2_emelt_haromszogek',
  course: 'Érettségi · Emelt szint · 11. Síkgeometria',
  lesson: 'Háromszögek, Pitagorasz-tétel – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az emelt szintű videó a háromszögekről: bizonyítjuk a Pitagorasz-tételt és a nevezetes pontok tételeit, és jön a szögfelezőtétel.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Kivágsz kartonból egy tetszőleges háromszöget, és egy ceruza hegyén szeretnéd egyensúlyban tartani. Hova tedd a ceruzát, és miért pont oda?',
      show: [{ t: 'emoji', e: '📐', at: 0.15 }, { t: 'iras', text: 'Hol marad egyensúlyban?', at: 0.5 }, { t: 'emoji', e: '✏️', at: 0.8 }] },
    { say: 'A választ a súlypontról szóló résznél kapod meg, bizonyítással együtt.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: a Pitagorasz-tétel bizonyítása, a nevezetes pontok tételei, a szögfelezőtétel, és számolás két Pitagorasz-tétellel.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Pitagorasz-tétel bizonyítása', szo: 'Pitagorasz' },
        { html: 'Nevezetes pontok tételei', szo: 'nevezetes' },
        { html: 'Szögfelezőtétel', szo: 'szögfelezőtétel' },
        { html: 'Két Pitagorasz-tétel', szo: 'számolás' }] } },
    { say: 'Füzetet, vonalzót elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '📐'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 11.2', title: 'Háromszögek, Pitagorasz-tétel – emelt szint', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten a középszintű számolás alap. Erre épül két új dolog: a bizonyítás és az összetettebb számolás.', show: kiemelt('purple', 'Emelt szint', 'A középszint minden képlete + <b>bizonyítás</b> + több lépéses számolás.') },
      { say: 'A szóbeli vizsgán tétel a Pitagorasz-tétel bizonyítása, és a nevezetes pontokról szóló tételek is. Ezeket lépésről lépésre, indoklással kell elmondanod.', show: sor('blue', '1', 'szóbeli: a Pitagorasz-tétel és a nevezetes pontok tételeinek bizonyítása') },
      { say: 'Az írásbelin a szögfelezőtétel és a súlypont 2 : 1 aránya gyakran egy nagyobb feladat egyik lépése.', show: sor('purple', '2', 'írásbeli: szögfelezőtétel, súlypont 2 : 1, beírt kör sugara') },
      { say: 'És sokszor két derékszögű háromszögből kell egy-egy egyenletet felírni: így jön ki a magasság vagy a súlyvonal az oldalakból.', show: sor('green', '3', 'két Pitagorasz-tétel egy közös szakaszra: magasság, súlyvonal') },
      { say: 'A pontot az indoklás hozza: minden lépésnél mondd meg, melyik tételt használod!', show: jegyzet('Minden lépés mellé: <b>miért</b> igaz?') },
    ] },
    // 3
    { kicker: 'Bizonyítás', title: 'A Pitagorasz-tétel bizonyítása átdarabolással', steps: [
      { say: 'Vegyél egy a plusz b oldalú négyzetet, és mindegyik oldalát oszd fel egy a és egy b hosszú darabra, körbe haladva! A sarkokban négy egybevágó derékszögű háromszög keletkezik, a befogóik a és b, az átfogójuk c.',
        show: [{ ...A.abra('p', G.atdarabolas(ATD), 'a + b oldalú négyzet, a sarkokban négy derékszögű háromszög'), bal: true, w: 540 }, cs('p', { mutat: ['jel'] }), sor('blue', '1', '4 egybevágó derékszögű háromszög: befogók a, b, átfogó c')] },
      { say: 'A középső négyszög mind a négy oldala c. De ettől még csak rombusz! Azt is be kell látni, hogy a szögei derékszögek.', show: [cs('p', { mutat: ['c2'] }), sor('purple', '2', 'a belső négyszög oldalai: c, c, c, c   ⟶   még csak rombusz!')] },
      { say: 'A két hegyesszög összege 90 fok. A nagy négyzet oldalán a három szög együtt 180 fok, ezért a belső négyszög szöge 180 mínusz 90, vagyis 90 fok. Tehát a belső négyszög c oldalú négyzet.',
        show: sor('purple', '3', 'α + β = 90°   ⟶   a belső szög: 180° − (α + β) = 90°   ⟶   négyzet') },
      { say: 'Most írd fel a nagy négyzet területét kétféleképpen: egyszer a plusz b a négyzeten, másszor c négyzet plusz a négy háromszög, egyenként ab per 2.', show: lev(N('(a + b)'), `${N('c')} + 4 · ${tort('ab', 2)}`, 'négyzetre emelés') },
      { say: 'Bontsd ki: a négyzet plusz 2ab plusz b négyzet egyenlő c négyzet plusz 2ab. Vonj ki mindkét oldalból 2ab-t, és megkaptuk a tételt: a négyzet plusz b négyzet egyenlő c négyzet.',
        show: [lev(`${N('a')} + 2ab + ${N('b')}`, `${N('c')} + 2ab`, '− 2ab'), lev(`${N('a')} + ${N('b')}`, N('c'))] },
    ] },
    // 4
    { kicker: 'Bizonyítás', title: 'Ugyanaz a négy háromszög, máshogy', steps: [
      { say: 'Van egy még szemléletesebb változat. Itt a négyzet, a sarkokban a négy háromszög, középen a c négyzet.',
        show: [{ ...A.abra('q', G.atdarabolas(ATD), 'a + b oldalú négyzet a négy háromszöggel'), bal: true, w: 540 }, cs('q', { mutat: ['c2'] }), sor('blue', '1', 'a nagy négyzetből a 4 háromszöget elvéve: c²')] },
      { say: 'Most toljuk el a háromszögeket! Kettő-kettő egy a-szor b-s téglalapot alkot. Figyeld, mi marad szabadon!',
        show: [cs('q', { rejt: ['c2', 'belso'], mozgat: G.atdarabolasMozgas(ATD) }), sor('purple', '2', 'a háromszögek eltolva: két a × b-s téglalap')] },
      { say: 'Két négyzet marad szabadon: egy a oldalú és egy b oldalú.', show: [cs('q', { mutat: ['a2+b2'] }), sor('purple', '3', 'a szabad rész: egy a oldalú és egy b oldalú négyzet')] },
      { say: 'Mindkét esetben ugyanabból a négyzetből vettük el ugyanazt a négy háromszöget. Ezért a maradék területe is egyenlő: c négyzet egyenlő a négyzet plusz b négyzet.', show: eredmeny(`${N('c')} = ${N('a')} + ${N('b')}`) },
      { say: 'A szóbelin ennél a változatnál is indokold meg, hogy a szabad részek tényleg négyzetek!', show: jegyzet('Szóbeli tipp: mondd ki, miért négyzet a belső rész!') },
    ] },
    // 5
    { kicker: 'Bizonyítás', title: 'A Pitagorasz-tétel megfordítása', steps: [
      { say: 'A megfordítás: ha egy háromszög oldalaira a négyzet plusz b négyzet egyenlő c négyzet, akkor a háromszög derékszögű, és a derékszög a c oldallal szemben van.',
        show: [GT('m', MEG, 'az ABC háromszög ismeretlen γ szöggel és egy derékszögű A′B′C′ háromszög'), kiemelt('purple', 'Tétel', `Ha ${N('a')} + ${N('b')} = ${N('c')}, akkor γ = 90°.`)] },
      { say: 'Bizonyítás: vegyünk egy olyan derékszögű háromszöget, amelynek a befogói éppen a és b.', show: [cs('m', { mutat: ['mas'] }), sor('blue', '1', 'A′B′C′: derékszögű, befogói a és b')] },
      { say: 'Erre már a Pitagorasz-tétel igaz: az átfogó négyzete a négyzet plusz b négyzet, ami a feltétel szerint c négyzet. Tehát az átfogója c.', show: [cs('m', { mutat: ['c2'] }), sor('purple', '2', `c′² = ${N('a')} + ${N('b')} = ${N('c')}   ⟶   c′ = c`)] },
      { say: 'A két háromszög három oldala páronként egyenlő, ezért egybevágók. Így a megfelelő szögeik is egyenlők: gamma egyenlő gamma vessző, vagyis 90 fok.', show: [sor('green', '3', 'a, b, c = a, b, c′   ⟶   egybevágók   ⟶   γ = γ′ = 90°'), valasz('a háromszög derékszögű')] },
    ] },
    // 6
    { kicker: 'Nevezetes pontok', title: 'Az oldalfelező merőlegesek egy pontban', steps: [
      { say: 'Tétel: a háromszög oldalfelező merőlegesei egy pontban metszik egymást, és ez a köré írt kör középpontja. Az a és a b oldal felező merőlegese nem párhuzamos, tehát metszik egymást egy O pontban.',
        show: [GR('o', OFM, 'az ABC háromszög az a és a b oldal felező merőlegesével', 600), cs('o', { mutat: ['o'] }), sor('blue', '1', `${'f<sub>a</sub>'} ∦ ${'f<sub>b</sub>'}   ⟶   van közös pontjuk: O`)] },
      { say: 'Az O rajta van az a oldal felező merőlegesén, ezért egyenlő messze van B-től és C-től.', show: [cs('o', { mutat: ['ob'] }), sor('purple', '2', 'O ∈ f<sub>a</sub>   ⟶   OB = OC')] },
      { say: 'Rajta van a b oldalén is, ezért egyenlő messze van A-tól és C-től.', show: [cs('o', { mutat: ['oa'] }), sor('purple', '3', 'O ∈ f<sub>b</sub>   ⟶   OA = OC')] },
      { say: 'A kettőből: O egyenlő messze van A-tól és B-től is. Ez azt jelenti, hogy rajta van a c oldal felező merőlegesén is.', show: [cs('o', { mutat: ['fc'] }), sor('green', '4', 'OA = OB   ⟶   O ∈ f<sub>c</sub>')] },
      { say: 'Tehát mindhárom egy pontban metszi egymást, és az O középpontú, O A sugarú kör átmegy mindhárom csúcson.', show: eredmeny('OA = OB = OC = R   (köré írt kör)') },
    ] },
    // 7
    { kicker: 'Nevezetes pontok', title: 'A belső szögfelezők egy pontban', steps: [
      { say: 'Tétel: a belső szögfelezők egy pontban metszik egymást, és ez a beírt kör középpontja. Az alfa és a béta felezője a háromszög belsejében metszi egymást egy I pontban.',
        show: [GR('i', SZF, 'az ABC háromszög az α és a β szögfelezőjével', 600), cs('i', { mutat: ['i'] }), sor('blue', '1', 'az α és a β felezője: közös pont I (belül)')] },
      { say: 'A szögfelező minden pontja egyenlő messze van a szög két szárától. Az I az alfa felezőjén van, ezért az AB és az AC oldaltól egyenlő messze van.', show: [cs('i', { mutat: ['dc', 'db'] }), sor('purple', '2', 'I az α felezőjén   ⟶   d(I, AB) = d(I, AC)')] },
      { say: 'A béta felezőjén is rajta van, ezért az AB és a BC oldaltól is egyenlő messze van.', show: [cs('i', { mutat: ['da'] }), sor('purple', '3', 'I a β felezőjén   ⟶   d(I, AB) = d(I, BC)')] },
      { say: 'Tehát az AC és a BC oldaltól is egyenlő messze van, és mivel a gamma szögtartományban van, rajta van a gamma felezőjén is.', show: [cs('i', { mutat: ['gc'] }), sor('green', '4', 'd(I, AC) = d(I, BC)   ⟶   I a γ felezőjén')] },
      { say: 'A közös távolság r: az I középpontú, r sugarú kör mindhárom oldalt érinti. Az I-t a csúcsokkal összekötve három háromszög keletkezik, mindegyik magassága r. Ebből jön a T egyenlő r-szer s képlet.',
        show: [cs('i', { mutat: ['kor'] }), eredmeny(`T = ${tort('a · r', 2)} + ${tort('b · r', 2)} + ${tort('c · r', 2)} = r · s`)] },
    ] },
    // 8
    { kicker: 'Nevezetes pontok', title: 'A súlyvonalak és a 2 : 1 arány', steps: [
      { say: 'Tétel: a súlyvonalak egy pontban metszik egymást, és ez a pont mindegyiket a csúcstól 2 : 1 arányban osztja. Vegyük az A-ból és a B-ből húzott súlyvonalat, a metszéspontjuk S.',
        show: [GR('s', SUL, 'az ABC háromszög két súlyvonallal és a középvonallal', 600), sor('blue', '1', 'AF<sub>a</sub> és BF<sub>b</sub> metszéspontja: S')] },
      { say: 'Az F a és az F b összekötése középvonal: párhuzamos az AB oldallal, és fele olyan hosszú.', show: [cs('s', { mutat: ['kv'] }), sor('purple', '2', 'középvonal: F<sub>a</sub>F<sub>b</sub> ∥ AB,   F<sub>a</sub>F<sub>b</sub> = AB / 2')] },
      { say: 'Az ABS és az F a F b S háromszögben a váltószögek és a csúcsszögek egyenlők, ezért a két háromszög hasonló. A hasonlóság aránya AB per F a F b, vagyis 2.', show: [cs('s', { mutat: ['hs'] }), sor('purple', '3', 'ABS ∼ F<sub>a</sub>F<sub>b</sub>S   (váltó- és csúcsszögek),   λ = 2')] },
      { say: 'Ezért AS kétszer akkora, mint S F a, és BS kétszer akkora, mint S F b. Az S mindkét súlyvonalat 2 : 1 arányban osztja.', show: sor('green', '4', 'AS : SF<sub>a</sub> = BS : SF<sub>b</sub> = 2 : 1') },
      { say: 'A harmadik súlyvonalra ugyanígy: az is abban a pontban metszi az A F a-t, amelyik azt 2 : 1 arányban osztja. Az pedig éppen az S. Tehát mindhárom súlyvonal az S-en megy át.', show: [cs('s', { mutat: ['cc'] }), eredmeny('a három súlyvonal egy pontban: S,   2 : 1')] },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a kartonháromszög', steps: [
      { say: 'És itt a videó eleji kérdés! Hol marad egyensúlyban a kartonháromszög? Vágd fel gondolatban vékony csíkokra, párhuzamosan a BC oldallal!',
        show: [GR('k', KAR, 'kartonháromszög a BC-vel párhuzamos csíkokkal', 600), cs('k', { mutat: ['csik'] }), sor('blue', '1', 'vékony csíkok a BC oldallal párhuzamosan')] },
      { say: 'Minden csík a saját felezőpontjában van egyensúlyban. És ezek a felezőpontok mind az A-ból húzott súlyvonalon vannak!', show: [cs('k', { mutat: ['kp', 'sv'] }), sor('purple', '2', 'a csíkok felezőpontjai mind az AF<sub>a</sub> súlyvonalon')] },
      { say: 'Ezért a háromszög a súlyvonal mentén egy élre téve egyensúlyban van. Ugyanez igaz a másik két súlyvonalra is.', show: sor('purple', '3', 'mindhárom súlyvonal mentén egyensúlyban van') },
      { say: 'Egy ponton tehát ott marad egyensúlyban, ahol a három súlyvonal metszi egymást: a súlypontban. Innen kapta a nevét!', show: [cs('k', { mutat: ['sp'] }), valasz('a ceruzát a <b>súlypontba</b> tedd: a súlyvonalak metszéspontjába')] },
      { say: 'Egy érdekesség: a súlyvonal a háromszöget két egyenlő területű részre is vágja, mert az alapjuk fele és a magasságuk közös.', show: jegyzet('A súlyvonal felezi a területet: fél alap, közös magasság.') },
    ] },
    // 10
    { kicker: 'Nevezetes pontok', title: 'A magasságvonalak egy pontban', steps: [
      { say: 'Tétel: a magasságvonalak egy pontban metszik egymást. A trükk: húzz mindegyik csúcson át párhuzamost a szemközti oldallal! Egy nagyobb A vessző B vessző C vessző háromszöget kapsz.',
        show: [GR('h', MAG, 'az ABC háromszög és a csúcsain át húzott párhuzamosokból álló A′B′C′ háromszög', 600), cs('h', { mutat: ['nagy'] }), sor('blue', '1', 'a csúcsokon át párhuzamos a szemközti oldallal: A′B′C′')] },
      { say: 'Paralelogrammák keletkeznek, például ABA vessző C. Ezért B vessző C egyenlő AB, és C A vessző is egyenlő AB. A C pont tehát a B vessző A vessző oldal felezőpontja. Ugyanígy A és B is felezőpont.',
        show: [cs('h', { mutat: ['fel'] }), sor('purple', '2', 'paralelogrammák ⟶ B′C = AB = CA′   ⟶   C a B′A′ felezőpontja')] },
      { say: 'A C-ből húzott magasság merőleges AB-re, tehát a vele párhuzamos B vessző A vessző oldalra is. És átmegy annak felezőpontján, C-n.', show: [cs('h', { mutat: ['m'] }), sor('purple', '3', 'a magasságvonalak = A′B′C′ oldalfelező merőlegesei')] },
      { say: 'Az oldalfelező merőlegesekről már beláttuk, hogy egy pontban metszik egymást. Tehát az ABC háromszög magasságvonalai is egy pontban metszik egymást, ez az M.', show: [cs('h', { mutat: ['mp'] }), eredmeny('a magasságvonalak egy pontban: M')] },
    ] },
    // 11
    { kicker: 'Szögfelezőtétel', title: 'A szögfelezőtétel és a bizonyítása', steps: [
      { say: 'A szögfelezőtétel: a belső szögfelező a szemközti oldalt a szomszédos oldalak arányában osztja. Ha a C-ből húzott felező a D pontban metszi az AB-t, akkor BD per DA egyenlő a per b.',
        show: [GR('f', SFT, 'az ABC háromszög a C-ből húzott szögfelezővel és a bizonyítás segédvonalaival', 600), kiemelt('purple', 'Szögfelezőtétel', `${tort('BD', 'DA')} = ${tort('x', 'y')} = ${tort('a', 'b')}`)] },
      { say: 'Bizonyítás: húzz az A-n át párhuzamost a CD felezővel! Ez a BC egyenes meghosszabbítását az E pontban metszi.', show: [cs('f', { mutat: ['e'] }), sor('blue', '1', 'A-n át: AE ∥ CD,   E a BC egyenesén')] },
      { say: 'Az egyállású és a váltószögek miatt az E-nél és az A-nál is gamma per 2 szög van. Az ACE háromszög tehát egyenlő szárú: CE egyenlő CA, vagyis b.', show: [cs('f', { mutat: ['szog', 'ace'] }), sor('purple', '2', 'egyállású és váltószögek: γ/2, γ/2   ⟶   CE = CA = b')] },
      { say: 'Az ABE háromszögben a CD párhuzamos az AE-vel, ezért a párhuzamos szelők tétele szerint BD per DA egyenlő BC per CE, vagyis a per b.', show: sor('green', '3', `párhuzamos szelők:   ${tort('BD', 'DA')} = ${tort('BC', 'CE')} = ${tort('a', 'b')}`) },
      { say: 'Ha az AB oldal is ismert, a két darab: x egyenlő c-szer a per a plusz b, és y egyenlő c-szer b per a plusz b.', show: eredmeny(`x = c · ${tort('a', 'a + b')},   y = c · ${tort('b', 'a + b')}`) },
    ] },
    // 12
    { kicker: 'Szögfelezőtétel', title: 'Alkalmazás: szakaszok és területek', steps: [
      { say: 'Példa: az oldalak a egyenlő 10, b egyenlő 14, c egyenlő 12. A C-ből húzott szögfelező hol metszi az AB oldalt?',
        show: [GR('a', SFA, 'a 12, 10, 14 oldalú háromszög a C-ből húzott szögfelezővel', 600), sor('blue', '1', 'a = 10,   b = 14,   c = 12')] },
      { say: 'A darabok aránya 10 : 14, vagyis 5 : 7. A 12 centis oldal 5 meg 7, azaz 12 részre oszlik. BD ebből 5 rész, az 5 centi, DA pedig 7 rész, az 7 centi.',
        show: [cs('a', { mutat: ['xy'] }), sor('purple', '2', 'BD : DA = 10 : 14 = 5 : 7   (összesen 12 rész)'), lev('BD', `12 · ${tort(5, 12)} = 5`), lev('DA', `12 · ${tort(7, 12)} = 7`)] },
      { say: 'A BCD és az ACD háromszög területe hogyan aránylik? A C-ből húzott magasságuk közös, ezért a területük úgy aránylik, mint az alapjuk: 5 : 7.', show: [cs('a', { mutat: ['ter'] }), sor('green', '3', 'közös magasság ⟶   T<sub>BCD</sub> : T<sub>ACD</sub> = BD : DA = 5 : 7')] },
      { say: 'Ellenőrzés: 5 per 7 egyenlő 10 per 14. Stimmel. És a nagyobb darab a nagyobb oldal mellé esik: a 7 a 14-es oldal mellé.', show: sor('green', '✓', `${tort(5, 7)} = ${tort(10, 14)} ✓   a hosszabb darab a hosszabb oldal mellett`) },
      { say: 'Vigyázz: a szomszédos darab a szomszédos oldalhoz tartozik! Aki felcseréli, annak BD 7 lesz.', show: jegyzet('BD a BC-hez, DA az AC-hez tartozik – ne cseréld fel!') },
    ] },
    // 13
    { kicker: 'Két Pitagorasz-tétel', title: 'Magasság az oldalakból', steps: [
      { say: 'Ismerjük a háromszög három oldalát: 13, 14 és 15. Mekkora a 14-es oldalhoz tartozó magasság? Húzd be, és jelöld a talppont előtti darabot x-szel!',
        show: [GR('h', H13, 'a 13, 14, 15 oldalú háromszög a 14-es oldalhoz tartozó magassággal', 600), cs('h', { mutat: ['x'] }), sor('blue', '1', 'BT = x,   TC = 14 − x,   AT = m')] },
      { say: 'Két derékszögű háromszöget kapsz, közös befogóval: az m-mel. Írd fel mindkettőben a Pitagorasz-tételt! Az egyikből m négyzet egyenlő 13 négyzet mínusz x négyzet, a másikból m négyzet egyenlő 15 négyzet mínusz 14 mínusz x a négyzeten.',
        show: [SZL(290, 380)(N('m'), `${N(13)} − ${N('x')}`, 'ABT △'), SZL(290, 380)(N('m'), `${N(15)} − ${N('(14 − x)')}`, 'ATC △')] },
      { say: 'A két bal oldal ugyanaz, tehát a jobb oldalak is egyenlők. Kibontom a négyzetet, vigyázva az előjelekre: 169 mínusz x négyzet egyenlő 225 mínusz 196 plusz 28x mínusz x négyzet.',
        show: [SZL(290, 380)(`${N(13)} − ${N('x')}`, `${N(15)} − ${N('(14 − x)')}`, 'zárójelbontás', { uj: true }), SZL(290, 380)(`169 − ${N('x')}`, `225 − 196 + 28x − ${N('x')}`, `+ ${N('x')}`)] },
      { say: 'Hozzáadok x négyzetet, és a négyzetes tag kiesik: 169 egyenlő 29 plusz 28x. Kivonok 29-et: 140 egyenlő 28x. Osztok 28-cal: x egyenlő 5.',
        show: [SZL(290, 380)('169', '29 + 28x', '− 29'), SZL(290, 380)('140', '28x', ': 28'), SZL(290, 380)('5', 'x')] },
    ] },
    // 14
    { kicker: 'Két Pitagorasz-tétel', title: 'Magasság az oldalakból – folytatás', steps: [
      { say: 'Megvan az x, jöhet a magasság! Az ABT háromszögben m négyzet egyenlő 13 négyzet mínusz 5 négyzet, az 144. Gyököt vonok: m egyenlő 12.',
        show: [GR('h', H13, 'a 13, 14, 15 oldalú háromszög a 14-es oldalhoz tartozó magassággal', 600), cs('h', { mutat: ['x'] }), lev(N('m'), `${N(13)} − ${N(5)}`, 'x = 5'), lev(N('m'), '144', '√   (m > 0)'), lev('m', '12')] },
      { say: 'A terület 14-szer 12 per 2, az 84.', show: sor('purple', '•', `T = ${tort('14 · 12', 2)} = 84`) },
      { say: 'Ebből rögtön a beírt kör sugara is: a félkerület 21, r egyenlő 84 per 21, vagyis 4. Ellenőrzésként a Hérón-képlet is 84-et ad.', show: [valasz('m = 12,   T = 84,   r = 84 / 21 = 4'), sor('green', '✓', 'Hérón: √(21 · 8 · 7 · 6) = √7056 = 84 ✓')] },
    ] },
    // 15
    { kicker: 'Két Pitagorasz-tétel', title: 'A súlyvonal hossza az oldalakból', steps: [
      { say: 'Ugyanezzel a módszerrel a súlyvonal hossza is kijön az oldalakból. Az A-ból húzott súlyvonal az a oldal F felezőpontjába fut. Legyen a magasság talppontja és F távolsága d!',
        show: [GR('s', H14, 'háromszög a magassággal és az a oldalhoz tartozó súlyvonallal', 600), cs('s', { mutat: ['sa', 'd'] }), sor('blue', '1', `F a BC felezőpontja,   TF = d,   AT = m`)] },
      { say: 'Az m két derékszögű háromszögnek is a közös befogója. b négyzet egyenlő m négyzet plusz a per 2 plusz d a négyzeten. c négyzet egyenlő m négyzet plusz a per 2 mínusz d a négyzeten.',
        show: [lev(N('b'), `${N('m')} + ${N('(a/2 + d)')}`, 'ATC háromszög'), lev(N('c'), `${N('m')} + ${N('(a/2 − d)')}`, 'ABT háromszög')] },
      { say: 'Összeadom a két egyenletet. A kibontásnál a plusz ad és a mínusz ad kiesik: b négyzet plusz c négyzet egyenlő 2-szer m négyzet plusz d négyzet, plusz a négyzet per 2.',
        show: lev(`${N('b')} + ${N('c')}`, `2(${N('m')} + ${N('d')}) + ${tort(N('a'), 2)}`, `${N('m')} + ${N('d')} = ${N(s_('a'))}`, { uj: true }) },
      { say: 'De m négyzet plusz d négyzet éppen a súlyvonal négyzete, mert az ATF háromszög is derékszögű. Beírom, aztán szorzok 2-vel, hogy a tört eltűnjön.',
        show: [lev(`${N('b')} + ${N('c')}`, `2${N(s_('a'))} + ${tort(N('a'), 2)}`, '· 2'), lev(`2${N('b')} + 2${N('c')}`, `4${N(s_('a'))} + ${N('a')}`, `− ${N('a')}`)] },
      { say: 'Kivonok a négyzetet, majd osztok 4-gyel, és megvan a súlyvonal képlete: s a négyzet egyenlő 2b négyzet plusz 2c négyzet mínusz a négyzet, osztva 4-gyel.',
        show: [lev(`2${N('b')} + 2${N('c')} − ${N('a')}`, `4${N(s_('a'))}`, ': 4'), lev(tort(`2${N('b')} + 2${N('c')} − ${N('a')}`, 4), N(s_('a')))] },
    ] },
    // 16
    { kicker: 'Két Pitagorasz-tétel', title: 'A súlyvonal képlete számokkal', steps: [
      { say: 'Próbáljuk ki a képletet a 13, 14, 15-ös háromszögben, a 14-es oldalhoz! Itt a egyenlő 14, b egyenlő 15, c egyenlő 13.',
        show: [GR('s', H14, 'háromszög a magassággal és az a oldalhoz tartozó súlyvonallal', 600), cs('s', { mutat: ['sa', 'd'] }), sor('blue', '1', 'a = 14,   b = 15,   c = 13')] },
      { say: 'Behelyettesítek: 2-szer 225 plusz 2-szer 169 mínusz 196, osztva 4-gyel. A számláló 592, a negyede 148.',
        show: [SZL(60, 480)(N(s_('a')), tort('2 · 225 + 2 · 169 − 196', 4)), SZL(60, 480)(N(s_('a')), `${tort('592', 4)} = 148`, '√')] },
      { say: 'Gyököt vonok: a súlyvonal gyök 148, körülbelül 12,17.', show: SZL(60, 480)(s_('a'), '√148', '≈ 12,17') },
      { say: 'Ellenőrzés közvetlenül: a talppont B-től 5-re, a felezőpont 7-re van, tehát d egyenlő 2. A magasság 12, és 144 plusz 4 az 148. Stimmel!',
        show: sor('green', '✓', `közvetlenül: d = 7 − 5 = 2,   ${N(12)} + ${N(2)} = 148 ✓`) },
    ] },
    // 17
    { kicker: 'Derékszögű háromszög', title: 'A köré írt és a beírt kör: 2R + 2r = a + b', steps: [
      { say: 'Derékszögű háromszögben a köré írt kör középpontja az átfogó felezőpontja, ez Thalész tétele. Ezért R az átfogó fele: 2R egyenlő c.',
        show: [GR('r', DRR, 'az 5, 12, 13 oldalú derékszögű háromszög a köré írt és a beírt körrel', 600), cs('r', { mutat: ['kk'] }), sor('blue', '1', 'Thalész: O az átfogó felezőpontja   ⟶   2R = c')] },
      { say: 'A beírt kör a derékszögnél egy r oldalú négyzetet vág ki. A csúcsokból húzott érintőszakaszok egyenlők, ezért az átfogó a mínusz r plusz b mínusz r. Összevonva: c egyenlő a plusz b mínusz 2r.',
        show: [cs('r', { mutat: ['bk'] }), SZL(230, 330)('c', '(a − r) + (b − r)', 'összevonás'), SZL(230, 330)('c', 'a + b − 2r', '+ 2r − c')] },
      { say: 'Hozzáadok 2r-et, és kivonok c-t: 2r egyenlő a plusz b mínusz c.', show: SZL(230, 330)('2r', 'a + b − c') },
      { say: 'Adjuk össze a kettőt: 2R plusz 2r egyenlő c plusz a plusz b mínusz c. A c kiesik, marad a plusz b. Ezt kellett bizonyítani.', show: [SZL(230, 330)('2R + 2r', 'c + (a + b − c)', 'c kiesik', { uj: true }), SZL(230, 330)('2R + 2r', 'a + b')] },
      { say: 'Ellenőrzés az 5, 12, 13-as háromszögön: R egyenlő 6,5, r egyenlő 2. 13 plusz 4 az 17, és 5 plusz 12 is 17.', show: sor('green', '✓', 'R = 6,5,   r = (5 + 12 − 13) : 2 = 2:   13 + 4 = 17 = 5 + 12 ✓') },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az a) részben a háromszög oldalai a egyenlő 6, b egyenlő 9, c egyenlő 10. A C-ből húzott belső szögfelező mekkora darabokra osztja az AB oldalt? A b) részben egy derékszögű háromszög befogói 20 és 21. Mekkora a köré írt és a beírt kör sugara? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  Az ABC háromszögben a = 6, b = 9, c = 10. A C-ből húzott belső szögfelező a D pontban metszi az AB oldalt. Mekkora BD és DA?\nb)  Egy derékszögű háromszög befogói 20 és 21. Mekkora a köré írt és a beírt körének sugara?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben BD per DA egyenlő 6 per 9, vagyis 2 per 3. A 10-es oldal 5 részre oszlik: BD ebből 2 rész, az 4, DA pedig 3 rész, az 6.',
        show: [sor('blue', 'a', 'BD : DA = 6 : 9 = 2 : 3   (összesen 5 rész)'), lev('BD', `10 · ${tort(2, 5)} = 4`), lev('DA', `10 · ${tort(3, 5)} = 6`)] },
      { say: 'Ha BD-re 6 jött ki, felcserélted a darabokat. A BD a 6-os BC oldal mellett van, ez a rövidebb darab.', show: jegyzet('BD = 6? A rövidebb darab a rövidebb oldal mellé esik!') },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz! – a b) rész megoldása', steps: [
      { say: 'Jöhet a b) rész: a befogók 20 és 21. Az átfogó négyzete 20 négyzet plusz 21 négyzet, vagyis 400 plusz 441, az 841. Gyököt vonok: az átfogó 29.',
        show: [sor('blue', 'b', 'derékszögű háromszög, befogók: 20 és 21'), lev(N('c'), `${N(20)} + ${N(21)}`, 'Pitagorasz-tétel'), lev(N('c'), '841', '√'), lev('c', '29')] },
      { say: 'R az átfogó fele, 14,5.', show: lev('R', '29 : 2 = 14,5', '2R = c', { uj: true }) },
      { say: 'A beírt kör sugara 20 plusz 21 mínusz 29, osztva 2-vel, az 6.', show: lev('r', '(20 + 21 − 29) : 2 = 6', '2r = a + b − c') },
      { say: 'Ellenőrzés: 2R plusz 2r egyenlő 29 plusz 12, az 41, és 20 plusz 21 is 41. A válasz: R egyenlő 14,5 és r egyenlő 6.', show: [sor('green', '✓', '2R + 2r = 29 + 12 = 41 = 20 + 21 ✓'), valasz('R = <b>14,5</b>,   r = <b>6</b>')] },
    ] },
    // 20
    { kicker: 'Csapdák', title: 'Tipikus hibák a bizonyításokban', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: az átdarabolásnál nem indokolod, hogy a belső négyszög négyzet. Négy egyenlő oldal csak rombuszt ad.', show: sor('red', '1', 'c, c, c, c ⟶ csak rombusz: kell az α + β = 90° indoklás') },
      { say: 'A második: a megfordítást a tétellel bizonyítod. A tétel csak derékszögű háromszögre szól, a megfordításhoz az egybevágóság kell.', show: sor('red', '2', 'megfordítás: segédháromszög + egybevágóság, nem maga a tétel') },
      { say: 'A harmadik: a nevezetes pontoknál csak két egyenes metszéspontját mutatod meg. A lényeg, hogy a harmadik is átmegy rajta!', show: sor('red', '3', 'két egyenes metszéspontja kevés: a <b>harmadikat</b> is igazolni kell') },
      { say: 'A negyedik: a szögfelezőtételben felcseréled az arányt. A szomszédos darab a szomszédos oldalhoz tartozik.', show: sor('red', '4', 'BD : DA = a : b   (BD a BC mellett)') },
      { say: 'Az ötödik: a súlypont 2 : 1 arányánál nem mondod ki, honnan számítasz. A csúcstól 2, a felezőponttól 1.', show: sor('red', '5', 'AS : SF<sub>a</sub> = 2 : 1 – a csúcs felől a hosszabb') },
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A Pitagorasz-tétel átdarabolással: a plusz b a négyzeten egyenlő c négyzet plusz 2ab. A megfordítás egybevágósággal.', show: sor('blue', '1', `${N('(a + b)')} = ${N('c')} + 2ab   ⟹   ${N('a')} + ${N('b')} = ${N('c')};   megfordítás: egybevágóság`) },
      { say: 'Az O és az I mértani helyekkel: két egyenes metszéspontja a harmadikon is rajta van. Az S a középvonallal és hasonlósággal, az M a nagy háromszög oldalfelező merőlegeseivel.', show: sor('purple', '2', 'O, I: mértani hely · S: középvonal + hasonlóság (2 : 1) · M: A′B′C′') },
      { say: 'A szögfelező a szemközti oldalt a szomszédos oldalak arányában osztja.', show: sor('green', '3', 'BD : DA = a : b') },
      { say: 'Ha három oldal ismert, két Pitagorasz-tétellel jön ki a magasság és a súlyvonal. Derékszögűben 2R plusz 2r egyenlő a plusz b.', show: sor('amber', '4', `két Pitagorasz-tétel ⟶ m, ${s_('a')};   2R + 2r = a + b`) },
      { say: 'A következő videóban emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Bizonyítás és számolás: megvan! 💪') },
    ] },
  ],
};
