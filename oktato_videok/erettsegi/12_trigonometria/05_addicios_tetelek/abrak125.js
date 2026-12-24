// 12.5 Addíciós tételek (csak emelt) – saját ábrák a két videóhoz (az engine-t nem módosítja, kész svg-t ad az `abra` elemhez).
//   const D = require('../abrak125');
// Az egységkörök a 12.2 abrak122.js `ek` rajzolójából, a síkidomok a 11.4 abrak114.js `rajz` függvényéből valók.
//
// par(al, be)      a cos(α − β) levezetése: P (al fok) és Q (be fok) az egységkörön, majd az OPQ háromszög −β-val elfordul.
//                  -> { svg, keys }; kulcsok: hur (a PQ húr), sz (az α és β ív), n1 (P, Q nevek), keys (a forgás kockái), n2 (P′, Q′, α − β)
// pigraf(o)        függvénygrafikon π-s tengelyosztással, 640 × 470: { from, to, lo, hi, oszt: [[érték, 'π/2', dx, dy], …] (dx, dy: a felirat px-eltolása), osztY: [1, 2],
//                  gorbek: [{ k, f, szin, w, nev, nx, ny }] (a név az (nx; ny) helyen), vonal: [{ k, y, nev, szin }] (szaggatott vízszintes),
//                  pont: [{ k, x, y, nev, szin, d }] (kiemelt pont, szaggatott vetítés a tengelyre, felirat d px-eltolással) }; minden rejtett, a tengely látszik
// oszlop()         sin 30° + sin 60° és sin 90° oszlopai; kulcsok: a, b, c, v
// szelt(f)         egyenlő szárú háromszög 1 egységnyi szárakkal, 2α szárszöggel: a sin 2α = 2 sin α cos α bizonyítása; kulcsok: m, b, k
// seged()          derékszögű háromszög a és b befogóval: a segédszög
// haromszog()      tg α = 2, tg β = 3 hegyesszögű háromszög;  kulcsok: m, a, b, g
// felkor(f)        félkör: középponti szög 2x, kerületi szög x; kulcsok: k, t, x, x2, n
// torony()         80 m, 30 m, 40 m: a torony két helyről;  kulcsok: b, h, g
// negyzetek()      három egybevágó négyzet, három átló (házi kihívás)
const A = require('../../../engine/abrak');
const V = require('../02_egysegkor/abrak122');
const K = require('../../11_sikgeometria/04_kor/abrak114');
const RAD = Math.PI / 180, PI = Math.PI, TON = A.TON, INK = A.INK, SZURKE = '#8a94ad';
const n1 = (v) => Math.round(v * 10) / 10;
const SZ = (s) => TON[s] || (s === 'ink' ? INK : s === 'szurke' ? SZURKE : s);

