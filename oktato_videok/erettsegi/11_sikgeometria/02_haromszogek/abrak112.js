// 11.2 Háromszögek, Pitagorasz-tétel – saját geometriai ábrák a négy videóhoz.
// Az engine-t nem módosítja: kész svg-t ad az `abra` elemhez (A.svg, A.resz, A.tx, A.huz).
//   const G = require('../abrak112');
//
// rajz(o)   általános síkgeometriai ábra. A pontok matematikai koordinátákkal (y felfelé), a motor méretarányosan rajzolja.
//   o: { pontok: { A: [0, 0], B: [6, 0], C: [2, 4], Fa: [4, 2] }, sz: 600 (az svg szélessége = viewBox, px), hmax: 460, pad: 56,
//        kozep: [x, y] (a feliratok „kifelé” iránya ehhez képest; alap: a pontok súlypontja), e: [elemek …] }
//   A pontlista: 'ABC' (egybetűs nevek) vagy 'A B Fa' (szóközzel), vagy koordináta-tömb: [[0, 0], [1, 2]].
//   Minden elem: k: kulcs (alap: 'alap', látszik), r: true → rejtve indul (cs(id, { mutat: [k] })), c: szín (kek, piros, zold, sarga, lila, szurke vagy #hex).
//   { t: 'sok', p: 'ABC', fill: 'kek', w: 5, huz }        sokszög (huz: true → a ceruza rajzolja a körvonalat)
//   { t: 'sz', p: 'AB', szagg: true, ki: [-0.2, 1.2], w } szakasz (ki: meghosszabbítás paraméterrel; rejtve indulva a ceruza húzza, ha nem szaggatott)
//   { t: 'pt', p: 'A', nev: 'A', d: [dx, dy] }            pont és neve (nev: '' → csak a pont; d nélkül kifelé tolva)
//   { t: 'tx', at: 'AB' | 'A' | [x, y], s: '10 cm', d: [dx, dy] | o: 34, m: 40 }  felirat (o: a szakasztól kifelé ennyi px)
//   { t: 'der', p: 'ACB', s: 28 }                         derékszögjel a középső pontnál
//   { t: 'iv', p: 'BAC', ivr: 52, nev: 'α', n: 1, fill }  szögív a középső pontnál (ivr: sugár px-ben, n: 2 → dupla ív), nev a szögfelezőn
//   { t: 'vonas', p: 'AB', n: 1 }                         egyenlő szakaszok jele (n kis vonás a felezőpontnál)
//   { t: 'kor', o: 'O', sug: 5, fill, huz }               kör (sug: sugár matematikai egységben)
//   { t: 'negyzet', p: 'AB', fill, nev: 'c²' }            négyzet az AB oldalra, a középponttal ellentétes oldalon
//   { t: 'pontsor', p: 'ABCA', lep: 1, m: 10 }            pöttyök a töröttvonalon lep távolságonként (kötél csomói)
//   { t: 'raw', html: (X, k) => '<…svg…>' }               bármi más: X([x, y]) → [svgx, svgy], k: px / egység
//   Kimenet: svg szöveg (A.abra-hoz). A rajz(o).X és .k a további számoláshoz: rajzAdat(o).
// atdarabolas(o)  a Pitagorasz-tétel átdarabolásos bizonyítása: (a + b) oldalú négyzet, négy derékszögű háromszög.
//   Kulcsok: keret (látszik), belso (a középső négyzet kitöltése), t1 … t4 (a háromszögek; t1-en és t2-n „c” felirat), c2 (a c² felirat),
//   a2, b2 (a két négyzet a háromszögek elmozdítása után), jel (az oldalak a, b felosztása – eltolás előtt rejtsd el). Mozgatás: cs(id, { mozgat: G.atdarabolasMozgas(o) })
// ronkok(o)       a 2021. máj. emelt 9. farönkjei a raktér keresztmetszetében: 9 sor (10, 9, 10, …).
//   Kulcsok: rakter (látszik), s1 (látszik) … s9 (a sorok), hsz (a szabályos háromszög a középpontok között), m (a magassága), fel (9 sor magassága)
// Számolás: felezo(P, Q), oszt(P, Q, t), tav(P, Q), talp(P, A, B) (merőleges talppontja), metsz(P1, P2, Q1, Q2) (két egyenes),
//   sulypont, koreirt (a köré írt kör középpontja), beirt (→ { I, r }), magassagpont – mind [x, y] pontokkal.
const A = require('../../../engine/abrak');

