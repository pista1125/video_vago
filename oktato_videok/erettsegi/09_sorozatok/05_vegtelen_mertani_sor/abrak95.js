// 9.5 Sorozat határértéke, végtelen mértani sor – saját ábrák (az engine-t és a 08_fuggvenyek/grafikon.js-t nem módosítja).
//   const V = require('../abrak95');
//
// zenon()          az 1 hosszú út felezgetése (Zénón): a darabok 1/2, 1/4, 1/8, … egymás után.
//   Kulcsok: ut (az üres út a starttal és a céllal, látszik), p1 … p7 (a darabok, rejtve; p1–p4 felirattal), fut (a futó a start helyén, látszik).
// negyzetek(n)     egymásba írt négyzetek (az oldalfelező pontok összekötésével). Kulcsok: q0 (látszik), q1 … q(n−1) (rejtve), a0 (az a oldal felirata).
// haromszogek(n)   egymásba írt szabályos háromszögek (középvonal-háromszögek). Kulcsok: t0 (látszik), t1 … t(n−1) (rejtve), a0 (felirat).
// labda(h0, q, n)  pattogó labda: ejtés h0 méterről, utána q-szoros visszapattanások.
//   Kulcsok: talaj (látszik), ejt (a h0 ejtés, piros), b1 … bn (fel-le ívek, kék), c0 … c2 (a magasságok feliratai), tov (a „…”).
const A = require('../../../engine/abrak');

const KEK = A.TON.blue, LILA = A.TON.purple, PIROS = A.TON.red, ZOLD = A.TON.green, SARGA = A.TON.amber;

function zenon() {
  const W = 1600, H = 330, x0 = 90, x1 = 1510, y = 190, L = x1 - x0;
  let b = A.resz('ut', `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#c9d3ea" stroke-width="34" stroke-linecap="round"/>`
    + `<line x1="${x1}" y1="${y - 70}" x2="${x1}" y2="${y + 40}" stroke="${A.INK}" stroke-width="6"/>`
    + A.tx(x1, y - 95, 'cél', 38) + A.tx(x0, y + 75, '0', 36, { c: '#5a6478' }) + A.tx(x1, y + 75, '1', 36, { c: '#5a6478' }));
  const cim = ['1/2', '1/4', '1/8', '1/16'];
  for (let k = 1; k <= 7; k++) {
    const a = x0 + L * (1 - Math.pow(0.5, k - 1)), c = x0 + L * (1 - Math.pow(0.5, k));
    const sz = k % 2 ? KEK : LILA;
    b += A.resz('p' + k, `<rect x="${a + 2}" y="${y - 17}" width="${Math.max(c - a - 4, 2)}" height="34" rx="8" fill="${sz}"/>`
      + (k <= 4 ? A.tx((a + c) / 2, y - 52, cim[k - 1], 40 - 3 * k, { c: sz }) : ''), true);
  }
  b += A.resz('fut', A.tx(x0, y - 62, '🏃', 64));
  return A.svg(W, H, b, 1500);
}

function negyzetek(n = 6) {
  const W = 640, c = W / 2, r0 = 270;   // r: a csúcsok távolsága a középponttól
  const FILL = ['#ffffff', '#e4ecff', '#ece4ff', '#ddf4e8', '#fff1cc', '#fde2e6'];
  let b = '';
  for (let i = 0; i < n; i++) {
    const r = r0 * Math.pow(Math.SQRT1_2, i), fi = (i % 2 ? 0 : Math.PI / 4);
    const pts = [0, 1, 2, 3].map((j) => { const t = fi + j * Math.PI / 2; return `${(c + r * Math.cos(t)).toFixed(1)},${(c + r * Math.sin(t)).toFixed(1)}`; }).join(' ');
    b += A.resz('q' + i, `<polygon points="${pts}" fill="${FILL[i % FILL.length]}" stroke="${i ? LILA : A.VON}" stroke-width="${i ? 4 : 6}" stroke-linejoin="round"/>`, i > 0);
  }
  const s = r0 * Math.SQRT2;
  b += A.resz('a0', A.tx(c, c + s / 2 + 34, 'a', 42, { c: A.INK }));
  return A.svg(W, W + 30, b, 520);
}

function haromszogek(n = 5) {
  const W = 700, a = 620, mh = a * Math.sqrt(3) / 2, x0 = (W - a) / 2, yb = 40 + mh;
  let P = [[x0, yb], [x0 + a, yb], [x0 + a / 2, yb - mh]];
  let b = '';
  const FILL = ['#ffffff', '#e4ecff', '#ece4ff', '#ddf4e8', '#fff1cc'];
  for (let i = 0; i < n; i++) {
    const pts = P.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');
    b += A.resz('t' + i, `<polygon points="${pts}" fill="${FILL[i % FILL.length]}" stroke="${i ? LILA : A.VON}" stroke-width="${i ? 4 : 6}" stroke-linejoin="round"/>`, i > 0);
    P = [[(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2], [(P[1][0] + P[2][0]) / 2, (P[1][1] + P[2][1]) / 2], [(P[2][0] + P[0][0]) / 2, (P[2][1] + P[0][1]) / 2]];
  }
  b += A.resz('a0', A.tx(W / 2, yb + 36, 'a = 10 cm', 38));
  return A.svg(W, yb + 70, b, 560);
}

function labda(h0 = 5, q = 0.6, n = 6) {
  const W = 1500, G = 470, s = 76, x0 = 120;   // s: pixel / méter
  let b = A.resz('talaj', `<line x1="40" y1="${G}" x2="${W - 40}" y2="${G}" stroke="${A.VON}" stroke-width="6"/>`
    + `<rect x="40" y="${G + 3}" width="${W - 80}" height="22" fill="#e7ebf5"/>`);
  b += A.resz('ejt', A.huz(`M${x0} ${G - h0 * s}L${x0} ${G}`, PIROS, 7) + `<circle cx="${x0}" cy="${G - h0 * s - 22}" r="20" fill="${SARGA}" stroke="${A.VON}" stroke-width="4"/>`
    + A.tx(x0 - 18, G - h0 * s / 2, 'h₀ = 5 m', 36, { c: PIROS, a: 'end', halo: true }), true);
  let x = x0;
  const fmt = (v) => String(Math.round(v * 1000) / 1000).replace('.', ',');
  for (let k = 1; k <= n; k++) {
    const h = h0 * Math.pow(q, k), w = 290 * Math.pow(Math.sqrt(q), k - 1) + 40;
    const d = `M${x} ${G}Q${x + w / 2} ${G - 2 * h * s} ${x + w} ${G}`;
    b += A.resz('b' + k, A.huz(d, KEK, 6), true);
    if (k <= 3) b += A.resz('c' + (k - 1), A.tx(x + w / 2, G - h * s - 30, `h${'₁₂₃'[k - 1]} = ${fmt(h)} m`, 34, { c: KEK, halo: true }), true);
    x += w;
  }
  b += A.resz('tov', A.tx(x + 50, G - 20, '…', 60), true);
  return A.svg(W, G + 40, b, 1400);
}

module.exports = { zenon, negyzetek, haromszogek, labda };
