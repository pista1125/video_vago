// 12.4 Trigonometrikus függvények és egyenletek – saját ábrák a négy videóhoz (az engine-t és a grafikon.js-t nem módosítja).
//   const T = require('../abrak124');
// Minden grafikon a közös G.koord-ból (../../08_fuggvenyek/grafikon.js) épül; ez a fájl a π-s tengelyosztást, a gyököket és az egységkört teszi hozzá.
//
// graf(o)     G.koord + { oszt: [[érték, 'π/2'], …] (az x tengely saját osztásai), gyok: [{ k, x, y, nev, fent, szin }] (metszéspont, szaggatott
//             vetítés az x tengelyre, felirat a tengelyen; fent: true, ha a felirat a tengely fölé kerüljön),
//             resz: [{ k, f, x1, x2, szin, w }] (a görbe kiemelt darabja), koz: [{ k, x1, x2, z1, z2 }] (kiemelt köz az x tengelyen, z: zárt végpont),
//             szint: [{ k, y, nev, szin }] (vízszintes egyenes felirattal a jobb szélen) }. Alap: 760 × 480, minden rejtett, kivéve az 'ax'.
// egyutt(o)   egységkör (balra) és grafikon (jobbra) egy magasságban: { fv: 'sin' | 'cos', a, aNev, gyok: [[szög°, felirat, szög a körön (null: ott nem jelenik meg), felirat eltolása], …], aX: az „y = a” felirat helye fokban, fok: true (fokos tengely),
//             iv: [[α1, α2, z1, z2], …] (egyenlőtlenség: kiemelt ívek és a grafikon hozzájuk tartozó darabjai), from, to (fokban; alap 0 … 360) }
//             Kulcsok: kor, ax (látszik), f (görbe), a (az y = a, illetve a körön az x = a egyenes), p1, p2 (pont a körön), g1, g2 (metszéspont a grafikonon),
//             iv (ív a körön), ivg (a grafikon kiemelt darabja és a köz a tengelyen).
// tekeres()   a szinuszgörbe „letekerése”: kulcsok t0 … t12 (30°-onként: pont a körön, vetítés, pont a grafikonon), f (a görbe).
// kerek()     óriáskerék (60 m, 10 perc) és a magasság grafikonja: kor, ax (látszik), f, v (45 m), iv (a kerék felső íve), p (sugarak, 120°), g1, g2, ivg.
// tgkor(f, n) tangens az egységkörön: kor (látszik), e (érintő x = 1), s (egyenes az O-n át), p1, p2 (két átellenes pont), t (a tangens szakasza).
const A = require('../../../engine/abrak');
const G = require('../../08_fuggvenyek/grafikon');

const PI = Math.PI, RAD = PI / 180, TON = A.TON, VON = A.VON, INK = A.INK;
const SZIN = { kek: TON.blue, lila: TON.purple, piros: TON.red, zold: TON.green, sarga: TON.amber };
const sz = (s, d) => SZIN[s] || s || d;
const n1 = (v) => Math.round(v * 10) / 10;
const pt = (x, y, c, r = 9) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="#ffffff" stroke-width="3"/>`;
const von = (x1, y1, x2, y2, c, w = 4, dash) => `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const belso = (svg) => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');

// A G.koord rajzának eltolása jobbra (a ceruza a koordinátákat olvassa, ezért nem transform-ot használunk)
const tolX = (s, dx) => s
  .replace(/ d="([^"]*)"/g, (m, d) => ` d="${d.replace(/([MLH])(-?[\d.]+)/g, (q, c, x) => c + n1(+x + dx))}"`)
  .replace(/ (cx|x)="(-?[\d.]+)"/g, (m, k, x) => ` ${k}="${n1(+x + dx)}"`);

// az x tengely osztása: a feliratok a tengely alatt
const PIK = [[PI / 2, 'π/2'], [PI, 'π'], [3 * PI / 2, '3π/2'], [2 * PI, '2π']];

