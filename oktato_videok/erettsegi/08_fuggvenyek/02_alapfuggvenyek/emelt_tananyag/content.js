// Érettségi · 8. Függvények · 8.2 Alapfüggvények és grafikonjuk · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/08-fuggvenyek/02-alapfuggvenyek (theory.tsx, examples.tsx, emelt rész)
// Csak elmélet és kidolgozott minták; a feladatok a párjában: ../emelt_feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 16.
// A középszintű videó hét alapfüggvényére épül. A transzformációk (f(cx), −f(x), |f(x)| …) a 8.3, az inverz függvény általában a 8.5,
// a trigonometrikus függvények a trigonometria témakörének videói. A grafikonok: ../../grafikon (G.koord) és ../abrak82.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const R = require('../abrak82');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const XI = (i) => `x<sub>${i}</sub>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const NJ = (nev, D, Rf, z) => kiemelt('purple', `Névjegy: <span style="text-transform:none">${nev}</span>`, `D<sub>f</sub> = ${D}      R<sub>f</sub> = ${Rf}      zérushely: ${z}`);
const BAL = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const fx = (m) => A.fel('x', m);

// ---- 3. dia: 2^x és log₂ x tükörképek az y = x egyenesre ----
const INV = R.koord({ from: -3, to: 6, lo: -3, hi: 6,
  gorbek: [{ k: 'e', f: (x) => 2 ** x, nev: 'y = 2' + fx(34), nevX: 1.3 }, { k: 'l', f: (x) => Math.log2(x), from: 0.13, szin: 'zold', nev: 'y = log₂ x', nevX: 4.6 },
    { k: 'y', f: (x) => x, szin: '#8a94ad', szag: true, w: 4, nev: 'y = x', nevX: 4.9 }],
  pontok: [{ k: 'a1', x: 0, y: 1, cimke: '(0; 1)', bal: true }, { k: 'b1', x: 1, y: 0, szin: 'zold', cimke: '(1; 0)', fent: false },
    { k: 'a2', x: 2, y: 4, cimke: '(2; 4)', bal: true }, { k: 'b2', x: 4, y: 2, szin: 'zold', cimke: '(4; 2)', fent: false }],
  vonalak: [{ k: 't1', x1: 0, y1: 1, x2: 1, y2: 0, szin: 'sarga' }, { k: 't2', x1: 2, y1: 4, x2: 4, y2: 2, szin: 'sarga' }] });

// ---- 4. dia: az alap szerepe: 2^x, 3^x, (1/3)^x ----
const ALAP = R.koord({ from: -3, to: 3, lo: -1, hi: 9,
  gorbek: [{ k: 'k', f: (x) => 2 ** x }, { k: 'h', f: (x) => 3 ** x, szin: 'piros' },
    { k: 'g', f: (x) => (1 / 3) ** x, szin: 'kek', szag: true, nev: 'y = (1/3)' + fx(34), nevX: -2.55 }],
  pontok: [{ k: 'p0', x: 0, y: 1 }],
  vonalak: [{ k: 'v1', x1: 1, y1: 0, x2: 1, y2: 3, szin: 'sarga' }, { k: 'v2', x1: -1, y1: 0, x2: -1, y2: 0.5, szin: 'sarga' }] },
(g) => R.felirat(g, 'kn', 1.85, 2.6, 'y = 2' + fx(30), { szin: 'lila', m: 30, a: 'start' }) + R.felirat(g, 'hn', 1.6, 7.6, 'y = 3' + fx(30), { szin: 'piros', m: 30, a: 'end' }));

// ---- 5. dia: x³ ----
const KOB = R.koord({ from: -3, to: 3, lo: -9, hi: 9, lepesY: 2,
  gorbek: [{ k: 'f', f: (x) => x ** 3, nev: 'y = x' + A.fel(3, 34), nevX: 1.75 }],
  pontok: [{ k: 'p0', x: -2, y: -8, cimke: '(−2; −8)' }, { k: 'p1', x: -1, y: -1, cimke: '(−1; −1)', bal: true }, { k: 'p2', x: 0, y: 0, cimke: '(0; 0)', fent: false },
    { k: 'p3', x: 1, y: 1, cimke: '(1; 1)', fent: false }, { k: 'p4', x: 2, y: 8, cimke: '(2; 8)', bal: true }] });

