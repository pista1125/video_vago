// Érettségi · 15. Statisztika · 15.1 Adatok rendezése és ábrázolása · EMELT TANANYAG
// Hisztogram egyenlő és egyenlőtlen osztályokkal, gyakorisági poligon, kumulált gyakoriság (ogiva), kétszempontos táblázat, 100%-os halmozott oszlop, diagramválasztás indoklással.
// Hivatalos feladat nincs benne (2026. okt. emelt 4. a): 7.2 emelt feladatmegoldás). Párja: ../emelt_feladatmegoldas. Minden adat kitalált.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19. Ábrák: ../abrak151.js és ../../diagram.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, tort, cs, SZUNET, D, telj, S, TR, M, ELL, OTLET, MIT } = require('../../kozos15');
const { halmoz, ikonok } = require('../abrak151');

const H4 = [0, 20, 40, 60, 80, 100], N4 = [4, 8, 14, 10, 4];
const F3a = D.oszlop({ cimkek: ['0', '1', '2', '3'], ertekek: [3, 6, 4, 2], max: 8, lepes: 2, y: 'fő', x: 'testvérek száma', ertek: false, W: 480, H: 330 });
const F3b = D.hiszt({ hatarok: [150, 160, 170, 180, 190], magas: [3, 7, 6, 2], max: 8, lepes: 2, y: 'fő', x: 'magasság (cm)', W: 480, H: 330, szin: 'amber' });
const F3 = D.egyben([D.elotag(F3a, 'a_'), `${F3b.replace(/^(<svg[^>]*>)/, '$1<g data-k="jobb" data-r="">').replace(/<\/svg>$/, '</g></svg>')}`]);
const F4 = D.hiszt({ hatarok: H4, magas: N4, max: 16, lepes: 4, y: 'fő', x: 'pont', felirat: N4.map(String), poli: true, r: true });
const F5 = D.hiszt({ hatarok: [0, 20, 60], magas: [20, 40], max: 50, lepes: 10, y: 'fő', x: 'életkor (év)', felirat: ['20 fő', '40 fő'], szinek: ['blue', 'amber'], r: true });
const F6 = D.hiszt({ hatarok: [0, 20, 60], magas: [1, 1], max: 1.5, lepes: 0.5, y: 'fő / év', x: 'életkor (év)', felirat: ['20 fő', '40 fő'], szinek: ['blue', 'amber'], r: true });
const H7 = [0, 10, 20, 30, 60, 120], S7 = [0.8, 1.4, 1, 0.4, 0.1];
const T7 = D.tabla([['perc', 'fő', 'szélesség', 'sűrűség'], ['0–10', 8, 10, 0.8], ['10–20', 14, 10, 1.4], ['20–30', 10, 10, 1], ['30–60', 12, 30, 0.4], ['60–120', 6, 60, 0.1]], { fej: 'mind', szel: [150, 90, 170, 160], r: ['c1_2', 'c2_2', 'c3_2', 'c4_2', 'c5_2', 'c1_3', 'c2_3', 'c3_3', 'c4_3', 'c5_3'] });
const F7 = D.hiszt({ hatarok: H7, magas: S7, max: 1.6, lepes: 0.4, y: 'fő / perc', x: 'perc', r: true, m: 30 });
const F8 = D.hiszt({ hatarok: [0, 10, 30, 50], magas: [0.02, 0.03, 0.01], max: 0.04, lepes: 0.01, y: 'relatív gyakoriság / perc', x: 'perc', felirat: ['20%', '60%', '20%'], r: ['e'] });
const T9 = D.tabla([['pont', 'fő', 'kumulált'], ['0–20', 4, 4], ['20–40', 8, 12], ['40–60', 14, 26], ['60–80', 10, 36], ['80–100', 4, 40]], { fej: 'mind', szel: [160, 110, 180], r: ['c1_2', 'c2_2', 'c3_2', 'c4_2', 'c5_2'] });
const og = (seged, r) => D.vonal({ xek: H4, ertekek: [0, 4, 12, 26, 36, 40], min: 0, max: 40, lepes: 10, y: 'fő', x: 'pont', xlepes: 20, seged, r });
const F10 = og([{ x: 51.43, y: 20, k: 'med' }], true), F11 = og([{ x: 68, y: 30, k: 'q3', szin: 'purple' }, { x: 60, y: 26, k: 'hat', szin: 'green' }], false);
const T12 = D.tabla([['', 'sportol', 'nem', 'össz.'], ['lány', 42, 28, 70], ['fiú', 35, 15, 50], ['össz.', 77, 43, 120]], { fej: 'mind', szel: [120, 150, 120, 130], r: ['c1_2', 'c2_1', 'c2_3', 'c3_2', 'c3_1'] });
const T13 = D.tabla([['', 'sportol', 'nem', 'össz.'], ['lány', 42, 28, 70], ['fiú', 35, 15, 50], ['össz.', 77, 43, 120]], { fej: 'mind', szel: [120, 150, 120, 130] });
const F14 = halmoz({ cimkek: ['lány', 'fiú'], sorozatok: [{ nev: 'sportol', ertekek: [42, 35], szin: 'green' }, { nev: 'nem', ertekek: [28, 15], szin: 'szurke' }], szaz: true, r: true, W: 560 });
const F15 = ikonok(['oszlop', 'halmoz', 'hiszt', 'vonal', 'pont']);
const F17 = D.hiszt({ hatarok: [0, 5, 10, 20, 40], magas: [4, 6, 2.5, 0.25], max: 8, lepes: 2, y: 'hívás / perc', x: 'perc', felirat: ['20', '30', '25', '5'], r: true });

