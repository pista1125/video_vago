// Érettségi · 15. Statisztika · 15.3 Statisztikai elemzés és manipuláció · FELADATMEGOLDÁS (középszint)
// Két hivatalos (OH) feladat, 4 pont: 2024. máj. I. rész 4. (2 p), 2026. máj. II. rész 17. a) (2 p), a pontozás a javítási-értékelési útmutatókból;
// hat saját gyakorló feladat és házi kihívás. Párja: ../tananyag, a példáit nem ismétli. A gyakorló feladatok adatai kitaláltak.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak153.js és ../../diagram.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, pontok, tort, cs, D, telj, S, KARTYA, GY, TR, SZ, M, ELL, OTLET, MIT, KEZD, lev } = require('../../kozos15');
const X = require('../abrak153');

const F1 = (r, W) => D.oszlop({ cimkek: ['2022', '2023'], ertekek: [1000, 1200], min: 900, max: 1250, lepes: 50, y: 'Darab', szinek: ['ink', 'szurke'], W, r });
const EV2 = ['2000', '2005', '2010', '2015', '2020', '2025'], DB2 = [2272, 2135, 2009, 1960, 1774, 1554];
const T2 = D.tabla([['Év', 'Csapatok száma'], ...EV2.map((e, i) => [e, DB2[i]])], { fej: 'mind', szel: [120, 250], mag: 54 });
const F2 = D.oszlop({ cimkek: EV2, ertekek: DB2, max: 2500, lepes: 500, y: 'csapat', ertek: false, W: 680, r: true });
const F3 = D.oszlop({ cimkek: ['2020', '2025'], ertekek: [48, 60], max: 100, lepes: 20, y: 'részvétel (%)', W: 480, szinek: ['szurke', 'blue'] });
const F4 = X.pikto({ k: 3, ikon: 'lada', nevek: ['tavaly', 'idén'], meret: ['1', '3'] });
const JA = [15, 14, 16, 15, 15], JB = [24, 6, 18, 10, 22];
const T5 = D.tabla([['mérkőzés', '1.', '2.', '3.', '4.', '5.'], ['A játékos', ...JA], ['B játékos', ...JB]], { fej: 'mind', szel: [180, 100, 100, 100, 100, 100] });
const p5 = (adat, k, x) => D.elotag(D.pontok({ adat, min: 4, max: 26, lepes: 4, atlag: D.atlag(adat), W: 600, x }), k);
const F5 = D.egyben([p5(JA, 'a_'), p5(JB, 'b_', 'pont')]);
const EV6 = ['2018', '19', '20', '21', '22', '23', '24', '25'], N6 = [100, 112, 126, 140, 150, 144, 138, 132];
const F6 = D.vonal({ cimkek: EV6, ertekek: N6, min: 0, max: 160, lepes: 40, y: 'jelentkező', W: 660, ertek: true });
const TF = D.tabla([['', 'baleset', 'millió km', 'baleset / millió km'], ['otthon közelében', 70, 80, 0.875], ['távol', 30, 20, 1.5]], { fej: 'mind', m: 34, szel: [240, 120, 150, 280], r: ['c1_2', 'c2_2', 'c1_3', 'c2_3'] });
const F7 = X.okok({ A: 'nagyobb cipő', B: 'jobb olvasás', C: 'életkor' });
const F8 = D.oszlop({ cimkek: ['2%', '50%'], ertekek: [95, 5], max: 100, lepes: 20, y: 'termék (db)', x: 'kedvezmény', W: 480 });

