// Forrás: érettségi 7.1 tananyag (összetett arányosság)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
const sorok = (n, y, o) => ({ cls: 'rajz', html: `<div style="font-size:78px;line-height:1.25">${n}</div>`, x: 70, y, ...o });
module.exports = { id: 'rovid_16_harom_ember', cim: '3 ember, 3 nap, 3 kerítés', reszek: [
  T(['3 ember 3 nap alatt 3 kerítést fest le. 6 ember 6 nap alatt mennyit?'], [cim('6 ember, 6 nap<br>= ? kerítés 🖌️')]),
  A(['3 ember, 3 nap, 3 kerítés.', ['6 ember, 6 nap. Hány kerítés?', 3]], [
    fo('Ennyit tudunk', 250, { kezdet: true }),
    sav('3 ember', 60, 400, 270, { d: 0.2 }), sav('3 nap', 345, 400, 270, { d: 0.8 }), sarga('3 kerítés', 630, 400, 290, { d: 1.5 }),
    sav('6 ember', 60, 600, 270, { s: 1, d: 0.2 }), sav('6 nap', 345, 600, 270, { s: 1, d: 0.9 }), sarga('?', 630, 600, 290, { s: 1, d: 1.6 }),
    ora(900, 1, 2.6, 3, { x: 400, w: 220, h: 220 })]),
  T(['Ha rávágtad, hogy 6, akkor állj meg egy pillanatra!'], [cim('Hat? ❌')]),
  A(['Egyszerre csak egy dolgot változtass!', 'Kétszer annyi ember, ugyanúgy 3 nap: kétszer annyi kerítés, vagyis 6.', 'Most kétszer annyi nap: ez megint a duplája, 12.', 'Tehát 6 ember 6 nap alatt 12 kerítést fest le.'], [
    fo('Lépésenként! 👣', 250, { kezdet: true }),
    sav('3 ember', 60, 390, 270, { d: 0.6 }), sav('3 nap', 345, 390, 270, { d: 0.6 }), sarga('3 kerítés', 630, 390, 290, { d: 0.6 }),
    k('<span style="font-size:90px;color:var(--lila)">ember × 2</span>', 80, 512, { s: 1, d: 0.2 }),
    sav('6 ember', 60, 650, 270, { s: 1, d: 0.8 }), sav('3 nap', 345, 650, 270, { s: 1, d: 1.8 }), sarga('6 kerítés', 630, 650, 290, { s: 1, d: 3.8 }),
    k('<span style="font-size:90px;color:var(--lila)">nap × 2</span>', 370, 772, { s: 2, d: 0.2 }),
    sav('6 ember', 60, 910, 270, { s: 2, d: 0.8 }), sav('6 nap', 345, 910, 270, { s: 2, d: 1 }), sarga('12 kerítés', 630, 910, 290, { s: 2, d: 2.4 }),
    valasz('12 kerítés', 1150, { s: 3, d: 1.4 })]),
  T(['Kétszer kettő az négy: négyszer annyi munka.', 'Küldd el annak, aki hatot mondana!'], [cim('2 · 2 = 4-szeres ✅', { kf: [{ s: 1, html: 'Küldd tovább! 📲', pop: true }] }), markas(1)]),
] };
