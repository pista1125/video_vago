// Érettségi · Emelt szint · 11. Síkgeometria · 11.5 Egybevágósági transzformációk · EMELT TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/11-sikgeometria/05-egybevagosag (theory.tsx, az EMELT blokkok); weboldal-kulcs: e-egybevagosag.
// Transzformációk egymás után, irányítástartás, egybevágóság bizonyításokban. A középszintű anyagra épül: ../tananyag; a feladatok: ../emelt_feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17. Ábrák: ../abrak115.js (GR, mozdul).
const { sor, kiemelt, jegyzet, eredmeny, valasz, fej, tabla, cs, SZUNET, lev } = require('../../../../engine/elemek');
const T = require('../abrak115');

const { GR, U } = T;
const telj = (e) => ({ ...e, teljes: true });
const O = [0, 0], SK = '#5a6478';
const jel = (k, L) => L.map((e) => ({ ...e, k, r: e.r || true }));

// ---- 3. dia: körüljárás ----
const H3 = { A: [-1.7, -1.7], B: [1.6, -1.2], C: [-0.5, 1.9] };
const IR = GR('i', { bb: [-9, 9, -3.4, 3.6], P: { ...H3, ...T.kepek(H3, (p) => T.tukor([-3.1, 0], [-3.1, 1], p)), ...T.kepek(H3, (p) => T.kozepre([3.1, 0], p), '*') } }, [
  { t: 'mozgas', k: 'g1', p: ['A', 'B', 'C'], ut: U.tukor([-3.1, 0], [-3.1, 1]) }, { t: 'mozgas', k: 'g2', p: ['A', 'B', 'C'], ut: U.kozep([3.1, 0]) },
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', szin: 'blue' }, { t: 'csucsok', p: ['A', 'B', 'C'], d: { A: 'lb', B: 'lj', C: 'f' }, dd: 28 },
  { rejt: true, k: 'ny', t: 'forgonyil', c: [-0.35, -0.4], r: 0.55, t1: 0, t2: 290, szin: 'blue', hegy: 14 },
  ...jel('k1', [{ t: 'szak', a: [-3.1, -3], b: [-3.1, 3], szin: 'red' }, { t: 'sokszog', p: ['A′', 'B′', 'C′'], fill: 'sarga', szin: 'amber' }, { t: 'csucsok', p: ['A′', 'B′', 'C′'], d: { 'A′': 'l', 'B′': 'lb', 'C′': 'f' }, szin: 'amber', dd: 28 }]),
  { rejt: true, k: 'k1n', t: 'forgonyil', c: [-5.85, -0.4], r: 0.55, t1: 180, t2: -110, szin: 'amber', hegy: 14 },
  ...jel('k2', [{ t: 'pont', p: [3.1, 0], szin: 'red' }, { t: 'sokszog', p: ['A*', 'B*', 'C*'], fill: 'zold', szin: 'green' }, { t: 'csucsok', p: ['A*', 'B*', 'C*'], nev: { 'A*': 'A″', 'B*': 'B″', 'C*': 'C″' }, d: { 'A*': 'fj', 'B*': 'f', 'C*': 'l' }, szin: 'green', dd: 28 }]),
  { rejt: true, k: 'k2n', t: 'forgonyil', c: [6.55, 0.4], r: 0.55, t1: 0, t2: 290, szin: 'green', hegy: 14 },
], 'középen a háromszög, balra a tükörképe, jobbra az elforgatottja, a körüljárást mutató nyilakkal', 720);

// ---- 4. dia: két párhuzamos tengely (d = 3,5) ----
const H4 = { A: [-7.4, -1.6], B: [-5, -2], C: [-6.4, 1.9] }, t1 = (p) => T.tukor([-4, 0], [-4, 1], p), t2 = (p) => T.tukor([-0.5, 0], [-0.5, 1], p);
const PAR = GR('p', { bb: [-8.3, 3.1, -3.6, 3.4], P: { ...H4, ...T.kepek(H4, t1), ...T.kepek(H4, (p) => t2(t1(p)), '″') } }, [
  { t: 'szak', a: [-4, -2.9], b: [-4, 3], szin: 'red' }, { t: 'tx', p: [-4, 2.9], s: 't₁', d: [24, 0], szin: 'red' }, { t: 'szak', a: [-0.5, -2.9], b: [-0.5, 3], szin: 'red' }, { t: 'tx', p: [-0.5, 2.9], s: 't₂', d: [24, 0], szin: 'red' },
  { t: 'mozgas', k: 'g1', p: ['A', 'B', 'C'], ut: U.tukor([-4, 0], [-4, 1]) }, { t: 'mozgas', k: 'g2', p: ['A′', 'B′', 'C′'], ut: U.tukor([-0.5, 0], [-0.5, 1]) },
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', szin: 'blue' }, { t: 'csucsok', p: ['A', 'B', 'C'], d: { A: 'l', B: 'l', C: 'f' } },
  ...jel('k1', [{ t: 'sokszog', p: ['A′', 'B′', 'C′'], fill: 'sarga', op: 0.35, szin: 'amber' }, { t: 'csucsok', p: ['C′'], d: { 'C′': 'f' }, szin: 'amber' }]),
  ...jel('k2', [{ t: 'sokszog', p: ['A″', 'B″', 'C″'], fill: 'zold', szin: 'green' }, { t: 'csucsok', p: ['A″', 'B″', 'C″'], d: { 'A″': 'l', 'B″': 'l', 'C″': 'f' }, szin: 'green' }]),
  ...jel('v', [{ t: 'nyil', a: 'C', b: 'C″', szin: 'purple' }]), ...jel('d', [{ t: 'nyil', a: [-4, -3.1], b: [-0.5, -3.1], szin: 'red', w: 4 }, { t: 'tx', p: [-2.25, -3.1], s: 'd', d: [0, -20], szin: 'red' }]),
], 'két párhuzamos tengely, a háromszög kétszer átfordul', 720);

