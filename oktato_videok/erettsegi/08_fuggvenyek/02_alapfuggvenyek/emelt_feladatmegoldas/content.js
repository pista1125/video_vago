// Érettségi · 8. Függvények · 8.2 Alapfüggvények és grafikonjuk · EMELT SZINTŰ FELADATMEGOLDÁS
// Egy hivatalos (OH) emelt szintű feladat (2020. okt. 5. b), 4 pont, a pontozás a javítási-értékelési útmutatóból) és öt saját,
// érettségi szintű gyakorló feladat (pont nélkül). A feladattérkép szerinti másik emelt feladat (2024. máj. 1. b)) a 6.6 emelt feladatmegoldóban,
// a 2020. okt. 5. c) a 2.4 emelt feladatmegoldóban szerepel: csak visszautalás. Az emelt tananyag példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. A grafikonok: ../../grafikon (G.koord) és ../abrak82.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const R = require('../abrak82');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const XI = (i) => `x<sub>${i}</sub>`;
const rel = (bal, jel, jobb, muv, o) => lev(bal, jobb, muv, { jel, ...o });   // levezetéssor más relációval: ≥, ≤, &lt;, &gt;, ≠
const K = (x, k) => `${x}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const BAL = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const fx = (m) => A.fel('x', m);
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });

// ---- 2. feladat: log₄ x, (8; 1,5), (1/2; −0,5) ----
const LOG4 = R.koord({ from: -1, to: 9, lo: -3, hi: 3,
  gorbek: [{ k: 'f', f: (x) => Math.log(x) / Math.log(4), from: 0.02, nev: 'y = log₄ x', nevX: 5.2 }],
  pontok: [{ k: 'P', x: 8, y: 1.5, cimke: '(8; 1,5)', bal: true }, { k: 'Q', x: 1 / 16, y: -2, szin: 'zold', cimke: '(1/16; −2)' },
    { k: 'S', x: 0.5, y: -0.5, szin: 'zold', cimke: '(0,5; −0,5)', fent: false }, { k: 'E', x: 1, y: 0, cimke: '(1; 0)', bal: true }, { k: 'F', x: 4, y: 1, cimke: '(4; 1)', fent: false }] });

// ---- 3. feladat: 2^x > x + 1 ----
const EXPL = R.koord({ from: -3, to: 3, lo: -2, hi: 6,
  gorbek: [{ k: 'f', f: (x) => 2 ** x, nev: 'y = 2' + fx(34), nevX: 2.35 }, { k: 'g', f: (x) => x + 1, szin: 'kek', nev: 'y = x + 1', nevX: 1.9 }],
  pontok: [{ k: 'M1', x: 0, y: 1, szin: 'zold', cimke: '(0; 1)', bal: true }, { k: 'M2', x: 1, y: 2, szin: 'zold', cimke: '(1; 2)', bal: true }] },
(g) => R.sav(g, 's1', -3, 0, { jobb: 'ures' }) + R.sav(g, 's2', 1, 3, { bal: 'ures' }));

// ---- 4. feladat: x³ > 4x ----
const KOB = R.koord({ from: -3, to: 3, lo: -14, hi: 14, lepesY: 4,
  gorbek: [{ k: 'f', f: (x) => x ** 3 }, { k: 'g', f: (x) => 4 * x, szin: 'kek' }],
  pontok: [{ k: 'M1', x: -2, y: -8, szin: 'zold', cimke: '(−2; −8)' }, { k: 'M0', x: 0, y: 0, szin: 'zold' }, { k: 'M2', x: 2, y: 8, szin: 'zold', cimke: '(2; 8)', bal: true }] },
(g) => R.sav(g, 's1', -2, 0, { bal: 'ures', jobb: 'ures' }) + R.sav(g, 's2', 2, 3, { bal: 'ures' })
  + R.felirat(g, 'fn', 1.05, 10.5, 'y = x' + A.fel(3, 30), { szin: 'lila', m: 30, a: 'end' }) + R.felirat(g, 'gn', 2.15, 4.2, 'y = 4x', { szin: 'kek', m: 30, a: 'start' }));

// ---- 5. feladat: (3x − 1)/(x − 1) = 3 + 2/(x − 1) ----
const TORT = R.koord({ from: -4, to: 6, lo: -4, hi: 9,
  gorbek: [{ k: 'f', f: (x) => (3 * x - 1) / (x - 1), nev: 'f', nevX: 5.4 }],
  pontok: [{ k: 'z', x: 1 / 3, y: 0, szin: 'zold', cimke: '1/3', fent: false, bal: true }, { k: 'K', x: 1, y: 3, szin: 'piros', ures: true, cimke: 'K(1; 3)' },
    { k: 'M', x: 0, y: 1, szin: 'zold', cimke: '(0; 1)', bal: true, fent: false }],
  vonalak: [{ k: 'af', x1: 1, y1: -4, x2: 1, y2: 9, szin: 'piros' }, { k: 'av', x1: -4, y1: 3, x2: 6, y2: 3, szin: 'piros' },
    { k: 'e1', x1: -4, y1: 1, x2: 6, y2: 1, szin: 'kek', szag: false }] },
(g) => R.sav(g, 's', 0, 1, { bal: 'ures', jobb: 'ures' }));

// ---- 6. feladat: √x = x + p ----
const GYP = R.koord({ from: -2, to: 5, lo: -2, hi: 4,
  gorbek: [{ k: 'f', f: (x) => Math.sqrt(x), from: 0, nev: 'y = √x', nevX: 3.9 },
    { k: 'e1', f: (x) => x - 1, szin: 'piros', nev: 'p = −1', nevX: 4.1 }, { k: 'e0', f: (x) => x, szin: 'zold', nev: 'p = 0', nevX: 2.7 },
    { k: 'e2', f: (x) => x + 0.25, szin: 'sarga', nev: 'p = ¼', nevX: 1.7 }, { k: 'e3', f: (x) => x + 0.8, szin: 'kek', nev: 'p = 0,8', nevX: 0.6 }],
  pontok: [{ k: 'a', x: (3 + Math.sqrt(5)) / 2, y: (1 + Math.sqrt(5)) / 2, szin: 'piros' }, { k: 'b0', x: 0, y: 0, szin: 'zold' }, { k: 'b1', x: 1, y: 1, szin: 'zold' },
    { k: 'c', x: 0.25, y: 0.5, szin: 'sarga' }] });

module.exports = {
  id: 'erettsegi_8_2_emelt_alapfuggvenyek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 8. Függvények',
  lesson: 'Alapfüggvények – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az alapfüggvények emelt szintű feladatmegoldó videója. Lesz egy érettségi feladat és öt gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Melyik a nagyobb: 2 a századikon, vagy 100 a tizediken? Számológép nélkül döntsd el! A választ az ötödik feladat után kapod meg.',
      show: [{ t: 'iras', text: '2¹⁰⁰  vagy  100¹⁰ ?', at: 0.3 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Lesz zérushely-gráf, logaritmus alapja, két grafikus egyenlőtlenség, törtlineáris függvény, és egy paraméteres feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Zérushelyek gráfja', szo: 'zérushely' }, { html: 'Logaritmus alapja', szo: 'logaritmus' },
        { html: 'Egyenlőtlenség grafikusan', szo: 'egyenlőtlenség' }, { html: 'Paraméter', szo: 'paraméteres' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 8.2', title: 'Alapfüggvények – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Közös zérushelyek gráfja', steps: [
      KARTYA('Négy függvény: x plusz 4-szer 2 mínusz x, x plusz 4, x négyzet mínusz 4, és x abszolútértéke mínusz 4. Két csúcsot akkor kötünk össze, ha a két függvénynek van közös zérushelye. Rajzold fel a gráfot!', 1, 1, '2020. október · emelt, II. rész, 5. b)', 4,
        `Adott négy, a valós számok halmazán értelmezett függvény:\nf(x) = (x + 4)(2 − x)      g(x) = x + 4      h(x) = ${N('x')} − 4      i(x) = |x| − 4\nEgy négypontú gráf csúcsait megfeleltetjük e négy függvénynek. Két csúcsot pontosan akkor kötünk össze éllel, ha a két megfelelő függvénynek van közös zérushelye.\nRajzolja fel az így kapott gráfot!`),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Először mindegyik függvény zérushelyeit keressük meg. Az f egy szorzat: x plusz 4-szer 2 mínusz x egyenlő 0. Egy szorzat akkor 0, ha valamelyik tényezője 0. A zérushelyek mínusz 4 és 2.', show: [lev('(x + 4)(2 − x)', '0', 'f:  az egyik tényező 0'), lev('x', '−4   vagy   x = 2')] },
      { say: 'A g egy egyenes: x plusz 4 egyenlő 0. Kivonok 4-et: a zérushelye mínusz 4.', show: [lev('x + 4', '0', 'g:  − 4', { uj: true }), lev('x', '−4')] },
      { say: 'A h egy parabola: x négyzet mínusz 4 egyenlő 0. Hozzáadok 4-et: x négyzet egyenlő 4. Két négyzetgyök van: a zérushelyek 2 és mínusz 2.', show: [lev(`${N('x')} − 4`, '0', 'h:  + 4', { uj: true }), lev(N('x'), '4', '√   (két előjel: ±)'), lev('x', '±2')] },
      { say: 'Az i egy V alak: x abszolútértéke mínusz 4 egyenlő 0. Hozzáadok 4-et: x abszolútértéke egyenlő 4. A nullától 4 távolságra két szám van: a 4 és a mínusz 4.', show: [lev('|x| − 4', '0', 'i:  + 4', { uj: true }), lev('|x|', '4', 'két szám van 4 távolságra a 0-tól'), lev('x', '±4')] },
    ] },
    // 4
    { kicker: '1. feladat', title: '1. megoldás: a gráf', steps: [
      { say: 'Most rajzoljuk fel a gráfot! Négy csúcs: f, g, h és i. Összegyűjtöttem melléjük a zérushelyeket.', show: [{ t: 'graf', id: 'z', w: 520, h: 400, bal: true, r: 34, pontok: { f: [100, 90], g: [420, 90], h: [100, 320], i: [420, 320] }, leiras: 'négy pont: f, g, h, i' }, sor('blue', '•', 'f: −4 és 2     g: −4     h: ±2     i: ±4')] },
      { say: 'Az élek: a mínusz 4 közös az f, a g és az i függvényben, ezek páronként össze vannak kötve.', show: [cs('z', { el: ['fg', 'fi', 'gi'], tone: 'blue' }), sor('green', '1', '−4:   f, g, i   ⟶   fg, fi, gi')] },
      { say: 'A 2 közös az f-ben és a h-ban: ez is egy él. A h és az i között nincs él, mert a mínusz 2 és a 2 nem zérushelye az i-nek.', show: [cs('z', { el: ['fh'], tone: 'purple' }), sor('green', '2', '2:   f, h   ⟶   fh')] },
      { say: 'A gráfnak négy éle van: fg, fh, fi és gi. Ez 4 pont: 3 pont a zérushelyekért, 1 pont a gráfért.', show: [valasz('élek: <b>fg, fh, fi, gi</b>'), pontok('zérushelyek 3 pont + a gráf 1 pont')] },
      { say: 'A feladat c) része, a fagráf, a gráfok emelt szintű feladatmegoldó videójában szerepel.', show: jegyzet('A c) rész (fagráf): lásd a 2.4 emelt feladatmegoldó videót.') },
    ] },
    // 5
    { kicker: '2. feladat', title: 'Melyik a logaritmus alapja?', steps: [
      KARTYA('Az f x egyenlő log a alapú x függvény grafikonja átmegy a 8; 1,5 ponton. Mennyi az a? Mennyi f egytizenhatodban? Melyik x-hez rendel mínusz 0,5-öt?', 2, 2, GY, null,
        'Az  f(x) = log<sub>a</sub> x  (a &gt; 0, a ≠ 1) függvény grafikonja átmegy a <b>(8; 1,5)</b> ponton.\na) Határozza meg a értékét!   b) Számítsa ki f(1/16) értékét!   c) Melyik x-hez rendel a függvény −0,5-et?\nd) Adja meg az f inverzének hozzárendelési szabályát, és egy pontját!'),
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Az a) részben: log a alapú 8 egyenlő 1,5. A logaritmus definíciója szerint a az 1,5-ediken egyenlő 8. Az 1,5 három ketted.', show: [BAL('l', LOG4, 'koordináta-rendszer: az f(x) = log₄ x grafikonja'), cs('l', { mutat: ['P'] }), lev('log<sub>a</sub> 8', '1,5', 'definíció      (a)'), lev(K('a', '3/2'), '8', 'köbgyökvonás')] },
      { say: 'Mindkét oldalból köbgyököt vonok: a az egyketted hatványon, vagyis gyök a egyenlő 2. Négyzetre emelek: a egyenlő 4.', show: [lev('√a', '2', 'négyzetre emelés'), lev('a', '4'), cs('l', { mutat: ['f', 'E', 'F'] })] },
      { say: 'Ellenőrzés: 4 az 1,5-ediken: gyök 4 az 2, a köbe 8. Stimmel.', show: ELL(`${K('4', '1,5')} = ${K('2', '3')} = 8 ✓`) },
      { say: 'A b) részben: egytizenhatod a 4 a mínusz másodikon, tehát a 4-et mínusz 2-re kell emelni. log 4 alapú egytizenhatod egyenlő mínusz 2.', show: [cs('l', { mutat: ['Q'] }), lev(`f(${tort('1', '16')})`, `log₄ ${K('4', '−2')}`, '1/16 = 4<sup>−2</sup>      (b)'), lev('', '−2')] },
    ] },
    // 7
    { kicker: '2. feladat', title: '2. megoldás: c) és d)', steps: [
      { say: 'A c) részben: log 4 alapú x egyenlő mínusz 0,5. A definíció szerint x egyenlő 4 a mínusz 0,5-ediken.', show: [BAL('l2', LOG4, 'koordináta-rendszer: az f(x) = log₄ x grafikonja'), cs('l2', { mutat: ['f'] }), lev('log₄ x', '−0,5', 'definíció      (c)'), lev('x', K('4', '−0,5'), 'negatív kitevő: reciprok')] },
      { say: 'A negatív kitevő reciprokot jelent, a 0,5-ödik hatvány négyzetgyököt: 1 per gyök 4, vagyis egyketted.', show: [lev('', tort('1', '√4')), lev('', '0,5'), cs('l2', { mutat: ['S'] })] },
      { say: 'A d) részben: az inverz a 4 az x-ediken. A 8; 1,5 pont párja az 1,5; 8 pont: ez rajta van az inverz grafikonján.', show: sor('purple', 'd', `inverz: x ↦ ${K('4', 'x')},   pl. (1,5; 8)`) },
      { say: 'Az eredmény: a egyenlő 4, f egytizenhatodban mínusz 2, a mínusz 0,5-öt az egyketted kapja.', show: telj(valasz(`a = <b>4</b>,   f(1/16) = <b>−2</b>,   x = <b>0,5</b>,   inverz: ${K('4', 'x')}`)) },
    ] },
    // 8
    { kicker: '3. feladat', title: 'Exponenciális és egyenes', steps: [
      KARTYA('Oldd meg grafikusan: 2 az x-ediken nagyobb, mint x plusz 1! Indokold, miért nincs más határpont!', 3, 2, GY, null,
        `Oldja meg a valós számok halmazán a  2<sup>x</sup> &gt; x + 1  egyenlőtlenséget!\nA megoldáshoz használja a két függvény grafikonját, és indokolja, hogy több metszéspont nincs!`),
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Rajzoljuk meg mindkét oldalt! A 2 az x-ediken átmegy a 0; 1 és az 1; 2 ponton. Az x plusz 1 egyenes is pontosan ezeken!',
        show: [BAL('e', EXPL, 'koordináta-rendszer: az y = 2^x és az y = x + 1 grafikonja'), cs('e', { mutat: ['f', 'g', 'M1+M2'] }), sor('blue', '1', `x = 0:  ${K('2', '0')} = 1 = 0 + 1      x = 1:  ${K('2', '1')} = 2 = 1 + 1`)] },
      { say: 'Miért nincs harmadik metszéspont? Az exponenciális görbe alulról domború: egy egyenes legfeljebb két pontban metszheti. Ezt a két pontot már megtaláltuk.',
        show: sor('purple', '2', 'a 2<sup>x</sup> alulról domború   ⟶   egy egyenessel legfeljebb 2 közös pont') },
      { say: 'A két metszéspont között a görbe az egyenes alatt van: x egyenlő 0,5-nél gyök 2, körülbelül 1,41, ez kevesebb, mint 1,5.', show: sor('red', '3', '0 &lt; x &lt; 1:   pl. x = 0,5 → √2 ≈ 1,41 &lt; 1,5   ⟶   nem igaz') },
      { say: 'Kívül viszont felette: x egyenlő mínusz 1-nél 0,5 nagyobb, mint 0, x egyenlő 2-nél 4 nagyobb, mint 3.',
        show: [cs('e', { mutat: ['s1+s2'] }), sor('green', '4', 'x = −1 → 0,5 &gt; 0 ✓      x = 2 → 4 &gt; 3 ✓')] },
      { say: 'A megoldás: x kisebb, mint 0, vagy x nagyobb, mint 1. A 0 és az 1 nem tartozik bele, mert ott egyenlőség van.', show: valasz('x ∈ (−∞; 0) ∪ (1; ∞)') },
    ] },
    // 10
    { kicker: '4. feladat', title: 'Köbfüggvény és egyenes', steps: [
      KARTYA('Oldd meg az x a köbön egyenlő 4x egyenletet, és a grafikonok segítségével az x a köbön nagyobb, mint 4x egyenlőtlenséget!', 4, 2, GY, null,
        `a) Oldja meg a valós számok halmazán az  ${K('x', 3)} = 4x  egyenletet!\nb) Az  f(x) = ${K('x', 3)}  és a  g(x) = 4x  függvény grafikonja segítségével oldja meg az  ${K('x', 3)} &gt; 4x  egyenlőtlenséget!`),
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Az a) részben ne ossz x-szel, mert elveszítenéd a 0-t! Rendezzük nullára: kivonok 4x-et. x a köbön mínusz 4x egyenlő 0. Kiemelek x-et: x-szer x négyzet mínusz 4 egyenlő 0.', show: [lev(K('x', 3), '4x', '− 4x'), lev(`${K('x', 3)} − 4x`, '0', 'x kiemelése'), lev(`x(${N('x')} − 4)`, '0', 'szorzattá alakítás')] },
      { say: 'Az x négyzet mínusz 4 az x mínusz 2-szer x plusz 2. Egy szorzat akkor 0, ha valamelyik tényezője 0.', show: lev('x(x − 2)(x + 2)', '0', 'valamelyik tényező 0') },
      { say: 'Három megoldás van: 0, 2 és mínusz 2.', show: [lev(XI(1), '0'), lev(XI(2), '2'), lev(XI(3), '−2')] },
      { say: 'Ellenőrzés: x egyenlő 2-nél 8 és 8, mínusz 2-nél mínusz 8 és mínusz 8, 0-nál 0 és 0.', show: ELL('x = 2: 8 = 8 ✓   x = −2: −8 = −8 ✓   x = 0: 0 = 0 ✓') },
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás: az egyenlőtlenség', steps: [
      { say: 'A b) részben nézzük meg a grafikont: hol van a köbfüggvény az egyenes fölött? A metszéspontok az előbb kiszámolt mínusz 2, 0 és 2.', show: [BAL('k', KOB, 'koordináta-rendszer: az y = x³ és az y = 4x grafikonja'), cs('k', { mutat: ['f+fn', 'g+gn', 'M1+M0+M2'] }), sor('blue', '•', 'metszéspontok: x = −2,  0,  2')] },
      { say: 'Mínusz 2 és 0 között fölötte van: például mínusz 1-nél mínusz 1 nagyobb, mint mínusz 4.', show: [cs('k', { mutat: ['s1'] }), sor('green', 'b', '−2 &lt; x &lt; 0:   pl. x = −1 → −1 &gt; −4 ✓')] },
      { say: 'És 2 után: például 3-nál 27 nagyobb, mint 12. 0 és 2 között, és mínusz 2 előtt viszont az egyenes van feljebb.', show: [cs('k', { mutat: ['s2'] }), sor('green', '+', 'x &gt; 2:   pl. x = 3 → 27 &gt; 12 ✓      0 &lt; x &lt; 2 és x &lt; −2: nem')] },
      { say: 'A megoldás: mínusz 2 és 0 között, és 2-től felfelé, a végpontok nélkül.', show: valasz(`a) x = −2, 0, 2      b) x ∈ (−2; 0) ∪ (2; ∞)`) },
      { say: 'A tipikus hiba: x-szel osztva x négyzet nagyobb, mint 4 jön ki, és az egész bal oldali rész elveszik. Negatív x-szel osztva a reláció megfordul!', show: jegyzet('x-szel osztani tilos: elveszik a 0, és negatív x-nél megfordul a reláció!') },
    ] },
    // 13
    { kicker: '5. feladat', title: 'Törtlineáris függvény', steps: [
      KARTYA('Írd fel a 3x mínusz 1 per x mínusz 1 függvényt v plusz k per x mínusz u alakban, add meg a jellemzőit, és oldd meg az f x kisebb, mint 1 egyenlőtlenséget!', 5, 3, GY, null,
        `Adott az  f(x) = ${tort('3x − 1', 'x − 1')}  függvény a legbővebb értelmezési tartományán.\na) Írja fel f(x)-et  v + ${tort('k', 'x − u')}  alakban, és adja meg f értelmezési tartományát, értékkészletét, aszimptotáit és zérushelyét!\nb) Oldja meg az  f(x) &lt; 1  egyenlőtlenséget!`),
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Az a) részben a számlálót a nevezővel írjuk fel: 3x mínusz 1 egyenlő 3-szor x mínusz 1, plusz 2. Két törtre bontva f x egyenlő 3 plusz 2 per x mínusz 1.', show: [BAL('t', TORT, 'koordináta-rendszer: az f(x) = (3x − 1)/(x − 1) grafikonja'), lev('f(x)', tort('3x − 1', 'x − 1'), '3x − 1 = 3(x − 1) + 2'), lev('', tort('3(x − 1) + 2', 'x − 1'), 'két törtre bontás'), lev('', `3 + ${tort('2', 'x − 1')}`)] },
      { say: 'Innen minden leolvasható: x nem lehet 1, az érték nem lehet 3. Az aszimptoták: x egyenlő 1 és y egyenlő 3.', show: [cs('t', { mutat: ['af', 'av', 'K', 'f'] }), sor('blue', '•', 'D = ℝ \\ {1},   R = ℝ \\ {3}'), sor('blue', '•', 'aszimptoták:   x = 1   és   y = 3')] },
      { say: 'A zérushely: a számláló nulla. 3x mínusz 1 egyenlő 0. Hozzáadok 1-et: 3x egyenlő 1. Osztok 3-mal: x egyenlő egyharmad.', show: [lev('3x − 1', '0', '+ 1'), lev('3x', '1', ': 3'), lev('x', '⅓'), cs('t', { mutat: ['z'] })] },
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás: az egyenlőtlenség', steps: [
      { say: 'A b) részben: 3 plusz 2 per x mínusz 1 kisebb, mint 1. Kivonok 3-at: 2 per x mínusz 1 kisebb, mint mínusz 2. A bal oldal tehát negatív, ehhez a nevezőnek negatívnak kell lennie: x kisebb, mint 1.', show: [BAL('t2', TORT, 'koordináta-rendszer: az f(x) = (3x − 1)/(x − 1) grafikonja'), cs('t2', { mutat: ['af', 'av', 'f'] }), rel(`3 + ${tort('2', 'x − 1')}`, '&lt;', '1', '− 3'), rel(tort('2', 'x − 1'), '&lt;', '−2', 'negatív, ezért x &lt; 1')] },
      { say: 'Szorzok x mínusz 1-gyel. Ez negatív, ezért a reláció megfordul: 2 nagyobb, mint mínusz 2-szer x mínusz 1. Felbontom a zárójelet: 2 nagyobb, mint mínusz 2x plusz 2.', show: [rel('2', '&gt;', '−2(x − 1)', 'zárójelbontás', { uj: true }), rel('2', '&gt;', '−2x + 2', '+ 2x,  − 2')] },
      { say: 'Hozzáadok 2x-et, és kivonok 2-t: 2x nagyobb, mint 0. Osztok 2-vel: x nagyobb, mint 0.', show: [rel('2x', '&gt;', '0', ': 2'), rel('x', '&gt;', '0', 'és  x &lt; 1')] },
      { say: 'A grafikonon is látszik: a görbe 0 és 1 között van az y egyenlő 1 egyenes alatt. Ellenőrzés x egyenlő 0,5-tel: 0,5 osztva mínusz 0,5-del az mínusz 1, ez kisebb, mint 1.', show: [cs('t2', { mutat: ['e1', 'M', 's'] }), ELL('f(0,5) = 0,5 / (−0,5) = −1 &lt; 1 ✓')] },
      { say: 'A megoldás: x 0 és 1 között, a végpontok nélkül.', show: telj(valasz(`a) f(x) = 3 + ${tort('2', 'x − 1')}      b) x ∈ (0; 1)`)) },
    ] },
    // 16
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 2¹⁰⁰ vagy 100¹⁰?', steps: [
      { say: 'És itt a videó eleji kérdés! Melyik a nagyobb: 2 a századikon vagy 100 a tizediken?', show: sor('blue', '❓', `${K('2', 100)}   vagy   ${K('100', 10)} ?`) },
      { say: 'Írjuk át mindkettőt! A 100 az 10 a négyzeten. Hatvány hatványánál a kitevőket összeszorzom: 100 a tizediken egyenlő 10 a huszadikon.', show: [lev(K('100', 10), K(`(${N('10')})`, 10), '100 = 10<sup>2</sup>'), lev('', K('10', 20))] },
      { say: 'A 2 a századikon pedig 2 a tizediken, a tizedik hatványon. A 2 a tizediken 1024, tehát ez 1024 a tizediken.', show: [lev(K('2', 100), K('(2<sup>10</sup>)', 10), '2<sup>10</sup> = 1024', { uj: true }), lev('', K('1024', 10))] },
      { say: 'Az 1024 több, mint ezer, vagyis több, mint 10 a köbön. Tehát 1024 a tizediken több, mint 10 a harmincadikon. Ez már jóval több, mint 10 a huszadikon!', show: [rel('', '&gt;', K('(10<sup>3</sup>)', 10), '1024 &gt; 1000 = 10<sup>3</sup>'), lev('', K('10', 30)), rel('', '&gt;', K('10', 20), `ez éppen  ${K('100', 10)}`)] },
      { say: 'Tehát a 2 a századikon a nagyobb, mégpedig több mint 10 milliárdszorosan. Ez az exponenciális növekedés ereje: hosszú távon minden hatványfüggvényt lehagy.', show: valasz(`${K('2', 100)} &gt; ${K('100', 10)}`) },
    ] },
    // 17
    { kicker: '6. feladat', title: 'Paraméter: hány megoldás?', steps: [
      KARTYA('A p valós paraméter mely értékeire van a gyök x egyenlő x plusz p egyenletnek pontosan két valós megoldása?', 6, 3, GY, null,
        'A p valós paraméter mely értékeire van a  √x = x + p  egyenletnek pontosan <b>két</b> valós megoldása?'),
    ] },
    // 18
    { kicker: '6. feladat', title: '6. megoldás: a grafikus kép', steps: [
      { say: 'A bal oldal a gyökfüggvény, a jobb oldal egy 1 meredekségű egyenes. A p változtatásával az egyenes fel-le csúszik.',
        show: [BAL('p', GYP, 'koordináta-rendszer: az y = √x és az y = x + p egyenesek'), cs('p', { mutat: ['f'] }), sor('blue', '1', 'y = √x   és   y = x + p:   az egyenes fel-le csúszik')] },
      { say: 'Ha p negatív, például mínusz 1, az egyenes a 0 alatt indul, és a gyökgörbét egyszer metszi.', show: [cs('p', { mutat: ['e1', 'a'] }), sor('red', '2', 'p &lt; 0:   egy metszéspont')] },
      { say: 'Ha p egyenlő 0, az egyenes átmegy az origón, és az 1; 1 ponton is: két metszéspont.', show: [cs('p', { mutat: ['e0', 'b0+b1'] }), sor('green', '3', 'p = 0:   két metszéspont   (x = 0 és x = 1)')] },
      { say: 'Ha p-t tovább növeljük, a két metszéspont közeledik, és egyszer az egyenes csak érinti a görbét. Ha még feljebb csúszik, nincs metszéspont.',
        show: [cs('p', { mutat: ['e2', 'c', 'e3'] }), sor('amber', '4', 'érintő helyzet:   egy pont;      fölötte:   nincs metszéspont')] },
      { say: 'Az érintő helyzetet a grafikonról nem tudjuk pontosan leolvasni. Ezt számolással kapjuk meg.', show: jegyzet('A határhelyzetet (érintés) számolással kell meghatározni!') },
    ] },
    // 19
    { kicker: '6. feladat', title: '6. megoldás: számolással', steps: [
      { say: 'Legyen t egyenlő gyök x, ahol t nemnegatív. Akkor x egyenlő t négyzet, és az egyenlet: t egyenlő t négyzet plusz p. Kivonok t-t: nulla egyenlő t négyzet mínusz t plusz p.', show: [lev('√x', 'x + p', 't = √x ≥ 0,   x = t<sup>2</sup>'), lev('t', `${N('t')} + p`, '− t'), lev('0', `${N('t')} − t + p`)] },
      { say: 'Minden nemnegatív t-hez pontosan egy x tartozik. Tehát két megoldás akkor van, ha ennek a másodfokú egyenletnek két különböző, nemnegatív gyöke van.', show: sor('blue', '1', 'két megoldás   ⟺   két különböző, nemnegatív t') },
      { say: 'Két különböző gyök akkor van, ha a diszkrimináns pozitív: 1 mínusz 4p nagyobb, mint 0. Hozzáadok 4p-t: 1 nagyobb, mint 4p. Osztok 4-gyel: egynegyed nagyobb, mint p.', show: [rel('1 − 4p', '&gt;', '0', '+ 4p          (D &gt; 0)', { tone: 'green' }), rel('1', '&gt;', '4p', ': 4', { tone: 'green' }), rel('¼', '&gt;', 'p', null, { tone: 'green' })] },
      { say: 'Mindkettő nemnegatív: a gyökök összege 1, az pozitív, a szorzatuk p, annak nemnegatívnak kell lennie. Tehát p nagyobb vagy egyenlő 0.', show: sor('green', '2', 't₁ + t₂ = 1 &gt; 0,      t₁ · t₂ = p ≥ 0   ⟶   p ≥ 0') },
      { say: 'Ellenőrzés p egyenlő 0-val: gyök x egyenlő x, a megoldások 0 és 1. Két megoldás, stimmel. A p egyenlő egynegyednél csak az x egyenlő egynegyed jó.',
        show: [ELL('p = 0: x = 0, x = 1 ✓      p = ¼: csak x = ¼ (érintés)'), valasz('pontosan két megoldás:   0 ≤ p &lt; ¼')] },
    ] },
    // 20
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! A grafikon megmutatja az utat, de a metszéspontokat számolással kell igazolni.', show: sor('blue', '1', 'grafikon = ötlet,   számolás = bizonyítás') },
      { say: 'Hogy nincs több metszéspont, azt monotonitással vagy domborúsággal indokolod.', show: sor('green', '2', 'darabszám: monotonitás, domborúság, előjelváltás') },
      { say: 'Egyenlőtlenségnél ne ossz és ne szorozz előjel nélkül a változóval! Inkább rendezd nullára, és bonts szorzattá.', show: sor('red', '3', 'x-szel osztás helyett: nullára rendezés, szorzattá alakítás') },
      { say: 'Paraméteres feladatnál a határhelyzet, például az érintés, mindig külön számolást kér. Egy exponenciális egyenlet metszéspontjáról a 2024. májusi emelt feladat a 6.6-os videóban szerepel.',
        show: sor('purple', '4', 'paraméter: a határhelyzetet számold ki      (2024. máj. emelt 1. b): 6.6 E videó)') },
    ] },
    // 21
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: egy érettségi feladat és öt gyakorló feladat! Jöjjön a házi kihívás: hány megoldása van a log 2 alapú x egyenlő x mínusz 1 egyenletnek? Add meg mindet, és indokold, hogy több nincs!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Hány valós megoldása van a  log₂ x = x − 1  egyenletnek? Adja meg az összeset, és indokolja, hogy több nincs!' } },
      { say: 'Segítség: próbáld ki az 1-et és a 2-t! Az indokláshoz gondolj arra, hogy a logaritmus görbéje felülről domború.', show: jegyzet('Tipp: x = 1, x = 2;   a log₂ x felülről domború, egy egyenessel legfeljebb 2 közös pont') },
      { say: 'Ezzel az alapfüggvények emelt szinten is a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak az alapfüggvények emelt szinten is! 💪') },
    ] },
  ],
};
