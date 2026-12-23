// 11.3 Négyszögek és sokszögek – saját ábrák a négy videóhoz (az engine-t nem módosítja: kész svg az `abra` elemhez).
//   const G = require('../abrak113');
//
// rajz(o)        általános síkgeometriai ábra, a megadott koordinátákból (helyes arányokkal).
//   o.pont: { A: [x, y], … }  matematikai koordináták (y felfelé), o.s: képpont / egység, o.m: margó (alap 56), o.sz: megjelenített szélesség
//   o.nevek: 'ABCD' – ezeknek a pontoknak a neve látszik (alap: mind); o.nevHely: { A: [dx, dy] } – kézi eltolás (képpont, y lefelé)
//   o.e: elemek listája, a megadott sorrendben rajzolva; a k nélküliek mindig látszanak, r: true → kezdetben rejtett; o.elol: ezek a kulcsok a nevek fölé kerülnek.
//     { k, sokszog: 'ABCD', fill: 'kek' | '#hex', tone, w }       kitöltött sokszög (a kitöltés színezhető: cs(id, { szin: [['k', 'sarga']] }))
//     { k, sz: 'AC', tone, w, szagg: true, huz: true|false }      szakasz (rejtettnél a ceruza húzza meg, kivéve szaggatottnál)
//     { k, szog: 'DAB', rr, tone, fill, n: 2, cimke: '60°', nagy: true, cd }   szögív a középső betű csúcsánál (rr: az ív sugara képpontban; nagy: a 180°-nál nagyobb oldal)
//     { k, derek: 'DTA', rr }                                      derékszög jele (negyedkörív ponttal) a T csúcsnál
//     { k, vonas: 'AB', n: 1|2|3, tone }                           egyenlő szakaszok jele
//     { k, tx: '12 cm', kozep: 'AB', d: [dx, dy], m, tone }        felirat egy szakasz közepénél (d nélkül kifelé tolva); vagy at: [x, y] (matematikai)
//     { k, kor: [cx, cy, r] | 'O', sug, tone, fill, szagg }        kör (sugár egységben; pontnévvel a sugár a sug)
//     { k, pont: 'T', tone }                                       pont és neve (a nevek közül kihagyott pontnak)
// parketta()     szabályos sokszögek egy csúcs körül: 6 háromszög, 4 négyzet, 3 hatszög, és 3 ötszög hézaggal.
//   Kulcsok: p3, p4, p6 (a három jó kirakás), p5 (az ötszögek), res (a hézag pirosan), t3, t4, t6, t5 (a feliratok alattuk).
// csaladfa()     a speciális négyszögek családfája. Csúcsok: nsz, tr, de, ht, pa, te, ro, nn (színezhetők);
//   élek: e_tr, e_de, e_ht, e_pa, e_te1 (húrtrapéz–téglalap), e_te2 (paralelogramma–téglalap), e_ro1 (paralelogramma–rombusz),
//   e_ro2 (deltoid–rombusz), e_nn1 (téglalap–négyzet), e_nn2 (rombusz–négyzet). Az nsz látszik, a többi rejtve indul.
// illeszt(svg, w, h) a megjelenített méretet a w × h dobozba kicsinyíti (két hasábnál).
// Koordináta-segédek: polar(c, r, fok), szabalyos(n, R, kezdoFok, c) → pontlista, nevez('ABC…', lista) → { A: …, B: … },
//   erintoNegyszog(r, [t1, t2, t3, t4]) → a beírt kör (0; 0) középpontú, r sugarú; a tᵢ szögeknél érint (fok, növekvő sorrendben);
//   a csúcsok a szomszédos érintési pontok érintőinek metszéspontjai: [P12, P23, P34, P41].
//   metsz(p1, p2, q1, q2): két egyenes metszéspontja; oszt(p, q, t): a pq szakasz p-től t arányú pontja.
const A = require('../../../engine/abrak');

