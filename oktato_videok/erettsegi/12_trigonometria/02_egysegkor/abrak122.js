// 12.2 Egységkör, ívmérték – saját ábrák a négy videóhoz (az engine-t nem módosítja, kész svg-t ad az `abra` elemhez).
//   const V = require('../abrak122');
//   const g = V.ek();                          // egységkör: { W: 640, H: 560, R: 215 }
//   const f = g.forgas('a', 0, 130, 10);       // a sugár 0°-ról 130°-ra fordul 10°-os lépésekben; f.html, f.keys
//   const SVG = g.svg([f.html, g.felirat('fa', 130, { a: 'α', c: 'cos α', s: 'sin α', p: 'P' })]);
//   …   show: [GR('k', SVG, 'leírás'), cs('k', { mutat: [...f.keys, 'fa'] })]
// A forgás „képkockákból” áll: minden kocka teljes kép (fehér koronggal takarja az előzőt), ezért a mutat-lista sorban lejátszva
// egyenletesen forgatja a sugarat a lépés ideje alatt; elrejteni semmit nem kell. A cos a vízszintes KÉK, a sin a függőleges PIROS vetület.
// Ha a forgás után újabb forgás jön ugyanazon az ábrán, új előtagot adj neki (a későbbi kockák fedik a korábbiakat), a feliratokat rejtsd el.
//   g.allas(k, f, o)   álló sugár a vetületeivel (a ceruza rajzolja): o: { szin, nev, szagg, vet: false (nincs vetület), iv: true (szögív), dn: [dx, dy], lathato }
//   g.felirat(k, f, o) feliratok az f szögű álláshoz: a: szög, c: koszinusz, s: szinusz, p: pont (dn: [dx, dy] eltolás)
//   g.pont(k, f, nev, o), g.ivresz(k, f1, f2, o) – pont a körön, kiemelt ív;  g.tx(k, x, y, s, o) – felirat egységben (d: px-eltolás)
//   g.szak(k, [x, y], [x, y], o) – szakasz (szin, w, szagg);  g.derek(k, f) – derékszögjel a (cos f; 0) pontnál;  g.tolt(k, pontok, fill) – kitöltött sokszög
// elojel(): három kis kör a sin, cos, tg előjeleivel (kulcs: sin, cos, tg);  nevezetes({ rad }): nevezetes szögek a körön (kulcs: n1 … n4, negyedenként)
// tekeres(): a sugár ráhajlik a kerékre (1 radián), kulcsok: t.keys, 'szog';  radianok(): 1 radiános ívek sorban (kulcs: r1, r2, r3, m, pi)
const A = require('../../../engine/abrak');
const RAD = Math.PI / 180, INK = A.INK, VON = A.VON, TON = A.TON;
const KEK = TON.blue, PIROS = TON.red, SARGA = TON.amber, SZURKE = '#8a94ad';
const n1 = (v) => Math.round(v * 10) / 10;
const SZ = (s) => TON[s] || (s === 'ink' ? INK : s === 'szurke' ? SZURKE : s);
// láthatatlan, a képen kívüli „huz” út: ettől a motor nem lökteti (nem nagyítja) a kockát, és a ceruza sem ugrál
const CSEND = '<path class="huz" pathLength="1" d="M-9000 -9000L-9001 -9000" fill="none" stroke="none"/>';
const vonal = (a, b, c, w, dash) => `<path d="M${n1(a[0])} ${n1(a[1])}L${n1(b[0])} ${n1(b[1])}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const kartya = (W, H) => `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="26" fill="#ffffff"/>`;

function ek(o = {}) {
  const W = o.W || 640, H = o.H || 560, R = o.R || 215, cx = o.cx || W / 2, cy = o.cy || H / 2;
  const P = (x, y) => [cx + x * R, cy - y * R], K = (f, r = 1) => P(r * Math.cos(f * RAD), r * Math.sin(f * RAD));
  const O = [cx, cy], g = { W, H, R, cx, cy, P, K };
  const ivPts = (f1, f2, r, no = 0) => { const n = Math.max(2, Math.ceil(Math.abs(f2 - f1) / 4)), L = []; for (let i = 0; i <= n; i++) { const f = f1 + (f2 - f1) * i / n, q = r + no * Math.abs(f - f1) / 360; L.push([cx + q * Math.cos(f * RAD), cy - q * Math.sin(f * RAD)]); } return L; };
  const ut = (L) => 'M' + L.map((p) => `${n1(p[0])} ${n1(p[1])}`).join('L');
  const r0 = o.ivR || 48;
  const szogiv = (f, c = SARGA, f0 = 0) => { if (Math.abs(f - f0) < 1) return ''; const L = ivPts(f0, f, r0, 13), v = L[L.length - 1], u = L[L.length - 2];
    const l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, e = [(v[0] - u[0]) / l, (v[1] - u[1]) / l], h = 11;
    return (Math.abs(f - f0) <= 360 ? `<path d="M${cx} ${cy}L${ut(L).slice(1)}Z" fill="#ffdf80" fill-opacity="0.65"/>` : `<circle cx="${cx}" cy="${cy}" r="${r0}" fill="#ffdf80" fill-opacity="0.65"/>`)
      + `<path d="${ut(L)}M${n1(v[0] - e[0] * h - e[1] * h * 0.8)} ${n1(v[1] - e[1] * h + e[0] * h * 0.8)}L${n1(v[0])} ${n1(v[1])}L${n1(v[0] - e[0] * h + e[1] * h * 0.8)} ${n1(v[1] - e[1] * h - e[0] * h * 0.8)}" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`; };
  const tengely = (r) => vonal([cx - r, cy], [cx + r, cy], '#8a94ad', 3) + vonal([cx, cy + r], [cx, cy - r], '#8a94ad', 3);
  const korv = () => `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${VON}" stroke-width="5"/>`;
  g.kep = (f, q = {}) => { const p = K(f), c = P(Math.cos(f * RAD), 0);
    return CSEND + `<circle cx="${cx}" cy="${cy}" r="${R + 15}" fill="#ffffff"/>` + tengely(R + 15) + korv() + (q.nincsiv ? '' : szogiv(f))
      + (q.vet === false ? '' : vonal(O, c, KEK, 11) + vonal(c, p, PIROS, 11)) + vonal(O, p, INK, 6) + `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="11" fill="${INK}"/>`; };
  g.forgas = (pre, f1, f2, lep = 10, q = {}) => { const n = Math.max(1, Math.round(Math.abs(f2 - f1) / lep)), keys = []; let html = '';
    for (let i = q.elso === false ? 1 : 0; i <= n; i++) { const k = pre + i; html += A.resz(k, g.kep(f1 + (f2 - f1) * i / n, q), !(i === 0 && q.lathato)); if (!(i === 0 && q.lathato)) keys.push(k); }
    return { html, keys }; };
  const T = (x, y, s, m, c, a) => A.tx(n1(x), n1(y), s, m, { c, a, halo: false });
  g.felirat = (k, f, q = {}) => { const c = Math.cos(f * RAD), s = Math.sin(f * RAD), m = q.m || 34, jx = c < 0 ? -1 : 1; let h = '';
    if (q.a) { const d = Math.min(Math.abs(f), 360), mid = (q.af != null ? q.af : Math.sign(f) * d / 2) * RAD, r = r0 + (q.ar || 30) + (Math.abs(f) > 360 ? 12 : 0); h += T(cx + r * Math.cos(mid), cy - r * Math.sin(mid), q.a, m, SARGA); }
    if (q.c) { const fel = q.c.length * m * 0.21, x = Math.max(Math.abs(c) * R / 2, s < 0 || f < 0 ? r0 + 14 + fel : Math.abs(f) > 360 ? r0 + 38 + fel : 0); h += T(cx + jx * x, cy + (s >= 0 ? 27 : -27), q.c, m, KEK); }
    if (q.s) { const ki = Math.abs(c) <= 0.61 !== !!q.fordit, yy = cy - s * R * (q.sh || 0.3); h += T(cx + c * R + (ki ? jx : -jx) * 15, yy, q.s, m, PIROS, (ki ? jx : -jx) > 0 ? 'start' : 'end'); }
    if (q.p) { const d = q.dn || [0, 0], e = R + 30; h += T(cx + e * c + d[0], cy - e * s + d[1], q.p, m + 2, INK, q.pa || (c > 0.35 ? 'start' : c < -0.35 ? 'end' : 'middle')); }
    return A.resz(k, h, !q.lathato); };
  g.allas = (k, f, q = {}) => { const p = K(f), c = P(Math.cos(f * RAD), 0), sz = SZ(q.szin || 'ink'), da = q.szagg ? 'stroke-dasharray="12 9"' : '', e = R + 30, d = q.dn || [0, 0], cc = Math.cos(f * RAD);
    // szaggatottnál nem lehet class="huz" (a motor a vonalkázást a rajzoláshoz használja)
    const v = (a, b, s, w) => (q.szagg ? vonal(a, b, s, w, '12 9') : A.huz(`M${n1(a[0])} ${n1(a[1])}L${n1(b[0])} ${n1(b[1])}`, s, w, da));
    return A.resz(k, (q.iv ? szogiv(f, SZ(q.ivszin || 'amber')) : '') + v(O, p, sz, 6) + (q.vet === false ? '' : v(O, c, KEK, 10) + v(c, p, PIROS, 10)) + `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="11" fill="${sz}"/>`
      + (q.nev ? T(cx + e * cc + d[0], cy - e * Math.sin(f * RAD) + d[1], q.nev, q.m || 34, sz, q.pa || (cc > 0.35 ? 'start' : cc < -0.35 ? 'end' : 'middle')) : ''), !q.lathato); };
  g.pont = (k, f, nev, q = {}) => g.allas(k, f, { ...q, nev, vet: false });
  g.ivresz = (k, f1, f2, q = {}) => A.resz(k, A.huz(ut(ivPts(f1, f2, (q.r || 1) * R)), SZ(q.szin || 'green'), q.w || 12), !q.lathato);
  g.szogiv = (k, f, q = {}) => A.resz(k, szogiv(f, SZ(q.szin || 'amber'), q.tol || 0), !q.lathato);
  g.tx = (k, x, y, s, q = {}) => { const p = P(x, y), d = q.d || [0, 0]; return A.resz(k, T(p[0] + d[0], p[1] + d[1], s, q.m || 34, SZ(q.szin || 'ink'), q.a), !q.lathato); };
  g.szak = (k, a, b, q = {}) => { const p = P(...a), r = P(...b); return A.resz(k, q.szagg ? vonal(p, r, SZ(q.szin || 'ink'), q.w || 5, '12 9') : A.huz(ut([p, r]), SZ(q.szin || 'ink'), q.w || 5), !q.lathato); };
  g.derek = (k, f, q = {}) => { const c = P(Math.cos(f * RAD), 0), jx = Math.cos(f * RAD) < 0 ? 1 : -1, jy = Math.sin(f * RAD) < 0 ? 1 : -1, m = 22;
    return A.resz(k, `<path d="M${n1(c[0] + jx * m)} ${n1(c[1])}V${n1(c[1] + jy * m)}H${n1(c[0])}" fill="none" stroke="${INK}" stroke-width="4"/>`, !q.lathato); };
  g.tolt = (k, L, fill, q = {}) => A.resz(k, `<path d="${ut(L.map((p) => P(...p)))}Z" fill="${A.C[fill] || fill}" fill-opacity="${q.op || 0.5}"/>`, !q.lathato);
  g.svg = (L, q = {}) => { const e = 46, nyil = (x, y, dx, dy) => `<path d="M${x - dx * 14 - dy * 9} ${y - dy * 14 - dx * 9}L${x} ${y}L${x - dx * 14 + dy * 9} ${y - dy * 14 + dx * 9}" fill="none" stroke="#8a94ad" stroke-width="3"/>`;
    const jobb = Math.min(W - 14, cx + R + e + 20), fent = Math.max(14, cy - R - e);
    let h = kartya(W, H) + vonal([cx - R - 32, cy], [jobb, cy], '#8a94ad', 3) + vonal([cx, cy + R + 32], [cx, fent], '#8a94ad', 3) + nyil(jobb, cy, 1, 0) + nyil(cx, fent, 0, -1);
    h += korv() + L.join('');
    if (q.egy !== false) h += T(cx + R + 22, cy + 24, '1', 28, SZURKE) + T(cx - R - 26, cy + 24, '−1', 28, SZURKE) + T(cx + 20, cy - R - 24, '1', 28, SZURKE) + T(cx + 24, cy + R + 26, '−1', 28, SZURKE);
    if (q.xy !== false) h += T(jobb - 6, cy - 24, 'x', 28, SZURKE) + T(cx - 22, fent + 8, 'y', 28, SZURKE);
    return A.svg(W, H, h, q.sz || W); };
  return g;
}

