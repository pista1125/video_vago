// 13. Vektorok és koordinátageometria – közös koordináta-rendszer a témakör minden videójához.
// A 11.4 rajzolójára épül (../11_sikgeometria/04_kor/abrak114.js), azt és az engine-t nem módosítja; kész svg-t ad az `abra` elemhez.
//   const G = require('../../koordgeo');
//   const SVG = G.koord({ x: [-1, 8], y: [-2, 7], W: 640, P: { A: [1, 2], B: [4, 4] } }, [
//     { t: 'egyenes', a: 'A', b: 'B', k: 'e', r: true, nev: 'e', nx: 7 }, { t: 'pont', p: 'A', nev: 'A', koord: true, d: 'bf' }]);
//   …   show: [G.GR('k', SVG, 'leírás'), cs('k', { mutat: ['e'] })]
// A két tengelyen MINDIG azonos az egység: a kör kör, a merőleges merőleges. x, y: a rácson látható tartomány (egész számok).
// koord(o, L): o: { x, y, W: a rajz szélessége px, sz: megjelenített szélesség (alap: W), P: névvel ellátott pontok,
//   lepes: a rács lépésköze (alap: 1, 16 egység fölött 2, 40 fölött 10), szam: a számfeliratok lépésköze (alap: sűrűségtől függ), szamok: false (nincs számfelirat),
//   kihagyX / kihagyY: [számok], amelyek felirata zavarná az ábrát }
// Saját elemek (k: kulcs, r: true = rejtett; pont: név a P-ből vagy [x, y]):
//   { t: 'egyenes', a, b }  vagy  { n: [A, B, C] } (Ax + By = C)  vagy  { m, b0 } (y = mx + b0)   a látható részre vágva;
//        nev: felirat az nx abszcisszájú (vagy ny ordinátájú) pontnál, nd: [dx, dy] px-eltolás; szin, w, szagg
//   { t: 'vektor', a, v: [vx, vy] }  vagy  { a, b }    nyíl; nev: felirat a közepénél (a vonal bal oldalán; masik: true → a jobb oldalán), nd: px-eltolás; szin (alap: blue)
//   { t: 'pont', p, nev, koord: true }                 a név után a koordináták is: A(1; 2); d: 'f','l','b','j','fb','fj','lb','lj' vagy fok (a kétoldali felirat magától kijjebb csúszik)
//   { t: 'gorbe', f, tol, ig }                         y = f(x) a látható részen (pl. parabola); nev, nx, nd
//   { t: 'vetulet', p }                                szaggatott vonal a ponttól a két tengelyig (csak: 'x' / 'y' – csak az egyikig)
//   { t: 'befogok', a, b, nx, ny }                     a két pont közti derékszögű háromszög befogói (vízszintes: kék, függőleges: piros), felirattal
// Minden más elem az abrak114.js-ből (kor, szak, szog, derek, sokszog, iv, cikk, tx, vonas, nyil) ugyanúgy használható.
// Segédek: G.metsz([A,B,C], [D,E,F]) két egyenes metszéspontja; G.ketPont(p, q) → [A,B,C]; G.koz(s) szám magyar alakban; G.pontNev('A', [1, −2]).
// GR(id, svg, leiras, w): bal hasábos ábra (alap: w = 640);  G.kozep, G.tav, G.ang, G.polar: mint az abrak114.js-ben.
const A = require('../../engine/abrak');
const K = require('../11_sikgeometria/04_kor/abrak114');

const TSZIN = '#5a6478';
const koz = (v) => String(Math.round(v * 1000) / 1000).replace('.', ',').replace('-', '−');
const pontNev = (n, p) => `${n}(${koz(p[0])}; ${koz(p[1])})`;
const ketPont = (p, q) => { const a = q[1] - p[1], b = p[0] - q[0]; return [a, b, a * p[0] + b * p[1]]; };
const metsz = ([a, b, c], [d, e, f]) => { const D = a * e - b * d; if (Math.abs(D) < 1e-12) throw new Error('Párhuzamos egyenesek'); return [(c * e - b * f) / D, (a * f - c * d) / D]; };

