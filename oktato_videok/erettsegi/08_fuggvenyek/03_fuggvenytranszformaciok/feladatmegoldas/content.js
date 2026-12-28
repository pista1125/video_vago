// Érettségi · 8. Függvények · 8.3 Függvénytranszformációk · FELADATMEGOLDÁS (középszint)
// Hét hivatalos (OH) érettségi feladat (18 pont; a feladatlap ábráit újrarajzolva, a pontozás a javítási-értékelési útmutatókból),
// két saját, érettségi szintű gyakorló feladat (pont nélkül) és a házi kihívás. A tananyagvideó példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 24.
// Grafikonok: ../../grafikon.js (G.koord) + ../abrak83.js (elmozdulás-nyíl, négy kis grafikon a választós feladatokhoz).
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const T = require('../abrak83');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const XI = (i) => `x<sub>${i}</sub>`;
const SZ = '#8a94ad';
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
// kártya + megállás egy lépésben (az ábra, ha van, a kártya alá kerül)
const KARTYA = (say, n, szint, forras, pont, html, abra) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), ...(abra ? [abra, SZUNET().show] : [telj({ ...SZUNET().show, eltunik: true })])] });
const K = (id, leiras, from, to, lo, hi, o) => {
  const h = Math.round(((hi - lo) * 680) / (to - from)) + 70, sz = o.sz || Math.min(680, Math.round((680 * 760) / h));
  return { ...A.abra(id, T.graf({ from, to, lo, hi, h, sz, ...o }), leiras), bal: true, w: sz };
};
const ered = (k, x, y, cimke, o) => ({ k, x, y, cimke, szin: SZ, latszik: true, ...o });

// ---- 1. feladat: 2022. május, I. rész 4. – a négy grafikon (A: x² + 2, B: x² − 2, C: (x − 2)², D: (x + 2)²) ----
const kis = (f) => ({ from: -4, to: 4, lo: -3, hi: 6, lepes: 1, gorbek: [{ k: 'g', f, szin: '#2a3354', w: 7, latszik: true }] });
const NEGY1 = (o) => T.negy([kis((x) => x * x + 2), kis((x) => x * x - 2), kis((x) => (x - 2) * (x - 2)), kis((x) => (x + 2) * (x + 2))], { jo: 2, rossz: [0, 1, 3], sz: 1240, ...o });
// ---- 2. feladat: 2026. október, I. rész 8. – A: |x − 1|, B: |x + 1|, C: x + 1, D: x − 1 ----
const kis2 = (f) => ({ from: -4, to: 4, lo: -4, hi: 4, lepes: 1, gorbek: [{ k: 'g', f, szin: '#2a3354', w: 7, latszik: true }] });
const NEGY2 = (o) => T.negy([kis2((x) => Math.abs(x - 1)), kis2((x) => Math.abs(x + 1)), kis2((x) => x + 1), kis2((x) => x - 1)], { jo: 0, rossz: [1, 2, 3], sz: 1240, ...o });

// ---- grafikonok a megoldásokhoz ----
const F3 = K('f3', 'az x mínusz 3 a négyzeten mínusz 1 parabola, csúcsa a 3; mínusz 1 pont', -2, 6, -2, 6, {
  gorbek: [{ k: 'f', f: (x) => x * x, szag: true, latszik: true, szin: SZ, nev: 'x²', nevX: -1.9 },
    { k: 'g', f: (x) => (x - 3) * (x - 3) - 1, szin: 'kek', nev: 'f', nevX: 5.5 }],
  vonalak: [{ k: 'v', x1: 3, y1: -1, x2: 3, y2: 0, szin: 'piros' }],
  pontok: [ered('o', 0, 0, ''), { k: 'c', x: 3, y: -1, szin: 'kek', cimke: '(3; −1)', fent: false }],
  nyilak: [{ k: 'n', x1: 0, y1: 0, x2: 3, y2: -1, szin: 'kek' }] });

const LABDA = K('labda', 'a labda magassága az idő függvényében: lefelé nyíló parabolaív, csúcsa a 2; 20 pont', 0, 5, 0, 25, {
  lepesY: 5, racs: false, xnev: 't', ynev: 'h', sz: 620, h: 560,
  gorbek: [{ k: 'g', f: (t) => -5 * (t - 2) * (t - 2) + 20, from: 0, to: 4, szin: 'kek', nev: 'h(t)', nevX: 3.2 }],
  vonalak: [{ k: 'v1', x1: 2, y1: 0, x2: 2, y2: 20, szin: 'piros' }, { k: 'v2', x1: 0, y1: 20, x2: 2, y2: 20, szin: 'piros' }],
  pontok: [{ k: 'c', x: 2, y: 20, szin: 'piros', cimke: '(2; 20)' }, { k: 'f', x: 4, y: 0, szin: 'zold', cimke: '4 s', fent: true }] });

