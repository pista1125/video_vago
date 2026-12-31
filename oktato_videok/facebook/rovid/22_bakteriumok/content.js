// Forrás: érettségi 6.6 tananyag (exponenciális növekedés)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
const uveg = (p) => `<svg width="300" height="430" style="display:block"><rect x="20" y="${20 + 390 * (1 - p)}" width="260" height="${390 * p}" fill="#5bbf7a"/><path d="M20 10 V390 Q20 420 50 420 H250 Q280 420 280 390 V10" fill="none" stroke="#1f2a44" stroke-width="12"/></svg>`;
const U = (p, x, y, o) => ({ cls: 'rajz', html: uveg(p), x, y, ...o });
module.exports = { id: 'rovid_22_bakteriumok', cim: 'Mikor volt félig az üveg?', reszek: [
  T(['Egy üvegben percenként megduplázódnak a baktériumok. 60 perc alatt telik meg. Mikor volt félig?'], [cim('Mikor volt<br>félig? 🦠')]),
  A(['Percenként kétszer annyi. A 60. percben tele van.', ['Hányadik percben volt félig?', 3]], [
    fo('Percenként × 2', 250, { kezdet: true }), U(1, 130, 400, { d: 1.4 }), U(0.5, 600, 400, { s: 1, d: 0.2 }), fo('60. perc', 860, { x: 60, w: 440, d: 2 }), fo('? perc', 860, { x: 530, w: 440, s: 1, d: 0.6 }), ora(1070, 1, 2)]),
  T(['Ha 30-at mondtál, akkor te is egyenletes növekedésre gondoltál.'], [cim('30. perc? ❌')]),
  A(['Indulj a végéről! A 60. percben tele van.', 'Egy perccel korábban feleannyi volt. Tehát az 59. percben volt félig!', 'Az 58. percben még csak negyedig volt.', 'Az 50. percben pedig még ezredrésznyi sem. Üresnek látnád!'], [
    fo('Visszafelé! ⏪', 250, { kezdet: true }),
    ...[[1, '60.', 0], [0.5, '59.', 1], [0.25, '58.', 2]].flatMap((q, i) => [U(q[0], 45 + i * 325, 390, { s: q[2], d: 0.6 }), fo(q[1], 830, { x: 45 + i * 325, w: 300, s: q[2], d: 0.8 })]),
    k('<span style="font-size:82%">50. perc: 1/1024 rész</span>', 90, 1000, { s: 3, d: 0.6, irdur: 1.4 }), valasz('Félig: az 59. percben', 1170, { x: 80, w: 840, s: 1, d: 3.2 })]),
  T(['Ez az exponenciális növekedés: sokáig semmi, aztán hirtelen minden.', 'Te mit tippeltél? Írd meg kommentben!'], [cim('Exponenciális 📈', { kf: [{ s: 1, html: 'Te mit<br>tippeltél? 💬', pop: true }] }), markas(1)]),
] };
