// 8.2 Alapfüggvények – saját kiegészítések a közös grafikon-segédhez (a grafikon.js-t és az engine-t nem módosítja).
//   const R = require('../abrak82');
//
// koord(o, extra)   = G.koord(o), és az extra(g) által adott svg-részek a rajz végére kerülnek.
//   g: { px, py, W, H, T, B, L, R } – ugyanaz a leképezés, mint a grafikon.js-ben (x, y → képpont)
// felirat(g, k, x, y, s, o)   felirat a koordináta-rendszer (x; y) pontjánál; o: { szin, m, a, latszik }
// sav(g, k, x1, x2, o)        vízszintes sáv az x tengelyen [x1; x2] (megoldáshalmaz); o: { szin, y, latszik, bal, jobb: 'teli' | 'ures' }
// negy(lista, o)    négy kis grafikon egymás mellett, alattuk A, B, C, D betűvel (grafikonválasztós feladathoz)
//   lista: [{ betu, o: G.koord-paraméterek }]; kulcsok: v0…v3 (a kis grafikonok, látszanak), j0…j3 (zöld keret a jó válasz körül, rejtve),
//          x0…x3 (piros áthúzás, rejtve)
const A = require('../../../engine/abrak');
const G = require('../grafikon');

const SZIN = { kek: A.TON.blue, lila: A.TON.purple, piros: A.TON.red, zold: A.TON.green, sarga: A.TON.amber };
const szin = (s, d) => SZIN[s] || s || d;

function geo(o) {
  const W = o.w || 760, H = o.h || 520, L = 30, R = 50, T = 30, B = 40;
  return { W, H, L, R, T, B,
    px: (x) => L + ((x - o.from) / (o.to - o.from)) * (W - L - R),
    py: (y) => T + ((o.hi - y) / (o.hi - o.lo)) * (H - T - B) };
}

function koord(o, extra) {
  const s = G.koord({ sz: 640, ...o });
  if (!extra) return s;
  return s.replace(/<\/svg>$/, extra(geo(o)) + '</svg>');
}

const felirat = (g, k, x, y, s, o = {}) =>
  A.resz(k, A.tx(g.px(x), g.py(y), s, o.m || 32, { c: szin(o.szin, A.INK), a: o.a || 'middle', halo: true }), !o.latszik);

function sav(g, k, x1, x2, o = {}) {
  const c = szin(o.szin, A.TON.green), y = g.py(o.y || 0);
  const a = g.px(x1), b = g.px(x2);
  let s = `<path d="M${a} ${y}H${b}" stroke="${c}" stroke-width="14" stroke-linecap="butt" opacity="0.75"/>`;
  const veg = (x, t) => (t ? `<circle cx="${x}" cy="${y}" r="11" fill="${t === 'ures' ? '#ffffff' : c}" stroke="${c}" stroke-width="5"/>` : '');
  s += veg(a, o.bal) + veg(b, o.jobb);
  return A.resz(k, s, !o.latszik);
}

function negy(lista, o = {}) {
  const w = 400, h = 400, koz = 30, lab = 70;
  let body = '';
  lista.forEach((e, i) => {
    const x0 = i * (w + koz);
    const s = G.koord({ w, h, racs: true, ...e.o })
      .replace(/^<svg [^>]*viewBox="([^"]*)">/, `<svg x="${x0}" y="0" width="${w}" height="${h}" viewBox="$1">`)
      .replace(/data-k="([^"]*)"/g, `data-k="m${i}_$1"`);
    body += A.resz('v' + i, `<rect x="${x0}" y="0" width="${w}" height="${h}" fill="#ffffff" stroke="#c9d3ea" stroke-width="3"/>` + s
      + A.tx(x0 + w / 2, h + lab / 2 + 4, e.betu, 50, { c: A.INK }));
    body += A.resz('j' + i, `<rect x="${x0 - 8}" y="-8" width="${w + 16}" height="${h + lab + 8}" rx="18" fill="none" stroke="${A.TON.green}" stroke-width="10"/>`, true);
    body += A.resz('x' + i, `<path d="M${x0 + 30} 30L${x0 + w - 30} ${h - 30}M${x0 + w - 30} 30L${x0 + 30} ${h - 30}" stroke="${A.TON.red}" stroke-width="10" stroke-linecap="round" opacity="0.8"/>`, true);
  });
  const W = lista.length * w + (lista.length - 1) * koz;
  return `<svg width="${o.sz || 1500}" height="${Math.round((h + lab + 16) * (o.sz || 1500) / (W + 20))}" viewBox="-10 -10 ${W + 20} ${h + lab + 16}">${body}</svg>`;
}

module.exports = { koord, geo, felirat, sav, negy };
