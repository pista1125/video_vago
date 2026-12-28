// Érettségi · 9. Sorozatok · 9.3 Mértani sorozat · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) érettségi feladatok: 2020. máj. 11., 2020. okt. 5. (C állítás), 2026. okt. 4., 2022. máj. 7., 2023. máj. 7.,
// 2023. okt. 16. c), 2024. okt. 18. d), 2021. okt. 17. b); a házi kihívás: 2025. máj. 11. A szöveg a feladatlapokról, a pontozás a
// javítási-értékelési útmutatókból. Már más videóban szerepel, ezért csak visszautalás: 2024. okt. 11. (4.1 FM), 2024. máj. 18. c)
// és 2026. okt. 17. b) (6.6 FM), 2022. okt. 15. a) (7.4 FM), 2023. okt. 16. d) (7.3 FM). A vegyes 2021. máj. 17. b) a 9.4-é.
// A tananyag példáit nem ismétli. Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19
// (a hosszú feladatdiák kettébontva).
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, igaz, tort, SZUNET, lev } = require('../../../../engine/elemek');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (x, k) => `${x}<sup>${k}</sup>`;
const a = (i) => `a<sub>${i}</sub>`;
const S = (i) => `S<sub>${i}</sub>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });

const LECKE = {
  id: 'erettsegi_9_3_mertani_sorozat_feladatmegoldas',
  course: 'Érettségi · 9. Sorozatok',
  lesson: 'Mértani sorozat – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted a mértani sorozatot. Most nyolc igazi érettségi feladaton gyakorolunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Két szülőd van, négy nagyszülőd, nyolc dédszülőd. Ha harminc nemzedéket mész vissza, hány felmenőd van összesen? És élt-e akkor ennyi ember a Földön?',
      show: [{ t: 'emojik', e: ['👪', '🌳'], at: 0.1 }, { t: 'iras', text: '2 + 4 + 8 + … (30 nemzedék)', at: 0.45 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A negyedik feladat után megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz harmadik tag, összeg, az első tag az összegből, és a végén egy logaritmusos feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'n-edik tag', szo: 'harmadik tag' }, { html: 'Az első n tag összege', szo: 'összeg' },
        { html: 'Első tag az összegből', szo: 'összegből' }, { html: 'Hány tag? – logaritmussal', szo: 'logaritmusos' }] } },
    { say: 'Számológépet, papírt elő, és kezdjük!', show: [{ t: 'emojik', e: ['🧮', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 9. Sorozatok · 9.3', title: 'Mértani sorozat – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A harmadik tag', steps: [
      KARTYA('Az első feladat 2020 májusából való, 2 pontért. Egy mértani sorozat első tagja egyketted, második tagja 3. Határozd meg a harmadik tagot!',
        1, 1, '2020. május · I. rész, 11. feladat', 2, `Egy mértani sorozat első tagja ${T(1, 2)}, második tagja 3. Határozza meg a sorozat harmadik tagját!`),
      { say: 'Először a hányados: a második tag osztva az elsővel. 3 osztva egyketteddel az 3-szor 2, vagyis 6.',
        show: sor('blue', '1', `q = ${a(2)} : ${a(1)} = 3 : ${T(1, 2)} = 6`) },
      { say: 'A harmadik tag a második tag hatszorosa: 3-szor 6, az 18.',
        show: [sor('blue', '2', `${a(3)} = ${a(2)} · q = 3 · 6 = 18`), ELL(`${T(1, 2)} · 6 = 3,   3 · 6 = 18:   a hányados mindkétszer 6 ✓`)] },
      { say: 'A harmadik tag 18. Ez 2 pont, és a hányadosért, a 6-ért már 1 pont jár.',
        show: [valasz(`${a(3)} = <b>18</b>`), pontok('a 18: 2 pont (a q = 6 meghatározásáért 1 pont jár)')] },
      { say: 'A tipikus hiba: valaki azt hiszi, a különbség az állandó, és 2,5-et ad hozzá. Az a számtani sorozat! Mértaninál szorzunk.',
        show: jegyzet('Nem +2,5, hanem ·6: a mértani sorozatban a <b>hányados</b> állandó!') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Lottószámok', steps: [
      KARTYA('A második feladat 2020 októberéből való. Az egyik héten a 16, 24, 36, 54, 81 számokat húzták ki az ötös lottón. Igaz-e, hogy ez az öt szám egy mértani sorozat első öt tagja?',
        2, 1, '2020. október · I. rész, 5. feladat, C állítás', null,
        'Az egyik héten a következő számokat húzták ki az ötös lottón: <b>16, 24, 36, 54, 81</b>.\nAdja meg az alábbi állítás logikai értékét (igaz vagy hamis)!\nC: A héten kihúzott öt lottószám tekinthető egy mértani sorozat első öt tagjának.'),
      { say: 'Számoljuk ki a szomszédos tagok hányadosát! 24 osztva 16-tal 1,5. 36 osztva 24-gyel 1,5. 54 osztva 36-tal 1,5. 81 osztva 54-gyel is 1,5.',
        show: sor('blue', '1', '24 : 16 = 1,5      36 : 24 = 1,5      54 : 36 = 1,5      81 : 54 = 1,5') },
      { say: 'A hányados mindenhol ugyanannyi, tehát ez egy mértani sorozat, q egyenlő 1,5. Az állítás igaz.',
        show: igaz('C: az öt szám egy mértani sorozat első öt tagja (q = 1,5)') },
      { say: 'Az eredeti feladatban még két állítás volt, oszthatóságról és négyzetszámokról, a három együtt 2 pontot ért. Azokat a 3.1-es videóban néztük meg.',
        show: pontok('az A, B, C állítás együtt 2 pont (2 jó válasz: 1 pont) – az A és a B: a 3.1 videóban') },
      { say: 'Vigyázz: nem elég két hányadost megnézni, mindegyik szomszédos párt ellenőrizni kell. És jegyezd meg ezt az öt számot! A házi feladatban még találkozunk velük.',
        show: jegyzet('Elég két hányados? Nem: <b>mindegyik</b> szomszédos párt ellenőrizni kell!') },
    ] },
    // 4
    { kicker: '3. feladat', title: 'Hetedik tag és összeg', steps: [
      KARTYA('A harmadik feladat 2026 októberéből való, 3 pontért. Egy mértani sorozat első tagja 8, hányadosa 0,5. Számítsd ki a hetedik tagot és az első 7 tag összegét!',
        3, 1, '2026. október · I. rész, 4. feladat', 3, 'Egy mértani sorozat első tagja 8, hányadosa 0,5. Számítsa ki a sorozat hetedik tagját és az első 7 tag összegét!'),
      { say: 'A hetedik tag: 8-szor 0,5 a hatodikon. 0,5 a hatodikon egy hatvannegyed, 8 osztva 64-gyel az 0,125.',
        show: sor('blue', '•', `${a(7)} = 8 · ${H('0,5', 6)} = ${T(8, 64)} = 0,125`) },
      { say: 'Az összeg: 8-szor, 0,5 a hetediken mínusz 1, osztva 0,5 mínusz 1-gyel. A számláló kb. mínusz 0,9922, a nevező mínusz 0,5. Az eredmény 15,875.',
        show: [lev(S(7), `8 · ${T(`${H('0,5', 7)} − 1`, '0,5 − 1')}`, null, { tone: 'purple' }), lev('', '15,875', null, { tone: 'purple' })] },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Hetedik tag és összeg – folytatás', steps: [
      { say: 'Ellenőrzés: a tagok 8, 4, 2, 1, fél, negyed, nyolcad. Az összegük 15,875.',
        show: ELL('8 + 4 + 2 + 1 + 0,5 + 0,25 + 0,125 = 15,875 ✓') },
      { say: 'A hetedik tag 0,125, az összeg 15,875. A hetedik tag 1 pont, az összeg 2 pont.',
        show: [valasz(`${a(7)} = <b>0,125</b>      ${S(7)} = <b>15,875</b>`), pontok(`${a(7)}: 1 pont + ${S(7)}: 2 pont`)] },
      { say: 'A tipikus hiba: 0,5 a hetediken a hetedik tagnál. A kitevő mindig eggyel kisebb a sorszámnál!',
        show: jegyzet(`${a(7)} = ${a(1)} · ${H('q', 6)}: a kitevő 6, nem 7!`) },
    ] },
    // 6
    { kicker: '4. feladat', title: 'A második tagból indulva', steps: [
      KARTYA('A negyedik feladat 2022 májusából való, 4 pontért. Egy mértani sorozat második tagja 1,5, hányadosa 3. Számítsd ki a hatodik tagot és az első tíz tag összegét! Részletezd a megoldást!',
        4, 2, '2022. május · I. rész, 7. feladat', 4, 'Egy mértani sorozat második tagja 1,5, hányadosa 3. Számítsa ki a sorozat hatodik tagját és az első tíz tagjának az összegét! Megoldását részletezze!'),
      { say: 'A hatodik tag a második tagból: négy lépés, tehát 1,5-szer 3 a negyediken. 3 a negyediken 81, 1,5-szer 81 az 121,5.',
        show: sor('blue', '•', `${a(6)} = ${a(2)} · ${H('q', 4)} = 1,5 · ${H(3, 4)} = 1,5 · 81 = 121,5`) },
      { say: 'Az összeghez az első tag kell! A második tag az első háromszorosa: a₁-szer 3 egyenlő 1,5. Osztok 3-mal: az első tag 0,5.',
        show: [lev(`${a(1)} · 3`, '1,5', ': 3', { tone: 'purple' }), lev(a(1), '0,5', null, { tone: 'purple' })] },
    ] },
    // 7
    { kicker: '4. feladat', title: 'A második tagból indulva – folytatás', steps: [
      { say: 'Az első tíz tag összege: 0,5-szer, 3 a tizediken mínusz 1, osztva 3 mínusz 1-gyel. 3 a tizediken 59 049, így 0,5-szer 59 048 per 2, az 14 762.',
        show: [lev(S(10), `0,5 · ${T(`${H(3, 10)} − 1`, '3 − 1')}`, null, { tone: 'purple' }), lev('', `0,5 · ${T('59 048', 2)}`, null, { tone: 'purple' }), lev('', '14 762', null, { tone: 'purple' })] },
      { say: 'Ellenőrzés: az első tag 0,5, így a hatodik tag 0,5-szer 3 az ötödiken, 0,5-szer 243, az is 121,5.',
        show: ELL(`${a(6)} = 0,5 · ${H(3, 5)} = 121,5 ✓`) },
      { say: 'A hatodik tag 121,5, az összeg 14 762. A hatodik tag 2 pont, az első tag 1, az összeg 1.',
        show: [valasz(`${a(6)} = <b>121,5</b>      ${S(10)} = <b>14 762</b>`), pontok(`${a(6)}: 2 pont + ${a(1)} = 0,5: 1 pont + ${S(10)}: 1 pont`)] },
      { say: 'A tipikus hiba: az összegképletbe az 1,5 kerül első tagnak. A képletben mindig az első tag áll!',
        show: jegyzet(`Az összegképletben ${a(1)} áll: előbb vissza kell lépni a 2. tagról az 1.-re!`) },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a felmenőid', steps: [
      { say: 'És itt a videó eleji kérdés! Két szülő, négy nagyszülő, nyolc dédszülő. Hány felmenőd van összesen, ha harminc nemzedéket mész vissza?',
        show: sor('blue', '❓', '2 + 4 + 8 + 16 + … (30 tag) = ?') },
      { say: 'Ez egy mértani sorozat: az első tag 2, a hányados 2. Például tíz nemzedékig: 2-szer, 2 a tizediken mínusz 1, az 2046.',
        show: sor('purple', '1', `${a(1)} = 2,  q = 2:      ${S(10)} = 2 · (${H(2, 10)} − 1) = 2046`) },
      { say: 'Harminc nemzedékig, ami nagyjából hétszázötven év: 2-szer, 2 a harmincadikon mínusz 1. Ez több mint 2 milliárd!',
        show: sor('purple', '2', `${S(30)} = 2 · (${H(2, 30)} − 1) = 2 147 483 646 ≈ 2,1 milliárd`) },
      { say: 'Csakhogy hétszázötven éve, a 13. században, körülbelül 400 millió ember élt a Földön. Hogy lehet ez?',
        show: valasz('≈ <b>2,1 milliárd</b> hely a családfán – de akkor kb. 0,4 milliárd ember élt') },
      { say: 'A megoldás: a felmenők között sokan többször is szerepelnek, mert a családfa ágai összefutnak. A képlet a családfa helyeit számolja meg, nem a különböző embereket.',
        show: jegyzet('A családfa ágai összefutnak: ugyanaz az ős több helyen is szerepel. A modell feltételezése itt nem teljesül.') },
    ] },
    // 9
    { kicker: '5. feladat', title: 'Két szomszédos tagból az összeg', steps: [
      KARTYA('Az ötödik feladat 2023 májusából való, 4 pontért. Egy mértani sorozat második tagja 6, harmadik tagja 9. Számítsd ki az első hat tag összegét! Részletezd a megoldást!',
        5, 2, '2023. május · I. rész, 7. feladat', 4, 'Egy mértani sorozat második tagja 6, harmadik tagja 9. Számítsa ki a sorozat első hat tagjának az összegét! Megoldását részletezze!'),
      { say: 'Két szomszédos tag hányadosa a q: 9 osztva 6-tal, az 1,5. A második tag az első 1,5-szerese: a₁-szer 1,5 egyenlő 6. Osztok 1,5-del: az első tag 4.',
        show: [sor('blue', '•', `q = ${a(3)} : ${a(2)} = 9 : 6 = 1,5`), lev(`${a(1)} · 1,5`, '6', ': 1,5'), lev(a(1), '4')] },
    ] },
    // 10
    { kicker: '5. feladat', title: '5. megoldás: az összeg', steps: [
      { say: 'Az összeg: 4-szer, 1,5 a hatodikon mínusz 1, osztva 1,5 mínusz 1-gyel. 1,5 a hatodikon 11,390625, így az eredmény 83,125.',
        show: [lev(S(6), `4 · ${T(`${H('1,5', 6)} − 1`, '1,5 − 1')}`, null, { tone: 'purple' }), lev('', `4 · ${T('10,390625', '0,5')}`, null, { tone: 'purple' }), lev('', '83,125', null, { tone: 'purple' })] },
      { say: 'Ellenőrzés tagonként: 4, 6, 9, 13,5, 20,25, 30,375. Az összegük 83,125. Ezt az utat a javítókulcs is elfogadja.',
        show: ELL('4 + 6 + 9 + 13,5 + 20,25 + 30,375 = 83,125 ✓') },
      { say: 'Az első hat tag összege 83,125. A hányados 1 pont, az első tag 1, az összeg 2.',
        show: [valasz(`${S(6)} = <b>83,125</b>`), pontok(`q = 1,5: 1 pont + ${a(1)} = 4: 1 pont + ${S(6)} = 83,125: 2 pont`)] },
      { say: 'A tipikus hiba: a 6-ot veszik első tagnak, mert az a kisebbik megadott szám. Pedig az a második tag!',
        show: jegyzet(`A 6 a <b>második</b> tag: ${a(1)} = 6 : 1,5 = 4.`) },
    ] },
    // 11
    { kicker: '6. feladat', title: 'Az összegből az első tag', steps: [
      KARTYA('A hatodik feladat 2023 októberéből való, 4 pontért. Egy mértani sorozat hányadosa 3, az első kilenc tag összege 59 046. Határozd meg a sorozat első és kilencedik tagját!',
        6, 2, '2023. október · II. rész, 16. c)', 4, 'Egy mértani sorozat hányadosa 3, a sorozat első kilenc tagjának az összege 59 046.\nc) Határozza meg a sorozat első és kilencedik tagját!'),
      { say: 'Most az összeg ismert, az első tag nem. Írjuk fel az összegképletet! 3 a kilencediken 19 683, mínusz 1 az 19 682, osztva 2-vel 9841.',
        show: [lev(`${a(1)} · ${T(`${H(3, 9)} − 1`, '3 − 1')}`, '59 046', 'összevonás'), lev(`${a(1)} · 9841`, '59 046', ': 9841')] },
      { say: 'Osztunk 9841-gyel: az első tag 6.',
        show: lev(a(1), '6') },
    ] },
    // 12
    { kicker: '6. feladat', title: 'Az összegből az első tag – folytatás', steps: [
      { say: 'A kilencedik tag: 6-szor 3 a nyolcadikon, 6-szor 6561, az 39 366.',
        show: [lev(a(9), `6 · ${H(3, 8)}`, null, { tone: 'purple' }), lev('', '6 · 6561 = 39 366', null, { tone: 'purple' })] },
      { say: 'Ellenőrzés: 6-szor, 3 a kilencediken mínusz 1, per 2: 6-szor 9841, az 59 046.',
        show: ELL(`6 · ${T(`${H(3, 9)} − 1`, 2)} = 6 · 9841 = 59 046 ✓`) },
      { say: 'Az első tag 6, a kilencedik 39 366. A pontozás: az összegképlet 1 pont, az egyenlet 1, az első tag 1, a kilencedik tag 1.',
        show: [valasz(`${a(1)} = <b>6</b>      ${a(9)} = <b>39 366</b>`), pontok(`összegképlet: 1 + ${a(1)} · 9841 = 59 046: 1 + ${a(1)} = 6: 1 + ${a(9)} = 39 366: 1`)] },
      { say: 'Ugyanebben a feladatban a d) rész kamatos kamatról szólt, ugyanezzel a számmal, 59 046-tal. Azt a 7.3-as videóban oldottuk meg.',
        show: jegyzet('A d) rész (kamatos kamat, 59 046 Ft): a 7.3 videóban.') },
    ] },
    // 13
    { kicker: '7. feladat', title: 'A borászat terve', steps: [
      KARTYA('A hetedik feladat 2024 októberéből való, 5 pontért. Egy új borászat vezetője úgy számol, hogy a második évtől kezdve minden évben 5 százalékkal több bort állít elő, mint az előző évben. Az első 10 évben összesen 1000 hektoliter bort szeretne előállítani. Hány hektoliter bort állít elő a tizedik évben?',
        7, 3, '2024. október · II. rész, 18. d)', 5, 'Egy új badacsonyi borászat vezetője üzleti tervet készít. Úgy számol, hogy a második évtől kezdve minden évben 5%-kal több bort fog előállítani, mint az előző évben. Az első 10 évben szeretne összesen 1000 hektoliter bort előállítani.\nd) Hány hektoliter bort fog előállítani a tizedik évben, ha a terv teljesül?'),
      { say: 'Az első lépés: felismerni, hogy az éves bormennyiségek mértani sorozatot alkotnak. A hányados 1,05, és az első tíz tag összege 1000. Már ezért a felismerésért pont jár!',
        show: sor('blue', '1', `mértani sorozat:   q = 1,05,   ${S(10)} = 1000,   ${a(1)} = ?`) },
    ] },
    // 14
    { kicker: '7. feladat', title: '7. megoldás: az egyenlet', steps: [
      { say: 'Felírjuk az összegképletet. Az első tag az ismeretlen.',
        show: lev(`${a(1)} · ${T(`${H('1,05', 10)} − 1`, '1,05 − 1')}`, '1000', 'a tört értéke') },
      { say: 'A tört értéke körülbelül 12,578. Osztunk vele: az első tag körülbelül 79,5 hektoliter.',
        show: [lev(`${a(1)} · 12,578`, '1000', ': 12,578', { jel: '≈' }), lev(a(1), '79,5', 'hektoliter', { jel: '≈' })] },
      { say: 'A tizedik év: 79,5-szer 1,05 a kilencediken, körülbelül 123,3 hektoliter.',
        show: [lev(a(10), `${a(1)} · ${H('1,05', 9)}`, null, { uj: true, tone: 'purple' }), lev('', '79,5 · 1,551 ≈ 123,3', 'hektoliter', { jel: '≈', tone: 'purple' })] },
      { say: 'Ellenőrzés: a tíz év átlaga 100 hektoliter. Az első év 79,5, a tizedik 123,3: az átlag valóban e kettő között van.',
        show: ELL('átlag 1000 : 10 = 100, és 79,5 &lt; 100 &lt; 123,3 ✓') },
      { say: 'A tizedik évben körülbelül 123,3 hektoliter bort állít elő. A felismerés 1 pont, az egyenlet 1, az első év 1, a tizedik év 2.',
        show: [valasz('a 10. évben <b>≈ 123,3 hektoliter</b>'), pontok(`mértani sorozat: 1 + egyenlet: 1 + ${a(1)} ≈ 79,5: 1 + ${a(10)} ≈ 123,3: 2`)] },
      { say: 'A tipikus hiba: az 1000-et elosztani tízzel, és abból számolni. A 100 hektoliter az átlag, nem az első év!',
        show: jegyzet('1000 : 10 = 100 az <b>átlag</b>, nem az első év: az első tagot az összegképletből kapod.') },
    ] },
    // 15
    { kicker: '8. feladat', title: 'Hány tag kisebb tízmilliónál?', steps: [
      KARTYA('Az utolsó feladat 2021 októberéből való, 9 pontért. Egy mértani sorozat második tagja 24, ötödik tagja 81. A sorozat tagjai között hány olyan van, amelyik kisebb, mint 10 millió?',
        8, 3, '2021. október · II. rész, 17. b)', 9, 'Egy mértani sorozat második tagja 24, ötödik tagja 81. A sorozat tagjai között hány olyan van, amelyik kisebb, mint 10 000 000?'),
      { say: 'A második tagtól az ötödikig három lépés van: 81 egyenlő 24-szer q köb. Osztok 24-gyel: 3,375 egyenlő q köb.',
        show: [lev('81', `24 · ${H('q', 3)}`, ': 24'), lev('3,375', H('q', 3), 'köbgyökvonás')] },
      { say: 'Köbgyököt vonok: q egyenlő 1,5.', show: lev('1,5', 'q') },
    ] },
    // 16
    { kicker: '8. feladat', title: '8. megoldás: hányadik tag éri el?', steps: [
      { say: 'Az első tag: 24 osztva 1,5-del, az 16. Így az n-edik tag 16-szor 1,5 az n mínusz egyediken.',
        show: sor('blue', '•', `${a(1)} = 24 : 1,5 = 16      ${a('n')} = 16 · ${H('1,5', 'n − 1')}`) },
      { say: 'Mikor éri el a tízmilliót? Megoldjuk az egyenletet: 16-szor 1,5 az n mínusz egyediken egyenlő 10 millió. Osztunk 16-tal: a jobb oldalon 625 ezer lesz.',
        show: [lev(`16 · ${H('1,5', 'n − 1')}`, '10 000 000', ': 16', { tone: 'purple' }), lev(H('1,5', 'n − 1'), '625 000', 'mindkét oldal lg-ja', { tone: 'purple' })] },
      { say: 'Vesszük mindkét oldal tízes alapú logaritmusát. A kitevő szorzóként lejön: n mínusz 1-szer lg 1,5 egyenlő lg 625 ezer. Osztunk lg 1,5-del.',
        show: [lev('(n − 1) · lg 1,5', 'lg 625 000', ': lg 1,5', { tone: 'purple' }), lev('n − 1', `${T('lg 625 000', 'lg 1,5')} ≈ 32,9`, '+ 1', { tone: 'purple' })] },
      { say: 'n mínusz 1 körülbelül 32,9, tehát n körülbelül 33,9.', show: lev('n', '33,9', null, { jel: '≈', tone: 'purple' }) },
    ] },
    // 17
    { kicker: '8. feladat', title: '8. megoldás: válasz és pontozás', steps: [
      { say: 'A sorozat szigorúan monoton nő, hiszen az első tag pozitív, és q nagyobb 1-nél. Tehát a 33. tagig minden tag kisebb tízmilliónál, a 34.-től kezdve már nagyobb.',
        show: sor('green', '•', `szigorúan nő   ⟶   ${a(1)}, …, ${a(33)} &lt; ${H(10, 7)},   ${a(34)} &gt; ${H(10, 7)}`) },
      { say: 'Ellenőrzés: a 33. tag körülbelül 6,9 millió, ez kisebb. A 34. tag körülbelül 10,4 millió, ez már nagyobb.',
        show: ELL(`${a(33)} = 16 · ${H('1,5', 32)} ≈ 6 903 038 &lt; ${H(10, 7)},   ${a(34)} ≈ 10 354 557 &gt; ${H(10, 7)} ✓`) },
      { say: 'A sorozatnak 33 tagja kisebb tízmilliónál.', show: valasz('<b>33</b> tag kisebb, mint 10 000 000') },
      { say: 'A pontozás: a hányados 2 pont, az első tag 1, az egyenlet felírása 2, a rendezés 1, a logaritmus 1, a 33,9 1, és a válasz a monotonitással 1. Próbálgatással is teljes pont jár, ha megmutatod, hogy a 33. tag még kisebb, a 34. már nagyobb.',
        show: telj(pontok(`q = 1,5: 2 + ${a(1)} = 16: 1 + egyenlet: 2 + 625 000: 1 + logaritmus: 1 + n ≈ 33,9: 1 + 33 tag: 1`)) },
      { say: 'A tipikus hiba: a 33,9-ből 34 lesz kerekítéssel. De a 34. tag már nagyobb tízmilliónál! Itt a lefelé kerekített érték a válasz.',
        show: jegyzet('n ≈ 33,9: a 34. tag már túl nagy, ezért <b>33</b> a válasz. Ne kerekíts gépiesen, gondold végig!') },
    ] },
    // 18
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Mindig derítsd ki az első tagot és a hányadost: ezekből minden kijön.',
        show: sor('blue', '1', `először: ${a(1)} és q      ⟶      ${a('n')} = ${a(1)} · ${H('q', 'n − 1')},   ${S('n')} = ${a(1)} · ${T(`${H('q', 'n')} − 1`, 'q − 1')}`) },
      { say: 'Ha két tag adott, a lépések száma a sorszámok különbsége. Ha az összeg adott, az összegképlet egy egyenlet az első tagra.',
        show: sor('purple', '2', `két tagból: ${H('q', 'm − k')};      összegből: egyenlet ${a(1)}-re`) },
      { say: '„Hány tag?” kérdésnél logaritmus jön, és utána gondold végig, merre kell kerekíteni.',
        show: sor('green', '3', 'hány tag? ⟶ lg, utána: melyik az utolsó jó és az első rossz tag?') },
      { say: 'Más videókban is van mértani sorozatos érettségi feladat: a 2024. októberi 11. a 4.1-esben, a 2024. májusi és a 2026. októberi exponenciális modell a 6.6-osban, a 2022. októberi árbevétel-terv a 7.4-esben.',
        show: telj(jegyzet('Még: 2024. okt. 11. (4.1) · 2024. máj. 18. c), 2026. okt. 17. b) (6.6) · 2022. okt. 15. a) (7.4) · 2023. okt. 16. d) (7.3)')) },
    ] },
    // 19
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: nyolc érettségi feladat! Jöjjön a házi kihívás, ez is igazi érettségi feladat 2025 májusából: egy mértani sorozat második tagja 24, harmadik tagja 36. Határozd meg az első hat tag összegét!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: '2025. május · I. rész, 11. feladat', pont: 3, html: 'Egy mértani sorozat második tagja 24, harmadik tagja 36.\nHatározza meg a sorozat első hat tagjának összegét! Megoldását részletezze!' } },
      { say: 'Segítség: ezek a számok ismerősek! Nézd meg még egyszer a második feladat lottószámait. Ha jól számolsz, az összeg 332,5.',
        show: jegyzet('Tipp: 16, 24, 36, 54, 81, … – a lottószámok! (Ellenőrzésnek: az összeg 332,5.)') },
      { say: 'Ezzel a mértani sorozat a zsebedben van. Ügyes voltál, szia!',
        show: eredmeny('Megvan a mértani sorozat! 💪') },
    ] },
  ],
};

module.exports = LECKE;
