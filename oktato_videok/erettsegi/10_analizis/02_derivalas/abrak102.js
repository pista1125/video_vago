// 10.2 A derivált és a deriválási szabályok – saját kiegészítők a közös grafikon.js-hez (az engine-t és a grafikon.js-t nem módosítja).
//   const D = require('../abrak102');
//
// egyenes(o, k, x0, y0, m, szin, szag)   a (x0; y0) ponton átmenő, m meredekségű egyenes a G.koord `vonalak` listájához,
//                                        az o ablakra (from, to, lo, hi) vágva (szelő, érintő, normális). szag: true = szaggatott.
// fuggoleges(o, k, x, szin)               függőleges egyenes (x = állandó) a `vonalak` listához.
// reteg(o, darabok)                       kiegészítő rétegek ugyanazzal az o ablakkal (from, to, lo, hi, w, h), mind rejtve:
//   { k, sokszog: [[x, y], …], szin }      kitöltött sokszög (pl. az érintő és a tengelyek háromszöge)
//   { k, tx: 'szöveg', x, y, szin, m }      felirat a grafikon koordinátáiban
//   { k, nyil: [x1, y1, x2, y2], szin }     nyíl
// bovit(svg, extra)                       a rétegeket a grafikon svg-jébe teszi (a tengelyek és a görbék fölé).
const A = require('../../../engine/abrak');

const TON = A.TON;
const SZ = { kek: TON.blue, piros: TON.red, zold: TON.green, lila: TON.purple, sarga: TON.amber };
const FILL = { kek: A.C.kek, piros: A.C.piros, zold: A.C.zold, lila: A.C.lila, sarga: A.C.sarga };

function egyenes(o, k, x0, y0, m, szin, szag) {
  const f = (x) => y0 + m * (x - x0);
  let a = o.from, b = o.to;
  if (Math.abs(m) > 1e-12) {
    const xa = x0 + (o.lo - y0) / m, xb = x0 + (o.hi - y0) / m;
    a = Math.max(a, Math.min(xa, xb)); b = Math.min(b, Math.max(xa, xb));
  }
  return { k, x1: a, y1: f(a), x2: b, y2: f(b), szin, szag: !!szag };
}

const fuggoleges = (o, k, x, szin) => ({ k, x1: x, y1: o.lo, x2: x, y2: o.hi, szin, szag: true });

function reteg(o, darabok) {
  const W = o.w || 760, H = o.h || 520, L = 30, R = 50, T = 30, B = 40;
  const px = (x) => L + ((x - o.from) / (o.to - o.from)) * (W - L - R);
  const py = (y) => T + ((o.hi - y) / (o.hi - o.lo)) * (H - T - B);
  return darabok.map((d) => {
    const c = SZ[d.szin] || d.szin || TON.amber;
    if (d.sokszog) {
      const pts = d.sokszog.map(([x, y]) => `${px(x).toFixed(1)},${py(y).toFixed(1)}`).join(' ');
      return A.resz(d.k, `<polygon points="${pts}" fill="${FILL[d.szin] || d.szin || A.C.sarga}" fill-opacity="0.55" stroke="${c}" stroke-width="4"/>`, true);
    }
    if (d.tx) return A.resz(d.k, A.tx(px(d.x), py(d.y), d.tx, d.m || 32, { c, halo: true }), true);
    if (d.nyil) {
      const [a, b, e, f] = d.nyil, x1 = px(a), y1 = py(b), x2 = px(e), y2 = py(f), fi = Math.atan2(y2 - y1, x2 - x1), Ln = 22;
      const h1 = [x2 - Ln * Math.cos(fi - 0.45), y2 - Ln * Math.sin(fi - 0.45)], h2 = [x2 - Ln * Math.cos(fi + 0.45), y2 - Ln * Math.sin(fi + 0.45)];
      return A.resz(d.k, A.huz(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`, c, 5)
        + `<path d="M${h1[0].toFixed(1)} ${h1[1].toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${h2[0].toFixed(1)} ${h2[1].toFixed(1)}Z" fill="${c}" stroke="${c}" stroke-width="3"/>`, true);
    }
    return '';
  }).join('');
}

// a rétegek a tengelyek után, de a görbék alá kerüljenek: a sokszög ne takarja a görbét
const bovit = (svg, extra) => svg.replace(/(<g data-k="ax">.*?<\/g>)/, `$1${extra}`);

module.exports = { egyenes, fuggoleges, reteg, bovit };
