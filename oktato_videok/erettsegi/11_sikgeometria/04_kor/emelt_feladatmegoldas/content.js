// Érettségi · Emelt szint · 11. Síkgeometria · 11.4 Kör: Thalész-tétel, kerületi szög, körcikk · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2026. máj. 8. a) (3 p), 2022. okt. 1. c) (6 p), 2026. máj. 9. a) (8 p) – összesen 17 pont,
// a pontozás a javítási-értékelési útmutatókból; négy saját, emelt szintű gyakorló feladat (szögek a körben és az érintő, bizonyítás,
// háromszög szerkesztése látószögkörívvel, két érintkező kör) és a házi kihívás (két körszelet).
// Csak visszautalás (a 11.2 és a 11.7 emelt videójában): 2021. máj. 9. a), 2022. máj. 3. b), 2024. okt. 6. a), 2026. okt. 5. a).
// Más témakörnek hagyva: 2026. máj. 8. b)–d) (várható érték, valószínűség); 2026. máj. 9. b) (szélsőérték – 10.3 E, további gyakorlásra);
// 2022. okt. 1. a), b) (a kör egyenlete, érintője – 13). Az emelt tananyag példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../abrak114.js (rajz, racs).
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const K = require('../abrak114');
// széles levezetés: a bal (és ha kell, a jobb) hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const CM2 = 'cm<sup>2</sup>', CM3 = 'cm<sup>3</sup>';
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, o, L, leiras, w = 540) => ({ ...A.abra(id, K.rajz({ ...o, W: w }, L), leiras), bal: true, w });
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const p = K.polar, O = [0, 0];
const iv = (c, r, t1, t2, n = 30) => Array.from({ length: n + 1 }, (_, i) => p(c, r, t1 + ((t2 - t1) * i) / n));

// ---- 1. feladat: szerencsekerék (R = 50, r = 30, 36°) ----
const ERT = [2000, 1000, 3000, 1000, 4000, 3000, 1000, 4000, 3000, 1000];
const SZN = { 1000: 'kek', 2000: 'piros', 3000: 'zold', 4000: 'lila' };
const FE1 = GR('k', { bb: [-6.4, 6.4, -6.0, 6.4] }, [
  ...ERT.flatMap((v, i) => [{ t: 'gyuru', c: O, R: 5, r: 3, t1: 72 + 36 * i, t2: 108 + 36 * i, fill: SZN[v], op: v === 2000 ? 0.9 : 0.45, szin: 'ink' },
    { t: 'tx', p: p(O, 4, 90 + 36 * i), s: String(v), m: 22, halo: false }]),
  { t: 'pont', p: O, nev: 'O', d: 'l' },
  { k: 'm', r: true, t: 'szak', a: O, b: p(O, 5, 198), szin: 'red' }, { k: 'm', r: true, t: 'tx', p: p(O, 2.5, 198), s: '50', d: [4, -24], szin: 'red' },
  { k: 'm', r: true, t: 'szak', a: O, b: p(O, 3, 234), szin: 'blue' }, { k: 'm', r: true, t: 'tx', p: p(O, 1.6, 234), s: '30', d: [28, 12], szin: 'blue' },
  { k: 'm', r: true, t: 'tx', p: p(O, 5.6, 180), s: '20', d: [-6, -20], szin: 'purple' },
  { k: 'ki', r: true, t: 'gyuru', c: O, R: 5, r: 3, t1: 72, t2: 108, fill: 'piros', op: 0.95, szin: 'red' }, { k: 'ki', r: true, t: 'szog', c: O, a: p(O, 3, 72), b: p(O, 3, 108), r: 46, nev: '36°', szin: 'red', ld: 22 },
], 'körgyűrű alakú szerencsekerék tíz 36 fokos cikkel', 520);

