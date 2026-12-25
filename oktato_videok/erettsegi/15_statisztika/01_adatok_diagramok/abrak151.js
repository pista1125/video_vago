// 15.1 Adatok rendezése és ábrázolása – kiegészítő ábrák a közös ../diagram.js fölé.
// meret(svg, w)      ugyanaz az ábra w px szélesre méretezve (a D.TR a kész svg szélességét veszi alapul)
// strigula(o)        gyakorisági táblázat strigulákkal: fej: ['testvérek', 'strigula', 'fő'], sorok: [['0', 5], …], szel: [..];  kulcsok: 's0', … (strigulák), 'n0', … (darabszám), 'n_ossz' (összesen sor, ha ossz: true) – mind rejtve indul
// halmoz(o)          halmozott oszlopdiagram: cimkek, sorozatok: [{ nev, ertekek, szin }] (alulról fölfelé), max, lepes, y, szaz: true (100%-os), egyseg;  kulcsok: 'o0_1' (0. réteg, 1. oszlop), feliratok: 'e0_1' (r: true → rejtve)
// ikonok(L)          kis diagramképek egymás alatt/mellett: L elemei 'oszlop' | 'kor' | 'vonal' | 'hiszt' | 'pont' | 'halmoz';  kulcsok: 'i0', 'i1', … (rejtve indulnak)
const A = require('../../../engine/abrak');
const D = require('../diagram');
const { TON, VIL, hu } = D;
const f1 = (x) => (+x).toFixed(1);
const T = (x, y, s, m, c = 'ink', a = 'middle') => `<text x="${f1(x)}" y="${f1(y)}" font-size="${m}" text-anchor="${a}" dominant-baseline="central" fill="${TON[c] || c}">${s}</text>`;
const V = (x1, y1, x2, y2, c = 'szurke', w = 3) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${TON[c] || c}" stroke-width="${w}" stroke-linecap="round"/>`;
const lap = (W, H, b) => A.svg(W, H, `<rect x="0" y="0" width="${W}" height="${H}" rx="22" fill="#ffffff"/>${b}`);
const meret = (svg, w) => svg.replace(/^<svg width="([\d.]+)" height="([\d.]+)"/, (_, a, b) => `<svg width="${w}" height="${Math.round(b * w / a)}"`);

function strigula(o) {
  const w = o.szel || [170, 260, 110], m = 36, mag = 62, W = w[0] + w[1] + w[2] + 28, n = o.sorok.length, H = (n + 1 + (o.ossz ? 1 : 0)) * mag + 28, xs = [14, 14 + w[0], 14 + w[0] + w[1]];
  const cella = (i, j, fej) => `<rect x="${xs[j]}" y="${14 + i * mag}" width="${w[j]}" height="${mag}" fill="${fej ? '#dfe8ff' : '#ffffff'}" stroke="#9aa8cc" stroke-width="3"/>`;
  let b = o.fej.map((s, j) => cella(0, j, true) + T(xs[j] + w[j] / 2, 14 + mag / 2, s, m, 'blue')).join('');
  o.sorok.forEach(([nev, db], i) => { const y = 14 + (i + 1) * mag, k = y + mag / 2;
    b += cella(i + 1, 0, true) + cella(i + 1, 1) + cella(i + 1, 2) + T(xs[0] + w[0] / 2, k, nev, m, 'blue');
    let s = '', x = xs[1] + 26; for (let j = 0; j < db; j++) { if (j % 5 === 4) { s += V(x - 66, k + 14, x - 4, k - 14, 'red', 5); x += 16; } else { s += V(x, k - 19, x, k + 19, 'ink', 5); x += 16; } }
    b += A.resz('s' + i, s, true) + A.resz('n' + i, T(xs[2] + w[2] / 2, k, db, m + 4), true); });
  if (o.ossz) { const y = 14 + (n + 1) * mag; b += cella(n + 1, 0, true) + cella(n + 1, 1) + cella(n + 1, 2) + T(xs[0] + w[0] / 2, y + mag / 2, 'összesen', m, 'blue') + A.resz('n_ossz', T(xs[2] + w[2] / 2, y + mag / 2, o.sorok.reduce((q, r) => q + r[1], 0), m + 4, 'red'), true); }
  return lap(W, H, b);
}

