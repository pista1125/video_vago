// 11.1 Alapfogalmak, szögek, ponthalmazok – saját geometriai ábrák a négy videóhoz.
// Az engine-t nem módosítja: kész svg-t ad az `abra` elemhez (A.svg, A.resz, A.tx, A.huz).
//   const G = require('../abrak111');
//
// ---- Eszközkészlet (más altémák is használhatják): vaszon({ x: [x0, x1], y: [y0, y1], s: px/egység, sz: megjelenített szélesség })
//   A koordináták matematikai irányúak (y felfelé), az ábra arányai a megadott adatokból számolódnak.
//   V.sz(P, Q, o)       szakasz            o: { c: szín ('blue', 'red', 'amber', 'green', 'purple', 'ink', 'gray' vagy #hex), w, sz: szaggatott, huz: false }
//   V.egy(P, Q, o)      egyenes a két ponton át, a vászon széléig (o.ki: ennyi egységgel a vászon széle előtt áll meg)
//   V.fel(P, Q, o)      félegyenes P-ből Q felé
//   V.pont(P, nev, o)   pont és neve; o: { hol: fok (a felirat iránya, alap 90 = fölötte), t: távolság px, c, m: betűméret, r }
//   V.iv(V0, P, Q, o)   szögív a V0 csúcsnál a V0P száraktól a V0Q szárig (a kisebbik, ha o.homoru nincs megadva)
//                       o: { r: px, c: körvonal színe, f: kitöltés ('sarga', 'kek', …), n: felirat, nt: a felirat távolsága px, dupla }
//   V.derek(V0, P, Q, o) derékszög jele (negyedkörív és pont, a magyar jelölés)
//   V.kor(K, r, o)      kör (r egységben); V.korIv(K, r, a1, a2, o) körív fokban (körző-ív a szerkesztéshez)
//   V.vonas(P, Q, n, o) n darab kis vonás a szakasz közepén (egyenlő szakaszok jele)
//   V.t(P, szoveg, o)   felirat egy pontnál; o: { dx, dy (px), m, c, a: 'start' | 'end', halo: false }
//   V.lap(pontok, o)    kitöltött sokszög (o.f: kitöltés, o.op: átlátszóság, o.c: körvonal)
//   V.kesz([[kulcs, rejtett, svg], …])  az ábra; a rejtett részek a `cs(id, { mutat: [...] })` lépéssel jelennek meg
//
// ---- Kész ábrák (kulcsok a függvények fölötti megjegyzésben)
const A = require('../../../engine/abrak');

const { TON, C, INK, VON } = A;
const SZ = { ink: INK, gray: VON, szurke: '#8a94b0', ...TON };
const szin = (c) => SZ[c] || C[c] || c || INK;
const fill = (c) => C[c] || SZ[c] || c;
const RAD = Math.PI / 180;
const f1 = (v) => +v.toFixed(1);
const ir = (P, Q) => Math.atan2(Q[1] - P[1], Q[0] - P[0]) / RAD;     // a PQ irány szöge fokban
const pol = (P, fok, r) => [P[0] + r * Math.cos(fok * RAD), P[1] + r * Math.sin(fok * RAD)];
const tav = (P, Q) => Math.hypot(Q[0] - P[0], Q[1] - P[1]);
const DASH = 'stroke-dasharray="14 10"';
let CSV = 0;

