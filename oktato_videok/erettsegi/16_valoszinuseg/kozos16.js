// 16. Valószínűség – rövid írásmód a témakör content.js-eihez (az elemek.js és a valszin.js fölött; a 15. témakör kozos15.js-ének párja).
// S(say, ...show)                 egy lépés:  { say, show: [...] }
// KARTYA(say, n, szint, forras, pont, html, abra)   feladatkártya „állítsd meg” résszel; a TR ábra balra (legfeljebb kb. 520 px), a SZ ábra a kártya alá kerül
// TR(id, svg, leírás, w)          bal hasábos ábra;   SZ(id, svg, leírás)   teljes szélességű ábra;   M(id, ...kulcsok) = cs(id, { mutat: [...] });   SZIN(id, lista) = cs(id, { szin: lista })
// OSSZ(html), KEDV(html)          a visszatérő menet sorai: összes eset, kedvező eset;   MODELL(html): „melyik modell?” kártya;   P(a, b): tört
const E = require('../../engine/elemek');
const A = require('../../engine/abrak');
const V = require('./valszin');
const telj = (e) => ({ ...e, teljes: true });
const S = (say, ...show) => ({ say, show });
const KARTYA = (say, n, szint, forras, pont, html, abra) => {
  const f = E.feladat(n, szint, forras, pont, html), k = abra && abra.bal;
  return { say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5, show: [...(k ? [abra, f] : [telj(f), ...(abra ? [abra] : [])]), telj(E.SZUNET().show)] };
};
module.exports = {
  ...E, V, D: V.D, telj, S, KARTYA, GY: 'Gyakorló feladat', TR: V.TR, P: E.tort,
  SZ: (id, svg, leiras) => A.abra(id, svg, leiras),
  M: (id, ...k) => E.cs(id, { mutat: k }),
  SZIN: (id, lista) => E.cs(id, { szin: lista }),
  OSSZ: (h) => E.sor('blue', 'Ö', 'összes eset: ' + h),
  KEDV: (h) => E.sor('green', 'K', 'kedvező: ' + h),
  MODELL: (h) => E.kiemelt('purple', 'Melyik modell?', h),
  ELL: (h) => E.sor('green', '✓', 'Ellenőrzés: ' + h),
  OTLET: (h) => E.sor('amber', '💡', h),
  MIT: (h) => E.sor('cyan', '💬', h),
  NB: (s) => `<span style="white-space:nowrap">${s}</span>`,
  KEZD: { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
};
