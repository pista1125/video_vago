// Érettségi · 8. Függvények · 8.2 Alapfüggvények és grafikonjuk · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/08-fuggvenyek/02-alapfuggvenyek (theory.tsx, examples.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18.
// Minden alapfüggvény egységesen: a grafikon rajzolódik, 3–4 jellemző pont, és egy „névjegy” (értelmezési tartomány, értékkészlet, zérushely).
// Az eltolás (transzformáció) a 8.3, a monotonitás és a szélsőérték részletes jellemzése a 8.4 videóé; itt felismerés, képlet ↔ grafikon,
// leolvasás és grafikus egyenletmegoldás. A grafikonok a közös ../../grafikon (G.koord) segéddel, a kiegészítések: ../abrak82.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const R = require('../abrak82');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const NJ = (nev, D, Rf, z) => kiemelt('purple', `Névjegy: <span style="text-transform:none">${nev}</span>`, `D<sub>f</sub> = ${D}      R<sub>f</sub> = ${Rf}      zérushely: ${z}`);
const BAL = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const f2 = (m) => A.fel(2, m), fx = (m) => A.fel('x', m);

// ---- 3. dia: f(x) = 2x − 4 (lépcső: 1 jobbra, 2 fel) és g(x) = −x + 3 ----
//   kulcsok: f, g (egyenesek), p0…p3 (pontok), l1, l2 (a lépcső), t1, t2 (a lépcső feliratai)
const LIN = R.koord({ from: -2, to: 6, lo: -5, hi: 5,
  gorbek: [{ k: 'f', f: (x) => 2 * x - 4, nev: 'y = 2x − 4', nevX: 3.6 }, { k: 'g', f: (x) => -x + 3, to: 5.5, szin: 'kek', nev: 'y = −x + 3', nevX: -1.9 }],
  pontok: [{ k: 'p0', x: 0, y: -4, cimke: '(0; −4)' }, { k: 'p1', x: 1, y: -2 }, { k: 'p2', x: 2, y: 0, cimke: '(2; 0)', bal: true },
    { k: 'p3', x: 3, y: 2, cimke: '(3; 2)', bal: true }],
  vonalak: [{ k: 'l1', x1: 1, y1: -2, x2: 2, y2: -2, szin: 'zold', szag: false }, { k: 'l2', x1: 2, y1: -2, x2: 2, y2: 0, szin: 'zold', szag: false }] },
(g) => R.felirat(g, 't1', 1.5, -2.45, '1', { szin: 'zold' }) + R.felirat(g, 't2', 2.35, -1, '2', { szin: 'zold' }));

// ---- 4. dia: a képlet leolvasása: (0; 3) és (3; 1) → m = −2/3, b = 3 ----
const LIN2 = R.koord({ from: -1, to: 7, lo: -2, hi: 5,
  gorbek: [{ k: 'f', f: (x) => (-2 / 3) * x + 3, nev: 'f', nevX: 5.6 }],
  pontok: [{ k: 'b', x: 0, y: 3, cimke: '(0; 3)' }, { k: 'q', x: 3, y: 1, cimke: '(3; 1)', fent: false }, { k: 'z', x: 4.5, y: 0, cimke: '4,5', szin: 'piros', fent: false }],
  vonalak: [{ k: 'l1', x1: 0, y1: 3, x2: 3, y2: 3, szin: 'zold', szag: false }, { k: 'l2', x1: 3, y1: 3, x2: 3, y2: 1, szin: 'zold', szag: false }] },
(g) => R.felirat(g, 't1', 2.15, 3.45, '3 jobbra', { szin: 'zold', m: 30 }) + R.felirat(g, 't2', 3.25, 2, '2 le', { szin: 'zold', m: 30, a: 'start' }));

// ---- 5. dia: |x| ----
const ABS = R.koord({ from: -4, to: 4, lo: -1, hi: 4,
  gorbek: [{ k: 'f', f: (x) => Math.abs(x), nev: 'y = |x|', nevX: 2.9 }],
  pontok: [{ k: 'p0', x: -2, y: 2, cimke: '(−2; 2)', bal: true }, { k: 'p1', x: 0, y: 0, cimke: '(0; 0)', fent: false }, { k: 'p2', x: 1, y: 1, cimke: '(1; 1)' },
    { k: 'p3', x: 3, y: 3, cimke: '(3; 3)', bal: true }] });

// ---- 6. dia: x² és −x² ----
const PAR = R.koord({ from: -3, to: 3, lo: -5, hi: 5,
  gorbek: [{ k: 'f', f: (x) => x * x, nev: 'y = x' + f2(34), nevX: 2.1 }, { k: 'g', f: (x) => -x * x, szin: 'piros', szag: true, nev: 'y = −x' + f2(34), nevX: 1.9 }],
  pontok: [{ k: 'p0', x: -2, y: 4, cimke: '(−2; 4)' }, { k: 'p1', x: -1, y: 1, cimke: '(−1; 1)', bal: true }, { k: 'p2', x: 0, y: 0, cimke: 'csúcs (0; 0)', fent: false },
    { k: 'p3', x: 1, y: 1, cimke: '(1; 1)' }, { k: 'p4', x: 2, y: 4, cimke: '(2; 4)', bal: true }] });