// A szögfüggvények előjelei: három kis kör egymás mellett
function elojel(o = {}) {
  const W = o.W || 1500, H = o.H || 270, R = 98, L = [['sin', 'sin α = y', [1, 1, 0, 0]], ['cos', 'cos α = x', [1, 0, 0, 1]], ['tg', 'tg α = y : x', [1, 0, 1, 0]]];
  let h = kartya(W, H);
  L.forEach(([k, cim, e], i) => { const cx = W * (i + 0.5) / 3 + 90, cy = H / 2; let b = '';
    e.forEach((p, q) => { const a = q * 90 * RAD, z = (q + 1) * 90 * RAD, m = (q + 0.5) * 90 * RAD;
      b += `<path d="M${cx} ${cy}L${n1(cx + R * Math.cos(a))} ${n1(cy - R * Math.sin(a))}A${R} ${R} 0 0 0 ${n1(cx + R * Math.cos(z))} ${n1(cy - R * Math.sin(z))}Z" fill="${p ? A.C.zold : A.C.piros}" fill-opacity="0.75"/>`
        + A.tx(n1(cx + 57 * Math.cos(m)), n1(cy - 57 * Math.sin(m)), p ? '+' : '−', 62, { c: p ? TON.green : TON.red }); });
    const ures = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${VON}" stroke-width="5"/>` + vonal([cx - R - 22, cy], [cx + R + 22, cy], SZURKE, 3) + vonal([cx, cy - R - 22], [cx, cy + R + 22], SZURKE, 3);
    h += A.tx(cx - R - 26, cy - 82, cim, 38, { a: 'end', c: [PIROS, KEK, TON.purple][i] }) + A.resz(k, b, true) + ures
      + [['I.', 1, -1], ['II.', -1, -1], ['III.', -1, 1], ['IV.', 1, 1]].map(([s, x, y]) => A.tx(cx + x * (R - 8), cy + y * (R - 8), s, 26, { c: SZURKE })).join(''); });
  return A.svg(W, H, h, W);
}