function grafTest(o) {
  const w = o.w || 760, h = o.h || 480, lo = o.lo != null ? o.lo : -1.35, hi = o.hi != null ? o.hi : 1.35, dx = o.dx || 0;
  const px = (x) => dx + 30 + ((x - o.from) / (o.to - o.from)) * (w - 80), py = (y) => 30 + ((hi - y) / (hi - lo)) * (h - 70);
  const y0 = Math.min(Math.max(py(0), 30), h - 40);
  const alap = tolX(belso(G.koord({ racs: false, lepesX: 1e6, ...o, w, h, lo, hi })), dx);
  let elo = '', uto = '';
  (o.oszt || PIK).forEach(([v, s]) => {
    elo += von(px(v), 30, px(v), h - 40, '#dfe5f3', 2);
    uto += von(px(v), y0 - 8, px(v), y0 + 8, VON, 3) + (s ? A.tx(n1(px(v)), n1(y0 + 28), s, 28, { c: '#5a6478', halo: true }) : '');
  });
  if (hi > 1 && hi < 1.5) uto += von(px(0) - 8, py(1), px(0) + 8, py(1), VON, 3) + A.tx(n1(px(0) - 14), n1(py(1)), '1', 26, { a: 'end', c: '#5a6478', halo: true });  // a G.koord ezt lehagyná
  let b = '';
  (o.szint || []).forEach((v) => { const c = sz(v.szin, TON.amber);
    b += A.resz(v.k, A.huz(`M${n1(px(o.from))} ${n1(py(v.y))}H${n1(px(o.to) + 24)}`, c, 5) + (v.nev ? A.tx(n1(px(v.nevX != null ? v.nevX : o.to) + (v.nevX != null ? 0 : 26)), n1(py(v.y) + (v.alul ? 24 : -24)), v.nev, 32, { a: v.nevX != null ? 'middle' : 'end', c, halo: true }) : ''), !v.latszik); });
  (o.resz || []).forEach((r) => { const N = 80, d = []; for (let i = 0; i <= N; i++) { const x = r.x1 + (r.x2 - r.x1) * i / N; d.push(`${n1(px(x))} ${n1(py(r.f(x)))}`); }
    b += A.resz(r.k, A.huz('M' + d.join('L'), sz(r.szin, TON.green), r.w || 13, 'opacity="0.75"'), true); });
  (o.koz || []).forEach((r) => { const c = sz(r.szin, TON.green), v = (x, z) => `<circle cx="${n1(px(x))}" cy="${n1(y0)}" r="10" fill="${z ? c : '#ffffff'}" stroke="${c}" stroke-width="5"/>`;
    b += A.resz(r.k, von(px(r.x1), y0, px(r.x2), y0, c, 11) + (r.z1 != null ? v(r.x1, r.z1) : '') + (r.z2 != null ? v(r.x2, r.z2) : ''), true); });
  (o.gyok || []).forEach((g) => { const c = sz(g.szin, TON.red);
    b += A.resz(g.k, von(px(g.x), py(g.y), px(g.x), y0, c, 4, '9 8') + pt(px(g.x), py(g.y), c, 10) + von(px(g.x), y0 - 9, px(g.x), y0 + 9, c, 5)
      + (g.nev ? A.tx(n1(px(g.x) + (g.dx || 0)), n1(y0 + (g.fent ? -28 : 28)), g.nev, g.m || 34, { c, halo: true }) : ''), true); });
  // sorrend: osztásvonalak, G.koord (tengely + görbék), osztásfeliratok, kiemelések
  return { body: A.resz('ax', elo) + alap + A.resz('ax', uto) + b, px, py, y0, w, h };
}
const graf = (o) => { const g = grafTest(o); return A.svg(g.w, g.h, g.body, o.sz || g.w); };

// ---- Egységkör-darab adott középponttal ----
function korTest(cx, cy, R) {
  const P = (f, r = 1) => [cx + r * R * Math.cos(f * RAD), cy - r * R * Math.sin(f * RAD)];
  const kor = `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(R)}" fill="#ffffff" stroke="${VON}" stroke-width="5"/>`
    + von(cx - R - 26, cy, cx + R + 26, cy, VON, 3) + von(cx, cy + R + 22, cx, cy - R - 22, VON, 3)
    + `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="6" fill="${INK}"/>`;
  const iv = (f1, f2, r = 1) => { const [a, b] = P(f1, r), [c, d] = P(f2, r); return `M${n1(a)} ${n1(b)}A${n1(r * R)} ${n1(r * R)} 0 ${f2 - f1 > 180 ? 1 : 0} 0 ${n1(c)} ${n1(d)}`; };
  return { P, kor, iv };
}

