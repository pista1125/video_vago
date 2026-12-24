// 11.4 Kör: Thalész-tétel, kerületi szög, körcikk – saját ábrák a négy videóhoz.
// Az engine-t nem módosítja: kész svg-t ad az `abra` elemhez (A.svg, A.resz, A.tx, A.huz).
//   const K = require('../abrak114');
//   K.rajz({ bb: [xmin, xmax, ymin, ymax], W: 640, P: { A: [-5, 0], B: [5, 0], O: [0, 0] } }, [ elemek ])
// A koordináták matematikai egységben vannak (y felfelé nő), az arányok így pontosak; W a kész svg szélessége (px).
// Elemek (mindegyiknél: k: kulcs (ugyanaz a kulcs több elemen is lehet: együtt jelennek meg), r: true = kezdetben rejtett):
//   { t: 'kor', c, r, szin, w, fill, szagg }             körvonal (a ceruza megrajzolja)
//   { t: 'szak', a, b, szin, w, szagg, ki: [e1, e2] }    szakasz; ki: meghosszabbítás egységben a két végén (egyenes, érintő)
//   { t: 'pont', p, nev, d, szin, m }                    pont névvel; d: 'f', 'l', 'b', 'j', 'fb', 'fj', 'lb', 'lj' vagy fok (irány), dd: távolság px
//   { t: 'szog', c, a, b, nev, szin, r, m, ld, fill }    szögív a c csúcsnál a ca és cb szár között (a kisebbik szög); r és ld px-ben
//   { t: 'derek', c, a, b, m }                           derékszög jele
//   { t: 'iv', c, r, t1, t2, szin, w, szagg }             körív t1-től t2-ig (fok, az óramutatóval ellentétes irányban)
//   { t: 'cikk', c, r, t1, t2, fill, szin }               körcikk;  { t: 'szelet', … } körszelet;  { t: 'gyuru', c, R, r, t1, t2, fill } körgyűrű(cikk)
//   { t: 'sokszog', p: [..], fill, szin, w }              kitöltött sokszög
//   { t: 'tx', p, s, m, szin, a, halo, d }                felirat (p pontnál, d: eltolás px-ben [dx, dy])
//   { t: 'vonas', a, b, n }                               egyenlő szakaszok jele (n kis vonás a felezőpontnál)
//   { t: 'nyil', a, b, szin, w }                          nyíl a-tól b-ig
//   { t: 'html', s }                                      nyers svg-részlet (px-koordinátákkal)
// Pont megadása: név a P-ből ('A') vagy [x, y]. Színek: blue, red, green, amber, purple, cyan, ink, szurke vagy #hex;
// kitöltés: sarga, kek, piros, zold, lila, szurke vagy #hex.
// Segédek: ang(c, p) (fok), polar(c, r, fok), kozep(p, q), tav(p, q).
// racs(x1, x2, y1, y2, o): koordináta-rendszer elemlistája (halvány rács egységenként, tengelyek nyíllal, x, y, néhány számfelirat: o.szamok = [[x, y, 'felirat'], …]);
//   a rajz() listájának elejére tedd: [...K.racs(-2, 7, -1, 7), …].
const A = require('../../../engine/abrak');

const TON = A.TON, VON = A.VON, INK = A.INK;
const SZIN = (s) => (s == null ? VON : s === 'ink' ? INK : s === 'szurke' ? '#8a94ad' : TON[s] || s);
const TOLT = (s) => A.C[s] || s;
const RAD = Math.PI / 180;
const ang = (c, p) => { const v = Math.atan2(p[1] - c[1], p[0] - c[0]) / RAD; return v < 0 ? v + 360 : v; };
const polar = (c, r, f) => [c[0] + r * Math.cos(f * RAD), c[1] + r * Math.sin(f * RAD)];
const kozep = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const tav = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const IRANY = { f: 90, l: 270, b: 180, j: 0, fb: 135, fj: 45, lb: 225, lj: 315 };
const f1 = (v) => Math.round(v * 10) / 10;

