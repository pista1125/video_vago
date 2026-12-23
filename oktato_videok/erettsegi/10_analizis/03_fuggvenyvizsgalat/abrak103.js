// 10.3 Függvényvizsgálat és szélsőérték-feladatok – saját ábrák a két videóhoz.
// Az engine-t és a grafikon.js-t nem módosítja: kész svg-t ad az `abra` elemhez (A.svg, A.resz, A.tx, A.huz).
//   const F = require('../abrak103');
//
// vizsgalat(o)   függvényvizsgálati táblázat (a 6.4 E `elojel` ábrájából, ../../../06_egyenletek_egyenlotlensegek/04_masodfoku_egyenlotlenseg/abrak64.js):
//   { pontok: ['1', '3'], sorok: [{ nev: 'f′(x)', j: ['+', '0', '−', '0', '+'] }, { nev: 'f(x)', j: ['↗', '6', '↘', '2', '↗'] },
//     { nev: 'szélsőérték', j: ['', 'max', '', 'min', ''] }], fej: [..] (saját oszlopfejek, pl. zárt intervallumnál), sz }
//   A j lista hossza 2k + 1 (intervallum, pont, intervallum, …). Jelek: '+', '−', '0', '↗', '↘', '∪', '∩', 'max', 'min', 'infl.', bármi más szöveg.
//   Kulcsok: fej (rács, fejléc, sornevek, látszik), c{r}_{c} (a cellák, rejtve; háttérrel: cs(id, { szin: [['c2_1', 'lila']] })).
//   sorK(r, n): a sor celláinak kulcsai egymás után (mutat), egyben(r, n): egyszerre ('c0_0+c0_1+…').
// karton(o)      kartonlap kivágott sarkokkal és a belőle hajtott nyitott doboz: { a: 30, x: 5, felirat: { a: '30 cm', x: 'x', b: '30 − 2x' } }
//   Kulcsok: lap (látszik), sarok (kivágott négyzetek), hajt (hajtásvonalak), mer (méretek), doboz (a kész doboz).
// felgomb()      félgömb (15 cm) alá írt henger tengelymetszete. Kulcsok: gomb (látszik), henger, sug (sugár: 15), cimke (r, m).
// kerites()      két oldalán természetes határ, két oldalán kerítés. Kulcsok: alap (látszik), x, y.
// negyParabola() a 2023. okt. emelt 4. a) négy kis grafikonja. Kulcsok: g (látszik), e1 … e4 (érintő az a helyen).
const A = require('../../../engine/abrak');

const VON = A.VON, INK = A.INK, TON = A.TON;

