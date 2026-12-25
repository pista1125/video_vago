// 13.1 Vektorok, műveletek, skaláris szorzat – saját ábrák a négy videóhoz (a közös koordgeo.js és a 11.4 abrak114.js fölött; egyiket sem módosítja).
//   sik({ x: [x1, x2], y: [y1, y2], W, P, racs }, [elemek])   ábra tengelyek nélkül, fehér kártyán (racs: true → halvány négyzetrács);
//        elemei: a rajz() elemei + { t: 'vektor', a, b | v, nev, masik, nd, szin, w, szagg } (a felirat a nyíl bal oldalán, masik: true → a jobb oldalán)
//   ter({ x, y, W, P: { A: [x, y, z], … } }, [elemek])         ugyanez térbeli pontokkal: x jobbra, y hátrafelé (ferdén), z felfelé
//   kocka(L, a, W, { D: 140 }): (az utolsó: betűk iránya fokban, ha a felirat vonalra esne) az ABCDEFGH kocka (A elöl balra lent, D az A mögött, E az A fölött), a takart élek szaggatottak; L: további elemek
// Szöveg a diákra: AV('AB') = AB nyíllal a betűk fölött; V('a') = félkövér vektorbetű; kk(4, −3) = (4; −3) nem törik; pt('A', 1, 2) = A(1; 2).
const A = require('../../../engine/abrak');
const G = require('../koordgeo');
const K = require('../../11_sikgeometria/04_kor/abrak114');

const NB = '\u00a0';
const sz = (v) => (typeof v === 'number' ? G.koz(v) : v);
const kk = (...c) => `(${c.map(sz).join(';' + NB)})`;
const pt = (n, ...c) => n + kk(...c);
const V = (s) => `<b>${s}</b>`;
// nyíl a betűk fölött: a ceruza a betűk után írja le (ugyanolyan szöveg, mint a többi, csak kisebb és feljebb van)
const AV = (s) => `<span style="position:relative;display:inline-block;line-height:1.15">${s}<span style="position:absolute;left:-.3em;right:-.3em;top:-.25em;font-size:.6em;line-height:1;text-align:center;white-space:nowrap">⟶</span></span>`;

function sik(o, L) {
  const [x1, x2] = o.x, [y1, y2] = o.y, W = o.W || 620, s = W / (x2 - x1), P = o.P || {};
  const q = (p) => (typeof p === 'string' ? P[p] : p);
  const R = [{ t: 'html', s: `<rect x="2" y="2" width="${W - 4}" height="${Math.round((y2 - y1) * s) - 4}" rx="22" fill="#ffffff"/>` }];
  if (o.racs) {
    for (let x = Math.ceil(x1); x <= x2; x++) R.push({ t: 'szak', a: [x, y1], b: [x, y2], szin: '#e3e9f6', w: 2 });
    for (let y = Math.ceil(y1); y <= y2; y++) R.push({ t: 'szak', a: [x1, y], b: [x2, y], szin: '#e3e9f6', w: 2 });
  }
  L.filter(Boolean).forEach((e) => {
    if (e.t !== 'vektor') { R.push(e); return; }
    const a = q(e.a), b = e.b != null ? q(e.b) : [a[0] + e.v[0], a[1] + e.v[1]], szin = e.szin || 'blue', l = K.tav(a, b), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
    const m = e.m || 42, fw = String(e.nev || '').replace(/<[^>]*>/g, '').length * m * 0.2, d = (e.masik ? -1 : 1) * (18 + Math.abs(n[0]) * fw + Math.abs(n[1]) * 16);
    R.push({ t: 'nyil', k: e.k, r: e.r, a, b, szin, w: e.w || 7 });
    if (e.nev) R.push({ t: 'tx', k: e.k, r: e.r, p: K.kozep(a, b), s: e.nev, m, szin, d: [n[0] * d + (e.nd || [0, 0])[0], -n[1] * d + (e.nd || [0, 0])[1]] });
  });
  return K.rajz({ bb: [x1, x2, y1, y2], W, sz: o.sz, P }, R).replace(/stroke="#eef3ff"/g, 'stroke="#ffffff"');
}

const FERDE = [0.5, 0.36];
const vet = ([x, y, z]) => [x + FERDE[0] * y, z + FERDE[1] * y];
const ter = (o, L) => sik({ ...o, P: Object.fromEntries(Object.entries(o.P).map(([k, p]) => [k, vet(p)])) }, L);
const kockaP = (a) => ({ A: [0, 0, 0], B: [a, 0, 0], C: [a, a, 0], D: [0, a, 0], E: [0, 0, a], F: [a, 0, a], G: [a, a, a], H: [0, a, a] });
const el = (a, b, o = {}) => ({ t: 'szak', a, b, szin: '#6b7899', w: 4, ...o });
const rejtett = (a, b, o = {}) => el(a, b, { szagg: '10 9', w: 3, ...o });
const testElek = [rejtett('A', 'D'), rejtett('D', 'C'), rejtett('D', 'H'), el('A', 'B'), el('B', 'C'), el('A', 'E'), el('B', 'F'), el('C', 'G'), el('E', 'F'), el('F', 'G'), el('G', 'H'), el('H', 'E')];
const betuk = (m = 36, irany = {}) => [['A', 'lb'], ['B', 'l'], ['C', 'j'], ['D', 280], ['E', 'b'], ['F', 'lj'], ['G', 'fj'], ['H', 'f']].map(([p, d]) => ({ t: 'pont', p, nev: p, d: irany[p] != null ? irany[p] : d, m, pr: 5, dd: p === 'D' ? 34 : 26 }));
const kocka = (L, a = 4, W = 540, irany) => ter({ x: [-0.8, a * 1.5 + 0.8], y: [-0.8, a * 1.36 + 0.8], W, P: kockaP(a) }, [...testElek, ...betuk(36, irany), ...L]);

module.exports = { sik, ter, kocka, kockaP, vet, el, rejtett, testElek, betuk, AV, V, kk, pt, NB };
