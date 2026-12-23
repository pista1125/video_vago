// 9.1 A sorozat fogalma – saját ábrák (az engine-t és a 08_fuggvenyek/grafikon.js-t nem módosítja).
//   const S = require('../abrak91');
//
// szalag(tagok, o)   a sorozat „szalagja”: a tagok dobozokban egymás mellett, fölöttük a sorszám (a₁, a₂, …)
//   tagok: ['3', '5', '9', …] (szöveg); o: { s: doboz szélessége (150), betu: 'a', rejt: true = a dobozok rejtve (mutat: 'd0' …), vagy a rejtett dobozok listája ([6, 7]),
//          ivek: [{ k, a, b, cimke, lent, szin }]   ívelt nyíl az a. dobozból a b. dobozba (0-tól számozva), cimke az ív tetején,
//          ny: ['+2', '+4', …]                     rövidítés: ívek i → i + 1 között, kulcsuk y0, y1, …,
//          pont3: true                              a végén „…”, idx: false = nincs sorszám, sz: megjelenítési szélesség }
//   Kulcsok: d0, d1, … (doboz + érték + sorszám), y0 … (ívek, rejtve), k0, k1, … (kiemelő keret, rejtve), veg (a „…”).
// pontsor(o)          a sorozat grafikonja: G.koord pontokkal (n; aₙ). o = G.koord-paraméterek, továbbá
//   f: (n) => aₙ, n1, n2 (alap: 1 … o.to), szin, cimkek: true = az értékek a pontok fölött,
//   korlat: [{ k, y, cimke, szin, lent }]  vízszintes szaggatott egyenes felirattal (rejtve), hsav: { k, y1, y2, szin } vízszintes sáv (rejtve),
//   vonal: { k, szin }  a pontokat összekötő (tilos!) folytonos görbe, rejtve.
//   Kulcsok: ax, p1 … pN (rejtve), illetve a fentiek. A pontok egyszerre: S.mind('p', 1, 8) = 'p1+p2+…+p8'.
// harom(lista, o)     három kis pontgrafikon egymás mellett, alattuk felirattal; lista: [{ cim, o: pontsor-paraméterek }]
//   Kulcsok: v0, v1, v2 (látszanak; a pontok m0_p1 …, rejtve) – S.mind('m0_p', 1, 6).
const A = require('../../../engine/abrak');
const G = require('../../08_fuggvenyek/grafikon');

const SZIN = { kek: A.TON.blue, lila: A.TON.purple, piros: A.TON.red, zold: A.TON.green, sarga: A.TON.amber };
const szin = (s, d) => SZIN[s] || s || d;
const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉', n: 'ₙ', '+': '₊', '−': '₋', k: 'ₖ' };
const sub = (s) => String(s).split('').map((c) => SUB[c] || c).join('');
const mind = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => p + (a + i)).join('+');

