// 14. Térgeometria – közös térbeli (és síkbeli) rajzoló a témakör minden videójához. Az engine-t nem módosítja; kész svg-t ad az `abra` elemhez.
//   const T = require('../../ter');
//   const H = T.teglatest(4, 3, 2);                                   // { P, lapok, betuk }
//   const F = T.ter({ W: 600, P: H.P }, [T.test(H), ...H.betuk, { t: 'szak', k: 'd', r: true, a: 'A', b: 'G', szin: 'red' }]);
//   …   show: [T.TR('t', F, 'az ABCDEFGH téglatest'), cs('t', { mutat: ['d'] })]
// VETÍTÉS: merőleges vetítés, kissé fölülről. x jobbra, y hátrafelé, z felfelé. ter(o, L): o: { W: szélesség px (alap 600), hmax: legnagyobb magasság px (alap 520; ha kell, W csökken),
//   P: névvel ellátott térbeli pontok, yaw: elforgatás a függőleges tengely körül fokban (alap 24), tilt: rálátás szöge fokban (alap 18), pad: margó px (alap 40; a szélső feliratoknak magától is nő), bb: [plusz térbeli pontok, amelyek férjenek bele] }
// sik(o, L): ugyanez SÍKBAN (pontok: [x, y]), ugyanazokkal az elemekkel – a kiemelt háromszöghöz, síkmetszethez, testhálóhoz.
// Az ábra mérete magától igazodik a rajzhoz (nem kell bb-t számolni). Fehér kártyára rajzol.
// MINDEN ELEMNÉL: k: kulcs, r: true = kezdetben rejtett (az r itt CSAK ezt jelenti, a sugár neve: sug).
//   { t: 'szak', a, b, szin, w, szagg, ki: [e1, e2] }      szakasz (szagg: true → szaggatott; ki: meghosszabbítás egységben)
//   { t: 'nyil', a, b, szin, w }      { t: 'meret', a, b, nev, tav, szin, m }   méretnyíl a szakasz mellett (tav: px-eltolás, előjele az oldal; alap 34)
//   { t: 'old', a, b, nev, tav, d, szin, m }               felirat a szakasz közepénél, tav px-re merőlegesen (alap 28; negatív: a másik oldalon); d: további px-eltolás
//   { t: 'pont', p, nev, d, dd, szin, m, pr }              d: 'f','l','b','j','fb','fj','lb','lj' vagy fok; pr: 0 → csak felirat
//   { t: 'szog', c, a, b, nev, szin, iv: px, m, ld }       szög a térben is helyes ívvel;   { t: 'derek', c, a, b, m, szin }  derékszögjel a szög síkjában
//   { t: 'lap', p: [pontok], fill, szin | false, op, w }   kitöltött sokszög (síkmetszet, kiemelt háromszög)
//   { t: 'tx', p, s, d: [dx, dy], szin, m, a }             { t: 'vonas', a, b, n }  egyenlő szakaszok jele      { t: 'html', s: (X) => '…' }  nyers svg; X(p) = [x, y] px
//   { t: 'kor', c, sug, n: [normálvektor; alap: függőleges], fill, op, szin, w, szagg, felhatso: true → a hátsó fele szaggatott }
//   { t: 'iv', c, sug, t1, t2, n, szin, w, szagg }         { t: 'cikk', c, sug, t1, t2, n, fill, op, szin }  körív, körcikk (fok; síkban x-tengelytől, az óramutatóval ellentétesen)
//   { t: 'test', P?, lapok, fill, op, szin, w, atlatszo }  konvex soklap: a takart élek maguktól szaggatottak (atlatszo: false → nem látszanak); rövidebben: T.test(X, { … })
//   { t: 'forgas', c: [x, y, z], prof: [[sug, z], …], u: tengelyirány (alap [0, 0, 1]), fill, op, szin, w, takart: false → a hátsó ívek nélkül, nyitott: true → a teteje nyitott (belül sötétebb) }
//       forgástest a profilból (z a tengely mentén c-től mérve): henger [[r,0],[r,m]], kúp [[r,0],[0,m]], csonka kúp [[R,0],[r,m]], ceruza [[r,0],[r,8],[0,10]]
//   { t: 'gomb', c, sug, fel: 'fent' | 'lent' (félgömb), fill, op, szin, w, egyenlito: false }
// Kész testek: teglatest(a, b, c), kocka(a), hasab(alap[[x, y], …], m, nevek), szabalyosHasab(n, a, m), gula(alap, csucs, nevek), szabalyosGula(n, a, m), csonkaGula(n, A, a, m)
//   mind: { P, lapok, betuk } – a szabályosak alapjának közepe az origó (P.O), a csúcs P.S (az alapcsúcsok A, B, C, …; a fedőlapé tovább az ábécében, csonkagúlánál A₁, B₁, …).
//   henger(r, m, o), kup(r, m, o), csonkaKup(R, r, m, o) → kész 'forgas' elem (o: c, u, fill, k, r, …); fordított kúp (pohár): { t: 'forgas', prof: [[0, 0], [r, m]] }
// Testhálók (síkban, elemlista a sik()-hez): haloTeglatest(a, b, c), haloHenger(r, m), haloKup(r, a), haloGula(n, a, mo) (mo: oldallap magassága)
// Segéd: koz(p, q, t) pont a szakaszon (alap: felező), tav(p, q), hu(szám, tizedes) magyar szám, M3 = 'm³' jelek helyett írj 'cm³' karaktert (ne <sup>-ot) az ábrán. Alsó index az ábrán: r<sub>1</sub> jó (tspan lesz belőle).
// Lap/háromszög kiemelésénél a feliratot a lap UTÁN tedd a listába. A kilógó és az egymásra csúszó feliratokra a konzolon figyelmeztet.
const A = require('../../engine/abrak');

