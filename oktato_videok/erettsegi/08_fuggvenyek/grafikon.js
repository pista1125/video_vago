// 8. Függvények – közös koordináta-rendszer és függvénygörbe a témakör minden videójához.
// Az engine-t nem módosítja: kész svg-t ad az `abra` elemhez (A.svg, A.resz, A.tx, A.huz).
// Használat a content.js-ből:
//   const G = require('../../grafikon');
//   A.abra('k1', G.koord({ from: -4, to: 6, lo: -3, hi: 7, gorbek: [{ k: 'f', f: (x) => x * x - 2 * x, nev: 'f' }],
//     pontok: [{ k: 'cs', x: 1, y: -1, cimke: 'C(1; −1)' }] }), 'az f grafikonja')
//   … utána: cs('k1', { mutat: ['f'] }) rajzolja a görbét, cs('k1', { mutat: ['cs'] }) a pontot.
//
// koord(o):
//   from, to, lo, hi   a látható tartomány (x: from..to, y: lo..hi)
//   w, h, sz           a rajz mérete (alap: 760 × 520) és a megjelenítési szélesség
//   racs               rácsvonalak egységenként (alap: true, ha a tartomány legfeljebb 16 egység)
//   lepes, lepesX, lepesY  a tengelyfeliratok lépésköze (alap: 1, nagy tartománynál tengelyenként automatikus)
//   xnev, ynev         a tengelyek neve (alap: 'x', 'y')
//   gorbek: [{ k, f, szin, w, szag, from, to, nev, nevX, latszik }]
//       k: kulcs (rejtett, `mutat`-tal rajzolódik ki), f: a függvény (NaN / Infinity / értelmezetlen helyen szakad),
//       szin: 'kek' | 'lila' | 'piros' | 'zold' | 'sarga' | hex, szag: szaggatott (pl. az eltolás előtti alak),
//       from/to: csak ezen a szakaszon (pl. ha az értelmezési tartomány szűkebb), nev: felirat a görbe utolsó látható pontjánál
//       (nevX: más hely; ha két görbe neve egymásra kerülne, adj meg nevX-et)
//   pontok: [{ k, x, y, cimke, szin, ures, latszik, fent }]   kitüntetett pontok (ures: üres karika = nem része)
//   vonalak: [{ k, x1, y1, x2, y2, szin, szag }]              segédvonalak (pl. vetítés a tengelyre, aszimptota)
//   sav: [{ k, x1, x2, szin }]                                 függőleges sáv (pl. értelmezési tartomány, intervallum)
// Kulcsok: ax (tengelyek és rács, látszik), a görbék, pontok, vonalak, sávok saját kulcsai (rejtve, hacsak latszik: true).
const A = require('../../engine/abrak');

const VON = A.VON, INK = A.INK;
const SZIN = { kek: A.TON.blue, lila: A.TON.purple, piros: A.TON.red, zold: A.TON.green, sarga: A.TON.amber };
const szin = (s, d) => SZIN[s] || s || d;
const szam = (v) => String(Math.round(v * 1000) / 1000).replace('.', ',').replace('-', '−');

