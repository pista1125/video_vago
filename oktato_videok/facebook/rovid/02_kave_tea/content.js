// Forrás: érettségi 1.1 tananyag (logikai szita)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
module.exports = { id: 'rovid_02_kave_tea', cim: 'Kávé vagy tea?', reszek: [
  T(['100 ember közül 70 szereti a kávét, 60 a teát. De hát az 130!'],
    [cim('70 + 60 = 130?!<br>☕ 🍵')]),
  A(['100 embert kérdeztek meg, és mindenki szereti legalább az egyiket.', ['Hányan szeretik mindkettőt?', 3]], [
    fo('100 ember', 255, { d: 0.2 }),
    e('☕', 130, 370, { d: 0.6 }), e('🍵', 650, 370, { d: 1 }),
    k('70 fő', 170, 610, { d: 1.4 }), k('60 fő', 690, 610, { d: 2.2 }),
    k('<span style="color:var(--lila)">mindkettő: ?</span>', 250, 880, { s: 1 }), ora(1100, 1, 1.6)]),
  T(['Nincs itt semmi csalás. Csak néhány embert kétszer számoltunk!'],
    [cim('Kétszer számoltuk! 👀')]),
  A(['Ez a sáv a 100 ember. Balról 70 kávés.', 'Jobbról 60 teás.', 'Ahol a kettő átfed, ott vannak, akik mindkettőt szeretik.', '130-ból elveszem a 100-at, marad 30. Ennyien szeretik mindkettőt.'], [
    fo('100 ember', 255, { kezdet: true }),
    { html: '<span style="font-size:42px">mind a 100</span>', cls: 'sav szurke', x: 60, y: 385, w: 900, h: 70, kezdet: true },
    sav('☕ 70<i style="display:inline-block;width:290px"></i>', 60, 470, 630, { d: 1.6 }), sarga('<i style="display:inline-block;width:290px"></i>60 🍵', 420, 615, 540, { s: 1 }),
    { cls: 'keret', html: '', x: 412, y: 455, w: 286, h: 295, s: 2, d: 0.4 },
    k('<span style="color:var(--piros)">mindkettő</span>', 395, 755, { s: 2, d: 1 }),
    sor('70 + 60', '130', 910, { s: 3, irdur: 1 }), sor('130 − 100', '30', 1040, { s: 3, d: 1.4 }),
    valasz('30-an szeretik mindkettőt', 1205, { x: 60, w: 880, s: 3, d: 3.4 })]),
  T(['Ez a logikai szita. Halmazos feladat szinte minden érettségin van!', 'Te melyik vagy: kávés vagy teás? Írd meg kommentben!'],
    [cim('Logikai szita ✅', { kf: [{ s: 1, html: 'Kávé vagy tea?<br>☕ 🍵', pop: true }] }), markas(1)]),
] };