const RAD = Math.PI / 180, BLUE = '#2b5ce6';
const SZIN = (s) => (s == null ? A.VON || '#43507a' : s === 'ink' ? '#0f1b3d' : s === 'szurke' ? '#8a94ad' : A.TON[s] || s);
const TOLT = (s) => (A.C && A.C[s]) || { piros: '#f4a3ad', kek: '#9db8ff', zold: '#9fe0c0', sarga: '#ffdf80', lila: '#cdb8ff', feher: '#ffffff', szurke: '#dfe5f3', viz: '#8fd0ff', barna: '#e2c79c' }[s] || s;
const v3 = (p) => [p[0], p[1], p[2] || 0];
const add = (a, b, t = 1) => a.map((x, i) => x + b[i] * t), sub = (a, b) => a.map((x, i) => x - b[i]);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = (a) => Math.sqrt(dot(a, a)), unit = (a) => { const l = len(a); if (l < 1e-12) throw new Error('Nullvektor az ábrán'); return a.map((x) => x / l); };
const koz = (p, q, t = 0.5) => p.map((x, i) => x + ((q[i] || 0) - x) * t);
const tav = (p, q) => len(sub(v3(p), v3(q)));
const hu = (v, t = 2) => String(+v.toFixed(t)).replace('.', ',').replace('-', '−');
const IRANY = { f: 90, l: 270, b: 180, j: 0, fb: 135, bf: 135, fj: 45, jf: 45, lb: 225, bl: 225, lj: 315, jl: 315 };
const f1 = (x) => Math.round(x * 10) / 10;

