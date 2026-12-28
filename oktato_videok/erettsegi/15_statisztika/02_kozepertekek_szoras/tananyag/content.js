// Érettségi · 15. Statisztika · 15.2 Középértékek és szóródás · TANANYAG (középszint)
// Átlag, súlyozott átlag, medián, módusz, terjedelem, szórás (definíció, táblázat, számológép), hiányzó adat, a dobozdiagram leolvasása.
// A hivatalos (OH) feladatok a párjában vannak: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21.
// Ábrák: ../abrak152.js és a közös ../../diagram.js. Minden adat kitalált.
const { sor, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, tort, cs, SZUNET, D, telj, S, TR, SZ, M, ELL, OTLET, MIT, lev } = require('../../kozos15');
const { sorK, szorT, halmozott } = require('../abrak152');
const { atlagMedian } = require('../../03_statisztikai_elemzes/abrak153');
const gy = (s) => `√${s}`;

const F3 = D.pontok({ adat: [30, 45, 20, 60, 45], min: 0, max: 70, lepes: 10, atlag: 40, x: 'perc', r: ['atlag'] });
const F4 = D.tabla([['jegy', 2, 3, 4, 5], ['darab', 3, 5, 8, 4], ['jegy · darab', 6, 15, 32, 20]], { szel: [220, 95, 95, 95, 95], r: ['c2_'] });
const A5 = [12, 5, 9, 20, 7, 11, 8], F5 = D.adatsor(A5);
const F6 = D.oszlop({ cimkek: ['37', '38', '39', '40', '41'], ertekek: [2, 5, 9, 6, 3], max: 10, lepes: 2, y: 'pár cipő', x: 'cipőméret', r: true, W: 600 });
const BER = [...Array(9).fill(0.4), 3.4], F7 = atlagMedian({ adat: BER, min: 0, max: 3.5, lepes: 0.5, atlag: 0.7, median: 0.4, s: 30, balpad: 130, W: 720, x: 'millió Ft', r: ['atlag', 'median'] });
const F9 = halmozott('hiba', [0, 1, 2, 3, 4], [4, 7, 9, 6, 4], { s: 78 });
const LA = [7, 8, 8, 8, 9], LB = [5, 7, 8, 10, 10];
const PA = D.pontok({ adat: LA, min: 4, max: 11, lepes: 1, atlag: 8, W: 600, szoras: 0.63, r: ['sav', 'atlag'] }), PB = D.pontok({ adat: LB, min: 4, max: 11, lepes: 1, atlag: 8, W: 600, szoras: 1.9, r: ['sav', 'atlag'] });
const F10 = D.egyben([D.elotag(PA, 'a_'), D.elotag(PB, 'b_')]);
const F11 = D.pontok({ adat: LB, min: 4, max: 11, lepes: 1, atlag: 8, W: 620, s: 44 });
const L12 = [2, 4, 4, 4, 5, 5, 7, 9], F12 = szorT(L12, { s: 104 });
const F13 = szorT([0, 1, 2, 3, 4], { db: [2, 1, 3, 3, 1], atlag: 2, nev: 'gól', dbnev: 'meccs', s: 72, elso: 250 });
const F15 = D.adatsor(['a', 'b', 5, 7, 7], { r: ['a0', 'a1', 'a2', 'a3', 'a4'], s: 90 });

const DO = [10, 18, 24, 30, 44], F16 = D.doboz({ min: 0, max: 50, lepes: 10, x: 'perc', dobozok: [{ adat: DO }], r: ['d0_f'], W: 680 });
const F19 = D.adatsor([5, 9, 3, 8, 6, 5], { s: 84 });