function vaszon(o) {
  const [x0, x1] = o.x, [y0, y1] = o.y, s = o.s, pad = o.pad ?? 30;
  const W = Math.round((x1 - x0) * s + 2 * pad), H = Math.round((y1 - y0) * s + 2 * pad);
  const X = (p) => f1(pad + (p[0] - x0) * s), Y = (p) => f1(pad + (y1 - p[1]) * s), Q = (p) => `${X(p)} ${Y(p)}`;
  const vonal = (d, op = {}) => {
    const c = szin(op.c || 'ink'), w = op.w || 5;
    if (op.sz || op.huz === false) return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${op.sz ? DASH : ''}/>`;
    return A.huz(d, c, w);
  };
  // egyenes vágása a vászonra (Liang–Barsky), t a P + t(Q − P) paramétere
  const vag = (P, Q, ki = 0, tmin = -1e9) => {
    const dx = Q[0] - P[0], dy = Q[1] - P[1]; let a = tmin, b = 1e9;
    [[-dx, P[0] - (x0 + ki)], [dx, x1 - ki - P[0]], [-dy, P[1] - (y0 + ki)], [dy, y1 - ki - P[1]]].forEach(([p, q]) => {
      if (Math.abs(p) < 1e-12) { if (q < 0) { a = 1; b = 0; } return; }
      const r = q / p; if (p < 0) a = Math.max(a, r); else b = Math.min(b, r);
    });
    return [[P[0] + a * dx, P[1] + a * dy], [P[0] + b * dx, P[1] + b * dy]];
  };
  const V = {
    W, H, X, Y,
    sz: (P, R, op = {}) => vonal(`M${Q(P)}L${Q(R)}`, op),
    egy: (P, R, op = {}) => { const [a, b] = vag(P, R, op.ki ?? 0.15); return vonal(`M${Q(a)}L${Q(b)}`, op); },
    fel: (P, R, op = {}) => { const [, b] = vag(P, R, op.ki ?? 0.15, 0); return vonal(`M${Q(P)}L${Q(b)}`, op); },
    pont: (P, nev, op = {}) => {
      const hol = op.hol ?? 90, t = op.t ?? 32, c = szin(op.c || 'ink');
      return `<circle cx="${X(P)}" cy="${Y(P)}" r="${op.r || 8}" fill="${c}"/>`
        + (nev ? A.tx(f1(X(P) + t * Math.cos(hol * RAD)), f1(Y(P) - t * Math.sin(hol * RAD)), nev, op.m || 40, { c, halo: true }) : '');
    },
    iv: (P, R1, R2, op = {}) => {
      let a1 = ir(P, R1), a2 = ir(P, R2), d = ((a2 - a1) % 360 + 360) % 360;
      if (!op.homoru && d > 180) { [a1, a2] = [a2, a1]; d = 360 - d; }
      return V.ivSzog(P, a1, d, op);
    },
    ivSzog: (P, a1, d, op = {}) => {
      const r = op.r || 50, c = szin(op.c || 'amber'), cx = X(P), cy = Y(P);
      const pt = (fok, rr) => `${f1(cx + rr * Math.cos(fok * RAD))} ${f1(cy - rr * Math.sin(fok * RAD))}`;
      const lg = d > 180 ? 1 : 0;
      let s = `<path d="M${cx} ${cy}L${pt(a1, r)}A${r} ${r} 0 ${lg} 0 ${pt(a1 + d, r)}Z" fill="${fill(op.f || 'sarga')}" fill-opacity="${op.op ?? 0.75}" stroke="none"/>`
        + `<path d="M${pt(a1, r)}A${r} ${r} 0 ${lg} 0 ${pt(a1 + d, r)}" fill="none" stroke="${c}" stroke-width="${op.w || 4}"/>`;
      if (op.dupla) s += `<path d="M${pt(a1, r - 10)}A${r - 10} ${r - 10} 0 ${lg} 0 ${pt(a1 + d, r - 10)}" fill="none" stroke="${c}" stroke-width="${op.w || 4}"/>`;
      if (op.n) { const m = a1 + d / 2, nt = op.nt ?? r + 34; s += A.tx(f1(cx + nt * Math.cos(m * RAD)), f1(cy - nt * Math.sin(m * RAD)), op.n, op.m || 36, { c: szin(op.nc || op.c || 'amber'), halo: true }); }
      return s;
    },
    derek: (P, R1, R2, op = {}) => {
      let a1 = ir(P, R1), a2 = ir(P, R2), d = ((a2 - a1) % 360 + 360) % 360;
      if (d > 180) { [a1, a2] = [a2, a1]; d = 360 - d; }
      const r = op.r || 34, cx = X(P), cy = Y(P), c = szin(op.c || 'ink');
      const pt = (fok, rr) => `${f1(cx + rr * Math.cos(fok * RAD))} ${f1(cy - rr * Math.sin(fok * RAD))}`;
      const m = a1 + d / 2;
      return `<path d="M${pt(a1, r)}A${r} ${r} 0 0 0 ${pt(a1 + d, r)}" fill="none" stroke="${c}" stroke-width="4"/>`
        + `<circle cx="${f1(cx + r * 0.5 * Math.cos(m * RAD))}" cy="${f1(cy - r * 0.5 * Math.sin(m * RAD))}" r="5" fill="${c}"/>`;
    },
    kor: (K, r, op = {}) => {
      const R = f1(r * s), cx = X(K), cy = Y(K), k = op.kezd ?? 0;
      const p1 = `${f1(cx + R * Math.cos(k * RAD))} ${f1(cy - R * Math.sin(k * RAD))}`, p2 = `${f1(cx - R * Math.cos(k * RAD))} ${f1(cy + R * Math.sin(k * RAD))}`;
      const d = `M${p1}A${R} ${R} 0 1 0 ${p2}A${R} ${R} 0 1 0 ${p1}`;
      if (op.f) return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${fill(op.f)}" fill-opacity="${op.op ?? 0.5}" stroke="none"/>` + (op.c ? vonal(d, op) : '');
      return vonal(d, op);
    },
    korIv: (K, r, a1, a2, op = {}) => {
      const R = f1(r * s), cx = X(K), cy = Y(K), d = a2 - a1;
      const pt = (fok) => `${f1(cx + R * Math.cos(fok * RAD))} ${f1(cy - R * Math.sin(fok * RAD))}`;
      return vonal(`M${pt(a1)}A${R} ${R} 0 ${Math.abs(d) > 180 ? 1 : 0} ${d > 0 ? 0 : 1} ${pt(a2)}`, op);
    },
    vonas: (P, R, n = 1, op = {}) => {
      const M = [(P[0] + R[0]) / 2, (P[1] + R[1]) / 2], a = ir(P, R) * RAD, ux = Math.cos(a), uy = -Math.sin(a), L = op.l || 13, g = 9, c = szin(op.c || 'ink');
      let s2 = '';
      for (let i = 0; i < n; i++) {
        const o2 = (i - (n - 1) / 2) * g, cx = X(M) + o2 * ux, cy = Y(M) + o2 * uy;
        s2 += `<path d="M${f1(cx - L * uy)} ${f1(cy + L * ux)}L${f1(cx + L * uy)} ${f1(cy - L * ux)}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
      }
      return s2;
    },
    t: (P, szoveg, op = {}) => A.tx(f1(X(P) + (op.dx || 0)), f1(Y(P) + (op.dy || 0)), szoveg, op.m || 38, { c: szin(op.c || 'ink'), a: op.a, halo: op.halo !== false }),
    lap: (pts, op = {}) => `<path d="M${pts.map(Q).join('L')}Z" fill="${fill(op.f || 'kek')}" fill-opacity="${op.op ?? 0.55}" stroke="${op.c ? szin(op.c) : 'none'}" stroke-width="${op.w || 4}"/>`,
    kesz: (reszek, sz) => A.svg(W, H, reszek.map(([k, r, b]) => A.resz(k, Array.isArray(b) ? b.join('') : b, r)).join(''), sz || o.sz),
  };
  return V;
}

// ======================================================================== TANANYAG (közép)

// alapok(): egyenes, félegyenes, szakasz; két egyenes helyzete. Kulcsok: egy, fel, sz (bal oldal), m1 (metsző), m2 (merőleges), m3 (párhuzamos)
function alapok(o = {}) {
  const V = vaszon({ x: [0, 21], y: [-0.4, 6.4], s: 60, sz: o.sz || 1500 });
  const egy = [V.sz([0.4, 5.2], [9.6, 5.2], { c: 'blue' }), V.pont([3, 5.2], 'A', { hol: 90 }), V.pont([7, 5.2], 'B', { hol: 90 }), V.t([9.8, 5.2], 'e', { a: 'start', c: 'blue', m: 42 }), V.t([5, 4.45], 'egyenes: két irányban végtelen', { m: 30, c: 'gray' })];
  const fel = [V.sz([1.2, 3.1], [9.6, 3.1], { c: 'purple' }), V.pont([1.2, 3.1], 'O', { hol: 135 }), V.t([5.4, 2.35], 'félegyenes: kezdőpontja van', { m: 30, c: 'gray' })];
  const sz = [V.sz([1.5, 1], [7.5, 1], { c: 'green', w: 7 }), V.pont([1.5, 1], 'A', { hol: 90 }), V.pont([7.5, 1], 'B', { hol: 90 }), V.t([4.5, 0.25], 'szakasz: két végpontja van', { m: 30, c: 'gray' })];
  const m1 = [V.sz([11, 1.2], [14.2, 5.4], { c: 'blue' }), V.sz([11, 4.8], [14.4, 1.6], { c: 'red' }), V.pont([12.6, 3.3], 'M', { hol: 0, t: 30 }), V.t([12.6, 0.4], 'metsző', { m: 34 })];
  const m2 = [V.sz([15, 3.2], [17.8, 3.2], { c: 'blue' }), V.sz([16.4, 1.4], [16.4, 5.3], { c: 'red' }), V.derek([16.4, 3.2], [17, 3.2], [16.4, 4]), V.t([16.4, 0.4], 'merőleges', { m: 34 })];
  const m3 = [V.sz([18.4, 4.6], [20.8, 3.6], { c: 'blue' }), V.sz([18.4, 2.8], [20.8, 1.8], { c: 'red' }), V.t([19.6, 0.4], 'párhuzamos', { m: 34 })];
  return V.kesz([['egy', true, egy], ['fel', true, fel], ['sz', true, sz], ['m1', true, m1], ['m2', true, m2], ['m3', true, m3]]);
}

// szogfajtak(): öt szög egymás mellett. Kulcsok: s0 (hegyes), s1 (derék), s2 (tompa), s3 (egyenes), s4 (homorú)
function szogfajtak(o = {}) {
  const V = vaszon({ x: [0, 20], y: [-0.2, 4.4], s: 60, sz: o.sz || 1500 });
  const panel = (k, Vx, a2, len1, len2, nev, fok, homoru) => {
    const P = [4 * k + Vx[0], Vx[1]], R1 = [P[0] + len1, P[1]], R2 = pol(P, a2, len2);
    return [V.sz(P, R1, { c: 'blue' }), V.sz(P, R2, { c: 'blue' }),
      a2 === 90 ? V.derek(P, R1, R2, { r: 44 }) : V.ivSzog(P, 0, a2, { r: a2 > 180 ? 44 : 56, n: fok, nt: a2 > 180 ? 84 : a2 === 180 ? 90 : 100, homoru }),
      V.pont(P, ''), V.t([4 * k + 2, 0.25], nev, { m: 34 })];
  };
  return V.kesz([
    ['s0', true, panel(0, [0.6, 1.3], 50, 3, 3, 'hegyesszög', '50°')],
    ['s1', true, [...panel(1, [0.9, 1.3], 90, 2.7, 2.7, 'derékszög', ''), V.t([4 * 1 + 1.9, 2.25], '90°', { m: 34, c: 'amber' })]],
    ['s2', true, panel(2, [2.4, 1.3], 130, 1.5, 2.8, 'tompaszög', '130°')],
    ['s3', true, panel(3, [2, 1.3], 180, 1.8, 1.8, 'egyenesszög', '180°')],
    ['s4', true, panel(4, [2, 2.6], 240, 1.7, 1.7, 'homorúszög', '240°', true)],
  ]);
}

// metszo({ alfa, n: [n1, n2, n3, n4] }): két metsző egyenes négy szöge. Kulcsok: alap (látszik), a1, b1, a2, b2 (a szögek az óramutatóval ellentétesen, a1 a jobb felső)
function metszo(o = {}) {
  const al = o.alfa || 50, n = o.n || ['α', 'β', 'α′', 'β′'];
  const V = vaszon({ x: [-4.2, 4.2], y: [-2.9, 2.9], s: 70, sz: o.sz || 600 });
  const O = [0, 0], E = [4, 0], F = pol(O, al, 4);
  const alap = [V.egy(O, E, { c: 'blue', huz: false }), V.egy(O, F, { c: 'red', huz: false }), V.pont(O, ''), V.t([4.05, 0.28], 'e', { c: 'blue', a: 'end' }), V.t(pol(O, al, 3.6), 'f', { c: 'red', dx: 26 })];
  const sz = [0, al, 180, 180 + al, 360];
  const tone = ['sarga', 'kek', 'sarga', 'kek'], cc = ['amber', 'blue', 'amber', 'blue'];
  return V.kesz([['alap', false, alap], ...['a1', 'b1', 'a2', 'b2'].map((k, i) => [k, true, V.ivSzog(O, sz[i], sz[i + 1] - sz[i], { r: i % 2 ? 46 : 62, f: tone[i], c: cc[i], n: n[i], nt: i % 2 ? 90 : 108 })])]);
}

// ora(ora, perc, o): óralap két mutatóval (o.n: a szög felirata, o.nszog, o.nr: a felirat helye, ha a szög keskeny). Kulcsok: lap (látszik), nagy, kis, kis0 (a kismutató egész órakor, szaggatott), iv (a két mutató szöge, o.n felirattal), iv2 (a nagymutató útja 12-től, o.n2)
function ora(h, m, o = {}) {
  const W = 520, c = W / 2, R = 215, sz = o.sz || 460;
  const xy = (fok, r) => [f1(c + r * Math.sin(fok * RAD)), f1(c - r * Math.cos(fok * RAD))];   // 12 óra = 0°, az óramutató járása szerint
  let lap = `<circle cx="${c}" cy="${c}" r="${R}" fill="#ffffff" stroke="${INK}" stroke-width="8"/>`;
  for (let i = 0; i < 60; i++) { const [a, b] = xy(i * 6, R - 6), [p, q] = xy(i * 6, R - (i % 5 ? 18 : 32)); lap += `<path d="M${a} ${b}L${p} ${q}" stroke="${INK}" stroke-width="${i % 5 ? 3 : 7}"/>`; }
  for (let i = 1; i <= 12; i++) { const [a, b] = xy(i * 30, R - 62); lap += A.tx(a, b, i, 40); }
  lap += `<circle cx="${c}" cy="${c}" r="11" fill="${INK}"/>`;
  const kisF = (h % 12) * 30 + m * 0.5, nagyF = m * 6;
  const mut = (fok, L, w, col, d) => { const [a, b] = xy(fok, L); return `<path d="M${c} ${c}L${a} ${b}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${d ? DASH : ''}/>`; };
  const ivD = (a1, a2, r) => { const [p, q] = xy(a1, r), [u, v] = xy(a2, r); return `M${c} ${c}L${p} ${q}A${r} ${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${a2 > a1 ? 1 : 0} ${u} ${v}Z`; };
  const lo = Math.min(kisF, nagyF), hi = Math.max(kisF, nagyF);
  const ivr = o.ivr || 120, [lx, ly] = xy(o.nszog ?? (lo + hi) / 2, o.nr || 95);
  const iv = `<path d="${ivD(lo, hi, ivr)}" fill="${C.sarga}" fill-opacity="0.85" stroke="${TON.amber}" stroke-width="4"/>` + (o.n ? A.tx(lx, ly, o.n, 40, { c: TON.red, halo: true }) : '');
  const [mx, my] = xy(nagyF / 2, 80);
  const iv2 = `<path d="${ivD(0, nagyF, 64)}" fill="${C.kek}" fill-opacity="0.6" stroke="${TON.blue}" stroke-width="4"/>` + (o.n2 ? A.tx(mx, my, o.n2, 34, { c: TON.blue, halo: true }) : '');
  return A.svg(W, W, A.resz('lap', lap) + A.resz('iv2', iv2, true) + A.resz('iv', iv, true) + A.resz('kis0', mut((h % 12) * 30, 120, 6, VON, true), true)
    + A.resz('nagy', mut(nagyF, 185, 9, TON.blue), true) + A.resz('kis', mut(kisF, 125, 13, TON.red), true) + `<circle cx="${c}" cy="${c}" r="11" fill="${INK}"/>`, sz);
}

// szelo({ fok, n: { e1: '64°', … }, nt }): e ∥ f és az m szelő. Kulcsok: alap (látszik), e1–e4, f1–f4 (1 = jobb felső, 2 = bal felső, 3 = bal alsó, 4 = jobb alsó), F, Z, C (a betűalakok)
function szelo(o = {}) {
  const fi = o.fok || 64, n = o.n || {};
  const V = vaszon({ x: [-5, 5], y: [-3.6, 3.6], s: 66, sz: o.sz || 640 });
  const Xe = [0.9, 1.8], Xf = [0.9 - 3.6 / Math.tan(fi * RAD), -1.8];
  const alap = [V.egy([0, 1.8], [1, 1.8], { c: 'blue', huz: false }), V.egy([0, -1.8], [1, -1.8], { c: 'blue', huz: false }), V.egy(Xf, Xe, { c: 'red', huz: false }),
    V.t([-4.85, 2.15], 'e', { c: 'blue', a: 'start' }), V.t([-4.85, -1.45], 'f', { c: 'blue', a: 'start' }), V.t(pol(Xe, fi, 1.55), 'm', { c: 'red', dx: 30 }),
    V.pont(Xe, ''), V.pont(Xf, ''), V.t([4.3, 0], 'e ∥ f', { c: 'blue', m: 34 })];
  const sz = [0, fi, 180, 180 + fi, 360], T = ['sarga', 'kek', 'sarga', 'kek'], CC = ['amber', 'blue', 'amber', 'blue'];
  const ivek = [];
  [['e', Xe], ['f', Xf]].forEach(([p, X]) => [1, 2, 3, 4].forEach((i) => {
    const k = p + i; ivek.push([k, true, V.ivSzog(X, sz[i - 1], sz[i] - sz[i - 1], { r: i % 2 ? 54 : 42, f: T[i - 1], c: CC[i - 1], n: n[k], nt: o.nt || (i % 2 ? 92 : 80), m: 32 })]);
  }));
  const hl = (pts) => `<path d="M${pts.map((p) => `${V.X(p)} ${V.Y(p)}`).join('L')}" fill="none" stroke="${TON.purple}" stroke-width="16" stroke-opacity="0.45" stroke-linecap="round" stroke-linejoin="round"/>`;
  const fel = pol(Xe, fi, 1.3);
  return V.kesz([['alap', false, alap], ...ivek,
    ['F', true, hl([[Xf[0] + 2.6, -1.8], Xf, fel]) + hl([Xe, [Xe[0] + 2.6, 1.8]]) + V.t([4.2, 3.1], 'F', { c: 'purple', m: 52 })],
    ['Z', true, hl([[Xe[0] - 2.6, 1.8], Xe, Xf, [Xf[0] + 2.6, -1.8]]) + V.t([4.2, 3.1], 'Z', { c: 'purple', m: 52 })],
    ['C', true, hl([[Xe[0] + 2.4, 1.8], Xe, Xf, [Xf[0] + 2.4, -1.8]]) + V.t([4.2, 3.1], 'C', { c: 'purple', m: 52 })]]);
}

// tavolsag(): pont és egyenes távolsága (bal), két párhuzamos egyenes és egy pont (jobb, a 12 cm-es példa 1 cm = 0,5 egység)
//   Kulcsok: e (e és P), PT (merőleges, derékszög), Q (egy másik pont, PQ hosszabb), par (e ∥ f, 12 cm), p1 (P₁ a sávban: 4 és 8), p2 (P₂ kívül: 4 és 16)
function tavolsag(o = {}) {
  const V = vaszon({ x: [-0.4, 19], y: [-3.4, 6.8], s: 50, sz: o.sz || 900 });
  const P = [3, 4], T = [3, 0], Q = [6.6, 0];
  const e = [V.sz([-0.2, 0], [8, 0], { c: 'blue', huz: false }), V.t([8, 0.45], 'e', { c: 'blue', a: 'end' }), V.pont(P, 'P', { hol: 90 })];
  const PT = [V.sz(P, T, { c: 'amber', w: 7 }), V.derek(T, [4, 0], P), V.pont(T, 'T', { hol: 225 }), V.t([3, 2], 'd', { c: 'amber', dx: -30, m: 44 })];
  const Qr = [V.sz(P, Q, { c: 'red', sz: true }), V.pont(Q, 'Q', { hol: 270 }), V.t([5.4, 2.6], 'PQ > PT', { c: 'red', a: 'start', m: 34 })];
  const ex = (x) => [x + 10.5, 0], fx = (x) => [x + 10.5, 6];
  const par = [V.sz(ex(-0.3), ex(8.2), { c: 'blue', huz: false }), V.sz(fx(-0.3), fx(8.2), { c: 'blue', huz: false }), V.t(ex(8.2), 'e', { c: 'blue', dy: -24, a: 'end' }), V.t(fx(8.2), 'f', { c: 'blue', dy: -24, a: 'end' }),
    V.sz(ex(0.5), fx(0.5), { c: 'gray', sz: true }), V.t([11, 3], '12 cm', { a: 'start', dx: 8, m: 32, c: 'gray' })];
  const P1 = [14, 2], P2 = [17, -2];
  const p1 = [V.sz(P1, [14, 0], { c: 'amber', w: 6, huz: false }), V.sz(P1, [14, 6], { c: 'green', w: 6, huz: false }), V.pont(P1, 'P₁', { hol: 180, t: 36 }), V.t([14, 1], '4', { dx: 22, a: 'start', c: 'amber', m: 32 }), V.t([14, 4], '8', { dx: 22, a: 'start', c: 'green', m: 34 })];
  const p2 = [V.sz(P2, [17, 0], { c: 'amber', w: 6, huz: false }), V.sz([17, 0], [17, 6], { c: 'red', w: 6, sz: true }), V.pont(P2, 'P₂', { hol: 180, t: 36 }), V.t([17, -1], '4', { dx: 22, a: 'start', c: 'amber', m: 32 }), V.t([17, 3], '16', { dx: 22, a: 'start', c: 'red', m: 34 })];
  return V.kesz([['e', false, e], ['PT', true, PT], ['Q', true, Qr], ['par', true, par], ['p1', true, p1], ['p2', true, p2]]);
}

// korPar(): kör és körlap (bal), párhuzamos egyenespár és sáv (jobb). Kulcsok: O, kor, r, lap, e, p1, p2, d, sav
function korPar(o = {}) {
  const V = vaszon({ x: [-0.3, 13.6], y: [-0.6, 6.6], s: 58, sz: o.sz || 720 });
  const O = [2.6, 3], R = 2.4;
  const e = (y) => [V.sz([6.2, y], [13.4, y], { c: y === 3 ? 'blue' : 'purple', w: y === 3 ? 5 : 6, huz: y !== 3 })];
  return V.kesz([
    ['lap', true, V.kor(O, R, { f: 'sarga', op: 0.6 })],
    ['O', false, V.pont(O, 'O', { hol: 210 })],
    ['kor', true, V.kor(O, R, { c: 'purple', w: 6 })],
    ['r', true, [V.sz(O, pol(O, 35, R), { c: 'amber', w: 5, huz: false }), V.t(pol(O, 35, R / 2), 'r', { dy: -24, c: 'amber', m: 42 })]],
    ['sav', true, V.lap([[6.2, 1.2], [13.4, 1.2], [13.4, 4.8], [6.2, 4.8]], { f: 'sarga', op: 0.6 })],
    ['e', false, [...e(3), V.t([13.4, 3], 'e', { dy: -26, a: 'end', c: 'blue' })]],
    ['p1', true, [...e(4.8), V.t([13.4, 4.8], 'p₁', { dy: -28, a: 'end', c: 'purple' })]],
    ['p2', true, [...e(1.2), V.t([13.4, 1.2], 'p₂', { dy: -28, a: 'end', c: 'purple' })]],
    ['d', true, [V.sz([7.3, 3], [7.3, 4.8], { c: 'amber', w: 5, huz: false }), V.sz([7.3, 3], [7.3, 1.2], { c: 'amber', w: 5, huz: false }), V.t([7.3, 3.9], 'd', { dx: 26, c: 'amber' }), V.t([7.3, 2.1], 'd', { dx: 26, c: 'amber' })]],
  ]);
}

// felezo(o): az AB szakasz felezőmerőlegesének szerkesztése, AB = 12, a P pont 8-ra van AB-től (PA = PB = 10).
//   Kulcsok: AB (látszik), iv (a két körző-ív), f (az egyenes), F (felezőpont, derékszög, vonások), P (P, PA, PB, dupla vonások), adat (6, 6, 10, 10), PF (a keresett 8)
function felezo(o = {}) {
  const V = vaszon({ x: [-7.6, 7.6], y: [-6.4, 9.6], s: 32, sz: o.sz || 520 });
  const Ap = [-6, 0], Bp = [6, 0], F = [0, 0], P = [0, 8], r = 8, h = Math.sqrt(r * r - 36);
  const fa = Math.atan2(h, 6) / RAD;
  return V.kesz([
    ['AB', false, [V.sz(Ap, Bp, { c: 'ink', huz: false }), V.pont(Ap, 'A', { hol: 200 }), V.pont(Bp, 'B', { hol: -20 })]],
    ['iv', true, [V.korIv(Ap, r, fa - 16, fa + 12, { c: 'gray', w: 3 }), V.korIv(Ap, r, -fa + 16, -fa - 12, { c: 'gray', w: 3, huz: false }),
      V.korIv(Bp, r, 180 - fa + 16, 180 - fa - 12, { c: 'gray', w: 3, huz: false }), V.korIv(Bp, r, 180 + fa - 16, 180 + fa + 12, { c: 'gray', w: 3, huz: false }),
      V.pont([0, h], '', { r: 6, c: 'gray' }), V.pont([0, -h], '', { r: 6, c: 'gray' })]],
    ['f', true, [V.egy([0, -6], [0, 9], { c: 'purple', w: 6 }), V.t([0, -5.6], 'f', { dx: 24, a: 'start', c: 'purple', m: 42 })]],
    ['F', true, [V.pont(F, 'F', { hol: 225, t: 34 }), V.derek(F, Bp, [0, 2]), V.vonas(Ap, F, 1), V.vonas(F, Bp, 1)]],
    ['P', true, [V.sz(P, Ap, { c: 'blue', w: 5 }), V.sz(P, Bp, { c: 'blue', w: 5, huz: false }), V.pont(P, 'P', { hol: 0, t: 32 }), V.vonas(P, Ap, 2, { c: 'blue' }), V.vonas(P, Bp, 2, { c: 'blue' })]],
    ['adat', true, [V.t([-3, 0], '6', { dy: 30 }), V.t([3, 0], '6', { dy: 30 }), V.t([-3, 4], '10', { dx: -30, dy: -12, c: 'blue' }), V.t([3, 4], '10', { dx: 30, dy: -12, c: 'blue' })]],
    ['PF', true, [V.sz(P, F, { c: 'amber', w: 9 }), V.t([0, 5.4], '8', { dx: 30, c: 'red', m: 44 })]],
  ]);
}

// szogfelezo(o): a 68°-os szög felezőjének szerkesztése; a P pont a felezőn, PT₁ = PT₂ (4,5 cm).
//   Kulcsok: szog (látszik), iv1 (körző-ív O-ból), iv2 (a két ív X-ből és Y-ból), f (a felező), fel (a két 34°), P (P, merőlegesek, derékszögek, vonások), opt (az OPT₁ szög)
function szogfelezo(o = {}) {
  const al = o.alfa || 68, h = al / 2;
  const V = vaszon({ x: [-0.6, 9.4], y: [-1.2, 8.8], s: 55, sz: o.sz || 560 });
  const O = [0, 0], A1 = [9, 0], B1 = pol(O, al, 9), X = [3, 0], Y = pol(O, al, 3), Z = [X[0] + Y[0], X[1] + Y[1]];
  const P = pol(O, h, 7.3), T1 = [P[0], 0], T2 = pol(O, al, 7.3 * Math.cos(h * RAD));
  const za = ir(X, Z), zb = ir(Y, Z);
  return V.kesz([
    ['szog', false, [V.fel(O, A1, { c: 'ink', huz: false }), V.fel(O, B1, { c: 'ink', huz: false }), V.pont(O, 'O', { hol: 225 }), V.t([8.6, 0], 'A', { dy: 30 }), V.t(pol(O, al, 8.3), 'B', { dx: -30 }),
      V.ivSzog(O, 0, al, { r: 34, f: 'szurke', c: 'gray', n: '' }), V.t(pol(O, al * 0.77, 4), al + '°', { m: 34 })]],
    ['iv1', true, [V.korIv(O, 3, -8, al + 8, { c: 'gray', w: 3 }), V.pont(X, '', { r: 6, c: 'gray' }), V.pont(Y, '', { r: 6, c: 'gray' })]],
    ['iv2', true, [V.korIv(X, 3, za - 14, za + 14, { c: 'gray', w: 3 }), V.korIv(Y, 3, zb + 14, zb - 14, { c: 'gray', w: 3, huz: false }), V.pont(Z, '', { r: 6, c: 'gray' })]],
    ['f', true, [V.fel(O, Z, { c: 'purple', w: 6 }), V.t(pol(O, h, 9.6), 'f', { c: 'purple', m: 42, dy: 10 })]],
    ['fel', true, [V.ivSzog(O, 0, h, { r: 70, f: 'sarga', n: h + '°', nt: 118, m: 32 }), V.ivSzog(O, h, h, { r: 58, f: 'kek', c: 'blue', n: h + '°', nt: 104, m: 32 })]],
    ['P', true, [V.sz(P, T1, { c: 'green', w: 6 }), V.sz(P, T2, { c: 'green', w: 6, huz: false }), V.derek(T1, A1, P), V.derek(T2, P, B1), V.pont(P, 'P', { hol: 20 }),
      V.pont(T1, 'T₁', { hol: 270, t: 34 }), V.pont(T2, 'T₂', { hol: 160, t: 38 }), V.vonas(P, T1, 1, { c: 'green' }), V.vonas(P, T2, 1, { c: 'green' })]],
    ['opt', true, V.iv(P, O, T1, { r: 46, f: 'piros', c: 'red', n: '?', nt: 80 })],
  ]);
}

// oszlop(): az e út, rajta az O oszlop; O-tól 5, e-től 3 távolságra lévő pontok. Kulcsok: e (látszik), kor, par, P (a 4 pont), vet (a vetület 4-re)
function oszlop(o = {}) {
  const V = vaszon({ x: [-7.4, 7.4], y: [-5.8, 5.8], s: 40, sz: o.sz || 560 });
  const O = [0, 0], Ps = [[4, 3], [-4, 3], [-4, -3], [4, -3]];
  return V.kesz([
    ['e', false, [V.egy([0, 0], [1, 0], { c: 'ink', huz: false, w: 7 }), V.t([7.3, 0], 'e (út)', { dy: 28, a: 'end', m: 30 }), V.pont(O, 'O', { hol: 240, t: 34 })]],
    ['kor', true, [V.kor(O, 5, { c: 'purple', w: 5, kezd: 90 }), V.sz(O, pol(O, 125, 5), { c: 'purple', w: 4, huz: false }), V.t(pol(O, 125, 2.6), '5', { dx: -22, c: 'purple' })]],
    ['par', true, [V.egy([0, 3], [1, 3], { c: 'blue', sz: true }), V.egy([0, -3], [1, -3], { c: 'blue', sz: true }), V.t([-6.4, 1.5], '3', { c: 'blue' }), V.t([-6.4, -1.5], '3', { c: 'blue' }),
      V.sz([-6.9, 0], [-6.9, 3], { c: 'blue', w: 3, huz: false }), V.sz([-6.9, 0], [-6.9, -3], { c: 'blue', w: 3, huz: false })]],
    ['P', true, Ps.map((p, i) => V.pont(p, `P${'₁₂₃₄'[i]}`, { c: 'red', r: 10, hol: [45, 135, 225, 315][i], t: 36 })).join('')],
    ['vet', true, [V.sz([4, 3], [4, 0], { c: 'amber', sz: true }), V.derek([4, 0], [4, 3], [5, 0]), V.sz(O, [4, 0], { c: 'amber', w: 9, huz: false }), V.t([2, 0], '4', { dy: 30, c: 'red', m: 42 })]],
  ]);
}

// ======================================================================== FELADATMEGOLDÁS (közép)

// cikk(): e ∥ f, köztük a P pont; 35° az e-nél, 50° az f-nél. Kulcsok: alap (látszik), cel (? a P-nél), g (segédegyenes), r1, r2 (a két rész), ered (85°)
function cikk(o = {}) {
  const V = vaszon({ x: [-5.4, 6], y: [-3.9, 3.9], s: 56, sz: o.sz || 620 });
  const P = [2.2, 0], Ap = [2.2 - 3 / Math.tan(35 * RAD), 3], Bp = [2.2 - 3 / Math.tan(50 * RAD), -3];
  return V.kesz([
    ['alap', false, [V.egy([0, 3], [1, 3], { c: 'blue', huz: false }), V.egy([0, -3], [1, -3], { c: 'blue', huz: false }), V.t([5.8, 3], 'e', { dy: -26, a: 'end', c: 'blue' }), V.t([5.8, -3], 'f', { dy: -26, a: 'end', c: 'blue' }),
      V.sz(Ap, P, { c: 'ink', huz: false }), V.sz(Bp, P, { c: 'ink', huz: false }), V.pont(Ap, 'A', { hol: 120 }), V.pont(Bp, 'B', { hol: 240 }), V.pont(P, 'P', { hol: 0 }),
      V.iv(Ap, [Ap[0] + 2, 3], P, { r: 62, n: '35°', nt: 104, m: 34 }), V.iv(Bp, [Bp[0] + 2, -3], P, { r: 52, f: 'kek', c: 'blue', n: '50°', nt: 94, m: 34 })]],
    ['cel', true, V.iv(P, Ap, Bp, { r: 40, f: 'piros', c: 'red', n: '?', nt: 74 })],
    ['g', true, [V.egy([0, 0], [1, 0], { c: 'gray', sz: true }), V.t([-5.2, 0], 'g ∥ e', { dy: -26, a: 'start', c: 'gray', m: 32 })]],
    ['r1', true, V.iv(P, Ap, [0, 0], { r: 66, n: '35°', nt: 108, m: 32 })],
    ['r2', true, V.iv(P, [0, 0], Bp, { r: 56, f: 'kek', c: 'blue', n: '50°', nt: 98, m: 32 })],
    ['ered', true, V.t([-2.2, -1.5], '35° + 50° = 85°', { c: 'red', m: 36 })],
  ]);
}

// haromPar(): e ∥ f, A és B az e-n, C az f-en; 52° és 67°. Kulcsok: alap (látszik), v1, v2 (a váltószögek C-nél), g (a C-nél lévő szög), kulso (a külső szög)
function haromPar(o = {}) {
  const V = vaszon({ x: [-1.6, 8.4], y: [-1.1, 6.6], s: 62, sz: o.sz || 620 });
  const h = 5, Ap = [0, 0], Cp = [h / Math.tan(52 * RAD), h], Bp = [Cp[0] + h / Math.tan(67 * RAD), 0];
  return V.kesz([
    ['alap', false, [V.egy([0, 0], [1, 0], { c: 'blue', huz: false }), V.egy([0, h], [1, h], { c: 'blue', huz: false }), V.t([8.3, 0], 'e', { dy: -26, a: 'end', c: 'blue' }), V.t([8.3, h], 'f', { dy: -26, a: 'end', c: 'blue' }),
      V.lap([Ap, Bp, Cp], { f: 'kek', op: 0.18 }), V.sz(Ap, Cp, { huz: false }), V.sz(Bp, Cp, { huz: false }), V.sz(Ap, Bp, { huz: false }),
      V.pont(Ap, 'A', { hol: 225 }), V.pont(Bp, 'B', { hol: 315 }), V.pont(Cp, 'C', { hol: 90 }),
      V.iv(Ap, Bp, Cp, { r: 64, n: '52°', nt: 104, m: 34 }), V.iv(Bp, Cp, Ap, { r: 56, f: 'kek', c: 'blue', n: '67°', nt: 96, m: 34 })]],
    ['v1', true, V.iv(Cp, [Cp[0] - 2, h], Ap, { r: 64, n: '52°', nt: 104, m: 32 })],
    ['v2', true, V.iv(Cp, Bp, [Cp[0] + 2, h], { r: 56, f: 'kek', c: 'blue', n: '67°', nt: 96, m: 32 })],
    ['g', true, V.iv(Cp, Ap, Bp, { r: 44, f: 'piros', c: 'red', n: '61°', nt: 84, m: 32, nc: 'red' })],
    ['kulso', true, [V.fel(Cp, pol(Cp, 52, 1), { c: 'gray', sz: true }), V.iv(Cp, Bp, pol(Cp, 52, 1), { r: 30, f: 'lila', c: 'purple', n: '119°', nt: 130, m: 32 })]],
  ]);
}

// merSzar(alfa): két merőleges szárú szög (α hegyes az O₁-nél, γ = 180° − α tompa az O₂-nél). Kulcsok: a (α a száraival, látszik), g (γ a száraival), d (a két derékszög), n (értékek: o.va, o.vg)
//   o.na, o.ng: a szögívek felirata (alap: α, γ)
function merSzar(o = {}) {
  const al = o.alfa || 54;
  const V = vaszon({ x: [-0.8, 8.8], y: [-1.3, 7.2], s: 56, sz: o.sz || 560 });
  const O1 = [0, 0], O2 = [6, 4], X1 = [6, 0];
  // O₂-ből (180 − 90 + α) irányú szár: merőleges az α második szárára
  const g2 = 90 + al, u = [Math.cos(al * RAD), Math.sin(al * RAD)], w = [Math.cos(g2 * RAD), Math.sin(g2 * RAD)];
  const det = u[0] * -w[1] + w[0] * u[1], sP = ((O2[0]) * -w[1] + w[0] * O2[1]) / det;
  const X2 = [sP * u[0], sP * u[1]];
  return V.kesz([
    ['a', false, [V.sz(O1, [8.6, 0], { c: 'blue', huz: false }), V.sz(O1, pol(O1, al, 8), { c: 'blue', huz: false }), V.pont(O1, 'O₁', { hol: 210, t: 36 }), V.ivSzog(O1, 0, al, { r: 60, n: o.na || 'α', nt: 100, m: 36 })]],
    ['g', true, [V.sz(O2, [6, -1.1], { c: 'red' }), V.sz(O2, pol(X2, g2, 1.3), { c: 'red', huz: false }), V.pont(O2, 'O₂', { hol: 30, t: 38 }),
      V.ivSzog(O2, g2, 270 - g2, { r: 50, f: 'piros', c: 'red', n: o.ng || 'γ', nt: 92, m: 36, nc: 'red' })]],
    ['d', true, [V.derek(X1, O1, O2), V.derek(X2, O1, O2)]],
    ['n', true, [V.t(pol(O1, al / 2, 3.2), o.va || '', { c: 'amber', m: 36 }), V.t(pol(O2, (g2 + 270) / 2, 2.6), o.vg || '', { c: 'red', m: 36 })]],
  ]);
}

// parTav(): e ∥ f, 10 cm; az e-től 3 cm-re (kék) és az f-től 7 cm-re (lila) lévő pontok. Kulcsok: alap (látszik), a (e-től 3), b (f-től 7), meg (a közös egyenes)
function parTav(o = {}) {
  const V = vaszon({ x: [-0.4, 13.4], y: [-4.6, 18.4], s: 23, sz: o.sz || 420 });
  const L = (y, op) => V.sz([0, y], [13.2, y], op);
  return V.kesz([
    ['alap', false, [L(0, { c: 'ink', huz: false, w: 6 }), L(10, { c: 'ink', huz: false, w: 6 }), V.t([13.2, 0], 'e', { dy: -24, a: 'end' }), V.t([13.2, 10], 'f', { dy: -24, a: 'end' }),
      V.sz([0.8, 0], [0.8, 10], { c: 'gray', w: 3, huz: false }), V.t([0.8, 5], '10', { dx: 12, a: 'start', c: 'gray', m: 32 })]],
    ['a', true, [L(3, { c: 'blue', sz: true }), L(-3, { c: 'blue', sz: true }), V.t([3, 3], 'e-től 3', { dy: 24, c: 'blue', m: 28 }), V.t([3, -3], 'e-től 3', { dy: 24, c: 'blue', m: 28 })]],
    ['b', true, [L(3, { c: 'purple', sz: true }), L(17, { c: 'purple', sz: true }), V.t([9.6, 3], 'f-től 7', { dy: -30, c: 'purple', m: 28 }), V.t([9.6, 17], 'f-től 7', { dy: 24, c: 'purple', m: 28 })]],
    ['meg', true, [L(3, { c: 'green', w: 9 })]],
  ]);
}

// kut(): A és B 8 km-re; a mindkettőtől 5 km-re lévő helyek. Kulcsok: AB (látszik), f, kor (két kör), P (P₁, P₂), adat (4, 4, 5), PF (3 és 6)
function kut(o = {}) {
  const V = vaszon({ x: [-9.4, 9.4], y: [-5.4, 5.4], s: 32, sz: o.sz || 620 });
  const Ap = [-4, 0], Bp = [4, 0], P1 = [0, 3], P2 = [0, -3];
  return V.kesz([
    ['AB', false, [V.sz(Ap, Bp, { huz: false }), V.pont(Ap, 'A', { hol: 200 }), V.pont(Bp, 'B', { hol: -20 }), V.t([-2, 0], '4', { dy: 26, m: 30 }), V.t([2, 0], '4', { dy: 26, m: 30 })]],
    ['kor', true, [V.kor(Ap, 5, { c: 'blue', sz: true }), V.kor(Bp, 5, { c: 'green', sz: true })]],
    ['f', true, [V.egy([0, -5], [0, 5], { c: 'purple', w: 6 }), V.derek([0, 0], Bp, [0, 2]), V.t([0, -5], 'f', { dx: -22, dy: -8, a: 'end', c: 'purple' })]],
    ['P', true, [V.pont(P1, 'P₁', { c: 'red', r: 10, hol: 60, t: 36 }), V.pont(P2, 'P₂', { c: 'red', r: 10, hol: 300, t: 36 }), V.sz(Ap, P1, { c: 'blue', w: 4, huz: false }), V.t([-2, 1.5], '5', { dx: -18, dy: -12, c: 'blue' })]],
    ['PF', true, [V.sz(P1, [0, 0], { c: 'amber', w: 8, huz: false }), V.t([0, 1.5], '3', { dx: 24, c: 'red' }), V.t([0, -1.5], '3', { dx: 24, c: 'red' })]],
  ]);
}

// csatorna(): e ∥ f (100 m), az m út 62°-ban; a középvonal (g) és az A-tól 130 m-re lévő kör. Kulcsok: alap (látszik), m (az út és a szögek), g, kor, P, T (a derékszögű háromszög)
function csatorna(o = {}) {
  const V = vaszon({ x: [-165, 250], y: [-22, 122], s: 2.05, sz: o.sz || 700 });
  const Ap = [0, 0], P1 = [-120, 50], P2 = [120, 50], T = [0, 50];
  const M0 = [175, 0], M1 = [175 + 100 / Math.tan(62 * RAD), 100];
  const id = 'csv' + (++CSV);
  const kor = `<clipPath id="${id}"><rect x="0" y="${V.Y([0, 120])}" width="${V.W}" height="${V.Y([0, -20]) - V.Y([0, 120])}"/></clipPath><g clip-path="url(#${id})">${V.kor(Ap, 130, { c: 'purple', w: 4, sz: true })}</g>`;
  return V.kesz([
    ['alap', false, [V.egy([0, 0], [1, 0], { c: 'blue', huz: false, w: 7 }), V.egy([0, 100], [1, 100], { c: 'blue', huz: false, w: 7 }), V.t([-160, 0], 'e', { dy: -26, a: 'start', c: 'blue' }), V.t([-160, 100], 'f', { dy: -26, a: 'start', c: 'blue' }),
      V.pont(Ap, 'A', { hol: 270, t: 32 }), V.sz([-140, 0], [-140, 100], { c: 'gray', w: 3, huz: false }), V.t([-140, 88], '100 m', { dx: 10, a: 'start', c: 'gray', m: 28 })]],
    ['m', true, [V.egy(M0, M1, { c: 'red', w: 6 }), V.t(M1, 'm', { dx: 46, dy: -20, c: 'red' }), V.iv(M0, [250, 0], M1, { r: 46, n: '62°', nt: 84, m: 28 }), V.iv(M1, [250, 100], pol(M1, 62, 10), { r: 46, n: '?', nt: 80, m: 30 })]],
    ['g', true, [V.egy([0, 50], [1, 50], { c: 'green', w: 6 }), V.t([-160, 50], 'g', { dy: -24, a: 'start', c: 'green' })]],
    ['kor', true, kor],
    ['P', true, [V.pont(P1, 'P₁', { c: 'red', r: 10, hol: 120, t: 34 }), V.pont(P2, 'P₂', { c: 'red', r: 10, hol: 60, t: 34 })]],
    ['T', true, [V.sz(Ap, T, { c: 'amber', w: 5, huz: false }), V.sz(Ap, P2, { c: 'purple', w: 5, huz: false }), V.sz(T, P2, { c: 'red', w: 8, huz: false }), V.derek(T, Ap, P2), V.pont(T, 'T', { hol: 120, t: 30 }),
      V.t([0, 25], '50', { dx: -26, c: 'amber', m: 30 }), V.t([60, 25], '130', { dx: 26, dy: 10, c: 'purple', m: 30 }), V.t([60, 50], '?', { dy: -24, c: 'red', m: 34 })]],
  ]);
}

// faluk(): három falu (A, B, C), két oldalfelező merőleges, a köré írt kör. Kulcsok: tri (látszik), f1 (AB), f2 (BC), O, kor
function faluk(o = {}) {
  const V = vaszon({ x: [-1.4, 9.4], y: [-3.5, 5.9], s: 54, sz: o.sz || 560 });
  const Ap = [0, 0], Bp = [8, 0], Cp = [3, 5], O = [4, 1], R = Math.sqrt(17);
  const mBC = [5.5, 2.5];
  return V.kesz([
    ['tri', false, [V.lap([Ap, Bp, Cp], { f: 'zold', op: 0.25 }), V.sz(Ap, Bp, { huz: false, sz: true, c: 'gray' }), V.sz(Bp, Cp, { huz: false, sz: true, c: 'gray' }), V.sz(Cp, Ap, { huz: false, sz: true, c: 'gray' }),
      V.t(Ap, '🏠', { m: 48, dx: -6, dy: 8 }), V.t(Bp, '🏠', { m: 48, dx: 6, dy: 8 }), V.t(Cp, '🏠', { m: 48, dy: -10 }), V.t(Ap, 'A', { dx: -40, dy: -30 }), V.t(Bp, 'B', { dx: 40, dy: -30 }), V.t(Cp, 'C', { dx: -44, dy: -20 })]],
    ['f1', true, [V.egy([4, 0], [4, 1], { c: 'purple', w: 5 }), V.derek([4, 0], Bp, [4, 1])]],
    ['f2', true, [V.egy(mBC, [mBC[0] + 5, mBC[1] + 5 * 5 / 5 * 1], { c: 'blue', w: 5 }), V.derek(mBC, Cp, [mBC[0] + 1, mBC[1] + 1])]],
    ['O', true, V.pont(O, 'O', { c: 'red', r: 11, hol: 330, t: 34 })],
    ['kor', true, [V.kor(O, R, { c: 'red', w: 5, kezd: 90 }), V.sz(O, Ap, { c: 'red', w: 3, sz: true }), V.sz(O, Bp, { c: 'red', w: 3, sz: true }), V.sz(O, Cp, { c: 'red', w: 3, sz: true })]],
  ]);
}

// ======================================================================== EMELT TANANYAG

// felezoBiz(): a felezőmerőleges tételének bizonyítása. Kulcsok: alap (A, B, F, f látszik), P, t1, t2 (a két háromszög), jel (egyenlő részek), Q (egy pont f-en kívül, QA ≠ QB)
function felezoBiz(o = {}) {
  const V = vaszon({ x: [-6.6, 6.6], y: [-1.4, 7.4], s: 44, sz: o.sz || 600 });
  const Ap = [-5, 0], Bp = [5, 0], F = [0, 0], P = [0, 5.4], Q = [2.6, 4.2];
  return V.kesz([
    ['alap', false, [V.sz(Ap, Bp, { huz: false }), V.egy([0, -1], [0, 7], { c: 'purple', w: 5, huz: false }), V.t([0, 7], 'f', { dx: 24, dy: 10, a: 'start', c: 'purple' }),
      V.pont(Ap, 'A', { hol: 200 }), V.pont(Bp, 'B', { hol: -20 }), V.pont(F, 'F', { hol: 235, t: 34 }), V.derek(F, Bp, [0, 2])]],
    ['t1', true, V.lap([Ap, F, P], { f: 'kek', op: 0.5 })],
    ['t2', true, V.lap([Bp, F, P], { f: 'zold', op: 0.5 })],
    ['P', true, [V.sz(P, Ap, { c: 'blue', w: 5 }), V.sz(P, Bp, { c: 'green', w: 5, huz: false }), V.pont(P, 'P', { hol: 90 })]],
    ['jel', true, [V.vonas(Ap, F, 1), V.vonas(F, Bp, 1), V.vonas(P, Ap, 2, { c: 'blue' }), V.vonas(P, Bp, 2, { c: 'green' })]],
    ['Q', true, [V.sz(Q, Ap, { c: 'red', sz: true }), V.sz(Q, Bp, { c: 'red', sz: true }), V.pont(Q, 'Q', { c: 'red', hol: 30 }), V.t([4.2, 2.4], 'QB < QA', { a: 'start', c: 'red', m: 30 })]],
  ]);
}

// szogfelezoBiz(): a szögfelező tételének bizonyítása (60°-os szög). Kulcsok: alap, f, t1, t2, P (merőlegesek, derékszögek), jel
function szogfelezoBiz(o = {}) {
  const al = 60, V = vaszon({ x: [-0.6, 9.4], y: [-1.1, 7.8], s: 58, sz: o.sz || 560 });
  const O = [0, 0], P = pol(O, al / 2, 6.6), T1 = [P[0], 0], T2 = pol(O, al, P[0]);
  return V.kesz([
    ['alap', false, [V.fel(O, [1, 0], { huz: false }), V.fel(O, pol(O, al, 1), { huz: false }), V.pont(O, 'O', { hol: 225 })]],
    ['f', true, [V.fel(O, P, { c: 'purple', w: 5 }), V.ivSzog(O, 0, al / 2, { r: 70, n: '', f: 'sarga' }), V.ivSzog(O, al / 2, al / 2, { r: 58, f: 'kek', c: 'blue' })]],
    ['t1', true, V.lap([O, T1, P], { f: 'kek', op: 0.5 })],
    ['t2', true, V.lap([O, T2, P], { f: 'zold', op: 0.5 })],
    ['P', true, [V.sz(P, T1, { c: 'blue', w: 5 }), V.sz(P, T2, { c: 'green', w: 5, huz: false }), V.derek(T1, P, O), V.derek(T2, O, P), V.pont(P, 'P', { hol: 30 }), V.pont(T1, 'T₁', { hol: 270, t: 34 }), V.pont(T2, 'T₂', { hol: 150, t: 38 })]],
    ['jel', true, [V.vonas(P, T1, 1, { c: 'blue' }), V.vonas(P, T2, 1, { c: 'green' })]],
  ]);
}

// szogPar(alfa): két metsző egyenes és a két szögfelező egyenes. Kulcsok: alap (látszik), s1, s2, iv (a négy félszög), d (s₁ ⊥ s₂), P (pont s₁-en, két egyenlő merőleges)
function szogPar(o = {}) {
  const al = o.alfa || 50, h = al / 2;
  const V = vaszon({ x: [-5.2, 5.2], y: [-4, 4], s: 60, sz: o.sz || 620 });
  const O = [0, 0], P = pol(O, h, 3.6), T1 = [P[0], 0], T2 = pol(O, al, P[0] * Math.cos(al * RAD) + P[1] * Math.sin(al * RAD));
  return V.kesz([
    ['alap', false, [V.egy(O, [1, 0], { c: 'blue', huz: false }), V.egy(O, pol(O, al, 1), { c: 'red', huz: false }), V.pont(O, 'O', { hol: 270, t: 32 }),
      V.t([5, 0], 'e', { dy: -24, a: 'end', c: 'blue' }), V.t(pol(O, al, 4.3), 'f', { dx: 26, c: 'red' })]],
    ['s1', true, [V.egy(O, pol(O, h, 1), { c: 'purple', w: 6 }), V.t(pol(O, h, 5.2), 's₁', { dy: 30, c: 'purple' })]],
    ['s2', true, [V.egy(O, pol(O, h + 90, 1), { c: 'green', w: 6 }), V.t(pol(O, h + 90, 3.7), 's₂', { dx: -30, c: 'green' })]],
    ['iv', true, [V.ivSzog(O, 0, h, { r: 76, n: h + '°', nt: 116, m: 30 }), V.ivSzog(O, h, h, { r: 76, n: h + '°', nt: 116, m: 30 }),
      V.ivSzog(O, al, 90 - h, { r: 52, f: 'kek', c: 'blue', n: (90 - h) + '°', nt: 96, m: 30 }), V.ivSzog(O, h + 90, 90 - h, { r: 52, f: 'kek', c: 'blue', n: (90 - h) + '°', nt: 96, m: 30 })]],
    ['d', true, V.derek(O, pol(O, h, 1), pol(O, h + 90, 1), { r: 30, c: 'purple' })],
    ['P', true, [V.sz(P, T1, { c: 'amber', w: 5 }), V.sz(P, T2, { c: 'amber', w: 5, huz: false }), V.derek(T1, P, [5, 0], { r: 24 }), V.derek(T2, P, O, { r: 24 }), V.pont(P, 'P', { hol: 0 }),
      V.vonas(P, T1, 1, { c: 'amber' }), V.vonas(P, T2, 1, { c: 'amber' })]],
  ]);
}

// korTav(): a k(O; r) körtől d távolságra lévő pontok (két koncentrikus kör). Kulcsok: k (látszik), ki, be, d
function korTav(o = {}) {
  const V = vaszon({ x: [-4.4, 4.4], y: [-4.4, 4.4], s: 58, sz: o.sz || 480 });
  const O = [0, 0];
  return V.kesz([
    ['k', false, [V.kor(O, 2.6, { c: 'ink', w: 5, huz: false }), V.pont(O, 'O', { hol: 240, t: 30 }), V.t(pol(O, 135, 2.6), 'k', { dx: -18, dy: -18 })]],
    ['ki', true, V.kor(O, 3.8, { c: 'purple', w: 5 })],
    ['be', true, V.kor(O, 1.4, { c: 'purple', w: 5 })],
    ['d', true, [V.sz(pol(O, 20, 2.6), pol(O, 20, 3.8), { c: 'amber', w: 5, huz: false }), V.sz(pol(O, 20, 1.4), pol(O, 20, 2.6), { c: 'amber', w: 5, huz: false }),
      V.t(pol(O, 20, 3.2), 'd', { dy: -24, c: 'amber' }), V.t(pol(O, 20, 2), 'd', { dy: -24, c: 'amber' })]],
  ]);
}

// kincs(): A (tölgy) és B (fenyő), az e ösvény; PA = PB és d(P, e) = 3. Kulcsok: alap (látszik), f, par, P
function kincs(o = {}) {
  const V = vaszon({ x: [-4.6, 7.2], y: [-4.6, 8.6], s: 42, sz: o.sz || 520 });
  const Ap = [-2, 5], Bp = [2, 7], M = [0, 6], P1 = [1.5, 3], P2 = [4.5, -3];
  return V.kesz([
    ['alap', false, [V.egy([0, 0], [1, 0], { c: '#8a5300', w: 9, huz: false }), V.t([-4.4, 0], 'ösvény (e)', { dy: -26, a: 'start', c: '#8a5300', m: 30 }),
      V.t(Ap, '🌳', { m: 54, dy: -24 }), V.t(Bp, '🌲', { m: 54, dy: -24 }), V.pont(Ap, 'A', { hol: 200, t: 34 }), V.pont(Bp, 'B', { hol: -20, t: 34 }), V.sz(Ap, Bp, { c: 'gray', sz: true })]],
    ['f', true, [V.egy(M, [M[0] + 1, M[1] - 2], { c: 'purple', w: 6 }), V.derek(M, Bp, [M[0] + 1, M[1] - 2], { r: 24 }), V.vonas(Ap, M, 1), V.vonas(M, Bp, 1), V.t([-1.4, 8.6], 'f', { dy: 14, c: 'purple' })]],
    ['par', true, [V.egy([0, 3], [1, 3], { c: 'blue', sz: true }), V.egy([0, -3], [1, -3], { c: 'blue', sz: true }), V.t([-4.4, 3], 'p₁', { dy: -24, a: 'start', c: 'blue' }), V.t([-4.4, -3], 'p₂', { dy: -24, a: 'start', c: 'blue' })]],
    ['P', true, [V.pont(P1, 'P₁', { c: 'red', r: 11, hol: 0, t: 38 }), V.pont(P2, 'P₂', { c: 'red', r: 11, hol: 0, t: 38 }), V.t(P1, '✖', { c: 'red', m: 30, dy: -34, dx: -22 }), V.t(P2, '✖', { c: 'red', m: 30, dy: -34, dx: -22 })]],
  ]);
}

// panelek(L): kis ábrák egymás mellett közös vásznon; L: [{ k, rajz: (V, x0) => svg, cim }] – mindegyik panel 8 egység széles
function panelek(L, o = {}) {
  const n = L.length, V = vaszon({ x: [0, 8 * n + 0.6 * (n - 1)], y: o.y || [-0.8, 6.4], s: o.s || 44, sz: o.sz || 1500 });
  return V.kesz(L.map((p, i) => { const x0 = i * 8.6;
    return [p.k, p.rejtett !== false, p.rajz(V, x0) + V.t([x0 + 4, (o.y || [-0.8])[0]], p.cim, { dy: -6, m: 32, c: p.cc || 'ink' })]; }));
}

// kincsDisz(): a PA = PB és d(P, e) = d feltétel három esete. Kulcsok: k1 (általános: 2), k2 (AB ⊥ e, d(F, e) ≠ d: 0), k3 (AB ⊥ e, d(F, e) = d: végtelen sok)
function kincsDisz(o = {}) {
  // e: y = 2,6; a párhuzamos egyenespár: y = 4,2 és y = 1 (d = 1,6)
  const e = (V, x0) => V.sz([x0 + 0.2, 2.6], [x0 + 7.8, 2.6], { c: '#8a5300', w: 7, huz: false }) + V.t([x0 + 0.3, 2.6], 'e', { dy: 24, a: 'start', c: '#8a5300', m: 30 });
  const par = (V, x0) => V.sz([x0 + 0.2, 4.2], [x0 + 7.8, 4.2], { c: 'blue', sz: true }) + V.sz([x0 + 0.2, 1], [x0 + 7.8, 1], { c: 'blue', sz: true });
  const F = (V, a, b) => V.sz(a, b, { c: 'gray', sz: true, w: 3 });
  return panelek([
    { k: 'k1', cim: 'általános: 2 pont', cc: 'green', rajz: (V, x0) => e(V, x0) + par(V, x0) + F(V, [x0 + 2.4, 5.2], [x0 + 4.4, 6]) + V.pont([x0 + 2.4, 5.2], 'A', { hol: 180 }) + V.pont([x0 + 4.4, 6], 'B', { hol: 0 })
      + V.sz([x0 + 3.16, 6.2], [x0 + 5.72, -0.2], { c: 'purple', w: 5 }) + V.pont([x0 + 3.96, 4.2], '', { c: 'red', r: 10 }) + V.pont([x0 + 5.24, 1], '', { c: 'red', r: 10 }) },
    { k: 'k2', cim: 'AB ⊥ e, d(F; e) ≠ d: 0', cc: 'red', rajz: (V, x0) => e(V, x0) + par(V, x0) + F(V, [x0 + 4, 4.6], [x0 + 4, 6.2]) + V.pont([x0 + 4, 4.6], 'A', { hol: 0 }) + V.pont([x0 + 4, 6.2], 'B', { hol: 0 })
      + V.sz([x0 + 0.2, 5.4], [x0 + 7.8, 5.4], { c: 'purple', w: 5 }) + V.t([x0 + 7.6, 5.4], 'f', { dy: -22, c: 'purple' }) },
    { k: 'k3', cim: 'AB ⊥ e, d(F; e) = d: ∞', cc: 'blue', rajz: (V, x0) => e(V, x0) + par(V, x0) + F(V, [x0 + 4, 3.6], [x0 + 4, 4.8]) + V.pont([x0 + 4, 3.6], 'A', { hol: 0 }) + V.pont([x0 + 4, 4.8], 'B', { hol: 0 })
      + V.sz([x0 + 0.2, 4.2], [x0 + 7.8, 4.2], { c: 'red', w: 10 }) + V.t([x0 + 7.6, 4.2], 'f = p₁', { dy: -28, a: 'end', c: 'red', m: 30 }) },
  ], o);
}

// egyenesKor(): az f egyenes és a k(O; r) kör: 0, 1, 2 közös pont. Kulcsok: k1, k2, k3
function egyenesKor(o = {}) {
  const kp = (V, x0, d) => V.kor([x0 + 4, 3.4], 2.2, { c: 'purple', w: 5, huz: false }) + V.pont([x0 + 4, 3.4], 'O', { hol: 180, t: 28, m: 32 })
    + V.sz([x0 + 0.3, 3.4 - d], [x0 + 7.7, 3.4 - d], { c: 'blue', w: 5, huz: false }) + V.sz([x0 + 4, 3.4], [x0 + 4, 3.4 - d], { c: 'amber', sz: true })
    + (Math.abs(d - 2.2) < 0.01 ? V.pont([x0 + 4, 3.4 - d], '', { c: 'red', r: 10 }) : d < 2.2 ? [-1, 1].map((sg) => V.pont([x0 + 4 + sg * Math.sqrt(2.2 * 2.2 - d * d), 3.4 - d], '', { c: 'red', r: 10 })).join('') : '');
  return panelek([
    { k: 'k1', cim: 'd > r: 0 pont', cc: 'red', rajz: (V, x0) => kp(V, x0, 2.9) },
    { k: 'k2', cim: 'd = r: 1 pont', cc: 'amber', rajz: (V, x0) => kp(V, x0, 2.2) },
    { k: 'k3', cim: 'd < r: 2 pont', cc: 'green', rajz: (V, x0) => kp(V, x0, 1.2) },
  ], o);
}

// ketEgyenes(alfa): két metsző egyenes; a mindkettőtől 3-ra lévő pontok (4 pont a szögfelezőkön). Kulcsok: alap, pe, pf, P, s
function ketEgyenes(o = {}) {
  const al = o.alfa || 60, d = 1.6;
  const V = vaszon({ x: [-5.4, 5.4], y: [-4.2, 4.2], s: 58, sz: o.sz || 600 });
  const O = [0, 0], n = pol(O, al + 90, 1);
  const Ps = [];
  [1, -1].forEach((a) => [1, -1].forEach((b) => {
    // y = a·d és az f-től b·d: n·P = b·d, ahol n = (−sin α, cos α)
    const y = a * d, x = (b * d - n[1] * y) / n[0]; Ps.push([x, y]);
  }));
  const fp = (sg) => V.egy([sg * d * n[0], sg * d * n[1]], [sg * d * n[0] + Math.cos(al * RAD), sg * d * n[1] + Math.sin(al * RAD)], { c: 'red', sz: true });
  return V.kesz([
    ['alap', false, [V.egy(O, [1, 0], { c: 'blue', huz: false }), V.egy(O, pol(O, al, 1), { c: 'red', huz: false }), V.pont(O, 'O', { hol: 270, t: 30 }),
      V.t([5.2, 0], 'e', { dy: 24, a: 'end', c: 'blue' }), V.t(pol(O, al, 4.4), 'f', { dx: 24, c: 'red' })]],
    ['pe', true, [V.egy([0, d], [1, d], { c: 'blue', sz: true }), V.egy([0, -d], [1, -d], { c: 'blue', sz: true })]],
    ['pf', true, [fp(1), fp(-1)]],
    ['P', true, Ps.map((p) => V.pont(p, '', { c: 'green', r: 11 })).join('')],
    ['s', true, [V.egy(O, pol(O, al / 2, 1), { c: 'purple', w: 3, sz: true }), V.egy(O, pol(O, al / 2 + 90, 1), { c: 'purple', w: 3, sz: true })]],
  ]);
}

// szerk(o): háromszög szerkesztése c = 6, m_c = 4, a = 5 adatokból. Kulcsok: AB (látszik), par (y = ±4), kor (k(B; 5)), C (négy pont), t1 (ABC₁), t2 (ABC₂), r (a = 4 esete: érintés)
function szerk(o = {}) {
  const c = o.c || 6, m = o.m || 4, a = o.a || 5, dx = Math.sqrt(a * a - m * m);
  const V = vaszon({ x: [-1.2, 12], y: [-5.4, 5.6], s: 44, sz: o.sz || 600 });
  const Ap = [0, 0], Bp = [c, 0], C1 = [c + dx, m], C2 = [c - dx, m], C3 = [c + dx, -m], C4 = [c - dx, -m];
  return V.kesz([
    ['t1', true, V.lap([Ap, Bp, C1], { f: 'kek', op: 0.45, c: 'blue' })],
    ['t2', true, V.lap([Ap, Bp, C2], { f: 'zold', op: 0.55, c: 'green' })],
    ['AB', false, [V.sz(Ap, Bp, { w: 7, huz: false }), V.pont(Ap, 'A', { hol: 200 }), V.pont(Bp, 'B', { hol: -30 }), V.t([c / 2, 0], 'c = ' + String(c).replace('.', ','), { dy: 28, m: 30 })]],
    ['par', true, [V.egy([0, m], [1, m], { c: 'purple', sz: true }), V.egy([0, -m], [1, -m], { c: 'purple', sz: true }), V.t([-0.9, m / 2], 'm', { c: 'purple', m: 32 }),
      V.sz([-0.5, 0], [-0.5, m], { c: 'purple', w: 3, huz: false })]],
    ['kor', true, [V.kor(Bp, a, { c: 'amber', w: 4, sz: true }), V.sz(Bp, pol(Bp, -60, a), { c: 'amber', w: 3, huz: false }), V.t(pol(Bp, -60, a / 2), 'a', { dx: 22, c: 'amber' })]],
    ['C', true, [V.pont(C1, 'C₁', { c: 'red', hol: 30 }), V.pont(C2, 'C₂', { c: 'red', hol: 120 }), V.pont(C3, 'C₃', { c: 'red', hol: 330 }), V.pont(C4, 'C₄', { c: 'red', hol: 240 })]],
  ]);
}

// ======================================================================== EMELT FELADATMEGOLDÁS

// erintoKorok(): két metsző egyenes (60°), a mindkettőt érintő 3 sugarú körök. Kulcsok: alap, s (a két szögfelező), k1–k4 (a körök a középponttal), r (sugár és távolság a k1-nél)
function erintoKorok(o = {}) {
  const V = vaszon({ x: [-9.4, 9.4], y: [-6.6, 6.6], s: 32, sz: o.sz || 620 });
  const O = [0, 0], r = 3, K = [pol(O, 30, 6), pol(O, 210, 6), pol(O, 120, 2 * Math.sqrt(3)), pol(O, 300, 2 * Math.sqrt(3))];
  const kk = (i) => [V.kor(K[i], r, { c: i < 2 ? 'green' : 'amber', w: 4, huz: i === 0 }), V.pont(K[i], '', { c: i < 2 ? 'green' : 'amber', r: 8 })];
  return V.kesz([
    ['alap', false, [V.egy(O, [1, 0], { c: 'blue', huz: false }), V.egy(O, pol(O, 60, 1), { c: 'red', huz: false }), V.pont(O, 'O', { hol: 270, t: 30 }),
      V.t([9.2, 0], 'e', { dy: 24, a: 'end', c: 'blue' }), V.t(pol(O, 60, 6.6), 'f', { dx: 26, c: 'red' }), V.ivSzog(O, 0, 60, { r: 40, n: '60°', nt: 78, m: 28, f: 'szurke', c: 'gray' })]],
    ['s', true, [V.egy(O, pol(O, 30, 1), { c: 'purple', w: 3, sz: true }), V.egy(O, pol(O, 120, 1), { c: 'purple', w: 3, sz: true })]],
    ['k1', true, kk(0)], ['k2', true, kk(1)], ['k3', true, kk(2)], ['k4', true, kk(3)],
    ['r', true, [V.sz(K[0], [K[0][0], 0], { c: 'red', w: 5, huz: false }), V.derek([K[0][0], 0], K[0], [9, 0], { r: 22 }), V.t([K[0][0], 1.5], '3', { dx: 20, c: 'red' }),
      V.sz(O, K[0], { c: 'green', w: 6, huz: false }), V.t(pol(O, 30, 3), '?', { dy: -28, c: 'green', m: 40 })]],
  ]);
}

// felezoKor(): AB = 12, az f felezőmerőleges, O 5-re f-től, k(O; 13). Kulcsok: alap (AB, f), O (O és OT = 5), kor, P (P₁, P₂, TP = 12)
function felezoKor(o = {}) {
  const V = vaszon({ x: [-7.6, 19.4], y: [-11.4, 15.6], s: 18, sz: o.sz || 520 });
  const O = [5, 2], T = [0, 2], P1 = [0, 14], P2 = [0, -10];
  return V.kesz([
    ['alap', false, [V.sz([-6, 0], [6, 0], { huz: false }), V.pont([-6, 0], 'A', { hol: 225, t: 30, m: 34 }), V.pont([6, 0], 'B', { hol: 315, t: 30, m: 34 }),
      V.egy([0, 0], [0, 1], { c: 'purple', w: 5, huz: false }), V.t([0, 15], 'f', { dx: 20, dy: 6, a: 'start', c: 'purple', m: 34 }), V.derek([0, 0], [6, 0], [0, 3], { r: 20 })]],
    ['O', true, [V.pont(O, 'O', { hol: 0, m: 34 }), V.sz(O, T, { c: 'amber', w: 5, huz: false }), V.derek(T, O, P1, { r: 18 }), V.t([2.5, 2], '5', { dy: -22, c: 'amber', m: 32 }), V.pont(T, 'T', { hol: 160, t: 28, m: 32 })]],
    ['kor', true, V.kor(O, 13, { c: 'blue', w: 4, kezd: 180 })],
    ['P', true, [V.pont(P1, 'P₁', { c: 'red', r: 10, hol: 180, t: 34, m: 34 }), V.pont(P2, 'P₂', { c: 'red', r: 10, hol: 180, t: 34, m: 34 }), V.sz(O, P1, { c: 'blue', w: 4, huz: false }),
      V.t([2.5, 8], '13', { dx: 24, c: 'blue', m: 32 }), V.sz(T, P1, { c: 'red', w: 8, huz: false }), V.t([0, 8], '12', { dx: -30, c: 'red', m: 32 })]],
  ]);
}

// pontEgyenes(): e egyenes, A 4-re tőle; PA = d(P, e) = 5. Kulcsok: alap (e, A), par (y = 5 és y = −5), kor (k(A; 5)), P, d
function pontEgyenes(o = {}) {
  const V = vaszon({ x: [-6.4, 6.4], y: [-6.4, 9.8], s: 30, sz: o.sz || 440 });
  const Ap = [0, 4], x = Math.sqrt(24), P1 = [x, 5], P2 = [-x, 5];
  return V.kesz([
    ['alap', false, [V.egy([0, 0], [1, 0], { w: 6, huz: false }), V.t([6.2, 0], 'e', { dy: 24, a: 'end' }), V.pont(Ap, 'A', { hol: 180, t: 30 }),
      V.sz(Ap, [0, 0], { c: 'gray', w: 3, sz: true }), V.t([0, 2], '4', { dx: 18, a: 'start', c: 'gray', m: 30 })]],
    ['par', true, [V.egy([0, 5], [1, 5], { c: 'blue', sz: true }), V.egy([0, -5], [1, -5], { c: 'blue', sz: true }), V.t([-6.2, 5], 'r', { dy: 24, a: 'start', c: 'blue', m: 32 }), V.t([-6.2, -5], 'r', { dy: 24, a: 'start', c: 'blue', m: 32 })]],
    ['kor', true, V.kor(Ap, 5, { c: 'purple', w: 4, kezd: 270 })],
    ['P', true, [V.pont(P1, 'P₁', { c: 'red', r: 10, hol: 60, t: 34 }), V.pont(P2, 'P₂', { c: 'red', r: 10, hol: 120, t: 34 })]],
    ['d', true, [V.sz(P1, [x, 0], { c: 'amber', w: 4, sz: true }), V.sz(P1, Ap, { c: 'purple', w: 4, huz: false }), V.sz(P2, P1, { c: 'red', w: 7, huz: false }), V.t([0, 5], '?', { dy: -26, c: 'red', m: 38 }), V.t([x, 2.5], '5', { dx: 20, a: 'start', c: 'amber', m: 30 })]],
  ]);
}

// szerkSc(): c = 8, s_c = 5, m_c = 4. Kulcsok: AB (látszik, F felezőpont), par (y = ±4), kor (k(F; 5)), C (négy pont), t (az ABC₁ háromszög)
function szerkSc(o = {}) {
  const V = vaszon({ x: [-1.4, 9.6], y: [-5.6, 5.8], s: 46, sz: o.sz || 560 });
  const Ap = [0, 0], Bp = [8, 0], F = [4, 0], Cs = [[7, 4], [1, 4], [7, -4], [1, -4]];
  return V.kesz([
    ['t', true, [V.lap([Ap, Bp, Cs[0]], { f: 'kek', op: 0.45, c: 'blue' }), V.sz(F, Cs[0], { c: 'green', w: 5, huz: false }), V.t([5.5, 2], 's', { dx: -22, c: 'green' })]],
    ['AB', false, [V.sz(Ap, Bp, { w: 7, huz: false }), V.pont(Ap, 'A', { hol: 200 }), V.pont(Bp, 'B', { hol: -20 }), V.pont(F, 'F', { hol: 270, t: 30 }), V.vonas(Ap, F, 1), V.vonas(F, Bp, 1)]],
    ['par', true, [V.egy([0, 4], [1, 4], { c: 'purple', sz: true }), V.egy([0, -4], [1, -4], { c: 'purple', sz: true }), V.t([-1, 2], 'm', { c: 'purple', m: 32 }), V.sz([-0.6, 0], [-0.6, 4], { c: 'purple', w: 3, huz: false })]],
    ['kor', true, V.kor(F, 5, { c: 'amber', w: 4, sz: true })],
    ['C', true, Cs.map((p, i) => V.pont(p, `C${'₁₂₃₄'[i]}`, { c: 'red', hol: [30, 150, 330, 210][i] })).join('')],
  ]);
}

// szogParKor(): e és f 60°-ban, A az e-n (OA = 12), az s₁, s₂ szögfelezők, d(A, s₁) = 6, d(A, s₂) = 6√3, egy r = 11-es kör. Kulcsok: alap, s, d1, d2, kor, P
function szogParKor(o = {}) {
  const V = vaszon({ x: [-4.4, 24.4], y: [-12, 12], s: 20, sz: o.sz || 600 });
  const O = [0, 0], Ap = [12, 0], u1 = pol(O, 30, 1), u2 = pol(O, 120, 1);
  const F1 = [u1[0] * 12 * u1[0], u1[1] * 12 * u1[0]], F2 = [u2[0] * 12 * u2[0], u2[1] * 12 * u2[0]];
  const r = 11, mp = (u) => { const b = 12 * u[0], D = Math.sqrt(b * b - 144 + r * r); return [b - D, b + D].map((t) => [t * u[0], t * u[1]]); };
  return V.kesz([
    ['alap', false, [V.egy(O, [1, 0], { c: 'blue', huz: false }), V.egy(O, pol(O, 60, 1), { c: 'red', huz: false }), V.pont(O, 'O', { hol: 225, t: 28, m: 32 }), V.pont(Ap, 'A', { hol: 270, t: 28, m: 32 }),
      V.t([24, 0], 'e', { dy: 22, a: 'end', c: 'blue', m: 32 }), V.t(pol(O, 60, 12.5), 'f', { dx: 22, c: 'red', m: 32 }), V.t([6, 0], '12', { dy: 22, m: 28 })]],
    ['s', true, [V.egy(O, u1, { c: 'purple', w: 5 }), V.egy(O, u2, { c: 'green', w: 5, huz: false }), V.t(pol(O, 30, 25), 's₁', { dx: -10, dy: 26, c: 'purple', m: 32 }), V.t(pol(O, 120, 7), 's₂', { dx: -26, c: 'green', m: 32 })]],
    ['d1', true, [V.sz(Ap, F1, { c: 'purple', w: 4, sz: true }), V.derek(F1, Ap, O, { r: 18 }), V.t([(12 + F1[0]) / 2, F1[1] / 2], '6', { dx: 18, dy: -6, c: 'purple', m: 30 })]],
    ['d2', true, [V.sz(Ap, F2, { c: 'green', w: 4, sz: true }), V.derek(F2, Ap, O, { r: 18 }), V.t([(12 + F2[0]) / 2, F2[1] / 2], '6√3', { dx: 30, dy: 16, c: 'green', m: 30 })]],
    ['kor', true, V.kor(Ap, r, { c: 'amber', w: 4, kezd: 180 })],
    ['P', true, [...mp(u1), ...mp(u2)].map((p) => V.pont(p, '', { c: 'red', r: 8 })).join('')],
  ]);
}

// negyzetTeglalap(): a négy oldalegyenestől egyenlő távolságra lévő pont: négyzetnél 1, téglalapnál nincs. Kulcsok: n (négyzet), nP, t (téglalap), tP
function negyzetTeglalap(o = {}) {
  const V = vaszon({ x: [-0.6, 15.6], y: [-0.8, 5.8], s: 56, sz: o.sz || 900 });
  const sq = [[0.6, 0.4], [5.0, 0.4], [5.0, 4.8], [0.6, 4.8]], rt = [[7.4, 1.0], [15.0, 1.0], [15.0, 4.4], [7.4, 4.4]];
  const kul = (L) => [V.egy(L[0], L[1], { c: 'gray', sz: true, w: 3 }), V.egy(L[1], L[2], { c: 'gray', sz: true, w: 3 }), V.egy(L[2], L[3], { c: 'gray', sz: true, w: 3 }), V.egy(L[3], L[0], { c: 'gray', sz: true, w: 3 }), V.lap(L, { f: 'kek', op: 0.3, c: 'blue' })];
  const Kn = [2.8, 2.6], Kt = [11.2, 2.7];
  return V.kesz([
    ['n', false, kul(sq)], ['t', false, kul(rt)],
    ['nP', true, [V.sz(Kn, [2.8, 0.4], { c: 'green', w: 5, huz: false }), V.sz(Kn, [2.8, 4.8], { c: 'green', w: 5, huz: false }), V.sz(Kn, [0.6, 2.6], { c: 'green', w: 5, huz: false }), V.sz(Kn, [5, 2.6], { c: 'green', w: 5, huz: false }),
      V.pont(Kn, '', { c: 'green', r: 11 }), V.t([2.8, -0.4], '1 ilyen pont', { c: 'green', m: 32 })]],
    ['tP', true, [V.sz(Kt, [11.2, 1], { c: 'red', w: 5, huz: false }), V.sz(Kt, [11.2, 4.4], { c: 'red', w: 5, huz: false }), V.sz(Kt, [7.4, 2.7], { c: 'amber', w: 5, huz: false }), V.sz(Kt, [15, 2.7], { c: 'amber', w: 5, huz: false }),
      V.pont(Kt, '', { c: 'red', r: 11 }), V.t([11.2, 0.1], 'b/2 ≠ a/2: nincs ilyen pont', { c: 'red', m: 32 })]],
  ]);
}

module.exports = { vaszon, pol, alapok, szogfajtak, metszo, ora, szelo, tavolsag, korPar, felezo, szogfelezo, oszlop, cikk, haromPar, merSzar, parTav, kut, csatorna, faluk,
  felezoBiz, szogfelezoBiz, szogPar, korTav, kincs, panelek, kincsDisz, egyenesKor, ketEgyenes, szerk, erintoKorok, felezoKor, pontEgyenes, szerkSc, szogParKor, negyzetTeglalap };
