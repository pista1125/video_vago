// Érettségi · 16. Valószínűség · 16.1 Klasszikus valószínűség · EMELT TANANYAG
// A valószínűség axiómái és következményeik, sorrendes és sorrend nélküli modell, összetett kombinatorikai modellek, szimmetria-érvelés, szitaformula.
// Hivatalos feladat nincs benne. Párja: ../emelt_feladatmegoldas. Feltételes valószínűség, függetlenség: 16.2; binomiális eloszlás: 16.3.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak161e.js és ../../valszin.js.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, tort, alatt, cs, SZUNET, V, telj, S, TR, SZ, M, SZIN, OSSZ, KEDV, MODELL, ELL, OTLET, MIT } = require('../../kozos16');
const X = require('../abrak161e');

const K = () => V.kockak({ mezo: 'osszeg', sor: 'kék', oszlop: 'piros' });
const F4 = X.venn2({ A: 'A', B: 'B', a: 'P(A)', b: 'P(B)' }).replace(/cx="370"/, 'cx="430"').replace(/cx="210"/, 'cx="150"').replace(/r="130"/g, 'r="118"').replace('x="430.0" y="210.0"', 'x="430.0" y="210.0"');
const F6 = V.eloszlas({ ertekek: [1, 2, 3, 4, 5, 6], p: [1, 2, 3, 4, 5, 6].map((k) => k / 21), felirat: ['x', '2x', '3x', '4x', '5x', '6x'], max: 0.4, lepes: 0.1, x: 'dobott szám' });
const U = () => V.urna({ golyok: [{ szin: 'red', db: 6, betu: 'P' }, { szin: 'blue', db: 4, betu: 'K' }] });
const F9 = V.fa({ gyoker: 'start', dx: 170, gyerek: [{ nev: 'P', p: '1/2', szin: 'red', gyerek: [{ nev: 'P', p: '1/2', szin: 'red', vege: 'PP: 1/4' }, { nev: 'K', p: '1/2', vege: 'PK: 1/4' }] }, { nev: 'K', p: '1/2', gyerek: [{ nev: 'P', p: '1/2', szin: 'red', vege: 'KP: 1/4' }, { nev: 'K', p: '1/2', vege: 'KK: 1/4' }] }] });
const F10 = V.urna({ golyok: [{ szin: 'blue', db: 5, betu: 'F' }, { szin: 'amber', db: 7, betu: 'L' }], oszlop: 6 });
const F11 = X.szekek({ n: 6, nev: { 2: 'A', 3: 'B' } });
const F12 = X.racs({ sorok: 3, oszlopok: 10, cs: 56, szoveg: (i, j) => i * 10 + j + 1 });
const F13 = K();
const F14 = X.venn2({ A: '3-mal', B: '4-gyel', a: 15, ab: 5, b: 10, ki: 30, r: ['a', 'ab', 'b', 'ki'] });
const F15 = X.venn3({ nev: ['2-vel', '3-mal', '5-tel'], sz: [8, 4, 2, 4, 2, 1, 1, 8], r: true });
const PERM = [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]];
const F16 = X.racs({ sorok: 6, oszlopok: 3, cs: 62, oszlopfej: ['1.', '2.', '3.'], szoveg: (i, j) => PERM[i][j] });
const F19 = X.szekek({ n: 8, nev: { 0: 'L', 7: 'L' }, s: 76 });