// ---- 7. dia: √x ----
const GYOK = R.koord({ from: -1, to: 10, lo: -1, hi: 4,
  gorbek: [{ k: 'f', f: (x) => Math.sqrt(x), from: 0, nev: 'y = √x', nevX: 8.2 }],
  pontok: [{ k: 'p0', x: 0, y: 0, cimke: '(0; 0)', fent: false }, { k: 'p1', x: 1, y: 1, cimke: '(1; 1)' }, { k: 'p2', x: 4, y: 2, cimke: '(4; 2)' },
    { k: 'p3', x: 9, y: 3, cimke: '(9; 3)', bal: true, fent: false }],
  vonalak: [{ k: 'n', x1: -1, y1: 0, x2: 0, y2: 0, szin: 'piros', szag: false }] });

// ---- 8. dia: 6/x (hiperbola), aszimptoták ----
const HIP = R.koord({ from: -7, to: 7, lo: -7, hi: 7,
  gorbek: [{ k: 'f', f: (x) => 6 / x, nev: 'y = 6/x', nevX: 4.4 }],
  pontok: [{ k: 'p0', x: 1, y: 6, cimke: '(1; 6)' }, { k: 'p1', x: 2, y: 3, cimke: '(2; 3)' }, { k: 'p2', x: 3, y: 2 },
    { k: 'p3', x: 6, y: 1, cimke: '(6; 1)', bal: true, fent: false }, { k: 'q1', x: -2, y: -3, cimke: '(−2; −3)', bal: true, fent: false }, { k: 'q2', x: -3, y: -2 }] });

// ---- 9. dia: 2^x és (1/2)^x ----
const EXP = R.koord({ from: -3, to: 4, lo: -1, hi: 9,
  gorbek: [{ k: 'f', f: (x) => 2 ** x, nev: 'y = 2' + fx(34), nevX: 2.45 }, { k: 'g', f: (x) => 0.5 ** x, szin: 'kek', szag: true, nev: 'y = 0,5' + fx(34), nevX: -2.95 }],
  pontok: [{ k: 'p0', x: -1, y: 0.5, cimke: '(−1; 0,5)', bal: true }, { k: 'p1', x: 0, y: 1, cimke: '(0; 1)', bal: true }, { k: 'p2', x: 1, y: 2, cimke: '(1; 2)', bal: true },
    { k: 'p3', x: 3, y: 8, cimke: '(3; 8)', bal: true }] });

// ---- 10. dia: log₂ x ----
const LOG = R.koord({ from: -1, to: 9, lo: -3, hi: 4,
  gorbek: [{ k: 'f', f: (x) => Math.log2(x), from: 0.12, nev: 'y = log₂ x', nevX: 5.6 }],
  pontok: [{ k: 'p0', x: 0.5, y: -1 }, { k: 'p1', x: 1, y: 0, cimke: '(1; 0)', fent: false }, { k: 'p2', x: 2, y: 1, cimke: '(2; 1)' },
    { k: 'p3', x: 4, y: 2, cimke: '(4; 2)' }, { k: 'p4', x: 8, y: 3, cimke: '(8; 3)', bal: true, fent: false }] });

// ---- 11–12. dia: négy kis grafikon (párosítás) ----
const mini = (f, o) => ({ from: -3, to: 3, lo: -3, hi: 3, gorbek: [{ k: 'f', f, latszik: true, w: 7, ...o }] });
const NEGY = (sz) => R.negy([
  { betu: 'A', o: mini((x) => 0.5 ** x) },
  { betu: 'B', o: mini((x) => -x * x) },
  { betu: 'C', o: mini((x) => Math.sqrt(x), { from: 0 }) },
  { betu: 'D', o: mini((x) => -2 / x) }], { sz });

// ---- 13. dia: a fejtörő: 100x, x², 2^x ----
const VERSENY = R.koord({ from: 0, to: 13, lo: 0, hi: 1600, lepesY: 400, lepesX: 1,
  gorbek: [{ k: 'a', f: (x) => 100 * x, szin: 'kek', nev: 'y = 100x', nevX: 11.2 }, { k: 'b', f: (x) => x * x, szin: 'zold', nev: 'y = x' + f2(34), nevX: 10.6 },
    { k: 'c', f: (x) => 2 ** x, szin: 'piros' }],
  pontok: [{ k: 'M', x: 9.97, y: 997, szin: 'piros', cimke: 'x ≈ 10', bal: true }] },
(g) => R.felirat(g, 'cn', 10.6, 1450, 'y = 2' + fx(34), { szin: 'piros', m: 34, a: 'end' }));

// ---- 14. dia: leolvasás: f(x) = x² − 6x + 5 ----
const LEOLV = R.koord({ from: -1, to: 7, lo: -5, hi: 6,
  gorbek: [{ k: 'f', f: (x) => x * x - 6 * x + 5, nev: 'f', nevX: 6.3 }],
  pontok: [{ k: 'P2', x: 2, y: -3, cimke: '(2; −3)', fent: false, bal: true }, { k: 'Q0', x: 0, y: 5, cimke: '(0; 5)' }, { k: 'Q6', x: 6, y: 5, cimke: '(6; 5)', bal: true },
    { k: 'Cs', x: 3, y: -4, szin: 'piros', cimke: '(3; −4)', fent: false }, { k: 'Z1', x: 1, y: 0, szin: 'zold' }, { k: 'Z5', x: 5, y: 0, szin: 'zold' }],
  vonalak: [{ k: 'v2', x1: 2, y1: 0, x2: 2, y2: -3 }, { k: 'h2', x1: 2, y1: -3, x2: 0, y2: -3 },
    { k: 'e5', x1: -1, y1: 5, x2: 7, y2: 5, szin: 'kek', szag: false }, { k: 'w0', x1: 6, y1: 5, x2: 6, y2: 0 }] });

