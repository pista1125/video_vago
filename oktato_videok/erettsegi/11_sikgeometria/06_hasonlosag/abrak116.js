// 11.6 Hasonlóság, magasság- és befogótétel – saját ábrák a négy videóhoz.
// A rajzolómotor a 11.4-é (../04_kor/abrak114.js: rajz, racs – ott van az elemek leírása); itt a hasonlóság visszatérő ábrái vannak.
//   const H = require('../abrak116');
//   H.magassag({ p: 4, q: 9, W: 600, nev: { m: 'm = ?', p: '4', q: '9' } })   derékszögű háromszög az átfogóhoz tartozó magassággal
//        A(0; 0), B(c; 0), C(q; m), D(q; 0); q = AD (a b befogó vetülete), p = DB (az a befogó vetülete).
//        kulcsok: kis (a két kis háromszög színezve), m (magasság, D pont), sz (α, β az A-nál és B-nél), sz2 (β, α a C-nél),
//        q, p, a, b, c, mn (feliratok, a nev-ből); lat: ['m', …] = kezdettől látszó kulcsok
//   H.harom({ p, q, W })          a három hasonló háromszög egymás mellett, azonos állásban; kulcsok: t1 (ABC), t2 (ACD), t3 (CBD), n1–n3 (oldalak)
//   H.aAlak({ A, B, C, t, W, nev, lat })   háromszög a BC-vel párhuzamos DE-vel (t = AD : AB); kulcsok: de, kis, ad, db, ae, ec, den, bc
//   H.trapez({ a, c, m, x, W, nev, E })    trapéz átlókkal (AB = a alul, CD = c felül, D az x helyen); kulcsok: M, t1 (ABM), t2 (CDM), t3, t4, mag, E
// Segédek: lin(p, q, t), metsz(a, b, c, d) két egyenes metszéspontja, talp(p, a, b), harmadik(P, Q, rP, rQ, oldal), cim(a, b, s, t, o) felirat egy szakasz mellé
//   (t px távolság, az a → b irányból nézve balra pozitív).
const K = require('../04_kor/abrak114');
const { tav, kozep } = K;

const lin = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
function metsz(a, b, c, e) {
  const d1 = [b[0] - a[0], b[1] - a[1]], d2 = [e[0] - c[0], e[1] - c[1]], den = d1[0] * d2[1] - d1[1] * d2[0];
  return lin(a, b, ((c[0] - a[0]) * d2[1] - (c[1] - a[1]) * d2[0]) / den);
}
const talp = (p, a, b) => { const v = [b[0] - a[0], b[1] - a[1]]; return lin(a, b, ((p[0] - a[0]) * v[0] + (p[1] - a[1]) * v[1]) / (v[0] ** 2 + v[1] ** 2)); };
function harmadik(P, Q, rP, rQ, oldal = 1) {
  const c = tav(P, Q), x = (rP * rP - rQ * rQ + c * c) / (2 * c), y = oldal * Math.sqrt(rP * rP - x * x), u = [(Q[0] - P[0]) / c, (Q[1] - P[1]) / c];
  return [P[0] + u[0] * x - u[1] * y, P[1] + u[1] * x + u[0] * y];
}
function cim(a, b, s, t = 26, o = {}) {
  const l = tav(a, b), ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l;
  return { t: 'tx', p: o.hol != null ? lin(a, b, o.hol) : kozep(a, b), s, d: [Math.round(-uy * t), Math.round(-ux * t)], m: 34, ...o };
}
// a lat-ban felsorolt kulcsok kezdettől látszanak, a többi kulcsos elem rejtett
const lathato = (L, lat = []) => L.filter(Boolean).map((e) => (e.k && !lat.includes(e.k) ? { ...e, r: true } : e));

