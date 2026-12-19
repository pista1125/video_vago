// Érettségi · 1. Halmazok és logika · 1.2 Számhalmazok, intervallumok · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/01-halmazok-logika/02-szamhalmazok-intervallumok (theory.tsx)
// Külön feladatmegoldó videó nincs hozzá. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
const { sor, kiemelt, jegyzet, eredmeny, valasz, SZUNET } = require('../../../../engine/elemek');

// három sáv: A felül, B középen, az eredmény alul
const VONAL = (id, from, to, big) => ({ t: 'szamegyenes', id, from, to, h: 390, axisY: 300, padL: 230, koz: 80, big });
// a végig használt példa: A = [−3; 4[, B = ]1; 6]
const A = { a: -3, b: 4, za: true, zb: false, tone: 'blue', szint: 3, nev: 'A' };
const B = { a: 1, b: 6, za: false, zb: true, tone: 'green', szint: 2, nev: 'B' };

module.exports = {
  id: 'erettsegi_1_2_szamhalmazok',
  course: 'Érettségi · 1. Halmazok és logika',
  lesson: 'Számhalmazok, intervallumok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a számhalmazokról és az intervallumokról lesz szó.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Melyik a legnagyobb szám, amelyik kisebb 5-nél? A 4,9? Annál a 4,99 nagyobb. És a 4,999? Melyik a legnagyobb?',
      show: [{ t: 'iras', text: '4,9   4,99   4,999 …', at: 0.4 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Gondolkozz rajta, a videó közben megkapod a választ!',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: a számhalmazokról, aztán arról, hogyan jelöljük az intervallumokat, hogyan végzünk velük műveleteket, és végül arról, hány részhalmaza van egy halmaznak.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Számhalmazok', szo: 'számhalmazokról' },
        { html: 'Intervallumok', szo: 'intervallumokat' },
        { html: 'Műveletek intervallumokkal', szo: 'műveleteket' },
        { html: 'Részhalmazok száma', szo: 'részhalmaza' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 1. Halmazok és logika · 1.2', title: 'Számhalmazok, intervallumok', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Mire kell ez az érettségin?', steps: [
      { say: 'Őszinte leszek: az intervallum ritkán önálló feladat. Mégis rengeteg helyen szükséged lesz rá!',
        show: kiemelt('blue', 'Eszköz más feladatokhoz', 'Ritkán önálló feladat, mégis sok helyen kell.') },
      { say: 'Az egyenlőtlenségek megoldását intervallummal írjuk fel.', show: sor('purple', '1', 'egyenlőtlenségek megoldása') },
      { say: 'A függvényeknél az értelmezési tartomány és az értékkészlet is sokszor intervallum.', show: sor('indigo', '2', 'függvények: értelmezési tartomány, értékkészlet') },
      { say: 'A feladatok szövegében is ott van: például oldd meg az egyenletet a valós számok halmazán!', show: sor('green', '3', '„…a valós számok halmazán”') },
      { say: 'Ha ezt most megérted, ott már nem fog pontot elvinni egy rossz irányú zárójel.', show: jegyzet('Egy rossz irányú zárójel is pontba kerülhet!') },
    ] },
    // 3
    { kicker: 'Számhalmazok', title: 'Négy számhalmaz egymásban', steps: [
      { say: 'Kezdjük a számhalmazokkal! Négy halmaz van, és mindegyik benne van a következőben, mint a matrjoska babák.',
        show: { t: 'venn', id: 'sz', h: 500, pool: false, u: { label: 'ℝ', x: 10, y: 10, w: 1660, h: 480, lx: 1590, ly: 75 },
          sets: [{ name: 'Q', label: 'ℚ', cx: 740, cy: 250, rx: 660, ry: 222, tone: 'purple', lx: 1230, ly: 165 },
            { name: 'Z', label: 'ℤ', cx: 590, cy: 255, rx: 440, ry: 168, tone: 'green', lx: 890, ly: 190 },
            { name: 'N', label: 'ℕ', cx: 440, cy: 260, rx: 230, ry: 112, tone: 'blue', lx: 440, ly: 195 }],
          items: [{ v: '0', x: 330, y: 280, size: 62 }, { v: '1', x: 440, y: 305, size: 62 }, { v: '25', x: 550, y: 280, size: 62 },
            { v: '−3', x: 800, y: 320, size: 62 }, { v: '0,5', x: 1130, y: 310, size: 62 }, { v: '−⅔', x: 1270, y: 260, size: 62 },
            { v: '√2', x: 1520, y: 250, size: 62 }, { v: 'π', x: 1480, y: 390, size: 62 }] } },
      { say: 'A természetes számok: 0, 1, 2, 3 és így tovább. A 0 is ide tartozik, de vigyázz: a 0 nem pozitív!',
        show: { t: 'do', id: 'sz', put: [0, 1, 2], hl: ['N'] } },
      { say: 'Az egész számoknál megjelennek a negatív egészek is, például a mínusz 3.', show: { t: 'do', id: 'sz', put: [3], hl: ['Z'] } },
      { say: 'A racionális számok felírhatók két egész szám hányadosaként. Ilyen a 0,5 vagy a mínusz kétharmad.', show: { t: 'do', id: 'sz', put: [4, 5], hl: ['Q'] } },
      { say: 'A valós számok között már ott vannak azok is, amelyek nem írhatók fel így: például a gyök 2 és a pí. Ezek az irracionális számok.',
        show: [{ t: 'do', id: 'sz', put: [6, 7] }, eredmeny('ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ')] },
    ] },
    // 4
    { kicker: 'Számhalmazok', title: 'Racionális vagy irracionális?', steps: [
      { say: 'Honnan látszik, hogy egy szám racionális-e? A tizedestört alakjából.', show: kiemelt('blue', 'A tizedestört dönt', 'véges vagy szakaszos ⟶ racionális      végtelen és nem szakaszos ⟶ irracionális') },
      { say: 'A 0,75 véges tizedestört, vagyis háromnegyed. Ez racionális.', show: sor('green', 'ℚ', '0,75 = 3/4', 'Racionális') },
      { say: 'A 0,3333 és így tovább végtelen, de szakaszos. Ez egyharmad, tehát racionális.', show: sor('green', 'ℚ', '0,<span class="szak">3</span> = 1/3', 'Racionális') },
      { say: 'A gyök 2 tizedesjegyei sosem kezdenek ismétlődni. Ez irracionális.', show: sor('purple', 'ℚ*', '√2 = 1,41421356…', 'Irracionális') },
      { say: 'A pí ugyanilyen, irracionális. A 3,14 csak egy kerekített érték!', show: sor('purple', 'ℚ*', 'π = 3,14159265…      π ≠ 3,14', 'Irracionális') },
    ] },
    // 5
    { kicker: 'Számhalmazok', title: 'Előbb számold ki, aztán dönts!', steps: [
      { say: 'Csapda következik! A gyökjel még nem jelenti azt, hogy a szám irracionális. Mindig egyszerűsíts előbb!',
        show: kiemelt('amber', 'Csapda', 'A gyökjel nem jelent automatikusan irracionális számot.') },
      { say: 'Gyök 9 az egyszerűen 3. Ez racionális, sőt természetes szám.', show: sor('green', '1', '√9 = 3', 'Racionális') },
      { say: 'Gyök 2-ször gyök 8 az gyök 16, vagyis 4. Két irracionális szám szorzata, és mégis racionális!',
        show: { ...sor('green', '2', '√2 · √8 = √16 = 4', 'Racionális'), badgeAt: 0.85 } },
      { say: 'A gyök 12 viszont nem egyszerűsödik egésszé, mert a 12 nem négyzetszám. Kettő gyök 3 marad belőle, ez irracionális.',
        show: sor('purple', '3', '√12 = 2√3', 'Irracionális') },
      { say: 'Egész számnál a szabály egyszerű: ha négyzetszám, a gyöke egész. Ha nem, akkor irracionális.',
        show: jegyzet('Természetes szám gyöke: négyzetszámnál egész, különben irracionális.') },
    ] },
    // 6
    { kicker: 'Intervallumok', title: 'Mi az intervallum?', steps: [
      { say: 'Az intervallum a számegyenes egy összefüggő darabja. Benne van az összes valós szám a két végpont között, nem csak az egészek!',
        show: { ...VONAL('i', -1, 9, [2, 7]), h: 390 } },
      { say: 'Zárt intervallum: mindkét végpont beletartozik. A zárójel befelé néz, a karika teli.',
        show: [{ t: 'do', id: 'i', szakasz: [{ a: 2, b: 7, za: true, zb: true, tone: 'blue', szint: 3, nev: '[2; 7]' }] }, sor('blue', '●', 'zárt:   [2; 7]      2 ≤ x ≤ 7')] },
      { say: 'Nyílt intervallum: egyik végpont sem tartozik bele. A zárójel kifelé fordul, a karika üres.',
        show: [{ t: 'do', id: 'i', szakasz: [{ a: 2, b: 7, za: false, zb: false, tone: 'red', szint: 2, nev: ']2; 7[' }] }, sor('red', '○', 'nyílt:   ]2; 7[      2 &lt; x &lt; 7')] },
      { say: 'Lehet vegyes is: balról zárt, jobbról nyílt. Itt a 2 beletartozik, a 7 nem.',
        show: [{ t: 'do', id: 'i', szakasz: [{ a: 2, b: 7, za: true, zb: false, tone: 'purple', szint: 1, nev: '[2; 7[' }] }, sor('purple', '◐', 'félig nyílt:   [2; 7[      2 ≤ x &lt; 7')] },
      { say: 'Van, ahol a nyílt végpontot kerek zárójellel írják. Ugyanazt jelenti, de mi végig a szögletest használjuk, hogy ne keverd a koordinátákkal.',
        show: jegyzet('Más jelölés: ]2; 7[ = (2; 7)') },
    ] },
    // 7
    { kicker: 'Intervallumok', title: 'A fejtörő és a végtelen', steps: [
      { say: 'És itt a videó eleji kérdés! Melyik a legnagyobb szám, amelyik kisebb 5-nél?',
        show: [{ t: 'szamegyenes', id: 'v', from: 0, to: 8, h: 240, big: [5] },
          { t: 'do', id: 'v', szakasz: [{ a: null, b: 5, zb: false, tone: 'blue', szint: 1 }], delay: 2 }] },
      { say: 'Nincs ilyen! Bármelyiket mondod, közte és az 5 között mindig van még egy szám. Ha 4,999-et mondasz, én azt mondom: 4,9999.',
        show: valasz('<b>Nincs legnagyobb!</b>   4,9 &lt; 4,99 &lt; 4,999 &lt; 4,9999 &lt; … &lt; 5') },
      { say: 'Ezért kell a nyílt végpont: az 5-öt írjuk a végére, de kifelé fordított zárójellel jelezzük, hogy az 5 már nem tartozik bele.',
        show: sor('blue', '1', 'x &lt; 5      ⟶      ]−∞; 5[') },
      { say: 'Bal oldalon a mínusz végtelen áll. A végtelen nem szám, sosem érjük el, ezért nála a zárójel mindig nyílt.',
        show: sor('purple', '2', 'x ≥ 3      ⟶      [3; ∞[') },
      { say: 'Tehát: a végtelen felől mindig nyílt!', show: jegyzet('A ∞ felől a zárójel <b>mindig nyílt</b>.') },
    ] },
    // 8
    { kicker: 'Műveletek', title: 'Metszet', steps: [
      { say: 'Most végezzünk műveleteket! A módszer mindig ugyanaz: rajzold a két intervallumot egymás fölé.',
        show: [sor('blue', '📋', 'A = [−3; 4[      B = ]1; 6]'), VONAL('m', -5, 8, [-3, 1, 4, 6])] },
      { say: 'Felül az A: mínusz 3-tól 4-ig, a mínusz 3 beletartozik, a 4 nem.', show: { t: 'do', id: 'm', szakasz: [A] } },
      { say: 'Alatta a B: 1-től 6-ig, az 1 nem tartozik bele, a 6 igen.', show: { t: 'do', id: 'm', szakasz: [B] } },
      { say: 'A metszet ott van, ahol mindkét sáv megvan: 1 és 4 között. Húzzunk segédvonalakat!',
        show: { t: 'do', id: 'm', seged: [1, 4], szakasz: [{ a: 1, b: 4, za: false, zb: false, tone: 'purple', szint: 1, nev: 'A ∩ B' }] } },
      { say: 'A végpontokat külön nézd meg! Az 1 nincs benne B-ben, a 4 nincs benne A-ban. Tehát egyik sincs a metszetben, mindkét vége nyílt.',
        show: valasz('A ∩ B = <b>]1; 4[</b>') },
    ] },
    // 9
    { kicker: 'Műveletek', title: 'Unió', steps: [
      { say: 'Jöjjön az unió ugyanezzel a két intervallummal!',
        show: [sor('blue', '📋', 'A = [−3; 4[      B = ]1; 6]'), VONAL('u', -5, 8, [-3, 1, 4, 6]), { t: 'do', id: 'u', szakasz: [A, B], delay: 2.2 }] },
      { say: 'Az unió ott van, ahol legalább az egyik sáv megvan. Mínusz 3-tól egészen 6-ig, megszakítás nélkül.',
        show: { t: 'do', id: 'u', seged: [-3, 6], szakasz: [{ a: -3, b: 6, za: true, zb: true, tone: 'purple', szint: 1, nev: 'A ∪ B' }] } },
      { say: 'A mínusz 3 benne van A-ban, a 6 benne van B-ben, ezért mindkét vége zárt.', show: valasz('A ∪ B = <b>[−3; 6]</b>') },
      { say: 'És ha a két intervallum nem ér össze? Akkor az unió két darabból áll, és így írjuk: 0-tól 1-ig, unió 3-tól 5-ig. Nem szabad összevonni!',
        show: jegyzet('Ha nem érnek össze:   [0; 1] ∪ [3; 5]   – ez így marad!') },
    ] },
    // 10
    { kicker: 'Műveletek', title: 'Különbség: itt hibáznak a legtöbben', steps: [
      { say: 'Itt hibáznak a legtöbben, úgyhogy most figyelj! Mennyi A mínusz B?',
        show: [sor('blue', '📋', 'A = [−3; 4[      B = ]1; 6]'), VONAL('k', -5, 8, [-3, 1, 4, 6]), { t: 'do', id: 'k', szakasz: [A, B], delay: 2.2 }] },
      { say: 'Az A-ból kivesszük azt, ami B-ben is benne van. Marad a mínusz 3 és 1 közötti rész. De mi van az 1-gyel?',
        show: { t: 'do', id: 'k', seged: [-3, 1] } },
      { say: 'Tedd fel a két kérdést! Az 1 benne van A-ban? Igen. Benne van B-ben? Nem, mert ott nyílt a vége. Tehát az 1 megmarad!',
        show: sor('green', '1', '1 ∈ A,   de   1 ∉ B      ⟹      1 ∈ A \\ B') },
      { say: 'Ezért az 1-nél zárt lesz a vége. Ahol B nyílt volt, ott a különbség zárt lesz.',
        show: [{ t: 'do', id: 'k', szakasz: [{ a: -3, b: 1, za: true, zb: true, tone: 'purple', szint: 1, nev: 'A \\ B' }] }, valasz('A \\ B = <b>[−3; 1]</b>')] },
    ] },
    // 11
    { kicker: 'Műveletek', title: 'Komplementer', steps: [
      { say: 'A komplementernél az alaphalmaz általában az összes valós szám. Legyen C a mínusz 1-től 3-ig tartó, balról zárt, jobbról nyílt intervallum.',
        show: [sor('blue', '📋', 'U = ℝ      C = [−1; 3['), { ...VONAL('c', -5, 7, [-1, 3]), h: 310, axisY: 220 },
          { t: 'do', id: 'c', szakasz: [{ a: -1, b: 3, za: true, zb: false, tone: 'blue', szint: 2, nev: 'C' }], delay: 2.2 }] },
      { say: 'A komplementer minden, ami kimaradt: a bal oldali sugár és a jobb oldali sugár.',
        show: { t: 'do', id: 'c', seged: [-1, 3], segedSzint: 2, szakasz: [{ a: null, b: -1, zb: false, tone: 'red', szint: 1, nev: '<span class="kom">C</span>' }, { a: 3, b: null, za: true, tone: 'red', szint: 1 }] } },
      { say: 'A mínusz 1 benne volt C-ben, tehát itt nem lesz benne. A 3 nem volt benne, tehát most benne lesz. Minden végpont átfordul!',
        show: valasz('<span class="kom">C</span> = <b>]−∞; −1[ ∪ [3; ∞[</b>') },
      { say: 'Zártból nyílt lesz, nyíltból zárt.', show: jegyzet('Komplementernél minden végpont <b>átfordul</b>: zárt ⟷ nyílt') },
    ] },
    // 12
    { kicker: 'Részhalmazok', title: 'Hány részhalmaza van egy halmaznak?', steps: [
      { say: 'Egy rövid kitérő, ami szintén elő szokott kerülni. Hány részhalmaza van az a, b, c halmaznak? Minden elemnél döntünk: kell vagy nem kell?',
        show: { t: 'fa', id: 'f', h: 500, elemek: ['a', 'b', 'c'] } },
      { say: 'Az a elemnél két lehetőség van: zöld, ha beveszem, piros, ha nem.', show: { t: 'do', id: 'f', szint: 1 } },
      { say: 'A b elemnél mindkét ágon megint kettő. Ez már 4 lehetőség.', show: { t: 'do', id: 'f', szint: 2 } },
      { say: 'A c elemnél ismét duplázunk, ez már 8. Balra az egész halmaz, jobbra az üres halmaz. Mindkettő részhalmaz!', show: { t: 'do', id: 'f', szint: 3 } },
      { say: 'Minden elem megduplázza a lehetőségeket, ezért egy n elemű halmaznak 2 az n-ediken részhalmaza van. Nem n a négyzeten! Három elemnél 2 a harmadikon, az 8, nem 9.',
        show: eredmeny('n elem ⟶ <b>2<sup>n</sup></b> részhalmaz      2<sup>3</sup> = 8   (nem 3<sup>2</sup> = 9!)') },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! A a mínusz 1-től 4-ig tartó, balról nyílt, jobbról zárt intervallum. B a 2-től 7-ig tartó, balról zárt, jobbról nyílt intervallum. Add meg a metszetüket, az uniójukat és az A mínusz B halmazt!',
        show: { t: 'feladat', n: 0, szint: 2, html: 'A = ]−1; 4]      B = [2; 7[\nAdd meg:   A ∩ B,   A ∪ B,   A \\ B' } },
      SZUNET('Állítsd meg a videót, rajzolj számegyenest, és próbáld meg egyedül!'),
      { say: 'Rajzoljuk fel! Felül az A, alatta a B.',
        show: [{ ...VONAL('g', -3, 9, [-1, 2, 4, 7]), h: 310, axisY: 220 },
          { t: 'do', id: 'g', szakasz: [{ a: -1, b: 4, za: false, zb: true, tone: 'blue', szint: 2, nev: 'A' }, { a: 2, b: 7, za: true, zb: false, tone: 'green', szint: 1, nev: 'B' }], delay: 2 }] },
      { say: 'Metszet: 2-től 4-ig. A 2 és a 4 is benne van mindkettőben, tehát zárt. Unió: mínusz 1-től 7-ig, mindkét végén nyílt.',
        show: sor('purple', '✓', 'A ∩ B = <b>[2; 4]</b>      A ∪ B = <b>]−1; 7[</b>') },
      { say: 'A mínusz B: mínusz 1-től 2-ig. A 2 benne van B-ben, tehát kiesik. Nyílt a vége!',
        show: sor('red', '✓', 'A \\ B = <b>]−1; 2[</b>      mert 2 ∈ B') },
    ] },
    // 14
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2. és 3.', steps: [
      { say: 'Két rövid kérdés még! Az első: az előbbi metszetben, a 2-től 4-ig tartó zárt intervallumban hány egész szám van? A második: egy halmaznak 32 részhalmaza van. Hány eleme van a halmaznak?',
        show: { t: 'feladat', n: 0, szint: 1, html: '1) Hány egész szám van a [2; 4] intervallumban?\n2) Egy halmaznak 32 részhalmaza van. Hány eleme van?' } },
      SZUNET(),
      { say: 'Az első: a 2, a 3 és a 4, tehát három egész szám. A két végpont is számít, mert zárt az intervallum.',
        show: sor('green', '1', '2;  3;  4      ⟶      <b>3</b> egész szám') },
      { say: 'Valós számból viszont végtelen sok van benne! Ha egész számokat kérdeznek, azokat fel kell sorolni.',
        show: jegyzet('Valós szám végtelen sok van benne, egész csak 3.') },
      { say: 'A második: 2 hányadik hatványa a 32? 2, 4, 8, 16, 32: az ötödik. Tehát 5 eleme van.',
        show: sor('green', '2', '2<sup>n</sup> = 32 = 2<sup>5</sup>      ⟶      <b>5</b> elem') },
    ] },
    // 15
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Természetes, egész, racionális, valós: mindegyik benne van a következőben. Gyökös számnál előbb egyszerűsíts!',
        show: sor('blue', '1', 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ      gyökös szám: előbb egyszerűsíts!') },
      { say: 'Zárt végpont: teli karika, beletartozik. Nyílt végpont: üres karika, nem tartozik bele. A végtelennél mindig nyílt.',
        show: sor('purple', '2', '[ ]  zárt ●      ] [  nyílt ○      ∞: mindig nyílt') },
      { say: 'Műveletnél rajzolj sávokat egymás fölé, és a végpontokat külön-külön vizsgáld meg!',
        show: sor('green', '3', 'Műveletek: sávok egymás fölé, a végpontokat <b>külön</b> nézd meg!') },
      { say: 'Egy n elemű halmaznak 2 az n-ediken részhalmaza van.', show: sor('amber', '4', 'n elem ⟶ 2<sup>n</sup> részhalmaz') },
      { say: 'A következő témában a matematikai logikával folytatjuk. Ügyes voltál, szia!', show: eredmeny('Folytatjuk a logikával! 💪') },
    ] },
  ],
};