// ---- 5. dia: miért 2d? ----
const KETD = GR('k', { bb: [-3.4, 9.4, -2.9, 2.9], P: { P: [-2, 0], 'P′': [2, 0], 'P″': [8, 0] } }, [
  { t: 'szak', a: [0, -2.6], b: [0, 2.4], szin: 'red' }, { t: 'szak', a: [5, -2.6], b: [5, 2.4], szin: 'red' }, { t: 'tx', p: [0, 2.4], s: 't₁', d: [26, 0], szin: 'red' }, { t: 'tx', p: [5, 2.4], s: 't₂', d: [26, 0], szin: 'red' },
  { t: 'szak', a: 'P', b: 'P″', szagg: true, szin: 'szurke' }, { t: 'pont', p: 'P', nev: 'P', d: 'f', szin: 'blue' },
  ...jel('a', [{ t: 'szak', a: 'P', b: 'P′', szin: 'amber', w: 7 }, { t: 'pont', p: 'P′', nev: 'P′', d: 'f', szin: 'amber' }, { t: 'tx', p: [-1, 0], s: 'x', d: [0, 26], szin: 'amber' }, { t: 'tx', p: [1, 0], s: 'x', d: [0, 26], szin: 'amber' }]),
  ...jel('b', [{ t: 'szak', a: 'P′', b: 'P″', szin: 'green', w: 7 }, { t: 'pont', p: 'P″', nev: 'P″', d: 'f', szin: 'green' }, { t: 'tx', p: [3.5, 0], s: 'd − x', d: [0, 26], szin: 'green' }, { t: 'tx', p: [6.5, 0], s: 'd − x', d: [0, 26], szin: 'green' }]),
  ...jel('d', [{ t: 'nyil', a: [0, -2.1], b: [5, -2.1], szin: 'red', w: 4 }, { t: 'tx', p: [2.5, -2.1], s: 'd', d: [0, 26], szin: 'red' }]),
], 'a P pont és két képe egy, a tengelyekre merőleges egyenesen, a távolságokkal', 700);

// ---- 6. dia: két metsző tengely (φ = 40°) ----
const PO = (r, f) => T.polar(O, r, f), H6 = { A: PO(2.9, -14), B: PO(5.7, -17), C: PO(4.7, -1) };
const m1 = (p) => T.tukor(O, PO(1, 10), p), m2 = (p) => T.tukor(O, PO(1, 50), p);
const MET = GR('m', { bb: [-1.2, 6.9, -2.6, 6.4], P: { ...H6, ...T.kepek(H6, m1), ...T.kepek(H6, (p) => m2(m1(p)), '″') } }, [
  { t: 'szak', a: PO(1, 190), b: PO(6.4, 10), szin: 'red' }, { t: 'tx', p: PO(6.4, 10), s: 't₁', d: [12, -22], szin: 'red' }, { t: 'szak', a: PO(1, 230), b: PO(7, 50), szin: 'red' }, { t: 'tx', p: PO(7, 50), s: 't₂', d: [26, 6], szin: 'red' },
  { t: 'mozgas', k: 'g1', p: ['A', 'B', 'C'], ut: U.tukor(O, PO(1, 10)) }, { t: 'mozgas', k: 'g2', p: ['A′', 'B′', 'C′'], ut: U.tukor(O, PO(1, 50)) }, { t: 'mozgas', k: 'g3', p: ['A', 'B', 'C'], ut: U.forgat(O, 80) },
  { t: 'szog', c: O, a: PO(1, 10), b: PO(1, 50), r: 70, nev: 'φ', szin: 'red' },
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', szin: 'blue' }, { t: 'csucsok', p: ['A', 'B', 'C'], d: { A: 'l', B: 'l', C: 'j' } },
  ...jel('k1', [{ t: 'sokszog', p: ['A′', 'B′', 'C′'], fill: 'sarga', op: 0.35, szin: 'amber' }]),
  ...jel('k2', [{ t: 'sokszog', p: ['A″', 'B″', 'C″'], fill: 'zold', szin: 'green' }, { t: 'csucsok', p: ['A″', 'B″', 'C″'], d: { 'A″': 'b', 'B″': 'j', 'C″': 'f' }, szin: 'green' }]),
  ...jel('s', [{ t: 'szak', a: O, b: 'B', szagg: true, szin: 'purple' }, { t: 'szak', a: O, b: 'B″', szagg: true, szin: 'purple' }, { t: 'szog', c: O, a: 'B', b: 'B″', r: 116, nev: '2φ', szin: 'purple', fill: '#ffffff00' }]),
  { t: 'pont', p: O, nev: 'O', d: 'fb' },
], 'két egymást metsző tengely, a háromszög kétszer átfordul', 560);

// ---- 7. dia: miért 2φ? ----
const KETF = GR('f', { bb: [-1, 6.8, -2.6, 5.9], P: { P: PO(5.4, -20), 'P′': PO(5.4, 20), 'P″': PO(5.4, 70) } }, [
  { t: 'szak', a: O, b: PO(6.2, 0), szin: 'red' }, { t: 'tx', p: PO(6.2, 0), s: 't₁', d: [18, -20], szin: 'red' }, { t: 'szak', a: O, b: PO(6.6, 45), szin: 'red' }, { t: 'tx', p: PO(6.6, 45), s: 't₂', d: [26, 4], szin: 'red' },
  { t: 'szak', a: O, b: 'P', szin: 'blue' }, { t: 'pont', p: 'P', nev: 'P', d: 'l', szin: 'blue' }, { t: 'pont', p: O, nev: 'O', d: 'b' },
  ...jel('a', [{ t: 'szak', a: O, b: 'P′', szin: 'amber' }, { t: 'pont', p: 'P′', nev: 'P′', d: 'j', szin: 'amber' }, { t: 'szog', c: O, a: 'P', b: PO(1, 0), r: 130, nev: 'α', szin: 'amber' }, { t: 'szog', c: O, a: PO(1, 0), b: 'P′', r: 130, nev: 'α', szin: 'amber' }]),
  ...jel('b', [{ t: 'szak', a: O, b: 'P″', szin: 'green' }, { t: 'pont', p: 'P″', nev: 'P″', d: 'f', szin: 'green' }, { t: 'szog', c: O, a: 'P′', b: PO(1, 45), r: 110, nev: 'β', szin: 'green' }, { t: 'szog', c: O, a: PO(1, 45), b: 'P″', r: 110, nev: 'β', szin: 'green' }]),
], 'az O középpont, a P pont és két képe, a tengelyeknél egyenlő szögekkel', 560);

