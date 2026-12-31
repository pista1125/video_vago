// Oldalbemutató: az érettségi felkészítő. Képernyőképek: diakzona.hu/erettsegi, 2026-12-31.
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
module.exports = { id: 'rovid_13_oldalbemutato', cim: 'Melyik témakör a gyengéd?', reszek: [
  T(['Nem tudod, melyik témakör a gyengéd matekból? Mutatom, hogyan derül ki!'], [cim('Melyik témakör<br>a gyengéd? 🤔')]),
  A(['A diakzona.hu-n írhatsz egy teljes próbaérettségit.', 'A végén látod a várható jegyedet, és azt, mit kell még gyakorolnod.', 'Ha csak pár perced van, ott a villámteszt.', 'A feladattérképen pedig látod, melyik téma hány pontot szokott érni.'], [
    fo('Próbaérettségi 🎯', 255, { kezdet: true, kf: [{ s: 2, html: 'Villámteszt ⚡', pop: true }, { s: 3, html: 'Feladattérkép 🗺️', pop: true }] }),
    telefon('proba.jpg', { d: 0.2, kf: [{ s: 2, x: -700, dur: 0.5 }] }),
    { cls: 'valasz', html: '<span>várható jegy + gyenge pontok</span>', x: 70, y: 1180, w: 860, h: 130, s: 1, d: 0.8, kf: [{ s: 2, op: 0, dur: 0.2 }] },
    telefon('villam.jpg', { x: 1180, kf: [{ s: 2, x: 250, dur: 0.5 }, { s: 3, x: -700, dur: 0.5 }] }),
    telefon('terkep.jpg', { x: 1180, kf: [{ s: 3, x: 250, dur: 0.5 }] })]),
  T(['Keresd az érettségi felkészítőt a diakzona.hu-n!', 'Próbáld ki, és írd meg, hány pontos lett!'],
    [cim('Próbáld ki! 🎓', { kf: [{ s: 1, html: 'Hány pontos lett? 💬', pop: true }] }), pirula('diakzona.hu/erettsegi', { d: 0.8 })]),
] };
