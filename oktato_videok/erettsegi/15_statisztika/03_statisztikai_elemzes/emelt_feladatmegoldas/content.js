// Érettségi · 15. Statisztika · 15.3 Statisztikai elemzés és manipuláció · EMELT FELADATMEGOLDÁS
// Hét saját, emelt szintű gyakorló feladat és házi kihívás (nincs szabad hivatalos feladat; 2021. okt. emelt 7. b): 8.4 emelt feladatmegoldás, csak visszautalás).
// Párja: ../emelt_tananyag, a példáit nem ismétli. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18. Minden adat kitalált.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, tort, cs, D, telj, S, KARTYA, GY, TR, SZ, M, ELL, OTLET, MIT, KEZD } = require('../../kozos15');
const X = require('../abrak153');

const T1 = D.tabla([['terület', 'létszám', 'minta'], ['gyártás', 540, 45], ['iroda', 420, 35], ['szállítás', 240, 20], ['összesen', 1200, 100]], { fej: 'mind', szel: [180, 150, 130], r: ['c1_2', 'c2_2', 'c3_2'] });
const T2 = (r) => D.tabla([['', 'műszaki', 'bölcsész', 'összesen'], ['fiú', '240 / 400', '10 / 100', '250 / 500'], ['lány', '65 / 100', '60 / 400', '125 / 500']], { fej: 'mind', szel: [100, 180, 180, 180], r: r ? ['c1_3', 'c2_3'] : [] });
const F3 = X.harang({ mu: 1005, sz: 2.5, x: 'térfogat (ml)', savok: [{ k: 'jo', a: -2, b: 3.4, szin: 'green', s: '97,5%' }, { k: 'rossz', a: -3.4, b: -2, szin: 'red', s: '2,5%' }] });
const F4 = D.egyben([D.elotag(X.harang({ mu: 60, sz: 8, H: 250, x: 'magyar', savok: [{ k: 'p', a: 1.4, b: 1.6, szin: 'red' }] }), 'a_'), D.elotag(X.harang({ mu: 50, sz: 7, H: 250, x: 'matematika', savok: [{ k: 'p', a: 1.9, b: 2.1, szin: 'red' }] }), 'b_')]);
const FF = D.oszlop({ cimkek: ['1. osztály', '2. osztály'], ertekek: [10, 30], max: 40, lepes: 10, y: 'fő', W: 520 });
const F5 = X.csikok([{ nev: 'ügyfél', r: [[7.5, '', 'green'], [92.5, 'nem válaszolt: 1850', 'szurke']] }], { x0: 130, W: 640 });
const F6 = D.vonal({ cimkek: ['2020', '21', '22', '23'], ertekek: [100, 150, 200, 250], min: 0, max: 300, lepes: 100, y: 'tag', ertek: true, W: 560 });
const T7 = D.tabla([['', 'háztartás', 'gólyafészek', 'született gyerek'], ['A falu', 1000, 10, 12], ['B falu', 3000, 30, 36]], { fej: 'mind', szel: [120, 170, 190, 240] });
const F7 = X.okok({ A: 'több gólya', B: 'több gyerek', C: 'nagyobb falu' });

