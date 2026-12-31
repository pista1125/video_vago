// Érettségi · Emelt szint · 8. Függvények · 8.4 Függvények jellemzése · EMELT TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/08-fuggvenyek/04-fuggvenyjellemzes (theory.tsx, emelt szakaszok)
// A középszintű tananyagra (../tananyag) épít, annak példáit nem ismétli. A deriválással végzett függvényvizsgálat a 10.3 videóban van.
// Párja: ../emelt_feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../grafikon');
const J = require('../abrak84');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const XI = (i) => `x<sub>${i}</sub>`;
const rel = (bal, jel, jobb, muv, o) => lev(bal, jobb, muv, { jel, ...o });   // levezetéssor más relációval: ≥, ≤, &lt;, &gt;, ≠
const K = (x, k) => `${x}<sup>${k}</sup>`;
const D = 'D<sub>f</sub>', R = 'R<sub>f</sub>';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 600 });

// ---- 3. dia: páros (x² − 3) és páratlan (x³ − 3x) függvény ----
const OP = { from: -3, to: 3, lo: -4, hi: 4, sz: 560 };
const PARITAS = J.bovit(G.koord({ ...OP,
  gorbek: [{ k: 'f', f: (x) => x * x - 3, szin: 'kek', nev: 'f', nevX: 2.45 }, { k: 'g', f: (x) => x ** 3 - 3 * x, szin: 'lila', nev: 'g', nevX: 2.05 }],
  pontok: [{ k: 'fa', x: 2, y: 1, szin: 'kek', cimke: '(2; 1)' }, { k: 'fb', x: -2, y: 1, szin: 'kek', cimke: '(−2; 1)', bal: true },
    { k: 'ga', x: 1, y: -2, szin: 'lila', cimke: '(1; −2)', fent: false }, { k: 'gb', x: -1, y: 2, szin: 'lila', cimke: '(−1; 2)', bal: true }],
  vonalak: [{ k: 'fv', x1: -2, y1: 1, x2: 2, y2: 1, szin: 'kek' }, { k: 'gv', x1: -1, y1: 2, x2: 1, y2: -2, szin: 'lila' }] }), '');

// ---- 6. dia: a törtrész-függvény, periódusa 1 ----
const OT = { from: -3, to: 3.6, lo: -1, hi: 2, sz: 600 };
const TORT = G.koord({ ...OT,
  gorbek: [-3, -2, -1, 0, 1, 2].map((k) => ({ k: 't' + (k + 3), f: (x) => x - Math.floor(x + 1e-12), from: k, to: k + 0.999, szin: 'lila', latszik: true })),
  pontok: [-3, -2, -1, 0, 1, 2].flatMap((k) => [{ k: 'a' + (k + 3), x: k, y: 0, szin: 'lila', latszik: true }, { k: 'b' + (k + 3), x: k + 1, y: 1, szin: 'lila', ures: true, latszik: true }]),
  sav: [{ k: 'per', x1: 0, x2: 1, szin: '#ffe39a' }] });

// ---- 7. dia: korlátosság: 6 / (x² + 3) és 2^x ----
const OK = { from: -5, to: 5, lo: -1, hi: 4, sz: 600 };
const KORLAT = G.koord({ ...OK,
  gorbek: [{ k: 'f', f: (x) => 6 / (x * x + 3), szin: 'lila', nev: 'f', nevX: 3.3 }, { k: 'e', f: (x) => 2 ** x, szin: 'zold', nev: '2ˣ', nevX: 1.3 }],
  pontok: [{ k: 'mx', x: 0, y: 2, szin: 'piros', cimke: '(0; 2)' }],
  vonalak: [{ k: 'fk', x1: -5, y1: 2, x2: 5, y2: 2, szin: 'piros' }, { k: 'ak', x1: -5, y1: 0, x2: 5, y2: 0, szin: 'kek', szag: true }] });

// ---- 9. dia: konvexitás: ½x² húrja fölötte, 2√x húrja alatta ----
const OV = { from: -3, to: 5, lo: -1, hi: 5, sz: 560 };
const KONVEX = J.bovit(G.koord({ ...OV,
  gorbek: [{ k: 'p', f: (x) => x * x / 2, from: -3, to: 3, szin: 'kek', nev: '½x²', nevX: 2.7 }, { k: 'q', f: (x) => 2 * Math.sqrt(x), from: 0, to: 5, szin: 'lila', nev: '2√x', nevX: 4.3 }] }),
J.reteg(OV, [{ k: 'hp', hur: [-2, 2, 2, 2], szin: 'piros' }, { k: 'hq', hur: [0, 0, 4, 4], szin: 'piros' }]));

