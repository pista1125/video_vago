// Érettségi · 15. Statisztika · 15.1 Adatok rendezése és ábrázolása · FELADATMEGOLDÁS (középszint)
// Nyolc hivatalos (OH) feladat, 29 pont: 2021. okt. 7., 2022. máj. 11., 2020. máj. 14. a), 2022. máj. 14. a), 2023. máj. 16. d), 2022. okt. 16. a),
// 2025. máj. 18. c), 2020. okt. 18. c) – a pontozás a javítási-értékelési útmutatókból; egy gyakorló feladat és házi kihívás.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22. Közös ábrák: ../../diagram.js.
const { sor, jegyzet, eredmeny, valasz, pontok, tort, cs, D, telj, S, KARTYA, GY, TR, SZ, M, ELL, OTLET, MIT, KEZD } = require('../../kozos15');

const F1 = D.oszlop({ cimkek: ['1', '2', '3', '4', '5'], ertekek: [5, 15, 50, 25, 10], max: 60, lepes: 10, y: 'darab', x: 'osztályzat', r: true });
const T1 = D.tabla([['osztályzat', 1, 2, 3, 4, 5], ['darab', 5, 15, 50, 25, 10]], { szel: [200, 90, 90, 90, 90, 90] });
const F2 = D.kor({ adatok: [{ nev: '60 perces', ertek: 50 }, { nev: '90 perces', ertek: 30 }, { nev: '30 perces', ertek: 20 }], belul: 'fok', jel: true, r: true, R: 165 });
const x = '×', DOB = [['', '1.', '2.', '3.', '4.', '5.', '6.', 'eredmény', 'helyezés'],
  ['Valerie Adams', '19,79', '20,42', '19,80', x, x, '20,39', '20,42', '2.'], ['Michelle Carter', '19,12', '19,82', '19,44', '19,87', '19,84', '20,63', '20,63', '1.'],
  ['Kung Li-csiao', '18,98', '19,39', '19,18', x, x, x, '19,39', '4.'], ['Márton Anita', '17,60', '18,72', '19,39', '19,38', '19,10', '19,87', '19,87', '3.'], ['Raven Saunders', '18,88', x, x, x, x, '19,35', '19,35', '5.']];
