// Érettségi · 16. Valószínűség · 16.1 Klasszikus valószínűség · TANANYAG (középszint)
// Kísérlet, eseménytér, relatív gyakoriság, kedvező / összes, két kocka táblázata, valószínűségi fa, húzás visszatevéssel és anélkül, kombinációk, az egyenlő esélyűség csapdája.
// A hivatalos (OH) feladatok a párjában vannak: ../feladatmegoldas. Ellentett esemény, „legalább egy”, függetlenség: 16.2.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19. Ábrák: ../../valszin.js. Minden adat kitalált.
const { sor, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, rekesz, ir, alatt, SZUNET, V, D, telj, S, TR, SZ, M, SZIN, P, OSSZ, KEDV, MODELL, ELL, OTLET, MIT } = require('../../kozos16');

const F3 = D.vonal({ cimkek: ['10', '50', '100', '500', '1000'], ertekek: [0.7, 0.58, 0.46, 0.51, 0.498], min: 0, max: 1, lepes: 0.25, y: 'fejek aránya', x: 'dobások száma', r: true });
const F4 = V.kockasor([1, 2, 3, 4, 5, 6], { s: 80 });
const F6 = V.ermek(['FF', 'FI', 'IF', 'II'], { s: 80, r: ['s1', 's2'] });
const K = (mezo, r) => V.kockak({ mezo, sor: '1. kocka', oszlop: '2. kocka', cs: 66, r });
const URNA = (r) => V.urna({ golyok: [{ szin: 'red', db: 3 }, { szin: 'blue', db: 2 }], s: 84, r });
const FA = (a, b, c, d, v) => V.fa({ gyerek: [{ nev: 'P', p: '3/5', szin: 'red', gyerek: [{ nev: 'P', p: a, szin: 'red', vege: v[0] }, { nev: 'K', p: b, vege: v[1] }] }, { nev: 'K', p: '2/5', gyerek: [{ nev: 'P', p: c, szin: 'red', vege: v[2] }, { nev: 'K', p: d, vege: v[3] }] }], dx: 185, dy: 84, r: true });
const F11 = FA('3/5', '2/5', '3/5', '2/5', ['9/25', '6/25', '6/25', '4/25']), F12 = FA('2/4', '2/4', '3/4', '1/4', ['6/20', '6/20', '6/20', '2/20']);
const F14 = V.urna({ golyok: [{ szin: 'red', db: 8, betu: 'L' }, { szin: 'blue', db: 6, betu: 'F' }], keveri: true, s: 70 });
const F15 = V.tabla([['', 'angol', 'német', 'össz.'], ['lány', 11, 5, 16], ['fiú', 9, 5, 14], ['össz.', 20, 10, 30]], { fej: 'mind', szel: [120, 130, 130, 120] });