// ---- 8. dia: a sarokba állított két tükör ----
const FF = [[0, 0], [0, 2.6], [1.8, 2.6], [1.8, 2.05], [0.55, 2.05], [0.55, 1.55], [1.4, 1.55], [1.4, 1.05], [0.55, 1.05], [0.55, 0]].map(([x, y]) => [x + 1.3, y + 1.1]);
const FB = FF.map((p) => T.tukor(O, [0, 1], p)), FL = FF.map((p) => T.tukor(O, [1, 0], p)), FK = FF.map((p) => T.kozepre(O, p));
const SAROK = GR('s', { bb: [-4.4, 4.6, -4.4, 4.6] }, [
  { t: 'szak', a: O, b: [0, 4.3], szin: 'cyan', w: 12 }, { t: 'szak', a: O, b: [4.3, 0], szin: 'cyan', w: 12 }, { t: 'szak', a: O, b: [0, -4.2], szin: 'szurke', szagg: true }, { t: 'szak', a: O, b: [-4.2, 0], szin: 'szurke', szagg: true },
  { t: 'mozgas', k: 'g1', p: FF, ut: U.tukor(O, [0, 1]) }, { t: 'mozgas', k: 'g2', p: FB, ut: U.tukor(O, [1, 0]) }, { t: 'mozgas', k: 'g3', p: FF, ut: U.kozep(O) },
  { t: 'sokszog', p: FF, fill: 'kek', szin: 'blue' },
  ...jel('b', [{ t: 'sokszog', p: FB, fill: 'sarga', szin: 'amber' }]), ...jel('l', [{ t: 'sokszog', p: FL, fill: 'sarga', szin: 'amber' }]), ...jel('k', [{ t: 'sokszog', p: FK, fill: 'zold', szin: 'green' }]),
  { t: 'pont', p: O, szin: 'red' },
], 'felülnézet: két egymásra merőleges tükör, egy F alakzat és a három képe', 540);

// ---- 9. dia: kompozíció koordinátákkal ----
const KOO = GR('c', { bb: [-3.4, 6.6, -2.4, 4.9], P: { P: [-1, 2], 'P′': [3, 2], 'P″': [5, 2], Q: [3, 1], 'Q′': [3, -1], 'Q″': [-1, 3] } }, [
  ...T.racs(-3, 5, -2, 4, { szamok: [[1, 0, '1'], [0, 1, '1']] }),
  ...jel('a', [{ t: 'szak', a: [1, -2], b: [1, 4.2], szin: 'red' }, { t: 'szak', a: [4, -2], b: [4, 4.2], szin: 'red' }, { t: 'pont', p: 'P', nev: 'P', d: 'f', szin: 'blue' }]),
  ...jel('a2', [{ t: 'nyil', a: 'P', b: 'P″', szin: 'purple', w: 3 }, { t: 'pont', p: 'P′', nev: 'P′', d: 'f', szin: 'amber' }, { t: 'pont', p: 'P″', nev: 'P″', d: 'f', szin: 'green' }]),
  ...jel('b', [{ t: 'szak', a: [-2, -2], b: [4.2, 4.2], szin: 'red' }, { t: 'pont', p: 'Q', nev: 'Q', d: 'j', szin: 'blue' }]),
  ...jel('b2', [{ t: 'szak', a: 'Q', b: 'Q′', szagg: true, szin: 'amber' }, { t: 'szak', a: 'Q′', b: 'Q″', szagg: true, szin: 'green' }, { t: 'pont', p: 'Q′', nev: 'Q′', d: 'j', szin: 'amber' }, { t: 'pont', p: 'Q″', nev: 'Q″', d: 'f', szin: 'green' }]),
], 'koordináta-rendszer, előbb két függőleges tengellyel, aztán az x tengellyel és az y = x egyenessel', 600);

// ---- 10. dia: két középpontos tükrözés ----
const KP = GR('o', { bb: [-5.2, 6.2, -2.4, 5.4], P: { P: [-4, -1], O1: [-1.5, 1.5], 'P′': [1, 4], O2: [3, 1.5], 'P″': [5, -1] } }, [
  { t: 'pont', p: 'P', nev: 'P', d: 'l', szin: 'blue' }, { t: 'pont', p: 'O1', nev: 'O₁', d: 'fb', szin: 'red' }, { t: 'pont', p: 'O2', nev: 'O₂', d: 'fj', szin: 'red' },
  ...jel('a', [{ t: 'szak', a: 'P', b: 'P′', szin: 'amber' }, { t: 'vonas', a: 'P', b: 'O1' }, { t: 'vonas', a: 'O1', b: 'P′' }, { t: 'pont', p: 'P′', nev: 'P′', d: 'f', szin: 'amber' }]),
  ...jel('b', [{ t: 'szak', a: 'P′', b: 'P″', szin: 'green' }, { t: 'vonas', a: 'P′', b: 'O2', n: 2 }, { t: 'vonas', a: 'O2', b: 'P″', n: 2 }, { t: 'pont', p: 'P″', nev: 'P″', d: 'l', szin: 'green' }]),
  ...jel('v', [{ t: 'nyil', a: 'O1', b: 'O2', szin: 'red' }, { t: 'nyil', a: 'P', b: 'P″', szin: 'purple' }]),
], 'a P pont tükrözése O₁-re, majd O₂-re; a PP′P″ háromszög és középvonala', 620);

