// Érettségi · 2. Kombinatorika és gráfok · 2.3 Kombináció · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) érettségi feladatok, a pontozás a javítási-értékelési útmutatókból. Párja: ../tananyag. Hangfájlok: 02 … 18.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, fej, tabla, cs, tort, alatt, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

// 2021. május 18.: A–E egy egyenesen, F és G egy vele párhuzamoson
const PONTOK = { A: [60, 70], B: [170, 70], C: [290, 70], D: [410, 70], E: [530, 70], F: [200, 340], G: [400, 340] };
const FEL = 'ABCDE', KOZTE = [...FEL].flatMap((x) => [x + 'F', x + 'G']);
const GR = (id, o) => ({ t: 'graf', id, w: 600, h: 410, bal: true, r: 28, pontok: PONTOK, leiras: 'öt pont egy egyenesen (A–E), alatta két pont (F, G)', ...o });
const DESSZ = A.kartyak(['T', 'T', 'É', 'É', 'É', 'É'], { cls: ['sarga', 'sarga', '#b98563', '#b98563', '#b98563', '#b98563'], idx: ['1', '2', '1', '2', '3', '4'], s: 112, h: 120 });
const PAR = A.kartyak(['1–2', '1–3', '1–4', '1–5', '2–3', '2–4', '2–5', '3–4', '3–5', '4–5'], { s: 134, h: 92, g: 22, m: 54 });

