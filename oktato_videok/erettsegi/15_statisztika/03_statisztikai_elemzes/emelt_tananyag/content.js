// Érettségi · 15. Statisztika · 15.3 Statisztikai elemzés és manipuláció · EMELT TANANYAG
// Mintavétel és reprezentativitás, rétegzett minta, túlélési torzítás, Simpson-paradoxon, haranggörbe és a 68–95–99,7 szabály, összetett állítások bírálata.
// Hivatalos feladat nincs benne (2021. okt. emelt 7. b): 8.4 emelt feladatmegoldás). Párja: ../emelt_feladatmegoldas. Minden adat kitalált.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19. Ábrák: ../abrak153.js és ../../diagram.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, tort, cs, SZUNET, D, telj, S, TR, M, ELL, OTLET, MIT } = require('../../kozos15');
const X = require('../abrak153');

const F4 = X.minta();
const T6 = D.tabla([['évfolyam', 'létszám', 'minta'], ['9.', 240, 12], ['10.', 220, 11], ['11.', 180, 9], ['12.', 160, 8], ['összesen', 800, 40]], { fej: 'mind', szel: [180, 150, 130], r: ['c1_2', 'c2_2', 'c3_2', 'c4_2'] });
const F7 = X.gep();
const T8 = D.tabla([['', 'enyhe', 'súlyos', 'összesen'], ['A', '95 / 100', '240 / 400', '335 / 500'], ['B', '360 / 400', '50 / 100', '410 / 500']], { fej: 'mind', szel: [70, 180, 180, 190], r: ['c1_3', 'c2_3'] });
const F9 = X.csikok([{ nev: 'A', r: [[20, 'enyhe', 'green'], [80, 'súlyos: 400 fő', 'red']] }, { nev: 'B', r: [[80, 'enyhe: 400 fő', 'green'], [20, 'súlyos', 'red']] }], { W: 640 });
const J = ['−3σ', '−2σ', '−σ', 'μ', '+σ', '+2σ', '+3σ'];
const F11 = X.harang({ mu: 0, sz: 1, jelek: J });
const F12 = X.harang({ jelek: J, savok: [{ k: 's3', a: -3, b: 3, szin: 'blue' }, { k: 's2', a: -2, b: 2, szin: 'green' }, { k: 's1', a: -1, b: 1, szin: 'amber' }] });
const F13 = X.harang({ mu: 500, sz: 4, x: 'tömeg (g)', savok: [{ k: 'koz', a: -2, b: 2, szin: 'green', s: '95%' }, { k: 'also', a: -3.4, b: -2, szin: 'red', s: '2,5%' }, { k: 'felso', a: 2, b: 3.4, szin: 'red', s: '2,5%' }] });
const F14 = D.egyben([D.elotag(X.harang({ mu: 60, sz: 5, H: 250, x: 'A teszt', savok: [{ k: 'p', a: 1.9, b: 2.1, szin: 'red' }] }), 'a_'), D.elotag(X.harang({ mu: 70, sz: 10, H: 250, x: 'B teszt', savok: [{ k: 'p', a: 0.9, b: 1.1, szin: 'red' }] }), 'b_')]);
const F15 = D.hiszt({ hatarok: [0, 1, 2, 3, 4, 5, 6, 7, 8], magas: [4, 18, 13, 7, 4, 2, 1, 1], max: 20, lepes: 5, y: 'háztartás', x: 'havi jövedelem (100 ezer Ft)' });
const F18 = X.harang({ mu: 60, sz: 0.2, x: 'hossz (mm)', savok: [{ k: 'koz', a: -2, b: 2, szin: 'green', s: '95%' }, { k: 'f1', a: 1, b: 3.4, szin: 'amber', s: '16%' }] });

