// Kész, lépésenként mozgatható ábrák a render.html "abra" eleméhez.
//   const A = require('../../../../engine/abrak');
//   show: A.abra('p', A.pascal(6), 'Pascal-háromszög')      majd   { t: 'do', id: 'p', mutat: ['s0', 's1'], szin: [['p4_2', 'sarga']] }
// Az svg részein data-k a kulcs; data-r: kezdetben rejtett; data-sz: ezt az alakzatot színezi a "szin".
const C = { piros: '#f4a3ad', kek: '#9db8ff', zold: '#9fe0c0', sarga: '#ffdf80', lila: '#cdb8ff', feher: '#ffffff', szurke: '#dfe5f3' };
const INK = '#0f1b3d', VON = '#43507a';
const svg = (w, h, body, sz) => `<svg width="${sz || w}" height="${Math.round(h * (sz || w) / w)}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const abra = (id, html, leiras, egyeb) => ({ t: 'abra', id, html, leiras, ...egyeb });
const tx = (x, y, s, m = 44, o = {}) => `<text x="${x}" y="${y}" font-size="${m}" text-anchor="${o.a || 'middle'}" dominant-baseline="central" fill="${o.c || INK}"${o.halo ? ' stroke="#eef3ff" stroke-width="12" paint-order="stroke"' : ''}${o.k ? ` data-k="${o.k}"` : ''}${o.r ? ' data-r=""' : ''}>${s}</text>`;
const resz = (k, body, r) => `<g data-k="${k}"${r ? ' data-r=""' : ''}>${body}</g>`;
const huz = (d, szin = VON, w = 6, egyeb = '') => `<path class="huz" pathLength="1" d="${d}" fill="none" stroke="${szin}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${egyeb}/>`;

// Színezhető tartományok: [{ k: 'A', d: 'M…Z', x, y, nev }]  -> do: szin: [['A', C.piros]]
const tartomanyok = (w, h, L, sz) => svg(w, h, L.map((t) => resz(t.k, `<path data-sz="" d="${t.d}" fill="#fff" stroke="${VON}" stroke-width="5" stroke-linejoin="round"/>${t.nev === '' ? '' : tx(t.x, t.y, t.nev || t.k, t.m || 46)}`)).join(''), sz);

// Általános fa: [{ k, x, y, szulo, html, tone }]; az él a ponttal együtt jelenik meg. A gyökér (szulo nélkül) rögtön látszik.
const TON = { blue: '#2b5ce6', green: '#0f9d63', red: '#d6334a', amber: '#c77700', purple: '#7c4dff', cyan: '#0a8fb0' };
function fa(w, h, L, o = {}) {
  const m = o.m || 42, by = Object.fromEntries(L.map((n) => [n.k, n]));
  const H = m * 0.72, W = (n) => Math.max(...n.html.split('\n').map((s) => s.length)) * m * 0.43 + 40, sorok = (n) => n.html.split('\n');
  const hh = (n) => H + (sorok(n).length - 1) * m * 0.45;
  return svg(w, h, L.map((n) => {
    const sz = n.szulo && by[n.szulo], c = TON[n.tone || 'blue'];
    const el = sz ? huz(o.fekvo ? `M${sz.x + W(sz) / 2} ${sz.y}L${n.x - W(n) / 2} ${n.y}` : `M${sz.x} ${sz.y + hh(sz)}L${n.x} ${n.y - hh(n)}`, c, 6) : '';
    const cim = n.el ? tx(...(o.fekvo ? [(sz.x + W(sz) / 2 + n.x - W(n) / 2) / 2, (sz.y + n.y) / 2 - 26] : [(sz.x + n.x) / 2 + (n.x < sz.x ? -50 : 50), (sz.y + n.y) / 2]), n.el, m * 0.9, { c, halo: true }) : '';
    return resz(n.k, el + cim + `<rect x="${n.x - W(n) / 2}" y="${n.y - hh(n)}" width="${W(n)}" height="${2 * hh(n)}" rx="18" fill="#fff" stroke="${c}" stroke-width="5"/>`
      + sorok(n).map((s, i, a) => tx(n.x, n.y + 2 + (i - (a.length - 1) / 2) * m * 0.92, s, m)).join(''), !!n.szulo);
  }).join(''));
}