const F3 = D.tabla(DOB, { fej: 'mind', m: 34, mag: 48, szel: [270, 104, 104, 104, 104, 104, 104, 170, 160], r: ['c1_7', 'c2_7', 'c3_2', 'c4_7', 'c5_7', 'c1_8', 'c2_8', 'c3_8', 'c4_8', 'c5_8'] });
const F4 = (r, W = 640) => D.oszlop({ cimkek: ['12.A', '12.B', '12.C', '12.D'], sorozatok: [{ nev: 'fiúk', ertekek: [18, 24, 18, 12], szin: 'blue' }, { nev: 'lányok', ertekek: [14, 6, 17, 15], szin: 'amber' }], max: 25, lepes: 5, W, r });
const F5 = D.kor({ adatok: [{ nev: '2-es', ertek: 2 }, { nev: '3-as', ertek: 9 }, { nev: '4-es', ertek: 6 }, { nev: '5-ös', ertek: 7 }], belul: 'fok', jel: true, r: true, R: 175 });
const T5 = D.tabla([['osztályzat', 1, 2, 3, 4, 5], ['darabszám', 0, 2, 9, 6, 7]], { szel: [200, 90, 90, 90, 90, 90] });
const T6 = (r) => D.tabla([['', 'Anna', 'Béla', 'Cili', 'Dezső', 'Egon', 'Fruzsi', 'Géza', 'Huba', 'Imre'], ['pont', 103, 61, 68, 72, 97, 55, 37, 39, 75], ['osztályzat', 5, r ? 4 : '', 4, 5, 5, r ? 4 : '', r ? 2 : '', r ? 3 : '', 5]], { fej: 'mind', m: 34, szel: [180, ...Array(9).fill(116)], r: ['c2_2', 'c2_6', 'c2_7', 'c2_8'] });
const F6 = D.kor({ adatok: [{ nev: '2-es', ertek: 1 }, { nev: '3-as', ertek: 1 }, { nev: '4-es', ertek: 3 }, { nev: '5-ös', ertek: 4 }], belul: 'fok', jel: true, r: true, R: 165 });
const F7 = D.kor({ adatok: [{ nev: 'Ázsia', ertek: 125, felirat: '168°' }, { nev: 'Amerika', ertek: 70, felirat: '94°' }, { nev: 'Európa', ertek: 50, felirat: '67°' }, { nev: 'többi', ertek: 23, felirat: '31°' }], jel: true, r: true, R: 170 });
const T7 = D.tabla([['kontinens', 'hegymászók'], ['Ázsia', 125], ['Amerika', 70], ['Európa', 50], ['többi', 23]], { fej: 'mind', szel: [200, 200] });
const FF = D.kor({ adatok: [{ nev: 'A', ertek: 1, felirat: '33%' }, { nev: 'B', ertek: 1, felirat: '33%' }, { nev: 'C', ertek: 1, felirat: '33%' }], R: 165 });
const SZOG = ['120–124', '125–129', '130–134', '135–139', '140–144', '145–149', '150–154', '155–159'], SZDB = [1, 2, 6, 17, 10, 7, 5, 2];
const T8 = D.tabla([['szögek', ...SZOG], ['gyakoriság', ...SZDB]], { m: 32, szel: [180, ...Array(8).fill(138)] });
const F8 = D.oszlop({ cimkek: SZOG, ertekek: SZDB, max: 18, lepes: 3, y: 'gyakoriság', x: 'a vásárolt szögek száma (db)', r: true, W: 1220, H: 400, m: 32 });
const F9 = D.kor({ adatok: [{ nev: 'film', ertek: 35, felirat: '126°' }, { nev: 'zene', ertek: 25, felirat: '90°' }, { nev: 'játék', ertek: 30, felirat: '108°' }, { nev: 'egyéb', ertek: 10, felirat: '36°' }], r: ['b2', 'b3'], R: 170 });

