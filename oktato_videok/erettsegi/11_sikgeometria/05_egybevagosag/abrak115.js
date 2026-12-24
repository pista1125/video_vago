// 11.5 Egybevágósági transzformációk, szimmetria – saját ábrák a négy videóhoz.
// A 11.4 arányhelyes rajzolójára épül (../04_kor/abrak114.js: rajz, racs – az elemek leírása ott), és mozgással egészíti ki. Az engine-t nem módosítja.
//   const T = require('../abrak115');
//   T.GR('id', { bb: [x1, x2, y1, y2], P: { A: [..], … } }, [ elemek ], 'leírás', 600)   kész, bal hasábos ábra (szélesség px)
// Új elemek a rajz() listájában:
//   { t: 'szak', …, szagg: true }                    tényleg szaggatott szakasz (nem a ceruza húzza meg, hanem előtűnik)
//   { t: 'mozgas', k: 'g', p: ['A', 'B', 'C'], ut }   egy sokszög mozgásának 12 közbülső helyzete (átlátszóan indulnak); ut: (u) => (pont => pont), 0 < u < 1
//   { t: 'csucsok', p: ['A', 'B'], d: {A: 'b'}, m }   több névvel ellátott pont egyszerre (k, r is mehet)
//   { t: 'forgonyil', c, r, t1, t2, szin, w, rejt: true }  köríves nyíl t1-től t2-ig (fok; t2 < t1: az óramutató járása szerint); körüljárás és forgatási szög jelölése
// A mozgás lejátszása:  ...T.mozdul('id', 'g', ['kep'], 'mi történik', 'amber')
//   az alakzat végigsöpör az úton (kb. 3 mp), majd megjelenik a 'kep' kulcsú kép. Egymás után két mozgás: a másodiknak adj késleltetést (utolsó paraméter, mp).
// Utak (a mozgas elem ut mezőjéhez): U.tukor(a, b), U.kozep(o) (180°-os forgatás), U.forgat(o, fok), U.eltol(v)
// Valódi eltolás a motor mozgat műveletéhez: px(o, W, v) → a v vektor képpontban, pl. cs('e', { mozgat: { m: T.px(BB, 600, [5, 3]) } })
// Végső képek: tukor(a, b, p), kozepre(o, p), forgat(o, fok, p), eltol(v, p); lista is lehet: kepek(P, (p) => …, '′') → { 'A′': […], … }
const A = require('../../../engine/abrak');
const K = require('../04_kor/abrak114');

const RAD = Math.PI / 180, N = 12, KES = 3.1;
const SZIN = { blue: '#2b5ce6', green: '#0f9d63', red: '#d6334a', amber: '#c77700', purple: '#7c4dff', cyan: '#0a8fb0' };
const sz = (s) => (s === 'ink' ? A.INK : s === 'szurke' ? '#8a94ad' : SZIN[s] || s || A.VON);

const tukor = (a, b, p) => { const d = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2), f = [a[0] + t * d[0], a[1] + t * d[1]]; return [2 * f[0] - p[0], 2 * f[1] - p[1]]; };
const forgat = (o, fok, p) => { const c = Math.cos(fok * RAD), s = Math.sin(fok * RAD), x = p[0] - o[0], y = p[1] - o[1]; return [o[0] + x * c - y * s, o[1] + x * s + y * c]; };
const kozepre = (o, p) => [2 * o[0] - p[0], 2 * o[1] - p[1]];
const eltol = (v, p) => [p[0] + v[0], p[1] + v[1]];
const metsz = (p, q, r, s) => { const d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]), t = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d; return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]; };
const kepek = (P, f, jel = '′') => Object.fromEntries(Object.entries(P).map(([k, p]) => [k + jel, f(p)]));
const U = {
  tukor: (a, b) => (u) => (p) => { const q = tukor(a, b, p); return [p[0] + u * (q[0] - p[0]), p[1] + u * (q[1] - p[1])]; },
  forgat: (o, fok) => (u) => (p) => forgat(o, u * fok, p),
  kozep: (o) => (u) => (p) => forgat(o, u * 180, p),
  eltol: (v) => (u) => (p) => [p[0] + u * v[0], p[1] + u * v[1]],
};

