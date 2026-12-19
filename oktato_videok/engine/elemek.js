// Rövid írásmód a content.js-ekhez (a kész elemek leírása: render.html).
//   const { sor, feladat, pontok, SZUNET, valasz, kiemelt, jegyzet, fej, tabla, tort, alatt, rekesz, ir, cs } = require('../../../../engine/elemek');
const PAUSE = 5;
const sor = (tone, icon, html, badge) => ({ t: 'line', tone, icon, html, ...(badge ? { badge } : {}) });
const igaz = (html) => sor('green', 'I', html, 'Igaz');      // a "say"-ben el kell hangzania: „igaz”
const hamis = (html) => sor('red', 'H', html, 'Hamis');      // a "say"-ben el kell hangzania: „hamis”
const feladat = (n, szint, forras, pont, html) => ({ t: 'feladat', n, szint, forras, pont, html });
const pontok = (html) => sor('amber', '🎯', '<b>Pontozás:</b> ' + html);
const valasz = (html) => ({ t: 'valasz', html });
const kiemelt = (tone, title, html) => ({ t: 'callout', tone, title, html });
const jegyzet = (html) => ({ t: 'note', html });
const eredmeny = (html) => ({ t: 'result', html });
const fej = (cells, cols) => ({ t: 'thead', cells, cols });
const tabla = (cells, cols) => ({ t: 'trow', cells, cols });
const tort = (a, b) => `<span class="tort"><span>${a}</span><span class="tv">—</span><span>${b}</span></span>`;
const SZUNET = (say) => ({ say: say || 'Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: PAUSE,
  show: { t: 'szunet', sec: PAUSE } });
// n alatt a k: alatt(10, 3)
const alatt = (n, k) => `<span class="alatt"><span class="az">(</span><span class="ak"><span>${n}</span><span>${k}</span></span><span class="az">)</span></span>`;
// ábrák rövid írása: rekesz('r', ['százas', 'tízes', 'egyes']), majd ir('r', [[0, 4, 'nem lehet 0', 'red'], [1, 5]], '= 100');  cs('g', { el: ['AB'] }) = ábra-művelet
const rekesz = (id, cimkek, o) => ({ t: 'rekesz', id, ...(Array.isArray(cimkek) ? { cimkek } : { n: cimkek }), ...o });
const ir = (id, L, ered) => ({ t: 'do', id, ir: L.map(([i, v, ok, tone]) => ({ i, v, ok, tone })), ...(ered ? { ered } : {}) });
const cs = (id, o) => ({ t: 'do', id, ...o });
module.exports = { rekesz, ir, cs, alatt, sor, igaz, hamis, feladat, pontok, valasz, kiemelt, jegyzet, eredmeny, fej, tabla, tort, SZUNET };