module.exports = {
  id: 'erettsegi_15_1_emelt_adatok_diagramok',
  course: 'Érettségi · Emelt szint · 15. Statisztika',
  lesson: 'Adatok ábrázolása – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az emelt szintű statisztikát kezdjük: hisztogram, kumulált gyakoriság és kétszempontos táblázatok.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy klubnak 20 olyan tagja van, aki 20 évesnél fiatalabb, és 40 olyan, aki 20 és 60 év közötti. Egy jól megrajzolt hisztogramon a két oszlop mégis egyforma magas!',
      show: [{ t: 'emojik', e: ['📊', '🤨'], at: 0.1 }, { t: 'iras', text: '20 fő és 40 fő: egyforma magas?', at: 0.6 }] },
    { say: 'Hogyan lehet ez? Kétszer annyi ember, ugyanakkora magasság. Gondolkodj rajta, a válasz a videóban lesz.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Megnézzük a hisztogramot, a kumulált gyakoriságot, a kétszempontos táblázatot, és azt, hogyan indokold meg, melyik diagramot választod.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [{ html: 'Hisztogram', szo: 'hisztogramot' }, { html: 'Kumulált gyakoriság', szo: 'kumulált' }, { html: 'Kétszempontos táblázat', szo: 'kétszempontos' }, { html: 'Diagramválasztás indoklással', szo: 'indokold' }] } },
    { say: 'Papírt, vonalzót, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '📐', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 15.1', title: 'Adatok ábrázolása – emelt szint', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      S('Tiszta ábrázolási feladat ritkán van az emelt szintű vizsgán: 13 feladatsorból kettőben szerepelt. A diagram inkább a kiindulópont, abból kell kiolvasnod az adatokat.', kiemelt('blue', 'A diagram a kiindulópont', 'Leolvasod, aztán átlagot, szórást vagy valószínűséget számolsz belőle.')),
      S('A szóbelin viszont fontos téma: ott el is kell magyaráznod, mi a különbség az oszlopdiagram és a hisztogram között.', sor('purple', '🎤', 'szóbeli: oszlopdiagram és hisztogram, példákkal')),
      S('Ma három új eszközt kapsz. Az első a hisztogram, ahol a terület számít.', sor('blue', '1', 'hisztogram: a terület számít')),
      S('A második a kumulált gyakoriság, amiből mediánt lehet becsülni.', sor('green', '2', 'kumulált gyakoriság: „eddig hányan?”')),
      S('A harmadik a kétszempontos táblázat, ahol a legfontosabb kérdés, hogy mihez viszonyítasz.', sor('amber', '3', 'kétszempontos táblázat: mi a 100%?')),
    ] },
    // 3
    { kicker: 'Alapok', title: 'Oszlopdiagram vagy hisztogram?', steps: [
      S('Az első ábra oszlopdiagram: a testvérek számát mutatja. Az értékek különállók, ezért az oszlopok között hézag van.', TR('h', F3, 'fent oszlopdiagram a testvérek számáról, lent hisztogram a testmagasságról'), sor('blue', '1', 'különálló értékek ⟶ hézag')),
      S('A második hisztogram: testmagasságot mutat. A magasság folytonos, bármilyen érték lehet, ezért osztályokba soroltuk, és az oszlopok összeérnek.', M('h', 'jobb'), sor('amber', '2', 'folytonos adat, osztályok ⟶ összeér')),
      S('A legfontosabb különbség mégsem ez! Az oszlopdiagramon a magasság adja a gyakoriságot, a hisztogramon a terület.', kiemelt('blue', 'A lényeg', 'oszlopdiagram: magasság\nhisztogram: <b>terület</b>')),
      S('Ha minden osztály egyforma széles, akkor ez mindegy, mert a terület és a magasság együtt nő. Ha nem egyforma széles, akkor nagyon nem mindegy!', telj(jegyzet('Egyforma osztályoknál a magasság is jó. Különbözőknél csak a terület!'))),
    ] },
    // 4
    { kicker: 'Hisztogram', title: 'Egyenlő osztályok és a poligon', steps: [
      S('40 dolgozat pontszámait 20 pontos osztályokba soroltuk. A gyakoriságok: 4, 8, 14, 10, 4.', TR('h', F4, 'hisztogram: 4, 8, 14, 10, 4 fő húszpontos osztályokban'), sor('blue', '1', '[0; 20[: 4,   [20; 40[: 8,   [40; 60[: 14, …')),
      S('Minden osztály egyforma széles, ezért egyszerűen a gyakoriság lesz a magasság.', M('h', 'h0+e0', 'h1+e1', 'h2+e2', 'h3+e3', 'h4+e4'), ELL('4 + 8 + 14 + 10 + 4 = 40')),
      S('Ha összekötöd az oszlopok tetejének felezőpontjait, a gyakorisági poligont kapod. Szépen látszik rajta az eloszlás alakja.', M('h', 'poli'), sor('red', '2', 'gyakorisági poligon: az osztályközepek fölött')),
      S('Azt az osztályt, ahová a legtöbb adat esik, modális osztálynak hívjuk. Itt ez a 40 és 60 közötti.', sor('purple', '3', 'modális osztály: [40; 60[')),
      S('Az egyes dolgozatok pontos pontszáma viszont elveszett. A hisztogramból csak becsülni lehet az átlagot, az osztályközepekkel.', telj(jegyzet('Az osztályba sorolással a pontos adatok elvesznek!'))),
    ] },
    // 5
    { kicker: 'Egyenlőtlen osztályok', title: 'Mi a baj ezzel az ábrával?', steps: [
      S('Nézzük a klubot a videó elejéről! 20 tag fiatalabb 20 évesnél, 40 tag 20 és 60 év közötti. Rajzoljuk fel egyszerűen a létszámokat!', TR('h', F5, 'hibás hisztogram: 20 és 40 magas oszlop, 20 és 40 széles osztály'), M('h', 'h0+e0', 'h1+e1'), sor('blue', '1', 'magasság = létszám?')),
      S('Mit látsz első ránézésre? A sárga terület hatalmas. A szemed a területet nézi, nem a magasságot!', OTLET('a szem a területet hasonlítja össze')),
      S('A sárga téglalap kétszer olyan széles és kétszer olyan magas, tehát a területe négyszeres. Pedig csak kétszer annyian vannak.', sor('red', '2', 'terület: 2 · 2 = 4-szeres,   létszám: 2-szeres')),
      S('Ez tehát félrevezető ábra. Egyenlőtlen osztályoknál a magasság nem lehet a darabszám.', telj(jegyzet('Egyenlőtlen osztályoknál tilos a darabszámot magasságnak venni!'))),
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a sűrűség', steps: [
      S('Hogyan javítjuk ki? Úgy, hogy a terület legyen a darabszám. A magasság ekkor a darabszám osztva az osztály szélességével. Ezt sűrűségnek hívjuk.', TR('h', F6, 'helyes hisztogram: mindkét oszlop magassága 1 fő per év'), kiemelt('blue', 'Sűrűség (az oszlop magassága)', tort('gyakoriság', 'osztályszélesség'))),
      S('Az első osztályban 20 fő jut 20 évre: ez évenként 1 fő.', M('h', 'h0+e0'), sor('blue', '1', '20 fő : 20 év = 1 fő/év')),
      S('A másodikban 40 fő jut 40 évre: ez is évenként 1 fő.', M('h', 'h1+e1'), sor('amber', '2', '40 fő : 40 év = 1 fő/év')),
      S('És ez a fejtörő válasza! Kétszer annyi ember, de kétszer olyan széles korosztályban. Ezért egyforma magas a két oszlop, a sárga területe pedig kétszeres.', valasz('egyforma magasság, <b>kétszeres terület</b>')),
      S('A tengely felirata is más: nem fő, hanem fő per év. Erről ismered fel a helyes ábrát.', telj(jegyzet('A függőleges tengelyen: fő / év, nem fő!'))),
    ] },
    // 7
    { kicker: 'Szerkesztés', title: 'Hisztogram készítése lépésről lépésre', steps: [
      S('50 embert kérdeztek meg, hány percig tart az útja a munkahelyére. A hosszú utakból kevés volt, ezért ott szélesebb osztályokat választottak.', TR('t', T7, 'utazási idők: 8, 14, 10, 12, 6 fő; osztályok 0–10, 10–20, 20–30, 30–60, 60–120'), sor('blue', '?', 'milyen magasak az oszlopok?')),
      S('Első lépés: az osztályok szélessége. 10, 10, 10, 30 és 60 perc.', M('t', 'c1_2', 'c2_2', 'c3_2', 'c4_2', 'c5_2'), sor('amber', '1', 'szélesség = felső határ − alsó határ')),
      S('Második: osztunk. 8 osztva 10-zel 0,8. Aztán 1,4 és 1. A negyediknél 12 osztva 30-cal, az 0,4. Az ötödiknél 6 osztva 60-nal, az 0,1.', M('t', 'c1_3', 'c2_3', 'c3_3', 'c4_3', 'c5_3'), sor('purple', '2', 'sűrűség = fő : szélesség')),
      S('Figyeld meg a 30–60-as osztályt! Itt 12-en vannak, többen, mint az előzőben, az oszlop mégis alacsonyabb lesz.', MIT('12 fő > 10 fő, de 0,4 < 1')),
      S('Ellenőrzés: szorozz vissza! 0,4-szer 30 az 12, 0,1-szer 60 az 6.', telj(ELL('0,4 · 30 = 12,      0,1 · 60 = 6'))),
    ] },
    // 8
    { kicker: 'Szerkesztés', title: 'A kész ábra', steps: [
      S('Most jöhet a rajz! A vízszintes tengely valódi számegyenes: a 60 perces osztály hatszor olyan széles, mint a 10 perces.', TR('h', F7, 'hisztogram sűrűséggel: 0,8; 1,4; 1; 0,4; 0,1'), sor('blue', '1', 'vízszintesen: igazi számegyenes')),
      S('Felrajzoljuk a sűrűségeket.', M('h', 'h0', 'h1', 'h2', 'h3', 'h4'), sor('purple', '2', 'függőlegesen: fő / perc')),
      S('Az ábra most őszinte: a legtöbben 10 és 20 perc között utaznak, a hosszú utak pedig elnyúlnak jobbra. Az ilyen eloszlást jobbra ferdének hívjuk.', MIT('hosszú „farok” jobbra: jobbra ferde eloszlás')),
      S('Az oszlopok területének összege kiadja mind az 50 embert.', ELL('8 + 14 + 10 + 12 + 6 = 50')),
      S('Tipikus hiba: a vízszintes tengelyen egyforma közökre írják a 0, 10, 20, 30, 60, 120 határokat. Akkor hiába számoltál sűrűséget, a terület rossz lesz.', telj(jegyzet('0, 10, 20, 30, 60, 120 egyforma közökkel? Rossz terület!'))),
    ] },
    // 9
    { kicker: 'Visszafelé', title: 'Területből darabszám', steps: [
      S('Most kész hisztogramot kapsz, a tengelyen a relatív gyakoriság sűrűségével. 200 embert kérdeztek meg, hány percet vártak. Hányan vártak 10 és 30 perc között?', TR('h', F8, 'relatív gyakorisági hisztogram: 0,02; 0,03; 0,01 magas oszlopok, 10, 20, 20 széles osztályok'), sor('blue', '?', '200 ember,   [10; 30[: hány fő?')),
      S('A terület adja az arányt. A középső osztály 20 széles és 0,03 magas: a területe 0,6, vagyis 60 százalék.', M('h', 'e1'), sor('purple', '1', '20 · 0,03 = 0,6 = 60%')),
      S('A 200-nak a 60 százaléka 120 ember.', valasz('200 · 0,6 = <b>120 fő</b>')),
      S('A két szélső: 10-szer 0,02 az 0,2, és 20-szor 0,01 az is 0,2.', M('h', 'e0+e2'), sor('green', '2', '10 · 0,02 = 0,2,   20 · 0,01 = 0,2')),
      S('A teljes terület 1. Ez mindig így van, ha relatív gyakorisággal rajzolunk, és ebből hiányzó oszlopot is ki tudsz számolni.', telj(kiemelt('blue', 'Relatív gyakorisági hisztogram', 'az oszlopok területének összege mindig <b>1</b>'))),
    ] },
    // 10
    { kicker: 'Kumulálás', title: 'Eddig hányan? A kumulált gyakoriság', steps: [
      S('Vissza a 40 dolgozathoz! Hányan írtak 60 pont alatti dolgozatot? Ehhez össze kell adni az első három osztályt.', TR('t', T9, 'gyakoriság: 4, 8, 14, 10, 4; kumulált: 4, 12, 26, 36, 40'), sor('blue', '?', 'hányan írtak 60 pont alatt?')),
      S('A kumulált gyakoriság pont ezt tudja: megmondja, hány adat van az osztály felső határáig. Az első sorban 4, a másodikban 4 meg 8, vagyis 12.', M('t', 'c1_2', 'c2_2'), kiemelt('blue', 'Kumulált gyakoriság', 'az eddigi gyakoriságok összege')),
      S('Aztán 26, 36, végül 40. Az utolsó mindig az összes adat.', M('t', 'c3_2', 'c4_2', 'c5_2'), sor('purple', '1', '12 + 14 = 26,   26 + 10 = 36,   36 + 4 = 40')),
      S('60 pont alatt tehát 26 dolgozat van.', valasz('60 pont alatt: <b>26</b>')),
      S('Fontos: a 26 a 60-hoz tartozik, az osztály felső határához, nem a közepéhez!', telj(jegyzet('A kumulált érték a FELSŐ határhoz tartozik.'))),
    ] },
    // 11
    { kicker: 'Kumulálás', title: 'A medián becslése', steps: [
      S('Ábrázoljuk a kumulált gyakoriságot! 0-nál 0, 20-nál 4, 40-nél 12, 60-nál 26, 80-nál 36, 100-nál 40. A pontokat összekötjük.', TR('v', F10, 'kumulált gyakorisági görbe: 0, 4, 12, 26, 36, 40'), M('v', 'p0', 'v0'), sor('blue', '1', '(20; 4), (40; 12), (60; 26), …')),
      S('Ez a vonal sosem csökkenhet, hiszen mindig csak hozzáadunk. Ahol meredek, ott sok adat van.', sor('green', '2', 'sosem csökken;   meredek = sok adat')),
      S('Hol a medián? Félúton: 40 adatnak a fele 20. Keresd meg a 20-at a függőleges tengelyen, menj el a vonalig, onnan le!', M('v', 'med'), sor('red', '3', 'fele: 20 fő   ⟶   kb. 51 pont')),
      S('Számolva: 12-nél járunk a 40 pontnál, még 8 kell a 14-ből. Ez a 20 széles osztálynak 8 tizennegyed része: 40 meg 11,4, az körülbelül 51,4.', sor('purple', '4', `40 + ${tort(8, 14)} · 20 ≈ 51,4`)),
      S('Ez becslés: feltettük, hogy az osztályon belül egyenletesen oszlanak el az adatok.', telj(jegyzet('Becslés: az osztályon belül egyenletes eloszlást tételezünk fel.'))),
    ] },
    // 12
    { kicker: 'Kumulálás', title: 'A legjobb negyed', steps: [
      S('Kié a legjobb negyed? 40-nek a negyede 10, tehát a felső 10 dolgozat. Alattuk 30 van.', TR('v', F11, 'kumulált gyakorisági görbe leolvasással'), sor('blue', '1', 'felső 25%: 10 fő   ⟶   alattuk 30 fő')),
      S('A 30-as magasságnál olvasunk le. 26 és 36 között vagyunk, a 60 és 80 közötti osztályban.', M('v', 'q3'), sor('purple', '2', '26 < 30 < 36   ⟶   [60; 80[')),
      S('4 kell a 10-ből, az osztály 0,4 része: 60 meg 8, az 68 pont.', valasz(`60 + ${tort(4, 10)} · 20 = <b>68 pont</b>`)),
      S('És fordítva: hány százalék ért el legalább 60 pontot? 60-nál 26-on vannak alatta, tehát 14-en fölötte.', M('v', 'hat'), sor('green', '3', '40 − 26 = 14 fő   ⟶   14 : 40 = 35%')),
      S('Vigyázz a kérdésre: a görbe az alatta lévőket számolja. A legalábbhoz ki kell vonni az összesből!', telj(jegyzet('„Legalább” ⟶ összes − kumulált'))),
    ] },
    // 13
    { kicker: 'Két szempont', title: 'Kétszempontos táblázat', steps: [
      S('120 diákot két szempont szerint vizsgáltak: lány vagy fiú, és sportol-e. A táblázat hiányos. Mit tudsz kitölteni?', TR('t', T12, 'kétszempontos táblázat: lány 42, 28, 70; fiú 35, 15, 50; összesen 77, 43, 120'), sor('blue', '?', 'lány: 70,   sportoló lány: 42,   nem sportoló fiú: 15')),
      S('A lányok sorában 70-ből 42 sportol, tehát 28 nem.', M('t', 'c1_2'), sor('purple', '1', '70 − 42 = 28')),
      S('A fiúk 120 mínusz 70, vagyis 50-en vannak. Közülük 15 nem sportol, tehát 35 igen.', M('t', 'c2_3', 'c2_1'), sor('purple', '2', '120 − 70 = 50,   50 − 15 = 35')),
      S('Az oszlopok összege 77 és 43.', M('t', 'c3_1', 'c3_2'), ELL('77 + 43 = 120')),
      S('Az ilyen táblázat a valószínűségszámításban is előkerül majd: a feltételes valószínűséget pont innen lehet leolvasni.', telj(MIT('sorok összege = oszlopok összege = az összes adat'))),
    ] },
    // 14
    { kicker: 'Két szempont', title: 'Mi a 100 százalék?', steps: [
      S('Melyik nem sportol nagyobb arányban? Darabra a lányok vannak többen: 42 a 35 ellen. De a lányok eleve többen vannak!', TR('t', T13, 'a kitöltött táblázat'), sor('blue', '?', 'lányok: 42 fő,   fiúk: 35 fő')),
      S('Ezért soronként számolunk arányt. A lányoknál 42 a 70-ből, az 60 százalék. A fiúknál 35 az 50-ből, az 70 százalék.', cs('t', { szin: [['h1_1', 'sarga'], ['h2_1', 'sarga']] }), sor('purple', '1', `${tort(42, 70)} = 60%,      ${tort(35, 50)} = 70%`)),
      S('Tehát a fiúk sportolnak nagyobb arányban.', valasz('a <b>fiúk</b> aránya nagyobb')),
      S('Egy másik kérdés: a sportolók hány százaléka lány? Most a sportolók a 100 százalék, 77-en vannak. 42 osztva 77-tel, körülbelül 54,5 százalék.', cs('t', { szin: [['h3_1', 'zold']] }), sor('green', '2', `${tort(42, 77)} ≈ 54,5%`)),
      S('Ugyanaz a 42 egyszer 60, másszor 54,5 százalék! Minden az „-ek hány százaléka” szón múlik: az a 100 százalék.', telj(jegyzet('„A lányok hány százaléka…”   ≠   „A sportolók hány százaléka…”'))),
    ] },
    // 15
    { kicker: 'Két szempont', title: 'Százszázalékos halmozott oszlop', steps: [
      S('Hogyan mutatod meg ezt egy ábrán? Két különböző létszámú csoportot arányok szerint: erre való a 100 százalékos halmozott oszlopdiagram.', TR('o', F14, 'százszázalékos halmozott oszlopdiagram: lány 60–40, fiú 70–30 százalék'), sor('blue', '1', 'minden oszlop egyforma magas: 100%')),
      S('A lányok oszlopában 60 százalék zöld és 40 szürke.', M('o', 'o0_0+e0_0', 'o1_0+e1_0'), sor('green', '2', 'lány: 60% + 40%')),
      S('A fiúkéban 70 és 30.', M('o', 'o0_1+e0_1', 'o1_1+e1_1'), sor('green', '3', 'fiú: 70% + 30%')),
      S('Egy pillantás, és látod, hol nagyobb az arány. Cserébe elveszett, hogy hány emberről van szó: ezt mindig írd oda az ábra alá!', telj(jegyzet('Az ábráról nem látszik a létszám: írd oda!   (70 lány, 50 fiú)'))),
    ] },
    // 16
    { kicker: 'Döntés', title: 'Válassz diagramot, és indokold!', steps: [
      S('Ha azt kérik, válassz diagramot, az indoklás is pontot ér. A séma: milyen az adat, és mit akarok megmutatni. Különálló kategóriák gyakorisága: oszlopdiagram.', TR('i', F15, 'kis ábrák: oszlop, halmozott oszlop, hisztogram, vonal, pontdiagram'), M('i', 'i0'), sor('blue', '1', 'kategóriák gyakorisága ⟶ oszlopdiagram')),
      S('Csoportok összetétele: 100 százalékos halmozott oszlop, vagy egyetlen csoportnál kördiagram.', M('i', 'i1'), sor('amber', '2', 'csoportok összetétele ⟶ halmozott oszlop')),
      S('Folytonos mért adat eloszlása: hisztogram.', M('i', 'i2'), sor('green', '3', 'folytonos adat eloszlása ⟶ hisztogram')),
      S('Időbeli változás: vonaldiagram.', M('i', 'i3'), sor('purple', '4', 'időbeli változás ⟶ vonaldiagram')),
      S('Két mért mennyiség kapcsolata, például magasság és cipőméret: pontdiagram.', M('i', 'i4'), sor('red', '5', 'két mennyiség kapcsolata ⟶ pontdiagram')),
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy ügyfélszolgálat 80 hívásának hosszát mérték. 5 perc alatt 20 hívás volt, 5 és 10 perc között 30, 10 és 20 között 25, 20 és 40 között 5. a) Mekkorák a hisztogram oszlopai? b) Becsüld meg a mediánt! c) A hívások hány százaléka tartott legalább 10 percig? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Egy ügyfélszolgálat 80 hívásának hossza (perc):  [0; 5[: 20,  [5; 10[: 30,  [10; 20[: 25,  [20; 40[: 5 hívás.\na)  Milyen magasak a hisztogram oszlopai (hívás/perc)?\nb)  Becsüld meg a mediánt a kumulált gyakoriságból!\nc)  A hívások hány százaléka tartott legalább 10 percig?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Megoldás: hívások hossza', steps: [
      S('Nézzük! a) A sűrűségek: 20 osztva 5-tel 4, 30 osztva 5-tel 6, 25 osztva 10-zel 2,5, és 5 osztva 20-szal 0,25.', TR('h', F17, 'hisztogram: 4; 6; 2,5; 0,25'), M('h', 'h0+e0', 'h1+e1', 'h2+e2', 'h3+e3'), sor('purple', 'a', '4;   6;   2,5;   0,25')),
      S('b) A kumulált gyakoriságok: 20, 50, 75, 80. A 80 fele 40, ez az 5 és 10 közötti osztályban van.', sor('blue', 'b', '20,   50,   75,   80;      fele: 40')),
      S('Még 20 kell a 30-ból: 5 meg kétharmadszor 5, az körülbelül 8,3 perc.', sor('blue', 'b', `5 + ${tort(20, 30)} · 5 ≈ 8,3 perc`)),
      S('c) 10 perc alatt 50 hívás volt, legalább 10 percig tehát 30 tartott. Ez 37,5 százalék.', sor('green', 'c', '80 − 50 = 30,      30 : 80 = 37,5%')),
      S('Ha a harmadik oszlopot 25-ösre rajzoltad, darabszámot ábrázoltál sűrűség helyett. Ez a leggyakoribb hiba!', telj(valasz('a) <b>4; 6; 2,5; 0,25</b>    b) <b>≈ 8,3 perc</b>    c) <b>37,5%</b>'))),
    ] },
    // 19
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! A hisztogramon a terület a gyakoriság, a magasság pedig a gyakoriság osztva a szélességgel.', sor('blue', '1', 'hisztogram: magasság = gyakoriság : szélesség')),
      S('Relatív gyakorisággal a teljes terület 1.', sor('purple', '2', 'relatív gyakorisággal a terület összege 1')),
      S('A kumulált gyakoriság a felső határhoz tartozik, és a fele magasságánál olvasod le a mediánt.', sor('green', '3', 'medián: a kumulált görbe fele magasságánál')),
      S('Kétszempontos táblázatnál döntsd el először, mi a 100 százalék!', sor('amber', '4', 'kétszempontos táblázat: mi a 100%?')),
      S('A következő videóban emelt szintű feladatokon gyakorolunk. Ügyes voltál, szia!', eredmeny('A szem a területet látja! 💪')),
    ] },
  ],
};