// ---- 12. dia: paralelogramma, merőlegesek a BD átlóra ----
const P12 = { A: O, B: [7, 0], C: [9.2, 4.4], D: [2.2, 4.4] }; { const f = (p) => { const q = T.tukor(P12.B, P12.D, p); return T.kozep(p, q); }; P12.T = f(P12.A); P12.S = f(P12.C); }
const MER = GR('q', { bb: [-1, 10.2, -1, 5.5], P: P12 }, [
  { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'kek', op: 0.25, szin: 'blue' }, { t: 'szak', a: 'B', b: 'D' }, { t: 'mozgas', k: 'g', p: ['A', 'B', 'T'], ut: U.kozep([4.6, 2.2]) },
  ...jel('h', [{ t: 'sokszog', p: ['A', 'B', 'T'], fill: 'sarga', szin: 'amber' }, { t: 'sokszog', p: ['C', 'D', 'S'], fill: 'sarga', szin: 'amber' }]),
  { t: 'szak', a: 'A', b: 'T', szin: 'red' }, { t: 'szak', a: 'C', b: 'S', szin: 'red' }, { t: 'derek', c: 'T', a: 'A', b: 'B', szin: 'red', m: 20 }, { t: 'derek', c: 'S', a: 'C', b: 'D', szin: 'red', m: 20 },
  ...jel('v', [{ t: 'vonas', a: 'A', b: 'B' }, { t: 'vonas', a: 'C', b: 'D' }, { t: 'szog', c: 'B', a: 'A', b: 'D', r: 56, nev: 'α', szin: 'green' }, { t: 'szog', c: 'D', a: 'C', b: 'B', r: 56, nev: 'α', szin: 'green' }]),
  { t: 'csucsok', p: ['A', 'B', 'C', 'D', 'T', 'S'], d: { A: 'lb', B: 'lj', C: 'fj', D: 'fb', T: 165, S: 345 } },
], 'paralelogramma a BD átlóval, A-ból és C-ből merőlegesek az átlóra', 620);

// ---- 13. dia: két négyzet a háromszög oldalain ----
const P13 = { A: O, B: [-1.6, -3], C: [1.9, -3.1], E: [-3, 1.6], D: [-4.6, -1.4], G: [3.1, 1.9], F: [5, -1.2] }; P13.M = T.metsz(P13.E, P13.C, P13.B, P13.G);
const NEGY = GR('n', { bb: [-5.6, 6, -4.1, 2.9], P: P13 }, [
  { t: 'sokszog', p: ['A', 'B', 'D', 'E'], fill: 'sarga', op: 0.3, szin: 'amber' }, { t: 'sokszog', p: ['A', 'C', 'F', 'G'], fill: 'zold', op: 0.3, szin: 'green' }, { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.5, szin: 'blue' },
  { t: 'mozgas', k: 'g', p: ['A', 'E', 'C'], ut: U.forgat(O, 90) },
  { t: 'szak', a: 'E', b: 'C', szin: 'red', w: 6 }, { t: 'szak', a: 'B', b: 'G', szin: 'purple', w: 6 },
  ...jel('v', [{ t: 'vonas', a: 'A', b: 'E' }, { t: 'vonas', a: 'A', b: 'B' }, { t: 'vonas', a: 'A', b: 'C', n: 2 }, { t: 'vonas', a: 'A', b: 'G', n: 2 }]),
  ...jel('m', [{ t: 'derek', c: 'M', a: 'C', b: 'G', szin: 'red' }]),
  { t: 'csucsok', p: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], d: { A: 'f', B: 'l', C: 'l', D: 'b', E: 'f', F: 'j', G: 'f' } },
], 'háromszög, két oldalára kifelé rajzolt négyzet, az EC és a BG szakasz', 640);

// ---- 14. dia: két szabályos háromszög ----
const P14 = { A: [-5, 0], B: O, C: [3.4, 0], D: PO(5, 120), E: PO(3.4, 60) }; P14.M = T.metsz(P14.A, P14.E, P14.D, P14.C);
const HATV = GR('h', { bb: [-5.9, 4.4, -0.9, 5.3], P: P14 }, [
  { t: 'szak', a: 'A', b: 'C' }, { t: 'sokszog', p: ['A', 'B', 'D'], fill: 'sarga', op: 0.35, szin: 'amber' }, { t: 'sokszog', p: ['B', 'C', 'E'], fill: 'zold', op: 0.35, szin: 'green' },
  { t: 'mozgas', k: 'g', p: ['A', 'B', 'E'], ut: U.forgat(O, -60) },
  { t: 'szak', a: 'A', b: 'E', szin: 'red', w: 6 }, { t: 'szak', a: 'D', b: 'C', szin: 'purple', w: 6 },
  ...jel('m', [{ t: 'szog', c: 'M', a: 'D', b: 'A', r: 44, nev: '60°', szin: 'red', m: 30 }]),
  { t: 'csucsok', p: ['A', 'B', 'C', 'D', 'E'], d: { A: 'l', B: 'l', C: 'l', D: 'f', E: 'f' } },
], 'egy egyenesen A, B, C, fölöttük az ABD és a BCE szabályos háromszög', 620);

