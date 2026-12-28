// Érettségi · 2. Kombinatorika és gráfok · 2.1 Összeszámlálás · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok, a pontozás a javítási-értékelési útmutatókból. Párja: ../emelt_tananyag (onnan került ide a 2025. máj. 9. b) és a 2020. máj. 2. b)). Hangfájlok: 02 … 21.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, fej, tabla, rekesz, ir, cs, alatt, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { piros: P, kek: K, zold: Z, sarga: S } = A.C;

// 2024. október 6. c): háromszög, körív és egy félegyenes – négy tartomány körben
const HAROMSZOG = A.tartomanyok(540, 520, [
  { k: 'A', d: 'M40 480L347 480A307 307 0 0 0 257 263Z', x: 215, y: 412 }, { k: 'B', d: 'M40 480L257 263A307 307 0 0 0 119.5 183.5Z', x: 148, y: 305 },
  { k: 'C', d: 'M257 263L300 220L159 36L119.5 183.5A307 307 0 0 1 257 263Z', x: 190, y: 160 }, { k: 'D', d: 'M257 263L300 220L500 480L347 480A307 307 0 0 0 257 263Z', x: 375, y: 405 }], 470);
const HSZ = (id) => ({ ...A.abra(id, HAROMSZOG, 'háromszög négy tartománya: A, B belül, C, D kívül (A–B–C–D–A szomszédok)'), w: 520, bal: true });

// 2025. május 7. c): nyitott doboz alulról nézve; középen az alaplap, körülötte a négy oldallap
const doboz = (x, alap, o, k) => { const y = 10, s = 200, i = 58, j = s - i, lap = (d, c) => `<path d="${d}" fill="${c === 'p' ? P : K}" stroke="${A.VON}" stroke-width="5" stroke-linejoin="round"/>`;
  const q = (a, b) => `${x + a} ${y + b}`;
  return A.resz(k, lap(`M${q(0, 0)}L${q(s, 0)}L${q(j, i)}L${q(i, i)}Z`, o[0]) + lap(`M${q(s, 0)}L${q(s, s)}L${q(j, j)}L${q(j, i)}Z`, o[1]) + lap(`M${q(s, s)}L${q(0, s)}L${q(i, j)}L${q(j, j)}Z`, o[2]) + lap(`M${q(0, s)}L${q(0, 0)}L${q(i, i)}L${q(i, j)}Z`, o[3])
    + lap(`M${q(i, i)}L${q(j, i)}L${q(j, j)}L${q(i, j)}Z`, alap), true); };
const DOBOZOK = A.svg(1620, 225, ['kkkk', 'pkkk', 'ppkk', 'pkpk', 'pppk', 'pppp'].map((o, i) => doboz(20 + i * 272, 'k', o, 'd' + i)).join(''));

// 2021. október 8. a): a nyolc kocka kiterítve
const SK = (sargak) => Object.fromEntries([...'FEJABH'].map((k) => [k, sargak.includes(k) ? S : K]));
const KOCKAK = A.svg(1640, 190, ['F', 'FA', 'FE', 'FEA', 'FEJ', 'BJHE', 'BJHA', 'BJHAE'].map((l, i) => A.resz('k' + i, A.halo(14 + i * 205, 10, 45, SK(l)) + A.tx(14 + i * 205 + 90, 172, l.length + ' sárga', 30), true)).join(''));

// 2022. október 5. a): a téglalap hat tartománya
const TEGLALAP = A.tartomanyok(575, 312, [
  { k: 'A', d: 'M5 5H227V89H5Z', x: 116, y: 48 }, { k: 'B', d: 'M227 5H437V89H227Z', x: 332, y: 48 }, { k: 'C', d: 'M437 5H569V89H437Z', x: 503, y: 48 },
  { k: 'D', d: 'M5 89H335V306H5Z', x: 170, y: 198 }, { k: 'E', d: 'M335 89H569V306H443V208H335Z', x: 505, y: 160 }, { k: 'F', d: 'M335 208H443V306H335Z', x: 389, y: 258 }], 600);
const TEGL = { ...A.abra('t', TEGLALAP, 'téglalap hat tartománnyal'), w: 650, bal: true };