// ---- 15. dia: 3/x = 4 − x ----
const EGY1 = R.koord({ from: -1, to: 6, lo: -2, hi: 6,
  gorbek: [{ k: 'f', f: (x) => 3 / x, from: 0.3, nev: 'y = 3/x', nevX: 0.55 }, { k: 'g', f: (x) => 4 - x, szin: 'kek', nev: 'y = 4 − x', nevX: 4.9 }],
  pontok: [{ k: 'M1', x: 1, y: 3, szin: 'zold', cimke: '(1; 3)' }, { k: 'M2', x: 3, y: 1, szin: 'zold', cimke: '(3; 1)' }],
  vonalak: [{ k: 'v1', x1: 1, y1: 3, x2: 1, y2: 0, szin: 'zold' }, { k: 'v2', x1: 3, y1: 1, x2: 3, y2: 0, szin: 'zold' }] });

// ---- 16. dia: √x = 6 − x ----
const EGY2 = R.koord({ from: -1, to: 9, lo: -2, hi: 6,
  gorbek: [{ k: 'f', f: (x) => Math.sqrt(x), from: 0, nev: 'y = √x', nevX: 7.8 }, { k: 'g', f: (x) => 6 - x, szin: 'kek', nev: 'y = 6 − x', nevX: 1.3 }],
  pontok: [{ k: 'M', x: 4, y: 2, szin: 'zold', cimke: '(4; 2)' }],
  vonalak: [{ k: 'v', x1: 4, y1: 2, x2: 4, y2: 0, szin: 'zold' }] });