// ---- 11–12. dia: teljes indokolt jellemzés: f(x) = 8 / (x² + 4) ----
const OJ = { from: -6, to: 6, lo: -1, hi: 3, sz: 620 };
const JELL = J.bovit(G.koord({ ...OJ,
  gorbek: [{ k: 'f', f: (x) => 8 / (x * x + 4), szin: 'lila', nev: 'f', nevX: 4 }],
  pontok: [{ k: 'mx', x: 0, y: 2, szin: 'piros', cimke: '(0; 2)' }, { k: 'p1', x: 2, y: 1, szin: 'kek', cimke: '(2; 1)' }, { k: 'p2', x: -2, y: 1, szin: 'kek', cimke: '(−2; 1)', bal: true }],
  vonalak: [{ k: 'fk', x1: -6, y1: 2, x2: 6, y2: 2, szin: 'piros' }] }),
J.reteg(OJ, [{ k: 'ry', ten: 'y', a: 0, b: 2, za: false, zb: true, szin: 'zold' },
  { k: 'm1', ten: 'x', a: -6, b: 0, zb: true, szin: 'zold' }, { k: 'm2', ten: 'x', a: 0, b: 6, za: true, szin: 'piros' }]));

module.exports = {
  id: 'erettsegi_8_4_emelt_fuggvenyjellemzes',
  course: 'Érettségi · Emelt szint · 8. Függvények',
  lesson: 'Függvények jellemzése – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az emelt szintű kiegészítő videó a függvények jellemzéséhez: négy új tulajdonság, és mindegyiket indokolni is kell.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Vannak páros függvények, és vannak páratlan függvények. De van-e olyan függvény, amely egyszerre páros és páratlan is?',
      show: [{ t: 'iras', text: 'páros  és  páratlan', at: 0.25 }, { t: 'iras', text: 'egyszerre?', at: 0.6 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A választ a videó elején megkapod, rögtön a paritás után.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: paritás, periodicitás, korlátosság, konvexitás, monotonitás a definíció alapján, és végül egy teljes, indokolt jellemzés.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Paritás', szo: 'paritás' }, { html: 'Periodicitás', szo: 'periodicitás' },
        { html: 'Korlátosság, konvexitás', szo: 'korlátosság' }, { html: 'Indokolt jellemzés', szo: 'indokolt' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 8. Függvények · 8.4', title: 'Függvények jellemzése – emelt szint', steps: [] },
    // 2
    { kicker: 'Emelt szinten', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Középszinten hat tulajdonságot néztünk: értelmezési tartomány, értékkészlet, zérushely, előjel, monotonitás, szélsőérték. Emelt szinten ez még négy taggal bővül.', show: kiemelt('purple', '6 + 4 tulajdonság', 'a középszintű hat mellé: <b>paritás, periodicitás, korlátosság, konvexitás</b>') },
      { say: 'Az emelt feladatsorokban gyakori, hogy több függvényt kell besorolni: melyik konvex, melyik korlátos, melyik monoton. Ez halmazábrán is jöhet.', show: sor('blue', '1', 'besorolás tulajdonságok szerint (akár halmazábrán)') },
      { say: 'És gyakori, hogy egy tulajdonságot igazolni kell: mutasd meg, hogy az értékkészlet ez és ez, vagy hogy a függvény sosem lépi át a korlátot.', show: sor('purple', '2', '„Igazolja, hogy …”: korlát, értékkészlet, paritás') },
      { say: 'Itt a puszta kijelentés kevés: rövid, pontos indoklás kell. A deriválással végzett vizsgálatot az analízis témakörben, a 10.3-as videóban tanulod. Ma deriválás nélkül dolgozunk.', show: jegyzet('Kijelentés + rövid indoklás!   A deriválásos vizsgálat: 10.3 videó.') },
    ] },
    // 3
    { kicker: 'Paritás', title: 'Páros és páratlan függvény', steps: [
      { say: 'Egy függvény páros, ha minden x-re f mínusz x egyenlő f x. A grafikonja az y tengelyre szimmetrikus. Például x négyzet mínusz 3: a 2-nél és a mínusz 2-nél is 1 az értéke.',
        show: [GR('gp', PARITAS, 'páros és páratlan függvény grafikonja', 560), cs('gp', { mutat: ['f', 'fa', 'fb', 'fv'] }), kiemelt('blue', 'Páros', 'f(−x) = f(x)  ⟶  tükrös az <b>y tengelyre</b>')] },
      { say: 'Páratlan, ha f mínusz x egyenlő mínusz f x. A grafikonja az origóra szimmetrikus. Például x a köbön mínusz 3x: az 1-nél mínusz 2, a mínusz 1-nél plusz 2.',
        show: [cs('gp', { mutat: ['g', 'ga', 'gb', 'gv'] }), kiemelt('purple', 'Páratlan', 'f(−x) = −f(x)  ⟶  tükrös az <b>origóra</b>')] },
      { say: 'De van egy előfeltétel, amit sokan elfelejtenek: az értelmezési tartománynak szimmetrikusnak kell lennie az origóra. Ha x benne van, a mínusz x is legyen benne!', show: sor('red', '!', `előfeltétel: ha x ∈ ${D}, akkor −x ∈ ${D}`) },
      { say: 'A páros név onnan jön, hogy a páros kitevős hatványok párosak, a páratlan kitevősek páratlanok.', show: jegyzet(`${N('x')}, ${K('x', 4)}, |x|: páros;   x, ${K('x', 3)}, 1/x: páratlan.`) },
    ] },
    // 4
    { kicker: 'Paritás', title: 'Paritásvizsgálat három lépésben', steps: [
      { say: 'A paritásvizsgálat három lépés. Első: szimmetrikus-e az értelmezési tartomány? Második: számold ki f mínusz x-et. Harmadik: ha egyik sem, adj ellenpéldát.', show: kiemelt('purple', 'Három lépés', '1. D szimmetrikus?   2. f(−x) kiszámítása   3. ha egyik sem: <b>ellenpélda</b>') },
      { say: 'f x egyenlő x a negyediken mínusz 3x négyzet plusz 2. Beírom az x helyére a mínusz x-et. Mínusz x a negyediken ugyanaz, mint x a negyediken, és a négyzetnél is. Visszakaptuk f x-et: a függvény páros.', show: [lev('f(−x)', `${K('(−x)', 4)} − 3${N('(−x)')} + 2`, 'páros kitevő: eltűnik a −'), lev('', `${K('x', 4)} − 3${N('x')} + 2`), lev('', 'f(x)', '<b>páros</b>')] },
      { say: 'g x egyenlő x a köbön mínusz 9x. g mínusz x: mínusz x a köbön, mínusz 9-szer mínusz x. Ez mínusz x a köbön plusz 9x, és ez éppen mínusz g x: páratlan.', show: [lev('g(−x)', `${K('(−x)', 3)} − 9 · (−x)`, 'páratlan kitevő: marad a −', { uj: true, tone: 'purple' }), lev('', `−${K('x', 3)} + 9x`, null, { tone: 'purple' }), lev('', '−g(x)', '<b>páratlan</b>', { tone: 'purple' })] },
      { say: 'h x egyenlő x négyzet plusz x. h 1 egyenlő 2, h mínusz 1 egyenlő 0. Ez se nem egyenlő, se nem ellentett: ez az ellenpélda, a függvény se nem páros, se nem páratlan.', show: sor('green', '•', `h(x) = ${N('x')} + x:   h(1) = 2,   h(−1) = 0   ⟶   egyik sem (ellenpélda)`) },
      { say: 'És az x négyzet a mínusz 2-től 3-ig tartó intervallumon? Számolni sem kell: a 3 benne van, a mínusz 3 nincs. Az értelmezési tartomány nem szimmetrikus, ezért egyik sem.', show: sor('red', '•', `${N('x')},  x ∈ [−2; 3]:   3 ∈ D, de −3 ∉ D   ⟶   egyik sem`) },
    ] },
    // 5
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: páros és páratlan?', steps: [
      { say: 'És itt a videó eleji kérdés! Lehet-e egy függvény egyszerre páros és páratlan?', show: sor('blue', '❓', 'f(−x) = f(x)   és   f(−x) = −f(x)   egyszerre?') },
      { say: 'Ha mindkettő igaz, akkor f x egyenlő mínusz f x. Hozzáadok f x-et: 2-szer f x egyenlő 0. Osztok 2-vel: f x egyenlő 0, minden x-re.', show: [lev('f(x)', '−f(x)', '+ f(x)'), lev('2f(x)', '0', ': 2'), lev('f(x)', '0', 'minden x-re')] },
      { say: 'Tehát van ilyen, de csak egy: az azonosan nulla függvény, szimmetrikus értelmezési tartományon.', show: valasz('Egyszerre páros és páratlan: csak az <b>f(x) = 0</b> függvény') },
      { say: 'Egy hasznos következmény: ha egy páratlan függvény a 0-ban értelmezett, akkor f 0 egyenlő 0. Ezért például x a köbön plusz 1 biztosan nem páratlan, hiszen a 0-ban 1.', show: jegyzet(`Páratlan és 0 ∈ D ⟶ f(0) = 0.   Ezért ${K('x', 3)} + 1 nem páratlan: f(0) = 1.`) },
    ] },
    // 6
    { kicker: 'Periodicitás', title: 'Periodikus függvény', steps: [
      { say: 'Egy függvény periodikus, ha van olyan pozitív T szám, amellyel eltolva a grafikon önmagába megy: minden x-re f x plusz T egyenlő f x.',
        show: [GR('gt', TORT, 'a törtrész-függvény fűrészfog alakú grafikonja', 600), kiemelt('purple', 'Periodikus', 'van T &gt; 0:   f(x + T) = f(x)   minden x-re')] },
      { say: 'Ez itt a törtrész-függvény: minden számhoz a törtrészét rendeli. A 2,3-hoz a 0,3-et. A grafikonja fűrészfog: egységenként ismétlődik. A legkisebb pozitív periódusa 1.', show: [cs('gt', { mutat: ['per'] }), sor('blue', '1', '{x} = x − [x]:   {2,3} = 0,3;   legkisebb pozitív periódus: T = 1')] },
      { say: 'A szinusz és a koszinusz periódusa 2 pi, a tangensé pi. Ezeket a trigonometria témakörben részletesen tanulod.', show: sor('green', '2', 'sin x, cos x: T = 2π;      tg x: T = π   (trigonometria)') },
      { say: 'Ha a változót c-vel szorzod, a periódus c abszolút értékével osztódik. A szinusz 3x periódusa 2 pi per 3.', show: sor('amber', '3', `f(cx) periódusa:  ${tort('T', '|c|')};    sin 3x:  ${tort('2π', '3')}`) },
      { say: 'És egy gyors, biztos indoklás: szigorúan monoton függvény sosem periodikus, hiszen egy értéket csak egyszer vesz fel.', show: jegyzet('Szigorúan monoton függvény <b>soha</b> nem periodikus!') },
    ] },
    // 7
    { kicker: 'Korlátosság', title: 'Alsó és felső korlát', steps: [
      { say: 'Egy függvény alulról korlátos, ha van olyan k szám, amelynél sosem kisebb. Felülről korlátos, ha van olyan K szám, amelynél sosem nagyobb. Ha mindkettő, akkor korlátos.',
        show: [GR('gk', KORLAT, 'korlátos és alulról korlátos függvények', 600), kiemelt('purple', 'Korlátos', 'k ≤ f(x) ≤ K   minden x ∈ D-re')] },
      { say: 'Ez a függvény a 6 per x négyzet plusz 3. A nevező legalább 3, ezért a tört legfeljebb 2. És mindig pozitív. Tehát 0 és 2 közé esik: korlátos.', show: [cs('gk', { mutat: ['f', 'fk', 'ak', 'mx'] }), sor('blue', '1', `${N('x')} + 3 ≥ 3   ⟶   0 &lt; ${tort('6', `${N('x')} + 3`)} ≤ 2`)] },
      { say: 'A 2-t felveszi a 0-ban, ez a maximum. A 0-t viszont sosem éri el, csak közelít hozzá: alsó korlát, de nem minimum.', show: sor('purple', '2', 'maximum: 2 (x = 0-ban);   alsó korlát: 0, de minimum <b>nincs</b>') },
      { say: 'A 2 az x-ediken is ilyen: alulról korlátos, mert mindig pozitív, de minimuma nincs. Felülről pedig nem korlátos.', show: [cs('gk', { mutat: ['e'] }), sor('green', '3', '2<sup>x</sup> &gt; 0:  alulról korlátos, minimum nincs;  felülről nem korlátos')] },
      { say: 'A korlát tehát nem ugyanaz, mint a szélsőérték! Ha van minimum, akkor van alsó korlát is. Fordítva nem mindig.', show: jegyzet('Van minimum ⟶ alulról korlátos.   Alulról korlátos ⟶ minimum <b>nem biztos</b>!') },
    ] },
    // 8
    { kicker: 'Korlátosság', title: 'Korlát és értékkészlet algebrai úton', steps: [
      { say: 'Igazoljuk, hogy f x egyenlő 2x négyzet plusz 5, per x négyzet plusz 1 korlátos, és adjuk meg az értékkészletét! Az ötlet: a számlálóból leválasztjuk a nevező kétszeresét. 2x négyzet plusz 5 egyenlő 2-szer x négyzet plusz 1, plusz 3. A tört így 2 plusz 3 per x négyzet plusz 1.', show: [lev('f(x)', tort(`2${N('x')} + 5`, `${N('x')} + 1`), 'leválasztjuk a nevező 2-szeresét'), lev('', tort(`2(${N('x')} + 1) + 3`, `${N('x')} + 1`), 'két törtre bontás'), lev('', `2 + ${tort('3', `${N('x')} + 1`)}`)] },
      { say: 'A nevező legalább 1. Ezért a 3 per nevező legfeljebb 3, és mindig pozitív.', show: [rel(`${N('x')} + 1`, '≥', '1', 'reciprok, · 3:  a jel megfordul', { uj: true, tone: 'green' }), rel(`0 &lt; ${tort('3', `${N('x')} + 1`)}`, '≤', '3', '+ 2', { tone: 'green' })] },
      { say: 'Hozzáadunk 2-t: f x nagyobb, mint 2, és legfeljebb 5. A függvény korlátos.', show: rel('2 &lt; f(x)', '≤', '5', null, { tone: 'green' }) },
      { say: 'Az 5-öt felveszi a 0-ban: ez a maximum. A 2-t nem éri el, de nagy x-re tetszőlegesen megközelíti. Minimuma nincs, az értékkészlet a 2-től 5-ig tartó, 2-nél nyílt, 5-nél zárt intervallum.', show: eredmeny(`maximum: 5 (x = 0);  minimum nincs;   ${R} = ]2; 5]`) },
      { say: 'Ellenőrzés: f 0 egyenlő 5 per 1, az 5. f 10 egyenlő 205 per 101, ez alig több 2-nél.', show: ELL(`f(0) = 5 ✓,   f(10) = ${tort('205', '101')} ≈ 2,03 &gt; 2 ✓`) },
    ] },
    // 9
    { kicker: 'Konvexitás', title: 'Konvex és konkáv – szemléletesen', steps: [
      { say: 'Egy függvény alulról konvex egy intervallumon, ha bármely két pontját összekötő húr a görbe fölött halad. Az egy ketted x négyzet ilyen: a húr fölötte van.',
        show: [GR('gv', KONVEX, 'konvex és konkáv függvény a húrokkal', 560), cs('gv', { mutat: ['p', 'hp'] }), kiemelt('blue', 'Alulról konvex (∪)', 'a húr a görbe <b>fölött</b> halad')] },
      { say: 'Alulról konkáv, ha a húr a görbe alatt halad. A 2 gyök x ilyen.', show: [cs('gv', { rejt: ['p', 'hp'], mutat: ['q', 'hq'] }), kiemelt('purple', 'Alulról konkáv (∩)', 'a húr a görbe <b>alatt</b> halad')] },
      { say: 'Konvex az x négyzet, az abszolútérték és minden exponenciális függvény. Konkáv a négyzetgyök, az 1-nél nagyobb alapú logaritmus és a mínusz x négyzet. A lineáris egyszerre mindkettő.', show: sor('green', '1', `konvex: ${N('x')}, |x|, a<sup>x</sup>;   konkáv: √x, log<sub>a</sub>x (a &gt; 1), −${N('x')};   lineáris: mindkettő`) },
      { say: 'Az x tengelyre tükrözés, a mínusz f, megfordítja: konvexből konkáv lesz. Eltolás és pozitív szorzó nem változtat rajta.', show: sor('amber', '2', '−f(x): konvex ⟷ konkáv;   eltolás, pozitív szorzó: nem változtat') },
      { say: 'Az 1 per x a pozitív ágon konvex, a negatívon konkáv. Az x a köbön az origónál vált: ez az inflexiós pont. Bonyolultabb függvénynél a konvexitást deriválással vizsgáljuk, a 10.3-as videóban.', show: jegyzet(`1/x: ]0; +∞[ konvex, ]−∞; 0[ konkáv.   ${K('x', 3)}: inflexió az origóban.`) },
    ] },
    // 10
    { kicker: 'Monotonitás', title: 'Monotonitás a definíció alapján', steps: [
      { say: 'Emelt szinten néha a definícióval kell igazolni a monotonitást: veszünk két számot, x1 kisebb, mint x2, és megmutatjuk, hogy f x2 mínusz f x1 pozitív.', show: kiemelt('purple', 'Definíció szerint', 'x<sub>1</sub> &lt; x<sub>2</sub>  ⟹  f(x<sub>2</sub>) − f(x<sub>1</sub>) &gt; 0   (szigorúan nő)') },
      { say: 'Legyen f x egyenlő x a köbön plusz x. A különbség: x2 a köbön plusz x2, mínusz x1 a köbön, mínusz x1. Csoportosítok: külön a köbök, külön az elsőfokú tagok különbsége. Mindkettőből kiemelhető az x2 mínusz x1.', show: [lev(`f(${XI(2)}) − f(${XI(1)})`, `${K(XI(2), 3)} + ${XI(2)} − ${K(XI(1), 3)} − ${XI(1)}`, 'csoportosítás'), lev('', `(${K(XI(2), 3)} − ${K(XI(1), 3)}) + (${XI(2)} − ${XI(1)})`, `(${XI(2)} − ${XI(1)}) kiemelése`), lev('', `(${XI(2)} − ${XI(1)})(${N(XI(2))} + ${XI(1)}${XI(2)} + ${N(XI(1))} + 1)`)] },
      { say: 'Az első tényező pozitív, mert x2 a nagyobb. A második zárójel a köbök különbségéből jön: az első három tagja sosem negatív, ezt teljes négyzettel látod. Plusz 1-gyel tehát pozitív.', show: sor('purple', '•', `${N('x<sub>2</sub>')} + x<sub>1</sub>x<sub>2</sub> + ${N('x<sub>1</sub>')} = ${N('(x<sub>1</sub> + x<sub>2</sub>/2)')} + ¾${N('x<sub>2</sub>')} ≥ 0   ⟶   a zárójel ≥ 1 &gt; 0`) },
      { say: 'Két pozitív szám szorzata pozitív: a függvény szigorúan monoton nő az egész számegyenesen. És ebből rögtön az is következik, hogy nem periodikus.', show: eredmeny(`${K('x', 3)} + x szigorúan nő ℝ-en ⟶ nem periodikus`) },
      { say: 'Ellenőrzés két számmal: f 1 egyenlő 2, f 2 egyenlő 10. Valóban nő.', show: ELL('f(1) = 1 + 1 = 2,   f(2) = 8 + 2 = 10 &gt; 2 ✓') },
    ] },
    // 11
    { kicker: 'Teljes jellemzés', title: 'Indokolt jellemzés – 1.', steps: [
      { say: 'Most jellemezzük teljesen, indoklással, az f x egyenlő 8 per x négyzet plusz 4 függvényt! Az értelmezési tartomány: a nevező mindig legalább 4, sosem nulla, ezért minden valós szám.',
        show: [GR('gj', JELL, 'a 8 / (x² + 4) függvény grafikonja', 620), cs('gj', { mutat: ['f'] }), sor('blue', 'D', `${N('x')} + 4 ≥ 4 &gt; 0   ⟶   ${D} = ℝ`)] },
      { say: 'Paritás: az értelmezési tartomány szimmetrikus, és mínusz x a négyzeten ugyanaz, mint x négyzet. Tehát páros, a grafikon tükrös az y tengelyre.', show: [cs('gj', { mutat: ['p1', 'p2'] }), lev('f(−x)', tort('8', `${N('(−x)')} + 4`), `${N('(−x)')} = ${N('x')}`), lev('', tort('8', `${N('x')} + 4`)), lev('', 'f(x)', '<b>páros</b>')] },
      { say: 'Zérushely: a számláló 8, sosem nulla, ezért zérushely nincs. A függvény mindig pozitív.', show: sor('green', '0', 'a számláló 8 ≠ 0   ⟶   nincs zérushely,   f(x) &gt; 0') },
    ] },
    // 12
    { kicker: 'Teljes jellemzés', title: 'Indokolt jellemzés – korlátosság', steps: [
      { say: 'Korlátosság: a nevező legalább 4, ezért reciprokot véve a jel megfordul: a 8 per nevező legfeljebb 8 per 4, vagyis 2. És mindig pozitív.', show: [GR('gj', JELL, 'a 8 / (x² + 4) függvény grafikonja', 620), cs('gj', { mutat: ['f', 'p1', 'p2'] }), rel(`${N('x')} + 4`, '≥', '4', 'reciprok, · 8'), rel(`0 &lt; ${tort('8', `${N('x')} + 4`)}`, '≤', tort('8', '4')), rel('0 &lt; f(x)', '≤', '2')] },
      { say: 'A 2-t a 0-ban felveszi, ez a maximum. A 0-t sosem éri el: minimum nincs. Az értékkészlet: 0-tól 2-ig, 0-nál nyílt, 2-nél zárt.', show: [cs('gj', { mutat: ['mx', 'fk', 'ry'] }), sor('amber', 'K', `maximum: 2 (x = 0),   minimum nincs`), sor('green', 'R', `${R} = ]0; 2]`)] },
    ] },
    // 13
    { kicker: 'Teljes jellemzés', title: 'Indokolt jellemzés – 2.', steps: [
      { say: 'Monotonitás: a nulla és a végtelen között, ha x nő, akkor x négyzet és a nevező is nő, így a tört csökken. A függvény ott szigorúan csökken.',
        show: [GR('gj2', JELL, 'a 8 / (x² + 4) függvény grafikonja', 620), cs('gj2', { mutat: ['f', 'm2'] }), sor('red', '↘', `[0; +∞[:  0 ≤ x<sub>1</sub> &lt; x<sub>2</sub> ⟶ ${N('x<sub>1</sub>')} + 4 &lt; ${N('x<sub>2</sub>')} + 4 ⟶ f(x<sub>1</sub>) &gt; f(x<sub>2</sub>)`)] },
      { say: 'A páros függvény grafikonja tükrös, ezért a mínusz végtelentől 0-ig szigorúan nő.', show: [cs('gj2', { mutat: ['m1'] }), sor('green', '↗', ']−∞; 0]:  a tükrözés miatt szigorúan nő')] },
      { say: 'Periodicitás: nem periodikus, mert a 2-t csak egyetlen helyen, a 0-ban veszi fel. Egy periodikus függvény T-nként újra felvenné.', show: sor('purple', 'T', 'a 2-t csak x = 0-ban veszi fel   ⟶   nem periodikus') },
      { say: 'Konvexitás: a csúcs környékén konkáv, a két szélén konvex. Hogy pontosan hol vált, azt deriválással kapod meg, a 10.3-as videóban.', show: sor('amber', '∪∩', 'a csúcs körül konkáv, a széleken konvex   (a pontos határ: deriválással, 10.3)') },
      { say: 'Kész! Minden tulajdonsághoz egy-egy rövid indoklás. Így néz ki a teljes pontszámot érő jellemzés.', show: eredmeny('Kijelentés + egy mondatos indoklás minden tulajdonságnál ✅') },
    ] },
    // 14
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Vizsgáld meg paritás szempontjából az x-szer x abszolút értéke és az x mínusz 1 a négyzeten függvényt! Aztán igazold, hogy az 5 mínusz 4 per x négyzet plusz 1 függvény korlátos, és add meg a szélsőértékét! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj(feladat(0, 3, null, null, `a) Páros, páratlan vagy egyik sem?   f(x) = x · |x|,      g(x) = ${N('(x − 1)')}   (x ∈ ℝ)\nb) Igazold, hogy a h(x) = 5 − ${tort('4', `${N('x')} + 1`)} függvény korlátos ℝ-en! Van-e minimuma, maximuma?`)), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben: f mínusz x egyenlő mínusz x szorozva mínusz x abszolút értékével. A mínusz x abszolút értéke ugyanaz, mint x abszolút értéke, tehát ez mínusz f x: páratlan.', show: [lev('f(−x)', '−x · |−x|', '|−x| = |x|'), lev('', '−x · |x|'), lev('', '−f(x)', '<b>páratlan</b>')] },
      { say: 'g 1 egyenlő 0, g mínusz 1 egyenlő 4: ez az ellenpélda, a g egyik sem.', show: sor('blue', '•', 'g(1) = 0,   g(−1) = 4:   egyik sem (ellenpélda)') },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz! – a b) megoldása', steps: [
      { say: 'A b) részben: a nevező legalább 1, ezért a 4 per nevező legfeljebb 4, és pozitív.', show: [rel(`${N('x')} + 1`, '≥', '1', 'reciprok, · 4:  a jel megfordul'), rel(`0 &lt; ${tort('4', `${N('x')} + 1`)}`, '≤', '4', '· (−1):  a jelek megfordulnak')] },
      { say: 'Szorzok mínusz 1-gyel, a jelek megfordulnak. Aztán hozzáadok 5-öt: h x kisebb, mint 5, és legalább 1.', show: [rel(`0 &gt; −${tort('4', `${N('x')} + 1`)}`, '≥', '−4', '+ 5'), rel('5 &gt; h(x)', '≥', '1')] },
      { say: 'Az 1-et felveszi a 0-ban: ez a minimum. Az 5-öt sosem éri el: maximum nincs, de korlátos.', show: [sor('green', 'b', 'minimum: 1 (x = 0);   maximum nincs;   R<sub>h</sub> = [1; 5['), ELL('h(0) = 5 − 4 = 1 ✓')] },
      { say: 'Ha a g-t párosnak gondoltad, mert négyzet van benne: a négyzet alatt x mínusz 1 áll, nem x. Mindig számolj!', show: jegyzet(`${N('(x − 1)')} nem páros: a tengely az x = 1 egyenes, nem az y tengely.`) },
    ] },
    // 16
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a paritásnál elfelejted megnézni, hogy szimmetrikus-e az értelmezési tartomány.', show: sor('red', '1', 'paritás előtt: <b>D szimmetrikus?</b>') },
      { say: 'A második: két-három szám kipróbálásával bizonyítod a paritást. A példa csak cáfolni jó, bizonyítani f mínusz x-szel kell.', show: sor('red', '2', 'ellenpélda: cáfolni jó;  bizonyítani: f(−x) általánosan') },
      { say: 'A harmadik: összekevered a korlátot a szélsőértékkel. A 2 az x-ediken alulról korlátos, de minimuma nincs.', show: sor('red', '3', 'korlát ≠ szélsőérték: 2<sup>x</sup> &gt; 0, de nincs minimum') },
      { say: 'A negyedik: a konvexitásnál fordítva emlékszel. Konvex: a húr fölötte, mint egy tál.', show: sor('red', '4', 'konvex ∪: húr <b>fölötte</b>;   konkáv ∩: húr <b>alatta</b>') },
      { say: 'Az ötödik: a periódus skálázása. A szinusz 2x periódusa pi, nem 4 pi: osztani kell, nem szorozni.', show: sor('red', '5', `sin 2x periódusa: ${tort('2π', '2')} = π,  nem 4π`) },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Paritás: először a szimmetrikus értelmezési tartomány, aztán f mínusz x, vagy ellenpélda.', show: sor('blue', '1', 'paritás: D szimmetrikus → f(−x) → ellenpélda') },
      { say: 'Periodicitás: f x plusz T egyenlő f x. A c-szeres változónál a periódus T per c. Szigorúan monoton függvény nem periodikus.', show: sor('purple', '2', `periódus: f(x + T) = f(x);   f(cx): ${tort('T', '|c|')}`) },
      { say: 'Korlátosság: egy egyenlőtlenséglánc, ami minden x-re igaz. A korlátot nem kell felvennie.', show: sor('green', '3', 'korlát: k ≤ f(x) ≤ K   (nem kell felvennie)') },
      { say: 'Konvexitás: a húr fölötte, vagy alatta. A tükrözés megfordítja.', show: sor('amber', '4', 'konvex: húr fölötte;  konkáv: húr alatta;  −f megfordítja') },
      { say: 'A következő videóban emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Minden tulajdonsághoz rövid indoklás! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
