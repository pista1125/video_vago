// 14.2 Hasáb és henger – az altéma saját ábraelemei a közös ../ter.js fölé (elemlisták a T.ter / T.sik hívásokhoz).
//   egyben([svg, svg, …], 'le' | 'mellett', köz)   több kész ábra egyetlen svg-ben (a dián csak egy bal oldali ábra lehet); a kulcsok közösek
//   fekvo(kereszt[[x, z], …], hossz, nevek)        fekvő egyenes hasáb: a keresztmetszet elöl áll, a hossz hátrafelé megy → { P, lapok }
//   ferde(alap[[x, y], …], [vx, vy, vz], nevek)    ferde hasáb az eltolásvektorral → { P, lapok, betuk }
//   cso(R, r, m, o)                                cső / lyukas henger (a belső palást szaggatott)
//   ivelt({ sz, fal, L, yaw, tilt, k, fill })      téglatest + félhenger tető fekve (desszert, csarnok), takart élek szaggatva
//   ferdeHenger(r, m1, m2, o)                      ferdén levágott henger (a legrövidebb alkotó m1, a leghosszabb m2, +x felé magasodik)
//   retegek(a, b, c)                               egységkockákból álló rétegek, kulcsok: r1, r2, …
//   kv(yaw)                                        a henger két szélső (körvonal-)alkotójának iránya a nézetben: [cos, sin]
// A nézet alapértéke itt is yaw 24°, tilt 18° (mint a ter.js-ben); más yaw esetén ezeknek is add meg.
const A = require('../../../engine/abrak');
const T = require('../ter');
const RAD = Math.PI / 180;

