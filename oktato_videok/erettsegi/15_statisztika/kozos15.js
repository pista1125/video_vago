// 15. Statisztika – rövid írásmód a témakör content.js-eihez (az elemek.js és a diagram.js fölé).
//   const K = require('../../kozos15');  const { sor, S, KARTYA, … } = K;
// S(say, ...show)                 egy lépés:  { say, show: [...] }
// KARTYA(say, n, szint, forras, pont, html, abra)   feladatkártya „állítsd meg” résszel; a TR ábra balra, a SZ ábra a kártya alá kerül
// TR(id, svg, leírás, w)          bal hasábos ábra;   SZ(id, svg, leírás)   teljes szélességű ábra
// M(id, ...kulcsok)               cs(id, { mutat: [...] })
const E = require('../../engine/elemek');
const A = require('../../engine/abrak');
const D = require('./diagram');
const telj = (e) => ({ ...e, teljes: true });
const S = (say, ...show) => ({ say, show });
const KARTYA = (say, n, szint, forras, pont, html, abra) => {
  const f = E.feladat(n, szint, forras, pont, html), k = abra && abra.bal;
  return { say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5, show: [...(k ? [abra, f] : [telj(f), ...(abra ? [abra] : [])]), telj(E.SZUNET().show)] };
};
module.exports = {
  ...E, D, telj, S, KARTYA, GY: 'Gyakorló feladat', TR: D.TR,
  SZ: (id, svg, leiras) => A.abra(id, svg, leiras),
  M: (id, ...k) => E.cs(id, { mutat: k }),
  ELL: (h) => E.sor('green', '✓', 'Ellenőrzés: ' + h),
  OTLET: (h) => E.sor('amber', '💡', h),
  MIT: (h) => E.sor('cyan', '💬', h),
  NB: (s) => `<span style="white-space:nowrap">${s}</span>`,
  KEZD: { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
};