module.exports = {
  id: 'erettsegi_15_1_adatok_diagramok_feladatmegoldas',
  course: 'Érettségi · 15. Statisztika',
  lesson: 'Adatok ábrázolása – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most diagramokat készítünk és olvasunk le: nyolc igazi érettségi feladat jön, összesen 29 pontért.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy szavazáson három jelölt pontosan ugyanannyi szavazatot kapott. A kördiagramon mindhárom cikken az áll: 33 százalék.',
      show: [{ t: 'emojik', e: ['🗳️', '📊'], at: 0.1 }, { t: 'iras', text: '33% + 33% + 33% = 99%', at: 0.6 }] },
    { say: 'Ez együtt csak 99. Hová tűnt 1 százalék? Elveszett néhány szavazat? A választ a hetedik feladat után kapod meg.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Lesz oszlopdiagram, kördiagram, hiányos táblázat, és osztályokba sorolt adat is. Ha megjelenik a szünet jele, állítsd meg a videót, és oldd meg egyedül!',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [{ html: 'Oszlopdiagram', szo: 'oszlopdiagram' }, { html: 'Kördiagram', szo: 'kördiagram' }, { html: 'Hiányos táblázat', szo: 'táblázat' }, { html: 'Osztályokba sorolt adatok', szo: 'osztályokba' }] } },
    { say: 'Papírt, vonalzót, körzőt, szögmérőt elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '📐', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · 15. Statisztika · 15.1', title: 'Adatok ábrázolása – érettségi feladatok', steps: [] },
    // 2–3
    { kicker: '1. feladat', title: 'Próbaérettségi eredmények', steps: [
      KARTYA('Az első feladat 2021 októberéből való, 3 pontért. Egy végzős évfolyam próbaérettségi eredményeit látod: 5 egyes, 15 kettes, 50 hármas, 25 négyes és 10 ötös. Készíts az adatokat szemléltető oszlopdiagramot!',
        1, 1, '2021. október · I. rész, 7. feladat', 3, 'Egy középiskola végzős évfolyamának matematika-próbaérettségi eredményeit tartalmazza az alábbi táblázat.\nKészítsen az adatokat szemléltető oszlopdiagramot!', SZ('t', T1, 'osztályzatok gyakorisága: 5, 15, 50, 25, 10')),
    ] },
    { kicker: '1. feladat', title: '1. megoldás: három lépés, három pont', steps: [
      S('Első lépés: a vízszintes tengely. Ide kerülnek az osztályzatok, 1-től 5-ig, egyenlő távolságra.', TR('o', F1, 'oszlopdiagram: 5, 15, 50, 25, 10 darab'), sor('blue', '1', 'vízszintesen: az osztályzatok')),
      S('Második: a függőleges tengely beosztása. A legnagyobb érték 50, tehát 60-ig, tízesével jó lesz. A lényeg, hogy egyenletes legyen!', sor('purple', '2', 'függőlegesen: egyenletes beosztás')),
      S('Harmadik: az oszlopok. Az 5 a 0 és a 10 között félúton van, a 15 a 10 és a 20 között, a 25 pedig a 20 és a 30 között.', M('o', 'o0+e0', 'o1+e1', 'o2+e2', 'o3+e3', 'o4+e4'), sor('green', '3', 'öt oszlop: 5, 15, 50, 25, 10')),
      S('Az útmutató szerint a vízszintes tengely adataiért, az arányos beosztásért és az oszlopok magasságáért 1-1 pont jár.', telj(pontok('vízszintes tengely: 1 + arányos beosztás: 1 + magasságok: 1'))),
      S('Tipikus hiba: a függőleges tengelyre egymás után felírják, hogy 5, 10, 15, 25, 50, egyforma közökkel. Ez nem egyenletes beosztás, és eltorzítja az ábrát!', telj(jegyzet('5, 10, 15, 25, 50 egyforma közökkel? Ez nem egyenletes beosztás!'))),
    ] },
    // 4–5
    { kicker: '2. feladat', title: 'Melyik mobiljegyet szeretnéd?', steps: [
      KARTYA('A második 2022 májusából való, 3 pontért. Egy szavazáson az utasokat kérdezték az időalapú mobiljegyről. A válaszadók fele 60 perces jegyet szeretne, 30 százalékuk 90 perceset, 20 százalékuk pedig 30 perceset. Készíts kördiagramot!',
        2, 1, '2022. május · I. rész, 11. feladat', 3, '2021. október közepén közvéleménykutató szavazást indított a BKK, melyben arra voltak kíváncsiak, hogy az utasok 30, 60 vagy 90 perces időalapú mobiljegyet szeretnének-e leginkább. A válaszadók fele 60 perces jegyet szeretne, 30 százalékuk választotta a 90 perceset, 20 százalékuk pedig a 30 perceset.\nKészítsen kördiagramot a szavazás eredményéről!'),
    ] },
    { kicker: '2. feladat', title: '2. megoldás: százalékból szög', steps: [
      S('A teljes kör 360 fok, ez a 100 százalék. Egy százalékra tehát 3,6 fok jut.', TR('k', F2, 'kördiagram: 60 perces 180°, 90 perces 108°, 30 perces 72°'), OTLET('1% ⟶ 3,6°')),
      S('A 60 perces jegy a kör fele, 180 fok.', M('k', 'c0+b0'), sor('blue', '1', '60 perces: 50% ⟶ 180°')),
      S('A 90 perces 30-szor 3,6, az 108 fok. A 30 perces 20-szor 3,6, az 72 fok.', M('k', 'c1+b1', 'c2+b2'), sor('purple', '2', '30 · 3,6° = 108°,   20 · 3,6° = 72°')),
      S('Az összeg 180 meg 108 meg 72, az pontosan 360. Végül jön a jelmagyarázat!', M('k', 'n0', 'n1', 'n2'), ELL('180° + 108° + 72° = 360°')),
      S('Vigyázz, itt könnyű felcserélni a számokat: a 30 perces jegy a 20 százalék, és a 90 perces a 30 százalék! A szögekért 1 pont, a helyes ábráért 2 pont jár.', telj(pontok('középponti szögek: 1 + kördiagram jelmagyarázattal: 2')), telj(jegyzet('30 perces ≠ 30%!'))),
    ] },
    // 6–7
    { kicker: '3. feladat', title: 'Súlylökés az olimpián', steps: [
      KARTYA('A harmadik 2020 májusából, 3 pontért. A 2016-os olimpia női súlylökés versenyének első öt helyezettjét látod. Az eredmény az érvényes dobások közül a legnagyobb, az x az érvénytelen dobást jelzi. Töltsd ki a táblázat tíz üres mezőjét!',
        3, 1, '2020. május · II. rész, 14. a)', 3, 'A táblázat a 2016-os olimpia női súlylökés döntőjében az első öt helyezett dobásainak hosszát mutatja (m). Az eredmény az érvényes dobások közül a legnagyobb, az × érvénytelen dobást jelez.\na) Töltse ki a táblázat tíz üres mezőjét!', SZ('t', F3, 'az öt versenyző dobásai, hiányos táblázat')),
    ] },
    { kicker: '3. feladat', title: '3. megoldás: mindig a legnagyobb', steps: [
      S('Kezdd a könnyűvel! Valerie Adams legjobb dobása 20,42.', SZ('t', F3, 'az öt versenyző dobásai'), M('t', 'c1_7')),
      S('Michelle Carteré 20,63, Márton Anitáé 19,87, Raven Saundersé 19,35.', M('t', 'c2_7', 'c4_7', 'c5_7'), sor('blue', '1', 'eredmény = a sor legnagyobb érvényes dobása')),
      S('Kung Li-csiaónál fordítva van: az eredmény ismert, 19,39, de a három látható dobása között nincs ilyen. Ez csak a hiányzó második dobás lehet!', M('t', 'c3_2'), sor('purple', '2', 'a hiányzó dobás: 19,39')),
      S('Végül a helyezések. Az első Carter, a második Adams, a harmadik Márton Anita, a negyedik Kung Li-csiao, az ötödik Saunders.', M('t', 'c2_8', 'c1_8', 'c4_8', 'c3_8', 'c5_8'), sor('green', '3', '20,63 > 20,42 > 19,87 > 19,39 > 19,35')),
      S('A hiányzó dobás, az eredmények és a helyezések 1-1 pontot érnek. A 19,39 és a 19,35 között csak 4 centi a különbség, ezért figyelj a századokra!', telj(pontok('hiányzó dobás: 1 + eredmények: 1 + helyezések: 1'))),
    ] },
    // 8–9
    { kicker: '4. feladat', title: 'Fiúk és lányok négy osztályban', steps: [
      KARTYA('A negyedik 2022 májusából, 3 pontért. A diagram egy évfolyam négy osztályában mutatja a fiúk és a lányok számát. A legkisebb létszámú osztályban a lányok száma hány százaléka a fiúk számának?',
        4, 2, '2022. május · II. rész, 14. a)', 3, 'A diagram egy végzős évfolyam négy osztályában mutatja a fiúk és a lányok számát.\na) A legkisebb létszámú osztályban a lányok száma hány százaléka a fiúk számának?', TR('o', F4(['e'], 500), 'csoportosított oszlopdiagram: fiúk 18, 24, 18, 12; lányok 14, 6, 17, 15')),
    ] },
    { kicker: '4. feladat', title: '4. megoldás: leolvasás, aztán arány', steps: [
      S('Olvassuk le! Fiúk: 18, 24, 18, 12. Lányok: 14, 6, 17, 15.', TR('o', F4(['e']), 'csoportosított oszlopdiagram'), M('o', 'e0_0+e0_1+e0_2+e0_3', 'e1_0+e1_1+e1_2+e1_3'), sor('blue', '1', 'leolvasás (egy kis rácsköz: 1 fő)')),
      S('A létszámok: az A-ban 32, a B-ben 30, a C-ben 35, a D-ben 27. A legkisebb osztály a 12.D.', sor('purple', '2', '32,   30,   35,   <b>27</b>   ⟶   12.D')),
      S('Most figyelj a mondatra: a lányok száma hány százaléka a fiúk számának? A fiúk száma a 100 százalék, tehát 12-vel osztunk.', OTLET('„a fiúk számának” ⟶ a fiúk száma a 100%')),
      S('15 osztva 12-vel az 1,25. Ez 125 százalék.', valasz(`${tort(15, 12)} = 1,25 = <b>125%</b>`)),
      S('Lehet egy százalék 100-nál több? Itt igen, mert több a lány, mint a fiú. Tipikus hiba: a 27-hez viszonyítanak, és 55,6 százalék jön ki. Az viszont a lányok aránya az osztályban, nem ez volt a kérdés.', telj(pontok('a 12.D kiválasztása: 2 + 125%: 1')), telj(jegyzet('15 : 27 ≈ 55,6%? Az a lányok aránya az osztályban!'))),
    ] },
    // 10–11
    { kicker: '5. feladat', title: 'Jegyek kördiagramon', steps: [
      KARTYA('Az ötödik 2023 májusából, 4 pontért. Egy 24 fős érettségiző csoport osztályzatai: 2 kettes, 9 hármas, 6 négyes és 7 ötös. Ábrázold kördiagramon az eloszlásukat!',
        5, 2, '2023. május · II. rész, 16. d)', 4, 'Egy 24 fős csoportban az alábbi osztályzatok születtek a matematika középszintű vizsgán.\nd) Ábrázolja kördiagramon az osztályzatok eloszlását ebben a csoportban!', SZ('t', T5, 'osztályzatok: 0 egyes, 2 kettes, 9 hármas, 6 négyes, 7 ötös')),
    ] },
    { kicker: '5. feladat', title: '5. megoldás: egy diák = 15 fok', steps: [
      S('Itt darabszámokat kaptunk, ezért nem kell százalék. Egy diákra 360 osztva 24-gyel, vagyis 15 fok jut.', TR('k', F5, 'kördiagram: 2-es 30°, 3-as 135°, 4-es 90°, 5-ös 105°'), sor('amber', '1', '360° : 24 = 15°')),
      S('A kettes 2-szer 15, az 30 fok. A hármas 9-szer 15, az 135.', M('k', 'c0+b0', 'c1+b1'), sor('purple', '2', '2 · 15° = 30°,   9 · 15° = 135°')),
      S('A négyes 90 fok, az ötös 105.', M('k', 'c2+b2', 'c3+b3'), sor('purple', '3', '6 · 15° = 90°,   7 · 15° = 105°')),
      S('Az összeg 360, és kész a jelmagyarázat is. Egyes nem volt, ezért annak nincs cikke.', M('k', 'n0', 'n1', 'n2', 'n3'), ELL('30° + 135° + 90° + 105° = 360°')),
      S('Az egy diákra jutó szög 1 pont, a négy szög 1 pont, az ábra 2 pont.', telj(pontok('15°: 1 + szögek: 1 + helyes kördiagram: 2'))),
    ] },
    // 12–13
    { kicker: '6. feladat', title: 'Pontszámból osztályzat', steps: [
      KARTYA('A hatodik 2022 októberéből, 5 pontért. Egy emelt szintű csoport dolgozatával legfeljebb 115 pontot lehetett szerezni. 60 százaléktól jeles, 47-től jó, 33-tól közepes, 25-től elégséges. Egészítsd ki a táblázatot, és készíts kördiagramot az osztályzatok eloszlásáról!',
        6, 2, '2022. október · II. rész, 16. a)', 5, 'Egy emelt szintű matematikacsoport próbaérettségijén legfeljebb 115 pontot lehetett szerezni; 60%-tól jeles (5), 47%-tól jó (4), 33%-tól közepes (3) és 25%-tól elégséges (2) osztályzatot lehetett elérni.\na) Egészítse ki a táblázatot a hiányzó osztályzatokkal, és készítsen kördiagramot az osztályzatok eloszlásáról!', SZ('t', T6(true), 'kilenc diák pontszáma, négy hiányzó osztályzat')),
    ] },
    { kicker: '6. feladat', title: '6. megoldás: ponthatárok, aztán szögek', steps: [
      S('Számoljuk át a határokat pontokra! A 115-nek a 60 százaléka 69, a 47 százaléka 54,05, a 33 százaléka 37,95, a 25 százaléka 28,75.', SZ('t', T6(true), 'kilenc diák pontszáma'), sor('amber', '1', '5-ös: 69-től    4-es: 54,05-től    3-as: 37,95-től    2-es: 28,75-től')),
      S('Béla 61 pontja négyes, Fruzsi 55 pontja is négyes, mert több, mint 54,05. Géza 37 ponttal épp lecsúszik a hármasról, ez kettes. Huba 39 pontja hármas.', M('t', 'c2_2', 'c2_6', 'c2_7', 'c2_8')),
      S('Kilenc jegy van: 1 kettes, 1 hármas, 3 négyes és 4 ötös. Egy diákra 360 osztva 9-cel, 40 fok jut.', TR('k', F6, 'kördiagram: 2-es 40°, 3-as 40°, 4-es 120°, 5-ös 160°'), sor('blue', '2', '360° : 9 = 40°')),
      S('A szögek: 40, 40, 120 és 160 fok. Összesen 360.', M('k', 'c0+b0+n0', 'c1+b1+n1', 'c2+b2+n2', 'c3+b3+n3'), valasz('<b>40°, 40°, 120°, 160°</b>')),
      S('Itt a kerekítés a csapda! Géza 37 pontja 32,2 százalék: nem éri el a 33-at. Fölfelé kerekíteni a határt nem szabad, a pontszám vagy eléri, vagy nem.', jegyzet('37 : 115 ≈ 32,2% < 33%'), pontok('jegyek: 2 + szögek: 1 + ábra: 2')),
    ] },
    // 14–15
    { kicker: '7. feladat', title: 'A Mount Everest meghódítói', steps: [
      KARTYA('A hetedik 2025 májusából, 5 pontért. A táblázat azoknak a hegymászóknak a számát mutatja születési hely szerint, akik legalább kétszer feljutottak a Mount Everestre: Ázsia 125, Amerika 70, Európa 50, a többi kontinens 23. Ábrázold kördiagramon!',
        7, 2, '2025. május · II. rész, 18. c)', 5, 'A táblázat azoknak a hegymászóknak a számát mutatja (születési hely alapján), akik 2024. szeptemberig legalább kétszer sikeresen feljutottak a csúcsra.\nc) Ábrázolja kördiagramon a táblázatban szereplő hegymászók számának kontinensek szerinti megoszlását!', TR('t', T7, 'Ázsia 125, Amerika 70, Európa 50, többi 23 hegymászó')),
    ] },
    { kicker: '7. feladat', title: '7. megoldás: amikor nem jön ki kereken', steps: [
      S('Először az összes: 125 meg 70 meg 50 meg 23, az 268.', TR('k', F7, 'kördiagram: 168°, 94°, 67°, 31°'), sor('blue', '1', '125 + 70 + 50 + 23 = 268')),
      S('360 osztva 268-cal nem szép szám. Ezért nem kerekítünk félúton, hanem egyben számolunk: 125 osztva 268-cal, szorozva 360-nal, az körülbelül 168 fok.', M('k', 'c0+b0+n0'), sor('purple', '2', `${tort(125, 268)} · 360° ≈ 168°`)),
      S('Ugyanígy a többi: 94, 67 és 31 fok.', M('k', 'c1+b1+n1', 'c2+b2+n2', 'c3+b3+n3'), sor('purple', '3', '94°,   67°,   31°')),
      S('Az összeg a kerekítés után is 360. Szerencsénk volt, ez nem mindig jön ki ilyen szépen!', ELL('168° + 94° + 67° + 31° = 360°')),
      S('Tipikus hiba: az egy főre jutó 1,34 fokot 1 fokra kerekítik, és a kör negyede üresen marad. Mindig csak a legvégén kerekíts!', telj(pontok('268: 1 + szögek: 2 + kördiagram jelmagyarázattal: 2')), telj(jegyzet('Csak a legvégén kerekíts!'))),
    ] },
    // 16
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: hová tűnt 1%?', steps: [
      S('És itt a videó eleji kérdés! Három jelölt, egyforma szavazatszám, mindhárom cikken 33 százalék.', TR('k', FF, 'kördiagram három egyforma cikkel, mindegyiken 33%'), sor('blue', '?', '33% + 33% + 33% = 99%')),
      S('Az igazi arány egyharmad, vagyis 33,333 és így tovább százalék. Ezt kerekítették egészre, lefelé.', sor('purple', '1', `${tort(1, 3)} = 33,33…% ≈ 33%`)),
      S('Nem veszett el szavazat. A három lemaradt egyharmad adja ki a hiányzó 1 százalékot.', valasz('csak a <b>kerekítés</b> miatt 99%')),
      S('Fordítva is megtörténhet: 16,7, 16,7 és 66,6 kerekítve 17, 17 és 67, az összeg 101.', sor('green', '2', '17% + 17% + 67% = 101%')),
      S('Ha az érettségin 1 fokkal vagy 1 százalékkal eltér az összeg, nem biztos, hogy hibáztál. Nézd meg, kerekítettél-e! Ha 10-zel tér el, akkor viszont keresd a hibát!', telj(jegyzet('1–2 eltérés: kerekítés.   Nagyobb eltérés: hiba!'))),
    ] },
    // 17–18
    { kicker: '8. feladat', title: 'Egy marék acélszög', steps: [
      KARTYA('A nyolcadik 2020 októberéből, 3 pontért. 50 ember vett egy-egy marék acélszöget, és megszámoltuk, hány darab lett. Az eloszlást a táblázat mutatja, osztályokba sorolva. Készíts oszlopdiagramot!',
        8, 2, '2020. október · II. rész, 18. c)', 3, 'Megkértünk 50 embert, hogy egy barkácsboltban vegyenek egy-egy marék (kb. 10 dkg) acélszöget ugyanabból a fajtából, majd megszámoltuk, hogy hány darab szöget vásároltak. A táblázat mutatja a darabszámok eloszlását.\nc) Készítsen oszlopdiagramot a táblázat alapján!', SZ('t', T8, 'osztályok 120–124-től 155–159-ig, gyakoriság: 1, 2, 6, 17, 10, 7, 5, 2')),
    ] },
    { kicker: '8. feladat', title: '8. megoldás: az osztály neve a tengelyen', steps: [
      S('Nyolc osztály van, tehát nyolc oszlop. A vízszintes tengelyre az osztályokat írjuk, nem egyetlen számot.', SZ('o', F8, 'oszlopdiagram: 1, 2, 6, 17, 10, 7, 5, 2')),
      S('A legnagyobb gyakoriság 17, ezért 18-ig, hármasával osztom be a tengelyt.', sor('blue', '1', 'a legnagyobb érték 17 ⟶ a beosztás 18-ig')),
      S('Jöhetnek az oszlopok: 1, 2, 6, 17, 10, 7, 5 és 2.', M('o', 'o0+e0', 'o1+e1', 'o2+e2', 'o3+e3', 'o4+e4', 'o5+e5', 'o6+e6', 'o7+e7')),
      S('Ellenőrzés: az összeg 50, pont ennyi embert kértünk meg.', ELL('1 + 2 + 6 + 17 + 10 + 7 + 5 + 2 = 50')),
      S('A tengelyek jelöléséért 1 pont, a magasságokért 2 pont jár. A két feliratot ne hagyd le!', pontok('tengelyek jelölése: 1 + oszlopok magassága: 2')),
    ] },
    // 19–20
    { kicker: '9. feladat', title: 'Mit csinálsz a neten?', steps: [
      KARTYA('A kilencedik gyakorló feladat. Azt kérdezték, mire használják a diákok leginkább a netet. A film cikke 126 fokos, a zenéé 90, a játékot 60, az egyebet 20 diák választotta. a) Hány diákot kérdeztek meg? b) Mekkora a játék cikkének a szöge?',
        9, 3, GY, null, 'Egy iskolában megkérdezték, mire használják a diákok leginkább az internetet. A kördiagramon a „film” cikke 126°-os, a „zene” cikke 90°-os. A „játék” választ 60, az „egyéb” választ 20 diák adta. (Más válasz nem volt.)\na) Hány diákot kérdeztek meg?\nb) Mekkora a „játék” cikkének középponti szöge?', TR('k', F9, 'kördiagram: film 126°, zene 90°, játék és egyéb ismeretlen')),
    ] },
    { kicker: '9. feladat', title: '9. megoldás: kösd össze, ami összetartozik!', steps: [
      S('Itt két cikknek a szögét, a másik kettőnek a darabszámát ismered. Egyiknél sincs meg mind a kettő! De együtt már igen.', TR('k', F9, 'kördiagram: film 126°, zene 90°'), OTLET('a játék és az egyéb együtt')),
      S('A játéknak és az egyébnek együtt 360 mínusz 126 mínusz 90, vagyis 144 fok marad.', sor('blue', '1', '360° − 126° − 90° = 144°')),
      S('És ők együtt 80-an vannak. Egy diákra 144 osztva 80-nal, vagyis 1,8 fok jut.', sor('purple', '2', '60 + 20 = 80 fő   ⟶   144° : 80 = 1,8°')),
      S('Az összes diák 360 osztva 1,8-cal: 200. A játék szöge 60-szor 1,8, az 108 fok.', M('k', 'b2', 'b3'), valasz('a) <b>200 diák</b>     b) <b>108°</b>')),
      S('Ellenőrzés: a film 126 fokja 70 diák, a zene 90 fokja 50. 70 meg 50 meg 60 meg 20, az tényleg 200.', telj(ELL('126° : 1,8° = 70,   90° : 1,8° = 50   ⟶   70 + 50 + 60 + 20 = 200'))),
    ] },
    // 21
    { kicker: 'Házi kihívás', title: 'Házi kihívás 🏠', steps: [
      S('A házi kihívás! Egy kördiagram négy cikkéből az első kétszer akkora, mint a második, a harmadik 30 fokkal kisebb az elsőnél, a negyedik pedig 40 fokos. A harmadik cikk 22 embert jelent. Mekkorák a szögek, és hány embert kérdeztek meg?',
        telj({ t: 'feladat', n: 0, szint: 3, html: 'Egy kördiagramon négy cikk van. Az első középponti szöge kétszer akkora, mint a másodiké; a harmadiké 30°-kal kisebb, mint az elsőé; a negyediké 40°. A harmadik cikk 22 embert jelent.\na)  Mekkorák a szögek?\nb)  Hány embert kérdeztek meg?' })),
      S('Segítség: jelöld a második szöget x-szel, és írd fel, hogy a négy szög összege 360! Az eredményt itt látod, de előbb próbáld meg egyedül!', telj(OTLET('x + 2x + (2x − 30°) + 40° = 360°')), telj(jegyzet('Eredmény: 140°, 70°, 110°, 40°;   72 ember'))),
    ] },
    // 22
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Oszlopdiagramnál külön pont jár a tengelyekért és az oszlopokért.', sor('blue', '1', 'oszlopdiagram: felirat, egyenletes beosztás, magasság')),
      S('Kördiagramnál először számold ki, hány fok jut egy adatra vagy egy százalékra!', sor('amber', '2', 'kördiagram: 360° : (összes adat), vagy 1% ⟶ 3,6°')),
      S('A jelmagyarázat mindig kell.', sor('purple', '3', 'jelmagyarázat: mindig!')),
      S('Az összeg a legjobb ellenőrzés: 360 fok, 100 százalék, vagy az összes adat. A kerekítés miatt 1-2 eltérés még rendben van.', sor('green', '4', 'összeg: 360°, 100%, az összes adat')),
      S('Ügyes voltál! A következő videókban az átlag, a medián és a szórás jön. Szia!', eredmeny('Pontos rajz = biztos pontok 💪')),
    ] },
  ],
};
