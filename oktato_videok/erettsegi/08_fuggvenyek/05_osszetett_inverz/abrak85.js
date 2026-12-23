// 8.5 Összetett és inverz függvény – saját ábrák a két videóhoz (az engine-t és a közös grafikon.js-t nem módosítja).
//   const K = require('../abrak85');
//
// gepsor(sorok, o)   „gépsor”: két függvény-gép egymás után, a szám végiggurul rajtuk (a sorrend számít!)
//   sorok: [{ cim, be, gepek: [{ nev, muv, szin }, { … }], kozep, ki }]   egy vagy két sor egymás alatt
//   Kulcsok soronként (i = 0, 1): c<i> (a sor címe, látszik), b<i> (a bemenő szám, látszik),
//     k<i> (a köztes szám: kezdetben az 1. gép alatt), v<i> (a kimenő szám: kezdetben a 2. gép alatt), e<i> (az eredmény felirata, rejtve)
//   Mozgatás (az `abra` mozgat-művelete; a gép eltakarja a benne lévő számot):
//     b<i>: K.BE (be az 1. gépbe)  ·  k<i>: K.KI1 (ki a két gép közé), majd K.BE2 (be a 2. gépbe)  ·  v<i>: K.KI2 (ki a kimenetre)
// pont(o, x, y)  egy G.koord-ablak (from, to, lo, hi, w, h) pontjának svg-koordinátái – a tükrözés mozgatásához
// tukor(o, a, b) a (a; b) pontból a (b; a) pontba mutató eltolás [dx, dy] (svg-egységben), a `mozgat` műveletnek
// keret(svg, html) a G.koord svg-hez extra réteg (pl. saját felirat)
const A = require('../../../engine/abrak');

const VON = A.VON, TON = A.TON, C = A.C;
const SZ = { kek: TON.blue, piros: TON.red, zold: TON.green, lila: TON.purple, sarga: TON.amber };
const HAT = { kek: C.kek, piros: C.piros, zold: C.zold, lila: C.lila, sarga: C.sarga };

const XB = 120, XG1 = 420, XK = 660, XG2 = 900, XV = 1180;
const BE = [XG1 - XB, 0], KI1 = [XK - XG1, 0], BE2 = [XG2 - XG1, 0], KI2 = [XV - XG2, 0];

function gepsor(sorok, o = {}) {
  const W = 1300, RH = 270, H = sorok.length * RH + 20;
  let body = '';
  sorok.forEach((s, i) => {
    const cy = i * RH + 180;
    const nyil = (x1, x2) => `<path d="M${x1} ${cy}H${x2}M${x2 - 22} ${cy - 13}L${x2} ${cy}L${x2 - 22} ${cy + 13}" stroke="${VON}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    body += A.resz('c' + i, A.tx(40, cy - 142, s.cim, 40, { a: 'start', c: TON.purple }));
    body += A.resz('a' + i, nyil(XB + 56, XG1 - 120) + nyil(XG1 + 120, XG2 - 120) + nyil(XG2 + 120, XV - 60));
    const tok = (k, x, v, c) => A.resz(k, `<circle cx="${x}" cy="${cy}" r="50" fill="#ffffff" stroke="${c}" stroke-width="6"/>` + A.tx(x, cy + 2, v, v.length > 3 ? 34 : 44, { c: A.INK }));
    body += tok('b' + i, XB, s.be, TON.blue) + tok('k' + i, XG1, s.kozep, TON.amber) + tok('v' + i, XG2, s.ki, TON.green);
    s.gepek.forEach((g, j) => {
      const x = j ? XG2 : XG1, c = SZ[g.szin] || TON.purple, f = HAT[g.szin] || C.lila;
      body += A.resz('g' + i + j, `<rect data-sz="" x="${x - 112}" y="${cy - 82}" width="224" height="164" rx="22" fill="${f}" stroke="${c}" stroke-width="6"/>`
        + `<rect x="${x - 70}" y="${cy - 100}" width="140" height="20" rx="6" fill="${c}"/>`
        + A.tx(x, cy - 36, g.nev, 54, { c }) + A.tx(x, cy + 34, g.muv, 40, { c: A.INK }));
    });
    if (s.eredm) body += A.resz('e' + i, A.tx(XV, cy + 92, s.eredm, 34, { c: TON.green }), true);
  });
  return A.svg(W, H, body, o.sz || W);
}

const ablak = (o) => {
  const W = o.w || 760, H = o.h || 520, L = 30, R = 50, T = 30, B = 40;
  return { px: (x) => L + ((x - o.from) / (o.to - o.from)) * (W - L - R), py: (y) => T + ((o.hi - y) / (o.hi - o.lo)) * (H - T - B) };
};
const pont = (o, x, y) => { const a = ablak(o); return [a.px(x), a.py(y)]; };
const tukor = (o, a, b) => { const p = pont(o, a, b), q = pont(o, b, a); return [Math.round((q[0] - p[0]) * 10) / 10, Math.round((q[1] - p[1]) * 10) / 10]; };
const keret = (svg, extra) => svg.replace(/<\/svg>$/, extra + '</svg>');

// szigorúan monoton függvény inverze felezéssel (a grafikon rajzolásához): inv(f, a, b) -> y ↦ x
const inv = (f, a, b) => (y) => {
  let lo = a, hi = b; const nov = f(b) > f(a);
  if (y < Math.min(f(a), f(b)) - 1e-9 || y > Math.max(f(a), f(b)) + 1e-9) return NaN;
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if ((f(m) < y) === nov) lo = m; else hi = m; }
  return (lo + hi) / 2;
};

module.exports = { gepsor, BE, KI1, BE2, KI2, pont, tukor, keret, inv };
