// 6.7 Logaritmusos egyenletek – saját ábrák (a 6.5 abrak65.js koord-függvényének másolata, hogy a két altéma független legyen).
// Az engine-t nem módosítja: kész svg-t ad az `abra` elemhez (A.svg, A.resz, A.tx, A.huz).
const A = require('../../../engine/abrak');

const VON = A.VON, INK = A.INK;
const szam = (v) => String(v).replace('.', ',').replace('-', '−');

// ---- Koordináta-rendszer függvénygrafikonokkal ----
// koord({ from, to, lo, hi, w, h, sz, xjel: [..], yjel: [..],
//         gorbek: [{ k, f, szin, vastag, szagg, a, b, nev, nx, ny, nszin }],   (a, b: az ábrázolt x-tartomány; szagg: szaggatott, nem rajzolódik, csak megjelenik)
//         pontok: [{ k, x, y, szin, nev, dx, dy }] })
// Kulcsok: ax (tengelyek, látszik), a görbék és a pontok a saját k kulcsukkal (rejtve; cs(id, { mutat: [...] }) hozza elő).
function koord(o) {
  const W = o.w || 640, H = o.h || 560, L = 30, R = 40, T = 30, B = 40;
  const px = (x) => L + ((x - o.from) / (o.to - o.from)) * (W - L - R);
  const py = (y) => T + ((o.hi - y) / (o.hi - o.lo)) * (H - T - B);
  const x0 = px(0), y0 = py(0);
  let ax = '';
  for (let i = Math.ceil(o.from); i <= Math.floor(o.to); i++) ax += `<path d="M${px(i)} ${T - 10}V${H - B + 10}" stroke="#e3e8f5" stroke-width="2"/>`;
  for (let j = Math.ceil(o.lo); j <= Math.floor(o.hi); j++) ax += `<path d="M${L - 10} ${py(j)}H${W - R + 10}" stroke="#e3e8f5" stroke-width="2"/>`;
  ax += `<path d="M${L - 16} ${y0}H${W - 8}M${W - 28} ${y0 - 11}L${W - 8} ${y0}L${W - 28} ${y0 + 11}" stroke="${VON}" stroke-width="4" fill="none"/>`
    + `<path d="M${x0} ${H - 10}V${8}M${x0 - 11} ${28}L${x0} ${8}L${x0 + 11} ${28}" stroke="${VON}" stroke-width="4" fill="none"/>`
    + A.tx(W - 22, y0 + 30, 'x', 36) + A.tx(x0 + 28, 22, 'y', 36);
  (o.xjel || []).forEach((v) => { ax += `<path d="M${px(v)} ${y0 - 9}V${y0 + 9}" stroke="${VON}" stroke-width="4"/>` + A.tx(px(v), y0 + 30, szam(v), 28, { halo: true }); });
  (o.yjel || []).forEach((v) => { ax += `<path d="M${x0 - 9} ${py(v)}H${x0 + 9}" stroke="${VON}" stroke-width="4"/>` + A.tx(x0 - 16, py(v), szam(v), 28, { a: 'end', halo: true }); });
  let body = A.resz('ax', ax);
  (o.gorbek || []).forEach((g) => {
    const a = g.a ?? o.from, b = g.b ?? o.to, N = 240;
    const seg = []; let cur = [];
    for (let i = 0; i <= N; i++) {
      const x = a + ((b - a) * i) / N, y = g.f(x);
      if (Number.isFinite(y) && y >= o.lo - 0.3 && y <= o.hi + 0.3) cur.push(`${px(x).toFixed(1)} ${py(y).toFixed(1)}`);
      else if (cur.length) { seg.push(cur); cur = []; }
    }
    if (cur.length) seg.push(cur);
    const d = seg.filter((s) => s.length > 1).map((s) => 'M' + s.join('L')).join('');
    const szin = g.szin || A.TON.purple;
    const vonal = g.szagg
      ? `<path d="${d}" fill="none" stroke="${szin}" stroke-width="${g.vastag || 5}" stroke-dasharray="14 10" stroke-linecap="round"/>`
      : A.huz(d, szin, g.vastag || 6);
    const nev = g.nev ? A.tx(px(g.nx), py(g.ny), g.nev, 30, { c: g.nszin || szin, halo: true }) : '';
    body += A.resz(g.k, vonal + nev, true);
  });
  (o.pontok || []).forEach((p) => {
    const szin = p.szin || A.TON.green;
    body += A.resz(p.k, `<circle cx="${px(p.x)}" cy="${py(p.y)}" r="11" fill="${szin}" stroke="#fff" stroke-width="3"/>`
      + (p.nev ? A.tx(px(p.x) + (p.dx ?? 0), py(p.y) + (p.dy ?? -34), p.nev, 30, { c: szin, halo: true }) : ''), true);
  });
  return A.svg(W, H, body, o.sz || W);
}

module.exports = { koord, szam };