const VON = A.VON, INK = A.INK, TON = A.TON;
const SZIN = { kek: TON.blue, piros: TON.red, zold: TON.green, sarga: TON.amber, lila: TON.purple, cian: TON.cyan, szurke: '#8a94b0', fekete: VON };
const FILL = { kek: '#dbe5ff', piros: '#fde0e4', zold: '#d3f2e3', sarga: '#fff0c2', lila: '#ebe3ff', szurke: '#eef1f8', cian: '#d6f1f8' };
const col = (c) => SZIN[c] || c || VON;
const fil = (c) => (c ? FILL[c] || c : 'none');
const f1 = (v) => Math.round(v * 10) / 10;

function nevek(p) {
  if (Array.isArray(p)) return p;
  return p.includes(' ') ? p.split(' ').filter(Boolean) : [...p];
}

function rajzAdat(o) {
  const P = o.pontok || {};
  const pt = (p) => (Array.isArray(p) ? p : P[p]);
  const lista = (p) => (typeof p === 'string' && P[p] ? [p] : nevek(p)).map((n) => { const q = pt(n); if (!q) throw new Error('abrak112: nincs ilyen pont: ' + n); return q; });
  const E = o.e || [];
  // kiterjedés (matematikai egységben)
  const bb = [];
  Object.values(P).forEach((q) => bb.push(q));
  const kp0 = o.kozep || (() => { const v = Object.values(P); return [v.reduce((s, q) => s + q[0], 0) / v.length, v.reduce((s, q) => s + q[1], 0) / v.length]; })();
  const negyzetPontok = (e) => {
    const [p, q] = lista(e.p), dx = q[0] - p[0], dy = q[1] - p[1];
    let n = [-dy, dx];
    const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const kp = e.kozep || kp0;
    if ((kp[0] - m[0]) * n[0] + (kp[1] - m[1]) * n[1] > 0) n = [dy, -dx];
    return [p, q, [q[0] + n[0], q[1] + n[1]], [p[0] + n[0], p[1] + n[1]]];
  };
  const kiPontok = (e) => { const [p, q] = lista(e.p), [t0, t1] = e.ki || [0, 1];
    return [[p[0] + (q[0] - p[0]) * t0, p[1] + (q[1] - p[1]) * t0], [p[0] + (q[0] - p[0]) * t1, p[1] + (q[1] - p[1]) * t1]]; };
  E.forEach((e) => {
    if (e.t === 'kor') { const c = pt(e.o); bb.push([c[0] - e.sug, c[1] - e.sug], [c[0] + e.sug, c[1] + e.sug]); }
    if (e.t === 'negyzet') negyzetPontok(e).forEach((q) => bb.push(q));
    if (e.t === 'sz' && e.ki) kiPontok(e).forEach((q) => bb.push(q));
  });
  (o.extra || []).forEach((q) => bb.push(q));
  const x0 = Math.min(...bb.map((q) => q[0])), x1 = Math.max(...bb.map((q) => q[0]));
  const y0 = Math.min(...bb.map((q) => q[1])), y1 = Math.max(...bb.map((q) => q[1]));
  const W = o.sz || 600, pad = o.pad ?? 56, hmax = o.hmax || 460;
  let k = (W - 2 * pad) / Math.max(1e-9, x1 - x0);
  if ((y1 - y0) * k > hmax - 2 * pad) k = (hmax - 2 * pad) / Math.max(1e-9, y1 - y0);
  const H = Math.round((y1 - y0) * k + 2 * pad);
  const ox = (W - (x1 - x0) * k) / 2;
  const X = (q) => { const r = pt(q); return [f1(ox + (r[0] - x0) * k), f1(pad + (y1 - r[1]) * k)]; };
  const KP = X(kp0);
  const egys = (v) => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
  const kifele = (sx, sy, tav) => { const u = egys([sx - KP[0], sy - KP[1]]); return [sx + u[0] * tav, sy + u[1] * tav]; };

  let body = '';
  const add = (e, s) => { body += A.resz(e.k || 'alap', s, e.r); };
  E.forEach((e) => {
    const c = col(e.c);
    if (e.t === 'sok') {
      const L = lista(e.p).map(X), d = 'M' + L.map((q) => q.join(' ')).join('L') + 'Z';
      add(e, e.huz ? `<path d="${d}" fill="${fil(e.fill)}" stroke="none"/>` + A.huz(d, c, e.w || 5)
        : `<path d="${d}" fill="${fil(e.fill)}" stroke="${e.c === 'nincs' ? 'none' : c}" stroke-width="${e.w || 5}" stroke-linejoin="round"${e.op ? ` fill-opacity="${e.op}"` : ''}/>`);
    } else if (e.t === 'sz') {
      const [p, q] = (e.ki ? kiPontok(e) : lista(e.p)).map(X), d = `M${p.join(' ')}L${q.join(' ')}`;
      const huz = e.huz ?? (!!e.r && !e.szagg);
      add(e, e.szagg ? `<path d="${d}" stroke="${c}" stroke-width="${e.w || 4}" stroke-dasharray="14 10" stroke-linecap="round" fill="none"/>`
        : huz ? A.huz(d, c, e.w || 5) : `<path d="${d}" stroke="${c}" stroke-width="${e.w || 5}" stroke-linecap="round" fill="none"/>`);
    } else if (e.t === 'pt') {
      const [sx, sy] = X(e.p), nev = e.nev ?? (Array.isArray(e.p) ? '' : e.p);
      const [lx, ly] = e.d ? [sx + e.d[0], sy + e.d[1]] : kifele(sx, sy, 32);
      add(e, `<circle cx="${sx}" cy="${sy}" r="${e.rr || 7}" fill="${e.c ? c : INK}"/>` + (nev ? A.tx(f1(lx), f1(ly), nev, e.m || 40, { c: e.c ? c : INK, halo: true }) : ''));
    } else if (e.t === 'tx') {
      let sx, sy;
      if (Array.isArray(e.at)) [sx, sy] = X(e.at);
      else { const L = lista(e.at).map(X); sx = L.reduce((s, q) => s + q[0], 0) / L.length; sy = L.reduce((s, q) => s + q[1], 0) / L.length;
        if (L.length === 2 && e.o) { const v = [L[1][0] - L[0][0], L[1][1] - L[0][1]]; let n = egys([-v[1], v[0]]);
          if ((sx - KP[0]) * n[0] + (sy - KP[1]) * n[1] < 0) n = [-n[0], -n[1]]; sx += n[0] * e.o; sy += n[1] * e.o; } }
      if (e.d) { sx += e.d[0]; sy += e.d[1]; }
      add(e, A.tx(f1(sx), f1(sy), e.s, e.m || 38, { c: e.c ? c : INK, halo: e.halo !== false, a: e.a }));
    } else if (e.t === 'der') {
      const [p, v, q] = lista(e.p).map(X), s = e.s || 28, u1 = egys([p[0] - v[0], p[1] - v[1]]), u2 = egys([q[0] - v[0], q[1] - v[1]]);
      const a = [v[0] + u1[0] * s, v[1] + u1[1] * s], b = [a[0] + u2[0] * s, a[1] + u2[1] * s], cc = [v[0] + u2[0] * s, v[1] + u2[1] * s];
      add(e, `<path d="M${a.map(f1).join(' ')}L${b.map(f1).join(' ')}L${cc.map(f1).join(' ')}" fill="none" stroke="${c}" stroke-width="4"/>`
        + `<circle cx="${f1(v[0] + (u1[0] + u2[0]) * s * 0.5)}" cy="${f1(v[1] + (u1[1] + u2[1]) * s * 0.5)}" r="4" fill="${c}"/>`);
    } else if (e.t === 'iv') {
      const [p, v, q] = lista(e.p).map(X), r = e.ivr || 52, u1 = egys([p[0] - v[0], p[1] - v[1]]), u2 = egys([q[0] - v[0], q[1] - v[1]]);
      const cr = u1[0] * u2[1] - u1[1] * u2[0], sw = cr > 0 ? 1 : 0;
      let s = '';
      for (let i = 0; i < (e.n || 1); i++) {
        const rr = r + i * 12, a = [v[0] + u1[0] * rr, v[1] + u1[1] * rr], b = [v[0] + u2[0] * rr, v[1] + u2[1] * rr];
        if (i === 0 && e.fill) s += `<path d="M${v.join(' ')}L${a.map(f1).join(' ')}A${rr} ${rr} 0 0 ${sw} ${b.map(f1).join(' ')}Z" fill="${fil(e.fill)}" stroke="none"/>`;
        s += `<path d="M${a.map(f1).join(' ')}A${rr} ${rr} 0 0 ${sw} ${b.map(f1).join(' ')}" fill="none" stroke="${c}" stroke-width="4"/>`;
      }
      if (e.nev) { const bi = egys([u1[0] + u2[0], u1[1] + u2[1]]), t = r + (e.n || 1) * 12 + (e.tav || 22);
        s += A.tx(f1(v[0] + bi[0] * t), f1(v[1] + bi[1] * t), e.nev, e.m || 36, { c, halo: true }); }
      add(e, s);
    } else if (e.t === 'vonas') {
      const [p, q] = lista(e.p).map(X), u = egys([q[0] - p[0], q[1] - p[1]]), n = [-u[1], u[0]], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      let s = ''; const db = e.n || 1;
      for (let i = 0; i < db; i++) { const t = (i - (db - 1) / 2) * 10, cx = m[0] + u[0] * t, cy = m[1] + u[1] * t;
        s += `<path d="M${f1(cx - n[0] * 13)} ${f1(cy - n[1] * 13)}L${f1(cx + n[0] * 13)} ${f1(cy + n[1] * 13)}" stroke="${e.c ? c : VON}" stroke-width="4" stroke-linecap="round"/>`; }
      add(e, s);
    } else if (e.t === 'kor') {
      const [cx, cy] = X(e.o), r = f1(e.sug * k), d = `M${f1(cx + r)} ${cy}A${r} ${r} 0 1 0 ${f1(cx - r)} ${cy}A${r} ${r} 0 1 0 ${f1(cx + r)} ${cy}`;
      add(e, (e.fill ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fil(e.fill)}"${e.op ? ` fill-opacity="${e.op}"` : ''}/>` : '')
        + (e.huz ?? !!e.r ? A.huz(d, c, e.w || 5) : `<path d="${d}" fill="none" stroke="${c}" stroke-width="${e.w || 5}"${e.szagg ? ' stroke-dasharray="14 10"' : ''}/>`));
    } else if (e.t === 'negyzet') {
      const L = negyzetPontok(e).map(X), d = 'M' + L.map((q) => q.join(' ')).join('L') + 'Z';
      const m = [(L[0][0] + L[2][0]) / 2, (L[0][1] + L[2][1]) / 2];
      add(e, `<path d="${d}" fill="${fil(e.fill || 'sarga')}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>` + (e.nev ? A.tx(f1(m[0]), f1(m[1]), e.nev, e.m || 44, { c }) : ''));
    } else if (e.t === 'pontsor') {
      const L = lista(e.p); let s = '', mar = 0;
      for (let i = 0; i < L.length - 1; i++) {
        const p = L[i], q = L[i + 1], len = Math.hypot(q[0] - p[0], q[1] - p[1]);
        for (let t = mar; t < len - 1e-9; t += e.lep || 1) { const [sx, sy] = X([p[0] + (q[0] - p[0]) * t / len, p[1] + (q[1] - p[1]) * t / len]);
          s += `<circle cx="${sx}" cy="${sy}" r="${e.m || 10}" fill="${c}" stroke="#fff" stroke-width="3"/>`; mar = t + (e.lep || 1) - len; }
        if (mar < 0) mar = 0;
      }
      add(e, s);
    } else if (e.t === 'raw') add(e, e.html(X, k));
  });
  return { svg: A.svg(W, H, body), X, k, W, H };
}
const rajz = (o) => rajzAdat(o).svg;