// Pascal-háromszög 0..n. sor; egy szám kulcsa p{n}_{k}, egy teljes sor: sorK(n)
const sorK = (n) => Array.from({ length: n + 1 }, (_, k) => `p${n}_${k}`).join('+');
function pascal(n, o = {}) {
  const dx = o.dx || 110, dy = o.dy || 66, w = dx * (n + 1) + 20; let b = '', sor = [1];
  for (let i = 0; i <= n; i++) {
    sor.forEach((v, k) => { const x = w / 2 + (k - i / 2) * dx, y = dy / 2 + i * dy + 4;
      b += resz(`p${i}_${k}`, `<ellipse data-sz="" cx="${x}" cy="${y}" rx="${dx * 0.42}" ry="${dy * 0.45}" fill="#ffffff00"/>${tx(x, y + 2, v, dy * 0.74)}`, !o.latszik); });
    sor = [1, ...sor.slice(1).map((v, k) => v + sor[k]), 1];
  }
  return svg(w, dy * (n + 1) + 10, b);
}

// Rács: a jobbra, b fel; utak: { ut1: 'JJFJFJF' } -> kulcsok: ut1, …
function racs(a, b, utak, o = {}) {
  const s = o.s || 90, m = 50, X = (i) => m + i * s, Y = (j) => m + (b - j) * s; let h = '';
  for (let i = 0; i <= a; i++) h += `<path d="M${X(i)} ${Y(0)}V${Y(b)}" stroke="#a9b6d8" stroke-width="5"/>`;
  for (let j = 0; j <= b; j++) h += `<path d="M${X(0)} ${Y(j)}H${X(a)}" stroke="#a9b6d8" stroke-width="5"/>`;
  Object.entries(utak).forEach(([k, u], q) => { let i = 0, j = 0, d = `M${X(0)} ${Y(0)}`; [...u].forEach((c) => { if (c === 'J') i++; else j++; d += `L${X(i)} ${Y(j)}`; });
    h += resz(k, huz(d, [TON.red, TON.blue, TON.green][q % 3], 13), true); });
  h += `<circle cx="${X(0)}" cy="${Y(0)}" r="17" fill="${TON.green}"/><circle cx="${X(a)}" cy="${Y(b)}" r="17" fill="${TON.red}"/>`;
  return svg(2 * m + a * s, 2 * m + b * s, h);
}

// Kártyák egy sorban: kartyak(['M', 'A', …], { cls: ['sarga', …], idx: ['1', …] }); kulcs: b0, b1, …
function kartyak(L, o = {}) {
  const s = o.s || 110, g = o.g ?? 26, hh = o.h || s * 1.2, w = L.length * (s + g) + 20;
  return svg(o.w || w, (o.H || hh + 20), L.map((c, i) => { const x = 10 + i * (s + g);
    return resz(`b${i}`, `<rect data-sz="" x="${x}" y="10" width="${s}" height="${hh}" rx="18" fill="${C[(o.cls || [])[i]] || (o.cls || [])[i] || '#fff'}" stroke="${VON}" stroke-width="5"/>`
      + tx(x + s / 2, 10 + hh / 2, c, o.m || s * 0.75) + (o.idx ? tx(x + s - 20, hh - 8, o.idx[i], s * 0.3, { c: '#5a6788' }) : ''), o.rejtett); }).join(''));
}

// Golyók és pálcikák: golyok('oo|ooo|') -> kulcsok: g0, g1, … (sorban, balról jobbra)
const golyok = (minta, o = {}) => { const s = o.s || 84; return svg(minta.length * s + 20, o.h || 110, [...minta].map((c, i) => { const x = 10 + (i + 0.5) * s;
  return resz(`g${i}`, c === '|' ? `<rect x="${x - 7}" y="8" width="14" height="94" rx="7" fill="${TON.red}"/>` : `<circle data-sz="" cx="${x}" cy="55" r="${s * 0.4}" fill="${C.kek}" stroke="${VON}" stroke-width="5"/>`, o.rejtett); }).join('')); };