module.exports = {
  id: 'erettsegi_16_1_klasszikus_valoszinuseg',
  course: 'Érettségi · 16. Valószínűség',
  lesson: 'Klasszikus valószínűség',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Elérkeztünk az utolsó témakörhöz: ez a valószínűség-számítás. Kockák, érmék, golyók jönnek!', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Feldobsz két érmét. Lehet két fej, két írás, vagy egy fej és egy írás. Ez három eset.', show: [{ t: 'emojik', e: ['🪙', '🪙'], at: 0.1 }, { t: 'iras', text: '3 eset  ⟶  mindegyik 1/3?', at: 0.6 }] },
    { say: 'Akkor mindegyiknek egyharmad az esélye? Gondolkodj rajta, vagy próbáld ki tényleg! A válasz a videóban lesz.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Ma megtanuljuk a kedvező per összes képletet, a két kocka táblázatát, a fadiagramot, és azt, hogyan húzunk golyókat visszatevéssel és anélkül.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [{ html: 'Kedvező / összes', szo: 'kedvező' }, { html: 'Két kocka táblázata', szo: 'táblázatát' }, { html: 'Fadiagram', szo: 'fadiagramot' }, { html: 'Húzás visszatevéssel és anélkül', szo: 'visszatevéssel' }] } },
    { say: 'Füzetet, tollat, és ha van, két dobókockát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '🎲', '🎲'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · 16. Valószínűség · 16.1', title: 'Klasszikus valószínűség', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      S('Az elmúlt évek 13 középszintű feladatsorából mind a 13-ban volt valószínűség. Erre biztosan számíthatsz!', kiemelt('blue', '13 feladatsorból 13-ban', 'Mindig volt valószínűségi kérdés (2020–2026).')),
      S('Az első rész utolsó, 12. feladata szinte mindig ez: két kocka, néhány érme, vagy egy véletlenül választott szám. 2–4 pontot ér.', sor('green', '1', 'I. rész, 12. feladat: kocka, érme, számok – 2–4 pont')),
      S('A második részben egy nagyobb feladat egyik kérdése, 3–5 pontért: sorsolás, kiválasztás.', sor('purple', '2', 'II. rész: sorsolás, kiválasztás – 3–5 pont')),
      S('Jó hír, hogy a 12. feladat sablonra megy. Összes eset, kedvező eset, hányados: mindháromért pont jár.', sor('amber', '🎯', 'összes + kedvező + hányados: mindháromért pont jár')),
      S('A nehéz rész nem az osztás, hanem az esetek összeszámolása. Ezt gyakoroljuk ma.', jegyzet('A hiba nem az osztásnál, hanem a számolásnál csúszik be.')),
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mit jelent az, hogy valószínűség?', steps: [
      S('Dobálj egy érmét, és számold, mennyi a fejek aránya! 10 dobásból nálam 7 fej lett. Ez 0,7.', TR('v', F3, 'a fejek aránya 10, 50, 100, 500, 1000 dobás után: 0,7; 0,58; 0,46; 0,51; 0,498'), M('v', 'p0'), sor('blue', '1', '10 dobás: 7 fej   ⟶   0,7')),
      S('De ha egyre többször dobsz, az arány egyre közelebb kerül a feléhez. 1000 dobásnál már 0,498.', M('v', 'v0'), sor('purple', '2', '1000 dobás: 498 fej   ⟶   0,498')),
      S('Ezt az arányt relatív gyakoriságnak hívjuk. A szám pedig, ami körül ingadozik, a valószínűség.', kiemelt('blue', 'Valószínűség', 'az a szám, amely körül a relatív gyakoriság sok kísérletnél ingadozik')),
      S('A fej valószínűsége tehát egyketted. Ez nem azt jelenti, hogy 10 dobásból pontosan 5 lesz fej!', telj(jegyzet('½ nem azt jelenti, hogy 10 dobásból biztosan 5 fej!'))),
    ] },
    // 4
    { kicker: 'Alapok', title: 'Kísérlet, kimenetel, esemény', steps: [
      S('Három szót kell ismerned. A kísérlet az, amit csinálsz: például egyszer dobsz egy kockával.', SZ('k', F4, 'a dobókocka hat lapja'), sor('blue', '1', '<b>kísérlet</b>: egyszer dobunk egy kockával')),
      S('A kimenetel az, ami történhet. Itt hat van: 1, 2, 3, 4, 5, 6. Az összes kimenetel együtt az eseménytér.', sor('purple', '2', '<b>eseménytér</b>: {1; 2; 3; 4; 5; 6}')),
      S('Az esemény néhány kimenetel együtt. Például az, hogy páros számot dobsz: 2, 4 vagy 6.', SZIN('k', [['k1', 'zold'], ['k3', 'zold'], ['k5', 'zold']]), sor('green', '3', '<b>esemény</b>: páros szám = {2; 4; 6}')),
      S('Tehát egy esemény valójában egy halmaz: az eseménytér egy részhalmaza. Ezért jönnek majd elő itt is a metszetek és az uniók.', MIT('esemény = az eseménytér részhalmaza')),
    ] },
    // 5
    { kicker: 'A képlet', title: 'Kedvező per összes', steps: [
      S('Ha minden kimenetel egyformán esélyes, a valószínűség egyszerű osztás: a kedvező esetek száma osztva az összes eset számával.', kiemelt('blue', 'Klasszikus valószínűség', `P(A) = ${P('kedvező esetek száma', 'összes eset száma')}`)),
      S('Páros szám a kockán: 3 kedvező, 6 összes. Ez egyketted, vagyis 50 százalék.', sor('green', '1', `P(páros) = ${P(3, 6)} = 0,5 = 50%`)),
      S('Legalább ötös: 5 vagy 6, ez 2 a 6-ból, egyharmad.', sor('purple', '2', `P(legalább 5) = ${P(2, 6)} ≈ 0,333`)),
      S('Hetest dobni lehetetlen: 0. Hétnél kisebbet biztosan dobsz: 1. Minden valószínűség 0 és 1 közé esik.', sor('amber', '3', '0 ≤ P(A) ≤ 1      lehetetlen: 0,   biztos: 1')),
      S('Ha tehát 1-nél nagyobb szám jön ki, biztosan felcserélted a számlálót és a nevezőt. És ne feledd a feltételt: egyformán esélyes esetek kellenek!', jegyzet('A képlet csak EGYFORMÁN ESÉLYES eseteknél igaz!')),
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: két érme', steps: [
      S('És itt a videó eleji kérdés! Két érme, három eset: két fej, két írás, vagy vegyes. Mindegyik egyharmad?', TR('e', F6, 'két érme négy kimenetele: FF, FI, IF, II'), sor('blue', '?', 'két fej – két írás – vegyes:   1/3, 1/3, 1/3?')),
      S('Képzeld el, hogy az egyik érme piros, a másik kék! A vegyes eset kétféleképpen is létrejöhet: a piroson fej és a kéken írás, vagy fordítva.', M('e', 's1', 's2'), OTLET('különböztesd meg a két érmét!')),
      S('Tehát valójában négy egyformán esélyes kimenetel van, nem három.', OSSZ('2 · 2 = 4')),
      S('A két fej esélye egynegyed, a két írásé is. A vegyesé viszont kettő a négyből, vagyis egyketted!', SZIN('e', [['h1', 'zold'], ['h2', 'zold']]), valasz('vegyes: 2 : 4 = <b>1/2</b>')),
      S('Az nem számít, hogy a két érme egyformának látszik. A valóság nem tudja, hogy te meg tudod-e különböztetni őket.', telj(jegyzet('Három eset volt, de NEM egyforma eséllyel!'))),
    ] },
    // 7
    { kicker: 'Két kocka', title: 'A legfontosabb táblázat', steps: [
      S('Két kockával dobsz. Az első kocka 6-féle lehet, és mindegyikhez a második is 6-féle. Ez 36 egyformán esélyes számpár.', TR('k', K('osszeg'), 'két kocka táblázata az összegekkel', 580), OSSZ('6 · 6 = 36')),
      S('A táblázatba most az összegeket írtam. Mennyi az esélye, hogy az összeg 9? Keressük meg a kilenceseket: 3 meg 6, 4 meg 5, 5 meg 4, 6 meg 3.', SZIN('k', V.jelol((a, b) => a + b === 9)), KEDV('3-6,  4-5,  5-4,  6-3:   4 eset')),
      S('4 osztva 36-tal, az egykilenced, körülbelül 0,111.', valasz(`${P(4, 36)} = ${P(1, 9)} ≈ <b>0,111</b>`)),
      S('Vigyázz: a 4 meg 5 és az 5 meg 4 két külön eset! Ha csak egyszer számolod, 2 a 36-ból jönne ki, és ez a leggyakoribb hiba.', telj(jegyzet('4-5 és 5-4: KÉT eset!'))),
    ] },
    // 8
    { kicker: 'A csapda', title: 'Tizenegy összeg, mégsem 1/11', steps: [
      S('A két kocka összege 2-től 12-ig bármi lehet. Ez 11 lehetőség. Akkor a hetes esélye egy tizenegyed?', TR('k', K('osszeg'), 'két kocka táblázata az összegekkel', 580), sor('blue', '?', 'összegek: 2, 3, …, 12   ⟶   1/11?')),
      S('Nézd meg a táblázatot! Hetes az egész átlóban van, hatszor.', SZIN('k', V.jelol((a, b) => a + b === 7, 'zold', true)), sor('green', '7', `6 mező   ⟶   ${P(6, 36)} = ${P(1, 6)}`)),
      S('Tizenkettes viszont csak egyetlen helyen: a hat-hatnál.', SZIN('k', [['m6_6', 'piros']]), sor('red', '12', `1 mező   ⟶   ${P(1, 36)}`)),
      S('A hetes tehát hatszor olyan esélyes, mint a tizenkettes. Az összegek nem egyformán esélyesek, a számpárok viszont igen.', valasz('mindig a <b>számpárokat</b> számoljuk')),
      S('Ugyanaz a csapda, mint a két érménél! Az összes eset helyére csak egyformán esélyes dolgok kerülhetnek.', telj(MIT('Kérdezd meg magadtól: tényleg egyforma esélyűek az eseteim?'))),
    ] },
    // 9
    { kicker: 'Két kocka', title: 'Bármilyen feltételre jó', steps: [
      S('A táblázat nemcsak összegre jó. Mekkora az esélye, hogy a két szám szorzata páratlan?', TR('k', K('szorzat'), 'két kocka táblázata a szorzatokkal', 580), OSSZ('36')),
      S('Szorzat akkor páratlan, ha mindkét szám páratlan. Mindkét kockán az 1, a 3 és az 5 jó.', OTLET('páratlan · páratlan = páratlan')),
      S('Ez 3-szor 3, vagyis 9 mező.', SZIN('k', V.jelol((a, b) => a * b % 2 === 1, 'zold', true)), KEDV('3 · 3 = 9')),
      S('9 osztva 36-tal, az egynegyed. Páros szorzatot tehát háromszor akkora eséllyel dobsz.', valasz(`${P(9, 36)} = <b>0,25</b>`)),
      S('Az érettségin rajzold fel nyugodtan ezt a 6-szor 6-os táblázatot, és satírozd be a jó mezőket. Indoklásnak is teljes értékű!', telj(kiemelt('blue', 'Tipp a vizsgára', 'a besatírozott táblázat az indoklás is egyben'))),
    ] },
    // 10
    { kicker: 'Összeszámolás', title: 'Számok kártyákból', steps: [
      S('Öt kártyán az 1, 2, 3, 4 és 5 áll. Véletlenszerűen kihúzol hármat, és sorban egymás mellé teszed őket. Mennyi az esélye, hogy páros számot kapsz?', telj(sor('blue', '?', '1, 2, 3, 4, 5   ⟶   háromjegyű szám,   páros?'))),
      S('Az összes eset: az első helyre 5, a másodikra 4, a harmadikra 3 kártya kerülhet. Ez 60.', OSSZ('5 · 4 · 3 = 60')),
      S('A kedvezőnél kezdd ott, ahol a feltétel van! Az utolsó jegy 2 vagy 4, ez 2 lehetőség. A maradék két helyre 4, aztán 3.', rekesz('k', ['százas', 'tízes', 'egyes']), ir('k', [[2, 2, '2 vagy 4', 'red'], [0, 4], [1, 3]], '= 24 kedvező')),
      S('24 osztva 60-nal, az 0,4.', valasz(`${P(24, 60)} = <b>0,4</b>`)),
      S('Ellenőrzés: az öt kártyából kettő páros, és bármelyik egyforma eséllyel kerül az utolsó helyre. 2 osztva 5-tel, az is 0,4!', ELL('az utolsó jegy 5 közül 2-szer páros: 2 : 5 = 0,4')),
    ] },
    // 11
    { kicker: 'Húzás', title: 'Visszatevéssel', steps: [
      S('Egy dobozban 3 piros és 2 kék golyó van. Húzol egyet, megnézed, visszateszed, aztán megint húzol. Mennyi az esélye, hogy mindkettő piros?', TR('f', V.egyben([URNA(), D.elotag(F11, 'f_')]), 'doboz 3 piros és 2 kék golyóval, alatta kétszintű valószínűségi fa', 560), sor('blue', '?', '3 piros, 2 kék;   mindkettő piros?')),
      S('Rajzoljunk fát! Az első húzásnál a piros esélye háromötöd, a kéké kétötöd.', M('f', 'f_a0', 'f_a1'), sor('purple', '1', '1. húzás: 3/5 és 2/5')),
      S('Mivel visszatettük, a második húzásnál ugyanez a helyzet, bármi is történt.', M('f', 'f_a0_0+f_a0_1', 'f_a1_0+f_a1_1'), sor('purple', '2', '2. húzás: ugyanaz, 3/5 és 2/5')),
      S('Egy útvonal mentén szorzunk: háromötödször háromötöd, az kilenc huszonötöd.', M('f', 'f_l0_0'), valasz(`${P(3, 5)} · ${P(3, 5)} = ${P(9, 25)} = <b>0,36</b>`)),
      S('Írjuk be a többit is! Az ágak végén lévő számok összege 1, mert valamelyik biztosan bekövetkezik.', M('f', 'f_l0_1', 'f_l1_0', 'f_l1_1'), ELL('9 + 6 + 6 + 4 = 25')),
    ] },
    // 12
    { kicker: 'Húzás', title: 'Visszatevés nélkül', steps: [
      S('Most az első golyót nem teszed vissza! A doboz ugyanaz, de a második húzásnál már csak 4 golyó van benne.', TR('f', V.egyben([URNA(), D.elotag(F12, 'f_')]), 'doboz és kétszintű valószínűségi fa visszatevés nélkül', 560), M('f', 'f_a0', 'f_a1'), sor('blue', '1', '1. húzás: 3/5 és 2/5')),
      S('Ha elsőre pirosat húztál, 2 piros és 2 kék maradt. Ha kéket, akkor 3 piros és 1 kék.', M('f', 'f_a0_0+f_a0_1', 'f_a1_0+f_a1_1'), sor('red', '2', '2. húzás: a maradék 4 golyóból')),
      S('Két piros: háromötödször kétnegyed, az 0,3.', M('f', 'f_l0_0'), valasz(`${P(3, 5)} · ${P(2, 4)} = ${P(6, 20)} = <b>0,3</b>`)),
      S('És egy piros, egy kék? Ez két útvonal: piros-kék vagy kék-piros. A különböző útvonalakat összeadjuk: 0,3 meg 0,3, az 0,6.', M('f', 'f_l0_1', 'f_l1_0', 'f_l1_1'), sor('green', '3', 'vegyes: 0,3 + 0,3 = 0,6')),
      S('Jegyezd meg: az út mentén szorzunk, az utakat összeadjuk.', kiemelt('purple', 'Fadiagram', 'egy út mentén <b>szorzunk</b>,\na különböző utakat <b>összeadjuk</b>')),
    ] },
    // 13
    { kicker: 'Kiválasztás', title: 'Többet egyszerre: kombináció', steps: [
      S('Egy 14 fős szakkörön 8 lány és 6 fiú van. Három embert sorsolnak ki. Mennyi az esélye, hogy mindhárom lány?', TR('u', F14, '8 lány és 6 fiú egy dobozban'), sor('blue', '?', '8 lány, 6 fiú;   3 embert sorsolnak')),
      S('A sorrend nem számít, csak az, kik a kiválasztottak. A 14-ből 3-at 364-féleképpen lehet kiválasztani.', OSSZ(`${alatt(14, 3)} = 364`)),
      S('Kedvező, ha mind a hármat a 8 lányból választjuk: ez 56.', KEDV(`${alatt(8, 3)} = 56`)),
      S('56 osztva 364-gyel, körülbelül 0,154.', valasz(`${P(56, 364)} ≈ <b>0,154</b>`)),
      S('Ellenőrizzük a fa módszerével: nyolc tizennegyedszer hét tizenharmadszor hat tizenketted, ez is 0,154.', telj(ELL(`${P(8, 14)} · ${P(7, 13)} · ${P(6, 12)} ≈ 0,154`))),
    ] },
    // 14
    { kicker: 'Kiválasztás', title: 'Számít a sorrend?', steps: [
      S('Gyakori kérdés: figyelembe kell venni a sorrendet? Vegyük megint a 3 piros és 2 kék golyót! Kettőt húzunk visszatevés nélkül, mindkettő piros.', sor('blue', '?', '3 piros, 2 kék;   két piros, visszatevés nélkül')),
      S('Számoljunk sorrend nélkül! Összesen 5 alatt a 2, vagyis 10. Kedvező 3 alatt a 2, vagyis 3. A hányados 0,3.', sor('green', '1', `sorrend nélkül:   ${alatt(3, 2)} : ${alatt(5, 2)} = 3 : 10 = 0,3`)),
      S('Most sorrenddel! Összesen 5-ször 4, vagyis 20. Kedvező 3-szor 2, vagyis 6. A hányados ugyanúgy 0,3.', sor('purple', '2', 'sorrenddel:   (3 · 2) : (5 · 4) = 6 : 20 = 0,3')),
      S('Mindkettő jó! Egy a fontos: fent és lent ugyanúgy számolj.', eredmeny('Számlálóban és nevezőben ugyanaz a szabály!')),
      S('Ha fent sorrend nélkül 3-at, lent sorrenddel 20-at írsz, 0,15 lesz, és ez hibás.', jegyzet('3 : 20 = 0,15? Fent sorrend nélkül, lent sorrenddel: hibás!')),
    ] },
    // 15
    { kicker: 'Táblázat', title: 'Véletlenül választott ember', steps: [
      S('Egy 30 fős osztályban mindenki angolt vagy németet tanul. Véletlenül kiválasztunk egy diákot. Mennyi az esélye, hogy angolos fiú?', TR('t', F15, 'kétszempontos táblázat: lány 11, 5; fiú 9, 5; összesen 20, 10, 30'), sor('blue', '?', 'angolos fiú?')),
      S('Angolos fiúból 9 van, a diákok száma 30. Ez 0,3.', SZIN('t', [['h2_1', 'zold']]), valasz(`${P(9, 30)} = <b>0,3</b>`)),
      S('És ha a kérdés ez: egy véletlenül választott fiú mekkora eséllyel angolos?', sor('purple', '?', 'egy véletlenül választott <b>fiú</b> angolos?')),
      S('Most csak a fiúk közül választunk! Az összes eset 14, tehát kilenc tizennegyed, körülbelül 0,643.', SZIN('t', [['h2_3', 'sarga']]), sor('purple', '2', `${P(9, 14)} ≈ 0,643`)),
      S('Mindig olvasd el, kik közül választunk! Az a nevező.', telj(jegyzet('„A fiúk közül…” ⟶ a nevező a fiúk száma, nem a 30!'))),
    ] },
    // 16
    { kicker: 'Döntsd el!', title: 'Négy állítás', steps: [
      S('Négy állítás jön, dönts mindig te először! Az első: ha ötször fejet dobtam, a hatodik dobásnál az írás esélyesebb. Az érme nem emlékszik, az esély marad egyketted. Hamis.', hamis('öt fej után az írás esélyesebb')),
      S('A második: két kockával dobva az összeg ugyanakkora eséllyel 2, mint 12. Mindkettő egyetlen mező, egy harminchatod. Ez igaz.', igaz('két kocka: P(összeg 2) = P(összeg 12)')),
      S('A harmadik: egy esemény valószínűsége lehet 1,2. A kedvező esetek az összes közül valók, ezért 1-nél nagyobb nem lehet. Hamis.', hamis('a valószínűség lehet 1,2')),
      S('A negyedik: holnap vagy esik, vagy nem esik, tehát az eső esélye 50 százalék. Két eset van, de nem egyforma eséllyel. Hamis.', hamis('vagy esik, vagy nem ⟶ 50%')),
      S('Az utolsó ugyanaz a csapda, mint a két érme: az esetek számából csak akkor lesz valószínűség, ha egyformán esélyesek.', jegyzet('Két lehetőség ≠ 50–50 százalék!')),
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) Két kockával dobsz. Mennyi az esélye, hogy a dobott számok szorzata legalább 20? b) Egy dobozban 4 piros és 6 fehér golyó van, kettőt húzol visszatevés nélkül. Mennyi az esélye, hogy mindkettő piros? c) És mennyi, ha az elsőt visszateszed? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  Két szabályos kockával dobsz. Mennyi a valószínűsége, hogy a dobott számok szorzata legalább 20?\nb)  Egy dobozban 4 piros és 6 fehér golyó van. Kettőt húzol visszatevés nélkül. Mennyi a valószínűsége, hogy mindkettő piros?\nc)  Mennyi ez a valószínűség, ha az első golyót visszateszed?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Megoldás: kockák és golyók', steps: [
      S('Nézzük! a) Összesen 36 számpár van. Legalább 20-as szorzat: 4-szer 5, 4-szer 6, 5-ször 5, 5-ször 6, 6-szor 6, és a fordítottjaik.', TR('k', K('szorzat'), 'két kocka táblázata a szorzatokkal', 580), SZIN('k', V.jelol((a, b) => a * b >= 20)), sor('green', 'a', 'kedvező: 8 mező')),
      S('8 osztva 36-tal, körülbelül 0,222.', sor('green', 'a', `${P(8, 36)} = ${P(2, 9)} ≈ 0,222`)),
      S('b) Négytizedszer háromkilenced, az körülbelül 0,133.', sor('purple', 'b', `${P(4, 10)} · ${P(3, 9)} ≈ 0,133`)),
      S('c) Visszatevéssel négytizedszer négytized, az 0,16. Egy kicsit több, mert nem fogyott el egy piros.', sor('blue', 'c', `${P(4, 10)} · ${P(4, 10)} = 0,16`)),
      S('Ha az a) részben 5 jött ki 8 helyett, akkor a fordított párokat felejtetted ki.', telj(valasz('a) <b>≈ 0,222</b>      b) <b>≈ 0,133</b>      c) <b>0,16</b>'))),
    ] },
    // 19
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! A valószínűség a kedvező esetek száma osztva az összes eset számával, ha az esetek egyformán esélyesek.', sor('blue', '1', 'P = kedvező : összes   (egyformán esélyes esetek!)')),
      S('Két kockánál 36 számpár van, és a 4-5 meg az 5-4 két külön eset.', sor('green', '2', 'két kocka: 36 számpár, 4-5 ≠ 5-4')),
      S('A fán egy út mentén szorzunk, a különböző utakat összeadjuk.', sor('purple', '3', 'fa: út mentén szorzás, utak között összeadás')),
      S('Kiválasztásnál számlálóban és nevezőben ugyanúgy bánj a sorrenddel!', sor('amber', '4', 'fent és lent ugyanaz a szabály')),
      S('A végén mindig nézd meg: 0 és 1 közé esik, és hihető? A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', eredmeny('Összes – kedvező – hányados. Ennyi! 💪')),
    ] },
  ],
};
