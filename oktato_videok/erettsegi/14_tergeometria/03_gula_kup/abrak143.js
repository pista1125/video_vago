// 14.3 Gúla, kúp és csonka testek – az altéma ábrái a közös ../ter.js-re építve (azt nem módosítja).
//   gula4(a, m, o)      szabályos négyoldalú gúla. Kulcsok (rejtve): 'mag' a magasság; 'f' az OFS háromszög (F a BC él felezőpontja; oldallap); 'e' az OAS háromszög (oldalél)
//                       o.f / o.e: [alap, magasság, átfogó] feliratok ('' = nincs), o.a: az alapél felirata, o.mind: true → semmi sem rejtett, o.plusz: további elemek
//   kupA(r, m, o)       kúp; kulcs: 'h' a derékszögű háromszög; o.h: [r, m, a] feliratok; o.d: az átmérő felirata
//   csonkaA(R, r, m, o) csonka kúp (R lent); kulcs: 'h' a derékszögű háromszög (R − r, m, a), 's' a két sugár; o.h, o.s: feliratok
//   vodorA(r, R, m, o)  felül nyitott vödör (R fent); ugyanazok a kulcsok
//   dh(b, m, o)         derékszögű háromszög SÍKBAN, a derékszög bal oldalt lent; o.b, o.m, o.c: feliratok; o.q: 'b' | 'm' | 'c' a keresett oldal: előbb „?” (kulcs: 'q'), majd az érték (kulcs: 'v', rejtve)
//                       o.p: [derékszög csúcsa, vízszintes vége, felső csúcs]; o.szog: a vízszintes végénél lévő szög jele (kulcs: 'sz', rejtve, ha o.szr); o.plusz: további elemek
//   trap(R, r, m, o)    a csonka kúp tengelymetszete vagy a csonkagúla metszete síkban
//   eltol(X, v)         kész test eltolva (robbantott ábra)
const T = require('../ter');
const { ter, sik, test, koz } = T;

const haromszog = (k, c, v, s, [nv, nm, na], o = {}) => { const r = !o.mind, szin = o.szin || 'red'; return [
  { t: 'lap', k, r, p: [c, v, s], fill: o.fill || 'sarga', szin: false, op: 0.75 },
  { t: 'szak', k, r, a: c, b: v, szin: 'green', w: 6 }, { t: 'szak', k, r, a: v, b: s, szin, w: 6 }, { t: 'szak', k, r, a: c, b: s, szin: 'purple', w: 6 }, { t: 'derek', k, r, c, a: v, b: s, m: 20 },
  nv && { t: 'old', k, r, a: c, b: v, nev: nv, tav: o.tv || (o.bal ? 26 : -26), d: o.dv, szin: 'green' }, nm && { t: 'old', k, r, a: c, b: s, nev: nm, tav: o.tm || (o.bal ? -24 : 24), d: o.dm, szin: 'purple' },
  na && { t: 'old', k, r, a: v, b: s, nev: na, tav: o.ta || (o.bal ? 26 : -26), d: o.da, szin }]; };

