// 6.6 Exponenciális egyenletek – saját ábra (függvénygrafikon koordináta-rendszerben) a négy videóhoz.
// Az engine-t nem módosítja: kész svg-t ad az `abra` elemhez (A.svg, A.resz, A.tx, A.huz).
const A = require('../../../engine/abrak');

const VON = A.VON, INK = A.INK;
const szam = (v) => String(v).replace('.', ',').replace('-', '−');

// ---- Grafikon ----
// grafikon({ from, to, lo, hi, w, h, sz, xjel: [..], yjel: [..], tengely: 'x', fuggo: 'y',
//            gorbek: [{ k, f, tone, cimke, cx, cdy, lathato }],     // f: x -> y; a görbe rajzolódik (A.huz)
//            vonalak: [{ k, y, tone, cimke, lathato }],              // vízszintes szaggatott egyenes (y = b)
//            pontok: [{ k, x, y, tone, cimke, dx, dy, lathato }],    // kiemelt pont (metszéspont) felirattal
//            savok: [{ k, a, b, tone }] })                            // x-tengelyen színes sáv (egyenlőtlenség megoldása)
// Kulcsok: ax (tengelyek, látszik); a többi a saját k-ja, kezdetben rejtve (lathato: true -> látszik).
function grafikon(o) {
  const W = o.w || 760, H = o.h || 520, L = 40, R = 50, T = 30, B = 50;
  const px = (x) => L + ((x - o.from) / (o.to - o.from)) * (W - L - R);
  const py = (y) => T + ((o.hi - y) / (o.hi - o.lo)) * (H - T - B);
  const ton = (t) => A.TON[t || 'purple'] || t;
  const x0 = px(0), y0 = py(0), xa = L - 20, xb = W - 14;
  let ax = `<path d="M${xa} ${y0}H${xb}M${xb - 22} ${y0 - 12}L${xb} ${y0}L${xb - 22} ${y0 + 12}" stroke="${VON}" stroke-width="4" fill="none"/>`
    + A.tx(xb - 10, y0 + 34, o.tengely || 'x', 38, { c: INK })
    + `<path d="M${x0} ${H - 14}V${T - 14}M${x0 - 12} ${T + 8}L${x0} ${T - 14}L${x0 + 12} ${T + 8}" stroke="${VON}" stroke-width="4" fill="none"/>`
    + A.tx(x0 + 30, T + 4, o.fuggo || 'y', 38, { c: INK });
  (o.yjel || []).forEach((v) => { ax += `<path d="M${x0 - 9} ${py(v)}H${x0 + 9}" stroke="${VON}" stroke-width="4"/>` + A.tx(x0 - 16, py(v), szam(v), 28, { a: 'end', halo: true }); });
  (o.xjel || []).forEach((v) => { ax += `<path d="M${px(v)} ${y0 - 9}V${y0 + 9}" stroke="${VON}" stroke-width="4"/>` + A.tx(px(v), y0 + 30, szam(v), 28, { halo: true }); });
  let body = A.resz('ax', ax);
  (o.savok || []).forEach((s) => {
    const a = s.a == null ? xa : px(s.a), b = s.b == null ? xb - 24 : px(s.b);
    body += A.resz(s.k, `<path d="M${a} ${y0}H${b}" stroke="${ton(s.tone || 'green')}" stroke-width="16" stroke-opacity="0.8" stroke-linecap="round"/>`, !s.lathato);
  });
  (o.vonalak || []).forEach((v) => {
    body += A.resz(v.k, `<path d="M${xa} ${py(v.y)}H${xb - 30}" stroke="${ton(v.tone || 'amber')}" stroke-width="4" stroke-dasharray="14 10"/>`
      + (v.cimke ? A.tx(xb - 34, py(v.y) - 24, v.cimke, 32, { c: ton(v.tone || 'amber'), a: 'end', halo: true }) : ''), !v.lathato);
  });
  (o.gorbek || []).forEach((g) => {
    const N = 240, pts = [];
    for (let i = 0; i <= N; i++) {
      const x = o.from + ((o.to - o.from) * i) / N, y = g.f(x);
      if (y >= o.lo - 1e-9 && y <= o.hi + 1e-9) pts.push(`${px(x).toFixed(1)} ${py(y).toFixed(1)}`);
    }
    const cx = g.cx != null ? g.cx : o.to - 0.6, cy = Math.min(o.hi, Math.max(o.lo, g.f(cx)));
    body += A.resz(g.k, A.huz('M' + pts.join('L'), ton(g.tone), 7)
      + (g.cimke ? A.tx(px(cx) + (g.cdx || 0), py(cy) + (g.cdy || -30), g.cimke, 34, { c: ton(g.tone), halo: true }) : ''), !g.lathato);
  });
  (o.pontok || []).forEach((p) => {
    body += A.resz(p.k, `<path d="M${px(p.x)} ${py(p.y)}V${y0}" stroke="${ton(p.tone || 'green')}" stroke-width="3" stroke-dasharray="8 8"/>`
      + `<circle cx="${px(p.x)}" cy="${py(p.y)}" r="12" fill="${ton(p.tone || 'green')}" stroke="#fff" stroke-width="3"/>`
      + (p.cimke ? A.tx(px(p.x) + (p.dx || 0), py(p.y) + (p.dy || -36), p.cimke, 32, { c: ton(p.tone || 'green'), halo: true }) : ''), !p.lathato);
  });
  return A.svg(W, H, body, o.sz || W);
}

module.exports = { grafikon, szam };
