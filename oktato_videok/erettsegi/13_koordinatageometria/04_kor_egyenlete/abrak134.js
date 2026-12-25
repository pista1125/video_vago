// 13.4 A kör egyenlete, kör és egyenes – saját segédek a négy videóhoz (a közös koordgeo.js és a 11.4 abrak114.js fölött; egyiket sem módosítja).
// Rejtett kör: a rajz() „r” mezője egyszerre a sugár és a rejtettség jele, ezért egy k kulcsos kör, körív, körcikk MINDIG rejtve indul, a kulcs nélküli mindig látszik.
//   Ezt itt névvel is jelöljük, hogy ne lehessen eltéveszteni:
//   kor(c, r, { szin, w, fill, szagg })            látható kör
//   korR(k, c, r, { … })                           rejtett kör (a cs(id, { mutat: [k] }) hozza elő)
//   sugar(a, b, nev, { k, szin, masik, nd, m })    szakasz felirattal a felezőpontja mellett (alap: a bal oldalán; masik: true → jobb oldal); k → rejtett
//   erinto(c, p, { k, nev, nx | ny, nd, szin })    a c közepű kör p pontjában húzott érintő (egyenes) és a derékszög jele
//   pont(p, nev, d, { k, szin, … })                koordinátás pont, k → rejtett;   pontN(…): csak a név, koordináták nélkül
//   uton(a, b, { k, szin, w })                     vastag szakasz (a tengely vagy egy egyenes kiemelt darabja)
// Szöveg a diákra (a képlet sehol nem törik):
//   KE(4, −3, 16) = (x − 4)² + (y + 3)² = 16;   KE(u, v) = csak a bal oldal;   E('3x + 4y = 19') = nem törő szóközökkel;   kk, pt: mint az abrak131.js-ben
const G = require('../koordgeo');
const { kk, pt, AV, V, NB } = require('../01_vektorok/abrak131');

const E = (s) => s.replace(/ /g, NB);
const N = (x) => `${x}<sup>2</sup>`;
const tag = (b, u) => (u === 0 ? N(b) : N(typeof u === 'number' ? `(${b} ${u > 0 ? '−' : '+'} ${G.koz(Math.abs(u))})` : `(${b} − ${u})`));
const KE = (u, v, j) => E(`${tag('x', u)} + ${tag('y', v)}${j == null ? '' : ` = ${typeof j === 'number' ? G.koz(j) : j}`}`);

const kor = (c, r, o = {}) => ({ szin: 'purple', w: 6, ...o, t: 'kor', c, r });
const korR = (k, c, r, o = {}) => ({ szin: 'purple', w: 6, ...o, t: 'kor', k, c, r });
const rej = (k) => (k ? { k, r: true } : {});
const pont = (p, nev, d, { k, ...o } = {}) => ({ t: 'pont', ...rej(k), p, nev, koord: true, d, ...o });
const pontN = (p, nev, d, { k, ...o } = {}) => ({ t: 'pont', ...rej(k), p, nev, d, ...o });
const uton = (a, b, { k, ...o } = {}) => ({ t: 'szak', ...rej(k), a, b, szin: 'green', w: 11, ...o });
function sugar(a, b, nev, { k, masik, nd, m, ...o } = {}) {
  const l = G.tav(a, b), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], fs = m || 36, fel = String(nev || '').length * fs * 0.2;
  const d = (masik ? -1 : 1) * (14 + Math.abs(n[0]) * fel + Math.abs(n[1]) * 14), szin = o.szin || 'amber';
  return [{ t: 'szak', ...rej(k), a, b, w: 6, ...o, szin },
    ...(nev ? [{ t: 'tx', ...rej(k), p: G.kozep(a, b), s: nev, m: fs, szin, d: [n[0] * d + (nd || [0, 0])[0], -n[1] * d + (nd || [0, 0])[1]] }] : [])];
}
function erinto(c, p, { k, m, ...o } = {}) {
  const n = [p[0] - c[0], p[1] - c[1]];
  return [{ t: 'egyenes', ...rej(k), szin: 'red', ...o, n: [n[0], n[1], n[0] * p[0] + n[1] * p[1]] },
    { t: 'derek', ...rej(k), c: p, a: c, b: [p[0] - n[1], p[1] + n[0]], m: m || 24 }];
}
// az elemlistában a sugar() és az erinto() tömböt ad: itt simítjuk ki
const koord = (o, L) => G.koord(o, L.flat());

module.exports = { koord, GR: G.GR, kor, korR, pont, pontN, uton, sugar, erinto, KE, E, N, kk, pt, AV, V, NB, metsz: G.metsz, kozep: G.kozep, tav: G.tav };