function rajzol(o, L, N) {
  const P = o.P || {}, pt = (p) => { if (typeof p !== 'string') return v3(p); if (!P[p]) throw new Error('Nincs ilyen pont: ' + p); return v3(P[p]); };
  const { right, up, view } = N, PR = (p) => [dot(p, right), dot(p, up)];
  L = L.flat(9).filter(Boolean);
  L.forEach((e) => { if (e.r != null && typeof e.r !== 'boolean') throw new Error(`ter.js: az r mező csak true/false lehet (rejtett), a sugár neve: sug (${e.t})`); });
  // körív a térben: c + sug·(e1 cos + e2 sin); az e1–e2 bázis a síkban az x–y tengely, így a t1, t2 fokok természetesek
  const bazis = (n) => { const u = unit(n || [0, 0, 1]); if (Math.abs(u[2]) > 0.999999) return [[1, 0, 0], [0, u[2] > 0 ? 1 : -1, 0]]; const e1 = unit(cross([0, 0, 1], u)); return [e1, cross(u, e1)]; };
  const ivP = (c, sug, [e1, e2], t1, t2) => { const n = Math.max(6, Math.ceil(Math.abs(t2 - t1) / 5)), R = []; for (let i = 0; i <= n; i++) { const t = (t1 + (t2 - t1) * i / n) * RAD; R.push(add(add(c, e1, sug * Math.cos(t)), e2, sug * Math.sin(t))); } return R; };

  // 1. minden elemet térbeli vonalláncokra bontunk (a méret ezekből adódik)
  const PRIM = [];   // { e, ut: [{ p: [3D…], zart, fill, op, szin, w, szagg }], fel: [{ p, s, d, … }], egyeb }
  const forgas = (e) => {
    const c = pt(e.c || [0, 0, 0]), u = unit(e.u || [0, 0, 1]), B = bazis(u), pr = e.prof, ut = [], [e1, e2] = B, szin = e.szin || 'blue', w = e.w || 5, hatso = e.takart === false ? null : { szin, w: 3.5, szagg: true };
    const kozep = pr.map(([, z]) => add(c, u, z)), ell = (i, a, b) => ivP(kozep[i], pr[i][0], B, a, b), uv = dot(u, view);
    const fo = Math.atan2(dot(e2, view), dot(e1, view)) / RAD, d1 = Math.hypot(dot(e1, view), dot(e2, view));
    // a palástdarab látható szögtartománya: |t − fo| < fel (0: semmi, 180: minden)
    const fel = pr.slice(1).map(([r2, z2], i) => { const [r1, z1] = pr[i], h = z2 - z1, C = (r1 - r2) * uv, D = h * d1; if (Math.abs(D) < 1e-9) return C > 0 ? 180 : 0; const q = -C / D; return q <= -1 ? 180 : q >= 1 ? 0 : Math.acos(q) / RAD; });
    const kit = { fill: e.fill || 'kek', op: e.op == null ? 0.35 : e.op };
    const hull = [];   // kitöltés: a palástdarabok és a körlapok vetületének burka szakaszonként
    fel.forEach((_, i) => { const pts = [...(pr[i][0] ? ell(i, 0, 355) : [kozep[i]]), ...(pr[i + 1][0] ? ell(i + 1, 0, 355) : [kozep[i + 1]])]; hull.push(pts); });
    ut.push({ burok: hull, ...kit });
    const n = pr.length - 1, veg = (i) => (i === 0 ? uv < -1e-9 : i === n ? uv > 1e-9 : false);
    pr.forEach(([sug], i) => { if (!sug) return;
      if (veg(i) && (i === n || i === 0)) { if (e.nyitott && i === n) ut.push({ p: ell(i, 0, 360), zart: true, fill: '#0f1b3d', op: 0.08 }); ut.push({ p: ell(i, fo - 180, fo + 180), szin, w }); return; }
      const f = Math.max(i > 0 ? fel[i - 1] : 0, i < n ? fel[i] : 0);
      if (f > 0) ut.push({ p: ell(i, fo - f, fo + f), szin, w });
      if (f < 180 && hatso) ut.push({ p: ell(i, fo + f, fo + 360 - f), ...hatso });
    });
    fel.forEach((f, i) => { if (f <= 0 || f >= 180) return; [fo - f, fo + f].forEach((t) => { const q = (j) => ivP(kozep[j], pr[j][0], B, t, t)[0]; ut.push({ p: [q(i), q(i + 1)], szin, w }); }); });
    return ut;
  };
  const gomb = (e) => {
    const c = pt(e.c || [0, 0, 0]), s = e.sug, szin = e.szin || 'blue', w = e.w || 5, K = [right, up], ut = [], kit = { fill: e.fill || 'kek', op: e.op == null ? 0.35 : e.op };
    const t0 = e.fel === 'lent' ? -180 : 0, B = bazis([0, 0, 1]), fo = Math.atan2(dot(B[1], view), dot(B[0], view)) / RAD;
    if (!e.fel) { ut.push({ p: ivP(c, s, K, 90, 450), szin, w, ...kit });
      if (e.egyenlito !== false) ut.push({ p: ivP(c, s, B, fo - 90, fo + 90), szin, w: 3.5 }, { p: ivP(c, s, B, fo + 90, fo + 270), szin, w: 3, szagg: true });
    } else { const korv = ivP(c, s, K, t0, t0 + 180); ut.push({ burok: [[...korv, ...ivP(c, s, B, 0, 355)]], ...kit }, { p: korv, szin, w }, { p: ivP(c, s, B, fo - 90, fo + 90), szin, w });
      ut.push(e.fel === 'lent' ? { p: ivP(c, s, B, fo + 90, fo + 270), szin, w } : { p: ivP(c, s, B, fo + 90, fo + 270), szin, w: 3.5, szagg: true }); }
    return ut;
  };
  const test = (e) => {
    const Q = e.P || P, q = (n) => (typeof n === 'string' ? (Q[n] ? v3(Q[n]) : pt(n)) : v3(n)), kp = {}, szin = e.szin || 'blue', w = e.w || 5, ut = [];
    const pts = e.lapok.flat().map(q), kozep = pts.reduce((a, b) => add(a, b), [0, 0, 0]).map((x) => x / pts.length);
    const lat = e.lapok.map((l) => { const p = l.map(q); let n = [0, 0, 0]; p.forEach((x, i) => { n = add(n, cross(x, p[(i + 1) % p.length])); }); if (dot(n, sub(p[0], kozep)) < 0) n = n.map((x) => -x); return dot(n, view) > 1e-9 * len(n); });
    e.lapok.forEach((l, i) => { if (lat[i]) ut.push({ p: l.map(q), zart: true, fill: e.fill || 'kek', op: e.op == null ? 0.3 : e.op }); l.forEach((a, j) => { const b = l[(j + 1) % l.length], id = [q(a).join(), q(b).join()].sort().join('|'); (kp[id] = kp[id] || { a: q(a), b: q(b), l: false }).l = kp[id].l || lat[i]; }); });
    const E = Object.values(kp); E.filter((x) => !x.l && e.atlatszo !== false).forEach((x) => ut.push({ p: [x.a, x.b], szin, w: 3.5, szagg: true })); E.filter((x) => x.l).forEach((x) => ut.push({ p: [x.a, x.b], szin, w }));
    return ut;
  };
  L.forEach((e) => {
    const x = { e, ut: [], fel: [] }, st = { szin: e.szin, w: e.w || 5, szagg: e.szagg };
    switch (e.t) {
      case 'szak': { let a = pt(e.a), b = pt(e.b); if (e.ki) { const u = unit(sub(b, a)); a = add(a, u, -e.ki[0]); b = add(b, u, e.ki[1]); } x.ut.push({ p: [a, b], ...st }); break; }
      case 'nyil': case 'meret': case 'old': case 'vonas': x.ab = [pt(e.a), pt(e.b)]; x.ut.push({ p: x.ab, lathatatlan: true }); break;
      case 'pont': case 'tx': x.p = pt(e.p); x.ut.push({ p: [x.p], lathatatlan: true }); break;
      case 'szog': case 'derek': x.cab = [pt(e.c), pt(e.a), pt(e.b)]; x.ut.push({ p: [x.cab[0]], lathatatlan: true }); break;
      case 'lap': x.ut.push({ p: e.p.map(pt), zart: true, fill: e.fill || 'sarga', op: e.op == null ? 0.6 : e.op, ...(e.szin === false ? {} : { szin: e.szin || 'amber', w: e.w || 5 }) }); break;
      case 'kor': { const c = pt(e.c), B = bazis(e.n), fo = Math.atan2(dot(B[1], view), dot(B[0], view)) / RAD, s = { szin: e.szin || 'blue', w: e.w || 5, szagg: e.szagg };
        if (e.fill) x.ut.push({ p: ivP(c, e.sug, B, 0, 360), zart: true, fill: e.fill, op: e.op == null ? 0.5 : e.op });
        if (e.felhatso) x.ut.push({ p: ivP(c, e.sug, B, fo - 90, fo + 90), ...s }, { p: ivP(c, e.sug, B, fo + 90, fo + 270), ...s, szagg: true, w: 3.5 }); else x.ut.push({ p: ivP(c, e.sug, B, 90, 450), ...s }); break; }
      case 'iv': case 'cikk': { let t2 = e.t2; while (t2 <= e.t1) t2 += 360; const c = pt(e.c), p = ivP(c, e.sug, bazis(e.n), e.t1, t2);
        if (e.t === 'iv') x.ut.push({ p, ...st }); else x.ut.push({ p: [c, ...p], zart: true, fill: e.fill || 'sarga', op: e.op == null ? 0.7 : e.op, szin: e.szin || 'amber', w: e.w || 5 }); break; }
      case 'test': x.ut = test(e); break;
      case 'forgas': x.ut = forgas(e); break;
      case 'gomb': x.ut = gomb(e); break;
      case 'html': break;
      default: throw new Error('ter.js: ismeretlen ábraelem: ' + e.t);
    }
    PRIM.push(x);
  });

  // 2. méret
  const mind = [...PRIM.flatMap((x) => x.ut.flatMap((u) => (u.burok ? u.burok.flat() : u.p))), ...(o.bb || []).map(pt)].map(PR);
  if (!mind.length) throw new Error('Üres ábra');
  const xs = mind.map((p) => p[0]), ys = mind.map((p) => p[1]), x1 = Math.min(...xs), x2 = Math.max(...xs), y1 = Math.min(...ys), y2 = Math.max(...ys), p0 = o.pad == null ? 40 : o.pad, [pl, pt_, pr, pb] = o._pad || [p0, p0, p0, p0];
  let W = o.W || 600; const hmax = o.hmax || 520, s = Math.min((W - pl - pr) / Math.max(x2 - x1, 1e-6), (hmax - pt_ - pb) / Math.max(y2 - y1, 1e-6));
  if (!o.fixW) W = Math.min(W, Math.max(260, Math.round((x2 - x1) * s + pl + pr)));
  const H = Math.round((y2 - y1) * s + pt_ + pb), ox = pl + (W - pl - pr - (x2 - x1) * s) / 2;
  const X = (p) => { const q = PR(pt(p)); return [f1((q[0] - x1) * s + ox), f1((y2 - q[1]) * s + pt_)]; };

  // 3. rajz
  const TX = [];
  const szoveg = (e, x, y, str, m, c, a) => {
    const l = String(str).replace(/<[^>]*>/g, '').length * m * 0.4, bx = a === 'start' ? x : a === 'end' ? x - l : x - l / 2; TX.push({ s: str, k: e.k, b: [bx, y - m * 0.38, bx + l, y + m * 0.38] });
    const html = String(str).replace(/<sub>(.*?)<\/sub>/g, '<tspan font-size="70%" dy="9">$1</tspan><tspan dy="-9">\u200b</tspan>').replace(/<sup>(.*?)<\/sup>/g, '<tspan font-size="70%" dy="-12">$1</tspan><tspan dy="12">\u200b</tspan>');
    return A.tx(f1(x), f1(y), html, m, { c, a, halo: true });
  };
  const burok = (pts) => { const p = pts.map((q) => X(q)).sort((a, b) => a[0] - b[0] || a[1] - b[1]), kr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const fut = (q) => { const h = []; q.forEach((c) => { while (h.length > 1 && kr(h[h.length - 2], h[h.length - 1], c) <= 0) h.pop(); h.push(c); }); h.pop(); return h; }; return `M${[...fut(p), ...fut(p.slice().reverse())].map((q) => q.join(' ')).join('L')}Z`; };
  const utrajz = (u) => {
    if (u.lathatatlan) return '';
    if (u.burok) return `<g opacity="${u.op}">${u.burok.map((b) => `<path d="${burok(b)}" fill="${TOLT(u.fill)}"/>`).join('')}</g>`;
    const d = `M${u.p.map((p) => X(p).join(' ')).join('L')}${u.zart ? 'Z' : ''}`; let h = '';
    if (u.fill) h += `<path d="${d}" fill="${TOLT(u.fill)}" fill-opacity="${u.op}"/>`;
    if (u.w) h += u.szagg ? `<path d="${d}" fill="none" stroke="${SZIN(u.szin)}" stroke-width="${u.w}" stroke-linecap="round" stroke-dasharray="${u.szagg === true ? '11 10' : u.szagg}"/>` : A.huz(d, SZIN(u.szin), u.w);
    return h;
  };
  const egy = (x) => {
    const e = x.e, sz = SZIN(e.szin), m = e.m || 36; let h = x.ut.map(utrajz).join('');
    if (x.ab) {
      let [a, b] = x.ab.map((p) => X(p)); const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [u[1], -u[0]];   // n: a haladási irány bal oldala a képen
      const fej = (p, i) => { const q = 15; return `M${f1(p[0] - i * u[0] * q * 1.5 + n[0] * q * 0.8)} ${f1(p[1] - i * u[1] * q * 1.5 + n[1] * q * 0.8)}L${f1(p[0])} ${f1(p[1])}L${f1(p[0] - i * u[0] * q * 1.5 - n[0] * q * 0.8)} ${f1(p[1] - i * u[1] * q * 1.5 - n[1] * q * 0.8)}`; };
      const fw = String(e.nev || '').replace(/<[^>]*>/g, '').length * m * 0.2, felt = (t) => { const t2 = Math.sign(t) * (Math.abs(t) + Math.abs(n[0]) * fw), D = e.d || [0, 0]; return szoveg(e, (a[0] + b[0]) / 2 + n[0] * t2 + D[0], (a[1] + b[1]) / 2 + n[1] * t2 + D[1], e.nev, m, e.szin ? sz : '#0f1b3d'); };
      if (e.t === 'nyil') h += A.huz(`M${a.join(' ')}L${b.join(' ')}${fej(b, 1)}`, sz, e.w || 5);
      if (e.t === 'old' && e.nev) h += felt(e.tav || 28);
      if (e.t === 'meret') { const t = e.tav || 34; a = [a[0] + n[0] * t, a[1] + n[1] * t]; b = [b[0] + n[0] * t, b[1] + n[1] * t]; TX.push({ s: '', b: [Math.min(a[0], b[0]) - 14, Math.min(a[1], b[1]) - 14, Math.max(a[0], b[0]) + 14, Math.max(a[1], b[1]) + 14] }); h += `<path d="M${a.map(f1).join(' ')}L${b.map(f1).join(' ')}${fej(b, 1)}${fej(a, -1)}" fill="none" stroke="${sz}" stroke-width="3"/>`; if (e.nev) h += felt(Math.sign(t) * 26); }
      if (e.t === 'vonas') { const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], N2 = e.n || 1; let d = ''; for (let i = 0; i < N2; i++) { const q = (i - (N2 - 1) / 2) * 10; d += `M${f1(c[0] + u[0] * q + n[0] * 13)} ${f1(c[1] + u[1] * q + n[1] * 13)}L${f1(c[0] + u[0] * q - n[0] * 13)} ${f1(c[1] + u[1] * q - n[1] * 13)}`; } h += `<path d="${d}" stroke="${SZIN(e.szin || 'ink')}" stroke-width="4" fill="none"/>`; }
    }
    if (e.t === 'pont') { const [px, py] = X(x.p), i = (typeof e.d === 'number' ? e.d : IRANY[e.d || 'f']) * RAD, dd = (e.dd || 28) + Math.abs(Math.cos(i)) * Math.max(0, String(e.nev || '').replace(/<[^>]*>/g, '').length - 1) * m * 0.2;
      if (e.pr !== 0) h += `<circle cx="${px}" cy="${py}" r="${e.pr || 7}" fill="${SZIN(e.szin || 'ink')}"/>`; if (e.nev) h += szoveg(e, px + dd * Math.cos(i), py - dd * Math.sin(i), e.nev, m, SZIN(e.szin || 'ink')); }
    if (e.t === 'tx') { const [px, py] = X(x.p), D = e.d || [0, 0]; h += szoveg(e, px + D[0], py + D[1], e.s, m, SZIN(e.szin || 'ink'), e.a); }
    if (x.cab) { const [c, a, b] = x.cab, u = unit(sub(a, c)), v = unit(sub(b, c));
      if (e.t === 'derek') { if (Math.abs(dot(u, v)) > 1e-3) console.warn(`ter.js: a derékszögjel nem derékszögnél van (${[e.a, e.c, e.b].join(', ')})`); const q = (e.m || 24) / s, p1 = add(c, u, q), p2 = add(p1, v, q), p3 = add(c, v, q), k = X(koz(c, p2)); h += `<path d="M${X(p1).join(' ')}L${X(p2).join(' ')}L${X(p3).join(' ')}" fill="none" stroke="${SZIN(e.szin || 'ink')}" stroke-width="4"/><circle cx="${k[0]}" cy="${k[1]}" r="3.5" fill="${SZIN(e.szin || 'ink')}"/>`;
      } else { const f = Math.acos(Math.max(-1, Math.min(1, dot(u, v)))), w = unit(add(v, u, -dot(u, v))), R = (e.iv || 54) / s, ip = []; for (let i = 0; i <= 24; i++) { const t = f * i / 24; ip.push(add(add(c, u, R * Math.cos(t)), w, R * Math.sin(t))); }
        const nev = e.szin || 'amber', d = `M${ip.map((p) => X(p).join(' ')).join('L')}`, fc = { amber: 'sarga', red: 'piros', blue: 'kek', green: 'zold', purple: 'lila' }[nev] || 'sarga', kp = X(c), k = X(ip[12]), l = Math.hypot(k[0] - kp[0], k[1] - kp[1]) || 1, ld = e.ld == null ? 26 : e.ld;
        h += `<path d="${d}L${kp.join(' ')}Z" fill="${TOLT(fc)}" fill-opacity="0.7"/>` + A.huz(d, SZIN(nev), 4); if (e.nev) h += szoveg(e, k[0] + (k[0] - kp[0]) / l * ld, k[1] + (k[1] - kp[1]) / l * ld, e.nev, e.m || 32, SZIN(nev)); } }
    if (e.t === 'html') h += e.s(X, s);
    return h;
  };
  let body = `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="22" fill="#ffffff"/>`, cur = null, rej = false, buf = '';
  const flush = () => { body += cur === null ? buf : A.resz(cur, buf, rej); buf = ''; };
  PRIM.forEach((x) => { const k = x.e.k == null ? null : x.e.k; if (x.e.r && k === null) throw new Error('Rejtett elemnek kulcs is kell (k)'); if (k !== cur || !!x.e.r !== rej) { flush(); cur = k; rej = !!x.e.r; } buf += egy(x); });
  flush();
  // a szélső feliratoknak helyet csinálunk (legfeljebb háromszor újraszámolva)
  const hi = [0, 0, 0, 0]; TX.forEach(({ b }) => { hi[0] = Math.max(hi[0], 8 - b[0]); hi[1] = Math.max(hi[1], 6 - b[1]); hi[2] = Math.max(hi[2], b[2] - W + 8); hi[3] = Math.max(hi[3], b[3] - H + 6); });
  if (hi.some((x) => x > 0.5) && (o._n || 0) < 4) return rajzol({ ...o, _n: (o._n || 0) + 1, _pad: [pl + hi[0], pt_ + hi[1], pr + hi[2], pb + hi[3]].map(Math.ceil) }, L, N);
  TX.forEach((t, i) => { if (!t.s) return; if (t.b[0] < 2 || t.b[1] < 0 || t.b[2] > W - 2 || t.b[3] > H) console.warn(`ter.js: a „${t.s}” felirat kilóg az ábrából`);
    TX.slice(0, i).forEach((q) => { if (q.s && Math.min(t.b[2], q.b[2]) - Math.max(t.b[0], q.b[0]) > 5 && Math.min(t.b[3], q.b[3]) - Math.max(t.b[1], q.b[1]) > 5) console.warn(`ter.js: egymásra csúszik: „${q.s}” és „${t.s}”`); }); });
  return A.svg(W, H, body, o.sz || W).replace(/stroke="#eef3ff"/g, 'stroke="#ffffff"');
}
function ter(o, L) {
  const a = (o.yaw == null ? 24 : o.yaw) * RAD, t = (o.tilt == null ? 18 : o.tilt) * RAD, right = [Math.cos(a), Math.sin(a), 0], hat = [-Math.sin(a), Math.cos(a), 0];
  return rajzol(o, L, { right, up: add([0, 0, Math.cos(t)], hat, Math.sin(t)), view: add([0, 0, Math.sin(t)], hat, -Math.cos(t)) });
}
const sik = (o, L) => rajzol(o, L, { right: [1, 0, 0], up: [0, 1, 0], view: [0, 0, 1] });
const TR = (id, svg, leiras, w) => { const sz = +(svg.match(/^<svg width="(\d+)"/) || [])[1] || 600; return { ...A.abra(id, svg, leiras), bal: true, w: w || Math.max(sz, 360) }; };

