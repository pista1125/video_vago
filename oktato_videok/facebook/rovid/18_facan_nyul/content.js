// Forrás: érettségi 6.2 tananyag (egyenletrendszer, okoskodás)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
const allat = (nyul) => '<div style="display:grid;grid-template-columns:repeat(9,92px);gap:6px 6px;font-size:66px;line-height:84px;text-align:center">' + Array.from({ length: 35 }, (_, i) => `<span>${i < nyul ? '🐇' : '🐓'}</span>`).join('') + '</div>';
module.exports = { id: 'rovid_18_facan_nyul', cim: 'Fácánok és nyulak', reszek: [
  T(['Egy ketrecben fácánok és nyulak vannak. 35 fej, 94 láb. Hány nyúl van?'], [cim('35 fej, 94 láb<br>🐓 🐇')]),
  A(['A fácánnak 2 lába van, a nyúlnak 4.', ['35 fej és 94 láb. Hány nyúl van köztük?', 3]], [
    e('🐓', 130, 270, { d: 0.3 }), e('🐇', 650, 270, { d: 1.4 }), k('2 láb', 185, 510, { d: 0.9 }), k('4 láb', 705, 510, { d: 2 }),
    sav('35 fej', 110, 740, 390, { s: 1, d: 0.2, h: 150 }), sarga('94 láb', 530, 740, 390, { s: 1, d: 0.9, h: 150 }), ora(1040, 1, 3, 3, { x: 420, w: 200, h: 200 })]),
  T(['Egyenlet nélkül is megy. Egy kis képzelőerő kell hozzá!'], [cim('Egyenlet nélkül! 💡')]),
  A(['Képzeld azt, hogy mind a 35 állat fácán! Az 70 láb.', 'De mi 94 lábat számoltunk. Hiányzik 24 láb.', 'Ha egy fácánt nyúlra cserélsz, 2 lábbal lesz több.', '24-hez 12 csere kell. Tehát 12 nyúl van, és 23 fácán.'], [
    fo('Mind fácán?', 250, { kezdet: true, kf: [{ s: 3, d: 1, html: '12 nyúl, 23 fácán', pop: true }] }),
    { cls: 'rajz', html: allat(0), x: 85, y: 365, kezdet: true, kf: [{ s: 2, d: 0.8, html: allat(1) }, { s: 3, d: 1, html: allat(12) }] },
    sor('35 · 2', '70', 745, { d: 2.4, irdur: 1 }), sor('94 − 70', '24', 875, { s: 1, d: 1.6, irdur: 1 }), sor('24 : 2', '12', 1005, { s: 3, d: 0.2, irdur: 1 }),
    valasz('12 nyúl és 23 fácán', 1180, { x: 80, w: 840, s: 3, d: 2.4 })]),
  T(['Az érettségin egyenletrendszerrel is megoldhatod, ugyanez jön ki.', 'Neked melyik tetszik jobban? Írd meg kommentben!'], [cim('Két út, egy válasz ✅', { kf: [{ s: 1, html: 'Csere vagy<br>egyenlet? 💬', pop: true }] }), markas(1)]),
] };
