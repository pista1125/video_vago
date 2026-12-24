// 12.3 Szinusztétel, koszinusztétel, terület – saját geometriai ábrák a négy videóhoz.
// Az engine-t nem módosítja: kész svg-t ad az `abra` elemhez. A rajzolást a 11.2 abrak112.js `rajz` függvénye végzi.
//   const H = require('../abrak123');
//   GR('f', H.rajz({ sz: 600, pontok: {…}, e: [H.sok('A B C'), H.csucs('A B C'), H.old('A B', '8 cm'), H.szog('B A C', '60°')] }), 'leírás')
//
// Rövidítések a rajz elemeihez (az utolsó paraméter bármit felülír: k, r, d, o, m, ivr, tav …):
//   sok(p, fill)  csucs(pontok)  old(p, felirat, szín)  szog(p, felirat, szín)  ker(p, k)  rejtett piros kiemelés (alap kulcs: 'ker')
//   sz(p, szín), segéd(p, szín): szaggatott; der(p); r(k, elemek): az elemek együtt, k kulccsal, rejtve
//   Színek szerint: kek = ismert adat, piros = a keresett, zold / lila = segédmennyiség.
// Számolás: pol(P, fok, r), sas(a, b, γ) → C a kezdőpont, B a vízszintes száron (CB = a, CA = b); aas(c, α, β) → A, B vízszintesen, C fölül;
//   sss(a, b, c) → A, B vízszintesen (AB = c)
//
// Kész ábrák (svg-szöveg; a kulcsok):
//   jeloles()                 a (a; α), (b; β), (c; γ) párok: pa, pb, pc
//   terulet(a, b, γ, o)       a CB alap, az A-ból húzott magasság: m (hegyes- és tompaszögnél is), tompaszögnél a kiegészítő szög is
//   ketMegoldas(b, a, α, o)   a szinusztétel két megoldása: iv (az a sugarú körív C körül), h1, h2 (a két háromszög), m (magasság)
//   haromCos(a, b)            60°, 90°, 120°: s0, s1, s2 (a háromszögek), c0, c1, c2 (a harmadik oldal értéke)
//   dontes()                  „melyik tétel kell?” kártya: s0 (derékszög), s1 (oldal + szemközti szög), s2 (két oldal + közbezárt szög), s3 (három oldal)
//   korulirt(tompa)           a / sin α = 2R: kor (látszik), atm (az átmérő és A′), der (derékszög), al (a szög A′-nél)
//   magassag(tompa)           a koszinusztétel bizonyítása: m (magasság), x (a szakaszok)
//   vektor()                  a, b, c vektorok nyilakkal: c
//   ora()                     óralap 12 cm-es nagymutatóval és 8 cm-es kismutatóval 2 órakor; o4: a kismutató 4 órakor, t2, t4: a végpontok távolsága
const A = require('../../../engine/abrak');
const G = require('../../11_sikgeometria/02_haromszogek/abrak112');

const RAD = Math.PI / 180, TON = A.TON, VON = A.VON, INK = A.INK;
const f1 = (v) => Math.round(v * 10) / 10;
const pol = (P, fok, r) => [P[0] + r * Math.cos(fok * RAD), P[1] + r * Math.sin(fok * RAD)];
const sas = (a, b, g) => ({ C: [0, 0], B: [a, 0], A: pol([0, 0], g, b) });
const aas = (c, al, be) => ({ A: [0, 0], B: [c, 0], C: pol([0, 0], al, c * Math.sin(be * RAD) / Math.sin((al + be) * RAD)) });
const sss = (a, b, c) => { const x = (b * b + c * c - a * a) / (2 * c); return { A: [0, 0], B: [c, 0], C: [x, Math.sqrt(b * b - x * x)] }; };