// Kerek asztal: asztal(['A', 'B', …], { szam: true }); kulcs: u0, u1, … (az óramutató járása szerint, felülről)
function asztal(L, o = {}) {
  const r = o.r || 120, R = r + 62, c = R + 46, n = L.length;
  return svg(2 * c, 2 * c, `<circle cx="${c}" cy="${c}" r="${r}" fill="#f3dfb8" stroke="#b98a3a" stroke-width="7"/>` + L.map((v, i) => { const th = -Math.PI / 2 + 2 * Math.PI * i / n, x = c + R * Math.cos(th), y = c + R * Math.sin(th);
    return resz(`u${i}`, `<circle data-sz="" cx="${x}" cy="${y}" r="42" fill="${(o.cls || [])[i] || '#fff'}" stroke="${VON}" stroke-width="5"/>${tx(x, y + 2, v, o.m || 46)}`, (o.rejt || []).includes(i))
      + (o.szam ? tx(c + (r - 30) * Math.cos(th), c + (r - 30) * Math.sin(th), i + 1, 32, { c: '#8a5300' }) : ''); }).join(''));
}

// Dobókocka-lap (x, y: bal felső sarok)
const PIP = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [0, 2], [2, 2], [1, 1]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] };
const kockaLap = (x, y, n, s = 90, bg = '#fff') => `<rect data-sz="" x="${x}" y="${y}" width="${s}" height="${s}" rx="18" fill="${bg}" stroke="${VON}" stroke-width="5"/>`
  + PIP[n].map(([i, j]) => `<circle cx="${x + s * (0.25 + i * 0.25)}" cy="${y + s * (0.25 + j * 0.25)}" r="${s * 0.085}" fill="${INK}"/>`).join('');

// Térbeli kocka két nézetben: elölről (felső, elülső, jobb lap) és a takart lapok kis hálóként.
// szinek: { F: felső, E: elülső, J: jobb, A: alsó, H: hátsó, B: bal }
function kocka(x, y, s, z, o = {}) {
  const d = s * 0.42, p = (pts) => 'M' + pts.map((q) => q.join(' ')).join('L') + 'Z', st = `stroke="${VON}" stroke-width="5" stroke-linejoin="round"`;
  const lap = (pts, c, k) => `<path${k ? ` data-k="${k}"` : ''} d="${p(pts)}" fill="${c || '#fff'}" ${st}/>`, K = o.k || (() => '');
  const a = [x, y + d], b = [x + s, y + d], e = [x + s, y + d + s], f = [x, y + d + s], a2 = [x + d, y], b2 = [x + d + s, y], e2 = [x + d + s, y + s];
  return (o.nyitott ? lap([a, a2, b2, b], z.A, K('A')) : lap([a, a2, b2, b], z.F, K('F'))) + lap([a, b, e, f], z.E, K('E')) + lap([b, b2, e2, e], z.J, K('J'));
}
// Kocka kiterítve: középen az elülső, körülötte a felső, alsó, bal, jobb, és jobb szélen a hátsó
function halo(x, y, s, z) {
  const q = (i, j, c, n) => `<rect x="${x + i * s}" y="${y + j * s}" width="${s}" height="${s}" fill="${c || '#fff'}" stroke="${VON}" stroke-width="4"/>${n ? tx(x + (i + 0.5) * s, y + (j + 0.5) * s, n, s * 0.5) : ''}`;
  return q(1, 0, z.F) + q(0, 1, z.B) + q(1, 1, z.E) + q(2, 1, z.J) + (z.H === undefined ? '' : q(3, 1, z.H)) + q(1, 2, z.A);
}

// Gráfokhoz: pontok egy ellipszisen (felülről, az óramutató járása szerint), illetve a teljes gráf összes éle
const kor = (nevek, cx, cy, rx, ry = rx, el = 0) => Object.fromEntries([...nevek].map((k, i, l) => { const th = -Math.PI / 2 + el + 2 * Math.PI * i / l.length; return [k, [Math.round(cx + rx * Math.cos(th)), Math.round(cy + ry * Math.sin(th))]]; }));
const teljes = (nevek) => [...nevek].flatMap((a, i, l) => l.slice(i + 1).map((b) => a + '-' + b));
module.exports = { kor, teljes, C, TON, INK, VON, svg, abra, tx, resz, huz, tartomanyok, fa, pascal, sorK, racs, kartyak, golyok, asztal, kockaLap, kocka, halo };
