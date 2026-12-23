// 9.3 Mértani sorozat – saját ábrák (az engine-t és a 08_fuggvenyek/grafikon.js-t nem módosítja).
//   const M = require('../abrak93');
//
// szalag(tagok, o)   a sorozat „szalagja”: a tagok dobozokban egymás mellett, alattuk a sorszám (a₁, a₂, …),
//                    a dobozok között fent ívelt nyíl a hányadossal (· q).
//   tagok: ['3', '6', '12', …] (szöveg; a '?' piros)      o.nev: a sorszámok (alap: a₁, a₂, …), o.d: az ívek felirata (szöveg vagy lista, alap '· q')
//   o.s: doboz szélessége (alap 140), o.g: köz (alap 60), o.ivek: true → a felső ívek rögtön látszanak (alap: rejtve)
//   o.rejt: [i, …] → ezek a dobozok rejtve indulnak, o.pont3: a végén „…”
//   o.lent: [{ k, a, b, cimke }] → alsó ív az a. dobozból a b.-be (0-tól), felirattal (rejtve), pl. ugrás három lépéssel: '· q³'
//   Kulcsok: b0, b1, … (doboz, színezhető), i0, i1, … (az i. és az i+1. doboz közötti ív), k0, k1, … (sárga kiemelő keret, rejtve), veg, az alsó ívek kulcsai
// sakk()             8 × 8-as sakktábla. Kulcsok: tabla (látszik), m0 … m3 (az első négy mező szemszáma: 1, 2, 4, 8), m63 (az utolsó mező: 2⁶³), sor (az első sor kiemelése)
// labda()            a pattogó labda útja (2020. okt. emelt 4. a): ejtés 1 m-ről, utána 0,84-szeres visszapattanások.
//   Kulcsok: asztal (látszik), ejt (az ejtés), p1, p2, p3 (pattanások), c1, c2, c3 (a magasságok feliratai), tov (a „…”), le (az 1. asztalra érkezés jele)
// teglalapok()       a 3⁻ˣ grafikonja alá írt egységnyi szélességű téglalapok (2022. okt. emelt 7. c).
//   Kulcsok: ax (látszik), g (a görbe), t1 … t4 (a téglalapok a felirattal), tov (a „…”)
const A = require('../../../engine/abrak');

const SUB = '₀₁₂₃₄₅₆₇₈₉';
const sub = (n) => String(n).replace(/\d/g, (c) => SUB[c]);
const KEK = A.TON.blue, LILA = A.TON.purple, ZOLD = A.TON.green, SARGA = A.TON.amber;

function szalag(tagok, o = {}) {
  const s = o.s || 140, g = o.g ?? 60, n = tagok.length, h = 100, top = 120;
  const lent = o.lent || [];
  const X = (i) => 20 + i * (s + g);
  const w = X(n - 1) + s + 20 + (o.pont3 ? 110 : 0);
  const nev = o.nev || tagok.map((_, i) => 'a' + sub(i + 1));
  const dl = (i) => (Array.isArray(o.d) ? o.d[i] : o.d || '· q');
  const yAl = top + h + 58;
  const H = yAl + (lent.length ? 150 : 0);
  let b = '';
  for (let i = 0; i < n - 1; i++) {
    if (dl(i) == null) continue;
    const x1 = X(i) + s / 2 + 10, x2 = X(i + 1) + s / 2 - 10, y = top - 6, cy = top - 95;
    const ny = `<path d="M${x2 - 15} ${y - 17}L${x2} ${y}L${x2 + 7} ${y - 22}" fill="none" stroke="${LILA}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    b += A.resz('i' + i, A.huz(`M${x1} ${y}Q${(x1 + x2) / 2} ${cy} ${x2} ${y}`, LILA, 5) + ny
      + A.tx((x1 + x2) / 2, top - 72, dl(i), 34, { c: LILA, halo: true }), !o.ivek);
  }
  tagok.forEach((t, i) => {
    const kerdes = t === '?';
    b += A.resz('b' + i, `<rect data-sz="" x="${X(i)}" y="${top}" width="${s}" height="${h}" rx="16" fill="#ffffff" stroke="${kerdes ? A.TON.red : KEK}" stroke-width="5"/>`
      + A.tx(X(i) + s / 2, top + h / 2 + 2, t, String(t).length > 5 ? 32 : String(t).length > 3 ? 38 : 46, { c: kerdes ? A.TON.red : A.INK })
      + A.tx(X(i) + s / 2, top + h + 32, nev[i], 32, { c: '#5a6788' }), (o.rejt || []).includes(i));
    b += A.resz('k' + i, `<rect x="${X(i) - 9}" y="${top - 9}" width="${s + 18}" height="${h + 18}" rx="22" fill="none" stroke="${SARGA}" stroke-width="8"/>`, true);
  });
  if (o.pont3) b += A.resz('veg', A.tx(X(n - 1) + s + 70, top + h / 2, '…', 60));
  lent.forEach((v) => {
    const x1 = X(v.a) + s / 2, x2 = X(v.b) + s / 2, y = yAl, cy = yAl + 150;
    const ny = `<path d="M${x2 - 15} ${y + 17}L${x2} ${y}L${x2 + 7} ${y + 22}" fill="none" stroke="${ZOLD}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    b += A.resz(v.k, A.huz(`M${x1} ${y}Q${(x1 + x2) / 2} ${cy} ${x2} ${y}`, ZOLD, 5) + ny
      + A.tx((x1 + x2) / 2, yAl + 112, v.cimke, 38, { c: ZOLD, halo: true }), true);
  });
  return A.svg(w, H, b, o.sz);
}

