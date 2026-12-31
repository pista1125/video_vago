// Forrás: érettségi 5.2 tananyag (nevezetes azonosságok)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
module.exports = { id: 'rovid_07_fejszamolas', cim: 'Mennyi 49-szer 51?', reszek: [
  T(['Mennyi 49-szer 51? Fejben, öt másodperc alatt!'], [cim('49 · 51 = ?<br>⏱️ 5 mp')]),
  A([['Indul az idő!', 5]], [fo('<span style="font-size:190px">49 · 51</span>', 420, { kezdet: true }), ora(800, 0, 1, 5, { x: 380, w: 260, h: 260 })]),
  T(['Nem kell összeszorozni. Van egy trükk!'], [cim('Van egy trükk! 🤫')]),
  A(['Mindkettő az 50 szomszédja: 50 mínusz 1, és 50 plusz 1.', '50-szer 50 az 2500.', 'Ebből vegyél el 1-et, és kész: 2499!', 'Ugyanígy 29-szer 31: 900 mínusz 1, vagyis 899.'], [
    fo('49 · 51', 250, { kezdet: true }),
    sav('50 − 1', 110, 390, 390, { d: 1.6 }), sarga('50 + 1', 530, 390, 390, { d: 2.8 }),
    sor('50 · 50', '2500', 570, { s: 1, d: 0.3, irdur: 1.2 }), sor('2500 − 1', '2499', 705, { s: 2, d: 0.8 }),
    valasz('49 · 51 = 2499', 870, { s: 2, d: 2.6 }),
    sor('29 · 31', '900 − 1', 1070, { s: 3, d: 0.6, irdur: 1.6 }), sor('29 · 31', '899', 1200, { s: 3, d: 3, irdur: 0.9 })]),
  T(['Ez az a plusz b-szer a mínusz b azonosság. A függvénytáblában is benne van.', 'Most te jössz! Mennyi 68-szor 72? Írd meg kommentben!'],
    [cim('(a + b)(a − b)<br>= a² − b²', { kf: [{ s: 1, html: '68 · 72 = ? 💬', pop: true }] }), markas(1)]),
] };
