// Érettségi · 15. Statisztika · 15.1 Adatok rendezése és ábrázolása · TANANYAG (középszint)
// Gyakoriság, relatív gyakoriság, oszlop-, sáv-, kör- és vonaldiagram készítése és leolvasása, középponti szög, osztályba sorolás.
// A hivatalos (OH) feladatok a párjában vannak: ../feladatmegoldas. Átlag, medián, szórás: 15.2; félrevezető diagramok: 15.3.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19. Ábrák: ../abrak151.js és a közös ../../diagram.js. Minden adat kitalált.
const { sor, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const D = require('../../diagram');
const { strigula, ikonok } = require('../abrak151');

const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const TR = D.TR;

// 3–4., 6. testvérek száma, 20 diák
const TESTV = [1, 0, 2, 1, 1, 3, 0, 1, 2, 0, 1, 2, 1, 4, 0, 1, 2, 1, 3, 0];
const F3 = strigula({ fej: ['testvérek', 'strigula', 'fő'], sorok: [['0', 5], ['1', 8], ['2', 4], ['3', 2], ['4', 1]], ossz: true });
const F4 = D.tabla([['testvérek', 'fő', 'relatív gyak.', '%'], ['0', 5, 0.25, '25%'], ['1', 8, 0.4, '40%'], ['2', 4, 0.2, '20%'], ['3', 2, 0.1, '10%'], ['4', 1, 0.05, '5%'], ['összesen', 20, 1, '100%']], { fej: 'mind', r: true, szel: [170, 90, 220, 120] });
// 5. hiányos táblázat
const F5 = D.tabla([['könyvek', 'fő', '%'], ['0', 12, '15%'], ['1', 28, '35%'], ['2', 24, '30%'], ['3 vagy több', 16, '20%'], ['összesen', 80, '100%']], { fej: 'mind', r: ['c2_1', 'c3_2', 'c4_1', 'c4_2', 'c5_1'], szel: [220, 140, 150] });
const F6 = D.oszlop({ cimkek: ['0', '1', '2', '3', '4'], ertekek: [5, 8, 4, 2, 1], max: 10, lepes: 2, y: 'fő', x: 'testvérek száma', r: true });
const F7 = D.oszlop({ fekvo: true, cimkek: ['labdarúgás', 'úszás', 'kézilabda', 'kosárlabda', 'futás'], ertekek: [14, 12, 10, 9, 5], max: 16, lepes: 2, y: 'fő', r: ['e'], W: 660 });
const F8 = D.oszlop({ cimkek: ['angol', 'német', 'francia'], sorozatok: [{ nev: '9.A', ertekek: [16, 10, 4], szin: 'blue' }, { nev: '9.B', ertekek: [14, 12, 2], szin: 'amber' }], max: 20, lepes: 4, y: 'fő', r: ['e'], W: 640 });
const F9 = D.kor({ adatok: [{ nev: 'fele', ertek: 50 }, { nev: 'negyede', ertek: 25 }, { nev: '15%', ertek: 15, felirat: ' ' }, { nev: '10%', ertek: 10, felirat: ' ' }], r: true, R: 170 });
const ALLAT = [{ nev: 'kutya', ertek: 12 }, { nev: 'macska', ertek: 9 }, { nev: 'nincs', ertek: 6, szin: 'szurke' }, { nev: 'más', ertek: 3, szin: 'green' }];
const F10 = D.kor({ adatok: ALLAT, belul: 'fok', r: true, R: 170 });
const F11 = D.kor({ adatok: ALLAT, belul: false, jel: true, r: true, R: 170 });
const F12 = D.kor({ adatok: [{ nev: 'busszal', ertek: 126, felirat: '126°', szin: 'amber' }, { nev: 'mással', ertek: 234, felirat: ' ', szin: 'szurke' }], R: 170 });
const F13 = D.vonal({ cimkek: ['IX.', 'X.', 'XI.', 'XII.', 'I.', 'II.'], ertekek: [120, 150, 180, 90, 150, 165], min: 0, max: 200, lepes: 50, y: 'látogató', ertek: true, r: true, W: 660 });
const F14 = D.hiszt({ hatarok: [0, 10, 20, 30, 40, 50], magas: [2, 5, 6, 4, 3], max: 8, lepes: 2, y: 'fő', x: 'perc', felirat: ['2', '5', '6', '4', '3'], r: true });
const F15 = ikonok(['oszlop', 'kor', 'vonal', 'hiszt']);
const F18 = D.kor({ adatok: [{ nev: 'angol', ertek: 36 }, { nev: 'német', ertek: 18 }, { nev: 'francia', ertek: 12 }, { nev: 'spanyol', ertek: 6 }], belul: 'fok', r: true, R: 165 });

module.exports = {
  id: 'erettsegi_15_1_adatok_diagramok',
  course: 'Érettségi · 15. Statisztika',
  lesson: 'Adatok rendezése és ábrázolása',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Új témakör indul: a statisztika. Ma adatokat rendezünk, és diagramokat rajzolunk belőlük.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy iskolában megkérdezték a diákokat, mivel járnak suliba. A kördiagramon a busszal járók cikke 126 fokos, és ez pontosan 14 diákot jelent.',
      show: [{ t: 'emojik', e: ['🚌', '🏫'], at: 0.1 }, { t: 'iras', text: '126° ⟶ 14 diák', at: 0.6 }] },
    { say: 'Hány diákot kérdeztek meg összesen? Egyetlen szögből és egyetlen számból ki lehet találni! Gondolkodj rajta, a válasz a videóban lesz.',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Ma megnézzük a gyakorisági táblázatot, az oszlopdiagramot, a kördiagramot a középponti szögekkel, végül a vonaldiagramot és az osztályba sorolást.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Gyakorisági táblázat', szo: 'gyakorisági' }, { html: 'Oszlopdiagram', szo: 'oszlopdiagramot' },
        { html: 'Kördiagram, középponti szög', szo: 'kördiagramot' }, { html: 'Vonaldiagram, osztályok', szo: 'vonaldiagramot' }] } },
    { say: 'Füzetet, vonalzót, szögmérőt elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '📐'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 15. Statisztika · 15.1', title: 'Adatok rendezése és ábrázolása', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az elmúlt évek 13 középszintű feladatsorából 10-ben kellett diagramot készíteni vagy leolvasni. Ezek hálás feladatok: rövidek, és nem kell hozzájuk nehéz képlet.', show: kiemelt('blue', '13 feladatsorból 10-ben', 'Diagramot készíteni vagy leolvasni kellett (2020–2026).') },
      { say: 'Az első részben rövid kérdés szokott lenni: készíts oszlopdiagramot vagy kördiagramot, 3 pontért.', show: sor('green', '1', 'I. rész: oszlop- vagy kördiagram készítése – 3 pont') },
      { say: 'A második részben egy nagyobb feladat egyik kérdése, 3–5 pontért.', show: sor('purple', '2', 'II. rész: egy nagyobb feladat egyik kérdése – 3–5 pont') },
      { say: 'A pontok nem a számoláson vesznek el, hanem a rajzon: hiányzik a tengely felirata, vagy nincs jelmagyarázat.', show: sor('amber', '✏️', 'itt vesznek el a pontok: tengelyfelirat, beosztás, jelmagyarázat') },
      { say: 'Ezért ma nemcsak azt nézzük meg, mit kell kiszámolni, hanem azt is, mitől teljes egy ábra.', show: jegyzet('Ma a számolás mellett a rajzra is figyelünk.') },
    ] },
    // 3
    { kicker: 'Rendezés', title: 'Kusza adatokból táblázat', steps: [
      { say: 'Megkérdeztek 20 diákot, hány testvére van. Ezek a válaszok, úgy, ahogy érkeztek. Ránézésre semmit sem látsz belőle.', show: telj(sor('blue', '?', TESTV.join(', '))) },
      { say: 'Rendezzük! Végigmész a listán egyszer, és minden adatnál húzol egy strigulát a megfelelő sorba. Az ötödik strigula áthúzza az előző négyet, így könnyű megszámolni.',
        show: [TR('s', F3, 'gyakorisági táblázat strigulákkal: 0, 1, 2, 3, 4 testvér'), cs('s', { mutat: ['s0', 's1', 's2', 's3', 's4'] }), sor('blue', '1', 'egyszer végig a listán, strigulázva')] },
      { say: 'Most számolj! 5 diáknak nincs testvére, 8-nak 1 van, 4-nek 2, 2-nek 3, és egynek 4.', show: [cs('s', { mutat: ['n0', 'n1', 'n2', 'n3', 'n4'] }), sor('green', '2', 'a strigulák száma: 5, 8, 4, 2, 1')] },
      { say: 'Ezt a darabszámot gyakoriságnak hívjuk. Azt mutatja, hányszor fordul elő egy adat.', show: kiemelt('blue', 'Gyakoriság', 'hányszor fordul elő az adat') },
      { say: 'Az összegük 20. Pont ennyi diákot kérdeztek meg, tehát senki sem maradt ki.', show: [cs('s', { mutat: ['n_ossz'] }), ELL('5 + 8 + 4 + 2 + 1 = 20')] },
    ] },
    // 4
    { kicker: 'Arányok', title: 'Relatív gyakoriság', steps: [
      { say: 'Nyolc diáknak van egy testvére. Ez sok vagy kevés? Attól függ, hány emberből! A 20-ból 8 sok, az 1000-ből 8 kevés.', show: [TR('t', F4, 'gyakorisági és relatív gyakorisági táblázat'), cs('t', { mutat: ['c1_1+c2_1+c3_1+c4_1+c5_1', 'c6_1'] }), sor('blue', '?', '8 fő: sok vagy kevés?')] },
      { say: 'Ezért osztunk az összes adat számával. Ez a relatív gyakoriság: gyakoriság osztva az összes adattal. Az első sorban 5 osztva 20-szal, az 0,25.', show: [cs('t', { mutat: ['c1_2'] }), kiemelt('blue', 'Relatív gyakoriság', tort('gyakoriság', 'összes adat'))] },
      { say: 'A többi ugyanígy: 0,4, aztán 0,2, 0,1 és 0,05.', show: [cs('t', { mutat: ['c2_2', 'c3_2', 'c4_2', 'c5_2'] }), sor('purple', '1', '8 : 20 = 0,4   és így tovább')] },
      { say: 'Ha megszorzod 100-zal, százalékot kapsz. A diákok 40 százalékának van pontosan egy testvére.', show: [cs('t', { mutat: ['c1_3', 'c2_3', 'c3_3', 'c4_3', 'c5_3'] }), sor('amber', '2', '0,4 = 40%: ennyinek van egy testvére')] },
      { say: 'És itt is van ellenőrzés: a relatív gyakoriságok összege mindig 1, a százalékoké 100.', show: [cs('t', { mutat: ['c6_2+c6_3'] }), ELL('az összeg 1, vagyis 100%')] },
    ] },
    // 5
    { kicker: 'Visszafelé', title: 'Hiányos táblázat', steps: [
      { say: 'Az érettségin gyakran hiányos a táblázat, és neked kell kitöltened. Itt azt kérdezték, ki hány könyvet olvasott nyáron. Hol kezdenéd?', show: [TR('t', F5, 'hiányos gyakorisági táblázat: 0 könyv 12 fő, 15%; 1 könyv 35%; 2 könyv 24 fő'), sor('blue', '?', 'hány diákot kérdeztek meg?')] },
      { say: 'Keresd meg azt a sort, ahol a darab és a százalék is megvan! Ez az első: 12 fő a 15 százalék. Legyen az összes diák x! Ennek a 0,15-szorosa 12. Osztunk 0,15-dal: x egyenlő 80. Tehát 80 diákot kérdeztek meg.', show: [cs('t', { szin: [['h1_1+h1_2', 'sarga']], mutat: ['c5_1'] }), lev('0,15 · x', '12', ': 0,15'), lev('x', '80')] },
      { say: 'Innen már könnyű. A 80-nak a 35 százaléka 28 fő.', show: [cs('t', { mutat: ['c2_1'] }), sor('purple', '1', '80 · 0,35 = 28 fő')] },
      { say: '24 osztva 80-nal az 0,3, tehát 30 százalék.', show: [cs('t', { mutat: ['c3_2'] }), sor('purple', '2', '24 : 80 = 0,3 = 30%')] },
      { say: 'Az utolsó sorba az jön, ami kimaradt: 16 fő és 20 százalék. A 16 a 80-nak tényleg a 20 százaléka, minden stimmel.', show: [cs('t', { mutat: ['c4_1', 'c4_2'] }), sor('green', '3', '80 − 12 − 28 − 24 = 16 fő,   20%'), ELL('16 : 80 = 0,2')] },
    ] },
    // 6
    { kicker: 'Oszlopdiagram', title: 'Így készül az oszlopdiagram', steps: [
      { say: 'Rajzoljuk meg a testvérek táblázatát! Első lépés: a két tengely és a feliratuk. Vízszintesen a testvérek száma, függőlegesen az, hogy hány fő.', show: [TR('o', F6, 'oszlopdiagram a testvérek számáról: 5, 8, 4, 2, 1 fő'), sor('blue', '1', 'két tengely, felirattal')] },
      { say: 'Második: egyenletes beosztás a függőleges tengelyen. A legnagyobb érték 8, ezért 10-ig elég, kettesével.', show: sor('purple', '2', 'egyenletes beosztás, 0-tól indulva') },
      { say: 'Harmadik: az oszlopok. Mindegyik ugyanolyan széles, és a magassága a gyakoriság.', show: [cs('o', { mutat: ['o0', 'o1', 'o2', 'o3', 'o4'] }), sor('green', '3', 'egyforma széles oszlopok, magasság = gyakoriság')] },
      { say: 'Közöttük hagyj egy kis hézagot, mert a testvérek száma különálló érték: nincs másfél testvér.', show: [cs('o', { mutat: ['e0+e1+e2+e3+e4'] }), jegyzet('hézag: különálló értékek')] },
      { say: 'Figyelj: a vizsgán a tengelyekért és az oszlopokért külön pont jár. Ha lemarad a felirat, elveszhet egy pont, pedig az oszlopaid jók.', show: telj(eredmeny('Felirat, beosztás, oszlopok: mindhárom kell!')) },
    ] },
    // 7
    { kicker: 'Leolvasás', title: 'Sávdiagram: fektetett oszlopok', steps: [
      { say: 'Ha az oszlopokat elfekteted, sávdiagramot kapsz. Akkor jó, ha hosszú nevek vannak, mert így kényelmesen elférnek. Itt kedvenc sportágakat látsz.', show: [TR('s', F7, 'sávdiagram: labdarúgás 14, úszás 12, kézilabda 10, kosárlabda 9, futás 5 fő'), sor('blue', '?', 'a válaszolók hány százaléka úszik?')] },
      { say: 'Olvasd le az értékeket! Labdarúgás 14, úszás 12, kézilabda 10. A kosárlabda a 8 és a 10 között áll meg félúton, tehát 9. A futás a 4 és a 6 között, az 5.', show: [cs('s', { mutat: ['e0', 'e1', 'e2', 'e3', 'e4'] }), sor('purple', '1', 'leolvasás: 14, 12, 10, 9, 5')] },
      { say: 'A százalékhoz kell az összes: add össze mind az ötöt! Ez 50 fő.', show: sor('amber', '2', '14 + 12 + 10 + 9 + 5 = 50 fő') },
      { say: '12 osztva 50-nel az 0,24, tehát 24 százalékuk választotta az úszást.', show: valasz('12 : 50 = 0,24 = <b>24%</b>') },
      { say: 'Tipikus hiba: 100-zal osztanak, vagy a legnagyobb értékkel. A nevező mindig az összes megkérdezett!', show: telj(jegyzet('A nevező mindig az összes adat, ne a legnagyobb!')) },
    ] },
    // 8
    { kicker: 'Leolvasás', title: 'Két adatsor egy diagramon', steps: [
      { say: 'Két osztály idegen nyelveit látod, egymás melletti oszlopokkal. A kék a 9.A, a sárga a 9.B, ezt a jelmagyarázatból tudod.', show: [TR('n', F8, 'csoportosított oszlopdiagram: 9.A 16, 10, 4; 9.B 14, 12, 2 fő'), sor('blue', '1', 'először a jelmagyarázat!')] },
      { say: 'Mielőtt leolvasol, nézd meg, mennyit ér egy rácsköz! Itt 4 főt, nem egyet. Ami félúton áll meg a 8 és a 12 között, az 10.', show: [cs('n', { mutat: ['e0_0+e0_1+e0_2', 'e1_0+e1_1+e1_2'] }), sor('amber', '2', 'egy rácsköz: 4 fő, a fele: 2 fő')] },
      { say: 'Hányan járnak a két osztályba? A 9.A-ba 30-an, a 9.B-be 28-an, ha mindenki egy nyelvet tanul.', show: sor('purple', '3', '9.A: 30 fő,   9.B: 28 fő') },
      { say: 'Melyik osztályban nagyobb a németesek aránya? A 9.A-ban 10 a 30-ból, az 33,3 százalék. A 9.B-ben 12 a 28-ból, körülbelül 42,9 százalék.', show: sor('green', '4', `${tort(10, 30)} ≈ 33,3%,      ${tort(12, 28)} ≈ 42,9%`) },
      { say: 'Ha arányt kérdeznek, mindig a saját osztálylétszámmal ossz!', show: [valasz('a <b>9.B</b>-ben nagyobb az arány'), telj(jegyzet('Különböző létszámoknál az arányt hasonlítsd össze, ne a darabot!'))] },
    ] },
    // 9
    { kicker: 'Kördiagram', title: 'Százalékból szög', steps: [
      { say: 'A kördiagram azt mutatja meg, hogyan oszlik fel az egész részekre. A teljes kör 360 fok, és ez a 100 százalék.', show: [TR('k', F9, 'kördiagram: 50%, 25%, 15%, 10%'), sor('blue', '1', '100% ⟶ 360°')] },
      { say: 'A fele 180 fok, a negyede 90 fok. Ezt fejből tudod.', show: [cs('k', { mutat: ['c0+b0+n0', 'c1+b1+n1'] }), sor('green', '2', '50% ⟶ 180°,      25% ⟶ 90°')] },
      { say: 'És egy százalék? 360 osztva 100-zal, az 3,6 fok. Ezzel bármilyen százalékot szöggé alakítasz.', show: kiemelt('blue', 'A kulcs', '1% ⟶ 3,6°') },
      { say: 'A 15 százalék 15-ször 3,6, az 54 fok. A 10 százalék 36 fok.', show: [cs('k', { mutat: ['c2+n2', 'c3+n3'] }), sor('purple', '3', '15 · 3,6° = 54°,      10 · 3,6° = 36°')] },
      { say: 'Ellenőrzés: a szögek összege mindig 360 fok.', show: ELL('180° + 90° + 54° + 36° = 360°') },
    ] },
    // 10
    { kicker: 'Kördiagram', title: 'Darabszámból szög', steps: [
      { say: 'Egy 30 fős osztályban megkérdezték, kinek milyen háziállata van. Kutyája 12 diáknak, macskája 9-nek, más állata 3-nak van, 6-nak pedig nincs. Mindenki egy választ adott.', show: [TR('k', F10, 'kördiagram: kutya 144°, macska 108°, nincs 72°, más 36°'), sor('blue', '?', 'kutya 12, macska 9, nincs 6, más 3')] },
      { say: 'Nem kell százalékot számolnod! Nézd meg, hány fok jut egy diákra: 360 osztva 30-cal, az 12 fok.', show: sor('amber', '1', '360° : 30 = 12°   jut egy diákra') },
      { say: 'Most csak szorozni kell. Kutya: 12-ször 12, az 144 fok. Macska: 9-szer 12, az 108.', show: [cs('k', { mutat: ['c0+b0+n0', 'c1+b1+n1'] }), sor('purple', '2', '12 · 12° = 144°,      9 · 12° = 108°')] },
      { say: 'Nincs állata: 6-szor 12, az 72. Más állat: 3-szor 12, az 36 fok.', show: [cs('k', { mutat: ['c2+b2+n2', 'c3+b3+n3'] }), sor('purple', '3', '6 · 12° = 72°,      3 · 12° = 36°')] },
      { say: 'Az összeg 360 fok, tehát jó. Ez a módszer a leggyorsabb, ha darabszámokat kapsz.', show: [ELL('144° + 108° + 72° + 36° = 360°'), telj(kiemelt('blue', 'Középponti szög', `${tort('gyakoriság', 'összes adat')} · 360°`))] },
    ] },
    // 11
    { kicker: 'Kördiagram', title: 'És hogyan rajzolod meg?', steps: [
      { say: 'Nézzük a rajzolást! Vegyél körzőt, és húzz egy kört! A sugara legyen legalább 3 centi, hogy elférjenek a szögek.', show: [TR('k', F11, 'kördiagram készítése jelmagyarázattal'), sor('blue', '1', 'kör körzővel, sugár: 3–4 cm')] },
      { say: 'Húzz egy kezdősugarat fölfelé! Ide illeszd a szögmérőt, és mérd fel a 144 fokot. Megvan az első cikk.', show: [cs('k', { mutat: ['f0', 'c0'], rejt: ['f1'] }), sor('purple', '2', 'kezdősugár, majd az első szög')] },
      { say: 'A következő szöget mindig az előző cikk szárától mérd! 108, aztán 72.', show: [cs('k', { rejt: ['f0'], mutat: ['f1', 'c1', 'c2'] }), sor('purple', '3', 'a következőt az előző szártól mérd')] },
      { say: 'Az utolsót nem kell kimérni, az magától kijön. De mérd meg, 36 fok-e: így kiderül, ha elcsúszott a rajz.', show: [cs('k', { rejt: ['f1'], mutat: ['c3', 'f3'] }), sor('green', '4', 'az utolsó cikk: ellenőrzés')] },
      { say: 'És a legfontosabb: a jelmagyarázat. Írd oda, melyik cikk micsoda! Az érettségin ezért külön pont járhat.', show: [cs('k', { rejt: ['f3'], mutat: ['n0', 'n1', 'n2', 'n3'] }), telj(eredmeny('Jelmagyarázat nélkül nem teljes az ábra!'))] },
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 126° = 14 diák', steps: [
      { say: 'És itt a videó eleji kérdés! A busszal járók cikke 126 fokos, és ez 14 diák. Hányan vannak összesen?', show: [TR('k', F12, 'kördiagram: a busszal járók cikke 126°'), cs('k', { mutat: ['f0'] }), sor('blue', '?', '126° ⟶ 14 diák,      360° ⟶ ?')] },
      { say: 'Most visszafelé megyünk: szögből arány. 126 osztva 360-nal az 0,35. Tehát a diákok 35 százaléka jár busszal.', show: sor('purple', '1', `${tort('126°', '360°')} = 0,35 = 35%`) },
      { say: 'Legyen az összes diák x! Ennek a 0,35-szorosa 14. Osztunk 0,35-dal: x egyenlő 40. Tehát 40 diák van.', show: [lev('0,35 · x', '14', ': 0,35'), lev('x', '40'), valasz('<b>40 diák</b>')] },
      { say: 'Van egy másik út is. 126 fok 14 diák, tehát egy diákra 9 fok jut. A 360 fokban a 9 fok pedig 40-szer van meg.', show: sor('green', '2', '126° : 14 = 9°,      360° : 9° = 40') },
      { say: 'Ha 5 jött ki, akkor szoroztál osztás helyett. Az összes mindig több, mint a rész!', show: telj(jegyzet('14 · 0,35 ≈ 5? Az egész nem lehet kisebb a résznél!')) },
    ] },
    // 13
    { kicker: 'Vonaldiagram', title: 'Vonaldiagram: ami időben változik', steps: [
      { say: 'Ha azt nézed, hogyan változik valami az idő múlásával, a vonaldiagram a jó választás. Itt egy iskolai könyvtár havi látogatóit látod.', show: [TR('v', F13, 'vonaldiagram: 120, 150, 180, 90, 150, 165 látogató szeptembertől februárig'), cs('v', { mutat: ['p0', 'v0'] }), sor('blue', '1', 'vízszintesen mindig az idő')] },
      { say: 'Szeptemberben 120, októberben 150, novemberben 180, decemberben 90, januárban 150, februárban 165.', show: cs('v', { mutat: ['e0'] }) },
      { say: 'A meredekség mutatja a változás ütemét. A legmeredekebben decemberről januárra emelkedik: 60 látogatóval.', show: sor('green', '2', 'legnagyobb növekedés: XII. ⟶ I.   (+60)') },
      { say: 'Ez hány százalék? Mindig ahhoz viszonyítasz, ahonnan indultál. 60 osztva 90-nel, körülbelül 66,7 százalék.', show: sor('purple', '3', `${tort(60, 90)} ≈ 0,667 = 66,7%-os növekedés`) },
      { say: 'Novemberről decemberre viszont a felére esett vissza: 180-ról 90-re, az 50 százalékos csökkenés.', show: sor('red', '4', `${tort(90, 180)} = 0,5 = 50%-os csökkenés`) },
      { say: 'A pontokat azért szabad összekötni, mert az idő folyamatosan telik. Sportágakat vagy nyelveket viszont soha ne köss össze vonallal!', show: telj(jegyzet('Összekötni csak időben egymás után következő adatokat szabad.')) },
    ] },
    // 14
    { kicker: 'Osztályok', title: 'Sok különböző adat: osztályba sorolás', steps: [
      { say: '20 diáktól megkérdezték, hány perc alatt ér iskolába. Szinte mindenki mást mondott, így az egyenkénti oszlopoknak nincs értelme.', show: telj(sor('blue', '?', '<span style="white-space:nowrap">5, 8, 10, 12, 14, 15, 18, 20, 20, 22, 25, 27, 28, 30, 33, 35, 38, 40, 45, 48</span>')) },
      { say: 'Ilyenkor csoportokat készítünk: 10 perces osztályokat. De hova kerüljön a pontosan 10 perc? Megállapodás szerint az alsó határ beletartozik, a felső már nem. A 10 tehát a második osztályba megy.', show: [TR('h', F14, 'osztályba sorolt adatok: 2, 5, 6, 4, 3 fő tízperces osztályokban'), sor('amber', '1', 'az alsó határ benne van, a felső nincs: [10; 20[')] },
      { say: 'Most számolunk! 2, 5, 6, 4 és 3 diák. Az összeg 20.', show: [cs('h', { mutat: ['h0+e0', 'h1+e1', 'h2+e2', 'h3+e3', 'h4+e4'] }), sor('purple', '2', '2 + 5 + 6 + 4 + 3 = 20')] },
      { say: 'Itt az oszlopok összeérnek, mert az idő folytonos: az egyik osztály ott kezdődik, ahol a másik véget ér.', show: sor('green', '3', 'folytonos adat ⟶ az oszlopok összeérnek') },
      { say: 'Ha egyetlen számmal kell helyettesítened egy osztályt, a közepét vedd! A 20 és 30 közötti osztály közepe 25.', show: sor('blue', '4', `osztályközép: ${tort('20 + 30', 2)} = 25`) },
      { say: 'Legalább fél órát 4 meg 3, vagyis 7 diák utazik. Ez a 20-nak a 35 százaléka.', show: telj(valasz('legalább 30 perc: 7 fő, vagyis <b>35%</b>')) },
    ] },
    // 15
    { kicker: 'Döntés', title: 'Melyik diagramot válaszd?', steps: [
      { say: 'Mikor melyiket rajzold? Ha darabszámokat akarsz összehasonlítani, az oszlopdiagram a legjobb: a magasságokat könnyű összemérni.', show: [TR('i', F15, 'kis ábrák: oszlopdiagram, kördiagram, vonaldiagram, osztályokba sorolt oszlopok'), cs('i', { mutat: ['i0'] }), sor('blue', '1', 'összehasonlítás ⟶ oszlopdiagram')] },
      { say: 'Ha azt akarod megmutatni, hogyan oszlik meg az egész, kördiagramot rajzolj. Fontos: a részek együtt pontosan 100 százalékot adjanak!', show: [cs('i', { mutat: ['i1'] }), sor('amber', '2', 'az egész részei, összesen 100% ⟶ kördiagram')] },
      { say: 'Ha időben változik valami, vonaldiagram kell.', show: [cs('i', { mutat: ['i2'] }), sor('green', '3', 'időbeli változás ⟶ vonaldiagram')] },
      { say: 'Ha pedig sok különböző mért adatod van, sorold osztályokba, és az összeérő oszlopok mutatják meg az eloszlást.', show: [cs('i', { mutat: ['i3'] }), sor('purple', '4', 'sok mért adat ⟶ osztályok, összeérő oszlopok')] },
      { say: 'Az érettségin többnyire megmondják, melyiket kérik. Ha neked kell választani, ezt a négy kérdést tedd fel!', show: eredmeny('Mit akarok megmutatni?') },
    ] },
    // 16
    { kicker: 'Döntsd el!', title: 'Négy állítás diagramokról', steps: [
      { say: 'Négy állítás jön. Mindegyiknél dönts te is, mielőtt kimondom! Az első: a relatív gyakoriság lehet 1,2. A rész nem lehet nagyobb az egésznél, ezért 0 és 1 közé esik. Hamis.', show: hamis('a relatív gyakoriság lehet 1,2') },
      { say: 'A második: a 45 fokos körcikk 12,5 százalékot jelent. 45 a 360-nak a nyolcada, és a 100 százalék nyolcada 12,5. Ez igaz.', show: igaz('45°-os körcikk ⟶ 12,5%') },
      { say: 'A harmadik: két iskola kördiagramján az elsőben nagyobb a buszosok cikke, tehát ott többen járnak busszal. Nem biztos! 50 diák 40 százaléka 20, 200 diák 30 százaléka 60. Hamis.', show: hamis('nagyobb körcikk ⟶ biztosan több ember') },
      { say: 'A negyedik: a 160 és 170 közötti osztályba tartozik a pontosan 170 centis diák. A felső határ már a következő osztályé. Hamis.', show: hamis('170 cm ⟶ a [160; 170[ osztályba tartozik') },
      { say: 'A harmadik a legfontosabb: a kördiagram arányt mutat, nem darabszámot. Darabszám csak akkor lesz belőle, ha tudod, mennyi az összes.', show: jegyzet('A kördiagram arányt mutat, nem darabszámot!') },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy 72 fős évfolyamon mindenki egy nyelvet tanul: 36-an angolt, 18-an németet, 12-en franciát, 6-an spanyolt. a) Mekkorák a kördiagram középponti szögei? b) Mennyi a franciások relatív gyakorisága? c) Egy másik iskolában a németesek cikke 80 fokos, és ez 40 diák. Hányan járnak oda? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Egy 72 fős évfolyamon mindenki egy nyelvet tanul: angol 36, német 18, francia 12, spanyol 6 fő.\na)  Mekkorák a kördiagram középponti szögei?\nb)  Mennyi a franciások relatív gyakorisága?\nc)  Egy másik iskolában a németesek cikke 80°-os, és ez 40 diák. Hány diák jár oda?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Megoldás: nyelvek kördiagramon', steps: [
      { say: 'Nézzük! a) Egy diákra 360 osztva 72-vel, vagyis 5 fok jut.', show: [TR('k', F18, 'kördiagram: angol 180°, német 90°, francia 60°, spanyol 30°'), sor('amber', 'a', '360° : 72 = 5°   egy diákra')] },
      { say: 'A szögek: 180, 90, 60 és 30 fok. Az összeg 360.', show: [cs('k', { mutat: ['c0+b0+n0', 'c1+b1+n1', 'c2+b2+n2', 'c3+b3+n3'] }), sor('purple', 'a', '180°, 90°, 60°, 30°')] },
      { say: 'b) 12 osztva 72-vel az egy hatod, körülbelül 0,167. Tehát minden hatodik diák franciás.', show: sor('blue', 'b', `${tort(12, 72)} = ${tort(1, 6)} ≈ 0,167`) },
      { say: 'c) 80 fok 40 diák, tehát egy diákra 2 fok jut. A 360 fok így 180 diák.', show: sor('green', 'c', '80° : 40 = 2°,      360° : 2° = 180') },
      { say: 'Ha a c) részben is 5 fokkal számoltál, 72-t kaptál. De ez egy másik iskola, ott egy diákra más szög jut!', show: [telj(valasz('a) <b>180°, 90°, 60°, 30°</b>    b) <b>≈ 0,167</b>    c) <b>180 diák</b>')), telj(jegyzet('Más összlétszám ⟶ más szög jut egy diákra!'))] },
    ] },
    // 19
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A gyakoriság a darabszám, a relatív gyakoriság pedig a darabszám osztva az összes adattal.', show: sor('blue', '1', 'relatív gyakoriság = gyakoriság : összes adat') },
      { say: 'Kördiagramnál 1 százalékra 3,6 fok jut. Darabszámnál pedig oszd el a 360-at az összes adattal!', show: sor('amber', '2', '1% ⟶ 3,6°;      egy adatra 360° : (összes adat)') },
      { say: 'Oszlopdiagramnál: feliratos tengelyek, egyenletes beosztás, pontos magasságok.', show: sor('green', '3', 'oszlopdiagram: felirat, beosztás, magasság') },
      { say: 'Osztályoknál az alsó határ benne van, a felső nincs.', show: sor('purple', '4', 'osztály: az alsó határ benne van, a felső nincs') },
      { say: 'És mindig ellenőrizz: a gyakoriságok összege az összes adat, a szögeké 360 fok. A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Az összeg mindig árulkodik: 100%, 360° 💪') },
    ] },
  ],
};
