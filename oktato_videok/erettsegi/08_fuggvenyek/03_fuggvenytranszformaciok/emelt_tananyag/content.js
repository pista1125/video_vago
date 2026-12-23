// Érettségi · 8. Függvények · 8.3 Függvénytranszformációk · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/08-fuggvenyek/03-fuggvenytranszformaciok (theory.tsx, examples.tsx – emelt részek)
// Párja: ../emelt_feladatmegoldas. A középszintű alapok (f(x) + c, f(x − u), c · f(x), csúcspontos alak) a ../tananyag videóban.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18.
// Grafikonok: ../../grafikon.js (G.koord) + ../abrak83.js (elmozdulás-nyíl). Az eredeti grafikon szürkén, szaggatottan, az új rajzolódik.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const T = require('../abrak83');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const H = (a, k) => `${a}<sup>${k}</sup>`;
const SZ = '#8a94ad';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const K = (id, leiras, from, to, lo, hi, o) => {
  const h = o.h || Math.round(((hi - lo) * 680) / (to - from)) + 70, sz = o.sz || Math.min(680, Math.round((680 * 760) / h));
  return { ...A.abra(id, T.graf({ from, to, lo, hi, ...o, h, sz }), leiras), bal: true, w: sz };
};
const ered = (k, x, y, cimke, o) => ({ k, x, y, cimke, szin: SZ, latszik: true, ...o });
const p2 = (x) => Math.pow(2, x);

// ---- grafikonok ----
const TX = K('tx', 'a 2 az x-ediken görbéje szaggatottan, és a tükörképe az x tengelyre', -4, 4, -5, 5, {
  gorbek: [{ k: 'f', f: p2, szag: true, latszik: true, szin: SZ, nev: '2ˣ', nevX: 1.7 },
    { k: 'g', f: (x) => -p2(x), szin: 'piros', nev: '−2ˣ', nevX: 1.75 }],
  pontok: [ered('q0', 1, 2, '(1; 2)', { bal: true }), { k: 'q1', x: 1, y: -2, szin: 'piros', cimke: '(1; −2)', bal: true, fent: false }],
  nyilak: [{ k: 'n', x1: 1, y1: 2, x2: 1, y2: -2, szin: 'piros' }] });

const TY = K('ty', 'a 2 az x-ediken görbéje szaggatottan, a tükörképe az y tengelyre és az origóra', -4, 4, -5, 5, {
  gorbek: [{ k: 'f', f: p2, szag: true, latszik: true, szin: SZ, nev: '2ˣ', nevX: 1.7 },
    { k: 'g', f: (x) => p2(-x), szin: 'kek', nev: '2⁻ˣ', nevX: -2.95 },
    { k: 'o', f: (x) => -p2(-x), szin: 'zold', nev: '−2⁻ˣ', nevX: -2.6 }],
  pontok: [ered('q0', 1, 2, '(1; 2)'), { k: 'q1', x: -1, y: 2, szin: 'kek', cimke: '(−1; 2)', bal: true }, { k: 'q2', x: -1, y: -2, szin: 'zold', cimke: '(−1; −2)', fent: false },
    { k: 'm', x: 0, y: 1, szin: 'lila', cimke: '(0; 1) marad' }],
  nyilak: [{ k: 'n1', x1: 1, y1: 2, x2: -1, y2: 2, szin: 'kek' }, { k: 'n2', x1: 1, y1: 2, x2: -1, y2: -2, szin: 'zold' }] });

const CX = K('cx', 'az x négyzet mínusz 4 parabola szaggatottan, és az f(2x), a vízszintesen összenyomott parabola', -5, 5, -5, 6, {
  gorbek: [{ k: 'f', f: (x) => x * x - 4, szag: true, latszik: true, szin: SZ, nev: 'f', nevX: 2.85 },
    { k: 'g', f: (x) => 4 * x * x - 4, szin: 'kek', nev: 'f(2x)', nevX: 1.3 },
    { k: 'h', f: (x) => 0.25 * x * x - 4, szin: 'zold', nev: 'f(0,5x)', nevX: 3.3 }],
  pontok: [ered('z1', 2, 0, ''), ered('z2', -2, 0, ''), { k: 'u1', x: 1, y: 0, szin: 'kek' }, { k: 'u2', x: -1, y: 0, szin: 'kek' },
    { k: 'w1', x: 4, y: 0, szin: 'zold' }, { k: 'w2', x: -4, y: 0, szin: 'zold' },
    { k: 'm', x: 0, y: -4, szin: 'lila', cimke: '(0; −4) marad', fent: false }],
  nyilak: [{ k: 'n1', x1: 2, y1: 0, x2: 1, y2: 0, szin: 'kek' }, { k: 'n2', x1: -2, y1: 0, x2: -1, y2: 0, szin: 'kek' },
    { k: 'n3', x1: 2, y1: 0, x2: 4, y2: 0, szin: 'zold' }, { k: 'n4', x1: -2, y1: 0, x2: -4, y2: 0, szin: 'zold' }] });

