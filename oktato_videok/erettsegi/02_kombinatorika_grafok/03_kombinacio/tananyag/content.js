// Érettségi · 2. Kombinatorika és gráfok · 2.3 Kombináció · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/02-kombinatorika-grafok/03-kombinacio (theory.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, cs, tort, alatt, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const PAROK = A.kartyak(['AB', 'BA', 'AC', 'CA', 'BC', 'CB'], { cls: ['sarga', 'sarga', 'kek', 'kek', 'zold', 'zold'], s: 130, h: 110, g: 36, m: 66 });
const TIZENKET = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
const NYOLC = A.kor('ABCDEFGH', 290, 220, 230, 185, Math.PI / 8);
const OLDAL = ['AB', 'BC', 'CD', 'DE', 'EF', 'FG', 'GH', 'HA'];
const ATLO = A.teljes('ABCDEFGH').map((e) => e.replace('-', '')).filter((e) => !OLDAL.includes(e) && e !== 'AH');
const DONTES = A.fa(1660, 470, [
  { k: 'gy', x: 830, y: 40, html: 'Számít a sorrend?' },
  { k: 'n', x: 1330, y: 190, szulo: 'gy', html: 'Kombináció:  n alatt a k', el: 'nem', tone: 'green' },
  { k: 'i', x: 440, y: 190, szulo: 'gy', html: 'Ismétlődhet?', el: 'igen' },
  { k: 'i1', x: 190, y: 390, szulo: 'i', html: 'hatvány\n10 · 10 · 10', el: 'igen' }, { k: 'i2', x: 700, y: 390, szulo: 'i', html: 'fogyó szorzat vagy n!\n8 · 7 · 6', el: 'nem' },
], { m: 48 });

