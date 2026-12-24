// 12.1 Hegyesszögek szögfüggvényei, derékszögű háromszög – saját ábrák a négy videóhoz.
//   const D = require('../abrak121');      show: D.AB('h', D.oldalak(), 'leírás', 620)  majd  cs('h', { mutat: ['szem'] })
// A rajzoló a 11.2 kész motorja (abrak112.js: rajz) – az elemek leírása ott, a fejlécben. Minden ábra méretarányos, a megadott adatokból számolva.
// AB(id, svg, leiras, w): kész `abra` elem a bal hasábba. sin, cos, tg: fokban; F = 180/π.
// A függvények fölött a kulcsok; (r) = rejtve indul.
const A = require('../../../engine/abrak');
const G = require('../../11_sikgeometria/02_haromszogek/abrak112');

const R = Math.PI / 180, F = 180 / Math.PI;
const sin = (x) => Math.sin(x * R), cos = (x) => Math.cos(x * R), tg = (x) => Math.tan(x * R);
const rajz = G.rajz;
const AB = (id, svg, leiras, w = 620) => ({ ...A.abra(id, svg, leiras), bal: true, w });
const ta = (s, i) => `${s}<tspan dy="9" font-size="25">${i}</tspan>`;   // alsó index svg-szövegben
// az elemek rövid írása
const sok = (p, o = {}) => ({ t: 'sok', p, ...o }), sz = (p, o = {}) => ({ t: 'sz', p, ...o }), pt = (p, o = {}) => ({ t: 'pt', p, ...o });
const tx = (at, s, o = {}) => ({ t: 'tx', at, s, ...o }), der = (p, o = {}) => ({ t: 'der', p, ...o }), iv = (p, nev, o = {}) => ({ t: 'iv', p, nev, ...o });
const r = true;

// ---------------------------------------------------------------- TANANYAG
// Derékszögű háromszög a, b befogóval (A-nál α, C-nél derékszög). Kulcsok: alfa, beta (r), atf, szem, mell (r: a vastag, színes oldal a nevével),
//   szemb, mellb (r: ugyanez β-hoz), jel (a, b, c betűk; ha o.jel, akkor látszik, különben r)
function oldalak(o = {}) {
  const a = o.a || 5.4, b = o.b || 8, P = { A: [0, 0], C: [b, 0], B: [b, a] }, j = o.jelek || ['a', 'b', 'c'];
  return rajz({ sz: 620, hmax: 500, pad: 78, pontok: P, e: [
    sok('ACB', { fill: '#f7f9ff' }), der('ACB'),
    iv('CAB', 'α', { k: 'alfa', c: 'lila', fill: 'lila', ivr: 74, tav: 22 }),
    iv('ABC', 'β', { k: 'beta', c: 'cian', fill: 'cian', ivr: 58, tav: 20, r }),
    ...[['atf', 'AB', 'piros', 'átfogó', [-26, -34]], ['szem', 'CB', 'kek', 'szemközti', null], ['mell', 'AC', 'zold', 'melletti befogó', [0, 40]],
      ['szemb', 'AC', 'kek', 'szemközti (β)', [0, 40]], ['mellb', 'CB', 'zold', 'melletti (β)', null]].flatMap(([k, p, c, s, d]) => [
      sz(p, { k, c, w: 13, r, huz: true }),
      d ? tx(p, s, { k, c, d, m: 38, r }) : { t: 'raw', k, r, html: (X) => { const q = X([b, a / 2]); return `<g transform="translate(${q[0] + 34} ${q[1]}) rotate(90)">${A.tx(0, 0, s, 38, { c: A.TON[c === 'kek' ? 'blue' : 'green'], halo: true })}</g>`; } }]),
    ...['CB', 'AC', 'AB'].map((p, i) => tx(p, j[i], { k: 'jel', d: [[-28, 0], [40, -34], [26, 30]][i], m: 42, r: !o.jel })),
    ...'ABC'.split('').map((p) => pt(p, { d: { A: [-30, 14], B: [18, -32], C: [28, 26] }[p] })),
  ] });
}

// Hasonló derékszögű háromszögek egymáson, ugyanazzal az α-val. Kulcsok: h1 (látszik), h2 (r), h3 (r)
function hasonlok() {
  const P = { A: [0, 0], C: [4, 0], B: [4, 3], D: [8, 0], E: [8, 6], H: [12, 0], I: [12, 9] };
  return rajz({ sz: 640, hmax: 560, pad: 70, pontok: P, e: [
    sok('AHI', { k: 'h3', fill: 'zold', r }), der('AHI', { k: 'h3', r }), sok('ADE', { k: 'h2', fill: 'kek', r }), der('ADE', { k: 'h2', r }),
    sok('ACB', { k: 'h1', fill: 'sarga' }), der('ACB', { k: 'h1', s: 22 }),
    tx('CB', '3', { k: 'h1', d: [22, 8] }), tx('AB', '5', { k: 'h1', d: [-16, -26] }),
    tx('DE', '6', { k: 'h2', d: [22, 0], r }), tx([5.8, 4.35], '10', { k: 'h2', d: [-20, -26], r }),
    tx('HI', '9', { k: 'h3', d: [24, 0], r }), tx([9.8, 7.35], '15', { k: 'h3', d: [-20, -28], r }),
    iv('CAB', 'α', { k: 'h1', c: 'lila', ivr: 46, tav: 14, m: 32 }), pt('A', { nev: '' }),
  ] });
}

// Négyzet fele. Kulcsok: negy (a négyzet), atl (r: átló, √2), fel (r: a derékszögű háromszög a 45°-kal)
function negyzetFele() {
  const P = { A: [0, 0], B: [1, 0], C: [1, 1], D: [0, 1] };
  return rajz({ sz: 520, hmax: 520, pad: 70, pontok: P, e: [
    sok('ABC', { k: 'fel', fill: 'sarga', r }), sok('ABCD', { k: 'negy' }), der('ABC', { k: 'negy' }),
    tx('AB', '1', { k: 'negy', d: [0, 34] }), tx('BC', '1', { k: 'negy', d: [30, 0] }),
    sz('AC', { k: 'atl', c: 'piros', w: 7, r }), tx('AC', '√2', { k: 'atl', c: 'piros', d: [-30, -26], m: 44, r }),
    iv('BAC', '45°', { k: 'fel', c: 'lila', ivr: 70, tav: 24, r }), iv('ACB', '45°', { k: 'fel', c: 'lila', ivr: 70, tav: 22, r }),
  ] });
}
// Szabályos háromszög fele. Kulcsok: har, mag (r: magasság, √3, 1–1), fel (r: a fél háromszög a 60°, 30° szögekkel)
function szabalyosFele() {
  const s3 = Math.sqrt(3), P = { A: [0, 0], B: [2, 0], C: [1, s3], T: [1, 0] };
  return rajz({ sz: 560, hmax: 540, pad: 66, pontok: P, e: [
    sok('ATC', { k: 'fel', fill: 'sarga', r }), sok('ABC', { k: 'har' }),
    tx('AC', '2', { k: 'har', d: [-28, -14] }), tx('BC', '2', { k: 'har', d: [28, -14] }),
    sz('CT', { k: 'mag', c: 'piros', w: 6, r }), der('ATC', { k: 'mag', r }), tx('CT', '√3', { k: 'mag', c: 'piros', d: [36, 30], m: 44, r }),
    tx('AT', '1', { k: 'mag', c: 'piros', d: [0, 34], r }), tx('TB', '1', { k: 'mag', c: 'piros', d: [0, 34], r }),
    iv('TAC', '60°', { k: 'fel', c: 'lila', ivr: 58, tav: 26, r }), iv('ACT', '30°', { k: 'fel', c: 'lila', ivr: 100, tav: 18, m: 32, r }),
  ] });
}

