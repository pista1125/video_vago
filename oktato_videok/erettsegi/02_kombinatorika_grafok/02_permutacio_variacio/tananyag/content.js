// Érettségi · 2. Kombinatorika és gráfok · 2.2 Permutáció és variáció · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/02-kombinatorika-grafok/02-… (theory.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, rekesz, ir, cs, tort, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

// hat könyv: b0–b2 = M1–M3 (matek), b3–b5 = a többi
const KONYV = A.kartyak(['M₁', 'M₂', 'M₃', 'A', 'B', 'C'], { cls: ['kek', 'kek', 'kek', 'feher', 'feher', 'feher'], s: 110, h: 140, H: 190, m: 52 });
const KONYVBLOKK = KONYV.replace('</svg>', A.resz('csomag', `<rect x="-2" y="-2" width="414" height="164" rx="26" fill="none" stroke="${A.TON.red}" stroke-width="7" stroke-dasharray="20 14"/>`, true) + '</svg>');
const MAMA = A.kartyak(['M', 'A', 'M', 'A'], { cls: ['sarga', 'kek', 'sarga', 'kek'], idx: ['1', '1', '2', '2'], s: 120 });
const ALMAFA = A.kartyak(['A', 'L', 'M', 'A', 'F', 'A'], { s: 96 });
// döntési térkép
const TERKEP = A.fa(1660, 470, [
  { k: 'gy', x: 830, y: 40, html: 'Mindenkit sorba rendezel?' },
  { k: 'i', x: 400, y: 190, szulo: 'gy', html: 'Van köztük egyforma?', el: 'igen', tone: 'green' }, { k: 'n', x: 1260, y: 190, szulo: 'gy', html: 'Ismétlődhet?', el: 'nem', tone: 'purple' },
  { k: 'i1', x: 200, y: 390, szulo: 'i', html: 'nincs:\nn!', tone: 'green', el: 'nincs' }, { k: 'i2', x: 600, y: 390, szulo: 'i', html: 'van:\nn! / (k! · …)', tone: 'green', el: 'van' },
  { k: 'n1', x: 1050, y: 390, szulo: 'n', html: 'fogyó szorzat\n8 · 7 · 6', tone: 'purple', el: 'nem' }, { k: 'n2', x: 1460, y: 390, szulo: 'n', html: 'hatvány\n10 · 10 · 10', tone: 'purple', el: 'igen' },
].map((n) => ({ ...n, html: n.html.replace(/^(nincs|van):\n/, '') })), { m: 46 });

