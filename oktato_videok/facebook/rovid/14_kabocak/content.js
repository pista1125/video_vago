// Forrás: érettségi 3.1 tananyag (prímszámok, LKKT)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
const Y = (n) => 40 + n * 10.6;
const vonal = (lepes, szin, talal) => { let s = `<line x1="40" y1="40" x2="890" y2="40" stroke="#b9c4dd" stroke-width="6"/>`;
  for (let n = lepes; n <= 78; n += lepes) { const t = talal && n % 6 === 0; s += `<circle cx="${Y(n)}" cy="40" r="${t ? 25 : 16}" fill="${t ? '#d92d3a' : szin}"/>`; }
  return `<svg width="930" height="80" style="display:block">${s}</svg>`; };
const S = (html, y, o) => ({ cls: 'rajz', html, x: 45, y, ...o });
module.exports = { id: 'rovid_14_kabocak', cim: 'Miért 13 és 17 évente?', reszek: [
  T(['Van egy rovar, amelyik 13 évente bújik elő a földből. A rokona 17 évente. Miért pont ennyi?'], [cim('Miért pont 13 és<br>17 évente? 🦗')]),
  A(['Amerikában élnek ezek a kabócák. Évekig a föld alatt vannak, aztán egyszerre bújnak elő.', ['Mi a közös a 13-ban és a 17-ben?', 3]], [
    e('🦗', 130, 300, { d: 0.6 }), e('🌳', 650, 300, { d: 1.4 }),
    sav('13 év', 110, 610, 390, { d: 2.4, h: 160 }), sarga('17 év', 540, 610, 390, { d: 3, h: 160 }),
    k('<span style="color:var(--lila)">Mi a közös?</span>', 240, 880, { s: 1 }), ora(1090, 1, 1.9)]),
  T(['Mindkettő prímszám! És ez jól jön, ha valaki meg akar enni.'], [cim('Prímszámok! 😮')]),
  A(['Képzelj el egy ragadozót, amelyikből 6 évente van sok.', 'Ha a kabóca 12 évente jönne, minden alkalommal ott várná.', 'De ha 13 évente jön, csak 78 év múlva találkoznak!', 'Mert 6 és 13 legkisebb közös többszöröse 78.'], [
    fo('Mikor találkoznak?', 250, { kezdet: true }),
    k('ragadozó: 6 évente', 60, 370, { d: 1.4, irdur: 1 }), S(vonal(6, '#7c4dff'), 510, { d: 2.2 }),
    k('kabóca: 12 évente', 60, 600, { s: 1, d: 0.2, irdur: 1 }), S(vonal(12, '#2b5ce6', true), 740, { s: 1, d: 1.6 }),
    k('kabóca: 13 évente', 60, 830, { s: 2, d: 0.2, irdur: 1 }), S(vonal(13, '#2b5ce6', true), 970, { s: 2, d: 1.4 }),
    valasz('[6; 13] = 78', 1140, { s: 3, d: 1.4 })]),
  T(['A kutatók egyik magyarázata pont ez: a prímszám véd. Az LKKT az érettségin is kell!', 'Kövess be, holnap jön a következő!'],
    [cim('A prímszám véd 🛡️', { kf: [{ s: 1, html: 'Holnap új<br>fejtörő! 🔔', pop: true }] }), markas(1)]),
] };
