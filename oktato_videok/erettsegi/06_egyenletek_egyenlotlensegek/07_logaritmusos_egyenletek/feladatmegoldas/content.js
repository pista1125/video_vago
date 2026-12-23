// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.7 Logaritmusos egyenletek · FELADATMEGOLDÁS (középszint)
// Az egyetlen középszintű érettségi feladatot (2021. május 15. a), kutyaévek, 6 pont) a 4.3 feladatmegoldó már feldolgozta: itt csak visszautalás.
// Ezért minden feladat saját, érettségi szintű gyakorló feladat (forrás: „Gyakorló feladat”, pont nélkül). A tananyag példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, SZUNET } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const LOG = (a, x) => `log<sub>${a}</sub> ${x}`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const HAMIS = (html) => sor('red', '✗', 'Ellenőrzés: ' + html);
const KIK = (html) => sor('blue', '&gt;', '<b>Kikötés:</b>  ' + html);
const GY = 'Gyakorló feladat';
// kártya + megállás egy lépésben
const KARTYA = (say, n, szint, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg!', pause: 5,
  show: [telj(feladat(n, szint, GY, null, html)), telj(SZUNET().show)] });

module.exports = {
  id: 'erettsegi_6_7_logaritmusos_egyenletek_feladatmegoldas',
  course: 'Érettségi · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Logaritmusos egyenletek – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megtanultad, hogyan oldasz meg logaritmusos egyenletet. Most nyolc feladaton gyakoroljuk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Egy kis fejtörő: a kettes alapú logaritmusa a hármas alapú logaritmus x-nek egyenlő 1. Mennyi az x? Logaritmus a logaritmusban! A második feladat után megmutatom.',
      show: [{ t: 'cimke', html: 'log<sub>2</sub> (log<sub>3</sub> x) = 1', at: 0.3 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Lesz definíció szerinti átírás, azonos alapú logaritmusok, hamis gyök, összevonás, és két képletes feladat: a pH és a Richter-skála.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Átírás a definícióval', szo: 'definíció' }, { html: 'Azonos alap, hamis gyök', szo: 'hamis gyök' },
        { html: 'Összevonás', szo: 'összevonás' }, { html: 'pH és Richter-skála', szo: 'Richter' }] } },
    { say: 'Füzetet, tollat, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.7', title: 'Logaritmusos egyenletek – feladatok', steps: [] },
    // 2
    { kicker: 'Módszer', title: 'A recept', steps: [
      { say: 'Mielőtt belevágunk: minden feladat ugyanazzal a recepttel megy.', show: kiemelt('blue', 'A recept', 'kikötés ⟶ átalakítás ⟶ szűrés ⟶ ellenőrzés') },
      { say: 'Először a kikötés: minden logaritmus belseje pozitív. Mindig az eredeti egyenletből!', show: KIK('minden argumentum &gt; 0, az eredeti egyenletből') },
      { say: 'Aztán a definícióval vagy az azonos alap elhagyásával eltüntetjük a logaritmust.', show: sor('purple', '2', `${LOG('a', 'f(x)')} = c ⟶ f(x) = a<sup>c</sup>;      ${LOG('a', 'f(x)')} = ${LOG('a', 'g(x)')} ⟶ f(x) = g(x)`) },
      { say: 'A végén szűrünk a kikötéssel, és ellenőrzünk az eredeti egyenletben.', show: sor('green', '3', 'szűrés a kikötéssel, ellenőrzés az eredeti egyenletben') },
      { say: 'Középszinten eddig egyetlen érettségi feladat szólt kifejezetten erről: a kutyaéves feladat 2021 májusából. Azt a 4.3-as feladatmegoldó videóban már megoldottuk. Ma gyakorló feladatok jönnek, érettségi szinten.',
        show: jegyzet('Érettségin: 2021. május, II. rész 15. a) (kutyaévek) – megoldva a 4.3 feladatmegoldó videóban.') },
    ] },
    // 3
    { kicker: '1. feladat', title: 'Átírás a definícióval', steps: [
      KARTYA('Az első feladat: oldd meg a hármas alapú logaritmus x mínusz 2 egyenlő 4 egyenletet!', 1, 1,
        `Oldja meg a valós számok halmazán az alábbi egyenletet!\n${LOG('3', '(x − 2)')} = 4`),
    ] },
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Nézzük a megoldást! Kikötés: x mínusz 2 pozitív, vagyis x nagyobb 2-nél.', show: KIK('x − 2 &gt; 0   ⟶   x &gt; 2') },
      { say: 'A definícióval: x mínusz 2 egyenlő 3 a negyediken, az 81.', show: sor('purple', '1', 'x − 2 = 3<sup>4</sup> = 81') },
      { say: 'Tehát x egyenlő 83, ez nagyobb 2-nél.', show: sor('purple', '2', 'x = 83') },
      { say: 'Ellenőrzés: 83 mínusz 2 az 81, és a hármas alapú logaritmus 81 egyenlő 4.', show: ELL(`x = 83 → ${LOG('3', '81')} = 4 ✓`) },
      { say: 'Az egyenlet megoldása a 83.', show: valasz('x = <b>83</b>') },
      { say: 'Tipikus hiba: 3-szor 4-et, vagy 4 a harmadikont írni. Az alap emelkedik a kitevőre: 3 a negyediken.', show: sor('red', '!', 'x − 2 = 3 · 4   vagy   x − 2 = 4<sup>3</sup>   ✗      helyesen: 3<sup>4</sup>') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Negatív jobb oldal', steps: [
      KARTYA('A második feladat: kettes alapú logaritmus 5 mínusz x egyenlő mínusz 1.', 2, 1,
        `Oldja meg a valós számok halmazán az alábbi egyenletet!\n${LOG('2', '(5 − x)')} = −1`),
    ] },
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Lássuk! Kikötés: 5 mínusz x pozitív, vagyis x kisebb 5-nél. Figyelj az irányra!', show: KIK('5 − x &gt; 0   ⟶   x &lt; 5') },
      { say: 'A jobb oldal negatív, de ez nem baj. 5 mínusz x egyenlő 2 a mínusz elsőn, vagyis egy ketted.', show: sor('purple', '1', '5 − x = 2<sup>−1</sup> = 0,5') },
      { say: 'Tehát x egyenlő 4,5. Ez kisebb 5-nél.', show: sor('purple', '2', 'x = 4,5') },
      { say: 'Ellenőrzés: 5 mínusz 4,5 az 0,5, és a kettes alapú logaritmus 0,5 egyenlő mínusz 1.', show: ELL(`x = 4,5 → ${LOG('2', '0,5')} = −1 ✓`) },
      { say: 'A megoldás 4,5.', show: valasz('x = <b>4,5</b>') },
      { say: 'Aki itt azt írja, hogy nincs megoldás, mert a jobb oldal negatív, az elveszíti az összes pontot.', show: jegyzet('A logaritmus <b>értéke</b> lehet negatív, csak az <b>argumentum</b> legyen pozitív!') },
    ] },
    // 5
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés: kettes alapú logaritmusa a hármas alapú logaritmus x-nek egyenlő 1.', show: sor('indigo', '?', `${LOG('2', `(${LOG('3', 'x')})`)} = 1`) },
      { say: 'Kikötés: x pozitív, és a belső logaritmus is pozitív kell legyen, vagyis x nagyobb 1-nél.', show: KIK(`x &gt; 0   és   ${LOG('3', 'x')} &gt; 0   ⟶   x &gt; 1`) },
      { say: 'A külső logaritmust írjuk át először: a belső logaritmus egyenlő 2 az elsőn, vagyis 2.', show: sor('purple', '1', `${LOG('3', 'x')} = 2<sup>1</sup> = 2`) },
      { say: 'Most a belsőt: x egyenlő 3 a négyzeten, vagyis 9.', show: sor('purple', '2', `x = ${N('3')} = 9`) },
      { say: 'Ellenőrzés: a hármas alapú logaritmus 9 az 2, a kettes alapú logaritmus 2 pedig 1. Hagymaként, kívülről befelé hámozzuk le a logaritmusokat.',
        show: [ELL(`x = 9 → ${LOG('2', `(${LOG('3', '9')})`)} = ${LOG('2', '2')} = 1 ✓`), valasz('x = <b>9</b>')] },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Négyzet a logaritmusban', steps: [
      KARTYA('A harmadik feladat: ötös alapú logaritmus x négyzet mínusz 11 egyenlő 1.', 3, 2,
        `Oldja meg a valós számok halmazán az alábbi egyenletet!\n${LOG('5', `(${N('x')} − 11)`)} = 1`),
    ] },
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Nézzük! Kikötés: x négyzet mínusz 11 pozitív. Ezt nem kell most megoldani, a végén behelyettesítünk.', show: KIK(`${N('x')} − 11 &gt; 0`) },
      { say: 'A definícióval x négyzet mínusz 11 egyenlő 5 az elsőn, vagyis 5. Tehát x négyzet egyenlő 16.', show: sor('purple', '1', `${N('x')} − 11 = 5<sup>1</sup> = 5   ⟶   ${N('x')} = 16`) },
      { say: 'Két gyök van: 4 és mínusz 4.', show: sor('purple', '2', 'x = 4   vagy   x = −4') },
      { say: 'Ellenőrzés: x egyenlő 4-nél 16 mínusz 11, az 5. A mínusz 4-nél is: a négyzete 16, mínusz 11 az 5. Mindkettő jó!',
        show: ELL(`x = ±4 → ${LOG('5', '(16 − 11)')} = ${LOG('5', '5')} = 1 ✓`) },
      { say: 'Az egyenletnek két megoldása van: 4 és mínusz 4.', show: valasz('x = <b>4</b>   vagy   x = <b>−4</b>') },
      { say: 'Tipikus hiba: a mínusz 4-et ösztönösen kidobni, mert negatív. De nem az x-nek kell pozitívnak lennie, hanem a logaritmus belsejének!', show: jegyzet('Nem x &gt; 0 a feltétel, hanem az argumentum &gt; 0. A −4 is jó!') },
    ] },
    // 7
    { kicker: '4. feladat', title: 'Azonos alapú logaritmusok', steps: [
      KARTYA('A negyedik feladat: négyes alapú logaritmus 2x plusz 3 egyenlő négyes alapú logaritmus x négyzet mínusz 5.', 4, 2,
        `Oldja meg a valós számok halmazán az alábbi egyenletet!\n${LOG('4', '(2x + 3)')} = ${LOG('4', `(${N('x')} − 5)`)}`),
    ] },
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Lássuk! Kikötés: 2x plusz 3 pozitív, vagyis x nagyobb mínusz 1,5-nél, és x négyzet mínusz 5 is pozitív.', show: KIK(`2x + 3 &gt; 0  (x &gt; −1,5)   és   ${N('x')} − 5 &gt; 0`) },
      { say: 'Azonos az alap, elhagyjuk a logaritmust: 2x plusz 3 egyenlő x négyzet mínusz 5.', show: sor('purple', '1', `2x + 3 = ${N('x')} − 5   ⟶   ${N('x')} − 2x − 8 = 0`) },
      { say: 'A megoldóképlettel vagy szorzattá alakítással: x egyenlő 4, vagy x egyenlő mínusz 2.', show: sor('purple', '2', '(x − 4)(x + 2) = 0   ⟶   x = 4   vagy   x = −2') },
      { say: 'Ellenőrzés: x egyenlő 4-nél mindkét oldalon 11 áll a logaritmusban. A mínusz 2 kisebb mínusz 1,5-nél: ott mindkét oldalon mínusz 1 lenne. Hamis gyök!',
        show: [ELL(`x = 4 → ${LOG('4', '11')} = ${LOG('4', '11')} ✓`), HAMIS(`x = −2 → ${LOG('4', '(−1)')} nem létezik ✗`)] },
      { say: 'Az egyetlen megoldás a 4.', show: valasz('x = <b>4</b>      (a −2 hamis gyök)') },
    ] },
    // 8
    { kicker: '5. feladat', title: 'Két logaritmus összege', steps: [
      KARTYA('Az ötödik feladat: kettes alapú logaritmus x plusz 3, plusz kettes alapú logaritmus x mínusz 1, egyenlő 5.', 5, 2,
        `Oldja meg a valós számok halmazán az alábbi egyenletet!\n${LOG('2', '(x + 3)')} + ${LOG('2', '(x − 1)')} = 5`),
    ] },
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Kikötés: x plusz 3 pozitív, és x mínusz 1 pozitív. A közös rész: x nagyobb 1-nél.', show: KIK('x &gt; −3   és   x &gt; 1   ⟶   x &gt; 1') },
      { say: 'Összevonás a szorzat logaritmusával: kettes alapú logaritmus x plusz 3-szor x mínusz 1 egyenlő 5.', show: sor('purple', '1', `${LOG('2', '(x + 3)(x − 1)')} = 5   ⟶   (x + 3)(x − 1) = 2<sup>5</sup> = 32`) },
      { say: 'Kibontva és nullára rendezve: x négyzet plusz 2x mínusz 35 egyenlő nulla. A gyökök: 5 és mínusz 7.', show: sor('purple', '2', `${N('x')} + 2x − 35 = 0   ⟶   x = 5   vagy   x = −7`) },
      { say: 'A mínusz 7 nem nagyobb 1-nél, kiesik. Az 5-nél: kettes alapú logaritmus 8 az 3, kettes alapú logaritmus 4 az 2, összesen 5.',
        show: [HAMIS(`x = −7 → ${LOG('2', '(−4)')} nem létezik ✗`), ELL(`x = 5 → ${LOG('2', '8')} + ${LOG('2', '4')} = 3 + 2 = 5 ✓`)] },
      { say: 'A megoldás az 5.', show: valasz('x = <b>5</b>') },
      { say: 'Érdekesség: a mínusz 7-nél mindkét tényező negatív, a szorzatuk mégis 32. Az összevont alakban működne, az eredetiben nem. Ezért kell a kikötés az eredeti egyenletből!',
        show: jegyzet('x = −7: (−4) · (−8) = 32 – az összevont alakban „jó”, az eredetiben nem!') },
    ] },
    // 9
    { kicker: '6. feladat', title: 'Két logaritmus különbsége', steps: [
      KARTYA('A hatodik feladat: lg x plusz 6, mínusz lg x mínusz 3, egyenlő 1.', 6, 2,
        'Oldja meg a valós számok halmazán az alábbi egyenletet!\nlg (x + 6) − lg (x − 3) = 1'),
    ] },
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'Kikötés: x nagyobb mínusz 6-nál és nagyobb 3-nál, tehát x nagyobb 3-nál.', show: KIK('x &gt; −6   és   x &gt; 3   ⟶   x &gt; 3') },
      { say: 'A különbség a hányados logaritmusa: lg x plusz 6 per x mínusz 3 egyenlő 1. A definícióval a tört egyenlő 10.',
        show: sor('purple', '1', 'lg <span class="tort"><span>x + 6</span><span class="tv">—</span><span>x − 3</span></span> = 1   ⟶   <span class="tort"><span>x + 6</span><span class="tv">—</span><span>x − 3</span></span> = 10') },
      { say: 'Szorzunk x mínusz 3-mal, ez nem nulla: x plusz 6 egyenlő 10x mínusz 30. Tehát 9x egyenlő 36, x egyenlő 4.', show: sor('purple', '2', 'x + 6 = 10x − 30   ⟶   36 = 9x   ⟶   x = 4') },
      { say: 'Ellenőrzés: lg 10 mínusz lg 1, az 1 mínusz 0, vagyis 1.', show: ELL('x = 4 → lg 10 − lg 1 = 1 − 0 = 1 ✓') },
      { say: 'A megoldás a 4.', show: valasz('x = <b>4</b>') },
      { say: 'Tipikus hiba: lg x plusz 6 per lg x mínusz 3-at írni. A különbség a hányados logaritmusa, nem a logaritmusok hányadosa!', show: sor('red', '!', 'lg (x + 6) − lg (x − 3) = lg <span class="tort"><span>x + 6</span><span class="tv">—</span><span>x − 3</span></span>,   nem <span class="tort"><span>lg (x + 6)</span><span class="tv">—</span><span>lg (x − 3)</span></span>') },
    ] },
    // 10
    { kicker: '7. feladat', title: 'Képletes feladat: a pH', steps: [
      KARTYA('A hetedik feladat képletes. A pH egyenlő mínusz lg a hidrogénion-koncentráció. Egy oldat pH-ja 3,4. Mekkora a hidrogénion-koncentráció? És hányad részére kell csökkenteni, hogy a pH 5 legyen?', 7, 3,
        'Az oldatok kémhatását a <b>pH = −lg [H<sup>+</sup>]</b> képlet adja meg, ahol [H<sup>+</sup>] a hidrogénion-koncentráció (mol/dm<sup>3</sup>).\na) Egy oldat pH-ja 3,4. Mekkora a hidrogénion-koncentrációja? (Két értékes jegyre kerekítsen!)\nb) Hányad részére kell csökkenteni a hidrogénion-koncentrációt, hogy az oldat pH-ja 5 legyen?'),
    ] },
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'Az a) részben behelyettesítünk: mínusz lg c egyenlő 3,4, tehát lg c egyenlő mínusz 3,4.', show: sor('blue', '1', '−lg c = 3,4   ⟶   lg c = −3,4') },
      { say: 'A definícióval c egyenlő 10 a mínusz 3,4-ediken. Számológéppel ez körülbelül 0,0004 mol per köbdeciméter, normálalakban 4-szer 10 a mínusz negyediken.',
        show: sor('purple', '2', 'c = 10<sup>−3,4</sup> ≈ 0,000398 ≈ <b>4,0 · 10<sup>−4</sup></b> mol/dm<sup>3</sup>') },
      { say: 'A b) részben a pH 5 lesz, ehhez a koncentráció 10 a mínusz ötödiken. A régi és az új koncentráció hányadosa 10 a mínusz 3,4-ediken per 10 a mínusz ötödiken.',
        show: sor('purple', '3', '<span class="tort"><span>10<sup>−3,4</sup></span><span class="tv">—</span><span>10<sup>−5</sup></span></span> = 10<sup>1,6</sup> ≈ 39,8') },
      { say: 'Tehát a koncentrációt körülbelül a negyvened részére kell csökkenteni.', show: valasz('a) ≈ <b>4,0 · 10<sup>−4</sup></b> mol/dm<sup>3</sup>      b) kb. a <b>40-ed</b> részére') },
      { say: 'Ellenőrzés: mínusz lg 0,000398 körülbelül 3,4. Jó!', show: ELL('−lg 0,000398 ≈ 3,40 ✓') },
      { say: 'Tipikus hiba: a pH-k különbségét, az 1,6-ot adni válasznak. A pH-különbség kitevő: az arány 10 az 1,6-odikon.', show: jegyzet('A pH-különbség (1,6) kitevő: az arány 10<sup>1,6</sup> ≈ 40, nem 1,6!') },
    ] },
    // 11
    { kicker: '8. feladat', title: 'Képletes feladat: a Richter-skála', steps: [
      KARTYA('Az utolsó feladat a földrengésekről szól. A magnitúdó M egyenlő lg A per A nulla. Egy rengés magnitúdója 6,3. Egy másiknál a kilengés 50-szer akkora. Mekkora a magnitúdója? És hányszor akkora a kilengés egy 7,5-ös, mint egy 5,5-ös rengésnél?', 8, 3,
        'A földrengés erősségét (magnitúdóját) az <b>M = lg <span class="tort"><span>A</span><span class="tv">—</span><span>A<sub>0</sub></span></span></b> képlet adja meg, ahol A a mért kilengés, A<sub>0</sub> egy rögzített viszonyítási érték.\na) Egy földrengés magnitúdója 6,3. Egy másik rengésnél a kilengés 50-szer akkora volt. Mekkora volt a magnitúdója? (Egy tizedesre kerekítsen!)\nb) Hányszor akkora a kilengés egy 7,5-es, mint egy 5,5-es erősségű földrengésnél?'),
    ] },
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'Az a) részben az első rengésnél lg A per A nulla egyenlő 6,3. A másodiknál a kilengés 50 A.', show: sor('blue', '1', 'lg <span class="tort"><span>A</span><span class="tv">—</span><span>A<sub>0</sub></span></span> = 6,3;      M<sub>2</sub> = lg <span class="tort"><span>50A</span><span class="tv">—</span><span>A<sub>0</sub></span></span>') },
      { say: 'A szorzat logaritmusa összeg: lg 50 plusz 6,3. Az lg 50 körülbelül 1,7, így a magnitúdó 8,0.', show: sor('purple', '2', 'M<sub>2</sub> = lg 50 + lg <span class="tort"><span>A</span><span class="tv">—</span><span>A<sub>0</sub></span></span> ≈ 1,7 + 6,3 = <b>8,0</b>') },
      { say: 'A b) részben a két magnitúdó különbsége 2. Ez a két lg különbsége, vagyis a kilengések arányának logaritmusa.', show: sor('purple', '3', 'lg <span class="tort"><span>A<sub>1</sub></span><span class="tv">—</span><span>A<sub>2</sub></span></span> = 7,5 − 5,5 = 2   ⟶   <span class="tort"><span>A<sub>1</sub></span><span class="tv">—</span><span>A<sub>2</sub></span></span> = 10<sup>2</sup> = 100') },
      { say: 'Tehát a kilengés százszor akkora.', show: valasz('a) M ≈ <b>8,0</b>      b) <b>100-szor</b> akkora') },
      { say: 'Az 50-szeres kilengés csak 1,7-del növeli a magnitúdót. Ezért a logaritmikus skála: a hatalmas különbségeket is kis számokkal írja le.', show: jegyzet('50-szeres kilengés ⟶ csak +1,7 magnitúdó; +2 magnitúdó ⟶ 100-szoros kilengés.') },
    ] },
    // 12
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! A kikötés az első sor, és a végén vesd össze vele a gyököket.', show: sor('blue', '1', 'kikötés az első sor   –   a végén szűrés') },
      { say: 'A logaritmus értéke lehet negatív, és az x is lehet negatív. Csak az argumentum legyen pozitív!', show: sor('green', '2', 'negatív jobb oldal, negatív x: lehet!   csak az argumentum &gt; 0') },
      { say: 'Összeget és különbséget előbb vonj össze, csak utána hagyd el a logaritmust.', show: sor('purple', '3', 'összeg ⟶ szorzat,   különbség ⟶ hányados,   csak utána jön a definíció') },
      { say: 'Képletes feladatnál a logaritmusból hatvány lesz: tíz az adott kitevőn.', show: sor('amber', '4', 'képletes feladat: lg c = k   ⟶   c = 10<sup>k</sup>') },
    ] },
    // 13
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás: kettes alapú logaritmus x plusz 2, plusz kettes alapú logaritmus x mínusz 2, egyenlő 5.',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: `Oldja meg a valós számok halmazán az alábbi egyenletet!\n${LOG('2', '(x + 2)')} + ${LOG('2', '(x − 2)')} = 5` } },
      { say: 'Segítség: vond össze a bal oldalt, és figyeld meg, melyik nevezetes azonosság jön elő. A végén szűrj a kikötéssel!', show: jegyzet('(x + 2)(x − 2) = ?   –   és ne feledd a kikötést!') },
      { say: 'Ellenőrizd magad behelyettesítéssel! Ezzel a logaritmusos egyenletek a zsebedben vannak. Szia!', show: eredmeny('Megvannak a logaritmusos egyenletek! 💪') },
    ] },
  ],
};