// ---------------------------------------------------------------- kész testek
const ABC = 'ABCDEFGHIJKLMNPQRSTUVWXYZ';
const test = (X, o = {}) => ({ t: 'test', P: X.P, lapok: X.lapok, ...o });
// betűk: az alap csúcsai lefelé/oldalra, a fedőlapéi fölfelé, a középponttól kifelé
function betuk(P, also, felso, o = {}) {
  const yaw = 24 * RAD, sx = ([x, y]) => x * Math.cos(yaw) + y * Math.sin(yaw), ki = (N, fent) => { const c = N.map((n) => sx(P[n])).reduce((a, b) => a + b, 0) / N.length, W = Math.max(...N.map((n) => Math.abs(sx(P[n]) - c))) || 1;
    return N.map((n) => { const q = (sx(P[n]) - c) / W, d = fent ? 90 - 80 * q : -90 + 80 * q; return { t: 'pont', p: v3(P[n]), nev: n.replace(/1$/, '₁'), d, pr: 5, ...o }; }); };
  return [...ki(also, false), ...ki(felso, true)];
}
function hasab(alap, m, nevek) {
  const n = alap.length, N = nevek || ABC.slice(0, 2 * n).split(''), P = {}; alap.forEach(([x, y], i) => { P[N[i]] = [x, y, 0]; P[N[i + n]] = [x, y, m]; });
  const a = N.slice(0, n), f = N.slice(n, 2 * n); return { P, lapok: [a, f, ...a.map((_, i) => [a[i], a[(i + 1) % n], f[(i + 1) % n], f[i]])], betuk: betuk(P, a, f) };
}
const teglatest = (a, b, c) => hasab([[0, 0], [a, 0], [a, b], [0, b]], c);
const kocka = (a) => teglatest(a, a, a);
// szabályos n-szög a oldallal, egyik oldala elöl vízszintes
const szabalyos = (n, a) => { const R = a / 2 / Math.sin(Math.PI / n), t0 = -90 - 180 / n; return Array.from({ length: n }, (_, i) => [R * Math.cos((t0 + 360 * i / n) * RAD), R * Math.sin((t0 + 360 * i / n) * RAD)]); };
const szabalyosHasab = (n, a, m) => { const H = hasab(szabalyos(n, a), m); H.P.O = [0, 0, 0]; H.P.O1 = [0, 0, m]; return H; };
function gula(alap, csucs, nevek) {
  const n = alap.length, a = (nevek || ABC.slice(0, n).split('')).slice(0, n), S = (nevek || [])[n] || 'S', P = {}; alap.forEach(([x, y], i) => { P[a[i]] = [x, y, 0]; }); P[S] = v3(csucs);
  return { P, lapok: [a, ...a.map((_, i) => [a[i], a[(i + 1) % n], S])], betuk: [...betuk(P, a, []), { t: 'pont', p: P[S], nev: S, d: 'f', pr: 5 }] };
}
const szabalyosGula = (n, a, m) => { const G = gula(szabalyos(n, a), [0, 0, m]); G.P.O = [0, 0, 0]; return G; };
function csonkaGula(n, A0, a0, m) {
  const a = ABC.slice(0, n).split(''), f = a.map((x) => x + '1'), P = { O: [0, 0, 0], O1: [0, 0, m] }; szabalyos(n, A0).forEach(([x, y], i) => { P[a[i]] = [x, y, 0]; }); szabalyos(n, a0).forEach(([x, y], i) => { P[f[i]] = [x, y, m]; });
  return { P, lapok: [a, f, ...a.map((_, i) => [a[i], a[(i + 1) % n], f[(i + 1) % n], f[i]])], betuk: betuk(P, a, f) };
}
const henger = (r, m, o = {}) => ({ t: 'forgas', prof: [[r, 0], [r, m]], ...o });
const kup = (r, m, o = {}) => ({ t: 'forgas', prof: [[r, 0], [0, m]], ...o });
const csonkaKup = (R, r, m, o = {}) => ({ t: 'forgas', prof: [[R, 0], [r, m]], ...o });

