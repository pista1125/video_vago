// 16. Valószínűség – közös ábrarajzoló a témakör minden videójához. Az engine-t nem módosítja; kész svg-t ad az `abra` elemhez.
//   const V = require('../../valszin');       (a 15. témakör rajzolói is elérhetők: V.D, V.tabla, V.TR)
//   const F = V.kockak({ mezo: 'osszeg' });
//   …  show: [V.TR('k', F, 'két kocka táblázata', 560), cs('k', { szin: V.jelol((a, b) => a + b >= 11, 'zold') })]
// SZÍNEK (szin): 'blue', 'green', 'red', 'amber', 'purple', 'cyan', 'szurke'; a cs() szin listájában magyar nevek: sarga, zold, piros, kek, lila, szurke.
// REJTÉS: r: true = minden rejtve indul (mutat hozza elő), vagy kulcsok listája: ['a1', 'l'] (a szám nélküli előtag az egész családra: 'l' → l0, l0_1, …).
//
// kockak(o)     két kocka 6 × 6-os táblázata (sor: 1. kocka = a, oszlop: 2. kocka = b).  mezo: 'osszeg' | 'szorzat' | 'kulonbseg' | (a, b) => szöveg | null (üres),
//               sor: 'kék', oszlop: 'piros' (a kockák neve a fejlécben), cs: cellaméret (alap 72).   Kulcsok: 'm3_5' (a = 3, b = 5: a mező, színezhető), 't3_5' (a mező szövege), 'ft'/'fs' (fejlécek)
//               V.jelol((a, b) => feltétel, 'zold', egyszerre) → a cs() szin listája; egyszerre: true → egy lépésben, különben sorban.   V.db((a, b) => feltétel) → hány ilyen mező van
//               V.mezok(felt) → ['m1_5', …];   mutat-hoz a szövegek:  V.mezok(felt, 't')
// fa(o)         valószínűségi fa, balról jobbra. gyerek: [{ nev, p: '1/2', szin, gyerek: [...], vege: 'az ág végére írt szöveg' }], gyoker: 'start', dx: szintek távolsága (alap 210), dy: levelek távolsága (alap 74), m
//               Kulcsok: ág + pont: 'a0', 'a0_1', 'a0_1_0' (útvonal); az ág végének szövege: 'l0_1_0'.   A 'vege' megadásakor jobbra helyet hagy (a szöveg hossza szerint, vagy vw).
// urna(o)       golyok: [{ szin: 'red', db: 3, betu: 'P' }, …], oszlop: hány golyó egy sorban (alap 5), s: golyóméret (alap 62), keveri: true (a színek összekeverve).
//               Kulcsok: 'g0', 'g1', … (a megadás sorrendjében számozva, tehát g0–g2 az első szín), V.golyok(tol, ig) → 'g3+g4+…'
// ermek(L, o)   kimenetelek érmékkel, soronként: ['FF', 'FI', …]; osz: hány oszlopban (alap 1), s: érmeméret (alap 58).   Kulcsok: 's0', 's1', … (egy kimenetel), 'h0', … (a háttere, színezhető)
// kockasor(L)   dobókocka-lapok egy sorban: kockasor([2, 6, 5]);  kulcsok: 'k0', …
// eloszlas(o)   ertekek: [0, 1, 2], p: [0.25, 0.5, 0.25], felirat: ['1/4', …] | false, max, lepes, x, y (alap: 'valószínűség'), E: várható érték (jelölő, 'E' kulcs, rejtve), Enev, szinek: [..], W, H
//               Kulcsok: 'o0', … (oszlop), 'e0', … (felirat)
// terulet(o)    négyzet / téglalap a geometriai valószínűséghez.  max: 60 (vagy [xmax, ymax]), lepes, x, y, xnev/ynev feliratok, meret (px, alap 440), cim: x-beosztás felirata: (v) => szöveg,
//               reszek: [{ k, p: [[x, y], …], szin, r }] sokszögek, vonalak: [{ k, p: [[x1, y1], [x2, y2]], szin, szagg, r }], pontok: [{ k, p: [x, y], nev, szin, r }], feliratok: [{ k, p, s, szin, r }]
//               V.talal(n, t) → a |x − y| ≤ t sáv sokszöge az n × n-es négyzetben;   V.korP(cx, cy, r) → kör közelítő sokszöge
// szakasz(o)    geometriai valószínűség szakaszon: hossz, lepes, reszek: [{ k, a, b, szin, s, r }], x, W
// kerek(o)      szerencsekerék: szeletek: [{ nev, p (arány, tetszőleges skála), szin }], R (alap 175), belul: true → a valószínűség is a szeletben (felirat mező).  Kulcsok: 'c0', …, 'n0', …, 'nyil'
// minta(o)      gyakoriságfa (Bayes „1000 fővel”): { nev: '1000 fő', gyerek: [{ nev: 'beteg', db: 10, szin, gyerek: [...] }] }, m, dx, dy.  Kulcsok: 'n' (gyökér), 'n0', 'n0_1', …  (r-rel a gyökér kivételével rejtve: alap)
// racs(o)       pontrács (pl. 1000 fő): csop: [{ db, szin, k }], osz: 40, s: pontköz (alap 15).  Kulcsok: a csoportok k-ja (alap 'r0', 'r1', …); üres kör: ures: true
// tabla(...)    kétszempontos táblázat: a D.tabla (kulcsok: 'c1_2' szöveg, 'h1_2' háttér).   egyben(L, irany), elotag(svg, p), alatta(lecke): a D-ből.
const A = require('../../engine/abrak');
const D = require('../15_statisztika/diagram');
const { TON, VIL, hu } = D;
const f1 = (x) => (+x).toFixed(1), c1 = (c) => TON[c] || c, v1 = (c) => VIL[c] || c;
const szel = (s, m) => String(s).replace(/<[^>]*>/g, '').length * m * 0.47;
const T = (x, y, s, m = 34, c = 'ink', a = 'middle', halo) => `<text x="${f1(x)}" y="${f1(y)}" font-size="${m}" text-anchor="${a}" dominant-baseline="central" fill="${c1(c)}"${halo ? ' stroke="#ffffff" stroke-width="9" paint-order="stroke" stroke-linejoin="round"' : ''}>${s}</text>`;
const L0 = (x1, y1, x2, y2, c = 'szurke', w = 4, e = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c1(c)}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const SZ = 'stroke-dasharray="10 10"';
const lap = (W, H, b) => A.svg(Math.round(W), Math.round(H), `<rect x="0" y="0" width="${Math.round(W)}" height="${Math.round(H)}" rx="22" fill="#ffffff"/>${b}`);
const rejt = (o, k) => o.r === true || (Array.isArray(o.r) && o.r.some((x) => x === k || (k.startsWith(x) && !/\d$/.test(x) && /^\d/.test(k.slice(x.length)))));
const N6 = [1, 2, 3, 4, 5, 6];
const mezok = (f, e = 'm') => N6.flatMap((a) => N6.filter((b) => f(a, b)).map((b) => `${e}${a}_${b}`));
const jelol = (f, szin = 'zold', egyszerre) => (egyszerre ? [[mezok(f).join('+'), szin]] : mezok(f).map((k) => [k, szin]));
const db = (f) => mezok(f).length;