module.exports = {
  id: 'erettsegi_15_2_kozepertekek_szoras',
  course: 'Érettségi · 15. Statisztika',
  lesson: 'Középértékek és szóródás',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma az átlagról, a mediánról és a szórásról lesz szó. Ez a téma minden középszintű érettségin előjön!', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy cégnél kilenc dolgozó havi 400 ezer forintot keres, a főnök pedig 3,4 milliót. A hirdetésben ez áll: nálunk az átlagfizetés 700 ezer forint!',
      show: [{ t: 'emojik', e: ['💼', '💰'], at: 0.1 }, { t: 'iras', text: '„Átlagfizetés: 700 000 Ft!”', at: 0.6 }] },
    { say: 'Hazudik a hirdetés? Vagy igazat mond, és mégis becsap? Gondolkodj rajta, a válasz a videóban lesz.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Megnézzük az átlagot, a mediánt és a móduszt, aztán a terjedelmet és a szórást, végül a dobozdiagramot.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [{ html: 'Átlag, súlyozott átlag', szo: 'átlagot' }, { html: 'Medián, módusz', szo: 'mediánt' }, { html: 'Terjedelem, szórás', szo: 'terjedelmet' }, { html: 'Dobozdiagram', szo: 'dobozdiagramot' }] } },
    { say: 'Füzetet, tollat, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · 15. Statisztika · 15.2', title: 'Középértékek és szóródás', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      S('Az elmúlt évek 13 középszintű feladatsorából mind a 13-ban volt ilyen kérdés. Ez a témakör legfontosabb része!', kiemelt('blue', '13 feladatsorból 13-ban', 'Átlag, medián, szórás vagy dobozdiagram (2020–2026).')),
      S('Az első részben rövid kérdés szokott lenni: néhány adat átlaga és szórása, 2–4 pontért.', sor('green', '1', 'I. rész: néhány adat átlaga, mediánja, szórása – 2–4 pont')),
      S('A második részben hiányzó adatot keresel, vagy dobozdiagramot készítesz, akár 10 pontért is.', sor('purple', '2', 'II. rész: hiányzó adat, összevont átlag, dobozdiagram – 3–10 pont')),
      S('Két kérdésre keresünk választ. Hol van az adatok közepe, és mennyire szóródnak szét körülötte?', sor('amber', '❓', 'hol a közepe?      mennyire szóródik?')),
      S('Számológéppel sok minden gyorsan megy. De azt, hogy mit jelent a szám, a gép nem mondja meg!', jegyzet('Minden számot egy mondatban értelmezünk is.')),
    ] },
    // 3
    { kicker: 'Átlag', title: 'Az átlag: egyenlő részekre osztjuk', steps: [
      S('Öt napon át ennyi percet edzettél: 30, 45, 20, 60, 45. Mennyi ez átlagosan?', TR('p', F3, 'pontdiagram: 20, 30, 45, 45, 60 perc'), sor('blue', '?', '30, 45, 20, 60, 45 perc')),
      S('Add össze az adatokat, és oszd el annyival, ahányan vannak! Az összeg 200, osztva 5-tel, az 40.', M('p', 'atlag'), kiemelt('blue', 'Átlag', `${tort('az adatok összege', 'az adatok száma')} = ${tort(200, 5)} = 40`)),
      S('Mit jelent ez? Ha minden nap ugyanannyit edzettél volna, akkor napi 40 perccel jött volna ki ugyanez a 200 perc.', MIT('minden nap 40 perc = ugyanaz az összeg')),
      S('Figyeld meg: egyetlen napon sem edzettél 40 percet! Az átlagnak nem kell az adatok között lennie.', jegyzet('Az átlag nem biztos, hogy szerepel az adatok között.')),
      S('És a legfontosabb trükk: ha megfordítod a képletet, az átlagból megkapod az összeget. Ezt ma sokszor használjuk!', telj(eredmeny('összeg = átlag · darabszám'))),
    ] },
    // 4
    { kicker: 'Átlag', title: 'Súlyozott átlag táblázatból', steps: [
      S('Egy dolgozat eredménye: 3 kettes, 5 hármas, 8 négyes, 4 ötös. Mennyi az átlag?', TR('t', F4, 'jegyek: 2, 3, 4, 5; darab: 3, 5, 8, 4'), sor('blue', '?', 'mennyi a jegyek átlaga?')),
      S('A négyes nem egyszer, hanem nyolcszor szerepel. Ezért minden jegyet megszorzunk a darabszámával: 6, 15, 32, 20.', M('t', sorK(2, 0, 4)), sor('purple', '1', 'minden jegyet szorzunk a darabjával')),
      S('Az összeg 73. A darabszámok összege 20, ennyi dolgozat volt.', sor('purple', '2', '6 + 15 + 32 + 20 = 73      3 + 5 + 8 + 4 = 20')),
      S('73 osztva 20-szal: az átlag 3,65.', valasz(`${tort(73, 20)} = <b>3,65</b>`)),
      S('Tipikus hiba: 2 meg 3 meg 4 meg 5, osztva 4-gyel, az 3,5. Itt mintha minden jegyből egyforma sok lenne. A másik hiba, hogy a 73-at 4-gyel osztják, és 18,25-ös átlagot kapnak!', telj(jegyzet('(2 + 3 + 4 + 5) : 4 = 3,5? A darabszám is számít!'))),
    ] },
    // 5
    { kicker: 'Medián', title: 'A medián: a sor közepén áll', steps: [
      S('Hét diák ennyi pontot kapott. A mediánhoz a középső adat kell. De vigyázz, így még nem jó: először sorba kell rendezni!', SZ('a', F5, 'számkártyák: 12, 5, 9, 20, 7, 11, 8')),
      S('Rendezzük növekvő sorrendbe!', cs('a', { mozgat: D.rendez(A5) }), sor('blue', '1', 'növekvő sorrend: 5, 7, 8, 9, 11, 12, 20')),
      S('Hét adat van, a középső a negyedik: ez a 9. Előtte is három áll, utána is három.', M('a', 'med'), kiemelt('blue', 'Medián', 'a <b>rendezett</b> sor középső eleme')),
      S('És ha páros sok adat van? Akkor két középső van, és ezek átlagát vesszük. Ha a 20 pontos hiányozna, a két középső a 8 és a 9 lenne, a medián pedig 8,5.', sor('purple', '2', `páros darabnál:   5, 7, <b>8, 9</b>, 11, 12   ⟶   ${tort('8 + 9', 2)} = 8,5`)),
      S('Tipikus hiba: rendezés nélkül választják ki a középsőt. Az eredeti sorban ez a 20 lett volna!', jegyzet('12, 5, 9, <b>20</b>, 7, 11, 8:   rendezés nélkül 20 jönne ki!')),
    ] },
    // 6
    { kicker: 'Módusz', title: 'A módusz: a leggyakoribb adat', steps: [
      S('Egy boltban feljegyezték, milyen méretű cipőket adtak el egy nap: a 37-esből 2, a 38-asból 5, a 39-esből 9, a 40-esből 6, a 41-esből 3 párat.', TR('o', F6, 'oszlopdiagram: 2, 5, 9, 6, 3 pár cipő'), M('o', 'o0+e0', 'o1+e1', 'o2+e2', 'o3+e3', 'o4+e4')),
      S('Melyikből rendelj többet? A leggyakoribból! Ez a módusz: 39-es.', cs('o', { szin: [['o2', 'sarga']] }), kiemelt('blue', 'Módusz', 'a leggyakoribb adat: <b>39-es</b>')),
      S('Figyelj: a módusz a 39, nem a 9! A 9 csak azt mondja meg, hány darab van belőle.', jegyzet('a módusz 39 (méret), nem 9 (darab)')),
      S('Lehet két módusz is, ha két adat egyformán a leggyakoribb.', sor('purple', '1', '3, 3, 4, 5, 5   ⟶   két módusz: 3 és 5')),
      S('És a módusz akkor is működik, ha nem számok az adatok. Kedvenc színeknek nincs átlaga, de leggyakoribb van.', telj(MIT('kék, piros, kék, zöld   ⟶   módusz: kék'))),
    ] },
    // 7
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 700 ezres átlag', steps: [
      S('És itt a videó eleji kérdés! Kilenc ember 400 ezret keres, a főnök 3,4 milliót. Igaz a hirdetés?', TR('p', F7, 'pontdiagram: kilenc fizetés 0,4 millió, egy 3,4 millió forint', 700), sor('blue', '?', 'átlagfizetés: 700 ezer Ft?')),
      S('Számoljuk ki! 9-szer 400 ezer, az 3,6 millió, meg 3,4 millió, az 7 millió. Osztva 10-zel: 700 ezer. A hirdetés tehát igaz!', M('p', 'atlag'), sor('purple', '1', `${tort('9 · 400 + 3400', 10)} = 700 ezer Ft`)),
      S('De nézd meg az ábrát: senki sem keres 700 ezret, még a közelében sem! A főnök fizetése egyedül magához húzta az átlagot.', OTLET('egy kiugró adat elhúzza az átlagot')),
      S('A medián viszont 400 ezer. Ez mutatja meg, mennyit keres itt egy átlagos dolgozó.', M('p', 'median'), sor('green', '2', 'medián: 400 ezer Ft')),
      S('Ezért ha egy álláshirdetésben átlagot látsz, kérdezz rá a mediánra is!', telj(valasz('igaz, mégis <b>félrevezető</b>: a medián csak 400 ezer Ft'))),
    ] },
    // 8
    { kicker: 'Döntés', title: 'Átlag, medián vagy módusz?', steps: [
      S('Három középérték van. Mikor melyiket válaszd? Az átlag minden adatot figyelembe vesz. Akkor jó, ha nincs nagyon kilógó érték.', sor('blue', '1', '<b>átlag</b>: minden adat számít, de a kiugró érték elhúzza')),
      S('A mediánt nem zavarja meg a kiugró érték. Ha a főnök 34 milliót keresne, a medián akkor is 400 ezer maradna.', sor('green', '2', '<b>medián</b>: a kiugró érték nem zavarja (fizetés, lakásár)')),
      S('A módusz akkor hasznos, ha a leggyakoribb kell, vagy ha az adatok nem is számok.', sor('purple', '3', '<b>módusz</b>: a leggyakoribb (cipőméret, kedvenc szín)')),
      S('A medián azt is jelenti, hogy az adatok legalább fele nem nagyobb nála, és legalább fele nem kisebb nála.', kiemelt('blue', 'A medián jelentése', 'az adatok egyik fele alatta (vagy vele egyenlő), másik fele fölötte')),
      S('Az érettségin megmondják, melyiket kérik. De ha indokolnod kell, erre a három mondatra gondolj!', jegyzet('Kiugró adat ⟶ a medián beszédesebb.')),
    ] },
    // 9
    { kicker: 'Medián', title: 'Medián gyakorisági táblázatból', steps: [
      S('30 diák tollbamondásában megszámolták a hibákat. 4-en hibátlanok, 7-en 1 hibát, 9-en 2-t, 6-an 3-at, 4-en 4-et ejtettek. Mennyi a medián?', TR('t', F9, 'hibák száma: 0, 1, 2, 3, 4; fő: 4, 7, 9, 6, 4'), sor('blue', '?', 'mennyi a hibák számának mediánja?')),
      S('Nem írjuk ki mind a 30 adatot! 30 adatnál a két középső a tizenötödik és a tizenhatodik.', sor('amber', '1', '30 : 2 = 15   ⟶   a 15. és a 16. adat')),
      S('Számoljunk sorban! 4 után 11, aztán 20, 26, végül 30.', M('t', 'c2_0', 'c2_1', 'c2_2', 'c2_3', 'c2_4', 'c2_5'), sor('purple', '2', 'halmozva: 4, 11, 20, 26, 30')),
      S('A tizenkettediktől a huszadikig mindenki a 2 hibásoknál van. A tizenötödik és a tizenhatodik is ide esik, tehát a medián 2.', cs('t', { szin: [['h0_3+h1_3+h2_3', 'sarga']] }), valasz('a 12.–20. adat mind 2   ⟶   medián = <b>2</b>')),
      S('Tipikus hiba: a táblázat közepét nézik, vagy a darabszámok közül választanak középsőt. A medián mindig egy hibaszám, nem egy létszám!', telj(jegyzet('A medián a felső sorból való, nem a „fő” sorból!'))),
    ] },
    // 10
    { kicker: 'Szóródás', title: 'Két íjász, ugyanaz az átlag', steps: [
      S('Két íjász öt-öt lövése. Anna: 7, 8, 8, 8, 9. Bence: 5, 7, 8, 10, 10. Kit küldenél a versenyre?', TR('p', F10, 'két pontdiagram: 7, 8, 8, 8, 9 és 5, 7, 8, 10, 10'), sor('blue', '1', 'Anna: 7, 8, 8, 8, 9\nBence: 5, 7, 8, 10, 10')),
      S('Mindkettő összege 40, az átlag mindkettőnél 8. Az átlag tehát nem látja a különbséget.', M('p', 'a_atlag+b_atlag'), sor('purple', '2', '40 : 5 = 8   mindkettőnél')),
      S('Pedig látod, hogy Anna egyenletesen lő, Bence pedig hol nagyon jól, hol gyengén.', MIT('Anna egyenletes, Bence kiszámíthatatlan')),
      S('A legegyszerűbb mérőszám a terjedelem: a legnagyobb adat mínusz a legkisebb. Annánál 2, Bencénél 5.', kiemelt('blue', 'Terjedelem', 'legnagyobb − legkisebb:      9 − 7 = 2,      10 − 5 = 5')),
      S('A terjedelem gyors, de csak a két szélső adatot nézi. Egyetlen rossz lövés mindent elronthat. Kell valami, ami minden adatra figyel!', telj(jegyzet('A terjedelem csak a két szélső adatot nézi.'))),
    ] },
    // 11
    { kicker: 'Szórás', title: 'Mit mér a szórás?', steps: [
      S('Nézzük Bence lövéseit! Milyen messze vannak az átlagtól? Mérjük meg az eltéréseket!', TR('p', F11, 'Bence lövései és az átlagtól való eltérések'), M('p', 'elt'), sor('blue', '1', 'eltérés: −3, −1, 0, +2, +2')),
      S('Ha ezeket átlagolod, 0 jön ki. Mindig! A plusz és a mínusz kioltja egymást.', sor('red', '✗', '−3 − 1 + 0 + 2 + 2 = 0')),
      S('Ezért négyzetre emeljük őket, így mind pozitív lesz vagy nulla: 9, 1, 0, 4, 4. Ezek átlaga 3,6.', sor('purple', '2', `${tort('9 + 1 + 0 + 4 + 4', 5)} = 3,6`)),
      S('Végül gyököt vonunk, hogy visszakapjuk az eredeti mértékegységet. A szórás körülbelül 1,9 pont.', valasz(`${gy('3,6')} ≈ <b>1,9</b> pont`)),
      S('A szórás tehát azt mutatja, nagyjából mennyire térnek el az adatok az átlagtól. Annánál ugyanez csak 0,63.', telj(kiemelt('blue', 'Szórás', 'az átlagtól való eltérések négyzetének átlagából vont négyzetgyök'))),
    ] },
    // 12
    { kicker: 'Szórás', title: 'A szórás négy lépésben', steps: [
      S('Nézzük végig rendesen, táblázatban! Nyolc adat: 2, 4, 4, 4, 5, 5, 7, 9. Az első lépés az átlag: az összeg 40, osztva 8-cal, az 5.', SZ('t', F12, 'szórástáblázat: 2, 4, 4, 4, 5, 5, 7, 9'), sor('blue', '1', 'átlag: 40 : 8 = 5')),
      S('Második lépés: az eltérések. Minden adatból kivonod az 5-öt.', M('t', sorK(1, 0, 8)), sor('purple', '2', 'eltérés = adat − átlag')),
      S('Harmadik: a négyzetek. 9, háromszor 1, kétszer 0, 4 és 16. Mínusz sehol nem maradhat!', M('t', sorK(2, 0, 8)), sor('purple', '3', 'a négyzetek átlaga: 32 : 8 = 4')),
      S('Az összegük 32, osztva 8-cal 4. Ez a szórásnégyzet. Negyedik lépés: gyökvonás. A szórás 2.', valasz(`szórás = ${gy('4')} = <b>2</b>`)),
      S('A leggyakoribb hiba: lemarad a gyökvonás, és 4 a válasz. Jegyezd meg a sorrendet: átlag, eltérés, négyzet, átlag, gyök!', jegyzet('átlag ⟶ eltérés ⟶ négyzet ⟶ átlag ⟶ gyök')),
    ] },
    // 13
    { kicker: 'Szórás', title: 'Szórás gyakorisági táblázatból', steps: [
      S('Egy csapat 10 meccsen ennyi gólt lőtt: 2 meccsen 0-t, 1 meccsen 1-et, 3 meccsen 2-t, 3 meccsen 3-at, és 1 meccsen 4-et.', TR('t', F13, 'gólok: 0–4; meccsek: 2, 1, 3, 3, 1; szórástáblázat', 640), sor('blue', '1', `átlag: ${tort('0 + 1 + 6 + 9 + 4', 10)} = 2 gól`)),
      S('Az átlag 20 osztva 10-zel, vagyis 2. Jöhetnek az eltérések és a négyzetek.', M('t', sorK(2, 0, 5), sorK(3, 0, 5)), sor('purple', '2', 'eltérések, négyzetek')),
      S('Most a darabszámmal is szorozni kell, hiszen a 4-es négyzet két meccshez tartozik. Így 8, 1, 0, 3 és 4 jön ki.', M('t', sorK(4, 0, 5)), sor('purple', '3', '8 + 1 + 0 + 3 + 4 = 16')),
      S('16 osztva 10-zel, az 1,6. A gyöke körülbelül 1,26.', valasz(`${gy('1,6')} ≈ <b>1,26</b> gól`)),
      S('Tipikus hiba: 5-tel osztanak, mert 5 oszlop van. De 10 meccs volt! Mindig az összes adattal osztunk.', telj(jegyzet('Nem az oszlopok számával (5), hanem az adatok számával (10) osztunk!'))),
    ] },
    // 14
    { kicker: 'Szórás', title: 'Ellenőrzés számológéppel', steps: [
      S('Az érettségin a szórást számológéppel is kiszámolhatod, az útmutató elfogadja. Tanuld meg a saját gépeden!', sor('blue', '1', 'statisztikai mód: <b>STAT</b> vagy <b>SD</b> (a gép típusától függ)')),
      S('Beírod az adatokat, egyenként vagy gyakorisággal. Utána lekéred az átlagot: ez az x felülvonással.', sor('purple', '2', `adatok beírása, majd az átlag: <span class="kom">x</span>`)),
      S('A szórásnál figyelj, mert két gomb is van! Neked a szigma kell, amelyik n-nel oszt. Az s jelű n mínusz 1-gyel oszt, az nem ez.', sor('green', '3', 'szórás: <b>σ</b> (σₙ vagy σx), <b>nem</b> az s (sₙ₋₁)')),
      S('Próbáld ki az előbbi nyolc adattal! Ha 2 jön ki, jó gombot nyomtál. Ha 2,14, akkor a másikat.', ELL('2, 4, 4, 4, 5, 5, 7, 9   ⟶   σ = 2 ✓      s ≈ 2,14 ✗')),
      S('Akkor is írd le az adatokat és az átlagot, ha géppel számolsz! Így ha elütsz valamit, a gondolatmenetért még kaphatsz pontot.', jegyzet('Írd le azt is, miből számoltál!')),
    ] },
    // 15
    { kicker: 'Visszafelé', title: 'A hiányzó adat', steps: [
      S('Négy dolgozatod pontszáma 78, 85, 90 és 74. Hány pont kell az ötödikre, hogy 82 legyen az átlagod?', sor('blue', '?', '78, 85, 90, 74, x      átlag: 82')),
      S('Jelöld a hiányzó pontszámot x-szel, és írd fel az átlagot! 78 meg 85 meg 90 meg 74 meg x, osztva 5-tel, egyenlő 82.', lev(tort('78 + 85 + 90 + 74 + x', 5), '82', '· 5')),
      S('Emlékszel a trükkre? Átlagból összeg! Szorozzunk 5-tel: a pontok összege 410. A négy ismert dolgozat összesen 327 pont, tehát 327 plusz x egyenlő 410.', lev('327 + x', '410', '− 327')),
      S('Mindkét oldalból kivonunk 327-et: x egyenlő 83. Ennyi pont kell az ötödik dolgozatra.', lev('x', '83'), valasz('<b>83 pont</b> kell az ötödik dolgozatra')),
      S('Ellenőrzés: 327 meg 83 az 410, osztva 5-tel, tényleg 82.', ELL('(327 + 83) : 5 = 410 : 5 = 82')),
    ] },
    // 16
    { kicker: 'Visszafelé', title: 'Öt titokzatos szám', steps: [
      S('Most nehezebb! Öt egész szám növekvő sorban. A medián 5, az egyetlen módusz 7, a terjedelem 5, az átlag is 5. A medián a középső helyre kerül. A módusz 7, ezért legalább két 7-es kell, és csak a medián után férnek el.', SZ('a', F15, 'öt számkártya: a, b, 5, 7, 7'), M('a', 'a2', 'a3+a4'), sor('blue', '?', 'medián: 5,   egyetlen módusz: 7,   terjedelem: 5,   átlag: 5')),
      S('A legnagyobb szám 7, a terjedelem 5. Tehát 7 mínusz a egyenlő 5. Hozzáadunk a-t, és kivonunk 5-öt: 2 egyenlő a. Ez a legkisebb szám.', M('a', 'a0'), lev('7 − a', '5', '+ a − 5'), lev('2', 'a')),
      S('Az átlag 5, ezért az összeg 5-ször 5, vagyis 25. Tehát 2 meg b meg 5 meg 7 meg 7 egyenlő 25. Összevonva: b plusz 21 egyenlő 25.', lev('2 + b + 5 + 7 + 7', '25', 'összevonás', { uj: true }), lev('b + 21', '25', '− 21')),
      S('Kivonunk 21-et: b egyenlő 4.', M('a', 'a1'), lev('b', '4')),
      S('A számok tehát 2, 4, 5, 7, 7. Ez a módszer: helyek felrajzolása, medián a közepére, módusz többször, a végén az átlagból az összeg.', valasz('<b>2, 4, 5, 7, 7</b>'), jegyzet('Rajzold fel az üres helyeket, és haladj a biztostól!')),
    ] },
    // 17
    { kicker: 'Dobozdiagram', title: 'A dobozdiagram leolvasása', steps: [
      S('Ez a dobozdiagram, másik nevén sodrófadiagram. Azt mutatja, hány perc alatt érnek be a diákok az iskolába. Öt számot olvasunk le róla.', TR('d', F16, 'dobozdiagram: minimum 10, alsó kvartilis 18, medián 24, felső kvartilis 30, maximum 44', 680), sor('blue', '1', 'öt szám, balról jobbra')),
      S('A két szélső vonal a minimum, 10 perc, és a maximum, 44 perc. A dobozban lévő vonal a medián: 24 perc.', M('d', 'd0_f0+d0_f4', 'd0_f2'), sor('purple', '2', 'min = 10,   medián = 24,   max = 44')),
      S('A doboz bal széle az alsó kvartilis: 18. A jobb széle a felső kvartilis: 30. Ezek az adatok alsó és felső felének a mediánjai.', M('d', 'd0_f1', 'd0_f3'), sor('purple', '3', 'Q₁ = 18,   Q₃ = 30')),
      S('A terjedelem 44 mínusz 10, vagyis 34 perc. A két kvartilis között 12 perc van.', M('d', 'd0_te'), sor('green', '4', 'terjedelem: 44 − 10 = 34 perc')),
      S('Az öt szám négy részre vágja az adatokat, és mindegyik részbe az adatok körülbelül negyede esik. A diákok fele tehát 18 és 30 perc között ér be.', telj(kiemelt('blue', 'Négy rész, mindegyikben kb. 25%', 'a dobozban van az adatok középső fele (kb. 50%)'))),
    ] },
    // 18
    { kicker: 'Döntsd el!', title: 'Igaz vagy hamis?', steps: [
      S('Négy állítás jön, dönts te is, mielőtt kimondom! Az első: a dobozdiagram hosszabb részében több adat van. Minden részben körülbelül az adatok negyede van. A hosszabb rész csak ritkábbat jelent. Hamis.', hamis('dobozdiagram: hosszabb rész ⟶ több adat')),
      S('A második: a szórás lehet 0. Ha minden adat egyforma, akkor nincs eltérés az átlagtól. Ez igaz.', igaz('a szórás lehet 0')),
      S('A harmadik: a dobozdiagramról leolvasható az átlag. A középső vonal a medián, nem az átlag! Hamis.', hamis('a dobozdiagramról leolvasható az átlag')),
      S('A negyedik: a szórás lehet negatív. Négyzetek átlagából vonunk gyököt, az nem lehet negatív. Hamis.', hamis('a szórás lehet negatív')),
      S('A harmadik a kedvenc csapda, a hivatalos feladatsorban is szerepelt. Az átlagról a doboz semmit nem mond!', jegyzet('A dobozban lévő vonal a medián, nem az átlag!')),
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Hat egymást követő napon ennyi üzenetet kaptál: 5, 9, 3, 8, 6, 5. a) Mennyi az adatok átlaga, mediánja, módusza és terjedelme? b) Mennyi a szórásuk? c) Hány üzenet kell a hetedik napon, hogy a napi átlag 7 legyen? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Hat egymást követő napon ennyi üzenetet kaptál: 5, 9, 3, 8, 6, 5.\na)  Mennyi az adatok átlaga, mediánja, módusza és terjedelme?\nb)  Mennyi az adatok szórása?\nc)  Hány üzenet kell a hetedik napon, hogy a napi átlag 7 legyen?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 20
    { kicker: 'Gyakorlás', title: 'Megoldás: üzenetek', steps: [
      S('Nézzük! Először rendezzük sorba: 3, 5, 5, 6, 8, 9.', SZ('a', F19, 'számkártyák: 5, 9, 3, 8, 6, 5'), cs('a', { mozgat: D.rendez([5, 9, 3, 8, 6, 5], { s: 84 }) })),
      S('a) Az összeg 36, az átlag 6. A két középső az 5 és a 6, tehát a medián 5,5. A módusz 5, a terjedelem 9 mínusz 3, vagyis 6.', M('a', 'med'), sor('blue', 'a', 'átlag: 6,   medián: 5,5,   módusz: 5,   terjedelem: 6')),
      S('b) Az eltérések négyzete: 9, 1, 1, 0, 4, 9. Az összegük 24, osztva 6-tal 4, a gyöke 2.', sor('purple', 'b', `${tort('9 + 1 + 1 + 0 + 4 + 9', 6)} = 4      ${gy('4')} = 2`)),
      S('c) Legyen a hetedik napon x üzenet! Eddig 36 volt, tehát 36 meg x, osztva 7-tel, egyenlő 7. Szorzunk 7-tel: 36 plusz x egyenlő 49. Kivonunk 36-ot: x egyenlő 13.', lev(tort('36 + x', 7), '7', '· 7'), lev('36 + x', '49', '− 36'), lev('x', '13')),
      S('Ha a c) részben 8-at írtál, akkor a 6-ot és a 8-at átlagoltad. De a 6-os átlag mögött hat nap áll, nem egy!', valasz('a) <b>6;  5,5;  5;  6</b>     b) <b>2</b>     c) <b>13 üzenet</b>'), jegyzet('(6 + 8) : 2 = 7? A 6 hat nap átlaga!')),
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Az átlag az összeg osztva a darabszámmal, és visszafelé is használd: összeg egyenlő átlagszor darabszám.', sor('blue', '1', 'összeg = átlag · darabszám')),
      S('A mediánhoz mindig rendezni kell. A módusz a leggyakoribb adat.', sor('green', '2', 'medián: rendezés, középső;      módusz: leggyakoribb')),
      S('A szórás sorrendje: átlag, eltérés, négyzet, átlag, gyök.', sor('purple', '3', 'szórás: átlag ⟶ eltérés ⟶ négyzet ⟶ átlag ⟶ gyök')),
      S('A dobozdiagram öt száma négy negyedre vágja az adatokat.', sor('amber', '4', 'dobozdiagram: min, Q₁, medián, Q₃, max')),
      S('És ha valaki átlagot mond, kérdezd meg, mennyi a medián! A következő videóban nyolc érettségi feladatot oldunk meg. Ügyes voltál, szia!', eredmeny('Átlag + szórás = közepe + szétszórtsága 💪')),
    ] },
  ],
};