const GY1 = K('gy1', 'a négyzetgyök x görbéje szaggatottan, és az 1-gyel lejjebb tolt görbe', -1, 7, -2, 3, {
  gorbek: [{ k: 'f', f: (x) => Math.sqrt(x), from: 0, szag: true, latszik: true, szin: SZ, nev: '√x', nevX: 5.6 },
    { k: 'g', f: (x) => Math.sqrt(x) - 1, from: 0, szin: 'kek', nev: '√x − 1', nevX: 5.4 }],
  pontok: [ered('o', 0, 0, ''), { k: 'p0', x: 0, y: -1, szin: 'kek', cimke: '(0; −1)', fent: false }, ered('q', 4, 2, '(4; 2)', { bal: true }), { k: 'q1', x: 4, y: 1, szin: 'kek', cimke: '(4; 1)', fent: false },
    { k: 'z', x: 1, y: 0, szin: 'zold', cimke: '(1; 0)', fent: false }],
  nyilak: [{ k: 'n0', x1: 0, y1: 0, x2: 0, y2: -1, szin: 'kek' }, { k: 'nq', x1: 4, y1: 2, x2: 4, y2: 1, szin: 'kek' }] });

const PAR1 = K('par1', 'az x mínusz 1 a négyzeten parabola íve a mínusz 1-től 2-ig, végpontjai a mínusz 1; 4 és a 2; 1 pont', -3, 4, -1, 6, {
  gorbek: [{ k: 'f', f: (x) => x * x, szag: true, latszik: true, szin: SZ, nev: 'x²', nevX: -2.35 },
    { k: 'g', f: (x) => (x - 1) * (x - 1), from: -1, to: 2, szin: 'kek', w: 7 }],
  sav: [{ k: 'sav', x1: -1, x2: 2 }],
  pontok: [ered('o', 0, 0, ''), { k: 'c', x: 1, y: 0, szin: 'kek', cimke: '(1; 0)', fent: false }, { k: 'e1', x: -1, y: 4, szin: 'kek', cimke: '(−1; 4)', bal: true }, { k: 'e2', x: 2, y: 1, szin: 'kek', cimke: '(2; 1)' }],
  nyilak: [{ k: 'n', x1: 0, y1: 0, x2: 1, y2: 0, szin: 'kek' }] });

const PAR2 = K('par2', 'az x mínusz 1 a négyzeten plusz 2 parabola íve a mínusz 1-től 4-ig, csúcsa az 1; 2 pont', -2, 5, -1, 12, {
  lepesY: 2, h: 700,
  gorbek: [{ k: 'f', f: (x) => x * x, szag: true, latszik: true, szin: SZ, nev: 'x²', nevX: -1.7 },
    { k: 'g', f: (x) => (x - 1) * (x - 1) + 2, from: -1, to: 4, szin: 'kek', w: 7 }],
  sav: [{ k: 'sav', x1: -1, x2: 4 }],
  pontok: [ered('o', 0, 0, ''), { k: 'c', x: 1, y: 2, szin: 'kek', cimke: '(1; 2)', fent: false }, { k: 'e1', x: -1, y: 6, szin: 'kek', cimke: '(−1; 6)', bal: true }, { k: 'e2', x: 4, y: 11, szin: 'kek', cimke: '(4; 11)', bal: true }],
  nyilak: [{ k: 'n', x1: 0, y1: 0, x2: 1, y2: 2, szin: 'kek' }] });

const MAX = K('max', 'a mínusz x plusz 1 a négyzeten plusz 5 függvény grafikonja a mínusz 3-tól 2-ig', -5, 4, -5, 6, {
  gorbek: [{ k: 'g', f: (x) => -(x + 1) * (x + 1) + 5, from: -3, to: 2, szin: '#2a3354', w: 7, latszik: true }],
  pontok: [{ k: 'e1', x: -3, y: 1, szin: '#2a3354', latszik: true }, { k: 'e2', x: 2, y: -4, szin: '#2a3354', latszik: true },
    { k: 'c', x: -1, y: 5, szin: 'piros', cimke: '(−1; 5)' }, { k: 'm', x: 2, y: -4, szin: 'zold', cimke: '(2; −4)', bal: true }],
  vonalak: [{ k: 'v5', x1: -5, y1: 5, x2: 4, y2: 5, szin: 'piros' }, { k: 'v4', x1: -5, y1: -4, x2: 4, y2: -4, szin: 'zold' }, { k: 'vh', x1: -1, y1: 0, x2: -1, y2: 5, szin: 'piros' }] });