// Nevezetes szögek a körön, negyedenként (n1 … n4); rad: true -> radiánban
function nevezetes(o = {}) {
  const g = ek({ W: 600, H: 540, R: 190 }), par = { 30: 'π/6', 45: 'π/4', 60: 'π/3', 90: 'π/2', 120: '2π/3', 135: '3π/4', 150: '5π/6', 180: 'π', 210: '7π/6', 225: '5π/4', 240: '4π/3', 270: '3π/2', 300: '5π/3', 315: '7π/4', 330: '11π/6', 360: '2π' };
  const N = [[30, 45, 60, 90], [120, 135, 150, 180], [210, 225, 240, 270], [300, 315, 330, 360]], T = ['green', 'blue', 'purple', 'red'];
  const h = N.map((L, i) => A.resz('n' + (i + 1), L.map((f) => { const p = g.K(f), c = Math.cos(f * RAD), s = Math.sin(f * RAD), ny = Math.abs(c) < 0.01 || Math.abs(s) < 0.01, e = g.R + (ny ? 24 : 24);
    const x = g.cx + e * c + (Math.abs(c) < 0.01 ? 34 : 0), y = g.cy - e * s + (Math.abs(s) < 0.01 ? -26 : 0);
    return vonal([g.cx, g.cy], p, SZ(T[i]), 3) + `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="9" fill="${SZ(T[i])}"/>` + A.tx(n1(x), n1(y), o.rad ? par[f] : f + '°', 32, { c: SZ(T[i]), a: Math.abs(c) < 0.01 ? 'start' : c > 0 ? 'start' : 'end' }); }).join(''), true)).join('');
  return g.svg([h], { egy: false, xy: false });
}