function egyutt(o) {
  const H = o.H || 420, GW = o.gw || 820, DX = 420, from = (o.from || 0) * RAD, to = (o.to || 360) * RAD, F = o.fv === 'cos' ? Math.cos : Math.sin, cosos = o.fv === 'cos';
  const L = o.gyok || [], fel = (v) => (v < 0);
  const oszt = o.oszt ? o.oszt.map(([v, s]) => [v * RAD, s]) : o.fok ? [[180, '180°'], [360, '360°']].map(([v, s]) => [v * RAD, s]) : [[PI, 'π'], [2 * PI, '2π']];
  const g = grafTest({ from: from - 0.12, to: to + 0.85, w: GW, h: H, dx: DX, oszt, ynev: 'y',
    gorbek: [{ k: 'f', f: F, szin: cosos ? 'kek' : 'lila', from, to, nev: o.nev === false ? '' : `${o.fv} x`, nevX: o.nevX != null ? o.nevX * RAD : cosos ? from + 0.25 : PI / 2 + 0.45 }],
    szint: o.a == null ? [] : [{ k: 'a', y: o.a, nev: `y = ${o.aNev}`, alul: o.a < 0, ...(o.aX != null ? { nevX: o.aX * RAD } : {}) }],
    resz: (o.iv || []).filter((v) => !v[4]).map((v) => ({ k: 'ivg', f: F, x1: v[0] * RAD, x2: v[1] * RAD })),
    koz: (o.iv || []).filter((v) => !v[4]).map((v) => ({ k: 'ivg', x1: v[0] * RAD, x2: v[1] * RAD, z1: v[2], z2: v[3] })),
    gyok: L.map(([f, nev, kor, gdx], i) => ({ k: `g${i + 1}`, dx: gdx, x: f * RAD, y: F(f * RAD), nev, fent: fel(o.a) })) });
  const cy = g.py(0), R = g.py(0) - g.py(1), cx = 205, K = korTest(cx, cy, R);
  let b = A.resz('kor', K.kor);
  (o.kiv || (o.iv || [])).forEach((v) => { b += A.resz('iv', A.huz(K.iv(v[0], v[1]), TON.green, 13, 'opacity="0.75"'), true); });
  if (o.a != null) {
    if (cosos) { const m = Math.sqrt(Math.max(0, 1 - o.a * o.a)) * R + 12, x = cx + o.a * R;
      b += A.resz('a', von(x, cy - m, x, cy + m, TON.amber, 5) + A.tx(n1(x + (o.a < 0 || o.a > 0.8 ? -10 : 10)), n1(cy - 24), o.aNev, 30, { a: o.a < 0 || o.a > 0.8 ? 'end' : 'start', c: TON.amber, halo: true }), true);
    } else b += A.resz('a', von(cx - R - 26, cy - o.a * R, DX + 20, cy - o.a * R, TON.amber, 5), true);
  }
  const lat = {};
  L.forEach(([f, nev, kf], i) => { const q = kf != null ? kf : f; if (kf === null || lat[((q % 360) + 360) % 360]) return; lat[((q % 360) + 360) % 360] = 1; const [x, y] = K.P(q), [lx, ly] = K.P(q, 1 + 36 / R), r = 0.24 + 0.12 * (i % 2);
    b += A.resz(`p${i + 1}`, von(cx, cy, x, y, TON.red, 5) + `<path d="${K.iv(Math.min(0, q), Math.max(0, q), r)}" fill="none" stroke="${TON.red}" stroke-width="4"/>` + pt(x, y, TON.red, 10)
      + A.tx(n1(lx + (Math.cos(q * RAD) > 0.2 ? 8 : Math.cos(q * RAD) < -0.2 ? -8 : 0)), n1(ly), o.korNev ? o.korNev[i] : nev, 32, { c: TON.red, halo: true }), true); });
  return A.svg(DX + GW, H, b + g.body, o.sz || DX + GW);
}

// ---- A szinuszgörbe letekerése ----
function tekeres(o = {}) {
  const H = 420, DX = 420, GW = 900;
  const g = grafTest({ from: -0.12, to: 2 * PI + 0.45, w: GW, h: H, dx: DX, gorbek: [{ k: 'f', f: Math.sin, szin: 'lila', to: 2 * PI, nev: 'sin x', nevX: PI / 2 + 0.55 }] });
  const cy = g.py(0), R = g.py(0) - g.py(1), cx = 205, K = korTest(cx, cy, R);
  let b = A.resz('kor', K.kor);
  for (let i = 0; i <= 12; i++) { const f = 30 * i, [x, y] = K.P(f), gx = g.px(f * RAD), c = i % 3 === 0 ? TON.red : TON.blue;
    b += A.resz(`t${i}`, von(cx, cy, x, y, '#9db8ff', 3) + von(x, y, gx, y, '#b9c4e0', 2, '7 8') + von(gx, cy, gx, y, TON.red, 4) + pt(x, y, c, 9) + pt(gx, y, c, 9), true); }
  return A.svg(DX + GW, H, b + g.body, o.sz || DX + GW);
}

