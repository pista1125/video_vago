// Forrás: érettségi 5.3 tananyag (algebrai törtek)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
const tort = (a, b) => '<span class="tort"><i>' + a + '</i><i>' + b + '</i></span>';
const h = '<u>6</u>';
module.exports = { id: 'rovid_08_hatosok', cim: 'Kihúzhatom a hatosokat?', reszek: [
  T(['Kihúzom a két hatost, és kész: 16 per 64 az egy negyed. Jó így?'], [cim(tort('1' + h, h + '4') + ' = ' + tort('1', '4') + ' ?')]),
  A([['Az eredmény jó: 16 per 64 tényleg egy negyed. De jó a módszer is?', 3]], [
    fo('<span style="font-size:170px">' + tort('16', '64') + ' = ' + tort('1', '4') + '</span>', 330, { kezdet: true }),
    k('<span style="color:var(--zold)">az eredmény ✓</span>', 230, 740, { d: 1 }), k('<span style="color:var(--lila)">a módszer ?</span>', 280, 890, { d: 4 }), ora(1090, 0, 5.6)]),
  T(['Nem jó! Ez csak véletlen szerencse.'], [cim('Puszta véletlen! 🍀')]),
  A(['Próbáld ki 26 per 62-vel! A hatosok nélkül 2 per 2, az 1 lenne.', 'Pedig a 26 kisebb, mint a 62!', 'Helyesen így megy: 16 az 1-szer 16, a 64 pedig 4-szer 16.', 'A 16 szorzótényező, azzal egyszerűsíthetsz. Marad az egy negyed.'], [
    fo('<span style="font-size:120px">' + tort('2' + h, h + '2') + ' = ' + tort('2', '2') + ' = 1 ?</span>', 250, { d: 1 }),
    hiba('26 nem egyenlő 62-vel', 560, { x: 80, w: 840, s: 1 }),
    fo('<span style="font-size:120px">' + tort('16', '64') + ' = ' + tort('1 · 16', '4 · 16') + ' = ' + tort('1', '4') + '</span>', 780, { s: 2, d: 1.2 }),
    valasz('Csak szorzótényezővel!', 1130, { x: 60, w: 880, s: 3, d: 0.8 })]),
  T(['Számjegyet soha ne húzz ki, csak közös szorzótényezőt!', 'Van még ilyen szerencsés tört. Megtalálod? Írd meg kommentben!'],
    [cim('Számjegyet soha! ❌', { kf: [{ s: 1, html: 'Találsz még<br>ilyet? 💬', pop: true }] }), markas(1)]),
] };
