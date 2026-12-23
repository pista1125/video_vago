// 8.4 Függvények jellemzése – saját kiegészítők a közös grafikon.js-hez (az engine-t és a grafikon.js-t nem módosítja).
//   const J = require('../abrak84');
//
// csomo(pontok)          [[x0, y0], [x1, y1], …] csomópontokon át haladó sima függvény (koszinuszos átmenet):
//                        két szomszédos csomópont között szigorúan monoton, a szélsőértékek pontosan a csomópontokban vannak.
// reteg(o, darabok)      kiegészítő rétegek a G.koord grafikonhoz (ugyanazzal az o ablakkal: from, to, lo, hi, w, h)
//   { k, ten: 'x' | 'y', a, b, za, zb, szin }   vastag szakasz a tengelyen (vetület: értelmezési tartomány, értékkészlet,
//                                               monoton szakasz), a végein teli (za / zb: true) vagy üres karika; rejtve
//   { k, tx: 'szöveg', x, y, szin, m }           felirat a grafikon koordinátáiban (rejtve)
//   { k, hur: [x1, y1, x2, y2], szin }          folytonos húr a két végpontjával (konvexitás), rejtve
//   { k, nyil: [x1, y1, x2, y2], szin }         nyíl (pl. a monotonitás iránya), rejtve
// bovit(svg, extra)      a rétegeket a grafikon svg-jébe teszi.
const A = require('../../../engine/abrak');

const TON = A.TON;
const SZ = { kek: TON.blue, piros: TON.red, zold: TON.green, lila: TON.purple, sarga: TON.amber };

function csomo(P) {
  return (x) => {
    if (x < P[0][0] - 1e-9 || x > P[P.length - 1][0] + 1e-9) return NaN;
    for (let i = 0; i < P.length - 1; i++) {
      const [a, ya] = P[i], [b, yb] = P[i + 1];
      if (x <= b + 1e-9) { const s = Math.min(Math.max((x - a) / (b - a), 0), 1); return ya + (yb - ya) * (1 - Math.cos(Math.PI * s)) / 2; }
    }
    return NaN;
  };
}

function reteg(o, darabok) {
  const W = o.w || 760, H = o.h || 520, L = 30, R = 50, T = 30, B = 40;
  const px = (x) => L + ((x - o.from) / (o.to - o.from)) * (W - L - R);
  const py = (y) => T + ((o.hi - y) / (o.hi - o.lo)) * (H - T - B);
  const x0 = Math.min(Math.max(px(0), L), W - R), y0 = Math.min(Math.max(py(0), T), H - B);
  return darabok.map((d) => {
    const c = SZ[d.szin] || d.szin || TON.amber;
    if (d.tx) return A.resz(d.k, A.tx(px(d.x), py(d.y), d.tx, d.m || 34, { c, halo: true }), true);
    if (d.hur) {
      const [a, b, e, f] = d.hur;
      return A.resz(d.k, A.huz(`M${px(a)} ${py(b)}L${px(e)} ${py(f)}`, c, 5)
        + `<circle cx="${px(a)}" cy="${py(b)}" r="9" fill="${c}"/><circle cx="${px(e)}" cy="${py(f)}" r="9" fill="${c}"/>`, true);
    }
    if (d.nyil) {
      const [a, b, e, f] = d.nyil, x1 = px(a), y1 = py(b), x2 = px(e), y2 = py(f), fi = Math.atan2(y2 - y1, x2 - x1), Ln = 24;
      const h1 = [x2 - Ln * Math.cos(fi - 0.45), y2 - Ln * Math.sin(fi - 0.45)], h2 = [x2 - Ln * Math.cos(fi + 0.45), y2 - Ln * Math.sin(fi + 0.45)];
      return A.resz(d.k, A.huz(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`, c, 5)
        + `<path d="M${h1[0].toFixed(1)} ${h1[1].toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${h2[0].toFixed(1)} ${h2[1].toFixed(1)}Z" fill="${c}" stroke="${c}" stroke-width="3"/>`, true);
    }
    const p1 = d.ten === 'x' ? [px(d.a), y0] : [x0, py(d.a)], p2 = d.ten === 'x' ? [px(d.b), y0] : [x0, py(d.b)];
    const kar = (p, teli) => (teli == null ? '' : `<circle cx="${p[0]}" cy="${p[1]}" r="12" fill="${teli ? c : '#ffffff'}" stroke="${c}" stroke-width="5"/>`);
    return A.resz(d.k, `<path d="M${p1[0]} ${p1[1]}L${p2[0]} ${p2[1]}" stroke="${c}" stroke-width="14" stroke-opacity="0.8" stroke-linecap="butt" fill="none"/>`
      + kar(p1, d.za) + kar(p2, d.zb), true);
  }).join('');
}

const bovit = (svg, extra) => svg.replace(/<\/svg>$/, extra + '</svg>');

module.exports = { csomo, reteg, bovit };
