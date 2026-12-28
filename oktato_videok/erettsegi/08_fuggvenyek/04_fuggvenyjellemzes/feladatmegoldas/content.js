// Érettségi · 8. Függvények · 8.4 Függvények jellemzése · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) érettségi feladatok: 2024. máj. 10., 2023. okt. 11., 2026. máj. 15. a), 2022. máj. 10., 2024. okt. 14. a), b),
// 2025. máj. 15. a), 2023. máj. 13. a)–c) (összesen 31 pont; a pontozás a javítási-értékelési útmutatókból), egy saját gyakorló feladat és a házi kihívás.
// Más videóban már szerepel (csak visszautalás): 2026. máj. 15. b) – 6.3 FM, 15. c), d) – 8.1 FM; 2025. máj. 15. b) – 6.6 FM;
// 2023. máj. 13. d) – 1.3 FM; 2020. okt. 10. és 2023. okt. 13. a), c) – 8.1 FM; 2021. okt. 5. és 2022. okt. 5. – 8.3 FM. A tananyag példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. Grafikonok: ../../grafikon.js, ../abrak84.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, igaz, hamis, fej, tabla, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../grafikon');
const J = require('../abrak84');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const XI = (i) => `x<sub>${i}</sub>`;
const R = 'R<sub>f</sub>';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 600 });
const KARTYA = (say, n, szint, forras, pont, html, abra) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), ...(abra ? [abra] : []), telj({ ...SZUNET().show, eltunik: true })] });
// a feladatlap ábrája a kártya alatt (középen, kisebb méretben)
const KABRA = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), teljes: true, w: w || 440 });
// szakaszonként lineáris függvény a csomópontokon át
const lin = (P) => (x) => { for (let i = 0; i < P.length - 1; i++) { const [a, ya] = P[i], [b, yb] = P[i + 1]; if (x >= a - 1e-9 && x <= b + 1e-9) return ya + ((yb - ya) * (x - a)) / (b - a); } return NaN; };

// ---- 3. feladat: f(x) = (x − 1)² − 4 ----
const O3 = { from: -3, to: 5, lo: -5, hi: 5, sz: 560 };
const G3 = G.koord({ ...O3,
  gorbek: [{ k: 'f', f: (x) => (x - 1) ** 2 - 4, szin: 'lila', nev: 'f', nevX: 3.6 }],
  pontok: [{ k: 'cs', x: 1, y: -4, szin: 'piros', cimke: '(1; −4)', fent: false }, { k: 'z1', x: -1, y: 0, szin: 'zold' }, { k: 'z2', x: 3, y: 0, szin: 'zold' }],
  vonalak: [{ k: 'v', x1: 1, y1: -4, x2: 1, y2: 0, szin: 'piros' }] });

// ---- 4. feladat: x ↦ ½x + 3 a [−8; 4] intervallumon ----
const O4 = { from: -9, to: 5, lo: -2, hi: 6, sz: 600 };
const G4 = J.bovit(G.koord({ ...O4,
  gorbek: [{ k: 'f', f: (x) => x / 2 + 3, from: -8, to: 4, szin: 'lila', nev: 'f', nevX: 1.5 }],
  pontok: [{ k: 'pa', x: -8, y: -1, szin: 'lila', cimke: '(−8; −1)', fent: false }, { k: 'pb', x: 4, y: 5, szin: 'lila', cimke: '(4; 5)', bal: true },
    { k: 'z', x: -6, y: 0, szin: 'zold' }],
  vonalak: [{ k: 'ha', x1: -8, y1: -1, x2: 0, y2: -1, szin: 'zold' }, { k: 'hb', x1: 4, y1: 5, x2: 0, y2: 5, szin: 'zold' }] }),
J.reteg(O4, [{ k: 'ry', ten: 'y', a: -1, b: 5, za: true, zb: true, szin: 'zold' }]));

// ---- 5. feladat: f(x) = (x − 3)² − 4 ----
const O5 = { from: -1, to: 7, lo: -5, hi: 5, sz: 560 };
const G5 = G.koord({ ...O5,
  gorbek: [{ k: 'f', f: (x) => (x - 3) ** 2 - 4, szin: 'lila', nev: 'f', nevX: 6.2 }],
  pontok: [{ k: 'cs', x: 3, y: -4, szin: 'piros', cimke: '(3; −4)', fent: false }, { k: 'z1', x: 1, y: 0, szin: 'zold' }, { k: 'z2', x: 5, y: 0, szin: 'zold' },
    { k: 'p', x: 2.5, y: -3.75, szin: 'kek', cimke: '(2,5; −3,75)', bal: true, fent: false }] });

