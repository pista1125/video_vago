// 9.2 Számtani sorozat – saját ábrák (az engine-t és a grafikon.js-t nem módosítja).
//   const S = require('../abrak92');
//
// szalag(tagok, o)   a sorozat „szalagja”: a tagok dobozokban egymás mellett, alattuk a sorszám (a₁, a₂, …),
//                    a dobozok között ívelt nyíl a különbséggel (+d).
//   tagok: ['3', '7', '11', …] (szöveg; '?' is lehet)        o.nev: a sorszám-feliratok (alap: a₁, a₂, …), o.d: az ívek felirata (szöveg vagy lista)
//   o.s: doboz szélessége (alap 130), o.g: köz (alap 56), o.ivek: true → az ívek rögtön látszanak (alap: rejtve)
//   o.rejt: [i, …] → ezek a dobozok rejtve indulnak, o.also: felirat az ívek alatt (pl. '4 lépés'), kulcs: 'lep'
//   Kulcsok: b0, b1, … (doboz, színezhető), i0, i1, … (az i. és az i+1. doboz közötti ív), lep
// gauss()            1 + 2 + … + 100 kétszer: előre (f) és visszafelé (v), alatta az oszlopösszegek (o0 … o8, mind 101),
//                    a „100 darab 101-es oszlop” felirat (db). A 0. és az utolsó oszlop kerete színezhető: k0 … k8.
// oszlopok(tagok, o) a tagok oszlopokként (kék, b), fölöttük a fejjel lefelé fordított másolat (sárga, r, rejtve):
//                    együtt egy n × (a₁ + aₙ) téglalap. Kulcsok: b, r, m (a magasság felirata), sz (a szélesség felirata)
const A = require('../../../engine/abrak');

const SUB = '₀₁₂₃₄₅₆₇₈₉';
const sub = (n) => String(n).replace(/\d/g, (c) => SUB[c]);
const KEK = A.TON.blue, ZOLD = A.TON.green, LILA = A.TON.purple;

