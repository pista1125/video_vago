// 10.1 Függvény határértéke, folytonosság – saját kiegészítők a közös grafikon.js-hez (az engine-t és a grafikon.js-t nem módosítja).
//   const H = require('../abrak101');
//
// reteg(o, darabok)   kiegészítő rétegek a G.koord grafikonhoz (ugyanazzal az o ablakkal: from, to, lo, hi, w, h), mind rejtve:
//   { k, hsav: [y1, y2], szin }        vízszintes sáv (az A határérték körüli ε-sáv)
//   { k, tx: 'szöveg', x, y, szin, m } felirat a grafikon koordinátáiban
//   { k, nyil: [x1, y1, x2, y2], szin } nyíl (pl. „x tart x₀-hoz” a tengely mentén)
// bovit(svg, extra)   a rétegeket a grafikon svg-jébe teszi.
// panelek(lista, o)   kis grafikonok egymás mellett, alattuk felirattal; lista: [{ cim, szin, o: G.koord-paraméterek }]
//   Kulcsok: v0, v1, … (látszanak); a panelek saját kulcsai előtaggal: m0_f, m1_lyuk, … (a G.koord szerint rejtve).
const A = require('../../../engine/abrak');
const G = require('../../08_fuggvenyek/grafikon');

const TON = A.TON;
const SZ = { kek: TON.blue, piros: TON.red, zold: TON.green, lila: TON.purple, sarga: TON.amber };
const szin = (s, d) => SZ[s] || s || d;

function reteg(o, darabok) {
  const W = o.w || 760, H = o.h || 520, L = 30, R = 50, T = 30, B = 40;
  const px = (x) => L + ((x - o.from) / (o.to - o.from)) * (W - L - R);
  const py = (y) => T + ((o.hi - y) / (o.hi - o.lo)) * (H - T - B);
  return darabok.map((d) => {
    const c = szin(d.szin, TON.amber);
    if (d.hsav) {
      const [y1, y2] = d.hsav;
      return A.resz(d.k, `<rect x="${L}" y="${py(Math.max(y1, y2))}" width="${W - L - R}" height="${Math.abs(py(y1) - py(y2))}" fill="${szin(d.szin, '#ffe39a')}" fill-opacity="0.45"/>`, true);
    }
    if (d.tx) return A.resz(d.k, A.tx(px(d.x), py(d.y), d.tx, d.m || 32, { c, halo: true }), true);
    if (d.nyil) {
      const [a, b, e, f] = d.nyil, x1 = px(a), y1 = py(b), x2 = px(e), y2 = py(f), fi = Math.atan2(y2 - y1, x2 - x1), Ln = 22;
      const h1 = [x2 - Ln * Math.cos(fi - 0.45), y2 - Ln * Math.sin(fi - 0.45)], h2 = [x2 - Ln * Math.cos(fi + 0.45), y2 - Ln * Math.sin(fi + 0.45)];
      return A.resz(d.k, A.huz(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`, c, 6)
        + `<path d="M${h1[0].toFixed(1)} ${h1[1].toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${h2[0].toFixed(1)} ${h2[1].toFixed(1)}Z" fill="${c}" stroke="${c}" stroke-width="3"/>`, true);
    }
    return '';
  }).join('');
}

const bovit = (svg, extra) => svg.replace(/<\/svg>$/, extra + '</svg>');

function panelek(lista, o = {}) {
  const w = o.w || 460, h = o.h || 380, koz = 36, lab = 70;
  let body = '';
  lista.forEach((e, i) => {
    const x0 = i * (w + koz);
    let s = G.koord({ w, h, racs: false, ...e.o });
    if (e.extra) s = bovit(s, e.extra);
    s = s.replace(/^<svg [^>]*viewBox="([^"]*)">/, `<svg x="${x0}" y="0" width="${w}" height="${h}" viewBox="$1">`)
      .replace(/data-k="([^"]*)"/g, `data-k="m${i}_$1"`);
    body += A.resz('v' + i, `<rect x="${x0}" y="0" width="${w}" height="${h}" fill="#ffffff" stroke="#c9d3ea" stroke-width="3"/>` + s
      + A.tx(x0 + w / 2, h + lab / 2 + 4, e.cim, 36, { c: szin(e.szin, A.INK) }));
  });
  const W = lista.length * w + (lista.length - 1) * koz;
  return `<svg width="${o.sz || 1500}" height="${Math.round((h + lab + 16) * (o.sz || 1500) / (W + 20))}" viewBox="-10 -10 ${W + 20} ${h + lab + 16}">${body}</svg>`;
}

module.exports = { reteg, bovit, panelek };