// Általános derékszögű háromszög feliratokkal: harom({ b, a, alfa: 'felirat', beta, also, jobb, atfogo, c: { also: 'kek', … }, sz })
//   Kulcsok: alap (látszik); az o.rejt listában felsorolt feliratok rejtve, a kulcsuk: alfa, beta, also, jobb, atfogo
function harom(o) {
  const P = { A: [0, 0], C: [o.b, 0], B: [o.b, o.a] }, c = o.c || {}, rej = o.rejt || [], K = (k) => ({ ...(rej.includes(k) ? { k, r } : {}), ...(c[k] ? { c: c[k] } : {}) });
  const e = [sok('ACB', { fill: o.fill || 'sarga' }), der('ACB')];
  if (o.alfa) e.push(iv('CAB', o.alfa, { c: 'lila', ivr: o.ivr || 70, tav: 26, ...K('alfa') }));
  if (o.beta) e.push(iv('ABC', o.beta, { c: 'cian', ivr: o.ivb || 56, tav: 24, ...K('beta') }));
  if (o.also) e.push(tx('AC', o.also, { d: [0, 38], ...K('also') }));
  if (o.jobb) e.push(tx('CB', o.jobb, { a: 'start', d: [20, 0], ...K('jobb') }));
  if (o.atfogo) e.push(tx('AB', o.atfogo, { a: 'end', d: [-14, -24], ...K('atfogo') }));
  if (o.nevek) e.push(pt('A', { d: [-30, 12] }), pt('B', { d: [0, -32] }), pt('C', { d: [26, 26] }));
  return rajz({ sz: o.sz || 600, hmax: o.hmax || 480, pad: o.pad || 90, pontok: P, e });
}

// Létra a falnál: hossz, magasság a falon. o: { l, m (magasság), hossz, mag, szog, tav: feliratok, rejt }. Kulcsok: alap, ill. hossz, mag, szog, tav
function letra(o) {
  const b = Math.sqrt(o.l ** 2 - o.m ** 2), P = { A: [0, 0], C: [b, 0], B: [b, o.m] }, rej = o.rejt || [], K = (k) => (rej.includes(k) ? { k, r } : {});
  return rajz({ sz: 520, hmax: 540, pad: 74, pontok: P, extra: [[-b * 0.35, 0], [b * 1.12, o.m * 1.06]], e: [
    sok([[b, 0], [b * 1.12, 0], [b * 1.12, o.m * 1.06], [b, o.m * 1.06]], { fill: '#e9dcc8', c: 'nincs' }),
    sz([[-b * 0.35, 0], [b * 1.12, 0]], { w: 7 }), sz([[b, 0], [b, o.m * 1.06]], { w: 7 }), der('ACB'),
    sz('AB', { c: '#9a6a2a', w: 14 }), sz('AB', { c: '#f3dfb8', w: 4 }),
    iv('CAB', o.szog, { c: 'lila', ivr: 54, tav: 26, ...K('szog') }),
    ...(o.hossz ? [tx('AB', o.hossz, { a: 'end', d: [-24, -16], ...K('hossz') })] : []),
    ...(o.mag ? [tx('CB', o.mag, { ...(o.magJobb ? { a: 'start', d: [28, 0] } : { a: 'end', d: [-18, 60] }), ...K('mag') })] : []),
    ...(o.tav ? [tx('AC', o.tav, { d: [0, 36], ...K('tav') })] : []),
  ] });
}

// Emelkedési szög: 1,7 m szemmagasság, 45 m, 34°. Kulcsok: fa (torony, talaj, ember – látszik), latas (r: vízszintes, látósugár, 34°), h1 (r), h2 (r: 1,7)
function emelkedesi() {
  const h1 = 45 * tg(34), e = 3.4, P = { S: [0, e], T: [45, 0], K: [45, e], C: [45, e + h1], E: [0, 0] };   // a szemmagasság a rajzon nagyítva
  return rajz({ sz: 640, hmax: 520, pad: 60, pontok: P, extra: [[-4, 0], [54, 0]], e: [
    sok([[45, 0], [50, 0], [50, e + h1], [45, e + h1]], { k: 'fa', fill: 'szurke' }), sz([[-4, 0], [54, 0]], { k: 'fa', w: 6 }),
    sz('ES', { k: 'fa', c: 'kek', w: 9 }), pt('S', { k: 'fa', nev: '', rr: 11, c: 'kek' }), tx([22.5, 0], '45 m', { k: 'fa', d: [0, 34] }),
    sz('SK', { k: 'latas', szagg: true, r }), sz('SC', { k: 'latas', c: 'piros', szagg: true, r }), der('SKC', { k: 'latas', s: 24, r }),
    iv('KSC', '34°', { k: 'latas', c: 'lila', ivr: 74, tav: 30, r }),
    tx('KC', 'x', { k: 'h1', c: 'piros', d: [-22, 20], m: 42, r }), tx('SE', '1,7 m', { k: 'h2', c: 'kek', a: 'end', d: [-14, 0], m: 32, r }),
  ] });
}
// Lejtési szög: 40 m magas torony, 24°. Kulcsok: alap, lejt (r: vízszintes, 24°), valto (r: a váltószög az autónál)
function lejtesi() {
  const d = 40 / tg(24), P = { T: [0, 0], C: [0, 40], U: [d, 0], V: [d, 40] };
  return rajz({ sz: 640, hmax: 430, pad: 60, pontok: P, extra: [[-9, 0]], e: [
    sok([[-8, 0], [0, 0], [0, 40], [-8, 40]], { fill: 'szurke' }), sz([[-9, 0], [d + 4, 0]], { w: 6 }), der('CTU'),
    sz('CU', { c: 'piros', szagg: true }), tx('TC', '40 m', { a: 'start', d: [14, 30] }), tx('TU', 'd = ?', { c: 'piros', d: [0, 34] }),
    pt('U', { nev: '', c: 'kek', rr: 12 }), sz('CV', { k: 'lejt', szagg: true, r }), iv('VCU', '24°', { k: 'lejt', c: 'lila', ivr: 100, tav: 30, r }),
    iv('CUT', '24°', { k: 'valto', c: 'lila', ivr: 100, tav: 30, r }),
  ] });
}
// Lejtő: 12%-os emelkedő (100 m, 12 m), alatta méretarányos. Kulcsok: alap, adat (r: 100 m, 12 m), szog (r: α)
function emelkedo() {
  const P = { A: [0, 0], C: [100, 0], B: [100, 12] };
  return rajz({ sz: 720, hmax: 300, pad: 80, pontok: P, e: [
    sok('ACB', { fill: 'szurke' }), sz('AB', { w: 9 }), der('ACB', { s: 22 }),
    tx('AC', '100 m', { k: 'adat', c: 'zold', d: [0, 36], r }), tx('CB', '12 m', { k: 'adat', c: 'kek', a: 'start', d: [12, 0], r }),
    iv('CAB', 'α = ?', { k: 'szog', c: 'lila', ivr: 170, tav: -36, m: 34, r }),
  ].map((x) => (x.k === 'szog' ? { ...x, nev: '' } : x)).concat([tx([0, 0], 'α', { k: 'szog', c: 'lila', d: [250, -14], m: 30, r })]) });
}