// ---- A Pitagorasz-tétel átdarabolásos bizonyítása ----
function atdAdat(o = {}) {
  const a = o.a || 3, b = o.b || 4, s = a + b, W = o.sz || 560, pad = 50, k = (W - 2 * pad) / s;
  const X = (x, y) => [f1(pad + x * k), f1(pad + (s - y) * k)];
  const poly = (L, fill, kulcs, r) => A.resz(kulcs, `<path d="M${L.map((q) => X(...q).join(' ')).join('L')}Z" fill="${fill}" stroke="${VON}" stroke-width="4" stroke-linejoin="round"/>`, r);
  return { a, b, s, W, pad, k, X, poly };
}
function atdarabolas(o = {}) {
  const { a, b, s, W, k, X, poly } = atdAdat(o);
  const H = W;
  let body = A.resz('keret', `<rect x="${X(0, s)[0]}" y="${X(0, s)[1]}" width="${f1(s * k)}" height="${f1(s * k)}" fill="#ffffff" stroke="${VON}" stroke-width="6"/>`);
  // a középső c² (a négy háromszög között)
  body += A.resz('belso', `<path d="M${[[a, 0], [s, a], [b, s], [0, b]].map((q) => X(...q).join(' ')).join('L')}Z" fill="${FILL.sarga}" stroke="none"/>`, o.belsoRejt);
  const cl = (x, y) => { const q = X(x, y); return A.tx(q[0], q[1], 'c', 34, { c: TON.red }); };
  body += poly([[0, 0], [a, 0], [0, b]], FILL.kek, 't1').replace('</g>', cl(a / 2 - 0.35, b / 2 - 0.35) + '</g>');
  body += poly([[s, 0], [s, a], [a, 0]], FILL.zold, 't2').replace('</g>', cl((s + a) / 2 + 0.3, a / 2 - 0.45) + '</g>');
  body += poly([[s, s], [b, s], [s, a]], FILL.lila, 't3');
  body += poly([[0, s], [0, b], [b, s]], FILL.piros, 't4');
  const c = X(s / 2, s / 2);
  body += A.resz('c2', A.tx(c[0], c[1], 'c²', 64, { c: TON.amber }), true);
  // a felosztás jelei a négyzet oldalain
  const t = (x, y, sz, dx, dy) => { const q = X(x, y); return A.tx(f1(q[0] + dx), f1(q[1] + dy), sz, 36, { c: TON.blue }); };
  body += A.resz('jel', t(a / 2, 0, 'a', 0, 26) + t(a + b / 2, 0, 'b', 0, 26) + t(s, a / 2, 'a', 26, 0) + t(s, a + b / 2, 'b', 26, 0)
    + t(s - a / 2, s, 'a', 0, -26) + t(b / 2, s, 'b', 0, -26) + t(0, s - a / 2, 'a', -26, 0) + t(0, b / 2, 'b', -26, 0), true);
  const a2 = X(a / 2, a / 2), b2 = X(a + b / 2, a + b / 2);
  body += A.resz('a2', `<rect x="${X(0, a)[0]}" y="${X(0, a)[1]}" width="${f1(a * k)}" height="${f1(a * k)}" fill="${FILL.sarga}" stroke="${TON.amber}" stroke-width="4"/>` + A.tx(a2[0], a2[1], 'a²', 54, { c: TON.amber }), true);
  body += A.resz('b2', `<rect x="${X(a, s)[0]}" y="${X(a, s)[1]}" width="${f1(b * k)}" height="${f1(b * k)}" fill="${FILL.sarga}" stroke="${TON.amber}" stroke-width="4"/>` + A.tx(b2[0], b2[1], 'b²', 60, { c: TON.amber }), true);
  return A.svg(W, H, body);
}
// a második elrendezés: t1 fel a-val, t3 balra b-vel, t4 jobbra a-val és le b-vel (svg px-ben)
function atdarabolasMozgas(o = {}) {
  const { a, b, k } = atdAdat(o);
  return { t1: [0, f1(-a * k)], t3: [f1(-b * k), 0], t4: [f1(a * k), f1(b * k)] };
}