// ---- 2. feladat: körbe írt háromszög (α = 50°, β = 70°) és az érintő ----
const PA = p(O, 5, 210), TP = [PA[0] + 3.4 * Math.cos(300 * Math.PI / 180), PA[1] + 3.4 * Math.sin(300 * Math.PI / 180)], TM = [PA[0] + 3.4 * Math.cos(120 * Math.PI / 180), PA[1] + 3.4 * Math.sin(120 * Math.PI / 180)];
const FE2 = GR('h', { bb: [-7.4, 6.4, -7.6, 6.3], P: { O, A: PA, B: p(O, 5, 330), C: p(O, 5, 70), TP, TM } }, [
  { t: 'kor', c: O, r: 5, szin: 'blue' }, { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.25, szin: 'blue' },
  { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' }, { t: 'pont', p: 'C', nev: 'C', d: 'f' }, { t: 'pont', p: 'O', nev: 'O', d: 'b' },
  { t: 'szog', c: 'A', a: 'B', b: 'C', r: 64, nev: '50°', szin: 'amber' }, { t: 'szog', c: 'B', a: 'C', b: 'A', r: 60, nev: '70°', szin: 'amber' },
  { k: 'o', r: true, t: 'szak', a: 'O', b: 'A', szin: 'purple', w: 4 }, { k: 'o', r: true, t: 'szak', a: 'O', b: 'B', szin: 'purple', w: 4 }, { k: 'o', r: true, t: 'szak', a: 'O', b: 'C', szin: 'purple', w: 4 },
  { k: 'o1', r: true, t: 'szog', c: 'O', a: 'A', b: 'B', r: 40, nev: '120°', szin: 'purple', ld: 30 },
  { k: 'o2', r: true, t: 'szog', c: 'O', a: 'B', b: 'C', r: 56, nev: '100°', szin: 'green', ld: 30 },
  { k: 'o3', r: true, t: 'szog', c: 'O', a: 'C', b: 'A', r: 48, nev: '140°', szin: 'red', ld: 30 },
  { k: 'e', r: true, t: 'szak', a: 'TM', b: 'TP', szin: 'ink' }, { k: 'e', r: true, t: 'derek', c: 'A', a: 'O', b: 'TP' }, { k: 'e', r: true, t: 'tx', p: 'TP', s: 'e', d: [18, 10] },
  { k: 'e2', r: true, t: 'szog', c: 'A', a: 'TP', b: 'B', r: 50, nev: '?', szin: 'red', ld: 22 },
], 'körbe írt háromszög 50 és 70 fokos szögekkel, a középponti szögek és az A-beli érintő', 540);

// ---- 3. feladat: 2022. okt. 1. c) ----
const FE3 = GR('c', { bb: [-7, 2.2, -2.8, 7.6], P: { O, X: [-4.5, 0], Y: [0, 6], C: [-6, -2], P: [-3, 2], F: [-2.25, 3] } }, [
  ...K.racs(-6.6, 1.6, -2.4, 7, { szamok: [[-4, 0, '−4'], [-2, 0, '−2'], [0, 2, '2'], [0, 4, '4']] }),
  { t: 'szak', a: 'C', b: 'Y', ki: [0.6, 1], szin: 'amber' }, { t: 'pont', p: 'C', nev: 'C', d: 'j' }, { t: 'pont', p: 'P', nev: 'P', d: 'j' },
  { k: 'h', r: true, t: 'sokszog', p: ['O', 'X', 'Y'], fill: 'kek', op: 0.35, szin: 'blue' }, { k: 'h', r: true, t: 'derek', c: 'O', a: 'X', b: 'Y', szin: 'red', m: 20 },
  { k: 'h', r: true, t: 'pont', p: 'X', nev: '(−4,5; 0)', d: 'lb', m: 28 }, { k: 'h', r: true, t: 'pont', p: 'Y', nev: '(0; 6)', d: 'j', m: 28, dd: 60 },
  { k: 'k', r: true, t: 'kor', c: 'F', r: 3.75, szin: 'red' }, { k: 'k', r: true, t: 'pont', p: 'F', nev: 'F', d: 'fb', szin: 'purple' },
  { k: 'k', r: true, t: 'vonas', a: 'X', b: 'F' }, { k: 'k', r: true, t: 'vonas', a: 'F', b: 'Y' },
], 'a CP egyenes és a két tengely derékszögű háromszöge, köré írt körével', 500);

// ---- 4. feladat: bizonyítás – AP + BQ = AB ----
const C4 = p(O, 5, 60), U = [-Math.sin(Math.PI / 3), Math.cos(Math.PI / 3)];
const P4 = [-1.25, 6.495], Q4 = [6.25, 2.165];
const FE4 = GR('b', { bb: [-6.2, 9.2, -5.8, 8.4], P: { O, A: [-5, 0], B: [5, 0], C: C4, P: P4, Q: Q4 } }, [
  { t: 'kor', c: O, r: 5, szin: 'blue' }, { t: 'szak', a: 'A', b: 'B', szin: 'ink' },
  { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'O', nev: 'O', d: 'l' }, { t: 'pont', p: 'C', nev: 'C', d: 'lb' },
  { t: 'szak', a: 'P', b: 'Q', ki: [1.2, 1.6], szin: 'amber' }, { t: 'tx', p: [Q4[0] - 1.6 * U[0], Q4[1] - 1.6 * U[1]], s: 'e', d: [20, 4], szin: 'amber' },
  { k: 'pq', r: true, t: 'szak', a: 'A', b: 'P', szin: 'green' }, { k: 'pq', r: true, t: 'derek', c: 'P', a: 'A', b: 'Q' }, { k: 'pq', r: true, t: 'pont', p: 'P', nev: 'P', d: 'f' },
  { k: 'pq', r: true, t: 'szak', a: 'B', b: 'Q', szin: 'green' }, { k: 'pq', r: true, t: 'derek', c: 'Q', a: 'B', b: 'P' }, { k: 'pq', r: true, t: 'pont', p: 'Q', nev: 'Q', d: 'j' },
  { k: 'oc', r: true, t: 'szak', a: 'O', b: 'C', szin: 'red' }, { k: 'oc', r: true, t: 'derek', c: 'C', a: 'O', b: 'Q' },
  { k: 'oc', r: true, t: 'vonas', a: 'A', b: 'O' }, { k: 'oc', r: true, t: 'vonas', a: 'O', b: 'B' }, { k: 'oc', r: true, t: 'vonas', a: 'P', b: 'C', n: 2 }, { k: 'oc', r: true, t: 'vonas', a: 'C', b: 'Q', n: 2 },
], 'AB átmérőjű kör, a C-beli érintő, A-ból és B-ből merőlegesek az érintőre', 540);

// ---- 5. feladat: háromszög szerkesztése c = 6, γ = 60°, m_c = 4 ----
const S3 = Math.sqrt(3), XC = Math.sqrt(12 - (4 - S3) ** 2);
const FE5 = GR('l', { bb: [-5.4, 5.4, -5.9, 6.1], P: { A: [-3, 0], B: [3, 0], O1: [0, S3], O2: [0, -S3], C1: [XC, 4], C2: [-XC, 4], C3: [XC, -4], C4: [-XC, -4] } }, [
  { t: 'szak', a: 'A', b: 'B', szin: 'ink', w: 6 }, { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' }, { t: 'tx', p: [0, 0], s: 'c = 6', d: [0, 26], m: 30 },
  { k: 'iv', r: true, t: 'iv', c: 'O1', r: 2 * S3, t1: 330, t2: 210, szin: 'red', w: 6 }, { k: 'iv', r: true, t: 'iv', c: 'O2', r: 2 * S3, t1: 150, t2: 30, szin: 'red', w: 6 },
  { k: 'iv', r: true, t: 'pont', p: 'O1', nev: 'O₁', d: 'j', szin: 'red', m: 30 },
  { k: 'par', r: true, t: 'szak', a: [-5.3, 4], b: [5.3, 4], szin: 'green', szagg: true }, { k: 'par', r: true, t: 'szak', a: [-5.3, -4], b: [5.3, -4], szin: 'green', szagg: true },
  { k: 'par', r: true, t: 'tx', p: [-5.2, 2], s: '4', d: [10, 0], szin: 'green' },
  { k: 'cc', r: true, t: 'pont', p: 'C1', nev: 'C₁', d: 'fj', szin: 'purple' }, { k: 'cc', r: true, t: 'pont', p: 'C2', nev: 'C₂', d: 'fb', szin: 'purple' },
  { k: 'cc', r: true, t: 'pont', p: 'C3', nev: 'C₃', d: 'lj', szin: 'purple' }, { k: 'cc', r: true, t: 'pont', p: 'C4', nev: 'C₄', d: 'lb', szin: 'purple' },
  { k: 'tri', r: true, t: 'sokszog', p: ['A', 'B', 'C1'], fill: 'lila', op: 0.35, szin: 'purple' }, { k: 'tri', r: true, t: 'szog', c: 'C1', a: 'A', b: 'B', r: 44, nev: '60°', szin: 'amber', ld: 22 },
  { k: 'max', r: true, t: 'szak', a: [0, 0], b: [0, 3 * S3], szin: 'red', szagg: '6 8' }, { k: 'max', r: true, t: 'pont', p: [0, 3 * S3], nev: '3√3 ≈ 5,2', d: 'fb', szin: 'red', m: 28, dd: 50 },
], 'az AB szakasz 60 fokos látószögköríve és a tőle 4 egységre húzott párhuzamosok', 560);

// ---- a fejtörő: hol látszik a kapu a legnagyobb szögben? (9 és 16 m) ----
const FR = GR('r', { bb: [-7.2, 26.6, -3.8, 28], P: { K1: [9, 0], K2: [16, 0], T: [0, 12], M: [12.5, 12], Z: [0, 21] } }, [
  { t: 'szak', a: [-3, 0], b: [26, 0], szin: 'ink', w: 5 }, { t: 'tx', p: [21.5, 0], s: 'gólvonal', d: [0, 24], m: 26 },
  { t: 'szak', a: 'K1', b: 'K2', szin: 'red', w: 12 }, { t: 'pont', p: 'K1', nev: '9', d: 'l', m: 28 }, { t: 'pont', p: 'K2', nev: '16', d: 'l', m: 28 },
  { t: 'szak', a: [0, 0], b: [0, 25], szin: 'green', szagg: true, w: 4 }, { t: 'tx', p: [0, 26.5], s: 'a futás vonala', d: [-20, 0], a: 'start', m: 26, szin: 'green' },
  { k: 'k', r: true, t: 'kor', c: 'M', r: 12.5, szin: 'purple', w: 4 }, { k: 'k', r: true, t: 'pont', p: 'M', nev: 'M', d: 'fj', szin: 'purple' },
  { k: 'k', r: true, t: 'szak', a: 'M', b: 'T', szin: 'purple', szagg: true }, { k: 'k', r: true, t: 'derek', c: 'T', a: 'M', b: [0, 0] },
  { k: 'k', r: true, t: 'szak', a: 'M', b: 'K1', szin: 'purple', szagg: true }, { k: 'k', r: true, t: 'tx', p: [10.75, 6], s: '12,5', d: [40, 26], szin: 'purple', m: 28 },
  { k: 't', r: true, t: 'szak', a: 'T', b: 'K1', szin: 'amber', w: 3 }, { k: 't', r: true, t: 'szak', a: 'T', b: 'K2', szin: 'amber', w: 3 },
  { k: 't', r: true, t: 'szog', c: 'T', a: 'K1', b: 'K2', r: 80, nev: '16,3°', szin: 'amber', ld: 42 }, { k: 't', r: true, t: 'pont', p: 'T', nev: '🏃 12 m', d: 'b', dd: 70, m: 30 },
  { k: 'z', r: true, t: 'szak', a: 'Z', b: 'K1', szin: 'szurke', w: 3, szagg: true }, { k: 'z', r: true, t: 'szak', a: 'Z', b: 'K2', szin: 'szurke', w: 3, szagg: true },
  { k: 'z', r: true, t: 'pont', p: 'Z', nev: '14,1°', d: 'b', szin: 'szurke', m: 28, dd: 54 },
], 'a kapufák a gólvonalon, a futás vonala merőleges rá; a kapufákon átmenő, a vonalat érintő kör', 520);

// ---- 6. feladat: 2026. máj. 9. a) – az akvárium ----
const al = Math.atan2(30, 40) * 180 / Math.PI;
const FE6 = GR('a', { bb: [-46, 46, -7.5, 56], P: { A: [-40, 0], B: [40, 0], C: [40, 30], D: [-40, 30], F: [0, 0], H: [0, 30] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'kek', op: 0.35, szin: 'blue' },
  { k: 'sz', r: true, t: 'sokszog', p: iv([0, 0], 50, al, 180 - al, 40), fill: 'sarga', op: 0.85, szin: 'amber' },
  { t: 'pont', p: 'A', nev: 'A', d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'C', nev: 'C', d: 'j' }, { t: 'pont', p: 'D', nev: 'D', d: 'b' },
  { t: 'tx', p: [20, 0], s: '80', d: [0, 24], m: 30 }, { t: 'tx', p: [40, 15], s: '30', d: [26, 0], m: 30 },
  { k: 'f', r: true, t: 'pont', p: 'F', nev: 'F', d: 'l', szin: 'red' }, { k: 'f', r: true, t: 'szak', a: 'F', b: 'C', szin: 'red' }, { k: 'f', r: true, t: 'szak', a: 'F', b: 'D', szin: 'red' },
  { k: 'f', r: true, t: 'tx', p: [20, 15], s: '50', d: [-14, -22], szin: 'red', m: 30 },
  { k: 'g', r: true, t: 'szak', a: 'F', b: 'H', szin: 'purple', szagg: true }, { k: 'g', r: true, t: 'szog', c: 'F', a: 'H', b: 'C', r: 50, nev: 'α/2', szin: 'purple', ld: 34 },
  { k: 'g', r: true, t: 'tx', p: [20, 30], s: '40', d: [0, -22], szin: 'purple', m: 28 },
], 'az akvárium alaplapja: téglalap és a CD húrra illeszkedő körszelet, a körív középpontja az AB felezőpontja', 600);

// ---- 7. feladat: két kör (R = 6, r = 2) és a közös külső érintő ----
const KP = { O1: O, O2: [8, 0], A: p(O, 6, 60), B: [9, Math.sqrt(3)], E: [6, 0], H: p(O, 4, 60) };
const HEZAG = [KP.A, ...iv(KP.O2, 2, 60, 180, 20), ...iv(O, 6, 0, 60, 20)];
const FE7 = GR('t', { bb: [-6.9, 11.2, -6.8, 7.4], P: KP }, [
  { k: 'hz', r: true, t: 'sokszog', p: HEZAG, fill: 'piros', op: 0.85, szin: 'red' },
  { t: 'kor', c: 'O1', r: 6, szin: 'blue' }, { t: 'kor', c: 'O2', r: 2, szin: 'green' },
  { t: 'pont', p: 'O1', nev: 'O₁', d: 'lb' }, { t: 'pont', p: 'O2', nev: 'O₂', d: 'l' }, { t: 'pont', p: 'E', nev: 'E', d: 'lb' },
  { t: 'szak', a: 'A', b: 'B', ki: [1.5, 1.6], szin: 'amber' }, { t: 'pont', p: 'A', nev: 'A', d: 'f' }, { t: 'pont', p: 'B', nev: 'B', d: 'fj' },
  { k: 'tr', r: true, t: 'szak', a: 'O1', b: 'O2', szin: 'ink' }, { k: 'tr', r: true, t: 'szak', a: 'O1', b: 'A', szin: 'blue' }, { k: 'tr', r: true, t: 'szak', a: 'O2', b: 'B', szin: 'green' },
  { k: 'tr', r: true, t: 'derek', c: 'A', a: 'O1', b: 'B' }, { k: 'tr', r: true, t: 'derek', c: 'B', a: 'O2', b: 'A' },
  { k: 'seg', r: true, t: 'szak', a: 'O2', b: 'H', szin: 'purple', szagg: true }, { k: 'seg', r: true, t: 'derek', c: 'H', a: 'O1', b: 'O2' },
  { k: 'seg', r: true, t: 'tx', p: K.kozep(O, KP.H), s: '4', d: [-22, 2], szin: 'purple' }, { k: 'seg', r: true, t: 'tx', p: [4, 0], s: '8', d: [0, 24] },
  { k: 'sz', r: true, t: 'szog', c: 'O1', a: 'O2', b: 'A', r: 40, nev: 'φ', szin: 'amber', ld: 22 }, { k: 'sz', r: true, t: 'szog', c: 'O2', a: 'B', b: 'O1', r: 34, nev: '', szin: 'green' }, { k: 'sz', r: true, t: 'tx', p: 'O2', s: '180° − φ', d: [20, 88], szin: 'green', m: 30 },
], 'két kívülről érintkező kör, a közös külső érintő és a köztük lévő hézag', 600);

module.exports = {
  id: 'erettsegi_11_4_emelt_kor_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 11. Síkgeometria',
  lesson: 'Kör – emelt szintű érettségi feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban emelt szinten jártuk körbe a kört. Most hét feladat jön: három emelt szintű érettségi feladat 17 pontért, és négy gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy focista a gólvonalra merőleges egyenes mentén fut a kapu felé. Ez az egyenes a közelebbi kapufától 9, a távolabbitól 16 méterre metszi a gólvonalat. Hol látja a kaput a legnagyobb szögben?',
      show: [{ t: 'emoji', e: '⚽', at: 0.15 }, { t: 'iras', text: 'Hol a legnagyobb a látószög?', at: 0.5 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A válasz az ötödik feladat után jön, és meglepően szép lesz. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz szerencsekerék, szögek a körben, köré írt kör koordinátákkal, egy bizonyítás, szerkesztés látószögkörívvel, egy akvárium és két érintkező kör.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Szerencsekerék, szögek', szo: 'szerencsekerék' }, { html: 'Köré írt kör, bizonyítás', szo: 'bizonyítás' },
        { html: 'Látószögkörív', szo: 'látószögkörívvel' }, { html: 'Akvárium, két kör', szo: 'akvárium' }] } },
    { say: 'Papírt, ceruzát, körzőt elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 11.4', title: 'Kör – emelt szintű érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A szerencsekerék', steps: [
      KARTYA('Az első 2026 májusából, 3 pontért. Egy körgyűrű alakú szerencsekerék külső átmérője 1 méter, a körgyűrű 20 centi széles. Mekkora a 2000 forintos nyereményt tartalmazó, 36 fokos középponti szögű körgyűrűcikk területe?',
        1, 1, '2026. május · emelt, II. rész, 8. a)', 3, 'Az ábrán látható körgyűrű alakú szerencsekerék egyszeri megforgatásával 1000, 2000, 3000 vagy 4000 Ft-ot lehet nyerni. A szerencsekerék külső átmérőjének hossza 1 méter, a körgyűrű 20 cm széles.\na) Mekkora a 2000 Ft-os nyereményt tartalmazó, 36°-os középponti szögű körgyűrűcikk területe?'),
      { say: 'Az ötlet: írd ki a két sugarat! Az átmérőből a külső sugár, a gyűrű szélességéből a belső.', show: sor('blue', '💡', 'külső sugár: 100 : 2;   belső sugár: külső − 20') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: körgyűrűcikk', steps: [
      { say: 'A kerék tíz 36 fokos cikkből áll. A külső sugár 100 per 2, az 50 centi, a belső 50 mínusz 20, az 30 centi.', show: [FE1, cs('k', { mutat: ['m'] }), sor('blue', '1', 'R = 100 : 2 = 50 cm,   r = 50 − 20 = 30 cm')] },
      { say: 'A 36 fok a teljes kör tizede. A körgyűrű területe pí szorozva 2500 mínusz 900-zal, ez 1600 pí. Ennek a tizede 160 pí, körülbelül 503 négyzetcenti.',
        show: [cs('k', { mutat: ['ki'] }), SZ(60, 400)('T', `π(${N(50)} − ${N(30)}) · ${tort('36°', '360°')}`), SZ(60, 400)('T', `1600π · ${tort(1, 10)}`), SZ(60, 400)('T', '160π', `≈ 502,7 ${CM2}`), valasz(`T = 160π ≈ <b>503 ${CM2}</b>`)] },
      { say: 'A pontozás: a külső sugár 1, a belső sugár 1, a terület 1 pont. A feladat többi része valószínűség, az egy másik témakörbe tartozik.', show: telj(pontok('R = 50 cm: 1 + r = 30 cm: 1 + T = 160π ≈ 503 cm²: 1')) },
      { say: 'Ellenőrzés: a teljes gyűrű 1600 pí, körülbelül 5027 négyzetcenti, és a tized része 503. A csapda: 1 méter mint sugár, vagy 20 centi mint belső sugár.', show: [ELL('1600π ≈ 5026,5 cm²,  a tizede ≈ 502,7 ✓'), jegyzet('A belső sugár 50 − 20 = 30, nem 20!')] },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Szögek a körbe írt háromszögben', steps: [
      KARTYA('A második egy gyakorló feladat. Az A, B, C háromszög köré írt körének középpontja O. A háromszög A-nál lévő szöge 50, B-nél lévő szöge 70 fok. Mekkorák az A, O, B, a B, O, C és a C, O, A szögek? Mekkora szöget zár be az A-ban húzott érintő az A, B oldallal?',
        2, 2, GY, null, 'Az ABC háromszög köré írt körének középpontja O; α = 50°, β = 70°.\na) Mekkorák az AOB, BOC és COA szögek?\nb) Mekkora szöget zár be a kör A pontbeli érintője az AB oldallal (a C-t nem tartalmazó oldalon)?'),
      { say: 'Az ötlet: mindhárom középponti szöghöz tartozik egy kerületi szög, a háromszög szemközti szöge. A b) részhez az érintőszárú kerületi szög tétele kell.', show: sor('blue', '💡', '∠BOC ↔ α,   ∠COA ↔ β,   ∠AOB ↔ γ;   érintőszárú szög ↔ szemközti kerületi szög') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: középponti és érintőszárú szögek', steps: [
      { say: 'A harmadik szög: 180 mínusz 50 mínusz 70, az 60 fok. A háromszög hegyesszögű, ezért a középpont a belsejében van.', show: [FE2, sor('blue', '1', 'γ = 180° − 50° − 70° = 60°   (hegyesszögű ⟶ O belül)')] },
      { say: 'Az A, O, B szög ugyanarra az A, B ívre néz, mint a C-nél lévő gamma. Tehát kétszer 60, 120 fok.', show: [cs('h', { mutat: ['o', 'o1'] }), sor('purple', '2', '∠AOB = 2γ = <b>120°</b>')] },
      { say: 'Ugyanígy a B, O, C szög kétszer alfa, 100 fok, a C, O, A szög kétszer béta, 140 fok. Ellenőrzés: 120 plusz 100 plusz 140 az 360.',
        show: [cs('h', { mutat: ['o2', 'o3'] }), sor('purple', '3', '∠BOC = 2α = <b>100°</b>,   ∠COA = 2β = <b>140°</b>      (Σ = 360° ✓)')] },
      { say: 'A b) részben: az érintő és az A, B húr szöge egyenlő az A, B ívre néző kerületi szöggel, a C-nél lévő gammával: 60 fok. Másképp: az O, A, B egyenlő szárú háromszög alapszöge 30 fok, és 90 mínusz 30 az 60.',
        show: [cs('h', { mutat: ['e', 'e2'] }), sor('green', '4', '∠(e, AB) = γ = <b>60°</b>      (90° − (180° − 120°) : 2 = 60° ✓)')] },
      { say: 'A válaszok: 120, 100 és 140 fok, és az érintő 60 fokos szöget zár be az A, B oldallal.', show: valasz('a) <b>120°, 100°, 140°</b>      b) <b>60°</b>') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Köré írt kör a tengelyek között', steps: [
      KARTYA('A harmadik 2022 októberéből, 6 pontért. Adott a C mínusz 6; mínusz 2 és a P mínusz 3; 2 pont. A C és P pontokon áthaladó egyenes és a két koordinátatengely egy derékszögű háromszöget határoz meg. Határozd meg a háromszög köré írható kör sugarának hosszát!',
        3, 2, '2022. október · emelt, I. rész, 1. c)', 6, 'Adott a C(–6; –2) és a P(–3; 2) pont.\nA C és P pontokon áthaladó egyenes és a két koordinátatengely egy derékszögű háromszöget határoz meg.\nc) Határozza meg a háromszög köré írható kör sugarának hosszát!'),
      { say: 'Az ötlet: a derékszög az origónál van. A sugár tehát az átfogó fele, és az átfogó két végpontja az egyenes tengelymetszetei.', show: sor('blue', '💡', 'derékszög az origóban ⟶ R = átfogó : 2;   az átfogó végei: a tengelymetszetek') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: az egyenes és a tengelymetszetek', steps: [
      { say: 'A C, P egyenes egy irányvektora a 3; 4 vektor, így egy normálvektora a 4; mínusz 3. A C koordinátáit beírva: 4x mínusz 3y egyenlő 4-szer mínusz 6, mínusz 3-szor mínusz 2, az mínusz 18.',
        show: [FE3, sor('blue', '1', 'irányvektor: CP(3; 4)   ⟶   normálvektor: n(4; −3)'), SZ(170, 400)('4x − 3y', '4 · (−6) − 3 · (−2)', 'C(−6; −2)'), SZ(170, 400)('4x − 3y', '−18')] },
      { say: 'Az x tengelyen y egyenlő 0: 4x egyenlő mínusz 18. Osztok 4-gyel: x egyenlő mínusz 4,5.',
        show: [cs('c', { mutat: ['h'] }), SZ(170, 400)('4x', '−18', ': 4   (y = 0)', { uj: true, tone: 'purple' }), SZ(170, 400)('x', '−4,5', null, { tone: 'purple' })] },
      { say: 'Az y tengelyen x egyenlő 0: mínusz 3y egyenlő mínusz 18. Osztok mínusz 3-mal: y egyenlő 6. A két tengelymetszet tehát a mínusz 4,5; 0 és a 0; 6 pont.',
        show: [SZ(170, 400)('−3y', '−18', ': (−3)   (x = 0)', { uj: true, tone: 'green' }), SZ(170, 400)('y', '6', null, { tone: 'green' })] },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: Pitagorasz és Thalész', steps: [
      { say: 'A háromszög befogói 4,5 és 6. Pitagorasz-tétellel az átfogó négyzete 20,25 plusz 36, az 56,25. Gyököt vonok: az átfogó 7,5.',
        show: [FE3, cs('c', { mutat: ['h'] }), lev(N('c'), `${N('4,5')} + ${N(6)}`, 'c az átfogó'), lev(N('c'), '56,25', '√'), lev('c', '7,5')] },
      { say: 'A Thalész-tétel megfordítása miatt a köré írt kör sugara az átfogó fele: 3,75.',
        show: [cs('c', { mutat: ['k'] }), sor('green', '•', `Thalész megfordítása:   R = ${tort('c', 2)} = ${tort('7,5', 2)} = 3,75`), valasz('R = <b>3,75</b> egység')] },
      { say: 'A pontozás: az irányvektor 1, az egyenlet 1, a két tengelymetszet 1-1, az átfogó 1, a sugár 1 pont. Az útmutató az R egyenlő a-szor b-szer c per 4T képletet is elfogadja.',
        show: telj(pontok(`irányvektor: 1 + egyenlet: 1 + (−4,5; 0): 1 + (0; 6): 1 + átfogó 7,5: 1 + R = 3,75: 1      (vagy R = ${tort('abc', '4T')} = ${tort('4,5 · 6 · 7,5', '4 · 13,5')})`)) },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Bizonyítás: merőlegesek az érintőre', steps: [
      KARTYA('A negyedik egy bizonyítás, gyakorló feladat. Az A, B átmérőjű kör egy C pontjában érintőt húzunk. A-ból és B-ből merőlegest bocsátunk az érintőre, a talppontok P és Q. Bizonyítsd be, hogy A, P plusz B, Q egyenlő A, B!',
        4, 2, GY, null, 'Az AB átmérőjű kör C pontjában érintőt húzunk. Az A és a B pontból merőlegest bocsátunk az érintőre, a talppontok P és Q.\nBizonyítsd be, hogy AP + BQ = AB!'),
      { say: 'Az ötlet: húzd be az O, C sugarat! Ez is merőleges az érintőre, így három párhuzamos szakaszt kapsz: A, P, O, C és B, Q.', show: sor('blue', '💡', 'OC ⊥ e is ⟶ AP ∥ OC ∥ BQ: trapéz és középvonal') },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: a trapéz középvonala', steps: [
      { say: 'Az ábrán A, P és B, Q merőleges az érintőre, tehát párhuzamosak. Az A, B, Q, P négyszög derékszögű trapéz.', show: [FE4, cs('b', { mutat: ['pq'] }), sor('blue', '1', 'AP ⊥ e,  BQ ⊥ e   ⟶   AP ∥ BQ:   ABQP trapéz')] },
      { say: 'Az O, C sugár merőleges az érintőre, mert az érintő merőleges az érintési sugárra. Így O, C is párhuzamos a két alappal.', show: [cs('b', { mutat: ['oc'] }), sor('purple', '2', 'OC ⊥ e   (érintő ⊥ sugár)   ⟶   OC ∥ AP ∥ BQ')] },
      { say: 'O az A, B felezőpontja. A párhuzamos szelők tétele miatt az O-n átmenő párhuzamos a P, Q szárat is felezi: C a P, Q felezőpontja. Tehát O, C a trapéz középvonala.',
        show: sor('purple', '3', 'AO = OB ⟶ PC = CQ   ⟶   OC a trapéz <b>középvonala</b>') },
      { say: 'A középvonal hossza a két alap számtani közepe: O, C egyenlő A, P plusz B, Q per 2. De O, C sugár, tehát r egyenlő A, P plusz B, Q per 2.',
        show: lev('r = OC', tort('AP + BQ', 2), '· 2') },
      { say: 'Szorzok 2-vel: 2r egyenlő A, P plusz B, Q. A sugár kétszerese pedig az átmérő, az A, B. Kész!',
        show: [lev('2r', 'AP + BQ', '2r = AB'), eredmeny('AP + BQ = AB  ∎')] },
      { say: 'Ellenőrzés egy konkrét esettel: 5 sugárnál és 60 fokos helyzetnél A, P 7,5, B, Q 2,5, az összegük 10, az átmérő.', show: ELL('r = 5, C a 60°-os helyen: AP = 7,5, BQ = 2,5 ⟶ 10 = AB ✓') },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Háromszög szerkesztése látószögkörívvel', steps: [
      KARTYA('Az ötödik gyakorló feladat. Szerkeszd meg azt a háromszöget, amelynek egyik oldala c egyenlő 6 centi, a vele szemközti szög 60 fok, és a c oldalhoz tartozó magasság 4 centi! Hány megoldás van? Mekkora lehet legfeljebb a magasság?',
        5, 2, GY, null, 'Szerkeszd meg azt az ABC háromszöget, amelyben c = 6 cm, γ = 60° és m<sub>c</sub> = 4 cm!\nHány (nem egybevágó) megoldás van? Legfeljebb mekkora lehet m<sub>c</sub> (c = 6 cm és γ = 60° mellett)?'),
      { say: 'Az ötlet: a C csúcs két feltételnek felel meg. Az A, B-t 60 fokban látja: rajta van a látószögköríven. És 4 centire van az A, B egyenestől: rajta van két párhuzamoson. A metszéspontok a megoldások.', show: sor('blue', '💡', 'C ∈ a 60°-os látószögkörív  ∩  az AB-től 4 cm-re lévő párhuzamosok') },
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: két ponthalmaz metszete', steps: [
      { say: 'Vedd fel az A, B szakaszt, és szerkeszd meg a 60 fokos látószögkörívét, ahogy a tananyagban. A sugara 2 gyök 3, a középpont gyök 3 távolságra van A, B-től.',
        show: [FE5, cs('l', { mutat: ['iv'] }), sor('blue', '1', `R = ${tort(6, '√3')} = 2√3 ≈ 3,46,   O₁ távolsága AB-től: √3 ≈ 1,73`)] },
      { say: 'Húzd meg A, B-vel párhuzamosan a két, tőle 4 centire lévő egyenest!', show: [cs('l', { mutat: ['par'] }), sor('purple', '2', 'm<sub>c</sub> = 4: két párhuzamos, AB-től 4 cm-re')] },
      { say: 'A metszéspontok: C 1, C 2, C 3, C 4. Négy pont, de a négy háromszög egybevágó, mert tükörképei egymásnak az A, B-re és a felezőmerőlegesére. Tehát egy megoldás van.',
        show: [cs('l', { mutat: ['cc', 'tri'] }), sor('green', '3', '4 metszéspont, de a háromszögek egybevágók (tükrözések) ⟶ <b>1 megoldás</b>')] },
      { say: 'A magasság legfeljebb az ív legmagasabb pontjáig érhet: gyök 3 plusz 2 gyök 3, az 3 gyök 3, körülbelül 5,2 centi. Ekkor a háromszög szabályos. Ha a magasság ennél nagyobb, nincs metszéspont, nincs megoldás.',
        show: [cs('l', { mutat: ['max'] }), sor('amber', '4', 'm<sub>c</sub> ≤ √3 + 2√3 = 3√3 ≈ <b>5,2 cm</b>   (= 3√3: szabályos háromszög, &gt;: nincs megoldás)')] },
      { say: 'A szerkesztési feladatnál a diszkusszió is pontot ér: hány megoldás van, és miért.', show: jegyzet('Diszkusszió: hány metszéspont, és egybevágók-e a háromszögek?') },
    ] },
    // 13
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a legjobb szög', steps: [
      { say: 'És itt a videó eleji kérdés! A futás vonala a kapufáktól 9 és 16 méterre metszi a gólvonalat. Hol látszik a kapu a legnagyobb szögben?',
        show: [FR, sor('blue', '❓', 'kapufák a gólvonalon: 9 m és 16 m a futás vonalától')] },
      { say: 'A kapufákon át rajzolj olyan kört, amely érinti a futás vonalát! A T érintési pontból a kapu valamekkora szögben látszik. A vonal minden más pontja a körön kívül van, onnan kisebb szögben látszik.',
        show: [cs('r', { mutat: ['k', 't'] }), sor('purple', '1', 'a vonalat érintő kör: a többi pont kívül van ⟶ ott kisebb a látószög')] },
      { say: 'A kör középpontja a kapufák felezőmerőlegesén van, 12,5 méterre a futás vonalától, és ez a sugár is. A kapu 7 méter széles, a fele 3,5. Legyen x a középpont távolsága a gólvonaltól! Pitagorasz-tétel: x négyzet plusz 3,5 négyzet egyenlő 12,5 négyzet.',
        show: [sor('purple', '2', `R = ${tort('9 + 16', 2)} = 12,5;   a fél kapu: (16 − 9) : 2 = 3,5`), lev(`${N('x')} + ${N('3,5')}`, N('12,5'), '− 12,25')] },
      { say: 'Kivonok 12,25-ot: x négyzet egyenlő 144. Gyököt vonok: x egyenlő 12 méter. Ugyanilyen messze van a gólvonaltól a T pont is.', show: [lev(N('x'), '144', '√'), lev('x', '12')] },
      { say: 'Tehát a gólvonaltól 12 méterre a legnagyobb a szög, körülbelül 16,3 fok. Általánosan: 9-szer 16 gyöke. Például 21 méternél csak 14,1 fok.',
        show: [cs('r', { mutat: ['z'] }), valasz('a gólvonaltól <b>12 m</b>-re (= √(9 · 16)), ≈ 16,3°')] },
    ] },
    // 14
    { kicker: '6. feladat', title: 'Az akvárium', steps: [
      KARTYA('A hatodik 2026 májusából, 8 pontért. Egy akvárium alaplapja egy A, B, C, D téglalapból és a téglalap C, D élére illeszkedő körszeletből áll. A, B egyenlő 80, B, C egyenlő 30 centi. A körszelet körívének középpontja az A, B szakasz felezőpontja. Az akvárium 35 centi magas. Határozd meg az akvárium térfogatát literben, egészre kerekítve!',
        6, 3, '2026. május · emelt, II. rész, 9. a)', 8, 'A bal oldali ábrán látható akvárium alaplapja a jobb oldali vázlatos ábrán látható síkidom. Az alaplap az ABCD téglalapból és a téglalap CD élére illeszkedő körszeletből áll. A téglalap oldalai AB = 80 cm és BC = 30 cm hosszúak. A körszelet körívének középpontja az AB szakasz felezőpontja. Az akvárium 35 cm magas. (Az akváriumot alkotó test bármely, az alaplappal párhuzamos síkmetszete egybevágó az alaplappal. Az akvárium oldalélei merőlegesek az alaplapra.)\na) Határozza meg az akvárium térfogatát! Válaszát literben, egészre kerekítve adja meg!'),
      { say: 'Az ötlet: a térfogat az alaplap területe szorozva a magassággal. Az alaplap egy téglalap és egy körszelet. A körszelet sugara az F, C távolság: F az A, B felezőpontja.', show: sor('blue', '💡', 'V = T<sub>alap</sub> · 35;   T<sub>alap</sub> = téglalap + körszelet;   r = FC') },
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: a körív sugara és szöge', steps: [
      { say: 'Az F, B, C háromszög derékszögű: F, B 40, B, C 30. Pitagorasz-tétellel F, C négyzet egyenlő 40 négyzet plusz 30 négyzet, az 2500. Gyököt vonok: F, C egyenlő 50 centi. Ez a körív sugara, ismerős 3, 4, 5 arány!',
        show: [FE6, cs('a', { mutat: ['f'] }), lev(N('FC'), `${N(40)} + ${N(30)}`, 'FBC △'), lev(N('FC'), '2500', '√'), lev('FC', '50', 'r = 50 cm')] },
      { say: 'A C, D ívhez tartozó középponti szög legyen alfa. Az F-ből a C, D-re bocsátott merőleges felezi. A fél szög tangense 40 per 30, ebből a fél szög körülbelül 53,13 fok. Szorzok 2-vel: alfa körülbelül 106,3 fok.',
        show: [cs('a', { mutat: ['g'] }), lev(`tg ${tort('α', 2)}`, tort(40, 30), 'visszakeresés', { uj: true }), lev(tort('α', 2), '53,13°', '· 2', { jel: '≈' }), lev('α', '106,3°', null, { jel: '≈' })] },
      { say: 'A körcikk területe: 106,3 per 360, szorozva 2500 pível, körülbelül 2319 négyzetcenti. Az F, C, D háromszög területe 80-szor 30 per 2, az 1200.',
        show: [cs('a', { mutat: ['sz'] }), sor('amber', '•', `T<sub>cikk</sub> = ${tort('106,3°', '360°')} · ${N(50)}π ≈ 2319;   T<sub>FCD</sub> = ${tort('80 · 30', 2)} = 1200  (${CM2})`)] },
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: térfogat és pontozás', steps: [
      { say: 'A körszelet a körcikk mínusz a háromszög: 2319 mínusz 1200, az 1119. Az alaplap ehhez hozzá a téglalap 2400 négyzetcentije: 3519 négyzetcenti.',
        show: sor('green', '1', `T<sub>szelet</sub> ≈ 2319 − 1200 = 1119;   T<sub>alap</sub> ≈ 2400 + 1119 = 3519 ${CM2}`) },
      { say: 'A térfogat: 3519-szer 35, körülbelül 123 ezer köbcenti. Ez körülbelül 123 liter.', show: [sor('green', '2', `V ≈ 3519 · 35 ≈ 123 165 ${CM3} ≈ 123 dm³`), valasz('Az akvárium térfogata kb. <b>123 liter</b>.')] },
      { say: 'Egy elegáns ellenőrzés: az alaplap két derékszögű háromszögre, F, B, C-re és F, A, D-re, és a körcikkre bontható. 600 plusz 600 plusz 2319, az is 3519.',
        show: ELL('T<sub>FBC</sub> + T<sub>FAD</sub> + T<sub>cikk</sub> = 600 + 600 + 2319 = 3519 cm² ✓') },
      { say: 'A pontozás 8 pont: a sugár 1, a szög tangense 1, a szög 1, a körcikk 1, a háromszög 1, a körszelet 1, az alaplap 1, és a literre kerekített térfogat 1 pont.',
        show: telj(pontok('FC = 50: 1 + tg(α/2) = 4/3: 1 + α ≈ 106,3°: 1 + körcikk ≈ 2319: 1 + T<sub>FCD</sub> = 1200: 1 + szelet ≈ 1119: 1 + alap ≈ 3519: 1 + ≈ 123 l: 1')) },
      { say: 'Két csapda: a körív középpontja nem a C, D felezőpontja, hanem az A, B-é! És köbcentiből literbe: 1000 köbcenti egy liter.', show: jegyzet('A körív középpontja F (az AB felezőpontja)!   1 l = 1 dm³ = 1000 cm³') },
    ] },
    // 17
    { kicker: '7. feladat', title: 'Két érintkező kör és a közös érintő', steps: [
      KARTYA('A hetedik gyakorló feladat. Két kör sugara 6 és 2 centi, kívülről érintik egymást az E pontban. Egyik közös külső érintőjük a nagy kört A-ban, a kicsit B-ben érinti. Milyen hosszú az A, B szakasz? Mekkora a két kör és az A, B szakasz által közrezárt terület?',
        7, 3, GY, null, 'Két kör, k₁ (R = 6 cm) és k₂ (r = 2 cm) kívülről érinti egymást az E pontban. Egyik közös külső érintőjük k₁-et A-ban, k₂-t B-ben érinti.\na) Milyen hosszú az AB szakasz?\nb) Mekkora a két kör és az AB szakasz által közrezárt (kis, görbe oldalú háromszög alakú) terület? (Két tizedesjegyre kerekíts!)'),
      { say: 'Az ötlet: az érintési sugarak merőlegesek az érintőre, így O 1, A, B, O 2 derékszögű trapéz. A keresett terület a trapéz mínusz két körcikk.', show: sor('blue', '💡', 'O₁ABO₂ derékszögű trapéz;   hézag = trapéz − két körcikk') },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: a) az AB szakasz', steps: [
      { say: 'Az O 1, O 2 távolság 6 plusz 2, az 8. Az O 2-ből húzott párhuzamos egy derékszögű háromszöget vág le: az átfogója 8, a befogója 6 mínusz 2, vagyis 4. A másik befogó éppen A, B hosszú.',
        show: [FE7, cs('t', { mutat: ['tr', 'seg'] }), sor('blue', 'a', 'O₁O₂ = 6 + 2 = 8,   a befogó: 6 − 2 = 4')] },
      { say: 'Pitagorasz-tétel: A, B négyzet plusz 4 négyzet egyenlő 8 négyzet. Kivonok 16-ot: A, B négyzet egyenlő 48. Gyököt vonok: A, B egyenlő gyök 48, vagyis 4 gyök 3, körülbelül 6,93 centi.',
        show: [lev(`${N('AB')} + ${N(4)}`, N(8), '− 16'), lev(N('AB'), '48', '√'), lev('AB', '√48 = 4√3', '≈ 6,93 cm')] },
      { say: 'A szögek: a derékszögű háromszögben a 4-es befogó a 8-as átfogó fele, ezért az O 1-nél lévő fi szög 60 fok. Az O 2-nél a trapéz szöge 180 mínusz 60, az 120 fok.',
        show: [cs('t', { mutat: ['sz'] }), sor('purple', '•', `cos φ = ${tort(4, 8)} ⟶ φ = 60°;   az O₂-nél: 180° − 60° = 120°`)] },
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: b) trapéz mínusz két körcikk', steps: [
      { say: 'A trapéz területe: 6 plusz 2 per 2, szorozva a magassággal, 4 gyök 3-mal: 16 gyök 3.',
        show: [FE7, cs('t', { mutat: ['tr', 'seg', 'sz'] }), sor('blue', '1', `T<sub>trapéz</sub> = ${tort('6 + 2', 2)} · 4√3 = 16√3`)] },
      { say: 'A nagy körcikk 60 fokos: 36 pí per 6, az 6 pí. A kis körcikk 120 fokos: 4 pí per 3.',
        show: sor('amber', '2', `körcikkek:   ${tort('60°', '360°')} · 36π = 6π;   ${tort('120°', '360°')} · 4π = ${tort('4π', 3)}`) },
      { say: 'A hézag: 16 gyök 3 mínusz 6 pí mínusz 4 pí per 3. Összevonva 16 gyök 3 mínusz 22 pí per 3. Ez körülbelül 4,67 négyzetcenti.',
        show: [cs('t', { mutat: ['hz'] }), SZ(60, 400)('T', `16√3 − 6π − ${tort('4π', 3)}`, 'összevonás'), SZ(60, 400)('T', `16√3 − ${tort('22π', 3)}`, `≈ 4,67 ${CM2}`)] },
      { say: 'A válasz: A, B körülbelül 6,93 centi, a hézag körülbelül 4,67 négyzetcenti. A csapda: a kis körnél a cikk nem 60, hanem 120 fokos!',
        show: [valasz(`AB = 4√3 ≈ <b>6,93 cm</b>,   T ≈ <b>4,67 ${CM2}</b>`), jegyzet('A két cikk szöge kiegészíti egymást: 60° és 120° (a trapéz szögei).')] },
    ] },
    // 20
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Mindig rajzold be a sugarakat: az érintési pontba húzott sugár derékszöget ad, a húrhoz húzott két sugár egyenlő szárú háromszöget.', show: sor('blue', '1', 'sugár az érintési pontba: <b>90°</b>;   két sugár a húrhoz: <b>egyenlő szárú</b> háromszög') },
      { say: 'Szögeknél: melyik ívre néz a szög? Az érintőszárú szög a szemközti kerületi szöggel egyenlő.', show: sor('purple', '2', 'melyik ív? középponti = 2 · kerületi;   érintőszárú = szemközti kerületi') },
      { say: 'Területnél bonts fel: körcikk, háromszög, téglalap, trapéz. A körszelet a körcikk mínusz a háromszög.', show: sor('green', '3', 'összetett terület: körcikk ± háromszög ± téglalap, trapéz') },
      { say: 'További körös emelt feladatok más videókban: a farönkök a raktérben a 11.2-ben, az öntözött körcikk, a körívvel határolt tartomány és a körszelet a téglalapon a 11.7-ben. A 2026 májusi akvárium b) része pedig a 10.3-as szélsőérték-videóhoz jó gyakorlás.',
        show: telj(jegyzet('Még: 2021. máj. 9. a) (11.2 E) · 2022. máj. 3. b), 2024. okt. 6. a), 2026. okt. 5. a) (11.7 E) · 2026. máj. 9. b) (szélsőérték, 10.3 E)')) },
    ] },
    // 21
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: három emelt szintű érettségi feladat, 17 pont, és négy gyakorló feladat! Jöjjön a házi kihívás: egy 10 centi sugarú körben egy húr 10 gyök 3 centi hosszú. Mekkora a két körszelet területe?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Egy 10 cm sugarú körben egy húr hossza 10√3 cm.\nMekkora a húr által létrehozott két körszelet területe? (Két tizedesjegyre kerekíts!)' } },
      { say: 'Segítség: a középpontból a húrra bocsátott merőleges felezi a húrt. A fél húr 5 gyök 3, ebből a középponti szög jön.', show: jegyzet('Tipp: fél húr 5√3, sugár 10 ⟶ a középpont távolsága 5 ⟶ a középponti szög?') },
      { say: 'Ezzel a kör emelt szinten is a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan az emelt szintű kör! 💪') },
    ] },
  ],
};
