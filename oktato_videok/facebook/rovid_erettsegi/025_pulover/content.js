// 25/100 · 2021. október, I. rész, 4. feladat (forrás: érettségi 7.2 feladatmegoldás, 8. dia)
const { ELO, VIDEO, T, A, MEGALLIT, feladat, lev, cim, k, sav, sarga, e, valasz, hiba, ora, markas } = require('../../../engine/rovid_elemek');
module.exports = { id: 'erettsegi_025_pulover', cim: '25/100: A pulóver eredeti ára', sorozat: { n: 25, pont: 2, ajanlo: 'video' }, reszek: [
  T(['15 százalékos akció után 10 200 forint. Mennyi volt eredetileg?', 'Ha csak visszaadod a 15 százalékot, oda a két pont!'],
    [cim('<span style="font-size:84px">Akció: 10&nbsp;200&nbsp;Ft<br>Eredetileg? 🏷️</span>', { y: 350 })]),
  A(['Egy pulóver árát 15 százalékkal csökkentették, így most 10 200 forintba kerül. Hány forint volt az ára az árcsökkentés előtt?', MEGALLIT], [
    feladat('2021. október · I. rész, 4. feladat', 'Egy pulóver árát <b>15%</b>-kal csökkentették, így most <b>10&nbsp;200&nbsp;Ft</b>-ba kerül. Hány Ft volt a pulóver ára az árcsökkentés előtt?', 360, { kezdet: true }),
    e('🧥', 390, 850, { d: 1.2, kf: [{ s: 1, x: 60, dur: 0.5 }] }),
    k('<span style="font-size:108px;color:var(--lila)">Most te jössz!</span>', 380, 905, { s: 1, d: 0.7 }), ora(1130, 1, 0, 3, { utana: true })]),
  T(['Megvan? A titok: a 100 százalék mindig az eredeti ár!'], [cim('100% = az eredeti ár ☝️', { y: 350 })]),
  A(['Az eredeti ár legyen x. Ebből elvettek 15 százalékot, tehát maradt a 85 százaléka.', 'Vagyis x-szer 0,85 egyenlő 10 200.', 'Mindkét oldalt elosztjuk 0,85-tel: x egyenlő 12 000.',
    'Ellenőrizzük! 12 000-nek a 15 százaléka 1800. Ha ezt levonod, pont 10 200 marad.', 'A pulóver tehát 12 000 forint volt.'], [
    sav('eredeti ár: x', 60, 370, 960, { kezdet: true }),
    sav('85% = 10 200 Ft', 60, 510, 808, { d: 4.4 }), sarga('−15%', 876, 510, 144, { d: 2.4 }),
    ...lev('x · 0,85', '10 200', ': 0,85', 680, { s: 1, d: 0.3 }),
    ...lev('x', '12 000', '', 815, { s: 2, d: 2 }),
    k('<span style="font-size:88px;color:var(--zold)">12 000 − 1800 = 10 200 ✓</span>', 80, 970, { s: 3, d: 2.6, irdur: 2 }),
    valasz('12 000 Ft', 1130, { s: 4, d: 0.5 })]),
  T(['Ne a 10 200-hoz adj hozzá 15 százalékot! Az 11 730 lenne, mert az akciót az eredeti árból számolták.', VIDEO[0]], [
    cim('Itt megy el<br>a pont! ⚠️', { y: 350, kf: [{ s: 1, html: 'Érettségi<br>videóanyag 🎬', pop: true }] }),
    hiba('10 200 · 1,15 = 11 730 ✗', 1180, { x: 80, w: 920, s: 0, d: 2.6, kf: [{ s: 1, op: 0, dur: 0.2 }] }), markas(1)]),
] };
