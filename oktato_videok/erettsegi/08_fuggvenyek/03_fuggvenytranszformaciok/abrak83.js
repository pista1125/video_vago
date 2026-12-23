// 8.3 Függvénytranszformációk – saját kiegészítés a közös grafikon.js-hez (az engine-t és a grafikon.js-t nem módosítja).
//   const T = require('../abrak83');
//
// T.graf(o)   ugyanaz, mint G.koord(o), és még:
//   nyilak: [{ k, x1, y1, x2, y2, szin, latszik }]   szaggatott nyíl hegyes véggel (az elmozdulás iránya: a régi pontból az újba);
//            a nyíl a két végpont karikájánál rövidebb, hogy ne takarja őket. Rejtve, hacsak latszik: true.
//   feliratok: [{ k, x, y, s, szin, m, a, latszik }]   szöveg a koordináta-rendszerben (x, y egységben); rejtve, hacsak latszik: true
// T.negy(L, o)  négy kis grafikon egymás mellett (feleletválasztós feladat), alattuk A, B, C, D betű.
//   L: négy G.koord-beállítás (a görbéik látszanak); o.jo: a helyes betű indexe (0–3) → kulcs 'jo' (zöld keret, rejtve),
//   o.h: egy kép magassága (alap: négyzetes rács az első kép tartományából)
//   o.rossz: [indexek] → kulcsok 'x0' … 'x3' (piros ✗ a kép fölött, rejtve); o.sz: a teljes szélesség (alap 1500); o.ketsor: 2 × 2 elrendezés
const A = require('../../../engine/abrak');
const G = require('../grafikon');

const SZIN = { kek: A.TON.blue, lila: A.TON.purple, piros: A.TON.red, zold: A.TON.green, sarga: A.TON.amber };
const szin = (s, d) => SZIN[s] || s || d;

function graf(o) {
  const svg = G.koord(o);
  const W = o.w || 760, H = o.h || 520, L = 30, R = 50, T = 30, B = 40;
  const px = (x) => L + ((x - o.from) / (o.to - o.from)) * (W - L - R);
  const py = (y) => T + ((o.hi - y) / (o.hi - o.lo)) * (H - T - B);
  let extra = '';
  (o.nyilak || []).forEach((n) => {
    const c = szin(n.szin, A.TON.amber);
    let x1 = px(n.x1), y1 = py(n.y1), x2 = px(n.x2), y2 = py(n.y2);
    const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, r = 16;
    x1 += ux * r; y1 += uy * r; x2 -= ux * r; y2 -= uy * r;
    const fi = Math.atan2(y2 - y1, x2 - x1), Lh = 24, s = 0.45;
    const h1 = [x2 - Lh * Math.cos(fi - s), y2 - Lh * Math.sin(fi - s)], h2 = [x2 - Lh * Math.cos(fi + s), y2 - Lh * Math.sin(fi + s)];
    const xe = x2 - ux * Lh * 0.6, ye = y2 - uy * Lh * 0.6;
    extra += A.resz(n.k, `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${xe.toFixed(1)} ${ye.toFixed(1)}" stroke="${c}" stroke-width="5" stroke-dasharray="12 8" fill="none"/>`
      + `<path d="M${h1[0].toFixed(1)} ${h1[1].toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${h2[0].toFixed(1)} ${h2[1].toFixed(1)}Z" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`, !n.latszik);
  });
  (o.feliratok || []).forEach((f) => {
    extra += A.resz(f.k, A.tx(px(f.x), py(f.y), f.s, f.m || 30, { c: szin(f.szin, A.INK), a: f.a || 'middle', halo: true }), !f.latszik);
  });
  return svg.replace(/<\/svg>$/, extra + '</svg>');
}

function negy(L, o = {}) {
  const g0 = L[0], w = 760, h = o.h || Math.round(((g0.hi - g0.lo) * 680) / (g0.to - g0.from)) + 70, gap = 40, oszl = o.ketsor ? 2 : 4, Wt = oszl * w + (oszl - 1) * gap, Ht = (o.ketsor ? 2 : 1) * (h + 110);
  let body = '';
  L.forEach((g, i) => {
    const x0 = (i % oszl) * (w + gap), y0 = Math.floor(i / oszl) * (h + 110);
    const belso = graf({ ...g, w, h, sz: w }).replace(/^<svg /, `<svg x="${x0}" y="${y0 + 70}" `);
    body += `<rect x="${x0 + 4}" y="${y0 + 74}" width="${w - 8}" height="${h - 8}" fill="#ffffff" stroke="#c9d3ea" stroke-width="4" rx="10"/>` + belso
      + A.tx(x0 + w / 2, y0 + 34, 'ABCD'[i] + ')', 56, { c: A.INK });
    if (o.rossz && o.rossz.includes(i)) body += A.resz('x' + i, A.tx(x0 + w / 2, y0 + 70 + h / 2, '✗', 260, { c: A.TON.red, halo: true }), true);
  });
  if (o.jo != null) body += A.resz('jo', `<rect x="${(o.jo % oszl) * (w + gap) - 6}" y="${Math.floor(o.jo / oszl) * (h + 110)}" width="${w + 12}" height="${h + 82}" fill="none" stroke="${A.TON.green}" stroke-width="14" rx="18"/>`, true);
  return A.svg(Wt, Ht, body, o.sz || 1500);
}

module.exports = { graf, negy };