// ---- Óriáskerék ----
function kerek(o = {}) {
  const H = 420, DX = 450, GW = 830, h = (t) => 30 - 30 * Math.cos(PI * t / 5);
  const g = grafTest({ from: -0.2, to: 11, lo: 0, hi: 68, lepesY: 15, w: GW, h: H, dx: DX, xnev: ' ', ynev: ' ', oszt: [[5, '5'], [10, '10']],
    gorbek: [{ k: 'f', f: h, szin: 'lila', from: 0, to: 10 }], szint: [{ k: 'v', y: 45, nev: '45 m' }],
    resz: [{ k: 'ivg', f: h, x1: 10 / 3, x2: 20 / 3 }], koz: [{ k: 'ivg', x1: 10 / 3, x2: 20 / 3 }],
    gyok: [{ k: 'g1', x: 10 / 3, y: 45, nev: '10/3' }, { k: 'g2', x: 20 / 3, y: 45, nev: '20/3' }] });
  const cy = g.py(30), R = g.py(0) - g.py(30), cx = 215, K = korTest(cx, cy, R);
  let kor = von(30, g.y0, 400, g.y0, '#7a9a4a', 8) + von(cx, cy, cx - 70, g.y0, VON, 7) + von(cx, cy, cx + 70, g.y0, VON, 7);
  for (let i = 0; i < 8; i++) kor += von(cx, cy, ...K.P(45 * i), '#b9c4e0', 4);
  kor += `<circle cx="${cx}" cy="${n1(cy)}" r="${n1(R)}" fill="none" stroke="${VON}" stroke-width="6"/>` + `<circle cx="${cx}" cy="${n1(cy)}" r="10" fill="${INK}"/>`;
  for (let i = 0; i < 8; i++) { const [x, y] = K.P(45 * i); kor += `<circle cx="${n1(x)}" cy="${n1(y)}" r="13" fill="${[A.C.sarga, A.C.kek, A.C.zold, A.C.piros][i % 4]}" stroke="${VON}" stroke-width="4"/>`; }
  const b = A.resz('kor', kor)
    + A.resz('v', von(20, g.py(45), DX + 40, g.py(45), TON.amber, 5), true)
    + A.resz('iv', A.huz(K.iv(30, 150), TON.green, 14, 'opacity="0.8"'), true)
    + A.resz('p', von(cx, cy, ...K.P(30), TON.red, 6) + von(cx, cy, ...K.P(150), TON.red, 6) + `<path d="${K.iv(30, 150, 0.24)}" fill="none" stroke="${TON.red}" stroke-width="5"/>` + A.tx(cx, n1(cy - R * 0.36), '120°', 34, { c: TON.red, halo: true }), true)
    + A.resz('ax', A.tx(DX + 150, 14, 'magasság (m)', 30, { c: '#5a6478' }) + A.tx(DX + GW - 30, n1(g.y0 - 26), 'perc', 30, { a: 'end', c: '#5a6478' }));
  return A.svg(DX + GW, H, b + g.body, o.sz || DX + GW);
}

// ---- Tangens az egységkörön ----
function tgkor(f, nev, tnev, o = {}) {
  const W = 620, H = 500, cx = 250, cy = o.cy || 250, R = 150, K = korTest(cx, cy, R), t = Math.tan(f * RAD), X = cx + R;
  const [x1, y1] = K.P(f), [x2, y2] = K.P(f + 180), hossz = 1.62 * R, D = [Math.cos(f * RAD) * hossz, Math.sin(f * RAD) * hossz];
  const b = A.resz('kor', K.kor)
    + A.resz('e', A.huz(`M${X} ${cy + 235}V${cy - 235}`, TON.amber, 5) + A.tx(X + 16, cy + 215, 'x = 1', 32, { a: 'start', c: TON.amber }), true)
    + A.resz('s', A.huz(`M${n1(cx - D[0])} ${n1(cy + D[1])}L${n1(cx + D[0])} ${n1(cy - D[1])}`, TON.blue, 5), true)
    + A.resz('t', von(X, cy, X, cy - t * R, TON.green, 12) + pt(X, cy - t * R, TON.green, 11) + A.tx(X + 24, n1(cy - t * R / 2), tnev, 36, { a: 'start', c: TON.green, halo: true }), true)
    + [[x1, y1, nev[0], f], [x2, y2, nev[1], f + 180]].map(([x, y, s, q], i) => { const [lx, ly] = K.P(...(i ? [q + 14, 1.27] : [q - 20, 0.74])); return A.resz(`p${i + 1}`, von(cx, cy, x, y, TON.red, 5) + pt(x, y, TON.red, 11) + A.tx(n1(lx), n1(ly), s, 36, { c: TON.red, halo: true }), true); }).join('');
  return A.svg(W, H, b, o.sz || W);
}

module.exports = { PI, RAD, PIK, graf, egyutt, tekeres, kerek, tgkor };