// Az ívmérték: a kerék sugara (egyenes szakasz) ráhajlik a kerületre; a végén a hozzá tartozó szög 1 radián
function tekeres(o = {}) {
  const W = 640, H = 560, R = 200, cx = 270, cy = 310, n = 12, keys = []; let h = kartya(W, H);
  const korr = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#eef3ff" stroke="${VON}" stroke-width="6"/>`, k0 = `<circle cx="${cx}" cy="${cy}" r="9" fill="${INK}"/>`;
  for (let i = 0; i <= n; i++) { const c = i / n, L = [];
    for (let j = 0; j <= 24; j++) { const s = j / 24, q = c * s; L.push(c < 0.001 ? [1, s] : [1 - (1 - Math.cos(q)) / c, Math.sin(q) / c]); }
    const d = 'M' + L.map(([x, y]) => `${n1(cx + x * R)} ${n1(cy - y * R)}`).join('L'), v = L[24];
    h += A.resz('t' + i, CSEND + kartya(W, H) + korr + vonal([cx, cy], [cx + R, cy], KEK, 9) + `<path d="${d}" fill="none" stroke="${TON.green}" stroke-width="13" stroke-linecap="round"/><circle cx="${n1(cx + v[0] * R)}" cy="${n1(cy - v[1] * R)}" r="11" fill="${TON.green}"/>`, i > 0);
    if (i) keys.push('t' + i); }
  const p = [cx + R * Math.cos(1), cy - R * Math.sin(1)], q = (r) => `${n1(cx + r * Math.cos(1))} ${n1(cy - r * Math.sin(1))}`;
  h += A.resz('szog', `<path d="M${cx} ${cy}L${cx + 66} ${cy}A66 66 0 0 0 ${q(66)}Z" fill="#ffdf80" fill-opacity="0.8" stroke="${SARGA}" stroke-width="4"/>` + A.huz(`M${cx} ${cy}L${n1(p[0])} ${n1(p[1])}`, KEK, 9) + A.tx(cx + 122, cy - 52, '1 rad', 36, { c: SARGA }), true);
  h += k0 + A.tx(cx + 108, cy + 30, o.r || 'r', 38, { c: KEK }) + A.resz('i', A.tx(cx + 200, cy - 120, o.i || 'i = r', 38, { c: TON.green, a: 'start' }), true);
  return { svg: A.svg(W, H, h, W), keys };
}