// ---- 6. feladat (gyakorló): leolvasás egy szakaszonként lineáris grafikonról, D = [−5; 5[ ----
const K6 = [[-5, 1], [-3, -3], [0, 3], [2, 3], [5, -3]];
const f6 = lin(K6);
const O6 = { from: -6, to: 6, lo: -4, hi: 4, sz: 620 };
const G6 = (k) => J.bovit(G.koord({ ...O6,
  gorbek: k === 'feladat'
    ? [{ k: 'f', f: f6, from: -5, to: 5, szin: 'lila', nev: 'f', nevX: 3.2, latszik: true }]
    : [{ k: 'g1', f: f6, from: -5, to: -3, szin: 'piros', latszik: true }, { k: 'g2', f: f6, from: -3, to: 0, szin: 'zold', latszik: true },
      { k: 'g3', f: f6, from: 0, to: 2, szin: 'kek', latszik: true }, { k: 'g4', f: f6, from: 2, to: 5, szin: 'piros', latszik: true }],
  pontok: [{ k: 'pa', x: -5, y: 1, szin: 'lila', latszik: true }, { k: 'pb', x: 5, y: -3, szin: 'lila', ures: true, latszik: true },
    { k: 'z1', x: -4.5, y: 0, szin: 'zold' }, { k: 'z2', x: -1.5, y: 0, szin: 'zold' }, { k: 'z3', x: 3.5, y: 0, szin: 'zold' },
    { k: 'mn', x: -3, y: -3, szin: 'piros', cimke: '(−3; −3)', fent: false }] }),
J.reteg(O6, [{ k: 'dx', ten: 'x', a: -5, b: 5, za: true, zb: false, szin: 'kek' }, { k: 'ry', ten: 'y', a: -3, b: 3, za: true, zb: true, szin: 'zold' },
  { k: 'mx', ten: 'x', a: 0, b: 2, za: true, zb: true, szin: 'kek' }]));

// ---- 8. feladat: f(x) = (x + 3)² − 2,25 ----
const O8 = { from: -7, to: 1, lo: -3, hi: 4, sz: 560 };
const G8 = G.koord({ ...O8,
  gorbek: [{ k: 'f', f: (x) => (x + 3) ** 2 - 2.25, szin: 'lila', nev: 'f', nevX: -0.9 }],
  pontok: [{ k: 'cs', x: -3, y: -2.25, szin: 'piros', cimke: '(−3; −2,25)', fent: false }, { k: 'z1', x: -4.5, y: 0, szin: 'zold' }, { k: 'z2', x: -1.5, y: 0, szin: 'zold' }],
  vonalak: [{ k: 'v', x1: -3, y1: -2.25, x2: -3, y2: 0, szin: 'piros' }] });

const T7 = '1.3fr 1fr 1fr 1fr';