// ---- 2021. máj. emelt 9.: farönkök a raktérben (2,4 m × 2 m keresztmetszet, 24 cm átmérő) ----
function ronkok(o = {}) {
  const W = o.sz || 560, padL = 96, padR = 120, k = (W - padL - padR) / 240, H = Math.round(200 * k + 80);
  const X = (x, y) => [f1(padL + x * k), f1(50 + (200 - y) * k)];
  const r = 12, h = 12 * Math.sqrt(3);
  let body = A.resz('rakter', `<rect x="${X(0, 200)[0]}" y="${X(0, 200)[1]}" width="${f1(240 * k)}" height="${f1(200 * k)}" fill="#f6f8fd" stroke="${VON}" stroke-width="5"/>`
    + A.tx(X(120, 200)[0], X(120, 200)[1] - 24, '240 cm', 30, { c: '#5a6478' }) + A.tx(X(240, 100)[0] + 12, X(240, 100)[1], '200 cm', 30, { c: '#5a6478', a: 'start' }));
  for (let i = 0; i < 9; i++) {
    const y = r + i * h, n = i % 2 === 0 ? 10 : 9, x0 = i % 2 === 0 ? r : 2 * r;
    let s = '';
    for (let j = 0; j < n; j++) { const [cx, cy] = X(x0 + j * 2 * r, y); s += `<circle cx="${cx}" cy="${cy}" r="${f1(r * k - 1.5)}" fill="#e9c88f" stroke="#9a6a2a" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${f1(r * k * 0.45)}" fill="none" stroke="#c39a5a" stroke-width="2"/>`; }
    body += A.resz('s' + (i + 1), s, i > 0 && !o.mind);
  }
  const P = X(r, r), Q = X(3 * r, r), R = X(2 * r, r + h), T = X(2 * r, r);
  body += A.resz('hsz', `<path d="M${P.join(' ')}L${Q.join(' ')}L${R.join(' ')}Z" fill="none" stroke="${TON.red}" stroke-width="5"/>`
    + [P, Q, R].map((q) => `<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="${TON.red}"/>`).join(''), true);
  body += A.resz('m', `<path d="M${R.join(' ')}L${T.join(' ')}" stroke="${TON.blue}" stroke-width="5" stroke-dasharray="8 6"/>`, true);
  const xb = X(0, 0)[0] - 20, yb0 = X(0, 0)[1], yb1 = X(0, 24 + 8 * h)[1];
  body += A.resz('fel', `<path d="M${xb + 10} ${yb0}H${xb}V${f1(yb1)}H${xb + 10}" fill="none" stroke="${TON.purple}" stroke-width="4"/>`
    + A.tx(xb - 10, f1((yb0 + yb1) / 2), '≈190', 30, { c: TON.purple, a: 'end' }), true);
  return A.svg(W, H, body);
}