function par(al = 100, be = 35) {
  const g = V.ek({ W: 620, H: 480, R: 180, cx: 270 }), { cx, cy, R, K: P } = g, n = 10, keys = [];
  const iv = (f1, f2, r) => { const p = P(f1, r / R), q = P(f2, r / R); return `M${n1(p[0])} ${n1(p[1])}A${r} ${r} 0 0 0 ${n1(q[0])} ${n1(q[1])}`; };
  const v = (a, b, c, w) => V.vonal(a, b, c, w), O = [cx, cy];
  const kep = (d, szog) => { const p = P(al - d), q = P(be - d);
    return V.CSEND + `<circle cx="${cx}" cy="${cy}" r="${R + 15}" fill="#ffffff"/>` + v([cx - R - 15, cy], [cx + R + 15, cy], SZURKE, 3) + v([cx, cy + R + 15], [cx, cy - R - 15], SZURKE, 3)
      + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${A.VON}" stroke-width="5"/>`
      + `<path d="M${cx} ${cy}L${n1(p[0])} ${n1(p[1])}L${n1(q[0])} ${n1(q[1])}Z" fill="#ffdf80" fill-opacity="0.4"/>`
      + (szog ? `<path d="${iv(be - d, al - d, 52)}" fill="none" stroke="${TON.amber}" stroke-width="5"/>` : '')
      + v(O, p, TON.blue, 7) + v(O, q, TON.green, 7) + (szog ? v(p, q, TON.red, 8) : '')
      + `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="11" fill="${TON.blue}"/><circle cx="${n1(q[0])}" cy="${n1(q[1])}" r="11" fill="${TON.green}"/>`; };
  let h = A.resz('alap', kep(0, false));
  h += A.resz('sz', `<path d="${iv(0, al, 50)}" fill="none" stroke="${TON.blue}" stroke-width="5"/><path d="${iv(0, be, 92)}" fill="none" stroke="${TON.green}" stroke-width="5"/>`)
    + g.tx('sz', 0.36 * Math.cos(70 * RAD), 0.36 * Math.sin(70 * RAD), 'α', { szin: 'blue', lathato: true }) + g.tx('sz', 0.63 * Math.cos(16 * RAD), 0.63 * Math.sin(16 * RAD), 'β', { szin: 'green', lathato: true });
  h += g.szak('hur', [Math.cos(al * RAD), Math.sin(al * RAD)], [Math.cos(be * RAD), Math.sin(be * RAD)], { szin: 'red', w: 8 });
  for (let i = 1; i <= n; i++) { h += A.resz('f' + i, kep(be * i / n, true), true); keys.push('f' + i); }
  const nev = (k, f, s, c, lathato, dx = 0, dy = 0) => g.tx(k, 1.15 * Math.cos(f * RAD), 1.15 * Math.sin(f * RAD), s, { szin: c, m: 38, lathato, d: [dx, dy] });
  h += nev('n1', al, 'P', 'blue', true) + nev('n1', be, 'Q', 'green', true);
  const m = (al - be) / 2 * RAD;
  h += nev('n2', al - be, 'P′', 'blue', false) + nev('n2', 0, 'Q′(1; 0)', 'green', false, 26, -26) + g.tx('n2', 0.47 * Math.cos(m), 0.47 * Math.sin(m), 'α − β', { szin: 'amber', m: 32, d: [8, 0] });
  return { svg: g.svg([h], { egy: false, xy: false }), keys };
}

const PIK = [[PI / 2, 'π/2'], [PI, 'π'], [3 * PI / 2, '3π/2'], [2 * PI, '2π']];
function pigraf(o) {
  const W = o.W || 640, H = o.H || 470, L = 48, Rr = 34, T = 34, B = 24, from = o.from || 0, to = o.to || 2 * PI, lo = o.lo, hi = o.hi;
  const X = (x) => n1(L + (x - from) / (to - from) * (W - L - Rr)), Y = (y) => n1(T + (hi - y) / (hi - lo) * (H - T - B)), y0 = Y(0);
  let h = V.kartya(W, H) + V.vonal([L - 20, y0], [W - 12, y0], SZURKE, 4) + V.vonal([L, H - 14], [L, 14], SZURKE, 4)
    + `<path d="M${W - 26} ${y0 - 9}L${W - 12} ${y0}L${W - 26} ${y0 + 9}M${L - 9} 28L${L} 14L${L + 9} 28" fill="none" stroke="${SZURKE}" stroke-width="4"/>`;
  (o.oszt || PIK).forEach(([x, s, dx = 0, dy = 28]) => { h += V.vonal([X(x), y0 - 8], [X(x), y0 + 8], SZURKE, 4) + A.tx(X(x) + dx, y0 + dy, s, 28, { c: '#5a6478', halo: false }); });
  (o.osztY || [1, -1]).forEach((y) => { h += V.vonal([L - 8, Y(y)], [L + 8, Y(y)], SZURKE, 4) + A.tx(L - 13, Y(y), String(y).replace('-', '−'), 28, { a: 'end', c: '#5a6478' }); });
  (o.vonal || []).forEach((v) => { h += A.resz(v.k, V.vonal([L, Y(v.y)], [W - 24, Y(v.y)], SZ(v.szin || 'amber'), 4, '12 9') + A.tx(v.nx ? X(v.nx) : W - 26, Y(v.y) + (v.dy || -22), v.nev, 32, { a: v.nx ? 'middle' : 'end', c: SZ(v.szin || 'amber') }), true); });
  (o.gorbek || []).forEach((q) => { let d = ''; for (let i = 0; i <= 120; i++) { const x = from + (to - from) * i / 120; d += (i ? 'L' : 'M') + X(x) + ' ' + Y(q.f(x)); }
    h += A.resz(q.k, A.huz(d, SZ(q.szin || 'blue'), q.w || 6) + (q.nev ? A.tx(X(q.nx), Y(q.ny), q.nev, 34, { c: SZ(q.szin || 'blue') }) : ''), !q.latszik); });
  (o.pont || []).forEach((p) => { const c = SZ(p.szin || 'green'), d = p.d || [0, -28];
    h += A.resz(p.k, (Math.abs(p.y) > 0.01 && p.vet !== false ? V.vonal([X(p.x), Y(p.y)], [X(p.x), y0], c, 3, '8 7') : '') + `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="11" fill="${c}"/>`
      + (p.nev ? A.tx(X(p.x) + d[0], Y(p.y) + d[1], p.nev, 30, { c }) : ''), true); });
  return A.svg(W, H, h, W);
}