// Hány radián a teljes kör? 1 radiános ívek egymás után; m: a félkörből maradó kis darab; r4 …: tovább
function radianok() {
  const g = ek({ W: 600, H: 520, R: 190 }), fok = 180 / Math.PI, S = ['green', 'purple', 'amber'];
  const d = [1, 2, 3].map((i) => g.ivresz('r' + i, (i - 1) * fok, i * fok, { szin: S[i - 1], w: 15 }) + g.tx('r' + i, 1.17 * Math.cos((i - 0.5)), 1.17 * Math.sin(i - 0.5), String(i), { szin: S[i - 1], m: 40 }));
  return g.svg([g.allas('s', 0, { lathato: true, vet: false }), ...d, g.pont('p1', fok, '', { szin: 'szurke' }), g.pont('p2', 2 * fok, '', { szin: 'szurke' }), g.pont('p3', 3 * fok, '', { szin: 'szurke' }),
    g.ivresz('m', 3 * fok, 180, { szin: 'red', w: 15 }), g.tx('m', -1, 0, '0,14', { d: [-36, 40], szin: 'red', m: 32 }), g.tx('pi', -0.42, -0.2, 'π ≈ 3,14 radián', { szin: 'red', m: 38, d: [92, 20] })], { egy: false, xy: false });
}
module.exports = { ek, elojel, nevezetes, tekeres, radianok, CSEND, RAD, kartya, vonal };