function rajz(o, L) {
  const [x1, x2, y1, y2] = o.bb, W = o.W || 640, s = W / (x2 - x1), H = Math.round((y2 - y1) * s);
  const P = o.P || {};
  const pt = (p) => (typeof p === 'string' ? (P[p] || (() => { throw new Error('Nincs ilyen pont: ' + p); })()) : p);
  const X = (p) => f1((pt(p)[0] - x1) * s), Y = (p) => f1((y2 - pt(p)[1]) * s);
  const XY = (p) => `${X(p)} ${Y(p)}`;
  const arcD = (c, r, t1, t2, uj = true) => {
    let d = t2 - t1; while (d <= 0) d += 360;
    const p1 = polar(pt(c), r, t1), p2 = polar(pt(c), r, t1 + d), R = f1(r * s);
    if (d >= 359.99) { const pm = polar(pt(c), r, t1 + 180); return `${uj ? 'M' : 'L'}${XY(p1)}A${R} ${R} 0 0 0 ${XY(pm)}A${R} ${R} 0 0 0 ${XY(p1)}`; }
    return `${uj ? 'M' : 'L'}${XY(p1)}A${R} ${R} 0 ${d > 180 ? 1 : 0} 0 ${XY(p2)}`;
  };
  // a .huz osztály saját szaggatást kap (a ceruzához), ezért a szaggatott vonal sima path: egyben jelenik meg
  const vonal = (d, sz, w, e) => (e.szagg ? `<path d="${d}" fill="none" stroke="${sz}" stroke-width="${w}" stroke-linecap="round" ${dash(e)}/>` : A.huz(d, sz, w));
  const dash = (e) => (e.szagg ? `stroke-dasharray="${e.szagg === true ? '14 10' : e.szagg}"` : '');
  const egy = (e) => {
    const sz = SZIN(e.szin), w = e.w || 5;
    switch (e.t) {
      case 'kor': {
        const fill = e.fill ? `<circle cx="${X(e.c)}" cy="${Y(e.c)}" r="${f1(e.r * s)}" fill="${TOLT(e.fill)}" fill-opacity="${e.op || 0.6}"/>` : '';
        return fill + vonal(arcD(e.c, e.r, e.t0 || 90, (e.t0 || 90) + 360), sz, w, e);
      }
      case 'szak': {
        let a = pt(e.a), b = pt(e.b);
        if (e.ki) { const l = tav(a, b), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
          a = [a[0] - u[0] * e.ki[0], a[1] - u[1] * e.ki[0]]; b = [b[0] + u[0] * e.ki[1], b[1] + u[1] * e.ki[1]]; }
        return vonal(`M${XY(a)}L${XY(b)}`, sz, w, e);
      }
      case 'nyil': {
        const a = pt(e.a), b = pt(e.b), l = tav(a, b), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], h = 18 / s;
        const q1 = [b[0] - u[0] * h * 1.6 + u[1] * h, b[1] - u[1] * h * 1.6 - u[0] * h], q2 = [b[0] - u[0] * h * 1.6 - u[1] * h, b[1] - u[1] * h * 1.6 + u[0] * h];
        return A.huz(`M${XY(a)}L${XY(b)}M${XY(q1)}L${XY(b)}L${XY(q2)}`, sz, w || 5);
      }
      case 'pont': {
        const p = pt(e.p), dir = typeof e.d === 'number' ? e.d : IRANY[e.d || 'f'], dd = e.dd || 34;
        const lx = X(p) + dd * Math.cos(dir * RAD), ly = Y(p) - dd * Math.sin(dir * RAD);
        return `<circle cx="${X(p)}" cy="${Y(p)}" r="${e.pr || 8}" fill="${e.szin ? SZIN(e.szin) : INK}"/>`
          + (e.nev ? A.tx(f1(lx), f1(ly), e.nev, e.m || 38, { c: e.szin ? SZIN(e.szin) : INK, halo: true }) : '');
      }
      case 'szog': {
        const c = pt(e.c); let ta = ang(c, pt(e.a)), tb = ang(c, pt(e.b));
        let d = tb - ta; if (d < 0) d += 360; if (e.nagy ? d < 180 : d > 180) { [ta, tb] = [tb, ta]; d = 360 - d; }
        const r = (e.r || 50) / s, ld = ((e.r || 50) + (e.ld || 30)) / s, mid = ta + d / 2;
        const lp = polar(c, ld, mid);
        const VIL = { amber: 'sarga', red: 'piros', blue: 'kek', green: 'zold', purple: 'lila' };
        const fill = `<path d="M${XY(c)}${arcD(c, r, ta, ta + d, false)}Z" fill="${TOLT(e.fill || VIL[e.szin || 'amber'] || 'sarga')}" fill-opacity="0.7"/>`;
        return fill + A.huz(arcD(c, r, ta, ta + d), SZIN(e.szin || 'amber'), e.w || 4)
          + (e.nev ? A.tx(X(lp), Y(lp), e.nev, e.m || 34, { c: SZIN(e.szin || 'amber'), halo: true }) : '');
      }
      case 'derek': {
        const c = pt(e.c), m = (e.m || 26) / s, ua = [pt(e.a)[0] - c[0], pt(e.a)[1] - c[1]], ub = [pt(e.b)[0] - c[0], pt(e.b)[1] - c[1]];
        const la = Math.hypot(...ua), lb = Math.hypot(...ub);
        const p1 = [c[0] + ua[0] / la * m, c[1] + ua[1] / la * m], p3 = [c[0] + ub[0] / lb * m, c[1] + ub[1] / lb * m];
        const p2 = [p1[0] + ub[0] / lb * m, p1[1] + ub[1] / lb * m];
        return `<path d="M${XY(p1)}L${XY(p2)}L${XY(p3)}" fill="none" stroke="${SZIN(e.szin || 'ink')}" stroke-width="4"/>`
          + `<circle cx="${f1((X(c) + X(p2)) / 2)}" cy="${f1((Y(c) + Y(p2)) / 2)}" r="4" fill="${SZIN(e.szin || 'ink')}"/>`;
      }
      case 'iv': return vonal(arcD(e.c, e.r, e.t1, e.t2), sz, e.w || 8, e);
      case 'cikk': return `<path d="M${XY(e.c)}${arcD(e.c, e.r, e.t1, e.t2, false)}Z" fill="${TOLT(e.fill || 'sarga')}" fill-opacity="${e.op || 0.8}" stroke="${SZIN(e.szin || 'amber')}" stroke-width="4"/>`;
      case 'szelet': return `<path d="${arcD(e.c, e.r, e.t1, e.t2)}Z" fill="${TOLT(e.fill || 'sarga')}" fill-opacity="${e.op || 0.8}" stroke="${SZIN(e.szin || 'amber')}" stroke-width="4"/>`;
      case 'gyuru': {
        if (e.t1 == null) return `<path fill-rule="evenodd" d="${arcD(e.c, e.R, 0, 360)}Z${arcD(e.c, e.r, 0, 360)}Z" fill="${TOLT(e.fill || 'sarga')}" fill-opacity="${e.op || 0.8}" stroke="${SZIN(e.szin || 'amber')}" stroke-width="4"/>`;
        let d = e.t2 - e.t1; while (d <= 0) d += 360;
        const r = f1(e.r * s), c = pt(e.c), b2 = polar(c, e.r, e.t2), b1 = polar(c, e.r, e.t1);
        return `<path d="${arcD(e.c, e.R, e.t1, e.t2)}L${XY(b2)}A${r} ${r} 0 ${d > 180 ? 1 : 0} 1 ${XY(b1)}Z" fill="${TOLT(e.fill || 'sarga')}" fill-opacity="${e.op || 0.8}" stroke="${SZIN(e.szin || 'amber')}" stroke-width="4"/>`

      }
      case 'sokszog': return `<path d="M${e.p.map(XY).join('L')}Z" fill="${TOLT(e.fill || 'kek')}" fill-opacity="${e.op || 0.55}" stroke="${e.szin === false ? 'none' : SZIN(e.szin)}" stroke-width="${e.w || 4}" stroke-linejoin="round"/>`;
      case 'tx': { const d = e.d || [0, 0]; return A.tx(f1(X(e.p) + d[0]), f1(Y(e.p) + d[1]), e.s, e.m || 36, { c: SZIN(e.szin || 'ink'), a: e.a, halo: e.halo !== false }); }
      case 'vonas': {
        const a = pt(e.a), b = pt(e.b), m = kozep(a, b), l = tav(a, b), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = e.n || 1, h = 13 / s, g = 9 / s;
        let d = '';
        for (let i = 0; i < n; i++) { const q = (i - (n - 1) / 2) * g, c = [m[0] + u[0] * q, m[1] + u[1] * q];
          d += `M${XY([c[0] - u[1] * h, c[1] + u[0] * h])}L${XY([c[0] + u[1] * h, c[1] - u[0] * h])}`; }
        return `<path d="${d}" stroke="${SZIN(e.szin || 'ink')}" stroke-width="4" fill="none"/>`;
      }
      case 'html': return e.s;
      default: throw new Error('Ismeretlen ábraelem: ' + e.t);
    }
  };
  // az egymás utáni, azonos kulcsú elemek egy csoportba kerülnek
  let body = '', cur = null, buf = '', rej = false;
  const flush = () => { if (cur === null) { body += buf; } else body += A.resz(cur, buf, rej); buf = ''; };
  L.filter(Boolean).forEach((e) => {
    const k = e.k == null ? null : e.k;
    if (k !== cur || !!e.r !== rej) { flush(); cur = k; rej = !!e.r; }
    buf += egy(e);
  });
  flush();
  return A.svg(Math.round(W), H, body, o.sz || W);
}

