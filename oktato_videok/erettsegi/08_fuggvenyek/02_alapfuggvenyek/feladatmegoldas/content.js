// Érettségi · 8. Függvények · 8.2 Alapfüggvények és grafikonjuk · FELADATMEGOLDÁS (középszint)
// Hét hivatalos (OH) érettségi feladat (2026. máj. 5., 2024. okt. 5., 2023. okt. 4., 2021. máj. 8., 2024. máj. 16. b), 2021. máj. 17. a),
// 2021. okt. 13. c); 20 pont, a pontozás a javítási-értékelési útmutatókból) és két saját, érettségi szintű gyakorló feladat (pont nélkül).
// A tananyagvideó példáit nem ismétli; a 2021. okt. 13. b) és d) a 6.1, illetve a 6.2 feladatmegoldóban, a 2024. máj. 16. a) a 2.3 feladatmegoldóban szerepel.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. A grafikonok: ../../grafikon (G.koord) és ../abrak82.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const R = require('../abrak82');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const BAL = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const KARTYA = (say, n, szint, forras, pont, html, abra) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), ...(abra ? [telj(abra)] : []), telj({ ...SZUNET().show, eltunik: true })] });

// ---- 1. feladat (2026. máj. 5.): A 2^x, B x², C 0,5^x, D log₂ x ----
const kis = (f, o) => ({ from: -3, to: 3, lo: -2, hi: 4, gorbek: [{ k: 'f', f, latszik: true, w: 7, ...o }] });
const F1 = (sz) => R.negy([
  { betu: 'A', o: kis((x) => 2 ** x) }, { betu: 'B', o: kis((x) => x * x) },
  { betu: 'C', o: kis((x) => 0.5 ** x) }, { betu: 'D', o: kis((x) => Math.log2(x), { from: 0.06 }) }], { sz });
// ---- 2. feladat (2024. okt. 5.): A −½x − 3, B ½x + 1,5, C 2x − 3, D ½x − 3 ----
const ken = (f) => ({ from: -4, to: 4, lo: -4, hi: 4, gorbek: [{ k: 'f', f, latszik: true, w: 7 }] });
const F2 = (sz) => R.negy([
  { betu: 'A', o: ken((x) => -0.5 * x - 3) }, { betu: 'B', o: ken((x) => 0.5 * x + 1.5) },
  { betu: 'C', o: ken((x) => 2 * x - 3) }, { betu: 'D', o: ken((x) => 0.5 * x - 3) }], { sz });

// ---- 4. feladat: f(x) = 2/5 x + 8/5, rácspontok (−4; 0), (1; 2), (6; 4) ----
const F4 = R.koord({ from: -5, to: 7, lo: -2, hi: 5,
  gorbek: [{ k: 'f', f: (x) => 0.4 * x + 1.6, nev: 'f', nevX: 6.4 }],
  pontok: [{ k: 'p0', x: -4, y: 0, cimke: '(−4; 0)', szin: 'zold', fent: false }, { k: 'p1', x: 1, y: 2, cimke: '(1; 2)', szin: 'zold' },
    { k: 'p2', x: 6, y: 4, cimke: '(6; 4)', szin: 'zold', bal: true }] });

// ---- 5. feladat: a (12; 7) és (13; 9) pontokon átmenő egyenes ----
const F5 = R.koord({ from: 10, to: 15, lo: 2, hi: 13, lepesY: 1,
  gorbek: [{ k: 'f', f: (x) => 2 * x - 17, nev: 'y = 2x − 17', nevX: 13.6 }],
  pontok: [{ k: 'p', x: 12, y: 7, cimke: '(12; 7)', bal: true }, { k: 'q', x: 13, y: 9, cimke: '(13; 9)', bal: true }],
  vonalak: [{ k: 'l1', x1: 12, y1: 7, x2: 13, y2: 7, szin: 'zold', szag: false }, { k: 'l2', x1: 13, y1: 7, x2: 13, y2: 9, szin: 'zold', szag: false }] },
(g) => R.felirat(g, 't1', 12.5, 6.4, '1', { szin: 'zold' }) + R.felirat(g, 't2', 13.2, 8, '2', { szin: 'zold' }));