function gula4(a, m, o = {}) {
  const X = T.szabalyosGula(4, a, m), P = { ...X.P, F: [a / 2, 0, 0], K: [0, -a / 2, 0], F2: [-a / 2, 0, 0] }, r = !o.mind;
  return ter({ W: 600, hmax: 460, ...o.o, P }, [test(X, { op: 0.22 }),
    { t: 'szak', k: 'mag', r, a: 'O', b: 'S', szin: 'purple', w: 6 }, o.mag && { t: 'old', k: 'mag', r, a: 'O', b: 'S', nev: o.mag, tav: 24, szin: 'purple' },
    ...(o.e ? haromszog('e', 'O', 'A', 'S', o.e, { fill: 'zold', bal: true, szin: 'blue', mind: o.mind, ...o.eo }) : []),
    ...(o.f ? haromszog('f', 'O', 'F', 'S', o.f, { mind: o.mind, ...o.fo }) : []),
    o.a && { t: 'old', a: 'A', b: 'B', nev: o.a, tav: -28 },
    ...X.betuk, ...(o.f || o.F ? [{ t: 'pont', k: 'F', r, p: 'F', nev: 'F', d: 'j', pr: 5 }] : []), { t: 'pont', k: 'mag', r, p: 'O', nev: 'O', d: 'l', pr: 5 }, ...(o.plusz || [])]);
}
function kupA(R, m, o = {}) {
  const P = { O: [0, 0, 0], S: [0, 0, m], V: [R, 0, 0], U: [-R, 0, 0] };
  return ter({ W: 520, hmax: 460, yaw: 0, ...o.o, P }, [T.kup(R, m), ...(o.h ? haromszog('h', 'O', 'V', 'S', o.h, { mind: o.mind, ...o.ho }) : []),
    o.d && { t: 'meret', a: 'U', b: 'V', nev: o.d, tav: -(o.dt || 70) }, { t: 'pont', p: 'S', nev: 'S', d: 'f', pr: 5 }, ...(o.plusz || [])]);
}
// lent: alsó sugár, fent: felső sugár; a derékszögű háromszög a nagyobb sugár oldalán
function csonk(l, f, m, o, nyitott) {
  const k = Math.min(l, f), n = Math.max(l, f), zN = l > f ? 0 : m, zK = m - zN, P = { O: [0, 0, 0], O1: [0, 0, m], N: [n, 0, zN], K: [k, 0, zK], Q: [k, 0, zN], A: [l, 0, 0], B: [f, 0, m] }, s = o.s || [], j = l > f;
  return ter({ W: 560, hmax: 460, yaw: 0, ...o.o, P }, [{ t: 'forgas', prof: [[l, 0], [f, m]], nyitott, ...o.t },
    s[0] && [{ t: 'szak', k: 's', r: !o.mind, a: 'O', b: j ? [-l, 0, 0] : 'A', szin: 'green', w: 6 }, { t: 'old', k: 's', r: !o.mind, a: j ? [-l, 0, 0] : 'O', b: j ? 'O' : 'A', nev: s[0], tav: j ? -24 : 24, szin: 'green' }],
    s[1] && [{ t: 'szak', k: 's', r: !o.mind, a: 'O1', b: [-f, 0, m], szin: 'green', w: 6 }, { t: 'old', k: 's', r: !o.mind, a: [-f, 0, m], b: 'O1', nev: s[1], tav: o.s1 || 24, szin: 'green' }],
    o.m && [{ t: 'szak', k: 'm', r: !o.mind, a: 'O', b: 'O1', szin: 'purple', w: 6 }, { t: 'old', k: 'm', r: !o.mind, a: 'O', b: 'O1', nev: o.m, tav: 24, d: o.md, szin: 'purple' }],
    ...(o.h ? haromszog('h', 'Q', 'N', 'K', o.h, { mind: o.mind, tv: j ? -26 : 26, ta: j ? -28 : 28, tm: j ? 24 : -24, ...o.ho }) : []), ...(o.plusz || [])]);
}
const csonkaA = (R, r, m, o = {}) => csonk(R, r, m, o, false), vodorA = (r, R, m, o = {}) => csonk(r, R, m, o, true);

