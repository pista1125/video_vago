// Forrás: érettségi 3.3 feladatmegoldás (szakaszos tizedestört)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
const jegy = (v, i, y, o) => sav(String(v), 60 + i * 148, y, 134, { h: 130, ...o });
module.exports = { id: 'rovid_17_szazadik_jegy', cim: 'A századik tizedesjegy', reszek: [
  T(['Mi az 5 heted századik tizedesjegye? Kiírnál száz számjegyet?'], [cim('A 100. tizedesjegy? 🔢')]),
  A(['Az 5 osztva 7-tel, az 0,714285, és aztán elölről kezdődik.', ['Mi áll a századik helyen?', 3]], [
    sor('5 : 7', '0,714285…', 290, { egyenlo: 380, d: 0.4, irdur: 2.4 }),
    ...[7, 1, 4, 2, 8, 5].map((v, i) => jegy(v, i, 510, { d: 3 + i * 0.25 })), k('újra és újra', 270, 680, { d: 5 }),
    k('<span style="color:var(--lila)">100. jegy = ?</span>', 220, 880, { s: 1 }), ora(1090, 1, 1.9)]),
  T(['Nem kell százig írni! Csak osztani kell.'], [cim('Van gyorsabb út! ⚡')]),
  A(['6 számjegy ismétlődik, ezért oszd el a 100-at 6-tal!', '16-szor megvan a 6, az 96 jegy. Marad 4.', 'Tehát a századik jegy ugyanaz, mint a negyedik.', 'Számoljuk ki: 7, 1, 4, 2. A századik jegy a 2!'], [
    fo('6 jegy ismétlődik', 250, { kezdet: true }),
    ...[7, 1, 4, 2, 8, 5].map((v, i) => jegy(v, i, 400, { kezdet: true, kf: i === 3 ? [{ s: 3, d: 2.4, sc: 1.18, dur: 0.3 }] : [{ s: 3, d: 2.4, op: 0.35, dur: 0.3 }] })),
    sor('16 · 6', '96', 590, { s: 1, d: 0.4, irdur: 1 }), sor('100 − 96', '4', 725, { s: 1, d: 2.2, irdur: 1 }),
    k('100. jegy = 4. jegy', 130, 890, { s: 2, d: 0.6, irdur: 1.4 }), valasz('A századik jegy: 2', 1090, { x: 90, w: 820, s: 3, d: 3 })]),
  T(['A maradék mindent elárul, ez a számelmélet egyik legjobb trükkje.', 'És mi az ezredik jegy? Írd meg kommentben!'], [cim('A maradék számít ✅', { kf: [{ s: 1, html: 'És az 1000.? 💬', pop: true }] }), markas(1)]),
] };