function koord(o) {
  const W = o.w || 760, H = o.h || 520, L = 30, R = 50, T = 30, B = 40;
  const px = (x) => L + ((x - o.from) / (o.to - o.from)) * (W - L - R);
  const py = (y) => T + ((o.hi - y) / (o.hi - o.lo)) * (H - T - B);
  const lep = (span) => (span <= 16 ? 1 : span <= 40 ? 5 : span <= 100 ? 10 : Math.pow(10, Math.floor(Math.log10(span / 4))));
  const lx = o.lepesX || o.lepes || lep(o.to - o.from), ly = o.lepesY || o.lepes || lep(o.hi - o.lo);
  const racs = o.racs != null ? o.racs : Math.max(o.to - o.from, o.hi - o.lo) <= 16;
  const x0 = Math.min(Math.max(px(0), L), W - R), y0 = Math.min(Math.max(py(0), T), H - B);
  let ax = '';
  if (racs) {
    for (let x = Math.ceil(o.from); x <= o.to; x++) ax += `<path d="M${px(x)} ${T}V${H - B}" stroke="#dfe5f3" stroke-width="2"/>`;
    for (let y = Math.ceil(o.lo); y <= o.hi; y++) ax += `<path d="M${L} ${py(y)}H${W - R}" stroke="#dfe5f3" stroke-width="2"/>`;
  }
  ax += `<path d="M${L - 10} ${y0}H${W - 14}M${W - 36} ${y0 - 12}L${W - 14} ${y0}L${W - 36} ${y0 + 12}" stroke="${VON}" stroke-width="4" fill="none"/>`
    + `<path d="M${x0} ${H - B + 14}V${T - 20}M${x0 - 12} ${T + 2}L${x0} ${T - 20}L${x0 + 12} ${T + 2}" stroke="${VON}" stroke-width="4" fill="none"/>`
    + A.tx(W - 24, y0 - 30, o.xnev || 'x', 36) + A.tx(x0 + 30, T - 6, o.ynev || 'y', 36);
  const jel = (v) => Math.abs(v) > 1e-9;
  for (let x = Math.ceil(o.from / lx) * lx; x <= o.to - lx / 2; x += lx) if (jel(x))
    ax += `<path d="M${px(x)} ${y0 - 8}V${y0 + 8}" stroke="${VON}" stroke-width="3"/>` + A.tx(px(x), y0 + 26, szam(x), 26, { c: '#5a6478', halo: true });
  for (let y = Math.ceil(o.lo / ly) * ly; y <= o.hi - ly / 2; y += ly) if (jel(y))
    ax += `<path d="M${x0 - 8} ${py(y)}H${x0 + 8}" stroke="${VON}" stroke-width="3"/>` + A.tx(x0 - 14, py(y), szam(y), 26, { a: 'end', c: '#5a6478', halo: true });
  ax += A.tx(x0 - 16, y0 + 24, '0', 26, { a: 'end', c: '#5a6478' });

  let body = A.resz('ax', ax);
  (o.sav || []).forEach((s) => {
    body += A.resz(s.k, `<rect x="${px(s.x1)}" y="${T}" width="${px(s.x2) - px(s.x1)}" height="${H - B - T}" fill="${szin(s.szin, A.C.sarga)}" fill-opacity="0.45"/>`, !s.latszik);
  });
  (o.vonalak || []).forEach((v) => {
    body += A.resz(v.k, `<path d="M${px(v.x1)} ${py(v.y1)}L${px(v.x2)} ${py(v.y2)}" stroke="${szin(v.szin, A.TON.amber)}" stroke-width="4" ${v.szag !== false ? 'stroke-dasharray="12 9"' : ''} fill="none"/>`, !v.latszik);
  });
  (o.gorbek || []).forEach((g) => {
    const a = Math.max(g.from != null ? g.from : o.from, o.from), b = Math.min(g.to != null ? g.to : o.to, o.to);
    const N = g.n || 600, d = []; let nyitott = false, elozo = null, utolso = null;
    const kilog = (y) => !isFinite(y) || y < o.lo - (o.hi - o.lo) * 0.02 || y > o.hi + (o.hi - o.lo) * 0.02;
    for (let i = 0; i <= N; i++) {
      const x = a + ((b - a) * i) / N, y = g.f(x);
      if (kilog(y) || (elozo != null && Math.abs(y - elozo) > (o.hi - o.lo) * 0.5)) { nyitott = false; elozo = kilog(y) ? null : y; if (!kilog(y)) { d.push(`M${px(x).toFixed(1)} ${py(y).toFixed(1)}`); nyitott = true; } continue; }
      d.push(`${nyitott ? 'L' : 'M'}${px(x).toFixed(1)} ${py(y).toFixed(1)}`); nyitott = true; elozo = y; if (y >= o.lo && y <= o.hi) utolso = x;
    }
    const sz = szin(g.szin, A.TON.purple);
    let s = A.huz(d.join(''), sz, g.w || 6, g.szag ? 'stroke-dasharray="14 10"' : '');
    if (g.nev) {
      const nx = g.nevX != null ? g.nevX : utolso != null ? Math.min(utolso, b - (b - a) * 0.04) : b, ny = g.f(nx);
      if (isFinite(ny)) s += A.tx(px(nx) + 8, Math.min(Math.max(py(ny) - 30, T + 10), H - B - 10), g.nev, 34, { c: sz, a: 'start', halo: true });
    }
    body += A.resz(g.k, s, !g.latszik);
  });
  (o.pontok || []).forEach((p) => {
    const c = szin(p.szin, A.TON.blue);
    body += A.resz(p.k, `<circle cx="${px(p.x)}" cy="${py(p.y)}" r="10" fill="${p.ures ? '#ffffff' : c}" stroke="${c}" stroke-width="4"/>`
      + (p.cimke ? A.tx(px(p.x) + (p.bal ? -16 : 16), py(p.y) + (p.fent === false ? 30 : -30), p.cimke, 30, { c, a: p.bal ? 'end' : 'start', halo: true }) : ''), !p.latszik);
  });
  return A.svg(W, H, body, o.sz || W);
}

module.exports = { koord };