module.exports = {
  id: 'erettsegi_15_3_emelt_statisztikai_elemzes',
  course: 'Érettségi · Emelt szint · 15. Statisztika',
  lesson: 'Statisztikai elemzés – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma arról lesz szó, mikor hihetsz egy felmérésnek, és hogyan csaphat be egy teljesen szabályos számolás.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Két kezelést hasonlítanak össze. Az A jobb eredményt ad az enyhe betegeknél. A súlyos betegeknél is az A a jobb.',
      show: [{ t: 'emojik', e: ['💊', '🏥'], at: 0.1 }, { t: 'iras', text: 'enyhe: A jobb,  súlyos: A jobb', at: 0.5 }] },
    { say: 'Összesítve viszont a B gyógyít nagyobb arányban! Nincs benne számolási hiba. Lehetséges ez? A válasz a videóban lesz.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Megnézzük a mintavételt, a túlélési torzítást, a Simpson-paradoxont és a haranggörbét.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [{ html: 'Mintavétel', szo: 'mintavételt' }, { html: 'Túlélési torzítás', szo: 'túlélési' }, { html: 'Simpson-paradoxon', szo: 'Simpson-paradoxont' }, { html: 'Haranggörbe', szo: 'haranggörbét' }] } },
    { say: 'Papírt, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 15.3', title: 'Statisztikai elemzés – emelt szint', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      S('Ez a legújabb része a követelményeknek. Az írásbelin eddig ritkán szerepelt: 13 feladatsorból egyben.', kiemelt('blue', 'Új és ritka téma', '13 emelt feladatsorból 1-ben (2020–2026)')),
      S('A szóbelin viszont könnyen előkerülhet, mert ott alkalmazásokról is beszélni kell.', sor('purple', '🎤', 'szóbeli: adathalmazok jellemzése, alkalmazások')),
      S('Mire készülj? Tudd megmondani, mikor jó egy minta.', sor('blue', '1', 'mikor reprezentatív egy minta?')),
      S('Tudj bánni a haranggörbével: átlag, szórás, 68, 95 és 99,7 százalék.', sor('green', '2', 'haranggörbe: 68 – 95 – 99,7')),
      S('És tudj megcáfolni egy rossz következtetést, számokkal.', sor('amber', '3', 'hibás következtetés cáfolása')),
    ] },
    // 3
    { kicker: 'Mintavétel', title: 'Sokaság és minta', steps: [
      S('Hány órát alszanak a magyar középiskolások? Mindenkit megkérdezni szinte lehetetlen. Ezért csak néhányukat kérdezzük meg.', OTLET('nem kérdezhetsz meg mindenkit')),
      S('Akikről tudni akarunk valamit, azok a sokaság. Akiket megkérdezünk, azok a minta.', kiemelt('blue', 'Sokaság és minta', 'sokaság: akikről állítani akarunk valamit\nminta: akiket tényleg megvizsgálunk')),
      S('A mintától azt várjuk, hogy olyan legyen, mint a sokaság kicsiben. Az ilyen mintát reprezentatívnak hívjuk.', sor('green', '1', 'reprezentatív: a sokaság arányait tükrözi')),
      S('Gondolj a levesre! Egy kanál elég a kóstoláshoz, ha előtte jól megkeverted. Ha nem keverted meg, a nagy merőkanál sem segít.', sor('amber', '🥣', 'egy kanál elég, ha jól megkeverted')),
      S('Tehát nem a méret a legfontosabb, hanem az, hogyan választottad ki a mintát.', jegyzet('A nagy minta sem jó, ha rosszul választották ki!')),
    ] },
    // 4
    { kicker: 'Mintavétel', title: 'Három jó módszer', steps: [
      S('40 emberből szeretnénk 8-at kiválasztani. A színek a korosztályokat jelölik: 20 kék, 10 zöld és 10 sárga.', TR('m', F4, '40 pont három színben: 20 kék, 10 zöld, 10 sárga'), sor('blue', '?', '40 emberből 8')),
      S('Első módszer: véletlen kiválasztás, sorsolással. Mindenkinek ugyanakkora az esélye.', cs('m', { mutat: ['v'] }), sor('red', '1', 'egyszerű véletlen: sorsolás')),
      S('Második: szisztematikus. Egy névsorból minden ötödik embert választod, véletlen kezdőponttal.', cs('m', { rejt: ['v'], mutat: ['s'] }), sor('purple', '2', 'szisztematikus: minden 5. ember')),
      S('Harmadik: rétegzett. Minden korosztályból annyit sorsolsz, amennyi az arányának megfelel: 4 kéket, 2 zöldet, 2 sárgát.', cs('m', { rejt: ['s'], mutat: ['r'] }), sor('green', '3', 'rétegzett: 4 kék + 2 zöld + 2 sárga')),
      S('A közös bennük: a kiválasztásban a véletlen dönt, nem a kényelem, és nem a megkérdezettek kedve.', telj(eredmeny('a véletlen dönt, nem a kényelem'))),
    ] },
    // 5
    { kicker: 'Mintavétel', title: 'Három rossz módszer', steps: [
      S('Ezek a módszerek viszont torzítanak. Az első: megkérdezed, aki éppen kéznél van. Ha az edzőteremben kérdezed, ki sportol, sok igent kapsz.', sor('red', '1', 'kényelmi minta: aki épp ott van')),
      S('A második: önkéntes kitöltés az interneten. Főleg az válaszol, akit nagyon érdekel, vagy nagyon dühös.', sor('red', '2', 'önkéntes minta: akinek erős a véleménye')),
      S('A harmadik: alacsony válaszadás. Hiába küldtél ki 10 ezer kérdőívet, ha 300 jött vissza.', sor('red', '3', 'nem válaszolók: ők miben mások?')),
      S('Igaz, hogy 100 ezer önkéntes kitöltő többet ér, mint 1000 kisorsolt ember? Nem! A nagy minta a véletlen hibát csökkenti, a torzítást nem.', kiemelt('blue', 'Két különböző hiba', 'véletlen hiba: nagyobb mintával csökken\ntorzítás: a nagyobb minta sem segít rajta')),
      S('Az indoklásban mindig mondd meg, melyik irányba torzít! Például: az edzőteremben a sportolók aránya túl nagynak látszik.', jegyzet('Írd oda: miért, és melyik irányba torzít?')),
    ] },
    // 6
    { kicker: 'Mintavétel', title: 'Rétegzett minta számolása', steps: [
      S('Egy 800 fős iskolában 40 diákot kérdeznek meg, évfolyamok szerint rétegzett mintával. Hány diákot válasszanak az egyes évfolyamokról?', TR('t', T6, 'létszámok: 240, 220, 180, 160, összesen 800; minta: 12, 11, 9, 8'), sor('blue', '?', '800 diák ⟶ 40 fős minta')),
      S('A minta a sokaság huszada: 40 osztva 800-zal az 0,05, vagyis 5 százalék.', sor('amber', '1', `${tort(40, 800)} = 0,05 = 5%`)),
      S('Minden évfolyam 5 százaléka kell: 240-ből 12, 220-ból 11.', M('t', 'c1_2', 'c2_2'), sor('purple', '2', '240 · 0,05 = 12,      220 · 0,05 = 11')),
      S('180-ból 9, 160-ból 8.', M('t', 'c3_2', 'c4_2'), sor('purple', '3', '180 · 0,05 = 9,      160 · 0,05 = 8')),
      S('Az összeg 40. És egy évfolyamon belül kit? Azt már sorsolással.', telj(ELL('12 + 11 + 9 + 8 = 40')), telj(jegyzet('Az évfolyamon belül sorsolni kell!'))),
    ] },
    // 7
    { kicker: 'Torzítás', title: 'A visszatért repülőgépek', steps: [
      S('Egy híres történet a második világháborúból. A bevetésről visszatért gépeken bejelölték a találatokat. Hol erősítenéd meg a gépet?', TR('g', F7, 'repülőgép felülnézetben, a találatok a szárnyakon és a törzsön'), M('g', 'p'), sor('blue', '?', 'hova kerüljön a páncél?')),
      S('Az első ötlet: ahol a legtöbb a lyuk, a szárnyakra és a törzsre. Wald Ábrahám, a magyar matematikus viszont mást mondott.', sor('red', '1', 'oda, ahol sok a lyuk?')),
      S('Oda kell a páncél, ahol nincs találat: a motorokra és a pilótafülkére!', M('g', 'u'), sor('green', '2', 'oda, ahol NINCS lyuk!')),
      S('Miért? Mert a minta csak a visszatért gépekből áll. Akiket a motorjukon találtak el, azok nem tértek vissza.', valasz('a minta: csak a <b>túlélők</b>')),
      S('Ez a túlélési torzítás. Ugyanez történik, ha csak sikeres vállalkozókat kérdezel meg, mi a siker titka: a megbukottakról semmit sem tudsz meg.', telj(jegyzet('Mindig kérdezd meg: ki hiányzik a mintából?'))),
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: melyik kezelés jobb?', steps: [
      S('És itt a videó eleji fejtörő! A táblázat azt mutatja, hány betegből hány gyógyult meg.', TR('t', T8, 'gyógyultak: A enyhe 95/100, súlyos 240/400; B enyhe 360/400, súlyos 50/100'), sor('blue', '?', 'gyógyultak / kezeltek')),
      S('Az enyhe eseteknél az A 95 százalékos, a B 360 a 400-ból, az 90. Az A jobb.', cs('t', { szin: [['h1_1', 'zold']] }), sor('green', '1', 'enyhe:   A 95%   >   B 90%')),
      S('A súlyosaknál az A 240 a 400-ból, az 60 százalék, a B csak 50. Megint az A jobb.', cs('t', { szin: [['h1_2', 'zold']] }), sor('green', '2', 'súlyos:   A 60%   >   B 50%')),
      S('Most összesítsük! Az A 335 az 500-ból, 67 százalék. A B 410 az 500-ból, 82 százalék!', cs('t', { mutat: ['c1_3', 'c2_3'], szin: [['h2_3', 'sarga']] }), sor('red', '3', 'összesen:   A 67%   <   B 82%')),
      S('Megfordult az eredmény! Nincs számolási hiba. Ezt hívják Simpson-paradoxonnak.', telj(kiemelt('blue', 'Simpson-paradoxon', 'Minden csoportban az egyik a jobb, összesítve mégis a másik.'))),
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'Mi áll a háttérben?', steps: [
      S('Nézd meg, kik kerültek az egyes kezelésekhez! Az A-hoz 80 százalékban súlyos betegek, a B-hez 80 százalékban enyhék.', TR('c', F9, 'összetétel: A 20% enyhe, 80% súlyos; B 80% enyhe, 20% súlyos'), sor('blue', '1', 'A: főleg súlyos,      B: főleg enyhe')),
      S('Az összesített arány súlyozott átlag. Az A-nál 0,2-szer 95 meg 0,8-szor 60, az 67.', sor('purple', '2', '0,2 · 95 + 0,8 · 60 = 67')),
      S('A B-nél 0,8-szor 90 meg 0,2-szer 50, az 82. Más súlyokkal átlagoltunk!', sor('purple', '3', '0,8 · 90 + 0,2 · 50 = 82')),
      S('Melyik kezelést választanád? Akár enyhe, akár súlyos a beteg, az A a jobb. Itt tehát a csoportonkénti adat a mérvadó.', valasz('az <b>A</b> kezelés a jobb')),
      S('A háttérben egy rejtett szempont van: a betegség súlyossága. Ha két arányt összehasonlítasz, kérdezd meg, ugyanolyan összetételű-e a két csoport!', telj(jegyzet('Ugyanolyan összetételű a két csoport?'))),
    ] },
    // 10
    { kicker: 'Haranggörbe', title: 'Nagy adathalmazok alakja', steps: [
      S('Ha nagyon sok ember magasságát megméred, és finom osztályokkal hisztogramot rajzolsz, az oszlopok teteje egy harang alakú görbéhez simul.', TR('h', F11, 'haranggörbe, középen az átlag'), sor('blue', '1', 'sok adat, finom osztályok ⟶ harang')),
      S('A közepe az átlag, ennek a jele mű. A görbe erre szimmetrikus, ezért az átlag, a medián és a módusz itt egybeesik.', sor('red', '2', 'μ: átlag = medián = módusz')),
      S('A szórás, a szigma azt mondja meg, milyen széles a harang.', sor('green', '3', 'σ: szórás, a harang szélessége')),
      S('Ezt normális eloszlásnak hívják. Nagyjából ilyen a testmagasság, a mérési hiba, vagy a gyártott alkatrészek mérete.', telj(MIT('testmagasság, mérési hiba, alkatrészek mérete'))),
    ] },
    // 11
    { kicker: 'Haranggörbe', title: 'A 68 – 95 – 99,7 szabály', steps: [
      S('Itt a legfontosabb szabály! Az átlagtól egy szóráson belül van az adatok körülbelül 68 százaléka.', TR('h', F12, 'haranggörbe három sávval'), M('h', 's1'), sor('amber', '1', 'μ ± σ:   kb. 68%')),
      S('Két szóráson belül körülbelül 95 százalék.', M('h', 's2'), sor('green', '2', 'μ ± 2σ:   kb. 95%')),
      S('Három szóráson belül 99,7 százalék, vagyis majdnem mindenki.', M('h', 's3'), sor('blue', '3', 'μ ± 3σ:   kb. 99,7%')),
      S('A maradék a két szélen fele-fele arányban oszlik meg. Két szóráson kívül 5 százalék van, tehát oldalanként 2,5.', sor('purple', '4', 'két szélen:   (100% − 95%) : 2 = 2,5%')),
      S('Ezt a felezést felejtik el a legtöbben. Csak akkor szabad, ha a görbe szimmetrikus, de a harang az.', telj(jegyzet('Az egyik szélen csak a maradék FELE van!'))),
    ] },
    // 12
    { kicker: 'Haranggörbe', title: 'Félkilós kenyerek', steps: [
      S('Egy pékségben a félkilós kenyerek tömege haranggörbét követ, az átlag 500 gramm, a szórás 4 gramm. 2000 kenyérből várhatóan hány lesz 492 grammnál könnyebb?', TR('h', F13, 'haranggörbe: átlag 500 g, szórás 4 g'), sor('blue', '?', 'μ = 500 g,   σ = 4 g;      492 g alatt?')),
      S('Hány szórásnyira van a 492? 500 mínusz 492 az 8, ez két szórás.', sor('amber', '1', `${tort('500 − 492', 4)} = 2 szórás`)),
      S('Két szóráson belül, 492 és 508 között van a kenyerek 95 százaléka.', M('h', 'koz'), sor('green', '2', '492 g és 508 g között: 95%')),
      S('Kívül 5 százalék, de ebből csak a fele könnyebb. Ez 2,5 százalék.', M('h', 'also', 'felso'), sor('red', '3', '492 g alatt: 2,5%')),
      S('2000-nek a 2,5 százaléka 50 kenyér.', telj(valasz('2000 · 0,025 = <b>50 kenyér</b>')), telj(jegyzet('100 kenyér? Akkor a túl nehezeket is beleszámoltad!'))),
    ] },
    // 13
    { kicker: 'Haranggörbe', title: 'Melyik teszt sikerült jobban?', steps: [
      S('Az A teszten 70 pontot értél el, ott az átlag 60, a szórás 5. A B teszten 80 pontot, ott az átlag 70, a szórás 10. Melyik a jobb eredmény?', TR('h', F14, 'két haranggörbe: A átlag 60, szórás 5; B átlag 70, szórás 10'), sor('blue', '?', 'A: 70 pont,      B: 80 pont')),
      S('Mindkétszer 10 ponttal vagy az átlag fölött. De az A teszten a 10 pont két szórás!', M('h', 'a_p'), sor('green', '1', `A:   ${tort('70 − 60', 5)} = 2 szórás`)),
      S('A B teszten csak egy.', M('h', 'b_p'), sor('purple', '2', `B:   ${tort('80 − 70', 10)} = 1 szórás`)),
      S('Az A teszten a legjobb 2,5 százalékban vagy, a B-n csak a legjobb 16-ban. Mert 100 mínusz 68, az 32, és ennek a fele 16.', valasz('az <b>A</b> teszt: legjobb 2,5%')),
      S('Két különböző skálát így hasonlítasz össze: hány szórásnyira van az adat az átlagtól.', telj(kiemelt('blue', 'Összehasonlítás szórásban mérve', tort('adat − átlag', 'szórás')))),
    ] },
    // 14
    { kicker: 'Haranggörbe', title: 'Nem minden adat harang alakú', steps: [
      S('Ez 50 háztartás havi jövedelme. Ez nem harang: jobbra hosszan elnyúlik.', TR('h', F15, 'jobbra ferde hisztogram: 4, 18, 13, 7, 4, 2, 1, 1'), sor('red', '1', 'jobbra ferde eloszlás')),
      S('Ilyenkor a néhány magas adat az átlagot jobbra húzza, így az nagyobb a mediánnál.', sor('purple', '2', 'jobbra ferde: átlag > medián')),
      S('A 68–95–99,7 szabály itt nem használható! Számolni lehet vele, de az eredmény értelmetlen lesz.', valasz('ferde eloszlásra <b>nem jó</b> a 68–95–99,7')),
      S('Tehát a feladatban mindig keresd meg azt a mondatot, hogy az eloszlás haranggörbével közelíthető, vagy normális. Nélküle ne használd!', telj(jegyzet('Csak akkor használd, ha a feladat haranggörbét említ!'))),
    ] },
    // 15
    { kicker: 'Bírálat', title: 'Találd meg a hibákat!', steps: [
      S('Egy cikket olvasol: „Honlapunkon 12 ezren töltötték ki a kérdőívet. Akik reggeliznek, azok jegyátlaga 0,4-del jobb. Reggelizz, és jobban tanulsz!” Hány hibát találsz?', telj(kiemelt('amber', 'A cikk', '„Honlapunkon 12 000-en töltötték ki a kérdőívet. Akik reggeliznek, azok jegyátlaga 0,4-del jobb. Reggelizz, és jobban tanulsz!”'))),
      S('Egy: önkéntes minta. Csak a honlap olvasói töltötték ki, akiknek volt kedvük. A 12 ezer nagy szám, de ezen nem segít.', sor('red', '1', 'önkéntes minta: nem reprezentatív')),
      S('Kettő: ok-okozat. Lehet közös ok, például a nyugodt, rendezett otthon.', sor('red', '2', 'együttjárás ≠ ok-okozat; közös ok: rendezett otthon')),
      S('Három: az adat bevallásos. Mindenki maga írta be a jegyeit, senki nem ellenőrizte.', sor('red', '3', 'bevalláson alapuló, ellenőrizetlen adat')),
      S('Négy: hiányzik a szóródás. 0,4 különbség soknak számít, ha a szórás 0,2, de kevésnek, ha 1.', sor('red', '4', 'nem tudjuk a szórást')),
      S('A reggeli ettől még lehet hasznos! Csak ebből a felmérésből nem következik.', jegyzet('Nem az állítás hamis, hanem a bizonyítás hiányzik!')),
    ] },
    // 16
    { kicker: 'Döntsd el!', title: 'Négy állítás', steps: [
      S('Négy állítás, döntsd el mindegyiket! Az első: a nagyobb minta mindig reprezentatívabb. A rosszul választott nagy minta is rossz. Hamis.', hamis('nagyobb minta ⟶ reprezentatívabb')),
      S('A második: ha minden csoportban az A az eredményesebb, akkor összesítve is az. A Simpson-paradoxon az ellenpélda: hamis.', hamis('minden csoportban jobb ⟶ összesítve is jobb')),
      S('A harmadik: haranggörbénél az adatok körülbelül 16 százaléka nagyobb az átlag plusz egy szórásnál. 100 mínusz 68 fele 16, igaz.', igaz('μ + σ fölött: kb. 16%')),
      S('A negyedik: jobbra ferde eloszlásnál az átlag többnyire nagyobb a mediánnál. Igaz.', igaz('jobbra ferde: általában átlag > medián')),
      S('Ha hamisnak mondasz valamit, legyen kéznél egy ellenpélda. Az első kettőhöz ma láttál is egyet-egyet.', jegyzet('hamis ⟶ ellenpélda')),
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy üzemben a csavarok hossza haranggörbét követ: az átlag 60 milliméter, a szórás 0,2. Jó a csavar, ha 59,6 és 60,4 közé esik. a) 10 ezer csavarból várhatóan hány lesz selejt? b) A csavarok hány százaléka hosszabb 60,2-nél? c) A három műszak 500, 300 és 200 csavart gyártott, ezekből 50-et ellenőriznek rétegzett mintával. Hányat vegyenek műszakonként? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Egy üzemben a csavarok hossza haranggörbével (normális eloszlással) közelíthető: az átlag 60 mm, a szórás 0,2 mm. Jó a csavar, ha a hossza 59,6 mm és 60,4 mm közé esik.\na)  10 000 csavarból várhatóan hány a selejt?\nb)  A csavarok hány százaléka hosszabb 60,2 mm-nél?\nc)  A három műszak 500, 300 és 200 csavart gyártott. Ezekből 50 darabos, műszakonként rétegzett mintát vesznek. Hány csavart vizsgálnak az egyes műszakokból?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Megoldás: csavarok', steps: [
      S('Nézzük! a) 60,4 mínusz 60, az 0,4, vagyis két szórás. Ezen belül van a 95 százalék, tehát 5 százalék a selejt.', TR('h', F18, 'haranggörbe: átlag 60 mm, szórás 0,2 mm'), M('h', 'koz'), sor('green', 'a', '0,4 : 0,2 = 2 szórás   ⟶   95% jó')),
      S('10 ezernek az 5 százaléka 500. Itt mindkét szél selejt, ezért nem felezünk!', sor('red', 'a', '10 000 · 0,05 = 500 selejt')),
      S('b) 60,2 egy szórás az átlag fölött. Egy szóráson kívül 32 százalék van, ennek a fele 16.', cs('h', { rejt: ['koz'], mutat: ['f1'] }), sor('amber', 'b', '(100% − 68%) : 2 = 16%')),
      S('c) 50 osztva 1000-rel 5 százalék. 500-ból 25, 300-ból 15, 200-ból 10.', sor('purple', 'c', '5%:   25 + 15 + 10 = 50')),
      S('Az a) részben két szél kellett, a b)-ben csak egy. Mindig olvasd el, melyik oldalt kérdezik!', telj(valasz('a) <b>500</b>    b) <b>16%</b>    c) <b>25, 15, 10</b>')), telj(jegyzet('Egy szél vagy két szél? Ezen múlik a felezés!'))),
    ] },
    // 19
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! A jó mintát a véletlen választja ki, és nem a mérete teszi reprezentatívvá.', sor('blue', '1', 'jó minta: véletlen kiválasztás')),
      S('Mindig kérdezd meg, ki hiányzik a mintából!', sor('red', '2', 'túlélési torzítás: ki hiányzik?')),
      S('Simpson-paradoxon: az összesített arány félrevezethet, ha a csoportok összetétele különböző.', sor('purple', '3', 'Simpson: nézd meg az összetételt!')),
      S('Haranggörbe: 68, 95 és 99,7 százalék, és a két szélen fele-fele.', sor('green', '4', 'haranggörbe: 68 – 95 – 99,7')),
      S('A következő videóban feladatokon próbáljuk ki mindezt. Ügyes voltál, szia!', eredmeny('Ki hiányzik? Mi a háttér? Mekkora a szórás? 🕵️')),
    ] },
  ],
};
