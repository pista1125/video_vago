// 7/100 · 2022. május, II. rész, 16. c) (forrás: érettségi 4.3 feladatmegoldás, 14. dia)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
module.exports = { id: 'erettsegi_007_auto_fele', cim: '7/100: Mikor ér feleannyit az autó?', sorozat: { n: 7, pont: 5, ajanlo: 'video' }, reszek: [
T(['Az új autó minden hónapban veszít 1 százalékot az értékéből. Mikor ér már csak feleannyit? Nem 50 hónap múlva!'], [C('Havonta −1%<br>Mikor a fele? 🚗')]),
  kerdes('Az új autó értéke havonta 1 százalékkal csökken. Hány hónap alatt csökken a felére?', '2022. május · II. rész, 16. c)', 'Az exponenciális modell szerint az új autó értéke <b>havonta 1%-kal</b> csökken. Hány hónap alatt csökken a <b>felére</b> az autó értéke az exponenciális modell szerint?', '🚗', 870),
  T(['Megvan? Ha 1 százalék elmegy, 99 százalék marad. Minden hónapban 0,99-dal szorzunk!'], [C('Szorzó: 0,99 ☝️')]),
  A(['Legyen az autó ára A, és n hónap alatt csökkenjen a felére. Így A-szor 0,99 az n-ediken egyenlő A-szor 0,5.', 'Osszunk A-val! 0,99 az n-ediken egyenlő 0,5.', 'Vegyük mindkét oldal tízes alapú logaritmusát! A kitevő előre kerül szorzónak.', 'Végül osszunk lg 0,99-dal! n körülbelül 68,97.', 'Az autó értéke tehát 69 hónap alatt csökken a felére.'], [
    ...lev('A · 0,99<sup>n</sup>', 'A · 0,5', ': A', 370, { d: 4.5, fs: 96, egyenlo: 440, mx: 820, irdur: 2 }),
    ...lev('0,99<sup>n</sup>', '0,5', 'lg', 520, { s: 1, d: 1, fs: 96, egyenlo: 440, mx: 820 }),
    ...lev('n · lg 0,99', 'lg 0,5', ': lg 0,99', 670, { s: 2, d: 3, fs: 96, egyenlo: 440, mx: 740, irdur: 1.8 }),
    ...lev('n', '68,97', '', 820, { s: 3, d: 2, fs: 96, egyenlo: 440, jel: '≈' }),
    valasz('69 hónap', 1080, { s: 4, d: 0.8 })]),
  T(['Miért nem 50? Mert az 1 százalékot mindig az aktuális, egyre kisebb értékből vonjuk le.', VIDEO[1]], [
    C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Érettségi<br>videóanyag 🎬', pop: true }] }), rossz('50% : 1% = 50 hónap ✗', { d: 0.4 }), markas(1)]),
] };
