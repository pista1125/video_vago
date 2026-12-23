// 6.4 Másodfokú egyenlőtlenségek – saját ábrák (parabolavázlat, előjeltáblázat) a négy videóhoz.
// Az engine-t nem módosítja: kész svg-t ad az `abra` elemhez (A.svg, A.resz, A.tx, A.huz).
const A = require('../../../engine/abrak');

const VON = A.VON, INK = A.INK;
const szam = (v) => String(v).replace('.', ',').replace('-', '−');

// ---- Parabolavázlat ----
// parabola({ f, from, to, lo, hi, w, h, gyok: [..], cimke: [..], szint, szintCimke, ytengely, tengely: 'x', fuggo: 'y', sz })
// Kulcsok: ax (tengely, látszik), p (a görbe, rajzolódik), gy (gyökök + feliratok), pos / neg (a szint fölötti / alatti rész
// színezve), jp / jn (+ / − jelek), szv (a szint vonala, ha szint ≠ 0).
function parabola(o) {
  const W = o.w || 760, H = o.h || 440, L = 40, R = 60, T = 24, B = 70;
  const lvl = o.szint || 0, f = o.f, gy = o.gyok || [];
  const px = (x) => L + ((x - o.from) / (o.to - o.from)) * (W - L - R);
  const py = (y) => T + ((o.hi - y) / (o.hi - o.lo)) * (H - T - B);
  const N = 300;
  let xs = []; for (let i = 0; i <= N; i++) xs.push(o.from + ((o.to - o.from) * i) / N);
  xs = xs.concat(gy).sort((a, b) => a - b);
  const vis = xs.filter((x) => f(x) >= o.lo - 1e-9 && f(x) <= o.hi + 1e-9);
  const P = (x) => `${px(x).toFixed(1)} ${py(f(x)).toFixed(1)}`;
  const gorbe = 'M' + vis.map(P).join('L');
  const sg = (x) => { const d = f(x) - lvl; return Math.abs(d) < 1e-9 || gy.some((r) => Math.abs(r - x) < 1e-12) ? 0 : (d > 0 ? 1 : -1); };
  const groups = []; let cur = null, zero = null;
  vis.forEach((x) => {
    const s = sg(x);
    if (s === 0) { if (cur) { cur.pts.push(x); groups.push(cur); cur = null; } zero = x; return; }
    if (!cur || cur.s !== s) { if (cur) groups.push(cur); cur = { s, pts: zero != null ? [zero] : [] }; }
    zero = null; cur.pts.push(x);
  });
  if (cur) groups.push(cur);
  const fill = (s) => groups.filter((g) => g.s === s && g.pts.length > 1).map((g) =>
    `M${px(g.pts[0]).toFixed(1)} ${py(lvl).toFixed(1)}L` + g.pts.map(P).join('L') + `L${px(g.pts[g.pts.length - 1]).toFixed(1)} ${py(lvl).toFixed(1)}Z`).join('');
  const jel = (s) => groups.filter((g) => g.s === s && g.pts.length > 3).map((g) => {
    const a = g.pts[0], b = g.pts[g.pts.length - 1];
    if (px(b) - px(a) < 50) return '';
    const m = (a + b) / 2, dy = Math.min(62, Math.abs(py(f(m)) - py(lvl)) / 2);
    return A.tx(px(m), py(lvl) - s * Math.max(dy, 34), s > 0 ? '+' : '−', 60, { c: s > 0 ? A.TON.green : A.TON.red });
  }).join('');
  const y0 = py(0), xa = L - 20, xb = W - 14;
  let ax = `<path d="M${xa} ${y0}H${xb}M${xb - 22} ${y0 - 12}L${xb} ${y0}L${xb - 22} ${y0 + 12}" stroke="${VON}" stroke-width="4" fill="none"/>`
    + A.tx(xb - 10, y0 - 34, o.tengely || 'x', 40, { c: INK });
  if (o.ytengely) {
    const x0 = px(0);
    ax += `<path d="M${x0} ${H - 20}V${T - 10}M${x0 - 12} ${T + 12}L${x0} ${T - 10}L${x0 + 12} ${T + 12}" stroke="${VON}" stroke-width="4" fill="none"/>`
      + A.tx(x0 + 34, T + 10, o.fuggo || 'y', 40, { c: INK });
    (o.yjel || []).forEach((v) => { ax += `<path d="M${x0 - 10} ${py(v)}H${x0 + 10}" stroke="${VON}" stroke-width="4"/>` + A.tx(x0 - 18, py(v), szam(v), 30, { a: 'end' }); });
    (o.xjel || []).forEach((v) => { ax += `<path d="M${px(v)} ${y0 - 10}V${y0 + 10}" stroke="${VON}" stroke-width="4"/>` + A.tx(px(v), y0 + 32, szam(v), 30); });
  }
  const gyk = gy.map((r, i) => `<circle cx="${px(r)}" cy="${py(lvl)}" r="11" fill="${A.TON.blue}" stroke="#fff" stroke-width="3"/>`
    + A.tx(px(r), py(lvl) + 40 * (o.cimkeFent ? -1 : 1), (o.cimke && o.cimke[i]) || szam(r), 36, { c: A.TON.blue, halo: true })).join('');
  const szv = lvl ? A.resz('szv', `<path d="M${xa} ${py(lvl)}H${xb - 30}" stroke="${A.TON.amber}" stroke-width="4" stroke-dasharray="14 10"/>`
    + A.tx(xb - 40, py(lvl) - 26, o.szintCimke || szam(lvl), 34, { c: A.TON.amber, a: 'end', halo: true }), true) : '';
  return A.svg(W, H,
    A.resz('pos', `<path d="${fill(1)}" fill="${A.C.zold}" fill-opacity="0.7"/>`, true)
    + A.resz('neg', `<path d="${fill(-1)}" fill="${A.C.piros}" fill-opacity="0.7"/>`, true)
    + A.resz('ax', ax) + szv
    + A.resz('p', A.huz(gorbe, A.TON.purple, 7), true)
    + A.resz('gy', gyk, true)
    + A.resz('jp', jel(1), true) + A.resz('jn', jel(-1), true), o.sz || W);
}