module.exports = {
  id: 'erettsegi_8_4_fuggvenyjellemzes_feladatmegoldas',
  course: 'Érettségi · 8. Függvények',
  lesson: 'Függvények jellemzése – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megtanultad, hogyan jellemzel egy függvényt. Most hét igazi érettségi feladaton gyakorolunk, ez 31 pont, és lesz egy gyakorló feladat is.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy függvénynek lehet három zérushelye is. De lehet-e két y-tengelymetszete? Gondold végig!',
      show: [{ t: 'iras', text: '3 zérushely: lehet', at: 0.2 }, { t: 'iras', text: '2 y-tengelymetszet: ?', at: 0.55 }, { t: 'jel', text: '?', at: 0.8 }] },
    { say: 'A választ az első feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz zérushely, szélsőérték, értékkészlet, leolvasás a grafikonról, és igaz-hamis táblázat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Zérushely', szo: 'zérushely' }, { html: 'Szélsőérték', szo: 'szélsőérték' },
        { html: 'Értékkészlet', szo: 'értékkészlet' }, { html: 'Igaz–hamis táblázat', szo: 'táblázat' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 8. Függvények · 8.4', title: 'Függvények jellemzése – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Melyiknek van zérushelye?', steps: [
      KARTYA('Az első feladat 2024 májusából való, 3 pontért. Öt függvény: x négyzet, 2 az x-ediken, 2x plusz 3, x abszolút értéke, és az állandó 5. Melyiknek van zérushelye?', 1, 1,
        '2024. május · I. rész, 10. feladat', 3,
        'Adott az alábbi (a valós számok halmazán értelmezett) öt függvény. Adja meg közülük azoknak a betűjelét, amelyeknek van zérushelye!\nf: x ↦ x<sup>2</sup>      g: x ↦ 2<sup>x</sup>      h: x ↦ 2x + 3      i: x ↦ |x|      j: x ↦ 5'),
      { say: 'Az ötlet: zérushely ott van, ahol a függvény értéke nulla. Mindegyiknél megnézzük: lehet-e nulla az értéke?', show: kiemelt('amber', 'Ötlet', 'Van-e olyan x, amelyre f(x) = 0?') },
      { say: 'x négyzet nulla, ha x egyenlő 0: az f-nek van zérushelye.', show: sor('green', '✓', `f: ${N('x')} = 0 ⟶ x = 0`, 'van zérushelye') },
      { say: '2 az x-ediken mindig pozitív, sosem nulla: a g-nek nincs zérushelye.', show: sor('red', '✗', 'g: 2<sup>x</sup> &gt; 0 minden x-re', 'nincs zérushelye') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'A h-nál megoldjuk a 2x plusz 3 egyenlő 0 egyenletet. Kivonok 3-at: 2x egyenlő mínusz 3. Osztok 2-vel: x egyenlő mínusz 1,5. A h-nak tehát van zérushelye.', show: [lev('2x + 3', '0', '− 3'), lev('2x', '−3', ': 2'), lev('x', '−1,5'), sor('green', '✓', 'h: x = −1,5', 'van zérushelye')] },
      { say: 'x abszolút értéke nulla, ha x egyenlő 0: az i-nek is van zérushelye.', show: sor('green', '✓', 'i: |x| = 0 ⟶ x = 0', 'van zérushelye') },
      { say: 'Az állandó 5 sosem nulla: a j-nek nincs zérushelye.', show: sor('red', '✗', 'j: 5 ≠ 0', 'nincs zérushelye') },
      { say: 'A válasz tehát: f, h és i.', show: valasz('Zérushelye van: <b>f, h, i</b>') },
      { say: 'Ez 3 pont, minden jó betűjelért 1. De vigyázz: minden tévesen beírt betűjelért 1 pont levonás jár! Tippelni itt nem érdemes.', show: pontok('f, h, i: 1-1 pont;  minden téves betűjelért 1 pont levonás') },
      { say: 'A tipikus hiba a g: sokan arra gondolnak, hogy 2 a nulladikon nulla. Pedig 2 a nulladikon 1! A 2 az x-ediken a 0-t sosem éri el.', show: jegyzet('2<sup>0</sup> = 1, nem 0! A 2<sup>x</sup> sosem lesz 0.') },
    ] },
    // 4
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Lehet-e egy függvénynek két y-tengelymetszete?', show: sor('blue', '❓', '3 zérushely: lehet.   2 y-tengelymetszet: ?') },
      { say: 'Az y-tengelymetszet az x egyenlő 0-hoz tartozó pont: a 0; f 0 pont. Egy függvény a 0-hoz csak egyetlen értéket rendelhet.', show: sor('purple', '1', 'y-tengelymetszet = (0; f(0)),   és f(0) csak egy szám lehet') },
      { say: 'Ha két y-tengelymetszet lenne, a 0-hoz két érték tartozna, és az már nem függvény.', show: sor('red', '2', 'két y-tengelymetszet ⟶ a 0-hoz két érték ⟶ nem függvény') },
      { say: 'Tehát nem: legfeljebb egy y-tengelymetszet lehet. Zérushely viszont akármennyi.', show: valasz('y-tengelymetszet: <b>legfeljebb 1</b>;   zérushely: akármennyi') },
    ] },
    // 5
    { kicker: '2. feladat', title: 'Gyökfüggvény zérushelye', steps: [
      KARTYA('A második feladat 2023 októberéből való, 2 pontért. A nemnegatív valós számokon értelmezett gyök x mínusz 3 függvény zérushelyét kell megadni.', 2, 1,
        '2023. október · I. rész, 11. feladat', 2,
        'Adja meg a nemnegatív valós számok halmazán értelmezett x ↦ √x − 3 függvény zérushelyét!'),
      { say: 'A zérushely ott van, ahol a függvény értéke nulla: gyök x mínusz 3 egyenlő 0. Hozzáadok 3-at: gyök x egyenlő 3.', show: [lev('√x − 3', '0', '+ 3'), lev('√x', '3', 'négyzetre emelés')] },
      { say: 'Négyzetre emelve x egyenlő 9. Ez nemnegatív, tehát benne van az értelmezési tartományban.', show: [lev('x', '9', '9 ≥ 0, benne van az ért. tartományban'), ELL('√9 − 3 = 3 − 3 = 0 ✓')] },
      { say: 'A zérushely a 9. Ez 2 pont.', show: [valasz('A zérushely: <b>x = 9</b>'), pontok('x = 9: 2 pont')] },
      { say: 'A tipikus hiba: a gyök x mínusz 3-at úgy olvasni, mintha gyök alatt x mínusz 3 lenne, és 3-at írni. Itt a 3 a gyökjelen kívül van! És ne írd, hogy 9; 0: a zérushely szám.', show: jegyzet('√x − 3 ≠ √(x − 3)!   A zérushely szám: x = 9, nem (9; 0).') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Igaz vagy hamis?', steps: [
      KARTYA('A harmadik feladat 2026 májusából való, 2 pontért. f x egyenlő x mínusz 1 a négyzeten, mínusz 4. Igaz vagy hamis a három állítás?', 3, 1,
        '2026. május · II. rész, 15. a)', 2,
        `Adott az f: ℝ → ℝ, f(x) = ${N('(x − 1)')} − 4 függvény.\nHatározza meg az alábbi állítások logikai értékét (igaz vagy hamis)! Válaszait itt nem kell indokolnia.\nI. Az f függvény minimumhelye az 1.\nII. Az f függvény szigorúan monoton nő.\nIII. Az f függvény egy kölcsönösen egyértelmű megfeleltetés.`),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Rajzoljuk fel! Egy felfelé nyíló parabola, a csúcsa az 1; mínusz 4 pont. A minimumhely tehát az 1: az első állítás igaz.',
        show: [GR('g3', G3, 'az (x − 1)² − 4 parabola', 560), cs('g3', { mutat: ['f', 'cs', 'v'] }), igaz('I. A minimumhely az 1.')] },
      { say: 'Szigorúan monoton nő? Nem: az 1-ig csökken, csak onnan nő. A második állítás hamis.', show: hamis('II. Szigorúan monoton nő. (↘ ]−∞; 1],  ↗ [1; +∞[)') },
      { say: 'Kölcsönösen egyértelmű az, ahol minden értéket legfeljebb egyszer vesz fel. De itt a 0-t kétszer is felveszi: a mínusz 1-nél és a 3-nál. A harmadik állítás is hamis.',
        show: [cs('g3', { mutat: ['z1', 'z2'] }), hamis('III. Kölcsönösen egyértelmű. (f(−1) = f(3) = 0)')] },
      { say: 'A válasz: igaz, hamis, hamis. Ez 2 pont, de csak akkor, ha mindhárom jó. Két jó válasz 1 pont, egy jó válasz 0 pont.', show: [valasz('I. <b>igaz</b>    II. <b>hamis</b>    III. <b>hamis</b>'), pontok('3 jó: 2 pont,  2 jó: 1 pont,  1 jó: 0 pont')] },
      { say: 'Ugyanennek a feladatnak a zérushelyes részét a 6.3-as, az értékkészletes és a távolságos részét a 8.1-es feladatmegoldó videóban oldottuk meg.', show: jegyzet('A feladat b) része: 6.3 videó;  c) és d) része: 8.1 videó.') },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Lineáris függvény zárt intervallumon', steps: [
      KARTYA('A negyedik feladat 2022 májusából való, 4 pontért. Az egy ketted x plusz 3 függvény a mínusz 8-tól a 4-ig tartó zárt intervallumon értelmezett. Add meg a zérushelyét és az értékkészletét!', 4, 2,
        '2022. május · I. rész, 10. feladat', 4,
        `Adott a [−8; 4] zárt intervallumon értelmezett x ↦ ${tort('1', '2')}x + 3 függvény.\nAdja meg a függvény zérushelyét és értékkészletét!`),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'A zérushelynél a függvény értéke 0: egy ketted x plusz 3 egyenlő 0. Kivonok 3-at: egy ketted x egyenlő mínusz 3. Szorzok 2-vel: x egyenlő mínusz 6. Ez benne van az intervallumban.', show: [GR('g4', G4, 'az ½x + 3 egyenes szakasza a [−8; 4] intervallumon'), cs('g4', { mutat: ['f', 'pa', 'pb', 'z'] }), lev(`${tort('1', '2')}x + 3`, '0', '− 3'), lev(`${tort('1', '2')}x`, '−3', '· 2'), lev('x', '−6', '−6 ∈ [−8; 4] ✓')] },
      { say: 'Az értékkészlet: a függvény szigorúan nő, ezért a legkisebb értéket a bal végpontban, a legnagyobbat a jobb végpontban veszi fel. f mínusz 8 egyenlő mínusz 4 plusz 3, az mínusz 1. f 4 egyenlő 2 plusz 3, az 5.', show: [cs('g4', { mutat: ['ha', 'hb', 'ry'] }), lev('f(−8)', '−4 + 3 = −1', 'legkisebb érték', { uj: true }), lev('f(4)', '2 + 3 = 5', 'legnagyobb érték')] },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. válasz és pontozás', steps: [
      { say: 'Ellenőrzés: egy ketted-szer mínusz 6 az mínusz 3, plusz 3, az 0.', show: ELL(`${tort('1', '2')} · (−6) + 3 = −3 + 3 = 0 ✓`) },
      { say: 'A zérushely mínusz 6, az értékkészlet a mínusz 1-től 5-ig tartó zárt intervallum. Ez 2 plusz 2 pont.', show: [valasz('Zérushely: <b>x = −6</b>;   értékkészlet: <b>[−1; 5]</b>'), pontok('zérushely: 2 pont + értékkészlet: 2 pont')] },
      { say: 'A tipikus hiba: az értékkészlethez a mínusz 8-tól 4-ig tartó intervallumot írni. Az az értelmezési tartomány! 2026 októberében ugyanezt a függvényt kérdezték a valós számokon: a zérushely ott is mínusz 6.',
        show: jegyzet('[−8; 4] az értelmezési tartomány, nem az értékkészlet!   (2026. okt. 10.: ugyanez ℝ-en, zérushely: −6)') },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Függvényérték és zérushelyek', steps: [
      KARTYA('Az ötödik feladat 2024 októberéből való, 6 pontért. f x egyenlő x mínusz 3 a négyzeten, mínusz 4. Melyik számot rendeli a 2,5-hez, és mik a zérushelyei?', 5, 2,
        '2024. október · II. rész, 14. a), b)', 6,
        `Adott az f: ℝ → ℝ, f(x) = ${N('(x − 3)')} − 4 függvény.\na) Melyik számot rendeli az f függvény az x = 2,5-hez?   (2 pont)\nb) Határozza meg az f függvény zérushelyeit!   (4 pont)`),
      { say: 'Az a) részben behelyettesítünk, zárójellel: 2,5 mínusz 3 a négyzeten, mínusz 4. A zárójelben mínusz 0,5 van, a négyzete 0,25. Mínusz 4: az eredmény mínusz 3,75.', show: [lev('f(2,5)', `${N('(2,5 − 3)')} − 4`), lev('', '0,25 − 4'), lev('', '−3,75')] },
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: a zérushelyek', steps: [
      { say: 'A b) részben megoldjuk az f x egyenlő 0 egyenletet: x mínusz 3 a négyzeten mínusz 4 egyenlő 0. Kibontom a négyzetet, és összevonok: x négyzet mínusz 6x plusz 5 egyenlő 0.', show: [lev(`${N('(x − 3)')} − 4`, '0', 'négyzetre emelés'), lev(`${N('x')} − 6x + 9 − 4`, '0', 'összevonás'), lev(`${N('x')} − 6x + 5`, '0')] },
      { say: 'Megoldóképlet: 6 plusz-mínusz gyök alatt 36 mínusz 20, per 2. A gyök alatt 16, a gyöke 4. Az egyik megoldás 10 per 2, vagyis 5, a másik 2 per 2, vagyis 1.', show: [lev(XI('1,2'), tort('6 ± √(36 − 20)', '2')), lev(XI('1,2'), tort('6 ± 4', '2'), `${XI(1)} = 5,   ${XI(2)} = 1`)] },
      { say: 'Van egy gyorsabb út is, kibontás nélkül. Hozzáadok 4-et: x mínusz 3 a négyzeten egyenlő 4. Gyököt vonok, két előjellel: x mínusz 3 egyenlő plusz-mínusz 2. Hozzáadok 3-at: megint 5 és 1.', show: [lev(`${N('(x − 3)')} − 4`, '0', '+ 4      (gyorsabb út)', { uj: true, tone: 'purple' }), lev(N('(x − 3)'), '4', '√   (két előjel: ±)', { tone: 'purple' }), lev('x − 3', '±2', '+ 3', { tone: 'purple' }), lev('x', '3 ± 2', `${XI(1)} = 5,   ${XI(2)} = 1`, { tone: 'purple' })] },
      { say: 'Ellenőrzés: 5 mínusz 3 az 2, a négyzete 4, mínusz 4, az 0. 1 mínusz 3 az mínusz 2, a négyzete szintén 4.', show: ELL(`f(5) = ${N('2')} − 4 = 0 ✓,   f(1) = ${N('(−2)')} − 4 = 0 ✓`) },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: a grafikonon', steps: [
      { say: 'A grafikonon: felfelé nyíló parabola, a csúcsa a 3; mínusz 4 pont. A két zérushely a csúcstól 2-2 egységre van, az 1-nél és az 5-nél.',
        show: [GR('g5', G5, 'az (x − 3)² − 4 parabola', 560), cs('g5', { mutat: ['f', 'cs', 'z1', 'z2', 'p'] }), sor('blue', '•', 'csúcs: (3; −4);   zérushelyek: 1 és 5;   f(2,5) = −3,75')] },
      { say: 'Az eredmények: a) mínusz 3,75; b) az 1 és az 5.', show: valasz('a) f(2,5) = <b>−3,75</b>      b) <b>1</b> és <b>5</b>') },
      { say: 'Ez 2 plusz 4 pont. A b) részben az egyenlet felírása 1, a nullára rendezés 1, a két gyök 2 pont.', show: pontok('a) 2 pont;   b) egyenlet: 1 + nullára rendezés: 1 + két gyök: 2 pont') },
      { say: 'A tipikus hiba az a) részben: zárójel nélkül a mínusz 0,5 négyzetét mínusz 0,25-nek számolni. A negatív szám négyzete pozitív!', show: jegyzet(`${N('(−0,5)')} = +0,25, nem −0,25!`) },
      { say: 'Ennek a feladatnak a c) és d) része koordináta-geometria, azokat a koordináta-geometria témakörben oldjuk meg.', show: jegyzet('A c), d) rész (távolság, egyenes egyenlete): koordináta-geometria.') },
    ] },
    // 14
    { kicker: '6. feladat', title: 'Teljes leolvasás a grafikonról', steps: [
      KARTYA('A hatodik egy gyakorló feladat. Az ábrán egy függvény grafikonja látható. Add meg az értelmezési tartományát, az értékkészletét, a zérushelyeit, a monotonitását és a szélsőértékeit!', 6, 2, GY, null,
        'Az ábrán az f függvény grafikonja látható.\nAdd meg az f értelmezési tartományát, értékkészletét, zérushelyeit, monotonitását, valamint szélsőértékeinek helyét és értékét!',
        KABRA('g6k', G6('feladat'), 'szakaszonként lineáris függvény a [−5; 5[ intervallumon', 480)),
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: értelmezési tartomány, értékkészlet, zérushelyek', steps: [
      { say: 'Itt a grafikon. A mínusz 5-nél teli karika, az 5-nél üres karika van. Az értelmezési tartomány a mínusz 5-től 5-ig tart, és az 5 már nincs benne.',
        show: [GR('g6', G6('feladat'), 'szakaszonként lineáris függvény a [−5; 5[ intervallumon', 620), cs('g6', { mutat: ['dx'] }), sor('blue', 'D', 'D<sub>f</sub> = [−5; 5[')] },
      { say: 'A legalacsonyabb pont a mínusz 3; mínusz 3, a legmagasabb a 3 magasságú vízszintes szakasz. Az értékkészlet mínusz 3-tól 3-ig. Az 5-nél lévő üres karika nem számít, mert a mínusz 3-at a függvény a mínusz 3-nál felveszi.',
        show: [cs('g6', { mutat: ['ry', 'mn'] }), sor('green', 'R', `${R} = [−3; 3]`)] },
      { say: 'A zérushelyek: a grafikon a mínusz 4,5-nél, a mínusz 1,5-nél és a 3,5-nél metszi az x tengelyt.', show: [cs('g6', { mutat: ['z1', 'z2', 'z3'] }), sor('purple', '0', 'zérushelyek:   x = −4,5;   x = −1,5;   x = 3,5')] },
      { say: 'Ellenőrzés a 3,5-re: a 2; 3 és az 5; mínusz 3 pont között az egyenes 3 egységenként 6-ot esik, egységenként 2-t. 1,5 egység alatt 3-at: 3 mínusz 3, az 0.', show: ELL('2-től 3,5-ig 1,5 egység, esés 1,5 · 2 = 3:  3 − 3 = 0 ✓') },
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: monotonitás és szélsőérték', steps: [
      { say: 'A monotonitás, színekkel: a mínusz 5-től mínusz 3-ig csökken, a mínusz 3-tól 0-ig nő, a 0-tól 2-ig állandó, a 2-től 5-ig újra csökken.',
        show: [GR('g6b', G6('szines'), 'a grafikon monoton szakaszai színezve', 620), sor('red', '↘', '[−5; −3]   és   [2; 5['), sor('green', '↗', '[−3; 0]'), sor('blue', '→', 'állandó (konstans):   [0; 2]')] },
      { say: 'A minimum helye mínusz 3, az értéke mínusz 3.', show: [cs('g6b', { mutat: ['mn'] }), sor('purple', 'min', 'minimum: helye −3, értéke −3')] },
      { say: 'A maximum értéke 3. És a helye? A 0-tól 2-ig minden pontban 3 az érték: a maximumot a teljes vízszintes szakaszon felveszi!', show: [cs('g6b', { mutat: ['mx'] }), sor('amber', 'max', 'maximum: értéke 3, helye: minden x ∈ [0; 2]')] },
      { say: 'Összefoglalva a válasz:', show: valasz('D = [−5; 5[,  R = [−3; 3],  zérushelyek: −4,5; −1,5; 3,5;  min: −3-nál −3;  max: [0; 2]-n 3') },
      { say: 'A vízszintes szakaszon a függvény se nem nő, se nem csökken: állandó. Ezt ne hagyd ki, és ne írd egyik másik intervallumhoz se!', show: jegyzet('Vízszintes szakasz = <b>konstans</b>: se nem nő, se nem csökken!') },
    ] },
    // 17
    { kicker: '7. feladat', title: 'Táblázat igaz-hamis állításokkal', steps: [
      KARTYA('A hetedik feladat 2025 májusából való, 5 pontért. Három függvény: 2x mínusz 3, mínusz x négyzet, és 2 az x-ediken plusz 1. Mindháromnál döntsd el: van-e zérushelye, van-e maximuma, és szigorúan monoton növekvő-e!', 7, 2,
        '2025. május · II. rész, 15. a)', 5,
        `Adott három, a valós számok halmazán értelmezett függvény:\nf: x ↦ 2x − 3      g: x ↦ −${N('x')}      h: x ↦ 2<sup>x</sup> + 1\nHatározza meg mindhárom függvény esetén a megadott állítások logikai értékét! Írja a táblázat celláiba az IGAZ, illetve a HAMIS szavak közül a megfelelőt!\n(A függvénynek van zérushelye.  A függvénynek van maximuma.  Szigorúan monoton növekvő függvény.)`),
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'Készítsük el a táblázatot! Soronként egy függvény, oszloponként egy állítás.', show: fej(['', 'van zérushelye', 'van maximuma', 'szig. mon. nő'], T7) },
      { say: 'Az f egy pozitív meredekségű egyenes. Van zérushelye, a másfél. Szigorúan nő, ezért maximuma nincs, mert mindig van nagyobb értéke.', show: tabla(['f: 2x − 3', 'I', 'H', 'I'], T7) },
      { say: 'A g lefelé nyíló parabola, a csúcsa az origó. Zérushelye van, a 0. Maximuma is van: a 0-nál 0. De nem szigorúan monoton nő, mert a 0 után csökken.', show: tabla(['g: −x²', 'I', 'I', 'H'], T7) },
      { say: 'A h a 2 az x-ediken, 1-gyel feljebb tolva. Mindig nagyobb 1-nél, ezért nincs zérushelye. Szigorúan nő, így maximuma sincs.', show: tabla(['h: 2ˣ + 1', 'H', 'H', 'I'], T7) },
      { say: 'Ez 5 pont: kilenc jó válasz 5 pont, nyolc jó 4, hét jó 3, hat jó 2, öt jó 1 pont. Öt alatt nem jár pont. A feladat b) részét a 6.6-os videóban oldottuk meg.', show: [pontok('9 jó: 5,  8 jó: 4,  7 jó: 3,  6 jó: 2,  5 jó: 1 pont'), jegyzet('A tipikus hiba: „a 2ˣ + 1 zérushelye 0”. De h(0) = 2, nem 0!')] },
    ] },
    // 19
    { kicker: '8. feladat', title: 'Teljes négyzetes alak: érték és zérushelyek', steps: [
      KARTYA('Az utolsó, nyolcadik feladat 2023 májusából való, 9 pontért. f x egyenlő x plusz 3 a négyzeten mínusz 2,25. Mit rendel az 1-hez? Mik a zérushelyei? És hol van a szélsőértéke, mennyi az?', 8, 3,
        '2023. május · II. rész, 13. a)–c)', 9,
        `Adott a valós számok halmazán értelmezett f függvény: x ↦ ${N('(x + 3)')} − 2,25.\na) Mit rendel az f függvény az x = 1-hez?   (2 pont)\nb) Adja meg az f függvény zérushelyeit!   (4 pont)\nc) Húzza alá a megfelelő szót (maximuma vagy minimuma), és egészítse ki a mondatot:\n    „Az f függvénynek az x = …… helyen maximuma / minimuma van, melynek értéke …… .”   (3 pont)`),
      { say: 'Az a) részben behelyettesítünk: 1 plusz 3 az 4, a négyzete 16, mínusz 2,25, az 13,75.', show: [lev('f(1)', `${N('(1 + 3)')} − 2,25`), lev('', '16 − 2,25'), lev('', '13,75')] },
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: a zérushelyek', steps: [
      { say: 'A b) részben megoldjuk az f x egyenlő 0 egyenletet: x plusz 3 a négyzeten mínusz 2,25 egyenlő 0. Hozzáadok 2,25-ot: x plusz 3 a négyzeten egyenlő 2,25. A 2,25 az 1,5 négyzete, gyököt vonok, két előjellel.', show: [lev(`${N('(x + 3)')} − 2,25`, '0', '+ 2,25'), lev(N('(x + 3)'), '2,25', '√   (két előjel: ±),   √2,25 = 1,5')] },
      { say: 'Az első eset: x plusz 3 egyenlő 1,5. Kivonok 3-at: x egyenlő mínusz 1,5.', show: [lev('x + 3', '1,5', '− 3', { uj: true }), lev(XI(1), '−1,5')] },
      { say: 'A második eset: x plusz 3 egyenlő mínusz 1,5. Itt is kivonok 3-at: x egyenlő mínusz 4,5.', show: [lev('x + 3', '−1,5', '− 3', { uj: true }), lev(XI(2), '−4,5')] },
      { say: 'Ellenőrzés: mínusz 1,5 plusz 3 az 1,5, a négyzete 2,25, mínusz 2,25, az 0. Mínusz 4,5 plusz 3 az mínusz 1,5, a négyzete szintén 2,25.', show: ELL(`f(−1,5) = ${N('1,5')} − 2,25 = 0 ✓,   f(−4,5) = ${N('(−1,5)')} − 2,25 = 0 ✓`) },
      { say: 'A b) rész pontozása: az egyenlet felírása 1 pont, a rendezés vagy az abszolút értékes alak 1 pont, a két gyök 2 pont. A mínusz 1,5-ös ágat sokan elfelejtik!', show: pontok('a) 13,75: 2 pont;   b) egyenlet: 1 + átalakítás: 1 + két gyök: 2 pont') },
    ] },
    // 21
    { kicker: '8. feladat', title: '8. megoldás: a szélsőérték', steps: [
      { say: 'A c) részhez nézzük a grafikont! Felfelé nyíló parabola, mert a négyzet előtt pozitív szám áll. Ezért minimuma van.',
        show: [GR('g8', G8, 'az (x + 3)² − 2,25 parabola', 560), cs('g8', { mutat: ['f', 'z1', 'z2'] }), sor('blue', '•', 'a négyzet előtt + áll  ⟶  felfelé nyílik  ⟶  <b>minimuma</b> van')] },
      { say: 'A csúcs ott van, ahol a zárójel nulla: x plusz 3 egyenlő 0. Kivonok 3-at: x egyenlő mínusz 3. Az értéke: 0 a négyzeten, mínusz 2,25, vagyis mínusz 2,25.', show: [cs('g8', { mutat: ['cs', 'v'] }), lev('x + 3', '0', '− 3'), lev('x', '−3', 'a minimum helye'), lev('f(−3)', '−2,25', `${N('0')} − 2,25,   a minimum értéke`)] },
      { say: 'Figyeld meg: a csúcs pont a két zérushely között félúton van. Mínusz 4,5 és mínusz 1,5 átlaga mínusz 3. Ez jó ellenőrzés!', show: ELL('a csúcs a zérushelyek felezőpontja:  (−4,5 + (−1,5)) : 2 = −3 ✓') },
      { say: 'A kiegészített mondat: az f függvénynek az x egyenlő mínusz 3 helyen minimuma van, melynek értéke mínusz 2,25. Ez 3 pont: a minimum szó aláhúzása, a hely és az érték 1-1 pont.',
        show: [telj(valasz('a) <b>13,75</b>   b) <b>−1,5</b> és <b>−4,5</b>   c) x = <b>−3</b> helyen <b>minimuma</b> van, értéke <b>−2,25</b>')), pontok('c) minimuma: 1 + hely: 1 + érték: 1 pont')] },
      { say: 'A feladat d) részét, hogy igaz-e, hogy az értékkészlet a valós számok halmaza, az 1.3-as logikai videóban oldottuk meg. A válasz: hamis, mert a minimum mínusz 2,25.', show: jegyzet('d) rész: 1.3 videó.  Értékkészlet: [−2,25; +∞[, nem ℝ.') },
    ] },
    // 22
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Teljes négyzetes alaknál a szélsőérték helye ott van, ahol a zárójel nulla, az értéke a hozzáadott szám.', show: sor('blue', '1', `${N('(x − u)')} + v:   hely u,   érték v   (vigyázz az előjelre!)`) },
      { say: 'Zárt intervallumon mindkét végpontot számold ki: ott lehet a legnagyobb vagy a legkisebb érték.', show: sor('purple', '2', 'zárt intervallum: <b>mindkét végpont</b> értéke kell') },
      { say: 'Az értékkészlet az y tengelyen van, az értelmezési tartomány az x tengelyen. Ne keverd őket!', show: sor('green', '3', 'értékkészlet: y;   értelmezési tartomány: x') },
      { say: 'Igaz-hamis feladatnál a téves válasz is pontot vihet el. Rajzolj vázlatot, mielőtt döntesz!', show: sor('red', '4', 'igaz–hamis, betűjeles válasz: <b>vázlat</b>, aztán döntés') },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hét érettségi feladat, 31 pont, és egy gyakorló feladat! Jöjjön a házi kihívás: jellemezd a mínusz 2-szer x mínusz 1 a négyzeten, plusz 8 függvényt a mínusz 2-től 3-ig tartó zárt intervallumon!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Jellemezd a h: [−2; 3] → ℝ,  h(x) = −2${N('(x − 1)')} + 8 függvényt!\nAdd meg az értékkészletét, a zérushelyeit, a monotonitását, valamint a szélsőértékeinek helyét és értékét!` } },
      { say: 'Segítség: a csúcs az 1; 8 pont, és ne felejtsd el kiszámolni a két végpontban az értéket! Az egyik végpontban meglepetés vár.', show: jegyzet('Tipp: csúcs (1; 8);  számold ki h(−2)-t és h(3)-at is!') },
      { say: 'Ezzel a függvények jellemzése a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan a függvények jellemzése! 💪') },
    ] },
  ],
};