const sok = (p, fill = 'kek', o) => ({ t: 'sok', p, fill, ...o });
const csucs = (p, o) => p.split(' ').map((n) => ({ t: 'pt', p: n, ...(o && o[n]) }));
const old = (p, s, c, o) => ({ t: 'tx', at: p, s, c: c || 'kek', o: 32, m: 36, ...o });
const szog = (p, nev, c, o) => ({ t: 'iv', p, nev, c: c || 'kek', fill: c || 'kek', ivr: 48, m: 34, ...o });
const ker = (p, k = 'ker', c = 'piros') => ({ t: 'sz', p, c, w: 10, k, r: true });
const sz = (p, c, o) => ({ t: 'sz', p, c, ...o });
const seged = (p, c = 'szurke', o) => ({ t: 'sz', p, c, szagg: true, ...o });
const der = (p, o) => ({ t: 'der', p, s: 22, ...o });
const r = (k, L) => L.flat().map((e) => ({ ...e, k, r: true }));
const rajz = (o) => G.rajz({ sz: 600, hmax: 540, ...o, e: o.e.flat() });

function jeloles() {
  const P = sss(6.6, 5.2, 7.6);
  const par = (k, o, sg, s, g, c) => [...r(k, [{ t: 'sz', p: o, c, w: 11, huz: true }, szog(sg, g, c, { ivr: 56 })]), old(o, s, c, { o: 34, m: 46 })];
  return rajz({ sz: 640, hmax: 520, pontok: P, e: [sok('A B C', 'szurke'), par('pa', 'B C', 'B A C', 'a', 'α', 'kek'), par('pb', 'A C', 'A B C', 'b', 'β', 'zold'),
    par('pc', 'A B', 'A C B', 'c', 'γ', 'piros'), csucs('A B C')] });
}

function terulet(a, b, g, o = {}) {
  const P = sas(a, b, g); P.T = [P.A[0], 0]; const tompa = g > 90;
  return rajz({ pontok: P, kozep: [(P.A[0] + a) / 3, P.A[1] / 3], ...o.rajz, e: [
    sok('A B C'), tompa ? r('m', [seged('T C')]) : [],
    r('m', [{ t: 'sz', p: 'A T', c: 'piros', szagg: true, w: 5 }, der('A T C', { c: 'piros' }), old('A T', 'm', 'piros', { o: 0, d: [tompa ? -28 : 26, tompa ? 0 : 10], m: 42 })]),
    tompa ? r('m', [szog('A C T', o.kieg || `${180 - g}°`, 'lila', { ivr: 40, tav: 26, m: 30 })]) : [],
    szog('B C A', o.g || `${g}°`, 'kek', { ivr: tompa ? 36 : 56 }), old('C B', o.a || `${a}`, 'kek', { o: 0, d: [0, 34], m: 40 }), old('C A', o.b || `${b}`, 'kek', { o: 0, d: tompa ? [24, -14] : [-28, -20], m: 40 }),
    csucs('A B C', { C: { d: [tompa ? 6 : -30, 32] }, B: { d: [28, 24] }, A: { d: [0, -32] } })] });
}

function ketMegoldas(b, a, al, o = {}) {
  const C = pol([0, 0], al, b), m = C[1], h = Math.sqrt(a * a - m * m), P = { A: [0, 0], C, T: [C[0], 0], B1: [C[0] + h, 0], B2: [C[0] - h, 0], V: [C[0] + h + 2, 0] };
  const f = Math.asin(m / a) / RAD, ny = ['a', 'b'];
  return G.rajz({ sz: o.sz || 640, hmax: 520, pontok: P, kozep: [C[0], m / 3], extra: [[C[0], -0.6]], e: [
    { t: 'sz', p: 'A V', c: 'szurke', w: 4 },
    ...r('h1', [sok('A B1 C', 'kek', { c: 'kek', op: 0.6 })]), ...r('h2', [sok('A B2 C', 'sarga', { c: 'sarga', op: 0.8 })]),
    { t: 'sz', p: 'A C', c: 'kek', w: 6 },
    { t: 'raw', k: 'iv', r: true, html: (X, k) => { const p1 = X(pol(C, -f - 14 - 180 + 2 * f + 0, a)), p2 = X(pol(C, -f + 14, a)), R = f1(a * k); return `<path d="M${p1.join(' ')}A${R} ${R} 0 0 0 ${p2.join(' ')}" fill="none" stroke="${TON.purple}" stroke-width="4" stroke-dasharray="12 9"/>`; } },
    ...r('m', [seged('C T', 'szurke')]),
    ...r('h1', [{ t: 'sz', p: 'C B1', c: 'kek', w: 6, huz: true }, old('C B1', o.a || `${a}`, 'kek', { o: 0, d: [26, -12] }), ...(o.beta === false ? [] : [szog('C B1 A', 'β₁', 'kek', { ivr: 40, tav: 26 })])]),
    ...r('h2', [{ t: 'sz', p: 'C B2', c: 'sarga', w: 6, huz: true }, old('C B2', o.a || `${a}`, 'sarga', { o: 0, d: [-24, -8] }), ...(o.beta === false ? [] : [szog('C B2 A', 'β₂', 'sarga', { ivr: 30, tav: 18, m: 32 })])]),
    old('A C', o.b || `${b}`, 'kek', { o: 0, d: [-34, -22] }), szog('C A V', `${al}°`, 'kek', { ivr: 60 }),
    { t: 'pt', p: 'A', d: [-10, 34] }, { t: 'pt', p: 'C', d: [0, -32] },
    ...r('h1', [{ t: 'pt', p: 'B1', nev: 'B₁', d: [6, 36] }]), ...r('h2', [{ t: 'pt', p: 'B2', nev: 'B₂', d: [0, 36] }]),
  ] });
}