// ---- 7. feladat: taxi, 700 + 300x, 0 ≤ x ≤ 5 ----
const TAXI = R.koord({ from: 0, to: 6, lo: 0, hi: 2600, lepesX: 1, lepesY: 500, xnev: 'km', ynev: 'Ft',
  gorbek: [{ k: 'f', f: (x) => 700 + 300 * x, from: 0, to: 5, szin: 'lila' }],
  pontok: [{ k: 'a', x: 0, y: 700, cimke: '(0; 700)', fent: false }, { k: 'b', x: 5, y: 2200, cimke: '(5; 2200)', bal: true }],
  vonalak: [{ k: 'v', x1: 5, y1: 0, x2: 5, y2: 2200 }] });

// ---- 8. feladat: f(x) = −10/x ----
const HIP = R.koord({ from: -7, to: 7, lo: -7, hi: 7,
  gorbek: [{ k: 'f', f: (x) => -10 / x, nev: 'y = −10/x', nevX: -6.5 }],
  pontok: [{ k: 'P', x: 2, y: -5, cimke: '(2; −5)', fent: false }, { k: 'Q', x: 5, y: -2, cimke: '(5; −2)', bal: true, fent: false }, { k: 'S', x: -2.5, y: 4, cimke: '(−2,5; 4)', szin: 'zold', bal: true }],
  vonalak: [{ k: 'e4', x1: -7, y1: 4, x2: 7, y2: 4, szin: 'kek', szag: false }] });

// ---- 9. feladat: 2^x = 3 − x ----
const F9 = R.koord({ from: -2, to: 4, lo: -2, hi: 6,
  gorbek: [{ k: 'f', f: (x) => 2 ** x, nev: 'y = 2' + A.fel('x', 34), nevX: 2.3 }, { k: 'g', f: (x) => 3 - x, szin: 'kek', nev: 'y = 3 − x', nevX: -1.6 }],
  pontok: [{ k: 'M', x: 1, y: 2, szin: 'zold', cimke: '(1; 2)' }, { k: 'p0', x: 0, y: 1, latszik: false }],
  vonalak: [{ k: 'v', x1: 1, y1: 2, x2: 1, y2: 0, szin: 'zold' }] });

// ---- a fejtörő: két tarifa, 2000 + 10x és 30x ----
const TARIFA = R.koord({ from: 0, to: 160, lo: 0, hi: 5000, lepesX: 20, lepesY: 1000, xnev: 'perc', ynev: 'Ft',
  gorbek: [{ k: 'a', f: (x) => 2000 + 10 * x, szin: 'kek', nev: 'A', nevX: 150 }, { k: 'b', f: (x) => 30 * x, szin: 'piros', nev: 'B', nevX: 152 }],
  pontok: [{ k: 'M', x: 100, y: 3000, szin: 'zold', cimke: '(100; 3000)', bal: true }],
  vonalak: [{ k: 'v', x1: 100, y1: 3000, x2: 100, y2: 0, szin: 'zold' }] });