module.exports = {
  id: 'erettsegi_15_3_emelt_statisztikai_elemzes_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 15. Statisztika',
  lesson: 'Statisztikai elemzés – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Hét emelt szintű feladatban nyomozunk ma: minták, haranggörbék és furcsa állítások várnak rád.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy iskolában két osztály van. Az igazgató szerint az átlagos osztálylétszám 20 fő.', show: [{ t: 'emojik', e: ['🏫', '👩‍🏫'], at: 0.1 }, { t: 'iras', text: 'igazgató: átlagosan 20 fő', at: 0.6 }] },
    { say: 'Megkérdezik az összes diákot, hányan járnak az osztályába. A válaszok átlaga 25! Senki sem hazudott. Hogyan lehet ez? A választ a negyedik feladat után kapod meg.', show: [{ t: 'iras', text: 'diákok: átlagosan 25 fő', at: 0.3 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.8 }] },
    { say: 'Lesz rétegzett minta, Simpson-paradoxon, haranggörbe, egy kérdőív, amire alig válaszoltak, és még gólyák is.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [{ html: 'Rétegzett minta', szo: 'rétegzett' }, { html: 'Simpson-paradoxon', szo: 'Simpson-paradoxon' }, { html: 'Haranggörbe', szo: 'haranggörbe' }, { html: 'Kérdőív, gólyák', szo: 'kérdőív' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 15.3', title: 'Statisztikai elemzés – emelt szintű feladatok', steps: [] },
    { kicker: '1. feladat', title: 'Kit kérdezzenek meg?', steps: [
      KARTYA('Az első feladat. Egy cégnél 540-en a gyártásban, 420-an irodában, 240-en a szállításnál dolgoznak. 100 fős, területenként rétegzett mintát vesznek. a) Hány embert válasszanak az egyes területekről? b) Mekkora eséllyel kerül be egy adott dolgozó? c) Miért nem jó, ha az ebédlőben délben megkérdezik az első 100 embert?',
        1, 1, GY, null, 'Egy cégnél 540-en a gyártásban, 420-an irodában, 240-en a szállításban dolgoznak. A dolgozók véleményéről 100 fős, a területek szerint rétegzett mintát vesznek.\na) Hány dolgozót válasszanak az egyes területekről?\nb) Mekkora valószínűséggel kerül a mintába egy adott dolgozó?\nc) Miért nem jó, ha inkább az ebédlőben délben elsőként érkező 100 embert kérdezik meg?'),
    ] },
    { kicker: '1. feladat', title: '1. megoldás: minden réteg ugyanannyiad része', steps: [
      S('Összesen 1200-an vannak. A 100 ennek a tizenketted része.', TR('t', T1, 'létszámok: 540, 420, 240; minta: 45, 35, 20'), sor('amber', '1', `${tort(100, 1200)} = ${tort(1, 12)}`)),
      S('a) 540 tizenketted része 45, a 420-é 35, a 240-é 20.', M('t', 'c1_2', 'c2_2', 'c3_2'), ELL('45 + 35 + 20 = 100')),
      S('b) Minden területen a dolgozók tizenketted része kerül be, sorsolással. Ezért mindenkinek egy a tizenkettőhöz az esélye, körülbelül 8,3 százalék.', sor('green', 'b', `${tort(1, 12)} ≈ 8,3%`)),
      S('c) Aki délben az ebédlőben van, az inkább irodában dolgozhat. A szállítók úton vannak, ők alig kerülnének a mintába.', sor('red', 'c', 'a szállítók úton vannak: kimaradnak')),
      S('Az indoklásban nevezd meg, melyik csoport marad ki! Az, hogy nem reprezentatív, önmagában kevés.', telj(valasz('a) <b>45, 35, 20 fő</b>    b) <b>1/12</b>    c) kényelmi minta, torzít'))),
    ] },
    { kicker: '2. feladat', title: 'Igazságtalan felvételi?', steps: [
      KARTYA('A második. Egy egyetem két karára 500 fiú és 500 lány jelentkezett. A táblázat azt mutatja, hány jelentkezőből hányat vettek fel. a) Mekkora a felvettek aránya nemenként összesen? b) És karonként? c) Következik-e ebből, hogy a lányokat hátrányosan kezelik?',
        2, 3, GY, null, 'Egy egyetem két karára 500 fiú és 500 lány jelentkezett (felvettek / jelentkezők).\na) A fiúk, illetve a lányok hány százalékát vették fel összesen?\nb) Hasonlítsd össze az arányokat karonként is!\nc) Következik-e az adatokból, hogy a felvételin a lányokat hátrány érte?', SZ('t', T2(true), 'felvettek / jelentkezők: fiú 240/400, 10/100; lány 65/100, 60/400')),
    ] },
    { kicker: '2. feladat', title: '2. megoldás: Simpson-paradoxon', steps: [
      S('a) A fiúknál 250 az 500-ból, vagyis 50 százalék. A lányoknál 125 az 500-ból: 25 százalék. Ez kétszeres különbség!', TR('t', T2(true), 'felvételi táblázat'), M('t', 'c1_3', 'c2_3'), sor('blue', 'a', 'fiú: 50%,      lány: 25%')),
      S('b) A műszaki karon a fiúk 60, a lányok 65 százalékát vették fel.', cs('t', { szin: [['h2_1', 'zold']] }), sor('green', 'b', `műszaki:   ${tort(240, 400)} = 60%   <   ${tort(65, 100)} = 65%`)),
      S('A bölcsészkaron 10, illetve 15 százalékát. Mindkét karon a lányok aránya a nagyobb!', cs('t', { szin: [['h2_2', 'zold']] }), sor('green', 'b', `bölcsész:   ${tort(10, 100)} = 10%   <   ${tort(60, 400)} = 15%`)),
      S('c) Tehát nem következik. A lányok többsége arra a karra jelentkezett, ahová sokkal nehezebb bekerülni.', sor('purple', 'c', 'a lányok 80%-a a nehezebb karra jelentkezett')),
      S('Itt a rejtett szempont a kar. Hasonló, valódi eset is ismert a statisztika történetéből: az 1973-as berkeley-i felvételi.', telj(valasz('a) <b>50%, 25%</b>    b) mindkét karon a <b>lányok</b> aránya nagyobb    c) <b>nem</b>'))),
    ] },
    { kicker: '3. feladat', title: 'Mennyi tej van a dobozban?', steps: [
      KARTYA('A harmadik. Egy töltőgép 1 literes tejesdobozokat tölt. A térfogat haranggörbét követ, az átlag 1005 milliliter, a szórás 2,5. a) A dobozok hány százalékában van legalább 1000 milliliter? b) 8000 dobozból várhatóan hányban van kevesebb? c) Mekkora átlagot kell beállítani, hogy csak a dobozok 0,15 százalékában legyen kevesebb?',
        3, 2, GY, null, 'Egy gép által töltött dobozokban a tej térfogata haranggörbével (normális eloszlással) közelíthető, az átlag 1005 ml, a szórás 2,5 ml.\na) A dobozok hány százalékában van legalább 1000 ml tej?\nb) 8000 dobozból várhatóan hányban van 1000 ml-nél kevesebb?\nc) Változatlan szórás mellett mekkora átlagot kell beállítani, hogy a dobozoknak csak kb. 0,15%-ában legyen 1000 ml-nél kevesebb?'),
    ] },
    { kicker: '3. feladat', title: '3. megoldás: hány szórásnyira?', steps: [
      S('a) Az 1000 milliliter 5-tel van az átlag alatt, ez két szórás.', TR('h', F3, 'haranggörbe: átlag 1005 ml, szórás 2,5 ml'), sor('amber', '1', `${tort('1005 − 1000', '2,5')} = 2 szórás`)),
      S('Két szóráson kívül 5 százalék van, alul ennek a fele, 2,5 százalék. Tehát 97,5 százalékban megvan az 1000 milliliter.', M('h', 'rossz', 'jo'), sor('green', 'a', '100% − 2,5% = 97,5%')),
      S('b) 8000-nek a 2,5 százaléka 200 doboz.', sor('red', 'b', '8000 · 0,025 = 200 doboz')),
      S('c) Három szóráson kívül 0,3 százalék van, alul a fele: 0,15. Tehát az 1000 milliliter három szórással legyen az új átlag, az m alatt. Mindkét oldalhoz hozzáadunk 7,5-öt: m egyenlő 1007,5 milliliter.', lev('c)   m − 3 · 2,5', '1000', '+ 7,5'), lev('m', '1007,5')),
      S('Tipikus hiba: az a) részre 95 százalékot írnak. De az átlagnál több tej nem baj, csak az alsó szél számít!', telj(valasz('a) <b>97,5%</b>    b) <b>200 doboz</b>    c) <b>1007,5 ml</b>')), telj(jegyzet('95%? Akkor a túl sok tejet is hibának vetted!'))),
    ] },
    { kicker: '4. feladat', title: 'Két vizsga, két skála', steps: [
      KARTYA('A negyedik. Egy próbavizsgán Dóri magyarból 72, matematikából 64 pontot ért el. A magyar átlaga 60, szórása 8, a matematikáé 50 és 7. Mindkettő haranggörbével közelíthető. a) Melyik tárgyból teljesített jobban a többiekhez képest? b) A vizsgázók körülbelül hány százaléka írt nála jobb matekot? c) Hány pont kellett volna magyarból ugyanilyen jó eredményhez?',
        4, 2, GY, null, 'Egy próbavizsgán Dóri magyarból 72, matematikából 64 pontot ért el. A pontszámok mindkét tárgyból haranggörbével közelíthetők: magyarból az átlag 60, a szórás 8; matematikából az átlag 50, a szórás 7 pont.\na) Melyik tárgyból teljesített jobban a többiekhez képest?\nb) A vizsgázók kb. hány százaléka ért el nála több pontot matematikából?\nc) Hány pont kellett volna magyarból, hogy ugyanolyan jó legyen, mint matematikából?'),
    ] },
    { kicker: '4. feladat', title: '4. megoldás: szórásban mérve', steps: [
      S('a) Magyarból 12 ponttal van az átlag fölött. Ez másfél szórás.', TR('h', F4, 'két haranggörbe: magyar 60 ± 8, matematika 50 ± 7'), M('h', 'a_p'), sor('blue', 'a', `magyar:   ${tort('72 − 60', 8)} = 1,5`)),
      S('Matematikából 14 ponttal, ami két szórás. Tehát matekból volt jobb, pedig kevesebb pontja lett!', M('h', 'b_p'), sor('green', 'a', `matek:   ${tort('64 − 50', 7)} = 2   ⟶   ez a jobb`)),
      S('b) Két szórással az átlag fölött már csak a legjobb 2,5 százalék van.', sor('purple', 'b', '(100% − 95%) : 2 = 2,5%')),
      S('c) Magyarból is két szórás kellene. Legyen a pontszám x: x mínusz 60, osztva 8-cal, az 2. Szorzunk 8-cal: x mínusz 60 egyenlő 16. Hozzáadunk 60-at: x egyenlő 76 pont.', lev('c)   ' + tort('x − 60', 8), '2', '· 8'), lev('x − 60', '16', '+ 60'), lev('x', '76')),
      S('A nyers pontszám önmagában semmit sem mond. Csak az átlaggal és a szórással együtt van jelentése.', telj(valasz('a) <b>matematikából</b>    b) <b>kb. 2,5%</b>    c) <b>76 pont</b>'))),
    ] },
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 20 vagy 25?', steps: [
      S('És itt a videó eleji kérdés! Legyen az egyik osztályban 10, a másikban 30 diák.', TR('o', FF, 'két osztály: 10 és 30 fő'), sor('blue', '1', 'két osztály: 10 és 30 fő')),
      S('Az igazgató az osztályokat átlagolja: 10 meg 30 osztva 2-vel, az 20.', sor('green', '2', `osztályok átlaga: ${tort('10 + 30', 2)} = 20`)),
      S('A diákok közül viszont 10-en mondanak 10-et, és 30-an mondanak 30-at! 100 meg 900, osztva 40-nel, az 25.', sor('purple', '3', `diákok átlaga: ${tort('10 · 10 + 30 · 30', 40)} = 25`)),
      S('Mindketten igazat mondtak, csak más a sokaság: az igazgatónál az osztályok, a kérdőívnél a diákok.', valasz('más a sokaság: <b>osztályok</b> vagy <b>diákok</b>')),
      S('Ezért érzed gyakran, hogy a busz zsúfolt, pedig a cég szerint átlagosan félig üres: a tele buszon többen ülnek, akik panaszkodhatnak!', telj(MIT('ezért is érezzük zsúfoltnak a buszt 🚌'))),
    ] },
    { kicker: '5. feladat', title: 'Akik nem válaszoltak', steps: [
      KARTYA('Az ötödik. Egy szolgáltató 2000 ügyfelének küldött kérdőívet. 150-en válaszoltak, közülük 120-an elégedettek. A hirdetés: ügyfeleink 80 százaléka elégedett. a) Honnan jött a 80 százalék? b) Az adatok alapján legalább és legfeljebb hány százaléka lehet elégedett a 2000 ügyfélnek? c) Bíráld a hirdetést!',
        5, 3, GY, null, 'Egy szolgáltató mind a 2000 ügyfelének kérdőívet küldött. 150-en válaszoltak, közülük 120-an elégedettek. A cég így hirdet: „Ügyfeleink 80%-a elégedett.”\na) Hogyan kapták a 80%-ot?\nb) Az adatok alapján legalább, illetve legfeljebb hány százaléka lehet elégedett a 2000 ügyfélnek?\nc) Helytálló-e a hirdetés? Indokold!'),
    ] },
    { kicker: '5. feladat', title: '5. megoldás: a két szélső eset', steps: [
      S('a) 120 osztva 150-nel, az 0,8. Ez a válaszolók 80 százaléka.', TR('c', F5, 'a 2000 ügyfél 7,5 százaléka válaszolt'), sor('blue', 'a', `${tort(120, 150)} = 0,8:   a <b>válaszolók</b> 80%-a`)),
      S('b) 1850 emberről semmit sem tudunk! A legrosszabb eset: egyikük sem elégedett. Akkor 120 a 2000-ből, 6 százalék.', sor('red', 'b', `legalább:   ${tort(120, 2000)} = 6%`)),
      S('A legjobb eset: mind az 1850 elégedett. Akkor 1970 a 2000-ből, az 98,5 százalék.', sor('green', 'b', `legfeljebb:   ${tort('120 + 1850', 2000)} = 98,5%`)),
      S('6 és 98,5 százalék között bármi lehet az igazság.', valasz('b) legalább <b>6%</b>, legfeljebb <b>98,5%</b>')),
      S('c) A hirdetés nem helytálló: csak a válaszolók 80 százaléka elégedett, és a minta önkéntes. Csak annyit írhatnának: a kérdőívre válaszolók 80 százaléka elégedett.', telj(sor('purple', 'c', 'nem helytálló: önkéntes minta, 7,5%-os válaszadás'))),
    ] },
    { kicker: '6. feladat', title: 'Lassul vagy nem lassul?', steps: [
      KARTYA('A hatodik. Egy klub taglétszáma 2020-tól 2023-ig 100, 150, 200, 250. Az elnök szerint a klub egyenletesen nő, a pénztáros szerint a növekedés lassul. a) Melyiküknek van igaza? b) Ha minden évben 50 új tag jön, melyik évben lesz először 10 százaléknál kisebb az éves növekedés az előző évhez képest?',
        6, 3, GY, null, 'Egy klub taglétszáma a 2020 és 2023 közötti évek végén: 100, 150, 200, 250. Az elnök: „Egyenletesen növekszünk.” A pénztáros: „Évről évre lassul a növekedésünk.”\na) Melyiküknek van igaza?\nb) Ha a létszám továbbra is évente 50 fővel nő, melyik évben lesz először kisebb 10%-nál a növekedés az előző évhez képest?', TR('v', F6, 'taglétszám: 100, 150, 200, 250')),
    ] },
    { kicker: '6. feladat', title: '6. megoldás: abszolút és relatív növekedés', steps: [
      S('a) Az elnök a darabot nézi: évente plusz 50 fő. Ez valóban egyenletes.', TR('v', F6, 'taglétszám: 100, 150, 200, 250'), sor('blue', 'a', 'elnök: +50, +50, +50 fő')),
      S('A pénztáros a százalékot nézi: 50 a 100-hoz, 50 a 150-hez, 50 a 200-hoz. 50, 33,3 és 25 százalék. Ez valóban csökken.', sor('purple', 'a', 'pénztáros: 50%,   33,3%,   25%')),
      S('b) 2020 után k évvel a létszám 100 meg 50k, a következő évi növekedés tehát 50 osztva ezzel. Legyen kisebb, mint 0,1! A nevező pozitív, ezért szorzunk vele, és a jel marad: 50 kisebb, mint 10 meg 5k.', lev('b)   ' + tort(50, '100 + 50k'), '0,1', '· (100 + 50k)', { jel: '&lt;' }), lev('50', '10 + 5k', '− 10', { jel: '&lt;' })),
      S('Kivonunk 10-et: 40 kisebb, mint 5k. Osztunk 5-tel: 8 kisebb, mint k.', lev('40', '5k', ': 5', { jel: '&lt;' }), lev('8', 'k', null, { jel: '&lt;' })),
      S('A legkisebb jó k a 9: 2029 végén 550 tag van, 2030-ban lesz belőle 600. Ez 9,1 százalék.', ELL(`2030:   ${tort(50, 550)} ≈ 9,1%`)),
      S('Vigyázz: k egyenlő 8-nál még pontosan 10 százalék, az nem kisebb! És a 9 az alapév, a növekedés a következő évé.', telj(valasz('a) <b>mindkettőjüknek</b>, mást mérnek      b) <b>2030</b>-ban')), telj(jegyzet('2029-ben: 50 : 500 = 10%, még nem kisebb!'))),
    ] },
    { kicker: '7. feladat', title: 'A gólya hozza?', steps: [
      KARTYA('A hetedik. Két faluban megszámolták a gólyafészkeket és az egy év alatt született gyerekeket. Az A faluban 1000 háztartás, 10 fészek és 12 újszülött van, a B-ben 3000, 30 és 36. a) Hány gyerek jut egy fészekre a két faluban? b) Hány fészek és hány gyerek jut 1000 háztartásra? c) Bizonyítja-e ez, hogy a gólya hozza a gyereket?',
        7, 2, GY, null, 'Két faluban megszámolták a gólyafészkeket és az egy év alatt született gyerekeket.\na) Hány gyerek jut egy gólyafészekre a két faluban?\nb) Hány fészek, illetve hány gyerek jut 1000 háztartásra?\nc) Bizonyítják-e az adatok, hogy a gólya hozza a gyereket? Indokold!', SZ('t', T7, 'A falu: 1000, 10, 12; B falu: 3000, 30, 36')),
    ] },
    { kicker: '7. feladat', title: '7. megoldás: szűrd ki a közös okot!', steps: [
      S('a) 12 osztva 10-zel 1,2, és 36 osztva 30-cal is 1,2. Tökéletes az együttjárás!', TR('o', F7, 'közös ok háromszöge: falu mérete, gólya, gyerek'), M('o', 'ab'), sor('blue', 'a', '12 : 10 = 1,2      36 : 30 = 1,2')),
      S('b) Az A faluban 1000 háztartásra 10 fészek és 12 gyerek jut. A B-ben, 3-mal osztva, szintén 10 és 12.', sor('green', 'b', '1000 háztartásra: 10 fészek, 12 gyerek, mindkettőben')),
      S('Tehát a háztartások számához képest nincs különbség a két falu között.', cs('o', { mutat: ['x', 'C'] }), sor('purple', '!', 'háztartásonként nincs különbség')),
      S('c) A közös ok a falu mérete: több házon több fészek van, és több családban több gyerek születik.', M('o', 'ca', 'cb'), valasz('c) <b>nem</b>: a közös ok a falu mérete')),
      S('Jó módszer: a darabszámot oszd el a közös ok nagyságával! Ha az együttjárás eltűnik, megtaláltad a magyarázatot.', telj(jegyzet('Nézd fejenként, háztartásonként, kilométerenként!'))),
    ] },
    { kicker: 'Házi kihívás', title: 'Házi kihívás 🏠', steps: [
      S('A házi kihívás! Egy iskola három osztályába 12, 18 és 30 diák jár. a) Mennyi az osztálylétszámok átlaga? b) Minden diák leírja az osztálya létszámát. Mennyi a válaszok átlaga? c) Bizonyítsd be, hogy két osztálynál a b)-féle átlag sosem kisebb az a)-félénél!',
        telj({ t: 'feladat', n: 0, szint: 3, html: 'Egy iskola három osztályába 12, 18 és 30 diák jár.\na)  Mennyi az osztálylétszámok átlaga?\nb)  Minden diák leírja az osztálya létszámát. Mennyi a válaszok átlaga?\nc)  Bizonyítsd be, hogy két osztály (a és b fő) esetén a diákok válaszainak átlaga sosem kisebb az osztálylétszámok átlagánál!' })),
      S('Segítség a c) részhez: rendezd át úgy az egyenlőtlenséget, hogy egy teljes négyzetet kapj!', telj(OTLET(`c) ${tort('a² + b²', 'a + b')} ≥ ${tort('a + b', 2)}   ⟺   (a − b)² ≥ 0`)), telj(jegyzet('Eredmény: a) 20     b) 1368 : 60 = 22,8'))),
    ] },
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Rétegzett mintánál minden rétegből ugyanannyiad rész kell.', sor('blue', '1', 'rétegzett minta: azonos arány minden rétegből')),
      S('Haranggörbénél az első lépés mindig az, hogy hány szórásnyira van az érték az átlagtól.', sor('green', '2', 'haranggörbe: (adat − átlag) : szórás')),
      S('Összesített arány előtt nézd meg a csoportokat!', sor('purple', '3', 'Simpson: nézd meg csoportonként is!')),
      S('És mindig tisztázd, kikről szól az átlag, és kik nem válaszoltak!', sor('amber', '4', 'ki a sokaság? ki hiányzik?')),
      S('Ezzel a statisztika témakör végére értünk. A következő a valószínűség! Szép munka volt, szia!', eredmeny('Statisztika: kész! 💪')),
    ] },
  ],
};