function sakk() {
  const c = 66, L = 20, T = 20, W = L * 2 + 8 * c, H = T * 2 + 8 * c;
  let t = '';
  // a tábla: a bal alsó mező (a1) sötét; a számozás a bal alsó saroktól jobbra, soronként felfelé
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const sot = (r + f) % 2 === 0;
    t += `<rect x="${L + f * c}" y="${T + (7 - r) * c}" width="${c}" height="${c}" fill="${sot ? '#b58863' : '#f0d9b5'}"/>`;
  }
  t += `<rect x="${L}" y="${T}" width="${8 * c}" height="${8 * c}" fill="none" stroke="${A.VON}" stroke-width="5"/>`;
  const mx = (f) => L + f * c + c / 2, my = (r) => T + (7 - r) * c + c / 2;
  let b = A.resz('tabla', t);
  b += A.resz('sor', `<rect x="${L - 4}" y="${T + 7 * c - 4}" width="${8 * c + 8}" height="${c + 8}" fill="none" stroke="${SARGA}" stroke-width="7"/>`, true);
  ['1', '2', '4', '8'].forEach((v, f) => {
    b += A.resz('m' + f, `<circle cx="${mx(f)}" cy="${my(0)}" r="26" fill="#ffffff" stroke="${KEK}" stroke-width="4"/>` + A.tx(mx(f), my(0) + 1, v, 30, { c: KEK }), true);
  });
  b += A.resz('m63', `<rect x="${L + 7 * c + 3}" y="${T + 3}" width="${c - 6}" height="${c - 6}" fill="#ffffff" stroke="${A.TON.red}" stroke-width="5"/>`
    + A.tx(mx(7), my(7) + 2, '2' + A.fel('63', 30), 30, { c: A.TON.red }), true);
  return A.svg(W, H, b, 520);
}