// Kör húrja (r = 15, 104°). Kulcsok: alap, m (r: merőleges, 52°, fél húr)
function hur() {
  const P = { O: [0, 0], A: [-15 * sin(52), -15 * cos(52)], B: [15 * sin(52), -15 * cos(52)], T: [0, -15 * cos(52)] };
  return rajz({ sz: 560, hmax: 540, pad: 40, pontok: P, e: [
    { t: 'kor', o: 'O', sug: 15, fill: '#f7f9ff' }, sok('ATO', { k: 'm', fill: 'sarga', r }), sz('OA', { c: 'kek' }), sz('OB', { c: 'kek' }), sz('AB', { c: 'piros', w: 7 }),
    tx('OB', '15', { c: 'kek', d: [26, -22] }), sz('OT', { k: 'm', szagg: true, r }), der('OTA', { k: 'm', s: 24, r }),
    iv('AOT', '52°', { k: 'm', c: 'lila', ivr: 60, tav: 20, m: 32, r }), tx('OT', 'd', { k: 'm', c: 'zold', d: [22, 24], r }),
    tx('AT', 'h/2', { k: 'm', c: 'piros', d: [0, 34], r }), pt('O', { d: [0, -30] }), pt('A', { d: [-24, 24] }), pt('B', { d: [24, 24] }), pt('T', { k: 'm', d: [16, 32], r }),
  ] });
}
// Tető keresztmetszete: 10 m, 35°. Kulcsok: alap, m (r: magasság), fel (r: 5 m)
function teto() {
  const m = 5 * tg(35), P = { A: [0, 0], B: [10, 0], C: [5, m], T: [5, 0] };
  return rajz({ sz: 660, hmax: 420, pad: 74, pontok: P, e: [
    sok('ATC', { k: 'fel', fill: 'sarga', r }), sok('ABC'), iv('BAC', '35°', { c: 'lila', ivr: 74, tav: 28 }), iv('CBA', '', { c: 'lila', ivr: 74 }),
    tx('AC', 's = ?', { c: 'piros', d: [-34, -28] }), sz('CT', { k: 'm', c: 'piros', szagg: true, r }), der('ATC', { k: 'm', r }), tx('CT', 'm = ?', { k: 'm', c: 'piros', a: 'start', d: [14, 14], r }),
    tx('AT', '5 m', { k: 'fel', c: 'kek', d: [0, 34], r }), tx([10, 0], '(10 m az egész)', { d: [-120, 34], m: 32 }),
  ] });
}

