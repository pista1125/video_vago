// 8/100 · 2026. október, I. rész, 5. feladat (forrás: érettségi 1.1 feladatmegoldás, 5. dia)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
module.exports = { id: 'erettsegi_008_sport_zene', cim: '8/100: Se nem sportol, se nem zenél', sorozat: { n: 8, pont: 3, ajanlo: 'video' }, reszek: [
T(['67 diákból 40 sportol, 24 zenél. Hányan nem csinálják egyiket sem? Ha 3-at mondasz, nézd végig!'], [C('Ki marad ki?<br>🎸 ⚽')]),
  kerdes('Egy 67 fős évfolyamon 40-en sportolnak, 24-en zenélnek, és közülük 10-en mindkettőt csinálják. Hányan vannak, akik se nem sportolnak, se nem zenélnek?', '2026. október · I. rész, 5. feladat', 'Egy <b>67</b> fős évfolyamon <b>40</b>-en sportolnak, <b>24</b>-en zenélnek, közöttük <b>10</b>-en sportolnak és zenélnek is. Hányan vannak, akik se nem sportolnak, se nem zenélnek?', '🎸', 960),
  T(['Megvan? Vigyázz: van 10 diák, akit könnyű kétszer számolni!'], [C('Kit számoltál<br>kétszer? ☝️')]),
  A(['Rajzoljuk le! Középre kerül az a 10 diák, aki sportol is, zenél is.', 'Csak sportol 40 mínusz 10, vagyis 30. Csak zenél 24 mínusz 10, vagyis 14.', 'Összesen 30 meg 10 meg 14, az 54 diák.', 'A többiek maradnak ki: 67 mínusz 54, az 13.', 'Tehát 13 diák se nem sportol, se nem zenél.'], [
    { cls: 'rajz', x: 60, y: 350, w: 960, h: 470, kezdet: true, html: '<svg width="960" height="470" viewBox="0 0 960 470"><rect x="5" y="5" width="950" height="460" rx="30" fill="#fff" stroke="#1f2a44" stroke-width="6"/><g transform="translate(0 15)"><circle cx="370" cy="210" r="180" fill="#2b5ce6" fill-opacity=".28" stroke="#2b5ce6" stroke-width="7"/><circle cx="590" cy="210" r="180" fill="#f7b500" fill-opacity=".28" stroke="#f7b500" stroke-width="7"/></g></svg>' },
    ...[['⚽ 40', 80, 370, 0], ['🎸 24', 810, 370, 0]].map(([h, x, y]) => ({ cls: '', html: '<b style="font-size:54px">' + h + '</b>', x, y, kezdet: true })),
    ...[['10', 490, 525, 0, 2.2], ['30', 300, 525, 1, 2], ['14', 700, 525, 1, 5], ['13', 890, 695, 3, 3]].map(([h, x, y, s, d]) => ({ cls: '', html: '<b style="font-size:84px' + (h === '13' ? ';color:var(--zold)' : '') + '">' + h + '</b>', x, y, s, d })),
    k('30 + 10 + 14 = 54', 110, 840, { s: 2, d: 0.8, irdur: 2 }), k('67 − 54 = 13', 110, 975, { s: 3, d: 1.6, irdur: 1.5 }),
    valasz('13 diák', 1160, { s: 4, d: 0.5 })]),
  T(['Ha csak összeadod a 40-et és a 24-et, a 10 diákot kétszer számolod, és 3 jön ki 13 helyett.', VIDEO[2]], [
    C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Érettségi<br>videóanyag 🎬', pop: true }] }), rossz('67 − (40 + 24) = 3 ✗', { d: 1.5 }), markas(1)]),
] };
