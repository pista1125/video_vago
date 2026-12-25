// 16.1 Klasszikus valószínűség – kiegészítő ábrák a két EMELT videóhoz (a közös ../valszin.js fölé).
// racs(o)      mezőrács: sorok, oszlopok, cs (cellaméret, alap 60), szoveg: (i, j) => felirat, sorfej: [..], oszlopfej: [..];   kulcsok: 'm1_2' (mező, színezhető), 't1_2' (szöveg)
//              RM(felt, szin, sorok, oszlopok, egyszerre) → a cs() szin listája
// venn2(o)     két halmaz: A, B (nevek), a, ab, b, ki (feliratok), r: rejtett kulcsok;   kulcsok: 'a', 'ab', 'b', 'ki', 'met' (a metszet kiemelése, rejtve)
// venn3(o)     három halmaz: nev: [A, B, C], sz: [csakA, csakB, csakC, AB, AC, BC, ABC, ki];  kulcsok: 'v0' … 'v7' (r: true → rejtve)
// teljes(o)    teljes gráf n ponttal: nevek;  kulcsok: élek 'e0_1', kiemelt él 'k0_1' (rejtve), pont 'p0'
// szekek(o)    n szék sorban: nev: { 0: 'A', 1: 'B' };  kulcsok: 's0' (színezhető), 'n0' (név)
const A = require('../../../engine/abrak');
const { TON, VIL } = require('../../15_statisztika/diagram');
const f = (x) => (+x).toFixed(1);
const T = (x, y, s, m = 36, c = 'ink', a = 'middle') => `<text x="${f(x)}" y="${f(y)}" font-size="${m}" text-anchor="${a}" dominant-baseline="central" fill="${TON[c] || c}">${s}</text>`;
const lap = (W, H, b) => A.svg(Math.round(W), Math.round(H), `<rect x="0" y="0" width="${Math.round(W)}" height="${Math.round(H)}" rx="22" fill="#ffffff"/>${b}`);
const rejt = (o) => (k) => o.r === true || (Array.isArray(o.r) && o.r.includes(k));

function racs(o) {
  const c = o.cs || 60, m = o.m || Math.round(c * 0.55), bx = o.sorfej ? (o.bal || 70) : 0, by = o.oszlopfej ? 46 : 0, W = 28 + bx + o.oszlopok * c, H = 28 + by + o.sorok * c, X = (j) => 14 + bx + j * c, Y = (i) => 14 + by + i * c; let b = '';
  (o.sorfej || []).forEach((s, i) => { b += T(14 + bx / 2, Y(i) + c / 2, s, m, 'blue'); });
  (o.oszlopfej || []).forEach((s, j) => { b += T(X(j) + c / 2, 14 + by / 2, s, m, 'blue'); });
  for (let i = 0; i < o.sorok; i++) for (let j = 0; j < o.oszlopok; j++) { b += A.resz(`m${i}_${j}`, `<rect data-sz="" x="${X(j)}" y="${Y(i)}" width="${c}" height="${c}" fill="#ffffff" stroke="#9aa8cc" stroke-width="3"/>`); const s = o.szoveg ? o.szoveg(i, j) : ''; if (s !== '' && s != null) b += A.resz(`t${i}_${j}`, T(X(j) + c / 2, Y(i) + c / 2, s, m)); }
  return lap(W, H, b);
}
const RM = (felt, szin, sorok, oszlopok, egyszerre) => { const L = []; for (let i = 0; i < sorok; i++) for (let j = 0; j < oszlopok; j++) if (felt(i, j)) L.push(`m${i}_${j}`); return egyszerre ? [[L.join('+'), szin]] : L.map((k) => [k, szin]); };

function venn2(o) {
  const R = rejt(o), r = 130, y = 210, x1 = 210, x2 = 370, h = Math.sqrt(r * r - 80 * 80), kor = (x, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${VIL[c]}" fill-opacity="0.55" stroke="${TON[c]}" stroke-width="5"/>`;
  return lap(580, 400, `<rect x="16" y="16" width="548" height="368" rx="18" fill="none" stroke="${TON.szurke}" stroke-width="4"/>` + kor(x1, 'blue') + kor(x2, 'amber')
    + A.resz('met', `<path d="M290 ${f(y - h)}A${r} ${r} 0 0 1 290 ${f(y + h)}A${r} ${r} 0 0 1 290 ${f(y - h)}Z" fill="${VIL.green}" stroke="${TON.green}" stroke-width="6"/>`, true)
    + T(110, 74, o.A, 38, 'blue') + T(470, 74, o.B, 38, 'amber') + [['a', 150], ['ab', 290], ['b', 430]].filter(([k]) => o[k] != null).map(([k, x]) => A.resz(k, T(x, y, o[k], 42), R(k))).join('') + (o.ki != null ? A.resz('ki', T(520, 352, o.ki, 38, 'szurke'), R('ki')) : ''));
}
function venn3(o) {
  const R = rejt(o), r = 128, C = [[215, 180, 'blue'], [365, 180, 'amber'], [290, 305, 'green']], P = [[150, 150], [430, 150], [290, 375], [290, 130], [208, 268], [372, 268], [290, 222], [530, 440]];
  return lap(580, 480, `<rect x="16" y="16" width="548" height="448" rx="18" fill="none" stroke="${TON.szurke}" stroke-width="4"/>` + C.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${VIL[c]}" fill-opacity="0.5" stroke="${TON[c]}" stroke-width="5"/>`).join('')
    + T(88, 60, o.nev[0], 36, 'blue') + T(492, 60, o.nev[1], 36, 'amber') + T(100, 412, o.nev[2], 36, 'green') + P.map(([x, y], i) => (o.sz[i] == null ? '' : A.resz('v' + i, T(x, y, o.sz[i], 40, i === 7 ? 'szurke' : 'ink'), R('v' + i)))).join(''));
}
function teljes(o) {
  const n = o.nevek.length, r = 160, cx = 230, cy = 215, P = o.nevek.map((_, i) => [cx + r * Math.sin(2 * Math.PI * i / n), cy - r * Math.cos(2 * Math.PI * i / n)]); let a = '', k = '';
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const l = (c, w) => `<line x1="${f(P[i][0])}" y1="${f(P[i][1])}" x2="${f(P[j][0])}" y2="${f(P[j][1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; a += A.resz(`e${i}_${j}`, l('#b9c2d9', 4)); k += A.resz(`k${i}_${j}`, l(TON.red, 9), true); }
  return lap(460, 430, a + k + P.map(([x, y], i) => A.resz('p' + i, `<circle data-sz="" cx="${f(x)}" cy="${f(y)}" r="30" fill="${VIL.blue}" stroke="${TON.blue}" stroke-width="4"/>` + T(x, y, o.nevek[i], 34))).join(''));
}
function szekek(o) {
  const s = o.s || 84, g = 12; let b = ''; const R = rejt(o);
  for (let i = 0; i < o.n; i++) { const x = 18 + i * (s + g); b += A.resz('s' + i, `<rect data-sz="" x="${x}" y="18" width="${s}" height="${s}" rx="16" fill="#eef3ff" stroke="${TON.blue}" stroke-width="4"/>`); if (o.nev && o.nev[i] != null) b += A.resz('n' + i, T(x + s / 2, 18 + s / 2, o.nev[i], 44), R('n' + i)); }
  return lap(36 + o.n * (s + g) - g, s + 36, b);
}
module.exports = { racs, RM, venn2, venn3, teljes, szekek };
