// Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek · 6.1 Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok · EMELT SZINTŰ FELADATMEGOLDÁS
// Hat hivatalos (OH) emelt szintű feladatrész (29 pont), a pontozás a javítási-értékelési útmutatókból; egy saját, emelt szintű
// paraméteres gyakorló feladat és a házi kihívás. Az emelt tananyag példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23.
const { sor, lev, jegyzet, eredmeny, valasz, feladat, pontok, fej, tabla, tort, SZUNET } = require('../../../../engine/elemek');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
// levezetés: relációjelek
const NA = { jel: '&gt;' }, NE = { jel: '≥' }, LE = { jel: '≤' };
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const O4 = '1.1fr 1fr 1.3fr 1.6fr';

module.exports = {
  id: 'erettsegi_6_1_emelt_elsofoku_egyenletek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Elsőfokú egyenletek – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megnézted az elsőfokú egyenletek emelt szintű eszközeit. Most hat emelt szintű érettségi feladat jön, 29 pont, és egy paraméteres gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy csiga egy 10 méter mély kút aljáról mászik felfelé. Nappal 3 métert mászik, éjjel 2 métert visszacsúszik. Hányadik napon ér ki? Nem a tizediken! A második feladat után megkapod a választ.',
      show: [{ t: 'iras', text: '🐌 nappal +3 m, éjjel −2 m', at: 0.2 }, { t: 'iras', text: 'kút: 10 m', at: 0.5 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Lesz keverés, átlag, egy doboz és egy kávé, fogyasztás, futás, és a végén paraméter.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Arány és átlag', szo: 'keverés' }, { html: 'Képletből egyenlet', szo: 'kávé' },
        { html: 'Fogyasztás és futás', szo: 'fogyasztás' }, { html: 'Paraméter', szo: 'paraméter' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6.1', title: 'Elsőfokú egyenletek – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Lisztkeverés', steps: [
      KARTYA('Az első 2022 májusából. Flóra 5 a 4-hez arányban kever búzalisztet és rozslisztet. Eredetileg 450 gramm búzalisztet és 400 gramm rozslisztet kevert, aztán összesen 500 gramm lisztet adott hozzá, és így lett jó az arány. A hozzáadott lisztből hány gramm volt a búzaliszt?', 1, 1, '2022. május · emelt szint, II. rész, 7. a)', 3,
        'Flóra kétfajta lisztből süt kenyeret. A kenyérhez a recept alapján <b>5 : 4</b> arányban kell búzaliszt és rozsliszt. Eredetileg <b>450 gramm</b> búzalisztet és <b>400 gramm</b> rozslisztet kevert össze, de további, összesen <b>500 gramm</b> liszt hozzáadásával sikerült elérnie a recept által előírt arányt.\nA hozzáadott 500 gramm lisztből hány gramm volt a búzaliszt?'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Legyen x a hozzáadott búzaliszt grammban. A rozsliszt a maradék: 500 mínusz x.', show: sor('blue', '•', 'búza: 450 + x,      rozs: 400 + (500 − x) = 900 − x') },
      { say: 'Az arány 5 a 4-hez. Ez egy törtes egyenlet. Szorzok mindkét nevezővel, vagyis keresztbe szorzok.', show: lev(T('450 + x', '900 − x'), T('5', '4'), '· 4(900 − x)') },
      { say: '4-szer 450 plusz x egyenlő 5-ször 900 mínusz x. Felbontom a zárójeleket.', show: lev('4(450 + x)', '5(900 − x)', 'zárójelbontás') },
      { say: '1800 plusz 4x egyenlő 4500 mínusz 5x. Hozzáadok 5x-et, és kivonok 1800-at.', show: lev('1800 + 4x', '4500 − 5x', '+ 5x,   − 1800') },
      { say: '9x egyenlő 2700. Osztok 9-cel: x egyenlő 300.', show: [lev('9x', '2700', ': 9'), lev('x', '300')] },
      { say: 'Ellenőrzés: 750 gramm búza és 600 gramm rozs. 750 per 600 egyszerűsítve 5 per 4.', show: ELL(`${T('750', '600')} = ${T('5', '4')}`) },
      { say: 'A hozzáadott lisztből 300 gramm volt a búzaliszt. Ez 3 pont: a jelölés, az egyenlet és a megoldás 1-1 pont.', show: [valasz('<b>300 g</b> búzaliszt'), pontok('búza és rozs x-szel: 1 + egyenlet: 1 + x = 300: 1')] },
      { say: 'Egyenlet nélkül is megy: összesen 1350 gramm, ennek 5 kilenced része, 750 gramm a búza. Ebből 450 már megvolt.', show: jegyzet(`Másképp: 1350 · ${T('5', '9')} = 750 g búza ⟶ 750 − 450 = 300 g`) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Csökkenő átlag', steps: [
      KARTYA('A második 2023 októberéből. Tomi tíz meccsen kapott értékeléseinek átlaga 6,3. A 11. meccs értékelése után az átlaga éppen a kapott értékelés tizedével csökkent. Hányas értékelést kapott?', 2, 1, '2023. október · emelt szint, I. rész, 3. c)', 3,
        'Tomi edzője mindegyik focimeccs után az 1–10-es skálán értékeli (egy-egy egész számmal) a játékosok teljesítményét. Tomi első tíz értékelésének az átlaga <b>6,3</b>.\nA 11. mérkőzésre kapott értékelés után Tomi átlaga a kapott értékelés <b>tizedével csökkent</b> az előző tíz mérkőzésének 6,3-es átlagához képest.\nHányas értékelést kapott Tomi a 11. mérkőzésen?'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Az első tíz értékelés összege 10-szer 6,3, az 63. Legyen x a 11. értékelés.', show: sor('blue', '•', '10 értékelés összege: 10 · 6,3 = 63;      a 11. értékelés: x') },
      { say: 'Az új átlag 63 plusz x per 11. Ez 6,3 mínusz x tized. A közös nevező 110, ezzel szorzok.', show: lev(T('63 + x', '11'), `6,3 − ${T('x', '10')}`, '· 110') },
      { say: 'A bal oldalon 10-szer 63 plusz x, a jobb oldalon 693 mínusz 11x.', show: lev('10(63 + x)', '693 − 11x', 'zárójelbontás') },
      { say: '630 plusz 10x egyenlő 693 mínusz 11x. Hozzáadok 11x-et, és kivonok 630-at.', show: lev('630 + 10x', '693 − 11x', '+ 11x,   − 630') },
      { say: '21x egyenlő 63. Osztok 21-gyel: x egyenlő 3.', show: [lev('21x', '63', ': 21'), lev('x', '3')] },
      { say: 'Ellenőrzés: 66 per 11 az 6. A régi átlag 6,3, ebből 0,3-et levonva szintén 6.', show: ELL(`${T('63 + 3', '11')} = 6,      6,3 − ${T('3', '10')} = 6`) },
      { say: 'Tomi 3-ast kapott a 11. meccsen. Ez 3 pont: az egyenlet, a rendezés és a megoldás 1-1 pont.', show: [valasz('Tomi <b>3</b>-ast kapott.'), pontok('egyenlet 1 + 630 + 10x = 693 − 11x: 1 + x = 3: 1')] },
      { say: 'Az útmutató azt is elfogadja, ha mind a tíz lehetséges értékelést kipróbálod. De az egyenlet gyorsabb.', show: jegyzet('Az 1–10 értékek kipróbálása is teljes pontot ér – de az egyenlet gyorsabb.') },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a csiga', steps: [
      { say: 'És itt a videó eleji kérdés! A csiga nappal 3 métert mászik, éjjel 2-t csúszik vissza. Egy teljes nap alatt tehát 1 métert halad.', show: sor('blue', '•', 'egy teljes nap (nappal + éjjel): +1 m') },
      { say: 'De vigyázz: amint a nappali mászás közben eléri a 10 métert, kint van, és már nem csúszik vissza! Az n-edik nap reggelén n mínusz 1 méteren van, és aznap 3 métert mászik.', show: [sor('purple', '•', 'az n-edik nap reggelén: n − 1 méteren van'), lev('(n − 1) + 3', '10', 'összevonás', NE)] },
      { say: 'Ez egy egyenlőtlenség: n plusz 2 legalább 10. Kivonok 2-t: n legalább 8.', show: [lev('n + 2', '10', '− 2', NE), lev('n', '8', null, NE)] },
      { say: 'A csiga a nyolcadik napon ér ki.', show: valasz('A <b>8.</b> napon ér ki.') },
      { say: 'Ellenőrzés: a 8. nap reggelén 7 méteren van, napközben 10 méterre ér. A 7. napon csak 6-ról 9-re jutott, az még kevés.', show: ELL('7. nap: 6 ⟶ 9 m (kevés),      8. nap: 7 ⟶ 10 m ✓') },
    ] },
    // 7
    { kicker: '3. feladat', title: 'A doboz magassága', steps: [
      KARTYA('A harmadik 2025 májusából. Felül nyitott, négyzet alapú dobozt készítünk. Az alaplap anyaga négyzetdeciméterenként 4, az oldallapoké 3 tallér, és összesen 300 tallér áll rendelkezésre. Legfeljebb mekkora lehet a doboz magassága, ha az alapélei 6 deciméteresek?', 3, 2, '2025. május · emelt szint, II. rész, 7. a)', 4,
        'Felül nyitott, négyzet alapú egyenes hasáb alakú tárolódobozt készítünk. A doboz alaplapjának anyagköltsége <b>4 tallér</b> négyzetdeciméterenként, az oldallapok anyagköltsége <b>3 tallér</b> négyzetdeciméterenként. Az egész doboz anyagköltségére összesen <b>300 tallér</b> áll rendelkezésre.\nLegfeljebb mekkora lehet a doboz magassága, ha alapélei <b>6 dm</b> hosszúak?'),
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Legyen m a magasság deciméterben. Az alaplap 6-szor 6, az 36 négyzetdeciméter, ez 4-szer 36, vagyis 144 tallér.', show: sor('blue', '•', 'alaplap: 6 · 6 = 36 dm²   ⟶   36 · 4 = 144 tallér') },
      { say: 'Négy oldallap van, mindegyik 6-szor m. Ez 24m négyzetdeciméter, 3 tallérjával 72m tallér.', show: sor('blue', '•', 'oldallapok: 4 · 6m = 24m dm²   ⟶   72m tallér') },
      { say: 'A „legfeljebb” egyenlőtlenséget jelent: a költség legfeljebb 300. Kivonok 144-et.', show: lev('144 + 72m', '300', '− 144', LE) },
      { say: '72m legfeljebb 156. Osztok 72-vel, ami pozitív, a jel marad. 156 per 72, egyszerűsítve 13 hatod.', show: [lev('72m', '156', ': 72,  a jel marad', LE), lev('m', `${T('156', '72')} = ${T('13', '6')}`, null, LE)] },
      { say: 'Ellenőrzés: ha m egyenlő 13 hatod, akkor 72-szer 13 hatod az 156, plusz 144, az pont 300.', show: ELL(`m = ${T('13', '6')} → 144 + 72 · ${T('13', '6')} = 144 + 156 = 300 tallér`) },
      { say: 'A doboz magassága legfeljebb 13 hatod deciméter, kb. 2,17 deciméter lehet. Ez 4 pont: a jelölés és az egyenlőtlenség 2, a megoldás 2 pont.', show: [valasz(`m ≤ ${T('13', '6')} dm ≈ <b>2,17 dm</b>`), pontok('jelölés és egyenlőtlenség: 2 + 144 + 72m ≤ 300, m ≤ 13/6: 2')] },
      { say: 'Ha egyenlőtlenség helyett egyenlettel számolsz, az útmutató szerint azért is jár a pont. De a „legfeljebb” szót a válaszban is írd le!', show: jegyzet('„Legfeljebb” ⟶ egyenlőtlenség; a válaszban: legfeljebb 13/6 dm.') },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Mekkora a szoba hőmérséklete?', steps: [
      KARTYA('A negyedik 2024 októberéből, egy képlettel. Egy 85 fokos kávé egy ismeretlen hőmérsékletű szobában 10 perc alatt 40 fokra hűl. Mekkora a szoba hőmérséklete?', 4, 2, '2024. október · emelt szint, I. rész, 2. c)', 4,
        'Amikor egy csésze forró folyadékot beviszünk egy szobába, akkor a folyadék hőmérsékletének változását jó közelítéssel – Newton lehűlési törvénye szerint – a következő képlet írja le:\nT(t) = H + (T(0) − H) · 2<sup>ct</sup>,\nahol T(t) a hőmérséklet t perc elteltével, H a szoba hőmérséklete, T(0) a folyadék kezdeti hőmérséklete, a kávéra jellemző c = <b>−0,209</b>. (A hőmérsékletet °C-ban mérjük.)\nEgy csésze <b>85 °C</b>-os kávét beviszünk egy ismeretlen hőmérsékletű szobába. <b>10 perc</b> alatt a kávé <b>40 °C</b>-ra hűl le. Határozza meg a szoba hőmérsékletét!'),
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Ijesztő képlet, de figyeld meg: az ismeretlen most a H, és a kitevőben csak számok vannak! Behelyettesítek: T 10 egyenlő 40, T 0 egyenlő 85, t egyenlő 10.', show: lev('40', 'H + (85 − H) · 2<sup>−0,209 · 10</sup>', '2<sup>−2,09</sup> ≈ 0,235') },
      { say: 'A hatványt számológéppel kiszámolom: 2 a mínusz 2,09-ediken, kb. 0,235. Ez már egy elsőfokú egyenlet H-ra! Felbontom a zárójelet.', show: lev('40', 'H + (85 − H) · 0,235', 'zárójelbontás') },
      { say: '40 egyenlő H plusz 19,975 mínusz 0,235H. A H-s tagokat összevonom: 0,765H.', show: [lev('40', 'H + 19,975 − 0,235H', 'összevonás'), lev('40', '0,765H + 19,975', '− 19,975')] },
      { say: 'Kivonok 19,975-öt: 20,025 egyenlő 0,765H. Osztok 0,765-del: H körülbelül 26,2 fok.', show: [lev('20,025', '0,765H', ': 0,765'), lev('26,2', 'H', null, { jel: '≈' })] },
      { say: 'Ellenőrzés: 26,2 plusz 58,8-szor 0,235, az kb. 26,2 plusz 13,8, vagyis 40.', show: ELL('26,2 + (85 − 26,2) · 0,235 ≈ 26,2 + 13,8 = 40 °C') },
      { say: 'A szoba hőmérséklete kb. 26,2 fok. A 4 pont: a behelyettesítés, a hatvány értéke, a rendezett egyenlet és az eredmény. Mértékegység nélkül pont jár le!', show: [valasz('A szoba kb. <b>26,2 °C</b>-os.'), pontok('behelyettesítés 1 + 0,235: 1 + 40 = 0,765H + 19,975: 1 + H ≈ 26,2 °C: 1')] },
    ] },
    // 11
    { kicker: '5. feladat', title: 'A fedélzeti számítógép', steps: [
      KARTYA('Az ötödik 2021 októberéből. Egy autó tankolás után 45 liter benzinnel indul, a városban 200 kilométert megy, 10 liter per 100 kilométeres fogyasztással. Utána egy 100 kilométeres kiránduláson vesz részt. A kirándulás végén a gép szerint 200 kilométerre elég a benzin. Mennyi volt a kiránduláson a fogyasztás?', 5, 3, '2021. október · emelt szint, I. rész, 2. b)', 6,
        'Margiték autójában a fedélzeti számítógép kiszámítja, hogy a tartályban lévő benzin még hány kilométerre elegendő (hátralévő távolság). A számításhoz a gép a legutolsó tankolás óta mért <b>átlagos fogyasztást</b> veszi alapul. A tankoláskor <b>45 liter</b> benzin volt a tartályban. A tankolás óta <b>200 km</b>-t tettek meg a városban, az átlagfogyasztás <b>10 liter/100 km</b> volt.\nEzután egy kiránduláson összesen <b>100 km</b>-t autóztak (tankolás nélkül). A kirándulás végén a kijelző szerint <b>200 km</b>-re elegendő benzin maradt.\nMennyi volt az autó 100 km-re vonatkozó átlagfogyasztása a kirándulás során?'),
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Készítsünk táblázatot! A városban 200 kilométeren 20 liter fogyott. A kiránduláson x liter. Eddig összesen 300 kilométer és 20 plusz x liter.', show: [fej(['', 'út (km)', 'benzin (l)', 'fogyasztás (l/100 km)'], O4), tabla(['város', '200', '20', '10'], O4), tabla(['kirándulás', '100', 'x', 'x'], O4), tabla(['eddig', '300', '20 + x', T('20 + x', '3')], O4)] },
      { say: 'A gép az eddigi átlaggal számol: 20 plusz x per 3 liter 100 kilométerenként. A tartályban 45 mínusz 20 mínusz x, vagyis 25 mínusz x liter maradt, és ez 200 kilométerre elég.', show: sor('blue', '•', 'a tartályban maradt: 45 − 20 − x = 25 − x liter, ez 200 km-re elég') },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: az egyenlet', steps: [
      { say: 'A 200 kilométer kétszer 100, ezért a maradék benzin fele jut 100 kilométerre: 25 mínusz x per 2. Ez ugyanaz az átlagfogyasztás, mint a 20 plusz x per 3. Szorzok 6-tal.', show: lev(T('20 + x', '3'), T('25 − x', '2'), '· 6') },
      { say: '2-szer 20 plusz x egyenlő 3-szor 25 mínusz x. Felbontom a zárójeleket.', show: lev('2(20 + x)', '3(25 − x)', 'zárójelbontás') },
      { say: '40 plusz 2x egyenlő 75 mínusz 3x. Hozzáadok 3x-et, és kivonok 40-et.', show: lev('40 + 2x', '75 − 3x', '+ 3x,   − 40') },
      { say: '5x egyenlő 35. Osztok 5-tel: x egyenlő 7.', show: [lev('5x', '35', ': 5'), lev('x', '7')] },
      { say: 'Ellenőrzés: 300 kilométeren 27 liter fogyott, ez 9 liter 100 kilométerenként. A maradék 18 liter 9 literes fogyasztással pont 200 kilométerre elég.', show: ELL('27 l / 300 km = 9 l/100 km;      18 l : 9 l/100 km = 200 km') },
      { say: 'A kiránduláson az átlagfogyasztás 7 liter volt 100 kilométerenként.', show: valasz('<b>7 liter / 100 km</b>') },
      { say: 'Ez 6 pont: az eddigi átlagfogyasztás felírása 2, az egyenlet 2, a megoldás 2 pont. Az útmutató első megoldása egyenlet nélkül, a 9 literes átlagból számol: 45 liter 500 kilométerre elég.', show: pontok('átlagfogyasztás x-szel: 2 + egyenlet: 2 + x = 7, válasz: 2') },
    ] },
    // 14
    { kicker: '6. feladat', title: 'Két kör a Margitszigeten', steps: [
      KARTYA('A hatodik 2024 májusából, 9 pontért. Dalma két kört fut az 5250 méteres futókörön. A második körben az átlagsebessége 3,5 kilométer per órával kisebb, mint az elsőben. A teljes futás átlagsebessége 12 kilométer per óra. Mekkora volt az átlagsebessége az egyes körökben?', 6, 3, '2024. május · emelt szint, II. rész, 6. b)', 9,
        'Dalma az <b>5250 méter</b> hosszú margitszigeti futókörön edz. Egyik nap két kört futott: a második körben az átlagsebessége <b>3,5 km/h</b>-val kisebb volt, mint az első körben. A teljes kétkörös futás átlagsebessége <b>12 km/h</b> volt. (Az átlagsebesség a megtett út hosszának és az út megtételéhez szükséges időnek a hányadosa.)\nHatározza meg Dalma átlagsebességét az első, illetve a második körben!'),
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: a táblázat', steps: [
      { say: 'Az emelt tananyagban láttad: az átlagsebesség nem a két sebesség átlaga! Legyen v az első kör sebessége, akkor a második v mínusz 3,5. Egy kör 5,25 kilométer.', show: [fej(['', 's (km)', 'v (km/h)', 't (óra)'], O4), tabla(['1. kör', '5,25', 'v', T('5,25', 'v')], O4), tabla(['2. kör', '5,25', 'v − 3,5', T('5,25', 'v − 3,5')], O4)] },
      { say: 'Az egész futás 10,5 kilométer, 12 kilométer per órával. Az idő 10,5 per 12, az 0,875 óra.', show: tabla(['együtt', '10,5', '12', T('10,5', '12') + ' = 0,875'], O4) },
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: az egyenlet', steps: [
      { say: 'A két kör ideje együtt 0,875 óra. Ez az egyenlet. Egyszerűbb lesz, ha elosztom 5,25-tel.', show: lev(`${T('5,25', 'v')} + ${T('5,25', 'v − 3,5')}`, '0,875', ': 5,25') },
      { say: '0,875 osztva 5,25-dal az egy hatod. Egy per v plusz egy per v mínusz 3,5 egyenlő egy hatod. Most szorzok 6v-szer v mínusz 3,5-del.', show: lev(`${T('1', 'v')} + ${T('1', 'v − 3,5')}`, T('1', '6'), '· 6v(v − 3,5)') },
      { say: 'Az első törtből 6-szor v mínusz 3,5, a másodikból 6v, a jobb oldalból v-szer v mínusz 3,5. Felbontom a zárójeleket.', show: lev('6(v − 3,5) + 6v', 'v(v − 3,5)', 'zárójelbontás') },
      { say: '6v mínusz 21 plusz 6v egyenlő v négyzet mínusz 3,5v. Nullára rendezek: kivonok 12v-t, és hozzáadok 21-et.', show: lev('6v − 21 + 6v', 'v<sup>2</sup> − 3,5v', '− 12v,   + 21') },
      { say: 'Egy másodfokú egyenletet kapok: 0 egyenlő v négyzet mínusz 15,5v plusz 21.', show: [lev('0', 'v<sup>2</sup> − 15,5v + 21'), eredmeny('v<sup>2</sup> − 15,5v + 21 = 0')] },
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás: a másodfokú egyenlet', steps: [
      { say: 'Jöhet a megoldóképlet: 15,5 plusz-mínusz gyök alatt 15,5 a négyzeten mínusz 4-szer 21, per 2. A megoldóképletet a 6.3-as videó tanítja.', show: lev('v<sub>1,2</sub>', T('15,5 ± √(15,5² − 4 · 21)', '2'), '240,25 − 84 = 156,25') },
      { say: 'A gyökjel alatt 156,25 van, a gyöke 12,5.', show: lev('v<sub>1,2</sub>', T('15,5 ± 12,5', '2'), '√156,25 = 12,5') },
      { say: 'Összeadva 28 per 2, az 14. Kivonva 3 per 2, az 1,5.', show: [lev('v<sub>1</sub>', `${T('28', '2')} = 14`, null, { uj: true }), lev('v<sub>2</sub>', `${T('3', '2')} = 1,5`)] },
      { say: 'Az 1,5 nem lehet megoldás: akkor a második kör sebessége mínusz 2 lenne. Ezt ki kell mondani, ezért pont jár!', show: sor('red', '✗', 'v = 1,5 ⟶ második kör: 1,5 − 3,5 = −2 km/h – nem megoldás') },
    ] },
    // 18
    { kicker: '6. feladat', title: '6. megoldás: a válasz', steps: [
      { say: 'Tehát az első körben 14, a másodikban 10,5 kilométer per óra.', show: valasz('1. kör: <b>14 km/h</b>,      2. kör: <b>10,5 km/h</b>') },
      { say: 'Ellenőrzés: 5,25 per 14 az 0,375 óra, 5,25 per 10,5 az 0,5 óra. Együtt 0,875 óra, és 10,5 per 0,875 az 12.', show: ELL('0,375 + 0,5 = 0,875 óra;      10,5 : 0,875 = 12 km/h') },
      { say: 'A 9 pont: a két sebesség, a két idő, az összes idő, az egyenlet, a beszorzás, a rendezés, a gyökök, az 1,5 kizárása és a válasz, mindegyik 1 pont.', show: telj(pontok('v, v − 3,5: 1 + idők: 1 + 0,875 óra: 1 + egyenlet: 1 + beszorzás: 1 + rendezés: 1 + gyökök: 1 + v = 1,5 kizárása: 1 + válasz: 1')) },
      { say: 'A csapda: 12 plusz 3,5 fele, vagyis 13,75 és 10,25. Ez a sebességek számtani átlaga, de a lassabb körön több időt tölt, ezért ez rossz.', show: jegyzet('Nem 13,75 és 10,25: az átlagsebesség az összes út / összes idő!') },
    ] },
    // 19
    { kicker: '7. feladat', title: 'Paraméter: pontosan egy pozitív megoldás', steps: [
      KARTYA('Az utolsó egy saját, emelt szintű gyakorló feladat. Az a valós paraméter mely értékeire van az a négyzet x mínusz 2 egyenlő 4x plusz a egyenletnek pontosan egy pozitív megoldása?', 7, 3, GY, null,
        'Az a valós paraméter mely értékeire van az alábbi egyenletnek <b>pontosan egy pozitív</b> megoldása?\na<sup>2</sup>x − 2 = 4x + a'),
    ] },
    // 20
    { kicker: '7. feladat', title: '7. megoldás: rendezés és a nulla együttható', steps: [
      { say: 'Rendezem A-szor x egyenlő B alakra. Kivonok 4x-et, és hozzáadok 2-t.', show: lev('a<sup>2</sup>x − 2', '4x + a', '− 4x,   + 2') },
      { say: 'a négyzet x mínusz 4x egyenlő a plusz 2. Kiemelem az x-et: a négyzet mínusz 4, szorozva x-szel.', show: [lev('a<sup>2</sup>x − 4x', 'a + 2', 'kiemelés'), lev('(a<sup>2</sup> − 4) · x', 'a + 2')] },
      { say: 'Az együttható nulla, ha a egyenlő 2 vagy mínusz 2. Ha a egyenlő 2: 0 egyenlő 4, nincs megoldás.', show: sor('red', '✗', 'a = 2:      0 · x = 4   ⟶   M = ∅') },
      { say: 'Ha a egyenlő mínusz 2: 0 egyenlő 0, minden valós szám megoldás. Ez végtelen sok pozitív megoldás, nem pontosan egy!', show: sor('red', '✗', 'a = −2:      0 · x = 0   ⟶   M = ℝ   (nem pontosan egy!)') },
    ] },
    // 21
    { kicker: '7. feladat', title: '7. megoldás: ha szabad osztani', steps: [
      { say: 'Minden más esetben az együttható nem nulla, szabad osztani a négyzet mínusz 4-gyel.', show: lev('(a<sup>2</sup> − 4) · x', 'a + 2', ': (a<sup>2</sup> − 4),   a ≠ ±2') },
      { say: 'A nevezőt szorzattá alakítom: a mínusz 2, szorozva a plusz 2-vel. Egyszerűsítek a plusz 2-vel: x egyenlő 1 per a mínusz 2.', show: [lev('x', T('a + 2', '(a − 2)(a + 2)'), 'egyszerűsítés (a + 2)-vel'), lev('x', T('1', 'a − 2'))] },
      { say: 'Ez akkor pozitív, ha a nevező pozitív: a mínusz 2 nagyobb, mint 0. Hozzáadok 2-t: a nagyobb, mint 2.', show: [lev('a − 2', '0', '+ 2      (x &gt; 0 miatt)', { ...NA, uj: true, tone: 'purple' }), lev('a', '2', null, { ...NA, tone: 'purple' })] },
      { say: 'Ellenőrzés: a egyenlő 3-nál 9x mínusz 2 egyenlő 4x plusz 3, vagyis 5x egyenlő 5, x egyenlő 1. Ez pozitív.', show: ELL('a = 3 → 9x − 2 = 4x + 3 → x = 1 > 0') },
      { say: 'A válasz: a nagyobb, mint 2. Aki az a egyenlő mínusz 2 esetet nem vizsgálja, az könnyen beveszi a végtelen sok megoldást is.', show: valasz('a &gt; 2') },
    ] },
    // 22
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Bonyolult képletnél nézd meg, mi az ismeretlen: a kávés feladatban a képlet exponenciális, de az egyenlet H-ra elsőfokú volt.', show: sor('blue', '1', 'mi az ismeretlen? – a bonyolult képletből is lehet elsőfokú egyenlet') },
      { say: 'Szöveges feladatnál a táblázat rendet tesz: út, sebesség, idő, vagy út, benzin, fogyasztás.', show: sor('purple', '2', 'táblázat: s – v – t,   út – benzin – fogyasztás') },
      { say: 'A „legfeljebb” és a „legalább” egyenlőtlenség, a válaszban is.', show: sor('amber', '3', '„legfeljebb”, „legalább” ⟶ egyenlőtlenség') },
      { say: 'Ha egy gyök nem felel meg a szövegnek, mondd ki, miért zárod ki. Ezért pont jár.', show: sor('red', '4', 'a kizárt gyököt <b>indokold</b>') },
      { say: 'Paraméternél minden esetet nézz meg, az együttható nulla esetét is.', show: sor('green', '5', 'paraméter: az A = 0 eset is!') },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hat emelt szintű érettségi feladat, 29 pont, és egy paraméteres feladat! A házi kihívás: az m valós paraméter mely értékeire teljesül az m mínusz 1, szorozva x, nagyobb, mint m plusz 1 egyenlőtlenség minden 2-nél nagyobb x-re?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Az m valós paraméter mely értékeire teljesül az\n(m − 1) · x > m + 1\negyenlőtlenség <b>minden</b> x &gt; 2 számra?' } },
      { say: 'Segítség: három eset van, az m mínusz 1 lehet pozitív, negatív vagy nulla. Melyiknél lehet a megoldáshalmaz minden 2-nél nagyobb számot tartalmazó félegyenes?', show: jegyzet('Tipp: m − 1 &gt; 0, &lt; 0 vagy = 0? A megoldáshalmaznak tartalmaznia kell a ]2; +∞[ intervallumot.') },
      { say: 'Ezzel az elsőfokú egyenletek emelt szinten is a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak az elsőfokú egyenletek emelt szinten is! 💪') },
    ] },
  ],
};
