// Érettségi · 16. Valószínűség · 16.1 Klasszikus valószínűség · FELADATMEGOLDÁS (középszint)
// 9 hivatalos (OH) feladat: érmék, két kocka, véletlen szám, kiválasztás kombinációval; a pontozás a javítási-értékelési útmutatókból való.
// Az elmélet a párjában van: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23.
const { sor, kiemelt, jegyzet, eredmeny, valasz, pontok, rekesz, ir, alatt, V, D, telj, S, KARTYA, TR, SZ, M, SZIN, P, OSSZ, KEDV, ELL, OTLET, MIT, KEZD, SZUNET } = require('../../kozos16');

const E1 = V.ermek(['FFF', 'FFI', 'FIF', 'IFF', 'FII', 'IFI', 'IIF', 'III'], { osz: 2, s: 50 });
const E2 = V.ermek(['FFII', 'FIFI', 'FIIF', 'IFFI', 'IFIF', 'IIFF'], { osz: 1, s: 52, r: true });
const K = (mezo, sorNev, oszNev) => V.kockak({ mezo, sor: sorNev || '1. dobás', oszlop: oszNev || '2. dobás', cs: 66 });

module.exports = {
  id: 'erettsegi_16_1_klasszikus_valoszinuseg_feladatmegoldas',
  course: 'Érettségi · 16. Valószínűség',
  lesson: 'Klasszikus valószínűség – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Ma a klasszikus valószínűséget gyakoroljuk, eredeti érettségi feladatokon.', show: { t: 'nev', at: 0.1 } },
    { say: 'De előbb egy fejtörő! Lottózol, 90 számból ötöt jelölsz. Melyik szelvény nyer nagyobb eséllyel: az 1, 2, 3, 4, 5, vagy a 7, 23, 41, 58, 84?', show: [{ t: 'emojik', e: ['🎟️', '🍀'], at: 0.1 }, { t: 'iras', text: '1, 2, 3, 4, 5   vagy   7, 23, 41, 58, 84', at: 0.55 }] },
    { say: 'Te melyiket tennéd meg? Dönts, és figyelj! A válasz a videóban lesz.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.6 }] },
    { say: 'Kilenc feladat jön, összesen 34 pontért: érmék, két kocka, véletlen számok, és a végén a sorsolás.',
      show: { t: 'temak', cim: '📋 9 feladat, 34 pont', items: [{ html: 'Érmék', szo: 'érmék' }, { html: 'Két kocka', szo: 'kocka' }, { html: 'Véletlen számok', szo: 'számok' }, { html: 'Sorsolás, kiválasztás', szo: 'sorsolás' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · 16. Valószínűség · 16.1', title: 'Klasszikus valószínűség – érettségi feladatok', steps: [] },
    // 2–3
    { kicker: '1. feladat', title: 'Három érme', steps: [
      KARTYA('Az első feladat 2022 májusából való, 2 pontért. Feldobunk három szabályos pénzérmét. Mennyi a valószínűsége, hogy a három érmével azonosat dobunk?',
        1, 1, '2022. május · I. rész, 12. feladat', 2, 'Feldobunk három szabályos pénzérmét. Határozza meg annak a valószínűségét, hogy a három pénzérmével azonosat dobunk (mindhárommal fejet, vagy mindhárommal írást)!'),
    ] },
    { kicker: '1. feladat', title: '1. megoldás: nyolc eset', steps: [
      S('Minden érme kétféle lehet, tehát az összes eset 2-ször 2-ször 2, vagyis 8.', TR('e', E1, 'három érme nyolc kimenetele', 470), OSSZ('2 · 2 · 2 = 8')),
      S('Kedvező a három fej és a három írás. Ez 2 eset.', SZIN('e', [['h0', 'zold'], ['h7', 'zold']]), KEDV('FFF és III:   2')),
      S('2 osztva 8-cal, az egynegyed.', valasz(`${P(2, 8)} = ${P(1, 4)} = <b>0,25</b>`)),
      S('Gyors ellenőrzés: az első érme bármi lehet, a másik kettőnek kell egyeznie vele. Egyketted szorozva egyketteddel, az egynegyed.', telj(ELL(`1 · ${P(1, 2)} · ${P(1, 2)} = ${P(1, 4)}`))),
      S('Tipikus hiba: csak a három fejet számolják, és egynyolcadot írnak. Olvasd el a zárójelet is a feladatban!', telj(jegyzet('1/8? A három írás is kedvező!'))),
    ] },
    // 4–5
    { kicker: '2. feladat', title: 'Négy különböző érme', steps: [
      KARTYA('A második 2026 októberéből való, 4 pontért. Egy 10, egy 20, egy 50 és egy 100 forintos érmét egyszerre feldobunk. Mennyi a valószínűsége, hogy két fejet és két írást dobunk?',
        2, 1, '2026. október · I. rész, 12. feladat', 4, 'Egy 10 Ft-os, egy 20 Ft-os, egy 50 Ft-os és egy 100 Ft-os pénzérmét egyszerre feldobunk. Határozza meg annak a valószínűségét, hogy két fejet és két írást dobunk! Megoldását részletezze!'),
    ] },
    { kicker: '2. feladat', title: '2. megoldás: melyik kettő a fej?', steps: [
      S('Négy érme, mindegyik kétféle. Az összes eset 2 a negyediken, vagyis 16.', TR('e', E2, 'a hat kedvező eset: két fej, két írás', 340), OSSZ('2<sup>4</sup> = 16')),
      S('A kedvezőnél azt kell kiválasztani, melyik két érme legyen fej. 4 alatt a 2, ez 6. Itt fel is sorolom őket.', M('e', 's0', 's1', 's2', 's3', 's4', 's5'), KEDV(`${alatt(4, 2)} = 6`)),
      S('6 osztva 16-tal, az 0,375.', valasz(`${P(6, 16)} = ${P(3, 8)} = <b>0,375</b>`)),
      S('Pontozás: az összes eset 1 pont, a kedvező 2, a valószínűség 1.', pontok('összes: 1 + kedvező: 2 + valószínűség: 1')),
      S('Vigyázz! Fejből lehet 0, 1, 2, 3 vagy 4, ez öt eset, de nem egyformán esélyesek. Az egyötöd tehát hibás.', telj(jegyzet('0, 1, 2, 3, 4 fej ⟶ 1/5? Nem egyformán esélyesek!'))),
    ] },
    // 6–7
    { kicker: '3. feladat', title: 'A szorzat 6', steps: [
      KARTYA('A harmadik 2022 októberéből való, 3 pontért. Egy szabályos dobókockával kétszer dobunk. Mennyi a valószínűsége, hogy a két dobott szám szorzata 6?',
        3, 1, '2022. október · I. rész, 12. feladat', 3, 'Egy szabályos dobókockával kétszer dobunk. Mennyi a valószínűsége annak, hogy a két dobott szám szorzata 6 lesz? Megoldását részletezze!'),
    ] },
    { kicker: '3. feladat', title: '3. megoldás: a táblázat', steps: [
      S('Két dobás, 6-szor 6, vagyis 36 egyformán esélyes számpár.', TR('k', K('szorzat'), 'két dobás szorzattáblázata', 580), OSSZ('6 · 6 = 36')),
      S('Hol lesz a szorzat 6? 1-szer 6, 2-szer 3, és fordítva: 3-szor 2, 6-szor 1. Ez 4 eset.', SZIN('k', V.jelol((a, b) => a * b === 6)), KEDV('1-6,  2-3,  3-2,  6-1:   4')),
      S('4 osztva 36-tal, egykilenced, körülbelül 0,111.', valasz(`${P(4, 36)} = ${P(1, 9)} ≈ <b>0,111</b>`)),
      S('Összes eset, kedvező eset, hányados: 1-1-1 pont.', telj(pontok('összes: 1 + kedvező: 1 + valószínűség: 1'))),
      S('Tipikus hiba: csak az 1-6 és a 2-3 párt számolják. A dobásoknak sorrendje van!', telj(jegyzet('2/36? Az 1-6 és a 6-1 két külön eset!'))),
    ] },
    // 8–9
    { kicker: '4. feladat', title: 'Kék a piros ellen', steps: [
      KARTYA('A negyedik 2023 májusából való, 4 pontért. Egy kék és egy piros kockával dobunk. Mennyi a valószínűsége, hogy a kék kockával nagyobbat dobunk, mint a pirossal?',
        4, 2, '2023. május · I. rész, 12. feladat', 4, 'Egy kék és egy piros szabályos dobókockával dobva mennyi a valószínűsége annak, hogy a kék kockával nagyobb számot dobunk, mint a pirossal? Válaszát indokolja!'),
    ] },
    { kicker: '4. feladat', title: '4. megoldás: a szimmetria', steps: [
      S('Az összes eset megint 36.', TR('k', K((a, b) => a > b ? 'K' : a < b ? 'P' : '=', 'kék', 'piros'), 'melyik kocka mutat nagyobbat: kék, piros vagy egyenlő', 520), OSSZ('36')),
      S('Jelöld be, hol nagyobb a kék! Ha a kék 2, egy jó eset van, ha 3, akkor kettő, és így tovább. 1 meg 2 meg 3 meg 4 meg 5, az 15.', SZIN('k', V.jelol((a, b) => a > b)), KEDV('1 + 2 + 3 + 4 + 5 = 15')),
      S('15 osztva 36-tal, körülbelül 0,417.', valasz(`${P(15, 36)} = ${P(5, 12)} ≈ <b>0,417</b>`)),
      S('Van egy szép másik út is! Döntetlen 6-szor van. A maradék 30 eset fele-fele a kéké és a pirosé: 15-15.', sor('purple', '2', 'másképp: (36 − 6) : 2 = 15')),
      S('Az összes eset 1, a kedvező 2, a hányados 1 pont. Tipikus hiba az egyketted: a döntetleneket felejtik ki.', telj(pontok('összes: 1 + kedvező: 2 + valószínűség: 1')), telj(jegyzet('1/2? És a hat döntetlen?'))),
    ] },
    // 10–11
    { kicker: '5. feladat', title: 'Legalább 4 a különbség', steps: [
      KARTYA('Az ötödik 2026 májusából való, 4 pontért. Két kockával egyszerre dobunk. Mennyi a valószínűsége, hogy a két szám között legalább 4 lesz a különbség?',
        5, 2, '2026. május · I. rész, 12. feladat', 4, 'Két szabályos dobókockával egyszerre dobunk. Határozza meg annak a valószínűségét, hogy a két dobott szám között legalább 4 lesz a különbség! Válaszát indokolja!'),
    ] },
    { kicker: '5. feladat', title: '5. megoldás: két sarok', steps: [
      S('Összes eset: 36. A táblázatba most a különbségeket írtam.', TR('k', K('kulonbseg', '1. kocka', '2. kocka'), 'két kocka táblázata a különbségekkel', 520), OSSZ('36')),
      S('A „legalább 4” azt jelenti: 4 vagy 5. Nagyobb különbség nem is lehet, mert 6 mínusz 1 az 5.', OTLET('legalább 4   ⟶   4 vagy 5')),
      S('Ezek a két sarokban vannak: 1-5, 1-6, 2-6, és a fordítottjaik. Összesen 6.', SZIN('k', V.jelol((a, b) => Math.abs(a - b) >= 4)), KEDV('1-5,  1-6,  2-6,  5-1,  6-1,  6-2:   6')),
      S('6 osztva 36-tal, egyhatod, körülbelül 0,167.', valasz(`${P(6, 36)} = ${P(1, 6)} ≈ <b>0,167</b>`)),
      S('Itt is 1, 2 és 1 pont a felosztás. Tipikus hiba: csak a pontosan 4-et számolják, és az 5-ös különbség kimarad.', telj(pontok('összes: 1 + kedvező: 2 + valószínűség: 1')), telj(jegyzet('„Legalább 4”: az 5 is jó!'))),
    ] },
    // 12–13
    { kicker: '6. feladat', title: 'Csupa különböző számjegy', steps: [
      KARTYA('A hatodik 2021 májusából való, 4 pontért. A háromjegyű pozitív egész számok közül véletlenszerűen kiválasztunk egyet. Mennyi a valószínűsége, hogy a számjegyei különbözők?',
        6, 2, '2021. május · I. rész, 12. feladat', 4, 'A háromjegyű pozitív egész számok közül véletlenszerűen kiválasztunk egyet. Mennyi annak a valószínűsége, hogy a kiválasztott szám számjegyei különbözők? Megoldását részletezze!'),
    ] },
    { kicker: '6. feladat', title: '6. megoldás: helyről helyre', steps: [
      S('A háromjegyű számok 100-tól 999-ig tartanak. Ez 9-szer 10-szer 10, vagyis 900 szám.', OSSZ('9 · 10 · 10 = 900')),
      S('Kedvező: a százas helyen nem állhat nulla, ez 9 lehetőség. A tízesnél a nulla már jó, de az első jegy nem: megint 9. Az egyesnél 8 marad.', rekesz('k', ['százas', 'tízes', 'egyes']), ir('k', [[0, 9], [1, 9], [2, 8]], '= 648 kedvező')),
      S('648 osztva 900-zal, pontosan 0,72.', valasz(`${P(648, 900)} = <b>0,72</b>`)),
      S('Az összes eset 1 pont, a kedvező 2, a valószínűség 1.', pontok('összes: 1 + kedvező: 2 + valószínűség: 1')),
      S('Tipikus hiba: 9-szer 8-szor 7. A nullát ne felejtsd ki a második és a harmadik helyről!', jegyzet('9 · 8 · 7? A 0 a tízes és az egyes helyen állhat!')),
    ] },
    // 14–15
    { kicker: '7. feladat', title: 'Kettővel igen, hárommal nem', steps: [
      KARTYA('A hetedik már a második részből való, 2026 májusából, 4 pontért. A H alaphalmaz az 50-nél kisebb pozitív egész számok halmaza. Véletlenszerűen kiválasztunk egyet. Mennyi a valószínűsége, hogy 2-vel osztható, de 3-mal nem?',
        7, 2, '2026. május · II. rész, 14. c)', 4, 'Legyen a H alaphalmaz az 50-nél kisebb pozitív egész számok halmaza.\nc)  A H elemei közül véletlenszerűen kiválasztunk egyet. Határozza meg annak a valószínűségét, hogy a kiválasztott szám 2-vel osztható lesz, de 3-mal nem!'),
    ] },
    { kicker: '7. feladat', title: '7. megoldás: kivonással', steps: [
      S('50-nél kisebb: ez 1-től 49-ig tart, tehát 49 szám van, nem 50!', OSSZ('1, 2, …, 49   ⟶   49')),
      S('2-vel osztható: 2, 4, és így tovább 48-ig. Ez 24 szám.', sor('purple', '1', '2-vel osztható: 48 : 2 = 24')),
      S('Ezekből ki kell venni a 3-mal is oszthatókat, vagyis a 6 többszöröseit. 6-tól 48-ig 8 ilyen van.', sor('red', '2', '6-tal osztható: 48 : 6 = 8')),
      S('24 mínusz 8, az 16 kedvező szám. 16 osztva 49-cel, körülbelül 0,327.', KEDV('24 − 8 = 16'), valasz(`${P(16, 49)} ≈ <b>0,327</b>`)),
      S('Összes 1, kedvező 2, valószínűség 1 pont. Tipikus hiba: 50 a nevezőben, vagy 24-ből az összes 3-mal oszthatót, a 16-ot vonják ki.', pontok('összes: 1 + kedvező: 2 + valószínűség: 1'), jegyzet('„50-nél kisebb”: az 50 nincs benne!')),
    ] },
    // 16–17
    { kicker: '8. feladat', title: 'Két háromszög', steps: [
      KARTYA('A nyolcadik 2022 októberéből, a második részből való, 4 pontért. Az asztalon 36 papír sokszög van, közülük 27 háromszög. Kettőt választunk visszatevés nélkül. Mennyi a valószínűsége, hogy mindkettő háromszög?',
        8, 2, '2022. október · II. rész, 18. b)', 4, 'Az asztalon összesen 36 darab színes papír sokszög van, egy részük háromszög alakú, a többi négyszög alakú. … 27 [sokszög] háromszög alakú.\nA 36 sokszögből véletlenszerűen kiválasztunk kettőt (visszatevés nélkül).\nb)  Mennyi a valószínűsége annak, hogy mindkét választott sokszög háromszög?'),
    ] },
    { kicker: '8. feladat', title: '8. megoldás: két út', steps: [
      S('Első út: kombinációval. 36-ból kettőt 630-féleképpen választhatunk.', OSSZ(`${alatt(36, 2)} = 630`)),
      S('Két háromszöget a 27-ből 351-féleképpen.', KEDV(`${alatt(27, 2)} = 351`)),
      S('351 osztva 630-cal, körülbelül 0,557.', valasz(`${P(351, 630)} ≈ <b>0,557</b>`)),
      S('Második út: egymás után húzunk. Az első 27 a 36-ból, a második 26 a 35-ből. A szorzat ugyanannyi.', sor('purple', '2', `másképp:   ${P(27, 36)} · ${P(26, 35)} ≈ 0,557`)),
      S('Mind a négy lépésért 1-1 pont jár. Tipikus hiba: a második húzásnál is 27 harminchatodot írnak, pedig nem tettük vissza!', pontok('4 lépés: 1 + 1 + 1 + 1'), jegyzet('27/36 · 27/36? Ez a visszatevéses húzás!')),
    ] },
    // 18
    { kicker: 'A fejtörő', title: 'A videó eleji kérdés: a lottó', steps: [
      S('És itt a videó eleji kérdés! 1, 2, 3, 4, 5, vagy 7, 23, 41, 58, 84: melyik nyer nagyobb eséllyel?', sor('blue', '?', '1, 2, 3, 4, 5   vagy   7, 23, 41, 58, 84')),
      S('Az összes lehetséges húzás 90 alatt az 5, majdnem 44 millió.', OSSZ(`${alatt(90, 5)} = 43 949 268`)),
      S('Mindkét szelvényhez pontosan egyetlen kedvező húzás tartozik. Tehát teljesen egyforma az esélyük!', valasz(`mindkettő: ${P(1, '43 949 268')}`)),
      S('Az 1, 2, 3, 4, 5 azért tűnik lehetetlennek, mert szabályos. De a másik öt szám pont ugyanilyen ritka, csak nem feltűnő.', MIT('a gép nem tudja, mi a „szabályos”')),
      S('Egy különbség mégis van: a szabályos számokat sokan megjátsszák, így nyerés esetén többfelé oszlana a pénz.', jegyzet('Az esély egyforma, a nyeremény talán nem!')),
    ] },
    // 19–20
    { kicker: '9. feladat', title: 'Telek egy forintért', steps: [
      KARTYA('Az utolsó feladat 2023 májusából való, 5 pontért. 14 család jelentkezik 12 telekre, ezért kisorsolják a 12 nyertest. Mennyi a valószínűsége, hogy a Kovács és a Szabó család is a nyertesek között lesz?',
        9, 3, '2023. május · II. rész, 18. c)', 5, 'Az akcióra végül 14 család jelentkezik (köztük a Kovács és a Szabó család), ezért a 14 család közül sorsolják ki a 12 nyertest.\nc)  Számítsa ki annak a valószínűségét, hogy a Kovács és a Szabó család is a nyertesek között lesz!'),
    ] },
    { kicker: '9. feladat', title: '9. megoldás: kik a nyertesek?', steps: [
      S('A 14 családból 12 nyertest 14 alatt a 12-féleképpen lehet kisorsolni. Ez 91.', OSSZ(`${alatt(14, 12)} = 91`)),
      S('Ha a Kovács és a Szabó család már biztosan nyer, a maradék 12 családból kell még 10 nyertes. Ez 66.', KEDV(`${alatt(12, 10)} = 66`)),
      S('66 osztva 91-gyel, körülbelül 0,725.', valasz(`${P(66, 91)} ≈ <b>0,725</b>`)),
      S('Ügyes trükk: sorsold ki inkább a 2 vesztest! 14 alatt a 2, az is 91. Kedvező, ha mindkét vesztes a másik 12 közül való: 12 alatt a 2, az 66.', sor('purple', '2', `a 2 vesztessel:   ${alatt(12, 2)} : ${alatt(14, 2)} = 66 : 91`)),
      S('Összes eset 2, kedvező 2, hányados 1 pont. Tipikus hiba: 12 alatt a 12-t írnak kedvezőnek, pedig két hely már foglalt.', pontok('összes: 2 + kedvező: 2 + valószínűség: 1'), jegyzet('Két hely már foglalt: 12-ből csak 10-et választunk!')),
    ] },
    // 21
    { kicker: 'Gyakorlás', title: 'További gyakorlásra', steps: [
      S('Ha még gyakorolnál, itt vannak további érettségi feladatok, az eredményükkel együtt. Először a kockák.', sor('blue', '🎲', '2021. okt. 12.: 1/12      2024. okt. 12.: 7/36      2025. máj. 12.: 1/6')),
      S('Kocka és érme vegyesen.', sor('amber', '🪙', '2023. okt. 12.: 3/8      2024. máj. 12.: 5/9')),
      S('Két rövidebb feladat 2020-ból.', sor('green', '🔢', '2020. máj. 12.: 1/3      2020. okt. 12.: 5/6')),
      S('És a második részből, kicsit nehezebbek.', sor('purple', '★', '2021. okt. 18. c): ≈ 0,054      2026. okt. 15. c): ≈ 0,183      2026. okt. 18. c): 0,2')),
      S('A feladatlapokat az Oktatási Hivatal oldalán ingyen megtalálod.', jegyzet('Előbb oldd meg, csak utána nézd meg az eredményt!')),
    ] },
    // 22
    { kicker: 'Házi kihívás', title: 'Házi kihívás 🏠', steps: [
      S('A házi kihívás! a) Két kockával dobsz. Mennyi az esélye, hogy az összeg prímszám? b) 5 lány és 4 fiú közül hármat sorsolnak ki. Mennyi az esélye, hogy pontosan 2 lány lesz köztük?',
        telj({ t: 'feladat', n: 0, szint: 3, html: 'a)  Két szabályos dobókockával dobsz. Mennyi a valószínűsége, hogy a dobott számok összege prímszám?\nb)  5 lány és 4 fiú közül hármat sorsolnak ki. Mennyi a valószínűsége, hogy pontosan 2 lány lesz köztük?' })),
      S('Segítség: az a) részben a 2, 3, 5, 7 és 11 összegeket keresd! A b) részben a fiút is ki kell választani. Az eredményt itt látod, de előbb próbáld meg egyedül!', telj(OTLET('a)  2, 3, 5, 7, 11      b)  2 lány <b>és</b> 1 fiú')), telj(jegyzet('Eredmény: a) 15/36 ≈ 0,417;   b) 40/84 ≈ 0,476'))),
    ] },
    // 23
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Mindig írd le külön az összes esetet, a kedvezőt és a hányadost, mert mindegyikért pont jár.', sor('blue', '1', 'összes – kedvező – hányados: külön sorba!')),
      S('Két kockánál rajzolj táblázatot, és figyelj a fordított párokra!', sor('green', '2', 'két kocka: 6 × 6-os táblázat, 1-6 ≠ 6-1')),
      S('Véletlen számoknál pontosan számold meg, hány szám van összesen!', sor('amber', '3', '50-nél kisebb: 49;   háromjegyű: 900')),
      S('Sorsolásnál kombináció, vagy egymás utáni húzás: mindkettő jó, csak ne keverd őket!', sor('purple', '4', 'sorsolás: kombináció vagy szorzás')),
      S('Ügyes voltál! A következő videókban az ellentett esemény és a „legalább egy” típusú feladatok jönnek. Szia!', eredmeny('Számold össze okosan, és tiéd a pont! 💪')),
    ] },
  ],
};
