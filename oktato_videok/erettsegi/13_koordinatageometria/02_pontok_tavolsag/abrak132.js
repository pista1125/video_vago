// 13.2 Pontok, felezőpont, osztópont, távolság – saját segédek a négy videóhoz (a közös koordgeo.js és a 13.1 abrak131.js fölött; egyiket sem módosítja).
//   HP(a, b, nev, o)     hosszmérő: szakasz, a közepén (a vonaltól merőlegesen eltolva) felirattal; masik: true → a jobb oldalán; o: { k, r, szin, w, szagg, m }
//   ELR(p, v)            a p pontból v-vel eltolt pont;  OSZT(a, b, t) = a + t · (b − a)
//   KARTYA(say, n, szint, forras, pont, html)   feladatkártya megállítással;  telj, ELL, GR: mint a 13.1-ben
// Szöveg a diákra (a 13.1-ből): AV('AB') vektor, V('a') félkövér vektorbetű, kk(4, −3) = (4; −3), pt('A', 1, 2) = A(1; 2).
const { sor, feladat, SZUNET } = require('../../../engine/elemek');
const G = require('../koordgeo');
const { AV, V, kk, pt, kocka, sik, NB } = require('../01_vektorok/abrak131');

const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w = 600) => G.GR(id, svg, leiras, w);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont == null ? undefined : pont, html)), telj(SZUNET().show)] });
const ELR = (p, v) => [p[0] + v[0], p[1] + v[1]];
const OSZT = (a, b, t) => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
// a felirat a szakasz bal oldalára kerül (a-ból b felé nézve), masik: true → a jobb oldalára
function HP(a, b, nev, o = {}) {
  const { masik, m = 34, ...e } = o, l = G.tav(a, b), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], fw = nev.replace(/<[^>]*>/g, '').length * m * 0.2, d = (masik ? -1 : 1) * (16 + Math.abs(n[0]) * fw + Math.abs(n[1]) * 12);
  return [{ t: 'szak', a, b, w: 7, szin: 'blue', ...e }, { t: 'tx', k: e.k, r: e.r, p: G.kozep(a, b), s: nev, m, szin: e.szin || 'blue', d: [n[0] * d, -n[1] * d] }];
}

module.exports = { HP, ELR, OSZT, KARTYA, telj, ELL, GR, GY, AV, V, kk, pt, kocka, sik, NB, G };