function halmoz(o) {
  const W = o.W || 620, H = o.H || 460, m = 34, n = o.cimkek.length, S = o.sorozatok, ossz = o.cimkek.map((_, j) => S.reduce((q, s) => q + s.ertekek[j], 0)), max = o.szaz ? 100 : o.max, lep = o.szaz ? 25 : o.lepes, egy = o.szaz ? '%' : '';
  const x0 = 34 + String(max + egy).length * m * 0.47, x1 = W - 20, y1 = (o.y ? m + 14 : 0) + m + 34, y0 = H - m - 24, Y = (v) => y0 - v / max * (y0 - y1), d = (x1 - x0) / n, w = d * 0.56; let b = '';
  for (let v = 0; v <= max + 1e-9; v += lep) b += V(x0, Y(v), x1, Y(v), v ? '#dfe5f3' : 'szurke', v ? 2.5 : 4) + T(x0 - 12, Y(v), v + egy, m, 'szurke', 'end');
  b += V(x0, y0, x0, y1 - 12, 'szurke', 4); if (o.y) b += T(12, m / 2 + 6, o.y, m, 'szurke', 'start');
  let jx = x0; S.forEach((s) => { const y = y1 - m / 2 - 18; b += `<rect x="${f1(jx)}" y="${f1(y - 12)}" width="24" height="24" rx="5" fill="${VIL[s.szin]}" stroke="${TON[s.szin]}" stroke-width="3"/>` + T(jx + 34, y, s.nev, m, s.szin, 'start'); jx += 72 + s.nev.length * m * 0.47; });
  o.cimkek.forEach((c, j) => { const x = x0 + d * (j + 0.5); b += T(x, y0 + m / 2 + 10, c, m); let al = 0; S.forEach((s, i) => { const v = o.szaz ? s.ertekek[j] / ossz[j] * 100 : s.ertekek[j], a = al; al += v;
    b += A.resz(`o${i}_${j}`, `<path class="huz" pathLength="1" d="M${f1(x)} ${f1(Y(a))}V${f1(Y(al))}" fill="none" stroke="${VIL[s.szin]}" stroke-width="${f1(w)}" stroke-linecap="butt"/><rect x="${f1(x - w / 2)}" y="${f1(Y(al))}" width="${f1(w)}" height="${f1(Y(a) - Y(al))}" fill="none" stroke="${TON[s.szin]}" stroke-width="4"/>`, !!o.r)
      + A.resz(`e${i}_${j}`, T(x, (Y(a) + Y(al)) / 2, hu(+v.toFixed(1)) + egy, m), !!o.r || !!o.re); }); });
  return lap(W, H, b);
}

const IK = {
  oszlop: (c) => [[14, 46], [58, 84], [102, 62]].map(([x, h]) => `<rect x="${x}" y="${100 - h}" width="28" height="${h}" fill="${VIL[c]}" stroke="${TON[c]}" stroke-width="4"/>`).join('') + V(4, 100, 140, 100, 'szurke', 4),
  kor: (c) => `<circle cx="72" cy="54" r="46" fill="${VIL[c]}" stroke="${TON[c]}" stroke-width="4"/>` + V(72, 54, 72, 8, c, 4) + V(72, 54, 116, 68, c, 4) + V(72, 54, 36, 82, c, 4),
  vonal: (c) => `<path d="M10 78L44 40L78 56L128 12" fill="none" stroke="${TON[c]}" stroke-width="6" stroke-linejoin="round"/>` + [[10, 78], [44, 40], [78, 56], [128, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${TON[c]}"/>`).join('') + V(4, 100, 140, 100, 'szurke', 4),
  hiszt: (c) => [[10, 30, 30], [40, 30, 74], [70, 30, 90], [100, 34, 40]].map(([x, w, h]) => `<rect x="${x}" y="${100 - h}" width="${w}" height="${h}" fill="${VIL[c]}" stroke="${TON[c]}" stroke-width="4"/>`).join('') + V(4, 100, 140, 100, 'szurke', 4),
  pont: (c) => [[18, 82], [36, 64], [52, 70], [70, 46], [90, 50], [104, 28], [126, 18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${VIL[c]}" stroke="${TON[c]}" stroke-width="4"/>`).join('') + V(4, 100, 140, 100, 'szurke', 4),
  halmoz: (c) => [[24, 50, 86], [84, 34, 86]].map(([x, a, h]) => `<rect x="${x}" y="${100 - h}" width="36" height="${h}" fill="#ffffff" stroke="${TON[c]}" stroke-width="4"/><rect x="${x}" y="${100 - a}" width="36" height="${a}" fill="${VIL[c]}" stroke="${TON[c]}" stroke-width="4"/>`).join('') + V(4, 100, 140, 100, 'szurke', 4),
};
function ikonok(L, o = {}) {
  const szin = ['blue', 'amber', 'green', 'purple', 'red', 'cyan'], osz = o.osz || 1, W = osz * 190 + 16, sor = Math.ceil(L.length / osz), H = sor * 126 + 16;
  return lap(W, H, L.map((n, i) => A.resz('i' + i, `<g transform="translate(${8 + (i % osz) * 190 + 24} ${8 + Math.floor(i / osz) * 126 + 10})">${IK[n](szin[i])}</g>`, true)).join(''));
}
module.exports = { meret, strigula, halmoz, ikonok };
