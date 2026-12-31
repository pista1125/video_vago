// Érettségi · 2. Kombinatorika és gráfok · 2.4 Gráfok · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok (8 feladat, 41 pont + a házi kihívás 12 pont), a pontozás a javítási-értékelési útmutatókból.
// Párja: ../emelt_tananyag. A bizonyítós feladatok a 2.5 feladatmegoldójában vannak (../../05_graf_bizonyitasok/emelt_feladatmegoldas).
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, alatt, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const G = (id, pontok, o) => ({ t: 'graf', id, w: 560, h: 400, bal: true, r: 30, pontok, ...o });
// 2020. május 3.: négyzet, minden oldalán egy háromszöggel
const CSILLAG = { A: [190, 150], D: [370, 150], C: [370, 310], B: [190, 310], H: [280, 34], E: [44, 230], G: [516, 230], F: [280, 426] };
const CS_EL = ['AB', 'BC', 'CD', 'DA', 'AH', 'DH', 'DG', 'CG', 'CF', 'BF', 'BE', 'AE'];
// 2023. október 5. c): ötszög egy átlóval
const HAZ = { D: [180, 50], C: [380, 50], E: [60, 200], B: [500, 200], A: [280, 350] }, HAZ_EL = ['BC', 'CD', 'DE', 'EB', 'BA', 'AE'];
const HAZ_SVG = `<svg width="300" height="220" viewBox="0 0 560 400" style="display:block"><path d="M180 50L380 50L500 200L280 350L60 200ZM60 200L500 200" fill="none" stroke="currentColor" stroke-width="14" stroke-linejoin="round"/></svg>`;
const OT = A.kor('ABCDE', 270, 190, 200, 145);
const HAT = A.kor('ABCDEF', 270, 190, 200, 145);
const CSAPAT = { A: [90, 130], B: [90, 280], C: [280, 60], D: [280, 310], E: [470, 130], F: [470, 280] };