const KIEM = K('kiem', 'a négyzetgyök x görbéje szaggatottan, és a gyök alatt 2x plusz 4 görbe, amely a mínusz 2-ből indul', -5, 5, -1, 4, {
  gorbek: [{ k: 'f', f: (x) => Math.sqrt(x), from: 0, szag: true, latszik: true, szin: SZ, nev: '√x', nevX: 3.6 },
    { k: 'g', f: (x) => Math.sqrt(2 * x + 4), from: -2, szin: 'kek', nev: '√(2x + 4)', nevX: 0.9 }],
  pontok: [ered('o', 0, 0, ''), { k: 'k', x: -2, y: 0, szin: 'kek', cimke: '(−2; 0)', bal: true },
    { k: 'r', x: -4, y: 0, szin: 'piros', ures: true, cimke: '✗', bal: true }, { k: 'p', x: 0, y: 2, szin: 'zold', cimke: '(0; 2)', bal: true }],
  nyilak: [{ k: 'n', x1: 0, y1: 0, x2: -2, y2: 0, szin: 'kek' }] });

const ff = (x) => x * x - 2 * x - 3;
const ABS = K('abs', 'az x négyzet mínusz 2x mínusz 3 parabola szaggatottan, és az abszolútértéke: az x tengely alatti ív felhajtva', -3, 5, -5, 7, {
  gorbek: [{ k: 'f', f: ff, szag: true, latszik: true, szin: SZ, nev: 'f', nevX: 3.9 },
    { k: 'g', f: (x) => Math.abs(ff(x)), szin: 'kek', w: 7, nev: '|f|', nevX: -2.3 }],
  pontok: [ered('c0', 1, -4, '(1; −4)', { fent: false }), { k: 'c1', x: 1, y: 4, szin: 'kek', cimke: '(1; 4)' },
    { k: 't1', x: -1, y: 0, szin: 'piros', cimke: '−1', bal: true, fent: false }, { k: 't2', x: 3, y: 0, szin: 'piros', cimke: '3', fent: false }],
  nyilak: [{ k: 'n', x1: 1, y1: -4, x2: 1, y2: 4, szin: 'kek' }] });

const PAR = K('par', 'az abszolútérték x négyzet mínusz 2x mínusz 3 grafikonja, és vízszintes egyenesek különböző k értékeknél', -3, 5, -2, 7, {
  gorbek: [{ k: 'g', f: (x) => Math.abs(ff(x)), szin: 'kek', w: 7, latszik: true, nev: '|f|', nevX: -2.3 }],
  vonalak: [{ k: 'k0', x1: -3, y1: 0, x2: 5, y2: 0, szin: 'piros', szag: false }, { k: 'k2', x1: -3, y1: 2, x2: 5, y2: 2, szin: 'zold' },
    { k: 'k4', x1: -3, y1: 4, x2: 5, y2: 4, szin: 'piros' }, { k: 'k6', x1: -3, y1: 6, x2: 5, y2: 6, szin: 'lila' }],
  pontok: [{ k: 'a1', x: -1, y: 0, szin: 'piros' }, { k: 'a2', x: 3, y: 0, szin: 'piros' },
    ...[1 - Math.sqrt(6), 1 - Math.sqrt(2), 1 + Math.sqrt(2), 1 + Math.sqrt(6)].map((x, i) => ({ k: 'b' + i, x, y: 2, szin: 'zold' })),
    { k: 'c0', x: 1 - 2 * Math.sqrt(2), y: 4, szin: 'piros' }, { k: 'c1', x: 1, y: 4, szin: 'piros' }, { k: 'c2', x: 1 + 2 * Math.sqrt(2), y: 4, szin: 'piros' },
    { k: 'd0', x: 1 - Math.sqrt(10), y: 6, szin: 'lila' }, { k: 'd1', x: 1 + Math.sqrt(10), y: 6, szin: 'lila' }] });

const FABS = K('fabs', 'az x négyzet mínusz 4x parabola szaggatottan, és az f(|x|): a jobb oldali rész tükrözve az y tengelyre', -6, 6, -5, 6, {
  gorbek: [{ k: 'f', f: (x) => x * x - 4 * x, szag: true, latszik: true, szin: SZ, nev: 'f', nevX: -1.25 },
    { k: 'j', f: (x) => x * x - 4 * x, from: 0, szin: 'kek', w: 7 },
    { k: 'b', f: (x) => x * x + 4 * x, to: 0, szin: 'kek', w: 7, nev: 'f(|x|)', nevX: -5.5 }],
  pontok: [{ k: 'c0', x: 2, y: -4, szin: 'kek', cimke: '(2; −4)', fent: false }, { k: 'c1', x: -2, y: -4, szin: 'kek', cimke: '(−2; −4)', fent: false, bal: true }],
  nyilak: [{ k: 'n', x1: 2, y1: -4, x2: -2, y2: -4, szin: 'kek' }] });

const SORR = K('sorr', 'a 2 az x-ediken görbéje szaggatottan, a mínusz 2 az x-ediken plusz 3 és a mínusz 2 az x-ediken mínusz 3 görbe', -4, 4, -6, 5, {
  gorbek: [{ k: 'f', f: p2, szag: true, latszik: true, szin: SZ, nev: '2ˣ', nevX: 1.75 },
    { k: 'g', f: (x) => -p2(x) + 3, szin: 'kek', nev: '−2ˣ + 3', nevX: -3.3 },
    { k: 'h', f: (x) => -p2(x) - 3, szin: 'piros', nev: '−2ˣ − 3', nevX: -3.3 }],
  vonalak: [{ k: 'a3', x1: -4, y1: 3, x2: 4, y2: 3, szin: 'kek' }, { k: 'am', x1: -4, y1: -3, x2: 4, y2: -3, szin: 'piros' }],
  pontok: [ered('o', 0, 1, ''), { k: 'p1', x: 0, y: 2, szin: 'kek', cimke: '(0; 2)' }, { k: 'p2', x: 0, y: -4, szin: 'piros', cimke: '(0; −4)', fent: false }] });

