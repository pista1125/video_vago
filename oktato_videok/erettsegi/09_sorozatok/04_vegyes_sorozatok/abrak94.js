// 9.4 Számtani és mértani sorozat együtt – saját ábrák (az engine-t és a grafikon.js-t nem módosítja).
//   const S = require('../abrak94');
//
// kettos(fent, lent, o)  két sor „szalag”: fent az eredeti tagok (fölöttük zöld ívek, pl. +d), lent a módosított tagok
//                        (alattuk lila ívek, pl. ·q), a két sor között oszloponként függőleges nyíl a módosítással (pl. '+8').
//   fent, lent: ['2', '6', '10'] (lent lehet null: csak egy sor)
//   o.fiv / o.liv: az ívek felirata (szöveg vagy lista), o.mod: a nyilak felirata oszloponként ('' = nincs nyíl)
//   o.fnev / o.lnev: a sorok neve balra (pl. 'számtani'), o.s: dobozszélesség (alap 150), o.g: köz (alap 80)
//   o.latszik: true → minden rész rögtön látszik (alap: csak a felső dobozok)
//   Kulcsok: f0, f1, … (felső doboz), fi0, … (felső ív), m0, … (nyíl), l0, … (alsó doboz), li0, … (alsó ív), fn, ln (sornevek)
// lanc(tagok, o)         négy szám egy sorban; fölötte zöld kapocs az első háromra (o.fent felirat), alatta lila kapocs
//                        az utolsó háromra (o.lent felirat). Kulcsok: b0 … b3, kf (felső kapocs), ka (alsó kapocs)
// kiemelt(n, sel, o)     egy számtani sorozat n tagja kis dobozokban (a₁ … aₙ); a sel-ben megadott sorszámú tagok kiemelhetők,
//                        alattuk a lépések száma (pl. 2d, 6d), fölöttük ·q ívek. Kulcsok: b1 … bn (doboz, színezhető),
//                        d0, d1 (lépés-kapcsok, rejtve), q0, q1 (·q ívek, rejtve)
const A = require('../../../engine/abrak');

const SUB = '₀₁₂₃₄₅₆₇₈₉';
const sub = (n) => String(n).replace(/\d/g, (c) => SUB[c]);
const KEK = A.TON.blue, ZOLD = A.TON.green, LILA = A.TON.purple, PIROS = A.TON.red;
const lista = (v, i) => (Array.isArray(v) ? v[i] : v);
const meret = (t) => (String(t).length > 6 ? 32 : String(t).length > 4 ? 38 : 46);

function ivFent(x1, x2, y, szoveg, szin) {
  const cy = y - 84;
  const ny = `<path d="M${x2 - 14} ${y - 18}L${x2} ${y}L${x2 + 8} ${y - 22}" fill="none" stroke="${szin}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  return A.huz(`M${x1} ${y}Q${(x1 + x2) / 2} ${cy} ${x2} ${y}`, szin, 5) + ny + A.tx((x1 + x2) / 2, y - 62, szoveg, 34, { c: szin, halo: true });
}
function ivLent(x1, x2, y, szoveg, szin) {
  const cy = y + 84;
  const ny = `<path d="M${x2 - 14} ${y + 18}L${x2} ${y}L${x2 + 8} ${y + 22}" fill="none" stroke="${szin}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  return A.huz(`M${x1} ${y}Q${(x1 + x2) / 2} ${cy} ${x2} ${y}`, szin, 5) + ny + A.tx((x1 + x2) / 2, y + 62, szoveg, 34, { c: szin, halo: true });
}
const doboz = (x, y, s, h, t, keret, bg = '#ffffff') => `<rect data-sz="" x="${x}" y="${y}" width="${s}" height="${h}" rx="16" fill="${bg}" stroke="${keret}" stroke-width="5"/>`
  + A.tx(x + s / 2, y + h / 2 + 2, t, meret(t), { c: t === '?' ? PIROS : A.INK });