function egyben(L, irany = 'le', koz = 16) {
  const M = L.map((s) => { const m = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/); return [+m[1], +m[2], s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')]; });
  const le = irany === 'le', W = le ? Math.max(...M.map((m) => m[0])) : M.reduce((s, m) => s + m[0] + koz, -koz), H = le ? M.reduce((s, m) => s + m[1] + koz, -koz) : Math.max(...M.map((m) => m[1]));
  let p = 0; const b = M.map(([w, h, s]) => { const x = le ? (W - w) / 2 : p, y = le ? p : (H - h) / 2; p += (le ? h : w) + koz; return `<g class="resz2" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${s}</g>`; }).join('');
  return A.svg(Math.round(W), Math.round(H), b);
}
function fekvo(k, L, nevek) {
  const n = k.length, N = nevek || 'ABCDEFGHIJKL'.slice(0, 2 * n).split(''), P = {}; k.forEach(([x, z], i) => { P[N[i]] = [x, 0, z]; P[N[i + n]] = [x, L, z]; });
  const a = N.slice(0, n), f = N.slice(n, 2 * n); return { P, lapok: [a, f, ...a.map((_, i) => [a[i], a[(i + 1) % n], f[(i + 1) % n], f[i]])] };
}
function ferde(alap, v, nevek) {
  const H = T.hasab(alap, v[2], nevek), n = alap.length, N = nevek || 'ABCDEFGHIJKLMNPQRSTUVWXYZ'.slice(0, 2 * n).split('');
  N.slice(n, 2 * n).forEach((k) => { const p = H.P[k]; H.P[k] = [p[0] + v[0], p[1] + v[1], p[2]]; });
  const b = T.hasab(alap, v[2], nevek).betuk; H.betuk = b.map((e, i) => (i < n ? e : { ...e, p: H.P[N[i]] })); return H;
}
const kv = (yaw = 24) => [Math.cos(yaw * RAD), Math.sin(yaw * RAD)];
function cso(R, r, m, o = {}) {
  const [c, s] = kv(o.yaw), k = o.k ? { k: o.k, r: o.r } : {}, sz = o.szin || 'blue';
  return [{ t: 'forgas', prof: [[R, 0], [R, m]], ...o }, { t: 'kor', ...k, c: [0, 0, 0], sug: r, szin: sz, szagg: true, w: 3 },
    ...[1, -1].map((i) => ({ t: 'szak', ...k, a: [i * r * c, i * r * s, 0], b: [i * r * c, i * r * s, m], szin: sz, szagg: true, w: 3 })),
    { t: 'kor', ...k, c: [0, 0, m], sug: r, szin: sz, fill: '#ffffff', op: 0.9 }];
}
// félhenger-tetős fekvő test: szélesség sz, függőleges fal fal, hossz L; az x tengely közepe a szimmetriasík
function ivelt({ sz, fal, L, yaw = 24, tilt = 18, k, r, fill = 'kek', szin = 'blue', op = 0.35, w = 5 }) {
  const R = sz / 2, K = k ? { k, r } : {}, ts = 180 - Math.atan(Math.sin(yaw * RAD) * Math.cos(tilt * RAD) / Math.sin(tilt * RAD)) / RAD;
  const p = (t, y) => [R * Math.cos(t * RAD), y, fal + R * Math.sin(t * RAD)], iv = (y, a, b) => Array.from({ length: 37 }, (_, i) => p(a + (b - a) * i / 36, y));
  const vonal = (pts, szagg) => pts.slice(1).map((q, i) => ({ t: 'szak', ...K, a: pts[i], b: q, szin, w: szagg ? 3.5 : w, szagg })).filter((_, i) => !szagg || i % 4 < 2).map((e) => (szagg ? { ...e, szagg: undefined } : e));
  const lap = (pts, o2 = {}) => ({ t: 'lap', ...K, p: pts, fill, op, szin: false, ...o2 }), sza = (a, b, szagg) => ({ t: 'szak', ...K, a, b, szin, w: szagg ? 3.5 : w, szagg });
  return [sza([-R, 0, 0], [-R, L, 0], true), sza([-R, L, 0], [R, L, 0], true), sza([-R, L, 0], [-R, L, fal], true), ...vonal(iv(L, ts, 180), true), sza([-R, 0, fal], [-R, L, fal], true),
    lap([[-R, 0, 0], [R, 0, 0], ...iv(0, 0, 180)]), lap([[R, 0, 0], [R, L, 0], [R, L, fal], [R, 0, fal]]), lap([...iv(0, 0, ts), ...iv(L, 0, ts).reverse()]),
    sza([-R, 0, 0], [R, 0, 0]), sza([-R, 0, 0], [-R, 0, fal]), sza([R, 0, 0], [R, 0, fal]), ...vonal(iv(0, 0, 180)), sza([R, 0, 0], [R, L, 0]), sza([R, L, 0], [R, L, fal]), sza([R, 0, fal], [R, L, fal]), ...vonal(iv(L, 0, ts)), sza(p(ts, 0), p(ts, L))];
}
function ferdeHenger(r, m1, m2, o = {}) {
  const y0 = o.yaw == null ? 24 : o.yaw, z = (x) => (m1 + m2) / 2 + (m2 - m1) / 2 * x / r, K = o.k ? { k: o.k, r: o.r } : {}, szin = o.szin || 'blue', fill = o.fill || 'kek', op = o.op == null ? 0.35 : o.op;
  const iv = (zf, a, b) => Array.from({ length: 37 }, (_, i) => { const t = (a + (b - a) * i / 36) * RAD, x = r * Math.cos(t); return [x, r * Math.sin(t), zf(x)]; });
  // fejjel: a másik, megfordított példány (a teteje vízszintes, az alja a ferde metszet)
  const also = o.fejjel ? z : () => 0, felso = o.fejjel ? () => m1 + m2 : z, E = iv(also, y0 - 180, y0), F = iv(felso, y0 - 180, y0), szak = (a, b) => ({ t: 'szak', ...K, a, b, szin });
  return [{ t: 'lap', ...K, p: [...E, ...F.slice().reverse()], fill, op, szin: false }, { t: 'lap', ...K, p: iv(felso, 0, 350), fill, op, szin, w: 5 },
    ...(o.fejjel ? [] : iv(also, y0, y0 + 180).map((q, i, L) => (i % 4 < 2 && i < 36 ? { ...szak(q, L[i + 1]), w: 3.5 } : null))), ...E.slice(1).map((q, i) => szak(E[i], q)), szak(E[0], F[0]), szak(E[36], F[36])];
}
function retegek(a, b, c, fill = ['#cfdcff', '#e6dcff', '#cdeedd', '#ffe9ae']) {
  const L = []; for (let i = 0; i < c; i++) { const H = T.teglatest(a, b, 1), Q = Object.fromEntries(Object.entries(H.P).map(([k, p]) => [k, [p[0], p[1], p[2] + i]])), K = { k: 'r' + (i + 1), r: i > 0 }, v = (p, q) => ({ t: 'szak', ...K, a: p, b: q, szin: '#8ea3d8', w: 2.5 });
    L.push({ t: 'test', ...K, P: Q, lapok: H.lapok, fill: fill[i % fill.length], op: 1, w: 4, atlatszo: false });
    for (let x = 1; x < a; x++) L.push(v([x, 0, i], [x, 0, i + 1]), v([x, 0, i + 1], [x, b, i + 1]));
    for (let y = 1; y < b; y++) L.push(v([a, y, i], [a, y, i + 1]), v([0, y, i + 1], [a, y, i + 1])); }
  return L;
}
module.exports = { egyben, fekvo, ferde, cso, ivelt, ferdeHenger, retegek, kv };
