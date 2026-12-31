// Forrás: érettségi 4.1 tananyag (hatványozás)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
const P = (a, n) => a + '<sup>' + n + '</sup>';
module.exports = { id: 'rovid_05_ketto_a_szazon', cim: '2 a századikon vagy 10 a harmincadikon?', reszek: [
  T(['Melyik a nagyobb: 2 a századikon, vagy 10 a harmincadikon?'], [cim(P(2, 100) + ' vagy ' + P(10, 30)+ '?')]),
  A([['Számológép nélkül! Te melyikre tippelsz?', 3]], [
    sav('<span style="font-size:130px">' + P(2, 100) + '</span>', 90, 380, 400, { h: 330, d: 0.1 }), fo('?', 480, { x: 490, w: 100, d: 0.5 }),
    sarga('<span style="font-size:130px">' + P(10, 30) + '</span>', 590, 380, 400, { h: 330, d: 0.8 }),
    k('<span style="color:var(--lila)">Melyik nagyobb?</span>', 200, 830, { d: 1.2 }), ora(1040, 0, 3)]),
  T(['A 10 nagyobb alap, a 100 viszont nagyobb kitevő. Ki nyer?'], [cim('Ki nyer? 🥊')]),
  A(['Egyetlen dolgot kell tudnod: 2 a tizediken 1024.', 'Ez egy kicsit több, mint 1000, vagyis 10 a harmadikon.', 'Most emeld mindkét oldalt tizedik hatványra!', '2 a századikon, 10 a harmincadikon. A 2 a századikon a nagyobb!'], [
    fo('Az ötlet 💡', 250, { kezdet: true }),
    k(P(2, 10) + ' = 1024', 230, 390, { d: 1.6 }),
    k('1024 &gt; 1000', 270, 530, { s: 1, d: 0.4 }), k(P(2, 10) + ' &gt; ' + P(10, 3), 290, 670, { s: 1, d: 2.2 }),
    k('(' + P(2, 10) + ')' + '<sup>10</sup> &gt; (' + P(10, 3) + ')<sup>10</sup>', 180, 830, { s: 2, d: 0.6, irdur: 1.6 }),
    k(P(2, 100) + ' &gt; ' + P(10, 30), 260, 990, { s: 3, d: 0.5, irdur: 1.6 }),
    valasz(P(2, 100) + ' a nagyobb', 1180, { s: 3, d: 3 })]),
  T(['Nem kiszámolni kell, hanem ügyesen összehasonlítani.', 'Te eltaláltad? Írd meg kommentben!'],
    [cim('Hasonlítsd össze! ✅', { kf: [{ s: 1, html: 'Te eltaláltad? 💬', pop: true }] }), markas(1)]),
] };