module.exports = {
  id: 'erettsegi_15_3_statisztikai_elemzes_feladatmegoldas',
  course: 'Érettségi · 15. Statisztika',
  lesson: 'Statisztikai elemzés – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most trükkös diagramokon és állításokon nyomozunk: két igazi érettségi feladat jön, és hat gyakorló feladat.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy felmérés szerint az autóbalesetek 70 százaléka az otthonunk 10 kilométeres körzetében történik.', show: [{ t: 'emojik', e: ['🚗', '🏠'], at: 0.1 }, { t: 'iras', text: '70%: az otthon közelében', at: 0.6 }] },
    { say: 'Akkor biztonságosabb távol vezetni, mint a saját utcánk környékén? A választ a hatodik feladat után kapod meg.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Lesz csonkított tengely, százalékpont, torz piktogram, két kosaras összehasonlítása, és egy furcsa állítás a cipőméretről.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [{ html: 'Csonkított tengely', szo: 'csonkított' }, { html: 'Százalékpont', szo: 'százalékpont' }, { html: 'Piktogram, két kosaras', szo: 'piktogram' }, { html: 'Együttjárás és ok', szo: 'cipőméretről' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · 15. Statisztika · 15.3', title: 'Statisztikai elemzés – feladatok', steps: [] },
    { kicker: '1. feladat', title: 'Háromszor annyi termék?', steps: [
      KARTYA('Az első feladat 2024 májusából való, 2 pontért. Egy kozmetikai cég alkalmazottja diagramot készített arról, mennyi terméket értékesített 2022-ben és 2023-ban. Igaz-e, hogy 2023-ban háromszor annyit adott el? Indokold is!',
        1, 1, '2024. május · I. rész, 4. feladat', 2, 'Egy kozmetikai cég alkalmazottja az alábbi diagramot készítette a 2022-ben és 2023-ban általa értékesített termékek mennyiségéről.\nA diagram alapján állapítsa meg, igaz-e az az állítás, hogy az alkalmazott 2023-ban háromszor annyi terméket értékesített, mint 2022-ben! Válaszát indokolja!', TR('o', F1(['e'], 500), 'oszlopdiagram, a tengely 900-tól indul: 2022 és 2023')),
    ] },
    { kicker: '1. feladat', title: '1. megoldás: nézd a tengelyt!', steps: [
      S('Az oszlop tényleg háromszor olyan magas. De hol kezdődik a tengely? Nem 0-nál, hanem 900-nál!', TR('o', F1(['e'], 560), 'csonkított tengelyű oszlopdiagram'), OTLET('a tengely 900-tól indul')),
      S('Olvassuk le az értékeket! 2022-ben 1000, 2023-ban 1200 darab.', M('o', 'e0', 'e1'), sor('blue', '1', '2022: 1000 db,      2023: 1200 db')),
      S('1200 osztva 1000-rel 1,2. Tehát csak 1,2-szer annyit adott el.', sor('purple', '2', `${tort(1200, 1000)} = 1,2`)),
      S('Az állítás nem igaz.', valasz('<b>Nem igaz</b>: 1000 és 1200, csak 1,2-szeres')),
      S('A döntés 1 pont, az indoklás 1 pont. Indoklásnak nem elég, hogy csalóka az ábra: írd oda a két leolvasott számot!', telj(pontok('nem igaz: 1 + indoklás a leolvasott adatokkal: 1')), telj(jegyzet('Az indoklásba írd be a számokat is!'))),
    ] },
    { kicker: '2. feladat', title: 'Fogyó futballcsapatok', steps: [
      KARTYA('A második 2026 májusából való, 2 pontért. A táblázat a felnőtt férfi futballcsapatok számát mutatja 2000 és 2025 között. A csapatok számának időbeli változását szeretnék szemléltetni. Melyik diagram a legalkalmasabb: kördiagram, oszlopdiagram vagy dobozdiagram?',
        2, 1, '2026. május · II. rész, 17. a)', 2, 'A táblázat a nagypályás országos bajnokságokban szereplő felnőtt korosztályú férfi futballcsapatok számát mutatja 2000 és 2025 között. A kezdeményezők egy diagramon szeretnék szemléltetni a csapatok számának időbeli változását, hogy felhívják a figyelmet a jelenségre.\na) Melyik a legalkalmasabb erre a célra?\nA) kördiagram    B) oszlopdiagram    C) dobozdiagram', TR('t', T2, 'csapatok száma ötévente: 2272, 2135, 2009, 1960, 1774, 1554')),
    ] },
    { kicker: '2. feladat', title: '2. megoldás: mi a cél?', steps: [
      S('A cél az időbeli változás bemutatása. Nézzük sorra a hármat!', TR('o', F2, 'oszlopdiagram a csapatok számáról 2000 és 2025 között'), OTLET('cél: az időbeli változás')),
      S('A kördiagram egy egész részeit mutatja. De a 2000-es és a 2005-ös csapatok nem egy egésznek a részei!', sor('red', 'A', 'kör: egy egész részei ⟶ nem jó')),
      S('A dobozdiagram az öt jellemző számot mutatja, az évek viszont teljesen eltűnnek róla.', sor('red', 'C', 'doboz: eltűnnek az évek ⟶ nem jó')),
      S('Marad az oszlopdiagram: minden évhez egy oszlop, és látszik a csökkenés.', M('o', 'o0', 'o1', 'o2', 'o3', 'o4', 'o5'), valasz('<b>B)</b> oszlopdiagram')),
      S('Vonaldiagram még jobb lenne, de az nem volt a válaszok között. És figyeld meg: a tengely 0-ról indul, így a csökkenés sem látszik nagyobbnak a valódinál.', telj(pontok('jó betű: 2 (nem bontható)'))),
    ] },
    { kicker: '3. feladat', title: 'Többen mentek szavazni', steps: [
      KARTYA('A harmadik gyakorló feladat. Egy községben a helyi szavazáson a részvétel 48 százalékról 60 százalékra nőtt. a) Hány százalékponttal nőtt? b) Hány százalékkal nőtt? c) Hány százalékkal csökkent a távol maradók aránya?',
        3, 2, GY, null, 'Egy községben a helyi szavazáson a részvételi arány 48%-ról 60%-ra nőtt.\na) Hány százalékponttal nőtt a részvétel?\nb) Hány százalékkal nőtt a részvétel?\nc) Hány százalékkal csökkent a távol maradók aránya?', TR('o', F3, 'részvétel: 48% és 60%')),
    ] },
    { kicker: '3. feladat', title: '3. megoldás: különbség vagy hányados', steps: [
      S('a) A százalékpont a két százalék különbsége: 60 mínusz 48, az 12.', TR('o', F3, 'részvétel: 48% és 60%'), sor('blue', 'a', '60 − 48 = 12 százalékpont')),
      S('b) A százalékos növekedést a régihez viszonyítjuk: 60 osztva 48-cal 1,25. Ez 25 százalék.', sor('green', 'b', `${tort(60, 48)} = 1,25   ⟶   +25%`)),
      S('c) A távol maradók 52 százalékról 40 százalékra csökkentek. 40 osztva 52-vel, körülbelül 0,769.', sor('purple', 'c', `${tort(40, 52)} ≈ 0,769   ⟶   −23,1%`)),
      S('Tehát egyetlen változás, három különböző szám.', valasz('a) <b>12</b> százalékpont    b) <b>25%</b>    c) <b>23,1%</b>')),
      S('Tipikus hiba: a c) részre is 25 százalékot írnak. De ott más az alap: 52, nem 48!', telj(jegyzet('Más az alap (52, nem 48) ⟶ más a százalék!'))),
    ] },
    { kicker: '4. feladat', title: 'A megnőtt láda', steps: [
      KARTYA('A negyedik. Egy pékség idén háromszor annyi kenyeret sütött, mint tavaly. A plakáton a tavalyi ládát minden irányban háromszorosára nagyították. a) Hányszoros az idei láda területe a rajzon? b) Hányszorosára kellett volna nagyítani, hogy a területe háromszoros legyen?',
        4, 2, GY, null, 'Egy pékség idén háromszor annyi kenyeret sütött, mint tavaly. A plakáton a tavalyi láda rajzát minden irányban 3-szorosára nagyították.\na) Hányszorosa az idei láda rajzának területe a tavalyiénak?\nb) Hányszorosára kellett volna nagyítani a rajzot, hogy a területe éppen 3-szoros legyen?'),
    ] },
    { kicker: '4. feladat', title: '4. megoldás: a terület négyzetesen nő', steps: [
      S('A nagy láda háromszor olyan magas, és háromszor olyan széles.', TR('h', F4, 'két láda: a második háromszoros nagyítás'), M('h', 'meret'), sor('blue', '1', '3-szor magas, 3-szor széles')),
      S('a) Kilenc kis láda fér rá: 3 a négyzeten, az 9.', M('h', 'racs'), sor('red', 'a', '3² = 9-szeres terület')),
      S('b) Ha k-szorosára nagyítunk, a terület k a négyzeten-szeres lesz. Ennek kell 3-nak lennie: k a négyzeten egyenlő 3. Gyököt vonunk. A k pozitív, ezért k egyenlő gyök 3, körülbelül 1,73.', lev('k<sup>2</sup>', '3', '√   (k &gt; 0)'), lev('k', '√3 ≈ 1,73')),
      S('Tehát alig kétszeresére kellett volna nagyítani.', valasz('a) <b>9-szeres</b>      b) <b>√3 ≈ 1,73-szoros</b>')),
      S('Vagy még egyszerűbben: három egyforma ládát rajzolunk egymás mellé. Azt senki nem érti félre!', telj(jegyzet('A legjobb piktogram: egyforma képek, több darab.'))),
    ] },
    { kicker: '5. feladat', title: 'Melyik kosarast küldenéd be?', steps: [
      KARTYA('Az ötödik. Két kosárlabdázó pontjai az utolsó öt mérkőzésen: A: 15, 14, 16, 15, 15. B: 24, 6, 18, 10, 22. a) Számold ki mindkettő átlagát és szórását! b) A következő meccsen biztosan kell 14 pont. Kit választanál, és miért?',
        5, 2, GY, null, 'Két kosárlabdázó pontszámai az utolsó öt mérkőzésen a táblázatban láthatók.\na) Számítsd ki mindkét játékos átlagát és szórását!\nb) A következő mérkőzésen legalább 14 pontra lesz szükség. Melyik játékost választanád? Indokold!', SZ('t', T5, 'A: 15, 14, 16, 15, 15; B: 24, 6, 18, 10, 22')),
    ] },
    { kicker: '5. feladat', title: '5. megoldás: átlag és szórás együtt', steps: [
      S('Az átlagok: 75 osztva 5-tel 15, illetve 80 osztva 5-tel 16. B átlaga nagyobb.', TR('p', F5, 'fent A, lent B pontjai'), sor('blue', 'a', 'átlag:   A: 15,      B: 16')),
      S('A szórása: az eltérések négyzetösszege 2. Osztva 5-tel, gyök alatt: körülbelül 0,63.', sor('green', 'a', `A:   √${tort('0+1+1+0+0', 5)} ≈ 0,63`)),
      S('B-nél 64 meg 100 meg 4 meg 36 meg 36, az 240. Osztva 5-tel 48, a gyöke körülbelül 6,93.', sor('red', 'a', `B:   √${tort(240, 5)} = √48 ≈ 6,93`)),
      S('b) A minden meccsen elérte a 14 pontot. B csak háromszor az ötből. A biztos 14 ponthoz A-t választjuk.', valasz('b) <b>A</b>: kisebb szórás, mindig ≥ 14 pont')),
      S('Ha 20 pont kellene, B lenne a jó választás, mert A soha nem jutott odáig. A döntés tehát a kérdéstől is függ, ezért kell indokolni!', telj(MIT('20 pont kellene? Akkor B: neki van rá esélye.'))),
    ] },
    { kicker: '6. feladat', title: 'Csökkenő érdeklődés?', steps: [
      KARTYA('A hatodik. Egy tábor jelentkezőinek száma 2018 és 2025 között: 100, 112, 126, 140, 150, 144, 138, 132. Egy cikk címe: három év alatt 12 százalékkal esett az érdeklődés. a) Igaz-e a 12 százalék? b) Hogyan változott a jelentkezők száma a teljes időszakban? c) Miért félrevezető a cím?',
        6, 2, GY, null, 'Az ábra egy tábor jelentkezőinek számát mutatja 2018 és 2025 között. Egy cikk címe: „Három év alatt 12%-kal esett az érdeklődés!”\na) Igaz-e a 12%-os csökkenés?\nb) Hány százalékkal változott a jelentkezők száma a teljes időszakban?\nc) Miért félrevezető a cím?', TR('v', D.vonal({ cimkek: EV6, ertekek: N6, min: 0, max: 160, lepes: 40, y: 'jelentkező', W: 560, ertek: true, m: 30 }), 'vonaldiagram: 100, 112, 126, 140, 150, 144, 138, 132')),
    ] },
    { kicker: '6. feladat', title: '6. megoldás: mi maradt ki?', steps: [
      S('a) Három évvel korábban, 2022-ben 150 volt, 2025-ben 132. 132 osztva 150-nel 0,88, ez tényleg 12 százalékos csökkenés.', TR('v', F6, 'vonaldiagram a jelentkezők számáról'), sor('blue', 'a', `${tort(132, 150)} = 0,88   ⟶   −12%,   igaz`)),
      S('b) A teljes időszakban 100-ról 132-re nőtt: ez 32 százalékos növekedés.', sor('green', 'b', `${tort(132, 100)} = 1,32   ⟶   +32%`)),
      S('c) A cikk épp a csúcsévtől indította a számolást. Így lett egy összességében növekvő sorból csökkenés.', sor('red', 'c', 'a kezdőpont éppen a csúcs (2022)')),
      S('A cím száma tehát igaz, de az időszak kiválogatott.', valasz('a) <b>igaz</b>   b) <b>+32%</b>   c) <b>kiválogatott időszak</b>')),
      S('Fordítva is igazságtalan lenne, ha csak a 32 százalékot mondanánk. A tisztességes mondat mindkettőt tartalmazza!', telj(jegyzet('Tisztességesen: 2022-ig nőtt, azóta csökken.'))),
    ] },
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: balesetek és kilométerek', steps: [
      S('És itt a videó eleji kérdés! 100 balesetből 70 az otthon közelében történt. Akkor távol biztonságosabb?', SZ('t', TF, 'balesetek és megtett kilométerek; példaszámok'), sor('blue', '?', '70 > 30   ⟶   otthon veszélyesebb?')),
      S('Egy fontos adat hiányzik: mennyit vezetünk itt, és mennyit ott? A legtöbb utunk az otthonunk közelében van: bolt, iskola, munka. Legyen ez mondjuk 80 millió kilométer a 100-ból.', M('t', 'c1_2', 'c2_2')),
      S('Most osszunk! Közel 70 osztva 80-nal, az 0,875 baleset jut egymillió kilométerre. Távol 30 osztva 20-szal, az 1,5.', M('t', 'c1_3', 'c2_3'), sor('purple', '1', '70 : 80 = 0,875      30 : 20 = 1,5')),
      S('Ezekkel a számokkal éppen a távoli út a veszélyesebb! A 70 százalékból önmagában semmi nem következik.', valasz('<b>nem következik</b>: a megtett utat is nézni kell')),
      S('Ez a bázisarány csapdája. Ne darabszámokat hasonlíts össze, hanem arányokat!', jegyzet('Hány balesetből? Hány kilométerből?')),
    ] },
    { kicker: '7. feladat', title: 'A nagy cipő titka', steps: [
      KARTYA('A hetedik. Egy általános iskolában megmérték az összes diák cipőméretét és olvasási sebességét. Kiderült: akinek nagyobb a lába, az gyorsabban olvas. Döntsd el, igaz vagy hamis! A: a két mennyiség együtt jár. B: a nagy láb jobb olvasást okoz. C: ha csak a negyedikeseket néznénk, valószínűleg gyengébb lenne a kapcsolat.',
        7, 2, GY, null, 'Egy általános iskola összes diákjánál megmérték a cipőméretet és az olvasási sebességet. Kiderült, hogy a nagyobb lábúak általában gyorsabban olvasnak. Igaz vagy hamis? Indokold!\nA: A két mennyiség együtt jár.\nB: A nagyobb láb gyorsabb olvasást okoz.\nC: Csak a negyedikesek között vizsgálva várhatóan sokkal gyengébb lenne a kapcsolat.'),
    ] },
    { kicker: '7. feladat', title: '7. megoldás: a közös ok', steps: [
      S('A: a mérés pontosan ezt mutatta, a két mennyiség együtt nő. Igaz.', TR('o', F7, 'közös ok háromszöge: életkor, cipőméret, olvasás'), M('o', 'ab'), igaz('A: együtt járnak')),
      S('B: egy elsős attól nem fog jobban olvasni, ha nagyobb cipőt húz. Van egy közös ok: az életkor. Hamis.', cs('o', { mutat: ['x', 'C', 'ca', 'cb'] }), hamis('B: a láb okozza az olvasást')),
      S('C: a negyedikesek nagyjából egyidősek, így a közös ok szinte kiesik. Igaz.', igaz('C: egy évfolyamon gyengébb')),
      S('Ez egy jó módszer: ha gyanús a közös ok, nézd meg azokat, akiknél az ugyanakkora!', OTLET('rögzítsd a közös okot!')),
      S('Az indoklásban nevezd meg a harmadik tényezőt! Az a mondat, hogy ez hülyeség, nem ér pontot.', telj(jegyzet('Indoklás = nevezd meg a közös okot: az életkor.'))),
    ] },
    { kicker: '8. feladat', title: 'Akár 50 százalék!', steps: [
      KARTYA('A nyolcadik. Egy bolt hirdetése: akár 50 százalék kedvezmény! A 100 akciós termék közül 5-nek az ára csökkent 50 százalékkal, 95-é 2 százalékkal. a) Mennyi a kedvezmények átlaga? b) Mennyi a mediánja és a módusza? c) Igaz-e a hirdetés, és félrevezető-e?',
        8, 2, GY, null, 'Egy bolt így hirdet: „Akár 50% kedvezmény!” A 100 akciós termék közül 5 termék árát 50%-kal, 95 termékét 2%-kal csökkentették.\na) Mennyi a 100 kedvezmény átlaga?\nb) Mennyi a kedvezmények mediánja és módusza?\nc) Igaz-e a hirdetés? Félrevezető-e?', TR('o', F8, '95 termék 2%, 5 termék 50% kedvezménnyel')),
    ] },
    { kicker: '8. feladat', title: '8. megoldás: az „akár” szó', steps: [
      S('a) Súlyozott átlag: 95-ször 2 meg 5-ször 50, az 190 meg 250, vagyis 440. Osztva 100-zal 4,4 százalék.', TR('o', F8, '95 termék 2%, 5 termék 50% kedvezménnyel'), sor('blue', 'a', `${tort('95 · 2 + 5 · 50', 100)} = ${tort(440, 100)} = 4,4%`)),
      S('b) Sorban az 50. és az 51. adat is 2 százalék, tehát a medián 2. A módusz szintén 2, mert abból van a legtöbb.', sor('green', 'b', 'medián: 2%,      módusz: 2%')),
      S('c) A hirdetés igaz, mert van 50 százalékos kedvezmény is. Az „akár” szó csak ennyit ígér.', sor('purple', 'c', '„akár” = a legnagyobb érték')),
      S('Mégis félrevezető: ha véletlenszerűen veszel le valamit a polcról, 95 százalék eséllyel csak 2 százalékot spórolsz.', valasz('a) <b>4,4%</b>    b) <b>2%, 2%</b>    c) <b>igaz, de félrevezető</b>')),
      S('Ez az elemzés lényege: nemcsak azt kérdezzük, igaz-e, hanem azt is, milyen képet ad.', telj(jegyzet('Igaz ≠ tisztességes.   A maximum nem a tipikus érték!'))),
    ] },
    { kicker: 'Házi kihívás', title: 'Házi kihívás 🏠', steps: [
      S('A házi kihívás! Egy oszlopdiagram két oszlopa 60 és 75 értéket ábrázol. A második oszlop négyszer olyan magasnak látszik, mint az első. a) Milyen számnál kezdődik a függőleges tengely? b) Hány százalékkal nagyobb valójában a második érték?',
        telj({ t: 'feladat', n: 0, szint: 3, html: 'Egy oszlopdiagram két oszlopa a 60-as és a 75-ös értéket ábrázolja. A második oszlop négyszer olyan magas, mint az első.\na)  Milyen számnál kezdődik a függőleges tengely?\nb)  Hány százalékkal nagyobb valójában a második érték az elsőnél?' })),
      S('Segítség: ha a tengely x-nél kezdődik, az oszlopok magassága 60 mínusz x és 75 mínusz x. Az eredményt itt látod, de előbb próbáld meg egyedül!', telj(OTLET('75 − x = 4 · (60 − x)')), telj(jegyzet('Eredmény: a) x = 55     b) 25%'))),
    ] },
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Diagramnál először a tengelyt nézd, és az indoklásba írd be a leolvasott számokat!', sor('blue', '1', 'tengely ⟶ leolvasás ⟶ arány számokkal')),
      S('Diagramválasztásnál azt kérdezd, mi a cél!', sor('green', '2', 'diagramválasztás: mi a cél?')),
      S('Kivonás: százalékpont. Osztás: százalék.', sor('purple', '3', 'kivonás: százalékpont;   osztás: százalék')),
      S('Darabszám helyett arányt nézz, és keresd meg a közös okot!', sor('amber', '4', 'darab helyett arány;   van-e közös ok?')),
      S('Ezzel a középszintű statisztika végére értél. Nagyon ügyes voltál, szia!', eredmeny('Jó nyomozó lett belőled! 🕵️')),
    ] },
  ],
};