function racs(x1, x2, y1, y2, o = {}) {
  const g = o.g || 1, R = [];
  for (let x = Math.ceil(x1 / g) * g; x <= x2 + 1e-9; x += g) R.push({ t: 'szak', a: [x, y1], b: [x, y2], szin: '#dfe5f3', w: 2 });
  for (let y = Math.ceil(y1 / g) * g; y <= y2 + 1e-9; y += g) R.push({ t: 'szak', a: [x1, y], b: [x2, y], szin: '#dfe5f3', w: 2 });
  R.push({ t: 'nyil', a: [x1, 0], b: [x2 + 0.5 * g, 0], szin: '#5a6478', w: 3 }, { t: 'nyil', a: [0, y1], b: [0, y2 + 0.5 * g], szin: '#5a6478', w: 3 });
  R.push({ t: 'tx', p: [x2 + 0.5 * g, 0], s: 'x', d: [-4, 26], m: 30, szin: '#5a6478' }, { t: 'tx', p: [0, y2 + 0.5 * g], s: 'y', d: [-24, 4], m: 30, szin: '#5a6478' });
  (o.szamok || [[1, 0, '1'], [0, 1, '1']]).forEach(([x, y, s]) => R.push({ t: 'tx', p: [x, y], s, d: y === 0 ? [0, 24] : [-22, 0], m: 26, szin: '#5a6478' }));
  return R;
}

module.exports = { rajz, racs, ang, polar, kozep, tav };
