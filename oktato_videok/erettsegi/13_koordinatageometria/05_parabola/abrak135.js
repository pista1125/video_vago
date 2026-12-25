// 13.5 A parabola – saját segédek a két emelt videóhoz (a közös koordgeo.js és a 11.4 abrak114.js fölött; egyiket sem módosítja).
//   parab(u, v, p2, o)            parabola: (x − u)² = p2 · (y − v), azaz y = (x − u)²/p2 + v; p2 = 2p (felfelé) vagy −2p (lefelé); o: { k, szin, w, tol, ig, szagg }
//   vez(y0, { k, nx, nev, nd })   vízszintes vezéregyenes (piros), alapfelirat: 'd'
//   tengely(u, y1, y2, { k })     szaggatott szimmetriatengely
//   pont(p, nev, d, { k, … })     koordinátás pont;   pontN(…): csak a név;   k → rejtett
//   tav(a, b, nev, { k, szin, masik, nd })   szakasz felirattal a felezőpontja mellett (alap: a bal oldalán; masik: true → jobb oldalon)
//   korL(c, r, o) látható kör;  korR(k, c, r, o) rejtett kör (a rajz() „r” mezője a sugár és a rejtettség jele is, ezért a kulcsos kör mindig rejtve indul)
//   szogR(k, c, a, b, o)          rejtett szögív (r: px-ben a sugár)
//   hajtas(W)                     a feladatvideó fejtörője: papírlap, F pont és a hajtásvonalak (kulcsok: q = egy hajtás, p = a P pont és a két távolság, h1, h2 = hajtásvonalak, g = a parabola)
// Szöveg a diákra (a képlet nem törik): E('x² = 8y') nem törő szóközökkel;  N('x') = x négyzet;  PE(u, v, p2) = (x − u)² = p2(y − v);  kk, pt: mint az abrak131.js-ben
const A = require('../../../engine/abrak');
const G = require('../koordgeo');
const { sik, kk, pt, AV, V, NB } = require('../01_vektorok/abrak131');

const E = (s) => s.replace(/ (?![^<>]*>)/g, NB);   // a címkéken (pl. a tort() span-jein) belüli szóköz marad
const N = (x) => `${x}<sup>2</sup>`;
const elt = (b, u) => (u === 0 ? b : `(${b} ${u > 0 ? '−' : '+'} ${G.koz(Math.abs(u))})`);
const PE = (u, v, p2) => E(`${N(elt('x', u))} = ${G.koz(p2)}${elt('y', v)}`);

const rej = (k) => (k ? { k, r: true } : {});
const parab = (u, v, p2, { k, ...o } = {}) => ({ szin: 'purple', w: 6, ...o, t: 'gorbe', ...rej(k), f: (x) => (x - u) ** 2 / p2 + v });
const vez = (y0, { k, ...o } = {}) => ({ szin: 'red', nev: 'd', ...o, t: 'egyenes', ...rej(k), m: 0, b0: y0 });
const tengely = (u, y1, y2, { k, ...o } = {}) => ({ szin: 'szurke', w: 4, szagg: '12 9', ...o, t: 'szak', ...rej(k), a: [u, y1], b: [u, y2] });
const pont = (p, nev, d, { k, ...o } = {}) => ({ t: 'pont', ...rej(k), p, nev, koord: true, d, ...o });
const pontN = (p, nev, d, { k, ...o } = {}) => ({ t: 'pont', ...rej(k), p, nev, d, ...o });
function tav(a, b, nev, { k, masik, nd, m, ...o } = {}) {
  const l = G.tav(a, b), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], fs = m || 36, fel = String(nev || '').length * fs * 0.2;
  const d = (masik ? -1 : 1) * (14 + Math.abs(n[0]) * fel + Math.abs(n[1]) * 14), szin = o.szin || 'green';
  return [{ t: 'szak', ...rej(k), a, b, w: 7, ...o, szin },
    ...(nev ? [{ t: 'tx', ...rej(k), p: G.kozep(a, b), s: nev, m: fs, szin, d: [n[0] * d + (nd || [0, 0])[0], -n[1] * d + (nd || [0, 0])[1]] }] : [])];
}
const korL = (c, r, o = {}) => ({ szin: 'blue', w: 6, ...o, t: 'kor', c, r });
const korR = (k, c, r, o = {}) => ({ szin: 'blue', w: 6, ...o, t: 'kor', k, c, r });
const szogR = (k, c, a, b, o = {}) => ({ szin: 'amber', r: 60, ...o, t: 'szog', k, c, a, b });
const koord = (o, L) => G.koord(o, L.flat());

// papírlap: alsó széle az y = 0, F(0; 3); az alsó szél Q(q; 0) pontját F-re hajtva a hajtásvonal az FQ felezőmerőlegese: y = 1,5 + q/3 · (x − q/2)
function hajtas(W) {
  const X = [-6, 6], Y = [0, 8], bb = { x: [-6.7, 6.7], y: [-1.1, 8.5] }, s = W / (bb.x[1] - bb.x[0]);
  const vonal = (q) => {
    const m = q / 3, f = (x) => 1.5 + m * (x - q / 2), M = [];
    X.forEach((x) => { if (f(x) >= Y[0] - 1e-9 && f(x) <= Y[1] + 1e-9) M.push([x, f(x)]); });
    if (m) Y.forEach((y) => { const x = q / 2 + (y - 1.5) / m; if (x > X[0] && x < X[1]) M.push([x, y]); });
    return M;
  };
  const h = (k, q, o = {}) => { const [a, b] = vonal(q); return { t: 'szak', k, r: true, a, b, szin: '#7fa0f5', w: 3, ...o }; };
  const g = (x) => x * x / 6 + 1.5;
  let d = ''; for (let i = 0; i <= 120; i++) { const x = -6 + i / 10; d += `${i ? 'L' : 'M'}${((x - bb.x[0]) * s).toFixed(1)} ${((bb.y[1] - g(x)) * s).toFixed(1)}`; }
  const q = 4, P = [q, g(q)];
  return sik({ ...bb, W }, [
    { t: 'sokszog', p: [[-6, 0], [6, 0], [6, 8], [-6, 8]], fill: '#fffbe9', op: 1, szin: 'szurke' },
    ...[-5, -3, -1, 1, 3, 5].map((v) => h('h1', v)), ...[-6, -4, -2, 0, 2, 6].map((v) => h('h2', v)),
    { t: 'html', k: 'g', r: true, s: A.huz(d, A.TON.purple, 8) },
    { t: 'szak', k: 'q', r: true, a: [0, 3], b: [q, 0], szin: 'szurke', w: 4, szagg: '10 8' }, h('q', q, { szin: 'blue', w: 6 }),
    { t: 'szak', k: 'p', r: true, a: P, b: [q, 0], szin: 'amber', w: 6 }, { t: 'szak', k: 'p', r: true, a: P, b: [0, 3], szin: 'green', w: 6 }, { t: 'pont', k: 'p', r: true, p: P, nev: 'P', d: 'fb' },
    { t: 'pont', p: [0, 3], nev: 'F', d: 'f', szin: 'red' }, { t: 'pont', k: 'q', r: true, p: [q, 0], nev: 'Q', d: 'l' }]);
}

module.exports = { koord, sik, GR: G.GR, parab, vez, tengely, pont, pontN, tav, korL, korR, szogR, hajtas, E, N, PE, kk, pt, AV, V, NB };