module.exports = {
  id: 'erettsegi_2_2_permutacio_variacio',
  course: 'Érettségi · 2. Kombinatorika és gráfok',
  lesson: 'Permutáció és variáció',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma sorrendekről lesz szó: hányféleképpen lehet sorba állítani embereket, könyveket vagy betűket.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Keverj meg jól egy 52 lapos kártyacsomagot! Szerinted volt már a világon valaha ugyanez a sorrend?',
      show: [{ t: 'emoji', e: '🃏', at: 0.2 }, { t: 'iras', text: '52 lap', at: 0.35 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Tippelj, a videó elején megkapod a választ, és meg fogsz lepődni!',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: a faktoriálisról, aztán az egymás mellett ülőkről, az egyforma elemekről, és arról, mi történik, ha csak néhányat választunk ki.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Faktoriális', szo: 'faktoriálisról' },
        { html: 'Egymás mellett', szo: 'egymás mellett' },
        { html: 'Egyforma elemek', szo: 'egyforma' },
        { html: 'Csak néhányat választunk', szo: 'néhányat' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 2. Kombinatorika és gráfok · 2.2', title: 'Permutáció és variáció', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Ez a téma 13 középszintű feladatsorból 9-ben szerepelt.', show: kiemelt('blue', 'Gyakori vendég', '13 középszintű sorból 9-ben volt ilyen feladat.') },
      { say: 'Az első részben 2-3 pontos, rövid kérdés. Itt sokszor elég a rekeszes szorzás.', show: sor('green', 'I.', 'I. rész: 2–3 pont – rekeszek és szorzás') },
      { say: 'A második részben 3-6 pontot ér, és ott már van benne valami csavar: egyforma elemek, vagy két ember, aki egymás mellett ül.', show: sor('purple', 'II.', 'II. rész: 3–6 pont – egyformák, egymás mellett ülők') },
      { say: 'A közös bennük: itt mindig számít a sorrend!', show: jegyzet('Permutáció, variáció: <b>számít a sorrend!</b>') },
    ] },
    // 3
    { kicker: 'Permutáció', title: 'Mindenkit sorba rendezünk', steps: [
      { say: 'Öt különböző könyvet teszünk a polcra. Hányféle sorrendben? Rajzoljunk öt rekeszt!', show: rekesz('k', ['1.', '2.', '3.', '4.', '5.'], { s: 130 }) },
      { say: 'Az első helyre 5 könyv közül választok, a másodikra már csak 4 marad, aztán 3, 2, és az utolsó hely már adott. Összesen 120.', show: ir('k', [[0, 5], [1, 4], [2, 3], [3, 2], [4, 1]], '= 120') },
      { say: 'Ennek a szorzatnak külön neve van: 5 faktoriális. Felkiáltójellel jelöljük.', show: eredmeny('5! = 5 · 4 · 3 · 2 · 1 = 120') },
      { say: 'Ha n különböző dolgot mind sorba rakunk, azt permutációnak hívjuk, és n faktoriális sorrend van.', show: kiemelt('blue', 'Permutáció', 'n különböző elem sorrendjeinek száma:   <b>n!</b>') },
    ] },
    // 4
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 52 lap', steps: [
      { say: 'És itt a videó eleji kérdés! Az 52 lapnak 52 faktoriális sorrendje van. Nézd, milyen gyorsan nő a faktoriális!', show: sor('blue', '📈', '3! = 6      5! = 120      10! = 3 628 800') },
      { say: 'Az 52 faktoriális egy 68 jegyű szám! Nyolcas, és utána még 67 számjegy.', show: eredmeny('52! ≈ 8 · 10<sup>67</sup>      68 számjegy!') },
      { say: 'Ha az ősrobbanás óta minden másodpercben egymilliárd új sorrendet kevernél, akkor sem jutnál a közelébe. Tehát szinte biztos, hogy a te sorrended most fordult elő először a világon!',
        show: valasz('Szinte biztosan <b>most fordult elő először</b>. 🃏') },
      { say: 'Egy megállapodás: a 0 faktoriális értéke 1. Nulla dolgot egyféleképpen lehet sorba rakni: sehogy sem nyúlsz hozzájuk.', show: jegyzet('Megállapodás:   0! = 1') },
    ] },
    // 5
    { kicker: 'Kötött hely', title: 'Valakinek fix helye van', steps: [
      { say: 'Egy érettségi feladat: Dorka és hat barátnője moziba megy. Hányféle sorrendben ülhet a hét lány, ha Dorka ül a szélső, 1-es számú széken?',
        show: feladat(0, 1, '2021. október · I. rész, 2. feladat', 2, 'Dorka és hat barátnője egymás mellé kapott jegyeket a moziba. Hányféle sorrendben ülhet a hét lány egymás mellett, ha <b>Dorka ül a szélső, 1-es számú széken</b>?') },
      SZUNET(),
      { say: 'Dorka helye kész, az 1 lehetőség. A többi hat lány a maradék hat helyen bármilyen sorrendben ülhet.', show: [rekesz('d', ['Dorka', '2.', '3.', '4.', '5.', '6.', '7.'], { s: 104, koz: 56, h: 190 }), ir('d', [[0, 1, '', 'red'], [1, 6], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1]], '= 720')] },
      { say: 'Ez 6 faktoriális, vagyis 720.', show: valasz('6! = <b>720</b>') },
    ] },
    // 6
    { kicker: 'Egymás mellett', title: 'Akik egymás mellett állnak', steps: [
      { say: 'Hat könyv van a polcon, ebből három matek. Hányféle sorrend lehet, ha a három matekkönyvnek egymás mellett kell lennie?', show: A.abra('b', KONYVBLOKK, 'hat könyv, ebből három matekkönyv (M1, M2, M3)') },
      { say: 'Kösd össze őket egy csomaggá! Innentől a csomag egyetlen nagy könyvnek számít.', show: cs('b', { mutat: ['csomag'], leir: 'szaggatott keret a három matekkönyv körül' }) },
      { say: 'Így négy dolgot kell sorba rakni: a csomagot és a három másik könyvet. Ez 4 faktoriális.', show: sor('blue', '1', 'a csomag + 3 könyv:   4! = 24') },
      { say: 'De a csomagon belül is cserélődhetnek! Három könyv 3 faktoriális, vagyis 6-féleképpen.', show: [cs('b', { mozgat: { b0: [272, 0], b2: [-272, 0] }, leir: 'a csomagon belül két könyv helyet cserél' }), sor('red', '2', 'a csomagon belül:   3! = 6')] },
      { say: 'Minden külső sorrendhez minden belső jöhet, tehát szorzunk: 144.', show: valasz('4! · 3! = 24 · 6 = <b>144</b>') },
    ] },
    // 7
    { kicker: 'Egyformák', title: 'Egyforma elemek: MAMA', steps: [
      { say: 'Hányféle betűsor rakható ki a MAMA szó betűiből? Számozzuk meg a betűket, mintha különbözők volnának!', show: A.abra('m', MAMA, 'négy betűkártya: M1, A1, M2, A2') },
      { say: 'Négy különböző kártyának 4 faktoriális, vagyis 24 sorrendje van.', show: sor('blue', '1', '4 különböző kártya:   4! = 24') },
      { say: 'De most figyelj! Megcserélem a két M betűt. Ugyanaz a szó maradt! Ugyanígy a két A-t is cserélhetem.', show: cs('m', { mozgat: { b0: [292, 0], b2: [-292, 0] }, leir: 'a két M helyet cserél, a szó nem változik' }) },
      { say: 'Minden szót négyszer számoltunk meg: 2 sorrend az M-ekre, 2 az A-kra. Tehát osztani kell 4-gyel. Marad 6.', show: sor('red', '2', `minden szó 2! · 2! = 4-szer szerepel:   ${tort('4!', '2! · 2!')} = ${tort('24', '4')} = 6`) },
      { say: 'Tényleg ennyi: MAMA, MAAM, MMAA, AMAM, AMMA, AAMM.', show: valasz('<b>6</b> betűsor:   MAMA, MAAM, MMAA, AMAM, AMMA, AAMM') },
    ] },
    // 8
    { kicker: 'Egyformák', title: 'A képlet', steps: [
      { say: 'Általában: az összes sorrendet elosztjuk az egyformák faktoriálisával. Ez az ismétléses permutáció.', show: kiemelt('blue', 'Ismétléses permutáció', `${tort('n!', 'k! · m! · …')}      ahol k, m, … az egyformák darabszáma`) },
      { say: 'Próbáljuk ki az ALMAFA szón! Hat betű, ebből három A.', show: A.abra('a', ALMAFA, 'hat betűkártya: A L M A F A') },
      { say: 'A három A a számlálóban lévő sorrendekből 6-ot egybemos.', show: cs('a', { szin: [['b0', A.C.piros], ['b3', A.C.piros], ['b5', A.C.piros]], leir: 'a három A kiszíneződik' }) },
      { say: '6 faktoriális per 3 faktoriális: 720 osztva 6-tal, az 120.', show: valasz(`${tort('6!', '3!')} = ${tort('720', '6')} = <b>120</b>`) },
    ] },
    // 9
    { kicker: 'Variáció', title: 'Csak néhányat választunk', steps: [
      { say: 'Nyolc futó versenyez. Hányféleképpen alakulhat a dobogó, az első három hely?', show: rekesz('f', ['🥇', '🥈', '🥉']) },
      { say: 'Az első helyre 8-an jöhetnek szóba, a másodikra 7, a harmadikra 6. Nem megyünk le 1-ig, mert csak három hely van! Összesen 336.', show: ir('f', [[0, 8], [1, 7], [2, 6]], '= 336') },
      { say: 'Ezt hívjuk variációnak: néhányat kiválasztunk, és a sorrendjük is számít.', show: kiemelt('purple', 'Variáció', 'n elemből k-t választunk, és <b>számít a sorrend</b>: fogyó szorzat, k tényezővel.') },
      { say: 'Annyi tényező van, ahány hely. Ezt mindig számold meg!', show: jegyzet('Annyi tényező, ahány hely!') },
    ] },
    // 10
    { kicker: 'Variáció', title: 'Ha ismétlődhet is', steps: [
      { say: 'Hányféle négyjegyű PIN-kód van? Itt ugyanaz a számjegy többször is jöhet, és a nulla is állhat elöl, mert ez nem szám, hanem kód.', show: rekesz('p', 4) },
      { say: 'Minden helyre 10 lehetőség, tehát 10 a negyediken, az 10 000.', show: ir('p', [[0, 10], [1, 10], [2, 10], [3, 10]], '= 10 000') },
      { say: 'Ha ismétlődhet, akkor a szorzat nem fogy, hanem minden tényező ugyanannyi. Ebből lesz a hatvány.', show: kiemelt('purple', 'Ismétléses variáció', 'n · n · … · n = <b>n<sup>k</sup></b>      (n: hányféle, k: hány hely)') },
      { say: 'Így működik a totó, a tesztkitöltés és a jelszó is.', show: jegyzet('PIN-kód, totó, teszt, jelszó') },
    ] },
    // 11
    { kicker: 'Variáció', title: 'Melyik az alap, melyik a kitevő?', steps: [
      { say: 'Itt hibáznak a legtöbben. Öt különböző levelet dobunk be három postaládába. Hányféleképpen? 5 a harmadikon, vagy 3 az ötödiken?', show: sor('blue', '❓', '5 levél, 3 postaláda:      5<sup>3</sup>   vagy   3<sup>5</sup> ?') },
      { say: 'Tedd fel a kérdést: ki dönt? A levél dönt, hogy melyik ládába megy! A postaláda nem választ.', show: kiemelt('purple', 'Ki dönt?', 'Aki dönt, annak jár egy rekesz. A levél dönt, tehát <b>5 rekesz</b> van.') },
      { say: 'Minden levélnek három lehetősége van, és öt levél van.', show: [rekesz('l', ['1. levél', '2. levél', '3. levél', '4. levél', '5. levél'], { s: 110, koz: 90, h: 190 }), ir('l', [[0, 3], [1, 3], [2, 3], [3, 3], [4, 3]], '= 243')] },
      { say: 'Tehát 3 az ötödiken, az 243. Az 5 a harmadikon itt rossz válasz.', show: valasz('3<sup>5</sup> = <b>243</b>      (nem 5<sup>3</sup> = 125)') },
    ] },
    // 12
    { kicker: 'Döntés', title: 'Döntési térkép', steps: [
      { say: 'Rakjuk össze egy térképre! Első kérdés: mindenkit sorba rendezel, vagy csak néhányat választasz?', show: A.abra('t', TERKEP, 'döntési térkép') },
      { say: 'Ha mindenkit, akkor nézd meg, van-e köztük egyforma. Ha nincs, n faktoriális. Ha van, osztasz az egyformák faktoriálisával.', show: cs('t', { mutat: ['i', 'i1', 'i2'], leir: 'igen ág: n!, illetve osztás az egyformák faktoriálisával' }) },
      { say: 'Ha csak néhányat, akkor a kérdés: ismétlődhet? Ha nem, fogyó szorzat. Ha igen, hatvány.', show: cs('t', { mutat: ['n', 'n1', 'n2'], leir: 'nem ág: fogyó szorzat, illetve hatvány' }) },
      { say: 'És ha elbizonytalanodsz, rajzolj rekeszeket! Azzal szinte mindig kijön.', show: jegyzet('Elakadtál? Rajzolj rekeszeket!') },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Három rövid kérdés! Hányféleképpen állhat sorba 6 tanuló? Hányféle betűsor rakható ki a KAKAS szó betűiből? Egy 12 fős csapat elnököt és titkárt választ, hányféleképpen teheti meg?',
        show: { t: 'feladat', n: 0, szint: 1, html: '1) 6 tanuló sorba áll. Hány sorrend lehetséges?\n2) Hány betűsor rakható ki a KAKAS szó betűiből?\n3) 12 főből elnököt és titkárt választunk. Hányféleképpen?' } },
      SZUNET(),
      { say: 'Első: mindenki sorba áll, 6 faktoriális, az 720.', show: sor('green', '1', '6! = <b>720</b>') },
      { say: 'Második: öt betű, két K és két A. 120 osztva 4-gyel, az 30.', show: sor('green', '2', `${tort('5!', '2! · 2!')} = ${tort('120', '4')} = <b>30</b>`) },
      { say: 'Harmadik: az elnök 12-féle, a titkár 11-féle lehet. Ez 132.', show: sor('green', '3', '12 · 11 = <b>132</b>') },
    ] },
    // 14
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Ezekre figyelj! Ha többféle egyforma van, a nevezőben szorzunk, nem összeadunk. A KAKAS-nál 2-szer 2, és nem 2 meg 2.', show: sor('red', '1', 'A nevezőben <b>szorzás</b> van:   2! · 2!,   nem   2! + 2!') },
      { say: 'A csomagnál ne felejtsd el a belső sorrendet!', show: sor('red', '2', 'Egymás mellett ülők: a <b>belső sorrend</b> is kell!') },
      { say: 'A hatványnál kérdezd meg, ki dönt! Az ő száma kerül a kitevőbe.', show: sor('red', '3', 'Hatvány: aki <b>dönt</b>, annak a száma a kitevő.') },
      { say: 'A faktoriálist pedig ne keverd a szorzással: 6 faktoriális per 3 faktoriális nem 2 faktoriális!', show: sor('red', '4', `${tort('6!', '3!')} = 6 · 5 · 4 = 120,      nem 2!`) },
    ] },
    // 15
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Mindenkit sorba rendezel: n faktoriális.', show: sor('blue', '1', 'mindenki sorban:   <b>n!</b>') },
      { say: 'Vannak egyformák: osztasz a faktoriálisukkal.', show: sor('green', '2', `egyformák:   ${tort('n!', 'k! · m!')}`) },
      { say: 'Csak néhányat választasz: fogyó szorzat. Ha ismétlődhet, hatvány.', show: sor('purple', '3', 'néhányan:   8 · 7 · 6      ismétlődhet:   n<sup>k</sup>') },
      { say: 'Egymás mellett ülők: csomag, és a csomagon belüli sorrend.', show: sor('amber', '4', 'egymás mellett:   csomag · belső sorrend') },
      { say: 'A következő videóban nyolc érettségi feladattal gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
