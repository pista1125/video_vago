// 7.3 Kamatos kamat – saját ábrák a négy videóhoz (az engine-t nem módosítja: kész svg az `abra` elemhez).
//   const K = require('../abrak73');
//
// idovonal({ ertekek, cimkek, szorzo, w, sz, tone })   évenkénti kamatozás idővonalon
//   ertekek: ['1 000 000', '1 100 000', …]  (a 0. elem rögtön látszik)
//   cimkek:  ['ma', '1. év', …]             (az idővonal alatti feliratok, mind látszanak)
//   szorzo:  '× 1,1' vagy tömb (lépésenként más felirat)
//   Kulcsok: ax (vonal, feliratok, az e0 doboz – látszik), e1 … eN (az év végi érték), n1 … nN (a szorzós ív) – rejtve.
//   Használat: cs('t', { mutat: ['n1+e1'] }), szín: cs('t', { szin: [['e3', 'sarga']] }).
//
// szorzoDoboz(regi, szorzo, uj, o)   régi érték → (× q) → új érték, három doboz egy sorban
//   Kulcsok: r (régi, látszik), q (szorzó nyíllal), u (új) – rejtve.
const A = require('../../../engine/abrak');

const VON = A.VON, INK = A.INK;
const TON = A.TON;

function doboz(x, y, w, h, szoveg, m, szin, kitolt) {
  return `<rect data-sz="" x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="16" fill="${kitolt || '#ffffff'}" stroke="${szin}" stroke-width="5"/>`
    + A.tx(x, y + 2, szoveg, m);
}

function idovonal(o) {
  const n = o.ertekek.length - 1, W = o.w || 1500, H = o.h || 300, L = 110, R = 110;
  const yv = 210, yb = 100, m = o.m || (n > 4 ? 30 : 36);
  const x = (i) => L + (i * (W - L - R)) / n;
  const bw = Math.min(((W - L - R) / n) * 0.86, 280), bh = 62;
  const szin = TON[o.tone || 'blue'] || o.tone;
  let ax = `<path d="M${L - 70} ${yv}H${W - 40}M${W - 62} ${yv - 12}L${W - 40} ${yv}L${W - 62} ${yv + 12}" stroke="${VON}" stroke-width="5" fill="none"/>`;
  for (let i = 0; i <= n; i++) {
    ax += `<circle cx="${x(i)}" cy="${yv}" r="10" fill="${szin}"/>` + A.tx(x(i), yv + 44, o.cimkek[i], 32, { c: '#5a6478' });
  }
  ax += A.resz('e0', doboz(x(0), yb, bw, bh, o.ertekek[0], m, szin, A.C.kek));
  let body = A.resz('ax', ax);
  for (let i = 1; i <= n; i++) {
    const sz = Array.isArray(o.szorzo) ? o.szorzo[i - 1] : o.szorzo;
    const xa = x(i - 1) + 14, xb = x(i) - 14, xm = (xa + xb) / 2;
    body += A.resz('n' + i, A.huz(`M${xa} ${yv - 16}Q${xm} ${yv - 70} ${xb} ${yv - 16}`, TON.amber, 5)
      + `<path d="M${xb - 4} ${yv - 40}L${xb} ${yv - 16}L${xb - 24} ${yv - 26}" stroke="${TON.amber}" stroke-width="5" fill="none" stroke-linecap="round"/>`
      + A.tx(xm, yv - 62, sz, 30, { c: TON.amber, halo: true }), true);
    body += A.resz('e' + i, doboz(x(i), yb, bw, bh, o.ertekek[i], m, szin), true);
  }
  return A.svg(W, H, body, o.sz || W);
}

function szorzoDoboz(regi, szorzo, uj, o = {}) {
  const W = o.w || 1100, H = 170, m = o.m || 44;
  const szin = TON[o.tone || 'blue'] || o.tone;
  return A.svg(W, H,
    A.resz('r', doboz(190, 85, 340, 100, regi, m, szin, A.C.kek))
    + A.resz('q', A.huz(`M380 85H${W - 380}`, TON.amber, 6)
      + `<path d="M${W - 404} 69L${W - 380} 85L${W - 404} 101" stroke="${TON.amber}" stroke-width="6" fill="none" stroke-linecap="round"/>`
      + `<circle cx="${W / 2}" cy="85" r="62" fill="#fff4d6" stroke="${TON.amber}" stroke-width="5"/>` + A.tx(W / 2, 87, szorzo, 40, { c: TON.amber }), true)
    + A.resz('u', doboz(W - 190, 85, 340, 100, uj, m, szin, A.C.zold), true), o.sz || W);
}

module.exports = { idovonal, szorzoDoboz };