// ---- 6. dia: (2x − 1)/(x + 1) = 2 − 3/(x + 1) ----
const TORT = R.koord({ from: -7, to: 5, lo: -5, hi: 8,
  gorbek: [{ k: 'f', f: (x) => (2 * x - 1) / (x + 1), nev: 'f', nevX: -6 }],
  pontok: [{ k: 'z', x: 0.5, y: 0, szin: 'zold', cimke: '0,5', fent: false }, { k: 'y0', x: 0, y: -1 }, { k: 'K', x: -1, y: 2, szin: 'piros', ures: true, cimke: 'K(−1; 2)', bal: true, fent: false }],
  vonalak: [{ k: 'af', x1: -1, y1: -5, x2: -1, y2: 8, szin: 'piros' }, { k: 'av', x1: -7, y1: 2, x2: 5, y2: 2, szin: 'piros' }] });

// ---- 7. dia: 4/x > x ----
const EGYL1 = R.koord({ from: -6, to: 6, lo: -6, hi: 6,
  gorbek: [{ k: 'f', f: (x) => 4 / x, nev: 'y = 4/x', nevX: 4.4 }, { k: 'g', f: (x) => x, szin: 'kek', nev: 'y = x', nevX: 4.8 }],
  pontok: [{ k: 'M1', x: 2, y: 2, szin: 'zold', cimke: '(2; 2)', fent: false }, { k: 'M2', x: -2, y: -2, szin: 'zold', cimke: '(−2; −2)', bal: true }] },
(g) => R.sav(g, 's1', -6, -2, { jobb: 'ures' }) + R.sav(g, 's2', 0, 2, { bal: 'ures', jobb: 'ures' }));

// ---- 8. dia: log₃ x ≥ 4 − x ----
const EGYL2 = R.koord({ from: -1, to: 9, lo: -3, hi: 5,
  gorbek: [{ k: 'f', f: (x) => Math.log(x) / Math.log(3), from: 0.05, nev: 'y = log₃ x', nevX: 6.5 }, { k: 'g', f: (x) => 4 - x, szin: 'kek', nev: 'y = 4 − x', nevX: 0.3 }],
  pontok: [{ k: 'M', x: 3, y: 1, szin: 'zold', cimke: '(3; 1)' }] },
(g) => R.sav(g, 's', 3, 9, { bal: 'teli' }));

// ---- 9. dia: |x| = mx + 1, az egyenes a (0; 1) körül forog ----
const FORG = R.koord({ from: -4, to: 4, lo: -2, hi: 5,
  gorbek: [{ k: 'v', f: (x) => Math.abs(x), nev: 'y = |x|', nevX: 3.1 },
    { k: 'e0', f: (x) => 0.5 * x + 1, szin: 'kek', nev: 'm = 0,5', nevX: 2.2 }, { k: 'e1', f: (x) => x + 1, szin: 'sarga', nev: 'm = 1', nevX: 2.3 },
    { k: 'e2', f: (x) => 2 * x + 1, szin: 'piros', nev: 'm = 2', nevX: 1.2 }],
  pontok: [{ k: 'P', x: 0, y: 1, szin: 'lila', cimke: '(0; 1)', bal: true },
    { k: 'a1', x: 2, y: 2, szin: 'kek' }, { k: 'a2', x: -2 / 3, y: 2 / 3, szin: 'kek' }, { k: 'b1', x: -0.5, y: 0.5, szin: 'sarga' }, { k: 'c1', x: -1 / 3, y: 1 / 3, szin: 'piros' }] });

// ---- 10. dia: a fejtörő: 2^x = x² ----
const FEJ = R.koord({ from: -2, to: 5, lo: -1, hi: 18, lepesY: 4, lepesX: 1,
  gorbek: [{ k: 'e', f: (x) => 2 ** x }, { k: 'p', f: (x) => x * x, szin: 'kek' }],
  pontok: [{ k: 'M1', x: -0.767, y: 0.588, szin: 'zold', cimke: '≈ −0,77', bal: true }, { k: 'M2', x: 2, y: 4, szin: 'zold', cimke: '(2; 4)', bal: true }, { k: 'M3', x: 4, y: 16, szin: 'zold', cimke: '(4; 16)', bal: true }] },
(g) => R.felirat(g, 'en', 4.4, 9, 'y = 2' + fx(32), { szin: 'lila', m: 32, a: 'start' }) + R.felirat(g, 'pn', -1.2, 6.5, 'y = x' + A.fel(2, 32), { szin: 'kek', m: 32 }));