const LANC = K('lanc', 'a gyök alatt 2x plusz 4 görbe szaggatottan, és a mínusz gyök alatt 2x plusz 4, plusz 3 görbe', -3, 5, -3, 4, {
  gorbek: [{ k: 'f', f: (x) => Math.sqrt(2 * x + 4), from: -2, szag: true, latszik: true, szin: SZ, nev: '√(2x + 4)', nevX: 1.9 },
    { k: 'g', f: (x) => -Math.sqrt(2 * x + 4) + 3, from: -2, szin: 'kek', nev: 'k', nevX: 4.4 }],
  pontok: [ered('o', -2, 0, '(−2; 0)', { fent: false }), { k: 'k', x: -2, y: 3, szin: 'kek', cimke: '(−2; 3)' }, { k: 'z', x: 2.5, y: 0, szin: 'zold', cimke: '2,5', fent: false }],
  nyilak: [{ k: 'n', x1: -2, y1: 0, x2: -2, y2: 3, szin: 'kek' }] });

const EXPABS = K('expabs', 'a 2 az x-ediken mínusz 4 görbe szaggatottan, és az abszolútértéke', -4, 5, -5, 7, {
  gorbek: [{ k: 'f', f: (x) => p2(x) - 4, szag: true, latszik: true, szin: SZ, nev: '2ˣ − 4', nevX: 2.75 },
    { k: 'g', f: (x) => Math.abs(p2(x) - 4), szin: 'kek', w: 7, nev: '|2ˣ − 4|', nevX: 3.05 }],
  vonalak: [{ k: 'a4', x1: -4, y1: 4, x2: 5, y2: 4, szin: 'piros' }, { k: 'k2', x1: -4, y1: 2, x2: 5, y2: 2, szin: 'zold', szag: false }],
  pontok: [{ k: 't', x: 2, y: 0, szin: 'piros', cimke: '(2; 0)', fent: false }, { k: 'b1', x: 1, y: 2, szin: 'zold' }, { k: 'b2', x: Math.log2(6), y: 2, szin: 'zold' },
    { k: 'c', x: 3, y: 4, szin: 'piros', cimke: '(3; 4)', bal: true }] });