// ---- Függvényvizsgálati táblázat ----
function vizsgalat(o) {
  const k = o.pontok.length, n = 2 * k + 1, NW = o.nevW || 250, IW = o.iw || 230, PW = o.pw || 130, RH = 82, HH = 82;
  const cw = (c) => (c % 2 === 0 ? IW : PW);
  const cx = []; let x = NW; for (let c = 0; c < n; c++) { cx.push(x); x += cw(c); }
  const W = x + 6, rows = o.sorok.length, H = HH + rows * RH + 6;
  const fejSz = (c) => (o.fej ? o.fej[c] : c % 2 === 1 ? o.pontok[(c - 1) / 2]
    : c === 0 ? `x &lt; ${o.pontok[0]}` : c === n - 1 ? `x &gt; ${o.pontok[k - 1]}` : `${o.pontok[c / 2 - 1]} &lt; x &lt; ${o.pontok[c / 2]}`);
  const SZIN = { '+': TON.green, '−': TON.red, '↗': TON.green, '↘': TON.red, '∪': TON.blue, '∩': TON.purple, max: TON.red, min: TON.blue, 'infl.': TON.amber };
  const szin = (s) => SZIN[s] || INK;
  const mer = (s) => (['+', '−', '0', '↗', '↘', '∪', '∩'].includes(s) ? 56 : s.length <= 3 ? 40 : 32);
  let racs = `<rect x="3" y="3" width="${W - 6}" height="${H - 6}" fill="#ffffff" stroke="${VON}" stroke-width="4" rx="10"/>`
    + `<rect x="3" y="3" width="${W - 6}" height="${HH}" fill="${A.C.szurke}" stroke="${VON}" stroke-width="4" rx="10"/>`;
  for (let r = 1; r < rows; r++) racs += `<path d="M3 ${HH + r * RH}H${W - 3}" stroke="${VON}" stroke-width="2"/>`;
  cx.forEach((v) => { racs += `<path d="M${v} 3V${H - 3}" stroke="${VON}" stroke-width="2"/>`; });
  racs += A.tx(NW / 2, HH / 2 + 3, 'x', 40);
  cx.forEach((v, c) => { racs += A.tx(v + cw(c) / 2, HH / 2 + 3, fejSz(c), c % 2 ? 40 : 32); });
  o.sorok.forEach((s, r) => { racs += A.tx(NW / 2, HH + r * RH + RH / 2, s.nev, s.nev.length > 8 ? 32 : 38, { c: r === rows - 1 && o.utolsoLila !== false ? TON.purple : INK }); });
  let body = A.resz('fej', racs);
  o.sorok.forEach((s, r) => {
    for (let c = 0; c < n; c++) {
      const v = s.j[c] == null ? '' : String(s.j[c]);
      body += A.resz(`c${r}_${c}`, `<rect data-sz="" x="${cx[c] + 4}" y="${HH + r * RH + 4}" width="${cw(c) - 8}" height="${RH - 8}" rx="8" fill="#ffffff"/>`
        + (v ? A.tx(cx[c] + cw(c) / 2, HH + r * RH + RH / 2 + 2, v, mer(v), { c: szin(v) }) : ''), true);
    }
  });
  return A.svg(W, H, body, o.sz || W);
}
const sorK = (r, n) => Array.from({ length: n }, (_, c) => `c${r}_${c}`);
const egyben = (r, n) => sorK(r, n).join('+');

// ---- Kartonlap kivágott sarkokkal + a doboz ----
function karton(o = {}) {
  const a = o.a || 30, x = o.x || 5, f = o.felirat || {};
  const S = 360, s = (S * x) / a, X0 = 60, Y0 = 50, W = 980, H = 480;
  const sarkok = [[X0, Y0], [X0 + S - s, Y0], [X0, Y0 + S - s], [X0 + S - s, Y0 + S - s]];
  const lap = `<rect x="${X0}" y="${Y0}" width="${S}" height="${S}" fill="#f3dfb8" stroke="#b98a3a" stroke-width="5"/>`;
  const sarok = sarkok.map(([p, q]) => `<rect x="${p}" y="${q}" width="${s}" height="${s}" fill="${A.C.piros}" stroke="${TON.red}" stroke-width="4"/>`
    + `<path d="M${p + 8} ${q + 8}L${p + s - 8} ${q + s - 8}M${p + s - 8} ${q + 8}L${p + 8} ${q + s - 8}" stroke="${TON.red}" stroke-width="4"/>`).join('');
  const hajt = `<path d="M${X0 + s} ${Y0}V${Y0 + S}M${X0 + S - s} ${Y0}V${Y0 + S}M${X0} ${Y0 + s}H${X0 + S}M${X0} ${Y0 + S - s}H${X0 + S}" stroke="${VON}" stroke-width="3" stroke-dasharray="12 9"/>`;
  const mer = A.tx(X0 + s / 2, Y0 + s / 2, f.x || 'x', 34, { c: TON.red, halo: true })
    + A.tx(X0 + S / 2, Y0 + S / 2, f.b || `${a} − 2x`, 36, { c: TON.blue, halo: true })
    + `<path d="M${X0 + s} ${Y0 + S / 2 + 30}H${X0 + S - s}" stroke="${TON.blue}" stroke-width="3"/>`
    + A.tx(X0 + S / 2, Y0 + S + 34, f.a || `${a} cm`, 34);
  // a doboz: ferde (kavalier) vetület
  const bw = 230, bh = 90, dx = 90, dy = -60, bx = 640, by = 300;
  const doboz = `<path d="M${bx} ${by - bh}L${bx + dx} ${by - bh + dy}L${bx + bw + dx} ${by - bh + dy}L${bx + bw} ${by - bh}Z" fill="#fbf1dc" stroke="#b98a3a" stroke-width="4"/>`
    + `<path d="M${bx + bw} ${by}L${bx + bw + dx} ${by + dy}L${bx + bw + dx} ${by - bh + dy}L${bx + bw} ${by - bh}Z" fill="#ecd3a2" stroke="#b98a3a" stroke-width="4"/>`
    + `<rect x="${bx}" y="${by - bh}" width="${bw}" height="${bh}" fill="#f3dfb8" stroke="#b98a3a" stroke-width="4"/>`
    + `<path d="M${bx} ${by - bh}L${bx + dx} ${by - bh + dy}" stroke="#b98a3a" stroke-width="4"/>`
    + A.tx(bx + bw / 2, by + 34, f.b || `${a} − 2x`, 32, { c: TON.blue }) + A.tx(bx - 18, by - bh / 2, f.x || 'x', 34, { a: 'end', c: TON.red })
    + A.tx(bx + bw / 2 + 40, by - bh - 110, 'V = x · (' + (f.b || `${a} − 2x`) + ')²', 34, { c: TON.purple });
  return A.svg(W, H, A.resz('lap', lap) + A.resz('sarok', sarok, true) + A.resz('hajt', hajt, true) + A.resz('mer', mer, true) + A.resz('doboz', doboz, true), o.sz || W);
}

