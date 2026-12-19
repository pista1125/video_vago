// Érettségi · 2. Kombinatorika és gráfok · 2.1 Összeszámlálás · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/02-kombinatorika-grafok/01-osszeszamlalas (emelt rész)
// Párja: ../emelt_feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, fej, tabla, rekesz, ir, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

// Kördiagram-szerű térkép négy körcikkből (A, B, C, D körben)
const TERKEP = A.tartomanyok(440, 440, [
  { k: 'A', d: 'M220 220V20A200 200 0 0 1 420 220Z', x: 305, y: 135 }, { k: 'B', d: 'M220 220H420A200 200 0 0 1 220 420Z', x: 305, y: 305 },
  { k: 'C', d: 'M220 220V420A200 200 0 0 1 20 220Z', x: 135, y: 305 }, { k: 'D', d: 'M220 220H20A200 200 0 0 1 220 20Z', x: 135, y: 135 }], 400);
// 2×2-es csempék: a négy kis négyzet sorrendje: bal felső, jobb felső, jobb alsó, bal alsó
const csempe = (x, m, k) => A.resz(k, [[0, 0], [1, 0], [1, 1], [0, 1]].map(([i, j], q) => `<rect x="${x + i * 80}" y="${10 + j * 80}" width="80" height="80" fill="${m[q] === 'k' ? A.C.kek : '#fff'}" stroke="${A.VON}" stroke-width="5"/>`).join(''), true);
const CSEMPEK = A.svg(1560, 180, ['ffff', 'kfff', 'kkff', 'kfkf', 'kkkf', 'kkkk'].map((m, i) => csempe(30 + i * 265, m, 'c' + i)).join(''));
const KOCKAK = A.svg(1000, 260, A.resz('sz', A.kocka(60, 20, 150, { F: A.C.piros, E: A.C.piros }) + A.tx(330, 130, 'szomszédos', 46, { a: 'start' }))
  + A.resz('op', A.kocka(620, 20, 150, { E: A.C.piros }) + `<path d="M930 70L842 110" stroke="${A.TON.red}" stroke-width="7" stroke-linecap="round"/>` + A.tx(930, 45, '+ hátul', 46)));