function rajz(o, L) {
  const [x1, x2, , y2] = o.bb, W = o.W || 640, s = W / (x2 - x1), P = o.P || {};
  const pt = (p) => (typeof p === 'string' ? (P[p] || (() => { throw new Error('Nincs ilyen pont: ' + p); })()) : p);
  const xy = (p) => `${((p[0] - x1) * s).toFixed(1)} ${((y2 - p[1]) * s).toFixed(1)}`;
  const ki = (e) => {
    if (e.t === 'szak' && e.szagg) {
      let a = pt(e.a), b = pt(e.b); const l = K.tav(a, b), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
      if (e.ki) { a = [a[0] - u[0] * e.ki[0], a[1] - u[1] * e.ki[0]]; b = [b[0] + u[0] * e.ki[1], b[1] + u[1] * e.ki[1]]; }
      return [{ k: e.k, r: e.r, t: 'html', s: `<path d="M${xy(a)}L${xy(b)}" fill="none" stroke="${sz(e.szin)}" stroke-width="${e.w || 4}" stroke-linecap="round" stroke-dasharray="${e.szagg === true ? '13 11' : e.szagg}"/>` }];
    }
    if (e.t === 'mozgas') {
      return Array.from({ length: N }, (_, i) => { const v = (i + 1) / (N + 1), f = e.ut(0.5 - 0.5 * Math.cos(Math.PI * v));
        return { k: `${e.k}_${i}`, t: 'html', s: `<path data-sz="" class="szellem" d="M${e.p.map((q) => xy(f(pt(q)))).join('L')}Z" fill="#ffffff00"/>` }; });
    }
    if (e.t === 'forgonyil') {
      const c = pt(e.c), db = Math.max(6, Math.ceil(Math.abs(e.t2 - e.t1) / 6)), Q = Array.from({ length: db + 1 }, (_, i) => K.polar(c, e.r, e.t1 + (e.t2 - e.t1) * i / db));
      const v = Q[db], ir = e.t2 > e.t1 ? 1 : -1, er = (e.t2 + ir * 90 - ir * Math.min(40, 700 / (e.r * s))) * RAD, h = (e.hegy || 20) / s, sz1 = 0.5;
      const f = (a) => [v[0] - h * Math.cos(er + a), v[1] - h * Math.sin(er + a)];
      return [{ k: e.k, r: !!e.rejt, t: 'html', s: A.huz(`M${Q.map(xy).join('L')}M${xy(f(sz1))}L${xy(v)}L${xy(f(-sz1))}`, sz(e.szin), e.w || 5) }];
    }
    if (e.t === 'csucsok') return e.p.map((q) => ({ k: e.k, r: e.r, t: 'pont', p: q, nev: e.nev ? e.nev[q] ?? q : q, d: (e.d || {})[q], szin: e.szin, m: e.m, dd: e.dd, pr: e.pr }));
    return [e];
  };
  return K.rajz({ ...o, W }, L.filter(Boolean).flatMap(ki));
}

const GR = (id, o, L, leiras, w = 600) => ({ ...A.abra(id, rajz({ ...o, W: w }, L), leiras), bal: true, w });
// teljes szélességű ábra (nem két hasáb)
const SZELES = (id, o, L, leiras, w = 1500) => A.abra(id, rajz({ ...o, W: w }, L), leiras);

// Egyetlen szín-művelet: a helyzetek 0,24 mp-enként felvillannak és elhalványulnak. A lista hosszúsága állítja a tempót (render.html: legalább 0,12 mp/elem).
function mozdul(id, k, mutat, leir, szin = 'amber', kesik = 0) {
  const be = sz(szin) + '66', L = [];
  for (let i = 0; i < N + 3; i++) { if (i < N) L.push([`${k}_${i}`, be]); if (i >= 3) L.push([`${k}_${i - 3}`, '#ffffff00']); }
  while (L.length < 90) L.push([`${k}_0`, '#ffffff00']);
  const d = (o) => ({ t: 'do', id, ...o });
  return [d({ szin: L, delay: kesik, leir }), ...(mutat && mutat.length ? [d({ mutat, delay: kesik + KES })] : [])];
}

const px = (o, W, v) => { const s = W / (o.bb[1] - o.bb[0]); return [+(v[0] * s).toFixed(1), +(-v[1] * s).toFixed(1)]; };
module.exports = { ...K, rajz, px, GR, SZELES, mozdul, KES, U, tukor, forgat, kozepre, eltol, metsz, kepek };