// ---- Félgömb alá írt henger (tengelymetszet) ----
function felgomb(o = {}) {
  const W = 760, H = 420, R = 320, cx = W / 2, cy = 370, al = (o.szog || 36) * Math.PI / 180;
  const rx = R * Math.cos(al), my = R * Math.sin(al);
  const gomb = `<path d="M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}Z" fill="#eef3ff" stroke="${TON.blue}" stroke-width="5"/>`
    + `<path d="M${cx - R - 30} ${cy}H${cx + R + 30}" stroke="${VON}" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="7" fill="${INK}"/>`;
  const henger = `<rect x="${cx - rx}" y="${cy - my}" width="${2 * rx}" height="${my}" fill="${A.C.sarga}" fill-opacity="0.8" stroke="${TON.amber}" stroke-width="5"/>`
    + `<circle cx="${cx + rx}" cy="${cy - my}" r="8" fill="${TON.amber}"/>`;
  const sug = `<path d="M${cx} ${cy}L${cx + rx} ${cy - my}" stroke="${TON.red}" stroke-width="5"/>` + A.tx(cx + rx / 2 - 20, cy - my / 2 - 24, '15', 38, { c: TON.red, halo: true });
  const cimke = `<path d="M${cx} ${cy - 16}H${cx + rx}" stroke="${TON.purple}" stroke-width="4"/>` + A.tx(cx + rx / 2 + 30, cy - 40, 'r', 40, { c: TON.purple, halo: true })
    + A.tx(cx + rx + 30, cy - my / 2, 'm', 40, { c: TON.purple, a: 'start', halo: true });
  return A.svg(W, H, A.resz('gomb', gomb) + A.resz('henger', henger, true) + A.resz('sug', sug, true) + A.resz('cimke', cimke, true), o.sz || W);
}

// ---- Kerítés: két oldalon természetes határ ----
function kerites(o = {}) {
  const W = 790, H = 420, X0 = 90, Y0 = 60, w = 460, h = 260;
  const alap = `<rect x="${X0}" y="${Y0}" width="${w}" height="${h}" fill="${A.C.zold}" fill-opacity="0.55"/>`
    + `<path d="M${X0} ${Y0 - 20}V${Y0 + h}H${X0 + w + 20}" stroke="#2f7d4f" stroke-width="16" fill="none" stroke-linecap="round"/>`
    + A.tx(X0 + w / 2, Y0 + h + 44, 'természetes határ', 30, { c: '#2f7d4f' }) + A.tx(X0 - 40, Y0 + h / 2, '🌲', 44)
    + A.tx(X0 + w / 2, Y0 + h / 2, '🌱🌱🌱', 46);
  const xk = A.huz(`M${X0} ${Y0}H${X0 + w}`, TON.amber, 9) + A.tx(X0 + w / 2, Y0 - 32, o.x || 'x  (5 ezer Ft/m)', 32, { c: TON.amber, halo: true });
  const yk = A.huz(`M${X0 + w} ${Y0}V${Y0 + h}`, TON.red, 9) + A.tx(X0 + w + 20, Y0 + h / 2, o.y || 'y', 36, { c: TON.red, a: 'start', halo: true })
    + A.tx(X0 + w + 20, Y0 + h / 2 + 42, '(10 ezer Ft/m)', 26, { c: TON.red, a: 'start' });
  return A.svg(W, H, A.resz('alap', alap) + A.resz('x', xk, true) + A.resz('y', yk, true), o.sz || W);
}

