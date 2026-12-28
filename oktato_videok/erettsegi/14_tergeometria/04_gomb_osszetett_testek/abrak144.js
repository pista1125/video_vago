// 14.4 Gömb, összetett és hasonló testek – az altéma kiegészítő ábrái és rövid írásmódjai a közös ../ter.js-hez.
//   J(x, z): pont a kép síkjában (x jobbra, z fölfelé) – feliratnak, méretnyílnak a testek mellé
//   felgomb(c, sug, 'fent' | 'lent', o): félgömb CSAK a körvonalával (összetett testhez: a közös kör nem rajzolódik ki); o: { fill, op, szin, szagg, k, r }
//   racsKocka(n, o): n élű kocka, a látható lapjain egységnyi ráccsal; o: { hol: [x, y, z], fill, k, r }
//   eltol(H, v): kész test (teglatest, …) eltolva;   ivPontok(c, sug, t1, t2): síkbeli körív pontjai (fok) – a sik() 'lap' eleméhez
//   KARTYA(say, n, szint, forras, pont, html, abra): feladatkártya szünettel;  N(x) = x², K(x) = x³, KOB(x) = ∛(x), NB: nem törő képlet
const T = require('../ter');
const { sor, feladat, SZUNET } = require('../../../engine/elemek');
const RAD = Math.PI / 180, YAW = 24 * RAD, TILT = 18 * RAD;
const JOBB = [Math.cos(YAW), Math.sin(YAW), 0], HAT = [-Math.sin(YAW), Math.cos(YAW), 0];
const NEZET = [-HAT[0] * Math.cos(TILT), -HAT[1] * Math.cos(TILT), Math.sin(TILT)], FEL = [HAT[0] * Math.sin(TILT), HAT[1] * Math.sin(TILT), Math.cos(TILT)];
const J = (x, z = 0, o = [0, 0, 0]) => [o[0] + JOBB[0] * x, o[1] + JOBB[1] * x, o[2] + z];
function felgomb(c, sug, fel = 'fent', o = {}) {
  const t0 = fel === 'lent' ? 180 : 0, P = []; for (let i = 0; i <= 36; i++) { const t = (t0 + i * 5) * RAD; P.push(c.map((x, j) => x + sug * (Math.cos(t) * JOBB[j] + Math.sin(t) * FEL[j]))); }
  const kr = o.k ? { k: o.k, ...(o.r ? { r: true } : {}) } : {};
  return [{ t: 'lap', p: P, fill: o.fill || 'kek', op: o.op == null ? 0.35 : o.op, szin: false, ...kr }, { t: 'iv', c, sug, n: NEZET, t1: t0, t2: t0 + 180, szin: o.szin || 'blue', w: o.w || 5, szagg: o.szagg, ...kr }];
}
const eltol = (H, v) => ({ ...H, P: Object.fromEntries(Object.entries(H.P).map(([k, p]) => [k, p.map((x, i) => x + v[i])])) });
function racsKocka(n, o = {}) {
  const h = o.hol || [0, 0, 0], q = (x, y, z) => [x + h[0], y + h[1], z + h[2]], kr = o.k ? { k: o.k, ...(o.r ? { r: true } : {}) } : {}, L = [T.test(eltol(T.kocka(n), h), { fill: o.fill || 'kek', op: 0.45, atlatszo: false, ...kr })];
  for (let i = 1; i < n; i++) [[q(i, 0, 0), q(i, 0, n)], [q(0, 0, i), q(n, 0, i)], [q(n, i, 0), q(n, i, n)], [q(n, 0, i), q(n, n, i)], [q(i, 0, n), q(i, n, n)], [q(0, i, n), q(n, i, n)]].forEach(([a, b]) => L.push({ t: 'szak', a, b, w: 3, szin: 'blue', ...kr }));
  return L;
}
const ivPontok = (c, sug, t1, t2) => { const n = Math.max(6, Math.ceil(Math.abs(t2 - t1) / 4)); return Array.from({ length: n + 1 }, (_, i) => { const t = (t1 + (t2 - t1) * i / n) * RAD; return [c[0] + sug * Math.cos(t), c[1] + sug * Math.sin(t)]; }); };

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`, K = (x) => `${x}<sup>3</sup>`, KOB = (x) => `∛(${x})`, NB = (x) => `<span style="white-space:nowrap">${x}</span>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const OTLET = (html) => sor('amber', '💡', html);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, forras, pont, html, abra) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [...(abra ? [abra, feladat(n, szint, forras, pont, html)] : [telj(feladat(n, szint, forras, pont, html))]), telj(SZUNET().show)] });
module.exports = { T, J, felgomb, eltol, racsKocka, ivPontok, telj, N, K, KOB, NB, ELL, OTLET, GY, KARTYA, JOBB };
