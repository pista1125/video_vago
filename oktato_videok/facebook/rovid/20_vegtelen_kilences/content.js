// Forrás: érettségi 3.3 tananyag (szakaszos tizedestört)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
module.exports = { id: 'rovid_20_vegtelen_kilences', cim: '0,999… és az 1', reszek: [
  T(['0,999, és a kilencesek sosem érnek véget. Ez kisebb, mint 1?'], [cim('0,999… &lt; 1 ?')]),
  A([['Gondold végig! Kisebb, nagyobb, vagy egyenlő?', 3]], [
    fo('<span style="font-size:170px">0,9999…</span>', 340, { kezdet: true }),
    sav('&lt; 1', 110, 650, 250, { d: 0.9, h: 150 }), sav('= 1', 385, 650, 250, { d: 2.1, h: 150 }), sav('&gt; 1', 660, 650, 250, { d: 1.5, h: 150 }), ora(930, 0, 3.6, 3, { x: 410, w: 200, h: 200 })]),
  T(['Pontosan egyenlő! Nem majdnem, hanem teljesen.'], [cim('Pontosan 1! 😳')]),
  A(['Nézd az egyharmadot! Tizedes törtként 0,333, és így tovább.', 'Szorozd meg mindkét oldalt 3-mal!', 'Bal oldalon háromszor egyharmad, az 1.', 'Jobb oldalon minden hármasból kilences lesz: 0,999. Tehát a kettő ugyanaz!'], [
    fo('Bizonyítsuk be!', 250, { kezdet: true }),
    sor('1/3', '0,333…', 400, { egyenlo: 430, d: 0.8, irdur: 1.6 }), k('<span style="color:var(--lila)">· 3</span>', 420, 540, { s: 1, d: 0.6, irdur: 0.5 }),
    sor('3 · 1/3', '3 · 0,333…', 680, { egyenlo: 430, s: 1, d: 1.2, irdur: 1.4 }),
    k('1', 330, 830, { s: 2, d: 1.2, irdur: 0.4 }), k('= 0,999…', 416, 830, { s: 3, d: 1.6, irdur: 1.2 }),
    valasz('0,999… = 1', 1080, { s: 3, d: 3.6 })]),
  T(['Ugyanaz a szám, csak kétféleképpen leírva.', 'Elhiszed? Írd meg kommentben!'], [cim('Egy szám, két alak ✅', { kf: [{ s: 1, html: 'Elhiszed? 💬', pop: true }] }), markas(1)]),
] };
