// Érettségi · 8. Függvények · 8.3 Függvénytranszformációk · EMELT SZINTŰ FELADATMEGOLDÁS
// Egy hivatalos (OH) emelt szintű feladat (2025. május, 6. c), 4 pont; a pontozás a javítási-értékelési útmutató első megoldásából),
// hat saját, emelt szintű gyakorló feladat (pont nélkül) és a házi kihívás. Az emelt tananyag és a középszintű videók példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
// Grafikonok: ../../grafikon.js (G.koord) + ../abrak83.js (elmozdulás-nyíl).
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const T = require('../abrak83');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const H = (a, k) => `${a}<sup>${k}</sup>`;
const SZ = '#8a94ad';
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const KARTYA = (say, n, szint, forras, pont, html, abra) => ({ say: say + ' Állítsd meg a videót, és próbáld meg!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), ...(abra ? [abra, SZUNET().show] : [telj(SZUNET().show)])] });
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
      { say: 'A b) rész belső: az x plusz 2-nek kell 4-nek lennie, tehát x egyenlő 2. Balra tolódott 2-vel.', show: sor('purple', 'b', 'f(x + 2):   x + 2 = 4  ⟶  x = 2:   <b>(2; −3)</b>') },
      { say: 'A c) részben a 0,5x-nek kell 4-nek lennie: x egyenlő 8. A vízszintes nyújtás 2-szeresére vitte.', show: sor('purple', 'c', 'f(0,5x):   0,5x = 4  ⟶  x = 8:   <b>(8; −3)</b>') },
      { say: 'A d) részben a mínusz x-nek kell 4-nek lennie: x egyenlő mínusz 4. Tükrözés az y tengelyre.', show: sor('purple', 'd', 'f(−x):   −x = 4  ⟶  x = −4:   <b>(−4; −3)</b>') },
      { say: 'A belső műveleteknél mindig ezt kérdezd: milyen x-re kapja meg az f a 4-et? Ha a c) részben 2-t írtál, a belső szorzást egyenesen alkalmaztad, pedig fordítva hat.', show: jegyzet('Belül: milyen x-re lesz a zárójelben 4?   f(0,5x): x = 8, nem 2!') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Paraméterek a minimumból', steps: [
      KARTYA('A második 2025 májusából való, egy emelt szintű feladat c) része, 4 pontért. Határozd meg az x négyzet plusz bx plusz c függvény b és c paraméterét, ha a minimumhelye 2, a minimuma mínusz 1!', 2, 2, '2025. május · 6. c)', 4,
        `Határozza meg az ℝ → ℝ, x ↦ ${N('x')} + bx + c függvény b és c paramétereinek értékét, ha tudjuk, hogy a függvénynek x = 2-ben minimumhelye van, és a minimum értéke −1.`),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'A függvény grafikonja egy normálparabola. A minimumhely és a minimumérték éppen a csúcs: a tengelypont a 2; mínusz 1.', show: sor('blue', '1', 'tengelypont: (2; −1)') },
      { say: 'Csúcspontos alakban: x mínusz 2 a négyzeten, mínusz 1. Az x négyzet együtthatója 1, ez adott.', show: sor('blue', '2', `x ↦ ${N('(x − 2)')} − 1`) },
      { say: 'Kibontjuk: x négyzet mínusz 4x plusz 4, mínusz 1, az x négyzet mínusz 4x plusz 3. Ebből b egyenlő mínusz 4, c egyenlő 3.', show: sor('purple', '3', `${N('(x − 2)')} − 1 = ${N('x')} − 4x + 3   ⟶   b = −4,   c = 3`) },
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
      { say: 'A b) rész: a gyök alatt 4 mínusz 2x legalább 0, vagyis x legfeljebb 2. A gyök nemnegatív, mínusz 2-szerese legfeljebb 0, plusz 3: legfeljebb 3.',
        show: sor('purple', 'b', 'értelmezési tartomány: ]−∞; 2]      értékkészlet: ]−∞; 3]') },
      { say: 'A c) rész: 2-szer gyök alatt 4 mínusz 2x egyenlő 3, a gyök 1,5, a gyök alatti 2,25. 4 mínusz 2x egyenlő 2,25, x egyenlő 0,875.',
        show: [cs('lanc', { mutat: ['z'] }), sor('green', 'c', '√(4 − 2x) = 1,5  ⟶  4 − 2x = 2,25  ⟶  x = 0,875')] },
      { say: 'Ellenőrzés: 4 mínusz 1,75, az 2,25, a gyöke 1,5. Mínusz 2-szer 1,5, az mínusz 3, plusz 3, az 0.', show: ELL('g(0,875) = −2 · √2,25 + 3 = −3 + 3 = 0 ✓') },
      { say: 'A tipikus hiba: kiemelés nélkül 4-gyel jobbra tolják. A kezdőpontot a kérdés adja: mitől lesz nulla a gyök alatt? Az x egyenlő 2-nél.', show: jegyzet('4 − 2x = 0  ⟶  x = 2: a kezdőpont a 2-nél van, nem a 4-nél!') },
    ] },
    // 10
    { kicker: '5. feladat', title: 'Képlet az exponenciális grafikonról', steps: [
      KARTYA('Az ötödik gyakorló feladat. Az ábrán a g x egyenlő 2 az x mínusz u-adikon, plusz v függvény grafikonja látható. Add meg u-t és v-t, az értékkészletet, és oldd meg a g x egyenlő 6 egyenletet!', 5, 2, GY, null,
        `Az ábrán a g(x) = ${H(2, 'x − u')} + v függvény grafikonja látható (a szaggatott egyenes az aszimptota).\nAdd meg u és v értékét és g értékkészletét, majd oldd meg a g(x) = 6 egyenletet!`, EXP),
    ] },
    // 11
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Az exponenciális függvény névjegye a vízszintes aszimptota. Itt az y egyenlő mínusz 2, tehát v egyenlő mínusz 2.',
        show: [EXP, sor('blue', '1', 'aszimptota: y = −2   ⟶   v = −2')] },
      { say: 'Az u-hoz egy rácspont kell. Az x egyenlő u-nál a hatvány 1, ott a függvényérték v plusz 1, vagyis mínusz 1. A grafikon a mínusz 1; mínusz 1 ponton megy át, tehát u egyenlő mínusz 1.',
        show: [cs('exp', { mutat: ['p1'] }), sor('blue', '2', `${H(2, '−1 − u')} − 2 = −1   ⟶   ${H(2, '−1 − u')} = 1   ⟶   u = −1`)] },
      { say: 'A függvény: 2 az x plusz 1-ediken, mínusz 2. Ellenőrzés két további rácsponttal: a 0-nál 2 mínusz 2, az 0, az 1-nél 4 mínusz 2, az 2. A grafikon tényleg átmegy rajtuk.',
        show: [cs('exp', { mutat: ['p2+p3'] }), valasz(`g(x) = ${H(2, 'x + 1')} − 2`), ELL('g(0) = 2 − 2 = 0 ✓      g(1) = 4 − 2 = 2 ✓')] },
      { say: 'Az értékkészlet: minden mínusz 2-nél nagyobb szám, a mínusz 2 nem.', show: sor('purple', '3', 'értékkészlet: ]−2; ∞[') },
      { say: 'A g x egyenlő 6: 2 az x plusz 1-ediken egyenlő 8, az 2 a harmadikon, ezért x plusz 1 egyenlő 3, x egyenlő 2. Ellenőrzés: 8 mínusz 2, az 6.',
        show: [cs('exp', { mutat: ['p6'] }), sor('green', '4', `${H(2, 'x + 1')} = 8 = ${H(2, '3')}  ⟶  x = 2,      g(2) = 8 − 2 = 6 ✓`)] },
    ] },
    // 12
    { kicker: '6. feladat', title: 'Abszolútérték és megoldásszám', steps: [
      KARTYA('A hatodik gyakorló feladat. Ábrázold a g x egyenlő abszolútérték x négyzet mínusz 2x mínusz 8 függvényt! Melyik k-ra van a g x egyenlő k egyenletnek pontosan 3 megoldása? Oldd meg a g x egyenlő 5 egyenletet!', 6, 3, GY, null,
        `Adott a g(x) = |${N('x')} − 2x − 8| függvény.\na) Ábrázold g-t!      b) Melyik k valós számra van a g(x) = k egyenletnek pontosan 3 megoldása?\nc) Oldd meg a g(x) = 5 egyenletet!`),
    ] },
    // 13
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'Az a) rész: teljes négyzetté alakítva x mínusz 1 a négyzeten mínusz 9. A csúcs az 1; mínusz 9, a zérushelyek a mínusz 2 és a 4. Az x tengely alatti ívet felhajtjuk: a csúcsból 1; 9 lesz.',
        show: [ABS, cs('abs', { mutat: ['t1+t2', 'g', 'n+c1'] }), sor('blue', 'a', `${N('x')} − 2x − 8 = ${N('(x − 1)')} − 9,   zérushelyek: −2, 4`)] },
      { say: 'A b) rész: pontosan 3 közös pont akkor van, ha a vízszintes egyenes a felhajtott csúcsot érinti: k egyenlő 9.',
        show: [cs('abs', { mutat: ['k9', 'd0+c1+d1'] }), sor('purple', 'b', 'pontosan 3 megoldás:   k = 9')] },
      { say: 'A c) rész két egyenletre bomlik. Az x négyzet mínusz 2x mínusz 8 egyenlő 5-ből x egyenlő 1 plusz-mínusz gyök 14.', show: sor('green', 'c', `${N('x')} − 2x − 8 = 5   ⟶   ${N('x')} − 2x − 13 = 0   ⟶   x = 1 ± √14`) },
      { say: 'Az x négyzet mínusz 2x mínusz 8 egyenlő mínusz 5-ből x négyzet mínusz 2x mínusz 3 egyenlő 0: x egyenlő mínusz 1 vagy 3. Összesen 4 megoldás, ahogy a grafikon is mutatja.',
        show: [cs('abs', { mutat: ['k5', 'e0+e1+e2+e3'] }), sor('green', '', `${N('x')} − 2x − 8 = −5   ⟶   x = −1   vagy   x = 3`)] },
      { say: 'Ellenőrzés: g 3 egyenlő abszolútérték 9 mínusz 6 mínusz 8, az 5. g mínusz 1 egyenlő abszolútérték 1 plusz 2 mínusz 8, az is 5.', show: ELL('g(3) = |−5| = 5 ✓      g(−1) = |−5| = 5 ✓') },
      { say: 'A tipikus hiba: csak az első egyenletet oldják meg, és két gyök elveszik. Abszolútértéknél mindig két eset van!', show: jegyzet('|A| = 5  ⟺  A = 5  vagy  A = −5: mindkét esetet nézd meg!') },
    ] },
    // 14
    { kicker: '7. feladat', title: 'Belső abszolútérték', steps: [
      KARTYA('A hetedik gyakorló feladat. A h x egyenlő x négyzet mínusz 6-szor abszolútérték x, plusz 8. Ábrázold, add meg a zérushelyeit, a minimumát és az értékkészletét! Hány megoldása van a h x egyenlő 8 egyenletnek?', 7, 3, GY, null,
        `Adott a h(x) = ${N('x')} − 6|x| + 8 függvény.\na) Ábrázold h-t!      b) Add meg h zérushelyeit, minimumának helyét és értékét, valamint értékkészletét!\nc) Hány megoldása van a h(x) = 8 egyenletnek?`),
    ] },
    // 15
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'Ez f abszolútérték x alakú, ahol f x egyenlő x négyzet mínusz 6x plusz 8, vagyis x mínusz 3 a négyzeten mínusz 1. Megrajzolom f jobb oldalát.',
        show: [FABS, cs('fabs', { mutat: ['j', 'm1'] }), sor('blue', 'a', `h(x) = f(|x|),   f(x) = ${N('x')} − 6x + 8 = ${N('(x − 3)')} − 1`)] },
      { say: 'A bal oldalra a jobb oldal tükörképe kerül. A 3; mínusz 1 csúcsból mínusz 3; mínusz 1 lesz. A h páros függvény.',
        show: [cs('fabs', { mutat: ['b', 'n+m2'] }), sor('blue', '', 'x &lt; 0: tükrözés az y tengelyre,   (3; −1) ⟶ (−3; −1)')] },
      { say: 'A b) rész: f zérushelyei a 2 és a 4, ezért h zérushelyei a mínusz 4, mínusz 2, 2 és 4. A minimum helye a mínusz 3 és a 3, az értéke mínusz 1. Az értékkészlet a mínusz 1-től végtelenig.',
        show: [cs('fabs', { mutat: ['z0+z1+z2+z3'] }), sor('purple', 'b', 'zérushelyek: ±2, ±4;   min. helye: ±3, értéke: −1;   értékkészlet: [−1; ∞[')] },
      { say: 'A c) rész: x négyzet mínusz 6-szor abszolútérték x egyenlő 0. Kiemelve: abszolútérték x szorozva abszolútérték x mínusz 6-tal. Az x egyenlő 0, vagy abszolútérték x egyenlő 6: 3 megoldás.',
        show: [cs('fabs', { mutat: ['k8', 'q0+q1+q2'] }), sor('green', 'c', `|x| · (|x| − 6) = 0  ⟶  x = 0,  x = ±6:   <b>3 megoldás</b>`)] },
      { say: 'Ellenőrzés: h 6 egyenlő 36 mínusz 36 plusz 8, az 8. És h 0 is 8: ott van a helyi maximum.', show: ELL('h(6) = 36 − 36 + 8 = 8 ✓      h(0) = 8 ✓') },
      { say: 'A tipikus hiba: az x egyenlő 0 elveszik, mert valaki egyszerűsít abszolútérték x-szel. Osztás helyett emelj ki!', show: jegyzet('Ne oszd el |x|-szel: elveszne az x = 0! Emelj ki.') },
    ] },
    // 16
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Belső műveletnél kérdezd meg: milyen x-re kapja meg az f a régi értéket? És emelj ki!', show: sor('blue', '1', 'belül: „milyen x-re lesz a zárójelben a régi érték?”   +   kiemelés') },
      { say: 'A sorrend: a tükrözés a korábbi függőleges eltolást is megfordítja.', show: sor('purple', '2', 'előbb tükrözés, aztán függőleges eltolás') },
      { say: 'Abszolútértékes egyenletnél két eset van, és a grafikon megmutatja, hány megoldást várj.', show: sor('green', '3', '|A| = k: két eset;   a megoldások száma a grafikonról') },
      { say: 'És minden eredményt ellenőrizz behelyettesítéssel!', show: sor('indigo', '4', 'minden eredmény után: behelyettesítés') },
    ] },
    // 17
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: egy érettségi feladat és hat gyakorló feladat! Jöjjön a házi kihívás: hány megoldása van az abszolútérték x négyzet mínusz 4-szer abszolútérték x egyenlő 3 egyenletnek?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Hány valós megoldása van az alábbi egyenletnek?\n|${N('x')} − 4|x|| = 3` } },
      { say: 'Segítség: először rajzold meg az x négyzet mínusz 4-szer abszolútérték x grafikonját, ez f abszolútérték x alakú. Aztán hajtsd fel az x tengely alatti részt, és húzd be az y egyenlő 3 egyenest!',
        show: jegyzet('Tipp: előbb f(|x|), aztán |…|, végül az y = 3 egyenes.') },
      { say: 'Ezzel a függvénytranszformációk emelt szinten is a zsebedben vannak. Szia!', show: eredmeny('Megvannak az emelt szintű transzformációk! 💪') },
    ] },
  ],
};