// ---------------------------------------------------------------- FELADATMEGOLDÁS
// Világítótorony és árnyéka (19 m, 70°). Kulcsok: alap, sug (r: napsugár és szög)
function arnyek() {
  const h = 19 * tg(70), P = { A: [0, 0], T: [19, 0], C: [19, h] };
  return rajz({ sz: 440, hmax: 540, pad: 66, pontok: P, extra: [[37, 0]], e: [
    sok([[19, 0], [24, 0], [23, h], [19, h]], { fill: 'piros' }), sz([[-3, 0], [28, 0]], { w: 6 }), sz('AT', { c: 'fekete', w: 14 }), der('ATC'),
    tx('AT', '19 m', { c: 'kek', d: [0, 38] }), tx([24, h / 2], 'h = ?', { c: 'piros', a: 'start', d: [8, 0] }),
    sz('AC', { k: 'sug', c: '#f0a500', w: 6, ki: [0, 1.06], r, huz: true }), iv('TAC', '70°', { k: 'sug', c: 'lila', ivr: 46, tav: 26, r }),
  ] });
}
// Lépcsőkorlát: paralelogramma, 80, 115, 125. Kulcsok: alap, har (r: az ABT háromszög), fi (r)
function korlat() {
  const v = Math.sqrt(125 ** 2 - 115 ** 2), P = { A: [0, 0], B: [115, v], C: [115, v + 80], D: [0, 80], T: [115, 0] };
  return rajz({ sz: 600, hmax: 480, pad: 66, pontok: P, e: [
    sok('ATB', { k: 'har', fill: 'sarga', r }), sok('ABCD', {}), sz('AT', { szagg: true }), sz('TB', { szagg: true }), der('ATB'),
    tx('AT', '115', { d: [0, 34] }), tx('AB', '125', { d: [-10, -24] }), tx('AD', '80', { d: [-34, 0] }), tx('BC', '80', { d: [34, 0] }), tx('DC', '125', { d: [-10, -26] }),
    iv('TAB', 'φ', { c: 'lila', ivr: 118, tav: 12 }), pt('A', { d: [-26, 20] }), pt('B', { d: [30, 8] }), pt('T', { d: [26, 22] }),
  ] });
}
// 2025. máj. 14.: ABCD négyszög (12, 15, 20, 63°). Kulcsok: alap, abd (r: az ABD kitöltve), d1 (r: δ₁)
function negyszog25() {
  const b1 = Math.acos(0.6) * F, P = { A: [0, 0], B: [12, 0], D: [0, 16], C: [12 + 15 * cos(180 - b1 - 63), 15 * sin(180 - b1 - 63)] };
  return rajz({ sz: 600, hmax: 490, pad: 60, pontok: P, e: [
    sok('ABD', { k: 'abd', fill: 'sarga', r }), sok('ABCD'), der('BAD'), sz('BD', { szagg: true }),
    tx('AB', '12 cm', { d: [0, 36] }), tx('BC', '15 cm', { a: 'start', d: [28, 14] }), tx('BD', '20 cm', { d: [-46, 28] }),
    iv('CBD', '63°', { c: 'kek', ivr: 62, tav: 26 }), iv('ABD', '?', { k: 'q', c: 'piros', ivr: 62, tav: 22 }), iv('ABD', '53,1°', { k: 'd1', c: 'piros', ivr: 62, tav: 58, m: 34, r }),
    pt('A', { d: [-24, 24] }), pt('B', { d: [22, 26] }), pt('C'), pt('D', { d: [-22, -24] }),
  ] });
}
// 2023. okt. 14.: paralelogramma, AB = 8, AC = 11, 32°, F az átló felezőpontja, FT ⊥ AB. Kulcsok: alap, ft (r), har (r: AFT + 5,5), t (r: AT, TB)
function paralelogramma23() {
  const C = [11 * cos(32), 11 * sin(32)], P = { A: [0, 0], B: [8, 0], C, D: [C[0] - 8, C[1]], F: [C[0] / 2, C[1] / 2], T: [C[0] / 2, 0] };
  return rajz({ sz: 640, hmax: 500, pad: 62, pontok: P, e: [
    sok('ATF', { k: 'har', fill: 'sarga', r }), sok('ABCD'), sz('AC', { c: 'kek' }), iv('BAC', '32°', { c: 'lila', ivr: 84, tav: 30 }),
    { t: 'vonas', p: 'AF', n: 1, c: 'kek' }, { t: 'vonas', p: 'FC', n: 1, c: 'kek' }, pt('F', { d: [0, -34] }),
    sz('FT', { k: 'ft', c: 'piros', szagg: true, r }), der('ATF', { k: 'ft', r }), pt('T', { k: 'ft', d: [0, 30], r }),
    tx('AF', '5,5', { k: 'har', c: 'kek', d: [-20, -30], r }), tx('AT', 'x', { k: 'har', c: 'piros', d: [0, 32], r }), tx('TB', '8 − x', { k: 'har', c: 'zold', d: [0, 32], r }),
    pt('A', { d: [-24, 20] }), pt('B', { d: [20, 24] }), pt('C'), pt('D', { d: [-18, -26] }),
  ] });
}
// 2023. máj. 14.: 12 × 6-os téglalap, AECF rombusz (7,5). Kulcsok: alap, al (α A-nál), be (r: BEC háromszög és α E-nél), tom (r: a tompaszög)
function rombusz() {
  const P = { A: [0, 0], B: [12, 0], C: [12, 6], D: [0, 6], E: [7.5, 0], F: [4.5, 6] };
  return rajz({ sz: 680, hmax: 460, pad: 64, pontok: P, e: [
    sok('EBC', { k: 'be', fill: 'sarga', r }), sok('ABCD'), sz('AF', { c: 'kek', w: 7 }), sz('EC', { c: 'kek', w: 7 }), sz('AE', { c: 'kek', w: 7 }), sz('FC', { c: 'kek', w: 7 }),
    der('EBC'), tx('AE', '7,5', { c: 'kek', d: [0, 36] }), tx('EC', '7,5', { c: 'kek', d: [-38, -8] }), tx('BC', '6', { d: [26, 0] }),
    iv('EAF', 'α', { k: 'al', c: 'lila', ivr: 60, tav: 20 }), iv('BEC', 'α', { k: 'be', c: 'lila', ivr: 60, tav: 20, r }),
    iv('AEC', '', { k: 'tom', c: 'piros', ivr: 34, r }), iv('CFA', '', { k: 'tom', c: 'piros', ivr: 34, r }),
    pt('A', { d: [-24, 22] }), pt('B', { d: [24, 22] }), pt('C', { d: [22, -24] }), pt('D', { d: [-22, -24] }), pt('E', { d: [0, 34] }), pt('F', { d: [0, -32] }),
  ] });
}
// 2021. máj. 14.: derékszögű trapéz (CD = 12, BC = 6, 110°). Kulcsok: alap, m (r: magasság), b (r: 70°), har (r: a CTB háromszög), db (r: 12 és TB)
function trapez21() {
  const m = 6 * sin(70), x = 6 * cos(70), P = { A: [0, 0], B: [12 + x, 0], C: [12, m], D: [0, m], T: [12, 0] };
  return rajz({ sz: 680, hmax: 460, pad: 62, pontok: P, e: [
    sok('TBC', { k: 'har', fill: 'sarga', r }), sok('ABCD'), der('BAD'), der('CDA'), tx('CD', '12 cm', { d: [0, -30] }), tx('BC', '6 cm', { a: 'start', d: [16, -8] }),
    iv('DCB', '110°', { c: 'lila', ivr: 44, tav: 30, m: 32 }), sz('CT', { k: 'm', szagg: true, c: 'piros', r }), der('BTC', { k: 'm', s: 20, r }), tx('CT', 'm', { k: 'm', c: 'piros', d: [-22, 34], r }),
    iv('CBA', '70°', { k: 'b', c: 'lila', ivr: 32, tav: 0, r }), tx('AT', '12', { k: 'db', c: 'kek', d: [0, 34], r }), tx('TB', 'x', { k: 'db', c: 'piros', d: [0, 34], r }),
    pt('A', { d: [-24, 22] }), pt('B', { d: [24, 20] }), pt('C', { d: [18, -28] }), pt('D', { d: [-22, -24] }), pt('T', { k: 'm', d: [0, 0], nev: '', r }),
  ].map((e) => (e.k === 'b' ? { ...e, nev: '' } : e)).concat([tx('B', '70°', { k: 'b', c: 'lila', a: 'start', d: [8, -36], m: 32, r })]) });
}
// 2021. okt. 16.: A(5; 6), B(4; 2), C(8; 2) koordináta-rendszerben. Kulcsok: alap, t (r: AT magasság), h1 (r: BT = 1, α₁), h2 (r: TC = 3, α₂)
function koord21() {
  const P = { A: [5, 6], B: [4, 2], C: [8, 2], T: [5, 2] }, racs = [];
  for (let i = 0; i <= 9; i++) racs.push(sz([[i, 0], [i, 7]], { c: '#d9e0f2', w: 2 }));
  for (let j = 0; j <= 7; j++) racs.push(sz([[0, j], [9, j]], { c: '#d9e0f2', w: 2 }));
  return rajz({ sz: 600, hmax: 480, pad: 44, pontok: P, extra: [[0, 0], [9.3, 7.3]], e: [
    ...racs, sz([[0, 0], [9.3, 0]], { c: '#5a6788', w: 4 }), sz([[0, 0], [0, 7.3]], { c: '#5a6788', w: 4 }), tx([9, 0], 'x', { d: [14, 26], m: 32 }), tx([0, 7], 'y', { d: [-24, 0], m: 32 }),
    tx([1, 0], '1', { d: [0, 22], m: 28 }), tx([0, 1], '1', { d: [-18, 0], m: 28 }),
    sok('BTA', { k: 'h1', fill: 'sarga', r }), sok('TCA', { k: 'h2', fill: 'kek', r }), sok('ABC', { w: 6 }),
    sz('AT', { k: 't', c: 'piros', szagg: true, r }), der('CTA', { k: 't', s: 22, r }), tx('AT', '4', { k: 't', c: 'piros', d: [20, 50], r }),
    tx('BT', '1', { k: 'h1', d: [0, 26], m: 34, r }), tx('TC', '3', { k: 'h2', d: [0, 26], m: 34, r }),
    iv('BAT', '', { k: 'h1', c: 'lila', ivr: 100, r }), iv('TAC', ta('α', 2), { k: 'h2', c: 'lila', ivr: 84, tav: 14, m: 34, r }), tx('A', ta('α', 1), { k: 'h1', c: 'lila', d: [-62, 92], m: 34, r }),
    pt('A', { d: [30, -18] }), pt('B', { d: [-24, 20] }), pt('C', { d: [24, 20] }), pt('T', { k: 't', nev: '', r }),
  ] });
}