// ---------------------------------------------------------------- testhálók (sik() elemlisták)
const tegl = (x, y, w, h, o) => ({ t: 'lap', p: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill: 'kek', szin: 'blue', op: 0.35, w: 4, ...o });
// palást egy sorban, fölül-alul az alaplap (a × b); c: magasság; origó: a palást bal alsó sarka
const haloTeglatest = (a, b, c, o = {}) => [...[[0, a], [a, b], [a + b, a], [2 * a + b, b]].map(([x, w]) => tegl(x, 0, w, c, o)), tegl(0, c, a, b, { fill: 'sarga', ...o }), tegl(0, -b, a, b, { fill: 'sarga', ...o })];
const haloHenger = (r, m, o = {}) => [tegl(0, 0, 2 * Math.PI * r, m, o), ...[[m + r], [-r]].map(([y]) => ({ t: 'kor', c: [Math.PI * r, y], sug: r, fill: 'sarga', op: 0.6, ...o }))];
// körcikk (sugara az alkotó) csúcsa az origó, lefelé nyílik; alatta az alapkör
const haloKup = (r, a, o = {}) => { const f = 360 * r / a; return [{ t: 'cikk', c: [0, 0], sug: a, t1: -90 - f / 2, t2: -90 + f / 2, fill: 'kek', szin: 'blue', op: 0.35, w: 4, ...o }, { t: 'kor', c: [0, -a - r], sug: r, fill: 'sarga', op: 0.6, ...o }]; };
const haloGula = (n, a, mo, o = {}) => { const L = szabalyos(n, a); return [...L.map((p, i) => { const q = L[(i + 1) % n], k = koz(p, q), l = Math.hypot(...k); return { t: 'lap', p: [p, q, [k[0] * (1 + mo / l), k[1] * (1 + mo / l)]], fill: 'kek', szin: 'blue', op: 0.35, w: 4, ...o }; }), { t: 'lap', p: L, fill: 'sarga', szin: 'blue', op: 0.6, w: 4, ...o }]; };

module.exports = { ter, sik, TR, test, teglatest, kocka, hasab, szabalyos, szabalyosHasab, gula, szabalyosGula, csonkaGula, henger, kup, csonkaKup, haloTeglatest, haloHenger, haloKup, haloGula, koz, tav, hu, tegl };