const VLE = K('vle', 'egy fordított V alakú grafikon, töréspontja a mínusz 1; 3 pont, átmegy a 0; 1 ponton', -5, 3, -3, 4, {
  gorbek: [{ k: 'g', f: (x) => -2 * Math.abs(x + 1) + 3, szin: 'lila', w: 7, latszik: true }],
  vonalak: [{ k: 'l1', x1: -1, y1: 3, x2: 0, y2: 3, szin: 'zold' }, { k: 'l2', x1: 0, y1: 3, x2: 0, y2: 1, szin: 'zold' }],
  pontok: [{ k: 't', x: -1, y: 3, szin: 'kek', cimke: '(−1; 3)' }, { k: 'p', x: 0, y: 1, szin: 'zold', cimke: '(0; 1)' },
    { k: 'z1', x: -2.5, y: 0, szin: 'piros', cimke: '−2,5', bal: true, fent: false }, { k: 'z2', x: 0.5, y: 0, szin: 'piros', cimke: '0,5', fent: false }] });

const GY2 = K('gy2', 'a négyzetgyök x görbéje szaggatottan, és a 2-szer gyök alatt x plusz 3, mínusz 4 görbe', -4, 6, -5, 4, {
  gorbek: [{ k: 'f', f: (x) => Math.sqrt(x), from: 0, szag: true, latszik: true, szin: SZ, nev: '√x', nevX: 4.6 },
    { k: 'g', f: (x) => 2 * Math.sqrt(x + 3) - 4, from: -3, szin: 'kek', nev: 'h', nevX: 3 }],
  pontok: [ered('o', 0, 0, ''), { k: 'k', x: -3, y: -4, szin: 'kek', cimke: '(−3; −4)', fent: false }, { k: 'z', x: 1, y: 0, szin: 'zold', cimke: '(1; 0)', fent: false }],
  nyilak: [{ k: 'n', x1: 0, y1: 0, x2: -3, y2: -4, szin: 'kek' }] });