// ---------------------------------------------------------------- EMELT
// Toronyfeladat két pontból: torony({ alfa, beta, d: 'felirat', D: szám, h: 'h', x: 'x' }); Kulcsok: alap, bh (r: a közeli háromszög), ah (r: a távoli), x (r)
function torony(o) {
  const h = o.D / (1 / tg(o.alfa) - 1 / tg(o.beta)), x = h / tg(o.beta), P = { A: [0, 0], B: [o.D, 0], T: [o.D + x, 0], C: [o.D + x, h] };
  return rajz({ sz: o.sz || 680, hmax: o.hmax || 480, pad: 70, pontok: P, e: [
    sok('ATC', { k: 'ah', fill: 'kek', r }), sok('BTC', { k: 'bh', fill: 'sarga', r }), sz([P.A, P.T], { w: 6 }), sz('TC', { c: 'piros', w: 9 }), der('BTC'), sz('AC'), sz('BC'),
    iv('TAC', (o.af || o.alfa + '°'), { c: 'lila', ivr: 92, tav: 28 }), iv('TBC', (o.bf || o.beta + '°'), { c: 'lila', ivr: 50, tav: 24 }),
    tx('AB', o.d, { c: 'kek', d: [0, 34] }), tx('TC', o.h || 'h', { c: 'piros', a: 'start', d: [16, 0], m: 42 }), tx('BT', o.x || 'x', { k: 'x', c: 'zold', d: [0, 34], r }),
    pt('A', { d: [-24, 22] }), pt('B', { d: [0, 34] }), pt('T', { d: [20, 26] }), pt('C', { d: [0, -32] }),
  ] });
}
// Folyó: A és B az egyik parton (80 m), C a túlsó parton; 52° és 67°. Kulcsok: alap, m (r: szélesség), reszek (r: x, 80 − x)
function folyo() {
  const h = 80 / (1 / tg(52) + 1 / tg(67)), x = h / tg(52), P = { A: [0, 0], B: [80, 0], C: [x, h], T: [x, 0] };
  return rajz({ sz: 640, hmax: 580, pad: 66, pontok: P, extra: [[-12, 0], [92, 0]], e: [
    sok([[-12, 0], [92, 0], [92, h], [-12, h]], { fill: '#dff1fa', c: 'nincs' }), sz([[-12, 0], [92, 0]], { c: 'zold', w: 9 }), sz([[-12, h], [92, h]], { c: 'zold', w: 9 }),
    sz('AC'), sz('BC'), iv('BAC', '52°', { c: 'lila', ivr: 54, tav: 28 }), iv('CBA', '67°', { c: 'lila', ivr: 54, tav: 28 }),
    sz('CT', { k: 'm', c: 'piros', szagg: true, r }), der('ATC', { k: 'm', r }), tx('CT', 'h', { k: 'm', c: 'piros', d: [22, -40], m: 42, r }), pt('T', { k: 'm', d: [0, 34], r }),
    tx([40, 0], '80 m', { k: 'nyolc', c: 'kek', d: [0, 34] }), tx('AT', 'x', { k: 'reszek', c: 'zold', d: [-20, 34], r }), tx('TB', '80 − x', { k: 'reszek', c: 'zold', d: [14, 34], r }),
    pt('A', { d: [-24, 24] }), pt('B', { d: [24, 24] }), pt('C', { d: [0, -34] }),
  ] });
}
// tg 15° egy meghosszabbított 30–60–90 háromszögből. BC = 1, AC = √3, AB = 2, D az AC meghosszabbításán: AD = 2. Kulcsok: alap (ABC), d (r: D pont), sz (r: 15°)
function tizenot() {
  const s3 = Math.sqrt(3), P = { C: [0, 0], B: [0, 1], A: [-s3, 0], D: [-s3 - 2, 0] };
  return rajz({ sz: 760, hmax: 420, pad: 66, pontok: P, e: [
    sok('DAB', { k: 'd', fill: 'kek', r }), sok('ACB', { fill: 'sarga' }), der('ACB'), tx('CB', '1', { a: 'start', d: [16, 0] }), tx('AC', '√3', { d: [0, 32] }), tx('AB', '2', { d: [10, 24], c: 'fekete' }),
    iv('CAB', '30°', { c: 'lila', ivr: 62, tav: 28, m: 32 }), tx('DA', '2', { k: 'd', d: [0, 32], r }), iv('ADB', '', { k: 'sz', c: 'piros', ivr: 130, r }), tx('D', '15°', { k: 'sz', c: 'piros', d: [182, -20], m: 32, r }),
    pt('A', { d: [0, 34] }), pt('B', { d: [20, -28] }), pt('C', { d: [24, 24] }), pt('D', { k: 'd', d: [-18, 28], r }),
  ] });
}
// 22,5°: négyzet fele (1, 1, √2) meghosszabbítva √2-vel
function huszonketto() {
  const q = Math.SQRT2, P = { C: [0, 0], B: [0, 1], A: [-1, 0], D: [-1 - q, 0] };
  return rajz({ sz: 700, hmax: 440, pad: 66, pontok: P, e: [
    sok('DAB', { k: 'd', fill: 'kek', r }), sok('ACB', { fill: 'sarga' }), der('ACB'), tx('CB', '1', { a: 'start', d: [16, 0] }), tx('AC', '1', { d: [0, 32] }), tx('AB', '√2', { d: [28, 26] }),
    iv('CAB', '45°', { c: 'lila', ivr: 50, tav: 24, m: 32 }), tx('DA', '√2', { k: 'd', d: [0, 32], r }), iv('ADB', '', { k: 'sz', c: 'piros', ivr: 110, r }), tx('D', '22,5°', { k: 'sz', c: 'piros', d: [166, -24], m: 32, r }),
    pt('A', { d: [0, 34] }), pt('B', { d: [20, -28] }), pt('C', { d: [24, 24] }), pt('D', { k: 'd', d: [-18, 28], r }),
  ] });
}
// A Föld és a hegy (nem méretarányos): M a hegytető, E az érintési pont. Kulcsok: alap, eri (r: látósugár), viz (r: vízszintes és θ M-nél), har (r: OEM háromszög, θ O-nál), jel (r: R, R + h)
function fold() {
  const Rr = 5, th = 34, m = Rr / cos(th), P = { O: [0, 0], M: [0, m], E: [Rr * sin(th), Rr * cos(th)], H: [0, Rr], V: [3.6, m] };
  return rajz({ sz: 560, hmax: 640, pad: 50, pontok: P, extra: [[-5, 0], [5, -0.6]], e: [
    { t: 'raw', html: (X, k) => { const a = X([-5, 0]), b = X([5, 0]), q = Rr * k; return `<path d="M${a[0]} ${a[1]}A${q} ${q} 0 0 1 ${b[0]} ${b[1]}Z" fill="#d6f1f8" stroke="#0a8fb0" stroke-width="6"/>`; } },
    sok([[-0.9, Rr * cos(10.4)], [0, m], [0.9, Rr * cos(10.4)]], { fill: '#d9c8a5', w: 3 }), sok('OEM', { k: 'har', fill: 'sarga', op: 0.55, r }), pt('M', { d: [-28, -12] }), pt('O', { d: [-28, 10] }),
    sz('ME', { k: 'eri', c: 'piros', w: 6, r }), pt('E', { k: 'eri', d: [30, 0], r }), sz('MV', { k: 'viz', szagg: true, r }), iv('VME', 'θ', { k: 'viz', c: 'lila', ivr: 84, tav: 20, r }),
    der('OEM', { k: 'har', s: 24, r }), iv('MOE', 'θ', { k: 'har', c: 'lila', ivr: 70, tav: 20, r }), tx('OE', 'R', { k: 'jel', c: 'kek', d: [24, 20], m: 42, r }), tx('OM', 'R + h', { k: 'jel', c: 'kek', a: 'end', d: [-14, 60], m: 42, r }),
  ] });
}
// Szabályos n-szög egy középponti háromszöge körben (n = 12). Kulcsok: alap, be (r: beírt háromszög), kul (r: a köré írt sokszög oldala)
function sokszog() {
  const n = 12, L = Array.from({ length: n }, (_, i) => [10 * sin(-15 + 30 * i), -10 * cos(-15 + 30 * i)]);
  const P = { O: [0, 0], A: L[0], B: L[1], T: [0, -10 * cos(15)] };
  return rajz({ sz: 560, hmax: 580, pad: 46, pontok: P, kozep: [0, 0], e: [
    { t: 'kor', o: 'O', sug: 10, c: 'szurke', w: 4 }, sok(L, { fill: '#f7f9ff', c: 'kek' }), sok('OAB', { k: 'be', fill: 'sarga', r }), sz('OT', { k: 'be', c: 'piros', szagg: true, r }), der('OTB', { k: 'be', s: 18, r }),
    tx('OB', 'R', { k: 'be', d: [26, -10], r }), tx('OA', '15°', { k: 'be', c: 'lila', d: [-30, -20], m: 32, r }), tx('T', 'a', { k: 'be', c: 'kek', d: [0, 32], r }), pt('O', { d: [0, -30] }),
  ] });
}
// Kör egy külső pontból: r = 12, a látószög 50°. Kulcsok: alap, har (r: OEP háromszög, 25°)
function latoszog() {
  const op = 12 / sin(25), P = { P: [0, 0], O: [op, 0], E: [op - 12 * sin(25), 12 * cos(25)], G: [op - 12 * sin(25), -12 * cos(25)] };
  return rajz({ sz: 680, hmax: 480, pad: 50, pontok: P, e: [
    { t: 'kor', o: 'O', sug: 12, fill: '#f7f9ff' }, sok('PEO', { k: 'har', fill: 'sarga', r }), sz('PE', { c: 'kek' }), sz('PG', { c: 'kek' }), iv('GPE', '', { c: 'lila', ivr: 84 }), tx('P', '50°', { c: 'lila', d: [118, 0], k: 'otven' }),
    sz('OE', { k: 'har', c: 'piros', r }), sz('PO', { k: 'har', szagg: true, r }), der('PEO', { k: 'har', s: 24, r }), iv('OPE', '', { k: 'har', c: 'lila', ivr: 100, r }), tx('P', '25°', { k: 'har', c: 'lila', d: [140, -28], m: 34, r }),
    tx('OE', '12', { k: 'har', c: 'piros', d: [26, 0], r }), pt('P', { d: [-24, 0] }), pt('O', { d: [26, 14] }), pt('E', { d: [-6, -32] }),
  ] });
}
// Téglatest kavalieri rajza: a (jobbra), b (hátra), c (fel); testátló AG. Kulcsok: alap, atl (r: alaplap-átló AC), test (r: testátló), har (r: ACG háromszög + szög)
function teglatest(a, b, c, o = {}) {
  const q = [b * 0.42, b * 0.34], p = (x, y, z) => [x + q[0] * y, z + q[1] * y], P = { A: p(0, 0, 0), B: p(a, 0, 0), C: p(a, 1, 0), D: p(0, 1, 0), E: p(0, 0, c), F: p(a, 0, c), G: p(a, 1, c), H: p(0, 1, c) };
  const f = o.f || [String(a), String(b), String(c)];
  return rajz({ sz: o.sz || 540, hmax: o.hmax || 580, pad: 60, pontok: P, e: [
    sok('ACG', { k: 'har', fill: 'sarga', op: 0.8, c: 'nincs', r }), sz('AD', { szagg: true, w: 3 }), sz('DC', { szagg: true, w: 3 }), sz('DH', { szagg: true, w: 3 }),
    sok('ABFE'), sz('BC'), sz('CG'), sz('FG'), sz('EH'), sz('HG'), tx('AB', f[0], { d: [0, 34] }), tx('BC', f[1], { d: [24, 18] }), tx('CG', f[2], { d: [28, 0] }),
    sz('AC', { k: 'atl', c: 'kek', w: 6, r }), sz('AG', { k: 'test', c: 'piros', w: 6, r }), der('ACG', { k: 'har', s: 22, r }), iv('CAG', 'γ', { k: 'har', c: 'lila', ivr: 74, tav: 18, r }),
    pt('A', { d: [-24, 20] }), pt('C', { d: [24, 14] }), pt('G', { d: [22, -22] }),
  ] });
}
// Szabályos négyoldalú gúla (alapél a, magasság m). Kulcsok: alap, mag (r), el (r: SOA, α), lap (r: SOF, β)
function gula(a, m) {
  const p = (x, y, z) => [x + y * 0.5, z + y * 0.36], h = a / 2, P = { A: p(-h, -h, 0), B: p(h, -h, 0), C: p(h, h, 0), D: p(-h, h, 0), S: p(0, 0, m), O: p(0, 0, 0), F: p(h, 0, 0) };
  return rajz({ sz: 640, hmax: 600, pad: 56, pontok: P, e: [
    sok('SOB', { k: 'el', fill: 'kek', c: 'nincs', op: 0.8, r }), sok('SOF', { k: 'lap', fill: 'sarga', c: 'nincs', op: 0.8, r }),
    sz('AD', { szagg: true, w: 3 }), sz('DC', { szagg: true, w: 3 }), sz('SD', { szagg: true, w: 3 }), sz('AB'), sz('BC'), sz('SA'), sz('SB'), sz('SC'), tx('AB', String(a), { d: [0, 34] }),
    sz('SO', { k: 'mag', c: 'piros', szagg: true, r }), tx('SO', String(m), { k: 'mag', c: 'piros', d: [-24, 0], r }), pt('O', { k: 'mag', d: [-24, 14], r }),
    sz('OB', { k: 'el', c: 'kek', w: 5, r }), iv('OBS', 'α', { k: 'el', c: 'lila', ivr: 26, tav: 2, m: 28, r }),
    sz('OF', { k: 'lap', c: 'sarga', w: 5, r }), sz('SF', { k: 'lap', c: 'sarga', w: 5, r }), iv('OFS', 'β', { k: 'lap', c: 'piros', ivr: 34, tav: 14, r }), pt('F', { k: 'lap', d: [26, 10], r }),
    pt('B', { d: [22, 24] }), pt('S', { d: [0, -32] }),
  ] });
}
// Géza háromszöge: A(0; 0), B(82; 0), C(41; 71). Kulcsok: alap, m (r: CF), sz (r: α)
function geza() {
  const P = { A: [0, 0], B: [82, 0], C: [41, 71], F: [41, 0] };
  return rajz({ sz: 600, hmax: 460, pad: 66, pontok: P, e: [
    sok('AFC', { k: 'm', fill: 'sarga', r }), sok('ABC'), sz('CF', { k: 'm', c: 'piros', szagg: true, r }), der('AFC', { k: 'm', r }), tx('CF', '71', { k: 'm', c: 'piros', a: 'start', d: [14, 30], r }),
    tx('AF', '41', { k: 'm', c: 'kek', d: [0, 34], r }), tx('FB', '41', { k: 'm', c: 'kek', d: [0, 34], r }), pt('F', { k: 'm', d: [0, 34], r }), iv('BAC', 'α', { c: 'lila', ivr: 60, tav: 20 }),
    pt('A', { nev: 'A(0; 0)', d: [0, 40], m: 34 }), pt('B', { nev: 'B(82; 0)', d: [0, 40], m: 34 }), pt('C', { nev: 'C(41; 71)', d: [0, -34], m: 34 }),
  ] });
}
// Tetőtér elölnézete (8 m, 42°, 3,2 m). Kulcsok: alap, har (r: a derékszögű háromszög 4 m-rel)
function haz() {
  const m = 4 * tg(42), P = { A: [0, 0], B: [8, 0], C: [8, 3.2], D: [0, 3.2], S: [4, 3.2 + m], T: [4, 3.2] };
  return rajz({ sz: 600, hmax: 470, pad: 56, pontok: P, e: [
    sok('DTS', { k: 'har', fill: 'sarga', r }), sok('ABCD', { fill: '#f7f9ff' }), sz('DS', { c: 'piros', w: 8 }), sz('CS', { c: 'piros', w: 8 }), iv('CDS', '42°', { c: 'lila', ivr: 62, tav: 30 }), iv('SCD', '42°', { c: 'lila', ivr: 62, tav: 30 }),
    sz('ST', { k: 'har', szagg: true, r }), der('DTS', { k: 'har', r }), tx('DT', '4 m', { k: 'har', c: 'kek', d: [0, 32], r }), tx('DS', 's = ?', { c: 'piros', d: [-40, -28] }),
    tx('AB', '8 m', { d: [0, 36] }), tx('BC', '3,2 m', { a: 'end', d: [-16, 0] }),
  ] });
}
// Kilátó antennával: 28°, 43°, 40 m, a műszer 1,5 m magasan (a rajzon nagyítva). Kulcsok: alap, x (r), ant (r: antenna és a látósugár)
function kilato() {
  const h = 40 / (1 / tg(28) - 1 / tg(43)), x = h / tg(43), e = 5, P = { A: [0, 0], B: [40, 0], K: [40 + x, 0], C: [40 + x, h], N: [40 + x, h + 6], T: [40 + x, -e], a: [0, -e], b: [40, -e] };
  return rajz({ sz: 700, hmax: 560, pad: 62, pontok: P, e: [
    sz([[-4, -e], [44 + x, -e]], { w: 6 }), sz('Aa', { c: 'kek', w: 6 }), sz('Bb', { c: 'kek', w: 6 }), sz('TC', { c: 'piros', w: 9 }), sz('AK', { szagg: true, w: 3 }), sz('AC'), sz('BC'), der('BKC', { s: 24 }),
    iv('KAC', '28°', { c: 'lila', ivr: 84, tav: 30, m: 34 }), iv('KBC', '43°', { c: 'lila', ivr: 56, tav: 26, m: 34 }), tx([20, -e], '40 m', { c: 'kek', d: [0, 34] }), tx('KC', ta('h', 1), { c: 'piros', a: 'start', d: [16, 0], m: 42 }),
    tx([40 + x / 2, -e], 'x', { k: 'x', c: 'zold', d: [0, 34], r }), sz('CN', { k: 'ant', c: 'zold', w: 7, r }), sz('BN', { k: 'ant', c: 'zold', szagg: true, r }), tx('CN', '6 m', { k: 'ant', c: 'zold', a: 'start', d: [14, -4], m: 34, r }),
    pt('A', { d: [-26, -4] }), pt('B', { d: [-8, -32] }),
  ] });
}
// Hajó a világítótoronyból: 60 m, 12° és 20°. Kulcsok: alap, lejt (r: vízszintes, a két lejtési szög), tav (r: távolságok a parttól)
function hajo() {
  const d1 = 60 / tg(12), d2 = 60 / tg(20), P = { T: [0, 0], C: [0, 60], A: [d1, 0], B: [d2, 0], V: [d1, 60] };
  return rajz({ sz: 820, hmax: 380, pad: 62, pontok: P, extra: [[-14, 0]], e: [
    sok([[-13, 0], [0, 0], [0, 60], [-13, 60]], { fill: 'piros' }), sz([[-14, 0], [d1 + 6, 0]], { c: 'cian', w: 7 }), der('CTB', { s: 22 }), sz('CA', { c: 'kek' }), sz('CB', { c: 'kek' }), tx('CT', '60 m', { a: 'start', d: [12, 20], m: 34 }),
    sz('CV', { k: 'lejt', szagg: true, r }), iv('VCA', '', { k: 'lejt', c: 'lila', ivr: 190, r }), iv('VCB', '', { k: 'lejt', c: 'lila', ivr: 130, r }),
    iv('CAT', '', { k: 'lejt', c: 'lila', ivr: 120, r }), iv('CBT', '', { k: 'lejt', c: 'lila', ivr: 72, r }), tx('A', '12°', { k: 'lejt', c: 'lila', d: [-140, -60], m: 32, r }), tx('B', '20°', { k: 'lejt', c: 'lila', d: [-96, -58], m: 32, r }),
    tx('TB', 'TB', { k: 'tav', c: 'zold', d: [0, 32], m: 34, r }), tx('BA', 'BA = ?', { k: 'tav', c: 'piros', d: [0, 32], m: 34, r }), pt('A', { d: [22, 28] }), pt('B', { d: [0, 32] }), pt('C', { d: [0, -32] }), pt('T', { d: [-10, 32] }),
  ] });
}
// Két kör és a szíj: R = 8, r = 3, OK = 13. Kulcsok: alap, tav (r: OK, érintési sugarak), har (r: eltolt háromszög, 5, 12, 13, φ), ivek (r: a két ív)
function szij() {
  const f = Math.asin(5 / 13) * F, q = (c, rr, a) => [c + rr * cos(a), rr * sin(a)], P = { O: [0, 0], K: [13, 0], E: q(0, 8, 90 - f), G: q(13, 3, 90 - f), e: q(0, 8, f - 90), g: q(13, 3, f - 90), H: q(0, 5, 90 - f) };
  const korv = (c, rr, a, b, s, k) => ({ t: 'raw', k, r, html: (X, kk) => { const u = X(q(c, rr, a)), v = X(q(c, rr, b)); return A.huz(`M${u.join(' ')}A${rr * kk} ${rr * kk} 0 ${s} 0 ${v.join(' ')}`, A.TON.red, 10); } });
  return rajz({ sz: 720, hmax: 560, pad: 40, pontok: P, e: [
    { t: 'kor', o: 'O', sug: 8, fill: '#f7f9ff', w: 4 }, { t: 'kor', o: 'K', sug: 3, fill: '#f7f9ff', w: 4 }, sok('OHK', { k: 'har', fill: 'sarga', r }), sz('EG', { c: 'piros', w: 8 }), sz('eg', { c: 'piros', w: 8 }),
    sz('OE', { k: 'tav', c: 'kek', r }), sz('KG', { k: 'tav', c: 'kek', r }), sz('OK', { k: 'tav', szagg: true, r }), tx('OK', '13', { k: 'tav', d: [67, 26], r }), der('OEG', { k: 'tav', s: 20, r }), der('EGK', { k: 'tav', s: 16, r }),
    der('OHK', { k: 'har', s: 20, r }), tx('OH', '5', { k: 'har', c: 'kek', d: [-20, -12], r }), tx('HK', '12', { k: 'har', c: 'zold', d: [-20, 24], r }), iv('HKO', '', { k: 'har', c: 'lila', ivr: 84, r }), tx('K', 'φ', { k: 'har', c: 'lila', d: [-104, -20], m: 34, r }),
    korv(0, 8, 90 - f, 270 + f, 1, 'ivek'), korv(13, 3, 270 + f, 450 - f, 0, 'ivek'), pt('O', { d: [-22, 18] }), pt('K', { d: [24, 14] }), pt('E', { k: 'tav', d: [14, -28], r }), pt('G', { k: 'tav', d: [16, -28], r }),
  ] });
}
// Torony térben: T talppont, A délre (45°), B keletre (30°), AB = 100. Ferde rajz. Kulcsok: alap, ah (r), bh (r), alaph (r: ATB derékszögű háromszög felülről színezve)
function terbeli() {
  const p = (e, d, z) => [e - d * 0.45, z * 1.25 - d * 0.62], P = { T: p(0, 0, 0), C: p(0, 0, 50), A: p(0, 50, 0), B: p(86.6, 0, 0) };
  return rajz({ sz: 660, hmax: 560, pad: 66, pontok: P, e: [
    sok('ATB', { fill: 'zold', c: 'nincs', op: 0.6 }), sok('ATC', { k: 'ah', fill: 'sarga', op: 0.85, r }), sok('BTC', { k: 'bh', fill: 'kek', op: 0.85, r }), sz('AT'), sz('TB'), sz('AB', { c: 'kek', w: 6 }), sz('TC', { c: 'piros', w: 9 }), sz('AC', { szagg: true }), sz('BC', { szagg: true }),
    der('ATB', { s: 24 }), tx('AB', '100 m', { c: 'kek', d: [20, 34] }), tx('TC', 'h', { c: 'piros', d: [26, -20], m: 42 }), iv('TAC', '', { c: 'lila', ivr: 44 }), tx('A', '45°', { c: 'lila', d: [-46, -46], m: 32 }), iv('CBT', '30°', { c: 'lila', ivr: 86, tav: 28, m: 32 }),
    pt('T', { d: [42, 24] }), pt('A', { d: [-24, 20] }), pt('B', { d: [24, 16] }), pt('C', { d: [0, -32] }),
  ] });
}

module.exports = { AB, rajz, sin, cos, tg, F, ta, oldalak, hasonlok, negyzetFele, szabalyosFele, harom, letra, emelkedesi, lejtesi, emelkedo, hur, teto,
  arnyek, korlat, negyszog25, paralelogramma23, rombusz, trapez21, koord21,
  torony, folyo, tizenot, huszonketto, fold, sokszog, latoszog, teglatest, gula, geza, haz, kilato, hajo, szij, terbeli };
