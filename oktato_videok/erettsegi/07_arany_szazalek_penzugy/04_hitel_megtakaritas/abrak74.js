// 7.4 Megtakarítás, hitel, törlesztés – saját ábra a négy videóhoz (az engine-t nem módosítja: kész svg az `abra` elemhez).
//   const P = require('../abrak74');
//
// befizetesek({ n, x, q, eleje, ertek, hitel, cimkek, w, sz })   „sávos idővonal”: minden befizetés egy külön sor,
//   a sáv a befizetés pillanatától a futamidő végéig tart, a végén a felkamatozott érték (x · qᵏ) a sor színével.
//   n: a befizetések száma; x: a befizetés felirata ('100 000' vagy 'T'); q: a kamattényező felirata ('1,1' vagy 'q');
//   eleje: true -> időszak eleji befizetés (a k-adik a (k−1). osztásnál), különben időszak végi (a k-adik a k. osztásnál);
//   ertek: ['133 100', …] (soronként a kiszámolt érték, elhagyható); cimkek: az n + 1 osztás felirata (elhagyható);
//   hitel: { H: '2 000 000', ertek: '2 662 000' } -> legfelül egy piros sor: a felvett hitel a 0. osztástól a végéig kamatozik.
//   kit: ['18', '17', …] -> a kitevők felirata soronként (ha az ábra csak néhány befizetést mutat).
//   Kulcsok: ax (tengely, feliratok – látszik), r1 … rn (a befizetések sorai, rejtve), h (a hitel sora, rejtve), cel (a vég jelölése, rejtve).
//   Használat: cs('g', { mutat: ['r1', 'r2', 'r3'] }); kiemelés: cs('g', { szin: [['r1', 'sarga']] }).
//
// SZINEK: a sorok színei (a képlet tagjainak színezéséhez a content.js-ben).
const A = require('../../../engine/abrak');

const VON = A.VON, TON = A.TON;
const SZINEK = [TON.blue, TON.purple, TON.green, TON.amber, TON.cyan, TON.red, '#b0408a', '#5a6a00'];

function befizetesek(o) {
  const n = o.n, W = o.w || 1600, L = 70, R = o.R || 470, rowH = o.rowH || 66, top = 40;
  const hitel = !!o.hitel, sorok = n + (hitel ? 1 : 0);
  const yAx = top + sorok * rowH + 24, H = yAx + 70;
  const x = (i) => L + (i * (W - L - R)) / n;
  const m = o.m || 34, mk = o.mk || 26;
  const cim = o.cimkek || Array.from({ length: n + 1 }, (_, i) => (i < n ? `${i + 1}. év eleje` : `${n}. év vége`));

  // tengely
  let ax = `<path d="M${L - 40} ${yAx}H${x(n) + 40}" stroke="${VON}" stroke-width="5" fill="none"/>`;
  for (let i = 0; i <= n; i++) {
    ax += `<path d="M${x(i)} ${yAx - 12}V${yAx + 12}" stroke="${VON}" stroke-width="5"/>`
      + A.tx(x(i), yAx + 38, cim[i], mk, { c: '#5a6478' });
  }
  let body = A.resz('ax', ax);
  body += A.resz('cel', `<path d="M${x(n)} ${top - 20}V${yAx}" stroke="${TON.red}" stroke-width="4" stroke-dasharray="12 10" fill="none"/>`, true);

  const term = (alap, e) => (typeof e === 'string' ? `${alap} · ${o.q}${A.fel(e, m)}` : e === 0 ? alap : e === 1 ? `${alap} · ${o.q}` : `${alap} · ${o.q}${A.fel(e, m)}`);
  const sorRajz = (k, y, d, szin, alap, e, ertek, felirat) => {
    const vege = x(n);
    return A.huz(`M${x(d)} ${y}H${vege}`, szin, 12, 'opacity="0.85"')
      + `<circle data-sz="" cx="${x(d)}" cy="${y}" r="13" fill="${szin}"/>`
      + (e === 0 ? '' : A.tx(x(d), y - 26, felirat, mk + 2, { c: szin, halo: true }))
      + A.tx(vege + 22, y + 2, term(alap, e) + (ertek && e > 0 ? ` = ${ertek}` : ''), m, { c: szin, a: 'start' });
  };

  let y = top + 14;
  if (hitel) {
    body += A.resz('h', sorRajz(0, y, 0, TON.red, o.hitel.alap || 'H', o.hitel.kit || n, o.hitel.ertek, o.hitel.H), true);
    y += rowH;
  }
  for (let k = 1; k <= n; k++) {
    const d = o.eleje ? k - 1 : k, e = n - d, szin = SZINEK[(k - 1) % SZINEK.length];
    body += A.resz('r' + k, sorRajz(k, y, d, szin, o.x, o.kit ? o.kit[k - 1] : e, o.ertek && o.ertek[k - 1], o.xf || o.x), true);
    y += rowH;
  }
  return A.svg(W, H, body, o.sz || W);
}

// színes szöveg a képletekben (a sorok színével)
const szines = (k, html) => `<span style="color:${SZINEK[(k - 1) % SZINEK.length]}">${html}</span>`;

module.exports = { befizetesek, szines, SZINEK };
