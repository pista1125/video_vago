// Érettségi · 8. Függvények · 8.3 Függvénytranszformációk · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/08-fuggvenyek/03-fuggvenytranszformaciok (theory.tsx, examples.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18.
// Grafikonok: a közös ../../grafikon.js (G.koord) a ../abrak83.js kiegészítésével (szaggatott elmozdulás-nyíl).
// Minden transzformációnál: az eredeti grafikon szürkén, szaggatottan látszik, az új rajzolódik, a kiemelt pont mindkettőn ott van, köztük nyíl.
// Az alapfüggvények bemutatása a 8.2-é: itt csak építünk rájuk.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const T = require('../abrak83');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const XI = (i) => `x<sub>${i}</sub>`;
const SZ = '#8a94ad';                       // az eredeti (szaggatott) grafikon színe
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
// négyzetrácsos koordináta-rendszer bal hasábba: a magasság a tartományból jön, hogy a rács négyzetes legyen
const K = (id, leiras, from, to, lo, hi, o) => {
  const h = Math.round(((hi - lo) * 680) / (to - from)) + 70, sz = o.sz || Math.min(680, Math.round((680 * 760) / h));
  return { ...A.abra(id, T.graf({ from, to, lo, hi, h, sz, ...o }), leiras), bal: true, w: sz };
};
const ered = (k, x, y, cimke, o) => ({ k, x, y, cimke, szin: SZ, latszik: true, ...o });   // a kiinduló pont (szürke, látszik)

// ---- grafikonok ----
const FEL = K('fel', 'az x négyzet parabolája szaggatottan, a 2-vel feltolt és a 3-mal letolt parabola', -5, 5, -4, 7, {
  gorbek: [{ k: 'f', f: (x) => x * x, szag: true, latszik: true, szin: SZ, nev: 'x²', nevX: 1.2 },
    { k: 'g1', f: (x) => x * x + 2, szin: 'kek', nev: 'x² + 2', nevX: -1.6 },
    { k: 'g2', f: (x) => x * x - 3, szin: 'piros', nev: 'x² − 3', nevX: 2.3 }],
  pontok: [ered('o', 0, 0, '', {}), { k: 'p1', x: 0, y: 2, szin: 'kek', cimke: '(0; 2)', bal: true }, { k: 'p2', x: 0, y: -3, szin: 'piros', cimke: '(0; −3)', fent: false },
    ered('q0', 2, 4, '', {}), { k: 'q1', x: 2, y: 6, szin: 'kek', cimke: '(2; 6)' }],
  nyilak: [{ k: 'n1', x1: 0, y1: 0, x2: 0, y2: 2, szin: 'kek' }, { k: 'n2', x1: 0, y1: 0, x2: 0, y2: -3, szin: 'piros' }, { k: 'nq', x1: 2, y1: 4, x2: 2, y2: 6, szin: 'kek' }] });

const EXP = K('exp', 'a 2 az x-ediken görbéje szaggatottan, és a 3-mal letolt görbe az új aszimptotával', -4, 4, -4, 5, {
  gorbek: [{ k: 'f', f: (x) => Math.pow(2, x), szag: true, latszik: true, szin: SZ, nev: '2ˣ', nevX: 1.75 },
    { k: 'g', f: (x) => Math.pow(2, x) - 3, szin: 'kek', nev: '2ˣ − 3', nevX: 2.05 }],
  vonalak: [{ k: 'asz', x1: -4, y1: -3, x2: 4, y2: -3, szin: 'piros' }],
  pontok: [ered('o', 0, 1, '(0; 1)', { bal: true }), { k: 'p', x: 0, y: -2, szin: 'kek', cimke: '(0; −2)' }],
  nyilak: [{ k: 'n', x1: 0, y1: 1, x2: 0, y2: -2, szin: 'kek' }],
  feliratok: [{ k: 'aszn', x: -2.3, y: -2.5, s: 'y = −3', szin: 'piros' }] });

const VIZ = K('viz', 'az x négyzet parabolája szaggatottan, a 3-mal jobbra és a 3-mal balra tolt parabola', -6, 6, -1, 7, { sz: 720,
  gorbek: [{ k: 'f', f: (x) => x * x, szag: true, latszik: true, szin: SZ, nev: 'x²', nevX: -2.4 },
    { k: 'g1', f: (x) => (x - 3) * (x - 3), szin: 'kek', nev: '(x − 3)²', nevX: 3.9 },
    { k: 'g2', f: (x) => (x + 3) * (x + 3), szin: 'piros', nev: '(x + 3)²', nevX: -5.9 }],
  pontok: [ered('o', 0, 0, ''), { k: 'p1', x: 3, y: 0, szin: 'kek' }, { k: 'p2', x: -3, y: 0, szin: 'piros' },
    ered('q0', 2, 4, ''), { k: 'q1', x: 5, y: 4, szin: 'kek', cimke: '(5; 4)' }],
  nyilak: [{ k: 'n1', x1: 0, y1: 0, x2: 3, y2: 0, szin: 'kek' }, { k: 'n2', x1: 0, y1: 0, x2: -3, y2: 0, szin: 'piros' }, { k: 'nq', x1: 2, y1: 4, x2: 5, y2: 4, szin: 'kek' }] });

