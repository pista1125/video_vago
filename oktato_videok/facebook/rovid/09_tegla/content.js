// Forrás: érettségi 6.1 feladatmegoldás (mérlegelv)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
const tegla = (x, y, w, o) => ({ cls: 'tegla', html: '', x, y, w, h: 110, ...o });
const suly = (x, y, o) => sav('1 kg', x, y, 170, { h: 110, ...o });
module.exports = { id: 'rovid_09_tegla', cim: 'Hány kiló a tégla?', reszek: [
  T(['Egy tégla 1 kiló, meg egy fél tégla. Hány kiló a tégla?'], [cim('Hány kiló<br>a tégla? 🧱')]),
  A(['Vagyis egy tégla tömege pont annyi, mint 1 kiló és még egy fél tégla.', ['Szerinted mennyi?', 3]], [
    fo('Egy tégla =', 290, { kezdet: true }), tegla(340, 440, 340, { d: 0.6 }),
    fo('1 kg + egy fél tégla', 640, { d: 1.8 }), suly(280, 780, { d: 2 }), tegla(500, 780, 170, { d: 3 }),
    ora(1050, 1, 1.4)]),
  T(['Ha másfelet mondtál, te is beleestél!'], [cim('Másfél? ❌')]),
  A(['Tedd mérlegre! Balra egy egész tégla, jobbra egy fél tégla és 1 kiló.', 'Vegyél le mindkét oldalról egy fél téglát!', 'Balra marad egy fél tégla, jobbra 1 kiló. Egyensúlyban vannak.', 'Ha a fél tégla 1 kiló, akkor az egész 2 kiló.'], [
    fo('Mérleg ⚖️', 250, { kezdet: true }),
    { cls: 'gerenda', html: '', x: 60, y: 620, w: 900, h: 22, kezdet: true }, { cls: 'talp', html: '', x: 460, y: 642, w: 100, h: 90, kezdet: true },
    tegla(100, 510, 170, { d: 1 }), tegla(270, 510, 170, { d: 1, kf: [{ s: 1, d: 0.6, y: 300, op: 0, dur: 0.8 }] }),
    tegla(570, 510, 170, { d: 2.6, kf: [{ s: 1, d: 0.6, y: 300, op: 0, dur: 0.8 }] }), suly(750, 510, { d: 3.6 }),
    sor('fél tégla', '1 kg', 790, { s: 2, d: 1 }), sor('egy tégla', '2 kg', 930, { s: 3, d: 1 }),
    valasz('A tégla 2 kg', 1130, { s: 3, d: 2.6 })]),
  T(['Ez a mérlegelv, erre épül az egyenletmegoldás az érettségin is.', 'Küldd el annak, aki másfelet mondana!'],
    [cim('Mérlegelv ✅', { kf: [{ s: 1, html: 'Küldd tovább! 📲', pop: true }] }), markas(1)]),
] };