const TON = A.TON, INK = A.INK, VON = A.VON;
const SZIN = (c) => (c == null ? 'none' : A.C[c] || c);
const TONE = (t, alap) => (t ? TON[t] || t : alap);
const fok = (d) => (d * Math.PI) / 180;
const polar = (c, r, d) => [c[0] + r * Math.cos(fok(d)), c[1] + r * Math.sin(fok(d))];
const szabalyos = (n, R, kezd = 90, c = [0, 0]) => Array.from({ length: n }, (_, i) => polar(c, R, kezd + (360 * i) / n));
const nevez = (nevek, L) => Object.fromEntries([...nevek].map((k, i) => [k, L[i]]));
// metsz(p1, p2, q1, q2): a p1p2 és a q1q2 egyenes metszéspontja; oszt(p, q, t): a pq szakasz p-től t arányú pontja
function metsz(p1, p2, q1, q2) {
  const d = (p2[0] - p1[0]) * (q2[1] - q1[1]) - (p2[1] - p1[1]) * (q2[0] - q1[0]);
  const t = ((q1[0] - p1[0]) * (q2[1] - q1[1]) - (q1[1] - p1[1]) * (q2[0] - q1[0])) / d;
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
}
const oszt = (p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
function erintoNegyszog(r, t) {
  return t.map((a, i) => { const b = t[(i + 1) % t.length], d = ((b - a + 360) % 360) / 2; return polar([0, 0], r / Math.cos(fok(d)), a + d); });
}

function rajz(o) {
  const P = o.pont, s = o.s || 40, m = o.m ?? 56;
  const xs = [], ys = [];
  Object.values(P).forEach(([x, y]) => { xs.push(x); ys.push(y); });
  (o.e || []).forEach((e) => { if (e.kor) { const [cx, cy, rr] = typeof e.kor === 'string' ? [...P[e.kor], e.sug] : e.kor; xs.push(cx - rr, cx + rr); ys.push(cy - rr, cy + rr); } });
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const W = Math.round((x1 - x0) * s + 2 * m), H = Math.round((y1 - y0) * s + 2 * m);
  const X = (x) => m + (x - x0) * s, Y = (y) => m + (y1 - y) * s;
  const Q = (k) => { if (!P[k]) throw new Error('rajz: nincs ilyen pont: ' + k); return [X(P[k][0]), Y(P[k][1])]; };
  const f = (v) => v.toFixed(1);
  const nevek = o.nevek == null ? Object.keys(P) : [...o.nevek];
  const kp = nevek.length ? nevek.map(Q).reduce((a, b) => [a[0] + b[0] / nevek.length, a[1] + b[1] / nevek.length], [0, 0]) : [W / 2, H / 2];
  const egys = (v) => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
  const nevTx = (k) => {
    const p = Q(k), d = o.nevHely && o.nevHely[k] ? o.nevHely[k] : (() => { const u = egys([p[0] - kp[0], p[1] - kp[1]]); return [u[0] * 32, u[1] * 32]; })();
    return A.tx(f(p[0] + d[0]), f(p[1] + d[1]), k, o.nm || 38, { c: INK, halo: true });
  };
  const elem = (e) => {
    const c = TONE(e.tone, VON), w = e.w || (e.sokszog ? 5 : 4);
    if (e.sokszog) {
      const d = 'M' + [...e.sokszog].map((k) => Q(k).map(f).join(' ')).join('L') + 'Z';
      return `<path data-sz="" d="${d}" fill="${SZIN(e.fill || '#ffffff')}" fill-opacity="${e.op ?? (e.fill && !["#ffffff", "none"].includes(e.fill) ? 0.7 : 1)}" stroke="${e.fill && !["#ffffff", "none"].includes(e.fill) && !e.tone ? "none" : c}" stroke-width="${w}" stroke-linejoin="round"/>`;
    }
    if (e.sz) {
      const [a, b] = [Q(e.sz[0]), Q(e.sz[1])], d = `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`;
      const huz = e.huz ?? (e.r && !e.szagg);
      return huz ? A.huz(d, c, w) : `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${e.szagg ? ' stroke-dasharray="12 9"' : ''}/>`;
    }
    if (e.szog) {
      const [p1, v, p2] = [...e.szog].map(Q), r = e.rr || 40;
      const u1 = egys([p1[0] - v[0], p1[1] - v[1]]), u2 = egys([p2[0] - v[0], p2[1] - v[1]]);
      let cr = u1[0] * u2[1] - u1[1] * u2[0], sw = cr > 0 ? 1 : 0, lg = 0;
      if (e.nagy) { sw = 1 - sw; lg = 1; }
      const ivp = (rr) => `M${f(v[0] + rr * u1[0])} ${f(v[1] + rr * u1[1])}A${rr} ${rr} 0 ${lg} ${sw} ${f(v[0] + rr * u2[0])} ${f(v[1] + rr * u2[1])}`;
      let g = e.fill ? `<path data-sz="" d="M${f(v[0])} ${f(v[1])}L${ivp(r).slice(1)}Z" fill="${SZIN(e.fill)}" fill-opacity="0.75"/>` : '';
      const tt = TONE(e.tone, TON.red);
      for (let i = 0; i < (e.n || 1); i++) g += `<path d="${ivp(r - i * 9)}" fill="none" stroke="${tt}" stroke-width="4"/>`;
      if (e.cimke) {
        let b = egys([u1[0] + u2[0], u1[1] + u2[1]]);
        if (e.nagy || (Math.abs(u1[0] + u2[0]) < 1e-6 && Math.abs(u1[1] + u2[1]) < 1e-6)) b = e.nagy ? [-b[0], -b[1]] : [-u1[1] * (sw ? -1 : 1), u1[0] * (sw ? -1 : 1)];
        const cd = e.cd || r + 30;
        g += A.tx(f(v[0] + cd * b[0]), f(v[1] + cd * b[1]), e.cimke, e.m || 32, { c: tt, halo: true });
      }
      return g;
    }
    if (e.derek) {
      const [p1, v, p2] = [...e.derek].map(Q), r = e.rr || 28;
      const u1 = egys([p1[0] - v[0], p1[1] - v[1]]), u2 = egys([p2[0] - v[0], p2[1] - v[1]]);
      const sw = u1[0] * u2[1] - u1[1] * u2[0] > 0 ? 1 : 0, b = egys([u1[0] + u2[0], u1[1] + u2[1]]);
      return `<path d="M${f(v[0] + r * u1[0])} ${f(v[1] + r * u1[1])}A${r} ${r} 0 0 ${sw} ${f(v[0] + r * u2[0])} ${f(v[1] + r * u2[1])}" fill="none" stroke="${TONE(e.tone, VON)}" stroke-width="3.5"/>`
        + `<circle cx="${f(v[0] + r * 0.48 * b[0])}" cy="${f(v[1] + r * 0.48 * b[1])}" r="4" fill="${TONE(e.tone, VON)}"/>`;
    }
    if (e.vonas) {
      const [a, b] = [Q(e.vonas[0]), Q(e.vonas[1])], u = egys([b[0] - a[0], b[1] - a[1]]), n = [-u[1], u[0]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, k = e.n || 1;
      let g = '';
      for (let i = 0; i < k; i++) { const t = (i - (k - 1) / 2) * 9; const cx = mx + t * u[0], cy = my + t * u[1];
        g += `<path d="M${f(cx - 13 * n[0])} ${f(cy - 13 * n[1])}L${f(cx + 13 * n[0])} ${f(cy + 13 * n[1])}" stroke="${TONE(e.tone, VON)}" stroke-width="4"/>`; }
      return g;
    }
    if (e.tx != null) {
      let p;
      if (e.at) p = [X(e.at[0]), Y(e.at[1])];
      else {
        const [a, b] = [Q(e.kozep[0]), Q(e.kozep[1])], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        if (e.d) p = [mx + e.d[0], my + e.d[1]];
        else { let n = egys([-(b[1] - a[1]), b[0] - a[0]]); if (n[0] * (mx - kp[0]) + n[1] * (my - kp[1]) < 0) n = [-n[0], -n[1]]; p = [mx + 30 * n[0], my + 30 * n[1]]; }
      }
      if (e.at && e.d) p = [p[0] + e.d[0], p[1] + e.d[1]];
      return A.tx(f(p[0]), f(p[1]), e.tx, e.m || 34, { c: TONE(e.tone, INK), halo: true, a: e.a });
    }
    if (e.kor) {
      const [cx, cy, rr] = typeof e.kor === 'string' ? [...P[e.kor], e.sug] : e.kor;
      return `<circle data-sz="" cx="${f(X(cx))}" cy="${f(Y(cy))}" r="${f(rr * s)}" fill="${SZIN(e.fill)}" fill-opacity="${e.fill ? 0.5 : 1}" stroke="${TONE(e.tone, TON.blue)}" stroke-width="${e.w || 4}"${e.szagg ? ' stroke-dasharray="12 9"' : ''}/>`;
    }
    if (e.pont) {
      const p = Q(e.pont);
      return `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="6" fill="${TONE(e.tone, INK)}"/>` + (e.nev === false ? '' : nevTx(e.pont));
    }
    throw new Error('rajz: ismeretlen elem: ' + JSON.stringify(e));
  };
  // az elemek a megadott sorrendben rajzolódnak (a kulcsosak a saját csoportjukban); a pontok és a nevek fölöttük,
  // az o.elol kulcsú elemek legfelül
  const sorrend = o.elol || [];
  let hatul = '', elol = '';
  (o.e || []).forEach((e) => { const b = e.k ? A.resz(e.k, elem(e), e.r) : elem(e); if (e.k && sorrend.includes(e.k)) elol += b; else hatul += b; });
  const pontok = nevek.filter((k) => !(o.e || []).some((e) => e.pont === k)).map((k) => { const p = Q(k); return `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="5.5" fill="${INK}"/>`; }).join('');
  const nevSz = nevek.filter((k) => !(o.e || []).some((e) => e.pont === k)).map(nevTx).join('');
  return A.svg(W, H, hatul + pontok + nevSz + elol, o.sz);
}

// ---- Parkettázás: szabályos sokszögek egy csúcs körül ----
function parketta(o = {}) {
  const PW = 380, PH = 360, cy = 172, OLD = { 3: 118, 4: 98, 5: 84, 6: 69 };   // oldalhossz: a csúcstól legtávolabbi pont kb. 140 px
  const poly = (C, k, th) => {
    const a = OLD[k];     // szabályos k-szög, egyik csúcsa C, a C-nél lévő szög a th iránytól pozitív irányba nyílik (képernyőn óramutató szerint)
    const al = Math.PI - (2 * Math.PI) / k, R = a / (2 * Math.sin(Math.PI / k)), dOC = th + al / 2;
    const O = [C[0] + R * Math.cos(dOC), C[1] + R * Math.sin(dOC)], f0 = dOC + Math.PI;
    return Array.from({ length: k }, (_, j) => [O[0] + R * Math.cos(f0 + (2 * Math.PI * j) / k), O[1] + R * Math.sin(f0 + (2 * Math.PI * j) / k)]);
  };
  const path = (L, fill, st) => `<path d="M${L.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}Z" fill="${fill}" stroke="${st}" stroke-width="4" stroke-linejoin="round"/>`;
  const panel = (i, k, db, fill, st, key, felirat) => {
    const C = [i * PW + PW / 2, cy], al = Math.PI - (2 * Math.PI) / k;
    let b = '';
    for (let j = 0; j < db; j++) b += path(poly(C, k, -Math.PI / 2 + j * al), fill, st);
    b += `<circle cx="${C[0]}" cy="${C[1]}" r="7" fill="${INK}"/>`;
    return A.resz(key, b, true) + A.resz('t' + key.slice(1), A.tx(C[0], PH - 22, felirat, 32, { c: st }), true);
  };
  let body = panel(0, 3, 6, A.C.sarga, TON.amber, 'p3', '6 · 60° = 360° ✓') + panel(1, 4, 4, A.C.kek, TON.blue, 'p4', '4 · 90° = 360° ✓')
    + panel(2, 6, 3, A.C.zold, TON.green, 'p6', '3 · 120° = 360° ✓') + panel(3, 5, 3, A.C.lila, TON.purple, 'p5', '3 · 108° = 324° ✗');
  // a hézag az ötszögeknél: 3 · 108° után marad 36°
  const C = [3 * PW + PW / 2, cy], al = (3 * Math.PI) / 5, t1 = -Math.PI / 2 + 3 * al, t2 = -Math.PI / 2 + 2 * Math.PI, rr = 84;
  body += A.resz('res', `<path d="M${C[0]} ${C[1]}L${(C[0] + rr * Math.cos(t1)).toFixed(1)} ${(C[1] + rr * Math.sin(t1)).toFixed(1)}A${rr} ${rr} 0 0 1 ${(C[0] + rr * Math.cos(t2)).toFixed(1)} ${(C[1] + rr * Math.sin(t2)).toFixed(1)}Z" fill="${A.C.piros}" stroke="${TON.red}" stroke-width="4"/>`
    + A.tx((C[0] + 112 * Math.cos((t1 + t2) / 2)).toFixed(1), (C[1] + 112 * Math.sin((t1 + t2) / 2)).toFixed(1), '36°', 32, { c: TON.red, halo: true }), true);
  return A.svg(4 * PW, PH, body, o.sz);
}

// ---- A speciális négyszögek családfája ----
function csaladfa(o = {}) {
  const W = 1500, H = 600, bw = 290, bh = 66;
  const N = {
    nsz: [750, 46, 'Négyszög', 'blue'], tr: [480, 168, 'Trapéz', 'blue'], de: [1200, 168, 'Deltoid', 'purple'],
    ht: [200, 300, 'Húrtrapéz', 'green'], pa: [690, 300, 'Paralelogramma', 'amber'],
    te: [430, 428, 'Téglalap', 'green'], ro: [990, 428, 'Rombusz', 'purple'], nn: [710, 552, 'Négyzet', 'red'],
  };
  const E = [['e_tr', 'nsz', 'tr'], ['e_de', 'nsz', 'de'], ['e_ht', 'tr', 'ht'], ['e_pa', 'tr', 'pa'], ['e_te1', 'ht', 'te'], ['e_te2', 'pa', 'te'],
    ['e_ro1', 'pa', 'ro'], ['e_ro2', 'de', 'ro'], ['e_nn1', 'te', 'nn'], ['e_nn2', 'ro', 'nn']];
  // kis ikon a doboz bal szélén (40 × 30 körüli alakzat)
  const IK = {
    nsz: [[0, 30], [44, 26], [36, 0], [8, 6]], tr: [[0, 30], [46, 30], [34, 0], [14, 0]], de: [[22, 0], [44, 12], [22, 34], [0, 12]],
    ht: [[0, 30], [46, 30], [34, 0], [12, 0]], pa: [[0, 30], [34, 30], [46, 0], [12, 0]], te: [[0, 30], [46, 30], [46, 0], [0, 0]],
    ro: [[0, 30], [32, 30], [46, 4], [14, 4]], nn: [[6, 34], [40, 34], [40, 0], [6, 0]],
  };
  let el = '';
  E.forEach(([k, a, b]) => { const [x1, y1] = N[a], [x2, y2] = N[b]; el += A.resz(k, A.huz(`M${x1} ${y1 + bh / 2}L${x2} ${y2 - bh / 2}`, VON, 5), true); });
  let cs = '';
  Object.entries(N).forEach(([k, [x, y, nev, t]]) => {
    const ik = IK[k].map(([p, q]) => `${x - bw / 2 + 20 + p} ${y - 17 + q}`).join('L');
    cs += A.resz(k, `<rect data-sz="" x="${x - bw / 2}" y="${y - bh / 2}" width="${bw}" height="${bh}" rx="18" fill="#ffffff" stroke="${TON[t]}" stroke-width="5"/>`
      + `<path d="M${ik}Z" fill="${A.C.szurke}" stroke="${TON[t]}" stroke-width="3"/>` + A.tx(x + 28, y + 2, nev, 36, { c: TON[t] }), k !== 'nsz');
  });
  return A.svg(W, H, el + cs, o.sz);
}

// illeszt(svg, w, h): a megjelenített méretet a w × h dobozba kicsinyíti (a viewBox marad)
function illeszt(svg, w, h = 600) {
  return svg.replace(/<svg width="([\d.]+)" height="([\d.]+)"/, (_, a, b) => { const q = Math.min(1, w / a, h / b); return `<svg width="${Math.round(a * q)}" height="${Math.round(b * q)}"`; });
}

module.exports = { illeszt, rajz, parketta, csaladfa, polar, szabalyos, nevez, erintoNegyszog, metsz, oszt };