module.exports = {
  id: 'erettsegi_8_3_emelt_fuggvenytranszformaciok',
  course: 'Érettségi · Emelt szint · 8. Függvények',
  lesson: 'Függvénytranszformációk – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az emelt szintű folytatás: tükrözések, vízszintes nyújtás, abszolútérték és a transzformációk sorrendje.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Hány megoldása van az abszolútérték x négyzet mínusz 2x mínusz 3 egyenlő 4 egyenletnek? Sokan kettőt mondanak. Tényleg csak kettő?',
      show: [{ t: 'iras', text: '|x² − 2x − 3| = 4', at: 0.25 }, { t: 'iras', text: 'hány megoldás?', at: 0.55 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Gondolkodj rajta! A videóban megkapod a választ, egy grafikonnal.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: tükrözés a tengelyekre, vízszintes nyújtás, a külső és a belső abszolútérték, a transzformációk sorrendje, és hogyan változik az értelmezési tartomány és az értékkészlet.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Tükrözések: −f(x), f(−x)', szo: 'tükrözés' },
        { html: 'Vízszintes nyújtás: f(cx)', szo: 'vízszintes' },
        { html: '|f(x)| és f(|x|)', szo: 'abszolútérték' },
        { html: 'A sorrend', szo: 'sorrendje' },
        { html: 'Értelmezési tartomány, értékkészlet', szo: 'értékkészlet' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 8.3', title: 'Függvénytranszformációk – emelt szint', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten a középszintű eltolásokat és nyújtásokat már alapnak veszik. Ha azok bizonytalanok, nézd meg előbb a középszintű videót!',
        show: kiemelt('purple', 'Alap', 'f(x) + c,   f(x − u),   c · f(x),   csúcspontos alak   –   lásd a középszintű videót') },
      { say: 'Új a két tükrözés: mínusz f x és f mínusz x. És a vízszintes nyújtás, az f c-szer x.', show: sor('blue', '1', 'tükrözések: −f(x), f(−x);   vízszintes nyújtás: f(cx)') },
      { say: 'A 2024-es vizsgaleírás külön kiemeli az abszolútérték f x-et. Ebből jön a klasszikus kérdés: hány megoldása van egy egyenletnek a paramétertől függően?', show: sor('purple', '2', '|f(x)| (2024 óta kiemelt),   f(|x|),   megoldásszám paraméterrel') },
      { say: 'És a sorrend: ha több transzformáció jön egymás után, nem mindegy, melyik az első.', show: sor('indigo', '3', 'több transzformáció: a sorrend számít') },
      { say: 'Végül: hogyan változik az értelmezési tartomány és az értékkészlet. Ezt gyakran részkérdésként kérdezik.', show: sor('green', '4', 'értelmezési tartomány és értékkészlet a transzformáció után') },
    ] },
    // 3
    { kicker: 'Ismétlés', title: 'Egy pont útja', steps: [
      { say: 'Minden transzformációt egyetlen szabállyal követhetsz: hová kerül a grafikon egy pontja? Az általános alak: a-szor f b-szer x mínusz u, plusz v.',
        show: telj(kiemelt('purple', 'Általános alak', `g(x) = a · f(b(x − u)) + v:      (x; y)  ⟶  (x / b + u;   a · y + v)`)) },
      { say: 'A külső számok, az a és a v, az y-on hatnak, úgy, ahogy látod: szorzás, aztán hozzáadás.', show: sor('blue', 'K', 'külső: y ⟶ a · y + v   (egyenesen)') },
      { say: 'A belső számok, a b és az u, az x-en hatnak, fordítva: osztás b-vel, és u hozzáadása.', show: sor('purple', 'B', 'belső: x ⟶ x / b + u   (fordítva: osztás, nem szorzás)') },
      { say: 'Példa: a 2; 1 pont rajta van f grafikonján. Hová kerül a g x egyenlő 3-szor f x mínusz 1, plusz 2 grafikonján? Az x-hez 1-et adunk: 3. Az y-t háromszorozzuk és 2-t adunk hozzá: 5.',
        show: sor('green', '1', '(2; 1)  ⟶  (2 + 1;   3 · 1 + 2) = (3; 5)') },
      { say: 'Ellenőrzés: g 3 egyenlő 3-szor f 2, plusz 2. Az f 2 az 1, így 5. Stimmel.', show: ELL('g(3) = 3 · f(2) + 2 = 3 · 1 + 2 = 5 ✓') },
    ] },
    // 4
    { kicker: 'Tükrözés', title: 'Tükrözés az x tengelyre: −f(x)', steps: [
      { say: 'Kezdjük a külső mínusszal! A szaggatott görbe a 2 az x-ediken. A mínusz 2 az x-ediken minden értéket az ellentettjére vált.',
        show: [TX, sor('indigo', '1', `−f(x):   (x; y)  ⟶  (x; −y)`)] },
      { say: 'Az 1; 2 pontból 1; mínusz 2 lesz. Az egész görbe az x tengelyre tükröződik.', show: [cs('tx', { mutat: ['g', 'n+q1'] }), sor('red', '2', `${H(2, 'x')}:  (1; 2)  ⟶  ${'−' + H(2, 'x')}:  (1; −2)`)] },
      { say: 'Mi változik? A zérushelyek helyben maradnak. A minimumból maximum lesz, és a monotonitás megfordul: a növekvőből csökkenő lesz.', show: sor('purple', '3', 'zérushelyek: maradnak;   min ⟷ max;   növekvő ⟷ csökkenő') },
      { say: 'Az értékkészlet is tükröződik: a 2 az x-ediken pozitív, a mínusz 2 az x-ediken negatív értékeket vesz fel.', show: valasz('értékkészlet:   ]0; ∞[   ⟶   ]−∞; 0[') },
    ] },
    // 5
    { kicker: 'Tükrözés', title: 'Tükrözés az y tengelyre: f(−x)', steps: [
      { say: 'Most a belső mínusz: f mínusz x. Ez az x-et cseréli az ellentettjére, ezért az y tengelyre tükröz.',
        show: [TY, sor('indigo', '1', 'f(−x):   (x; y)  ⟶  (−x; y)')] },
      { say: 'A 2 a mínusz x-ediken az 1; 2 pontot a mínusz 1; 2 pontba viszi. Ez éppen az egyketted az x-ediken, egy csökkenő függvény.',
        show: [cs('ty', { mutat: ['g', 'n1+q1'] }), sor('blue', '2', `${H(2, '−x')} = ${H('(1/2)', 'x')}:   (1; 2)  ⟶  (−1; 2)`)] },
      { say: 'Az y tengelyen lévő pont helyben marad: a 0; 1.', show: [cs('ty', { mutat: ['m'] }), sor('purple', '3', 'az y tengellyel közös pont marad: (0; 1)')] },
      { say: 'Ha mindkét mínusz ott van, mínusz f mínusz x, akkor mindkét koordináta előjelet vált: ez tükrözés az origóra.',
        show: [cs('ty', { mutat: ['o', 'n2+q2'] }), sor('green', '4', `−f(−x):   (x; y) ⟶ (−x; −y),   tükrözés az origóra`)] },
      { say: 'Ebből jön a paritás: páros a függvény, ha f mínusz x egyenlő f x, páratlan, ha mínusz f mínusz x egyenlő f x. Vigyázz: a gyök mínusz x is értelmes, csak az x legfeljebb 0 lehet.',
        show: jegyzet('páros: f(−x) = f(x);   páratlan: −f(−x) = f(x);   √(−x): x ≤ 0') },
    ] },
    // 6
    { kicker: 'Belső szorzás', title: 'Vízszintes nyújtás: f(c · x)', steps: [
      { say: 'Jöjjön a belső szorzás! Legyen f x egyenlő x négyzet mínusz 4, a zérushelyei a mínusz 2 és a 2. Mit csinál vele az f 2x?',
        show: [CX, sor('indigo', '1', `f(x) = ${N('x')} − 4,   zérushelyek: ±2`)] },
      { say: 'Az f 2x egyenlő 4x négyzet mínusz 4. Ez ott nulla, ahol 2x egyenlő plusz-mínusz 2, vagyis x egyenlő plusz-mínusz 1. A zérushelyek a felükre kerültek!',
        show: [cs('cx', { mutat: ['g', 'n1+n2+u1+u2'] }), sor('blue', '2', `f(2x) = 4${N('x')} − 4:   2x = ±2  ⟶  x = ±1`)] },
      { say: 'Az f 2x tehát vízszintesen a felére nyomja össze a grafikont. Fordítva hat: kétszeres szorzó, fél szélesség.', show: sor('blue', '3', 'f(2x): összenyomás a <b>felére</b> (nem nyújtás 2-szeresére!)') },
      { say: 'Az f 0,5x pedig 2-szeresére nyújtja: a zérushelyek a mínusz 4-be és a 4-be kerülnek.', show: [cs('cx', { mutat: ['h', 'n3+n4+w1+w2'] }), sor('green', '4', 'f(0,5x):   0,5x = ±2  ⟶  x = ±4,   nyújtás 2-szeresére')] },
      { say: 'Az y tengelyen lévő pont, a 0; mínusz 4, helyben marad, és az értékkészlet nem változik.', show: [cs('cx', { mutat: ['m'] }), kiemelt('purple', 'f(c · x)   (c &gt; 0)', '(x; y) ⟶ (x / c; y):   c &gt; 1 összenyomás,   0 &lt; c &lt; 1 nyújtás')] },
      { say: 'Ezért lesz a szinusz 2x periódusa pi: kétszer sűrűbb hullám. Ezt a trigonometriánál részletesen látod.', show: jegyzet('Periódus: f(cx) periódusa T / |c|, pl. sin(2x): π') },
    ] },
    // 7
    { kicker: 'Belső művelet', title: 'A csapda: emeld ki az x együtthatóját!', steps: [
      { say: 'Hol kezdődik a gyök alatt 2x plusz 4 görbéje? Sokan rávágják: a mínusz 4-nél, mert ott plusz 4 áll. Ez hibás!',
        show: [KIEM, cs('kiem', { mutat: ['r'] }), sor('red', '✗', '√(2x + 4):   „balra 4-gyel”?   Nem!')] },
      { say: 'Emeld ki az x együtthatóját: 2x plusz 4 egyenlő 2-szer x plusz 2. Most már látszik: összenyomás a felére, és eltolás balra 2-vel.',
        show: sor('blue', '1', '√(2x + 4) = √(2(x + 2)):   összenyomás felére, aztán balra 2-vel') },
      { say: 'A kezdőpont tehát a mínusz 2; 0. Ugyanezt adja a kérdés: mitől lesz nulla a gyök alatt? 2x plusz 4 egyenlő 0, x egyenlő mínusz 2.',
        show: [cs('kiem', { mutat: ['g', 'n+k'] }), sor('blue', '2', '2x + 4 = 0  ⟶  x = −2:   kezdőpont (−2; 0)')] },
      { say: 'Ellenőrzés egy másik ponttal: x egyenlő 0-nál gyök 4, az 2. A görbe átmegy a 0; 2 ponton.', show: [cs('kiem', { mutat: ['p'] }), ELL('√(2 · 0 + 4) = √4 = 2 ✓')] },
      { say: 'A szabály: f c-szer x plusz d-nél mindig emeld ki a c-t. Az eltolás d per c, nem d!', show: valasz('f(cx + d) = f(c(x + d/c)):   eltolás d/c-vel') },
    ] },
    // 8
    { kicker: 'Abszolútérték', title: 'A külső abszolútérték: |f(x)|', steps: [
      { say: 'A 2024-es vizsgaleírás kiemelt eleme: az abszolútérték f x. Vegyük az x négyzet mínusz 2x mínusz 3 parabolát. Csúcspontos alakban x mínusz 1 a négyzeten mínusz 4: a csúcs az 1; mínusz 4.',
        show: [ABS, sor('indigo', '1', `f(x) = ${N('x')} − 2x − 3 = ${N('(x − 1)')} − 4`)] },
      { say: 'Az abszolútérték a nemnegatív értékeket változatlanul hagyja. Ahol a grafikon az x tengely felett van, ott marad.', show: sor('blue', '2', 'ahol f(x) ≥ 0:   marad') },
      { say: 'Ahol negatív, ott az ellentettjét veszi: az x tengely alatti részt felhajtjuk. A csúcsból, az 1; mínusz 4-ből, 1; 4 lesz.',
        show: [cs('abs', { mutat: ['g', 'n+c1'] }), sor('blue', '3', 'ahol f(x) &lt; 0:   felhajtjuk,   (1; −4) ⟶ (1; 4)')] },
      { say: 'A zérushelyeknél, a mínusz 1-nél és a 3-nál, töréspont keletkezik. A régi minimumból helyi maximum lett.', show: [cs('abs', { mutat: ['t1+t2'] }), sor('purple', '4', 'töréspontok: −1 és 3;   (1; 4): helyi maximum')] },
      { say: 'Az értékkészlet: a 0-tól végtelenig. Abszolútértéknél az értékkészlet mindig nemnegatív.', show: valasz('|f| értékkészlete:   [0; ∞[') },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'Hány megoldás? A videó eleji kérdés', steps: [
      { say: 'És itt a videó eleji kérdés! Hány megoldása van az abszolútérték x négyzet mínusz 2x mínusz 3 egyenlő k egyenletnek? A grafikonon vízszintes egyeneseket húzunk: annyi megoldás van, ahány közös pont.',
        show: [PAR, sor('indigo', '❓', '|x² − 2x − 3| = k:   hány közös pontja van az y = k egyenessel?')] },
      { say: 'Ha k negatív, nincs közös pont, nincs megoldás. Ha k egyenlő 0, két megoldás van: a mínusz 1 és a 3.', show: [cs('par', { mutat: ['k0', 'a1+a2'] }), sor('red', '1', 'k &lt; 0: 0 megoldás;      k = 0: 2 megoldás')] },
      { say: 'Ha k 0 és 4 között van, például 2, az egyenes négy pontban metszi: 4 megoldás.', show: [cs('par', { mutat: ['k2', 'b0+b1+b2+b3'] }), sor('green', '2', '0 &lt; k &lt; 4: 4 megoldás')] },
      { say: 'Ha k egyenlő 4, az egyenes a felhajtott csúcsot érinti: 3 megoldás! Ez a válasz a fejtörőre: nem kettő, hanem három.',
        show: [cs('par', { mutat: ['k4', 'c0+c1+c2'] }), sor('red', '3', 'k = 4: <b>3 megoldás</b>:   x = 1   és   x = 1 ± 2√2')] },
      { say: 'Ellenőrzés: az x egyenlő 1-nél 1 mínusz 2 mínusz 3, az mínusz 4, abszolútértéke 4. A másik kettő az x négyzet mínusz 2x mínusz 7 egyenlő 0 egyenletből jön.',
        show: ELL(`|1 − 2 − 3| = 4 ✓      ${N('x')} − 2x − 3 = 4  ⟶  x = 1 ± 2√2`) },
      { say: 'Ha k nagyobb 4-nél, megint 2 megoldás van.', show: [cs('par', { mutat: ['k6', 'd0+d1'] }), valasz('k &lt; 0: 0   k = 0: 2   0 &lt; k &lt; 4: 4   k = 4: 3   k &gt; 4: 2')] },
    ] },
    // 10
    { kicker: 'Abszolútérték', title: 'A belső abszolútérték: f(|x|)', steps: [
      { say: 'Most az abszolútérték belül van: f abszolútérték x. Legyen f x egyenlő x négyzet mínusz 4x. Az f abszolútérték x egyenlő x négyzet mínusz 4-szer abszolútérték x.',
        show: [FABS, sor('indigo', '1', `f(x) = ${N('x')} − 4x   ⟶   f(|x|) = ${N('x')} − 4|x|`)] },
      { say: 'Ha x nemnegatív, az abszolútérték x maga az x: a jobb oldali rész marad.', show: [cs('fabs', { mutat: ['j', 'c0'] }), sor('blue', '2', 'x ≥ 0:   f(|x|) = f(x),   a jobb oldal marad')] },
      { say: 'Ha x negatív, f mínusz x-et kapjuk: a bal oldalra a jobb oldal tükörképe kerül. Az eredeti bal oldal eltűnik! A 2; mínusz 4 pontból mínusz 2; mínusz 4 lesz.',
        show: [cs('fabs', { mutat: ['b', 'n+c1'] }), sor('blue', '3', 'x &lt; 0:   a jobb oldal tükörképe,   (2; −4) ⟶ (−2; −4)')] },
      { say: 'Az f abszolútérték x mindig páros függvény: a grafikonja szimmetrikus az y tengelyre.', show: sor('purple', '4', 'f(|x|) mindig <b>páros</b>: f(|−x|) = f(|x|)') },
      { say: 'Ne keverd össze a kettőt! Az abszolútérték f x-nél az x tengely alatti részt hajtjuk fel. Az f abszolútérték x-nél a jobb oldalt tükrözzük balra.',
        show: telj(kiemelt('amber', 'A különbség', '|f(x)|:  az x tengely <b>alatti</b> rész felhajlik          f(|x|):  a <b>jobb oldal</b> tükröződik balra')) },
    ] },
    // 11
    { kicker: 'A sorrend', title: 'A külső műveletek sorrendje', steps: [
      { say: 'A sorrend is számít! Nézzük a 2 az x-ediken függvényt. Először tükrözzük az x tengelyre, aztán toljuk fel 3-mal: mínusz 2 az x-ediken plusz 3.',
        show: [SORR, cs('sorr', { mutat: ['g', 'a3', 'p1'] }), sor('blue', '1', `tükrözés, aztán fel 3:   −${H(2, 'x')} + 3,   aszimptota y = 3`)] },
      { say: 'Most fordítva: előbb feltoljuk 3-mal, aztán tükrözzük. Mínusz, zárójelben 2 az x-ediken plusz 3. Ez mínusz 2 az x-ediken mínusz 3: egészen más görbe!',
        show: [cs('sorr', { mutat: ['h', 'am', 'p2'] }), sor('red', '2', `fel 3, aztán tükrözés:   −(${H(2, 'x')} + 3) = −${H(2, 'x')} − 3`)] },
      { say: 'A szabály: a képletben a szorzás előbb jön, mint az összeadás. Ezért mínusz f x plusz 3-nál előbb tükrözünk, aztán tolunk.', show: sor('purple', '3', '−f(x) + 3:   előbb tükrözés, aztán eltolás') },
      { say: 'Ugyanez az abszolútértékkel: abszolútérték f x mínusz 2-nél előbb felhajtunk, aztán tolunk lefelé. Az abszolútérték f x mínusz 2-nél előbb tolunk, aztán hajtunk fel.',
        show: sor('indigo', '4', '|f(x)| − 2:  felhajt, le 2      |f(x) − 2|:  le 2, felhajt') },
      { say: 'Ellenőrzés a 0-nál: mínusz 1 plusz 3, az 2. És mínusz 1 mínusz 3, az mínusz 4. A két görbe tényleg különbözik.', show: ELL(`x = 0:   −1 + 3 = 2,      −1 − 3 = −4`) },
    ] },
    // 12
    { kicker: 'A sorrend', title: 'A biztos recept', steps: [
      { say: 'Ha egy képletben sok transzformáció van, ebben a sorrendben haladj: először a belsők, aztán a külsők.',
        show: telj(kiemelt('purple', 'Recept:   a · f(b(x − u)) + v', 'belülről kifelé: <b>1.</b> belső nyújtás, tükrözés  <b>2.</b> belső eltolás  <b>3.</b> külső nyújtás, tükrözés  <b>4.</b> külső eltolás')) },
      { say: 'Első lépés: a belső szorzó, a b. Osztunk vele vízszintesen; ha negatív, az y tengelyre is tükrözünk.', show: sor('blue', '1', 'f(x) ⟶ f(bx):   vízszintesen 1/b-szeresére   (b &lt; 0: tükrözés az y tengelyre)') },
      { say: 'Második: a belső eltolás. Ehhez kell a kiemelt alak!', show: sor('blue', '2', 'f(bx) ⟶ f(b(x − u)):   eltolás u-val vízszintesen') },
      { say: 'Harmadik: a külső szorzó, az a. Negatívnál tükrözés az x tengelyre.', show: sor('purple', '3', '⟶ a · f(b(x − u)):   függőlegesen a-szorosára   (a &lt; 0: tükrözés az x tengelyre)') },
      { say: 'Végül a külső eltolás, a v.', show: sor('purple', '4', '⟶ a · f(b(x − u)) + v:   eltolás v-vel függőlegesen') },
      { say: 'A belső és a külső lépések függetlenek egymástól, így a pontok útja mindig követhető.', show: jegyzet('Bizonytalan vagy? Kövess egyetlen pontot!') },
    ] },
    // 13
    { kicker: 'Példa', title: 'Egy lánc lépésről lépésre', steps: [
      { say: 'Nézzük a k x egyenlő mínusz gyök alatt 2x plusz 4, plusz 3 függvényt! A gyök alatt 2x plusz 4 grafikonját már ismerjük: a mínusz 2; 0-ból indul.',
        show: [LANC, sor('indigo', '1', 'k(x) = −√(2x + 4) + 3,   alap: √(2x + 4),   kezdőpont (−2; 0)')] },
      { say: 'A külső mínusz az x tengelyre tükröz, a plusz 3 feltol. A kezdőpont a mínusz 2; 3 pontba kerül, és a görbe lefelé indul.',
        show: [cs('lanc', { mutat: ['g', 'n+k'] }), sor('blue', '2', 'tükrözés az x tengelyre, fel 3-mal:   (−2; 0) ⟶ (−2; 3)')] },
      { say: 'Az értelmezési tartomány: 2x plusz 4 legalább 0, vagyis x legalább mínusz 2. Az értékkészlet: a gyök legalább 0, a mínusz gyök legfeljebb 0, plusz 3: legfeljebb 3.',
        show: sor('purple', '3', 'értelmezési tartomány: [−2; ∞[      értékkészlet: ]−∞; 3]') },
      { say: 'A zérushely: gyök alatt 2x plusz 4 egyenlő 3, 2x plusz 4 egyenlő 9, x egyenlő 2,5.', show: [cs('lanc', { mutat: ['z'] }), sor('green', '4', '√(2x + 4) = 3  ⟶  2x + 4 = 9  ⟶  x = 2,5')] },
      { say: 'Ellenőrzés: k 2,5 egyenlő mínusz gyök 9, plusz 3, az 0.', show: ELL('k(2,5) = −√9 + 3 = 0 ✓') },
    ] },
    // 14
    { kicker: 'Tartományok', title: 'Értelmezési tartomány és értékkészlet', steps: [
      { say: 'Gyakori kérdés: az f értelmezési tartománya a mínusz 2-től 6-ig, értékkészlete a mínusz 3-tól 5-ig tart. Mi lesz a transzformált függvényeké?',
        show: telj(kiemelt('purple', 'Adott', 'f értelmezési tartománya: [−2; 6],      értékkészlete: [−3; 5]')) },
      { say: 'A külső műveletek csak az értékkészletet változtatják. Mínusz 2-szer f x plusz 1: szorzás mínusz 2-vel, a végpontok helyet cserélnek: mínusz 10-től 6-ig. Plusz 1: mínusz 9-től 7-ig.',
        show: sor('blue', '1', '−2 · f(x) + 1:   [−3; 5] ⟶ [−10; 6] ⟶ értékkészlet: <b>[−9; 7]</b>') },
      { say: 'A belső műveletek csak az értelmezési tartományt. Az f x mínusz 3 3-mal jobbra tol: 1-től 9-ig.', show: sor('purple', '2', 'f(x − 3):   értelmezési tartomány: <b>[1; 9]</b>') },
      { say: 'Az f 2x a felére nyomja: mínusz 1-től 3-ig. Az f mínusz x tükröz: mínusz 6-tól 2-ig.', show: sor('purple', '3', 'f(2x):   <b>[−1; 3]</b>          f(−x):   <b>[−6; 2]</b>') },
      { say: 'Az abszolútérték f x: mivel az f felveszi a 0-t, a legkisebb érték 0, a legnagyobb az 5 és a mínusz 3 abszolútértéke közül a nagyobb, az 5.', show: sor('green', '4', '|f(x)|:   értékkészlet: <b>[0; 5]</b>') },
      { say: 'Röviden: a külső számok az értékkészletet, a belsők az értelmezési tartományt változtatják.', show: jegyzet('külső ⟶ értékkészlet;   belső ⟶ értelmezési tartomány') },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) Legyen f x egyenlő x négyzet mínusz 2x. Írd fel az f mínusz x és a mínusz f x képletét! b) Hány megoldása van az abszolútérték 2 az x-ediken mínusz 4 egyenlő k egyenletnek, k-tól függően? Állítsd meg a videót, és próbáld meg!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `a)  f(x) = ${N('x')} − 2x.   Írd fel f(−x) és −f(x) képletét!\nb)  Hány megoldása van a |${H(2, 'x')} − 4| = k egyenletnek a k valós paraméter függvényében?` }), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben x helyére mínusz x-et írunk: mínusz x a négyzeten az x négyzet, mínusz 2-szer mínusz x az plusz 2x.', show: sor('blue', 'a', `f(−x) = ${N('(−x)')} − 2 · (−x) = ${N('x')} + 2x`) },
      { say: 'A mínusz f x-nél az egészet szorozzuk mínusz 1-gyel: mínusz x négyzet plusz 2x.', show: sor('blue', '', `−f(x) = −(${N('x')} − 2x) = −${N('x')} + 2x`) },
      { say: 'Ellenőrzés x egyenlő 1-gyel: f mínusz 1 egyenlő 1 plusz 2, az 3, és tényleg 1 plusz 2. Mínusz f 1 egyenlő mínusz, mínusz 1, az 1, és mínusz 1 plusz 2 is 1.', show: ELL('f(−1) = 1 + 2 = 3 ✓      −f(1) = −(1 − 2) = 1 ✓') },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'A b) rész megoldása', steps: [
      { say: 'A b) részhez rajzoljuk meg a grafikont! A 2 az x-ediken mínusz 4 aszimptotája az y egyenlő mínusz 4, zérushelye a 2. Az x tengely alatti részt felhajtjuk: a bal oldali ág a 4-hez simul.',
        show: [EXPABS, cs('expabs', { mutat: ['g', 't', 'a4'] }), sor('indigo', '1', `|${H(2, 'x')} − 4|:   töréspont (2; 0),   balra az y = 4-hez simul`)] },
      { say: 'Ha k negatív, nincs megoldás. Ha k egyenlő 0, egy: az x egyenlő 2.', show: sor('red', '2', 'k &lt; 0: 0 megoldás;      k = 0: 1 megoldás') },
      { say: 'Ha k 0 és 4 között van, például 2, két megoldás van: egy a bal, egy a jobb ágon.', show: [cs('expabs', { mutat: ['k2', 'b1+b2'] }), sor('green', '3', '0 &lt; k &lt; 4: 2 megoldás')] },
      { say: 'Ha k legalább 4, csak a jobb ág metszi, mert a bal ág a 4-et soha nem éri el. Például k egyenlő 4-nél 2 az x-ediken egyenlő 8, x egyenlő 3.',
        show: [cs('expabs', { mutat: ['c'] }), sor('purple', '4', `k ≥ 4: 1 megoldás   (k = 4:  ${H(2, 'x')} = 8,  x = 3)`)] },
      { say: 'Összefoglalva: k negatív: 0, k egyenlő 0: 1, k 0 és 4 között: 2, k legalább 4: 1 megoldás.', show: valasz('k &lt; 0: 0      k = 0: 1      0 &lt; k &lt; 4: 2      k ≥ 4: 1') },
    ] },
    // 17
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Négy hiba, amit kerülj el! Az első: az f 2x-et 2-szeres nyújtásnak gondolják. Pedig összenyomás a felére.', show: sor('red', '1', 'f(2x): összenyomás a <b>felére</b>, nem nyújtás') },
      { say: 'A második: felcserélik a két tükrözést. A külső mínusz az x tengelyre, a belső az y tengelyre tükröz.', show: sor('red', '2', '−f(x): x tengelyre      f(−x): y tengelyre') },
      { say: 'A harmadik: az abszolútérték f x-nél a pozitív részt is megváltoztatják. Csak az x tengely alatti rész hajlik fel!', show: sor('red', '3', '|f(x)|: a pozitív rész <b>marad</b>, csak a negatív hajlik fel') },
      { say: 'A negyedik: elfelejtik a kiemelést. Az f 2x mínusz 6 3-mal tol jobbra, nem 6-tal.', show: sor('red', '4', 'f(2x − 6) = f(2(x − 3)):   jobbra <b>3</b>-mal, nem 6-tal') },
      { say: 'Mindegyiket elkapja egy pont behelyettesítése.', show: jegyzet('Egy pont behelyettesítése mindegyiket kiszűri!') },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A külső mínusz az x tengelyre, a belső az y tengelyre tükröz, a kettő együtt az origóra.', show: sor('blue', '1', '−f(x): x tengely      f(−x): y tengely      −f(−x): origó') },
      { say: 'Az f c-szer x fordítva hat: c nagyobb 1-nél összenyom. Kiemelés nélkül ne olvass le eltolást!', show: sor('purple', '2', 'f(cx): x ⟶ x / c;      f(cx + d) = f(c(x + d/c))') },
      { say: 'Az abszolútérték f x felhajtja a negatív részt, az f abszolútérték x a jobb oldalt tükrözi balra.', show: sor('green', '3', '|f(x)|: felhajtás      f(|x|): jobb oldal tükrözése, páros') },
      { say: 'A sorrend: belülről kifelé, a szorzás az összeadás előtt. A külsők az értékkészletet, a belsők az értelmezési tartományt változtatják.', show: sor('indigo', '4', 'sorrend: belső ⟶ külső;   külső: értékkészlet,   belső: értelmezési tartomány') },
      { say: 'A következő videóban emelt szintű feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
