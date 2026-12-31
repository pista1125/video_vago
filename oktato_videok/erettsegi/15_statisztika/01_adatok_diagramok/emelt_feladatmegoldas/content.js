// Érettségi · 15. Statisztika · 15.1 Adatok rendezése és ábrázolása · EMELT FELADATMEGOLDÁS
// Hét saját, emelt szintű gyakorló feladat és házi kihívás (nincs szabad hivatalos feladat; 2026. okt. emelt 4. a): 7.2 emelt feladatmegoldás).
// Párja: ../emelt_tananyag, a példáit nem ismétli. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18. Minden adat kitalált.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, tort, cs, D, telj, S, KARTYA, GY, TR, SZ, M, ELL, OTLET, MIT, KEZD } = require('../../kozos15');
const { halmoz } = require('../abrak151');

const F1 = (r, W) => D.hiszt({ hatarok: [30, 40, 50, 60, 80], magas: [0.6, 2.4, 1.5, 0.25], max: 3, lepes: 0.5, y: 'autó / (km/h)', x: 'km/h', felirat: ['6', '24', '15', '5'], W, r });
const T2 = D.tabla([['életkor', 'fő', 'fő / év'], ['0–20', 240, 12], ['20–30', 150, 15], ['30–60', 540, 18], ['60–100', 320, 8]], { fej: 'mind', szel: [160, 110, 150], r: ['c1_2', 'c2_2', 'c3_2', 'c4_2'] });
const T2k = D.tabla([['életkor', '0–20', '20–30', '30–60', '60–100'], ['fő', 240, 150, 540, 320]], { szel: [160, 140, 140, 140, 140] });
const F2 = D.hiszt({ hatarok: [0, 20, 30, 60, 100], magas: [12, 15, 18, 8], max: 20, lepes: 5, y: 'fő / év', x: 'életkor (év)', felirat: ['240', '150', '540', '320'], r: true });
const F3 = (r, W) => D.hiszt({ hatarok: [0, 5, 10, 20, 40], magas: [0.04, 0.02, 0.05, 0.01], max: 0.06, lepes: 0.01, y: 'relatív gyakoriság / perc', x: 'perc', r, W, szinek: ['blue', 'amber', 'blue', 'blue'], felirat: r.includes('e') ? ['60', '30', '150', '60'] : null });
const F4 = (seged, W) => D.vonal({ xek: [0, 5, 10, 15, 20, 30], ertekek: [0, 12, 40, 64, 76, 80], min: 0, max: 80, lepes: 20, xlepes: 5, y: 'fő', x: 'várakozás (perc)', W, seged, ertek: false });
const T5 = (r) => D.tabla([['', 'busz', 'gyalog', 'autó', 'össz.'], ['9–10. évf.', 54, 24, 12, 90], ['11–12. évf.', 44, 46, 20, 110], ['össz.', 98, 70, 32, 200]], { fej: 'mind', szel: [190, 110, 120, 110, 110], mag: 54, r: r ? ['c1_1', 'c1_3', 'c2_1', 'c2_2', 'c2_3', 'c2_4', 'c3_3'] : [] });
const FF = halmoz({ cimkek: ['A (200 fő)', 'B (800 fő)'], sorozatok: [{ nev: 'lány', ertekek: [120, 320], szin: 'amber' }, { nev: 'fiú', ertekek: [80, 480], szin: 'blue' }], szaz: true, W: 560 });
const F6 = D.kor({ adatok: [{ nev: '1.', ertek: 45 }, { nev: '2.', ertek: 75 }, { nev: '3.', ertek: 105 }, { nev: '4.', ertek: 135 }], belul: 'fok', r: ['b'], R: 170 });