module.exports = {
  id: 'erettsegi_2_3_kombinacio_feladatmegoldas',
  course: 'Érettségi · 2. Kombinatorika és gráfok',
  lesson: 'Kombináció – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted a kombinációt, az n alatt a k jelet és a csere-próbát. Most nyolc érettségi feladaton gyakoroljuk, összesen 35 pontért!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Készítsd elő a számológépedet, és keresd meg rajta az nCr gombot! Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'iras', text: 'nCr', at: 0.3 }, { t: 'emoji', e: '⏸️', at: 0.6 }] },
    { say: 'Először egyeneseket és háromszögeket számolunk, aztán függvényeket és dolgozatokat választunk ki, jön egy focicsapat, és a végén három valószínűségi feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Egyenesek, háromszögek', szo: 'egyeneseket' }, { html: 'Kiválasztások', szo: 'dolgozatokat' },
        { html: 'Cserék a focicsapatban', szo: 'focicsapat' }, { html: 'Valószínűség', szo: 'valószínűségi' }] } },
    { say: 'Papírt, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 2. Kombinatorika és gráfok · 2.3', title: 'Kombináció – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Egyenesek hét ponton át', steps: [
      { say: 'Az A, B, C, D, E pontok egy egyenesen vannak, az F és a G egy vele párhuzamoson. Hány különböző egyenes megy át legalább két ponton?', pause: 5,
        show: [GR('g'), feladat(1, 2, '2021. május · 18. a)', 3, 'Az A, B, C, D, E pontok egy olyan egyenesre illeszkednek, amely párhuzamos az F és G pontokra illeszkedő egyenessel. Hány olyan különböző egyenes létezik, amely a pontok közül <b>legalább kettőre</b> illeszkedik?'), SZUNET().show] },
      { say: 'Egy felső és egy alsó pontot összekötve 5-ször 2, vagyis 10 egyenest kapunk.', show: [cs('g', { el: KOZTE, tone: 'blue', leir: 'a 10 ferde összekötő vonal' }), sor('blue', '1', 'egy felső + egy alsó pont:   5 · 2 = 10')] },
      { say: 'És ott van még a két vízszintes egyenes. Öt pont a felsőn, de az csak egyetlen egyenes!', show: [cs('g', { el: ['AE', 'FG'], tone: 'red', leir: 'a két vízszintes egyenes' }), sor('red', '2', 'a két vízszintes egyenes:   + 2')] },
      { say: 'Összesen 12.', show: { ...valasz('10 + 2 = <b>12</b> egyenes      (2 + 1 pont)'), teljes: true } },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Háromszögek ugyanezekből', steps: [
      { say: 'Ugyanez az ábra. Hány olyan háromszög van, amelynek a csúcsait a hét pont közül választjuk ki?', pause: 5,
        show: [GR('g'), feladat(2, 2, '2021. május · 18. b)', 5, 'Hány olyan <b>háromszög</b> van, amelynek a csúcsait az ábrán szereplő 7 pont közül választjuk ki?'), SZUNET().show] },
      { say: 'Hétből hármat választunk, a sorrend nem számít: 7 alatt a 3, az 35.', show: sor('indigo', '1', `összes ponthármas:   ${alatt(7, 3)} = 35`) },
      { say: 'De ha mind a három a felső egyenesen van, az nem háromszög! Ilyen 5 alatt a 3, vagyis 10.', show: [cs('g', { pont: ['A', 'B', 'C'], el: ['AC'], tone: 'red', leir: 'három pont egy egyenesen: A, B, C' }), sor('red', '2', `egy egyenesen:   ${alatt(5, 3)} = 10`)] },
      { say: 'A különbség 25.', show: valasz('35 − 10 = <b>25</b> háromszög') },
      { say: 'Esetekre bontva is kijön: két felső és egy alsó pont 10-szer 2, egy felső és két alsó pont 5. Összesen 25.', show: { ...jegyzet('Másképp: 10 · 2 + 5 · 1 = 25 ✓'), teljes: true } },
    ] },
    // 4
    { kicker: '3. feladat', title: 'Legalább két függvény', steps: [
      { say: 'Péter négy függvény közül legalább kettőt meg akar csinálni. Hányféleképpen választhatja ki őket?', show: feladat(3, 2, '2024. május · II. rész, 16. a)', 5, 'Péter matematikatanára négy függvény ábrázolását tűzte ki. Hányféleképpen választhat ki Péter a négy függvény közül <b>legalább kettőt</b>?') },
      SZUNET(),
      { say: 'Legalább kettő, vagyis kettő, három vagy négy. 4 alatt a 2, az 6. 4 alatt a 3, az 4. 4 alatt a 4, az 1.', show: sor('indigo', '1', `${alatt(4, 2)} + ${alatt(4, 3)} + ${alatt(4, 4)} = 6 + 4 + 1`) },
      { say: 'Összesen 11.', show: valasz('6 + 4 + 1 = <b>11</b>') },
      { say: 'A másik út: minden függvénynél eldönti, hogy megcsinálja-e vagy sem, ez 2 a negyediken, 16. Ebből le kell vonni az egy semmit és a négy egyest.', show: sor('purple', '2', 'ellenőrzés:   2<sup>4</sup> − 1 − 4 = 16 − 5 = 11 ✓') },
    ] },
    // 5
    { kicker: '4. feladat', title: 'Nyolc dolgozat', steps: [
      { say: 'Egy csoportban 2 darab 2-es, 9 darab 3-as, 6 darab 4-es és 7 darab 5-ös dolgozat született. Az elnök nyolcat választ ki úgy, hogy mindegyik jegyből pontosan kettő legyen. Hányféleképpen teheti meg?',
        show: feladat(4, 2, '2023. május · II. rész, 16. e)', 4, 'A 24 dolgozat között <b>2</b> darab 2-es, <b>9</b> darab 3-as, <b>6</b> darab 4-es és <b>7</b> darab 5-ös van. Az érettségi elnök kiválaszt nyolcat úgy, hogy 2-esből, 3-asból, 4-esből és 5-ösből is <b>pontosan kettő</b> legyen. Hányféleképpen választhat?') },
      SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Négy csoportból választasz.'),
    ] },
    // 6
    { kicker: '4. feladat', title: '4. megoldás: négy külön választás', steps: [
      { say: 'Minden jegyből külön választunk kettőt.', show: fej(['jegy', 'hány van?', 'kettőt választok'], '1fr 1fr 2fr') },
      { say: 'A 2-esből csak kettő van, azt mindenképp elviszi: 1 lehetőség.', show: tabla(['2-es', '2', `${alatt(2, 2)} = 1`], '1fr 1fr 2fr') },
      { say: 'A 3-asokból 9 alatt a 2, az 36.', show: tabla(['3-as', '9', `${alatt(9, 2)} = 36`], '1fr 1fr 2fr') },
      { say: 'A 4-esekből 6 alatt a 2, az 15. Az 5-ösökből 7 alatt a 2, az 21.', show: [tabla(['4-es', '6', `${alatt(6, 2)} = 15`], '1fr 1fr 2fr'), tabla(['5-ös', '7', `${alatt(7, 2)} = 21`], '1fr 1fr 2fr')] },
      { say: 'Ebből is kell, abból is kell: szorzunk. 11 340.', show: valasz('1 · 36 · 15 · 21 = <b>11 340</b>') },
      { say: 'Aki összeadja a négy számot, elveszíti az eredményért járó pontot. Mind a négy választás kell, tehát szorzunk.', show: jegyzet('ÉS ⟶ szorzás!   Nem 1 + 36 + 15 + 21.') },
    ] },
    // 7
    { kicker: '5. feladat', title: 'Cserék a focimeccsen', steps: [
      { say: 'Egy focicsapatban 11 kezdőjátékos van, és legfeljebb 5 játékost lehet lecserélni. Hányféleképpen választhatók ki a lecserélt játékosok?',
        show: feladat(5, 3, '2026. május · II. rész, 17. e)', 5, 'Egy csapatban <b>11 kezdőjátékos</b> van, és mérkőzés közben <b>legfeljebb 5</b> játékost lehet közülük lecserélni. (A lecserélt játékosok száma tehát 0, 1, 2, 3, 4 vagy 5 lehet.) Hányféleképpen választhatók ki a 11 kezdőjátékos közül a lecserélt játékosok?') },
      SZUNET(),
      { say: 'Hat eset van, mindegyik egy kombináció: 1, 11, 55, 165, 330 és 462.', show: sor('indigo', '1', `${alatt(11, 0)} + ${alatt(11, 1)} + … + ${alatt(11, 5)} = 1 + 11 + 55 + 165 + 330 + 462`) },
      { say: 'Az összegük 1024.', show: valasz('összesen <b>1024</b>') },
    ] },
    // 8
    { kicker: '5. feladat', title: '5. feladat elegánsan: a Pascal-sor fele', steps: [
      { say: '1024? Ez 2 a tizediken! Nem véletlen. Nézd a Pascal-háromszög 11. sorát!', show: sor('blue', '11.', '1   11   55   165   330   462  |  462   330   165   55   11   1') },
      { say: 'A sor szimmetrikus. Nekünk pontosan a bal fele kell: a 0-tól 5-ig.', show: sor('purple', '2', `szimmetria:   ${alatt(11, 5)} = ${alatt(11, 6)},   ${alatt(11, 4)} = ${alatt(11, 7)}, …`) },
      { say: 'Az egész sor összege 2 a tizenegyediken, vagyis 2048. Ennek a fele 1024.', show: valasz(`${tort('2<sup>11</sup>', '2')} = 2<sup>10</sup> = <b>1024</b>`) },
      { say: 'Mindkét út 5 pontot ér. Ha nem jut eszedbe az ügyes, számold ki egyesével!', show: pontok('0 csere 1 + 1 csere 1 + a többi 2 + összeg 1') },
    ] },
    // 9
    { kicker: '6. feladat', title: 'Egész lesz az átlag?', steps: [
      { say: 'Innentől valószínűség jön. Emlékeztető: kedvező esetek száma osztva az összes eset számával.', show: kiemelt('blue', 'Emlékeztető', `valószínűség = ${tort('kedvező esetek', 'összes eset')}`) },
      { say: 'Az 1, 2, 3, 4, 5 számokból véletlenszerűen kiválasztunk két különbözőt. Mennyi a valószínűsége, hogy az átlaguk egész szám?',
        show: feladat(6, 1, '2021. október · II. rész, 15. c)', 4, 'Az {1; 2; 3; 4; 5} halmaz elemei közül véletlenszerűen kiválasztunk <b>két különbözőt</b>. Mennyi a valószínűsége, hogy a két kiválasztott szám <b>átlaga egész szám</b> lesz?') },
      SZUNET(),
    ] },
    // 10
    { kicker: '6. feladat', title: '6. megoldás: tíz pár', steps: [
      { say: 'Az összes eset: 5 alatt a 2, vagyis 10 pár. Ezek azok.', show: [A.abra('p', PAR, 'a tíz lehetséges számpár'), sor('indigo', '1', `összes eset:   ${alatt(5, 2)} = 10`)] },
      { say: 'Az átlag akkor egész, ha az összeg páros. Ehhez két páros vagy két páratlan szám kell: 1–3, 1–5, 2–4 és 3–5. Ez négy pár.',
        show: [cs('p', { szin: [['b1', A.C.zold], ['b3', A.C.zold], ['b5', A.C.zold], ['b8', A.C.zold]], leir: 'a négy kedvező pár: 1–3, 1–5, 2–4, 3–5 zöld lesz' }), sor('green', '2', 'kedvező: az összeg páros   ⟶   4 pár')] },
      { say: '4 per 10, az 0,4.', show: valasz(`${tort('4', '10')} = <b>0,4</b>`) },
      { say: 'Egy-egy pont jár az összes esetért, a páros összeg gondolatáért, a kedvező esetekért és az eredményért.', show: pontok('összes 1 + az összeg páros 1 + kedvező 1 + eredmény 1') },
    ] },
    // 11
    { kicker: '7. feladat', title: 'Tejcsokis és étcsokis', steps: [
      { say: 'Anna 2 tejcsokis és 4 étcsokis desszertet vett. Balázs véletlenszerűen kiválaszt hármat. Mennyi a valószínűsége, hogy egy tejcsokisat és két étcsokisat választ?',
        show: feladat(7, 2, '2025. május · II. rész, 17. b)', 4, 'Anna <b>2 darab tejcsokoládé és 4 darab étcsokoládé</b> bevonatú desszertet vásárolt. A hat desszert közül Balázs véletlenszerűen kiválaszt <b>hármat</b> (visszatevés nélkül). Mennyi a valószínűsége annak, hogy <b>egy tejcsokoládés és két étcsokoládés</b> desszertet választ?') },
      SZUNET(),
    ] },
    // 12
    { kicker: '7. feladat', title: '7. megoldás: két csoportból', steps: [
      { say: 'Hat desszert, hármat választunk: 6 alatt a 3, az 20 az összes eset.', show: [A.abra('d', DESSZ, 'két tejcsokis (T) és négy étcsokis (É) desszert'), sor('indigo', '1', `összes:   ${alatt(6, 3)} = 20`)] },
      { say: 'Kedvező: a 2 tejcsokisból egy, és a 4 étcsokisból kettő. 2-szer 6, az 12.', show: sor('green', '2', `kedvező:   ${alatt(2, 1)} · ${alatt(4, 2)} = 2 · 6 = 12`) },
      { say: '12 per 20, az 0,6.', show: valasz(`${tort('12', '20')} = <b>0,6</b>`) },
      { say: 'Figyeld az alsó számokat: 1 meg 2, az 3. Pont annyi, ahányat választunk.', show: jegyzet('Ellenőrzés: fent 2 + 4 = 6, lent 1 + 2 = 3 ✓') },
      { say: 'A kedvező esetek 2 pontot érnek, az összes eset és az eredmény egyet-egyet.', show: pontok('összes 1 + kedvező 2 + eredmény 1') },
    ] },
    // 13
    { kicker: '8. feladat', title: 'Ablak melletti ülések', steps: [
      { say: 'Egy repülőn 70 ülőhely van, ebből 36 ablak melletti. A helyeket sorsolják. Mennyi a valószínűsége, hogy egy háromfős társaság tagjai közül legfeljebb egy kap ablak melletti helyet?',
        show: feladat(8, 3, '2026. május · II. rész, 18. e)', 5, 'Egy repülőjáraton <b>70 ülőhely</b> van, ezek közül <b>36 ablak melletti</b>. Az ülőhelyeket sorsolják az utasok között. Ezen a járaton fog utazni egy 3 fős baráti társaság is. Határozza meg annak a valószínűségét, hogy a 3 tag közül <b>legfeljebb az egyikük</b> kap ablak melletti ülőhelyet!') },
      { say: 'Segítségül: legfeljebb egy, az nulla vagy egy. Két eset!', show: jegyzet('legfeljebb egy = 0 vagy 1') },
      SZUNET(),
    ] },
    // 14
    { kicker: '8. feladat', title: '8. megoldás: nulla vagy egy', steps: [
      { say: 'Az összes eset: 70 helyből három, 70 alatt a 3, az 54 740.', show: sor('indigo', '1', `összes:   ${alatt(70, 3)} = 54 740`) },
      { say: 'Nem ablak melletti hely 70 mínusz 36, vagyis 34 van.', show: sor('blue', '2', 'nem ablak melletti:   70 − 36 = 34') },
      { say: 'Ha senki sem ül ablaknál: 34 alatt a 3, az 5984.', show: sor('green', '3', `0 ablak:   ${alatt(34, 3)} = 5984`) },
      { say: 'Ha pontosan egy ül ablaknál: 36-szor 34 alatt a 2, az 20 196.', show: sor('green', '4', `1 ablak:   ${alatt(36, 1)} · ${alatt(34, 2)} = 36 · 561 = 20 196`) },
      { say: 'Vagy az egyik, vagy a másik: összeadjuk, aztán osztunk. Nagyjából 0,478.', show: valasz(`${tort('5984 + 20 196', '54 740')} = ${tort('26 180', '54 740')} ≈ <b>0,478</b>`) },
    ] },
    // 15
    { kicker: '8. feladat', title: 'Mire jár az 5 pont?', steps: [
      { say: 'Nézd, milyen aprólékos a pontozás! Egy pont az összes eset.', show: sor('green', '1', 'összes eset ⟶ 1 pont') },
      { say: 'Egy-egy pont a két kedvező eset. És már azért is jár egy pont, ha észreveszed, hogy 34 hely nem ablak melletti.', show: sor('green', '2', 'a 34 nem ablak melletti ⟶ 1 pont,   a két eset ⟶ 1–1 pont') },
      { say: 'Végül egy pont a valószínűség.', show: sor('green', '3', 'a valószínűség ⟶ 1 pont') },
      { say: 'Egy figyelmeztetés az útmutatóból: ha úgy számolsz, mintha egy hely többször is kisorsolható volna, legfeljebb 3 pontot kaphatsz.', show: kiemelt('red', 'Visszatevés nélkül!', 'Egy helyen csak egy ember ülhet. Visszatevéssel számolva legfeljebb <b>3 pont</b> jár.') },
    ] },
    // 16
    { kicker: 'Összekötés', title: 'Ugyanaz a séma', steps: [
      { say: 'Vedd észre, hogy az utolsó feladatok egy kaptafára mentek! Első lépés: mennyi az összes eset? Egyetlen kombináció.', show: sor('indigo', '1', '<b>összes</b>:   egyetlen kombináció') },
      { say: 'Második: milyen csoportokra bomlik a készlet? Tejcsokis és étcsokis, ablak melletti és nem ablak melletti.', show: sor('blue', '2', '<b>csoportok</b>:   tej / ét,   ablak / nem ablak') },
      { say: 'Harmadik: csoportonként választok, és szorzok.', show: sor('green', '3', '<b>kedvező</b>:   csoportonként választok, majd szorzok') },
      { say: 'Negyedik: ha több eset van, összeadok, és a végén osztok.', show: sor('purple', '4', 'több eset ⟶ összeadás,   a végén osztás') },
    ] },
    // 17
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Mi vitte el a legtöbb pontot? Az első: valaki sorrendet számol, pedig nem kell. Csere-próba!', show: sor('red', '1', 'sorrendet számol, pedig nem kell ⟶ <b>csere-próba</b>') },
      { say: 'A második: lemarad a második csoport. Két étcsokisat is ki kell választani, nem csak az egy tejcsokisat!', show: sor('red', '2', 'lemarad a második csoport ⟶ add össze az alsó számokat') },
      { say: 'A harmadik: a legfeljebb és a legalább összekeverése. Legfeljebb egy: 0 vagy 1. Legalább egy: 1, 2, 3 és így tovább.', show: sor('red', '3', 'legfeljebb 1:   0, 1            legalább 1:   1, 2, 3, …') },
      { say: 'Írd ki magadnak a lehetséges darabszámokat, és nem fogod eltéveszteni.', show: jegyzet('Írd ki a lehetséges darabszámokat!') },
    ] },
    // 18
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, ez 35 pontnyi érettségi feladat volt! És itt a házi kihívás: egy dobozban 10 lekváros és 15 csokis linzer van. Kiveszünk 5 darabot. Mennyi a valószínűsége, hogy pontosan 2 lesz lekváros?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: '2024. október · II. rész, 16. d)', pont: 4, html: 'Egy süteményesdobozban <b>10 lekváros és 15 csokis</b> linzer van. A dobozból (visszatevés nélkül) véletlenszerűen kiveszünk <b>5</b> darab süteményt. Számítsa ki annak a valószínűségét, hogy pontosan <b>2 darab lesz lekváros</b>!' } },
      { say: 'Segítségül: ha kettő lekváros, akkor hány csokis van?', show: jegyzet('2 lekváros + … csokis = 5') },
      { say: 'Ellenőrzésnek elárulom: nagyjából 0,385 jön ki.', show: sor('green', '✓', 'ellenőrzés:   ≈ 0,385') },
      { say: 'Ezzel a kombináció is a helyén van. Ügyes voltál, szia!', show: eredmeny('Megy már a kombináció is! 💪') },
    ] },
  ],
};
