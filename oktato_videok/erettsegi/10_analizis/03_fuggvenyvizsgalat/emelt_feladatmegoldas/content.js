// Érettségi · Emelt szint · 10. Analízis · 10.3 Függvényvizsgálat és szélsőérték-feladatok (CSAK EMELT) · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2023. okt. 4. a) (6 p), 2023. okt. 7. d) (6 p), 2023. okt. 8. d) (5 p), 2025. máj. 7. b) (8 p),
// 2022. okt. 8. b) (8 p), 2021. okt. 9. c) (7 p), 2021. máj. 8. b) (9 p), 2024. okt. 8. c) (10 p) – összesen 59 pont, a pontozás a
// javítási-értékelési útmutatókból. Saját házi kihívás: a legkisebb felszínű, felül nyitott 1 literes henger.
// Már más videóban szerepel (csak visszautalás): 2020. máj. 9. b) – 7.2 E FM (jegyár, deriválással); ugyanezen feladatok más részei:
// 2023. okt. 4. b) – 6.2 E FM, 7. a) – 8.1 E FM, 7. c) – 9.5 E FM, 8. b) – 6.4 E FM; 2025. máj. 7. a) – 6.1 E FM, 7. c) – 2.1 E FM;
// 2022. okt. 8. c) – 2.3 E FM; 2021. okt. 9. a) – 6.8 E FM; 2021. máj. 8. a) – 5.1 E FM; 2024. okt. 8. a) – 3.4 E FM, 8. b) – 8.1 E FM.
// Fel nem használt, további gyakorlásra: 2022. máj. 7. c), 2023. máj. 6. c), 2024. máj. 7. c), 2026. máj. 9. b) (a vizsgatipp-dián).
// Párja: ../emelt_tananyag (annak példáit nem ismétli). Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 29. Ábrák: ../abrak103.js.
const { lev, sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const F = require('../abrak103');

const telj = (e) => ({ ...e, teljes: true });
const NW = (x) => `<span style="display:inline-block;width:0;white-space:nowrap">${x}</span>`;   // hosszú sor művelet nélkül: ne törjön meg
const K = (x, k) => `${x}<sup>${k}</sup>`;
const N = (x) => K(x, 2);
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 560 });
const TABLA = (id, o, leiras, sz) => telj(A.abra(id, F.vizsgalat({ sz: sz || 900, ...o }), leiras));
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });

const NEGY = F.negyParabola({ sz: 1180 });
const KER = F.kerites({ sz: 560 });
const GOMB = F.felgomb({ sz: 560 });