module.exports = {
  id: 'erettsegi_2_1_emelt_osszeszamlalas',
  course: 'Érettségi · Emelt szint · 2. Kombinatorika és gráfok',
  lesson: 'Összeszámlálás emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az összeszámlálás emelt szintű kiegészítője. Az előző két videóra építünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Gondolj a húszjegyű számokra. Melyikből van több: amelyikben van 7-es, vagy amelyikben nincs?',
      show: [{ t: 'iras', text: '20 jegyű számok', at: 0.2 }, { t: 'iras', text: 'van 7-es?   nincs 7-es?', at: 0.55 }] },
    { say: 'Tippelj most, a videó közben kiderül, jó volt-e! Ez egyébként érettségi feladat volt.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: az ügyes esetbontásról, a tiltott helyekről, a térképszínezésről, és arról, mikor ugyanaz valami forgatás után.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Ügyes esetbontás', szo: 'esetbontásról' }, { html: 'Tiltott helyek', szo: 'tiltott' },
        { html: 'Térképszínezés', szo: 'térképszínezésről' }, { html: 'Forgatás után ugyanaz', szo: 'forgatás' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 2.1', title: 'Összeszámlálás emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Miben több az emelt szint?', steps: [
      { say: 'Miben más ez, mint a középszint? A szabályok ugyanazok: és, akkor szorzás, vagy, akkor összeadás.', show: kiemelt('purple', 'Az alap ugyanaz', 'ÉS ⟶ szorzás,   VAGY ⟶ összeadás,   ELLENTÉT ⟶ kivonás') },
      { say: 'De itt a feltételek hatnak egymásra. Az egyik döntés megváltoztatja, hány lehetőség marad a másikra.', show: sor('blue', '1', 'a feltételek <b>egymásra hatnak</b>  ⟶  esetekre kell bontani') },
      { say: 'Neked kell kitalálnod, mi szerint bontasz. Ezen múlik, hogy három sor lesz a megoldás, vagy egy oldal.', show: sor('green', '2', 'jól választott esetek  ⟶  rövid megoldás') },
      { say: 'És indokolni is kell: miért nincs több eset, és miért nem számoltál semmit kétszer.', show: sor('amber', '3', 'indoklás:   nincs több eset, és egyik sem szerepel kétszer') },
    ] },
    // 3
    { kicker: 'Esetbontás', title: 'Melyik hely szerint bontsak?', steps: [
      { say: 'Hány olyan háromjegyű páros szám van, amelyik 500-nál nagyobb, és a számjegyei különbözők?', show: sor('blue', '❓', 'háromjegyű, <b>páros</b>, <b>500-nál nagyobb</b>, <b>különböző</b> jegyekkel') },
      { say: 'A százas 5, 6, 7, 8 vagy 9 lehet. Az egyes 0, 2, 4, 6 vagy 8.', show: rekesz('r', ['százas', 'tízes', 'egyes'], { s: 130 }) },
      { say: 'Ha vaktában szorzol, az egyeshez 5 lehetőséget írnál. De ha a százas 6-os, akkor a 6 az egyesnél már nem használható!', show: ir('r', [[0, 5, '5, 6, 7, 8, 9'], [2, '?', '5 vagy 4?', 'red']]) },
      { say: 'Tehát az a kérdés dönt, hogy a százas páros vagy páratlan. Ez lesz a két esetünk!', show: kiemelt('amber', 'A bontás szempontja', 'Azt a helyet válaszd, amelyik <b>megváltoztatja</b> a többi lehetőségeit!') },
    ] },
    // 4
    { kicker: 'Esetbontás', title: 'A két eset kiszámolva', steps: [
      { say: 'Első eset: a százas páratlan, 5, 7 vagy 9. Ez 3 lehetőség. Az egyes bármelyik páros jegy, 5 lehetőség, a tízesre pedig 8 jegy marad. Ez 120.',
        show: [rekesz('a', ['százas', 'tízes', 'egyes'], { s: 104 }), ir('a', [[0, 3, '5, 7, 9'], [2, 5, '0, 2, 4, 6, 8'], [1, 8, '10 − 2']], '= 120')] },
      { say: 'Második eset: a százas páros, 6 vagy 8. Az egyesre 4 páros jegy marad, a tízesre megint 8. Ez 64.',
        show: [rekesz('b', ['százas', 'tízes', 'egyes'], { s: 104 }), ir('b', [[0, 2, '6, 8'], [2, 4, 'a másik 4 páros'], [1, 8, '10 − 2']], '= 64')] },
      { say: 'Vagy az egyik, vagy a másik: összeadjuk. 184.', show: valasz('120 + 64 = <b>184</b>') },
    ] },
    // 5
    { kicker: 'Esetbontás', title: 'Pontosan egy 7-es', steps: [
      { say: 'Hány háromjegyű számban van pontosan egy darab 7-es? Most a 7-es helye szerint bontunk.', show: kiemelt('blue', 'Feladat', 'Hány háromjegyű számban van <b>pontosan egy</b> 7-es?') },
      { say: 'Ha a százas helyén áll, a másik kettő bármi lehet, csak 7-es nem: 9-szer 9, az 81.', show: sor('green', '1', '<b>7</b> _ _ :   9 · 9 = 81') },
      { say: 'Ha a tízes helyén, akkor a százas nem lehet sem 0, sem 7: 8-szor 9, az 72.', show: sor('green', '2', '_ <b>7</b> _ :   8 · 9 = 72') },
      { say: 'Ha az egyes helyén, ugyanúgy 72.', show: sor('green', '3', '_ _ <b>7</b> :   8 · 9 = 72') },
      { say: 'Összesen 225. Aki háromszor 81-et számol, elfelejti, hogy a szám nem kezdődhet nullával.', show: valasz('81 + 72 + 72 = <b>225</b>      (nem 3 · 81)') },
    ] },
    // 6
    { kicker: 'Érettségi feladat', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés, ahogy az érettségin szerepelt. H a húszjegyű számok halmaza, A pedig azoké, amelyekben van 7-es. A nagyobb, vagy a komplementere?',
        show: feladat(1, 2, '2025. május · 9. b)', 5, 'Legyen a H alaphalmaz a húszjegyű pozitív egész számok halmaza, az A halmaz pedig a 7-es számjegyet tartalmazó húszjegyű pozitív egész számok halmaza. Melyik a nagyobb: |A| vagy |<span class="kom">A</span>|?') },
      SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Melyiket könnyebb megszámolni?'),
      { say: 'A 7-es nélkülieket könnyű: az első jegy 8-féle, a többi tizenkilenc jegy 9-féle.', show: sor('blue', '1', 'nincs 7-es:   |<span class="kom">A</span>| = 8 · 9<sup>19</sup> ≈ 1,08 · 10<sup>19</sup>') },
      { say: 'Az összes húszjegyű szám 9-szer 10 a tizenkilencediken. A különbség nagyjából 7,92-szer 10 a tizenkilencediken.', show: sor('green', '2', 'van 7-es:   |A| = 9 · 10<sup>19</sup> − 8 · 9<sup>19</sup> ≈ 7,92 · 10<sup>19</sup>') },
      { say: 'Tehát a 7-est tartalmazókból van több, méghozzá több mint hétszer annyi! Jól tippeltél?', show: valasz('<b>|A| a nagyobb</b>, több mint hétszer akkora') },
    ] },
    // 7
    { kicker: 'Tiltott helyek', title: 'Szita tiltott helyekkel', steps: [
      { say: 'Négy könyvet teszünk a polcra, 1-től 4-ig számozva. Az 1-es nem állhat az első helyen, a 2-es nem állhat a másodikon. Hány sorrend jó?',
        show: A.abra('k', A.kartyak(['1', '2', '3', '4'], { cls: ['piros', 'kek', 'feher', 'feher'], s: 110, h: 140 }), 'négy könyv: 1, 2, 3, 4') },
      { say: 'Két tiltás van, és egyszerre is teljesülhetnek. Ilyenkor a legbiztosabb az összesből kivonni a rosszakat.', show: sor('indigo', '1', 'összes sorrend:   4! = 24') },
      { say: 'Hány rossz van? Ha az 1-es az első helyen áll, a többi három 6-féleképpen rendezhető. Ha a 2-es a másodikon, az is 6.', show: sor('red', '2', '1-es az elsőn:   3! = 6            2-es a másodikon:   3! = 6') },
      { say: 'De ha mindkettő a tiltott helyén áll, azt az esetet mindkétszer beleszámoltuk. Ez 2 sorrend.', show: sor('amber', '3', 'mindkettő egyszerre:   2! = 2      <b>ezt kétszer számoltuk!</b>') },
    ] },
    // 8
    { kicker: 'Tiltott helyek', title: 'A szita lépései', steps: [
      { say: 'Ez ugyanaz a logikai szita, amit a halmazoknál tanultál. A két kör a két rossz tulajdonság.', show: kiemelt('purple', 'Logikai szita', 'rossz = első tiltás + második tiltás − mindkettő') },
      { say: 'A rosszak száma 6 meg 6 mínusz 2, az 10.', show: sor('red', '1', 'rossz:   6 + 6 − 2 = 10') },
      { say: 'A jó sorrendek száma 24 mínusz 10, vagyis 14.', show: valasz('24 − 10 = <b>14</b> jó sorrend') },
      { say: 'Aki csak 12-t von ki, az a két közös esetet kétszer dobja ki.', show: jegyzet('24 − 12 hibás: a közös eseteket kétszer vonná le') },
    ] },
    // 9
    { kicker: 'Színezés', title: 'Térképszínezés', steps: [
      { say: 'Négy tartomány van körben. Négy színünk van, és a szomszédos tartományok nem lehetnek egyformák. Hányféle színezés van?',
        show: { ...A.abra('t', TERKEP, 'négy körcikk: A, B, C, D körben'), w: 460, bal: true } },
      { say: 'Kezdjük A-val: 4 szín. B-re 3 marad, mert A szomszédja. C szomszédja B, tehát az is 3.', show: [cs('t', { szin: [['A', A.C.piros], ['B', A.C.kek]] }), sor('blue', '1', 'A: 4,   B: 3,   C: 3')] },
      { say: 'És D? Neki A is és C is szomszédja. Ha A és C különböző színű, D-re 2 szín marad. De ha egyformák, akkor 3!', show: [cs('t', { szin: [['C', A.C.sarga]] }), sor('red', '2', 'D: ?   attól függ, hogy <b>A és C egyforma-e</b>')] },
      { say: 'Tehát nem elég végigszorozni. Ha körbeérsz, esetekre kell bontani!', show: { ...kiemelt('amber', 'Figyelem', 'Ha a tartományok <b>körben</b> vannak, a végén mindig nézd meg: a két szomszéd egyforma vagy különböző?'), teljes: true } },
    ] },
    // 10
    { kicker: 'Színezés', title: 'A két eset kiszámolva', steps: [
      { say: 'Első eset: A és C egyforma. A-ra 4, B-re 3, C-re 1, D-re 3 lehetőség. Ez 36.',
        show: [{ ...A.abra('t', TERKEP, 'négy körcikk: A, B, C, D körben'), w: 460, bal: true }, cs('t', { szin: [['A', A.C.piros], ['C', A.C.piros]] }), sor('green', '1', 'A = C:   4 · 3 · 1 · 3 = 36')] },
      { say: 'Második eset: A és C különböző. A-ra 4, B-re 3, C-re 2, mert sem A, sem B színe nem jó, D-re pedig 2. Ez 48.', show: [cs('t', { szin: [['B', A.C.kek], ['C', A.C.sarga], ['D', A.C.kek]] }), sor('green', '2', 'A ≠ C:   4 · 3 · 2 · 2 = 48')] },
      { say: 'Összesen 84.', show: valasz('36 + 48 = <b>84</b>') },
      { say: 'Tanács: mindig azzal a tartománnyal kezdd, amelyiknek a legtöbb szomszédja van. Ott dől el a legtöbb minden.', show: { ...jegyzet('Azzal kezdd, amelyiknek a legtöbb szomszédja van!'), teljes: true } },
    ] },
    // 11
    { kicker: 'Forgatás', title: 'Ami forgatással ugyanaz', steps: [
      { say: 'Egy négyzet alakú csempe négy kis négyzetből áll, mindegyik fehér vagy kék. Hányféle csempe van, ha a forgatással egymásba vihetők ugyanannak számítanak?',
        show: kiemelt('blue', 'Feladat', '2 × 2-es csempe, két szín. Hányféle van, ha <b>elforgatva ugyanaz</b>?') },
      { say: 'Forgatás nélkül 2 a negyediken, vagyis 16 lenne. De ez most nem jó válasz, és a 16-ot osztani sem lehet 4-gyel, mert nem minden csempének van négy különböző elforgatottja.', show: sor('red', '✗', '16 : 4   – nem jó, a csoportok nem egyforma nagyok') },
      { say: 'Ehelyett rendezetten felsoroljuk őket, a kék négyzetek száma szerint. Nulla kék: 1 csempe. Egy kék: 1 csempe. Két kék: lehetnek egymás mellett vagy átlósan, az 2. Három kék: 1. Négy kék: 1.',
        show: [A.abra('c', CSEMPEK, 'a hatféle csempe'), cs('c', { mutat: ['c0', 'c1', 'c2+c3', 'c4', 'c5'], leir: '0, 1, 2 (kétféle), 3, 4 kék négyzet' })] },
      { say: 'Összesen 6.', show: valasz('1 + 1 + 2 + 1 + 1 = <b>6</b> féle csempe') },
    ] },
    // 12
    { kicker: 'Forgatás', title: 'És egy kockánál?', steps: [
      { say: 'Kockánál ugyanez a módszer. Válaszd ki, hány lap piros, aztán kérdezd meg: hogyan helyezkedhetnek el egymáshoz képest?', show: kiemelt('purple', 'Módszer', '1. hány lap piros?      2. hogyan állnak <b>egymáshoz képest</b>?') },
      { say: 'Két lap például csak kétféleképpen állhat: szomszédosak, vagy szemben vannak.', show: A.abra('k', KOCKAK, 'két piros lap: szomszédos, illetve szemközti') },
      { say: 'Minden más helyzet ezek elforgatottja. Nem számít, hogy felül és elöl, vagy oldalt és alul.', show: sor('blue', '2', 'két piros lap:   szomszédos vagy szemközti   ⟶   2 eset') },
      { say: 'És egy jó trükk: ahány eset van két piros lapra, ugyanannyi van két fehér lapra is. A feladatmegoldó videóban ezt használjuk.', show: jegyzet('2 piros lap ugyanannyi eset, mint 2 fehér (4 piros)') },
    ] },
    // 13
    { kicker: 'Érettségi feladat', title: 'A „hatos” rendszámok', steps: [
      { say: 'Most te jössz! A hatos rendszámokban a HAT betűket három számjegy követi, és ezek összege 6. Hány ilyen rendszám van?',
        show: feladat(2, 2, '2020. május · 2. b)', 5, 'A rendszámok három betűből és az azokat követő három számjegyből állnak. „Hatos” az a rendszám, amelyben a <b>HAT</b> betűket követő három számjegy <b>összege 6</b>. Hány különböző „hatos” rendszám készíthető?') },
      SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Előbb csak azt írd össze, melyik három számjegy jöhet szóba!'),
    ] },
    // 14
    { kicker: 'Érettségi feladat', title: 'A megoldás rendezett táblázatban', steps: [
      { say: 'Előbb a számjegyhármasok sorrend nélkül, a legnagyobb jegy szerint csökkenve. Aztán mindegyikhez a sorrendek száma.', show: fej(['számjegyek', 'sorrendek'], '3fr 2fr') },
      { say: 'Három különböző jegynél 6 sorrend van: 5, 1, 0, aztán 4, 2, 0, és 3, 2, 1. Ez 18.', show: tabla(['5, 1, 0     4, 2, 0     3, 2, 1', '3 · 6 = 18'], '3fr 2fr') },
      { say: 'Ha kettő egyforma, csak 3 sorrend van: 6, 0, 0, aztán 4, 1, 1, és 3, 3, 0. Ez 9.', show: tabla(['6, 0, 0     4, 1, 1     3, 3, 0', '3 · 3 = 9'], '3fr 2fr') },
      { say: 'Ha mind egyforma, 2, 2, 2, az 1.', show: tabla(['2, 2, 2', '1'], '3fr 2fr') },
      { say: 'Összesen 28. Itt a nulla állhat elöl is, hiszen ez rendszám, nem szám!', show: valasz('18 + 9 + 1 = <b>28</b>      (rendszámnál a 0 állhat elöl is)') },
      { say: 'A hét lehetőség felírása 2 pont, a sorrendek száma 2, az összeg 1 pont.', show: pontok('a hét összeg 2 + a sorrendek 2 + az összeg 1') },
    ] },
    // 15
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Aszerint bonts esetekre, ami a többi lehetőséget megváltoztatja.', show: sor('blue', '1', 'aszerint bonts, ami a többit <b>megváltoztatja</b>') },
      { say: 'Több tiltásnál használj szitát: ami mindkettőbe beletartozik, azt csak egyszer vond le.', show: sor('red', '2', 'több tiltás ⟶ <b>szita</b>:   6 + 6 − 2') },
      { say: 'Színezésnél, ha körbeérsz, nézd meg, egyforma-e a két szomszéd.', show: sor('green', '3', 'színezés körben ⟶ egyforma vagy különböző a két szomszéd?') },
      { say: 'Forgatásnál darabszám és elhelyezkedés szerint sorolj fel, ne ossz!', show: sor('purple', '4', 'forgatás ⟶ <b>rendezett felsorolás</b>, nem osztás') },
      { say: 'A következő videóban hét emelt szintű feladat vár. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