// ---- számolás a koordinátákkal ----
const felezo = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
const oszt = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
const tav = (P, Q) => Math.hypot(Q[0] - P[0], Q[1] - P[1]);
function talp(P, A1, B1) { const d = [B1[0] - A1[0], B1[1] - A1[1]], t = ((P[0] - A1[0]) * d[0] + (P[1] - A1[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2); return oszt(A1, B1, t); }
function metsz(P1, P2, Q1, Q2) {
  const d1 = [P2[0] - P1[0], P2[1] - P1[1]], d2 = [Q2[0] - Q1[0], Q2[1] - Q1[1]], den = d1[0] * d2[1] - d1[1] * d2[0];
  const t = ((Q1[0] - P1[0]) * d2[1] - (Q1[1] - P1[1]) * d2[0]) / den; return oszt(P1, P2, t);
}
const sulypont = (P, Q, R) => [(P[0] + Q[0] + R[0]) / 3, (P[1] + Q[1] + R[1]) / 3];
function koreirt(P, Q, R) { const m1 = felezo(P, Q), m2 = felezo(Q, R); return metsz(m1, [m1[0] - (Q[1] - P[1]), m1[1] + (Q[0] - P[0])], m2, [m2[0] - (R[1] - Q[1]), m2[1] + (R[0] - Q[0])]); }
function beirt(P, Q, R) { const a = tav(Q, R), b = tav(P, R), c = tav(P, Q), s = a + b + c;
  const I = [(a * P[0] + b * Q[0] + c * R[0]) / s, (a * P[1] + b * Q[1] + c * R[1]) / s];
  const T = Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2; return { I, r: T / (s / 2) }; }
function magassagpont(P, Q, R) { return metsz(P, talp(P, Q, R), Q, talp(Q, P, R)); }

module.exports = { rajz, rajzAdat, atdarabolas, atdarabolasMozgas, ronkok, nevek, felezo, oszt, tav, talp, metsz, sulypont, koreirt, beirt, magassagpont };