function kockak(o = {}) {
  const s = o.cs || 72, x0 = 14 + (o.sor ? 40 : 0) + s, y0 = 14 + (o.oszlop ? 40 : 0) + s, m = o.m || 34, W = x0 + 6 * s + 14, H = y0 + 6 * s + 14;
  const M = { osszeg: (a, b) => a + b, szorzat: (a, b) => a * b, kulonbseg: (a, b) => Math.abs(a - b) }, fn = typeof o.mezo === 'function' ? o.mezo : M[o.mezo] || (() => '');
  let b = '';
  if (o.oszlop) b += A.resz('ft', T(x0 + 3 * s, 34, o.oszlop, m, o.szin2 || 'red'));
  if (o.sor) b += A.resz('fs', `<g transform="translate(34 ${f1(y0 + 3 * s)}) rotate(-90)">${T(0, 0, o.sor, m, o.szin1 || 'blue')}</g>`);
  N6.forEach((k, i) => { b += A.kockaLap(x0 + i * s + 9, y0 - s + 9, k, s - 18, o.oszlop ? '#ffe3e7' : '#eef3ff') + A.kockaLap(x0 - s + 9, y0 + i * s + 9, k, s - 18, o.sor ? '#dfe8ff' : '#eef3ff'); });
  N6.forEach((a, i) => N6.forEach((c, j) => { const x = x0 + j * s, y = y0 + i * s, t = fn(a, c);
    b += A.resz(`m${a}_${c}`, `<rect data-sz="" x="${x}" y="${y}" width="${s}" height="${s}" fill="#ffffff" stroke="#9aa8cc" stroke-width="3"/>`) + (t === '' || t == null ? '' : A.resz(`t${a}_${c}`, T(x + s / 2, y + s / 2 + 1, t, m), rejt(o, 't') || o.r === true)); }));
  return lap(W, H, b);
}

