// 16.2 Események – kiegészítő ábrák a közös ../valszin.js mellé (kész svg az `abra` elemhez).
// venn2({ A, B, t: { a, ab, b, ki } })   két esemény Venn-ábrája. Színezhető tartományok: 'a' (csak A), 'ab', 'b' (csak B), 'ki'; a szövegek kulcsa: 'ta', 'tab', 'tb', 'tki' (r: rejtettek listája)
// kapcs('soros' | 'parhuzamos', [nevek]) két alkatrész kapcsolása; színezhető: 'e0', 'e1'
// tartomany(nyitva)                      2023. okt. emelt 8.: kör három résztartománnyal; átjárók: 'AB', 'AC', 'BC' (színezhetők); nyitva: { AB: true, … } előre kiszínezi (true: zöld, false: piros)
const A = require('../../../engine/abrak');
const { TON, VIL } = require('../valszin');
const T = (x, y, s, m = 36, c = '#1d2a4d') => `<text x="${x}" y="${y}" font-size="${m}" text-anchor="middle" dominant-baseline="central" fill="${c}">${s}</text>`;
const lap = (W, H, b) => A.svg(W, H, `<rect x="0" y="0" width="${W}" height="${H}" rx="22" fill="#ffffff"/>${b}`);

function venn2(o) {
  const t = o.t || {}, r = o.r || [], y1 = 82, y2 = 298;
  const p = (k, d) => A.resz(k, `<path data-sz="" d="${d}" fill="#ffffff" stroke="none"/>`);
  const f = (k, x, y) => (t[k] == null ? '' : A.resz('t' + k, T(x, y, t[k]), r.includes('t' + k)));
  return lap(600, 380, A.resz('ki', `<rect data-sz="" x="12" y="12" width="576" height="356" rx="16" fill="#ffffff" stroke="${TON.szurke}" stroke-width="4"/>`)
    + p('a', `M300 ${y1}A135 135 0 1 0 300 ${y2}A135 135 0 0 1 300 ${y1}Z`) + p('ab', `M300 ${y1}A135 135 0 0 1 300 ${y2}A135 135 0 0 1 300 ${y1}Z`) + p('b', `M300 ${y1}A135 135 0 1 1 300 ${y2}A135 135 0 0 0 300 ${y1}Z`)
    + `<circle cx="219" cy="190" r="135" fill="none" stroke="${TON.blue}" stroke-width="6"/><circle cx="381" cy="190" r="135" fill="none" stroke="${TON.red}" stroke-width="6"/>`
    + T(30, 46, o.A || 'A', 38, TON.blue).replace('middle', 'start') + T(570, 46, o.B || 'B', 38, TON.red).replace('middle', 'end') + f('a', 158, 190) + f('ab', 300, 190) + f('b', 442, 190) + f('ki', 300, 344));
}

function kapcs(mod, nevek) {
  const v = (d) => `<path d="${d}" fill="none" stroke="${TON.szurke}" stroke-width="6" stroke-linejoin="round"/>`;
  const d = (k, x, y, s) => A.resz(k, `<rect data-sz="" x="${x}" y="${y}" width="150" height="76" rx="14" fill="#ffffff" stroke="${TON.blue}" stroke-width="5"/>` + T(x + 75, y + 39, s));
  const v2 = `<circle cx="24" cy="${mod === 'soros' ? 64 : 116}" r="9" fill="${TON.szurke}"/><circle cx="536" cy="${mod === 'soros' ? 64 : 116}" r="9" fill="${TON.szurke}"/>`;
  return mod === 'soros' ? lap(560, 128, v('M24 64H536') + v2 + d('e0', 90, 26, nevek[0]) + d('e1', 320, 26, nevek[1]))
    : lap(560, 232, v('M24 116H130V62H430V116H536M130 116V170H430V116') + v2 + d('e0', 205, 24, nevek[0]) + d('e1', 205, 132, nevek[1]));
}

function tartomany(ny = {}, o = {}) {
  const c = 190, R = 160, ir = { AB: 210, AC: 330, BC: 90 };
  const sug = (a) => [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)];
  let b = `<circle cx="${c}" cy="${c}" r="${R}" fill="#f4f7ff" stroke="${TON.szurke}" stroke-width="7"/>`;
  Object.entries(ir).forEach(([k, a]) => { const [x, y] = sug(a), q = (r) => `${(c + r * x).toFixed(1)} ${(c + r * y).toFixed(1)}`;
    b += `<path d="M${q(0)}L${q(50)}M${q(114)}L${q(R)}" stroke="${TON.szurke}" stroke-width="7" stroke-linecap="round"/>`;
    b += A.resz(k, `<rect data-sz="" x="-32" y="-13" width="64" height="26" rx="6" transform="translate(${q(82)}) rotate(${a})" fill="${ny[k] == null ? '#ffffff' : ny[k] ? VIL.green : VIL.red}" stroke="${ny[k] == null ? TON.szurke : ny[k] ? TON.green : TON.red}" stroke-width="4" stroke-dasharray="9 7"/>`); });
  b += T(c, 82, 'A', 46, TON.blue) + T(92, 250, 'B', 46, TON.purple) + T(288, 250, 'C', 46, TON.purple);
  return lap(380, o.felirat ? 430 : 380, b + (o.felirat ? T(c, 398, o.felirat, 36) : ''));
}
module.exports = { venn2, kapcs, tartomany };
