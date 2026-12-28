// 13.3 Az egyenes egyenlete – közös segédek a négy videóhoz (a közös koordgeo.js és a 13.1 abrak131.js fölött; egyiket sem módosítja).
//   MIKELL('P(2; 1)', 'n(1; 3)')          a témakör visszatérő kártyája: „mi kell az egyeneshez?” – egy pont + egy irány
//   egy([A, B, C])                        az Ax + By = C egyenlet szövege magyar jelöléssel (1-es együttható nélkül, valódi mínuszjellel)
//   nv(a, v, o)                           normálvektor-nyíl az a pontból (zöld), felirattal;  iv(a, v, o): irányvektor-nyíl (piros)
//   alap: AV, V, kk, pt, NB az abrak131.js-ből;  telj, N, S (alsó index), ELL, KARTYA: a content.js-ek rövid írásmódja
const { sor, kiemelt, feladat, SZUNET } = require('../../../engine/elemek');
const G = require('../koordgeo');
const { AV, V, kk, pt, NB } = require('../01_vektorok/abrak131');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const S = (x, i) => `${x}<sub>${i}</sub>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const MIKELL = (pont, irany, tone = 'amber') => kiemelt(tone, 'Mi kell az egyeneshez?', `egy pont: ${pont}   +   egy irány: ${irany}`);
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const egy = ([a, b, c]) => {
  const t = (k, x) => (k === 1 ? x : k === -1 ? '−' + x : G.koz(k) + x), m = (k) => (Math.abs(k) === 1 ? 'y' : G.koz(Math.abs(k)) + 'y');
  const bal = a === 0 ? t(b, 'y') : b === 0 ? t(a, 'x') : `${t(a, 'x')} ${b < 0 ? '−' : '+'} ${m(b)}`;
  return `${bal} = ${G.koz(c)}`.replace(/ /g, NB);
};
const nv = (a, v, o = {}) => ({ t: 'vektor', a, v, nev: 'n', szin: 'green', ...o });
const iv = (a, v, o = {}) => ({ t: 'vektor', a, v, nev: 'v', szin: 'red', ...o });

module.exports = { telj, N, S, ELL, MIKELL, KARTYA, egy, nv, iv, AV, V, kk, pt, NB };
