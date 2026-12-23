// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.3 Másodfokú egyenlet, Viète-formulák · FELADATMEGOLDÁS (középszint)
// Hét hivatalos (OH) érettségi feladat (36 pont; a pontozás a javítási-értékelési útmutatókból), egy saját gyakorló feladat,
// a házi kihívás is hivatalos (2026. május 15. b)). A tananyag példáit nem ismétli. A 2021. május 13. a) és a 2022. október 13. b)
// már az 5.2 feladatmegoldóban, a 2020. május 13. a) az 5.3 feladatmegoldóban szerepelt: ezekre csak visszautal.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const X1 = 'x<sub>1</sub>', X2 = 'x<sub>2</sub>';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const ROSSZ = (html) => sor('red', '✗', html);
const GY = 'Gyakorló feladat';
// kártya + megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

module.exports = {
  id: 'erettsegi_6_3_masodfoku_egyenlet_feladatmegoldas',
  course: 'Érettségi · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Másodfokú egyenlet – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megtanultad a másodfokú egyenletet. Most hét igazi érettségi feladaton gyakorolunk, ez 36 pont.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy szám négyzete 6-tal nagyobb, mint maga a szám. Melyik ez a szám? Vigyázz, nem csak egy jó válasz van!',
      show: [{ t: 'iras', text: 'x² = x + 6', at: 0.3 }, { t: 'jel', text: '?', at: 0.75 }] },
    { say: 'A harmadik feladat után megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.4 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.6 }] },
    { say: 'Lesz egyenlet zárójellel, függvény, új ismeretlen, sokszög átlói, téglalap, klímamodell és egy sorozat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Egyenletek', szo: 'egyenlet' }, { html: 'Új ismeretlen', szo: 'új ismeretlen' },
        { html: 'Geometria', szo: 'átlói' }, { html: 'Modellek, sorozat', szo: 'klímamodell' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.3', title: 'Másodfokú egyenlet – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Először bontsd ki!', steps: [
      KARTYA('Oldd meg a valós számok halmazán: x mínusz 5 a négyzeten, plusz 7 egyenlő 2x!', 1, 1, '2022. május · II. rész, 13. a)', 5,
        `Oldja meg az alábbi egyenletet a valós számok halmazán!\n${N('(x − 5)')} + 7 = 2x`),
      { say: 'Először kibontom a négyzetet: x négyzet mínusz 10x plusz 25. Hozzáadom a 7-et.', show: sor('blue', '1', `${N('x')} − 10x + 25 + 7 = 2x`) },
      { say: 'Nullára rendezek: kivonom a 2x-et. x négyzet mínusz 12x plusz 32 egyenlő nulla.', show: sor('blue', '2', `${N('x')} − 12x + 32 = 0`) },
      { say: 'Megoldóképlet: 12 plusz-mínusz gyök alatt 144 mínusz 128, per 2. A gyök alatt 16, a gyöke 4. A gyökök 8 és 4. Viète-vel is stimmel: az összegük 12, a szorzatuk 32.',
        show: sor('purple', '3', `x<sub>1,2</sub> = ${tort('12 ± √16', '2')} = ${tort('12 ± 4', '2')}      ⟶      ${X1} = 8,   ${X2} = 4`) },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: ellenőrzés', steps: [
      { say: 'Ellenőrzés az eredeti egyenletbe: x egyenlő 8-nál 9 plusz 7, az 16, és 2-szer 8 is 16. x egyenlő 4-nél 1 plusz 7, az 8, és 2-szer 4 is 8.', show: ELL('x = 8 → 9 + 7 = 16 = 16 ✓      x = 4 → 1 + 7 = 8 = 8 ✓') },
      { say: 'A megoldások: 8 és 4.', show: valasz(`${X1} = <b>8</b>,      ${X2} = <b>4</b>`) },
      { say: 'Ez 5 pont: a kibontás 1, a nullára rendezés 1, a két gyök 2, az ellenőrzés 1. A tipikus hiba: x mínusz 5 a négyzetet x négyzet mínusz 25-nek írni. Lemarad a kétszeres szorzat!',
        show: [pontok('kibontás 1 + nullára rendezés 1 + két gyök 2 + ellenőrzés 1'), jegyzet(`${N('(x − 5)')} ≠ ${N('x')} − 25: lemaradt a −10x!`)] },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Mely számokhoz rendeli a 6-ot?', steps: [
      KARTYA('Adott az f függvény: x mínusz 3 a négyzeten, plusz 2. Mely számokhoz rendeli az f függvény a 6-ot?', 2, 1, '2023. október · II. rész, 13. b)', 4,
        `Adott a valós számok halmazán értelmezett f függvény:  f(x) = ${N('(x − 3)')} + 2.\nMely számokhoz rendeli az f függvény a 6-ot?`),
      { say: 'A kérdés lefordítva: melyik x-re lesz f x egyenlő 6? Ez egy egyenlet.', show: sor('blue', '1', `${N('(x − 3)')} + 2 = 6`) },
      { say: 'Itt nem kell kibontani! Vonjunk ki 2-t: x mínusz 3 a négyzeten egyenlő 4. Ez olyan, mint egy hiányos egyenlet.', show: sor('blue', '2', `${N('(x − 3)')} = 4`) },
      { say: 'Melyik szám négyzete 4? A 2 és a mínusz 2. Tehát x mínusz 3 egyenlő 2, vagy x mínusz 3 egyenlő mínusz 2.', show: sor('purple', '3', 'x − 3 = 2   vagy   x − 3 = −2      ⟶      x = 5   vagy   x = 1') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: ellenőrzés', steps: [
      { say: 'Ellenőrzés: f 5 egyenlő 2 a négyzeten plusz 2, az 6. f 1 egyenlő mínusz 2 a négyzeten plusz 2, az is 6.', show: ELL(`f(5) = ${N('2')} + 2 = 6 ✓      f(1) = ${N('(−2)')} + 2 = 6 ✓`) },
      { say: 'Az f függvény az 1-hez és az 5-höz rendeli a 6-ot.', show: valasz('x = <b>1</b>   és   x = <b>5</b>') },
      { say: 'Ez 4 pont, és az utolsó pont csak akkor jár, ha mindkét számot megadod. Aki csak a plusz 2-t veszi észre, az elveszíti az 1-et.',
        show: [pontok(`${N('(x − 3)')} = 4: 1 + x − 3 = ±2: 2 + x = 5 vagy 1: 1`), jegyzet('Gyökvonásnál mindig két ág: +2 és −2!')] },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Új ismeretlen', steps: [
      KARTYA('Oldd meg a valós számok halmazán: x plusz 3 a négyzeten, plusz 2-szer x plusz 3, egyenlő 80!', 3, 2, '2026. május · II. rész, 13. a)', 5,
        `Oldja meg az alábbi egyenletet a valós számok halmazán!\n${N('(x + 3)')} + 2(x + 3) = 80`),
      { say: 'Figyeld meg: az x plusz 3 kétszer is szerepel. Nevezzük el! Legyen a egyenlő x plusz 3.', show: sor('blue', '1', `a = x + 3:      ${N('a')} + 2a = 80      ⟶      ${N('a')} + 2a − 80 = 0`) },
      { say: 'Két szám kell, amelyek szorzata mínusz 80, összege mínusz 2. Ez a 8 és a mínusz 10.', show: sor('blue', '2', `a<sub>1,2</sub> = ${tort('−2 ± √(4 + 320)', '2')} = ${tort('−2 ± 18', '2')}      ⟶      a = 8   vagy   a = −10`) },
      { say: 'Ne állj meg itt! A kérdés az x volt. x egyenlő a mínusz 3, tehát x egyenlő 5, vagy x egyenlő mínusz 13.', show: sor('purple', '3', 'x = a − 3      ⟶      x = 5   vagy   x = −13') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: vissza az x-hez', steps: [
      { say: 'Ellenőrzés: x egyenlő 5-nél 64 plusz 16, az 80. x egyenlő mínusz 13-nál 100 mínusz 20, az is 80.', show: ELL(`x = 5 → ${N('8')} + 16 = 80 ✓      x = −13 → ${N('(−10)')} − 20 = 80 ✓`) },
      { say: 'A megoldások: 5 és mínusz 13.', show: valasz(`${X1} = <b>5</b>,      ${X2} = <b>−13</b>`) },
      { say: 'Ez 5 pont. Kibontással is megy: x négyzet plusz 8x mínusz 65 egyenlő nulla, ugyanez jön ki. A tipikus hiba: az a értékeit írják le végeredménynek.',
        show: [pontok('új ismeretlen és egyenlet 1 + a = 8 vagy −10: 2 + x = 5 vagy −13: 1 + ellenőrzés 1'), jegyzet('A kérdés az x volt: a végén vissza kell helyettesíteni!')] },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Egy szám négyzete 6-tal nagyobb, mint maga a szám. Melyik ez a szám?', show: sor('blue', '❓', `${N('x')} = x + 6`) },
      { say: 'Nullára rendezem: x négyzet mínusz x mínusz 6 egyenlő nulla. Két szám kell, amelyek szorzata mínusz 6, összege 1. Ez a 3 és a mínusz 2.', show: sor('blue', '1', `${N('x')} − x − 6 = 0      ⟶      ${X1} = 3,   ${X2} = −2`) },
      { say: 'Ellenőrzés: 3 a négyzeten 9, és 3 plusz 6 is 9. Mínusz 2 a négyzeten 4, és mínusz 2 plusz 6 is 4.', show: ELL(`${N('3')} = 9 = 3 + 6 ✓      ${N('(−2)')} = 4 = −2 + 6 ✓`) },
      { say: 'Két ilyen szám van: a 3 és a mínusz 2. Aki fejben próbálgatott, az a mínusz 2-t általában nem találja meg. Az egyenlet viszont mindkettőt megadja!', show: valasz('a szám <b>3</b> vagy <b>−2</b>') },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Az egyik gyökből a másikat', steps: [
      KARTYA('Az x négyzet plusz bx mínusz 12 egyenlő nulla egyenlet egyik gyöke 4. Mennyi a b, és mi a másik gyök?', 4, 2, GY, null,
        `Az ${N('x')} + bx − 12 = 0 egyenlet egyik gyöke 4.\nHatározd meg a b értékét és az egyenlet másik gyökét!`),
      { say: 'Első út: ha a 4 gyök, behelyettesítve igaz egyenlőséget kapunk. 16 plusz 4b mínusz 12 egyenlő nulla, ebből b egyenlő mínusz 1.', show: sor('blue', '1', '16 + 4b − 12 = 0      ⟶      4b = −4      ⟶      b = −1') },
      { say: 'Második út, Viète-vel: a gyökök szorzata c per a, mínusz 12. Ha az egyik gyök 4, a másik mínusz 3.', show: sor('purple', '2', `${X1} · ${X2} = −12      ⟶      4 · ${X2} = −12      ⟶      ${X2} = −3`) },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: b és a másik gyök', steps: [
      { say: 'Az összegük 1, és ez mínusz b. Tehát b egyenlő mínusz 1, ugyanaz jött ki.', show: sor('purple', '3', `${X1} + ${X2} = 4 + (−3) = 1 = −b      ⟶      b = −1`) },
      { say: 'Ellenőrzés: x négyzet mínusz x mínusz 12 egyenlő nulla. x egyenlő mínusz 3-nál 9 plusz 3 mínusz 12, az nulla.', show: ELL('x = −3 → 9 + 3 − 12 = 0 ✓      x = 4 → 16 − 4 − 12 = 0 ✓') },
      { say: 'A b egyenlő mínusz 1, a másik gyök mínusz 3.', show: valasz('b = <b>−1</b>,      a másik gyök:  <b>−3</b>') },
      { say: 'A tipikus hiba az összeg előjele: az összeg mínusz b, nem b!', show: jegyzet(`${X1} + ${X2} = −b: ha az összeg 1, akkor b = −1!`) },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Hány oldalú a sokszög?', steps: [
      KARTYA('Egy szabályos sokszög átlóinak száma 2015. Hány oldalú a sokszög?', 5, 2, '2024. május · II. rész, 14. c)', 5,
        'Egy szabályos sokszög átlóinak a száma 2015.\nHány oldalú a sokszög?'),
      { say: 'Az n oldalú sokszög átlóinak száma n-szer n mínusz 3, per 2. Ez benne van a függvénytáblázatban. Ezt tesszük egyenlővé 2015-tel.', show: sor('blue', '1', `${tort('n(n − 3)', '2')} = 2015      (n ≥ 3 egész)`) },
      { say: 'Szorzok 2-vel, és nullára rendezek: n négyzet mínusz 3n mínusz 4030 egyenlő nulla.', show: sor('blue', '2', `${N('n')} − 3n − 4030 = 0`) },
      { say: 'A gyökjel alatt 9 plusz 16 120, az 16 129, a gyöke 127. A gyökök: 3 plusz 127 per 2, az 65, és 3 mínusz 127 per 2, az mínusz 62.', show: sor('purple', '3', `n<sub>1,2</sub> = ${tort('3 ± √16 129', '2')} = ${tort('3 ± 127', '2')}      ⟶      n = 65   vagy   n = −62`) },
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: melyik gyök jó?', steps: [
      { say: 'Oldalszám nem lehet negatív, a mínusz 62 nem megoldás.', show: ROSSZ('n = −62: oldalszám nem lehet negatív, nem megoldás') },
      { say: 'Ellenőrzés: 65-ször 62 per 2, az 2015.', show: ELL(`${tort('65 · 62', '2')} = 2015 ✓`) },
      { say: 'A sokszög 65 oldalú. Ez 5 pont: az egyenlet 1, a nullára rendezés 1, a gyökök 2, a válasz 1.', show: [valasz('a sokszög <b>65</b> oldalú'), pontok('egyenlet 1 + nullára rendezés 1 + gyökök 2 + válasz 1')] },
    ] },
    // 13
    { kicker: '6. feladat', title: 'A téglalap kerülete', steps: [
      KARTYA('Egy téglalap egyik oldala 48 centiméterrel hosszabb, mint a másik oldala. A területe 2025 négyzetcentiméter. Számítsd ki a kerületét!', 6, 2, '2025. május · II. rész, 13. b)', 6,
        `Egy téglalap egyik oldala 48 cm-rel hosszabb, mint a másik oldala. A téglalap területe 2025 ${N('cm')}.\nSzámítsa ki a téglalap kerületét!`),
      { say: 'Legyen a rövidebb oldal a centiméter. A hosszabb a plusz 48. A terület a két oldal szorzata.', show: sor('blue', '1', 'rövidebb oldal: a,   hosszabb: a + 48:      a(a + 48) = 2025') },
      { say: 'Nullára rendezve: a négyzet plusz 48a mínusz 2025 egyenlő nulla.', show: sor('blue', '2', `${N('a')} + 48a − 2025 = 0`) },
      { say: 'A gyökjel alatt 2304 plusz 8100, az 10 404, a gyöke 102. A gyökök 27 és mínusz 75.', show: sor('purple', '3', `a<sub>1,2</sub> = ${tort('−48 ± √10 404', '2')} = ${tort('−48 ± 102', '2')}      ⟶      a = 27   vagy   a = −75`) },
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: a kerület', steps: [
      { say: 'Hosszúság nem lehet negatív, a mínusz 75 nem megoldás. Tehát az oldalak 27 és 75 centiméter.', show: ROSSZ('a = −75: oldalhossz nem lehet negatív, nem megoldás') },
      { say: 'Ellenőrzés: 75 valóban 48-cal több, mint 27, és 27-szer 75 az 2025.', show: ELL('75 − 27 = 48 ✓      27 · 75 = 2025 ✓') },
      { say: 'A kérdés a kerület volt! 2-szer 27 plusz 2-szer 75, az 204 centiméter.', show: valasz('K = 2 · 27 + 2 · 75 = <b>204 cm</b>') },
      { say: 'Ez 6 pont. Az egyenlet felírása 1, a nullára rendezés 1, a pozitív gyök 1, a negatív gyök kizárása 1, az oldalak 1, a kerület 1.',
        show: telj(pontok('egyenlet 1 + nullára rendezés 1 + a = 27: 1 + a −75 kizárása 1 + oldalak 1 + kerület 1')) },
            { say: 'A tipikus hiba: a megoldás megáll az oldalaknál. Pedig a kérdés a kerület volt. Mindig olvasd vissza a kérdést!', show: sor('red', '!', 'a = 27 még nem a válasz: a kérdés a <b>kerület</b>!') },
    ] },
    // 15
    { kicker: '7. feladat', title: 'Klímamodell', steps: [
      KARTYA('Egy klímakutató a globális éves középhőmérsékletet egy másodfokú függvénnyel modellezi. Melyik évben volt a középhőmérséklet 15,42 fok?', 7, 3, '2020. október · II. rész, 15. b)', 5,
        `Egy klímakutató az éves középhőmérséklet alakulását az  f(x) = 0,0001${N('x')} − 0,0063x + 15,2  függvénnyel modellezi, ahol x az 1900 óta eltelt évek száma (0 ≤ x ≤ 119), f(x) pedig az adott év középhőmérséklete (°C).\nMelyik évben volt az éves középhőmérséklet 15,42 °C?`),
      { say: 'Az f x értéke 15,42, ebből lesz az egyenlet. És ne felejtsd: x 0 és 119 között van!', show: sor('blue', '1', `0,0001${N('x')} − 0,0063x + 15,2 = 15,42      (0 ≤ x ≤ 119)`) },
      { say: 'Nullára rendezek: 0,0001x négyzet mínusz 0,0063x mínusz 0,22 egyenlő nulla. A tizedestörtek helyett szorozzunk 10 ezerrel!', show: sor('blue', '2', `0,0001${N('x')} − 0,0063x − 0,22 = 0      | · 10 000      ⟶      ${N('x')} − 63x − 2200 = 0`) },
      { say: 'A gyökjel alatt 3969 plusz 8800, az 12 769, a gyöke 113. A gyökök: 63 plusz 113 per 2, az 88, és 63 mínusz 113 per 2, az mínusz 25.', show: sor('purple', '3', `x<sub>1,2</sub> = ${tort('63 ± √12 769', '2')} = ${tort('63 ± 113', '2')}      ⟶      ${X1} = 88,   ${X2} = −25`) },
    ] },
    // 16
    { kicker: '7. feladat', title: '7. megoldás: melyik év?', steps: [
      { say: 'A mínusz 25 nincs a 0 és 119 közötti tartományban, nem megoldás. A 88 benne van.', show: ROSSZ('x = −25: nincs a [0; 119] intervallumban, nem megoldás') },
      { say: 'Ellenőrzés: 0,7744 mínusz 0,5544 plusz 15,2, az 15,42.', show: ELL(`0,0001 · ${N('88')} − 0,0063 · 88 + 15,2 = 0,7744 − 0,5544 + 15,2 = 15,42 ✓`) },
      { say: 'Az x egyenlő 88 az 1900 óta eltelt évek száma. 1900 plusz 88, az 1988. Ez 5 pont, és az utolsó pont az évszámért jár, nem a 88-ért!',
        show: [valasz('<b>1988</b>-ban volt 15,42 °C'), pontok('egyenlet 1 + rendezés 1 + gyökök 1 + −25 kizárása 1 + évszám 1')] },
    ] },
    // 17
    { kicker: '8. feladat', title: 'Hányadik hónapban?', steps: [
      KARTYA('Egy videóblog első hónapjában 10 ezer megtekintés van, és minden hónapban 5000-rel több, mint az előzőben. Hányadik hónapban éri el az összes megtekintés az 500 ezret?', 8, 3, '2026. október · II. rész, 17. c)', 6,
        'Egy most induló videóblog tervei szerint az első hónapban 10 000 megtekintést érnek el, majd a második hónaptól kezdve minden hónapban 5000-rel több lesz a havi megtekintéseik száma, mint az előző hónapban.\nHa a megtekintések száma a terveiknek megfelelően alakul, akkor hányadik hónapban éri el az addigi összes megtekintéseik száma az 500 ezret?'),
      { say: 'A havi megtekintések számtani sorozatot alkotnak: az első tag 10 ezer, a különbség 5 ezer. Ezerben számolok: 10 és 5. Az első n tag összegének képlete a függvénytáblázatban van.',
        show: sor('blue', '1', `${tort('20 + (n − 1) · 5', '2')} · n = 500      (ezerben, n pozitív egész)`) },
      { say: 'Beszorzok 2-vel, és rendezek: 5n négyzet plusz 15n mínusz 1000 egyenlő nulla. Osztok 5-tel: n négyzet plusz 3n mínusz 200 egyenlő nulla.', show: sor('blue', '2', `5${N('n')} + 15n − 1000 = 0      | : 5      ⟶      ${N('n')} + 3n − 200 = 0`) },
      { say: 'A gyökjel alatt 9 plusz 800, az 809. Ez nem négyzetszám! A pozitív gyök körülbelül 12,7, a negatív körülbelül mínusz 15,7.', show: sor('purple', '3', `n = ${tort('−3 ± √809', '2')}      ⟶      n ≈ 12,7   vagy   n ≈ −15,7`) },
    ] },
    // 18
    { kicker: '8. feladat', title: '8. megoldás: a 12,7 jelentése', steps: [
      { say: 'Mit jelent a 12,7? A 12. hónap végén még nincs meg az 500 ezer, a 13.-ban már megvan. Számoljuk ki: 12 hónap alatt 450 ezer, 13 hónap alatt 520 ezer.', show: ELL('12 hónap: 450 ezer &lt; 500 ezer,      13 hónap: 520 ezer ≥ 500 ezer ✓') },
      { say: 'Tehát a 13. hónapban érik el az 500 ezret.', show: valasz('a <b>13.</b> hónapban') },
      { say: 'Ez 6 pont. A tipikus hiba: a 12,7-et 12-re kerekítik. De a 12. hónapban még nincs meg! Itt felfelé kell kerekíteni.',
        show: [pontok('sorozat felismerése 1 + egyenlet 1 + rendezés 2 + gyökök 1 + 13. hónap 1'), jegyzet('n ≈ 12,7 ⟶ a <b>13.</b> hónapban, nem a 12.-ben!')] },
    ] },
    // 19
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Az első lépés mindig a nullára rendezés. Ha zárójel van, bontsd ki, vagy nézd meg, nem jó-e egy új ismeretlen.', show: sor('blue', '1', 'nullára rendezés;   ismétlődő kifejezés ⟶ új ismeretlen') },
      { say: 'Ha a négyzet egyedül áll az egyik oldalon, elég gyököt vonni, de plusz-mínusszal!', show: sor('purple', '2', `${N('(x − 3)')} = 4  ⟶  x − 3 = <b>±</b>2`) },
      { say: 'Szöveges feladatnál a gyököket a szöveg szerint szűrd, és a kizárást írd le. Ez külön pont!', show: sor('red', '3', 'negatív hossz, intervallumon kívüli év: <b>írd le</b>, hogy nem megoldás') },
      { say: 'Ha a gyök nem egész, gondold végig, mit jelent: itt a 12,7-ből 13. hónap lett.', show: sor('amber', '4', 'nem egész gyök ⟶ mit jelent a szövegben?') },
      { say: 'És a végén ellenőrzés, és arra válaszolj, amit kérdeztek: évszám, kerület, hónap!', show: sor('green', '5', 'ellenőrzés + válasz a <b>kérdésre</b>') },
      { say: 'Ha még többet gyakorolnál: az 5.2-es feladatmegoldó videóban a 2021. májusi 13. a) és a 2022. októberi 13. b) feladat is másodfokú egyenletre vezet. Az 5.3-asban a 2020. májusi 13. a) törtes egyenlet is.',
        show: jegyzet('Még több: 2021. máj. 13. a), 2022. okt. 13. b) – 5.2 videó;  2020. máj. 13. a) – 5.3 videó') },
    ] },
    // 20
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hét érettségi feladat, 36 pont, és egy gyakorló feladat! Jöjjön a házi kihívás, ez is igazi érettségi feladat: adott az f x egyenlő x mínusz 1 a négyzeten, mínusz 4 függvény. Határozd meg a zérushelyeit!',
        show: { ...feladat(0, 1, '2026. május · II. rész, 15. b)', 4, `Adott az  f: R → R,  f(x) = ${N('(x − 1)')} − 4  függvény.\nHatározza meg az f zérushelyeit!`), cim: '🏠 Házi kihívás' } },
      { say: 'Segítség: a zérushely ott van, ahol f x egyenlő nulla. A második feladat módszere itt is gyorsan célba ér!', show: jegyzet(`Tipp: ${N('(x − 1)')} = 4  ⟶  x − 1 = ±2`) },
      { say: 'Ezzel a másodfokú egyenlet a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan a másodfokú egyenlet! 💪') },
    ] },
  ],
};
