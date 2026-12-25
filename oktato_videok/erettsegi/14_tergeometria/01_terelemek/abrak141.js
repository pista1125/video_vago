// 14.1 Térelemek, szögek és távolságok a térben – az altéma saját ábrasegédei a közös ../ter.js fölött.
//   test(H, L, o)        : kész test (T.teglatest, T.kocka, T.szabalyosGula …) + L elemei + a csúcsok betűi legfelül; o: { W, hmax, yaw, tilt, P: plusz pontok, betuk: false, op }
//   SZ(k, a, b, szin, o) : rejtett szakasz a k kulccsal;  LAP(k, pontok, fill, o): rejtett lap;  SZOG(k, c, a, b, nev, o), DER(k, c, a, b, o), OLD(k, a, b, nev, o), PT(k, p, nev, d, o): rejtett szög, derékszögjel, felirat, pont
//   latszik(e)           : ugyanaz az elem, de kezdettől látszik
//   siklap(a, b, z, o)   : vízszintes síkdarab (a × b, a közepe az origó) – a szöghöz, vetülethez
const T = require('../ter');

const test = (H, L, o = {}) => T.ter({ W: 560, hmax: 470, ...o, P: { ...H.P, ...(o.P || {}) } }, [T.test(H, { op: o.op == null ? 0.18 : o.op }), ...L, ...(o.betuk === false ? [] : H.betuk)]);
const rej = (k) => (k ? { k, r: true } : {});
const SZ = (k, a, b, szin = 'red', o = {}) => ({ t: 'szak', ...rej(k), a, b, szin, w: 8, ...o });
const LAP = (k, p, fill = 'sarga', o = {}) => ({ t: 'lap', ...rej(k), p, fill, op: 0.55, szin: false, ...o });
const SZOG = (k, c, a, b, nev, o = {}) => ({ t: 'szog', ...rej(k), c, a, b, nev, ...o });
const DER = (k, c, a, b, o = {}) => ({ t: 'derek', ...rej(k), c, a, b, ...o });
const OLD = (k, a, b, nev, o = {}) => ({ t: 'old', ...rej(k), a, b, nev, ...o });
const PT = (k, p, nev, d, o = {}) => ({ t: 'pont', ...rej(k), p, nev, d, ...o });
const latszik = (e) => { const { r, ...x } = e; return x; };
const siklap = (a, b, z = 0, o = {}) => ({ t: 'lap', p: [[-a / 2, -b / 2, z], [a / 2, -b / 2, z], [a / 2, b / 2, z], [-a / 2, b / 2, z]], fill: 'kek', op: 0.28, szin: 'blue', w: 4, ...o });

module.exports = { T, test, SZ, LAP, SZOG, DER, OLD, PT, latszik, siklap };