function haromCos(a, b) {
  const E = [], P = {}, FOK = [60, 90, 120], x0 = [0, a + 4.5, 2 * a + 12], szin = ['kek', 'zold', 'piros'];
  FOK.forEach((g, i) => {
    const q = sas(a, b, g), t = (p) => [p[0] + x0[i], p[1]]; const n = (s) => s + i;
    P[n('C')] = t(q.C); P[n('B')] = t(q.B); P[n('A')] = t(q.A); const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(g * RAD));
    const abc = `A${i} B${i} C${i}`;
    E.push(...r('s' + i, [sok(abc, szin[i], { c: szin[i], op: 0.6 }), old(`C${i} B${i}`, `${a}`, 'szurke', { o: 0, d: [0, 28] }), old(`C${i} A${i}`, `${b}`, 'szurke', { o: 0, d: [[-24, -10], [-24, 0], [-26, 14]][i] }),
      g === 90 ? der(`A${i} C${i} B${i}`, { c: szin[i], s: 28 }) : szog(`B${i} C${i} A${i}`, `${g}°`, szin[i], { ivr: 34, tav: 28, m: 32 })]),
      ...r('c' + i, [{ t: 'sz', p: `A${i} B${i}`, c: szin[i], w: 9, huz: true }, old(`A${i} B${i}`, Number.isInteger(+c.toFixed(6)) ? `c = ${Math.round(c)}` : `c ≈ ${c.toFixed(2).replace('.', ',')}`, szin[i], { o: 0, d: [62, -26] })]));
  });
  return G.rajz({ sz: 1500, hmax: 330, pad: 48, pontok: P, e: E });
}