module.exports = {
  id: 'erettsegi_8_3_fuggvenytranszformaciok_feladatmegoldas',
  course: 'Érettségi · 8. Függvények',
  lesson: 'Függvénytranszformációk – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megismerted a függvénytranszformációkat. Most hét igazi érettségi feladaton és két gyakorló feladaton gyakorolunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Feldobsz egy labdát. A magassága méterben: h t egyenlő mínusz 5-ször t mínusz 2 a négyzeten, plusz 20, ahol t a másodpercek száma. Mikor van a legmagasabban, és milyen magasan? A harmadik feladat után megkapod a választ.',
      show: [{ t: 'emoji', e: '⚽', at: 0.1 }, { t: 'iras', text: 'h(t) = −5(t − 2)² + 20', at: 0.35 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Lesz grafikon kiválasztása, minimum és maximum, ábrázolás intervallumon, és a végén képlet a grafikonról.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Melyik a grafikon?', szo: 'kiválasztása' }, { html: 'Minimum, maximum', szo: 'minimum' },
        { html: 'Ábrázolás intervallumon', szo: 'ábrázolás' }, { html: 'Képlet a grafikonról', szo: 'képlet' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 8. Függvények · 8.3', title: 'Függvénytranszformációk – feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Melyik a grafikon?', steps: [
      KARTYA('Az első 2022 májusából való, 2 pontért. Válaszd ki az x mínusz 2 a négyzeten függvény grafikonját!', 1, 1, '2022. május · I. rész, 4. feladat', 2,
        `Válassza ki az alábbiak közül a valós számok halmazán értelmezett x ↦ ${N('(x − 2)')} függvény grafikonját!`,
        A.abra('n1', NEGY1(), 'négy parabola: A, B, C és D')),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: hol a csúcs?', steps: [
      { say: 'Mind a négy grafikon egy eltolt normálparabola. Elég a csúcsot megkeresni! A zárójel az x egyenlő 2-nél nulla, tehát a csúcs a 2; 0 pont: 2-vel jobbra.',
        show: [{ ...A.abra('m1', NEGY1({ ketsor: true, sz: 640 }), 'négy parabola: A, B, C és D'), bal: true, w: 640 }, sor('blue', '1', `${N('(x − 2)')}:   x − 2 = 0  ⟶  csúcs: (2; 0)`)] },
      { say: 'Az A-ban a csúcs a 0; 2: ez az x négyzet plusz 2. A B-ben a 0; mínusz 2: ez az x négyzet mínusz 2. A D-ben a mínusz 2; 0: ez az x plusz 2 a négyzeten.',
        show: [cs('m1', { mutat: ['x0+x1+x3'] }), sor('red', '2', `A: ${N('x')} + 2      B: ${N('x')} − 2      D: ${N('(x + 2)')}`)] },
      { say: 'Marad a C. Ellenőrzés: az x egyenlő 0-nál az érték 4, és a C grafikonja tényleg a 0; 4 ponton megy át.', show: [cs('m1', { mutat: ['jo'] }), ELL(`x = 0:   ${N('(0 − 2)')} = 4,   a C átmegy a (0; 4) ponton ✓`)] },
      { say: 'A helyes válasz a C. Ez 2 pont, és nem bontható: vagy jó, vagy nem.', show: [valasz('A megfelelő grafikon: <b>C</b>'), pontok('C: 2 pont (nem bontható)')] },
      { say: 'A tipikus hiba a D: aki a mínusz 2-t balra tolásnak érti. A belső változás fordítva hat!', show: jegyzet(`${N('(x − 2)')}: jobbra 2-vel. A D a ${N('(x + 2)')}!`) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Melyik az abszolútérték?', steps: [
      KARTYA('A második 2026 októberéből való, 2 pontért. Válaszd ki az abszolútérték x mínusz 1 függvény grafikonját!', 2, 1, '2026. október · I. rész, 8. feladat', 2,
        'Az alábbi ábrák közül válassza ki az x ↦ |x − 1| függvény grafikonját!',
        A.abra('n2', NEGY2(), 'négy grafikon: A, B, C és D')),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: V alak és töréspont', steps: [
      { say: 'Az abszolútérték-függvény grafikonja V alakú. A C és a D egyenes, azok kiesnek: az x plusz 1 és az x mínusz 1 grafikonja.',
        show: [{ ...A.abra('m2', NEGY2({ ketsor: true, sz: 640 }), 'négy grafikon: A, B, C és D'), bal: true, w: 640 }, cs('m2', { mutat: ['x2+x3'] }), sor('red', '1', 'C, D: egyenesek   (x + 1,   x − 1)')] },
      { say: 'A töréspont ott van, ahol az abszolútértéken belül nulla áll: x mínusz 1 egyenlő 0, vagyis x egyenlő 1. A töréspont az 1; 0.',
        show: sor('blue', '2', '|x − 1|:   x − 1 = 0  ⟶  töréspont: (1; 0)') },
      { say: 'A B töréspontja a mínusz 1-nél van: az az abszolútérték x plusz 1. A miénk az A.', show: [cs('m2', { mutat: ['x1', 'jo'] }), sor('blue', '3', 'B: |x + 1|,   töréspont (−1; 0)')] },
      { say: 'Ellenőrzés: x egyenlő 0-nál abszolútérték mínusz 1, az 1. Az A tényleg a 0; 1 ponton megy át.', show: ELL('|0 − 1| = 1:   az A átmegy a (0; 1) ponton ✓') },
      { say: 'A helyes válasz az A, 2 pont.', show: [valasz('A megfelelő ábra: <b>A</b>'), pontok('A: 2 pont (nem bontható)')] },
    ] },
    // 6
    { kicker: '3. feladat', title: 'A minimum helye és értéke', steps: [
      KARTYA('A harmadik 2021 októberéből való, 2 pontért. Add meg az f x egyenlő x mínusz 3 a négyzeten mínusz 1 függvény minimumának helyét és értékét!', 3, 1, '2021. október · I. rész, 5. feladat', 2,
        `Adott a valós számok halmazán értelmezett f(x) = ${N('(x − 3)')} − 1 függvény.\nAdja meg az f minimumának helyét és értékét!`),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Ez csúcspontos alak. A zárójel a 3-nál nulla: jobbra 3. Kívül mínusz 1: lefelé 1. A csúcs a 3; mínusz 1.',
        show: [F3, cs('f3', { mutat: ['g', 'n+c'] }), sor('blue', '1', 'csúcs: (0; 0) ⟶ (3; −1)')] },
      { say: 'Az x négyzet együtthatója pozitív, a parabola felfelé nyílik, ezért a csúcs a minimum. A minimum helye az x-koordináta, a 3, az értéke az y-koordináta, a mínusz 1.',
        show: [cs('f3', { mutat: ['v'] }), sor('purple', '2', 'hely = x-koordináta: 3      érték = y-koordináta: −1')] },
      { say: 'Ellenőrzés: f 3 egyenlő 0 mínusz 1, az mínusz 1. Máshol a négyzet pozitív, ott nagyobb az érték.', show: ELL(`f(3) = ${N('0')} − 1 = −1,   x ≠ 3-nál ${N('(x − 3)')} &gt; 0 ✓`) },
      { say: 'A minimum helye 3, az értéke mínusz 1. Mindkettő 1-1 pont.', show: [valasz('minimum helye: <b>3</b>,   értéke: <b>−1</b>'), pontok('hely: 1 pont + érték: 1 pont')] },
      { say: 'Két tipikus hiba: a helynek mínusz 3-at írnak, vagy felcserélik a helyet és az értéket. A hely mindig x, az érték mindig y!', show: jegyzet('A hely: x (a 3, nem −3).   Az érték: y (a −1).') },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a labda', steps: [
      { say: 'És itt a videó eleji kérdés! A labda magassága: mínusz 5-ször t mínusz 2 a négyzeten, plusz 20. Mikor van a legmagasabban?',
        show: [LABDA, sor('indigo', '❓', `h(t) = −5${N('(t − 2)')} + 20`)] },
      { say: 'Ez is csúcspontos alak! A zárójel a 2-nél nulla, kívül plusz 20 áll. A csúcs a 2; 20 pont. Mivel a szorzó mínusz 5, a parabola lefelé nyílik: a csúcs a maximum.',
        show: [cs('labda', { mutat: ['g', 'c', 'v1+v2'] }), sor('blue', '•', 'csúcs: (2; 20),   a = −5 &lt; 0  ⟶  maximum')] },
      { say: 'Tehát 2 másodperc múlva van a legmagasabban, 20 méteren.', show: valasz('t = <b>2 s</b>-nál,   <b>20 m</b> magasan') },
      { say: 'Bónusz: mikor ér földet? Amikor a magasság 0. Mínusz 5-ször t mínusz 2 a négyzeten, plusz 20 egyenlő 0. Kivonok 20-at, és osztok mínusz 5-tel: t mínusz 2 a négyzeten egyenlő 4.', show: [lev(`−5${N('(t − 2)')} + 20`, '0', '− 20'), lev(`−5${N('(t − 2)')}`, '−20', ': (−5)'), lev(N('(t − 2)'), '4', '√   (két előjel: ±)')] },
      { say: 'Gyököt vonok: t mínusz 2 egyenlő 2 vagy mínusz 2. Hozzáadok 2-t: t egyenlő 4 vagy 0. A 0 az indulás, tehát a labda 4 másodperc múlva ér földet.', show: [lev('t − 2', '±2', '+ 2'), lev('t', '2 ± 2', '4 vagy 0  (0: az indulás)'), cs('labda', { mutat: ['f'] })] },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Ábrázolás: eltolt gyökfüggvény', steps: [
      KARTYA('A negyedik 2023 májusából való, 2 pontért. Ábrázold a nemnegatív valós számokon értelmezett gyök x mínusz 1 függvényt!', 4, 2, '2023. május · I. rész, 4. feladat', 2,
        'Ábrázolja a nemnegatív valós számok halmazán értelmezett x ↦ √x − 1 függvényt!'),
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Az alapfüggvény a gyök x. A mínusz 1 a gyökjelen kívül áll: külső művelet, tehát 1-gyel lefelé tolunk.',
        show: [GY1, sor('blue', '1', '√x − 1:   külső −1  ⟶  lefelé 1-gyel')] },
      { say: 'A kezdőpont a 0; 0 helyett a 0; mínusz 1 lesz. A 4; 2 pontból 4; 1.', show: [cs('gy1', { mutat: ['g', 'n0+p0', 'nq+q1'] }), sor('blue', '2', '(0; 0) ⟶ (0; −1),      (4; 2) ⟶ (4; 1)')] },
      { say: 'Ellenőrzés: gyök 4 mínusz 1, az 1. És az x tengelyt az 1-nél metszi, mert gyök 1 mínusz 1 az 0.', show: [cs('gy1', { mutat: ['z'] }), ELL('√4 − 1 = 1 ✓      √1 − 1 = 0 ✓')] },
      { say: 'A pontozás: 1 pont, ha a gyök x grafikonjából indulsz ki, és 1 pont, ha 1-gyel lefelé tolod.', show: pontok('√x grafikonja: 1 pont + eltolás 1-gyel lefelé: 1 pont') },
      { say: 'A tipikus hiba: jobbra tolják, mintha gyök alatt x mínusz 1 lenne. Itt a mínusz 1 kívül van!', show: jegyzet('√x − 1: lefelé 1-gyel.   √(x − 1): jobbra 1-gyel.') },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Ábrázolás intervallumon', steps: [
      KARTYA('Az ötödik 2020 májusából való, 3 pontért. Ábrázold a mínusz 1-től 2-ig terjedő intervallumon értelmezett x mínusz 1 a négyzeten függvényt!', 5, 2, '2020. május · I. rész, 6. feladat', 3,
        `Ábrázolja a [−1; 2] intervallumon értelmezett x ↦ ${N('(x − 1)')} függvényt!`),
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Az alapfüggvény az x négyzet. A zárójel az 1-nél nulla: 1-gyel jobbra tolunk. A csúcs, vagyis a tengelypont, az 1; 0.',
        show: [PAR1, cs('par1', { mutat: ['n+c'] }), sor('blue', '1', `${N('(x − 1)')}:   jobbra 1-gyel,   tengelypont: (1; 0)`)] },
      { say: 'Az értelmezési tartomány csak a mínusz 1-től 2-ig tart. Ezt a sávot jelölöm.', show: [cs('par1', { mutat: ['sav'] }), sor('purple', '2', 'csak a [−1; 2] intervallumon!')] },
      { say: 'Kiszámolom a végpontokat: a mínusz 1-nél mínusz 2 a négyzeten, az 4. A 2-nél 1 a négyzeten, az 1.', show: [cs('par1', { mutat: ['e1+e2'] }), sor('green', '3', `${N('(−1 − 1)')} = 4,      ${N('(2 − 1)')} = 1`)] },
      { say: 'Most rajzolom meg a parabolaívet a mínusz 1; 4 ponttól a 2; 1 pontig. A végpontok teli karikák, mert a zárt intervallum része.', show: cs('par1', { mutat: ['g'] }) },
      { say: 'A pontozás: 1 pont a normálparabola-ívért, 1 a tengelypontért, 1 azért, ha a megfelelő intervallumon ábrázolod.', show: pontok('normálparabola íve: 1 + tengelypont (1; 0): 1 + jó intervallum: 1 = 3 pont') },
      { say: 'A tipikus hiba: az egész parabolát megrajzolják. Az intervallumon kívüli rész hibás, és elviszi a harmadik pontot!', show: jegyzet('Ne rajzolj túl az intervallumon!') },
    ] },
    // 13
    { kicker: '6. feladat', title: 'Még egy intervallum', steps: [
      KARTYA('A hatodik 2025 májusából való, egy második részes feladat c) része, 4 pontért. Ábrázold a j x egyenlő x mínusz 1 a négyzeten plusz 2 függvényt a mínusz 1-től 4-ig terjedő intervallumon!', 6, 2, '2025. május · II. rész, 15. c)', 4,
        `Adott a valós számok halmazán értelmezett j: x ↦ ${N('(x − 1)')} + 2 függvény.\nc) Ábrázolja a j függvényt a [−1; 4] intervallumon!`),
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'A zárójel az 1-nél nulla: jobbra 1. Kívül plusz 2: felfelé 2. A csúcs az 1; 2, és ez a minimum.',
        show: [PAR2, cs('par2', { mutat: ['n+c', 'sav'] }), sor('blue', '1', 'csúcs: (0; 0) ⟶ (1; 2),   minimum')] },
      { say: 'A végpontok: j mínusz 1 egyenlő 4 plusz 2, az 6. j 4 egyenlő 9 plusz 2, az 11. Ehhez magasra kell nyúlnia a tengelynek!',
        show: [cs('par2', { mutat: ['e1+e2'] }), sor('green', '2', `j(−1) = ${N('(−2)')} + 2 = 6,      j(4) = ${N('3')} + 2 = 11`)] },
      { say: 'Megrajzolom az ívet a mínusz 1; 6 ponttól a csúcson át a 4; 11 pontig.', show: [cs('par2', { mutat: ['g'] }), ELL('j(1) = 0 + 2 = 2 = minimum ✓')] },
      { say: 'Itt 4 pont jár: a normálparabola, a jó intervallum, a minimum helye, az 1, és az értéke, a 2. Mindegyik 1-1 pont.', show: pontok('normálparabola: 1 + [−1; 4]: 1 + min. helye 1: 1 + min. értéke 2: 1 = 4 pont') },
      { say: 'Ha kérdeznék az értékkészletet, az a 2-től 11-ig tartana: a legkisebb érték a csúcsban, a legnagyobb a távolabbi végpontban.', show: jegyzet('Értékkészlet itt: [2; 11]   (a csúcs és a távolabbi végpont)') },
    ] },
    // 15
    { kicker: '7. feladat', title: 'Értékkészlet a grafikonról', steps: [
      KARTYA('A hetedik 2022 októberéből való, 3 pontért. Az ábrán a mínusz 3-tól 2-ig értelmezett mínusz x plusz 1 a négyzeten plusz 5 függvény grafikonja látható. Add meg az értékkészletét és a maximumának helyét!', 7, 2, '2022. október · I. rész, 5. feladat', 3,
        `Az alábbi ábrán a [−3; 2] zárt intervallumon értelmezett x ↦ −${N('(x + 1)')} + 5 függvény grafikonja látható. Adja meg a függvény értékkészletét és maximumának helyét!`, MAX),
    ] },
    // 16
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'A zárójel a mínusz 1-nél nulla, kívül plusz 5. A mínusz előjel miatt lefelé nyílik: a csúcs, a mínusz 1; 5, a maximum.',
        show: [MAX, cs('max', { mutat: ['c', 'vh'] }), sor('blue', '1', 'csúcs: (−1; 5)   ⟶   maximum helye: −1,   értéke: 5')] },
      { say: 'A legkisebb értéket a csúcstól távolabbi végpontban veszi fel. A mínusz 3-nál 1, a 2-nél mínusz 4. Tehát a minimum mínusz 4.',
        show: [cs('max', { mutat: ['m'] }), sor('green', '2', `f(−3) = −${N('(−2)')} + 5 = 1,      f(2) = −${N('3')} + 5 = −4`)] },
      { say: 'Az értékkészlet a mínusz 4-től 5-ig tart, mindkét végpontjával együtt.', show: [cs('max', { mutat: ['v5+v4'] }), valasz('értékkészlet: <b>[−4; 5]</b>,   maximum helye: <b>−1</b>')] },
      { say: 'Az értékkészlet 2 pont, a maximum helye 1. A mínusz 4 kisebb vagy egyenlő y kisebb vagy egyenlő 5 alak is elfogadható.', show: pontok('értékkészlet [−4; 5]: 2 pont + maximum helye −1: 1 pont') },
      { say: 'Két tipikus hiba: az értékkészletnek csak az 1-től 5-ig tartó részt adják meg, mert a bal végpontot nézik. Vagy a maximum helyének az 5-öt írják, ami az értéke.',
        show: jegyzet('Ne [1; 5]: a legkisebb érték a 2-nél van (−4).   A hely: −1, nem 5!') },
    ] },
    // 17
    { kicker: '8. feladat', title: 'Képlet a grafikonról', steps: [
      KARTYA('A nyolcadik egy gyakorló feladat. Az ábrán a g x egyenlő a-szor abszolútérték x mínusz u, plusz v függvény grafikonja látható. Add meg a hozzárendelési szabályt, és számold ki a zérushelyeket!', 8, 2, GY, null,
        'Az ábrán a g(x) = a · |x − u| + v függvény grafikonja látható (a, u, v valós számok).\nAdd meg g hozzárendelési szabályát, és számítsd ki g zérushelyeit!', VLE),
    ] },
    // 18
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'A töréspont a mínusz 1; 3. Ebből u egyenlő mínusz 1, v egyenlő 3: g x egyenlő a-szor abszolútérték x plusz 1, plusz 3.',
        show: [VLE, cs('vle', { mutat: ['t'] }), sor('blue', '•', 'töréspont (−1; 3)   ⟶   g(x) = a|x + 1| + 3')] },
      { say: 'A grafikon átmegy a 0; 1 rácsponton. Behelyettesítek: a-szor abszolútérték 0 plusz 1, plusz 3, egyenlő 1. Az abszolútérték 1, tehát a plusz 3 egyenlő 1.', show: [cs('vle', { mutat: ['p', 'l1', 'l2'] }), lev('a·|0 + 1| + 3', '1', '(0; 1) pont'), lev('a + 3', '1', '− 3')] },
      { say: 'Kivonok 3-at: a egyenlő mínusz 2. Negatív, ezért fordított a V.', show: lev('a', '−2', 'fordított V') },
      { say: 'A szabály: g x egyenlő mínusz 2-szer abszolútérték x plusz 1, plusz 3.', show: valasz('g(x) = −2|x + 1| + 3') },
    ] },
    // 19
    { kicker: '8. feladat', title: '8. megoldás: a zérushelyek', steps: [
      { say: 'A zérushelyeknél g x egyenlő 0. Mínusz 2-szer abszolútérték x plusz 1, plusz 3 egyenlő 0. Kivonok 3-at, és osztok mínusz 2-vel: abszolútérték x plusz 1 egyenlő 1,5.', show: [VLE, cs('vle', { mutat: ['t', 'p'] }), lev('−2|x + 1| + 3', '0', '− 3'), lev('−2|x + 1|', '−3', ': (−2)'), lev('|x + 1|', '1,5', 'két eset')] },
      { say: 'Két eset van. Ha x plusz 1 egyenlő 1,5, kivonok 1-et: x egyenlő 0,5.', show: [lev('x + 1', '1,5', '− 1', { uj: true }), lev(XI(1), '0,5')] },
      { say: 'Ha x plusz 1 egyenlő mínusz 1,5, megint kivonok 1-et: x egyenlő mínusz 2,5.', show: [lev('x + 1', '−1,5', '− 1', { uj: true }), lev(XI(2), '−2,5'), cs('vle', { mutat: ['z1+z2'] })] },
      { say: 'Ellenőrzés: g 0,5 egyenlő mínusz 2-szer 1,5, plusz 3, az 0. g mínusz 2,5 ugyanígy 0.', show: ELL('g(0,5) = 0 ✓      g(−2,5) = 0 ✓') },
      { say: 'A tipikus hiba: a töréspontból u egyenlő 1-et olvasnak le. Pedig a mínusz 1-hez az x plusz 1 tartozik.', show: jegyzet('Töréspont x = −1  ⟶  |x + 1|, nem |x − 1|!') },
    ] },
    // 20
    { kicker: '9. feladat', title: 'Transzformációk sorban', steps: [
      KARTYA('A kilencedik is gyakorló feladat. Milyen transzformációkkal kapjuk a gyök x grafikonjából a h x egyenlő 2-szer gyök alatt x plusz 3, mínusz 4 grafikonját? Add meg az értelmezési tartományát, az értékkészletét és a zérushelyét!', 9, 3, GY, null,
        'Adott a h(x) = 2√(x + 3) − 4 függvény.\na) Milyen transzformációkkal kapjuk a grafikonját az x ↦ √x grafikonjából?\nb) Add meg h értelmezési tartományát és értékkészletét!      c) Számítsd ki h zérushelyét!'),
    ] },
    // 21
    { kicker: '9. feladat', title: '9. megoldás', steps: [
      { say: 'Az a) rész: a gyök alatt x plusz 3 a mínusz 3-nál nulla: 3-mal balra. A 2-es szorzó kívül van: függőleges nyújtás 2-szeresére. Végül a mínusz 4: 4-gyel lefelé.',
        show: [GY2, sor('blue', 'a', 'balra 3   ⟶   nyújtás 2-szeresére   ⟶   lefelé 4')] },
      { say: 'A kezdőpont: a 0; 0 a mínusz 3; mínusz 4 pontba kerül.', show: [cs('gy2', { mutat: ['g', 'n+k'] }), sor('blue', '', 'kezdőpont: (0; 0) ⟶ (−3; −4)')] },
      { say: 'A b) rész: a gyök alatt nem állhat negatív szám, ezért x legalább mínusz 3. Az értékkészlet a kezdőpont y-jától, a mínusz 4-től végtelenig tart.',
        show: sor('purple', 'b', 'értelmezési tartomány: [−3; ∞[<br>értékkészlet: [−4; ∞[') },
    ] },
    // 22
    { kicker: '9. feladat', title: '9. megoldás: a zérushely', steps: [
      { say: 'A c) rész a zérushely: 2-szer gyök alatt x plusz 3, mínusz 4 egyenlő 0. Hozzáadok 4-et, és osztok 2-vel: gyök alatt x plusz 3 egyenlő 2.', show: [GY2, cs('gy2', { mutat: ['g'] }), lev('2√(x + 3) − 4', '0', '+ 4'), lev('2√(x + 3)', '4', ': 2'), lev('√(x + 3)', '2', 'négyzetre emelés')] },
      { say: 'Négyzetre emelek: x plusz 3 egyenlő 4. Kivonok 3-at: x egyenlő 1.', show: [lev('x + 3', '4', '− 3'), lev('x', '1'), cs('gy2', { mutat: ['z'] })] },
      { say: 'Ellenőrzés: h 1 egyenlő 2-szer gyök 4, mínusz 4, az 2-szer 2 mínusz 4, az 0.', show: ELL('h(1) = 2 · √4 − 4 = 0 ✓') },
      { say: 'Figyelj a külső sorrendre: előbb nyújtunk, aztán tolunk lefelé. Fordított sorrendben a mínusz 4-et is megdupláznánk, és mínusz 8 lenne belőle.', show: jegyzet('Előbb nyújtás, aztán eltolás!<br>2(√(x + 3) − 4) = 2√(x + 3) − 8') },
    ] },
    // 23
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Választós feladatnál keresd meg a csúcsot vagy a töréspontot: mitől lesz nulla a zárójel?', show: sor('blue', '1', 'választós feladat: csúcs / töréspont   ⟶   „mitől nulla a zárójel?”') },
      { say: 'A szélsőérték helye az x-koordináta, az értéke az y-koordináta.', show: sor('purple', '2', 'szélsőérték: <b>hely = x</b>,   <b>érték = y</b>') },
      { say: 'Intervallumon: számold ki a végpontokat, és ne rajzolj túl. Az értékkészlethez a csúcsot és a távolabbi végpontot nézd!', show: sor('green', '3', 'intervallumon: végpontok kiszámítása, értékkészlet: csúcs + végpontok') },
      { say: 'Grafikonról képlet: eltolás a névjegypontból, az a egy további rácspontból, a végén ellenőrzés.', show: sor('indigo', '4', 'grafikon ⟶ képlet: (u; v) a névjegypontból, a egy rácspontból, ellenőrzés') },
    ] },
    // 24
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hét érettségi feladat, 18 pont, és két gyakorló feladat! Jöjjön a házi kihívás: írd fel az x négyzet plusz 4x plusz 1 függvényt csúcspontos alakban, add meg a csúcsát és az értékkészletét, és ábrázold a mínusz 4-től 0-ig!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `f(x) = ${N('x')} + 4x + 1\nÍrd fel csúcspontos alakban, add meg a csúcspontját és az értékkészletét, és ábrázold a [−4; 0] intervallumon!` } },
      { say: 'Segítség: az x négyzet plusz 4x az x plusz 2 a négyzetéből jön, csak abban van még egy plusz 4. A végpontokban ugyanaz az érték jön ki. Vajon miért?', show: jegyzet(`Tipp: ${N('x')} + 4x = ${N('(x + 2)')} − 4`) },
      { say: 'Ezzel a függvénytranszformációk a zsebedben vannak. Szia!', show: eredmeny('Megvannak a függvénytranszformációk! 💪') },
    ] },
  ],
};
