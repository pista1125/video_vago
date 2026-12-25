// 15.3 Statisztikai elemzés és manipuláció – az altéma ábrái a közös ../diagram.js mellé (azt nem módosítja).
//   mellett(a, b)       két diagram egymás mellett; a kulcsok: 'a_…' (bal) és 'b_…' (jobb)
//   pikto(o)            torz piktogram: két hasonló ikon; k: arány, ikon: 'haz' | 'lada', nevek: [kicsi, nagy], meret: ['1×', '2×'];  kulcsok: 'kis', 'nagy', 'meret' (méretnyilak), 'racs' (a kicsi hányszor fér a nagyba, egész k-ra)
//   ikonsor(L, ikon)    helyes piktogram: L: [[név, darab], …] egyforma ikonokkal;  kulcsok: 's0', 's1'
//   kockak()            1 és 2 élű kocka egymás mellett;  kulcsok: 'k1', 'k2'
//   kor3d(L)            megdöntött, vastag kördiagram: L: [{ nev, ertek, szin }];  kulcsok: 'c0', …; 'fal' (az elülső perem kiemelése, rejtve)
//   okok(o)             közös ok háromszöge: C, A, B feliratok (két sor: \n);  kulcsok: 'A', 'B', 'ab' (kérdőjeles kapcsolat), 'x' (áthúzás), 'C', 'ca', 'cb'
//   minta()             40 pont négy színes rétegben;  kulcsok: 'v' véletlen, 's' szisztematikus, 'r' rétegzett kiválasztás (bekarikázva, rejtve)
//   gep()               visszatért repülőgép felülnézetben;  kulcsok: 'p' (találatok), 'u' (üres, tehát kritikus részek, rejtve)
//   harang(o)           mu, sz, x, savok: [{ k, a, b, szin, s }] (a, b szórásban mérve, s: felirat);  kulcsok: a sávok k értékei
//   csikok(L)           100%-os sávok (összetétel): L: [{ nev, r: [[arány %, felirat, szín], …] }];  kulcsok: 'n0' név, 's0_0' szakasz
//   atlagMedian(o)      D.pontok, de a két felirat egymástól elfelé néz (medián balra, átlag jobbra)
const A = require('../../../engine/abrak');
const D = require('../diagram');
const { TON, VIL } = D, f = (x) => (+x).toFixed(1);
const T = (x, y, s, m = 34, c = 'ink', a = 'middle', halo = true) => String(s).split('\n').map((t, i, L) => `<text x="${f(x)}" y="${f(y + (i - (L.length - 1) / 2) * m * 1.05)}" font-size="${m}" text-anchor="${a}" dominant-baseline="central" fill="${TON[c] || c}"${halo ? ' stroke="#ffffff" stroke-width="8" paint-order="stroke" stroke-linejoin="round"' : ''}>${t}</text>`).join('');
const lap = (W, H, b) => A.svg(Math.round(W), Math.round(H), `<rect x="0" y="0" width="${Math.round(W)}" height="${Math.round(H)}" rx="22" fill="#ffffff"/>${b}`);
const ut = (d, fill, st, w = 4, e = '') => `<path d="${d}" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${e}/>`;
const SZ = 'stroke-dasharray="10 10"';
const nyil = (x1, y1, x2, y2, c, w = 7) => { const h = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${f(x2 - 22 * Math.cos(h + d))} ${f(y2 - 22 * Math.sin(h + d))}`; return A.huz(`M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`, TON[c], w) + ut(`M${p(0.45)}L${f(x2)} ${f(y2)}L${p(-0.45)}`, 'none', TON[c], w); };

const mellett = (a, b) => D.egyben([D.elotag(a, 'a_'), D.elotag(b, 'b_')], 'mellett', 20);

// ikonok egy s oldalú négyzetben; (x, y): bal alsó sarok
const IK = {
  haz: (x, y, s, c = 'blue') => ut(`M${f(x + 0.12 * s)} ${f(y)}V${f(y - 0.55 * s)}H${f(x + 0.88 * s)}V${f(y)}Z`, VIL[c], TON[c]) + ut(`M${f(x)} ${f(y - 0.55 * s)}L${f(x + 0.5 * s)} ${f(y - s)}L${f(x + s)} ${f(y - 0.55 * s)}Z`, VIL.red, TON.red) + ut(`M${f(x + 0.4 * s)} ${f(y)}V${f(y - 0.32 * s)}H${f(x + 0.6 * s)}V${f(y)}Z`, '#ffffff', TON[c], 3),
  lada: (x, y, s, c = 'amber') => ut(`M${f(x)} ${f(y)}V${f(y - s)}H${f(x + s)}V${f(y)}Z`, VIL[c], TON[c]) + [0.25, 0.5, 0.75].map((q) => ut(`M${f(x)} ${f(y - q * s)}H${f(x + s)}`, 'none', TON[c], 3)).join('') + [0.12, 0.88].map((q) => ut(`M${f(x + q * s)} ${f(y)}V${f(y - s)}`, 'none', TON[c], 3)).join(''),
};
function pikto(o) {
  const k = o.k, s = o.s || 260 / k, n = s * k, rajz = IK[o.ikon || 'haz'], y = n + 70, x1 = 96, x2 = x1 + s + 110, W = x2 + n + 40, H = y + 62; let b = `<path d="M20 ${f(y)}H${f(W - 20)}" stroke="${TON.szurke}" stroke-width="4"/>`;
  b += A.resz('kis', rajz(x1, y, s) + T(x1 + s / 2, y + 32, o.nevek[0]), o.r) + A.resz('nagy', rajz(x2, y, n) + T(x2 + n / 2, y + 32, o.nevek[1]), o.r);
  const me = (x, q, t) => ut(`M${f(x - 16)} ${f(y - 4)}V${f(y - q)}M${f(x - 24)} ${f(y - 4)}h16M${f(x - 24)} ${f(y - q)}h16`, 'none', TON.purple) + T(x - 32, y - q / 2, t, 34, 'purple', 'end') + ut(`M${f(x)} ${f(y - q - 16)}h${f(q)}M${f(x)} ${f(y - q - 24)}v16M${f(x + q)} ${f(y - q - 24)}v16`, 'none', TON.purple) + T(x + q / 2, y - q - 42, t, 34, 'purple');
  if (o.meret) b += A.resz('meret', me(x1, s, o.meret[0]) + me(x2, n, o.meret[1]), true);
  if (Number.isInteger(k)) { let g = ''; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) g += `<rect x="${f(x2 + i * s)}" y="${f(y - (j + 1) * s)}" width="${f(s)}" height="${f(s)}" fill="${VIL.amber}" fill-opacity="0.45" stroke="${TON.purple}" stroke-width="4" ${SZ}/>` + T(x2 + (i + 0.5) * s, y - (j + 0.5) * s, j * k + i + 1, 44, 'purple'); b += A.resz('racs', g, true); }
  return lap(W, H, b);
}
function ikonsor(L, ikon = 'haz', o = {}) {
  const s = o.s || 90, mx = Math.max(...L.map((q) => q[1])), x0 = o.x0 || 130, W = Math.max(x0 + mx * (s + 16) + 20, 420), d = s + 28;
  return lap(W, L.length * d + 24, L.map(([nev, n], i) => A.resz('s' + i, T(x0 - 20, 24 + i * d + s / 2, nev, 34, 'ink', 'end', false) + Array.from({ length: n }, (_, j) => IK[ikon](x0 + j * (s + 16), 24 + i * d + s, s)).join(''), o.r)).join(''));
}
function kockak() {
  const kc = (x, y, a, n) => { const d = 0.4 * a, q = a / n; let b = ut(`M${f(x)} ${f(y)}v${-a}h${a}v${a}Z`, VIL.blue, TON.blue) + ut(`M${f(x)} ${f(y - a)}l${f(d)} ${f(-d)}h${a}l${f(-d)} ${f(d)}Z`, '#dce6ff', TON.blue) + ut(`M${f(x + a)} ${f(y)}l${f(d)} ${f(-d)}v${-a}l${f(-d)} ${f(d)}Z`, '#8fabf5', TON.blue);
    for (let i = 1; i < n; i++) b += ut(`M${f(x + i * q)} ${f(y)}v${-a}l${f(d)} ${f(-d)}M${f(x)} ${f(y - i * q)}h${a}l${f(d)} ${f(-d)}M${f(x + i * d / n)} ${f(y - a - i * d / n)}h${a}v${a}`, 'none', TON.blue, 3); return b; };
  return lap(480, 330, A.resz('k1', kc(30, 270, 100, 1) + T(88, 300, '1 db')) + A.resz('k2', kc(210, 270, 180, 2) + T(300, 300, '8 db'), true));
}
function kor3d(L, o = {}) {
  const rx = 240, ry = 105, h = 62, cx = 280, cy = 140, N = L.reduce((s, a) => s + a.ertek, 0), p = (a, q = 1, dy = 0) => `${f(cx + q * rx * Math.sin(a * Math.PI / 180))} ${f(cy + dy - q * ry * Math.cos(a * Math.PI / 180))}`; let t = o.f0 || 0, fal = '', tet = '', fel = '', kiem = '';
  L.forEach((a, i) => { const u = t, v = t + a.ertek / N * 360; t = v; const c = a.szin;
    [[90, 270], [450, 630]].forEach(([g0, g1]) => { const e = Math.max(u, g0), z = Math.min(v, g1); if (e < z) { const d = `M${p(e)}A${rx} ${ry} 0 0 1 ${p(z)}L${p(z, 1, h)}A${rx} ${ry} 0 0 0 ${p(e, 1, h)}Z`; fal += ut(d, TON[c], '#ffffff', 3); if (a.kiemel) kiem += ut(d, 'none', TON.red, 8); } });
    tet += A.resz('c' + i, `<path data-sz="" d="M${cx} ${cy}L${p(u)}A${rx} ${ry} 0 ${v - u > 180 ? 1 : 0} 1 ${p(v)}Z" fill="${VIL[c]}" stroke="#ffffff" stroke-width="4"/>`); const [x, y] = p((u + v) / 2, 0.62).split(' '); fel += T(+x, +y, a.nev, 34, 'ink', 'middle', false); });
  return lap(560, 330, fal + tet + fel + A.resz('fal', kiem, true));
}
function okok(o) {
  const W = o.W || 640, w = o.w || 250, h = 92, dob = (x, y, s, c) => `<rect x="${f(x - w / 2)}" y="${f(y - h / 2)}" width="${w}" height="${h}" rx="18" fill="${VIL[c]}" stroke="${TON[c]}" stroke-width="5"/>` + T(x, y, s, 34, 'ink', 'middle', false);
  const xa = w / 2 + 16, xb = W - xa, xc = W / 2, yc = 64, y = 330;
  return lap(W, 400, A.resz('A', dob(xa, y, o.A, 'blue'), o.r) + A.resz('B', dob(xb, y, o.B, 'amber'), o.r) + A.resz('ab', nyil(xa + w / 2 + 10, y, xb - w / 2 - 10, y, 'szurke') + T(xc, y - 40, '?', 44, 'red'), true) + A.resz('x', ut(`M${xc - 24} ${y - 24}l48 48m0 -48l-48 48`, 'none', TON.red, 9), true)
    + A.resz('C', dob(xc, yc, o.C, 'green'), true) + A.resz('ca', nyil(xc - 60, yc + h / 2 + 10, xa + 20, y - h / 2 - 12, 'green'), true) + A.resz('cb', nyil(xc + 60, yc + h / 2 + 10, xb - 20, y - h / 2 - 12, 'green'), true));
}
function minta() {
  const q = 54, X = (i) => 40 + (i % 10) * q, Y = (i) => 40 + Math.floor(i / 10) * q, sz = (i) => (i < 20 ? 'blue' : i < 30 ? 'green' : 'amber'), kar = (L, c) => L.map((i) => `<circle cx="${X(i)}" cy="${Y(i)}" r="24" fill="none" stroke="${TON[c]}" stroke-width="7"/>`).join('');
  return lap(566, 242, Array.from({ length: 40 }, (_, i) => `<circle cx="${X(i)}" cy="${Y(i)}" r="15" fill="${VIL[sz(i)]}" stroke="${TON[sz(i)]}" stroke-width="4"/>`).join('') + A.resz('v', kar([3, 8, 11, 14, 17, 22, 29, 36], 'red'), true) + A.resz('s', kar([2, 7, 12, 17, 22, 27, 32, 37], 'red'), true) + A.resz('r', kar([1, 6, 13, 18, 24, 27, 32, 38], 'red'), true));
}
function gep() {
  const P = [[70, 196], [105, 214], [140, 188], [172, 216], [430, 190], [462, 214], [500, 192], [534, 212], [288, 262], [312, 292], [292, 322], [309, 246], [252, 392], [345, 396], [300, 350], [122, 170], [486, 168]];
  const mot = (x) => `<rect x="${x - 15}" y="136" width="30" height="62" rx="13" fill="#c3cde4" stroke="${TON.szurke}" stroke-width="4"/>`;
  return lap(600, 440, ut('M30 210Q30 172 70 166L270 146H330L530 166Q570 172 570 210Q570 228 530 228L330 236H270L70 228Q30 228 30 210Z', '#dfe5f3', TON.szurke, 5) + ut('M268 130Q268 34 300 28Q332 34 332 130L324 390H276Z', '#dfe5f3', TON.szurke, 5) + ut('M212 402Q212 376 240 374H360Q388 376 388 402Q388 412 370 412H230Q212 412 212 402Z', '#dfe5f3', TON.szurke, 5) + mot(208) + mot(392) + ut('M282 92Q300 62 318 92L314 116H286Z', '#ffffff', TON.szurke, 4)
    + A.resz('p', P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${TON.red}"/>`).join(''), true)
    + A.resz('u', [[208, 168, 44, 50], [392, 168, 44, 50], [300, 84, 48, 58]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${VIL.green}" fill-opacity="0.55" stroke="${TON.green}" stroke-width="6"/>`).join('') + T(120, 84, 'motor', 36, 'green') + T(458, 60, 'pilótafülke', 36, 'green') + T(480, 100, 'motor', 36, 'green'), true));
}
function harang(o) {
  const W = o.W || 640, H = o.H || 390, m = 32, y0 = H - m - 26 - (o.x ? m + 4 : 0), X = (z) => W / 2 + z * (W - 90) / 7, Y = (z) => y0 - Math.exp(-z * z / 2) * (y0 - 40);
  const iv = (a, c) => Array.from({ length: 61 }, (_, i) => { const z = a + (c - a) * i / 60; return `${f(X(z))} ${f(Y(z))}`; }).join('L'); let b = '', t = '';
  (o.savok || []).forEach((s) => { const z = (s.a + s.b) / 2, mag = y0 - Y(z), bent = mag > 70; b += A.resz(s.k, `<path data-sz="" d="M${f(X(s.a))} ${f(y0)}L${iv(s.a, s.b)}L${f(X(s.b))} ${f(y0)}Z" fill="${VIL[s.szin || 'blue']}" fill-opacity="0.85"/>`, !s.lat); if (s.s) t += A.resz(s.k, T(X(z), bent ? y0 - Math.min(mag / 2, 110) : Y(z) - m, s.s, m + 2, s.szin || 'blue'), !s.lat); });
  b += `<path d="M20 ${f(y0)}H${W - 20}" stroke="${TON.szurke}" stroke-width="4"/>` + [-3, -2, -1, 0, 1, 2, 3].map((z) => ut(`M${f(X(z))} ${f(y0 - 7)}v14`, 'none', TON.szurke) + T(X(z), y0 + m / 2 + 12, o.jelek ? o.jelek[z + 3] : D.hu(+(o.mu + z * o.sz).toFixed(4)), m, z ? 'szurke' : 'red', 'middle', false)).join('') + (o.x ? T(W / 2, H - m / 2 - 6, o.x, m, 'szurke', 'middle', false) : '') + A.huz('M' + iv(-3.4, 3.4), TON.blue, 6);
  return lap(W, H, b + t);
}
function csikok(L, o = {}) {
  const W = o.W || 640, x0 = o.x0 || 70, h = 82, d = h + 24, w = W - x0 - 24;
  return lap(W, L.length * d + 24, L.map((c, i) => { let x = x0; const y = 24 + i * d; return A.resz('n' + i, T(x0 - 16, y + h / 2, c.nev, 38, 'ink', 'end', false)) + c.r.map(([p, s, q], j) => { const e = w * p / 100, b = A.resz(`s${i}_${j}`, `<rect x="${f(x)}" y="${y}" width="${f(e)}" height="${h}" fill="${VIL[q]}" stroke="${TON[q]}" stroke-width="4"/>` + T(x + e / 2, y + h / 2, s, o.m || 32, 'ink', 'middle', false), o.r); x += e; return b; }).join(''); }).join(''));
}
const atlagMedian = (o) => D.pontok(o).replace(/text-anchor="middle"([^>]*>)medián/, 'text-anchor="end"$1medián').replace(/text-anchor="middle"([^>]*>)átlag/, 'text-anchor="start"$1átlag');
module.exports = { mellett, pikto, ikonsor, kockak, kor3d, okok, minta, gep, harang, csikok, atlagMedian };