function szalag(tagok, o = {}) {
  const s = o.s || 150, h = 110, koz = 26, top = 150, L = 20;
  const n = tagok.length, W = L * 2 + n * s + (n - 1) * koz + (o.pont3 ? koz + 90 : 0);
  const vanLent = (o.ivek || []).some((v) => v.lent);
  const H = top + h + 60 + (vanLent ? 110 : 0);
  const x = (i) => L + i * (s + koz);
  const betu = o.betu || 'a';
  let body = '';
  tagok.forEach((t, i) => {
    body += A.resz('d' + i, `<rect data-sz="" x="${x(i)}" y="${top}" width="${s}" height="${h}" rx="18" fill="#ffffff" stroke="${A.VON}" stroke-width="5"/>`
      + A.tx(x(i) + s / 2, top + h / 2, t, o.m || 50)
      + (o.idx === false ? '' : A.tx(x(i) + s / 2, top + h + 34, betu + sub(i + 1), 36, { c: '#5a6478' })), o.rejt === true || (Array.isArray(o.rejt) && o.rejt.includes(i)));
    body += A.resz('k' + i, `<rect x="${x(i) - 9}" y="${top - 9}" width="${s + 18}" height="${h + 18}" rx="24" fill="none" stroke="${A.TON.amber}" stroke-width="8"/>`, true);
  });
  if (o.pont3) body += A.resz('veg', A.tx(x(n) + 30, top + h / 2, '…', 60), o.rejt === true);
  const ivek = (o.ivek || []).concat((o.ny || []).map((c, i) => (c == null ? null : { k: 'y' + i, a: i, b: i + 1, cimke: c }))).filter(Boolean);
  ivek.forEach((v) => {
    const c = szin(v.szin, A.TON.purple);
    const x1 = x(v.a) + s / 2 + (v.b > v.a ? 14 : -14), x2 = x(v.b) + s / 2 - (v.b > v.a ? 14 : -14);
    const y0 = v.lent ? top + h + 58 : top - 6, mag = (v.lent ? 1 : -1) * (40 + 26 * Math.abs(v.b - v.a));
    const xm = (x1 + x2) / 2, ym = y0 + mag;
    const d = `M${x1} ${y0}Q${xm} ${ym + mag * 0.5} ${x2} ${y0}`;
    const ir = v.lent ? -1 : 1;   // a nyílhegy iránya
    const hegy = `<path d="M${x2 - 14} ${y0 - 16 * ir}L${x2} ${y0}L${x2 + 6} ${y0 - 20 * ir}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    body += A.resz(v.k, A.huz(d, c, 5) + hegy + (v.cimke ? A.tx(xm, ym + (v.lent ? 14 : -14), v.cimke, 36, { c, halo: true }) : ''), true);
  });
  return A.svg(W, H, body, o.sz || Math.min(W, 1600));
}

function geo(o) {
  const W = o.w || 760, H = o.h || 520, L = 30, R = 50, T = 30, B = 40;
  return { W, H, T, B, L, R,
    px: (x) => L + ((x - o.from) / (o.to - o.from)) * (W - L - R),
    py: (y) => T + ((o.hi - y) / (o.hi - o.lo)) * (H - T - B) };
}

const fmt = (v) => String(Math.round(v * 100) / 100).replace('.', ',').replace('-', '−');

function pontsor(o) {
  const n1 = o.n1 || 1, n2 = o.n2 || Math.floor(o.to - 0.5);
  const c = o.szin || 'kek';
  const pontok = [];
  for (let n = n1; n <= n2; n++) {
    const y = o.f(n);
    pontok.push({ k: 'p' + n, x: n, y, szin: c, cimke: o.cimkek ? fmt(y) : undefined, fent: o.alul && o.alul(n) ? false : undefined });
  }
  const vonalak = (o.korlat || []).map((v) => ({ k: v.k, x1: o.from, y1: v.y, x2: o.to, y2: v.y, szin: v.szin || 'sarga' }));
  const gorbek = o.vonal ? [{ k: o.vonal.k, f: o.vonal.f || o.f, from: n1, to: n2, szin: o.vonal.szin || 'piros', w: 4 }] : [];
  let s = G.koord({ sz: 640, ...o, pontok: pontok.concat(o.pontok || []), vonalak: (o.vonalak || []).concat(vonalak), gorbek: (o.gorbek || []).concat(gorbek) });
  const g = geo(o);
  let extra = '';
  if (o.hsav) {
    const y1 = g.py(o.hsav.y2), y2 = g.py(o.hsav.y1);
    extra += A.resz(o.hsav.k, `<rect x="${g.L}" y="${y1}" width="${g.W - g.L - g.R}" height="${y2 - y1}" fill="${szin(o.hsav.szin, A.C.sarga)}" fill-opacity="0.35"/>`, true);
  }
  (o.korlat || []).forEach((v) => {
    if (v.cimke) extra += A.resz(v.k + 'c', A.tx(g.W - g.R - 6, g.py(v.y) + (v.lent ? 62 : -24), v.cimke, 30, { c: szin(v.szin, A.TON.amber), a: 'end', halo: true }), true);
  });
  // a sáv a tengelyek mögé kerüljön: a rajz elejére
  if (extra) s = s.replace(/(<svg [^>]*>)/, `$1${extra}`);
  return s;
}

function harom(lista, o = {}) {
  const w = 460, h = 380, koz = 40, lab = 70;
  let body = '';
  lista.forEach((e, i) => {
    const x0 = i * (w + koz);
    const s = pontsor({ w, h, racs: false, xnev: 'n', ynev: 'aₙ', ...e.o })
      .replace(/^<svg [^>]*viewBox="([^"]*)">/, `<svg x="${x0}" y="0" width="${w}" height="${h}" viewBox="$1">`)
      .replace(/data-k="([^"]*)"/g, `data-k="m${i}_$1"`);
    body += A.resz('v' + i, `<rect x="${x0}" y="0" width="${w}" height="${h}" fill="#ffffff" stroke="#c9d3ea" stroke-width="3"/>` + s
      + A.tx(x0 + w / 2, h + lab / 2 + 4, e.cim, 38, { c: szin(e.szin, A.INK) }));
  });
  const W = lista.length * w + (lista.length - 1) * koz;
  return `<svg width="${o.sz || 1500}" height="${Math.round((h + lab + 16) * (o.sz || 1500) / (W + 20))}" viewBox="-10 -10 ${W + 20} ${h + lab + 16}">${body}</svg>`;
}

module.exports = { szalag, pontsor, harom, mind, sub, geo };
