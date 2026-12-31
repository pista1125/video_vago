// Forrás: érettségi 3.4 tananyag (normálalak, hatványok)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
module.exports = { id: 'rovid_21_papirhajtas', cim: 'Papírhajtás a Holdig', reszek: [
  T(['Ha 42-szer félbehajtanál egy papírlapot, milyen vastag lenne?'], [cim('42 hajtás 📄<br>Milyen vastag?')]),
  A(['Egy papírlap egy tized milliméter vastag. Minden hajtás megduplázza.', ['42 hajtás után mekkora? Mint egy könyv? Mint egy ház?', 3]], [
    e('📄', 360, 260, { d: 0.2 }), k('0,1 mm', 340, 500, { d: 1 }), sav('minden hajtás: × 2', 130, 670, 780, { d: 2.6, h: 140 }),
    kis('📚', 260, 880, { s: 1, d: 1.6 }), kis('🏠', 440, 880, { s: 1, d: 2.6 }), kis('❓', 620, 880, { s: 1, d: 3.2 }), ora(1090, 1, 4)]),
  T(['Még csak nem is a felhőkig. Sokkal, de sokkal messzebb!'], [cim('Sokkal messzebb! 🚀')]),
  A(['10 hajtás: nagyjából 10 centiméter.', '20 hajtás: már több mint 100 méter!', '30 hajtás: körülbelül 107 kilométer, az már az űr határa.', '42 hajtás: közel 440 ezer kilométer. A Hold átlagosan 384 ezerre van!'], [
    fo('0,1 mm · 2 · 2 · 2 …', 250, { kezdet: true }),
    ...[['10 hajtás', '10 cm 📏'], ['20 hajtás', '105 m 🏢'], ['30 hajtás', '107 km 🛰️'], ['42 hajtás', '440 000 km 🌕']].flatMap((x, i) => [sav(x[0], 60, 400 + i * 165, 350, { s: i, d: 0.1, h: 140 }), sarga(x[1], 425, 400 + i * 165, 500, { s: i, d: 1, h: 140 })]),
    valasz('Tovább ér, mint a Hold!', 1140, { x: 70, w: 860, s: 3, d: 4 })]),
  T(['A valóságban ennyiszer persze nem hajtható meg, de a hatvány ilyen gyorsan nő.', 'Kövess be, holnap jön a következő!'], [cim('2<sup>42</sup> ≈ 4,4 · 10<sup>12</sup>', { kf: [{ s: 1, html: 'Holnap új<br>fejtörő! 🔔', pop: true }] }), markas(1)]),
] };