module.exports = {
  id: 'erettsegi_2_3_kombinacio',
  course: 'Érettségi · 2. Kombinatorika és gráfok',
  lesson: 'Kombináció',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a kombinációról lesz szó: hányféleképpen választhatsz ki valamennyit, ha a sorrend nem számít.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Tizenketten vagytok egy buliban, és mindenki mindenkivel koccint. Hányszor csendül meg a pohár?',
      show: [{ t: 'emojik', e: ['🥂', '🎉'], at: 0.15 }, { t: 'iras', text: '12 ember', at: 0.3 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Vigyázz, a 12-szer 11 csapda! A videó közben megkapod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: a csere-próbáról, az n alatt a k jelről, a Pascal-háromszögről, és arról, mit tegyél, ha legalább egyet kérnek.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A csere-próba', szo: 'csere-próbáról' },
        { html: 'n alatt a k', szo: 'alatt a k' },
        { html: 'Pascal-háromszög', szo: 'Pascal' },
        { html: 'Legalább egy', szo: 'legalább' }] } },
    { say: 'Füzetet, számológépet elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 2. Kombinatorika és gráfok · 2.3', title: 'Kombináció', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A 13 középszintű feladatsorból 11-ben szerepelt a kombináció. Ez az egyik legfontosabb eszköz!', show: kiemelt('blue', 'Nagyon gyakori', '13 középszintű feladatsorból 11-ben volt rá szükség.') },
      { say: 'Ritkábban kérdezik önmagában, például hány átlója van egy sokszögnek.', show: sor('green', '1', 'önállóan:   „Hányféleképpen választható ki…?”') },
      { say: 'Legtöbbször viszont valószínűségi feladatban bújik meg: az összes és a kedvező eseteket is kombinációval számolod.', show: sor('purple', '2', 'valószínűségben:   összes eset, kedvező eset') },
      { say: 'Tehát aki ezt érti, az a valószínűségszámítás felét is tudja.', show: jegyzet('Ez kell a valószínűséghez is!') },
    ] },
    // 3
    { kicker: 'Az alapötlet', title: 'Elnök és titkár, vagy két egyforma tag?', steps: [
      { say: 'Három diák van: A, B és C. Elnököt és titkárt választunk. Az AB és a BA itt két különböző eset, mert más lesz az elnök. Ez 3-szor 2, vagyis 6 lehetőség.',
        show: [A.abra('p', PAROK, 'hat kártya: AB, BA, AC, CA, BC, CB'), sor('blue', '1', 'elnök + titkár:   3 · 2 = 6')] },
      { say: 'Most csak két osztálytermi hetest választunk, egyforma szereppel. Így az AB és a BA ugyanaz a pár! Minden kártya összecsúszik a párjával.',
        show: cs('p', { mozgat: { b0: [83, 0], b1: [-83, 0], b2: [83, 0], b3: [-83, 0], b4: [83, 0], b5: [-83, 0] }, leir: 'a párok egymásra csúsznak: AB és BA, AC és CA, BC és CB' }) },
      { say: 'Hatból három maradt. Minden párt kétszer számoltunk, ezért kettővel osztunk.', show: sor('green', '2', 'két egyforma tag:   6 : 2 = 3') },
      { say: 'Ha kiválasztunk néhányat, és a sorrendjük nem számít, azt kombinációnak hívjuk.', show: kiemelt('purple', 'Kombináció', 'n elemből k-t kiválasztunk, és a <b>sorrend nem számít</b>.') },
    ] },
    // 4
    { kicker: 'Az alapötlet', title: 'A csere-próba', steps: [
      { say: 'Honnan tudod, hogy számít-e a sorrend? Itt a csere-próba! Cserélj fel két kiválasztottat. Más lett az eset, vagy ugyanaz maradt?', show: kiemelt('amber', 'Csere-próba', 'Cserélj fel kettőt! Ugyanaz maradt? ⟶ <b>kombináció</b>') },
      { say: 'Dobogó: ha az első és a második helyet cserélt, az más eredmény. Itt számít a sorrend.', show: sor('blue', '🏅', 'dobogó:   csere után <b>más</b>   ⟶   számít a sorrend') },
      { say: 'Lottó: mindegy, milyen sorrendben húzták ki a számokat. Nem számít a sorrend.', show: sor('green', '🎱', 'lottó:   csere után <b>ugyanaz</b>   ⟶   kombináció') },
      { say: 'Kézfogás: ha én fogok kezet veled, vagy te velem, az ugyanaz a kézfogás.', show: sor('green', '🤝', 'kézfogás:   <b>ugyanaz</b>   ⟶   kombináció') },
      { say: 'PIN-kód: az 1 2 3 4 és a 4 3 2 1 nem ugyanaz. Számít.', show: sor('blue', '🔐', 'PIN-kód:   <b>más</b>   ⟶   számít a sorrend') },
    ] },
    // 5
    { kicker: 'Jelölés', title: 'Az „n alatt a k”', steps: [
      { say: 'Tíz emberből hármat választunk ki egy csapatba. Hányféleképpen? Így jelöljük, és így olvassuk: 10 alatt a 3.', show: eredmeny(`${alatt(10, 3)}      „10 alatt a 3”`) },
      { say: 'Ha a sorrend számítana, 10-szer 9-szer 8 lenne.', show: sor('blue', '1', 'ha számítana a sorrend:   10 · 9 · 8 = 720') },
      { say: 'De három ember 3 faktoriális, vagyis 6-féle sorrendben állhat, és ez mind ugyanaz a csapat. Tehát osztunk 6-tal.', show: sor('purple', '2', `minden csapat 3! = 6-szor szerepel:   ${tort('10 · 9 · 8', '3 · 2 · 1')} = 120`) },
      { say: 'A szabály: felül k darab fogyó tényező n-től, alul k faktoriális.', show: valasz(`${alatt(10, 3)} = ${tort('10 · 9 · 8', '3 · 2 · 1')} = <b>120</b>`) },
      { say: 'És figyelj, a jelben nincs törtvonal! Ez nem 10 harmad.', show: jegyzet('Nincs benne törtvonal! Nem 10/3.') },
    ] },
    // 6
    { kicker: 'Számológép', title: 'Számológéppel', steps: [
      { say: 'Az érettségin ezt számológéppel is kiszámolhatod. Keresd az nCr gombot!', show: kiemelt('blue', 'Kiválasztás gombbal', 'Írd be:   <b>10   nCr   3   =</b>      ⟶      120') },
      { say: 'Sok gépen ez az osztás gomb fölött van, SHIFT-tel érhető el.', show: sor('indigo', '🧮', 'sokszor:   SHIFT   +   ÷   (nézd meg a sajátodon!)') },
      { say: 'Próbáljuk ki az ötös lottóval! 90 számból ötöt húznak: 90 alatt az 5. Ez majdnem 44 millió.', show: valasz(`${alatt(90, 5)} = <b>43 949 268</b>`) },
      { say: 'A dolgozatodba viszont mindig írd le magát a jelet is, ne csak az eredményt! A felírásért is jár pont.', show: jegyzet('Írd le a jelet is, ne csak a végeredményt!') },
    ] },
    // 7
    { kicker: 'Számolás', title: 'Amit fejből is tudsz', steps: [
      { say: 'Pár érték fejben is megy. N alatt a 0: semmit sem választani egyféleképpen lehet. N alatt az n: mindenkit választani szintén egyféleképpen.', show: sor('blue', '1', `${alatt('n', 0)} = 1            ${alatt('n', 'n')} = 1`) },
      { say: 'N alatt az 1: egyet választani n-féleképpen lehet.', show: sor('blue', '2', `${alatt('n', 1)} = n`) },
      { say: 'N alatt a 2: n-szer n mínusz 1, osztva kettővel.', show: sor('blue', '3', `${alatt('n', 2)} = ${tort('n(n − 1)', '2')}`) },
      { say: 'És van egy szép szimmetria! 12-ből 10-et kiválasztani ugyanannyi, mint azt a kettőt, aki kimarad.', show: kiemelt('purple', 'Szimmetria', `${alatt(12, 10)} = ${alatt(12, 2)} = ${tort('12 · 11', '2')} = 66`) },
      { say: 'Ha a k nagy, válaszd ki inkább a kimaradókat!', show: jegyzet('Nagy k-nál számold a kimaradókat!') },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: koccintás', steps: [
      { say: 'És itt a videó eleji kérdés! Tizenkét ember, mindenki mindenkivel koccint. Rajzoljuk le: minden ember egy pont.',
        show: { t: 'graf', id: 'k', w: 620, h: 460, bal: true, r: 25, pontok: A.kor(TIZENKET, 300, 230, 250, 195) } },
      { say: 'Minden koccintás egy vonal két ember között. Egy koccintáshoz tehát két embert kell kiválasztani, és nem számít, ki emeli először a poharát.',
        show: [cs('k', { el: A.teljes(TIZENKET), leir: 'mind a 66 vonal berajzolása' }), sor('blue', '1', 'koccintás = <b>2 ember kiválasztása</b> 12-ből')] },
      { say: '12 alatt a 2: 12-szer 11 osztva 2-vel, az 66. A 132 azért rossz, mert minden koccintást kétszer számol.', show: valasz(`${alatt(12, 2)} = ${tort('12 · 11', '2')} = <b>66</b>`) },
      { say: 'Ugyanez a kézfogás és a körmérkőzés is. Ha ezt a képet látod magad előtt, mindig tudni fogod.', show: jegyzet('Kézfogás, körmérkőzés, koccintás: n alatt a 2') },
    ] },
    // 9
    { kicker: 'Alkalmazás', title: 'Hány átlója van egy nyolcszögnek?', steps: [
      { say: 'Érettségi kérdés, 2 pontért: hány átlója van egy konvex nyolcszögnek? Itt a nyolcszög.',
        show: { t: 'graf', id: 'n', w: 600, h: 440, bal: true, r: 27, pontok: NYOLC, elek: OLDAL, leiras: 'nyolcszög a nyolc oldalával' } },
      { say: 'Minden pontpárt összekötök: 8 alatt a 2, az 28 szakasz.', show: [cs('n', { el: ATLO, tone: 'purple', leir: 'a 20 átló berajzolása' }), sor('purple', '1', `összes szakasz:   ${alatt(8, 2)} = 28`)] },
      { say: 'Ebből 8 az oldal, azok nem átlók.', show: sor('red', '2', 'ebből 8 oldal, az nem átló') },
      { say: '28 mínusz 8, az 20.', show: valasz('28 − 8 = <b>20</b> átló') },
      { say: 'A 2024. októberi középszintű sor hatodik feladata volt.', show: jegyzet('2024. október · I. rész, 6. feladat · 2 pont') },
    ] },
    // 10
    { kicker: 'Pascal', title: 'A Pascal-háromszög', steps: [
      { say: 'Ha az összes n alatt a k értéket egymás alá írjuk, egy gyönyörű háromszöget kapunk.', show: [{ ...A.abra('p', A.pascal(5, { dx: 104, dy: 68 }), 'Pascal-háromszög, 0–5. sor'), w: 660, bal: true }, cs('p', { mutat: [0, 1].map(A.sorK), leir: 'az első két sor' })] },
      { say: 'A szélén mindig 1 áll. Beljebb minden szám a felette lévő kettő összege.', show: [cs('p', { mutat: [2, 3, 4, 5].map(A.sorK), leir: 'a sorok egymás után megjelennek' }), sor('blue', '1', 'szélén 1,   beljebb a két felső összege')] },
      { say: 'Például a 10 a fölötte lévő 4 és 6 összege.', show: [cs('p', { szin: [['p4_1+p4_2', A.C.sarga], ['p5_2', A.C.zold]], leir: 'a 4, a 6 és alatta a 10 kiemelése' }), sor('green', '2', `4 + 6 = 10 = ${alatt(5, 2)}`)] },
      { say: 'Az ötödik sor: 5 alatt a 0, 5 alatt az 1, és így tovább. A számolást nullától kezdjük!', show: sor('purple', '3', `5. sor:   ${alatt(5, 0)}, ${alatt(5, 1)}, …, ${alatt(5, 5)}`) },
      { say: 'És egy sor összege mindig 2 hatványa. 1 meg 5 meg 10 meg 10 meg 5 meg 1, az 32, vagyis 2 az ötödiken. Ennyi részhalmaza van egy ötelemű halmaznak.',
        show: { ...valasz('az n. sor összege:   <b>2<sup>n</sup></b>      (1 + 5 + 10 + 10 + 5 + 1 = 32 = 2<sup>5</sup>)'), teljes: true } },
    ] },
    // 11
    { kicker: 'Több csoport', title: 'Két csoportból választunk', steps: [
      { say: 'Ötös lottó: hányféleképpen lehet pontosan három találatod? Megjelöltél 5 számot, és 90-ből húznak 5-öt.', show: sor('blue', '❓', 'ötös lottó:   hány húzásnál van pontosan 3 találat?') },
      { say: 'A húzott öt számból három a te ötödből jön: 5 alatt a 3, az 10.', show: sor('green', '1', `3 szám a <b>jókból</b>:   ${alatt(5, 3)} = 10`) },
      { say: 'És kettő a másik 85-ből, ezt sokan elfelejtik: 85 alatt a 2, az 3570.', show: sor('red', '2', `2 szám a <b>többiből</b>:   ${alatt(85, 2)} = 3570`) },
      { say: 'Ez is kell, az is kell: szorzunk. 35 700.', show: valasz('10 · 3570 = <b>35 700</b>') },
      { say: 'Ellenőrzés: az alsó számok összege kiadja az összes húzott számot. Három meg kettő az öt.', show: jegyzet('Ellenőrzés: 3 + 2 = 5 húzott szám, 5 + 85 = 90 szám összesen') },
    ] },
    // 12
    { kicker: 'Trükk', title: 'Legalább egy', steps: [
      { say: 'Nyolc fiúból és hat lányból háromfős csapatot választunk. Hányféleképpen, ha legalább egy lány kell bele?', show: sor('blue', '❓', '8 fiú, 6 lány,   3 fős csapat,   <b>legalább 1 lány</b>') },
      { say: 'Ismered a trükköt: összes mínusz rossz! Az összes: 14 alatt a 3, az 364.', show: sor('indigo', '1', `összes:   ${alatt(14, 3)} = 364`) },
      { say: 'A rossz az, ahol egy lány sincs, vagyis csupa fiú: 8 alatt a 3, az 56.', show: sor('red', '2', `nincs lány:   ${alatt(8, 3)} = 56`) },
      { say: 'A különbség 308.', show: valasz('364 − 56 = <b>308</b>') },
      { say: 'Van egy csábító, de rossz út: előbb egy lányt választok, aztán a maradék 13-ból kettőt. Ez 468, mert azt a csapatot, amelyben két lány van, kétszer is megszámolja.',
        show: jegyzet(`Rossz út:   6 · ${alatt(13, 2)} = 468   – a kétlányos csapat többször szerepel`) },
    ] },
    // 13
    { kicker: 'Alkalmazás', title: 'Rácsutak', steps: [
      { say: 'A zöld pontból a pirosba mész, csak jobbra vagy felfelé léphetsz. Hány út van?', show: { ...A.abra('r', A.racs(4, 3, { ut1: 'JJFJFJF', ut2: 'FJJFJJF' }, { s: 100 }), 'rács: 4 egység jobbra, 3 felfelé'), w: 560, bal: true } },
      { say: 'Itt van egy út, és itt egy másik. Minden út 7 lépés: 4 jobbra és 3 fel.', show: [cs('r', { mutat: ['ut1', 'ut2'], leir: 'két lehetséges út berajzolása' }), sor('blue', '1', 'minden út 7 lépés:   4 jobbra, 3 fel')] },
      { say: 'Elég megmondani, hogy a hét lépésből melyik három legyen a felfelé.', show: sor('purple', '2', 'a 7 lépésből 3 a „fel”') },
      { say: '7 alatt a 3, az 35.', show: valasz(`${alatt(7, 3)} = <b>35</b> út`) },
    ] },
    // 14
    { kicker: 'Döntés', title: 'A teljes döntési fa', steps: [
      { say: 'Most már együtt van minden eszköz! Az első kérdés: számít a sorrend?', show: A.abra('t', DONTES, 'döntési fa: számít a sorrend?') },
      { say: 'Ha nem, akkor kombináció, n alatt a k.', show: cs('t', { mutat: ['n'], leir: 'nem ág: kombináció' }) },
      { say: 'Ha igen, akkor jön a második kérdés: ismétlődhet? Ha igen, hatvány. Ha nem, fogyó szorzat.', show: cs('t', { mutat: ['i', 'i1', 'i2'], leir: 'igen ág: ismétlődhet? hatvány vagy fogyó szorzat' }) },
      { say: 'Két kérdés, és tudod, mit kell számolni.', show: jegyzet('Két kérdés: sorrend? ismétlés?') },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy dobozban 6 piros és 4 kék golyó van, mind különböző számmal. Hármat húzunk egyszerre. Hány olyan húzás van, amelyben legalább egy kék golyó szerepel?',
        show: { t: 'feladat', n: 0, szint: 2, html: 'Egy dobozban <b>6 piros és 4 kék</b> golyó van, mindegyiken más szám. Egyszerre <b>hármat</b> húzunk ki. Hány olyan húzás van, amelyben <b>legalább egy kék</b> golyó szerepel?' } },
      SZUNET(),
      { say: 'Nem számít a sorrend, és legalább egy kék kell. Összes mínusz rossz! Az összes: 10 alatt a 3, az 120.', show: sor('indigo', '1', `összes:   ${alatt(10, 3)} = 120`) },
      { say: 'Nincs kék, vagyis mind piros: 6 alatt a 3, az 20.', show: sor('red', '2', `csupa piros:   ${alatt(6, 3)} = 20`) },
      { say: 'A különbség 100.', show: valasz('120 − 20 = <b>100</b>') },
    ] },
    // 16
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Csere-próba: ha a csere után ugyanaz az eset, akkor kombináció.', show: sor('blue', '1', 'csere-próba:   ugyanaz maradt ⟶ <b>kombináció</b>') },
      { say: 'Az n alatt a k: fogyó szorzat osztva k faktoriálissal, vagy az nCr gomb.', show: sor('purple', '2', `${alatt('n', 'k')}:   fogyó szorzat : k!      vagy nCr`) },
      { say: 'Több csoportból külön-külön választasz, és összeszorzod.', show: sor('green', '3', 'több csoport:   külön választás, majd <b>szorzás</b>') },
      { say: 'Legalább egy: összes mínusz egy sem.', show: sor('amber', '4', 'legalább egy:   összes − egy sem') },
      { say: 'A következő videóban érettségi feladatok jönnek. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