module.exports = {
  id: 'erettsegi_11_5_emelt_egybevagosag',
  course: 'Érettségi · Emelt szint · 11. Síkgeometria',
  lesson: 'Egybevágósági transzformációk egymás után, bizonyítások',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma emelt szinten folytatjuk: mi történik, ha két transzformációt egymás után végzünk el, és hogyan lesz ebből elegáns bizonyítás.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy tükörben fordítva látod a pólód feliratát. De ha két tükröt derékszögben összeállítasz, és a sarokba nézel, ott a felirat rendesen olvasható. Hogy lehet ez?',
      show: [{ t: 'emoji', e: '🪞', at: 0.15 }, { t: 'iras', text: 'két tükör ⟶ olvasható felirat?', at: 0.55 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Próbáld ki otthon is! A magyarázat a videó közepén jön.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'A témák: a körüljárási irány, két tengelyes tükrözés egymás után, két középpontos tükrözés, és végül bizonyítások egybevágósággal és forgatással.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Körüljárási irány', szo: 'körüljárási' }, { html: 'Két tengelyes tükrözés', szo: 'tengelyes' },
        { html: 'Két középpontos tükrözés', szo: 'középpontos' }, { html: 'Bizonyítás forgatással', szo: 'forgatással' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 11.5', title: 'Transzformációk egymás után, bizonyítások', steps: [] },
    // 2
    { kicker: 'Emelt szinten', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'A középszintű anyag mind kell: a négy transzformáció, a koordinátás szabályok és a háromszögek egybevágóságának négy alapesete. Ha ez bizonytalan, nézd meg előbb a középszintű videót!',
        show: sor('blue', '↺', 'középszint: 4 transzformáció · koordináták · 4 alapeset') },
      { say: 'Az írásbelin 2020 és 2026 között nem volt külön ilyen feladat. A geometriai bizonyításokban viszont ez az egyik legerősebb eszközöd.',
        show: kiemelt('purple', 'Eszköz, nem külön feladat', '2020–2026: önálló írásbeli feladat nem volt, de a bizonyítási feladatokban pontot ér, a szóbelin pedig tétel része lehet.') },
      { say: 'Az első új téma: két transzformáció egymás után. Kiderül, hogy két tükrözés mindig helyettesíthető egyetlen eltolással vagy forgatással.',
        show: sor('green', '1', 'két transzformáció egymás után = egyetlen transzformáció') },
      { say: 'A második: bizonyítás egybevágó háromszögekkel, 90 és 60 fokos forgatással.', show: sor('amber', '2', 'bizonyítás: egybevágó háromszögek, 90°-os és 60°-os forgatás') },
    ] },
    // 3
    { kicker: 'Körüljárás', title: 'Megmarad vagy megfordul az irány?', steps: [
      { say: 'Járd körbe a háromszöget A, B, C sorrendben! Itt az óramutatóval ellentétesen haladsz: ez a pozitív körüljárás.', show: [IR, cs('i', { mutat: ['ny'] }), sor('blue', '1', 'A → B → C: pozitív körüljárás (↺)')] },
      { say: 'A tengelyes tükrözés után ugyanez a sorrend az óramutató irányába visz. A tengelyes tükrözés irányításváltó.',
        show: [...T.mozdul('i', 'g1', ['k1', 'k1n'], 'a háromszög átfordul a bal oldali tengelyen'), sor('amber', '2', 'tengelyes tükrözés: <b>irányításváltó</b>')] },
      { say: 'A forgatás nem fordítja meg. A forgatás, a középpontos tükrözés és az eltolás irányítástartó.',
        show: [...T.mozdul('i', 'g2', ['k2', 'k2n'], 'a háromszög fél fordulatot tesz a jobb oldali pont körül', 'green'), sor('green', '3', 'forgatás, középpontos tükrözés, eltolás: <b>irányítástartó</b>')] },
      { say: 'Egymás után úgy működik, mint az előjelek szorzása: két irányváltás kioltja egymást. Két tengelyes tükrözés tehát irányítástartó, vagyis csak eltolás vagy forgatás lehet, vagy minden a helyén marad.',
        show: eredmeny('váltó + váltó = tartó      (− · − = +)') },
    ] },
    // 4
    { kicker: 'Két tükrözés', title: 'Két párhuzamos tengely', steps: [
      { say: 'Legyen a t 1 és a t 2 párhuzamos, a távolságuk d. Tükrözzük a háromszöget először a t 1-re!',
        show: [PAR, cs('p', { mutat: ['d'] }), ...T.mozdul('p', 'g1', ['k1'], 'a háromszög átfordul a t₁ tengelyen', 'amber', 0.8), sor('amber', '1', 'tükrözés t₁-re')] },
      { say: 'Aztán a képet a t 2-re. Az irány kétszer fordult meg, tehát a végén az eredeti állásban van.',
        show: [...T.mozdul('p', 'g2', ['k2'], 'a kép átfordul a t₂ tengelyen', 'green'), sor('green', '2', 'tükrözés t₂-re')] },
      { say: 'Hasonlítsd össze az elsőt és az utolsót! Egyetlen eltolás viszi át egyiket a másikba, a tengelyekre merőlegesen.',
        show: [cs('p', { mutat: ['v'] }), sor('purple', '3', 'eredmény: <b>eltolás</b>, a tengelyekre merőlegesen, t₁-től t₂ felé')] },
      { say: 'Az eltolás hossza a két tengely távolságának a kétszerese. A következő dián meg is nézzük, miért.', show: eredmeny('két párhuzamos tengely<br>⟶ eltolás 2d-vel') },
    ] },
    // 5
    { kicker: 'Két tükrözés', title: 'Miért éppen 2d?', steps: [
      { say: 'Vegyünk egyetlen P pontot, a t 1-től x távolságra. Az első tükrözés után a másik oldalon van, szintén x távolságra.',
        show: [KETD, cs('k', { mutat: ['a'] }), sor('amber', '1', 'P-től P′-ig:   2x')] },
      { say: 'P vessző a t 2-től d mínusz x távolságra van. A második tükrözés ezt duplázza meg.', show: [cs('k', { mutat: ['d', 'b'] }), sor('green', '2', 'P′-től P″-ig:   2(d − x)')] },
      { say: 'Adjuk össze a kettőt! PP két vessző egyenlő 2x meg 2-ször d mínusz x. Felbontom a zárójelet: 2x meg 2d mínusz 2x.',
        show: [lev('PP″', '2x + 2(d − x)', 'zárójelbontás'), lev('PP″', '2x + 2d − 2x', 'összevonás')] },
      { say: 'Az x kiesett, marad 2d. Tehát minden pont ugyanannyit mozdul: ez az eltolás.',
        show: [lev('PP″', '<b>2d</b>'), jegyzet('Más helyzetű P-nél előjeles távolsággal ugyanez a számolás.')] },
      { say: 'És ha előbb a t 2-re tükrözöl? Akkor az eltolás az ellenkező irányba mutat. A sorrend tehát számít!', show: sor('red', '!', 'fordított sorrend ⟶ eltolás az <b>ellenkező</b> irányba') },
    ] },
    // 6
    { kicker: 'Két tükrözés', title: 'Két metsző tengely', steps: [
      { say: 'Most a két tengely metszi egymást az O pontban, és fí szöget zárnak be. Első tükrözés a t 1-re.',
        show: [MET, ...T.mozdul('m', 'g1', ['k1'], 'a háromszög átfordul a t₁ tengelyen'), sor('amber', '1', 'tükrözés t₁-re')] },
      { say: 'Második tükrözés a t 2-re.', show: [...T.mozdul('m', 'g2', ['k2'], 'a kép átfordul a t₂ tengelyen', 'green'), sor('green', '2', 'tükrözés t₂-re')] },
      { say: 'Az O pont mindkét tengelyen rajta van, ezért a helyén marad. Az eredmény irányítástartó, és van fixpontja: ez csak forgatás lehet. Nézd, így fordul át!',
        show: [...T.mozdul('m', 'g3', ['s'], 'az eredeti háromszög az O körül egyetlen forgatással a helyére kerül', 'purple'), sor('purple', '3', 'eredmény: <b>elforgatás</b> az O metszéspont körül')] },
      { say: 'A forgatás szöge a tengelyek szögének kétszerese, és t 1-től t 2 felé forgat.', show: eredmeny('két metsző tengely<br>⟶ elforgatás O körül 2φ-vel') },
    ] },
    // 7
    { kicker: 'Két tükrözés', title: 'Miért éppen 2φ?', steps: [
      { say: 'Megint egy pont elég. Az OP félegyenes és a t 1 szöge legyen alfa. A tükrözés után a másik oldalon is alfa.', show: [KETF, cs('f', { mutat: ['a'] }), sor('amber', '1', 'P-től P′-ig:   2α')] },
      { say: 'P vessző és a t 2 szöge legyen béta. A második tükrözés ezt is megduplázza.', show: [cs('f', { mutat: ['b'] }), sor('green', '2', 'P′-től P″-ig:   2β')] },
      { say: 'Az egész elfordulás 2 alfa meg 2 béta. Kiemelem a 2-t: 2-ször alfa meg béta.', show: lev('∠POP″', '2α + 2β', 'kiemelés') },
      { say: 'Alfa meg béta éppen a két tengely szöge, fí. Az elfordulás tehát 2 fí, és az O-tól mért távolság végig ugyanaz.',
        show: [lev('∠POP″', '2(α + β)', 'α + β = φ'), lev('∠POP″', '<b>2φ</b>'), sor('purple', '✓', 'OP = OP′ = OP″')] },
      { say: 'Különleges eset: ha a két tengely merőleges, akkor 2-szer 90, vagyis 180 fokos forgatást kapunk. Ez a középpontos tükrözés az O-ra.',
        show: eredmeny('t₁ ⊥ t₂ ⟶ 180° = középpontos tükrözés O-ra') },
      { say: 'Ezért igaz, hogy ha egy alakzatnak két merőleges szimmetriatengelye van, akkor középpontosan is szimmetrikus.', show: jegyzet('Két merőleges szimmetriatengely ⟶ szimmetriaközéppont is van.') },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: tükör a sarokban', steps: [
      { say: 'És itt a videó eleji kérdés! Felülről nézzük: a két vastag vonal a két tükör, az F pedig te vagy. Az egyik tükörben fordított F-et látsz.',
        show: [SAROK, ...T.mozdul('s', 'g1', ['b'], 'az F átfordul az egyik tükrön'), sor('amber', '1', 'egy tükör: fordított F (irányításváltó)')] },
      { say: 'A sarokba nézve a fény mindkét tükrön visszaverődik. Az első képet tehát még egyszer tükrözzük.',
        show: [...T.mozdul('s', 'g2', ['k'], 'a fordított F átfordul a másik tükör síkján', 'green'), sor('green', '2', 'két tükör: két tükrözés egymás után')] },
      { say: 'A másik sorrendben ugyanide jutunk, mert a két tükör merőleges. Az eredmény egyetlen 180 fokos forgatás.',
        show: [cs('s', { mutat: ['l'] }), ...T.mozdul('s', 'g3', null, 'az eredeti F fél fordulattal a sarokban látott kép helyére kerül', 'purple', 0.8), sor('purple', '3', 'φ = 90° ⟶ 180°-os forgatás')] },
      { say: 'A forgatás irányítástartó, ezért nem fordul meg a felirat: a sarokban olvasható marad a pólód.', show: valasz('két irányváltás kioltja egymást: a felirat <b>olvasható</b>') },
    ] },
    // 9
    { kicker: 'Példa', title: 'Számoljunk koordinátákkal!', steps: [
      { say: 'Tükrözzük a P mínusz 1; 2 pontot az x egyenlő 1, majd az x egyenlő 4 egyenesre! A két tengely távolsága 3.',
        show: [KOO, cs('c', { mutat: ['a'] }), sor('blue', 'a', 'P(−1; 2),   t₁: x = 1,   t₂: x = 4,   d = 3')] },
      { say: 'Lépésenként: az első kép 3; 2, a második 5; 2. Az elmozdulás 6 jobbra, ez éppen kétszer 3.', show: [cs('c', { mutat: ['a2'] }), sor('green', '✓', '(−1; 2) → (3; 2) → (5; 2):   eltolás a (6; 0) vektorral')] },
      { say: 'Most tükrözzük a Q 3; 1 pontot az x tengelyre, majd az y egyenlő x egyenesre! Az y egyenlő x egyenesre tükrözve a két koordináta helyet cserél.',
        show: [cs('c', { rejt: ['a', 'a2'], mutat: ['b'] }), sor('blue', 'b', 'Q(3; 1),   t₁: x tengely,   t₂: y = x,   φ = 45°')] },
      { say: 'Az első kép 3; mínusz 1, a második mínusz 1; 3. A két tengely szöge 45 fok, tehát 90 fokos forgatást várunk. És valóban: a plusz 90 fok szabálya mínusz y; x.',
        show: [cs('c', { mutat: ['b2'] }), sor('green', '✓', '(3; 1) → (3; −1) → (−1; 3):   +90°-os forgatás')] },
      { say: 'Ha nem vagy biztos az irányban, egyetlen pont lépésenkénti követése mindig megmutatja.', show: jegyzet('Irány ellenőrzése: egyetlen pontot kövess végig!') },
    ] },
    // 10
    { kicker: 'Két középpont', title: 'Két középpontos tükrözés egymás után', steps: [
      { say: 'Tükrözzük a P pontot az O 1-re! Az O 1 a PP vessző szakasz felezőpontja.', show: [KP, cs('o', { mutat: ['a'] }), sor('amber', '1', 'O₁ felezi a PP′ szakaszt')] },
      { say: 'Aztán P vesszőt az O 2-re. Az O 2 a másik szakasz felezőpontja.', show: [cs('o', { mutat: ['b'] }), sor('green', '2', 'O₂ felezi a P′P″ szakaszt')] },
      { say: 'Tehát O 1, O 2 a PP vessző P két vessző háromszög középvonala. A középvonal párhuzamos a harmadik oldallal, és fele akkora.',
        show: [cs('o', { mutat: ['v'] }), sor('purple', '3', 'O₁O₂ <b>középvonal</b> a PP′P″ háromszögben')] },
      { say: 'Az eredmény minden pontra ugyanaz: eltolás az O 1-ből O 2-be mutató vektor kétszeresével.', show: eredmeny('O₁, majd O₂ ⟶ eltolás a 2 · O₁O₂ vektorral') },
      { say: 'Példa: O 1 az 1; 1, O 2 a 4; 2. A vektor 3; 1, a kétszerese 6; 2. A 0; 3 pont először a 2; mínusz 1-be, aztán a 6; 5-be jut. Stimmel!',
        show: sor('green', '✓', 'O₁(1; 1), O₂(4; 2):   (0; 3) → (2; −1) → (6; 5)<br>(0 + 6; 3 + 2) = (6; 5) ✓') },
    ] },
    // 11
    { kicker: 'Rendszerezés', title: 'Hány tükrözés, mi lesz belőle?', steps: [
      { say: 'Rendszerezzük! Egy tengelyes tükrözés megfordítja az irányt.', show: [fej(['tengelyes tükrözések', 'eredmény', 'irány'], '1.3fr 2fr 1fr'), tabla(['1', 'tengelyes tükrözés', 'váltó'], '1.3fr 2fr 1fr')] },
      { say: 'Két tükrözés párhuzamos tengelyekre: eltolás. Metsző tengelyekre: elforgatás.', show: [tabla(['2 (párhuzamos)', 'eltolás 2d-vel', 'tartó'], '1.3fr 2fr 1fr'), tabla(['2 (metsző)', 'elforgatás 2φ-vel', 'tartó'], '1.3fr 2fr 1fr')] },
      { say: 'Három tükrözés megint irányváltó. Vagy egyetlen tükrözéssel helyettesíthető, vagy csúszva tükrözés: tükrözés és a tengellyel párhuzamos eltolás. Ilyen a lábnyomod a hóban.',
        show: tabla(['3', 'tükrözés vagy csúszva tükrözés', 'váltó'], '1.3fr 2fr 1fr') },
      { say: 'És egy szép tétel: a sík minden egybevágósági transzformációja előállítható legfeljebb három tengelyes tükrözéssel.', show: eredmeny('legfeljebb 3 tengelyes tükrözés mindig elég') },
    ] },
    // 12
    { kicker: 'Bizonyítás', title: 'Bizonyítás egybevágó háromszögekkel', steps: [
      { say: 'Jöjjenek a bizonyítások! Az ABCD paralelogramma A és C csúcsából merőlegest bocsátunk a BD átlóra. Bizonyítsuk be, hogy a két merőleges egyenlő hosszú!',
        show: [MER, sor('blue', '❓', 'bizonyítandó: AT = CS')] },
      { say: 'Az első lépés: keress két háromszöget, amelyek tartalmazzák ezeket a szakaszokat. Itt az ABT és a CDS.', show: [cs('q', { mutat: ['h'] }), sor('amber', '1', 'háromszögpár: ABT és CDS')] },
      { say: 'A második: gyűjts három egyenlő adatot. AB egyenlő CD, a paralelogramma szemközti oldalai. A B-nél és a D-nél lévő szög váltószög. És mindkettőben van egy derékszög.',
        show: [cs('q', { mutat: ['v'] }), sor('green', '2', 'AB = CD;   ∠ABT = ∠CDS (váltószögek);   90° = 90°')] },
      { say: 'A harmadik: nevezd meg az alapesetet. Egy oldal és két szög egyenlő, tehát egybevágók. A negyedik: olvasd le a következményt. AT egyenlő CS. Kész!',
        show: [sor('purple', '3', 'egy oldal és két szög ⟶ ABT ≅ CDS'), valasz('AT = CS')] },
      { say: 'Ugyanez transzformációval egyetlen mondat: a középpontra tükrözve A-ból C, B-ből D lesz, és a BD egyenes önmagába megy át, tehát a merőleges is a merőlegesbe.',
        show: [...T.mozdul('q', 'g', null, 'az ABT háromszög fél fordulattal a CDS helyére kerül', 'purple'), jegyzet('Transzformációval: középpontos tükrözés a paralelogramma középpontjára.')] },
    ] },
    // 13
    { kicker: 'Bizonyítás', title: '90°-os forgatás: két négyzet', steps: [
      { say: 'Az ABC háromszög AB és AC oldalára kifelé négyzetet rajzolunk: ABDE és ACFG. Bizonyítsuk be, hogy EC és BG egyenlő hosszú, és merőlegesek egymásra!',
        show: [NEGY, sor('blue', '❓', 'bizonyítandó: EC = BG   és   EC ⊥ BG')] },
      { say: 'A négyzetek oldalai miatt AE egyenlő AB, és AC egyenlő AG. Az A-nál mindkét négyzetnek derékszöge van.', show: [cs('n', { mutat: ['v'] }), sor('green', '1', 'AE = AB,   AC = AG,   ∠EAB = ∠CAG = 90°')] },
      { say: 'Forgassunk az A körül 90 fokkal az óramutatóval ellentétesen! Az E a B-be, a C a G-be kerül. Az EC szakasz képe tehát a BG szakasz.',
        show: [...T.mozdul('n', 'g', null, 'az AEC háromszög az A körül negyed fordulattal az ABG helyére kerül'), sor('amber', '2', 'forgatás A körül +90°-kal:   E → B,   C → G')] },
      { say: 'A forgatás távolságtartó, ezért EC egyenlő BG. És egy 90 fokos forgatás minden egyenest rá merőleges egyenesbe visz. Egy lépésben megvan mindkét állítás!',
        show: [cs('n', { mutat: ['m'] }), valasz('EC = BG,   és mivel 90°-kal fordult:<br>EC ⊥ BG')] },
      { say: 'Két közös csúcsú négyzet láttán mindig a 90 fokos forgatás jusson eszedbe!', show: jegyzet('Közös csúcsú négyzetek ⟶ 90°-os forgatás a közös csúcs körül.') },
    ] },
    // 14
    { kicker: 'Bizonyítás', title: '60°-os forgatás: két szabályos háromszög', steps: [
      { say: 'Az A, B, C pont egy egyenesen van, B a másik kettő között. Az egyenes egyik oldalára megrajzoljuk az ABD és a BCE szabályos háromszöget. Bizonyítsuk be, hogy AE egyenlő DC!',
        show: [HATV, sor('blue', '❓', 'bizonyítandó: AE = DC')] },
      { say: 'A közös csúcs most B, és mindkét háromszögben 60 fok van nála. Forgassunk B körül 60 fokkal, az óramutató járása szerint!',
        show: [...T.mozdul('h', 'g', null, 'az ABE háromszög a B körül 60 fokkal elfordulva a DBC helyére kerül'), sor('amber', '1', 'forgatás B körül −60°-kal:   A → D,   E → C')] },
      { say: 'Az AE szakasz képe a DC szakasz, tehát egyenlő hosszúak. Ráadásul a két egyenes szöge a forgatás szöge, 60 fok.',
        show: [cs('h', { mutat: ['m'] }), valasz('AE = DC,   és az egyenesek szöge <b>60°</b>')] },
      { say: 'Háromszögekkel is megy: AB egyenlő DB, BE egyenlő BC, és a közbezárt szög mindkettőben 120 fok. Két oldal és a közbezárt szög.',
        show: sor('purple', '2', 'ABE ≅ DBC:   AB = DB,   BE = BC,<br>∠ABE = ∠DBC = 120°') },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) Két párhuzamos egyenes távolsága 3,5 centi. Milyen transzformáció a két tükrözés egymás után? b) Két egyenes 25 fokos szöget zár be. Mi lesz a két tükrözésből? c) Mekkora szöget zárjon be a két tengely, ha 120 fokos forgatást szeretnél? d) Lehet-e három tengelyes tükrözés eredménye eltolás? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a) Két párhuzamos tengely távolsága 3,5 cm. Mi a két tükrözés eredménye?\nb) Két tengely szöge 25°. Mi a két tükrözés eredménye?\nc) Mekkora szögű tengelyek adnak 120°-os forgatást?\nd) Lehet-e három tengelyes tükrözés eredménye eltolás?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a): eltolás, a tengelyekre merőlegesen, kétszer 3,5, vagyis 7 centivel.', show: sor('blue', 'a', 'eltolás a tengelyekre merőlegesen, 2 · 3,5 = <b>7 cm</b>-rel') },
      { say: 'A b): elforgatás a metszéspont körül 50 fokkal.', show: sor('green', 'b', 'elforgatás a metszéspont körül 2 · 25° = <b>50°</b>-kal') },
      { say: 'A c): a forgatás szöge 2 fí, és ez legyen 120 fok. Osztok 2-vel: fí egyenlő 60 fok.', show: [sor('amber', 'c', 'keressük a tengelyek szögét:'), lev('2φ', '120°', ': 2'), lev('φ', '<b>60°</b>')] },
      { say: 'A d): nem lehet. Három tükrözés irányításváltó, az eltolás pedig irányítástartó.', show: sor('purple', 'd', '<b>nem</b>: 3 tükrözés irányításváltó, az eltolás tartó') },
    ] },
    // 16
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: két párhuzamos tengelynél d-vel tolsz el 2d helyett.', show: sor('red', '1', 'párhuzamos tengelyek: <b>2d</b>, nem d') },
      { say: 'A második: metsző tengelyeknél fí-vel forgatsz 2 fí helyett.', show: sor('red', '2', 'metsző tengelyek: <b>2φ</b>, nem φ') },
      { say: 'A harmadik: felcseréled a sorrendet. Csak merőleges tengelyeknél mindegy, vagy ha a két tengely egybeesik.', show: sor('red', '3', 'a sorrend számít (kivétel: merőleges vagy egybeeső tengelyek)') },
      { say: 'A negyedik: a bizonyításban felhasználod azt, amit bizonyítani kell. Csak a feltételekből indulj ki!', show: sor('red', '4', 'a bizonyítandót <b>ne</b> használd fel adatként') },
      { say: 'Az ötödik: a forgatásnál nem mondod meg a középpontot, a szöget és azt, hogy melyik pont hova kerül. Ezek nélkül nincs bizonyítás.', show: sor('red', '5', 'forgatás megadása: középpont, irányított szög, <b>pontok képei</b>') },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A tengelyes tükrözés irányításváltó, a másik három transzformáció irányítástartó.', show: sor('blue', '1', 'tengelyes tükrözés: váltó;   forgatás, eltolás, középpontos: tartó') },
      { say: 'Két tengelyes tükrözés: párhuzamos tengelyeknél eltolás 2d-vel, metszőknél forgatás 2 fí-vel. Merőleges tengelyeknél középpontos tükrözés.',
        show: sor('purple', '2', 'párhuzamos: eltolás 2d;   metsző: forgatás 2φ;   merőleges: középpontos') },
      { say: 'Két középpontos tükrözés: eltolás a középpontokat összekötő vektor kétszeresével.', show: sor('green', '3', 'O₁, majd O₂: eltolás 2 · O₁O₂-vel') },
      { say: 'Bizonyításnál: háromszögpár, három adat, alapeset, következmény. Közös csúcsú négyzeteknél 90, szabályos háromszögeknél 60 fokos forgatás.',
        show: sor('amber', '4', 'háromszögpár → 3 adat → alapeset → következmény;   négyzet: 90°, szabályos háromszög: 60°') },
      { say: 'A következő videóban emelt szintű feladatokon próbáljuk ki. Ügyes voltál, szia!', show: eredmeny('Megvan! Jöhetnek az emelt feladatok! 💪') },
    ] },
  ],
};