function dontes() {
  const W = 1560, h = 118, g = 14, sorok = [
    ['derékszögű háromszög', 'Pitagorasz, szögfüggvény', 'szurke', { der: 1 }],
    ['egy oldal és a szemközti szöge', 'szinusztétel', 'zold', { o: [2], sz: [0] }],
    ['két oldal és a közbezárt szög', 'koszinusztétel', 'kek', { o: [0, 1], sz: [0] }],
    ['három oldal', 'koszinusztétel', 'kek', { o: [0, 1, 2], sz: [] }]];
  const T = { szurke: ['#5a6478', '#eef1f8'], zold: [TON.green, '#d3f2e3'], kek: [TON.blue, '#dbe5ff'] };
  const body = sorok.map(([bal, jobb, c, i], n) => {
    const y = n * (h + g) + 4, [t, f] = T[c];
    // kis háromszög: V a csúcs (a szög helye), P, Q a másik két csúcs; oldalak: 0 = VP, 1 = VQ, 2 = PQ
    const V = [34, y + h - 20], Pp = [150, y + h - 20], Q = i.der ? [34, y + 20] : [82, y + 18], el = [[V, Pp], [V, Q], [Pp, Q]];
    let s = `<rect x="2" y="${y}" width="${W - 4}" height="${h}" rx="22" fill="#ffffff" stroke="#c9d3ea" stroke-width="3"/>`;
    if (i.sz && i.sz.length) { const u = Math.atan2(V[1] - Q[1], Q[0] - V[0]), R = 34; s += `<path d="M${V[0]} ${V[1]}L${V[0] + R} ${V[1]}A${R} ${R} 0 0 0 ${f1(V[0] + R * Math.cos(u))} ${f1(V[1] - R * Math.sin(u))}Z" fill="${t}" stroke="none"/>`; }
    if (i.der) s += `<path d="M${V[0]} ${V[1] - 22}L${V[0] + 22} ${V[1] - 22}L${V[0] + 22} ${V[1]}" fill="none" stroke="${t}" stroke-width="4"/>`;
    el.forEach(([p, q], j) => { const vast = i.o && i.o.includes(j); s += `<path d="M${p.join(' ')}L${q.join(' ')}" stroke="${vast ? t : '#9aa5c0'}" stroke-width="${vast ? 9 : 4}" stroke-linecap="round"/>`; });
    s += A.tx(190, y + h / 2, bal, 46, { a: 'start' }) + `<path d="M890 ${y + h / 2}H960M942 ${y + h / 2 - 14}L960 ${y + h / 2}L942 ${y + h / 2 + 14}" stroke="${t}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    s += `<rect x="985" y="${y + 16}" width="555" height="${h - 32}" rx="18" fill="${f}"/>` + A.tx(1262, y + h / 2, jobb, jobb.length > 20 ? 44 : 50, { c: t });
    return A.resz('s' + n, s, true);
  }).join('');
  return A.svg(W, 4 * (h + g), body);
}

// a köré írt kör és az átmérő végpontja: az ív, amelyen A van
function korulirt(tompa) {
  const R = 5, O = [0, 0], B = pol(O, 215, R), C = pol(O, -35, R), Av = pol(O, tompa ? 252 : 112, R), A2 = [-C[0], -C[1]];
  return rajz({ sz: 600, hmax: 580, pad: 50, pontok: { O, B, C, A: Av, X: A2 }, kozep: O, e: [
    { t: 'kor', o: 'O', sug: R, c: 'szurke', w: 4 }, sok('A B C', 'kek', { op: 0.5 }),
    r('atm', [{ t: 'sz', p: 'C X', c: 'lila', w: 6, huz: true }, { t: 'sz', p: 'X B', c: 'lila', w: 5, huz: true }, old('O C', '2R', 'lila', { o: 0, d: [-16, 26] })]),
    r('der', [der('X B C', { c: 'lila' })]),
    szog('B A C', 'α', 'kek', { ivr: 40, tav: 16, m: 38 }), r('al', [szog('B X C', tompa ? '180° − α' : 'α', 'lila', { ivr: tompa ? 58 : 50, tav: tompa ? 62 : 18, m: tompa ? 28 : 38 })]),
    sz('B C', 'piros', { w: 7 }), old('B C', 'a', 'piros', { o: 0, d: tompa ? [-60, -24] : [0, 32], m: 44 }),
    csucs('A B C'), { t: 'pt', p: 'O', d: [16, -26] }, r('atm', [{ t: 'pt', p: 'X', nev: 'A′', c: 'lila' }])] });
}

function magassag(tompa) {
  const P = tompa ? sas(6, 5, 125) : sas(8.6, 5.6, 58); P.T = [P.A[0], 0];
  return rajz({ sz: 600, pontok: P, kozep: [P.A[0] / 2 + 2, P.A[1] / 3], extra: [[P.A[0], -1.1]], e: [
    sok('A B C'), tompa ? r('m', [seged('T C')]) : [],
    r('m', [{ t: 'sz', p: 'A T', c: 'piros', szagg: true, w: 5 }, der('A T C', { c: 'piros' }), old('A T', 'm', 'piros', { o: 0, d: [tompa ? -26 : 26, 10], m: 42 }), { t: 'pt', p: 'T', d: [0, 32], c: 'piros', m: 32 }]),
    r('x', tompa ? [old('T C', '|b·cos γ|', 'lila', { o: 0, d: [0, 72], m: 32 }), { t: 'sz', p: 'T C', c: 'lila', w: 7 }]
      : [old('C T', 'b·cos γ', 'lila', { o: 0, d: [-6, 72], m: 32 }), { t: 'sz', p: 'C T', c: 'lila', w: 7 }, old('T B', 'a − b·cos γ', 'zold', { o: 0, d: [10, 72], m: 32 }), { t: 'sz', p: 'T B', c: 'zold', w: 7 }]),
    szog('B C A', 'γ', 'kek', { ivr: tompa ? 36 : 48 }), old('C B', 'a', 'kek', { o: 0, d: [tompa ? 20 : 40, 28], m: 42 }), old('C A', 'b', 'kek', { o: 0, d: tompa ? [26, -16] : [-26, -16], m: 42 }), old('A B', 'c', 'piros', { o: 30, m: 42 }),
    csucs('A B C', { C: { d: [tompa ? 8 : -26, 28] }, B: { d: [26, 22] }, A: { d: [0, -32] } })] });
}

function vektor() {
  const P = sas(7, 5.4, 52);
  const ny = (p, q, c) => ({ t: 'raw', html: (X) => { const [a, b] = X(P[p]), [x, y] = X(P[q]), L = Math.hypot(x - a, y - b), u = [(x - a) / L, (y - b) / L], e = [x - u[0] * 9, y - u[1] * 9];
    return `<path d="M${f1(a)} ${f1(b)}L${f1(e[0])} ${f1(e[1])}M${f1(e[0] - u[0] * 24 + u[1] * 14)} ${f1(e[1] - u[1] * 24 - u[0] * 14)}L${f1(e[0])} ${f1(e[1])}L${f1(e[0] - u[0] * 24 - u[1] * 14)} ${f1(e[1] - u[1] * 24 + u[0] * 14)}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`; } });
  return rajz({ sz: 580, pontok: P, e: [sok('A B C', 'szurke', { c: 'nincs' }), szog('B C A', 'γ', 'sarga', { ivr: 56 }), ny('C', 'B', TON.blue), ny('C', 'A', TON.green), { ...ny('A', 'B', TON.red), k: 'c', r: true },
    old('C B', 'a', 'kek', { o: 34, m: 46 }), old('C A', 'b', 'zold', { o: 34, m: 46 }), old('A B', 'c = a − b', 'piros', { o: 0, d: [94, -24], m: 42, k: 'c', r: true }), csucs('A B C', { C: { d: [-28, 26] } })] });
}

function ora(o = {}) {
  const O = [0, 0], N = pol(O, 90, 12), K = pol(O, 30, 8), L = pol(O, -30, 8);
  const jel = Array.from({ length: 12 }, (_, i) => { const f = 90 - 30 * i; return { t: 'sz', p: [pol(O, f, 12.5), pol(O, f, 13.3)], c: 'szurke', w: 5 }; });
  return G.rajz({ sz: o.sz || 540, hmax: o.sz || 540, pad: 14, pontok: { O, N, K, L }, e: [{ t: 'kor', o: 'O', sug: 13.7, c: 'szurke', w: 7 }, ...jel,
    ...r('o4', [szog('N O L', '', 'lila', { ivr: 34 }), { t: 'sz', p: 'O L', c: 'lila', w: 12, huz: true }, { t: 'tx', at: [8.3, 0], s: '120°', c: 'lila', m: 32 }, { t: 'tx', at: 'O L', s: '8', c: 'lila', d: [-12, 30], m: 36 }]),
    szog('N O K', '60°', 'zold', { ivr: 42, tav: 26, m: 30 }), sz('O N', 'kek', { w: 9 }), sz('O K', 'zold', { w: 12 }), old('O N', '12', 'kek', { o: 0, d: [-28, 0] }), { t: 'tx', at: K, s: '8', c: 'zold', d: [24, -4], m: 36 },
    ...r('t2', [{ t: 'sz', p: 'N K', c: 'zold', w: 6, huz: true }]), ...r('t4', [{ t: 'sz', p: 'N L', c: 'lila', w: 6, huz: true }]), { t: 'pt', p: 'O', nev: '' }] });
}

module.exports = { rajz, pol, sas, aas, sss, sok, csucs, old, szog, ker, sz, seged, der, r, jeloles, terulet, ketMegoldas, haromCos, dontes, korulirt, magassag, vektor, ora, metsz: G.metsz, talp: G.talp, koreirt: G.koreirt };