function fa(o) {
  const dx = o.dx || 210, dy = o.dy || 74, m = o.m || 34, ps = []; let lev = 0, mely = 0;
  const jar = (n, ut, sz) => { mely = Math.max(mely, sz); const g = (n.gyerek || []).map((c, i) => jar(c, [...ut, i], sz + 1)); const y = g.length ? (g[0].y + g[g.length - 1].y) / 2 : (lev++ + 0.5) * dy; const q = { n, ut, sz, y, g }; ps.push(q); return q; };
  const gy = jar({ nev: o.gyoker || '', gyerek: o.gyerek }, [], 0), bw = (q) => Math.max(46, szel(q.n.nev, m) + 26), hh = m / 2 + 9;
  const van = ps.some((q) => q.n.vege), W1 = Math.max(...ps.filter((q) => q.sz === mely).map(bw)), gw = o.gyoker ? bw(gy) : 16, x0 = 20 + gw / 2, X = (q) => x0 + q.sz * dx + (q.sz ? Math.max(0, gw / 2 - 20) : 0), W = X({ sz: mely }) + W1 / 2 + (van ? (o.vw || Math.max(...ps.map((q) => (q.n.vege ? szel(q.n.vege, m) : 0))) + 30) : 0) + 18, H = lev * dy + 24;
  let b = '', bf = o.gyoker ? `<rect x="${f1(x0 - gw / 2)}" y="${f1(gy.y + 12 - hh)}" width="${f1(gw)}" height="${2 * hh}" rx="14" fill="#eef3ff" stroke="${TON.szurke}" stroke-width="4"/>` + T(x0, gy.y + 13, o.gyoker, m) : `<circle cx="${f1(x0)}" cy="${f1(gy.y + 12)}" r="9" fill="${TON.szurke}"/>`;
  const rajz = (q) => q.g.forEach((c) => { const k = c.ut.join('_'), q1 = c.n.szin || 'blue', xa = X(q) + (q.sz ? bw(q) / 2 : gw / 2), xb = X(c) - bw(c) / 2, ya = q.y + 12, yb = c.y + 12;
    b += A.resz('a' + k, A.huz(`M${f1(xa)} ${f1(ya)}L${f1(xb)} ${f1(yb)}`, c1(q1), 5) + (c.n.p != null ? T((xa * 0.45 + xb * 0.55), ya * 0.45 + yb * 0.55, c.n.p, m * 0.94, q1, 'middle', true) : '')
      + `<rect data-sz="" x="${f1(xb)}" y="${f1(yb - hh)}" width="${f1(bw(c))}" height="${2 * hh}" rx="14" fill="#ffffff" stroke="${c1(q1)}" stroke-width="5"/>` + T(X(c), yb + 1, c.n.nev, m), rejt(o, 'a' + k) || (o.r === true));
    if (c.n.vege) b += A.resz('l' + k, T(X(c) + bw(c) / 2 + 16, yb + 1, c.n.vege, m, q1, 'start'), rejt(o, 'l' + k)); rajz(c); });
  rajz(gy); return lap(W, H, b + bf);
}

function urna(o) {
  const s = o.s || 62, n = o.oszlop || 5, L = []; o.golyok.forEach((g) => { for (let i = 0; i < g.db; i++) L.push({ ...g, i: L.length }); });
  const N = L.length, sor = Math.ceil(N / n), W = n * s + 76, H = sor * s + 100, hely = L.map((_, i) => i); if (o.keveri) { const p = [7, 11, 13, 17].find((q) => N % q) || 1; hely.forEach((_, i) => { hely[i] = (i * p + 2) % N; }); }
  let b = `<path d="M22 24H${W - 22}M34 26V${H - 44}Q34 ${H - 18} 60 ${H - 18}H${W - 60}Q${W - 34} ${H - 18} ${W - 34} ${H - 44}V26" fill="#f4f7ff" stroke="${TON.szurke}" stroke-width="7" stroke-linecap="round"/>`;
  L.forEach((g, i) => { const h = hely[i], r = Math.floor(h / n), e = N - r * n < n ? N - r * n : n, x = W / 2 + ((h % n) - (e - 1) / 2) * s, y = H - 30 - s / 2 - r * s; b += A.resz('g' + i, `<circle data-sz="" cx="${f1(x)}" cy="${f1(y)}" r="${f1(s * 0.43)}" fill="${v1(g.szin)}" stroke="${c1(g.szin)}" stroke-width="5"/>` + (g.betu ? T(x, y + 1, g.betu, s * 0.5) : ''), rejt(o, 'g' + i)); });
  return lap(W, H, b);
}
const golyok = (a, z) => Array.from({ length: z - a + 1 }, (_, i) => 'g' + (a + i)).join('+');

