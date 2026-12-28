// Érettségi · 15. Statisztika · 15.3 Statisztikai elemzés és manipuláció · TANANYAG (középszint)
// Adatsorok összehasonlítása, átlag vagy medián, csonkított tengely, piktogram, térbeli kördiagram, időszak-kivágás, százalék és százalékpont, kis bázis, együttjárás és ok-okozat.
// A hivatalos (OH) feladatok a párjában vannak: ../feladatmegoldas. Minden adat kitalált.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak153.js és ../../diagram.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, tort, cs, SZUNET, D, telj, S, TR, M, ELL, OTLET, MIT } = require('../../kozos15');
const X = require('../abrak153');

const JA = [4, 5, 5, 5, 6], JB = [0, 1, 2, 10, 12];
const pt = (adat, o = {}) => D.pontok({ adat, min: 0, max: 14, lepes: 2, atlag: D.atlag(adat), W: 600, ...o });
const F3 = D.egyben([D.elotag(pt(JA), 'a_'), D.elotag(pt(JB, { x: 'késés (perc)' }), 'b_')]);
const OLV = [20, 20, 30, 30, 30, 40, 40, 50, 60, 280];
const F4 = X.atlagMedian({ adat: OLV, min: 0, max: 300, lepes: 50, atlag: 60, median: 35, W: 640, balpad: 70, s: 30, x: 'perc egy héten', r: ['atlag', 'median'] });
const ketto = (min, max, lepes, o = {}) => D.oszlop({ cimkek: ['tavaly', 'idén'], ertekek: [50, 52], szinek: ['szurke', 'blue'], min, max, lepes, W: 330, H: 420, ertek: false, ...o });
const F5 = X.mellett(ketto(48, 53, 1), D.oszlop({ cimkek: ['tavaly', 'idén'], ertekek: [50, 52], szinek: ['szurke', 'blue'], max: 60, lepes: 10, W: 330, H: 420, r: true }));
const F6 = D.vonal({ cimkek: ['H', 'K', 'Sze', 'Cs', 'P'], ertekek: [36.6, 38.4, 39.2, 37.8, 36.7], min: 36, max: 40, lepes: 1, y: '°C', W: 600, szin: 'red' });
const lep = (max, l) => D.vonal({ cimkek: ['1.', '2.', '3.', '4.'], ertekek: [40, 42, 45, 48], min: max === 50 ? 38 : 0, max, lepes: l, W: 330, H: 400 });
const F7 = X.mellett(lep(50, 4), lep(200, 50));
const F8 = X.pikto({ k: 2, ikon: 'haz', nevek: ['2015', '2025'], meret: ['1', '2'] });
const F9 = D.egyben([X.ikonsor([['2015', 2], ['2025', 4]], 'haz', { s: 76 }), X.kockak()]);
const F10 = X.kor3d([{ nev: '25%', ertek: 25, szin: 'blue' }, { nev: '25%', ertek: 25, szin: 'green', kiemel: true }, { nev: '25%', ertek: 25, szin: 'amber' }, { nev: '25%', ertek: 25, szin: 'purple' }], { f0: 45 });
const EV = ['2018', '19', '20', '21', '22', '23', '24', '25'], LAT = [60, 72, 85, 96, 90, 84, 88, 98];
const F11a = D.vonal({ cimkek: ['2021', '22', '23'], ertekek: [96, 90, 84], min: 80, max: 100, lepes: 5, W: 600, H: 300, szin: 'red' });
const F11 = D.egyben([D.elotag(F11a, 'a_'), D.elotag(D.vonal({ cimkek: EV, ertekek: LAT, min: 0, max: 100, lepes: 25, W: 600, H: 300, r: true }), 'b_')]);
const F12 = D.oszlop({ cimkek: ['2024', '2025'], ertekek: [20, 25], max: 30, lepes: 5, y: 'elégedettek (%)', W: 480, szinek: ['szurke', 'green'] });
const T13 = D.tabla([['', 'tavaly', 'idén', 'növekedés'], ['A falu', 2, 6, '200%'], ['B város', 1000, 1100, '10%']], { fej: 'mind', szel: [150, 130, 120, 180], r: ['c1_3', 'c2_3'] });
const F14 = D.felho({ adat: [[14, 1], [17, 2], [20, 2], [22, 4], [25, 5], [27, 5], [30, 8], [33, 9], [36, 11], [38, 12]], xmin: 10, xmax: 40, xlepes: 10, min: 0, max: 14, lepes: 2, y: 'leégés (fő)', x: 'eladott jégkrém (100 db)', W: 600, egyenes: [[13, 0], [39, 12]], r: ['egy'] });
const F15 = X.okok({ A: 'több jégkrém', B: 'több leégés', C: 'napsütés' });
const F19 = D.oszlop({ cimkek: ['2024', '2025'], ertekek: [8400, 8820], min: 8000, max: 9000, lepes: 200, y: 'letöltés', W: 500, szinek: ['szurke', 'purple'], ertek: false });