module.exports = {
  id: 'erettsegi_2_4_emelt_grafok_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 2. Kombinatorika és gráfok',
  lesson: 'Gráfok – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Nyolc emelt szintű gráfos érettségi feladatot oldunk meg együtt, összesen 41 pontért.', show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy fejtörővel! Le tudod rajzolni ezt az ábrát úgy, hogy nem emeled fel a ceruzát, és egy vonalon sem mész végig kétszer? És ha igen, hányféleképpen?',
      show: { t: 'cimke', html: HAZ_SVG, at: 0.15 } },
    { say: 'Próbáld ki most egy papíron! A választ egy érettségi feladatban kapod meg.',
      show: [{ t: 'emoji', e: '✏️', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.45 }] },
    { say: 'Lesz élszám és valószínűség, bejárás, fagráf, és két bajnokságos feladat is.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Élszám, valószínűség', szo: 'élszám' }, { html: 'Bejárás', szo: 'bejárás' },
        { html: 'Fagráf', szo: 'fagráf' }, { html: 'Bajnokságok', szo: 'bajnokságos' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 2.4', title: 'Gráfok – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Két teljes gráf', steps: [
      { say: 'Egy k pontú és egy 2k pontú teljes gráfnak összesen 697 éle van. Mennyi a k?', show: feladat(1, 1, '2024. május · 9. a)', 5, 'Egy <b>k</b> és egy <b>2k</b> pontú teljes gráfnak összesen <b>697</b> éle van. Határozza meg k értékét!') },
      SZUNET(),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: másodfokú egyenlet', steps: [
      { say: 'Az n pontú teljes gráfnak n-szer n mínusz 1 per 2 éle van. Felírjuk a két élszámot, az összegük 697.', show: lev(`${tort('k(k − 1)', '2')} + ${tort('2k(2k − 1)', '2')}`, '697', '· 2') },
      { say: 'Kettővel szorzunk, aztán kibontjuk a zárójeleket: k négyzet mínusz k, plusz 4k négyzet mínusz 2k egyenlő 1394.', show: [lev('k(k − 1) + 2k(2k − 1)', '1394', 'zárójelbontás'), lev('k<sup>2</sup> − k + 4k<sup>2</sup> − 2k', '1394', 'összevonás,   − 1394')] },
      { say: 'Összevonunk, és elveszünk 1394-et: 5k négyzet mínusz 3k mínusz 1394 egyenlő nulla.', show: lev('5k<sup>2</sup> − 3k − 1394', '0', 'megoldóképlet') },
      { say: 'A megoldóképletbe írva a gyök alatt 9 meg 27 880, vagyis 27 889 áll. Ennek a gyöke 167.', show: [lev('k', tort('3 ± √(9 + 27 880)', '10')), lev('', tort('3 ± 167', '10'))] },
      { say: 'Az egyik gyök 170 per 10, vagyis 17, a másik mínusz 164 per 10, vagyis mínusz 16,4.', show: [lev('k<sub>1</sub>', '17'), lev('k<sub>2</sub>', '−16,4', 'nem pozitív egész')] },
      { say: 'A k pozitív egész, tehát 17. Ellenőrzés: 136 meg 561, az 697.', show: valasz('<b>k = 17</b>      (136 + 561 = 697 ✓)') },
      { say: 'A két élszám 1-1 pont, az egyenlet 1, a rendezett alak 1, és a jó gyök kiválasztása 1.', show: pontok('két élszám 2 + egyenlet 1 + rendezés 1 + k = 17 1') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Él köti össze a két csúcsot?', steps: [
      { say: 'Ebben a nyolcpontú gráfban véletlenszerűen kiválasztunk két csúcsot. Mennyi a valószínűsége, hogy a két csúcsot él köti össze? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [G('g', CSILLAG, { elek: CS_EL, h: 460 }), feladat(2, 1, '2020. május · 3. b)', 4, 'Tekintsük az ábrán látható nyolcpontú gráfot. A gráfban véletlenszerűen kiválasztunk <b>két csúcsot</b>. Mennyi a valószínűsége annak, hogy a két csúcsot <b>él köti össze</b> a gráfban?'), SZUNET().show] },
      { say: 'Két csúcsot 8 alatt a 2, vagyis 28-féleképpen választhatunk. Ez az összes eset.', show: sor('blue', '1', `összes eset:   ${alatt(8, 2)} = 28`) },
      { say: 'Kedvező az, ha a két csúcs egy él két vége. Ahány él, annyi kedvező eset: számoljuk meg! 4 a négyzeté, és 8 a háromszögeké, összesen 12.', show: [cs('g', { el: CS_EL, tone: 'green', leir: 'mind a 12 él zöld' }), sor('green', '2', 'kedvező:   annyi, ahány él van   ⟶   4 + 8 = 12')] },
      { say: 'A valószínűség 12 per 28, vagyis 3 heted.', show: valasz(`${tort('12', '28')} = ${tort('3', '7')} ≈ <b>0,429</b>`) },
      { say: 'Az összes eset 1 pont, a kedvező esetek 2, a valószínűség 1.', show: pontok('összes eset 1 + kedvező esetek 2 + valószínűség 1') },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Racionális összegek gráfja', steps: [
      { say: 'Egy ötpontú gráf pontjaihoz öt számot írtunk. Két pont akkor van összekötve, ha a két szám összege racionális. Hány éle van a gráfnak?',
        show: feladat(3, 2, '2022. október · 7. b)', 5, `Egy ötpontú egyszerű gráf A, B, C, D, E pontjaihoz rendre a <b>3<sup>−2</sup>, 3<sup>−7</sup>, 3<sup>−12</sup>, 1 − √2</b> és <b>${tort('1', '√2 − 1')}</b> számokat írtuk. A gráfban két pont akkor és csak akkor van éllel összekötve, ha a két ponthoz írt számok <b>összege racionális</b> szám. Hány éle van ennek az ötpontú gráfnak?`) },
      SZUNET('Segítség: melyik szám racionális, és melyik nem? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 6
    { kicker: '3. feladat', title: '3. megoldás: racionális vagy sem?', steps: [
      { say: 'Az A, B és C számok racionálisak: 1 per 3 a négyzeten, és így tovább. Két racionális szám összege racionális, tehát az A, B, C háromszög mindhárom éle megvan.',
        show: [G('r', OT, { h: 380 }), cs('r', { el: ['AB', 'BC', 'CA'], tone: 'blue', leir: 'az ABC háromszög élei' }), sor('blue', '1', `A, B, C:   ${tort('1', '3<sup>2</sup>')},  ${tort('1', '3<sup>7</sup>')},  ${tort('1', '3<sup>12</sup>')}   racionális   ⟶   3 él`)] },
      { say: 'D és E irracionális. Gyöktelenítsük E-t! Bővítünk gyök 2 plusz 1-gyel. A nevező 2 mínusz 1, vagyis 1 lesz, tehát E egyenlő gyök 2 plusz 1.', show: [lev('E', tort('√2 + 1', '(√2 − 1)(√2 + 1)'), 'nevező: 2 − 1 = 1'), lev('', '√2 + 1')] },
      { say: 'D plusz E: 1 mínusz gyök 2, plusz gyök 2 plusz 1, az 2. Racionális! Tehát a DE él is megvan.', show: [cs('r', { el: ['DE'], tone: 'green', leir: 'a DE él' }), lev('D + E', '1 − √2 + √2 + 1', null, { uj: true }), lev('', '2', 'racionális: DE él')] },
      { say: 'Egy racionális és egy irracionális szám összege mindig irracionális, ezért több él nincs.', show: sor('red', '2', 'racionális + irracionális = irracionális   ⟶   több él nincs') },
      { say: 'A gráfnak 4 éle van. Indoklás nélkül csak 2 pont járna az 5-ből!', show: [valasz('<b>4</b> éle van'), pontok('ABC 1 + DE 2 + nincs több 1 + válasz 1')] },
    ] },
    // 7
    { kicker: '4. feladat', title: 'A videó eleji fejtörő: bejárás', steps: [
      { say: 'És itt a videó eleji ábra, ahogy az érettségin szerepelt! Hányféleképpen járható be ez a gráf, ha minden élén pontosan egyszer kell végigmenni? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [G('b', HAZ, { elek: HAZ_EL }), feladat(4, 2, '2023. október · 5. c)', 4, 'Hányféleképpen járható be az ábrán látható ABCDE ötpontú gráf, ha <b>mindegyik élén pontosan egyszer</b> kell végighaladnunk? (A bejárás kezdőpontja a gráf egyik csúcsa.)'), SZUNET().show] },
      { say: 'Nézd a fokszámokat! A, C és D foka 2, de B és E foka 3. Egy páratlan fokú pontba többször be kell lépni, mint ahányszor ki lehet lépni belőle, vagy fordítva. Ezért ott kell kezdeni vagy befejezni.', show: cs('b', { fok: true, pont: ['B', 'E'], tone: 'red', leir: 'fokszámok; a két páratlan fokú pont, B és E piros' }) },
      { say: 'Tehát aki B-ből indul, E-be érkezik, és fordítva.', show: telj(sor('red', '1', 'B és E foka páratlan (3)   ⟶   az egyikből indulok, a másikba érkezem')) },
    ] },
    // 8
    { kicker: '4. feladat', title: '4. megoldás: számoljuk meg!', steps: [
      { say: 'Induljunk B-ből! Háromféleképpen juthatok E-be: a C és D felé, az átlón, vagy az A ponton át.', show: [G('b', HAZ, { elek: HAZ_EL }), sor('blue', '1', 'B-ből E-be 3 ág:   C–D,   átló,   A')] },
      { say: 'Mondjuk a C, D felé mentem. E-ből vissza kell mennem B-be, ez a maradék két ágból 2 lehetőség. Az utolsó ág pedig visszavisz E-be.',
        show: [cs('b', { el: ['BC', 'CD', 'DE', 'EB', 'BA', 'AE'], tone: 'red', vastag: true, leir: 'egy bejárás: B–C–D–E–B–A–E' }), sor('blue', '2', 'E-ből vissza 2 ág, aztán már csak 1')] },
      { say: 'B-ből indulva 3-szor 2-szer 1, az 6. E-ből indulva ugyanennyi.', show: sor('green', '3', 'B-ből:   3 · 2 · 1 = 6,      E-ből:   6') },
      { say: 'Összesen 12 bejárás van. Sikerült legalább egyet megtalálnod?', show: telj(valasz('6 + 6 = <b>12</b> bejárás')) },
      { say: 'Pont jár azért is, ha leírod, miért nem lehet A-ból, C-ből vagy D-ből indulni.', show: telj(pontok('indulópontok 1 + az ágak 1 + a B-ből induló bejárások 1 + végeredmény 1')) },
    ] },
    // 9
    { kicker: '5. feladat', title: 'Függvények fagráfja', steps: [
      { say: 'Négy függvény egy gráf négy pontja. Kettőt akkor kötünk össze, ha van közös zérushelyük. A p elsőfokú, x meg c. Hányféleképpen választható a c úgy, hogy a gráf fa legyen?',
        show: feladat(5, 2, '2020. október · 5. c)', 5, 'Egy négypontú gráf csúcsai a <b>k, m, n, p</b> függvények; két csúcsot pontosan akkor kötünk össze, ha a két függvénynek van <b>közös zérushelye</b>. k zérushelyei −5 és 3, m zérushelyei 3 és −3, n zérushelyei 5 és −5, a p elsőfokú függvény hozzárendelési szabálya p(x) = x + c. Hányféleképpen választható meg c értéke úgy, hogy a gráf <b>fagráf</b> legyen?') },
      SZUNET('Segítség: előbb rajzold le a k, m, n pontokat! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 10
    { kicker: '5. feladat', title: '5. megoldás: hová kapcsolódhat a p?', steps: [
      { say: 'K és m közös zérushelye a 3, k és n közös zérushelye a mínusz 5. M és n között nincs közös.',
        show: [G('p', { k: [280, 70], m: [100, 230], n: [460, 230], p: [280, 350] }, { rejtve: ['p'] }), cs('p', { el: ['km', 'kn'] }), sor('blue', '1', 'k–m: a 3 miatt,      k–n: a −5 miatt')] },
      { say: 'A fában nincs izolált pont, tehát p-nek kell éle. P egyetlen zérushelye mínusz c, és ez csak a 3, mínusz 3, 5 vagy mínusz 5 lehet.', show: [cs('p', { mutat: ['p'] }), sor('purple', '2', 'p zérushelye:   3,  −3,  5  vagy  −5')] },
      { say: 'Ha ez 3 volna, k-val és m-mel is össze lenne kötve, és kör keletkezne. Ha mínusz 5, akkor k-val és n-nel, az is kör.',
        show: sor('red', '✗', 'p zérushelye 3 vagy −5:   két él, <b>kör</b> keletkezik') },
      { say: 'Ha mínusz 3, akkor csak m-mel van összekötve. Ha 5, akkor csak n-nel. Mindkettő jó!', show: [cs('p', { el: ['mp'], tone: 'green' }), cs('p', { el: ['np'], tone: 'green', szagg: true }), sor('green', '✓', 'p zérushelye −3 (c = 3),   vagy 5 (c = −5)')] },
      { say: 'Tehát c kétféle lehet: 3 vagy mínusz 5. Minden gondolat 1 pont, az is, hogy p-nek csak egy zérushelye van.', show: [telj(valasz('<b>kétféleképpen</b>:   c = 3   vagy   c = −5')), telj(pontok('egy zérushely 1 + nincs izolált pont 1 + 3 és −5 kizárása 1 + c = 3 és c = −5 1 + válasz 1'))] },
    ] },
    // 11
    { kicker: '6. feladat', title: 'Lehetséges-e 23 mérkőzés után?', steps: [
      { say: 'Kilenc versenyző körmérkőzést játszik. Eddig 23 mérkőzés volt. Lehetséges-e, hogy Balázs és Attila még csak egymás ellen játszott?',
        show: feladat(6, 2, '2026. május · 6. c)', 4, 'Egy tollaslabda-bajnokságban 9 versenyző indult, köztük Balázs és Attila. Bármely két versenyző pontosan egyszer játszik egymás ellen. Január végéig <b>23 mérkőzésre</b> került sor. Lehetséges-e, hogy <b>Balázs és Attila</b> január végéig még <b>csak az egymás elleni</b> mérkőzésüket játszották le?') },
      SZUNET(),
      { say: 'Tegyük fel, hogy igen! Akkor a többi 22 mérkőzést a másik hét ember játszotta egymás között.', show: sor('blue', '1', 'tegyük fel, hogy igen   ⟶   a többi 22 mérkőzés 7 ember között volt') },
      { say: 'Hét ember között legfeljebb 7 alatt a 2, vagyis 21 mérkőzés lehet.', show: sor('red', '2', `7 ember között legfeljebb ${alatt(7, 2)} = 21 mérkőzés   &lt;   22`) },
      { say: 'Ez ellentmondás, tehát nem lehetséges.', show: valasz('<b>nem lehetséges</b>') },
    ] },
    // 12
    { kicker: '6. feladat', title: 'Ugyanez a komplementerrel', steps: [
      { say: 'Nézzük a hátralévő mérkőzések gráfját, vagyis a komplementert!', show: kiemelt('purple', 'Másik megoldás', 'nézzük a <b>hátralévő</b> mérkőzéseket') },
      { say: 'Összesen 9 alatt a 2, azaz 36 mérkőzés lesz. 23 után még 13 van hátra.', show: sor('blue', '1', `hátravan:   ${alatt(9, 2)} − 23 = 36 − 23 = 13`) },
      { say: 'De ha Balázs és Attila csak egymással játszott, akkor mindkettőjüknek 7-7 meccse hiányzik. Ez legalább 14.', show: sor('red', '2', 'Balázs 7 + Attila 7 = 14 hátralévő mérkőzés kellene') },
      { say: '14 nagyobb, mint 13, tehát nem lehetséges. Mindkét megoldás 4 pontot ér.', show: [valasz('14 &gt; 13   ⟶   <b>nem lehetséges</b>'), pontok('mindkét úton 4 pont')] },
    ] },
    // 13
    { kicker: '7. feladat', title: 'Játszott-e Dóra Fanni ellen?', steps: [
      { say: 'Hat barát pingpongbajnokságot játszik, mindenki mindenkivel egyszer. 9 mérkőzés után mindenki páratlan számú mérkőzésen van túl. András csak Bori ellen játszott, Csaba még nem játszott Ervin ellen. Játszott-e már Dóra Fanni ellen?',
        show: feladat(7, 3, '2022. május · 8. b)', 7, 'András, Bori, Csaba, Dóra, Ervin és Fanni bajnokságán mindenki mindenki ellen egy mérkőzést játszik. <b>9 mérkőzés</b> után mindegyikük <b>páratlan számú</b> mérkőzésen van túl. András az eddigi <b>egyetlen meccsét Bori ellen</b> játszotta, <b>Csaba még nem játszott Ervin ellen</b>. Játszott-e már <b>Dóra Fanni ellen</b>?') },
      SZUNET('Kezdd a fokszámok összegével! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 14
    { kicker: '7. feladat', title: '7. megoldás: a fokszámok', steps: [
      { say: '9 él van, tehát a fokszámok összege 18. Andrásé 1, a másik ötnek összesen 17 jut.', show: [G('p', HAT, { fok: true }), cs('p', { el: ['AB'], tone: 'red' }), sor('blue', '1', '2 · 9 = 18,      B + C + D + E + F = 17')] },
      { say: 'Mind az öt páratlan: 1, 3 vagy 5. Ha nem lenne köztük 5-ös, legfeljebb 5-ször 3, vagyis 15 jönne ki. Tehát van 5-ös.', show: sor('purple', '2', 'mind páratlan; 5-ös nélkül legfeljebb 15   ⟶   <b>van 5-ös</b>') },
      { say: '5-ös csak az lehet, aki Andrással is játszott, vagyis Bori.', show: [cs('p', { el: ['BC', 'BD', 'BE', 'BF'], tone: 'blue', pont: ['B'] }), sor('blue', '3', 'az 5-ös András ellen is játszott   ⟶   <b>Bori</b>')] },
      { say: 'Csabára, Dórára, Ervinre és Fannira 12 marad. Egyikük sem 5-ös, tehát mindegyikük foka pontosan 3.', show: telj(sor('green', '4', 'C + D + E + F = 12,   mindegyik legfeljebb 3   ⟶   <b>mindegyik 3</b>')) },
    ] },
    // 15
    { kicker: '7. feladat', title: '7. megoldás: a hiányzó él', steps: [
      { say: 'Itt tartunk. Csaba nem játszott Ervinnel és Andrással. A 3 mérkőzése tehát Bori, Dóra és Fanni ellen volt.',
        show: [G('p', HAT, { fok: true, elek: ['AB', 'BC', 'BD', 'BE', 'BF'] }), cs('p', { el: ['CD', 'CF'], tone: 'green' }), sor('green', '1', 'Csaba:   B, D, F')] },
      { say: 'Ervin ugyanígy: Bori, Dóra és Fanni.', show: [cs('p', { el: ['ED', 'EF'], tone: 'purple' }), sor('purple', '2', 'Ervin:   B, D, F')] },
      { say: 'Most nézd Dórát! Bori, Csaba, Ervin: megvan a három mérkőzése. Több nem lehet.', show: [cs('p', { pont: ['D'], tone: 'red' }), sor('red', '3', 'Dóra:   B, C, E   ⟶   <b>megvan a 3</b>')] },
      { say: 'Tehát Dóra még nem játszott Fanni ellen.', show: telj(valasz('Dóra <b>még nem játszott</b> Fanni ellen')) },
      { say: 'Ha csak a kész gráfot rajzolod le, indoklás nélkül, 7 helyett 4 pontot kapsz.', show: telj(jegyzet('Csak a kész gráf, indoklás nélkül: 7 helyett 4 pont')) },
    ] },
    // 16
    { kicker: '8. feladat', title: 'Hányat játszott Boróka?', steps: [
      { say: 'Három kétfős csapat van: Attila és Boróka, Csaba és Dóra, Emil és Fanni. Mindenki a másik két csapat mindkét tagjával játszik egyszer. Egy adott pillanatban a többi öt játékos mind különböző számú mérkőzést játszott. Hányat játszott Boróka?',
        show: feladat(8, 3, '2023. október · 6. c)', 7, 'A csapatok: <b>Attila–Boróka, Csaba–Dóra, Emil–Fanni</b>. Mindhárom csapat mindkét tagja egyszer játszik a másik két csapat mindkét tagjával (az egy csapatba tartozók nem játszanak egymás ellen). Az egyik mérkőzés után Attila megfigyelte, hogy a <b>többi öt játékos mind különböző számú</b> mérkőzést játszott eddig. <b>Hány mérkőzést játszott eddig Boróka?</b>') },
      SZUNET('Segítség: legfeljebb hány mérkőzése lehet valakinek? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 17
    { kicker: '8. feladat', title: '8. megoldás: ki a 4-es és ki a 0-s?', steps: [
      { say: 'Mindenkinek legfeljebb 4 ellenfele van. Öt ember, öt különböző szám: 0, 1, 2, 3 és 4, mindegyik pontosan egyszer.',
        show: [G('q', CSAPAT, { fok: true, leiras: 'A–B, C–D, E–F csapattársak egymás alatt' }), sor('blue', '1', 'legfeljebb 4 meccs   ⟶   <b>0, 1, 2, 3, 4</b> mind egyszer')] },
      { say: 'Aki 4-et játszott, az mindenkivel játszott, csak a csapattársával nem. A 0-s tehát csak a 4-es csapattársa lehet!', show: sor('red', '2', 'a 0-s a 4-es <b>csapattársa</b>') },
      { say: 'Boróka nem lehet a 4-es, mert az ő csapattársa Attila, és a 0-nak a többi öt között kell lennie. A 0-s sem lehet, ugyanezért. Legyen mondjuk Csaba a 4-es, akkor Dóra a 0-s.',
        show: [cs('q', { el: ['CA', 'CB', 'CE', 'CF'], tone: 'red', pont: ['C'] }), sor('red', '3', 'legyen Csaba 4-es, Dóra 0-s')] },
      { say: 'Boróka, Emil és Fanni foka így valamilyen sorrendben 1, 2, 3.', show: telj(sor('purple', '4', 'Boróka, Emil, Fanni:   <b>1, 2, 3</b> valamilyen sorrendben')) },
    ] },
    // 18
    { kicker: '8. feladat', title: '8. megoldás: 1, 2 vagy 3?', steps: [
      { say: 'Mindhármuk játszott már Csabával, tehát egy mérkőzésük van. Ha Borókának 3 lenne, akkor Emillel és Fannival is játszott volna. Így mindkettőnek legalább 2 lenne, és senkié sem lenne 1.',
        show: [G('q', CSAPAT, { fok: true, elek: ['CA', 'CB', 'CE', 'CF'] }), sor('red', '✗', 'Boróka 3:   Emil és Fanni is legalább 2   ⟶   nincs 1-es')] },
      { say: 'Ha Borókának 1 lenne, akkor sem Emillel, sem Fannival nem játszott. Így Emil és Fanni csak Csabával és Attilával játszhatott, legfeljebb kettőt, és senkié sem lenne 3.', show: sor('red', '✗', 'Boróka 1:   Emil és Fanni legfeljebb 2   ⟶   nincs 3-as') },
      { say: 'Marad a 2. És ez lehetséges is: Emil játszott Attilával és Borókával is, Fanni csak Csabával.', show: [cs('q', { el: ['EA', 'EB'], tone: 'green' }), cs('q', { pont: ['B'], tone: 'green' }), sor('green', '✓', 'Emil 3, Boróka 2, Fanni 1')] },
      { say: 'Boróka tehát 2 mérkőzést játszott. Egyetlen jó rajzért indoklás nélkül csak 2 pont járna a 7-ből!', show: telj(valasz('Boróka <b>2</b> mérkőzést játszott      (csak egy rajz: 7 helyett 2 pont)')) },
    ] },
    // 19
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, ez 41 pontnyi emelt szintű gráfos feladat volt! A közös recept: fokszámösszeg, a legnagyobb fokszám, és ha kell, a komplementer.', show: sor('green', '✓', 'recept:   fokszámösszeg ⟶ legnagyobb fokszám ⟶ komplementer') },
      { say: 'És a házi kihívás, 12 pontért! Egy hattagú társaságban A-nak 5, B-nek 4, C-nek 3 ismerőse van. Hányféle lehet a D, E, F hármas ismeretségi hálója? És ha D, E, F mind ismerik egymást, hányféle lehet az egész társaság hálója?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: '2021. május · 6. a), b)', pont: 12, html: 'Az A, B, C, D, E, F hattagú társaságban <b>A-nak 5, B-nek 4, C-nek 3</b> ismerőse van (az ismeretség kölcsönös). <b>a)</b> Hányféle lehet a <b>D, E, F</b> csoport ismeretségi hálója? <b>b)</b> A D, E, F csoportban mindenki ismeri a másik két személyt. Hányféle lehet a társaság ismeretségi hálója?' } },
      { say: 'Segítségül a b részhez: rajzold be, ami biztos, aztán bontsd két esetre: ismeri-e egymást B és C?', show: jegyzet('b) Két eset: ismeri-e egymást B és C?') },
      { say: 'Ellenőrzésnek elárulom: az a részben 8, a b részben 12 jön ki. A bizonyítós gráffeladatok a 2.5 feladatmegoldó videójában várnak. Ügyes voltál, szia!', show: eredmeny('✓ a) 8   b) 12      Ügyes voltál! 💪') },
    ] },
  ],
};