module.exports = {
  id: 'erettsegi_10_3_emelt_fuggvenyvizsgalat_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 10. Analízis',
  lesson: 'Függvényvizsgálat, szélsőérték – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most nyolc emelt szintű érettségi feladat jön a függvényvizsgálatra és a szélsőérték-feladatokra, összesen 59 pontért.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Melyik az a szám, amelyből a saját négyzetét kivonva a lehető legnagyobb eredményt kapod?',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'iras', text: 'x − x² = max?', at: 0.45 }] },
    { say: 'A választ a második feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz grafikonos feladat, kerítés, valószínűség, doboz és téglatest, egy torta a búra alatt, sorsjegy és zabhegyezés.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Grafikon és derivált', szo: 'grafikonos' }, { html: 'Kerítés, valószínűség', szo: 'kerítés' },
        { html: 'Doboz, téglatest, torta', szo: 'doboz' }, { html: 'Sorsjegy, zabhegyezés', szo: 'sorsjegy' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 10.3', title: 'Függvényvizsgálat, szélsőérték – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Melyik grafikon lehet az f-é?', steps: [
      KARTYA('Az első 2023 októberéből, 6 pontért. Egy másodfokú f függvényről tudjuk, hogy egy a helyen a függvényérték, az első derivált és a második derivált is pozitív. Döntsd el a négy grafikonról, hogy a három állítás igaz-e rájuk, és melyik lehet az f grafikonja!',
        1, 1, '2023. október · emelt, I. rész, 4. a)', 6, `Adott a valós számok halmazán értelmezett másodfokú f függvény. Ismert, hogy egy adott a ∈ <b>R</b> helyen f(a) &gt; 0, f′(a) &gt; 0 és f″(a) &gt; 0 mindegyike teljesül.\na) Az alábbi ábrákon négy másodfokú függvény grafikonja látható. Ezek alapján töltse ki a táblázat üres mezőit aszerint, hogy a megfelelő kijelentés igaz vagy hamis, majd döntse el, hogy a négy grafikon közül melyik lehet az f függvényé! (Válaszait itt nem kell indokolnia.)\noszlopok: az a helyen a függvényérték pozitív · az a helyen az első derivált értéke pozitív · az a helyen a második derivált értéke pozitív`),
      { say: 'Mindhárom feltétel leolvasható a grafikonról. A függvényérték pozitív, ha a pont az x tengely fölött van. Az első derivált pozitív, ha ott a függvény nő, vagyis az érintő felfelé mutat. A második derivált pozitív, ha a parabola felfelé nyílik.',
        show: sor('blue', '💡', 'f(a) &gt; 0: a pont a tengely fölött · f′(a) &gt; 0: ott nő · f″(a) &gt; 0: felfelé nyílik (∪)') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: a négy grafikon', steps: [
      { say: 'Nézzük a négy grafikont, és rajzoljuk be az érintőt az a helyen!',
        show: [telj(A.abra('p', NEGY, 'négy kis parabola, mindegyiken megjelölve az a hely')), cs('p', { mutat: ['e1', 'e2', 'e3', 'e4'] })] },
      { say: 'Az első: a pont a tengely alatt van, ez hamis. Az érintő vízszintes, ez is hamis, ezt a feladat megadta. A parabola lefelé nyílik: hamis.',
        show: sor('red', 'I.', 'f(a) &gt; 0: hamis   ·   f′(a) &gt; 0: hamis (megadva)   ·   f″(a) &gt; 0: hamis') },
      { say: 'A második: a pont a tengely fölött, igaz. A függvény ott nő, igaz. De lefelé nyílik: hamis.',
        show: sor('amber', 'II.', 'f(a) &gt; 0: igaz   ·   f′(a) &gt; 0: igaz   ·   f″(a) &gt; 0: hamis') },
      { say: 'A harmadik: fölötte, igaz. Nő, igaz. Felfelé nyílik, igaz. A negyedik: fölötte, igaz; csökken, hamis; felfelé nyílik, igaz.',
        show: [sor('green', 'III.', 'f(a) &gt; 0: igaz   ·   f′(a) &gt; 0: igaz   ·   f″(a) &gt; 0: igaz'), sor('amber', 'IV.', 'f(a) &gt; 0: igaz   ·   f′(a) &gt; 0: hamis   ·   f″(a) &gt; 0: igaz')] },
      { say: 'Csak a harmadiknál igaz mind a három: az f grafikonja a harmadik lehet. A pontozás: az első oszlop 1, a második és a harmadik 2-2 pont, a döntés 1 pont.',
        show: [valasz('Az f függvény grafikonja a <b>III.</b> grafikon lehet.'), pontok('1. oszlop: 1 + 2. oszlop: 2 + 3. oszlop: 2 + döntés: 1 = 6 pont (hibás mezőnként −1)')] },
    ] },
    // 4
    { kicker: '2. feladat', title: 'A legnagyobb ültetvény', steps: [
      KARTYA('A második 2023 októberéből, 6 pontért. Egy téglalap alakú ültetvény két oldalát természetes határ védi, a másik két oldalra kerítés kell. Az egyik oldalon a kerítés méterenként 5 ezer, a másikon 10 ezer forint, és 400 ezer forint áll rendelkezésre. Mekkora legyen a két szakasz, hogy a terület a legnagyobb legyen?',
        2, 1, '2023. október · emelt, II. rész, 7. d)', 6, 'Különleges facsemeték neveléséhez egy téglalap alakú részt akarnak elkeríteni. A téglalap két szomszédos oldala természetes határokkal védhető, ezért csak a másik két oldalon kell kerítést építeni. A környezeti adottságok miatt a kerítés építési költsége a két oldalon különböző: az egyik oldalon 5 ezer Ft/m, a másik oldalon pedig 10 ezer Ft/m. A kerítés építésére összesen 400 ezer Ft áll rendelkezésre.\nd) Hogyan kell megválasztani a két kerítésszakasz hosszát, hogy a rendelkezésre álló összegből a legnagyobb területű ültetvényt lehessen elkeríteni?'),
      { say: 'Ennek a feladatnak az a) részét a 8.1-es, a c) részét a 9.5-ös emelt videóban már láttad. Az ötlet: a pénz a mellékfeltétel, a terület a célfüggvény.',
        show: [GR('k', KER, 'téglalap alakú ültetvény, két oldalán természetes határ, két oldalán kerítés'), cs('k', { mutat: ['x', 'y'] }), sor('blue', '💡', 'mellékfeltétel: a költség = 400;   célfüggvény: T = x · y')] },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: költségből terület', steps: [
      { say: 'Az 5 ezres szakasz legyen x, a 10 ezres y méter. A költség 5x plusz 10y, ez 400. Kivonunk 5x-et: 10y egyenlő 400 mínusz 5x. Osztunk 10-zel: y egyenlő 40 mínusz 0,5x.',
        show: [GR('k', KER, 'az ültetvény a két kerítésszakasszal'), cs('k', { mutat: ['x+y'] }), lev('5x + 10y', '400', '− 5x'), lev('10y', '400 − 5x', ': 10'), lev('y', '40 − 0,5x')] },
      { say: 'A terület x-szer y. Behelyettesítjük y-t, és felbontjuk a zárójelet: 40x mínusz 0,5x négyzet.',
        show: [lev('T(x)', 'x(40 − 0,5x)', 'T = x · y', { uj: true, tone: 'purple' }), lev('', `40x − 0,5${N('x')}`, 'zárójelbontás', { tone: 'purple' })] },
      { say: 'Mivel y is pozitív, x 0 és 80 között van.', show: sor('purple', '!', 'y = 40 − 0,5x &gt; 0   ⟶   0 &lt; x &lt; 80') },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: a legnagyobb terület', steps: [
      { say: 'A derivált 40 mínusz x. Ez legyen nulla! Hozzáadunk x-et: x egyenlő 40.',
        show: [lev('T′(x)', '40 − x', 'deriválás'), lev('40 − x', '0', '+ x'), lev('x', '40')] },
      { say: 'Itt a derivált pluszból mínuszba vált, tehát maximum. Ekkor y egyenlő 40 mínusz 20, az 20.',
        show: [sor('green', '!', 'T′:  + → −   ⟶   maximum'), lev('y', '40 − 0,5 · 40 = 20', 'x = 40')] },
      { say: 'A válasz: az 5 ezer forintos oldal 40 méter, a 10 ezer forintos 20 méter. A terület 800 négyzetméter. Ellenőrzés: 5-ször 40 plusz 10-szer 20 az 400.',
        show: [valasz('5 ezer Ft/m-es oldal: <b>40 m</b>,   10 ezer Ft/m-es oldal: <b>20 m</b>   (T = 800 m²)'), ELL('5 · 40 + 10 · 20 = 400 ✓')] },
      { say: 'A pontozás: a költség egyenlete 1, y kifejezése 1, a területfüggvény 1, a maximum megtalálása és igazolása 2, a válasz 1 pont. Az útmutató teljes négyzetté alakítást is elfogad, az is teljes pontot ér.',
        show: telj(pontok('5x + 10y = 400: 1 + y = 40 − 0,5x: 1 + T(x): 1 + T′ = 0, x = 40: 1 + előjelváltás: 1 + válasz: 1 = 6 pont')) },
    ] },
    // 7
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: szám mínusz a négyzete', steps: [
      { say: 'És itt a videó eleji kérdés! Melyik számból kivonva a négyzetét kapjuk a legnagyobbat? A függvény f x egyenlő x mínusz x négyzet.',
        show: sor('blue', '❓', `f(x) = x − ${N('x')} = max?`) },
      { say: 'A derivált 1 mínusz 2x. Ez legyen nulla! Hozzáadunk 2x-et, és osztunk 2-vel: x egyenlő egy ketted.',
        show: [lev('f′(x)', '1 − 2x', 'deriválás'), lev('1 − 2x', '0', '+ 2x,  : 2'), lev('x', tort(1, 2))] },
      { say: 'A második derivált mínusz 2, negatív: ez maximum.', show: lev('f″(x)', '−2', '&lt; 0:  maximum', { uj: true }) },
      { say: 'A szám az egy ketted, és az eredmény egy ketted mínusz egy negyed, vagyis egy negyed.',
        show: valasz(`x = <b>${tort(1, 2)}</b>:   ${tort(1, 2)} − ${tort(1, 4)} = <b>${tort(1, 4)}</b>`) },
      { say: 'Ellenőrzés: 0,4-nél 0,24, 0,6-nál is 0,24. Mindkettő kevesebb egy negyednél.', show: ELL('f(0,4) = f(0,6) = 0,24 &lt; 0,25 ✓') },
    ] },
    // 8
    { kicker: '3. feladat', title: 'A legvalószínűbb átjárás', steps: [
      KARTYA('A harmadik szintén 2023 októberéből, 5 pontért. Egy játékban három tartomány között átjárók vannak, mindegyik p valószínűséggel van nyitva. A c) részben igazolták: annak a valószínűsége, hogy A-ból pontosan egy másik tartományba lehet eljutni, 2p mínusz 4p négyzet plusz 2p a köbön. Milyen p-nél a legnagyobb ez a valószínűség, és mennyi ekkor?',
        3, 2, '2023. október · emelt, II. rész, 8. d)', 5, `Egy számítógépes játékban egy kör alakú tartomány három résztartományra van felosztva (A, B, C). Bármely két tartomány között egy átjáró van. A tartományok közötti átjárók mindegyike a többitől függetlenül p valószínűséggel van nyitva (0 &lt; p &lt; 1).\nLegyen az E<sub>1</sub> esemény az, hogy az A tartományból pontosan egy másik tartományba lehet eljutni. (A c) rész szerint: P(E<sub>1</sub>) = 2p − 4p² + 2p³.)\nd) Határozza meg a p valószínűség értékét úgy, hogy az E<sub>1</sub> esemény valószínűsége a lehető legnagyobb legyen, majd számítsa ki ekkor az E<sub>1</sub> esemény valószínűségét!`),
      { say: 'A b) részt, egy másodfokú egyenlőtlenséget, a 6.4-es emelt videóban megoldottuk. Most a valószínűség p-nek egy harmadfokú függvénye a 0 és 1 közötti nyílt intervallumon.',
        show: sor('blue', '💡', `f(p) = 2p − 4${N('p')} + 2${K('p', 3)},    0 &lt; p &lt; 1:   maximum?`) },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás: p = 1/3', steps: [
      { say: 'A derivált 2 mínusz 8p plusz 6p négyzet. Ez legyen nulla! Osztunk 2-vel, és rendezzük: 3p négyzet mínusz 4p plusz 1 egyenlő 0.',
        show: [lev('f′(p)', `2 − 8p + 6${N('p')}`, 'deriválás'), lev(`2 − 8p + 6${N('p')}`, '0', ': 2,  rendezés'), lev(`3${N('p')} − 4p + 1`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképlettel 4 plusz-mínusz gyök alatt 16 mínusz 12, per 6, vagyis 4 plusz-mínusz 2, per 6. A gyökök egyharmad és 1.',
        show: [lev('p', `${tort('4 ± √(16 − 12)', 6)} = ${tort('4 ± 2', 6)}`), lev('p<sub>1</sub>', `${tort('4 − 2', 6)} = ${tort(1, 3)}`), lev('p<sub>2</sub>', `${tort('4 + 2', 6)} = 1`)] },
      { say: 'A p egyenlő 1 nincs benne a nyílt intervallumban, mert p kisebb 1-nél. Marad az egyharmad.', show: sor('red', '!', `p = 1 ∉ ]0; 1[   ⟶   csak p = ${tort(1, 3)} marad`) },
    ] },
    // 10
    { kicker: '3. feladat', title: '3. megoldás: a maximum igazolása', steps: [
      { say: 'Nézzük a derivált előjelét! Egyharmad előtt pozitív, utána, 1-ig negatív.',
        show: [TABLA('t', { pontok: ['1/3'], fej: ['0 &lt; p &lt; 1/3', '1/3', '1/3 &lt; p &lt; 1'], sorok: [{ nev: 'f′(p)', j: ['+', '0', '−'] }, { nev: 'f(p)', j: ['↗', '8/27', '↘'] }, { nev: 'szélsőérték', j: ['', 'max', ''] }] },
          'táblázat: a derivált előjele a 0 és 1 között, maximum az egyharmadnál', 760), cs('t', { mutat: [F.egyben(0, 3)] })] },
      { say: 'A függvény nőből csökkenőbe vált, ez maximum. A második derivált is mutatja: mínusz 8 plusz 12p, az egyharmadnál mínusz 4.',
        show: [cs('t', { mutat: [F.egyben(1, 3), F.egyben(2, 3)], szin: [['c2_1', 'piros']] }), lev('f″(p)', '−8 + 12p', 'deriválás'), lev(`f″(${tort(1, 3)})`, '−8 + 4 = −4', '&lt; 0:  maximum')] },
    ] },
    // 11
    { kicker: '3. feladat', title: '3. megoldás: a valószínűség', steps: [
      { say: 'Most számoljuk ki a valószínűséget! Az egyharmadot beírjuk a képletbe: 2 harmad mínusz 4 kilenced plusz 2 huszonheted.',
        show: [lev('P(E<sub>1</sub>)', `2p − 4${N('p')} + 2${K('p', 3)}`, `p = ${tort(1, 3)}`), lev('', `${tort(2, 3)} − ${tort(4, 9)} + ${tort(2, 27)}`, 'közös nevező: 27')] },
      { say: 'Közös nevezőn 18 mínusz 12 plusz 2 huszonheted, vagyis 8 huszonheted, körülbelül 0,296.',
        show: [lev('', `${tort('18 − 12 + 2', 27)} = ${tort(8, 27)}`), valasz(`p = <b>${tort(1, 3)}</b>:   P(E<sub>1</sub>) = <b>${tort(8, 27)}</b> ≈ 0,296`), ELL('f(0,3) = 0,294,   f(0,4) = 0,288   &lt; 0,296 ✓')] },
      { say: 'A pontozás: a derivált 1, a gyökök 1, a p egyenlő 1 kizárása 1, a maximum igazolása 1, a valószínűség 1 pont.',
        show: telj(pontok('f′(p): 1 + gyökök: 1 + p = 1 kizárása: 1 + max igazolása: 1 + 8/27: 1 = 5 pont')) },
    ] },
    // 12
    { kicker: '4. feladat', title: 'A legnagyobb tárolódoboz', steps: [
      KARTYA('A negyedik 2025 májusából, 8 pontért. Felül nyitott, négyzet alapú dobozt készítünk. Az alaplap anyaga négyzetdeciméterenként 4 tallér, az oldallapoké 3 tallér, és 300 tallérunk van. Határozd meg a legnagyobb térfogatú doboz éleit!',
        4, 2, '2025. május · emelt, II. rész, 7. b)', 8, 'Felül nyitott, négyzet alapú egyenes hasáb alakú tárolódobozt készítünk. A doboz alaplapjának anyagköltsége 4 tallér négyzetdeciméterenként, az oldallapok anyagköltsége 3 tallér négyzetdeciméterenként. Az egész doboz anyagköltségére összesen 300 tallér áll rendelkezésre.\nb) Határozza meg a 300 tallérból elkészíthető maximális térfogatú doboz éleinek hosszát!'),
      { say: 'Az a) részt a 6.1-es, a c) részt, a színezést, a 2.1-es emelt videóban oldottuk meg. Az alapél legyen a, a magasság b. Négy oldallap van, mindegyik a-szor b, és csak egy alaplap, mert felül nyitott.',
        show: sor('blue', '💡', 'alapél: a, magasság: b;   1 alaplap (a²) + 4 oldallap (ab)') },
    ] },
    // 13
    { kicker: '4. feladat', title: '4. megoldás: a = 5, b = 10/3', steps: [
      { say: 'A költség 4-szer a négyzet, plusz 3-szor 4ab, vagyis 4a négyzet plusz 12ab, ez 300. Kivonunk 4a négyzetet, és osztunk 12a-val.',
        show: [lev(`4${N('a')} + 3 · 4ab`, '300', 'összevonás'), lev(`4${N('a')} + 12ab`, '300', `− 4${N('a')}`), lev('12ab', `300 − 4${N('a')}`, ': 12a')] },
      { say: 'Tagonként osztva b egyenlő 25 per a mínusz a per 3.', show: lev('b', `${tort(`300 − 4${N('a')}`, '12a')} = ${tort(25, 'a')} − ${tort('a', 3)}`) },
      { say: 'A térfogat a négyzet szor b. Behelyettesítve és kibontva 25a mínusz a a köbön per 3. Mivel b pozitív, a 0 és gyök 75 között van.',
        show: [lev('V(a)', `${N('a')}(${tort(25, 'a')} − ${tort('a', 3)})`, `V = ${N('a')} · b`, { uj: true, tone: 'purple' }), lev('', `25a − ${tort(K('a', 3), 3)}`, 'zárójelbontás', { tone: 'purple' }), sor('purple', '!', 'b &gt; 0   ⟶   0 &lt; a &lt; √75')] },
    ] },
    // 14
    { kicker: '4. feladat', title: '4. megoldás: a legnagyobb térfogat', steps: [
      { say: 'A derivált 25 mínusz a négyzet. Ez legyen nulla! Hozzáadunk a négyzetet, és gyököt vonunk. Az a pozitív, tehát a egyenlő 5.',
        show: [lev('V′(a)', `25 − ${N('a')}`, 'deriválás'), lev(`25 − ${N('a')}`, '0', `+ ${N('a')},  √   (a &gt; 0)`), lev('a', '5')] },
      { say: 'A második derivált mínusz 2a, negatív: maximum. Ekkor b egyenlő 5 mínusz 5 harmad, vagyis 10 harmad.',
        show: [lev('V″(a)', '−2a', '&lt; 0:  maximum', { uj: true }), lev('b', `${tort(25, 5)} − ${tort(5, 3)} = ${tort(10, 3)}`, 'a = 5')] },
      { say: 'A doboz alapéle 5 deciméter, a magassága 10 harmad, körülbelül 3,33 deciméter. A térfogata 250 harmad köbdeciméter. Ellenőrzés: a költség 100 plusz 200, éppen 300.',
        show: [valasz(`alapél: <b>5 dm</b>,   magasság: <b>${tort(10, 3)} dm</b> ≈ 3,33 dm   (V = ${tort(250, 3)} dm³ ≈ 83,3 dm³)`), ELL(`4 · 25 + 12 · 5 · ${tort(10, 3)} = 100 + 200 = 300 ✓`)] },
      { say: 'A pontozás: költség 1, b kifejezése 1, a térfogat 1, a függvény 1, a derivált 1, a és b 1, a maximum igazolása 1, a válasz 1 pont. Mértékegység nélkül 1 pont levonás jár!',
        show: telj(pontok('költség: 1 + b: 1 + V: 1 + f(a): 1 + f′: 1 + a = 5, b = 10/3: 1 + max: 1 + válasz: 1 = 8 pont')) },
    ] },
    // 15
    { kicker: '5. feladat', title: 'A legkisebb felszínű téglatest', steps: [
      KARTYA('Az ötödik 2022 októberéből, 8 pontért. Egy téglatest térfogata 72 köbdeciméter, és az egyik éle kétszer olyan hosszú, mint egy másik. Határozd meg a minimális felszínű ilyen téglatest éleit!',
        5, 2, '2022. október · emelt, II. rész, 8. b)', 8, 'Egy téglatest térfogata 72 dm<sup>3</sup>. A téglatest egyik éle kétszer olyan hosszú, mint egy másik éle.\nb) Határozza meg az ilyen tulajdonságú téglatestek közül a minimális felszínű téglatest éleinek hosszát!'),
      { say: 'A c) részt a 2.3-as emelt videóban láttad. Az élek legyenek a, 2a és b. A térfogat a mellékfeltétel, a felszín a célfüggvény.',
        show: sor('blue', '💡', 'élek: a, 2a, b;   mellékfeltétel: 2a²b = 72;   célfüggvény: a felszín') },
    ] },
    // 16
    { kicker: '5. feladat', title: '5. megoldás: 3, 6 és 4 dm', steps: [
      { say: 'A térfogat a-szor 2a-szor b, vagyis 2a négyzet b, ez 72. Osztunk 2a négyzettel: b egyenlő 36 per a négyzet.',
        show: [lev(`2${N('a')} · b`, '72', `: 2${N('a')}`), lev('b', tort(36, N('a')))] },
      { say: 'A felszín kétszer a háromféle lap: 2-szer, a-szor 2a, plusz a-szor b, plusz 2a-szor b. Ez 4a négyzet plusz 6ab.',
        show: [lev('A', `2(2${N('a')} + ab + 2ab)`, 'három lappár', { uj: true, tone: 'purple' }), lev('', `4${N('a')} + 6ab`, 'zárójelbontás', { tone: 'purple' })] },
      { say: 'Behelyettesítjük b-t, és egyszerűsítünk a-val: 4a négyzet plusz 216 per a, ahol a pozitív.',
        show: [lev('A(a)', `4${N('a')} + 6a · ${tort(36, N('a'))}`, 'b behelyettesítve', { tone: 'purple' }), lev('', `4${N('a')} + ${tort(216, 'a')}`, 'egyszerűsítés (a &gt; 0)', { tone: 'purple' })] },
      { say: 'Ezt deriváljuk: 8a mínusz 216 per a négyzet.', show: lev('A′(a)', `8a − ${tort(216, N('a'))}`, 'deriválás', { uj: true }) },
    ] },
    // 17
    { kicker: '5. feladat', title: '5. megoldás: a legkisebb felszín', steps: [
      { say: 'A derivált legyen nulla! Hozzáadunk 216 per a négyzetet, és szorzunk a négyzettel: 8a a köbön egyenlő 216.',
        show: [lev(`8a − ${tort(216, N('a'))}`, '0', `+ ${tort(216, N('a'))},  · ${N('a')}`), lev(`8${K('a', 3)}`, '216', ': 8')] },
      { say: 'Osztunk 8-cal: a a köbön egyenlő 27. Köbgyököt vonunk: a egyenlő 3.', show: [lev(K('a', 3), '27', '∛'), lev('a', '3')] },
      { say: 'A második derivált 8 plusz 432 per a a köbön, ez minden pozitív a-ra pozitív. Ez tehát minimum. A b egyenlő 36 per 9, az 4.',
        show: [lev('A″(a)', `8 + ${tort(432, K('a', 3))}`, '&gt; 0:  minimum', { uj: true }), lev('b', `${tort(36, 9)} = 4`, 'a = 3')] },
      { say: 'Az élek: 3, 6, és 36 per 9, vagyis 4 deciméter. A felszín 108 négyzetdeciméter. Ellenőrzés: 3-szor 6-szor 4 az 72.',
        show: [valasz('élek: <b>3 dm, 6 dm, 4 dm</b>   (A = 108 dm²)'), ELL('3 · 6 · 4 = 72 ✓,   A(2) = 124,   A(4) = 118   &gt; 108 ✓')] },
      { say: 'A pontozás: élek jelölése 1, b kifejezése 1, a felszín 1, a deriválás 2, a egyenlő 3 1, a minimum igazolása 1, az élek 1 pont. Itt is jó út a számtani és mértani közép.',
        show: telj(pontok('jelölés: 1 + b = 36/a²: 1 + A(a): 1 + deriválás: 2 + a = 3: 1 + minimum: 1 + élek: 1 = 8 pont')) },
    ] },
    // 18
    { kicker: '6. feladat', title: 'A legnagyobb torta a búra alatt', steps: [
      KARTYA('A hatodik 2021 októberéből, 7 pontért. Egy henger alakú torta egy 15 centi sugarú félgömb alakú búra alatt áll, a fedőlapja a félgömbre illeszkedik. Az m magasságú torta térfogata 225 pi m mínusz pi m a köbön. Igazold, hogy a legnagyobb ilyen torta térfogata kisebb, mint a félgömb térfogatának 60 százaléka!',
        6, 3, '2021. október · emelt, II. rész, 9. c)', 7, 'Egy forgáshenger alakú tortát egy 15 cm sugarú, félgömb alakú védőbúra alatt helyezünk el. A torta a félgömb határoló körének síkján áll, és a torta fedőlapjának határoló köre a félgömbre illeszkedik (az ábra szerint).\nb) Igazolja, hogy az m cm magasságú torta térfogata (köbcentiméterben mérve) 225πm − πm<sup>3</sup>. (0 &lt; m &lt; 15)\nc) Igazolja, hogy a védőbúra alatt (a fent leírt módon) elhelyezhető maximális térfogatú torta térfogata kisebb, mint a félgömb térfogatának 60%-a!'),
    ] },
    // 19
    { kicker: '6. feladat', title: '6. megoldás: honnan jön a képlet?', steps: [
      { say: 'Honnan jön a képlet? A tengelymetszetben a búra sugara, a torta sugara és magassága derékszögű háromszöget alkot. A Pitagorasz-tétel: r négyzet plusz m négyzet egyenlő 15 a négyzeten.',
        show: [GR('g', GOMB, 'a félgömb tengelymetszete a beírt téglalappal, a sugár a téglalap sarkához'), cs('g', { mutat: ['henger', 'sug', 'cimke'] }), lev(`${N('r')} + ${N('m')}`, `${N(15)}`, `− ${N('m')}`), lev(N('r'), `225 − ${N('m')}`)] },
      { say: 'A henger térfogata r négyzet pi m. Beírjuk r négyzetet, és felbontjuk a zárójelet: 225 pi m mínusz pi m a köbön. Ezt kellett a b) részben igazolni.',
        show: [lev('V', `${N('r')}π · m`, 'henger', { uj: true, tone: 'purple' }), lev('', `(225 − ${N('m')})πm`, 'r² behelyettesítve', { tone: 'purple' }), lev('', `225πm − π${K('m', 3)}`, 'zárójelbontás', { tone: 'purple' })] },
    ] },
    // 20
    { kicker: '6. feladat', title: '6. megoldás: a legnagyobb torta', steps: [
      { say: 'A derivált 225 pi mínusz 3 pi m négyzet. Ez legyen nulla! Osztunk pivel, és hozzáadunk 3m négyzetet: 225 egyenlő 3m négyzet.',
        show: [lev('V′(m)', `225π − 3π${N('m')}`, 'deriválás'), lev(`225π − 3π${N('m')}`, '0', `: π,  + 3${N('m')}`), lev('225', `3${N('m')}`, ': 3')] },
      { say: 'Osztunk 3-mal: 75 egyenlő m négyzet. Gyököt vonunk: m egyenlő 5 gyök 3, körülbelül 8,66. Ez a 0 és 15 között van.',
        show: [lev('75', N('m'), '√   (m &gt; 0)'), lev('m', '√75 = 5√3 ≈ 8,66', '0 &lt; m &lt; 15')] },
      { say: 'A második derivált mínusz 6 pi m, ez negatív: maximum. Ekkor r négyzet egyenlő 225 mínusz 75, vagyis 150.',
        show: [lev('V″(m)', '−6πm', '&lt; 0:  maximum', { uj: true }), lev(N('r'), '225 − 75 = 150', `${N('m')} = 75`)] },
    ] },
    // 21
    { kicker: '6. feladat', title: '6. megoldás: kevesebb, mint 60%', steps: [
      { say: 'A legnagyobb térfogat 150 pi szor 5 gyök 3, vagyis 750 gyök 3 pi, körülbelül 4081 köbcentiméter.',
        show: [lev('V<sub>max</sub>', '150π · 5√3', `${N('r')}π · m`), lev('', '750√3 π ≈ 4081', 'cm³')] },
      { say: 'A félgömb térfogata kétharmad pi szor 15 a köbön, 2250 pi, körülbelül 7069.',
        show: [lev('V<sub>félgömb</sub>', `${tort(2, 3)} · ${K(15, 3)}π`, 'fél gömb', { uj: true }), lev('', '2250π ≈ 7069', 'cm³')] },
      { say: 'A hányados gyök 3 per 3, körülbelül 0,577.',
        show: [lev(tort('V<sub>max</sub>', 'V<sub>félgömb</sub>'), `${tort('750√3 π', '2250π')} = ${tort('√3', 3)}`, 'egyszerűsítés 750π-vel', { uj: true, tone: 'purple' }), lev('', '0,577', null, { jel: '≈', tone: 'purple' })] },
      { say: 'Ez kisebb 0,6-nél, az állítás igaz.', show: valasz('<b>0,577 &lt; 0,6</b>   – az állítás igaz.') },
      { say: 'A pontozás: a derivált 1, m 1, a maximum igazolása 1, r négyzet 1, a maximális térfogat 1, a félgömb 1, az összevetés 1 pont. Ellenőrzés: m egyenlő 8-nál 4046, 9-nél 4072, mindkettő kevesebb 4081-nél.',
        show: [telj(pontok('V′: 1 + m = 5√3: 1 + max: 1 + r² = 150: 1 + V<sub>max</sub>: 1 + félgömb: 1 + 0,577 &lt; 0,6: 1 = 7 pont')), ELL('V(8) ≈ 4046,   V(9) ≈ 4072   &lt; 4081 ✓')] },
    ] },
    // 22
    { kicker: '7. feladat', title: 'A sorsjegy ára', steps: [
      KARTYA('A hetedik 2021 májusából, 9 pontért. Egy sorsjegy ára 500 forint, havonta 5000 darab fogy. Ha az árat n-szer 10 forinttal csökkentik, havonta 10 n négyzettel több fogy. Melyik n-nél lenne a havi bevétel maximális?',
        7, 3, '2021. május · emelt, II. rész, 8. b)', 9, 'Egy sorsjegyből jelenleg havonta átlagosan 5000 darabot értékesítenek. Egy darab sorsjegy ára 500 Ft, de a forgalmazó cég ezt csökkenteni szeretné. A sorsjegy ára 10 Ft-os lépésekben csökkenthető. Azt feltételezik, hogy ha az ár n-szer 10 Ft-tal alacsonyabb lesz, akkor havonta 10n<sup>2</sup>-tel több sorsjegyet tudnak eladni (n ∈ <b>N</b><sup>+</sup>). Tekintsük ezt a feltételezést helytállónak.\nb) Határozza meg azt az n értéket, amelyre a sorsjegyek eladásából származó havi bevétel maximális lenne!'),
      { say: 'Az a) részt az 5.1-es emelt videóban oldottuk meg. A bevétel az ár szorozva a darabszámmal. Vigyázz: n csak egész lehet, ezt a végén figyelembe kell venni!',
        show: sor('blue', '💡', 'bevétel = ár · darabszám;   n egész!') },
    ] },
    // 23
    { kicker: '7. feladat', title: '7. megoldás: 27 lépés, 230 forint', steps: [
      { say: 'Az új ár 500 mínusz 10n, a darabszám 5000 plusz 10 n négyzet. A szorzatot kibontjuk, és a hatványok szerint rendezzük: mínusz 100 n a köbön plusz 5000 n négyzet mínusz 50 ezer n plusz 2,5 millió.',
        show: [lev('bevétel', `(500 − 10n)(5000 + 10${N('n')})`, 'ár · darabszám'), lev('', NW(`−100${K('n', 3)} + 5000${N('n')} − 50 000n + 2 500 000`))] },
      { say: 'Vizsgáljuk ezt pozitív valós x-re! A derivált mínusz 300x négyzet plusz 10 ezer x mínusz 50 ezer. Ez legyen nulla! Osztunk mínusz 100-zal: 3x négyzet mínusz 100x plusz 500 egyenlő 0.',
        show: [lev('f′(x)', `−300${N('x')} + 10 000x − 50 000`, 'deriválás', { uj: true }), lev(`−300${N('x')} + 10 000x − 50 000`, '0', ': (−100)'), lev(`3${N('x')} − 100x + 500`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképlettel 100 plusz-mínusz gyök alatt 10 ezer mínusz 6 ezer, per 6. A zérushelyek körülbelül 6,13 és 27,21.',
        show: [lev('x', `${tort('100 ± √(10 000 − 6000)', 6)}`), lev('', tort('100 ± √4000', 6)), lev('x<sub>1</sub>', '6,13', null, { jel: '≈' }), lev('x<sub>2</sub>', '27,21', null, { jel: '≈' })] },
    ] },
    // 24
    { kicker: '7. feladat', title: '7. megoldás: melyik egész n a jó?', steps: [
      { say: 'A derivált lefelé nyíló parabola: a gyökök között pozitív, kívül negatív. A 27,21-ben pluszból mínuszba vált: ez a maximum. A 6,13-ban minimum van.',
        show: [TABLA('t', { pontok: ['6,13', '27,21'], fej: ['0 &lt; x &lt; 6,13', '6,13', '6,13 &lt; x &lt; 27,21', '27,21', 'x &gt; 27,21'], iw: 300, pw: 140,
          sorok: [{ nev: 'f′(x)', j: ['−', '0', '+', '0', '−'] }, { nev: 'f(x)', j: ['↘', '', '↗', '', '↘'] }, { nev: 'szélsőérték', j: ['', 'min', '', 'max', ''] }] },
          'táblázat: a bevételfüggvény deriváltjának előjele, minimum 6,13-nál, maximum 27,21-nél', 1100), cs('t', { mutat: [F.egyben(0, 5), F.egyben(1, 5), F.egyben(2, 5)], szin: [['c2_3', 'piros']] })] },
      { say: 'De n egész! A két szomszéd: f 27 egyenlő 2 826 700, f 28 egyenlő 2 824 800. A 27 a nagyobb. Tehát 27-szer kell csökkenteni, 230 forintra.',
        show: [lev('f(27)', '230 · 12 290 = 2 826 700', 'ez a nagyobb'), lev('f(28)', '220 · 12 840 = 2 824 800'), valasz('n = <b>27</b>   (az ár 230 Ft, a havi bevétel 2 826 700 Ft)')] },
      { say: 'A pontozás: ár 1, darabszám 1, bevétel 1, a függvény 1, a derivált 1, a zérushelyek 1, a maximum igazolása 1, az egész n vizsgálata 2 pont. Ellenőrzés: f 26 egyenlő 2 822 400, ez is kevesebb.',
        show: [telj(pontok('ár: 1 + darab: 1 + bevétel: 1 + f(x): 1 + f′: 1 + gyökök: 1 + max: 1 + f(27) &gt; f(28): 2 = 9 pont')), ELL('f(26) = 2 822 400 &lt; 2 826 700 ✓')] },
    ] },
    // 25
    { kicker: '8. feladat', title: 'Zabhegyezés Kukutyinban', steps: [
      KARTYA('A nyolcadik, a legnehezebb, 2024 októberéből, 10 pontért. Jancsi zabot hegyez: ha k kilót tesz a gépbe, a gép k négyzet per 40, plusz 90 perc alatt végez. 1000 kiló zabot n egyenlő részre oszt. Melyik n-nél a legrövidebb a munka, és hány óra ez?',
        8, 3, '2024. október · emelt, II. rész, 8. c)', 10, `Jancsi nyári diákmunkaként zabhegyezést vállalt Kukutyinban. Tudja, hogy ha a zabhegyező gépbe k kg zabot helyez, akkor a gép   ${tort(N('k'), 40)} + 90   perc alatt végez a zabhegyezéssel. Jancsinak összesen 1000 kg zabot kell kihegyeznie a gép segítségével. Elhatározza, hogy a zabot egyenlő részekre osztva fogja kihegyezni.\nc) Az 1000 kg zabot n egyenlő részre osztjuk (n ∈ <b>Z</b><sup>+</sup>). Határozza meg n értékét úgy, hogy az 1000 kg zab kihegyezésének ideje minimális legyen! Hány óra ez a minimális idő?`),
      { say: 'Az a) részt a 3.4-es, a b) részt a 8.1-es emelt videóban láttad. Az ötlet: sok kis adag, sok 90 perces fix idő. Kevés nagy adag, a négyzetes tag nő meg. Valahol középen van az optimum.',
        show: sor('blue', '💡', 'sok rész: sok fix 90 perc;   kevés rész: nagy k² / 40   ⟶   az optimum középen') },
    ] },
    // 26
    { kicker: '8. feladat', title: '8. megoldás: 17 rész, kb. 50 óra', steps: [
      { say: 'Egy rész 1000 per n kiló. Egy adag ideje 1000 per n a négyzeten per 40, plusz 90. Ezt n-szer kell elvégezni.',
        show: lev('idő', `n · (${tort(N('(1000/n)'), 40)} + 90)`, 'n darab adag') },
      { say: 'Felbontjuk a zárójelet: egymillió per 40n, plusz 90n. Egyszerűsítve 25 ezer per n plusz 90n perc.',
        show: [lev('', `${tort('1 000 000', '40n')} + 90n`, 'zárójelbontás'), lev('', `${tort('25 000', 'n')} + 90n`, 'egyszerűsítés 40-nel')] },
      { say: 'Vizsgáljuk az f x egyenlő 25 ezer per x plusz 90x függvényt a pozitív számokon. A derivált mínusz 25 ezer per x négyzet plusz 90. Ez legyen nulla!',
        show: [lev('f′(x)', `−${tort('25 000', N('x'))} + 90`, 'deriválás', { uj: true, tone: 'purple' }), lev(`−${tort('25 000', N('x'))} + 90`, '0', `+ ${tort('25 000', N('x'))},  · ${N('x')}`, { tone: 'purple' })] },
      { say: 'Hozzáadjuk a törtet, és szorzunk x négyzettel: 90x négyzet egyenlő 25 ezer. Osztunk 90-nel, és gyököt vonunk: x egyenlő 50 harmad, körülbelül 16,67.',
        show: [lev(`90${N('x')}`, '25 000', ': 90', { tone: 'purple' }), lev(N('x'), tort(2500, 9), '√   (x &gt; 0)', { tone: 'purple' }), lev('x', `${tort(50, 3)} ≈ 16,67`, null, { tone: 'purple' })] },
    ] },
    // 27
    { kicker: '8. feladat', title: '8. megoldás: melyik egész n a jó?', steps: [
      { say: 'A derivált 16,67 előtt negatív, utána pozitív: mínuszból pluszba vált, tehát minimum. A második derivált, 50 ezer per x a köbön, is pozitív.',
        show: [sor('green', '!', 'f′:  − → +   ⟶   minimum'), lev('f″(x)', tort('50 000', K('x', 3)), '&gt; 0:  minimum')] },
      { say: 'De n egész! A két szomszédot nézzük: f 16 egyenlő 3002,5 perc, f 17 körülbelül 3000,6 perc. A 17 a jobb.',
        show: [lev('f(16)', '1562,5 + 1440 = 3002,5', 'n = 16', { uj: true }), lev('f(17)', '1470,6 + 1530 = 3000,6', 'ez a kisebb', { jel: '≈' })] },
      { say: 'A minimális idő 3000,6 perc, vagyis körülbelül 50 óra.', show: valasz('n = <b>17</b>,   a minimális idő ≈ 3000,6 perc ≈ <b>50 óra</b>') },
      { say: 'A pontozás: egy rész tömege 1, az idő képlete 2, a függvény 1, a derivált 1, a zérushely 1, a minimum igazolása 1, az egész n 1, f 16 és f 17 1, a válasz 1 pont. Ellenőrzés: 8 részre osztva 64 óra lenne, ez sokkal több.',
        show: [telj(pontok('1000/n: 1 + idő: 2 + f(x): 1 + f′: 1 + x = 50/3: 1 + min: 1 + n = 16 vagy 17: 1 + f(16), f(17): 1 + válasz: 1 = 10 pont')), ELL('n = 8: 3845 perc ≈ 64 óra &gt; 50 óra ✓')] },
    ] },
    // 28
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Szöveges feladatnál először a mellékfeltétel: abból fejezd ki az egyik változót, hogy a célfüggvény egyváltozós legyen.', show: sor('blue', '1', 'mellékfeltétel → egy változó → célfüggvény + értelmezési tartomány') },
      { say: 'A derivált nulla egyenletből csak a tartományba eső gyök marad, és a maximumot vagy minimumot mindig igazold, előjelváltással vagy második deriválttal.', show: sor('purple', '2', 'f′ = 0 → csak a tartománybeli gyök → max / min igazolása') },
      { say: 'Ha a változó csak egész lehet, a végén vesd össze a két szomszédos egészet. És mindig mértékegységgel válaszolj!', show: sor('green', '3', 'egész n: két szomszéd összevetése · válasz mértékegységgel') },
      { say: 'További gyakorlásra négy hivatalos feladat: a 2022-es májusi 7. c), a nyereség maximuma; a 2023-as májusi 6. c), a legkisebb kartonlap; a 2024-es májusi 7. c), a homokkupac; és a 2026-os májusi 9. b), a nyitott téglatest.',
        show: telj(jegyzet('További gyakorlásra: 2022. máj. emelt 7. c) (nyereség, 9 p) · 2023. máj. 6. c) (kartonlap, 8 p) · 2024. máj. 7. c) (homokkupac-kúp, 8 p) · 2026. máj. 9. b) (nyitott téglatest, 8 p)')) },
    ] },
    // 29
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: nyolc emelt szintű érettségi feladat, 59 pont! Jöjjön a házi kihívás. Egy 1 literes, felül nyitott, henger alakú bögrét készítünk. Milyen méreteknél kell a legkevesebb anyag? Hasonlítsd össze a zárt konzervdobozzal a tananyag videóból!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Egy 1 liter térfogatú, <b>felül nyitott</b> henger alakú bögrét készítünk. Mekkora legyen az alapkör sugara és a magassága, hogy a felhasznált anyag (az alaplap és a palást területének összege) a lehető legkisebb legyen?\nMilyen arányban áll itt a magasság a sugárral? És a zárt doboznál?' } },
      { say: 'Segítség: most csak egy alaplap van, a felszín r négyzet pi plusz 2000 per r.', show: jegyzet(`Tipp: A(r) = ${N('r')}π + ${tort(2000, 'r')}   (r &gt; 0)`) },
      { say: 'Ezzel a függvényvizsgálat végére értünk. A következő témában az integrálszámítás jön. Ügyes voltál, szia!', show: eredmeny('Kész: függvényvizsgálat és szélsőérték! 🎉') },
    ] },
  ],
};