// ---- Előjeltáblázat ----
// elojel({ pontok: ['−2', '3'], sorok: [{ nev: 'x − 3', j: ['−', '−', '−', '0', '+'] }, …], ered: { nev, j }, sz })
// A j lista hossza 2k + 1 (intervallum, pont, intervallum, …). Jelek: '+', '−', '0', 'n.é.'.
// Kulcsok: fej (fejléc és rács, látszik), k0 … k2k (a tényezők jelei oszloponként), en (az eredménysor neve),
// e0 … e2k (az eredménysor cellái, háttérrel: cs(id, { szin: [['e0+e4', 'zold']] }) kiemeli).
function elojel(o) {
  const k = o.pontok.length, n = 2 * k + 1, NW = o.nevW || 270, IW = o.iw || 230, PW = o.pw || 120, RH = 82, HH = 82;
  const cw = (c) => (c % 2 === 0 ? IW : PW);
  const cx = []; let x = NW; for (let c = 0; c < n; c++) { cx.push(x); x += cw(c); }
  const W = x + 6, rows = o.sorok.length + 1, H = HH + rows * RH + 6;
  const fejSz = (c) => (c % 2 === 1 ? o.pontok[(c - 1) / 2]
    : c === 0 ? `x &lt; ${o.pontok[0]}` : c === n - 1 ? `x &gt; ${o.pontok[k - 1]}` : `${o.pontok[c / 2 - 1]} &lt; x &lt; ${o.pontok[c / 2]}`);
  const szin = (s) => (s === '+' ? A.TON.green : s === '−' ? A.TON.red : s === 'n.é.' ? A.TON.amber : INK);
  const mer = (s) => (s === 'n.é.' ? 32 : 56);
  let racs = `<rect x="3" y="3" width="${W - 6}" height="${H - 6}" fill="#ffffff" stroke="${VON}" stroke-width="4" rx="10"/>`
    + `<rect x="3" y="3" width="${W - 6}" height="${HH}" fill="${A.C.szurke}" stroke="${VON}" stroke-width="4" rx="10"/>`;
  for (let r = 1; r <= rows; r++) racs += `<path d="M3 ${HH + r * RH - (r === rows ? 0 : 0)}H${W - 3}" stroke="${VON}" stroke-width="${r === rows - 1 ? 5 : 2}"/>`;
  cx.forEach((v) => { racs += `<path d="M${v} 3V${H - 3}" stroke="${VON}" stroke-width="2"/>`; });
  racs += A.tx(NW / 2, HH / 2 + 3, 'x', 40);
  cx.forEach((v, c) => { racs += A.tx(v + cw(c) / 2, HH / 2 + 3, fejSz(c), c % 2 ? 42 : 34); });
  o.sorok.forEach((s, r) => { racs += A.tx(NW / 2, HH + r * RH + RH / 2, s.nev, 40); });
  let body = A.resz('fej', racs);
  for (let c = 0; c < n; c++) {
    let g = '';
    o.sorok.forEach((s, r) => { g += A.tx(cx[c] + cw(c) / 2, HH + r * RH + RH / 2 + 2, s.j[c], mer(s.j[c]), { c: szin(s.j[c]) }); });
    body += A.resz('k' + c, g, true);
  }
  const ey = HH + o.sorok.length * RH;
  body += A.resz('en', A.tx(NW / 2, ey + RH / 2, o.ered.nev, 40, { c: A.TON.purple }), true);
  for (let c = 0; c < n; c++) {
    body += A.resz('e' + c, `<rect data-sz="" x="${cx[c] + 4}" y="${ey + 4}" width="${cw(c) - 8}" height="${RH - 8}" rx="8" fill="#ffffff"/>`
      + A.tx(cx[c] + cw(c) / 2, ey + RH / 2 + 2, o.ered.j[c], mer(o.ered.j[c]), { c: szin(o.ered.j[c]) }), true);
  }
  return A.svg(W, H, body, o.sz || W);
}

// minden oszlop kulcsa egy listában (a cs mutat-jához): oszlopok(5) → ['k0', 'k1', …]
const oszlopok = (n, p = 'k') => Array.from({ length: n }, (_, i) => p + i);

module.exports = { parabola, elojel, oszlopok, szam };
