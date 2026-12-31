// Érettségi · 8. Függvények · 8.3 Függvénytranszformációk · EMELT SZINTŰ FELADATMEGOLDÁS
// Egy hivatalos (OH) emelt szintű feladat (2025. május, 6. c), 4 pont; a pontozás a javítási-értékelési útmutató első megoldásából),
// hat saját, emelt szintű gyakorló feladat (pont nélkül) és a házi kihívás. Az emelt tananyag és a középszintű videók példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23.
// Grafikonok: ../../grafikon.js (G.koord) + ../abrak83.js (elmozdulás-nyíl).
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, cs, SZUNET, lev, indok, ALAPOK, tort } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const T = require('../abrak83');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const XI = (i) => `x<sub>${i}</sub>`;
const rel = (bal, jel, jobb, muv, o) => lev(bal, jobb, muv, { jel, ...o });   // levezetéssor más relációval: ≥, ≤, &lt;, &gt;, ≠
const H = (a, k) => `${a}<sup>${k}</sup>`;
const SZ = '#8a94ad';
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const KARTYA = (say, n, szint, forras, pont, html, abra) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: abra ? [abra, feladat(n, szint, forras, pont, html), SZUNET().show] : [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
const K = (id, leiras, from, to, lo, hi, o) => {
  const h = o.h || Math.round(((hi - lo) * 680) / (to - from)) + 70, sz = o.sz || Math.min(680, Math.round((680 * 760) / h));
  return { ...A.abra(id, T.graf({ from, to, lo, hi, ...o, h, sz }), leiras), bal: true, w: sz };
};
const ered = (k, x, y, cimke, o) => ({ k, x, y, cimke, szin: SZ, latszik: true, ...o });
const r = Math.sqrt;

// ---- grafikonok ----
const SORR = K('sorr', 'az x négyzet parabola szaggatottan, és a mínusz x mínusz 2 a négyzeten plusz 3, illetve mínusz 3 parabola', -3, 5, -6, 5, {
  gorbek: [{ k: 'f', f: (x) => x * x, szag: true, latszik: true, szin: SZ, nev: 'x²', nevX: -2.25 },
    { k: 'g', f: (x) => -(x - 2) * (x - 2) + 3, szin: 'kek', nev: 'a), b)', nevX: 3.6 },
    { k: 'h', f: (x) => -(x - 2) * (x - 2) - 3, szin: 'piros', nev: 'c)', nevX: 3.3 }],
  pontok: [ered('o', 0, 0, ''), { k: 'c1', x: 2, y: 3, szin: 'kek', cimke: '(2; 3)' }, { k: 'c2', x: 2, y: -3, szin: 'piros', cimke: '(2; −3)', fent: false }],
  nyilak: [{ k: 'n1', x1: 0, y1: 0, x2: 2, y2: 3, szin: 'kek' }, { k: 'n2', x1: 0, y1: 0, x2: 2, y2: -3, szin: 'piros' }] });

const g4 = (x) => -2 * r(4 - 2 * x) + 3;
const LANC = K('lanc', 'a négyzetgyök x görbéje szaggatottan, és a mínusz 2-szer gyök alatt 4 mínusz 2x, plusz 3 görbe, amely a 2; 3 pontban végződik', -6, 4, -6, 4, {
  gorbek: [{ k: 'f', f: r, from: 0, szag: true, latszik: true, szin: SZ, nev: '√x', nevX: 3 },
    { k: 'g', f: g4, to: 2, szin: 'kek', nev: 'g', nevX: -5.4 }],
  pontok: [ered('o', 0, 0, ''), { k: 'k', x: 2, y: 3, szin: 'kek', cimke: '(2; 3)' }, { k: 'z', x: 0.875, y: 0, szin: 'zold', cimke: '0,875', bal: true }],
  nyilak: [{ k: 'n', x1: 0, y1: 0, x2: 2, y2: 3, szin: 'kek' }] });

const EXP = K('exp', 'egy exponenciális görbe, vízszintes aszimptotája az y = −2 egyenes, átmegy a −1; −1, a 0; 0 és az 1; 2 ponton', -5, 3, -3, 7, {
  gorbek: [{ k: 'g', f: (x) => Math.pow(2, x + 1) - 2, szin: 'lila', w: 7, latszik: true, nev: 'g', nevX: 1.75 }],
  vonalak: [{ k: 'asz', x1: -5, y1: -2, x2: 3, y2: -2, szin: 'piros', latszik: true }],
  pontok: [{ k: 'p1', x: -1, y: -1, szin: 'zold', cimke: '(−1; −1)', bal: true }, { k: 'p2', x: 0, y: 0, szin: 'zold' }, { k: 'p3', x: 1, y: 2, szin: 'zold' },
    { k: 'p6', x: 2, y: 6, szin: 'kek', cimke: '(2; 6)', bal: true }] });

const f6 = (x) => x * x - 2 * x - 8;
const ABS = K('abs', 'az x négyzet mínusz 2x mínusz 8 parabola szaggatottan, az abszolútértéke, és az y = 9 és y = 5 egyenesek', -4, 6, -10, 10, {
  lepesY: 2, h: 820,
  gorbek: [{ k: 'f', f: f6, szag: true, latszik: true, szin: SZ, nev: 'f', nevX: 4.4 },
    { k: 'g', f: (x) => Math.abs(f6(x)), szin: 'kek', w: 7, nev: '|f|', nevX: -3.4 }],
  vonalak: [{ k: 'k9', x1: -4, y1: 9, x2: 6, y2: 9, szin: 'lila' }, { k: 'k5', x1: -4, y1: 5, x2: 6, y2: 5, szin: 'zold' }],
  pontok: [ered('c0', 1, -9, '(1; −9)', { fent: false }), { k: 'c1', x: 1, y: 9, szin: 'kek', cimke: '(1; 9)', fent: false },
    { k: 't1', x: -2, y: 0, szin: 'piros' }, { k: 't2', x: 4, y: 0, szin: 'piros' },
    { k: 'd0', x: 1 - r(18), y: 9, szin: 'lila' }, { k: 'd1', x: 1 + r(18), y: 9, szin: 'lila' },
    ...[1 - r(14), -1, 3, 1 + r(14)].map((x, i) => ({ k: 'e' + i, x, y: 5, szin: 'zold' }))],
  nyilak: [{ k: 'n', x1: 1, y1: -9, x2: 1, y2: 9, szin: 'kek' }] });

const f7 = (x) => x * x - 6 * x + 8;
const FABS = K('fabs', 'az x négyzet mínusz 6x plusz 8 parabola szaggatottan, és a h(x) = x² − 6|x| + 8 páros függvény grafikonja', -7, 7, -2, 10, {
  gorbek: [{ k: 'f', f: f7, szag: true, latszik: true, szin: SZ, nev: 'f', nevX: -0.85 },
    { k: 'j', f: f7, from: 0, szin: 'kek', w: 7 },
    { k: 'b', f: (x) => f7(-x), to: 0, szin: 'kek', w: 7, nev: 'h', nevX: -6.6 }],
  vonalak: [{ k: 'k8', x1: -7, y1: 8, x2: 7, y2: 8, szin: 'zold' }],
  pontok: [{ k: 'm1', x: 3, y: -1, szin: 'kek', cimke: '(3; −1)', fent: false }, { k: 'm2', x: -3, y: -1, szin: 'kek', cimke: '(−3; −1)', fent: false, bal: true },
    ...[-4, -2, 2, 4].map((x, i) => ({ k: 'z' + i, x, y: 0, szin: 'piros' })),
    ...[-6, 0, 6].map((x, i) => ({ k: 'q' + i, x, y: 8, szin: 'zold' }))],
  nyilak: [{ k: 'n', x1: 3, y1: -1, x2: -3, y2: -1, szin: 'kek' }] });

module.exports = {
  id: 'erettsegi_8_3_emelt_fuggvenytranszformaciok_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 8. Függvények',
  lesson: 'Függvénytranszformációk – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megnézted a függvénytranszformációk emelt szintű eszközeit. Most egy igazi érettségi feladaton és hat gyakorló feladaton gyakorolunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy grafikont előbb feltolok 3-mal, aztán tükrözöm az x tengelyre. Vagy előbb tükrözöm, aztán tolom fel 3-mal. Ugyanazt kapom? A harmadik feladatnál megkapod a választ.',
      show: [{ t: 'iras', text: 'fel 3, aztán tükrözés', at: 0.25 }, { t: 'iras', text: 'tükrözés, aztán fel 3', at: 0.5 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Lesz pontok képe, paraméter keresése, a sorrend, értelmezési tartomány és értékkészlet, képlet a grafikonról, és két abszolútértékes függvény.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Pontok képe', szo: 'pontok' }, { html: 'A sorrend', szo: 'sorrend' },
        { html: 'Képlet a grafikonról', szo: 'képlet' }, { html: '|f(x)| és f(|x|)', szo: 'abszolútértékes' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 8.3', title: 'Függvénytranszformációk – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Hová kerül a pont?', steps: [
      KARTYA('Az első egy bemelegítő gyakorló feladat. A 4; mínusz 3 pont rajta van az f grafikonján. Melyik pont van biztosan rajta a négy transzformált függvény grafikonján?', 1, 1, GY, null,
        'A (4; −3) pont rajta van az f függvény grafikonján. Adj meg egy-egy pontot, amely biztosan rajta van az alábbi függvények grafikonján!\na)  −f(x) + 1          b)  f(x + 2)          c)  f(0,5x)          d)  f(−x)'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Az a) rész külső művelet: az x marad 4, az y-t ellentettjére váltjuk és hozzáadunk 1-et. Mínusz, mínusz 3, plusz 1, az 4.', show: sor('blue', 'a', '−f(x) + 1:   (4; −3) ⟶ (4;  3 + 1) = <b>(4; 4)</b>') },
      { say: 'A b) rész belső: az x plusz 2-nek kell 4-nek lennie. Kivonok 2-t: x egyenlő 2. Az y marad mínusz 3. Balra tolódott 2-vel.', show: [lev('x + 2', '4', '− 2          b)  f(x + 2)', { tone: 'purple' }), lev('x', '2', 'a pont:  (2; −3)', { tone: 'purple' })] },
      { say: 'A c) részben a 0,5x-nek kell 4-nek lennie. Szorzok 2-vel: x egyenlő 8. A vízszintes nyújtás 2-szeresére vitte.', show: [lev('0,5x', '4', '· 2          c)  f(0,5x)', { uj: true, tone: 'purple' }), lev('x', '8', 'a pont:  (8; −3)', { tone: 'purple' })] },
      { say: 'A d) részben a mínusz x-nek kell 4-nek lennie. Szorzok mínusz 1-gyel: x egyenlő mínusz 4. Tükrözés az y tengelyre.', show: [lev('−x', '4', '· (−1)          d)  f(−x)', { uj: true, tone: 'purple' }), lev('x', '−4', 'a pont:  (−4; −3)', { tone: 'purple' })] },
      { say: 'A belső műveleteknél mindig ezt kérdezd: milyen x-re kapja meg az f a 4-et? Ha a c) részben 2-t írtál, a belső szorzást egyenesen alkalmaztad, pedig fordítva hat.', show: jegyzet('Belül: milyen x-re lesz a zárójelben 4?   f(0,5x): x = 8, nem 2!') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Paraméterek a minimumból', steps: [
      KARTYA('A második 2025 májusából való, egy emelt szintű feladat c) része, 4 pontért. Határozd meg az x négyzet plusz bx plusz c függvény b és c paraméterét, ha a minimumhelye 2, a minimuma mínusz 1!', 2, 2, '2025. május · 6. c)', 4,
        `Határozza meg az ℝ → ℝ, x ↦ ${N('x')} + bx + c függvény b és c paramétereinek értékét, ha tudjuk, hogy a függvénynek x = 2-ben minimumhelye van, és a minimum értéke −1.`),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'A függvény grafikonja egy normálparabola. A minimumhely és a minimumérték éppen a csúcs: a tengelypont a 2; mínusz 1.', show: sor('blue', '•', 'tengelypont: (2; −1)') },
      { say: 'Csúcspontos alakban: x mínusz 2 a négyzeten, mínusz 1. Az x négyzet együtthatója 1, ez adott.', show: lev('f(x)', `${N('(x − 2)')} − 1`, 'négyzetre emelés') },
      { say: 'Kibontjuk: x négyzet mínusz 4x plusz 4, mínusz 1. Összevonva x négyzet mínusz 4x plusz 3.', show: [lev('', `${N('x')} − 4x + 4 − 1`, 'összevonás'), lev('', `${N('x')} − 4x + 3`, `összevetjük:  ${N('x')} + bx + c`)] },
      { say: 'Összevetem az x négyzet plusz bx plusz c alakkal. Az x együtthatója b, tehát b egyenlő mínusz 4. Az állandó tag c, tehát c egyenlő 3.', show: [lev('b', '−4', null, { uj: true }), lev('c', '3')] },
      { say: 'Ellenőrzés: x egyenlő 2-nél 4 mínusz 8 plusz 3, az mínusz 1. A csúcs első koordinátája mínusz b per 2, az 4 per 2, az 2. Stimmel.', show: ELL(`f(2) = 4 − 8 + 3 = −1 ✓      −b / 2 = 4 / 2 = 2 ✓`) },
      { say: 'A b egyenlő mínusz 4, a c egyenlő 3. A pontozás: a tengelypont 1, a szabály 1, a kibontás 1, a b és a c 1 pont.', show: [valasz('b = <b>−4</b>,   c = <b>3</b>'), pontok('tengelypont 1 + (x − 2)² − 1: 1 + kibontás 1 + b és c: 1 = 4 pont')] },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Számít a sorrend?', steps: [
      KARTYA('A harmadik gyakorló feladat. Az x négyzet grafikonját háromféle sorrendben transzformáljuk. Melyik kettő ad ugyanolyan függvényt?', 3, 2, GY, null,
        `Az x ↦ ${N('x')} grafikonját három transzformációval visszük át, háromféle sorrendben:\na)  jobbra 2,  tükrözés az x tengelyre,  fel 3      b)  tükrözés az x tengelyre,  fel 3,  jobbra 2\nc)  fel 3,  tükrözés az x tengelyre,  jobbra 2.      Írd fel mindhárom függvényt! Melyik kettő egyezik?`),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás és a fejtörő', steps: [
      { say: 'Az a) sorrend: jobbra 2-vel x mínusz 2 a négyzeten. Tükrözés: mínusz x mínusz 2 a négyzeten. Fel 3: plusz 3. A csúcs a 2; 3.',
        show: [SORR, cs('sorr', { mutat: ['g', 'n1+c1'] }), sor('blue', 'a', `${N('(x − 2)')} ⟶ −${N('(x − 2)')} ⟶ −${N('(x − 2)')} + 3`)] },
      { say: 'A b) sorrend: mínusz x négyzet, aztán mínusz x négyzet plusz 3, végül jobbra 2: x helyére x mínusz 2. Ugyanaz, mint az a)!',
        show: sor('blue', 'b', `−${N('x')} ⟶ −${N('x')} + 3 ⟶ −${N('(x − 2)')} + 3`) },
      { say: 'A c) sorrend: x négyzet plusz 3, aztán a tükrözés az egészet szorozza mínusz 1-gyel: mínusz x négyzet mínusz 3. Végül jobbra 2.',
        show: [cs('sorr', { mutat: ['h', 'n2+c2'] }), sor('red', 'c', `${N('x')} + 3 ⟶ −${N('x')} − 3 ⟶ −${N('(x − 2)')} − 3`)] },
      { say: 'Az a) és a b) egyezik, a c) más: a csúcsa a 2; mínusz 3. Ez a videó eleji kérdés válasza: a feltolás és a tükrözés nem cserélhető fel! A vízszintes eltolás viszont a függőleges lépésekkel felcserélhető.',
        show: valasz('a) = b) = −(x − 2)² + 3,      c) = −(x − 2)² − 3') },
      { say: 'Ellenőrzés a csúcsnál: az a) képletben x egyenlő 2-nél 3, a c)-ben mínusz 3.', show: ELL('a): −0 + 3 = 3,      c): −0 − 3 = −3') },
      { say: 'Az ok: a tükrözés a korábbi feltolást is megfordítja. Ezért előbb tükrözz, aztán tolj!', show: jegyzet('A tükrözés a korábbi függőleges eltolást is megfordítja.') },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Egy hosszú lánc', steps: [
      KARTYA('A negyedik gyakorló feladat. A g x egyenlő mínusz 2-szer gyök alatt 4 mínusz 2x, plusz 3. Milyen transzformációkkal kapjuk a gyök x-ből? Mi az értelmezési tartománya, az értékkészlete és a zérushelye?', 4, 2, GY, null,
        'Adott a g(x) = −2√(4 − 2x) + 3 függvény.\na) Milyen transzformációkkal kapjuk a grafikonját az x ↦ √x grafikonjából?\nb) Add meg g értelmezési tartományát és értékkészletét!      c) Számítsd ki g zérushelyét!'),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Először kiemelés a gyök alatt: 4 mínusz 2x egyenlő mínusz 2-szer x mínusz 2. A belső mínusz 2: tükrözés az y tengelyre és összenyomás a felére. Aztán jobbra 2.',
        show: [LANC, sor('blue', '1', '√(4 − 2x) = √(−2(x − 2)):   y tengelyre tükrözés, felére összenyomás, jobbra 2')] },
      { say: 'A külső mínusz 2: nyújtás 2-szeresére és tükrözés az x tengelyre. Végül fel 3-mal. A kezdőpont, a 0; 0, a 2; 3 pontba kerül, és a görbe balra, lefelé indul.',
        show: [cs('lanc', { mutat: ['g', 'n+k'] }), sor('blue', '2', 'nyújtás 2-szeresére, x tengelyre tükrözés, fel 3:   (0; 0) ⟶ (2; 3)')] },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: tartományok, zérushely', steps: [
      { say: 'A b) rész: a gyök alatt 4 mínusz 2x legalább 0. Hozzáadok 2x-et: 4 legalább 2x. Osztok 2-vel: 2 legalább x, vagyis x legfeljebb 2.', show: [LANC, cs('lanc', { mutat: ['g', 'k'] }), rel('4 − 2x', '≥', '0', '+ 2x      (b)'), rel('4', '≥', '2x', ': 2'), rel('2', '≥', 'x', 'ért. tart.: ]−∞; 2]')] },
      { say: 'Az értékkészlet: a gyök mínusz 2-szerese legfeljebb 0. Hozzáadok 3-at: g x legfeljebb 3.', show: [rel('−2√(4 − 2x)', '≤', '0', '+ 3', { uj: true }), rel('g(x)', '≤', '3', 'értékkészlet: ]−∞; 3]')] },
      { say: 'A c) rész a zérushely: mínusz 2-szer gyök alatt 4 mínusz 2x, plusz 3 egyenlő 0. Kivonok 3-at, és osztok mínusz 2-vel: a gyök egyenlő 1,5.', show: [lev('−2√(4 − 2x) + 3', '0', '− 3,  : (−2)      (c)', { uj: true }), lev('√(4 − 2x)', '1,5', 'négyzetre emelés')] },
      { say: 'Négyzetre emelek: 4 mínusz 2x egyenlő 2,25. Kivonok 4-et: mínusz 2x egyenlő mínusz 1,75. Osztok mínusz 2-vel: x egyenlő 0,875.', show: [lev('4 − 2x', '2,25', '− 4'), lev('−2x', '−1,75', ': (−2)'), lev('x', '0,875'), cs('lanc', { mutat: ['z'] })] },
      { say: 'Ellenőrzés: 4 mínusz 1,75, az 2,25, a gyöke 1,5. Mínusz 2-szer 1,5, az mínusz 3, plusz 3, az 0.', show: telj(ELL('g(0,875) = −2 · √2,25 + 3 = −3 + 3 = 0 ✓')) },
      { say: 'A tipikus hiba: kiemelés nélkül 4-gyel jobbra tolják. A kezdőpontot a kérdés adja: mitől lesz nulla a gyök alatt? Az x egyenlő 2-nél.', show: telj(jegyzet('4 − 2x = 0  ⟶  x = 2: a kezdőpont a 2-nél van, nem a 4-nél!')) },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Képlet az exponenciális grafikonról', steps: [
      KARTYA('Az ötödik gyakorló feladat. Az ábrán a g x egyenlő 2 az x mínusz u-adikon, plusz v függvény grafikonja látható. Add meg u-t és v-t, az értékkészletet, és oldd meg a g x egyenlő 6 egyenletet!', 5, 2, GY, null,
        `Az ábrán a g(x) = ${H(2, 'x − u')} + v függvény grafikonja látható (a szaggatott egyenes az aszimptota).\nAdd meg u és v értékét és g értékkészletét, majd oldd meg a g(x) = 6 egyenletet!`, EXP),
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Az exponenciális függvény névjegye a vízszintes aszimptota. Itt az y egyenlő mínusz 2, tehát v egyenlő mínusz 2.',
        show: [EXP, sor('blue', '•', 'aszimptota: y = −2   ⟶   v = −2')] },
      { say: 'Az u-hoz egy rácspont kell: a grafikon átmegy a mínusz 1; mínusz 1 ponton. Behelyettesítek: 2 a mínusz 1 mínusz u-adikon, mínusz 2 egyenlő mínusz 1. Hozzáadok 2-t: a hatvány egyenlő 1. Az 1 pedig 2 a nulladikon.', show: [cs('exp', { mutat: ['p1'] }), lev(`${H(2, '−1 − u')} − 2`, '−1', '+ 2'), lev(H(2, '−1 − u'), '1', `1 = ${H(2, 0)}`), lev(H(2, '−1 − u'), H(2, 0))] },
      { say: 'A hatványalapok megegyeznek, és az exponenciális függvény kölcsönösen egyértelmű, ezért a kitevőknek is meg kell egyezniük: mínusz 1 mínusz u egyenlő 0. Hozzáadok u-t: mínusz 1 egyenlő u.', show: [indok(ALAPOK), lev('−1 − u', '0', '+ u'), lev('−1', 'u')] },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: az egyenlet', steps: [
      { say: 'A függvény tehát: 2 az x plusz 1-ediken, mínusz 2. Ellenőrzés két további rácsponttal: a 0-nál 2 mínusz 2, az 0, az 1-nél 4 mínusz 2, az 2. A grafikon tényleg átmegy rajtuk.', show: [EXP, cs('exp', { mutat: ['p1', 'p2+p3'] }), valasz(`g(x) = ${H(2, 'x + 1')} − 2`), ELL('g(0) = 2 − 2 = 0 ✓      g(1) = 4 − 2 = 2 ✓')] },
      { say: 'Az értékkészlet: minden mínusz 2-nél nagyobb szám, a mínusz 2 nem.', show: sor('purple', '•', 'értékkészlet: ]−2; ∞[') },
      { say: 'Most a g x egyenlő 6 egyenlet: 2 az x plusz 1-ediken, mínusz 2 egyenlő 6. Hozzáadok 2-t: 2 az x plusz 1-ediken egyenlő 8, az pedig 2 a harmadikon.', show: [lev(`${H(2, 'x + 1')} − 2`, '6', '+ 2'), lev(H(2, 'x + 1'), '8', `8 = ${H(2, 3)}`), lev(H(2, 'x + 1'), H(2, 3))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x plusz 1 egyenlő 3. Kivonok 1-et: x egyenlő 2. Ellenőrzés: 8 mínusz 2, az 6.', show: [indok(ALAPOK), lev('x + 1', '3', '− 1'), lev('x', '2', 'g(2) = 8 − 2 = 6 ✓'), cs('exp', { mutat: ['p6'] })] },
    ] },
    // 14
    { kicker: '6. feladat', title: 'Abszolútérték és megoldásszám', steps: [
      KARTYA('A hatodik gyakorló feladat. Ábrázold a g x egyenlő abszolútérték x négyzet mínusz 2x mínusz 8 függvényt! Melyik k-ra van a g x egyenlő k egyenletnek pontosan 3 megoldása? Oldd meg a g x egyenlő 5 egyenletet!', 6, 3, GY, null,
        `Adott a g(x) = |${N('x')} − 2x − 8| függvény.\na) Ábrázold g-t!      b) Melyik k valós számra van a g(x) = k egyenletnek pontosan 3 megoldása?\nc) Oldd meg a g(x) = 5 egyenletet!`),
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'Az a) részben az abszolútértéken belüli kifejezést teljes négyzetté alakítom: x mínusz 1 a négyzeten, mínusz 1, mínusz 8, vagyis x mínusz 1 a négyzeten mínusz 9. A csúcs az 1; mínusz 9.', show: [ABS, lev('f(x)', `${N('x')} − 2x − 8`, 'teljes négyzet'), lev('', `<span style="white-space:nowrap;font-size:.9em">${N('(x − 1)')} − 1 − 8</span>`, 'összevonás'), lev('', `${N('(x − 1)')} − 9`, 'csúcs: (1; −9)')] },
      { say: 'A zérushelyek: x mínusz 1 a négyzeten mínusz 9 egyenlő 0. Hozzáadok 9-et, gyököt vonok: x mínusz 1 egyenlő plusz-mínusz 3. Hozzáadok 1-et: x egyenlő 4 vagy mínusz 2.', show: [lev(`${N('(x − 1)')} − 9`, '0', '+ 9', { uj: true }), lev(N('(x − 1)'), '9', '√   (két előjel: ±)'), lev('x − 1', '±3', '+ 1:   x = 4  vagy  −2')] },
      { say: 'Az x tengely alatti ívet felhajtjuk: a csúcsból 1; 9 lesz.', show: [cs('abs', { mutat: ['t1+t2', 'g', 'n+c1'] }), sor('blue', 'a', 'felhajtás:   (1; −9) ⟶ (1; 9)')] },
      { say: 'A b) rész: pontosan 3 közös pont akkor van, ha a vízszintes egyenes a felhajtott csúcsot érinti: k egyenlő 9.',
        show: [cs('abs', { mutat: ['k9', 'd0+c1+d1'] }), sor('purple', 'b', 'pontosan 3 megoldás:   k = 9')] },
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: a két egyenlet', steps: [
      { say: 'A c) rész két egyenletre bomlik, mert az abszolútértéken belül 5 vagy mínusz 5 állhat. Az első: x négyzet mínusz 2x mínusz 8 egyenlő 5. Kivonok 5-öt: x négyzet mínusz 2x mínusz 13 egyenlő 0.', show: [lev(`${N('x')} − 2x − 8`, '5', '− 5'), lev(`${N('x')} − 2x − 13`, '0')] },
      { say: 'Megoldóképlet: 2 plusz-mínusz gyök alatt 4 plusz 52, per 2. Gyök 56 az 2 gyök 14, ezért x egyenlő 1 plusz-mínusz gyök 14.', show: [lev('x<sub>1,2</sub>', tort('2 ± √(4 + 52)', '2'), '√56 = 2√14'), lev('x<sub>1,2</sub>', '1 ± √14')] },
      { say: 'A második: x négyzet mínusz 2x mínusz 8 egyenlő mínusz 5. Hozzáadok 5-öt: x négyzet mínusz 2x mínusz 3 egyenlő 0.', show: [lev(`${N('x')} − 2x − 8`, '−5', '+ 5', { uj: true, tone: 'purple' }), lev(`${N('x')} − 2x − 3`, '0', null, { tone: 'purple' })] },
      { say: 'Megoldóképlet: 2 plusz-mínusz gyök alatt 4 plusz 12, per 2. A gyök alatt 16, a gyöke 4. Az egyik megoldás 3, a másik mínusz 1.', show: [lev('x<sub>3,4</sub>', tort('2 ± √(4 + 12)', '2'), null, { tone: 'purple' }), lev('x<sub>3,4</sub>', tort('2 ± 4', '2'), `${XI(3)} = 3,   ${XI(4)} = −1`, { tone: 'purple' })] },
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás: ellenőrzés', steps: [
      { say: 'Összesen 4 megoldás van, ahogy a grafikon is mutatja: az y egyenlő 5 egyenes négy pontban metszi a grafikont.', show: [ABS, cs('abs', { mutat: ['t1+t2', 'g', 'k5', 'e0+e1+e2+e3'] }), valasz('b) k = <b>9</b><br>c) x = <b>1 ± √14</b>,  <b>3</b>,  <b>−1</b>')] },
      { say: 'Ellenőrzés: g 3 egyenlő abszolútérték 9 mínusz 6 mínusz 8, az 5. g mínusz 1 egyenlő abszolútérték 1 plusz 2 mínusz 8, az is 5.', show: ELL('g(3) = |−5| = 5 ✓      g(−1) = |−5| = 5 ✓') },
      { say: 'A tipikus hiba: csak az első egyenletet oldják meg, és két gyök elveszik. Abszolútértéknél mindig két eset van!', show: jegyzet('|A| = 5  ⟺  A = 5  vagy  A = −5: mindkét esetet nézd meg!') },
    ] },
    // 18
    { kicker: '7. feladat', title: 'Belső abszolútérték', steps: [
      KARTYA('A hetedik gyakorló feladat. A h x egyenlő x négyzet mínusz 6-szor abszolútérték x, plusz 8. Ábrázold, add meg a zérushelyeit, a minimumát és az értékkészletét! Hány megoldása van a h x egyenlő 8 egyenletnek?', 7, 3, GY, null,
        `Adott a h(x) = ${N('x')} − 6|x| + 8 függvény.\na) Ábrázold h-t!      b) Add meg h zérushelyeit, minimumának helyét és értékét, valamint értékkészletét!\nc) Hány megoldása van a h(x) = 8 egyenletnek?`),
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'Ez f abszolútérték x alakú, ahol f x egyenlő x négyzet mínusz 6x plusz 8. Teljes négyzetté alakítom: x mínusz 3 a négyzeten, mínusz 9, plusz 8, vagyis x mínusz 3 a négyzeten mínusz 1. Megrajzolom f jobb oldalát.', show: [FABS, sor('blue', 'a', 'h(x) = f(|x|)'), lev('f(x)', `${N('x')} − 6x + 8`, 'teljes négyzet'), lev('', `<span style="white-space:nowrap;font-size:.9em">${N('(x − 3)')} − 9 + 8</span>`, 'összevonás'), lev('', `${N('(x − 3)')} − 1`, 'csúcs: (3; −1)'), cs('fabs', { mutat: ['j', 'm1'] })] },
      { say: 'A bal oldalra a jobb oldal tükörképe kerül. A 3; mínusz 1 csúcsból mínusz 3; mínusz 1 lesz. A h páros függvény.', show: [cs('fabs', { mutat: ['b', 'n+m2'] }), sor('blue', '•', 'x &lt; 0: tükrözés az y tengelyre,   (3; −1) ⟶ (−3; −1)')] },
    ] },
    // 20
    { kicker: '7. feladat', title: '7. megoldás: b) rész', steps: [
      { say: 'A b) részhez először f zérushelyei kellenek. x mínusz 3 a négyzeten mínusz 1 egyenlő 0. Hozzáadok 1-et, gyököt vonok: x mínusz 3 egyenlő plusz-mínusz 1. Hozzáadok 3-at: x egyenlő 4 vagy 2.', show: [FABS, cs('fabs', { mutat: ['j', 'b', 'm1', 'm2'] }), lev(`${N('(x − 3)')} − 1`, '0', '+ 1'), lev(N('(x − 3)'), '1', '√   (két előjel: ±)'), lev('x − 3', '±1', '+ 3'), lev('x', '3 ± 1', 'x = 4  vagy  x = 2')] },
      { say: 'A tükrözés miatt h zérushelyei a mínusz 4, mínusz 2, 2 és 4. A minimum helye a mínusz 3 és a 3, az értéke mínusz 1. Az értékkészlet a mínusz 1-től végtelenig.', show: [cs('fabs', { mutat: ['z0+z1+z2+z3'] }), sor('purple', 'b', 'zérushelyek: ±2,  ±4'), sor('purple', '•', 'minimum helye: ±3,   értéke: −1'), sor('purple', '•', 'értékkészlet: [−1; ∞[')] },
    ] },
    // 21
    { kicker: '7. feladat', title: '7. megoldás: c) rész', steps: [
      { say: 'A c) rész: x négyzet mínusz 6-szor abszolútérték x plusz 8 egyenlő 8. Kivonok 8-at: x négyzet mínusz 6-szor abszolútérték x egyenlő 0.', show: [FABS, cs('fabs', { mutat: ['j', 'b'] }), lev(`${N('x')} − 6|x| + 8`, '8', '− 8'), lev(`${N('x')} − 6|x|`, '0', `${N('x')} = ${N('|x|')}`)] },
      { say: 'Az x négyzet ugyanannyi, mint abszolútérték x a négyzeten. Kiemelek abszolútérték x-et: abszolútérték x szorozva abszolútérték x mínusz 6-tal egyenlő 0. Egy szorzat akkor 0, ha valamelyik tényezője 0.', show: lev('|x| · (|x| − 6)', '0', 'valamelyik tényező 0') },
      { say: 'Az egyik eset: abszolútérték x egyenlő 0, ekkor x egyenlő 0. A másik: abszolútérték x egyenlő 6, ekkor x egyenlő 6 vagy mínusz 6. Összesen 3 megoldás.', show: [lev('|x|', '0', `${XI(1)} = 0`, { uj: true }), lev('|x|', '6', `${XI(2)} = 6,   ${XI(3)} = −6`), cs('fabs', { mutat: ['k8', 'q0+q1+q2'] }), valasz('c) <b>3 megoldás</b>:   0,  6,  −6')] },
      { say: 'Ellenőrzés: h 6 egyenlő 36 mínusz 36 plusz 8, az 8. És h 0 is 8: ott van a helyi maximum.', show: ELL('h(6) = 36 − 36 + 8 = 8 ✓      h(0) = 8 ✓') },
      { say: 'A tipikus hiba: az x egyenlő 0 elveszik, mert valaki egyszerűsít abszolútérték x-szel. Osztás helyett emelj ki!', show: jegyzet('Ne oszd el |x|-szel: elveszne az x = 0! Emelj ki.') },
    ] },
    // 22
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Belső műveletnél kérdezd meg: milyen x-re kapja meg az f a régi értéket? És emelj ki!', show: sor('blue', '1', 'belül: „milyen x-re lesz a zárójelben a régi érték?”   +   kiemelés') },
      { say: 'A sorrend: a tükrözés a korábbi függőleges eltolást is megfordítja.', show: sor('purple', '2', 'előbb tükrözés, aztán függőleges eltolás') },
      { say: 'Abszolútértékes egyenletnél két eset van, és a grafikon megmutatja, hány megoldást várj.', show: sor('green', '3', '|A| = k: két eset;   a megoldások száma a grafikonról') },
      { say: 'És minden eredményt ellenőrizz behelyettesítéssel!', show: sor('indigo', '4', 'minden eredmény után: behelyettesítés') },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: egy érettségi feladat és hat gyakorló feladat! Jöjjön a házi kihívás: hány megoldása van az abszolútérték x négyzet mínusz 4-szer abszolútérték x egyenlő 3 egyenletnek?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Hány valós megoldása van az alábbi egyenletnek?\n|${N('x')} − 4|x|| = 3` } },
      { say: 'Segítség: először rajzold meg az x négyzet mínusz 4-szer abszolútérték x grafikonját, ez f abszolútérték x alakú. Aztán hajtsd fel az x tengely alatti részt, és húzd be az y egyenlő 3 egyenest!',
        show: jegyzet('Tipp: előbb f(|x|), aztán |…|, végül az y = 3 egyenes.') },
      { say: 'Ezzel a függvénytranszformációk emelt szinten is a zsebedben vannak. Szia!', show: eredmeny('Megvannak az emelt szintű transzformációk! 💪') },
    ] },
  ],
};