function magassag({ p, q, W = 600, nev = {}, lat = [], extra = [] }) {
  const c = p + q, m = Math.sqrt(p * q), A = [0, 0], B = [c, 0], C = [q, m], D = [q, 0];
  const f = (k, a, b, s, t, szin) => (s ? { k, ...cim(a, b, s, t, { szin }) } : null);
  return K.rajz({ bb: [-0.09 * c, 1.09 * c, -0.16 * c, m + 0.12 * c], W, P: { A, B, C, D } }, lathato([
    { t: 'sokszog', p: [A, B, C], fill: 'kek', op: 0.28, szin: 'blue' },
    { k: 'kis', t: 'sokszog', p: [A, D, C], fill: 'zold', op: 0.7, szin: 'green' }, { k: 'kis', t: 'sokszog', p: [D, B, C], fill: 'sarga', op: 0.7, szin: 'amber' },
    { t: 'derek', c: C, a: A, b: B, szin: 'red' },
    { k: 'sz', t: 'szog', c: A, a: B, b: C, r: 62, nev: 'α', szin: 'red', fill: 'piros' }, { k: 'sz', t: 'szog', c: B, a: C, b: A, r: 54, nev: 'β', szin: 'purple' },
    { k: 'm', t: 'szak', a: C, b: D, szin: 'purple', w: 6 }, { k: 'm', t: 'derek', c: D, a: C, b: B }, { k: 'm', t: 'pont', p: D, nev: 'D', d: 'l', m: 34 },
    { k: 'sz2', t: 'szog', c: C, a: A, b: D, r: 62, nev: 'β', szin: 'purple' }, { k: 'sz2', t: 'szog', c: C, a: D, b: B, r: 48, nev: 'α', szin: 'red', fill: 'piros' },
    { t: 'pont', p: A, nev: 'A', d: 'b' }, { t: 'pont', p: B, nev: 'B', d: 'j' }, { t: 'pont', p: C, nev: 'C', d: 'f' },
    f('mn', C, D, nev.m, nev.mt || 40, 'purple'), f('q', A, D, nev.q, -28, 'green'), f('p', D, B, nev.p, -28, 'amber'),
    f('b', A, C, nev.b, 34, 'green'), f('a', C, B, nev.a, 34, 'amber'), f('c', A, B, nev.c, -64, 'ink'),
    ...extra,
  ], lat));
}

function harom({ p, q, W = 1300, lat = ['t1'] }) {
  const c = p + q, m = Math.sqrt(p * q), a = Math.sqrt(c * p), b = Math.sqrt(c * q), g = 3.2;
  // [név, vízszintes befogó (α mellett), függőleges befogó (α-val szemben), feliratok: szemközti, melletti, átfogó]
  const T = [['ABC', b, a, 'a', 'b', 'c', 'kek', 'blue'], ['ACD', q, m, 'm', 'q', 'b', 'zold', 'green'], ['CBD', m, p, 'p', 'm', 'a', 'sarga', 'amber']];
  const L = []; let x = 0;
  T.forEach(([n, v, f, sz, me, at, fill, szin], i) => {
    const O = [x, 0], V = [x + v, 0], F = [x, f], k = `t${i + 1}`, kn = `n${i + 1}`;
    L.push({ k, t: 'sokszog', p: [O, V, F], fill, op: 0.5, szin }, { k, t: 'derek', c: O, a: V, b: F, m: 22 }, { k, t: 'szog', c: V, a: O, b: F, r: 58, nev: 'α', szin: 'red', fill: 'piros' },
      { k, t: 'szog', c: F, a: O, b: V, r: 34, nev: 'β', ld: 24, szin: 'purple' }, { k, t: 'tx', p: [x + v / 2, 0], s: `${n} háromszög`, d: [0, 74], m: 32, szin },
      { k: kn, ...cim(O, F, sz, 26, { m: 40 }) }, { k: kn, ...cim(O, V, me, -28, { m: 40 }) }, { k: kn, ...cim(F, V, at, 32, { m: 40 }) });
    x += v + g;
  });
  return K.rajz({ bb: [-1.2, x - g + 1, -2.6, a + 0.7], W }, lathato(L, lat));
}