function labda() {
  const L = 120, Y0 = 400, U = 300, R = 16;      // Y0: az asztal lapja, U: 1 méter pixelben
  let b = A.resz('asztal', `<rect x="20" y="${Y0}" width="1130" height="22" rx="6" fill="#c9a26b" stroke="${A.VON}" stroke-width="4"/>`
    + A.tx(1150, Y0 + 56, 'asztal', 28, { c: '#5a6478', a: 'end' }));
  // ejtés: függőlegesen lefelé, 1 m-ről
  b += A.resz('ejt', `<circle cx="${L}" cy="${Y0 - U - R}" r="${R}" fill="#ff8a3d" stroke="${A.VON}" stroke-width="3"/>`
    + A.huz(`M${L} ${Y0 - U}V${Y0 - 4}`, KEK, 5, 'stroke-dasharray="12 9"')
    + `<path d="M${L - 12} ${Y0 - 26}L${L} ${Y0 - 6}L${L + 12} ${Y0 - 26}" fill="none" stroke="${KEK}" stroke-width="5"/>`
    + A.tx(L - 18, Y0 - U / 2, '1 m', 34, { c: KEK, a: 'end', halo: true }), true);
  b += A.resz('le', A.tx(L, Y0 + 56, '1.', 30, { c: A.TON.red }), true);
  let x = L, h = 0.84;
  const nevek = ['0,84 m', '0,84' + A.fel(2, 34) + ' m', '0,84' + A.fel(3, 34) + ' m'];
  for (let k = 1; k <= 3; k++) {
    const sz = 340 * Math.sqrt(h), x2 = x + sz, top = Y0 - h * U;
    b += A.resz('p' + k, A.huz(`M${x} ${Y0 - 4}Q${x + sz / 2} ${Y0 - 2 * h * U} ${x2} ${Y0 - 4}`, LILA, 5)
      + A.tx(x2, Y0 + 56, (k + 1) + '.', 30, { c: A.TON.red }), true);
    b += A.resz('c' + k, `<path d="M${x + sz / 2} ${top}V${Y0 - 4}" stroke="${SARGA}" stroke-width="3" stroke-dasharray="8 7"/>`
      + A.tx(x + sz / 2, top - 30, nevek[k - 1], 32, { c: SARGA, halo: true }), true);
    x = x2; h *= 0.84;
  }
  b += A.resz('tov', A.tx(x + 60, Y0 - 50, '…', 56, { c: LILA }), true);
  return A.svg(1170, Y0 + 80, b, 1000);
}

function teglalapok() {
  const L = 70, T = 30, U = 200, V = 360, W = L + 4.6 * U + 40, Y0 = T + V;   // U: x egység, V: y egység
  const px = (x) => L + x * U, py = (y) => Y0 - y * V;
  let ax = `<path d="M${L - 10} ${Y0}H${W - 10}M${W - 32} ${Y0 - 12}L${W - 10} ${Y0}L${W - 32} ${Y0 + 12}" stroke="${A.VON}" stroke-width="4" fill="none"/>`
    + `<path d="M${L} ${Y0 + 10}V${T - 16}M${L - 12} ${T + 6}L${L} ${T - 16}L${L + 12} ${T + 6}" stroke="${A.VON}" stroke-width="4" fill="none"/>`
    + A.tx(W - 20, Y0 - 28, 'x', 34) + A.tx(L + 26, T - 4, 'y', 34)
    + A.tx(L - 18, py(1), '1', 28, { a: 'end', c: '#5a6478' }) + `<path d="M${L - 8} ${py(1)}H${L + 8}" stroke="${A.VON}" stroke-width="3"/>`;
  for (let k = 1; k <= 4; k++) ax += `<path d="M${px(k)} ${Y0 - 8}V${Y0 + 8}" stroke="${A.VON}" stroke-width="3"/>` + A.tx(px(k), Y0 + 28, k, 28, { c: '#5a6478' });
  ax += A.tx(L - 18, Y0 + 24, '0', 28, { a: 'end', c: '#5a6478' });
  let b = A.resz('ax', ax);
  const fel = ['1/3', '1/9', '1/27', '1/81'];
  for (let k = 1; k <= 4; k++) {
    const y = Math.pow(3, -k);
    b += A.resz('t' + k, `<rect data-sz="" x="${px(k - 1)}" y="${py(y)}" width="${U}" height="${y * V}" fill="${A.C.kek}" fill-opacity="0.8" stroke="${KEK}" stroke-width="4"/>`
      + A.tx(px(k - 0.5), (k === 1 ? py(y) : py(Math.pow(3, 0.5 - k))) - 26, fel[k - 1], 30, { c: KEK, halo: true }), true);
  }
  let d = '';
  for (let i = 0; i <= 200; i++) { const x = (4.5 * i) / 200; d += `${i ? 'L' : 'M'}${px(x).toFixed(1)} ${py(Math.pow(3, -x)).toFixed(1)}`; }
  b += A.resz('g', A.huz(d, LILA, 6) + A.tx(px(0.35) + 14, py(Math.pow(3, -0.35)) - 30, 'y = 3' + A.fel('−x', 34), 34, { c: LILA, a: 'start', halo: true }), true);
  b += A.resz('tov', A.tx(px(4.3), Y0 - 40, '…', 50, { c: KEK }), true);
  return A.svg(W, Y0 + 50, b, 900);
}

module.exports = { szalag, sakk, labda, teglalapok, sub };
