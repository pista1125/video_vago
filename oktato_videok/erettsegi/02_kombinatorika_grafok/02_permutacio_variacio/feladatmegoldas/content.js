// Érettségi · 2. Kombinatorika és gráfok · 2.2 Permutáció és variáció · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) érettségi feladatok, a pontozás a javítási-értékelési útmutatókból. Párja: ../tananyag. Hangfájlok: 02 … 15.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, rekesz, ir, cs, tort, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const VONAT = A.kartyak(['🚲', 'II.', 'II.', '🍽️', 'II.', 'II.', 'II.'], { cls: ['zold', 'kek', 'kek', 'sarga', 'kek', 'kek', 'kek'], s: 130, h: 96, g: 14, m: 54 });
const MASZOK = A.kartyak(['Á', 'L', '1', '2', '3'], { cls: ['piros', 'piros', 'feher', 'feher', 'feher'], s: 110, H: 160 })
  .replace('</svg>', A.resz('csomag', `<rect x="-2" y="-2" width="270" height="156" rx="26" fill="none" stroke="${A.TON.red}" stroke-width="7" stroke-dasharray="20 14"/>`) + '</svg>');

module.exports = {
  id: 'erettsegi_2_2_permutacio_variacio_feladatmegoldas',
  course: 'Érettségi · 2. Kombinatorika és gráfok',
  lesson: 'Permutáció és variáció – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban a sorrendekről tanultál: faktoriális, egyforma elemek, fogyó szorzat és hatvány. Most nyolc érettségi feladaton gyakoroljuk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül! Utána együtt is végigmegyünk rajta.',
      show: [{ t: 'emoji', e: '⏸️', at: 0.1 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.35 }] },
    { say: 'Rövid számképzős feladatokkal kezdünk, aztán jön egy vonat, egy hegymászócsapat, és a végén egy túrórúd-automata.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Számképzés, teszt', szo: 'számképzős' }, { html: 'Vonatszerelvény', szo: 'vonat' },
        { html: 'Hegymászók', szo: 'hegymászócsapat' }, { html: 'Túrórúd-automata', szo: 'automata' }] } },
    { say: 'Papírt, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 2. Kombinatorika és gráfok · 2.2', title: 'Permutáció és variáció – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Minden számjegy nagyobb 5-nél', steps: [
      { say: 'Hány olyan háromjegyű pozitív egész szám van, amelynek mindhárom számjegye nagyobb 5-nél?', show: feladat(1, 1, '2022. október · I. rész, 2. feladat', 2, 'Hány olyan háromjegyű pozitív egész szám van, melynek <b>mindhárom számjegye nagyobb 5-nél</b>?') },
      SZUNET(),
      { say: '5-nél nagyobb számjegy a 6, a 7, a 8 és a 9. Ez négy darab. Az ismétlést nem tiltja semmi, tehát minden helyre 4 lehetőség van.', show: [rekesz('r', ['százas', 'tízes', 'egyes'], { h: 250 }), ir('r', [[0, 4], [1, 4], [2, 4]], '= 64')] },
      { say: '4 a harmadikon, az 64.', show: valasz('4<sup>3</sup> = <b>64</b>') },
      { say: 'Ha itt 4-szer 3-szor 2 jött ki, akkor olyan feltételt tettél hozzá, ami nincs a szövegben.', show: jegyzet('Nem írták, hogy „különböző”, tehát ismétlődhet!') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Különböző páratlan számjegyek', steps: [
      { say: 'Nézzünk egy hasonlót, de most a szövegben van egy fontos szó! Hány olyan háromjegyű szám van, amelynek számjegyei különböző páratlan számok?', show: feladat(2, 1, '2023. május · I. rész, 8. feladat', 2, 'Hány olyan háromjegyű pozitív egész szám van, amelynek számjegyei <b>különböző páratlan</b> számok?') },
      SZUNET(),
      { say: 'Páratlan számjegy: 1, 3, 5, 7, 9. Ez öt darab, nulla nincs köztük. Különbözők, tehát fogy a szorzat: 5, 4, 3.', show: [rekesz('r', ['százas', 'tízes', 'egyes'], { h: 250 }), ir('r', [[0, 5], [1, 4], [2, 3]], '= 60')] },
      { say: 'Összesen 60 ilyen szám van.', show: valasz('5 · 4 · 3 = <b>60</b>') },
    ] },
    // 4
    { kicker: '3. feladat', title: 'Feleletválasztós teszt', steps: [
      { say: 'Egy teszt 5 kérdésből áll, minden kérdésnél négy válaszlehetőség van. Hányféleképpen tölthető ki, ha minden kérdésnél egy választ kell megjelölni?', show: feladat(3, 1, '2022. május · I. rész, 6. feladat', 2, 'Egy feleletválasztós teszt <b>5 kérdésből</b> áll, minden kérdésnél <b>négy válaszlehetőség</b> van. Hányféleképpen lehet az 5 kérdésből álló tesztet kitölteni, ha minden kérdésnél egy választ kell megjelölni?') },
      SZUNET(),
      { say: 'Ki dönt? Minden kérdésnél döntünk egyszer, tehát öt rekesz van, mindegyikben 4 lehetőség.', show: [rekesz('r', ['1.', '2.', '3.', '4.', '5.'], { s: 120, h: 190 }), ir('r', [[0, 4], [1, 4], [2, 4], [3, 4], [4, 4]], '= 1024')] },
      { say: '4 az ötödiken, az 1024. Ha 5 a negyediken jött ki, akkor felcserélted a kettőt.', show: valasz('4<sup>5</sup> = <b>1024</b>      (nem 5<sup>4</sup> = 625)') },
    ] },
    // 5
    { kicker: '4. feladat', title: 'Páratlan háromjegyű számok', steps: [
      { say: 'Hány háromjegyű, különböző számjegyekből álló páratlan szám alkotható az 1, 2, 3, 4 számjegyekből? Itt indokolni is kell.', show: feladat(4, 1, '2026. május · I. rész, 11. feladat', 3, 'Hány háromjegyű, <b>különböző</b> számjegyekből álló <b>páratlan</b> természetes szám alkotható az 1, 2, 3, 4 számjegyekből? Válaszát indokolja!') },
      SZUNET(),
      { say: 'Kezdd a szigorú hellyel! Az egyesek helyére csak az 1 vagy a 3 kerülhet, ez 2 lehetőség.', show: [rekesz('r', ['százas', 'tízes', 'egyes'], { h: 290 }), ir('r', [[2, 2, '1 vagy 3', 'red']])] },
      { say: 'A maradék három számjegyből az első helyre 3, a másodikra 2 lehetőség. Háromszor kettő szorozva kettővel, az 12.', show: ir('r', [[0, 3], [1, 2]], '= 12') },
      { say: 'Gyorsabb út is van: összesen 24 szám van, és a számjegyek fele páratlan, tehát a 24 fele végződik páratlanra.', show: valasz('3 · 2 · 2 = <b>12</b>      (vagy: 4 · 3 · 2 : 2 = 12)') },
      { say: 'Pont jár az egyesek helyéért, a másik kettőért és az eredményért.', show: pontok('egyesek helye 1 + a másik két hely 1 + eredmény 1') },
    ] },
    // 6
    { kicker: '5. feladat', title: 'Két 2-es és négy 4-es', steps: [
      { say: 'Hány különböző hatjegyű szám készíthető két darab 2-es és négy darab 4-es számjegy felhasználásával?', show: feladat(5, 2, '2020. október · I. rész, 9. feladat', 2, 'Hány különböző hatjegyű szám készíthető <b>két darab 2-es és négy darab 4-es</b> számjegy felhasználásával?') },
      SZUNET(),
      { say: 'Hat számjegy, köztük egyformák: két 2-es és négy 4-es. Osztunk a faktoriálisukkal.', show: sor('indigo', '1', `${tort('6!', '2! · 4!')} = ${tort('720', '2 · 24')} = ${tort('720', '48')} = 15`) },
      { say: 'Összesen 15 ilyen szám van.', show: valasz('<b>15</b> hatjegyű szám') },
      { say: 'Ellenőrzés másképp: elég a két 2-es helyét megadni. Ha az első 2-es az első helyen van, a másik 5 helyre mehet, aztán 4, 3, 2, 1. Az összeg 15.', show: jegyzet('Ellenőrzés: a két 2-es helye   5 + 4 + 3 + 2 + 1 = 15 ✓') },
    ] },
    // 7
    { kicker: '6. feladat', title: 'A vonatszerelvény', steps: [
      { say: 'Egy gyorsvonat öt másodosztályú kocsiból, egy kerékpárszállító és egy étkezőkocsiból áll. Hányféle sorrendben állítható össze, ha a másodosztályú kocsikat nem különböztetjük meg?',
        show: feladat(6, 2, '2023. október · II. rész, 17. a)', 3, 'Egy gyorsvonat <b>öt másodosztályú</b> személykocsiból, <b>egy kerékpárszállító</b> kocsiból és <b>egy étkezőkocsiból</b> áll. Hányféle sorrendben állíthatják össze a hét kocsit, ha a másodosztályú kocsikat nem különböztetjük meg egymástól?') },
      SZUNET(),
    ] },
    // 8
    { kicker: '6. feladat', title: '6. megoldás: hol van a két különleges kocsi?', steps: [
      { say: 'Így néz ki egy lehetséges vonat.', show: { t: 'svg', html: VONAT, leiras: 'hét kocsi egymás után: kerékpáros, két másodosztályú, étkező, három másodosztályú' } },
      { say: 'Elég azt megmondani, hol van a kerékpáros és hol az étkezőkocsi. Az elsőre 7, a másodikra 6 hely van. A többi már adott.', show: sor('indigo', '1', 'kerékpáros: 7 hely,   étkező: 6 hely      7 · 6 = 42') },
      { say: 'Képlettel: 7 faktoriális per 5 faktoriális, az is 42.', show: valasz(`${tort('7!', '5!')} = 7 · 6 = <b>42</b>`) },
      { say: 'A 3 pontból egy a kerékpáros helye, egy az étkezőé, egy az eredmény.', show: pontok('kerékpáros 1 + étkező 1 + eredmény 1') },
    ] },
    // 9
    { kicker: '7. feladat', title: 'Hegymászók', steps: [
      { say: 'Egy ötfős hegymászócsapat tagja Ágnes és László. Hányféle sorrendben haladhatnak öten egymás után, ha Ágnes és László valamilyen sorrendben közvetlenül egymás után halad?',
        show: feladat(7, 2, '2025. május · II. rész, 18. d)', 4, 'Egy ötfős hegymászócsapat indul a csúcs felé, köztük <b>Ágnes és László</b>. Hányféle sorrendben haladhatnak öten egymás után, ha Ágnes és László (valamilyen sorrendben) <b>közvetlenül egymás után</b> haladnak?') },
      SZUNET(),
    ] },
    // 10
    { kicker: '7. feladat', title: '7. megoldás: egy kötélen ketten', steps: [
      { say: 'Kössük őket egy kötélre! Ők ketten egy csomag, a másik három hegymászó külön van.', show: A.abra('h', MASZOK, 'Ágnes és László egy csomagban, mellettük három hegymászó') },
      { say: 'Ez négy elem: 4 faktoriális, vagyis 24 sorrend.', show: sor('indigo', '1', 'csomag + 3 ember:   4! = 24') },
      { say: 'A csomagon belül elöl mehet Ágnes vagy László, ez 2 lehetőség.', show: [cs('h', { mozgat: { b0: [136, 0], b1: [-136, 0] }, leir: 'Ágnes és László helyet cserél' }), sor('red', '2', 'a csomagon belül:   2')] },
      { say: 'A kettő szorzata 48.', show: valasz('2 · 4! = <b>48</b>') },
      { say: 'A 4 pontból 2 jár a 4 faktoriálisért, 1 a kettes szorzóért, 1 az eredményért.', show: pontok('4! 2 + a belső sorrend 1 + eredmény 1') },
    ] },
    // 11
    { kicker: '8. feladat', title: 'A túrórúd-automata', steps: [
      { say: 'Egy automatába 300 forintot kell bedobni, csak 100-as és 50-es érmét fogad el. Hányféleképpen lehet bedobni a 300 forintot, ha a bedobás sorrendje is számít? Az egyforma érméket nem különböztetjük meg.',
        show: feladat(8, 3, '2025. május · II. rész, 17. a)', 6, 'Az automatába <b>300 Ft-ot</b> kell bedobni, és csak <b>100 Ft-os és 50 Ft-os</b> érméket fogad el. Hányféleképpen lehet ilyen érmékből 300 Ft-ot bedobni, ha a <b>bedobás sorrendje is számít</b>? (Az azonos címletű érméket nem különböztetjük meg egymástól.)') },
      { say: 'Segítségül: először azt nézd meg, melyik érméből hány darab lehet! Utána jön a sorrend.', show: jegyzet('1. Melyik érméből hány?      2. Hány sorrend?') },
      SZUNET(),
    ] },
    // 12
    { kicker: '8. feladat', title: '8. megoldás: négyféle összetétel', steps: [
      { say: 'A százasok száma 3, 2, 1 vagy 0 lehet. Nézzük sorban!', show: { t: 'thead', cells: ['100 Ft-os', '50 Ft-os', 'sorrendek száma'], cols: '1fr 1fr 2fr' } },
      { say: 'Három százas: egyféle sorrend.', show: { t: 'trow', cells: ['3', '0', '1'], cols: '1fr 1fr 2fr' } },
      { say: 'Két százas és két ötvenes: négy érme, kettő-kettő egyforma. 24 osztva 4-gyel, az 6.', show: { t: 'trow', cells: ['2', '2', `${tort('4!', '2! · 2!')} = 6`], cols: '1fr 1fr 2fr' } },
      { say: 'Egy százas és négy ötvenes: a százas az öt hely bármelyikén lehet, ez 5.', show: { t: 'trow', cells: ['1', '4', `${tort('5!', '4!')} = 5`], cols: '1fr 1fr 2fr' } },
      { say: 'Hat ötvenes: megint csak egy.', show: { t: 'trow', cells: ['0', '6', '1'], cols: '1fr 1fr 2fr' } },
      { say: 'Az esetek között vagy van, tehát összeadunk: 1 meg 6 meg 5 meg 1, az 13.', show: valasz('1 + 6 + 5 + 1 = <b>13</b>') },
    ] },
    // 13
    { kicker: '8. feladat', title: 'Mire jár a 6 pont?', steps: [
      { say: 'Nézzük a pontozást! 1 pont, ha megtalálod a négyféle összetételt.', show: sor('green', '1', 'a négy lehetséges összetétel ⟶ 1 pont') },
      { say: '1 pont a két egyszerű eset, ahol csak egyféle érme van.', show: sor('green', '2', 'a két „egyféle érmés” eset ⟶ 1 pont') },
      { say: 'A két százas, két ötvenes eset 2 pont, az egy százas, négy ötvenes 1 pont, és 1 pont az összeg.', show: sor('green', '3', 'a 6 sorrend ⟶ 2 pont,   az 5 sorrend ⟶ 1 pont,   az összeg ⟶ 1 pont') },
      { say: 'A tipikus hiba: valaki felírja a négy összetételt, és azt válaszolja, hogy 4. A „sorrend is számít” kimaradt a szövegből. Mindig húzd alá!', show: kiemelt('red', 'Tipikus hiba', 'A válasz nem 4! A <b>sorrend is számít</b>. Húzd alá a szövegben!') },
    ] },
    // 14
    { kicker: 'Minta', title: 'Melyik feladat melyik típus?', steps: [
      { say: 'Nézzük vissza, melyik feladat hová tartozott! Hatvány: az 5-nél nagyobb számjegyek és a teszt, mert ismétlődhetett.', show: sor('purple', '🔁', 'ismétlődhet:   1. számjegyek, 3. teszt') },
      { say: 'Fogyó szorzat: a különböző számjegyek.', show: sor('blue', '↘', 'nem ismétlődhet:   2. és 4. feladat') },
      { say: 'Osztás az egyformákkal: a 2-esek és 4-esek, a vonat és az automata.', show: sor('green', '÷', 'egyformák:   5. számjegyek, 6. vonat, 8. automata') },
      { say: 'Csomag: a hegymászók.', show: sor('red', '📦', 'egymás mellett:   7. hegymászók') },
      { say: 'Az érettségin is ezt kérdezd meg magadtól először: melyik típus ez?', show: jegyzet('Első kérdés a vizsgán: melyik típus ez?') },
    ] },
    // 15
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, 24 pontnyi érettségi feladatot oldottál meg! Jöjjön a házi kihívás.', show: sor('green', '✓', '8 feladat, 24 pont') },
      { say: 'Anna almalevet, Bella baracklevet, Cili citromos teát rendelt. A pincér elfelejtette, ki mit kért, és véletlenszerűen osztja ki a három italt. Mennyi a valószínűsége, hogy egyikük sem azt kapja, amit rendelt?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: '2024. május · II. rész, 15. b)', pont: 4, html: 'Anna almalevet, Bella baracklevet, Cili citromos teát rendelt. A pincér véletlenszerűen osztja ki nekik a három italt. Határozza meg annak a valószínűségét, hogy <b>egyikük sem azt az italt kapja, amit rendelt</b>!' } },
      { say: 'Segítségül: hány kiosztás van összesen? Olyan kevés, hogy fel is sorolhatod őket!', show: jegyzet('Összesen 3! kiosztás van. Sorold fel mindet!') },
      { say: 'A következő témában a kombináció jön, ott már nem számít a sorrend. Ügyes voltál, szia!', show: eredmeny('Folytatjuk a kombinációval! 💪') },
    ] },
  ],
};