const GYOK = K('gyok', 'a négyzetgyök x görbéje szaggatottan, és a 4-gyel balra tolt görbe', -5, 5, -1, 4, {
  gorbek: [{ k: 'f', f: (x) => Math.sqrt(x), from: 0, szag: true, latszik: true, szin: SZ, nev: '√x', nevX: 3.2 },
    { k: 'g', f: (x) => Math.sqrt(x + 4), from: -4, szin: 'kek', nev: '√(x + 4)', nevX: 0.6 }],
  pontok: [ered('o', 0, 0, ''), { k: 'p', x: -4, y: 0, szin: 'kek' }],
  nyilak: [{ k: 'n', x1: 0, y1: 0, x2: -4, y2: 0, szin: 'kek' }] });

const NYUJT = K('nyujt', 'az abszolútérték x grafikonja szaggatottan, a 2-szeresére nyújtott és a felére összenyomott grafikon', -4, 4, -1, 6, {
  gorbek: [{ k: 'f', f: (x) => Math.abs(x), szag: true, latszik: true, szin: SZ, nev: '|x|', nevX: -3.9 },
    { k: 'g1', f: (x) => 2 * Math.abs(x), szin: 'kek', nev: '2|x|', nevX: 2.45 },
    { k: 'g2', f: (x) => 0.5 * Math.abs(x), szin: 'zold', nev: '0,5|x|', nevX: 3 }],
  pontok: [ered('q0', 2, 2, '(2; 2)', { bal: true }), { k: 'q1', x: 2, y: 4, szin: 'kek', cimke: '(2; 4)' }, { k: 'q2', x: 2, y: 1, szin: 'zold', cimke: '(2; 1)', fent: false },
    { k: 'o', x: 0, y: 0, szin: 'lila', cimke: '(0; 0) marad', fent: false }],
  nyilak: [{ k: 'n1', x1: 2, y1: 2, x2: 2, y2: 4, szin: 'kek' }, { k: 'n2', x1: 2, y1: 2, x2: 2, y2: 1, szin: 'zold' }] });

const TUKOR = K('tukor', 'az x négyzet parabolája szaggatottan, és a mínusz x négyzet, a tükörképe', -4, 4, -5, 5, {
  gorbek: [{ k: 'f', f: (x) => x * x, szag: true, latszik: true, szin: SZ, nev: 'x²', nevX: -3.2 },
    { k: 'g', f: (x) => -x * x, szin: 'piros', nev: '−x²', nevX: -1.6 }],
  pontok: [ered('q0', 2, 4, '(2; 4)'), { k: 'q1', x: 2, y: -4, szin: 'piros', cimke: '(2; −4)' }],
  nyilak: [{ k: 'n', x1: 2, y1: 4, x2: 2, y2: -4, szin: 'piros' }] });

const CSUCS = K('csucs', 'az x négyzet parabolája szaggatottan, és a 2-szer x mínusz 2 a négyzeten mínusz 3 parabola', -3, 5, -4, 6, {
  gorbek: [{ k: 'f', f: (x) => x * x, szag: true, latszik: true, szin: SZ, nev: 'x²', nevX: -2.4 },
    { k: 'g', f: (x) => 2 * (x - 2) * (x - 2) - 3, szin: 'kek', nev: 'g', nevX: 3.75 }],
  vonalak: [{ k: 'l1', x1: 2, y1: -3, x2: 3, y2: -3, szin: 'zold' }, { k: 'l2', x1: 3, y1: -3, x2: 3, y2: -1, szin: 'zold' },
    { k: 'ten', x1: 2, y1: -4, x2: 2, y2: 6, szin: 'lila' }],
  pontok: [ered('o', 0, 0, ''), { k: 'c', x: 2, y: -3, szin: 'kek', cimke: 'C(2; −3)', fent: false }, { k: 'p', x: 3, y: -1, szin: 'zold', cimke: '(3; −1)' }, { k: 'p2', x: 1, y: -1, szin: 'zold' }],
  nyilak: [{ k: 'n', x1: 0, y1: 0, x2: 2, y2: -3, szin: 'kek' }] });

const ALT = K('alt', 'az x négyzet mínusz 6x plusz 5 parabolája, csúcsa a 3; mínusz 4 pont, zérushelyei 1 és 5', -1, 7, -5, 6, {
  gorbek: [{ k: 'f', f: (x) => x * x, szag: true, latszik: true, szin: SZ, nev: 'x²', nevX: 1.6 },
    { k: 'g', f: (x) => x * x - 6 * x + 5, szin: 'kek', nev: 'f', nevX: 6.1 }],
  pontok: [ered('o', 0, 0, ''), { k: 'c', x: 3, y: -4, szin: 'kek', cimke: '(3; −4)', fent: false }, { k: 'z1', x: 1, y: 0, szin: 'piros', cimke: '1', bal: true }, { k: 'z2', x: 5, y: 0, szin: 'piros', cimke: '5' }],
  nyilak: [{ k: 'n', x1: 0, y1: 0, x2: 3, y2: -4, szin: 'kek' }] });