// ---- 2023. okt. emelt 4. a): négy másodfokú függvény az a hellyel ----
function negyParabola(o = {}) {
  const PW = 300, PH = 230, G = 20, a = 2, lo = -2, hi = 4, from = -1, to = 5;
  const fv = [(x) => -0.3 * (x - 2) ** 2 - 0.8, (x) => -0.25 * (x - 3.2) ** 2 + 2.8, (x) => 0.25 * (x - 0.8) ** 2 + 1, (x) => 0.25 * (x - 3.2) ** 2 + 0.8];
  const dv = [(x) => -0.6 * (x - 2), (x) => -0.5 * (x - 3.2), (x) => 0.5 * (x - 0.8), (x) => 0.5 * (x - 3.2)];
  const rom = ['I.', 'II.', 'III.', 'IV.'];
  let g = '', e = '';
  fv.forEach((f, i) => {
    const ox = i * (PW + G);
    const px = (x) => ox + 14 + ((x - from) / (to - from)) * (PW - 28), py = (y) => 12 + ((hi - y) / (hi - lo)) * (PH - 60);
    g += `<rect x="${ox}" y="0" width="${PW}" height="${PH}" rx="14" fill="#ffffff" stroke="#dfe5f3" stroke-width="3"/>`;
    g += `<path d="M${px(from)} ${py(0)}H${px(to) - 4}M${px(0)} ${py(lo)}V${py(hi)}" stroke="${VON}" stroke-width="3"/>`
      + A.tx(px(to) - 10, py(0) + 22, 'x', 24, { c: '#5a6478' }) + A.tx(px(0) - 14, py(hi) + 8, 'y', 24, { c: '#5a6478' });
    const d = []; let ny = false;
    for (let q = 0; q <= 200; q++) { const x = from + ((to - from) * q) / 200, y = f(x); if (y < lo || y > hi) { ny = false; continue; } d.push(`${ny ? 'L' : 'M'}${px(x).toFixed(1)} ${py(y).toFixed(1)}`); ny = true; }
    g += `<path d="${d.join('')}" fill="none" stroke="${TON.purple}" stroke-width="5"/>`;
    g += `<path d="M${px(a)} ${py(0)}V${py(f(a))}H${px(0)}" stroke="${VON}" stroke-width="2.5" stroke-dasharray="7 6" fill="none"/>`
      + `<circle cx="${px(a)}" cy="${py(f(a))}" r="7" fill="${TON.blue}"/>` + A.tx(px(a) + 4, py(0) + (f(a) < 0 ? -18 : 22), 'a', 26, { c: TON.blue, halo: true })
      + A.tx(ox + PW / 2, PH - 18, rom[i], 32);
    const m = dv[i](a), x1 = a - 1.2, x2 = a + 1.2;
    e += A.resz('e' + (i + 1), `<path d="M${px(x1)} ${py(f(a) + m * (x1 - a))}L${px(x2)} ${py(f(a) + m * (x2 - a))}" stroke="${TON.amber}" stroke-width="4" stroke-dasharray="10 7"/>`, true);
  });
  const W = 4 * PW + 3 * G;
  return A.svg(W, PH, A.resz('g', g) + e, o.sz || W);
}

module.exports = { vizsgalat, sorK, egyben, karton, felgomb, kerites, negyParabola };