function szalag(tagok, o = {}) {
  const s = o.s || 130, g = o.g ?? 56, n = tagok.length, h = 100, top = 110, w = n * s + (n - 1) * g + 40;
  const X = (i) => 20 + i * (s + g);
  const nev = o.nev || tagok.map((_, i) => 'a' + sub(i + 1));
  const dl = (i) => (Array.isArray(o.d) ? o.d[i] : o.d || '+d');
  let b = '';
  for (let i = 0; i < n - 1; i++) {
    const x1 = X(i) + s / 2, x2 = X(i + 1) + s / 2, y = top - 6, cy = top - 90;
    const ny = `<path d="M${x2 - 14} ${y - 18}L${x2} ${y}L${x2 + 8} ${y - 22}" fill="none" stroke="${ZOLD}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    b += A.resz('i' + i, A.huz(`M${x1} ${y}Q${(x1 + x2) / 2} ${cy} ${x2} ${y}`, ZOLD, 5) + ny
      + A.tx((x1 + x2) / 2, top - 70, dl(i), 34, { c: ZOLD, halo: true }), !o.ivek);
  }
  tagok.forEach((t, i) => {
    b += A.resz('b' + i, `<rect data-sz="" x="${X(i)}" y="${top}" width="${s}" height="${h}" rx="16" fill="#ffffff" stroke="${t === '?' ? A.TON.red : KEK}" stroke-width="5"/>`
      + A.tx(X(i) + s / 2, top + h / 2 + 2, t, String(t).length > 4 ? 36 : 46, { c: t === '?' ? A.TON.red : A.INK })
      + A.tx(X(i) + s / 2, top + h + 34, nev[i], 32, { c: '#5a6788' }), (o.rejt || []).includes(i));
  });
  if (o.also) b += A.resz('lep', A.tx(w / 2, top + h + 84, o.also, 36, { c: LILA }), true);
  return A.svg(w, top + h + (o.also ? 112 : 56), b, o.sz);
}

function gauss() {
  const fent = ['1', '2', '3', '4', '…', '97', '98', '99', '100'], lent = ['100', '99', '98', '97', '…', '4', '3', '2', '1'];
  const L = 150, cw = 104, y1 = 70, y2 = 150, y3 = 250, w = L + fent.length * cw + 20;
  const cx = (i) => L + i * cw + cw / 2;
  let b = A.tx(70, y1, 'S =', 44, { c: KEK }) + A.resz('vs', A.tx(70, y2, 'S =', 44, { c: '#c77700' }), true);
  b += A.resz('f', fent.map((t, i) => A.tx(cx(i), y1, t, 42) + (i < fent.length - 1 ? A.tx(cx(i) + cw / 2, y1, '+', 30, { c: '#8a94b0' }) : '')).join(''));
  b += A.resz('v', lent.map((t, i) => A.tx(cx(i), y2, t, 42, { c: '#9a5b00' }) + (i < lent.length - 1 ? A.tx(cx(i) + cw / 2, y2, '+', 30, { c: '#8a94b0' }) : '')).join(''), true);
  fent.forEach((t, i) => {
    if (t === '…') return;
    b += A.resz('k' + i, `<rect data-sz="" x="${cx(i) - 44}" y="${y1 - 40}" width="88" height="${y2 - y1 + 80}" rx="18" fill="#ffffff00" stroke="${ZOLD}" stroke-width="5"/>`, true);
    b += A.resz('o' + i, `<path d="M${cx(i)} ${y2 + 40}V${y3 - 34}" stroke="${ZOLD}" stroke-width="4"/>` + A.tx(cx(i), y3, '101', 40, { c: ZOLD }), true);
  });
  b += A.resz('db', A.tx(w / 2, y3 + 80, '2S = 100 · 101   ⟶   S = 5050', 46, { c: LILA }), true);
  return A.svg(w, y3 + 120, b);
}

function oszlopok(tagok, o = {}) {
  const n = tagok.length, u = o.u || 22, bw = o.bw || 100, g = 12, ossz = tagok[0] + tagok[n - 1];
  const L = 70, T = 30, H = ossz * u, w = L + n * (bw + g) + 140;
  const X = (i) => L + i * (bw + g);
  let kek = '', sarga = '';
  tagok.forEach((v, i) => {
    kek += `<rect x="${X(i)}" y="${T + H - v * u}" width="${bw}" height="${v * u}" fill="${A.C.kek}" stroke="${KEK}" stroke-width="4"/>`
      + A.tx(X(i) + bw / 2, T + H - v * u / 2, v, 40);
    const r = tagok[n - 1 - i];
    sarga += `<rect x="${X(i)}" y="${T}" width="${bw}" height="${r * u}" fill="${A.C.sarga}" stroke="#c77700" stroke-width="4"/>`
      + A.tx(X(i) + bw / 2, T + r * u / 2, r, 40, { c: '#9a5b00' });
  });
  const jx = X(n - 1) + bw + 24;
  const m = `<path d="M${jx} ${T}H${jx + 16}V${T + H}H${jx}" fill="none" stroke="${LILA}" stroke-width="4"/>` + A.tx(jx + 64, T + H / 2, ossz, 46, { c: LILA });
  const sz = `<path d="M${L} ${T + H + 20}V${T + H + 34}H${X(n - 1) + bw}V${T + H + 20}" fill="none" stroke="${LILA}" stroke-width="4"/>`
    + A.tx((L + X(n - 1) + bw) / 2, T + H + 70, `${n} oszlop`, 40, { c: LILA });
  return A.svg(w, T + H + 100, A.resz('b', kek) + A.resz('r', sarga, true) + A.resz('m', m, true) + A.resz('sz', sz, true), o.sz);
}

module.exports = { szalag, gauss, oszlopok, sub };
