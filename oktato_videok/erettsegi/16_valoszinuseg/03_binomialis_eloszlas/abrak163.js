// 16.3 Binomiális eloszlás – kiegészítő ábrák (a ../valszin.js fölött).
//   binom(n, p)         a P(0), …, P(n) lista;    oszlopok(n, p, o)   a binomiális eloszlás oszlopdiagramja (o: a V.eloszlas mezői, ig: az utolsó ábrázolt érték, kiemel: (k) => igaz/hamis)
//   sorrendek(n, k)     az összes siker–kudarc sorrend, pl. sorrendek(4, 2) → ['SSKK', …];    sorok(L, o)   sorrendek színes körökkel, kulcsok: 's0', 's1', …
const V = require('../valszin');
const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
const binom = (n, p) => Array.from({ length: n + 1 }, (_, k) => C(n, k) * p ** k * (1 - p) ** (n - k));
const oszlopok = (n, p, o = {}) => {
  const ig = o.ig ?? n, L = binom(n, p).slice(0, ig + 1);
  return V.eloszlas({ ertekek: L.map((_, k) => k), p: L, felirat: o.felirat ?? L.map((x) => x.toFixed(o.tiz ?? 3).replace('.', ',')), szinek: L.map((_, k) => (o.kiemel && o.kiemel(k) ? 'green' : 'blue')), ...o });
};
const sorrendek = (n, k) => { const L = []; const lep = (s, i) => { if (s.length === n) { if (i === k) L.push(s); return; } if (i < k) lep(s + 'S', i + 1); lep(s + 'K', i); }; lep('', 0); return L; };
const sorok = (L, o = {}) => {
  const d = 64, m = 74, w = L[0].length * d + 20, A = require('../../../engine/abrak');
  const b = L.map((s, i) => A.resz(`s${i}`, [...s].map((c, j) => `<circle cx="${42 + j * d}" cy="${38 + i * m}" r="27" fill="${c === 'S' ? '#a6e3c5' : '#f7b3bc'}" stroke="${c === 'S' ? '#0f9d63' : '#d6334a'}" stroke-width="3"/><text x="${42 + j * d}" y="${48 + i * m}" text-anchor="middle" font-size="28" font-weight="700" fill="#0f1b3d">${c === 'S' ? '✓' : '✗'}</text>`).join(''), o.r)).join('');
  return A.svg(w, L.length * m + 6, b);
};
module.exports = { C, binom, oszlopok, sorrendek, sorok };