function dh(b, m, o = {}) {
  const [c, v, s] = o.p || ['', '', ''], P = { X: [0, 0], Y: [b, 0], Z: [0, m] }, L = { b: ['X', 'Y', -28, 'green'], m: ['X', 'Z', 28, 'purple'], c: ['Y', 'Z', -28, o.szin || 'red'] };
  const fel = (k) => { const [a, z, t, sz] = L[k], e = { t: 'old', a, b: z, tav: t, szin: sz, m: 40, ...(o.d && o.d[k] ? { d: o.d[k] } : {}) }; return o.q === k ? [{ ...e, k: 'q', nev: '?' }, { ...e, k: 'v', r: true, nev: o[k] }] : o[k] ? [{ ...e, nev: o[k] }] : []; };
  return sik({ W: 420, hmax: 300, pad: 26, ...o.o, P }, [{ t: 'lap', p: ['X', 'Y', 'Z'], fill: o.fill || 'sarga', op: 0.6, szin: false },
    ...(o.szog != null ? [{ t: 'szog', k: 'sz', r: !!o.szr, c: 'Y', a: 'Z', b: 'X', nev: o.szog, iv: o.iv || 46, ld: o.ld || 28 }] : []),
    { t: 'szak', a: 'X', b: 'Y', szin: 'green', w: 6 }, { t: 'szak', a: 'X', b: 'Z', szin: 'purple', w: 6 }, { t: 'szak', a: 'Y', b: 'Z', szin: o.szin || 'red', w: 6 }, { t: 'derek', c: 'X', a: 'Y', b: 'Z', m: 22 },
    ...['b', 'm', 'c'].flatMap(fel), c && { t: 'pont', p: 'X', nev: c, d: 'lb' }, v && { t: 'pont', p: 'Y', nev: v, d: 'lj' }, s && { t: 'pont', p: 'Z', nev: s, d: 'f' }, ...(o.plusz || [])]);
}
// húrtrapéz: lent 2R, fent 2r; o.R, o.r, o.m, o.a, o.d: feliratok (d: R − r); kulcs: 'h' a derékszögű háromszög
function trap(R, r, m, o = {}) {
  const P = { A: [-R, 0], B: [R, 0], C: [r, m], D: [-r, m], Q: [r, 0], O: [0, 0], O1: [0, m] }, rj = !o.mind;
  return sik({ W: 540, hmax: 340, pad: 26, ...o.o, P }, [{ t: 'lap', p: ['A', 'B', 'C', 'D'], fill: 'kek', op: 0.3, szin: 'blue' },
    { t: 'lap', k: 'h', r: rj, p: ['Q', 'B', 'C'], fill: 'sarga', szin: false, op: 0.8 }, { t: 'szak', k: 'h', r: rj, a: 'Q', b: 'C', szin: 'purple', w: 6 }, { t: 'szak', k: 'h', r: rj, a: 'Q', b: 'B', szin: 'green', w: 7 }, { t: 'szak', k: 'h', r: rj, a: 'B', b: 'C', szin: 'red', w: 6 }, { t: 'derek', k: 'h', r: rj, c: 'Q', a: 'B', b: 'C', m: 20 },
    o.m && { t: 'old', k: 'h', r: rj, a: 'Q', b: 'C', nev: o.m, tav: 24, szin: 'purple' }, o.d && { t: 'old', k: 'h', r: rj, a: 'Q', b: 'B', nev: o.d, tav: -28, szin: 'green' }, o.a && { t: 'old', k: 'h', r: rj, a: 'B', b: 'C', nev: o.a, tav: -28, szin: 'red' },
    { t: 'szak', a: 'O', b: 'O1', szin: 'szurke', w: 3, szagg: true }, o.r && { t: 'old', a: 'D', b: 'O1', nev: o.r, tav: 28 }, o.R && { t: 'old', a: 'A', b: 'O', nev: o.R, tav: -28 }, ...(o.plusz || [])]);
}
const eltol = (X, v) => ({ P: Object.fromEntries(Object.entries(X.P).map(([k, p]) => [k, p.map((x, i) => x + v[i])])), lapok: X.lapok });

// alatta(lecke): ha egy dián két bal oldali ábra van, a másodikat az első alá teszi, ugyanabba az svg-be (a motor csak egy bal oldali ábrát kezel).
// A második ábra a saját lépésénél jelenik meg ('2abra' kulcs); a kulcsai '2' előtagot kapnak, a rá vonatkozó cs() hívásokat is átírja.
function alatta(lecke) {
  const KOZ = 18, be = (s) => { const m = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/); return [+m[1], +m[2], s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')]; };
  const elo = (L) => L.map((x) => (Array.isArray(x) ? ['2' + x[0], ...x.slice(1)] : x.split('+').map((k) => '2' + k).join('+')));
  lecke.slides.forEach((d) => {
    const L = []; (d.steps || []).forEach((st, i) => [].concat(st.show || []).forEach((e) => { if (e.t === 'abra' && e.bal) L.push({ e, i }); }));
    if (L.length !== 2) return;
    const [x, y] = L, [w1, h1, b1] = be(x.e.html), [w2, h2, b2] = be(y.e.html), W = Math.max(w1, w2), kesobb = y.i > x.i;
    const uj = { ...x.e, w: Math.max(x.e.w, y.e.w, W), leiras: x.e.leiras + '; alatta' + (kesobb ? ' később' : '') + ': ' + y.e.leiras,
      html: `<svg width="${W}" height="${h1 + h2 + KOZ}" viewBox="0 0 ${W} ${h1 + h2 + KOZ}"><g transform="translate(${(W - w1) / 2} 0)">${b1}</g><g data-k="2abra"${kesobb ? ' data-r=""' : ''}><g transform="translate(${(W - w2) / 2} ${h1 + KOZ})">${b2.replace(/data-k="/g, 'data-k="2')}</g></g></svg>` };
    d.steps.forEach((st) => { if (!st.show) return;
      st.show = [].concat(st.show).flatMap((e) => { if (e === x.e) return [uj]; if (e === y.e) return kesobb ? [{ t: 'do', id: x.e.id, mutat: ['2abra'] }] : [];
        if (e.t !== 'do' || e.id !== y.e.id) return [e]; const c = { ...e, id: x.e.id }; ['mutat', 'rejt', 'szin'].forEach((k) => { if (c[k]) c[k] = elo(c[k]); }); return [c]; }); });
  });
  return lecke;
}

module.exports = { alatta, gula4, kupA, csonkaA, vodorA, dh, trap, eltol, haromszog, koz };