module.exports = {
  id: 'erettsegi_8_2_alapfuggvenyek',
  course: 'Érettségi · 8. Függvények',
  lesson: 'Alapfüggvények és grafikonjuk',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma az alapfüggvényekről lesz szó: hét grafikon, amit az érettségin látásból fel kell ismerned.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Három szám versenyez: 100-szor x, x a négyzeten és 2 az x-ediken. Ha x egyre nagyobb, melyik nő a leggyorsabban hosszú távon?',
      show: [{ t: 'iras', text: '100x     x²     2ˣ', at: 0.3 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Tippelj! A választ a videóban egy grafikonon megmutatom.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.45 }] },
    { say: 'Ma ezekről lesz szó: a lineáris függvény, az abszolútérték, a parabola, a négyzetgyök, a hiperbola, az exponenciális és a logaritmus. Utána leolvasás a grafikonról, és egyenlet grafikus megoldása.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Lineáris függvény', szo: 'lineáris' }, { html: 'Abszolútérték, parabola, gyök', szo: 'abszolútérték' },
        { html: 'Hiperbola, exponenciális, logaritmus', szo: 'hiperbola' }, { html: 'Leolvasás, grafikus megoldás', szo: 'leolvasás' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 8. Függvények · 8.2', title: 'Alapfüggvények és grafikonjuk', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az alapfüggvények szinte minden feladatsorban előjönnek. Az első részben gyakran négy grafikon közül kell kiválasztanod a jót. Ez 2 pont.',
        show: sor('green', '1', 'I. rész: „Válassza ki a függvény grafikonját!” – 2 pont') },
      { say: 'Kérhetik, hogy adj meg egy pontot a grafikonon, vagy hogy add meg a zérushelyet.', show: sor('blue', '2', 'I. rész: pont a grafikonon, zérushely, értékkészlet') },
      { say: 'A második részben lineáris függvényt írsz fel két pontból, ábrázolsz egy szöveges helyzetet, vagy grafikusan oldasz meg egy egyenletet.',
        show: sor('purple', '3', 'II. rész: képlet két pontból, ábrázolás, grafikus megoldás') },
      { say: 'A recept mindegyik függvénynél ugyanaz: tudd az alakját, 3-4 jellemző pontját, és a névjegyét. A névjegy három adat: értelmezési tartomány, értékkészlet, zérushely.',
        show: kiemelt('purple', 'Minden alapfüggvényhez', 'alak   +   3–4 jellemző pont   +   <b>névjegy</b>: értelmezési tartomány, értékkészlet, zérushely') },
    ] },
    // 3
    { kicker: '1. Lineáris függvény', title: 'Lineáris függvény: f(x) = mx + b', steps: [
      { say: 'Az első a lineáris függvény: f x egyenlő m-szer x plusz b. A grafikonja egyenes. Rajzoljuk meg a 2x mínusz 4-et!',
        show: [BAL('l', LIN, 'koordináta-rendszer: az y = 2x − 4 és az y = −x + 3 egyenes'), cs('l', { mutat: ['f'] }), sor('blue', '1', 'f(x) = 2x − 4   ⟶   egyenes')] },
      { say: 'A b a tengelymetszet: x egyenlő 0-nál mínusz 4. Itt metszi az egyenes az y tengelyt.', show: [cs('l', { mutat: ['p0'] }), sor('blue', '2', 'b = −4:   tengelymetszet (0; −4)')] },
      { say: 'Az m a meredekség: ha 1-et lépsz jobbra, 2-t lépsz fel. Így jön az 1; mínusz 2, a 2; 0 és a 3; 2 pont.',
        show: [cs('l', { mutat: ['l1+l2+t1+t2', 'p1', 'p2', 'p3'] }), sor('green', '3', 'm = 2:   1 jobbra, 2 fel')] },
      { say: 'A zérushely ott van, ahol az egyenes metszi az x tengelyt, vagyis ahol f x egyenlő 0. 2x mínusz 4 egyenlő 0. Hozzáadok 4-et: 2x egyenlő 4. Osztok 2-vel: x egyenlő 2.', show: [lev('2x − 4', '0', '+ 4'), lev('2x', '4', ': 2'), lev('x', '2')] },
      { say: 'Ebből összeáll a névjegy: minden valós számra értelmezett, minden valós értéket felvesz, a zérushelye a 2.', show: NJ('2x − 4', 'ℝ', 'ℝ', 'x = 2') },
      { say: 'Ha m negatív, az egyenes balról jobbra lejt. Ilyen a mínusz x plusz 3. Ha m nulla, vízszintes egyenest kapsz: ez a konstans függvény.',
        show: [cs('l', { mutat: ['g'] }), sor('amber', '4', 'm &lt; 0: lejt      m = 0: vízszintes (konstans)')] },
    ] },
    // 4
    { kicker: '1. Lineáris függvény', title: 'A képlet leolvasása a grafikonról', steps: [
      { say: 'Gyakori feladat: olvasd le a grafikonról a hozzárendelési szabályt! Itt egy egyenes.',
        show: [BAL('k', LIN2, 'egy egyenes, amely átmegy a (0; 3) és a (3; 1) ponton'), cs('k', { mutat: ['f'] }), sor('blue', '?', 'f(x) = mx + b = ?')] },
      { say: 'Először a tengelymetszet: az egyenes a 0; 3 pontban metszi az y tengelyt. Tehát b egyenlő 3.', show: [cs('k', { mutat: ['b'] }), sor('blue', '1', 'b = 3')] },
      { say: 'Aztán keress egy másik rácspontot! A 3; 1 pont pontosan az egyenesen van. Odáig 3-at léptünk jobbra, és 2-t le.',
        show: [cs('k', { mutat: ['q', 'l1+t1', 'l2+t2'] }), sor('green', '2', '3 jobbra, 2 le')] },
      { say: 'A meredekség mindig a függőleges lépés osztva a vízszintessel: mínusz 2 osztva 3-mal. Vigyázz, nem fordítva!',
        show: sor('green', '3', 'm = Δy / Δx = −2 / 3') },
      { say: 'A szabály: f x egyenlő mínusz kétharmad x plusz 3. Ellenőrzés: x egyenlő 3-nál mínusz 2 plusz 3, az 1. Stimmel.',
        show: [eredmeny('f(x) = −⅔x + 3'), ELL('f(3) = −2 + 3 = 1 ✓')] },
      { say: 'A zérushely: mínusz kétharmad x plusz 3 egyenlő 0. Hozzáadok kétharmad x-et: 3 egyenlő kétharmad x.', show: [lev('−⅔x + 3', '0', '+ ⅔x'), lev('3', '⅔x', '· 3')] },
      { say: 'Szorzok 3-mal: 9 egyenlő 2x. Osztok 2-vel: x egyenlő 4,5. Ezt már nem rácspontról olvastuk le, hanem kiszámoltuk.', show: [lev('9', '2x', ': 2'), lev('4,5', 'x'), cs('k', { mutat: ['z'] })] },
    ] },
    // 5
    { kicker: '2. Abszolútérték', title: 'Abszolútérték-függvény: f(x) = |x|', steps: [
      { say: 'A második az abszolútérték-függvény. Az abszolútérték a szám távolsága a nullától, ezért sosem negatív.',
        show: [BAL('a', ABS, 'koordináta-rendszer: az y = |x| függvény grafikonja'), sor('blue', '1', '|3| = 3,      |−2| = 2,      |0| = 0')] },
      { say: 'Nézzük a pontokat! Mínusz 2-höz 2 tartozik, 0-hoz 0, 1-hez 1, 3-hoz 3.', show: cs('a', { mutat: ['p0', 'p1', 'p2', 'p3'] }) },
      { say: 'Összekötve V alakot kapsz. A csúcsa az origó, és a két szára egy-egy egyenes darab.', show: [cs('a', { mutat: ['f'] }), sor('green', '2', 'V alak, csúcs: (0; 0)')] },
      { say: 'A grafikon tükrös az y tengelyre: a mínusz 2 és a 2 ugyanazt az értéket kapja.', show: sor('purple', '3', 'tükrös az y tengelyre:   |−2| = |2| = 2') },
      { say: 'A névjegy: minden valós számra értelmezett, az értékkészlete a nemnegatív számok, a zérushelye a 0.', show: NJ('|x|', 'ℝ', '[0; ∞)', 'x = 0') },
    ] },
    // 6
    { kicker: '3. Másodfokú függvény', title: 'Másodfokú függvény: f(x) = x²', steps: [
      { say: 'A harmadik a másodfokú függvény. A legegyszerűbb az x négyzet. Számoljunk pontokat: mínusz 2-höz 4, mínusz 1-hez 1, 0-hoz 0, 1-hez 1, 2-höz 4.',
        show: [BAL('p', PAR, 'koordináta-rendszer: az y = x² és az y = −x² parabola'), cs('p', { mutat: ['p0', 'p1', 'p2', 'p3', 'p4'] }), sor('blue', '1', `${N('(−2)')} = 4,   ${N('(−1)')} = 1,   ${N('0')} = 0`)] },
      { say: 'A pontokra egy szép ívet rajzolunk: ez a parabola. A legalsó pontja a csúcs, itt a 0; 0.', show: [cs('p', { mutat: ['f'] }), sor('green', '2', 'parabola, csúcs: (0; 0)')] },
      { say: 'Figyeld a lépéseket a csúcstól: 1 jobbra, 1 fel. Még 1 jobbra, 3 fel. Aztán 5 fel. Ez az 1, 3, 5 szabály.', show: sor('green', '3', 'a csúcstól 1, 3, 5 egységet lépsz fel') },
      { say: 'A névjegy: minden valós számra értelmezett, az értékkészlete a nemnegatív számok, a zérushelye a 0.', show: NJ(`${N('x')}`, 'ℝ', '[0; ∞)', 'x = 0') },
      { say: 'Ha az x négyzet elé mínusz kerül, a parabola lefelé nyílik. Általában az a x négyzet plusz b x plusz c alakban az a előjele dönt: pozitívnál felfelé, negatívnál lefelé nyílik.',
        show: [cs('p', { mutat: ['g'] }), sor('red', '4', `a${N('x')} + bx + c:   a &gt; 0 ⟶ felfelé,   a &lt; 0 ⟶ lefelé nyílik`)] },
    ] },
    // 7
    { kicker: '4. Négyzetgyök', title: 'Négyzetgyökfüggvény: f(x) = √x', steps: [
      { say: 'A negyedik a négyzetgyök. Ide négyzetszámokat érdemes helyettesíteni, mert akkor egész szám jön ki: 0, 1, 4, 9.',
        show: [BAL('q', GYOK, 'koordináta-rendszer: az y = √x függvény grafikonja'), sor('blue', '1', '√0 = 0,   √1 = 1,   √4 = 2,   √9 = 3')] },
      { say: 'A pontok: 0; 0, 1; 1, 4; 2 és 9; 3.', show: cs('q', { mutat: ['p0', 'p1', 'p2', 'p3'] }) },
      { say: 'A görbe az origóból indul, és egyre laposabban emelkedik. Olyan, mint egy fektetett fél parabola.', show: [cs('q', { mutat: ['f'] }), sor('green', '2', 'az origóból indul, egyre laposabb') ] },
      { say: 'Negatív számból nem vonunk gyököt, ezért a 0-tól balra nincs grafikon.', show: [cs('q', { mutat: ['n'] }), sor('red', '3', 'x &lt; 0: nincs értelmezve')] },
      { say: 'A névjegy: az értelmezési tartomány és az értékkészlet is a nemnegatív számok, a zérushely a 0.', show: NJ('√x', '[0; ∞)', '[0; ∞)', 'x = 0') },
    ] },
    // 8
    { kicker: '5. Fordított arányosság', title: 'Hiperbola: f(x) = c / x', steps: [
      { say: 'Az ötödik a fordított arányosság. Nézzük a 6 per x-et! Ha x kétszeresére nő, az érték a felére csökken. Az x-szer y mindig 6.',
        show: [BAL('h', HIP, 'koordináta-rendszer: az y = 6/x hiperbola két ága'), sor('blue', '1', 'f(x) = 6 / x:      x · y = 6')] },
      { say: 'A pontok: 1; 6, 2; 3, 3; 2 és 6; 1. Negatív x-re negatív az érték: mínusz 2-höz mínusz 3, mínusz 3-hoz mínusz 2.',
        show: [cs('h', { mutat: ['p0', 'p1', 'p2', 'p3', 'q1+q2'] }), sor('blue', '2', '(1; 6), (2; 3), (3; 2), (6; 1)   és   (−2; −3), (−3; −2)')] },
      { say: 'A grafikon két ágból áll: ez a hiperbola. Az ágak egyre közelebb simulnak a tengelyekhez, de soha nem érik el őket. Ezek az aszimptoták.',
        show: [cs('h', { mutat: ['f'] }), sor('green', '3', 'két ág; a tengelyek aszimptoták')] },
      { say: 'A névjegy: a 0-val nem oszthatunk, ezért a 0 kimarad az értelmezési tartományból. Az érték sem lehet 0, ezért nincs zérushely.', show: NJ('c / x', 'ℝ \\ {0}', 'ℝ \\ {0}', 'nincs') },
      { say: 'Ha c pozitív, az ágak az első és a harmadik síknegyedben vannak. Ha c negatív, a második és a negyedik síknegyedben.', show: sor('purple', '4', 'c &gt; 0: I. és III. síknegyed      c &lt; 0: II. és IV. síknegyed') },
    ] },
    // 9
    { kicker: '6. Exponenciális', title: 'Exponenciális függvény: f(x) = aˣ', steps: [
      { say: 'A hatodik az exponenciális függvény: itt az x a kitevőben van. Nézzük a 2 az x-ediken pontjait!',
        show: [BAL('e', EXP, 'koordináta-rendszer: az y = 2^x és az y = 0,5^x grafikonja'), sor('blue', '1', `${K('2', '−1')} = 0,5,   ${K('2', '0')} = 1,   ${K('2', '1')} = 2,   ${K('2', '3')} = 8`)] },
      { say: 'A pontok: mínusz 1; 0,5, 0; 1, 1; 2 és 3; 8. A görbe balra egyre közelebb simul az x tengelyhez, jobbra egyre meredekebben emelkedik.',
        show: [cs('e', { mutat: ['p0', 'p1', 'p2', 'p3', 'f'] }), sor('green', '2', 'balra az x tengelyhez simul, jobbra meredeken nő')] },
      { say: 'Minden exponenciális függvény átmegy a 0; 1 ponton, mert bármely szám nulladik hatványa 1.', show: sor('green', '3', `${K('a', '0')} = 1   ⟶   mindig átmegy a (0; 1) ponton`) },
      { say: 'A névjegy: minden valós számra értelmezett, de csak pozitív értéket vesz fel. Ezért nincs zérushely.', show: NJ(K('a', 'x'), 'ℝ', '(0; ∞)', 'nincs') },
      { say: 'Ha az alap 1-nél nagyobb, a függvény nő. Ha 0 és 1 közötti, például 0,5, akkor csökken: ez a kék szaggatott görbe.',
        show: [cs('e', { mutat: ['g'] }), sor('purple', '4', 'a &gt; 1: nő      0 &lt; a &lt; 1: csökken')] },
    ] },
    // 10
    { kicker: '7. Logaritmus', title: 'Logaritmusfüggvény: f(x) = log₂ x', steps: [
      { say: 'A hetedik a logaritmus. A log 2 alapú x azt kérdezi: 2-t hányadik hatványra kell emelni, hogy x legyen?',
        show: [BAL('g', LOG, 'koordináta-rendszer: az y = log₂ x függvény grafikonja'), sor('blue', '1', 'log₂ 8 = 3, mert 2³ = 8')] },
      { say: 'Ide 2-hatványokat helyettesítünk: 0,5-höz mínusz 1, 1-hez 0, 2-höz 1, 4-hez 2, 8-hoz 3.',
        show: [cs('g', { mutat: ['p0', 'p1', 'p2', 'p3', 'p4'] }), sor('blue', '2', 'log₂ 0,5 = −1,   log₂ 1 = 0,   log₂ 2 = 1,   log₂ 4 = 2')] },
      { say: 'A görbe lent, az y tengely mellől indul, átmegy az 1; 0 ponton, és egyre laposabban nő.', show: [cs('g', { mutat: ['f'] }), sor('green', '3', 'mindig átmegy az (1; 0) ponton')] },
      { say: 'A névjegy: csak pozitív számnak van logaritmusa, de az érték bármilyen valós szám lehet. A zérushely az 1.', show: NJ('log<sub>a</sub> x', '(0; ∞)', 'ℝ', 'x = 1') },
      { say: 'Jegyezd meg a párt: az exponenciális a 0; 1 ponton megy át, a logaritmus az 1; 0 ponton. Ha az alap 0 és 1 közötti, a logaritmus is csökken.',
        show: jegyzet(`${K('a', 'x')}: (0; 1)      log<sub>a</sub> x: (1; 0)      –   próbáld ki fejben az x = 0-t és az x = 1-et!`) },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Párosítsd a négy grafikont a négy képlettel: gyök x, 0,5 az x-ediken, mínusz 2 per x, mínusz x négyzet. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj(feladat(0, 1, null, null, `Párosítsd a grafikonokat a képletekkel!      f(x) = √x      g(x) = 0,5<sup>x</sup>      h(x) = −2 / x      k(x) = −${N('x')}`)),
          telj(A.abra('m', NEGY(1400), 'négy kis grafikon: A, B, C, D')), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
    ] },
    // 12
    { kicker: 'Gyakorlás', title: 'Most te jössz! – megoldás', steps: [
      { say: 'Nézzük! Minden grafikonnál keress egy jellemző pontot vagy alakot.', show: telj(A.abra('n', NEGY(1150), 'négy kis grafikon: A, B, C, D')) },
      { say: 'Az A grafikon átmegy a 0; 1 ponton, és csökken. Ez a 0,5 az x-ediken.', show: sor('blue', 'A', `g(x) = 0,5<sup>x</sup>:   (0; 1), csökken`) },
      { say: 'A B egy lefelé nyíló parabola: ez a mínusz x négyzet.', show: sor('red', 'B', `k(x) = −${N('x')}:   lefelé nyíló parabola`) },
      { say: 'A C az origóból indul, és csak jobbra van: ez a gyök x.', show: sor('green', 'C', 'f(x) = √x:   az origóból indul, csak x ≥ 0') },
      { say: 'A D két ágból áll, a második és a negyedik síknegyedben: ez a mínusz 2 per x.', show: sor('purple', 'D', 'h(x) = −2 / x:   két ág, II. és IV. síknegyed') },
    ] },
    // 13
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: ki nő a leggyorsabban?', steps: [
      { say: 'És itt a videó eleji kérdés! 100-szor x, x a négyzeten és 2 az x-ediken: melyik nő a leggyorsabban? Rajzoljuk meg mindhármat!',
        show: [BAL('v', VERSENY, 'koordináta-rendszer 0 és 13 között: 100x, x² és 2^x'), cs('v', { mutat: ['a', 'b', 'c+cn'] })] },
      { say: 'Az elején a 100x vezet: x egyenlő 5-nél 500, a négyzet csak 25, a 2 az ötödiken 32.', show: sor('blue', '5', 'x = 5:      100x = 500,      x² = 25,      2⁵ = 32') },
      { say: 'De x egyenlő 10-nél a 2 a tizediken már 1024, ez több, mint 1000! Itt előzi meg a 100x-et.',
        show: [cs('v', { mutat: ['M'] }), sor('red', '10', 'x = 10:      100x = 1000,      x² = 100,      2¹⁰ = 1024')] },
      { say: 'Utána elszáguld: x egyenlő 20-nál a 2 a huszadikon már több mint egymillió, a 100x pedig csak 2000.', show: sor('red', '20', 'x = 20:      100x = 2000,      x² = 400,      2²⁰ ≈ 1 millió') },
      { say: 'A válasz tehát: hosszú távon az exponenciális függvény nő a leggyorsabban. Bármilyen nagy is a lineáris vagy a négyzetes, egyszer lehagyja őket.',
        show: valasz('hosszú távon a <b>2<sup>x</sup></b> nő a leggyorsabban (x ≈ 10-től előzi a 100x-et)') },
    ] },
    // 14
    { kicker: 'Leolvasás', title: 'Leolvasás a grafikonról', steps: [
      { say: 'Most a grafikonról olvasunk le. Itt egy parabola: f x egyenlő x négyzet mínusz 6x plusz 5.',
        show: [BAL('o', LEOLV, 'koordináta-rendszer: az f(x) = x² − 6x + 5 parabola'), cs('o', { mutat: ['f'] }), sor('blue', '?', `f(x) = ${N('x')} − 6x + 5`)] },
      { say: 'Mennyi f 2-ben? Az x tengely 2-es pontjából függőlegesen a görbéig megyünk, onnan vízszintesen az y tengelyig. Mínusz 3-at olvasunk le.',
        show: [cs('o', { mutat: ['v2', 'P2', 'h2'] }), sor('blue', '1', 'f(2) = −3      (x-ből indulsz)')] },
      { say: 'Ellenőrizzük számolással: 4 mínusz 12 plusz 5, az mínusz 3. Stimmel.', show: ELL('f(2) = 4 − 12 + 5 = −3 ✓') },
      { say: 'Fordítva: melyik x-hez tartozik 5? Az y egyenlő 5 vízszintes egyenes két pontban metszi a görbét: x egyenlő 0 és x egyenlő 6.',
        show: [cs('o', { mutat: ['e5', 'Q0+Q6', 'w0'] }), sor('green', '2', 'f(x) = 5   ⟶   x = 0   vagy   x = 6')] },
      { say: 'A zérushelyek ott vannak, ahol a görbe metszi az x tengelyt: 1 és 5. A csúcs a 3; mínusz 4 pont, ezért az értékkészlet a mínusz 4-nél nem kisebb számok.',
        show: [cs('o', { mutat: ['Z1+Z5', 'Cs'] }), sor('purple', '3', 'zérushelyek: 1 és 5      csúcs: (3; −4)      R<sub>f</sub> = [−4; ∞)')] },
      { say: 'Vigyázz: a zérushely egy szám, az x tengelyen. Nem pont! A válasz 1 és 5, nem az 1; 0 pont.', show: jegyzet('A zérushely <b>szám</b> (x = 1), nem pont!') },
    ] },
    // 15
    { kicker: 'Grafikus megoldás', title: 'Egyenlet grafikus megoldása', steps: [
      { say: 'Hogyan oldasz meg egy egyenletet grafikusan? A két oldalt két függvénynek tekinted, és közös koordináta-rendszerben ábrázolod őket.',
        show: kiemelt('blue', 'Grafikus megoldás', 'bal oldal = f(x),   jobb oldal = g(x)   ⟶   közös ábra   ⟶   a metszéspontok <b>x-koordinátái</b>') },
      { say: 'Példa: 3 per x egyenlő 4 mínusz x. A bal oldal egy hiperbola, a jobb oldal egy lejtő egyenes.',
        show: [BAL('y', EGY1, 'koordináta-rendszer: az y = 3/x hiperbola és az y = 4 − x egyenes'), cs('y', { mutat: ['f', 'g'] }), sor('blue', '1', '3 / x = 4 − x')] },
      { say: 'Két metszéspont van: az 1; 3 és a 3; 1. A megoldások ezek x-koordinátái: 1 és 3.',
        show: [cs('y', { mutat: ['M1+M2', 'v1+v2'] }), sor('green', '2', 'metszéspontok: (1; 3) és (3; 1)   ⟶   x = 1,   x = 3')] },
      { say: 'A rajz csak vázlat, ezért mindig ellenőrizz behelyettesítéssel! x egyenlő 1: 3 per 1 az 3, és 4 mínusz 1 is 3. x egyenlő 3: 3 per 3 az 1, és 4 mínusz 3 is 1.',
        show: ELL('x = 1 → 3 = 3 ✓      x = 3 → 1 = 1 ✓') },
      { say: 'A megoldás: x egyenlő 1 vagy x egyenlő 3.', show: valasz('x = <b>1</b>   vagy   x = <b>3</b>') },
    ] },
    // 16
    { kicker: 'Grafikus megoldás', title: 'Ha nincs képlet: a monotonitás segít', steps: [
      { say: 'Most egy olyan egyenlet, amire nincs egyszerű képlet: gyök x egyenlő 6 mínusz x. Rajzoljuk meg mindkét oldalt!',
        show: [BAL('z', EGY2, 'koordináta-rendszer: az y = √x és az y = 6 − x grafikonja'), cs('z', { mutat: ['f', 'g'] }), sor('blue', '1', '√x = 6 − x')] },
      { say: 'Egy metszéspontot látunk, a 4; 2 pontot. Tehát x egyenlő 4.', show: [cs('z', { mutat: ['M', 'v'] }), sor('green', '2', 'metszéspont: (4; 2)   ⟶   x = 4')] },
      { say: 'Ellenőrzés: gyök 4 az 2, és 6 mínusz 4 is 2.', show: ELL('x = 4 → √4 = 2,   6 − 4 = 2 ✓') },
      { say: 'De honnan tudod, hogy nincs több megoldás? A gyök x szigorúan nő, a 6 mínusz x szigorúan csökken. Egy növő és egy csökkenő grafikon legfeljebb egyszer találkozik.',
        show: kiemelt('amber', 'Legfeljebb egy metszéspont', 'növő függvény = csökkenő függvény   ⟶   legfeljebb <b>egy</b> megoldás') },
      { say: 'Tehát az egyetlen megoldás a 4. Ezt az indoklást írd le az érettségin is: erre pont jár.', show: valasz('egyetlen megoldás:   x = <b>4</b>') },
    ] },
    // 17
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a meredekséget fordítva számolod. Mindig a függőleges lépés osztva a vízszintessel.', show: sor('red', '1', 'm = Δy / Δx,   nem Δx / Δy') },
      { say: 'A második: a grafikus megoldásnál a metszéspont mindkét koordinátáját megoldásnak írod. A megoldás csak az x-koordináta.', show: sor('red', '2', 'metszéspont (4; 2)   ⟶   megoldás: x = 4,   nem „4 és 2”') },
      { say: 'A harmadik: összekevered az exponenciális és a logaritmus fix pontját. 2 az x-ediken a 0; 1 ponton megy át, a log 2 alapú x az 1; 0 ponton.', show: sor('red', '3', `${K('2', 'x')}: (0; 1)      log₂ x: (1; 0)`) },
      { say: 'A negyedik: a 0,5 az x-ediket növőnek rajzolod. Ha az alap 1-nél kisebb, a függvény csökken.', show: sor('red', '4', `0,5<sup>x</sup> csökken, mert 0 &lt; 0,5 &lt; 1`) },
      { say: 'Az ötödik: a gyök x grafikonját a 0-tól balra is folytatod. Negatív számból nincs négyzetgyök.', show: sor('red', '5', '√x: csak x ≥ 0') },
      { say: 'A legtöbbet egy behelyettesítés elkapja!', show: jegyzet('Egy kiszámolt pont (pl. x = 0 vagy x = 1) a legtöbb hibát elkapja!') },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Lineáris: egyenes, m a meredekség, b a tengelymetszet.', show: sor('blue', '1', 'mx + b:   egyenes,   m = Δy / Δx,   (0; b)') },
      { say: 'Abszolútérték: V alak. Parabola: csúcs, és az a előjele dönti el a nyílásirányt. Gyök: az origóból indul, csak nemnegatív x-re.', show: sor('green', '2', `|x|: V alak      ${N('x')}: parabola      √x: x ≥ 0, az origóból`) },
      { say: 'Hiperbola: két ág, a 0 kimarad. Exponenciális: a 0; 1 ponton megy át, mindig pozitív. Logaritmus: az 1; 0 ponton megy át, csak pozitív x-re.',
        show: sor('purple', '3', `c / x: két ág, x ≠ 0      ${K('a', 'x')}: (0; 1), csak pozitív érték      log<sub>a</sub> x: (1; 0), csak x &gt; 0`) },
      { say: 'Grafikus megoldásnál a metszéspontok x-koordinátái a megoldások. Mindig ellenőrizz, és ha kell, hivatkozz a monotonitásra.',
        show: kiemelt('amber', 'Grafikus megoldás', 'metszéspontok <b>x-koordinátái</b>   +   ellenőrzés   +   (növő = csökkenő ⟶ egy megoldás)') },
      { say: 'A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
