// Forrás: érettségi 7.2 tananyag (százalékszámítás)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
module.exports = { id: 'rovid_10_husz_szazalek', cim: 'Plusz 20, mínusz 20 százalék', reszek: [
  T(['20 százalék áremelés, utána 20 százalék akció. Ugyanott vagyunk?'], [cim('+20%, −20%<br>Ugyanannyi? 🏷️')]),
  A(['Egy pulóver 10 000 forint. Először 20 százalékkal drágább lesz, aztán 20 százalékkal olcsóbb.', ['Mennyibe kerül a végén?', 3]], [
    e('🧥', 360, 250, { d: 0.3 }), fo('10 000 Ft', 510, { d: 0.9 }),
    sav('+ 20%', 130, 690, 360, { d: 2.4 }), sarga('− 20%', 530, 690, 360, { d: 4.6 }),
    k('<span style="color:var(--lila)">A végén: ?</span>', 270, 870, { s: 1 }), ora(1070, 1, 1.6)]),
  T(['Nem 10 000 forint! Olcsóbb lett.'], [cim('Nem 10 000 Ft! 😲')]),
  A(['A 10 000 forint 20 százaléka 2000. Az új ár 12 000.', 'De az akciónál már a 12 000-nek veszed a 20 százalékát! Az 2400.', '12 000 mínusz 2400, az 9600 forint.'], [
    fo('Minek a 20%-a?', 250, { kezdet: true }),
    sav('10 000', 60, 390, 750, { kezdet: true }), sarga('2000', 815, 390, 150, { d: 1.6, h: 120 }),
    sor('10 000 + 2000', '12 000', 530, { d: 3, irdur: 1.6 }),
    sav('12 000', 60, 720, 900, { s: 1, kf: [{ s: 1, d: 2.6, html: '9600', w: 720, pop: true }] }), sarga('− 2400', 785, 720, 175, { s: 1, d: 3 , kf: [] }),
    sor('12 000 − 2400', '9600', 870, { s: 2, d: 0.4, irdur: 1.6 }),
    valasz('A végén 9600 Ft', 1090, { s: 2, d: 2.4 })]),
  T(['Mindig nézd meg, minek a százalékát veszed! Ezen az érettségin is könnyű pontot veszíteni.', 'Te eltaláltad? Írd meg kommentben!'],
    [cim('Minek a százaléka? ☝️', { kf: [{ s: 1, html: 'Te eltaláltad? 💬', pop: true }] }), markas(1)]),
] };