module.exports = {
  id: 'erettsegi_15_3_statisztikai_elemzes',
  course: 'Érettségi · 15. Statisztika',
  lesson: 'Statisztikai elemzés és manipuláció',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma nyomozók leszünk! Megnézzük, hogyan lehet igaz számokkal is becsapni az embert.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy reklámban két oszlopot látsz. A második pontosan kétszer olyan magas, mint az első. Az érték mégis csak 4 százalékkal nagyobb.',
      show: [{ t: 'emojik', e: ['📊', '🕵️'], at: 0.1 }, { t: 'iras', text: '2-szer magasabb, de csak +4%', at: 0.6 }] },
    { say: 'És a rajzoló egyetlen hamis számot sem írt az ábrára. Hogyan csinálta? A válasz a videóban lesz.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Összehasonlítunk adatsorokat, leleplezünk trükkös diagramokat, tisztázzuk a százalékpontot, és azt is, mikor beszélhetsz ok-okozatról.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [{ html: 'Adatsorok összehasonlítása', szo: 'adatsorokat' }, { html: 'Trükkös diagramok', szo: 'diagramokat' }, { html: 'Százalék és százalékpont', szo: 'százalékpontot' }, { html: 'Együttjárás és ok-okozat', szo: 'ok-okozatról' }] } },
    { say: 'Nyisd ki jól a szemed, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '🔍'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · 15. Statisztika · 15.3', title: 'Statisztikai elemzés és manipuláció', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      S('Ez új anyag: 2024 óta szerepel az érettségin. Azóta két középszintű feladatsorban volt ilyen kérdés, 2-2 pontért.', kiemelt('blue', 'Új téma 2024 óta', 'rövid kérdések, 2 pontért')),
      S('Az egyik típus: kapsz egy diagramot és egy állítást róla. Döntsd el, igaz-e, és indokold!', sor('green', '1', 'igaz-e az állítás a diagram alapján? + indoklás')),
      S('A másik: válaszd ki, melyik diagram való egy adott célra.', sor('purple', '2', 'melyik diagram a legalkalmasabb?')),
      S('Itt alig kell számolni, viszont figyelni nagyon. Az első dolgod mindig az, hogy megnézed a tengelyt.', sor('amber', '👀', 'először mindig a tengelyt nézd!')),
      S('És ennek az életben is hasznát veszed: reklámokban, hírekben, közösségi oldalakon.', jegyzet('Ez a téma az életben is megvéd a becsapástól!')),
    ] },
    // 3
    { kicker: 'Összehasonlítás', title: 'Egyforma átlag, mégsem egyforma', steps: [
      S('Két buszjárat késéseit mérték öt napon. Az A járat 4, 5, 5, 5 és 6 percet késett. A B járat 0, 1, 2, 10 és 12 percet.', TR('p', F3, 'fent az A járat, lent a B járat késései'), sor('blue', '1', 'A: 4, 5, 5, 5, 6      B: 0, 1, 2, 10, 12')),
      S('Az átlag mindkettőnél 25 osztva 5-tel, vagyis 5 perc. Akkor mindegy, melyikre szállsz?', sor('purple', '2', 'átlag: 25 : 5 = 5 perc,   mindkettő')),
      S('Dehogy! Az A járatra lehet számítani, a B-re nem. Ezt a különbséget a szórás méri: az A-é 0,6, a B-é 5 perc.', sor('green', '3', 'szórás:   A ≈ 0,6 perc,      B ≈ 5 perc')),
      S('Két adatsort ezért mindig két számmal hasonlíts össze: egy középértékkel és egy szóródással!', telj(eredmeny('középérték + szóródás: együtt mondják el a történetet'))),
      S('Az érettségin pedig mondd is ki, mit jelent! Például: a két járat átlagosan ugyanannyit késik, de az A kiszámíthatóbb.', telj(MIT('„Az átlag egyenlő, de az A járat kiszámíthatóbb, mert kisebb a szórása.”'))),
    ] },
    // 4
    { kicker: 'Összehasonlítás', title: 'Átlag vagy medián?', steps: [
      S('Tíz diákot megkérdeztek, hány percet olvas egy héten. Kilencen 20 és 60 perc közöttit mondtak, egy valaki 280-at.', TR('p', F4, 'tíz adat: kilenc 20 és 60 között, egy 280'), sor('blue', '1', '20, 20, 30, 30, 30, 40, 40, 50, 60, 280')),
      S('Az átlag 600 osztva 10-zel, vagyis 60 perc. De nézd meg: kilencen legfeljebb ennyit olvasnak!', M('p', 'atlag'), sor('red', '2', 'átlag: 600 : 10 = 60 perc')),
      S('A medián 35 perc. Ez sokkal jobban leírja a tipikus diákot.', M('p', 'median'), sor('green', '3', `medián: ${tort('30 + 40', 2)} = 35 perc`)),
      S('Miért? Mert az átlagot egyetlen kiugró adat is elhúzza, a mediánt nem.', kiemelt('blue', 'Kiugró adat esetén', 'a medián a jobb jellemző')),
      S('Ha valaki azt akarja mutatni, hogy sokat olvas az osztály, az átlagot mondja. Egyik szám sem hazugság, de nem ugyanazt a képet adja. Mindig kérdezd meg: melyik középérték ez?', telj(jegyzet('„Átlagosan 60 perc”: igaz, mégis félrevezető!'))),
    ] },
    // 5
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a levágott tengely', steps: [
      S('És itt a videó eleji ábra! A bal oldali diagramon az idei oszlop kétszer akkorának látszik, mint a tavalyi.', TR('o', F5, 'balra csonkított tengelyű, jobbra nullától induló oszlopdiagram: 50 és 52'), sor('blue', '?', 'kétszeres növekedés?')),
      S('Most nézd meg a tengelyt! Nem 0-ról indul, hanem 48-ról. Az 50 oszlopa így csak 2 egység magas, az 52-é pedig 4.', sor('purple', '1', '50 − 48 = 2,      52 − 48 = 4')),
      S('A valódi növekedés 2 az 50-hez képest: ez 4 százalék.', sor('green', '2', `${tort(52, 50)} = 1,04   ⟶   +4%`)),
      S('A jobb oldali ábra ugyanez, 0-tól induló tengellyel. Alig látszik a különbség.', M('o', 'b_o0', 'b_o1'), valasz('a trükk: <b>csonkított tengely</b>')),
      S('Szabály: oszlopdiagramnál a tengely 0-tól induljon, mert a szem az oszlopok hosszát hasonlítja össze.', telj(jegyzet('Oszlopdiagram: a tengely induljon 0-ról!'))),
    ] },
    // 6
    { kicker: 'Diagramok', title: 'Mikor szabad nem nulláról indulni?', steps: [
      S('Minden csonkított tengely csalás? Nem! Nézd ezt a lázgörbét: 36 foktól indul.', TR('v', F6, 'lázgörbe: 36,6; 38,4; 39,2; 37,8; 36,7 Celsius-fok, a tengely 36-tól indul'), sor('blue', '1', 'lázgörbe: 36 °C-tól 40 °C-ig')),
      S('Ha 0 foktól rajzolnánk, a 36,6 és a 39,2 majdnem egyforma magasan lenne. Pedig az egyik egészséges, a másik magas láz!', OTLET('itt a kis változás a fontos')),
      S('Vonaldiagramnál tehát megengedett, mert ott a változást figyeled, nem a magasságok arányát.', sor('green', '2', 'vonaldiagram: megengedett')),
      S('Két feltétel van: a tengely legyen jól láthatóan feliratozva, és a szöveg ne állítson olyat, hogy kétszer akkora.', sor('purple', '3', 'jelöld a törést, és ne beszélj „kétszeresről”')),
      S('Az érettségin a jó mondat ez: a tengely nem 0-tól indul, ezért az oszlopok magasságának aránya nem egyezik az értékek arányával.', telj(kiemelt('green', 'Mintamondat az indokláshoz', 'A függőleges tengely nem 0-tól indul, ezért az oszlopok magasságának aránya nem egyezik meg az értékek arányával.'))),
    ] },
    // 7
    { kicker: 'Diagramok', title: 'Nyújtás és lapítás', steps: [
      S('Ugyanaz az adatsor kétszer: 40, 42, 45, 48. Balra meredek hegynek látszik, jobbra lapos síkságnak.', TR('v', F7, 'ugyanaz az adatsor két léptékkel: balra 38–50, jobbra 0–200'), sor('blue', '1', '40, 42, 45, 48: mindkét ábrán!')),
      S('A bal oldali tengely 38 és 50 közé szorítja az adatokat, ettől lesz drámai.', sor('red', '2', 'szűk tartomány ⟶ meredek')),
      S('A jobb oldali 200-ig tart, pedig a legnagyobb adat 48. Ettől lesz unalmas.', sor('amber', '3', 'túl nagy tartomány ⟶ lapos')),
      S('Aki növekedést akar mutatni, nyújt. Aki el akarja rejteni, lapít. A valódi növekedés mindkettőn ugyanannyi: 20 százalék.', valasz(`${tort(48, 40)} = 1,2   ⟶   <b>+20%</b>`)),
      S('Ne a vonal meredekségének higgy, hanem a leolvasott számoknak!', telj(jegyzet('Ne a képnek higgy, hanem a számoknak!'))),
    ] },
    // 8
    { kicker: 'Diagramok', title: 'A torz piktogram', steps: [
      S('Egy faluban 10 év alatt kétszeresére nőtt a házak száma. Az újság kis házzal és nagy házzal mutatja. Mennyivel nagyobbnak látszik a második?', TR('h', F8, 'két ház: a második kétszer olyan magas és kétszer olyan széles'), sor('blue', '?', 'kétszer annyi ház')),
      S('A rajzoló kétszer olyan magasra rajzolta. De akkor kétszer olyan széles is lett!', M('h', 'meret'), sor('purple', '1', '2-szer magasabb és 2-szer szélesebb')),
      S('A kis kép négyszer fér rá a nagyra. A terület 2-ször 2, tehát négyszeres.', M('h', 'racs'), sor('red', '2', 'terület: 2 · 2 = 4-szeres')),
      S('A szemed a területet látja, ezért négyszeres növekedést érzel a kétszeres helyett.', valasz('valóság: <b>2-szeres</b>, látvány: <b>4-szeres</b>')),
      S('Emlékszel a hasonlóságra? Ha a hosszak aránya k, a területeké k a négyzeten.', telj(jegyzet('hossz: k-szoros   ⟶   terület: k²-szeres'))),
    ] },
    // 9
    { kicker: 'Diagramok', title: 'Így lenne becsületes', steps: [
      S('Hogyan kell jól csinálni? Minden kép egyforma méretű, és a darabszámuk mutatja a mennyiséget.', TR('h', F9, 'fent 2 és 4 egyforma ház, lent egy 1 és egy 2 élű kocka'), sor('green', '1', 'egyforma képek, 2 és 4 darab')),
      S('Térbeli rajzoknál még rosszabb a helyzet. Vegyünk egy kockát, és rajzoljuk kétszer akkora éllel!', sor('blue', '2', 'kocka: 1 egység él')),
      S('A nagyba nyolc kicsi fér. A térfogat 2-ször 2-ször 2, vagyis nyolcszoros!', M('h', 'k2'), sor('red', '3', 'térfogat: 2³ = 8-szoros')),
      S('Tehát ha dobozokat, zsákokat, hordókat látsz különböző méretben, légy gyanakvó, és keresd meg a számokat!', telj(jegyzet('Térbeli rajz: a látvány akár k³-szoros!'))),
    ] },
    // 10
    { kicker: 'Diagramok', title: 'A megdöntött kördiagram', steps: [
      S('Négy egyforma, 25 százalékos cikk. De melyik látszik a legnagyobbnak?', TR('k', F10, 'térbeli, megdöntött kördiagram négy egyforma cikkel'), sor('blue', '?', 'melyik a legnagyobb?')),
      S('Az elülső! Ott a korong oldalfala is látszik, és az is hozzáadódik a színes felülethez.', M('k', 'fal'), sor('red', '1', 'elöl az oldalfal is a cikkhez tapad')),
      S('A megdöntés miatt a szögek is eltorzulnak: elöl és hátul másképp látszanak, mint oldalt.', sor('purple', '2', 'a szögek is torzulnak')),
      S('A térbeli kördiagram szép, de nem lehet róla pontosan leolvasni semmit. A sík ábra mindig becsületesebb.', valasz('mind a négy cikk <b>25%</b>')),
      S('Van még egy kördiagram-hiba: ha a részek összege nem 100 százalék. Például ha egy ember többet is választhatott. Olyankor kördiagram nem jó!', telj(jegyzet('Kördiagram csak akkor, ha a részek összege 100%!'))),
    ] },
    // 11
    { kicker: 'Diagramok', title: 'A kivágott időszak', steps: [
      S('„Zuhan a múzeum látogatottsága!” Ezt írja egy cikk, és mutat hozzá három évet: 96, 90, 84 ezer látogató.', TR('v', F11, 'fent három kiválasztott év csökkenő adatai, lent a teljes, nyolcéves idősor'), sor('red', '1', '2021–2023:   96 ⟶ 90 ⟶ 84 ezer')),
      S('Nézzük meg a teljes képet, 2018-tól 2025-ig! A látogatók száma 60 ezerről 98 ezerre nőtt.', M('v', 'b_p0', 'b_v0'), sor('green', '2', '2018–2025:   60 ⟶ 98 ezer')),
      S('A három adat igaz volt. Csak éppen kiválogatták azt a három évet, ami az állításhoz passzolt.', valasz('igaz adat, <b>kiválogatott időszak</b>')),
      S('És vedd észre, hogy a felső tengely 80-ról indul! Két trükk egyetlen ábrán.', sor('purple', '3', 'a felső tengely 80-tól indul')),
      S('Ha egy ábra gyanúsan rövid időszakot mutat, kérdezd meg: mi volt előtte, és mi volt utána?', telj(jegyzet('Mi volt előtte? Mi volt utána?'))),
    ] },
    // 12
    { kicker: 'Számok', title: 'Százalék és százalékpont', steps: [
      S('Tavaly a vendégek 20 százaléka volt elégedett, idén 25. Mennyivel nőtt?', TR('o', F12, 'oszlopdiagram: 20 és 25 százalék'), sor('blue', '?', '20% ⟶ 25%')),
      S('Ha kivonod őket, 5 százalékpontot kapsz. A százalékpont két százalék különbsége.', sor('purple', '1', '25% − 20% = 5 <b>százalékpont</b>')),
      S('Ha a változást a régihez viszonyítod, akkor 5 osztva 20-szal, az 25 százalék. Ennyi százalékkal nőtt.', sor('green', '2', `${tort(5, 20)} = 0,25 = 25 <b>százalék</b>`)),
      S('Ugyanaz a változás, két különböző szám. Aki nagyot akar mondani, a 25 százalékot mondja, aki kicsit, az 5 százalékpontot.', valasz('+5 <b>százalékpont</b> = +25 <b>százalék</b>')),
      S('Hibás mondat: „5 százalékkal nőtt, 20-ról 25-re”. Az 5 százalékos növekedés 20-ról csak 21-re vinne!', telj(jegyzet('20% + 5 százalék ⟶ 20 · 1,05 = 21%'))),
    ] },
    // 13
    { kicker: 'Számok', title: 'Nagy százalék, kis szám', steps: [
      S('„Kétszáz százalékkal nőtt a lakásbetörések száma!” Ijesztő cím. Nézzük a számokat!', TR('t', T13, 'A falu: 2-ről 6-ra; B város: 1000-ről 1100-ra'), sor('blue', '?', '+200%: pánik?')),
      S('Az A faluban 2-ről 6-ra nőtt. A növekedés 4, és 4 a 2-nek valóban a 200 százaléka.', M('t', 'c1_3'), sor('purple', '1', `${tort('6 − 2', 2)} = 2 = 200%`)),
      S('A B városban 1000-ről 1100-ra nőtt: ez csak 10 százalék.', M('t', 'c2_3'), sor('green', '2', `${tort(100, 1000)} = 0,1 = 10%`)),
      S('Darabra viszont a faluban 4, a városban 100 betöréssel volt több.', valasz('200%: <b>+4 eset</b>;      10%: <b>+100 eset</b>')),
      S('Ha kicsi a kiindulási szám, a százalék könnyen hatalmas lesz. Mindig kérdezd meg: minek a százaléka?', telj(jegyzet('Minek a százaléka? Kis bázis ⟶ óriási százalék!'))),
    ] },
    // 14
    { kicker: 'Ok-okozat', title: 'Ami együtt jár…', steps: [
      S('Egy strandon tíz napon át feljegyezték, hány jégkrémet adtak el, és hány ember égett le.', TR('p', F14, 'pontdiagram: jégkrém és leégések, növekvő pontfelhő'), sor('blue', '1', 'minden pont egy nap')),
      S('A pontok egy emelkedő egyenes körül vannak. Amikor több jégkrém fogyott, többen égtek le.', M('p', 'egy'), sor('purple', '2', 'a két adat együtt nő: együttjárás')),
      S('Az együttjárást a matematikában korrelációnak hívják. Ez itt tényleg megvan.', kiemelt('blue', 'Együttjárás (korreláció)', 'a két mennyiség együtt változik')),
      S('De mondhatjuk, hogy a jégkrém okozza a leégést? Vagy, hogy aki leég, az jégkrémet vesz? Érzed, hogy ez butaság. Akkor mi történik?', telj(OTLET('jégkrém ⟶ leégés???'))),
    ] },
    // 15
    { kicker: 'Ok-okozat', title: '…nem biztos, hogy oka egymásnak', steps: [
      S('Itt a két dolog, amelyik együtt jár.', TR('o', F15, 'közös ok háromszöge: napsütés, jégkrém, leégés'), M('o', 'ab'), sor('blue', '?', 'melyik okozza a másikat?')),
      S('Egyik sem! Van egy harmadik, közös ok: a napsütés.', cs('o', { mutat: ['x', 'C'] }), sor('green', '1', 'közös ok: a napsütés')),
      S('Napos időben több jégkrém fogy, és többen le is égnek.', M('o', 'ca', 'cb'), sor('green', '2', 'napsütés ⟶ jégkrém,   napsütés ⟶ leégés')),
      S('Más magyarázat is lehet: fordított irány, vagy egyszerű véletlen.', sor('purple', '3', 'más lehetőség: fordított irány, véletlen')),
      S('Jegyezd meg: az együttjárásból önmagában nem következik ok-okozat!', telj(eredmeny('Együttjárás ≠ ok-okozat'))),
    ] },
    // 16
    { kicker: 'Nyomozás', title: 'Öt kérdés minden statisztikához', steps: [
      S('Itt az ellenőrzőlista! Egy: honnan indul a tengely, és egyenletes-e a beosztása?', sor('blue', '1', 'Honnan indul a tengely? Egyenletes?')),
      S('Kettő: melyik középértékről beszélnek, és mekkora a szóródás?', sor('green', '2', 'Átlag vagy medián? Mekkora a szóródás?')),
      S('Három: minek a százaléka? Százalék vagy százalékpont?', sor('purple', '3', 'Minek a százaléka? Vagy százalékpont?')),
      S('Négy: melyik időszak, és kiket kérdeztek meg? Ha egy krémet tízből kilencen ajánlanak, nem mindegy, hogy tíz embert kérdeztek, vagy tízezret.', sor('amber', '4', 'Melyik időszak? Hány embert kérdeztek?')),
      S('Öt: tényleg az egyik okozza a másikat, vagy csak együtt járnak?', sor('red', '5', 'Ok-okozat, vagy csak együttjárás?')),
      S('Ezzel az öt kérdéssel a legtöbb trükköt kiszúrod.', eredmeny('Kérdezz, mielőtt elhiszed! 🕵️')),
    ] },
    // 17
    { kicker: 'Döntsd el!', title: 'Négy állítás', steps: [
      S('Négy állítás jön, mindegyiknél dönts te is! Az első: ha két osztály átlaga egyenlő, akkor a jegyeik is ugyanúgy oszlanak el. A két busz megmutatta, hogy nem. Hamis.', hamis('egyenlő átlag ⟶ egyforma eloszlás')),
      S('A második: 40 százalékról 50 százalékra nőni 25 százalékos növekedés. 10 a 40-nek a negyede, ez igaz.', igaz('40% ⟶ 50%: ez 25%-os növekedés')),
      S('A harmadik: a csonkított tengelyű oszlopdiagramon hamis számok vannak. A számok igazak, csak a látvány csal. Hamis.', hamis('csonkított tengely ⟶ hamis számok')),
      S('A negyedik: ha egy piktogramot háromszorosára nagyítunk, a területe kilencszeres lesz. 3 a négyzeten az 9, igaz.', igaz('3-szoros nagyítás ⟶ 9-szeres terület')),
      S('A harmadik a legtanulságosabb: igaz adatokkal is félre lehet vezetni.', jegyzet('Igaz számokkal is lehet félrevezetni!')),
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy alkalmazást 2024-ben 8400-an, 2025-ben 8820-an töltöttek le. A cég oszlopdiagramján a tengely 8000-ről indul, a felirat pedig: megdupláztuk a letöltéseket! a) Hányszor olyan magas a második oszlop? b) Hány százalékos a valódi növekedés? c) Az elégedett felhasználók aránya 40 százalékról 46 százalékra nőtt. Hány százalékpont ez, és hány százalék? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Egy alkalmazást 2024-ben 8400-an, 2025-ben 8820-an töltöttek le. A cég oszlopdiagramján a tengely 8000-ről indul, a felirata: „Megdupláztuk a letöltéseket!”\na)  Hányszor olyan magas a második oszlop, mint az első?\nb)  Hány százalékos a valódi növekedés?\nc)  Az elégedettek aránya 40%-ról 46%-ra nőtt. Hány százalékpont, és hány százalék a növekedés?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Megoldás: tényleg megduplázták?', steps: [
      S('Nézzük! a) A tengely 8000-ről indul. Az első oszlop 400, a második 820 egység magas.', TR('o', F19, 'csonkított tengelyű oszlopdiagram: 8400 és 8820'), sor('blue', 'a', '8400 − 8000 = 400,      8820 − 8000 = 820')),
      S('820 osztva 400-zal 2,05. Tényleg több mint kétszer olyan magasnak látszik.', sor('blue', 'a', `${tort(820, 400)} = 2,05-szoros`)),
      S('b) A valóságban 8820 osztva 8400-zal 1,05. Ez 5 százalékos növekedés, nem duplázás!', sor('green', 'b', `${tort(8820, 8400)} = 1,05   ⟶   +5%`)),
      S('c) 46 mínusz 40, az 6 százalékpont. 6 osztva 40-nel 0,15, tehát 15 százalék.', sor('purple', 'c', `6 százalékpont,      ${tort(6, 40)} = 15%`)),
      S('Tipikus hiba a c) résznél: 6 százalékot írnak. Különbség: százalékpont. Hányados: százalék.', telj(valasz('a) <b>2,05-szoros</b>    b) <b>5%</b>    c) <b>6 százalékpont, 15%</b>')), telj(jegyzet('különbség ⟶ százalékpont;      hányados ⟶ százalék'))),
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Két adatsort középértékkel és szóródással hasonlíts össze, kiugró adatnál pedig a mediánt nézd!', sor('blue', '1', 'középérték + szóródás;   kiugró adatnál medián')),
      S('Oszlopdiagramnál nézd meg, 0-ról indul-e a tengely!', sor('red', '2', 'csonkított tengely: torz arányok')),
      S('A nagyított képnél a terület négyzetesen nő.', sor('amber', '3', 'piktogram: k-szoros hossz, k²-szeres terület')),
      S('A százalékpont különbség, a százalék arány.', sor('purple', '4', 'százalékpont ≠ százalék')),
      S('És az együttjárás még nem ok-okozat. A következő videóban feladatokon nyomozunk tovább. Ügyes voltál, szia!', sor('green', '5', 'együttjárás ≠ ok-okozat'), eredmeny('Először a tengelyt nézd! 🕵️')),
    ] },
  ],
};