module.exports = {
  id: 'erettsegi_8_2_alapfuggvenyek_feladatmegoldas',
  course: 'Érettségi · 8. Függvények',
  lesson: 'Alapfüggvények – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megismerted az alapfüggvényeket. Most hét érettségi feladaton gyakorolunk, ez 20 pont, és lesz két gyakorló feladat is.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Két telefontarifa: az A havi 2000 forint, és percenként 10 forint. A B-nek nincs havidíja, de percenként 30 forint. Hány perc beszélgetéstől olcsóbb az A? A választ a hetedik feladat után kapod meg.',
      show: [{ t: 'iras', text: 'A: 2000 Ft + 10 Ft/perc', at: 0.2 }, { t: 'iras', text: 'B: 30 Ft/perc', at: 0.45 }, { t: 'jel', text: '?', at: 0.8 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Lesz grafikonválasztás, pont a grafikonon, lineáris függvény két pontból, ábrázolás, hiperbola, és egy egyenlet grafikus megoldása.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Grafikonválasztás', szo: 'grafikonválasztás' }, { html: 'Lineáris függvény két pontból', szo: 'két pontból' },
        { html: 'Ábrázolás, hiperbola', szo: 'ábrázolás' }, { html: 'Grafikus megoldás', szo: 'grafikus' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 8. Függvények · 8.2', title: 'Alapfüggvények – feladatok', steps: [] },
    // 2
    { kicker: 'Módszer', title: 'Hogyan ismersz fel egy grafikont?', steps: [
      { say: 'Mielőtt belevágunk: grafikonválasztásnál ne a teljes képet nézd, hanem egy-két jellemző pontot!', show: kiemelt('blue', 'Jellemző pontok', 'Számolj ki 1–2 függvényértéket, és keresd meg őket a grafikonon!') },
      { say: 'A legjobb az x egyenlő 0: ez megadja, hol metszi a grafikon az y tengelyt.', show: sor('blue', '1', 'x = 0   ⟶   tengelymetszet (0; f(0))') },
      { say: 'Aztán nézd az alakot: egyenes, V, parabola, hiperbola, vagy exponenciális görbe?', show: sor('green', '2', 'alak: egyenes, V, parabola, hiperbola, exponenciális, logaritmus') },
      { say: 'És végül: nő vagy csökken? Egyenesnél a meredekség, exponenciálisnál az alap dönti el.', show: sor('purple', '3', 'nő vagy csökken?   m előjele,   az alap 1-nél nagyobb-e') },
    ] },
    // 3
    { kicker: '1. feladat', title: 'Melyik a 2ˣ grafikonja?', steps: [
      KARTYA('Válaszd ki az f x egyenlő 2 az x-ediken függvény grafikonját!', 1, 1, '2026. május · I. rész, 5. feladat', 2,
        'Válassza ki az alábbiak közül az f: ℝ → ℝ,  f(x) = 2<sup>x</sup>  függvény grafikonját!', A.abra('a', F1(1300), 'négy grafikon: A, B, C, D')),
    ] },
    // 4
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Nézzük! Itt a négy grafikon még egyszer.', show: telj(A.abra('b', F1(1100), 'négy grafikon: A, B, C, D')) },
      { say: 'Az x egyenlő 0-nál 2 a nulladikon 1. Tehát a grafikon átmegy a 0; 1 ponton. A D nem megy át rajta: az a logaritmus, az 1; 0 ponton megy át.',
        show: [cs('b', { mutat: ['x3'] }), sor('blue', '1', `${'2<sup>0</sup>'} = 1   ⟶   (0; 1)   –   a D kiesik (az a log₂ x)`)] },
      { say: 'A B a parabola, az x négyzet: az a 0; 0 ponton megy át. Kiesik.', show: [cs('b', { mutat: ['x1'] }), sor('blue', '2', `B: parabola (${N('x')}), (0; 0)   –   kiesik`)] },
      { say: 'Az A és a C közül: x egyenlő 1-nél 2 az elsőn 2, tehát a grafikon nő. A C csökken, az a 0,5 az x-ediken.',
        show: [cs('b', { mutat: ['x2', 'j0'] }), sor('green', '3', '2<sup>1</sup> = 2   ⟶   nő   ⟶   A      (a C a 0,5<sup>x</sup>)')] },
      { say: 'A helyes válasz az A. Ez 2 pont, és nem bontható.', show: [valasz('A megfelelő grafikon: <b>A</b>'), pontok('2 pont, nem bontható')] },
    ] },
    // 5
    { kicker: '2. feladat', title: 'Melyik egyenes?', steps: [
      KARTYA('Válaszd ki az f x egyenlő egyketted x mínusz 3 függvény grafikonját!', 2, 1, '2024. október · I. rész, 5. feladat', 2,
        'Válassza ki az alábbi ábrák közül a valós számok halmazán értelmezett  f(x) = ½x − 3  függvény grafikonját!', A.abra('a', F2(1300), 'négy egyenes: A, B, C, D')),
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Lineáris függvény, tehát mind a négy egyenes. Két adatot nézünk: a tengelymetszetet és a meredekséget.', show: telj(A.abra('b', F2(1100), 'négy egyenes: A, B, C, D')) },
      { say: 'A b egyenlő mínusz 3, tehát az egyenes a 0; mínusz 3 pontban metszi az y tengelyt. A B-nél a metszéspont pozitív, az kiesik.',
        show: [cs('b', { mutat: ['x1'] }), sor('blue', '1', 'b = −3   ⟶   (0; −3)   –   a B kiesik')] },
      { say: 'Az m egyenlő egyketted: 2-t lépsz jobbra, 1-et fel. Az A lejt, tehát a meredeksége negatív. A C túl meredek: ott 1 lépésre 2 jön fel.',
        show: [cs('b', { mutat: ['x0', 'x2'] }), sor('blue', '2', 'm = ½: 2 jobbra, 1 fel   –   az A lejt, a C túl meredek (m = 2)')] },
      { say: 'Marad a D. Ellenőrzés: x egyenlő 4-nél 2 mínusz 3, az mínusz 1, és a D átmegy a 4; mínusz 1 ponton.', show: [cs('b', { mutat: ['j3'] }), ELL('f(4) = 2 − 3 = −1   ⟶   (4; −1) rajta van a D-n ✓')] },
      { say: 'A helyes válasz a D, 2 pont. A tipikus hiba a C választása: aki fordítva számolja a meredekséget, 2-t kap egyketted helyett.', show: [valasz('A megfelelő grafikon: <b>D</b>'), jegyzet('m = ½: <b>2 jobbra, 1 fel</b> – nem 1 jobbra, 2 fel!')] },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Melyik nem negatív soha?', steps: [
      KARTYA('Melyik függvény nem vesz fel negatív értéket: x plusz 3, x négyzet mínusz 3, vagy x mínusz 3 abszolútértéke?', 3, 1, '2023. október · I. rész, 4. feladat', 2,
        `Válassza ki az alábbi, a valós számok halmazán értelmezett függvények közül azt, amelyik nem vesz fel negatív értéket!\nA)  x ↦ x + 3          B)  x ↦ ${N('x')} − 3          C)  x ↦ |x − 3|`),
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Elég egy-egy ellenpélda! Az A egy egyenes, bármilyen negatív értéket felvesz: x egyenlő mínusz 5-nél mínusz 2.', show: sor('red', 'A', 'x = −5:   −5 + 3 = −2 &lt; 0   –   felvesz negatív értéket') },
      { say: 'A B parabola, a csúcsa a 0; mínusz 3 pont. x egyenlő 0-nál mínusz 3.', show: sor('red', 'B', `x = 0:   ${N('0')} − 3 = −3 &lt; 0   –   felvesz negatív értéket`) },
      { say: 'A C abszolútérték, az pedig sosem negatív. A legkisebb értéke 0, az x egyenlő 3-nál.', show: sor('green', 'C', '|x − 3| ≥ 0 minden x-re   (a legkisebb értéke 0, az x = 3-nál)') },
      { say: 'A helyes válasz a C, 2 pont, nem bontható. Gondolj a névjegyre: az abszolútérték értékkészlete a nemnegatív számok.', show: [valasz('A nem negatív függvény: <b>C</b>'), pontok('2 pont, nem bontható')] },
      { say: 'Vigyázz a B-vel: a négyzet sosem negatív, de a mínusz 3 lehúzza a parabolát a tengely alá.', show: jegyzet(`${N('x')} ≥ 0, de ${N('x')} − 3 már lehet negatív!`) },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Pont a grafikonon', steps: [
      KARTYA('Adj meg egy pontot a koordinátáival, amely rajta van a kétötöd x plusz nyolcötöd függvény grafikonján!', 4, 1, '2021. május · I. rész, 8. feladat', 2,
        `A derékszögű koordináta-rendszerben ábrázoltuk a valós számok halmazán értelmezett  f: x ↦ ${tort('2', '5')}x + ${tort('8', '5')}  függvényt.\nAdjon meg egy olyan pontot a koordinátáival, amely illeszkedik a függvény grafikonjára!`),
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Egy pont akkor van a grafikonon, ha a második koordinátája éppen a függvényérték. Válassz egy x-et, és számold ki f x-et!',
        show: [BAL('g', F4, 'koordináta-rendszer: az f(x) = 2/5 x + 8/5 egyenes'), cs('g', { mutat: ['f'] }), sor('blue', '1', 'pont: (x; f(x))')] },
      { say: 'Úgy válaszd az x-et, hogy egész szám jöjjön ki! x egyenlő 1-nél kétötöd plusz nyolcötöd, az tízötöd, vagyis 2.',
        show: [cs('g', { mutat: ['p1'] }), sor('green', '2', `f(1) = ${tort('2', '5')} + ${tort('8', '5')} = ${tort('10', '5')} = 2   ⟶   (1; 2)`)] },
      { say: 'Ugyanígy jó a mínusz 4; 0, ez a zérushely, vagy a 6; 4.', show: [cs('g', { mutat: ['p0', 'p2'] }), sor('green', '3', 'f(−4) = 0,   f(6) = 4   ⟶   (−4; 0),   (6; 4)')] },
      { say: 'Bármelyik helyes pont 2 pontot ér. Az útmutató példája is az 1; 2.', show: [valasz('például <b>(1; 2)</b>'), pontok('2 pont')] },
      { say: 'Vigyázz a sorrendre: először az x, aztán az y. A 2; 1 pont már nincs rajta a grafikonon!', show: jegyzet('(x; y) sorrend: (1; 2) jó, (2; 1) nem!') },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Lineáris függvény két pontból', steps: [
      KARTYA('Egy lineáris függvény grafikonja átmegy a 12; 7 és a 13; 9 pontokon. Add meg a hozzárendelési szabályát!', 5, 2, '2024. május · II. rész, 16. b)', 4,
        'Egy (a derékszögű koordináta-rendszerben ábrázolt) lineáris függvény grafikonja átmegy a <b>(12; 7)</b> és a <b>(13; 9)</b> pontokon.\nAdja meg a lineáris függvény hozzárendelési szabályát  x ↦ mx + b  alakban!'),
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Először a meredekség. A két pont között x 1-gyel nő, y 7-ről 9-re, vagyis 2-vel.', show: [BAL('g', F5, 'a (12; 7) és (13; 9) pontokon átmenő egyenes'), cs('g', { mutat: ['p', 'q', 'f', 'l1+t1', 'l2+t2'] }), lev('m', tort('9 − 7', '13 − 12'), 'függőleges : vízszintes'), lev('', '2')] },
      { say: 'Most a b. Az mx plusz b egyenlő y képletbe behelyettesítem az egyik pontot, a 12; 7-et: 2-szer 12 plusz b egyenlő 7. Elvégzem a szorzást: 24 plusz b egyenlő 7. Kivonok 24-et: b egyenlő mínusz 17.', show: [lev('2 · 12 + b', '7', 'szorzás', { uj: true }), lev('24 + b', '7', '− 24'), lev('b', '−17')] },
      { say: 'A szabály: x-hez 2x mínusz 17-et rendelünk. Ellenőrzés a másik ponttal: 2-szer 13 mínusz 17, az 9. Stimmel.', show: [eredmeny('x ↦ 2x − 17'), ELL('13 ↦ 26 − 17 = 9 ✓')] },
      { say: 'Ez 4 pont: a meredekség 2, a b 1, a szabály felírása 1 pont.', show: pontok('meredekség: 2 pont + b: 1 pont + szabály: 1 pont') },
      { say: 'Itt a tengelymetszet nem látszik a rácson, ezért kell számolni. A 0; mínusz 17 pont messze lent van.', show: jegyzet('Ha a (0; b) nem látszik, a b-t behelyettesítéssel számold ki!') },
    ] },
    // 13
    { kicker: '6. feladat', title: 'Két függvényértékből', steps: [
      KARTYA('Az mx plusz b lineáris függvény 1-hez 200-at, 21-hez 5200-at rendel. Add meg m és b értékét!', 6, 2, '2021. május · II. rész, 17. a)', 5,
        'Az  x ↦ mx + b  lineáris függvény <b>1-hez 200</b>-at, <b>21-hez</b> pedig <b>5200</b>-at rendel.\nAdja meg m és b értékét!'),
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'A két adatból két egyenlet lesz. 1-hez 200 tartozik: m plusz b egyenlő 200. 21-hez 5200: 21m plusz b egyenlő 5200.', show: [lev('m + b', '200', 'I. egyenlet'), lev('21m + b', '5200', 'II. egyenlet,   II. − I.')] },
      { say: 'Vonjuk ki a második egyenletből az elsőt! A b kiesik: 20m egyenlő 5000. Osztok 20-szal: m egyenlő 250.', show: [lev('20m', '5000', ': 20'), lev('m', '250')] },
      { say: 'Az m-et visszaírom az első egyenletbe: 250 plusz b egyenlő 200. Kivonok 250-et: b egyenlő mínusz 50.', show: [lev('250 + b', '200', '− 250          (m = 250 az I. egyenletbe)', { uj: true }), lev('b', '−50')] },
      { say: 'Ellenőrzés: 21-szer 250 az 5250, mínusz 50, az 5200. Stimmel.', show: [ELL('21 · 250 − 50 = 5200 ✓'), valasz('m = <b>250</b>,   b = <b>−50</b>')] },
      { say: 'Ez 5 pont: az egyenletrendszer felírása 2, a kivonás 1, az m 1 és a b 1 pont. Ugyanez a meredekségből is megy: 5000 osztva 20-szal.',
        show: pontok('egyenletrendszer 2 + 20m = 5000: 1 + m = 250: 1 + b = −50: 1') },
    ] },
    // 15
    { kicker: '7. feladat', title: 'Ábrázold a taxi viteldíját!', steps: [
      KARTYA('Egy kisvárosban a taxi alapdíja 700 forint, a kilométerdíj kilométerenként 300 forint. Ábrázold a viteldíjat a megtett út függvényében 0 és 5 kilométer között!', 7, 2, '2021. október · II. rész, 13. c)', 3,
        'Egy kisvárosban, ha taxival utazunk, a viteldíj az alapdíj és a kilométerdíj összege. Az út hosszától független alapdíj <b>700 Ft</b>, a megtett út hosszával egyenesen arányos kilométerdíj kilométerenként <b>300 Ft</b>. (A taxióra folyamatosan pörög, nemcsak egész kilométerenként mér.)\nÁbrázolja a viteldíjat a megtett út függvényében 0 és 5 kilométer között!'),
    ] },
    // 16
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'Írjuk fel a szabályt! x kilométerért 700 plusz 300x forintot fizetsz. Ez lineáris függvény: a grafikonja egyenes.',
        show: [BAL('t', TAXI, 'koordináta-rendszer: a taxi viteldíja 0 és 5 km között'), sor('blue', '1', 'viteldíj:   f(x) = 700 + 300x,      0 ≤ x ≤ 5')] },
      { say: 'A kezdőpont: 0 kilométernél is ki kell fizetni az alapdíjat, ez a 0; 700 pont.', show: [cs('t', { mutat: ['a'] }), sor('blue', '2', 'f(0) = 700   ⟶   (0; 700)')] },
      { say: 'A végpont: 5 kilométernél 700 plusz 1500, az 2200 forint. Ez az 5; 2200 pont.', show: [cs('t', { mutat: ['v', 'b'] }), sor('blue', '3', 'f(5) = 700 + 1500 = 2200   ⟶   (5; 2200)')] },
      { say: 'A kettőt egy szakasz köti össze. Szakasz, nem egyenes, mert csak 0 és 5 kilométer között kérték!', show: [cs('t', { mutat: ['f'] }), eredmeny('szakasz a (0; 700) és az (5; 2200) pont között')] },
      { say: 'Ez 3 pont: 1 a szakaszért, 1-1 a két végpontért. Mivel a taxióra folyamatosan pörög, folytonos vonal kell, nem csak pontok az egész kilométereknél.',
        show: [pontok('szakasz 1 + (0; 700): 1 + (5; 2200): 1'), jegyzet('Folyamatosan pörög ⟶ folytonos szakasz, nem különálló pontok!')] },
    ] },
    // 17
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: melyik tarifa?', steps: [
      { say: 'És itt a videó eleji kérdés! Az A tarifa 2000 forint plusz percenként 10, a B percenként 30 forint. Ez két lineáris függvény.',
        show: [BAL('k', TARIFA, 'koordináta-rendszer: az A és a B tarifa havi költsége'), cs('k', { mutat: ['a', 'b'] }), sor('blue', '•', 'A: 2000 + 10x          B: 30x')] },
      { say: 'Ahol a két egyenes metszi egymást, ott ugyanannyiba kerülnek: 2000 plusz 10x egyenlő 30x. Kivonok 10x-et: 2000 egyenlő 20x.', show: [lev('2000 + 10x', '30x', '− 10x'), lev('2000', '20x', ': 20')] },
      { say: 'Osztok 20-szal: 100 egyenlő x. Tehát 100 percnél van a metszéspont.', show: [cs('k', { mutat: ['M', 'v'] }), lev('100', 'x')] },
      { say: 'Ellenőrzés: 100 percnél mindkettő 3000 forint.', show: ELL('A: 2000 + 1000 = 3000,   B: 3000 ✓') },
      { say: 'A metszéspont után a kék egyenes van lejjebb. Tehát 100 percnél több beszélgetésnél az A az olcsóbb.', show: valasz('100 percnél több beszélgetésnél az <b>A</b> olcsóbb') },
    ] },
    // 18
    { kicker: '8. feladat', title: 'Hiperbola egy pontból', steps: [
      KARTYA('Az f x egyenlő c per x függvény grafikonja átmegy a 2; mínusz 5 ponton. Mennyi c? Mennyi f 5-ben? Melyik x-hez rendel 4-et? Mely síknegyedekben halad a grafikon?', 8, 2, GY, null,
        'Az  f(x) = c / x  (c ≠ 0, x ≠ 0) függvény grafikonja átmegy a <b>(2; −5)</b> ponton.\na) Határozza meg c értékét!   b) Számítsa ki f(5) értékét!   c) Melyik x-hez rendel a függvény 4-et?   d) Mely síknegyedekben halad a grafikon?'),
    ] },
    // 19
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'Az a) részben behelyettesítjük a pontot: x helyére 2-t, f x helyére mínusz 5-öt. Mínusz 5 egyenlő c per 2. Szorzok 2-vel: mínusz 10 egyenlő c.', show: [BAL('h', HIP, 'koordináta-rendszer: az f(x) = −10/x hiperbola'), cs('h', { mutat: ['P'] }), lev('−5', tort('c', '2'), '· 2      (a)'), lev('−10', 'c')] },
      { say: 'A b) részben az x helyére 5-öt írok: mínusz 10 per 5, az mínusz 2.', show: [cs('h', { mutat: ['f', 'Q'] }), lev('f(5)', `${tort('−10', '5')} = −2`, 'x = 5      (b)', { uj: true })] },
      { say: 'A c) részben f x egyenlő 4: mínusz 10 per x egyenlő 4. Szorzok x-szel: mínusz 10 egyenlő 4x. Osztok 4-gyel: mínusz 2,5 egyenlő x.', show: [lev(tort('−10', 'x'), '4', '· x      (c)', { uj: true }), lev('−10', '4x', ': 4'), lev('−2,5', 'x'), cs('h', { mutat: ['e4', 'S'] })] },
      { say: 'Ellenőrzés: mínusz 10 osztva mínusz 2,5-del az 4. Stimmel.', show: ELL('−10 / (−2,5) = 4 ✓') },
      { say: 'A d) részben: c negatív, ezért az ágak a második és a negyedik síknegyedben vannak.', show: sor('purple', 'd', 'c = −10 &lt; 0   ⟶   II. és IV. síknegyed') },
      { say: 'Összefoglalva: c egyenlő mínusz 10, f 5-ben mínusz 2, a 4-et a mínusz 2,5-höz rendeli.', show: telj(valasz('c = <b>−10</b>,   f(5) = <b>−2</b>,   x = <b>−2,5</b>,   II. és IV. síknegyed')) },
    ] },
    // 20
    { kicker: '9. feladat', title: 'Egyenlet grafikus megoldása', steps: [
      KARTYA('Ábrázold közös koordináta-rendszerben a 2 az x-ediken és a 3 mínusz x függvényt, és ennek segítségével oldd meg a 2 az x-ediken egyenlő 3 mínusz x egyenletet! Indokold, hogy nincs több megoldás!', 9, 3, GY, null,
        `Ábrázolja közös koordináta-rendszerben az  f(x) = 2<sup>x</sup>  és a  g(x) = 3 − x  függvényt (x ∈ ℝ)!\nA grafikonok segítségével oldja meg a  2<sup>x</sup> = 3 − x  egyenletet! Indokolja, hogy nincs több megoldás!`),
    ] },
    // 21
    { kicker: '9. feladat', title: '9. megoldás', steps: [
      { say: 'Az exponenciálishoz pontok: 0-hoz 1, 1-hez 2, 2-höz 4. Az egyeneshez: 0-hoz 3, és lejt, 1-et jobbra, 1-et le.',
        show: [BAL('e', F9, 'koordináta-rendszer: az y = 2^x és az y = 3 − x grafikonja'), cs('e', { mutat: ['f', 'g'] }), sor('blue', '1', `2<sup>x</sup>: (0; 1), (1; 2), (2; 4)        3 − x: (0; 3), (3; 0)`)] },
      { say: 'Egy metszéspont van: az 1; 2. Tehát x egyenlő 1.', show: [cs('e', { mutat: ['M', 'v'] }), sor('green', '2', 'metszéspont: (1; 2)   ⟶   x = 1')] },
      { say: 'Ellenőrzés: 2 az elsőn 2, és 3 mínusz 1 is 2.', show: ELL('2<sup>1</sup> = 2,   3 − 1 = 2 ✓') },
      { say: 'Miért nincs több? A 2 az x-ediken szigorúan nő, a 3 mínusz x szigorúan csökken. Ezért legfeljebb egyszer találkoznak.',
        show: sor('purple', '3', '2<sup>x</sup> szigorúan nő,   3 − x szigorúan csökken   ⟶   legfeljebb egy metszéspont') },
      { say: 'Az egyetlen megoldás az x egyenlő 1. Vigyázz: a megoldás nem az 1; 2 pont, hanem csak az x-koordináta!', show: [valasz('egyetlen megoldás:   x = <b>1</b>'), jegyzet('A megoldás x = 1, nem az (1; 2) pont!')] },
    ] },
    // 22
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Grafikonválasztásnál számolj ki egy-két pontot, legjobb az x egyenlő 0.', show: sor('blue', '1', 'grafikonválasztás: f(0), f(1), alak, nő vagy csökken') },
      { say: 'Lineáris függvénynél a meredekség a függőleges lépés osztva a vízszintessel. A b-t behelyettesítéssel kapod.', show: sor('green', '2', 'm = Δy / Δx,   b behelyettesítéssel,   a végén ellenőrzés') },
      { say: 'Ha egy szöveges helyzetet ábrázolsz, figyeld a tartományt: szakasz vagy félegyenes, folytonos vagy pontok.', show: sor('purple', '3', 'ábrázolás: a megadott tartományon, a végpontok pontosan') },
      { say: 'Grafikus megoldásnál a metszéspontok x-koordinátái a megoldások. Ellenőrizz, és ha kell, hivatkozz a monotonitásra!', show: sor('amber', '4', 'grafikus megoldás: x-koordináta + ellenőrzés + monotonitás') },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hét érettségi feladat, 20 pont, és két gyakorló feladat! Jöjjön a házi kihívás: oldd meg grafikusan a gyök x egyenlő x mínusz 2 egyenletet!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Ábrázolja közös koordináta-rendszerben az  f(x) = √x  (x ≥ 0) és a  g(x) = x − 2  függvényt, és oldja meg grafikusan a  √x = x − 2  egyenletet!' } },
      { say: 'Segítség: a gyökhöz négyzetszámokat helyettesíts! A végén ellenőrizz: ha négyzetre emelve oldanád meg, egy hamis gyök is bejön.', show: jegyzet('Tipp: √x pontjai: (0; 0), (1; 1), (4; 2), (9; 3)') },
      { say: 'Ezzel az alapfüggvények a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak az alapfüggvények! 💪') },
    ] },
  ],
};