function kettos(fent, lent, o = {}) {
  const s = o.s || 150, g = o.g ?? 80, n = fent.length, h = 90;
  const L = o.fnev || o.lnev ? 220 : 20;
  const X = (i) => L + i * (s + g);
  const y1 = 110, y2 = lent ? 300 : y1, H = lent ? 500 : 230;
  const W = X(n - 1) + s + 30;
  const r = !o.latszik;
  let b = '';
  fent.forEach((t, i) => { b += A.resz('f' + i, doboz(X(i), y1, s, h, t, KEK)); });
  for (let i = 0; i < n - 1; i++) {
    const l = lista(o.fiv, i);
    if (l) b += A.resz('fi' + i, ivFent(X(i) + s / 2, X(i + 1) + s / 2, y1 - 6, l, ZOLD), r);
  }
  if (o.fnev) b += A.resz('fn', A.tx(L - 24, y1 + h / 2, o.fnev, 36, { a: 'end', c: ZOLD }), r);
  if (lent) {
    lent.forEach((t, i) => {
      const m = lista(o.mod, i);
      if (m) b += A.resz('m' + i, `<path d="M${X(i) + s / 2} ${y1 + h + 10}V${y2 - 14}M${X(i) + s / 2 - 12} ${y2 - 30}L${X(i) + s / 2} ${y2 - 12}L${X(i) + s / 2 + 12} ${y2 - 30}" stroke="${A.TON.amber}" stroke-width="5" fill="none" stroke-linecap="round"/>`
        + A.tx(X(i) + s / 2 + 18, (y1 + h + y2) / 2, m, 36, { a: 'start', c: '#b26a00', halo: true }), r);
      b += A.resz('l' + i, doboz(X(i), y2, s, h, t, LILA, m ? '#fff6dd' : '#ffffff'), r);
    });
    for (let i = 0; i < n - 1; i++) {
      const l = lista(o.liv, i);
      if (l) b += A.resz('li' + i, ivLent(X(i) + s / 2, X(i + 1) + s / 2, y2 + h + 6, l, LILA), r);
    }
    if (o.lnev) b += A.resz('ln', A.tx(L - 24, y2 + h / 2, o.lnev, 36, { a: 'end', c: LILA }), r);
  }
  return A.svg(W, H, b, o.sz || 600);
}

function lanc(tagok, o = {}) {
  const s = o.s || 150, g = o.g ?? 50, h = 90, L = 20, y = 120;
  const X = (i) => L + i * (s + g);
  const W = X(3) + s + 20;
  let b = '';
  tagok.forEach((t, i) => { b += A.resz('b' + i, doboz(X(i), y, s, h, t, i === 1 || i === 2 ? A.TON.amber : KEK, i === 1 || i === 2 ? '#fff6dd' : '#ffffff')); });
  const kx1 = X(0) + 10, kx2 = X(2) + s - 10, ky = y - 16;
  b += A.resz('kf', `<path d="M${kx1} ${ky}V${ky - 26}H${kx2}V${ky}" fill="none" stroke="${ZOLD}" stroke-width="5"/>` + A.tx((kx1 + kx2) / 2, ky - 60, o.fent || 'számtani', 38, { c: ZOLD }), !o.latszik);
  const ax1 = X(1) + 10, ax2 = X(3) + s - 10, ay = y + h + 16;
  b += A.resz('ka', `<path d="M${ax1} ${ay}V${ay + 26}H${ax2}V${ay}" fill="none" stroke="${LILA}" stroke-width="5"/>` + A.tx((ax1 + ax2) / 2, ay + 62, o.lent || 'mértani', 38, { c: LILA }), !o.latszik);
  return A.svg(W, y + h + 110, b, o.sz || 600);
}

function kiemelt(n, sel, o = {}) {
  const s = o.s || 84, g = o.g ?? 14, h = 76, L = 20, y = 130;
  const X = (i) => L + (i - 1) * (s + g);
  const W = X(n) + s + 20;
  let b = '';
  for (let i = 1; i <= n; i++) {
    b += A.resz('b' + i, `<rect data-sz="" x="${X(i)}" y="${y}" width="${s}" height="${h}" rx="12" fill="#ffffff" stroke="${KEK}" stroke-width="4"/>`
      + A.tx(X(i) + s / 2, y + h / 2 + 2, (o.tagok && o.tagok[i - 1]) || 'a' + sub(i), 32));
  }
  for (let j = 0; j < sel.length - 1; j++) {
    const a = sel[j], c = sel[j + 1];
    const x1 = X(a) + s / 2, x2 = X(c) + s / 2, ky = y + h + 14;
    b += A.resz('d' + j, `<path d="M${x1} ${ky}V${ky + 22}H${x2}V${ky}" fill="none" stroke="${ZOLD}" stroke-width="4"/>`
      + A.tx((x1 + x2) / 2, ky + 52, lista(o.dlab, j) || `${c - a}d`, 34, { c: ZOLD }), true);
    b += A.resz('q' + j, ivFent(x1, x2, y - 6, lista(o.qlab, j) || '·q', LILA), true);
  }
  return A.svg(W, y + h + 90, b, o.sz || 600);
}

module.exports = { kettos, lanc, kiemelt, sub };