module.exports = {
  id: 'erettsegi_15_1_emelt_adatok_diagramok_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 15. Statisztika',
  lesson: 'Adatok ábrázolása – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most hét emelt szintű gyakorló feladatot oldunk meg diagramokról és táblázatokról.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Az A iskola diákjainak 60 százaléka lány, a B iskoláé 40 százalék. A két iskolát összevonják.', show: [{ t: 'emojik', e: ['🏫', '🏫'], at: 0.1 }, { t: 'iras', text: '60% és 40%  ⟶  50%?', at: 0.6 }] },
    { say: 'Igaz-e, hogy az új iskolában pontosan 50 százalék lesz a lányok aránya? A választ az ötödik feladat után kapod meg.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Lesz hisztogram, hiányzó oszlop, kumulált görbe, kétszempontos táblázat, és egy kördiagram számtani sorozattal.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [{ html: 'Hisztogramok', szo: 'hisztogram' }, { html: 'Kumulált görbe', szo: 'kumulált' }, { html: 'Kétszempontos táblázat', szo: 'kétszempontos' }, { html: 'Kördiagram és sorozat', szo: 'kördiagram' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 15.1', title: 'Adatok ábrázolása – emelt szintű feladatok', steps: [] },
    { kicker: '1. feladat', title: 'Sebességmérés', steps: [
      KARTYA('Az első feladat bemelegítés. Egy 50-es táblánál mérték az autók sebességét, és hisztogramot készítettek. a) Hány autót mértek meg? b) Hány százalékuk ment legalább 50 kilométer per órával?',
        1, 1, GY, null, 'Egy 50 km/h-s táblánál mért sebességekről készült az ábrán látható hisztogram. A magasságok: 0,6; 2,4; 1,5; 0,25.\na) Hány autó sebességét mérték meg?\nb) Az autók hány százaléka ment legalább 50 km/h-val?', TR('h', F1(['e'], 560), 'hisztogram: 0,6; 2,4; 1,5; 0,25 autó per km/h')),
    ] },
    { kicker: '1. feladat', title: '1. megoldás: a terület a darabszám', steps: [
      S('A tengelyen nem autó áll, hanem autó per kilométer per óra. Ez sűrűség, tehát területet kell számolni.', TR('h', F1(['e'], 620), 'hisztogram'), OTLET('autó/(km/h) ⟶ sűrűség ⟶ terület')),
      S('Az első három osztály 10 széles: 10-szer 0,6 az 6, 10-szer 2,4 az 24, 10-szer 1,5 az 15 autó.', M('h', 'e0', 'e1', 'e2'), sor('blue', '1', '6 + 24 + 15 autó')),
      S('Az utolsó viszont 20 széles! 20-szor 0,25, az 5 autó.', M('h', 'e3'), sor('purple', '2', '20 · 0,25 = 5 autó')),
      S('Összesen 50 autó. Legalább 50-nel 15 meg 5, vagyis 20 ment: ez 40 százalék.', valasz('a) <b>50 autó</b>      b) 20 : 50 = <b>40%</b>')),
      S('Tipikus hiba: az utolsó osztályt is 10 szélesnek veszik. Akkor 2,5 autó jönne ki, és ez rögtön gyanús!', telj(jegyzet('10 · 0,25 = 2,5 autó? Nézd meg a szélességet!'))),
    ] },
    { kicker: '2. feladat', title: 'Egy község korosztályai', steps: [
      KARTYA('A második. Egy 1250 lakosú község lakóinak életkora: 0 és 20 év között 240, 20 és 30 között 150, 30 és 60 között 540, 60 és 100 között 320 ember. Készíts hisztogramot! Melyik korosztály a legsűrűbb?',
        2, 2, GY, null, 'Egy 1250 lakosú község lakóinak életkor szerinti megoszlását mutatja a táblázat (az alsó határ az osztályhoz tartozik, a felső nem).\nKészíts hisztogramot, és állapítsd meg, melyik osztályban jut a legtöbb lakos egy évre!', SZ('t', T2k, 'életkorok: 240, 150, 540, 320 fő')),
    ] },
    { kicker: '2. feladat', title: '2. megoldás: osszunk a szélességgel!', steps: [
      S('Az osztályok 20, 10, 30 és 40 év szélesek, tehát sűrűség kell.', TR('h', F2, 'hisztogram: 12, 15, 18, 8 fő per év'), OTLET('szélességek: 20, 10, 30, 40 év')),
      S('240 osztva 20-szal 12, 150 osztva 10-zel 15.', M('h', 'h0+e0', 'h1+e1'), sor('blue', '1', '240 : 20 = 12,      150 : 10 = 15')),
      S('540 osztva 30-cal 18, 320 osztva 40-nel 8.', M('h', 'h2+e2', 'h3+e3'), sor('purple', '2', '540 : 30 = 18,      320 : 40 = 8')),
      S('A legsűrűbb a 30 és 60 év közötti osztály, évente 18 lakossal.', valasz('<b>[30; 60[</b>:   18 fő évente')),
      S('Érdekes: a 20–30 évesek vannak a legkevesebben, csak 150-en, mégis sűrűbb ez az osztály, mint a 60 fölötti 320 ember.', telj(MIT('150 fő sűrűbb lehet, mint 320: 15 > 8'))),
    ] },
    { kicker: '3. feladat', title: 'A hiányzó oszlop', steps: [
      KARTYA('A harmadik. 300 páciens várakozási idejéről relatív gyakorisági hisztogram készült, de az 5 és 10 perc közötti oszlop lemaradt. a) Milyen magas a hiányzó oszlop? b) Hányan vártak legalább 10 percet?',
        3, 2, GY, null, 'Egy rendelőben 300 páciens várakozási idejéről relatív gyakorisági hisztogram készült. A magasságok: [0; 5[: 0,04;  [5; 10[: ?;  [10; 20[: 0,05;  [20; 40[: 0,01.\na) Milyen magas a hiányzó oszlop?\nb) Hányan vártak legalább 10 percet?', TR('h', F3(['h1'], 560), 'relatív gyakorisági hisztogram, az 5 és 10 perc közötti oszlop hiányzik')),
    ] },
    { kicker: '3. feladat', title: '3. megoldás: a teljes terület 1', steps: [
      S('Relatív gyakoriságoknál az oszlopok területe együtt pontosan 1. Ebből jön ki a hiányzó!', TR('h', F3(['h1', 'e'], 620), 'relatív gyakorisági hisztogram'), OTLET('a területek összege 1')),
      S('Az ismert területek: 5-ször 0,04 az 0,2, 10-szer 0,05 az 0,5, és 20-szor 0,01 az 0,2. Együtt 0,9.', sor('blue', '1', '0,2 + 0,5 + 0,2 = 0,9')),
      S('Legyen a hiányzó oszlop magassága m. A szélessége 5, tehát a területe 5m. Az összes terület 1, vagyis 5m meg 0,9 egyenlő 1.', lev('5m + 0,9', '1', '− 0,9')),
      S('Mindkét oldalból kivonunk 0,9-et: 5m egyenlő 0,1. Osztunk 5-tel: a magasság 0,02.', M('h', 'h1'), lev('5m', '0,1', ': 5'), lev('m', '0,02')),
      S('Legalább 10 percet 0,5 meg 0,2, vagyis 70 százalék várt. A 300-nak ez 210 ember.', valasz('a) <b>0,02</b>      b) 0,7 · 300 = <b>210 fő</b>')),
      S('Ellenőrzés: a négy osztályban 60, 30, 150 és 60 ember van, ez összesen 300. Tipikus hiba: a 0,1-et írják magasságnak, mert elfelejtenek osztani a szélességgel.', M('h', 'e0+e1+e2+e3'), telj(ELL('60 + 30 + 150 + 60 = 300'))),
    ] },
    { kicker: '4. feladat', title: 'Kumulált görbe leolvasása', steps: [
      KARTYA('A negyedik. 80 vendég várakozási idejének kumulált gyakoriságát látod: 5 percig 12, 10 percig 40, 15 percig 64, 20 percig 76, 30 percig 80. a) Hányan vártak 10 és 15 perc között? b) Becsüld meg a mediánt! c) Mennyi időn belül került sorra a vendégek 90 százaléka?',
        4, 2, GY, null, 'Az ábra 80 vendég várakozási idejének kumulált gyakoriságát mutatja: (5; 12), (10; 40), (15; 64), (20; 76), (30; 80).\na) Hányan vártak 10 és 15 perc között?\nb) Becsüld meg a mediánt!\nc) Becsüld meg, mennyi időn belül került sorra a vendégek 90%-a!', TR('v', F4([], 560), 'kumulált gyakorisági görbe')),
    ] },
    { kicker: '4. feladat', title: '4. megoldás: különbség és leolvasás', steps: [
      S('a) 15 percig 64-en, 10 percig 40-en kerültek sorra. A kettő között tehát 24-en.', TR('v', F4([{ x: 10, y: 40, k: 'med' }, { x: 18.33, y: 72, k: 'kil', szin: 'purple' }], 620), 'kumulált görbe leolvasó vonalakkal'), sor('blue', 'a', '64 − 40 = 24 fő')),
      S('b) A 80 fele 40, és ez pontosan a 10 percnél van. A medián 10 perc.', M('v', 'med'), sor('red', 'b', '80 : 2 = 40   ⟶   10 perc')),
      S('c) A 80-nak a 90 százaléka 72. Ez 64 és 76 között van, a 15 és 20 perc közötti szakaszon.', M('v', 'kil'), sor('purple', 'c', '80 · 0,9 = 72,      64 < 72 < 76')),
      S('8 kell a 12-ből, ez kétharmad: 15 meg kétharmadszor 5, az körülbelül 18,3 perc.', sor('purple', 'c', `15 + ${tort(8, 12)} · 5 ≈ 18,3 perc`)),
      S('Tipikus hiba: a kumulált 64-et olvassák le gyakoriságnak. A görbe magassága az addigi összes, az osztályhoz mindig kivonás kell!', telj(valasz('a) <b>24 fő</b>    b) <b>10 perc</b>    c) <b>≈ 18,3 perc</b>')), telj(jegyzet('Egy osztály gyakorisága: két kumulált érték különbsége.'))),
    ] },
    { kicker: '5. feladat', title: 'Ki mivel jár iskolába?', steps: [
      KARTYA('Az ötödik. 200 diák közül 90 jár 9. vagy 10. évfolyamra, a többi 11.-re vagy 12.-re. Az alsóbb évfolyamosok 60 százaléka busszal jár, 24-en gyalog, a többi autóval. Összesen 98 buszos és 70 gyalogos van. a) Töltsd ki a táblázatot! b) Melyik csoportban nagyobb a buszosok aránya? c) A buszosok hány százaléka felsőbb évfolyamos?',
        5, 2, GY, null, 'Egy iskola 200 diákja közül 90 jár 9–10. évfolyamra. Az ő 60%-uk busszal, 24-en gyalog jönnek. Összesen 98 buszos és 70 gyalogos van, a többiek autóval járnak.\na) Töltsd ki a táblázatot!\nb) Melyik csoportban nagyobb a buszosok aránya?\nc) A buszosok hány százaléka 11–12. évfolyamos?', SZ('t', T5(true), 'hiányos kétszempontos táblázat')),
    ] },
    { kicker: '5. feladat', title: '5. megoldás: sorról sorra', steps: [
      S('Az első sor: a 90-nek a 60 százaléka 54 buszos. Autóval 90 mínusz 54 mínusz 24, vagyis 12-en járnak.', TR('t', T5(true), 'kétszempontos táblázat'), M('t', 'c1_1', 'c1_3'), sor('blue', '1', '90 · 0,6 = 54,      90 − 54 − 24 = 12')),
      S('A második sor kivonással: 110 diák, 44 buszos és 46 gyalogos.', M('t', 'c2_4', 'c2_1', 'c2_2'), sor('purple', '2', '98 − 54 = 44,      70 − 24 = 46')),
      S('Autóval 110 mínusz 44 mínusz 46, vagyis 20-an, összesen 32-en.', M('t', 'c2_3', 'c3_3'), ELL('98 + 70 + 32 = 200')),
      S('b) Az alsóbb évfolyamokon 60 százalék a buszos, a felsőbbeken 44 a 110-ből, az csak 40.', sor('green', 'b', `60%   >   ${tort(44, 110)} = 40%`)),
      S('c) Most a buszosok a 100 százalék: 44 a 98-ból, körülbelül 44,9 százalék. Ne keverd a b) résszel: ott a 110, itt a 98 a nevező!', telj(valasz('b) <b>9–10. évfolyam</b>      c) 44 : 98 ≈ <b>44,9%</b>'))),
    ] },
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 60% és 40%', steps: [
      S('És itt a videó eleji kérdés! Az A iskolában 60, a B-ben 40 százalék a lány. Összevonva 50 százalék?', TR('o', FF, 'két iskola: A 200 fő, 60% lány; B 800 fő, 40% lány'), sor('blue', '?', '(60% + 40%) : 2 = 50%?')),
      S('Nézzünk egy példát! Az A iskolába 200-an járnak, a B-be 800-an. A lányok száma 120 és 320, összesen 440.', sor('purple', '1', '200 · 0,6 + 800 · 0,4 = 440 lány')),
      S('440 az 1000-ből csak 44 százalék. Tehát nem igaz!', valasz(`${tort(440, 1000)} = <b>44%</b>, nem 50%`)),
      S('Mikor lenne pontosan 50? Csak akkor, ha a két iskola egyforma nagy. Az eredmény mindig a nagyobbik iskola felé húz: ez a súlyozott átlag.', telj(kiemelt('blue', 'Százalékokat csak egyforma csoportoknál átlagolhatsz', '50% ⟺ ugyanannyi diák jár a két iskolába'))),
    ] },
    { kicker: '6. feladat', title: 'Kördiagram és számtani sorozat', steps: [
      KARTYA('A hatodik. Egy kördiagram négy cikkének középponti szöge egy számtani sorozat négy egymást követő tagja. A legnagyobb szög háromszorosa a legkisebbnek. a) Mekkorák a szögek? b) 48 embert kérdeztek meg. Hányan tartoznak az egyes cikkekhez?',
        6, 3, GY, null, 'Egy kördiagram négy körcikkének középponti szögei (növekvő sorrendben) egy számtani sorozat egymást követő tagjai. A legnagyobb szög háromszorosa a legkisebbnek.\na) Mekkorák a középponti szögek?\nb) A felmérésben 48 embert kérdeztek meg. Hányan tartoznak az egyes körcikkekhez?'),
    ] },
    { kicker: '6. feladat', title: '6. megoldás: az összeg 360 fok', steps: [
      S('Legyen a legkisebb szög a, a legnagyobb 3a. Mi az a feltétel, amit a feladat nem mond ki? A négy szög összege 360 fok!', TR('k', F6, 'kördiagram: 45°, 75°, 105°, 135°'), OTLET('a négy szög összege 360°')),
      S('A számtani sorozat összegképletével: az első meg az utolsó tag, vagyis a meg 3a, szorozva 4-gyel, osztva 2-vel. Ez 360 fok.', lev(tort('(a + 3a) · 4', 2), '360°', 'összevonás')),
      S('A meg 3a az 4a, a négyszerese 16a, a fele 8a. Tehát 8a egyenlő 360 fok. Osztunk 8-cal: a egyenlő 45 fok. A legnagyobb szög a háromszorosa, 135 fok.', lev('8a', '360°', ': 8'), lev('a', '45°'), lev('3a', '135°')),
      S('A legkisebbtől a legnagyobbig három lépés van, ezért 45 fok meg 3d egyenlő 135 fok. Kivonunk 45 fokot: 3d egyenlő 90 fok. Osztunk 3-mal: a különbség 30 fok.', lev('45° + 3d', '135°', '− 45°', { uj: true }), lev('3d', '90°', ': 3'), lev('d', '30°')),
      S('A szögek: 45, 75, 105 és 135 fok.', M('k', 'b0', 'b1', 'b2', 'b3'), ELL('45° + 75° + 105° + 135° = 360°')),
      S('b) Egy emberre 360 osztva 48-cal, vagyis 7,5 fok jut. A létszámok: 6, 10, 14 és 18. Ez is számtani sorozat, és az összege 48.', telj(valasz('a) <b>45°, 75°, 105°, 135°</b>      b) <b>6, 10, 14, 18 fő</b>'))),
    ] },
    { kicker: '7. feladat', title: 'Igaz vagy hamis? Indokold!', steps: [
      KARTYA('A hetedikben négy állítást kell eldöntened, indoklással. A: a hisztogram legmagasabb oszlopához tartozik a legtöbb adat. B: a kumulált gyakorisági görbe sehol sem csökken. C: ha egy csoportosított oszlopdiagramon a lányok oszlopa magasabb, akkor a lányok aránya is nagyobb. D: ha a kumulált görbe vízszintes, ott nincs adat.',
        7, 3, GY, null, 'Döntsd el, igaz vagy hamis! Válaszodat indokold!\nA: A hisztogram legmagasabb oszlopához tartozik a legtöbb adat.\nB: A kumulált gyakorisági görbe sehol sem csökken.\nC: Két különböző létszámú csoportnál a magasabb oszlop nagyobb arányt is jelent.\nD: Ahol a kumulált görbe vízszintes, abban az osztályban nincs adat.'),
    ] },
    { kicker: '7. feladat', title: '7. megoldás: négy állítás', steps: [
      S('A: a magasság csak a sűrűség. A második feladatban a 20–30 évesek oszlopa magasabb volt, mint a 60 fölöttieké, mégis kevesebben voltak. Hamis.', hamis('A: legmagasabb oszlop ⟶ legtöbb adat')),
      S('B: minden lépésben egy nemnegatív számot adunk hozzá, tehát nem csökkenhet. Igaz.', igaz('B: a kumulált görbe nem csökken')),
      S('C: 42 lány a 70-ből csak 60 százalék, 35 fiú az 50-ből viszont 70. Egy ellenpélda elég: hamis.', hamis('C: magasabb oszlop ⟶ nagyobb arány')),
      S('D: ha vízszintes, akkor az osztály elején és végén ugyanannyi az addigi összeg, tehát a gyakoriság 0. Igaz.', igaz('D: vízszintes szakasz ⟶ nincs adat')),
      S('Figyeld meg az indoklást! Hamis állításhoz elég egyetlen ellenpélda, igazhoz viszont általános érv kell.', jegyzet('hamis: egy ellenpélda elég;      igaz: általános indoklás kell')),
    ] },
    { kicker: 'Házi kihívás', title: 'Házi kihívás 🏠', steps: [
      S('A házi kihívás! Egy hisztogram három oszlopa: 0 és 10 között 12 adat, 10 és x között 30 adat, x és 50 között 18 adat. A középső oszlop magassága 1,5. a) Mennyi x? b) Mekkora a másik két oszlop magassága? c) Becsüld meg a mediánt!',
        telj({ t: 'feladat', n: 0, szint: 3, html: 'Egy hisztogram osztályai: [0; 10[: 12 adat,  [10; x[: 30 adat,  [x; 50[: 18 adat. A középső oszlop magassága 1,5.\na)  Mennyi x értéke?\nb)  Mekkora a másik két oszlop magassága?\nc)  Becsüld meg a mediánt!' })),
      S('Az eredményt itt látod, hogy ellenőrizni tudd magad. A megoldást írd le lépésről lépésre!', telj(jegyzet('Eredmény: a) x = 30     b) 1,2 és 0,9     c) 10 + (18 : 30) · 20 = 22'))),
    ] },
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Hisztogramnál nézd meg a tengely feliratát és az osztályok szélességét!', sor('blue', '1', 'hisztogram: terület = szélesség · magasság')),
      S('A hiányzó oszlop a teljes területből jön ki.', sor('purple', '2', 'relatív gyakoriság: a teljes terület 1')),
      S('A kumulált görbéből egy osztály gyakorisága kivonással számolható.', sor('green', '3', 'kumulált görbe: osztály = két érték különbsége')),
      S('Százalékokat pedig ne átlagolj, ha a csoportok nem egyforma nagyok!', sor('amber', '4', 'különböző csoportok ⟶ súlyozott átlag')),
      S('Szép munka volt! A következő témában jön a medián, a kvartilisek és a szórás. Szia!', eredmeny('Mindig kérdezd meg: mi a 100%? 💪')),
    ] },
  ],
};