const LEOLV = K('leolv', 'egy V alakú grafikon, töréspontja az 1; mínusz 2 pont, és átmegy a 3; 2 ponton', -3, 5, -3, 6, {
  gorbek: [{ k: 'g', f: (x) => 2 * Math.abs(x - 1) - 2, szin: 'lila', latszik: true, nev: 'g', nevX: 3.6 }],
  vonalak: [{ k: 'l1', x1: 1, y1: -2, x2: 3, y2: -2, szin: 'zold' }, { k: 'l2', x1: 3, y1: -2, x2: 3, y2: 2, szin: 'zold' }],
  pontok: [{ k: 't', x: 1, y: -2, szin: 'kek', cimke: '(1; −2)', fent: false }, { k: 'p', x: 3, y: 2, szin: 'zold', cimke: '(3; 2)' }, { k: 'o', x: 0, y: 0, szin: 'piros', cimke: '(0; 0)', bal: true }] });

module.exports = {
  id: 'erettsegi_8_3_fuggvenytranszformaciok',
  course: 'Érettségi · 8. Függvények',
  lesson: 'Függvénytranszformációk',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a függvénytranszformációkról lesz szó: hogyan tolod, nyújtod a grafikont, és hogyan látod ezt a képletből.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Ha az x négyzet parabolát 3-mal jobbra tolod, a képlete x mínusz 3 a négyzeten lesz. Pedig a jobbra a pozitív irány! Miért mínusz, és miért nem x plusz 3 a négyzeten?',
      show: [{ t: 'iras', text: 'jobbra 3-mal:  (x − 3)²', at: 0.3 }, { t: 'iras', text: 'és nem (x + 3)² ?', at: 0.6 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Gondolkodj rajta! A videóban megkapod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: függőleges és vízszintes eltolás, nyújtás, a parabola csúcspontos alakja, és hogyan olvasod le a képletet a grafikonról.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Függőleges eltolás', szo: 'függőleges' },
        { html: 'Vízszintes eltolás', szo: 'vízszintes' },
        { html: 'Nyújtás, tükrözés', szo: 'nyújtás' },
        { html: 'Csúcspontos alak', szo: 'csúcspontos' },
        { html: 'Képlet a grafikonról', szo: 'leolvasod' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 8. Függvények · 8.3', title: 'Függvénytranszformációk', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A függvénytranszformációk szinte minden érettségin előjönnek, legtöbbször az első részben, 2-3 pontért.',
        show: kiemelt('blue', 'Szinte minden érettségin', 'I. rész: 2–4 pont;   II. rész: függvényvizsgálat, grafikus megoldás') },
      { say: 'Az egyik típus: válaszd ki a négy grafikon közül azt, amelyik a megadott függvényé.', show: sor('green', '1', 'melyik grafikon tartozik a képlethez?') },
      { say: 'A másik: ábrázold a függvényt egy adott intervallumon, például az x mínusz 1 a négyzetet a mínusz 1-től 2-ig.', show: sor('purple', '2', `ábrázolás intervallumon:   x ↦ ${N('(x − 1)')},   [−1; 2]`) },
      { say: 'A harmadik: add meg a minimum vagy a maximum helyét és értékét, vagy az értékkészletet. Ezt a csúcspontból látod.', show: sor('indigo', '3', 'szélsőérték helye és értéke, értékkészlet') },
      { say: 'Ezekhez nem kell értéktáblázat: elég ismerni az alapfüggvényeket, és tudni, mit csinál a képletben egy-egy szám.', show: jegyzet('Alapfüggvény + transzformáció = gyors, pontos vázlat, értéktáblázat nélkül.') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mi a függvénytranszformáció?', steps: [
      { say: 'Az alapfüggvényeket már ismered: x négyzet, abszolútérték x, gyök x, 2 az x-ediken. Ha a képletükbe beírunk egy számot, a grafikon elmozdul vagy megnyúlik.',
        show: kiemelt('blue', 'Függvénytranszformáció', 'Egy ismert függvény képletét egy számmal megváltoztatjuk, és megnézzük, hogyan változik a grafikonja.') },
      { say: 'Két fajtája van. A külső művelet a függvényértékkel, vagyis az y-nal történik: hozzáadunk vagy szorzunk.', show: sor('blue', 'K', `<b>külső</b>:   f(x) + c,   c · f(x)   –   az <b>y</b>-on hat`) },
      { say: 'A belső művelet az x-szel történik, a zárójelen belül: például x helyett x mínusz 3 kerül be.', show: sor('purple', 'B', `<b>belső</b>:   f(x − 3),   ${N('(x − 3)')}   –   az <b>x</b>-en hat`) },
      { say: 'Mindig egy jellegzetes pontot követünk: a parabolánál a csúcsot, az abszolútértéknél a töréspontot, a gyöknél a kezdőpontot.', show: sor('green', '•', 'követett pont: csúcs, töréspont, kezdőpont') },
      { say: 'Ha bizonytalan vagy, helyettesíts be ezt a pontot a képletbe. A behelyettesítés soha nem hazudik!', show: jegyzet('Bizonytalan vagy az irányban? Helyettesíts be egy pontot!') },
    ] },
    // 4
    { kicker: 'Külső művelet', title: 'Függőleges eltolás: f(x) + c', steps: [
      { say: 'Kezdjük az x négyzettel: ez a szaggatott parabola. A csúcsa az origó.', show: [FEL, sor('indigo', '1', `f(x) = ${N('x')},   csúcs: (0; 0)`)] },
      { say: 'Adjunk hozzá 2-t: g x egyenlő x négyzet plusz 2. Minden függvényérték 2-vel nagyobb lesz, ezért a parabola 2-vel feljebb kerül. A csúcs a 0; 2 pontba megy.',
        show: [cs('fel', { mutat: ['g1', 'n1+p1'] }), sor('blue', '2', `${N('x')} + 2:   felfelé 2-vel,   csúcs: (0; 2)`)] },
      { say: 'Nem csak a csúcs mozdul: minden pont. Az x egyenlő 2-nél 4 helyett 6 az érték. Az x nem változik, csak az y.',
        show: [cs('fel', { mutat: ['nq+q1'] }), sor('blue', '3', '(2; 4) ⟶ (2; 6):   az x marad, az y nő 2-vel')] },
      { say: 'Ha 3-at vonunk ki, a parabola 3-mal lejjebb kerül. A csúcs a 0; mínusz 3 pontba megy.',
        show: [cs('fel', { mutat: ['g2', 'n2+p2'] }), sor('red', '4', `${N('x')} − 3:   lefelé 3-mal,   csúcs: (0; −3)`)] },
      { say: 'A szabály: f x plusz c esetén minden pont c-vel feljebb kerül, ha c pozitív, és lejjebb, ha c negatív.', show: kiemelt('blue', 'f(x) + c', '(x; y) ⟶ (x; y + c):   c &gt; 0 felfelé,   c &lt; 0 lefelé') },
      { say: 'Az értelmezési tartomány nem változik, az értékkészlet eltolódik: az x négyzet plusz 2 értékkészlete a 2-től végtelenig tart.', show: sor('green', '5', `${N('x')} + 2 értékkészlete:   [2; ∞[`) },
    ] },
    // 5
    { kicker: 'Külső művelet', title: 'Eltolás és aszimptota', steps: [
      { say: 'Nézzük a 2 az x-ediken függvényt! A görbe a 0; 1 ponton megy át, és balra egyre jobban simul az x tengelyhez. Ez a vízszintes aszimptota.',
        show: [EXP, sor('indigo', '1', `f(x) = 2<sup>x</sup>:   (0; 1),   aszimptota: y = 0`)] },
      { say: 'Vonjunk ki 3-at: 2 az x-ediken mínusz 3. Az egész görbe 3-mal lejjebb kerül. A 0; 1 pontból 0; mínusz 2 lesz.',
        show: [cs('exp', { mutat: ['g', 'n+p'] }), sor('blue', '2', `2<sup>x</sup> − 3:   (0; 1) ⟶ (0; −2)`)] },
      { say: 'Az aszimptota is vele megy: az új aszimptota az y egyenlő mínusz 3 egyenes.',
        show: [cs('exp', { mutat: ['asz+aszn'] }), sor('red', '3', 'új aszimptota:   y = −3')] },
      { say: 'Ezért az értékkészlet is változik: a 2 az x-ediken mínusz 3 minden mínusz 3-nál nagyobb értéket felvesz, de a mínusz 3-at nem.', show: valasz('értékkészlet:   ]−3; ∞[') },
      { say: 'Ugyanígy: abszolútérték x plusz 4 minimuma 4 lesz, és a helye marad az x egyenlő 0.', show: jegyzet('|x| + 4:   minimum helye 0,   értéke 0 + 4 = 4') },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'Vízszintes eltolás: miért fordítva?', steps: [
      { say: 'És itt a videó eleji kérdés! Ha a parabolát 3-mal jobbra toljuk, miért x mínusz 3 a négyzeten lesz a képlet?',
        show: [VIZ, sor('indigo', '❓', `jobbra 3-mal:   ${N('(x − 3)')}  és nem  ${N('(x + 3)')}?`)] },
      { say: 'Kérdezd meg: hol lesz a csúcs? Az x négyzet ott a legkisebb, ahol a négyzetre emelt szám nulla. Az x mínusz 3 a négyzeten akkor nulla, ha x mínusz 3 egyenlő 0. Hozzáadok 3-at: x egyenlő 3.', show: [lev(N('(x − 3)'), '0', 'csak a 0 négyzete 0'), lev('x − 3', '0', '+ 3'), lev('x', '3')] },
      { say: 'A csúcs tehát az x egyenlő 3-hoz került: 3-mal jobbra.', show: [cs('viz', { mutat: ['g1', 'n1+p1'] }), sor('blue', '1', 'csúcs: (0; 0) ⟶ (3; 0),   jobbra 3-mal')] },
      { say: 'És minden más pont is: az x négyzet a 2-nél 4-et ad. Az új függvény ugyanezt a 4-et az 5-nél adja, mert 5 mínusz 3 az 2. Mindent 3-mal később ér el.',
        show: [cs('viz', { mutat: ['nq+q1'] }), sor('blue', '2', `${N('(5 − 3)')} = ${N('2')} = 4:   (2; 4) ⟶ (5; 4)`)] },
      { say: 'Az x plusz 3 a négyzeten a mínusz 3-nál lesz nulla, ezért az a parabola 3-mal balra kerül.', show: [cs('viz', { mutat: ['g2', 'n2+p2'] }), sor('red', '3', `${N('(x + 3)')}:   x = −3-nál nulla   ⟶   balra 3-mal`)] },
      { say: 'Ez a válasz a fejtörőre: a belső változás fordítva hat. Mínusz u esetén jobbra, plusz u esetén balra tolódik a grafikon.',
        show: valasz('f(x − u): jobbra u-val      f(x + u): balra u-val') },
    ] },
    // 7
    { kicker: 'Belső művelet', title: 'Mitől lesz nulla a zárójel?', steps: [
      { say: 'Hogy ne kelljen találgatni az előjellel, mindig ezt kérdezd: milyen x-re lesz nulla a zárójel belseje? Oda kerül a kiemelt pont.',
        show: [GYOK, kiemelt('purple', 'A kérdés', 'Milyen x-re lesz <b>nulla</b> a zárójel belseje?')] },
      { say: 'A gyök x a 0-ból indul. Mitől lesz nulla a gyök alatt az x plusz 4? x plusz 4 egyenlő 0. Kivonok 4-et: x egyenlő mínusz 4. A görbe tehát a mínusz 4-ből indul: 4-gyel balra tolódott.', show: [lev('x + 4', '0', '− 4'), lev('x', '−4', 'balra 4-gyel'), cs('gyok', { mutat: ['g', 'n+p'] })] },
      { say: 'Egy példa még: x mínusz 5 a négyzeten. A zárójel az 5-nél nulla: a csúcs az 5; 0 pont, jobbra 5-tel.', show: sor('blue', '•', `${N('(x − 5)')}:   nulla, ha x = 5   ⟶   jobbra 5-tel`) },
      { say: 'Az 1 per x mínusz 1 függvénynél a nevező az 1-nél nulla. Ott van a függőleges aszimptota: az x egyenlő 1 egyenes.', show: sor('purple', '•', '1 / (x − 1):   függőleges aszimptota: x = 1') },
      { say: 'Ellenőrzés a gyökre: a mínusz 4-et beírva gyök 0, az 0. Tényleg itt kezdődik a görbe.', show: ELL('√(−4 + 4) = √0 = 0 ✓') },
    ] },
    // 8
    { kicker: 'Külső művelet', title: 'Függőleges nyújtás: c · f(x)', steps: [
      { say: 'Most szorozzunk! A szaggatott vonal az abszolútérték x. Kiemelt pontnak a 2; 2 pontot választom.',
        show: [NYUJT, sor('indigo', '1', 'f(x) = |x|,   kiemelt pont: (2; 2)')] },
      { say: 'A 2-szer abszolútérték x minden függvényértéket megdupláz. A 2; 2 pontból 2; 4 lesz. A grafikon meredekebb, keskenyebb.',
        show: [cs('nyujt', { mutat: ['g1', 'n1+q1'] }), sor('blue', '2', '2|x|:   (2; 2) ⟶ (2; 4),   nyújtás 2-szeresére')] },
      { say: 'A 0,5-ször abszolútérték x minden értéket megfelez: 2; 2-ből 2; 1 lesz. A grafikon laposabb.',
        show: [cs('nyujt', { mutat: ['g2', 'n2+q2'] }), sor('green', '3', '0,5|x|:   (2; 2) ⟶ (2; 1),   összenyomás felére')] },
      { say: 'És az origó? Nulla kétszerese is nulla, ezért az x tengelyen lévő pontok, a zérushelyek, helyben maradnak.',
        show: [cs('nyujt', { mutat: ['o'] }), sor('purple', '4', 'c · 0 = 0:   a zérushelyek helyben maradnak')] },
      { say: 'A szabály: c-szer f x esetén az x marad, az y a c-szeresére változik. Ha c nagyobb 1-nél, nyújtás; ha 0 és 1 közötti, összenyomás.',
        show: kiemelt('blue', 'c · f(x)   (c &gt; 0)', '(x; y) ⟶ (x; c · y):   c &gt; 1 nyújtás,   0 &lt; c &lt; 1 összenyomás') },
    ] },
    // 9
    { kicker: 'Külső művelet', title: 'Negatív szorzó: tükrözés', steps: [
      { say: 'Mi történik, ha a szorzó negatív? Nézzük a mínusz x négyzetet! Minden függvényérték az ellentettjére vált.', show: [TUKOR, sor('indigo', '1', `−${N('x')}:   minden y az ellentettjére vált`)] },
      { say: 'A 2; 4 pontból 2; mínusz 4 lesz. A parabola az x tengelyre tükröződik, és lefelé nyílik.',
        show: [cs('tukor', { mutat: ['g', 'n+q1'] }), sor('red', '2', '(2; 4) ⟶ (2; −4):   tükrözés az x tengelyre')] },
      { say: 'A csúcs helyben marad, de a minimumból maximum lesz.', show: sor('purple', '3', 'csúcs: (0; 0), de most <b>maximum</b>') },
      { say: 'A mínusz 2 x négyzetben két dolog történik: nyújtás 2-szeresére és tükrözés az x tengelyre.', show: sor('blue', '4', `−2${N('x')}:   nyújtás 2-szeresére + tükrözés`) },
      { say: 'Negatív szorzónál tehát mindig van tükrözés is. Ha c negatív: nyújtás abszolútérték c-szeresére, és tükrözés az x tengelyre.', show: jegyzet('c &lt; 0:   nyújtás |c|-szeresére + tükrözés az x tengelyre') },
    ] },
    // 10
    { kicker: 'Összefoglalva', title: 'Az aranyszabály', steps: [
      { say: 'Foglaljuk össze egyetlen szabályban! Ami kívül van, az függőlegesen hat, és úgy, ahogy látod. Ami belül van, az vízszintesen, és fordítva.',
        show: telj(kiemelt('amber', 'Aranyszabály', '<b>külső</b> = függőleges, <b>egyenesen</b>          <b>belső</b> = vízszintes, <b>fordítva</b>')) },
      { say: 'f x plusz c: felfelé c-vel. Mínusz c: lefelé.', show: sor('blue', '1', 'f(x) + c   ⟶   felfelé c-vel   (− c: lefelé)') },
      { say: 'c-szer f x: függőleges nyújtás c-szeresére. Negatív c-nél tükrözés is.', show: sor('blue', '2', 'c · f(x)   ⟶   függőleges nyújtás c-szeresére   (c &lt; 0: tükrözés is)') },
      { say: 'f x mínusz u: jobbra u-val. Plusz u: balra. Itt fordított az irány!', show: sor('purple', '3', 'f(x − u)   ⟶   <b>jobbra</b> u-val   (x + u: <b>balra</b>)') },
      { say: 'És ha bizonytalan vagy: mitől lesz nulla a zárójel, és egy pont behelyettesítése.', show: jegyzet('Belső: „mitől nulla a zárójel?”   Mindig: egy pont behelyettesítése.') },
    ] },
    // 11
    { kicker: 'Több transzformáció', title: 'A parabola csúcspontos alakja', steps: [
      { say: 'Most egyszerre több transzformáció! Minden parabola felírható a-szor x mínusz u a négyzeten, plusz v alakban. Ez a csúcspontos alak.',
        show: [CSUCS, sor('indigo', '1', `g(x) = a${N('(x − u)')} + v`)] },
      { say: 'Nézzük a 2-szer x mínusz 2 a négyzeten mínusz 3 függvényt! Itt a egyenlő 2, u egyenlő 2, v egyenlő mínusz 3.', show: sor('blue', '2', `g(x) = 2${N('(x − 2)')} − 3:   a = 2,   u = 2,   v = −3`) },
      { say: 'Az u jobbra tol 2-vel, a v lefelé 3-mal. A csúcs tehát a 2; mínusz 3 pont.',
        show: [cs('csucs', { mutat: ['g', 'n+c'] }), sor('blue', '3', 'csúcs: (0; 0) ⟶ C(2; −3)')] },
      { say: 'Az a egyenlő 2 a nyújtás: ha a csúcstól 1-et lépsz jobbra, nem 1-et, hanem 2-t lépsz felfelé. Így kapod a 3; mínusz 1 pontot, és tükörképét, az 1; mínusz 1-et.',
        show: [cs('csucs', { mutat: ['l1', 'l2', 'p+p2'] }), sor('green', '4', 'a csúcstól 1-et oldalra ⟶ a-t felfelé:   (3; −1),  (1; −1)')] },
      { say: 'Ellenőrzés: g 3 egyenlő 2-szer 1, mínusz 3, az mínusz 1. Stimmel.', show: ELL('g(3) = 2 · 1 − 3 = −1 ✓') },
      { say: 'A szimmetriatengely az x egyenlő 2. Mivel a pozitív, a parabola felfelé nyílik: a minimum helye 2, értéke mínusz 3, az értékkészlet a mínusz 3-tól végtelenig.',
        show: [cs('csucs', { mutat: ['ten'] }), valasz('min. helye: 2,   értéke: −3,   értékkészlet: [−3; ∞[')] },
    ] },
    // 12
    { kicker: 'Több transzformáció', title: 'Általános alakból csúcspontos alakba', steps: [
      { say: 'Mi van, ha a parabolát x négyzet mínusz 6x plusz 5 alakban kapod? Teljes négyzetté alakítjuk.', show: [ALT, lev('f(x)', `${N('x')} − 6x + 5`, 'teljes négyzet')] },
      { say: 'Az x négyzet mínusz 6x az x mínusz 3 a négyzetéből jön, csak abban van még egy plusz 9. Ezt levonjuk: x mínusz 3 a négyzeten, mínusz 9, plusz 5.', show: lev('', `${N('(x − 3)')} − 9 + 5`, 'összevonás') },
      { say: 'Mínusz 9 plusz 5 az mínusz 4. Tehát f x egyenlő x mínusz 3 a négyzeten, mínusz 4.', show: lev('', `${N('(x − 3)')} − 4`) },
      { say: 'A csúcs: 3; mínusz 4. Jobbra 3, lefelé 4.', show: [cs('alt', { mutat: ['g', 'n+c'] }), sor('green', '•', 'csúcs: (3; −4),   minimum: −4')] },
    ] },
    // 13
    { kicker: 'Több transzformáció', title: 'Zérushelyek a csúcspontos alakból', steps: [
      { say: 'A zérushelyek is kijönnek ebből az alakból. x mínusz 3 a négyzeten mínusz 4 egyenlő 0. Hozzáadok 4-et: x mínusz 3 a négyzeten egyenlő 4.', show: [ALT, cs('alt', { mutat: ['g', 'c'] }), lev(`${N('(x − 3)')} − 4`, '0', '+ 4'), lev(N('(x − 3)'), '4', '√   (két előjel: ±)')] },
      { say: 'Gyököt vonok, két előjellel. Az első ág: x mínusz 3 egyenlő 2. Hozzáadok 3-at: x egyenlő 5.', show: [lev('x − 3', '2', '+ 3', { uj: true }), lev(XI(1), '5')] },
      { say: 'A második ág: x mínusz 3 egyenlő mínusz 2. Itt is hozzáadok 3-at: x egyenlő 1.', show: [lev('x − 3', '−2', '+ 3', { uj: true }), lev(XI(2), '1'), cs('alt', { mutat: ['z1+z2'] })] },
      { say: 'Ellenőrzés az eredeti alakban: f 1 egyenlő 1 mínusz 6 plusz 5, az 0. f 3 egyenlő 9 mínusz 18 plusz 5, az mínusz 4.', show: ELL('f(1) = 1 − 6 + 5 = 0 ✓      f(3) = 9 − 18 + 5 = −4 ✓') },
    ] },
    // 14
    { kicker: 'Fordított irány', title: 'Képlet a grafikonról', steps: [
      { say: 'Most fordítva: adott a grafikon, írd fel a képletét! Három lépés. Először: melyik család? Ez V alakú, tehát abszolútérték: a-szor abszolútérték x mínusz u, plusz v.',
        show: [LEOLV, sor('indigo', '1', 'V alak   ⟶   g(x) = a|x − u| + v')] },
      { say: 'Másodszor: a töréspont adja az eltolást. A töréspont az 1; mínusz 2, tehát u egyenlő 1, v egyenlő mínusz 2.',
        show: [cs('leolv', { mutat: ['t'] }), sor('blue', '2', 'töréspont (1; −2)   ⟶   u = 1,   v = −2')] },
      { say: 'Harmadszor: egy rácspont adja az a-t. A grafikon átmegy a 3; 2 ponton. Behelyettesítek: a-szor abszolútérték 3 mínusz 1, mínusz 2, egyenlő 2. A 3 mínusz 1 az 2, tehát 2a mínusz 2 egyenlő 2.', show: [cs('leolv', { mutat: ['p', 'l1', 'l2'] }), lev('a · |3 − 1| − 2', '2', '(3; 2) pont'), lev('2a − 2', '2', '+ 2')] },
      { say: 'Hozzáadok 2-t: 2a egyenlő 4. Osztok 2-vel: a egyenlő 2.', show: [lev('2a', '4', ': 2'), lev('a', '2')] },
      { say: 'A függvény: g x egyenlő 2-szer abszolútérték x mínusz 1, mínusz 2.', show: valasz('g(x) = 2|x − 1| − 2') },
      { say: 'Ellenőrzés egy harmadik ponttal: a grafikon átmegy az origón. g 0 egyenlő 2-szer 1, mínusz 2, az 0. Stimmel.', show: [cs('leolv', { mutat: ['o'] }), ELL('g(0) = 2 · |0 − 1| − 2 = 0 ✓')] },
    ] },
    // 15
    { kicker: 'Fordított irány', title: 'Minden alapfüggvénynek van egy névjegye', steps: [
      { say: 'Minden alapfüggvénynek van egy jellegzetes pontja vagy egyenese. Ebből olvasod le az eltolást.', show: kiemelt('blue', 'A névjegy', 'Ebből a pontból vagy egyenesből olvasod le az (u; v) eltolást.') },
      { say: 'A parabolánál a csúcs, az abszolútértéknél a töréspont: mindkettő az u; v pont.', show: sor('blue', '1', `a${N('(x − u)')} + v:   csúcs (u; v)        a|x − u| + v:   töréspont (u; v)`) },
      { say: 'A gyökfüggvénynél a kezdőpont az u; v.', show: sor('green', '2', 'a√(x − u) + v:   kezdőpont (u; v)') },
      { say: 'Az exponenciális függvénynél a vízszintes aszimptota: y egyenlő v.', show: sor('purple', '3', `2<sup>x − u</sup> + v:   vízszintes aszimptota y = v`) },
      { say: 'A fordított arányosságnál a két aszimptota metszéspontja az u; v.', show: sor('indigo', '4', 'a / (x − u) + v:   aszimptoták: x = u,   y = v') },
      { say: 'Az a-t mindig egy további, rácsponton átmenő pont adja.', show: jegyzet('Az a szorzót egy további rácspont behelyettesítése adja.') },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) Add meg az f x egyenlő x plusz 1 a négyzeten mínusz 4 függvény csúcspontját, értékkészletét és zérushelyeit! b) A gyök x grafikonját 2-vel jobbra és 1-gyel felfelé toljuk. Mi az új képlet? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: `a)  f(x) = ${N('(x + 1)')} − 4:   csúcspont, értékkészlet, zérushelyek?\nb)  A √x grafikonját 2-vel jobbra és 1-gyel felfelé toljuk. Mi az új függvény képlete?` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a zárójel a mínusz 1-nél nulla, kívül mínusz 4 áll: a csúcs a mínusz 1; mínusz 4. A parabola felfelé nyílik, az értékkészlet a mínusz 4-től végtelenig.',
        show: sor('blue', 'a', 'csúcs: (−1; −4),   értékkészlet: [−4; ∞[') },
      { say: 'A zérushelyeknél a függvény értéke 0: x plusz 1 a négyzeten mínusz 4 egyenlő 0. Hozzáadok 4-et: x plusz 1 a négyzeten egyenlő 4.', show: [lev(`${N('(x + 1)')} − 4`, '0', '+ 4'), lev(N('(x + 1)'), '4', '√   (két előjel: ±)')] },
      { say: 'Gyököt vonok, két előjellel: x plusz 1 egyenlő plusz-mínusz 2. Kivonok 1-et. 2 mínusz 1 az 1, mínusz 2 mínusz 1 az mínusz 3.', show: [lev('x + 1', '±2', '− 1'), lev('x', '−1 ± 2', `${XI(1)} = 1,   ${XI(2)} = −3`)] },
      { say: 'Ellenőrzés: f 1 egyenlő 4 mínusz 4, az 0, és f mínusz 3 egyenlő 4 mínusz 4, az is 0.', show: ELL('f(1) = 4 − 4 = 0 ✓      f(−3) = 4 − 4 = 0 ✓') },
      { say: 'A b) részben a jobbra 2 belül mínusz 2, a felfelé 1 kívül plusz 1: gyök alatt x mínusz 2, plusz 1. A kezdőpont a 2; 1, és tényleg: gyök 0 plusz 1 az 1.',
        show: sor('purple', 'b', 'g(x) = √(x − 2) + 1,      g(2) = √0 + 1 = 1 ✓') },
    ] },
    // 17
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: az f x mínusz 3-at balra tolják. Pedig jobbra kerül, mert a zárójel a 3-nál nulla.', show: sor('red', '1', 'f(x − 3): <b>jobbra</b> 3-mal, nem balra') },
      { say: 'A második: az x plusz 2 a négyzeten mínusz 1 csúcsát 2; mínusz 1-nek írják. A helyes: mínusz 2; mínusz 1.', show: sor('red', '2', `${N('(x + 2)')} − 1:   csúcs (<b>−2</b>; −1),   nem (2; −1)`) },
      { say: 'A harmadik: a külső számot vízszintes eltolásnak nézik. Az x négyzet plusz 2 felfelé tolódik, nem oldalra.', show: sor('red', '3', `${N('x')} + 2:   felfelé, nem oldalra`) },
      { say: 'A negyedik: a 2 x négyzetet szélesebbnek rajzolják. A 2-es szorzó nyújt: a parabola keskenyebb lesz.', show: sor('red', '4', `2${N('x')}:   keskenyebb (nyújtás), nem szélesebb`) },
      { say: 'Az ötödik: intervallumon ábrázolásnál túlrajzolják a grafikont, vagy nem számolják ki a végpontokat. Csak az adott intervallumon rajzolj!', show: sor('red', '5', 'intervallumon: a végpontokat is számold ki, és ne rajzolj túl!') },
      { say: 'Mindegyiket elkapja egy pont behelyettesítése!', show: jegyzet('Mindegyik hibát elkapja egy pont behelyettesítése!') },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Külső művelet: függőleges, egyenesen. f x plusz c felfelé tol, c-szer f x nyújt.', show: sor('blue', '1', 'külső:   f(x) + c ⟶ fel/le,      c · f(x) ⟶ nyújtás (c &lt; 0: tükrözés is)') },
      { say: 'Belső művelet: vízszintes, fordítva. f x mínusz u jobbra tol. Kérdezd meg: mitől lesz nulla a zárójel?', show: sor('purple', '2', 'belső:   f(x − u) ⟶ jobbra u-val   (mitől nulla a zárójel?)') },
      { say: 'A csúcspontos alakból mindent leolvasol: a csúcs u; v, a nyílásirányt az a előjele adja.', show: sor('green', '3', `a${N('(x − u)')} + v:   csúcs (u; v),   a &gt; 0: minimum v`) },
      { say: 'Grafikonról képlet: család, eltolás a névjegypontból, az a egy további pontból.', show: sor('indigo', '4', 'grafikon ⟶ képlet:   család, (u; v), a') },
      { say: 'És mindig egy pont behelyettesítése. A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Egy pont behelyettesítése mindig! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
