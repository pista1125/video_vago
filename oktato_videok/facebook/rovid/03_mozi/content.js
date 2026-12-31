// Forrás: érettségi 1.3 tananyag (implikáció)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
const eset = (a, b, y, o) => ({ cls: 'esetsor', html: '<b>' + a + '</b><b>' + b + '</b>', x: 60, y, w: 700, h: 130, ...o });
module.exports = { id: 'rovid_03_mozi', cim: 'Hazudott anyukád?', reszek: [
  T(['Nem írtad meg a leckét, mégis mehettél moziba. Hazudott anyukád?'], [cim('Hazudott<br>anyukád? 🎬')]),
  A(['Ezt mondta: ha megírod a leckét, mehetsz moziba.', ['Nem írtad meg, mégis mehettél. Szerinted hazudott?', 3]], [
    e('📚', 130, 280, { d: 0.6 }), fo('➜', 460, { d: 1.4, y: 340 }), e('🎬', 650, 280, { d: 1.6 }),
    k('„Ha megírod a leckét,', 80, 560, { d: 0.6, irdur: 1.2 }), k('mehetsz moziba.”', 170, 700, { d: 1.9, irdur: 1 }),
    k('<span style="color:var(--lila)">Hazudott?</span>', 290, 920, { s: 1, d: 1.6 }), ora(1110, 1, 3.6)]),
  T(['Könnyű rávágni, hogy igen. Pedig nem hazudott!'], [cim('Nem hazudott! 😮')]),
  A(['Megírtad, és mehettél: igazat mondott.', 'Megírtad, és mégsem mehettél: na, ez lenne a hazugság!', 'De ha nem írtad meg, arról egy szót sem szólt.', 'Akár mehettél, akár nem, anyukád nem hazudott.'], [
    fo('Mind a négy eset', 250, { kezdet: true }),
    eset('📚 megírtad', '🎬 mehettél', 400, {}), kis('✅', 790, 405, { d: 1.8 }),
    eset('📚 megírtad', '🏠 nem mehettél', 560, { s: 1 }), kis('❌', 790, 565, { s: 1, d: 2.4 }),
    eset('😴 nem írtad meg', '🎬 mehettél', 720, { s: 2 }), eset('😴 nem írtad meg', '🏠 nem mehettél', 880, { s: 2, d: 0.5 }),
    kis('✅', 790, 725, { s: 3, d: 0.4 }), kis('✅', 790, 885, { s: 3, d: 1 }),
    valasz('Nem hazudott', 1130, { s: 3, d: 2 })]),
  T(['Ez a „ha, akkor” állítás, és az érettségin is előkerül.', 'Küldd el annak, aki szerint anyukád hazudott!'],
    [cim('Ha …, akkor … ✅', { kf: [{ s: 1, html: 'Küldd tovább! 📲', pop: true }] }), markas(1)]),
] };
