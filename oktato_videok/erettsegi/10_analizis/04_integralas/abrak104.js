// 10.4 Integrálszámítás – saját kiegészítők a közös grafikon.js-hez (az engine-t és a grafikon.js-t nem módosítja).
//   const G = require('../../../08_fuggvenyek/grafikon');
//   const I = require('../abrak104');
//
// reteg(o, darabok)   kiegészítő rétegek a G.koord grafikonhoz (ugyanazzal az o ablakkal: from, to, lo, hi, w, h)
//   { k, f, g, a, b, szin, latszik }      színezett tartomány az f (felső) és a g (alsó, alapból az x tengely) görbe között
//                                         [a; b]-n; ha f < g, akkor is jó (előjeles terület az x tengely alatt)
//   { k, poli: [[x, y], …], szin }         színezett sokszög (pl. háromszög, trapéz)
//   { k, teglak: { f, a, b, n, felso }, szin }
//                                         közelítő téglalapok: n egyforma széles téglalap [a; b]-n, magasságuk a részintervallum
//                                         bal (alsó összeg, növekvő f-nél) vagy jobb végpontjában (felso: true) vett függvényérték.
//                                         A kulcs (k) az egész sor, látszik; a téglalapok külön kulcsa k_0, k_1, … rejtett:
//                                         cs(id, { mutat: ['a4_0', 'a4_1', …] }) egyenként rajzolja, cs(id, { rejt: ['a4'] }) mind eltünteti.
//   { k, tx: 'szöveg', x, y, szin, m }      felirat a grafikon koordinátáiban (rejtett, hacsak latszik: true)
//   { k, xjel: 'π/6', x, szin }            felirat az x tengely alatt (pl. π-s osztás, a grafikon.js számai helyett); látszik
// ala(svg, extra)     a rétegeket a tengelyek után, a görbék alá teszi (a görbe a színezés fölött marad)
// bovit(svg, extra)   a rétegeket a grafikon tetejére teszi
const A = require('../../../engine/abrak');

const TON = A.TON;
const SZ = { kek: TON.blue, piros: TON.red, zold: TON.green, lila: TON.purple, sarga: TON.amber };
const TOLT = { kek: '#9db8ff', piros: '#f4a3ad', zold: '#9fe0c0', lila: '#cdb8ff', sarga: '#ffdf80' };
const f1 = (v) => v.toFixed(1);

function ablak(o) {
  const W = o.w || 760, H = o.h || 520, L = 30, R = 50, T = 30, B = 40;
  const px = (x) => L + ((x - o.from) / (o.to - o.from)) * (W - L - R);
  const py = (y) => T + ((o.hi - y) / (o.hi - o.lo)) * (H - T - B);
  const x0 = Math.min(Math.max(px(0), L), W - R), y0 = Math.min(Math.max(py(0), T), H - B);
  return { px, py, x0, y0 };
}

function reteg(o, darabok) {
  const { px, py, y0 } = ablak(o);
  return darabok.map((d) => {
    const c = SZ[d.szin] || d.szin || TON.amber, t = TOLT[d.szin] || d.szin || TOLT.sarga;
    if (d.xjel) return A.resz(d.k, `<path d="M${px(d.x)} ${y0 - 8}V${y0 + 8}" stroke="${A.VON}" stroke-width="3"/>`
      + A.tx(px(d.x), y0 + 30, d.xjel, d.m || 28, { c: d.szin ? c : '#5a6478', halo: true }), false);
    if (d.tx) return A.resz(d.k, A.tx(px(d.x), py(d.y), d.tx, d.m || 34, { c, halo: true }), !d.latszik);
    if (d.poli) {
      const p = d.poli.map(([x, y], i) => `${i ? 'L' : 'M'}${f1(px(x))} ${f1(py(y))}`).join('') + 'Z';
      return A.resz(d.k, `<path d="${p}" fill="${t}" fill-opacity="0.6" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`, !d.latszik);
    }
    if (d.teglak) {
      const { f, a, b, n, felso } = d.teglak, h = (b - a) / n;
      const r = Array.from({ length: n }, (_, i) => {
        const xa = a + i * h, xb = xa + h, y = f(felso ? xb : xa), ya = Math.min(py(y), py(0)), yb = Math.max(py(y), py(0));
        return A.resz(`${d.k}_${i}`, `<rect x="${f1(px(xa))}" y="${f1(ya)}" width="${f1(px(xb) - px(xa))}" height="${f1(yb - ya)}" fill="${t}" fill-opacity="0.75" stroke="${c}" stroke-width="3"/>`, true);
      }).join('');
      return A.resz(d.k, r, false);
    }
    const g = d.g || (() => 0), N = d.n || 300, fel = [], le = [];
    for (let i = 0; i <= N; i++) { const x = d.a + ((d.b - d.a) * i) / N; fel.push(`${f1(px(x))} ${f1(py(d.f(x)))}`); le.unshift(`${f1(px(x))} ${f1(py(g(x)))}`); }
    return A.resz(d.k, `<path d="M${fel.join('L')}L${le.join('L')}Z" fill="${t}" fill-opacity="0.6" stroke="none"/>`, !d.latszik);
  }).join('');
}

const ala = (svg, extra) => svg.replace(/(<g data-k="ax">[\s\S]*?<\/g>)/, `$1${extra}`);
const bovit = (svg, extra) => svg.replace(/<\/svg>$/, extra + '</svg>');

module.exports = { reteg, ala, bovit };