// ---- 11–12. dia: 2/x ≤ x + 1 ----
const GYAK = R.koord({ from: -5, to: 5, lo: -5, hi: 5,
  gorbek: [{ k: 'f', f: (x) => 2 / x, nev: 'y = 2/x', nevX: 3.6 }, { k: 'g', f: (x) => x + 1, szin: 'kek', nev: 'y = x + 1', nevX: 2.6 }],
  pontok: [{ k: 'M1', x: 1, y: 2, szin: 'zold', cimke: '(1; 2)', bal: true }, { k: 'M2', x: -2, y: -1, szin: 'zold', cimke: '(−2; −1)', bal: true }] },
(g) => R.sav(g, 's1', -2, 0, { bal: 'teli', jobb: 'ures' }) + R.sav(g, 's2', 1, 5, { bal: 'teli' }));

module.exports = {
  id: 'erettsegi_8_2_emelt_alapfuggvenyek',
  course: 'Érettségi · Emelt szint · 8. Függvények',
  lesson: 'Alapfüggvények emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az alapfüggvények emelt szintű videója. A középszintű hét függvényre építünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Hány valós megoldása van a 2 az x-ediken egyenlő x négyzet egyenletnek? Kettőt könnyen megtalálsz: a 2 és a 4. De van-e több?',
      show: [{ t: 'iras', text: '2ˣ = x²', at: 0.25 }, { t: 'iras', text: 'x = 2,  x = 4, … ?', at: 0.55 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A videó közben egy grafikonon megmutatom a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: az exponenciális és a logaritmus kapcsolata, a köbfüggvény és a törtlineáris függvény, egyenlőtlenség grafikus megoldása, és metszéspontok száma paraméterrel.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Exponenciális és logaritmus', szo: 'exponenciális' }, { html: 'Köbfüggvény, törtlineáris', szo: 'köbfüggvény' },
        { html: 'Egyenlőtlenség grafikusan', szo: 'egyenlőtlenség' }, { html: 'Paraméter', szo: 'paraméterrel' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 8.2', title: 'Alapfüggvények emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Középszinten felismerted és ábrázoltad az alapfüggvényeket. Emelt szinten a grafikon eszköz: egyenlőtlenséghez, paraméteres feladathoz, indokláshoz.',
        show: kiemelt('purple', 'A grafikon eszköz', 'Nem maga a feladat, hanem a <b>gondolatmenet</b> alapja – de mindig számolással igazolva.') },
      { say: 'Kérik az alap szerepét: melyik görbe van feljebb, mikor nő, mikor csökken.', show: sor('blue', '1', 'exponenciális és logaritmus: az alap szerepe, inverz kapcsolat') },
      { say: 'Új függvények is jönnek: a köbfüggvény és a törtlineáris függvény aszimptotákkal.', show: sor('green', '2', `új: ${K('x', 3)} és ${tort('ax + b', 'cx + d')}`) },
      { say: 'És grafikus módszerek: egyenlőtlenség megoldása, és hogy hány megoldása van egy egyenletnek a paramétertől függően.', show: sor('amber', '3', 'egyenlőtlenség grafikusan, metszéspontok száma paraméterrel') },
    ] },
    // 3
    { kicker: 'Exponenciális és logaritmus', title: 'Egymás tükörképei', steps: [
      { say: 'Rajzoljuk egy ábrára a 2 az x-ediket és a log 2 alapú x-et! Közéjük húzom az y egyenlő x egyenest.',
        show: [BAL('i', INV, 'koordináta-rendszer: y = 2^x, y = log₂ x és az y = x egyenes'), cs('i', { mutat: ['e', 'y', 'l'] }), sor('blue', '1', `y = ${K('2', 'x')}   ⟺   x = log₂ y`)] },
      { say: 'A két görbe egymás tükörképe az y egyenlő x egyenesre. A 0; 1 pont párja az 1; 0, a 2; 4 pont párja a 4; 2.',
        show: [cs('i', { mutat: ['a1+b1+t1', 'a2+b2+t2'] }), sor('green', '2', '(0; 1) ↔ (1; 0)      (2; 4) ↔ (4; 2):   a koordináták helyet cserélnek')] },
      { say: 'Ezért mondjuk, hogy a logaritmus az exponenciális inverze: a 2-t az x-edikre emelés és a log 2 alapú logaritmus visszacsinálják egymást.',
        show: sor('green', '3', `log₂ ${K('2', 'x')} = x,      ${K('2', 'log₂ x')} = x   (x &gt; 0)`) },
      { say: 'A tükrözéskor az értelmezési tartomány és az értékkészlet helyet cserél. Az exponenciálisé minden valós szám, és csak pozitív értéket vesz fel. A logaritmusnál fordítva.',
        show: kiemelt('purple', 'Helyet cserélnek', `${K('a', 'x')}:  D = ℝ,  R = (0; ∞)      log<sub>a</sub> x:  D = (0; ∞),  R = ℝ`) },
      { say: 'Az aszimptoták is: az exponenciálisnál az x tengely, a logaritmusnál az y tengely. Az inverz függvényről általában a 8.5-ös videó szól.', show: jegyzet('aszimptota: 2<sup>x</sup> ⟶ y = 0,   log₂ x ⟶ x = 0') },
    ] },
    // 4
    { kicker: 'Exponenciális és logaritmus', title: 'Az alap szerepe', steps: [
      { say: 'Mi történik, ha az alapot változtatjuk? Rajzoljuk meg a 2 az x-ediket és a 3 az x-ediket!',
        show: [BAL('b', ALAP, 'koordináta-rendszer: 2^x, 3^x és (1/3)^x'), cs('b', { mutat: ['k+kn', 'h+hn', 'p0'] }), sor('blue', '1', 'mindkettő átmegy a (0; 1) ponton')] },
      { say: 'Ha x pozitív, a nagyobb alapú van feljebb: x egyenlő 1-nél 2 kevesebb, mint 3.', show: [cs('b', { mutat: ['v1'] }), sor('red', '2', `x &gt; 0:   ${K('2', 'x')} &lt; ${K('3', 'x')},   pl. 2 &lt; 3`)] },
      { say: 'De ha x negatív, megfordul! x egyenlő mínusz 1-nél 2 a mínusz elsőn egyketted, 3 a mínusz elsőn csak egyharmad.',
        show: [cs('b', { mutat: ['v2'] }), sor('red', '3', `x &lt; 0:   ${K('2', 'x')} &gt; ${K('3', 'x')},   pl. ${tort('1', '2')} &gt; ${tort('1', '3')}`)] },
      { say: 'Az egyharmad az x-ediken a 3 az x-edikennek a tükörképe az y tengelyre: ez csökken, mert az alapja 1-nél kisebb.', show: [cs('b', { mutat: ['g'] }), sor('purple', '4', `(1/3)<sup>x</sup> = ${K('3', '−x')}:   tükörkép az y tengelyre, csökken`)] },
      { say: 'A logaritmusnál is fordul a sorrend az 1-nél. Ha x 1-nél nagyobb, a log 2 alapú van feljebb: log 2 alapú 9 nagyobb, mint log 3 alapú 9, ami 2. 0 és 1 között a log 3 alapú van feljebb.',
        show: kiemelt('amber', 'A logaritmusnál', 'x &gt; 1:  log₂ x &gt; log₃ x        0 &lt; x &lt; 1:  log₂ x &lt; log₃ x        (az (1; 0)-ban metszik egymást)') },
    ] },
    // 5
    { kicker: 'Köbfüggvény', title: 'A köbfüggvény: f(x) = x³', steps: [
      { say: 'Most egy új függvény: x a köbön. Pontok: mínusz 2-höz mínusz 8, mínusz 1-hez mínusz 1, 0-hoz 0, 1-hez 1, 2-höz 8.',
        show: [BAL('k', KOB, 'koordináta-rendszer: az y = x³ grafikonja'), cs('k', { mutat: ['p0', 'p1', 'p2', 'p3', 'p4'] }), sor('blue', '1', `${K('(−2)', 3)} = −8,   ${K('(−1)', 3)} = −1,   ${K('2', 3)} = 8`)] },
      { say: 'Negatív szám köbe negatív, ezért a görbe a harmadik síknegyedből jön, és az elsőbe megy.', show: [cs('k', { mutat: ['f'] }), sor('green', '2', 'a III. síknegyedből az I.-be')] },
      { say: 'A teljes számegyenesen szigorúan nő, ezért nincs szélsőértéke. Az origóban egy pillanatra ellaposodik, de nem fordul vissza.', show: sor('green', '3', 'szigorúan nő, nincs szélsőérték   (az origóban ellaposodik)') },
      { say: 'Az origóra szimmetrikus: mínusz x köbe mínusz x a köbön. Ez a páratlan függvény.', show: sor('purple', '4', `${K('(−x)', 3)} = −${K('x', 3)}   ⟶   origóra szimmetrikus`) },
      { say: 'A névjegy: minden valós számra értelmezett, minden valós értéket felvesz, a zérushelye a 0.', show: NJ(K('x', 3), 'ℝ', 'ℝ', 'x = 0') },
    ] },
    // 6
    { kicker: 'Törtlineáris függvény', title: 'Törtlineáris függvény és aszimptotái', steps: [
      { say: 'A törtlineáris függvényben a számláló és a nevező is lineáris. Példa: 2x mínusz 1 per x plusz 1.', show: [BAL('t', TORT, 'koordináta-rendszer: az f(x) = (2x − 1)/(x + 1) grafikonja és az aszimptoták'), lev('f(x)', tort('2x − 1', 'x + 1'), '2x − 1 = 2(x + 1) − 3')] },
      { say: 'A trükk: írjuk a számlálót a nevező segítségével! 2x mínusz 1 egyenlő 2-szer x plusz 1, mínusz 3. Két törtre bontom: az első 2, a második 3 per x plusz 1. Így f x egyenlő 2 mínusz 3 per x plusz 1.', show: [lev('', tort('2(x + 1) − 3', 'x + 1'), 'két törtre bontás'), lev('', `2 − ${tort('3', 'x + 1')}`)] },
      { say: 'A nevező nem lehet 0, ezért x nem lehet mínusz 1. Itt függőleges aszimptota van. A tört soha nem 0, ezért az érték soha nem 2: itt vízszintes aszimptota van.',
        show: [cs('t', { mutat: ['af', 'av'] }), sor('red', '•', 'aszimptoták:   x = −1   és   y = 2')] },
      { say: 'Ez egy eltolt hiperbola: a középpontja a mínusz 1; 2 pont, a két ága az aszimptoták között fut.', show: [cs('t', { mutat: ['K', 'f'] }), sor('green', '•', 'eltolt hiperbola, középpont: K(−1; 2)')] },
    ] },
    // 7
    { kicker: 'Törtlineáris függvény', title: 'A zérushely és a névjegy', steps: [
      { say: 'A zérushely ott van, ahol a számláló 0: 2x mínusz 1 egyenlő 0. Hozzáadok 1-et: 2x egyenlő 1. Osztok 2-vel: x egyenlő 0,5. Itt a nevező nem nulla, tehát ez jó.', show: [BAL('t2', TORT, 'koordináta-rendszer: az f(x) = (2x − 1)/(x + 1) grafikonja'), cs('t2', { mutat: ['af', 'av', 'K', 'f', 'z'] }), lev('2x − 1', '0', '+ 1'), lev('2x', '1', ': 2'), lev('x', '0,5')] },
      { say: 'A tengelymetszet: x helyére 0-t írok. Mínusz 1 per 1, az mínusz 1.', show: [cs('t2', { mutat: ['y0'] }), lev('f(0)', `${tort('−1', '1')} = −1`, 'tengelymetszet', { uj: true })] },
      { say: 'A névjegy: a mínusz 1 kimarad az értelmezési tartományból, a 2 kimarad az értékkészletből.', show: NJ('(2x − 1) / (x + 1)', 'ℝ \\ {−1}', 'ℝ \\ {2}', 'x = 0,5') },
    ] },
    // 8
    { kicker: 'Egyenlőtlenség', title: 'Egyenlőtlenség grafikusan: melyik van feljebb?', steps: [
      { say: 'Oldjuk meg grafikusan: 4 per x nagyobb, mint x! Az egyenlőtlenség ott igaz, ahol a hiperbola az egyenes fölött halad.',
        show: [BAL('h', EGYL1, 'koordináta-rendszer: az y = 4/x hiperbola és az y = x egyenes'), cs('h', { mutat: ['f', 'g'] }), sor('blue', '1', '4 / x &gt; x   ⟶   hol van a hiperbola az egyenes <b>fölött</b>?')] },
      { say: 'Először a határpontok: 4 per x egyenlő x. Szorzok x-szel, ami nem nulla: 4 egyenlő x négyzet. Gyököt vonok, két előjellel: x egyenlő 2 vagy mínusz 2.', show: [lev(tort('4', 'x'), 'x', '· x      (x ≠ 0)'), lev('4', N('x'), '√   (két előjel: ±)'), lev('±2', 'x'), cs('h', { mutat: ['M1+M2'] })] },
      { say: 'Ezek a metszéspontok. És van egy szakadás is: a 0.', show: sor('blue', '2', 'határpontok: −2 és 2,      szakadás: 0') },
      { say: 'A jobb oldali ágon 0 és 2 között a hiperbola van feljebb. Például x egyenlő 1-nél 4 nagyobb, mint 1.', show: [cs('h', { mutat: ['s2'] }), sor('green', '3', '0 &lt; x &lt; 2:   pl. x = 1 → 4 &gt; 1 ✓')] },
      { say: 'És a bal oldali ág! Mínusz 2 előtt a hiperbola van feljebb. Például x egyenlő mínusz 4-nél mínusz 1 nagyobb, mint mínusz 4.', show: [cs('h', { mutat: ['s1'] }), sor('green', '4', 'x &lt; −2:   pl. x = −4 → −1 &gt; −4 ✓')] },
      { say: 'A megoldás tehát két intervallum. A végpontok nem tartoznak bele: a mínusz 2-ben és a 2-ben egyenlőség van, a 0-ban pedig nincs is értelmezve.', show: valasz('x ∈ (−∞; −2) ∪ (0; 2)') },
      { say: 'A tipikus hiba: x-szel átszorozni. Ha x negatív, a reláció megfordul! A grafikon ezt a csapdát magától elkerüli.', show: jegyzet('x-szel szorozni csak előjel szerint szétválasztva szabad: negatív x-nél megfordul a reláció!') },
    ] },
    // 9
    { kicker: 'Egyenlőtlenség', title: 'Ha nincs képlet: monotonitás', steps: [
      { say: 'Oldjuk meg: log 3 alapú x nagyobb vagy egyenlő, mint 4 mínusz x. Ezt algebrai úton nem tudjuk rendezni.',
        show: [BAL('m', EGYL2, 'koordináta-rendszer: az y = log₃ x és az y = 4 − x grafikonja'), sor('blue', '?', 'log₃ x ≥ 4 − x')] },
      { say: 'Az első lépés az értelmezési tartomány: logaritmus csak pozitív számnak van, tehát x nagyobb, mint 0.', show: sor('blue', '1', 'értelmezési tartomány:   x &gt; 0') },
      { say: 'Rajzoljuk meg! Egy metszéspontot látunk, a 3; 1 pontot. Ellenőrzés: log 3 alapú 3 az 1, és 4 mínusz 3 is 1.',
        show: [cs('m', { mutat: ['f', 'g', 'M'] }), ELL('log₃ 3 = 1,   4 − 3 = 1 ✓')] },
      { say: 'A logaritmus szigorúan nő, a 4 mínusz x szigorúan csökken. Ezért több metszéspont nincs, és a 3 után a logaritmus van feljebb, előtte lejjebb.',
        show: [cs('m', { mutat: ['s'] }), sor('green', '2', 'növő ≥ csökkenő:   a metszésponttól jobbra igaz')] },
      { say: 'A megoldás: x nagyobb vagy egyenlő 3. A 3 benne van, mert az egyenlőség is megengedett.', show: valasz('x ∈ [3; ∞)') },
    ] },
    // 10
    { kicker: 'Paraméter', title: 'Hány megoldás? Az egyenes forog', steps: [
      { say: 'Most egy paraméteres kérdés: hány megoldása van az x abszolútértéke egyenlő mx plusz 1 egyenletnek, az m értékétől függően?',
        show: [BAL('p', FORG, 'koordináta-rendszer: az y = |x| és az y = mx + 1 egyenesek'), cs('p', { mutat: ['v', 'P'] }), sor('blue', '?', '|x| = mx + 1:   hány megoldás?')] },
      { say: 'Az y egyenlő mx plusz 1 egyenes mindig átmegy a 0; 1 ponton. Az m változtatásával ez az egyenes a 0; 1 pont körül forog. A megoldások száma a metszéspontok száma.',
        show: sor('blue', '1', 'minden egyenes átmegy a (0; 1) ponton   ⟶   forog') },
      { say: 'Ha m egyenlő 0,5, az egyenes laposabb, mint a V szárai: mindkét szárat metszi. Két megoldás: a 2 és a mínusz kétharmad.',
        show: [cs('p', { mutat: ['e0', 'a1+a2'] }), sor('green', '2', 'm = 0,5:   két metszéspont   (x = 2, x = −⅔)')] },
      { say: 'Ha m egyenlő 1, az egyenes párhuzamos a jobb szárral, azt soha nem éri el. Csak egy megoldás marad, a mínusz egyketted.',
        show: [cs('p', { mutat: ['e1', 'b1'] }), sor('amber', '3', 'm = 1:   párhuzamos a jobb szárral   ⟶   egy metszéspont')] },
      { say: 'Ha m egyenlő 2, még meredekebb: a jobb szárat megint nem metszi. Egy megoldás. Negatív m-re ugyanez tükörben történik a bal szárral.',
        show: [cs('p', { mutat: ['e2', 'c1'] }), sor('red', '4', 'm = 2:   egy metszéspont      (negatív m: tükörben ugyanez)')] },
      { say: 'Összefoglalva: ha m abszolútértéke 1-nél kisebb, két megoldás van, különben egy.', show: valasz('|m| &lt; 1: <b>két</b> megoldás      |m| ≥ 1: <b>egy</b> megoldás') },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 2ˣ = x²', steps: [
      { say: 'És itt a videó eleji kérdés! Hány megoldása van a 2 az x-ediken egyenlő x négyzet egyenletnek? Rajzoljuk meg mindkét oldalt!',
        show: [BAL('f', FEJ, 'koordináta-rendszer: az y = 2^x és az y = x² grafikonja'), cs('f', { mutat: ['e+en', 'p+pn'] }), sor('blue', '?', `${K('2', 'x')} = ${N('x')}`)] },
      { say: 'A 2; 4 és a 4; 16 pontban metszik egymást: ez a két ismert megoldás.', show: [cs('f', { mutat: ['M2', 'M3'] }), ELL(`${K('2', '2')} = 4 = ${N('2')},   ${K('2', '4')} = 16 = ${N('4')} ✓`)] },
      { say: 'De nézd a negatív oldalt! Balra a parabola felfelé megy, az exponenciális a 0-hoz simul. x egyenlő 0-nál a 2 a nulladikon 1, a négyzet 0. x egyenlő mínusz 1-nél egyketted, illetve 1. Közben helyet cseréltek!',
        show: sor('red', '1', `x = 0:  ${K('2', '0')} = 1 &gt; 0      x = −1:  ${K('2', '−1')} = 0,5 &lt; 1   ⟶   közte metszéspont`) },
      { say: 'Tehát van egy harmadik metszéspont is, körülbelül a mínusz 0,77-nél. Ezt nem lehet pontosan kiszámolni, de a létezését a grafikon és az előjelváltás igazolja.',
        show: [cs('f', { mutat: ['M1'] }), sor('green', '2', 'harmadik megoldás:   x ≈ −0,77')] },
      { say: 'Négy nincs: a 4 után az exponenciális végleg elhúz, ahogy a középszintű videó fejtörőjében is láttad. A válasz: három megoldás.', show: valasz(`${K('2', 'x')} = ${N('x')}:   <b>három</b> valós megoldás   (−0,77…, 2, 4)`) },
    ] },
    // 12
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Oldd meg grafikusan: 2 per x kisebb vagy egyenlő, mint x plusz 1. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj(feladat(0, 2, null, null, `Oldd meg grafikusan a valós számok halmazán!\n${tort('2', 'x')} ≤ x + 1`)), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz! – megoldás', steps: [
      { say: 'Először a metszéspontok: 2 per x egyenlő x plusz 1. Szorzok x-szel, ami nem nulla: 2 egyenlő x négyzet plusz x. Kivonok 2-t: nulla egyenlő x négyzet plusz x mínusz 2.', show: [lev(tort('2', 'x'), 'x + 1', '· x          (x ≠ 0)'), lev('2', `${N('x')} + x`, '− 2'), lev('0', `${N('x')} + x − 2`)] },
      { say: 'Megoldóképlet: mínusz 1 plusz-mínusz gyök alatt 1 plusz 8, per 2. A gyök alatt 9, a gyöke 3.', show: [lev('x<sub>1,2</sub>', tort('−1 ± √(1 + 8)', '2'), null, { uj: true }), lev('x<sub>1,2</sub>', tort('−1 ± 3', '2'))] },
      { say: 'A plusz ággal 2 per 2, az 1. A mínusz ággal mínusz 4 per 2, az mínusz 2.', show: [lev(XI(1), '1'), lev(XI(2), '−2')] },
    ] },
    // 14
    { kicker: 'Gyakorlás', title: 'Melyik van lejjebb?', steps: [
      { say: 'Rajzoljuk meg a két grafikont! Az 1-nél és a mínusz 2-nél metszik egymást.', show: [BAL('g', GYAK, 'koordináta-rendszer: az y = 2/x és az y = x + 1 grafikonja'), cs('g', { mutat: ['f', 'g', 'M1+M2'] }), sor('blue', '1', 'metszéspontok: x = 1,   x = −2')] },
      { say: 'Hol van a hiperbola az egyenes alatt? A jobb oldali ágon 1-től kezdve.', show: [cs('g', { mutat: ['s2'] }), sor('green', '2', 'jobb ág:   x ≥ 1')] },
      { say: 'A bal oldali ágon mínusz 2 és 0 között. Mínusz 2 előtt a hiperbola van feljebb.', show: [cs('g', { mutat: ['s1'] }), sor('green', '3', 'bal ág:   −2 ≤ x &lt; 0')] },
      { say: 'A metszéspontok benne vannak, mert egyenlőség is megengedett, a 0 viszont nincs. Ellenőrzés x egyenlő mínusz 1-gyel: mínusz 2 kisebb, mint 0. Igaz.',
        show: [ELL('x = −1 → −2 ≤ 0 ✓      x = 0,5 → 4 ≤ 1,5 ✗ (nincs benne, jó)'), valasz('x ∈ [−2; 0) ∪ [1; ∞)')] },
    ] },
    // 15
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Négy hiba, amit kerülj el! Az első: az alapok sorrendjét mindenhol ugyanannak hiszed. Az exponenciálisnál a 0-nál, a logaritmusnál az 1-nél fordul.',
        show: sor('red', '1', `${K('2', 'x')} &lt; ${K('3', 'x')} csak x &gt; 0-ra;      log₂ x &gt; log₃ x csak x &gt; 1-re`) },
      { say: 'A második: egyenlőtlenségnél elfelejted a hiperbola bal ágát. Mindkét ágat külön meg kell nézni!', show: sor('red', '2', 'hiperbola: <b>mindkét</b> ágat vizsgáld, a szakadási hely sosem megoldás') },
      { say: 'A harmadik: az értelmezési tartomány kimarad. Logaritmusnál x pozitív, törtnél a nevező nem 0.', show: sor('red', '3', 'először az értelmezési tartomány: log ⟶ x &gt; 0,   tört ⟶ nevező ≠ 0') },
      { say: 'A negyedik: a grafikonról leolvasott értéket nem ellenőrzöd. A rajz csak vázlat: a metszéspontot behelyettesítéssel igazold, a darabszámot monotonitással vagy előjelváltással.',
        show: sor('red', '4', 'a rajz vázlat: metszéspont ⟶ behelyettesítés, darabszám ⟶ monotonitás, előjelváltás') },
    ] },
    // 16
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Az exponenciális és a logaritmus egymás tükörképe az y egyenlő x egyenesre: az értelmezési tartomány és az értékkészlet helyet cserél.', show: sor('blue', '1', `${K('a', 'x')} ↔ log<sub>a</sub> x:   tükrözés az y = x-re, D és R csere`) },
      { say: 'A köbfüggvény szigorúan nő, páratlan. A törtlineáris függvényt átalakítással eltolt hiperbolává írod, és leolvasod az aszimptotákat.', show: sor('green', '2', `${K('x', 3)}: nő, páratlan      ${tort('ax + b', 'cx + d')} = v + ${tort('k', 'x − u')}:   aszimptoták x = u, y = v`) },
      { say: 'Egyenlőtlenségnél: értelmezési tartomány, határpontok, és hol van feljebb a görbe. Paraméternél: hogyan mozog a görbe vagy az egyenes.', show: sor('purple', '3', 'egyenlőtlenség: D, határpontok, melyik van feljebb      paraméter: mozgó egyenes') },
      { say: 'A trigonometrikus függvények grafikonjairól a trigonometria videói szólnak. A következő videóban emelt szintű feladatokon gyakorolunk. Ügyes voltál, szia!',
        show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
