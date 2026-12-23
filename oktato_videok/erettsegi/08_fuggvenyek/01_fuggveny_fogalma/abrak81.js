// 8.1 A függvény fogalma – saját ábrák a négy videóhoz (az engine-t és a közös grafikon.js-t nem módosítja).
//   const N = require('../abrak81');
//
// nyil({ A, B, nyilak, cimA, cimB, w, h, sz, m })   nyíldiagram: két halmaz (ovális), elemek, hozzárendelő nyilak
//   A, B:    az elemek feliratai (szöveg vagy emoji), felülről lefelé
//   nyilak:  [[i, j], [i, j, 'piros'], [i, j, 'kek', 'v'], …]  az A i-edik eleméből a B j-edik elemébe (a szín elhagyható: kék);
//            a 4. tag 'v': visszafelé mutat (B j-edik eleméből az A i-edik elemébe)
//   cimA, cimB: a halmazok neve az ovális fölött (pl. 'A', 'emberek')
//   m: az elemek betűmérete (alap 40)
//   Kulcsok: ax (oválisok, nevek – látszik), a0, a1, … / b0, b1, … (az elemek dobozai, látszanak; színezhetők: szin),
//            n0, n1, … (a nyilak a megadás sorrendjében, rejtve, a ceruza húzza meg), x (nagy piros ✗, rejtve), ok (nagy zöld ✓, rejtve)
const A = require('../../../engine/abrak');

const VON = A.VON, TON = A.TON;
const SZ = { kek: TON.blue, piros: TON.red, zold: TON.green, lila: TON.purple, sarga: TON.amber };

function nyil(o) {
  const W = o.w || 760, H = o.h || 460, m = o.m || 40;
  const xa = W * 0.22, xb = W * 0.78, cy = H / 2 + 20, rx = W * 0.16, ry = H * 0.4;
  const hely = (n, i) => cy - ry * 0.72 + (n === 1 ? ry * 0.72 : (i * ry * 1.44) / (n - 1));
  let ax = `<ellipse cx="${xa}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#f4f7ff" stroke="${VON}" stroke-width="5"/>`
    + `<ellipse cx="${xb}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#f4f7ff" stroke="${VON}" stroke-width="5"/>`;
  if (o.cimA) ax += A.tx(xa, cy - ry - 26, o.cimA, 40, { c: TON.blue });
  if (o.cimB) ax += A.tx(xb, cy - ry - 26, o.cimB, 40, { c: TON.purple });
  let body = A.resz('ax', ax);
  const hossz = Math.max(...o.A.concat(o.B).map((t) => [...String(t)].length));
  const bw = o.bw || Math.max(70, hossz * m * 0.5 + 34), bh = m * 1.5;
  const elem = (k, x, y, s) => A.resz(k, `<rect data-sz="" x="${x - bw / 2}" y="${y - bh / 2}" width="${bw}" height="${bh}" rx="14" fill="#ffffff" stroke="${VON}" stroke-width="3"/>`
    + A.tx(x, y + 2, s, m));
  o.A.forEach((s, i) => { body += elem('a' + i, xa, hely(o.A.length, i), s); });
  o.B.forEach((s, i) => { body += elem('b' + i, xb, hely(o.B.length, i), s); });
  (o.nyilak || []).forEach(([i, j, sz, ir], q) => {
    let x1 = xa + bw / 2 + 6, y1 = hely(o.A.length, i), x2 = xb - bw / 2 - 10, y2 = hely(o.B.length, j);
    if (ir === 'v') [x1, y1, x2, y2] = [xb - bw / 2 - 6, y2, xa + bw / 2 + 10, y1];
    const fi = Math.atan2(y2 - y1, x2 - x1), c = SZ[sz] || sz || TON.blue, L = 26, sz2 = 0.45;
    const h1 = [x2 - L * Math.cos(fi - sz2), y2 - L * Math.sin(fi - sz2)], h2 = [x2 - L * Math.cos(fi + sz2), y2 - L * Math.sin(fi + sz2)];
    body += A.resz('n' + q, A.huz(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`, c, 5)
      + `<path d="M${h1[0].toFixed(1)} ${h1[1].toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${h2[0].toFixed(1)} ${h2[1].toFixed(1)}Z" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`, true);
  });
  body += A.resz('x', A.tx(W / 2, 60, '✗', 90, { c: TON.red }), true);
  body += A.resz('ok', A.tx(W / 2, 60, '✓', 90, { c: TON.green }), true);
  return A.svg(W, H, body, o.sz || W);
}

// vetulet(o, darabok)   kiegészítő rétegek a közös G.koord grafikonhoz (ugyanazzal az o ablakkal: from, to, lo, hi, w, h)
//   darabok: [{ k, ten: 'x' | 'y', a, b, za, zb, szin }]  vastag szakasz a tengelyen (az értelmezési tartomány / értékkészlet
//            vetülete), a végein teli (za/zb: true) vagy üres karika; rejtve, `mutat`-tal jön elő.
//            [{ k, tx: 'szöveg', x, y, szin, m }]           felirat a grafikon koordinátáiban (rejtve)
//   Használat: A.abra('g', N.bovit(G.koord(o), N.vetulet(o, [...])), 'leírás')
function vetulet(o, darabok) {
  const W = o.w || 760, H = o.h || 520, L = 30, R = 50, T = 30, B = 40;
  const px = (x) => L + ((x - o.from) / (o.to - o.from)) * (W - L - R);
  const py = (y) => T + ((o.hi - y) / (o.hi - o.lo)) * (H - T - B);
  const x0 = Math.min(Math.max(px(0), L), W - R), y0 = Math.min(Math.max(py(0), T), H - B);
  return darabok.map((d) => {
    const c = SZ[d.szin] || d.szin || TON.amber;
    if (d.tx) return A.resz(d.k, A.tx(px(d.x), py(d.y), d.tx, d.m || 34, { c, halo: true }), true);
    const p1 = d.ten === 'x' ? [px(d.a), y0] : [x0, py(d.a)], p2 = d.ten === 'x' ? [px(d.b), y0] : [x0, py(d.b)];
    const kar = (p, teli) => `<circle cx="${p[0]}" cy="${p[1]}" r="12" fill="${teli ? c : '#ffffff'}" stroke="${c}" stroke-width="5"/>`;
    return A.resz(d.k, `<path d="M${p1[0]} ${p1[1]}L${p2[0]} ${p2[1]}" stroke="${c}" stroke-width="14" stroke-opacity="0.8" stroke-linecap="butt" fill="none"/>`
      + kar(p1, d.za) + kar(p2, d.zb), true);
  }).join('');
}
const bovit = (svg, extra) => svg.replace(/<\/svg>$/, extra + '</svg>');

module.exports = { nyil, vetulet, bovit };