module.exports = {
  id: 'erettsegi_16_1_emelt_klasszikus_valoszinuseg',
  course: 'Érettségi · Emelt szint · 16. Valószínűség',
  lesson: 'Klasszikus valószínűség – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. A valószínűség-számítás emelt szintű részét kezdjük: axiómák, összetett modellek, szimmetria és szitaformula.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! 30 diák egymás után húz egy kalapból. 30 cédula van benne, közülük 3 nyer. A kihúzott cédulát senki sem teszi vissza.', show: [{ t: 'emojik', e: ['🎩', '🎟️'], at: 0.1 }, { t: 'iras', text: '30 cédula, 3 nyer', at: 0.6 }] },
    { say: 'Hányadiknak állnál be a sorba? Az elsőnek még mindhárom nyerő cédula ott van, az utolsónak viszont csak a maradék jut. Kinek nagyobb az esélye? A válasz a videóban lesz.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.8 }] },
    { say: 'Megnézzük az axiómákat, azt, hogy mikor számít a sorrend, a szimmetria trükkjét, és végül a szitaformulát.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [{ html: 'Axiómák', szo: 'axiómákat' }, { html: 'Számít-e a sorrend?', szo: 'sorrend' }, { html: 'Szimmetria', szo: 'szimmetria' }, { html: 'Szitaformula', szo: 'szitaformulát' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 16.1', title: 'Klasszikus valószínűség – emelt szint', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      S('Az elmúlt évek 13 emelt szintű feladatsorából 10-ben volt klasszikus valószínűség, általában egy nagyobb feladat 3–6 pontos részeként.', kiemelt('blue', '13 feladatsorból 10-ben', 'Kedvező / összes, de az összeszámlálás már nem egysoros.')),
      S('A képlet ugyanaz, mint középszinten. A nehézség az, hogy jól válassz modellt: mi egy kimenetel?', sor('purple', '1', 'modellválasztás: mi egy kimenetel?')),
      S('A második a rövidítés: sokszor egyetlen jó ötlet, például a szimmetria, megspórol egy oldal számolást.', sor('green', '2', 'ügyes érvelés: szimmetria')),
      S('A harmadik a szitaformula, amikor az esetek átfedik egymást.', sor('amber', '3', 'átfedő esetek: szitaformula')),
      S('A szóbelin pedig a fogalmakat is kérik: esemény, eseménytér, axiómák. Ezzel kezdünk.', sor('cyan', '🎤', 'szóbeli: esemény, eseménytér, axiómák')),
    ] },
    // 3
    { kicker: 'Alapok', title: 'Az esemény: halmaz', steps: [
      S('Dobj két kockával! A lehetséges kimenetelek a számpárok, 36 darab. Ezek halmaza az eseménytér, a jele nagy omega.', TR('k', K(), 'két kocka 36 kimenetele az összegekkel', 580), sor('blue', '1', 'eseménytér: Ω,   36 kimenetel')),
      S('Az esemény ennek egy részhalmaza. Legyen A az, hogy az összeg 7. Ez 6 kimenetel.', SZIN('k', V.jelol((a, b) => a + b === 7, 'zold', true)), sor('green', '2', 'A = {az összeg 7} ⊂ Ω,   6 elem')),
      S('Mivel az események halmazok, a halmazműveletek is értelmet kapnak: az unió azt jelenti, hogy legalább az egyik bekövetkezik, a metszet azt, hogy mindkettő.', sor('purple', '3', 'A ∪ B: legalább az egyik,   A ∩ B: mindkettő')),
      S('A komplementer pedig azt, hogy A nem következik be.', sor('amber', '4', '<span class="kom">A</span>: A nem következik be')),
      S('Két esemény kizárja egymást, ha a metszetük üres. A 7-es összeg és a dupla dobás ilyen: két egyforma szám összege mindig páros.', telj(kiemelt('blue', 'Egymást kizáró események', 'A ∩ B = ∅'))),
    ] },
    // 4
    { kicker: 'Axiómák', title: 'A valószínűség három szabálya', steps: [
      S('Mit várunk el a valószínűségtől? Három szabály elég, ezek az axiómák. Az első: minden esemény valószínűsége legalább 0.', TR('v', F4, 'két egymást kizáró esemény, A és B', 600), sor('blue', '1', 'P(A) ≥ 0')),
      S('A második: a biztos eseményé pontosan 1. Valami mindig történik.', sor('purple', '2', 'P(Ω) = 1')),
      S('A harmadik: ha A és B kizárja egymást, akkor a valószínűségük összeadódik.', sor('green', '3', 'A ∩ B = ∅   ⟹   P(A ∪ B) = P(A) + P(B)')),
      S('Gondolj a területre! Egy 1 területű lapon két nem átfedő folt területe összeadódik. A valószínűség pont így viselkedik.', MIT('mint a terület egy 1 területű lapon')),
      S('A harmadiknál a feltétel a lényeg. Ha a két folt átfed, az átfedést kétszer számolnád. Ezt javítja majd a szitaformula.', telj(jegyzet('Összeadni csak egymást kizáró eseményeket szabad!'))),
    ] },
    // 5
    { kicker: 'Axiómák', title: 'Ami ebből következik', steps: [
      S('Ebből a három szabályból minden más levezethető. Nézzük az ellentett eseményt! A és a komplementere kizárja egymást, és együtt kiadják az egészet.', sor('blue', '1', 'A ∩ <span class="kom">A</span> = ∅,      A ∪ <span class="kom">A</span> = Ω')),
      S('Tehát a valószínűségük összege 1. Mindkét oldalból kivonjuk P A-t: a komplementer valószínűsége 1 mínusz P A.', lev('P(A) + P(<span class="kom">A</span>)', '1', '− P(A)'), lev('P(<span class="kom">A</span>)', '1 − P(A)')),
      S('A lehetetlen esemény a biztos ellentettje: a valószínűsége 0.', sor('green', '2', 'P(∅) = 1 − P(Ω) = 0')),
      S('Ha A része B-nek, akkor B az A-ból és még valamiből áll. A még valami nem lehet negatív, ezért P A legfeljebb akkora, mint P B.', sor('amber', '3', 'A ⊂ B   ⟹   P(A) ≤ P(B)')),
      S('És mivel minden esemény része omegának, egyik valószínűség sem lehet nagyobb 1-nél. Ha neked 1,2 jött ki, biztosan hibáztál!', eredmeny('0 ≤ P(A) ≤ 1, mindig!')),
    ] },
    // 6
    { kicker: 'Nem egyenlő esélyek', title: 'A cinkelt kocka', steps: [
      S('Az axiómák akkor is igazak, ha a kimenetelek nem egyenlő esélyűek. Egy cinkelt kockánál minden szám esélye arányos magával a számmal: a kettes kétszer olyan gyakori, mint az egyes, és így tovább.', TR('e', F6, 'az eloszlás: x, 2x, 3x, 4x, 5x, 6x'), sor('blue', '?', 'mennyi a hatos esélye?')),
      S('Legyen az egyes valószínűsége x. Akkor a többi 2x, 3x, egészen 6x-ig.', OTLET('P(k) = k · x')),
      S('A hat kimenetel kizárja egymást, és együtt a biztos eseményt adja. A valószínűségek összege tehát 1. A bal oldalt összevonjuk: 1 meg 2, egészen 6-ig, az 21, vagyis 21x egyenlő 1. Osztunk 21-gyel.', lev('x + 2x + … + 6x', '1', 'összevonás'), lev('21x', '1', ': 21'), lev('x', tort(1, 21))),
      S('A hatos esélye 6 huszonegyed, vagyis 2 heted, körülbelül 0,286.', valasz(`P(6) = ${tort(6, 21)} = ${tort(2, 7)} ≈ <b>0,286</b>`)),
      S('És a páros szám esélye? Itt tilos azt mondani, hogy 3 a 6-ból! 2 meg 4 meg 6, az 12 huszonegyed, vagyis 4 heted.', telj(jegyzet(`P(páros) = ${tort('2 + 4 + 6', 21)} = ${tort(4, 7)},   nem ${tort(3, 6)}!   Kedvező / összes csak egyenlő esélyeknél jó.`))),
    ] },
    // 7
    { kicker: 'Modell', title: 'Húzás: a sorrend nem számít', steps: [
      S('Egy urnában 6 piros és 4 kék golyó van. Kihúzunk hármat, visszatevés nélkül. Mekkora eséllyel lesz pontosan 2 piros?', TR('u', U(), 'urna 6 piros és 4 kék golyóval'), sor('blue', '?', '3 húzás, pontosan 2 piros')),
      S('Első modell: egyszerre markolunk ki hármat, a sorrend nem számít. Az összes eset 10 alatt a 3, az 120.', OSSZ(`${alatt(10, 3)} = 120`)),
      S('Kedvező: a 6 pirosból 2, és a 4 kékből 1. Ez 15-ször 4, vagyis 60.', KEDV(`${alatt(6, 2)} · ${alatt(4, 1)} = 15 · 4 = 60`)),
      S('A valószínűség 60 a 120-ból, pontosan egyketted.', valasz(`${tort(60, 120)} = <b>0,5</b>`)),
      S('Figyelj: a golyókat megkülönböztetjük, akkor is, ha egyforma színűek! Csak így lesz mind a 120 hármas egyenlő esélyű.', telj(jegyzet('A piros golyók is különböznek: gondolatban számozd meg őket!'))),
    ] },
    // 8
    { kicker: 'Modell', title: 'Ugyanaz sorrenddel', steps: [
      S('Második modell: egyesével húzunk, és figyeljük a sorrendet. Az összes eset 10-szer 9-szer 8, az 720.', TR('u', U(), 'urna 6 piros és 4 kék golyóval'), OSSZ('10 · 9 · 8 = 720')),
      S('Kedvező: a kék golyó lehet az első, a második vagy a harmadik. Ez 3 lehetőség.', sor('purple', '1', 'KPP,   PKP,   PPK:   3-féle sorrend')),
      S('Mindegyikben 6-szor 5-ször 4 választás van, összesen 360.', KEDV('3 · (6 · 5 · 4) = 360')),
      S('360 a 720-ból: ugyanaz az egyketted!', valasz(`${tort(360, 720)} = <b>0,5</b>`)),
      S('Miért egyezik meg? Mert minden hármast 6-féle sorrendben lehet kihúzni, és ez a 6 fent is, lent is ott van. A két modell egyformán jó, csak ne keverd őket!', telj(kiemelt('blue', 'Aranyszabály', 'Ha lent számít a sorrend, fent is számít. Ha lent nem, fent sem.'))),
    ] },
    // 9
    { kicker: 'Modell', title: 'Visszatevéssel vigyázz!', steps: [
      S('Most legyen egy piros és egy kék golyó, és húzzunk kétszer, visszatevéssel. Ha a sorrend nem számít, háromféle eredmény van: két piros, két kék, vagy vegyes.', TR('f', F9, 'fa: két húzás visszatevéssel, négy egyenlő esélyű út'), sor('blue', '?', '{P, P},   {K, K},   {P, K}:   1/3 – 1/3 – 1/3?')),
      S('De ezek nem egyenlő esélyűek! A fán négy út van, mindegyik esélye egynegyed.', sor('purple', '1', 'négy egyenlő esélyű út: 1/4')),
      S('A vegyes eredményhez két út vezet, ezért az esélye egyketted.', valasz(`P(vegyes) = ${tort(1, 4)} + ${tort(1, 4)} = <b>${tort(1, 2)}</b>`)),
      S('Tanulság: visszatevéses húzásnál, kockánál, érménél mindig számítson a sorrend!', MODELL('visszatevés nélkül: sorrenddel vagy nélküle\nvisszatevéssel, kocka, érme: <b>mindig sorrenddel</b>')),
      S('A visszatevés nélküli húzásnál azért volt szabad elhagyni, mert ott minden hármashoz ugyanannyi, 6 sorrend tartozik.', telj(jegyzet('{P, K}: 2 sorrend, {P, P}: csak 1. Ezért nem egyenlő az esélyük.'))),
    ] },
    // 10
    { kicker: 'Összetett modell', title: 'Bizottság: szorozd a választásokat', steps: [
      S('Egy 12 fős csoportban 5 fiú és 7 lány van. Kisorsolnak 4 embert. Mekkora eséllyel lesz köztük 2 fiú és 2 lány?', TR('u', F10, '5 fiú és 7 lány'), sor('blue', '?', '4 főből 2 fiú és 2 lány')),
      S('A sorrend nem számít. Az összes eset 12 alatt a 4, az 495.', OSSZ(`${alatt(12, 4)} = 495`)),
      S('Kedvező: két fiú 10-féleképpen, két lány 21-féleképpen. A kettő független választás, tehát szorozzuk: 210.', KEDV(`${alatt(5, 2)} · ${alatt(7, 2)} = 10 · 21 = 210`)),
      S('210 osztva 495-tel, az 14 harmincharmad, körülbelül 0,424.', valasz(`${tort(210, 495)} = ${tort(14, 33)} ≈ <b>0,424</b>`)),
      S('Gyors ellenőrzés: fent a felső számok összege 5 meg 7, vagyis 12, az alsóké 2 meg 2, vagyis 4. Pont a nevező számai! Ha nem egyeznek, kimaradt valaki.', telj(ELL('5 + 7 = 12   és   2 + 2 = 4: stimmel a nevezővel'))),
    ] },
    // 11
    { kicker: 'Összetett modell', title: 'Egymás mellett ülnek?', steps: [
      S('Hat ember véletlenszerűen leül egy hatszékes sorba. Mekkora eséllyel kerül Anna és Bence egymás mellé?', SZ('s', F11, 'hat szék egy sorban, A és B egymás mellett'), SZIN('s', [['s2+s3', 'zold']])),
      S('Az összes sorrend 6 faktoriális, 720. Kedvező: ragaszd össze Annát és Bencét! Így 5 elem van, 120 sorrend, és a páron belül még kettő: 240.', sor('blue', '1', '6! = 720,      2 · 5! = 240')),
      S('Az esély egyharmad.', valasz(`${tort(240, 720)} = <b>${tort(1, 3)}</b>`)),
      S('Egyszerűbben: elég csak a két ő székét figyelni! 15 székpár van, ebből 5 szomszédos. Ez is egyharmad.', sor('green', '2', `székpárok: ${alatt(6, 2)} = 15,   szomszédos: 5   ⟶   ${tort(5, 15)} = ${tort(1, 3)}`)),
      S('A második modellben a többiekkel nem is foglalkoztunk. Mindig azt kérdezd meg: kinek a helye számít?', jegyzet('Kerek asztalnál: Anna leül, 5 szék marad, ebből 2 szomszédos: 2/5.')),
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: kinek jó a sor?', steps: [
      S('És itt a videó eleji kérdés! 30 cédula, 3 nyer, 30-an húznak sorban. Hányadiknak állnál be?', TR('r', F12, 'a harminc hely a sorban, 1-től 30-ig', 600), sor('blue', '?', 'az 1. vagy a 30. jár jobban?')),
      S('Képzeld el, hogy mindenki húz, de senki sem nézi meg a céduláját. Ekkor a 3 nyerő cédula a 30 hely közül bármelyik háromnál lehet, egyenlő eséllyel.', SZIN('r', [['m0_4', 'sarga'], ['m1_6', 'sarga'], ['m2_9', 'sarga']]), OTLET('a 3 nyerő helye: bármelyik 3 a 30-ból')),
      S('Egyik hely sincs kitüntetve, tehát mindenkinek 3 a 30-ból, vagyis egytized az esélye. Az elsőnek is, az utolsónak is!', valasz(`mindenkinek ${tort(3, 30)} = <b>${tort(1, 10)}</b>`)),
      S('Számolással is ellenőrizd a másodiknál! Ha az első nyert, 2 maradt a 29-ből, ha nem, akkor 3. Ez összesen 87 a 870-ből, vagyis egytized.', telj(ELL(`${tort(3, 30)} · ${tort(2, 29)} + ${tort(27, 30)} · ${tort(3, 29)} = ${tort(87, 870)} = ${tort(1, 10)}`))),
      S('Ezt hívjuk szimmetria-érvelésnek: ha a szereplők felcserélhetők, akkor az esélyük is egyforma.', telj(jegyzet('Felcserélhető szereplők ⟹ egyenlő esélyek'))),
    ] },
    // 13
    { kicker: 'Szimmetria', title: 'Két kocka: melyik a nagyobb?', steps: [
      S('Mekkora eséllyel dob a kék kocka nagyobbat, mint a piros? Meg is számolhatnád, de van rövidebb út.', TR('k', F13, 'két kocka táblázata', 580), sor('blue', '?', 'P(kék > piros)')),
      S('Három eset van: a kék nagyobb, a piros nagyobb, vagy egyenlők. Az egyenlőség esélye 6 a 36-ból.', SZIN('k', V.jelol((a, b) => a === b, 'szurke', true)), sor('purple', '1', `egyenlő: ${tort(6, 36)} = ${tort(1, 6)}`)),
      S('A maradék öthatodon a két kocka osztozik. Mivel felcserélhetők, fele-fele arányban.', SZIN('k', V.jelol((a, b) => a > b, 'kek', true)), SZIN('k', V.jelol((a, b) => a < b, 'piros', true)), OTLET('a két kocka szerepe felcserélhető')),
      S('Tehát az esély 5 tizenketted, körülbelül 0,417.', valasz(`${tort(1, 2)} · (1 − ${tort(1, 6)}) = ${tort(5, 12)} ≈ <b>0,417</b>`)),
      S('Ez tízoldalú vagy százoldalú kockával is működik, ahol már senki sem számolná össze a mezőket. Tipikus hiba: rögtön rávágják az egykettedet, és elfelejtik a döntetlent.', telj(jegyzet('1/2? A döntetlent előbb vond le!'))),
    ] },
    // 14
    { kicker: 'Szitaformula', title: 'Két átfedő esemény', steps: [
      S('Véletlenszerűen választasz egy egész számot 1-től 60-ig. Mekkora eséllyel osztható 3-mal vagy 4-gyel?', TR('v', F14, 'Venn-diagram: 3-mal, illetve 4-gyel osztható számok', 600), sor('blue', '?', '3 | n   vagy   4 | n')),
      S('3-mal osztható 20 szám, 4-gyel 15. De aki mindkettővel osztható, vagyis 12-vel, azt kétszer számoltuk. Ilyenből 5 van.', M('v', 'met', 'ab'), sor('purple', '1', '60 : 3 = 20,   60 : 4 = 15,   60 : 12 = 5')),
      S('Ezért egyszer levonjuk: 20 meg 15 mínusz 5, az 30.', M('v', 'a', 'b', 'ki'), sor('green', '2', '20 + 15 − 5 = 30')),
      S('Az esély 30 a 60-ból, egyketted.', valasz(`${tort(30, 60)} = <b>0,5</b>`)),
      S('Valószínűségekkel írva ez az összeadási tétel. Ha A és B kizárja egymást, a levonandó 0, és visszakapjuk a harmadik axiómát.', telj(kiemelt('blue', 'Szitaformula két eseményre', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)'))),
    ] },
    // 15
    { kicker: 'Szitaformula', title: 'Három átfedő esemény', steps: [
      S('Most 1-től 30-ig választasz. Mekkora eséllyel osztható a szám 2, 3 és 5 közül legalább az egyikkel?', TR('v', F15, 'Venn-diagram: 2-vel, 3-mal, 5-tel osztható számok 1-től 30-ig', 600), sor('blue', '1', 'egyenként: 15 + 10 + 6 = 31')),
      S('Már 31, több, mint 30! A kettes átfedéseket levonjuk: 6-tal 5, 10-zel 3, 15-tel 2 szám osztható.', sor('red', '2', 'párok: 5 + 3 + 2 = 10')),
      S('A 30 mindhárommal osztható. Háromszor hozzáadtuk, háromszor levontuk, tehát egyszer vissza kell adni.', sor('green', '3', 'mindhárom: 1')),
      S('31 mínusz 10 meg 1, az 22. Az esély 22 a 30-ból, körülbelül 0,733.', M('v', 'v0', 'v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7'), valasz(`${tort('31 − 10 + 1', 30)} = ${tort(22, 30)} ≈ <b>0,733</b>`)),
      S('Jegyezd meg a ritmust: egyesek plusz, párok mínusz, hármas plusz!', telj(kiemelt('blue', 'Szitaformula három eseményre', 'P(A∪B∪C) = P(A) + P(B) + P(C) − P(A∩B) − P(A∩C) − P(B∩C) + P(A∩B∩C)'))),
    ] },
    // 16
    { kicker: 'Szitaformula', title: 'Összekevert levelek', steps: [
      S('Három levelet találomra három megcímzett borítékba teszel. Mekkora eséllyel kerül legalább egy levél a jó helyre? Mind a 6 sorrendet itt látod.', TR('p', F16, 'a három levél hat sorrendje a borítékokban'), sor('blue', '?', 'legalább egy levél a helyén')),
      S('Szitával: annak az esélye, hogy egy adott levél a helyén van, egyharmad. Három levélnél ez összesen 1.', sor('purple', '1', `3 · ${tort(1, 3)} = 1`)),
      S('Két adott levél egyszerre a helyén: ez csak 1 a 6 sorrendből. Három pár van, ez egyketted. Mindhárom a helyén: egyhatod.', sor('purple', '2', `párok: 3 · ${tort(1, 6)} = ${tort(1, 2)},      mindhárom: ${tort(1, 6)}`)),
      S('1 mínusz egyketted meg egyhatod, az kétharmad.', valasz(`1 − ${tort(1, 2)} + ${tort(1, 6)} = <b>${tort(2, 3)}</b>`)),
      S('A táblázaton is látszik: a hat sorrendből négyben van a helyén legalább egy levél. A maradék kettőben mind elkeveredett.', SZIN('p', X.RM((i, j) => PERM[i][j] === j + 1, 'zold', 6, 3)), telj(ELL(`${tort(4, 6)} = ${tort(2, 3)}`))),
    ] },
    // 17
    { kicker: 'Döntsd el!', title: 'Négy állítás', steps: [
      S('Négy állítás jön, dönts te is, mielőtt kimondom! Az első: ha P A 0,6 és P B 0,7, akkor A és B nem zárhatja ki egymást. Ha kizárnák, az uniójuk esélye 1,3 lenne. Ez igaz.', igaz('P(A) = 0,6 és P(B) = 0,7   ⟹   A ∩ B ≠ ∅')),
      S('A második: 5 kocka dobásánál 6 az ötödiken egyenlő esélyű kimenetel van. Igen, ha a kockákat megkülönböztetjük. Igaz.', igaz('5 kocka: 6⁵ egyenlő esélyű kimenetel')),
      S('A harmadik: a két kocka összege 2-től 12-ig 11-féle lehet, tehát a 7 esélye 1 a 11-ből. Az összegek nem egyenlő esélyűek! Hamis.', hamis(`11-féle összeg   ⟹   P(7) = ${tort(1, 11)}`)),
      S('A negyedik: ha P A meg P B összege 1, akkor B az A ellentettje. Nem feltétlenül: egy kockánál a páros és a legfeljebb 3 is egyketted, mégsem ellentettek. Hamis.', hamis('P(A) + P(B) = 1   ⟹   B = <span class="kom">A</span>')),
      S('Az utolsó a leggyakoribb szóbeli csapda: a valószínűségek egyenlőségéből nem következik semmi magukra az eseményekre.', jegyzet('páros: {2; 4; 6},      legfeljebb 3: {1; 2; 3}')),
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! 3 lány és 5 fiú, köztük Anna és Bence, véletlenszerűen leül egy nyolcszékes sorba. a) Mekkora eséllyel ül mindkét szélen lány? b) A nyolcból kisorsolnak négyet. Mekkora eséllyel lesz köztük pontosan egy lány? c) Mekkora eséllyel ül Anna balrább, mint Bence? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: '3 lány és 5 fiú (köztük Anna és Bence) véletlenszerűen leül egy nyolcszékes sorba.\na)  Mekkora valószínűséggel ül mindkét szélen lány?\nb)  A nyolc emberből kisorsolnak négyet. Mekkora valószínűséggel lesz köztük pontosan egy lány?\nc)  Mekkora valószínűséggel ül Anna balrább, mint Bence?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Megoldás: a nyolcszékes sor', steps: [
      S('Nézzük! a) Csak a két szélső szék számít. Oda 8-szor 7 módon ülhetnek le, ebből 3-szor 2 a kedvező.', SZ('s', F19, 'nyolc szék, a két szélen lány'), SZIN('s', [['s0+s7', 'sarga']]), sor('blue', 'a', `${tort('3 · 2', '8 · 7')} = ${tort(6, 56)} = ${tort(3, 28)} ≈ 0,107`)),
      S('b) 8 alatt a 4 az 70. Egy lány 3-féleképpen, három fiú 10-féleképpen: 30.', sor('purple', 'b', `${tort(`${alatt(3, 1)} · ${alatt(5, 3)}`, alatt(8, 4))} = ${tort(30, 70)} = ${tort(3, 7)} ≈ 0,429`)),
      S('c) Itt nem kell számolni! Anna és Bence szerepe felcserélhető, döntetlen pedig nincs. Az esély egyketted.', sor('green', 'c', `szimmetria: ${tort(1, 2)}`)),
      S('Ha a c) résznél 8 faktoriálissal kezdtél, az sem baj, 20 160 a 40 320-ból. Csak hosszabb.', valasz(`a) <b>3/28</b>      b) <b>3/7</b>      c) <b>1/2</b>`)),
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Három axióma van: a valószínűség nem negatív, a biztos eseményé 1, és a kizáró eseményeké összeadódik.', sor('blue', '1', 'P(A) ≥ 0,   P(Ω) = 1,   kizáró események: összeadás')),
      S('Kedvező per összes csak egyenlő esélyű kimeneteleknél jó. Fent és lent ugyanaz a modell legyen!', sor('purple', '2', 'fent és lent ugyanaz a modell: sorrenddel vagy nélküle')),
      S('Ha a szereplők felcserélhetők, az esélyük egyenlő.', sor('green', '3', 'szimmetria: felcserélhető ⟹ egyenlő esély')),
      S('Átfedő eseményeknél szita: plusz, mínusz, plusz.', sor('amber', '4', 'szita: egyesek +,   párok −,   hármas +')),
      S('A következő videóban hivatalos emelt szintű feladatokon gyakorolunk. Ügyes voltál, szia!', eredmeny('Előbb a modell, aztán a számolás! 💪')),
    ] },
  ],
};
