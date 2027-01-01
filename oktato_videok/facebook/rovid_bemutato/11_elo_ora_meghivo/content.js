// Élő érettségi órák, meghívó. Az árak az éles oldalról (2026-12-31): 2990 Ft/óra, 4990 Ft/heti két óra.
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
module.exports = { id: 'rovid_11_elo_ora_meghivo', cim: 'Élő érettségi órák – meghívó', reszek: [
  T(['Idén érettségizel matekból, és nem tudod, hol kezdd? Segítek!'], [cim('Idén érettségizel<br>matekból? 🎓')]),
  A(['Január 12-től heti két élő, online órát tartok, délután 5-től 6-ig.', 'Kedden átvesszük az elméletet, csütörtökön érettségi feladatokat oldunk meg.', '16 hét alatt végigmegyünk a középszintű témakörökön, a végén próbaérettségivel.'], [
    fo('Élő matekórák 💻', 255, { kezdet: true }),
    sav('KEDD 17:00', 60, 400, 430, { s: 0, d: 1.6 }), sarga('CSÜTÖRTÖK 17:00', 510, 400, 470, { s: 0, d: 2, }),
    k('elmélet', 130, 530, { s: 1, d: 0.6 }), k('feladatok', 590, 530, { s: 1, d: 2.4 }),
    ...['Halmazok', 'Egyenletek', 'Százalék', 'Függvények', 'Sorozatok', 'Geometria', 'Statisztika', 'Valószínűség'].map((x, i) => ({ cls: 'pirula', html: x, x: i % 2 ? 490 : 70, y: 730 + Math.floor(i / 2) * 112, w: 400, h: 92, s: 2, d: 0.2 + i * 0.3 })),
    fo('16 hét', 1200, { x: 60, w: 840, s: 2, d: 2.8 })]),
  T(['Ez nem felvett videó, hanem igazi óra: bármikor kérdezhetsz!'], [cim('Bármikor<br>kérdezhetsz! 🙋')]),
  A(['Egy óra 2990 forint, a heti két óra együtt 4990.', 'Január 12-én, kedden kezdünk, a halmazokkal.'], [
    fo('Mennyibe kerül?', 255, { kezdet: true }),
    sav('1 óra: 2990 Ft', 130, 400, 760, { d: 0.3, h: 140 }), sarga('heti 2 óra: 4990 Ft', 130, 570, 760, { d: 2.4, h: 140 }),
    k('január 12., kedd', 170, 800, { s: 1, irdur: 1.2 }), k('17:00', 390, 940, { s: 1, d: 1.3 }), valasz('Kezdünk: halmazok', 1130, { x: 90, w: 820, s: 1, d: 2.2 })]),
  T(['Jelentkezz a diakzona.hu oldalon! Várlak!'], [cim('Jelentkezz! ✍️'), pirula('diakzona.hu', { d: 0.8 })]),
] };
