// 11.7 Síkidomok kerülete és területe – saját ábrasegédek a négy videóhoz.
// Az engine-t nem módosítja. Az arányhelyes rajzoló a 11.4 `rajz` függvénye (../04_kor/abrak114.js: elemtípusok ott leírva).
//   const T = require('../abrak117');
//   T.gr('p', { bb: [xmin, xmax, ymin, ymax], P: { A: [0, 0], … } }, [ elemek ], 'leírás', 560)   -> bal hasábba kész ábra
// Segédek:
//   ivp(c, r, t1, t2)        a körív pontjai t1 foktól t2 fokig (t2 < t1: az óramutató járása szerint) – körívvel határolt tartomány: { t: 'sokszog', p: [...] }
//   keret([p1, p2, …], o)    a sokszög oldalai külön szakaszokként (a ceruza húzza): kerület kiemelése, szaggatott befoglaló téglalap
//   szabalyos(n, R, el, c)   szabályos n-szög csúcsai (R: a köré írt kör sugara, el: az első csúcs iránya fokban)
//   tukor(p, F)              a p pont tükörképe az F pontra (átdarabolás: a háromszög és a trapéz második példánya)
//   lep(o, w)                hány px egy egység a w széles ábrán (a cs(…, { mozgat }) eltolásához)
//   oszt(p, q, t)            a pq szakasz pontja, p-től t arányban
const A = require('../../../engine/abrak');
const K = require('../04_kor/abrak114');
const { sor, feladat, SZUNET } = require('../../../engine/elemek');

const RAD = Math.PI / 180;
const ivp = (c, r, t1, t2, n = 48) => Array.from({ length: n + 1 }, (_, i) => K.polar(c, r, t1 + ((t2 - t1) * i) / n));
const keret = (L, o = {}) => L.map((p, i) => ({ t: 'szak', a: p, b: L[(i + 1) % L.length], ...o }));
const szabalyos = (n, R, el = 90, c = [0, 0]) => Array.from({ length: n }, (_, i) => K.polar(c, R, el + (360 * i) / n));
const tukor = (p, F) => [2 * F[0] - p[0], 2 * F[1] - p[1]];
const lep = (o, w) => w / (o.bb[1] - o.bb[0]);
const oszt = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const gr = (id, o, L, leiras, w = 560) => ({ ...A.abra(id, K.rajz({ ...o, W: w }, L.flat()), leiras), bal: true, w });

// közös írásmód a content.js-ekhez
const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const CM2 = 'cm<sup>2</sup>', M2 = 'm<sup>2</sup>';
const GYF = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

module.exports = { ...K, ivp, keret, szabalyos, tukor, lep, oszt, gr, telj, N, CM2, M2, GYF, ELL, KARTYA, RAD };