module.exports = {
  id: 'erettsegi_2_1_emelt_osszeszamlalas_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 2. Kombinatorika és gráfok',
  lesson: 'Összeszámlálás – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Kilenc emelt szintű érettségi feladatot oldunk meg együtt, mindegyik összeszámlálás. Ez összesen 45 pont!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Számológép alig kell hozzá, türelem annál inkább. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: { t: 'emoji', e: '⏸️', at: 0.45 } },
    { say: 'Lesz itt részhalmaz, húszjegyű számok, háromféle színezés, pénzfizetés, sőt még kétféle rendszám is.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Részhalmazok', szo: 'részhalmaz' }, { html: 'Színezések', szo: 'színezés' },
        { html: 'Fizetés hat érmével', szo: 'pénzfizetés' }, { html: 'Rendszámok', szo: 'rendszám' }] } },
    { say: 'Papírt, ceruzát, és ha van, színes tollakat elő! Kezdjük!', show: [{ t: 'emojik', e: ['📓', '🖍️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 2.1', title: 'Összeszámlálás – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Részhalmaz, amelyből egy hiányzik', steps: [
      { say: 'H a 300-nál nem nagyobb pozitív egészek halmaza. Hány olyan 299 elemű részhalmaza van, amelyben az elemek összege páros?',
        show: feladat(1, 1, '2026. május · 3. c)', 3, 'Legyen H a 300-nál nem nagyobb pozitív egész számok halmaza. Hány olyan <b>299 elemű részhalmaza</b> van a H halmaznak, amelyben az elemek <b>összege páros</b>?') },
      SZUNET(),
      { say: '299 elemet kiválasztani ugyanaz, mint megmondani, melyik az az egy, amelyik kimarad. Ez 300 lehetőség.', show: sor('blue', '1', '299 elemet választok  =  <b>1 elemet hagyok el</b>:   300 mód') },
      { say: 'Mennyi az összes elem összege? Páros, mert 150 páratlan szám van benne, vagyis páros sok.', show: sor('purple', '2', '1 + 2 + … + 300 páros   (150 páratlan szám van benne)') },
      { say: 'Páros összeg akkor marad, ha páros számot hagyok el. Ilyen 150 van.', show: valasz('páros számot hagyok el:   <b>150</b> részhalmaz') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Négy tartomány három színnel', steps: [
      { say: 'Az ábra négy tartományát piros, kék és zöld színnel színezzük. A szomszédosak nem lehetnek egyformák, és nem kell mindhárom színt használni. Hányféle színezés van? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [HSZ('h'), feladat(2, 2, '2024. október · 6. c)', 4, 'Az ábrán látható négy tartományt piros, kék és zöld színnel színezzük ki. Hányféleképpen tehetjük meg, ha <b>szomszédos tartományok nem lehetnek azonos színűek</b>? (Nem szükséges mindhárom színt felhasználni.)'), SZUNET().show] },
      { say: 'Megbetűztem őket. Nézd, körben szomszédosak: A, B, C, D, és megint A. A és B kiszínezése 3-szor 2, vagyis 6-féle.', show: [cs('h', { szin: [['A', P], ['B', K]] }), sor('blue', '1', 'A és B:   3 · 2 = 6')] },
      { say: 'Ha C ugyanolyan, mint A, akkor D-re 2 szín marad. Ha C a harmadik szín, akkor D-re csak 1.', show: [cs('h', { szin: [['C', P], ['D', Z]] }), sor('purple', '2', 'C = A:  D 2-féle;      C ≠ A:  D 1-féle')] },
      { say: 'Ez 6-szor 3, vagyis 18.', show: { ...valasz('6 · (2 + 1) = <b>18</b> színezés'), teljes: true } },
    ] },
    // 4
    { kicker: '3. feladat', title: 'Van benne 7-es, vagy nincs?', steps: [
      { say: 'H a húszjegyű pozitív egészek halmaza, A pedig azoké, amelyekben van 7-es számjegy. Melyik a nagyobb: A elemszáma, vagy a komplementeréé?',
        show: feladat(3, 2, '2025. május · 9. b)', 5, 'Legyen a H alaphalmaz a húszjegyű pozitív egész számok halmaza, az A halmaz pedig a 7-es számjegyet tartalmazó húszjegyű pozitív egész számok halmaza. Melyik a nagyobb: |A| vagy |<span class="kom">A</span>|?') },
      SZUNET('Melyiket könnyebb megszámolni? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
      { say: 'A 7-es nélkülieket könnyű megszámolni: az első jegy 8-féle, mert nem lehet sem 0, sem 7. A többi tizenkilenc jegy 9-féle.', show: sor('blue', '1', 'nincs 7-es:   |<span class="kom">A</span>| = 8 · 9<sup>19</sup> ≈ 1,08 · 10<sup>19</sup>') },
      { say: 'Az összes húszjegyű szám 9-szer 10 a tizenkilencediken. A különbség nagyjából 7,92-szer 10 a tizenkilencediken.', show: sor('green', '2', 'van 7-es:   |A| = 9 · 10<sup>19</sup> − 8 · 9<sup>19</sup> ≈ 7,92 · 10<sup>19</sup>') },
      { say: 'Tehát a 7-est tartalmazókból van több, méghozzá több mint hétszer annyi!', show: valasz('<b>|A| a nagyobb</b>, több mint hétszer akkora') },
      { say: 'Az első jegy 1 pont, a többi jegy 1, az összes szám 1, az A elemszáma 1, és a döntés 1.', show: pontok('első jegy 1 + többi jegy 1 + |H| 1 + |A| 1 + döntés 1') },
    ] },
    // 5
    { kicker: '4. feladat', title: 'A „hatos” rendszámok', steps: [
      { say: 'A hatos rendszámokban a HAT betűket három számjegy követi, és ezek összege 6. Hány ilyen rendszám van?',
        show: feladat(4, 2, '2020. május · 2. b)', 5, 'A rendszámok három betűből és az azokat követő három számjegyből állnak. „Hatos” az a rendszám, amelyben a <b>HAT</b> betűket követő három számjegy <b>összege 6</b>. Hány különböző „hatos” rendszám készíthető?') },
      SZUNET('Előbb csak azt írd össze, melyik három számjegy jöhet szóba! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 6
    { kicker: '4. feladat', title: '4. megoldás: rendezett táblázat', steps: [
      { say: 'Előbb a számjegyhármasok sorrend nélkül, a legnagyobb jegy szerint csökkenve. Aztán mindegyikhez a sorrendek száma.', show: fej(['számjegyek', 'sorrendek'], '3fr 2fr') },
      { say: 'Három különböző jegynél 6 sorrend van: 5, 1, 0, aztán 4, 2, 0, és 3, 2, 1. Ez 18.', show: tabla(['5, 1, 0     4, 2, 0     3, 2, 1', '3 · 6 = 18'], '3fr 2fr') },
      { say: 'Ha kettő egyforma, csak 3 sorrend van: 6, 0, 0, aztán 4, 1, 1, és 3, 3, 0. Ez 9.', show: tabla(['6, 0, 0     4, 1, 1     3, 3, 0', '3 · 3 = 9'], '3fr 2fr') },
      { say: 'Ha mind egyforma, 2, 2, 2, az 1.', show: tabla(['2, 2, 2', '1'], '3fr 2fr') },
      { say: 'Összesen 28. Itt a nulla állhat elöl is, hiszen ez rendszám, nem szám!', show: valasz('18 + 9 + 1 = <b>28</b>      (rendszámnál a 0 állhat elöl is)') },
      { say: 'A hét lehetőség felírása 2 pont, a sorrendek száma 2, az összeg 1 pont.', show: pontok('a hét összeg 2 + a sorrendek 2 + az összeg 1') },
    ] },
    // 7
    { kicker: '5. feladat', title: 'Kétszínű, nyitott doboz', steps: [
      { say: 'Egy felül nyitott, négyzet alapú doboz alaplapját és négy oldallapját kívül kékre vagy pirosra festjük. Hányféle doboz készíthető, ha a forgatással egymásba vihetőket nem különböztetjük meg?',
        show: feladat(5, 2, '2025. május · 7. c)', 4, 'Felül nyitott, négyzet alapú egyenes hasáb alakú doboz alaplapját és négy oldallapját kívül kékre vagy pirosra festjük, egy-egy lapot egyszínűre. <b>Hányféle különböző színezésű doboz</b> készíthető? (Két színezés különböző, ha forgatással nem vihetők át egymásba. Nem szükséges mindkét színt felhasználni.)') },
      SZUNET('Kezdd azzal, hogy az alaplap kék. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 8
    { kicker: '5. feladat', title: '5. megoldás: rajzold le alulról!', steps: [
      { say: 'Tegyük fel, hogy az alaplap kék. Alulról nézve középen az alaplap, körülötte a négy oldallap. Hány oldallap piros? Lehet nulla. Lehet egy. Lehet kettő: egymás mellett vagy egymással szemben. Lehet három. És lehet mind a négy.',
        show: [A.abra('d', DOBOZOK, 'hat doboz alulról, kék alaplappal'), cs('d', { mutat: ['d0', 'd1', 'd2+d3', 'd4', 'd5'], leir: '0, 1, 2 (kétféle), 3, 4 piros oldallap' })] },
      { say: 'Ez 1 meg 1 meg 2 meg 1 meg 1, vagyis 6 eset.', show: sor('blue', '1', 'kék alaplap:   1 + 1 + 2 + 1 + 1 = 6') },
      { say: 'Ha az alaplap piros, ugyanígy 6.', show: sor('red', '2', 'piros alaplap:   ugyanígy 6') },
      { say: 'Összesen 12.', show: valasz('2 · 6 = <b>12</b> féle doboz') },
      { say: 'Figyeld meg: a két piros oldallap esete az, amit a legtöbben elrontanak.', show: pontok('0 vagy 4 piros 1 + 1 vagy 3 piros 1 + két piros 1 + összeg 1') },
    ] },
    // 9
    { kicker: '6. feladat', title: '210 forint hat érmével', steps: [
      { say: 'Lali zsebében 100, 50, 20, 10 és 5 forintosok vannak, mindegyikből több is. Igazold, hogy a 210 forint hat érmével pontosan háromféleképpen fizethető ki!',
        show: feladat(6, 3, '2022. május · 5. b)', 5, 'Lali vesz egy lekváros palacsintát 210 Ft-ért. Zsebében 100, 50, 20, 10 és 5 Ft-os érmék vannak, mindegyikből több is. <b>Igazolja</b>, hogy <b>6 érmével három különböző módon</b> fizethető ki 210 Ft! (Két fizetés különböző, ha legalább az egyik címletű érméből eltérő számút használunk fel.)') },
      SZUNET('A legnagyobb érmével kezdd! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 10
    { kicker: '6. feladat', title: '6. megoldás: a százas szerint', steps: [
      { say: 'Hány százas lehet? Kettő nem, mert a maradék 10 forinthoz legfeljebb két érme kell. Ez összesen csak négy érme.', show: sor('red', '✗', '2 db 100-as:   marad 10 Ft, legfeljebb 2 érme  ⟶  kevés') },
      { say: 'Egy százasnál marad 110 forint öt érmével. Ötvenes nélkül öt húszas is csak 100, tehát kell ötvenes. Kettőnél a maradék 10 forint már legfeljebb két érme, az kevés. Tehát egy ötvenes van, és 60 forint négy érméből: 20, 20, 10, 10.',
        show: sor('green', '1', '100 + 50 + 20 + 20 + 10 + 10      (egy 50-es kell, se több, se kevesebb)') },
      { say: 'Százas nélkül: négy ötvenes és 10 forint két érmével, az két ötös.', show: sor('green', '2', '50 + 50 + 50 + 50 + 5 + 5') },
      { say: 'Három ötvenessel 60 forint marad három érmére: három húszas.', show: sor('green', '3', '50 + 50 + 50 + 20 + 20 + 20') },
      { say: 'Kevesebb ötvenessel nem megy: kettő ötvenes és négy húszas is csak 180.', show: sor('red', '✗', 'legfeljebb 2 db 50-es:   legfeljebb 2 · 50 + 4 · 20 = 180 Ft  ⟶  kevés') },
      { say: 'Ezzel bebizonyítottuk: pontosan három mód van. A három felírása 3 pont, és 2 pont azért jár, hogy megmutatod, miért nincs több.', show: pontok('a három lehetőség 3 + annak igazolása, hogy <b>nincs több</b> 2') },
    ] },
    // 11
    { kicker: '7. feladat', title: 'Az új magyar rendszámok', steps: [
      { say: 'Az új rendszám 4 betű és 3 számjegy. Az első két betű vagy két magánhangzó, vagy két mássalhangzó, de nem lehet kétjegyű betű. Hány rendszám készíthető?',
        show: feladat(7, 2, '2023. május · 2. b)', 6, 'Egy rendszám <b>4 betű</b> a latin ábécéből (26 betű: 5 magánhangzó, 21 mássalhangzó), majd <b>3 számjegy</b>. Az <b>első két betű</b> vagy mindkettő magánhangzó, vagy mindkettő mássalhangzó, de nem lehet CS, GY, LY, NY, SZ, TY, ZS. A 3. és 4. betű tetszőleges. A három számjegy tetszőleges, de <b>nem lehet 000</b>. Hány ilyen rendszám készíthető?') },
      SZUNET(),
    ] },
    // 12
    { kicker: '7. feladat', title: '7. megoldás: előbb a betűpár', steps: [
      { say: 'Az első két betűvel van a baj, tehát azzal kezdünk. Két magánhangzó: 5-ször 5, az 25.', show: sor('green', '1', 'két magánhangzó:   5 · 5 = 25') },
      { say: 'Két mássalhangzó: 21-szer 21, mínusz a 7 tiltott pár. Ez 434.', show: sor('green', '2', 'két mássalhangzó:   21 · 21 − 7 = 434') },
      { say: 'Összesen 459 kezdőpár van.', show: sor('blue', '3', 'az első két betű:   25 + 434 = 459') },
      { say: 'A másik két betű 26-szor 26, a három számjegy pedig 1000 mínusz 1, vagyis 999.', show: [rekesz('r', ['1–2. betű', '3. betű', '4. betű', 'számjegyek'], { s: 120 }), ir('r', [[0, 459, '25 + 434'], [1, 26, 'bármi'], [2, 26, 'bármi'], [3, 999, 'nem 000']])] },
      { say: 'Szorozzuk össze: 309 973 716.', show: valasz('459 · 26 · 26 · 999 = <b>309 973 716</b>') },
    ] },
    // 13
    { kicker: '7. feladat', title: 'Mire jár a 6 pont?', steps: [
      { say: 'A magánhangzós eset 1 pont. A mássalhangzós, a 7 tiltott pár levonásával együtt, 2 pont. Az összegük 1.', show: sor('green', '1', '25 ⟶ 1 pont,      434 ⟶ 2 pont,      459 ⟶ 1 pont') },
      { say: 'A rendszám hátulja, a 26-szor 26-szor 999, 1 pont, és a végeredmény 1 pont.', show: sor('green', '2', '26 · 26 · 999 ⟶ 1 pont,      végeredmény ⟶ 1 pont') },
      { say: 'Figyelj: a tiltott párok mind két mássalhangzóból állnak, mert az Y itt mássalhangzónak számít. Ezért vonhattuk le mind a hetet.', show: jegyzet('21 mássalhangzó: az Y is köztük van, ezért GY, LY, NY, TY is itt esik ki') },
      { say: 'Az útmutató szerint az ellentettel is kijön: 676 összes párból 105 meg 105 vegyes és 7 tiltott esik ki.', show: sor('purple', '🔁', 'másképp:   26 · 26 − (2 · 5 · 21 + 7) = 676 − 217 = 459 ✓') },
    ] },
    // 14
    { kicker: '8. feladat', title: 'Nyolc kocka', steps: [
      { say: 'Egy fémkocka minden lapja sárga vagy kék, és mindkét szín előfordul. Igazold, hogy összesen 8-féle kocka van, ha a forgatással egymásba vihetőket nem különböztetjük meg!',
        show: feladat(8, 3, '2021. október · 8. a)', 6, 'A fémkocka mindegyik lapja sárga vagy kék színűre van festve úgy, hogy <b>mind a két szín előfordul</b>. <b>Igazolja</b>, hogy (színezés szerint) összesen <b>8-féle</b> kocka van, ha a forgatással egymásba vihető színezéseket nem tekintjük különbözőnek!') },
      SZUNET('A sárga lapok száma szerint bonts esetekre! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 15
    { kicker: '8. feladat', title: '8. megoldás: a sárga lapok száma szerint', steps: [
      { say: 'Kiterítve rajzolom a kockákat. Egy sárga lap: 1 eset, mindegy, melyik lap az.', show: [A.abra('k', KOCKAK, 'nyolc kocka hálója'), cs('k', { mutat: ['k0'], leir: '1 sárga lap' }), sor('blue', '1', '1 sárga:   1 eset')] },
      { say: 'Két sárga: szemközti vagy szomszédos, 2 eset.', show: [cs('k', { mutat: ['k1', 'k2'], leir: '2 sárga lap: szemközti, szomszédos' }), sor('blue', '2', '2 sárga:   szemközti vagy szomszédos ⟶ 2 eset')] },
      { say: 'Három sárga: ha van köztük két szemközti, a harmadik helye a forgatás miatt mindegy. Ha nincs, akkor a három lap egy csúcsban találkozik. Ez is 2 eset.', show: [cs('k', { mutat: ['k3', 'k4'], leir: '3 sárga lap: van szemközti pár, illetve közös csúcs' }), sor('blue', '3', '3 sárga:   van szemközti pár, vagy közös csúcsuk van ⟶ 2 eset')] },
      { say: 'Négy sárga az két kék: 2 eset. Öt sárga az egy kék: 1 eset.', show: [cs('k', { mutat: ['k5+k6', 'k7'], leir: '4 és 5 sárga lap' }), sor('blue', '4', '4 sárga = 2 kék:   2 eset,      5 sárga = 1 kék:   1 eset')] },
      { say: 'Összesen 8, tehát az állítás igaz.', show: valasz('1 + 2 + 2 + 2 + 1 = <b>8</b> féle kocka ✓') },
    ] },
    // 16
    { kicker: '9. feladat', title: 'Hat tartomány négy színnel', steps: [
      { say: 'A téglalap hat tartományát négy színnel színezzük, az érintkezők nem lehetnek egyformák. Hányféleképpen tehetjük meg úgy, hogy A és C színe különböző legyen? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [TEGL, feladat(9, 3, '2022. október · 5. a)', 7, 'A hat tartományt úgy kell kiszínezni, hogy <b>azonos színű tartományok ne érintkezzenek</b>. A színek: piros, kék, zöld, sárga (nem kötelező mindet felhasználni). Hányféleképpen színezhető ki a téglalap úgy, hogy az <b>A és C</b> tartományok színe <b>különböző</b> legyen?'), SZUNET().show] },
      { say: 'Hol kezdjük? A, B és D páronként szomszédosak, tehát ők hárman biztosan különböznek. 4-szer 3-szor 2, az 24.', show: { ...sor('blue', '1', 'A, B, D páronként szomszédos:   4 · 3 · 2 = 24'), teljes: true } },
      { say: 'A folytatás a következő dián jön. Legyen mondjuk A piros, B kék, D zöld.', show: cs('t', { szin: [['A', P], ['B', K], ['D', Z]] }) },
    ] },
    // 17
    { kicker: '9. feladat', title: '9. megoldás: C dönti el a többit', steps: [
      { say: 'A piros, B kék, D zöld. C nem lehet kék a B miatt, és nem lehet piros, mert A-tól különböznie kell. Tehát sárga vagy zöld.',
        show: [TEGL, cs('t', { szin: [['A', P], ['B', K], ['D', Z]] }), sor('blue', '1', 'C:   sárga vagy zöld')] },
      { say: 'Ha C sárga, akkor E-nek B, C és D is szomszédja: csak piros lehet. F-re ekkor 2 szín marad. Ez 2 lehetőség.', show: [cs('t', { szin: [['C', S], ['E', P], ['F', K]] }), sor('green', '2', 'C sárga:   E 1-féle, F 2-féle ⟶ 2')] },
      { say: 'Ha C zöld, akkor E lehet piros vagy sárga, és F mindkétszer 2-féle. Ez 4 lehetőség.', show: [cs('t', { szin: [['C', Z], ['E', S], ['F', P]] }), sor('green', '3', 'C zöld:   E 2-féle, F 2-féle ⟶ 4')] },
      { say: 'Minden A, B, D színezéshez 2 meg 4, vagyis 6 folytatás van. 24-szer 6, az 144.', show: { ...valasz('24 · (2 + 4) = <b>144</b>'), teljes: true } },
    ] },
    // 18
    { kicker: '9. feladat', title: 'Miért nem elég végigszorozni?', steps: [
      { say: 'Érdemes lerajzolni gráffal is: a tartományok a pontok, a szomszédságok az élek.',
        show: { t: 'graf', id: 'g', w: 560, h: 400, bal: true, pontok: { A: [80, 80], B: [280, 60], C: [480, 80], D: [170, 250], E: [400, 250], F: [290, 360] }, elek: ['AB', 'AD', 'BD', 'BC', 'CE', 'BE', 'DE', 'DF', 'EF'] } },
      { say: 'E-nek négy szomszédja van: B, C, D és F. Az, hogy E-re hány szín marad, attól függ, hogy C és D egyforma-e.', show: [cs('g', { pont: ['E'], el: ['BE', 'CE', 'DE'], tone: 'red' }), sor('red', '1', 'E lehetőségei:   <b>C = D?</b>')] },
      { say: 'Ezért bontottunk C színe szerint. C a zöld D-vel egyforma, vagy sárga, azaz más.', show: sor('blue', '2', 'ezért bontottunk C színe szerint') },
      { say: 'A pontozásban az A, B, D hármas 2 pont, a két eset 4, a végeredmény 1.', show: { ...pontok('A, B, D 2 + a két eset 4 + végeredmény 1'), teljes: true } },
    ] },
    // 19
    { kicker: 'Összekötés', title: 'Mi szerint bontottunk?', steps: [
      { say: 'Nézzük végig, mi volt a kulcs! A részhalmaznál megfordítottuk: melyik az az egy, ami kimarad?', show: sor('blue', '1', 'részhalmaz:   mi <b>marad ki</b>?') },
      { say: 'A színezéseknél: egyforma-e két olyan tartomány, amelyiknek közös szomszédja van?', show: sor('green', '2', 'színezés:   egyforma-e a két távolabbi szomszéd?') },
      { say: 'A doboznál és a kockánál: hány lap egyforma, és hogyan állnak?', show: sor('purple', '3', 'doboz, kocka:   <b>hány</b> lap, és <b>hogyan</b> állnak?') },
      { say: 'Az érméknél és a rendszámnál a legerősebb megkötéssel kezdtünk: a legnagyobb érmével, illetve az első két betűvel.', show: sor('amber', '4', 'érmék, rendszám:   a <b>legerősebb megkötéssel</b> kezdek') },
    ] },
    // 20
    { kicker: 'Csapdák', title: 'Tipikus hibák emelten', steps: [
      { say: 'Az első hiba: végigszoroz, pedig egy későbbi lépés függ a korábbitól.', show: sor('red', '1', 'végigszoroz, pedig a későbbi lépés <b>függ</b> a korábbitól') },
      { say: 'A második: az igazold típusú feladatnál csak felsorolja az eseteket, de nem mondja meg, miért nincs több. Ez az érmés feladatnál 2 pont volt!', show: sor('red', '2', '„Igazolja!”  ⟶  azt is írd le, miért <b>nincs több</b> eset!') },
      { say: 'A harmadik: a két egyforma lapnál elfelejti, hogy lehetnek egymás mellett és szemben is.', show: sor('red', '3', 'két egyforma lap:   szomszédos <b>és</b> szemközti') },
      { say: 'Mindhárom ellen ugyanaz segít: előbb írd le, mi szerint bontasz, és csak utána számolj!', show: jegyzet('Előbb írd le, mi szerint bontasz, utána számolj!') },
    ] },
    // 21
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, ez 45 pontnyi emelt szintű feladat volt! És itt a házi kihívás: egy konvex négyszöget az átlói négy háromszögre bontanak. Négy színünk van, a szomszédosak különböznek. Hány olyan színezés van, amelyhez pontosan 3 színt használunk?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: '2021. május · 2. b)', pont: 6, html: 'Az ABCD konvex négyszöget az átlói négy háromszögre bontják. Ezeket pirosra, kékre, sárgára vagy zöldre színezzük úgy, hogy bármely két szomszédos háromszög különböző színű legyen, de az egymással szemben fekvők azonos színűek is lehetnek. Hány olyan színezés lehetséges, amelyhez <b>pontosan 3 színt</b> használunk?' } },
      { say: 'Segítségül: négy háromszög, három szín, tehát kettő biztosan egyforma. Melyik kettő lehet az?', show: jegyzet('4 háromszög, 3 szín: melyik kettő lehet egyforma?') },
      { say: 'Ellenőrzésnek elárulom: 48.', show: sor('green', '✓', 'ellenőrzés:   48') },
      { say: 'Ügyes voltál, szia!', show: eredmeny('Megvan az emelt szintű összeszámlálás is! 💪') },
    ] },
  ],
};