function koord(o, L) {
  const [x1, x2] = o.x, [y1, y2] = o.y, W = o.W || 640, P = o.P || {};
  const span = Math.max(x2 - x1, y2 - y1), g = o.lepes || (span <= 16 ? 1 : span <= 40 ? 2 : 10);
  // a rácson kívüli sáv a tengelynyílnak és a széleken lévő feliratoknak
  const s0 = W / (x2 - x1 + 1.5 * g), bal = Math.max(0.5 * g, 30 / s0), jobb = Math.max(0.8 * g, 40 / s0), bb = [x1 - bal, x2 + jobb, y1 - bal, y2 + jobb], s = W / (bb[1] - bb[0]);
  const pt = (p) => (typeof p === 'string' ? (P[p] || (() => { throw new Error('Nincs ilyen pont: ' + p); })()) : p);
  const X = (x) => Math.round((x - bb[0]) * s * 10) / 10, Y = (y) => Math.round((bb[3] - y) * s * 10) / 10;
  const kartya = `<rect x="2" y="2" width="${W - 4}" height="${Math.round((bb[3] - bb[2]) * s) - 4}" rx="22" fill="#ffffff"/>`;
  const R = [{ t: 'html', s: kartya }];
  for (let x = Math.ceil(x1 / g) * g; x <= x2 + 1e-9; x += g) R.push({ t: 'szak', a: [x, y1], b: [x, y2], szin: '#dfe5f3', w: 2 });
  for (let y = Math.ceil(y1 / g) * g; y <= y2 + 1e-9; y += g) R.push({ t: 'szak', a: [x1, y], b: [x2, y], szin: '#dfe5f3', w: 2 });
  if (x1 > 0 || x2 < 0 || y1 > 0 || y2 < 0) throw new Error('A látható tartományban legyen benne az origó');
  const nyx = x2 + jobb * 0.75, nyy = y2 + jobb * 0.75, h = 14;
  R.push({ t: 'html', s: `<path d="M${X(x1 - bal * 0.4)} ${Y(0)}H${X(nyx)}M${X(nyx) - h * 1.4} ${Y(0) - h * 0.7}L${X(nyx)} ${Y(0)}L${X(nyx) - h * 1.4} ${Y(0) + h * 0.7}M${X(0)} ${Y(y1 - bal * 0.4)}V${Y(nyy)}M${X(0) - h * 0.7} ${Y(nyy) + h * 1.4}L${X(0)} ${Y(nyy)}L${X(0) + h * 0.7} ${Y(nyy) + h * 1.4}" fill="none" stroke="${TSZIN}" stroke-width="3"/>`
    + A.tx(X(nyx) - 6, Y(0) + 26, 'x', 30, { c: TSZIN }) + A.tx(X(0) - 24, Y(nyy) + 8, 'y', 30, { c: TSZIN }) });
  if (o.szamok !== false) {
    const q = o.szam || g * Math.max(1, Math.ceil(44 / (s * g))); let t = '';
    for (let x = Math.ceil(x1 / q) * q; x <= x2; x += q) if (Math.abs(x) > 1e-9 && X(nyx) - X(x) > 40 && !(o.kihagyX || []).includes(x)) t += `<path d="M${X(x)} ${Y(0) - 6}v12" stroke="${TSZIN}" stroke-width="3"/>` + A.tx(X(x), Y(0) + 22, koz(x), 24, { c: TSZIN });
    for (let y = Math.ceil(y1 / q) * q; y <= y2; y += q) if (Math.abs(y) > 1e-9 && Y(y) - Y(nyy) > 34 && !(o.kihagyY || []).includes(y)) t += `<path d="M${X(0) - 6} ${Y(y)}h12" stroke="${TSZIN}" stroke-width="3"/>` + A.tx(X(0) - 12, Y(y), koz(y), 24, { c: TSZIN, a: 'end' });
    R.push({ t: 'html', s: t });
  }
  const fel = (e, p, szin) => ({ t: 'tx', k: e.k, r: e.r, p, s: e.nev, d: e.nd || [0, 0], szin, m: e.m2 || 36 });
  const ki = [];
  L.filter(Boolean).forEach((e) => {
    if (e.t === 'egyenes') {
      const [a, b, c] = e.n || (e.a != null ? ketPont(pt(e.a), pt(e.b)) : [e.m, -1, -e.b0]), szin = e.szin || 'blue', M = [];
      const be = (p) => { if (p[0] >= x1 - 1e-9 && p[0] <= x2 + 1e-9 && p[1] >= y1 - 1e-9 && p[1] <= y2 + 1e-9 && !M.some((z) => K.tav(z, p) < 1e-6)) M.push(p); };
      if (Math.abs(b) > 1e-12) [x1, x2].forEach((x) => be([x, (c - a * x) / b]));
      if (Math.abs(a) > 1e-12) [y1, y2].forEach((y) => be([(c - b * y) / a, y]));
      if (M.length < 2) throw new Error('Az egyenes nem látszik a tartományban');
      M.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
      ki.push({ t: 'szak', k: e.k, r: e.r, a: M[0], b: M[M.length - 1], szin, w: e.w || 5, szagg: e.szagg });
      if (e.nev) { const p = e.ny != null ? [(c - b * e.ny) / a, e.ny] : e.nx != null ? [e.nx, (c - a * e.nx) / b] : M[M.length - 1]; ki.push(fel({ ...e, m2: e.fm, nd: e.nd || [0, -28] }, p, szin)); }
    } else if (e.t === 'vektor') {
      const a = pt(e.a), b = e.b != null ? pt(e.b) : [a[0] + e.v[0], a[1] + e.v[1]], szin = e.szin || 'blue', l = K.tav(a, b), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], fw = String(e.nev || '').replace(/<[^>]*>/g, '').length * (e.m || 36) * 0.2, d = (e.masik ? -1 : 1) * (18 + Math.abs(n[0]) * fw + Math.abs(n[1]) * 14);
      ki.push({ t: 'nyil', k: e.k, r: e.r, a, b, szin, w: e.w || 7 });
      if (e.nev) ki.push(fel({ ...e, m2: e.m, nd: [n[0] * d + (e.nd || [0, 0])[0], -n[1] * d + (e.nd || [0, 0])[1]] }, K.kozep(a, b), szin));
    } else if (e.t === 'pont' && e.koord) {
      const p = pt(e.p), nev = pontNev(e.nev || '', p), m = e.m || 32, d = e.d == null ? 'f' : e.d, F = typeof d === 'number' ? d : { f: 90, l: 270, b: 180, j: 0, fb: 135, bf: 135, fj: 45, jf: 45, lb: 225, bl: 225, lj: 315, jl: 315 }[d];
      const fel2 = nev.length * m * 0.2, c = Math.cos(F * Math.PI / 180), sn = Math.sin(F * Math.PI / 180), szin = e.szin || 'ink';
      ki.push({ t: 'pont', k: e.k, r: e.r, p, szin: e.szin, pr: e.pr });
      ki.push({ t: 'tx', k: e.k, r: e.r, p, s: nev, m, szin, d: [c * (18 + fel2), -sn * 30] });
    } else if (e.t === 'pont') {
      ki.push({ ...e, d: { bf: 'fb', jf: 'fj', bl: 'lb', jl: 'lj' }[e.d] || e.d });
    } else if (e.t === 'gorbe') {
      const a = Math.max(e.tol != null ? e.tol : x1, x1), b = Math.min(e.ig != null ? e.ig : x2, x2), N = 400; let d = '', be = false;
      for (let i = 0; i <= N; i++) { const x = a + (b - a) * i / N, y = e.f(x); if (!isFinite(y) || y < y1 - 1e-9 || y > y2 + 1e-9) { be = false; continue; } d += `${be ? 'L' : 'M'}${X(x)} ${Y(y)}`; be = true; }
      const szin = e.szin || 'purple', c = A.TON[szin] || szin;
      ki.push({ t: 'html', k: e.k, r: e.r, s: e.szagg ? `<path d="${d}" fill="none" stroke="${c}" stroke-width="${e.w || 5}" stroke-dasharray="14 10"/>` : A.huz(d, c, e.w || 6) });
      if (e.nev) ki.push(fel({ ...e, m2: e.fm }, [e.nx, e.f(e.nx)], szin));
    } else if (e.t === 'vetulet') {
      const p = pt(e.p), v = { t: 'szak', k: e.k, r: e.r, szin: e.szin || 'szurke', w: 4, szagg: '9 8' };
      if (e.csak !== 'y') ki.push({ ...v, a: p, b: [p[0], 0] });
      if (e.csak !== 'x') ki.push({ ...v, a: p, b: [0, p[1]] });
    } else if (e.t === 'befogok') {
      const a = pt(e.a), b = pt(e.b), c = [b[0], a[1]], fl = b[1] > a[1] ? 1 : -1, jb = b[0] > a[0] ? 1 : -1;
      ki.push({ t: 'szak', k: e.k, r: e.r, a, b: c, szin: 'blue', w: 6 }, { t: 'szak', k: e.k, r: e.r, a: c, b, szin: 'red', w: 6 }, { t: 'derek', k: e.k, r: e.r, c, a, b, m: 20 });
      ki.push({ t: 'tx', k: e.k, r: e.r, p: K.kozep(a, c), s: e.nx || koz(Math.abs(b[0] - a[0])), szin: 'blue', d: [0, fl * 28] }, { t: 'tx', k: e.k, r: e.r, p: K.kozep(c, b), s: e.ny || koz(Math.abs(b[1] - a[1])), szin: 'red', d: [jb * 14, 0], a: jb > 0 ? 'start' : 'end' });
    } else {
      if (e.t === 'kor') { const c = pt(e.c); if (c[0] - e.r < bb[0] || c[0] + e.r > bb[1] || c[1] - e.r < bb[2] || c[1] + e.r > bb[3]) console.warn(`koordgeo: a (${c}) közepű kör kilóg az ábrából`); }
      ki.push(e);
    }
  });
  ki.forEach((e) => { if (e.t !== 'tx') return; const p = pt(e.p), x = X(p[0]) + (e.d || [0, 0])[0], y = Y(p[1]) + (e.d || [0, 0])[1];
    if (x < 0 || x > W || y < 0 || y > (bb[3] - bb[2]) * s) console.warn(`koordgeo: a „${e.s}” felirat az ábrán kívülre esik`); });
  return K.rajz({ bb, W, sz: o.sz, P }, R.concat(ki)).replace(/stroke="#eef3ff"/g, 'stroke="#ffffff"');   // fehér kártyán fehér feliratszegély
}
const GR = (id, svg, leiras, w = 640) => ({ ...A.abra(id, svg, leiras), bal: true, w });

module.exports = { koord, GR, koz, pontNev, ketPont, metsz, kozep: K.kozep, tav: K.tav, ang: K.ang, polar: K.polar };