const lap = (W, H) => ({ t: 'html', s: V.kartya(W, H) });
function oszlop() {
  const s6 = Math.sin(60 * RAD), W = 560, bb = [-0.35, 3.15, -0.28, 1.62], H = Math.round((bb[3] - bb[2]) * W / (bb[1] - bb[0]));
  const o = (k, x, a, b, f, sz, s, m = (a + b) / 2) => [{ t: 'sokszog', k, r: true, p: [[x, a], [x + 0.7, a], [x + 0.7, b], [x, b]], fill: f, szin: sz, op: 0.8 }, { t: 'tx', k, r: true, p: [x + 0.35, m], s, m: 34, halo: false }];
  return K.rajz({ bb, W }, [lap(W, H), { t: 'szak', a: [-0.2, 0], b: [3, 0], szin: 'szurke', w: 5 }, ...o('a', 0.25, 0, 0.5, 'kek', 'blue', 'sin 30°'), ...o('b', 0.25, 0.5, 0.5 + s6, 'lila', 'purple', 'sin 60°', 0.78),
    ...o('c', 1.75, 0, 1, 'zold', 'green', 'sin 90°'), { t: 'szak', k: 'v', r: true, a: [-0.1, 1], b: [2.95, 1], szagg: true, szin: 'red', w: 5 }, { t: 'tx', k: 'v', r: true, p: [2.8, 1], s: '1', d: [0, -26], szin: 'red', m: 38 },
    { t: 'tx', k: 'b2', r: true, p: [0.6, 0], s: '≈ 1,37', d: [0, 24], szin: 'purple', m: 34, halo: false }, { t: 'tx', k: 'c', r: true, p: [2.1, 0], s: '= 1', d: [0, 24], szin: 'green', m: 34, halo: false }]);
}
function szelt(f = 34) {
  const s = Math.sin(f * RAD), c = Math.cos(f * RAD), W = 560, bb = [-0.75, 0.75, -0.16, 1.02], H = Math.round((bb[3] - bb[2]) * W / 1.5);
  const P = { O: [0, c], A: [-s, 0], B: [s, 0], F: [0, 0] };
  return K.rajz({ bb, W, P }, [lap(W, H), { t: 'sokszog', p: ['O', 'A', 'B'], fill: 'sarga', op: 0.35, szin: false }, { t: 'szak', a: 'O', b: 'A', szin: 'ink', w: 7 }, { t: 'szak', a: 'O', b: 'B', szin: 'ink', w: 7 }, { t: 'szak', a: 'A', b: 'B', szin: 'ink', w: 7 },
    { t: 'tx', p: [-s / 2, c / 2], s: '1', d: [-26, -10], m: 42, halo: false }, { t: 'tx', p: [s / 2, c / 2], s: '1', d: [26, -10], m: 42, halo: false },
    { t: 'szog', c: 'O', a: 'A', b: 'B', nev: '', szin: 'amber' }, { t: 'tx', k: 'sz2', p: 'O', s: '2α', d: [0, 82], szin: 'amber', m: 38, halo: false },
    { t: 'szak', k: 'm', r: true, a: 'O', b: 'F', szagg: true, szin: 'blue', w: 7 }, { t: 'derek', k: 'm', r: true, c: 'F', a: 'B', b: 'O' }, { t: 'tx', k: 'm', r: true, p: [0, c * 0.38], s: 'cos α', d: [-12, 0], a: 'end', szin: 'blue', m: 36, halo: false },
    { t: 'tx', k: 'm', r: true, p: 'O', s: 'α', d: [22, 82], szin: 'amber', m: 36, halo: false }, { t: 'tx', k: 'm', r: true, p: 'O', s: 'α', d: [-22, 82], szin: 'amber', m: 36, halo: false },
    { t: 'szak', k: 'b', r: true, a: 'A', b: 'F', szin: 'red', w: 9 }, { t: 'szak', k: 'b', r: true, a: 'F', b: 'B', szin: 'red', w: 9 }, { t: 'tx', k: 'b', r: true, p: [-s / 2, 0], s: 'sin α', d: [0, 30], szin: 'red', m: 36, halo: false }, { t: 'tx', k: 'b', r: true, p: [s / 2, 0], s: 'sin α', d: [0, 30], szin: 'red', m: 36, halo: false }]);
}
function seged() {
  const W = 520, bb = [-0.6, 3.9, -0.7, 4.5], H = Math.round(5.2 * W / 4.5 * 0.8), w = W * 0.8, P = { O: [0, 0], A: [3, 0], B: [3, 4] };
  return K.rajz({ bb, W: w, P }, [lap(w, H), { t: 'sokszog', p: ['O', 'A', 'B'], fill: 'sarga', op: 0.3, szin: 'ink', w: 5 }, { t: 'szak', a: 'O', b: 'A', szin: 'blue', w: 8 }, { t: 'szak', a: 'A', b: 'B', szin: 'red', w: 8 }, { t: 'szak', a: 'O', b: 'B', szin: 'purple', w: 8 },
    { t: 'derek', c: 'A', a: 'O', b: 'B' }, { t: 'szog', c: 'O', a: 'A', b: 'B', nev: 'φ', szin: 'amber', m: 38 }, { t: 'tx', p: [1.5, 0], s: 'a', d: [0, 30], szin: 'blue', m: 42, halo: false }, { t: 'tx', p: [3, 2], s: 'b', d: [28, 0], szin: 'red', m: 42, halo: false },
    { t: 'tx', p: [1.5, 2], s: 'R', d: [-26, -16], szin: 'purple', m: 42, halo: false }]);
}
function haromszog() {
  const W = 440, bb = [-0.9, 5.9, -0.9, 6.9], H = Math.round(7.8 * W / 6.8), P = { A: [0, 0], B: [5, 0], C: [3, 6], T: [3, 0] };
  return K.rajz({ bb, W, P }, [lap(W, H), { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'sarga', op: 0.3, szin: 'ink', w: 6 },
    { t: 'szak', k: 'm', r: true, a: 'C', b: 'T', szagg: true, szin: 'blue' }, { t: 'derek', k: 'm', r: true, c: 'T', a: 'B', b: 'C', m: 20 }, { t: 'tx', k: 'm', r: true, p: [3, 2.6], s: 'm', d: [-20, 0], szin: 'blue', m: 36, halo: false },
    { t: 'tx', k: 'm', r: true, p: [1.5, 0], s: 'm/2', d: [0, 28], szin: 'blue', m: 32, halo: false }, { t: 'tx', k: 'm', r: true, p: [4, 0], s: 'm/3', d: [0, 28], szin: 'blue', m: 32, halo: false },
    { t: 'szog', k: 'a', c: 'A', a: 'B', b: 'C', nev: 'α', szin: 'green', m: 38 }, { t: 'szog', k: 'b', c: 'B', a: 'A', b: 'C', nev: 'β', szin: 'purple', m: 38, ld: 22 }, { t: 'szog', k: 'g', c: 'C', a: 'A', b: 'B', nev: 'γ', szin: 'red', m: 38 },
    { t: 'tx', p: 'A', s: 'A', d: [-24, 16], m: 38, halo: false }, { t: 'tx', p: 'B', s: 'B', d: [24, 16], m: 38, halo: false }, { t: 'tx', p: 'C', s: 'C', d: [0, -28], m: 38, halo: false }]);
}
function felkor(f = 56) {
  const c = Math.cos(f * RAD), s = Math.sin(f * RAD), W = 620, bb = [-1.22, 1.22, -0.3, 1.2], H = Math.round(1.5 * W / 2.44), P = { A: [-1, 0], B: [1, 0], O: [0, 0], P: [c, s], T: [c, 0] };
  return K.rajz({ bb, W, P }, [lap(W, H), { t: 'szak', a: 'A', b: 'B', szin: 'ink', w: 6 }, { t: 'iv', c: 'O', r: 1, t1: 0, t2: 180, szin: 'szurke', w: 5 }, { t: 'szak', a: 'O', b: 'P', szin: 'ink', w: 6 }, { t: 'szog', c: 'O', a: 'B', b: 'P', nev: '2x', szin: 'amber', m: 36, ld: 26 },
    { t: 'tx', p: [c / 2, s / 2], s: '1', d: [-18, -14], m: 36, halo: false },
    { t: 'szak', k: 'k', r: true, a: 'A', b: 'P', szin: 'purple', w: 6 }, { t: 'szak', k: 'k', r: true, a: 'P', b: 'B', szin: 'purple', w: 6 }, { t: 'derek', k: 'k', r: true, c: 'P', a: 'A', b: 'B', m: 22 },
    { t: 'szog', k: 'x', r: 60, c: 'A', a: 'B', b: 'P', nev: 'x', szin: 'green', m: 36, ld: 24 },
    { t: 'szak', k: 't', r: true, a: 'P', b: 'T', szin: 'red', w: 8 }, { t: 'derek', k: 't', r: true, c: 'T', a: 'O', b: 'P', m: 20 }, { t: 'tx', k: 't', r: true, p: [c, s * 0.31], s: 'sin 2x', d: [-10, 0], a: 'end', szin: 'red', m: 32, halo: false },
    { t: 'szak', k: 'n', r: true, a: 'T', b: 'B', szin: 'blue', w: 9 }, { t: 'tx', k: 'n', r: true, p: [(1 + c) / 2, 0], s: '1 − cos 2x', d: [0, 32], szin: 'blue', m: 32, halo: false },
    { t: 'szog', k: 'x2', r: 60, c: 'P', a: 'T', b: 'B', nev: 'x', szin: 'green', m: 36, ld: 24 },
    { t: 'tx', p: 'A', s: 'A', d: [-22, 18], m: 34, halo: false }, { t: 'tx', p: 'B', s: 'B', d: [26, -8], m: 34, halo: false }, { t: 'tx', p: 'O', s: 'O', d: [0, 28], m: 34, halo: false }, { t: 'tx', p: 'P', s: 'P', d: [20, -24], m: 34, halo: false }]);
}
function torony() {
  const W = 640, bb = [-6, 96, -15, 48], H = Math.round(63 * W / 102), P = { A: [0, 0], B: [50, 0], T: [80, 0], C: [80, 40] };
  return K.rajz({ bb, W, P }, [lap(W, H), { t: 'sokszog', p: [[80, 0], [88, 0], [88, 40], [80, 40]], fill: 'szurke', szin: 'ink', op: 0.9 }, { t: 'szak', a: [-4, 0], b: [94, 0], szin: 'ink', w: 5 }, { t: 'szak', a: 'A', b: 'C', szin: 'blue', w: 6 },
    { t: 'szog', c: 'A', a: 'T', b: 'C', nev: 'α', szin: 'blue', m: 38 }, { t: 'szak', k: 'b', r: true, a: 'B', b: 'C', szin: 'purple', w: 6 }, { t: 'szog', k: 'b', r: 50, c: 'B', a: 'T', b: 'C', nev: '2α', szin: 'purple', m: 36 },
    { t: 'tx', p: 'A', s: 'A', d: [-6, 26], m: 34, halo: false }, { t: 'tx', p: 'B', s: 'B', d: [0, 26], m: 34, halo: false }, { t: 'tx', p: [25, 0], s: '50 m', d: [0, 26], m: 34, szin: 'ink', halo: false }, { t: 'tx', p: [67, 0], s: '30 m', d: [0, 26], m: 34, szin: 'ink', halo: false },
    { t: 'tx', k: 'h', p: [84, 20], s: 'h', m: 42, szin: 'red', halo: false }, { t: 'tx', k: 'g', r: true, p: 'C', s: 'α', d: [-64, 55], m: 30, szin: 'green', halo: false }, { t: 'tx', k: 'g', r: true, p: [65, 20], s: '50 m', d: [-46, -2], m: 36, szin: 'green', halo: false }]);
}
function negyzetek() {
  const W = 600, bb = [-0.2, 3.2, -0.3, 1.2], H = Math.round(1.5 * W / 3.4), sq = (i) => ({ t: 'sokszog', p: [[i, 0], [i + 1, 0], [i + 1, 1], [i, 1]], fill: 'feher', szin: 'ink', w: 5 });
  return K.rajz({ bb, W }, [lap(W, H), sq(0), sq(1), sq(2), ...[['blue', 'α'], ['green', 'β'], ['red', 'γ']].flatMap(([szin, nev], i) => [{ t: 'szak', a: [i, 0], b: [3, 1], szin, w: 6 }, { t: 'szog', c: [i, 0], a: [3, 0], b: [3, 1], nev, szin, r: 62, ld: [34, 26, 20][i], m: 36 }])]);
}
module.exports = { par, pigraf, oszlop, szelt, seged, haromszog, felkor, torony, negyzetek };