function aAlak({ A, B, C, t, W = 560, nev = {}, lat = [], extra = [], pad = 0.1, csucs = ['A', 'B', 'C', 'D', 'E'] }) {
  const D = lin(A, B, t), E = lin(A, C, t), bc = tav(B, C), xs = [A[0], B[0], C[0]], ys = [A[1], B[1], C[1]];
  const f = (k, a, b, s, u, szin) => (s ? { k, ...cim(a, b, s, u, { szin }) } : null);
  return K.rajz({ bb: [Math.min(...xs) - pad * bc, Math.max(...xs) + pad * bc, Math.min(...ys) - 0.15 * bc, Math.max(...ys) + 0.13 * bc], W }, lathato([
    { t: 'sokszog', p: [A, B, C], fill: 'kek', op: 0.28, szin: 'blue' },
    { k: 'kis', t: 'sokszog', p: [A, D, E], fill: 'sarga', op: 0.8, szin: 'amber' },
    { k: 'de', t: 'szak', a: D, b: E, szin: 'red', w: 6 }, { k: 'de', t: 'pont', p: D, nev: csucs[3], d: 'fb' }, { k: 'de', t: 'pont', p: E, nev: csucs[4], d: 'fj' },
    { t: 'pont', p: A, nev: csucs[0], d: 'f' }, { t: 'pont', p: B, nev: csucs[1], d: 'lb' }, { t: 'pont', p: C, nev: csucs[2], d: 'lj' },
    f('ad', A, D, nev.ad, -36, 'purple'), f('db', D, B, nev.db, -36, 'purple'), f('ae', A, E, nev.ae, 36, 'green'), f('ec', E, C, nev.ec, 36, 'green'),
    f('den', D, E, nev.de, -26, 'red'), f('bc', B, C, nev.bc, -28, 'ink'), ...extra,
  ], lat));
}

function trapez({ a, c, m, x, W = 560, nev = {}, lat = [], E = false, extra = [], pad = 0.1, m0 = 38 }) {
  const A = [0, 0], B = [a, 0], D = [x, m], C = [x + c, m], M = metsz(A, C, B, D), Q = metsz(A, D, B, C), k = Math.abs(a - c) > 1e-9;
  const f = (kk, p, q, s, u, szin) => (s ? { k: kk, ...cim(p, q, s, u, { szin }) } : null);
  const xs = [0, a, x, x + c];
  return K.rajz({ bb: [Math.min(...xs) - pad * a, Math.max(...xs) + pad * a, -0.14 * a, (E && k ? Q[1] : m) + 0.13 * a], W }, lathato([
    { t: 'sokszog', p: [A, B, C, D], fill: 'szurke', op: 0.45, szin: 'blue' },
    { k: 't1', t: 'sokszog', p: [A, B, M], fill: 'sarga', op: 0.85, szin: 'amber' }, { k: 't2', t: 'sokszog', p: [C, D, M], fill: 'zold', op: 0.85, szin: 'green' },
    { k: 't3', t: 'sokszog', p: [B, C, M], fill: 'lila', op: 0.7, szin: 'purple' }, { k: 't3', t: 'sokszog', p: [A, M, D], fill: 'lila', op: 0.7, szin: 'purple' },
    { k: 'atl', t: 'szak', a: A, b: C, szin: 'red' }, { k: 'atl', t: 'szak', a: B, b: D, szin: 'red' },
    { k: 'mag', t: 'szak', a: [M[0], 0], b: [M[0], m], szin: 'purple', szagg: true }, { k: 'mag', t: 'derek', c: [M[0], 0], a: B, b: M, m: 20 },
    { k: 'mag', t: 'tx', p: [M[0], M[1] / 2], s: nev.m1 || '', d: [m0, 0], m: 32, szin: 'purple' }, { k: 'mag', t: 'tx', p: [M[0], (M[1] + m) / 2], s: nev.m2 || '', d: [m0, 0], m: 32, szin: 'purple' },
    ...(E ? [{ k: 'E', t: 'szak', a: D, b: Q, szin: 'szurke', szagg: true }, { k: 'E', t: 'szak', a: C, b: Q, szin: 'szurke', szagg: true }, { k: 'E', t: 'pont', p: Q, nev: 'E', d: 'j' }] : []),
    { t: 'pont', p: A, nev: 'A', d: 'lb', m: 34 }, { t: 'pont', p: B, nev: 'B', d: 'lj', m: 34 }, { t: 'pont', p: C, nev: 'C', d: E ? 'j' : 'fj', m: 34 }, { t: 'pont', p: D, nev: 'D', d: E ? 'b' : 'fb', m: 34 },
    { k: 'atl', t: 'pont', p: M, nev: 'M', d: 'b', m: 34, dd: 38 },
    f('ab', A, B, nev.ab, -26, 'ink'), f('cd', D, C, nev.cd, 26, 'ink'), ...extra,
  ], lat));
}

module.exports = { ...K, lin, metsz, talp, harmadik, cim, lathato, magassag, harom, aAlak, trapez };