const erme = (x, y, r, b) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${b === 'F' ? VIL.amber : '#e9eefb'}" stroke="${b === 'F' ? TON.amber : TON.szurke}" stroke-width="5"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.78)}" fill="none" stroke="${b === 'F' ? TON.amber : TON.szurke}" stroke-width="2"/>` + T(x, y + 1, b, r * 1.1, b === 'F' ? 'amber' : 'szurke');
function ermek(L, o = {}) {
  const s = o.s || 58, osz = o.osz || 1, n = Math.max(...L.map((x) => x.length)), w = n * (s + 8) + 28, h = s + 22, sor = Math.ceil(L.length / osz);
  return lap(osz * (w + 14) + 18, sor * (h + 10) + 20, L.map((t, i) => { const x = 16 + Math.floor(i / sor) * (w + 14), y = 15 + (i % sor) * (h + 10);
    return A.resz('s' + i, A.resz('h' + i, `<rect data-sz="" x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="#ffffff" stroke="#9aa8cc" stroke-width="3"/>`) + [...t].map((b, j) => erme(x + 14 + (j + 0.5) * (s + 8), y + h / 2, s / 2, b)).join(''), rejt(o, 's' + i)); }).join(''));
}
const kockasor = (L, o = {}) => { const s = o.s || 90; return lap(L.length * (s + 16) + 20, s + 32, L.map((n, i) => A.resz('k' + i, A.kockaLap(18 + i * (s + 16), 16, n, s, (o.szinek && v1(o.szinek[i])) || '#fff'), rejt(o, 'k' + i))).join('')); };

function eloszlas(o) {
  const W = o.W || 620, H = o.H || 420, m = o.m || 34, mx = o.max || Math.max(...o.p) * 1.2, l = o.lepes || mx / 4, n = o.ertekek.length, x0 = 30 + Math.max(...[l, mx].map((v) => szel(hu(+v.toFixed(3)), m))) + 6, x1 = W - 22, y1 = m + 34, y0 = H - m - 24 - (o.x ? m + 4 : 0), Y = (p) => y0 - p / mx * (y0 - y1), d = (x1 - x0) / n, w = d * 0.62;
  const a = o.ertekek[0], z = o.ertekek[n - 1], X = (v) => x0 + d * (0.5 + (typeof a === 'number' ? (v - a) / (z - a || 1) * (n - 1) : 0)), xi = (i) => x0 + d * (i + 0.5);
  let b = T(12, m / 2 + 8, o.y || 'valószínűség', m, 'szurke', 'start'); for (let v = 0; v <= mx + 1e-9; v += l) b += L0(x0, Y(v), x1, Y(v), v ? '#dfe5f3' : 'szurke', v ? 2.5 : 4) + T(x0 - 10, Y(v), hu(+v.toFixed(3)), m, 'szurke', 'end');
  o.ertekek.forEach((v, i) => { const q = (o.szinek && o.szinek[i]) || o.szin || 'blue', h = o.p[i]; b += T(xi(i), y0 + m / 2 + 10, v, m) + A.resz('o' + i, `<path class="huz" pathLength="1" d="M${f1(xi(i))} ${f1(y0)}V${f1(Y(h))}" fill="none" stroke="${v1(q)}" stroke-width="${f1(w)}"/><rect x="${f1(xi(i) - w / 2)}" y="${f1(Y(h))}" width="${f1(w)}" height="${f1(y0 - Y(h))}" fill="none" stroke="${c1(q)}" stroke-width="4"/>`, rejt(o, 'o' + i));
    if (o.felirat !== false) b += A.resz('e' + i, T(xi(i), Y(h) - m / 2 - 6, (o.felirat && o.felirat[i]) || hu(+h.toFixed(3)), m, q, 'middle', true), rejt(o, 'e' + i)); });
  if (o.E != null) b += A.resz('E', L0(X(o.E), y0, X(o.E), y1 - 6, 'red', 5, SZ) + T(Math.min(X(o.E), W - 90), y1 - 24, o.Enev || `E = ${hu(+o.E.toFixed(3))}`, m, 'red', 'middle', true), true);
  if (o.x) b += T((x0 + x1) / 2, H - m / 2 - 6, o.x, m, 'szurke'); return lap(W, H, b);
}

function terulet(o) {
  const [mx, my] = Array.isArray(o.max) ? o.max : [o.max || 60, o.max || 60], w = o.meret || 440, h = w * my / mx, m = o.m || 34, l = o.lepes || mx / 4, nev = o.cim || hu, x0 = 26 + Math.max(...[0, my].map((v) => szel(nev(v), m))) + 10, y1 = o.y ? m + 26 : 24, y0 = y1 + h, W = x0 + w + 34, H = y0 + m + 22 + (o.x ? m + 4 : 0), X = (v) => x0 + v / mx * w, Y = (v) => y0 - v / my * h, P = (L) => L.map(([x, y]) => `${f1(X(x))} ${f1(Y(y))}`).join('L');
  let b = `<rect x="${f1(x0)}" y="${f1(y1)}" width="${w}" height="${f1(h)}" fill="#f4f6fc" stroke="none"/>`;
  (o.reszek || []).forEach((q, i) => { b += A.resz(q.k || 'r' + i, `<path data-sz="" d="M${P(q.p)}Z" fill="${v1(q.szin || 'amber')}" fill-opacity="0.85" stroke="${c1(q.szin || 'amber')}" stroke-width="4" stroke-linejoin="round"/>`, q.r); });
  b += `<rect x="${f1(x0)}" y="${f1(y1)}" width="${w}" height="${f1(h)}" fill="none" stroke="${TON.szurke}" stroke-width="5"/>`;
  for (let v = 0; v <= mx + 1e-9; v += l) b += L0(X(v), y0 - 7, X(v), y0 + 7) + T(X(v), y0 + m / 2 + 12, nev(v), m, 'szurke'); for (let v = 0; v <= my + 1e-9; v += l) b += L0(x0 - 7, Y(v), x0 + 7, Y(v)) + T(x0 - 14, Y(v), nev(v), m, 'szurke', 'end');
  (o.vonalak || []).forEach((q, i) => { b += A.resz(q.k || 'v' + i, q.szagg ? `<path d="M${P(q.p)}" fill="none" stroke="${c1(q.szin || 'red')}" stroke-width="5" ${SZ}/>` : A.huz('M' + P(q.p), c1(q.szin || 'red'), 6), q.r); });
  (o.pontok || []).forEach((q, i) => { b += A.resz(q.k || 'p' + i, `<circle cx="${f1(X(q.p[0]))}" cy="${f1(Y(q.p[1]))}" r="10" fill="${c1(q.szin || 'red')}"/>` + (q.nev ? T(X(q.p[0]) + 18, Y(q.p[1]) - 18, q.nev, m, q.szin || 'red', 'start', true) : ''), q.r); });
  (o.feliratok || []).forEach((q, i) => { b += A.resz(q.k || 'f' + i, T(X(q.p[0]), Y(q.p[1]), q.s, q.m || m, q.szin || 'ink', 'middle', true), q.r); });
  if (o.y) b += T(12, m / 2 + 6, o.y, m, 'szurke', 'start'); if (o.x) b += T(x0 + w / 2, H - m / 2 - 6, o.x, m, 'szurke'); return lap(W, H, b);
}
const talal = (n, t) => [[0, 0], [t, 0], [n, n - t], [n, n], [n - t, n], [0, t]];
const korP = (cx, cy, r) => Array.from({ length: 72 }, (_, i) => [cx + r * Math.cos(i * Math.PI / 36), cy + r * Math.sin(i * Math.PI / 36)]);
function szakasz(o) {
  const W = o.W || 640, m = o.m || 34, x0 = 40, x1 = W - 40, y = 84, X = (v) => x0 + v / o.hossz * (x1 - x0), l = o.lepes || o.hossz / 4; let b = L0(x0, y, x1, y, 'szurke', 8);
  (o.reszek || []).forEach((q, i) => { b += A.resz(q.k || 'r' + i, A.huz(`M${f1(X(q.a))} ${y}H${f1(X(q.b))}`, c1(q.szin || 'amber'), 18) + (q.s ? T((X(q.a) + X(q.b)) / 2, y - 40, q.s, m, q.szin || 'amber') : ''), q.r); });
  for (let v = 0; v <= o.hossz + 1e-9; v += l) b += L0(X(v), y - 14, X(v), y + 14) + T(X(v), y + 42, hu(+v.toFixed(3)), m, 'szurke'); return lap(W, 150 + (o.x ? m : 0), b + (o.x ? T(W / 2, 156, o.x, m, 'szurke') : ''));
}
function kerek(o) {
  const L = o.szeletek, R = o.R || 175, m = o.m || 34, N = L.reduce((s, q) => s + q.p, 0), cx = R + 34, cy = R + 56, p = (r, f) => `${f1(cx + r * Math.sin(f * Math.PI / 180))} ${f1(cy - r * Math.cos(f * Math.PI / 180))}`; let f = 0, b = `<circle cx="${cx}" cy="${cy}" r="${R + 9}" fill="${TON.szurke}"/>`, t = '';
  L.forEach((q, i) => { const g = f + q.p / N * 360, k = (f + g) / 2, sz = q.szin || ['blue', 'amber', 'green', 'red', 'purple', 'cyan'][i % 6]; b += A.resz('c' + i, `<path data-sz="" d="M${cx} ${cy}L${p(R, f)}A${R} ${R} 0 ${g - f > 180 ? 1 : 0} 1 ${p(R, g)}Z" fill="${v1(sz)}" stroke="#ffffff" stroke-width="5"/>`); const [x, y] = p(R * 0.66, k).split(' '); t += A.resz('n' + i, T(+x, +y - (q.felirat ? 18 : 0), q.nev, m) + (q.felirat ? T(+x, +y + 20, q.felirat, m * 0.94, sz) : ''), rejt(o, 'n' + i)); f = g; });
  return lap(2 * cx, cy + R + 34, b + t + `<circle cx="${cx}" cy="${cy}" r="18" fill="#ffffff" stroke="${TON.szurke}" stroke-width="5"/>` + A.resz('nyil', `<path d="M${cx - 20} 12H${cx + 20}L${cx} 68Z" fill="${TON.red}" stroke="#ffffff" stroke-width="4" stroke-linejoin="round"/>`));
}
function minta(o) {
  const m = o.m || 34, dy = o.dy || 150, ps = []; let lev = 0, mely = 0; const txt = (n) => (n.db != null ? `${n.nev}\n${hu(n.db)}` : n.nev), sw = (n) => Math.max(...txt(n).split('\n').map((s) => s.length)) * m * 0.43 + 40;
  const mx = (n) => Math.max(n.gyerek ? 0 : sw(n), ...(n.gyerek || []).map(mx)), dx = o.dx || mx(o) + 20; let W = 0;
  const jar = (n, ut, sz) => { mely = Math.max(mely, sz); const g = (n.gyerek || []).map((c, i) => jar(c, [...ut, i], sz + 1)), x = g.length ? (g[0].x + g[g.length - 1].x) / 2 : (lev++ + 0.5) * dx + 14; const q = { x, sz, k: 'n' + ut.join('_'), szulo: ut.length ? 'n' + ut.slice(0, -1).join('_') : undefined, html: txt(n), tone: n.szin || 'blue', y: 0 }; q.y = 60 + sz * dy; ps.push(q); return q; };
  jar(o, [], 0); W = lev * dx + 28; const s = A.fa(Math.round(W), 60 + mely * dy + 62, ps.reverse(), { m }); return s.replace(/^(<svg[^>]*>)/, `$1<rect x="0" y="0" width="${Math.round(W)}" height="${60 + mely * dy + 62}" rx="22" fill="#ffffff"/>`);
}
function racs(o) {
  const n = o.osz || 40, s = o.s || 15, N = o.csop.reduce((q, c) => q + c.db, 0); let i = 0;
  return lap(n * s + 28, Math.ceil(N / n) * s + 28, o.csop.map((c, j) => { let b = ''; for (let q = 0; q < c.db; q++, i++) b += `<circle cx="${f1(14 + (i % n + 0.5) * s)}" cy="${f1(14 + (Math.floor(i / n) + 0.5) * s)}" r="${f1(s * 0.36)}" fill="${c.ures ? '#ffffff' : c1(c.szin)}" stroke="${c1(c.szin)}" stroke-width="2"/>`; return A.resz(c.k || 'r' + j, b, c.r || rejt(o, 'r' + j)); }).join(''));
}
module.exports = { D, TR: D.TR, tabla: D.tabla, egyben: D.egyben, elotag: D.elotag, alatta: D.alatta, hu, TON, VIL, kockak, mezok, jelol, db, fa, urna, golyok, ermek, kockasor, eloszlas, terulet, talal, korP, szakasz, kerek, minta, racs };
