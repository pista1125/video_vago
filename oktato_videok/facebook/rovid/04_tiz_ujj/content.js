// Forrás: érettségi 3.2 tananyag (kettes számrendszer)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
const ujj = (v, i, y, o) => sarga(String(v), 60 + i * 178, y, 162, { h: 130, ...o });
module.exports = { id: 'rovid_04_tiz_ujj', cim: 'Meddig tudsz elszámolni a tíz ujjadon?', reszek: [
  T(['Meddig tudsz elszámolni a tíz ujjadon? Nem tízig!'], [cim('Tíz ujj ✋🤚<br>Meddig jutsz?')]),
  A(['Adj minden ujjadnak egy értéket! 1, 2, 4, 8, 16, mindig a dupláját.', 'Amelyik ujjad fent van, azt hozzáadod. Itt a 2 meg az 1, az 3.', ['Szerinted meddig jutsz el tíz ujjal?', 3]], [
    fo('Az egyik kezed ✋', 255, { kezdet: true }),
    ...[16, 8, 4, 2, 1].map((v, i) => ujj(v, i, 400, { d: 2 + (4 - i) * 0.55, kf: i < 3 ? [{ s: 1, d: 0.6, op: 0.28 }] : [{ s: 1, d: 0.6, sc: 1.06 }] })),
    k('2 + 1 = 3', 300, 590, { s: 1, d: 2.4 }),
    k('<span style="color:var(--lila)">Tíz ujjal?</span>', 290, 840, { s: 2 }), ora(1040, 2, 2)]),
  T(['Nem százig, és nem is ötszázig!'], [cim('Több mint 500! 🤯')]),
  A(['Ha az egyik kezeden minden ujj fent van, az 31.', 'A másik kezed folytatja: 32, 64, 128, 256, 512.', 'Ha mind a tíz fent van, az összesen 1023!'], [
    fo('Mind a tíz ujj ✋🤚', 255, { kezdet: true }),
    ...[16, 8, 4, 2, 1].map((v, i) => ujj(v, i, 400, { kezdet: true })),
    sor('1 + 2 + 4 + 8 + 16', '31', 540, { egyenlo: 730, irdur: 1.6, d: 0.6 }),
    ...[512, 256, 128, 64, 32].map((v, i) => ({ ...ujj(v, i, 730, { s: 1, d: 1.2 + (4 - i) * 0.6 }), cls: 'sav' })),
    sor('31 + 992', '1023', 890, { egyenlo: 570, s: 2, d: 0.4 }),
    valasz('1023-ig!', 1130, { s: 2, d: 2.2 })]),
  T(['Ez a kettes számrendszer, így számol a telefonod is.', 'Kövess be, holnap jön a következő!'],
    [cim('Kettes<br>számrendszer 📱', { kf: [{ s: 1, html: 'Holnap új<br>fejtörő! 🔔', pop: true }] }), markas(1)]),
] };
