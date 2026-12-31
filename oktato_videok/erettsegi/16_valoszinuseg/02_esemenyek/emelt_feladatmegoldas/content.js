// Érettségi · 16. Valószínűség · 16.2 Események, feltételes valószínűség · EMELT FELADATMEGOLDÁS
// Hivatalos (OH): 2022. máj. 4. b), 2024. máj. 3. c), 2022. okt. 3. c), 2021. okt. 8. b), 2020. okt. 8. b), 2022. okt. 9. b), 2026. okt. 5. c), 2023. okt. 8. a) és c).
// Párja: ../emelt_tananyag, a példáit nem ismétli. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, pontok, alatt, V, telj, S, KARTYA, TR, SZ, M, SZIN, OSSZ, KEDV, MODELL, P, ELL, OTLET, MIT, KEZD } = require('../../kozos16');
const { tartomany } = require('../abrak162');

const URNA = V.urna({ golyok: [{ szin: 'red', db: 3, betu: 'P' }, { szin: 'blue', db: 7, betu: 'K' }] });
const L = [1, 2, 2, 3, 3, 3], K8 = V.tabla([['', ...L], ...L.map((a) => [a, ...L.map((b) => a + b)])], { fej: 'mind', szel: [70, 70, 70, 70, 70, 70, 70], mag: 54 });
const NEGYES = L.flatMap((a, i) => L.map((b, j) => (a + b === 4 ? `h${i + 1}_${j + 1}` : null)).filter(Boolean)).join('+');
const AJTO = V.minta({ nev: '300 játék', gyerek: [
  { nev: 'elsőre eltaláltad', db: 100, szin: 'green', gyerek: [{ nev: 'ha cserélsz, veszítesz', db: 100, szin: 'red' }] },
  { nev: 'elsőre nem találtad el', db: 200, szin: 'red', gyerek: [{ nev: 'ha cserélsz, nyersz', db: 200, szin: 'green' }] }] });
const SORS_T = V.tabla([['', 'kék', 'zöld'], ['tárgynyereményt nyer', '35%', '40%'], ['1000 Ft-os könyvutalványt nyer', '20%', '30%'], ['5000 Ft-os könyvutalványt nyer', '5%', '–'], ['nem nyer', '40%', '30%']], { fej: 'mind', szel: [480, 130, 130], mag: 48 });
const SORS = V.fa({ dx: 200, gyerek: [
  { nev: 'kék', p: '0,4', gyerek: [{ nev: 'tárgy', p: '0,35', szin: 'amber', vege: '0,14' }, { nev: 'más', p: '0,65', szin: 'szurke' }] },
  { nev: 'zöld', p: '0,6', szin: 'green', gyerek: [{ nev: 'tárgy', p: '0,4', szin: 'amber', vege: '0,24' }, { nev: 'más', p: '0,6', szin: 'szurke' }] }], r: ['l'] });
const KORI = V.fa({ dx: 235, gyerek: [
  { nev: 'fürdő', p: '0,45', gyerek: [{ nev: 'diák', p: '0,4', szin: 'szurke' }, { nev: 'nem diák', p: '0,6', szin: 'red', vege: '0,27' }] },
  { nev: 'korcsolya', p: '0,55', szin: 'purple', gyerek: [{ nev: 'diák', p: '0,65', szin: 'szurke' }, { nev: 'nem diák', p: '0,35', szin: 'red', vege: '0,1925' }] }], r: ['l'] });
const E1 = V.egyben([V.elotag(tartomany({ AB: true, AC: false, BC: false }, { felirat: 'p(1 − p)(1 − p)' }), 'x'), V.elotag(tartomany({ AB: false, AC: true, BC: false }, { felirat: 'p(1 − p)(1 − p)' }), 'y')], 'mellett');

module.exports = {
  id: 'erettsegi_16_2_emelt_esemenyek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 16. Valószínűség',
  lesson: 'Feltételes valószínűség – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most nyolc emelt szintű érettségi feladatot oldunk meg események valószínűségéről.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Három csukott ajtó, az egyik mögött nyeremény. Választasz egyet. A játékvezető, aki tudja, hol a nyeremény, kinyit egy másikat: üres.', show: [{ t: 'emojik', e: ['🚪', '🚪', '🚪'], at: 0.1 }, { t: 'iras', text: 'maradsz, vagy cserélsz?', at: 0.6 }] },
    { say: 'Megkérdezi: maradsz, vagy átváltasz a másik csukott ajtóra? Számít egyáltalán? A választ a videó közepén kapod meg.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Lesz cinkelt kocka, ismeretlen valószínűség, sorsjegy feltételes valószínűséggel, és egy számítógépes játék nyíló átjárókkal.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [{ html: 'Cinkelt kocka', szo: 'cinkelt' }, { html: 'Ismeretlen valószínűség', szo: 'ismeretlen' }, { html: 'Sorsjegyek, feltétellel', szo: 'sorsjegy' }, { html: 'Nyíló átjárók', szo: 'átjárókkal' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 16.2', title: 'Feltételes valószínűség – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Lesz köztük piros', steps: [
      KARTYA('Az első feladat 2022 májusából való, 4 pontért. Egy dobozban 3 piros és 7 kék golyó van. Kettőt húzunk visszatevés nélkül. Mekkora a valószínűsége, hogy lesz köztük piros?',
        1, 1, '2022. május · emelt, I. rész, 4. b)', 4, 'Egy dobozban 3 piros és 7 kék golyó van. Véletlenszerűen, visszatevés nélkül kihúzunk két golyót.\nb) Mekkora annak a valószínűsége, hogy lesz a kihúzott golyók között piros?', TR('u', URNA, '3 piros és 7 kék golyó', 420)),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: az ellentett gyorsabb', steps: [
      S('Lesz köztük piros: ez egy álruhás legalább egy. Az ellentettje: mindkettő kék.', TR('u', URNA, '3 piros és 7 kék golyó', 420), MODELL('„lesz köztük”   ⟶   1 − P(egyik sem)')),
      S('A 10 golyóból kettőt 45-féleképpen választhatsz.', OSSZ(`${alatt(10, 2)} = 45`)),
      S('A 7 kékből kettőt 21-féleképpen.', sor('blue', 'E', `mindkettő kék:   ${alatt(7, 2)} = 21`)),
      S('Egy mínusz 21 negyvenötöd, az 8 tizenötöd, körülbelül 0,533.', telj(valasz(`1 − ${P(21, 45)} = ${P(8, 15)} ≈ <b>0,533</b>`))),
      S('Fával is kijön: hét tizedszer hat kilenced a két kék. Az ötlet, a kedvező, az összes és az eredmény 1-1 pont.', telj(ELL(`${P(7, 10)} · ${P(6, 9)} = ${P(42, 90)} = ${P(21, 45)}`)), telj(pontok('ellentett: 1 + kedvező: 1 + összes: 1 + eredmény: 1'))),
    ] },
    // 4
    { kicker: '2. feladat', title: 'A cinkelt kocka', steps: [
      KARTYA('A második 2024 májusából való. Egy cinkelt kockával a hatos dobás valószínűsége p. Kétszer dobunk egymás után, és 0,64 annak a valószínűsége, hogy legalább az egyik hatos. Mennyi a p?',
        2, 2, '2024. május · emelt, I. rész, 3. c)', 4, 'Egy „cinkelt” (nem szabályos) dobókockával a 6-os dobás valószínűsége p. Ezzel a kockával kétszer dobunk egymás után. Tudjuk, hogy 0,64 annak a valószínűsége, hogy a két dobásból legalább az egyik 6-os.\nc) Számítsa ki p értékét!'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: egyenlet az ellentettel', steps: [
      S('A legalább egy ellentettje az egyik sem. Egy dobás egy mínusz p eséllyel nem hatos, kettő tehát egy mínusz p a négyzeten eséllyel.', sor('blue', 'E', 'egyik sem 6-os:   (1 − p)<sup>2</sup>')),
      S('Ezt levonjuk 1-ből, és ez 0,64. Hozzáadjuk mindkét oldalhoz az egy mínusz p négyzetét, aztán kivonunk 0,64-ot: 0,36 egyenlő egy mínusz p a négyzeten.', lev('1 − (1 − p)<sup>2</sup>', '0,64', '+ (1 − p)<sup>2</sup>'), lev('1', '0,64 + (1 − p)<sup>2</sup>', '− 0,64'), lev('0,36', '(1 − p)<sup>2</sup>', '√   (1 − p ≥ 0)')),
      S('Gyököt vonunk. Mivel p legfeljebb 1, az egy mínusz p nem negatív, tehát 0,6 egyenlő egy mínusz p. Hozzáadunk p-t, kivonunk 0,6-ot: p egyenlő 0,4.', lev('0,6', '1 − p', '+ p'), lev('0,6 + p', '1', '− 0,6'), lev('p', '<b>0,4</b>')),
      S('Ellenőrzés: 0,6-szor 0,6 az 0,36, a kiegészítője tényleg 0,64.', ELL('1 − 0,6 · 0,6 = 0,64')),
      S('A másik gyök az 1,6 lenne: ezt indokolva ki kell zárni! Minden lépés 1 pont.', pontok('(1 − p)<sup>2</sup>: 1 + 0,36: 1 + 0,6 indokolva: 1 + p = 0,4: 1'), jegyzet('p = 1,6? Valószínűség nem lehet 1-nél nagyobb!')),
    ] },
    // 6
    { kicker: '3. feladat', title: 'Öt telefontöltő', steps: [
      KARTYA('A harmadik 2022 októberéből. 0,75 annak a valószínűsége, hogy öt véletlenszerűen kiválasztott töltő mindegyikének az élettartama 55 hónapnál kevesebb. Mekkora valószínűséggel lesz egy töltő élettartama legalább 55 hónap?',
        3, 2, '2022. október · emelt, I. rész, 3. c)', 3, 'Annak a valószínűsége, hogy öt véletlenszerűen kiválasztott töltő mindegyikének élettartama 55 hónapnál kevesebb, 0,75.\nc) Mekkora annak a valószínűsége, hogy egy véletlenszerűen kiválasztott töltő élettartama legalább 55 hónap?'),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: gyökvonás', steps: [
      S('Legyen p a keresett valószínűség: egy töltő legalább 55 hónapig működik. Akkor egy mínusz p eséllyel ennél kevesebb ideig.', sor('blue', '1', 'p: legalább 55 hónap      1 − p: kevesebb')),
      S('Mind az öt kevesebb ideig bírja: ez egy mínusz p az ötödiken, és ez 0,75.', lev('(1 − p)<sup>5</sup>', '0,75', '<sup>5</sup>√')),
      S('Mindkét oldalból ötödik gyököt vonunk: egy mínusz p körülbelül 0,944.', lev('1 − p', '<sup>5</sup>√0,75'), lev('1 − p', '0,944', '+ p', { jel: '≈' })),
      S('Hozzáadunk p-t, majd kivonunk 0,944-et: p körülbelül 0,056.', lev('1', '0,944 + p', '− 0,944', { jel: '≈' }), lev('0,056', 'p', null, { jel: '≈' }), valasz('p ≈ <b>0,056</b>')),
      S('Tipikus hiba: egy mínusz p helyett p-vel írják fel az egyenletet, és 0,944-et válaszolnak. Olvasd el újra, melyik eseményt kérdezik!', pontok('egyenlet: 1 + 0,944: 1 + 0,056: 1'), jegyzet('Mit jelöl a p? Írd le szavakkal is!')),
    ] },
    // 8
    { kicker: '4. feladat', title: 'A hiányzó fémkocka', steps: [
      KARTYA('A negyedik 2021 októberéből. Csokoládé mellé nyolcféle fémkocka közül adnak egyet, mindegyik fajtát ugyanakkora valószínűséggel. Dórinak már csak egy hiányzik. Vesz 3 csokit. Mekkora eséllyel lesz teljes a készlete?',
        4, 2, '2021. október · emelt, II. rész, 8. b)', 4, 'Egy csokoládé mellé ajándékba adnak egy fémkockát; összesen 8-féle kocka van. Dórinak 7 különböző színezésű kockája van, így már csak egy hiányzik a teljes készlethez.\nb) Mennyi annak a valószínűsége, hogy ha 3 darab csokoládét vesz, akkor meglesz a teljes készlete? (Feltételezhetjük, hogy mindegyik kockafajta ugyanakkora valószínűséggel fordul elő a csomagokban.)'),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: hét nyolcad a köbön', steps: [
      S('Akkor lesz teljes a készlet, ha a három csokiból legalább az egyikben a hiányzó kocka van.', MODELL('„legalább egy”   ⟶   1 − P(egyik sem)')),
      S('Egy csokinál egy nyolcad az esély a hiányzóra, hét nyolcad arra, hogy nem az.', sor('blue', '1', `a hiányzó: ${P(1, 8)},      nem az: ${P(7, 8)}`)),
      S('Háromszor egymás után nem az: hét nyolcad a köbön, körülbelül 0,670.', sor('red', '2', `egyik sem:   (${P(7, 8)})<sup>3</sup> ≈ 0,670`)),
      S('Tehát körülbelül 0,330 eséllyel lesz teljes a készlet.', valasz(`1 − (${P(7, 8)})<sup>3</sup> ≈ <b>0,330</b>`)),
      S('Tipikus hiba: háromszor egy nyolcad, vagyis 0,375. Ebben kétszer számolod azt, amikor két csokiban is ott van a hiányzó.', pontok('1/8: 1 + ellentett: 1 + (7/8)<sup>3</sup>: 1 + eredmény: 1'), jegyzet('3 · 1/8 = 0,375? Nem zárják ki egymást!')),
    ] },
    // 10
    { kicker: '5. feladat', title: 'Különleges dobókocka', steps: [
      KARTYA('Az ötödik 2020 októberéből, 5 pontért. Egy dobókocka három lapján 3-as, két lapján 2-es, egy lapján 1-es van. Két ilyen kockával dobunk. Mekkora eséllyel lesz az összeg 4?',
        5, 2, '2020. október · emelt, II. rész, 8. b)', 5, 'Egy szerepjátékhoz használt dobókocka három lapján 3-as, két lapján 2-es, egy lapján 1-es szám van. A feldobott kocka mindegyik lapjára egyforma valószínűséggel esik.\nb) Két ilyen dobókockával egyszerre dobva mennyi a valószínűsége annak, hogy a dobott számok összege 4 lesz?'),
    ] },
    // 11
    { kicker: '5. feladat', title: '5. megoldás: a lapok táblázata', steps: [
      S('A három szám nem egyenlő esélyű, a hat lap viszont igen. Ezért a táblázat fejlécébe a lapokat írjuk: 1, 2, 2, 3, 3, 3.', TR('t', K8, 'a két kocka lapjainak összege', 520), OSSZ('6 · 6 = 36')),
      S('Színezd ki a négyeseket! Egyes és hármas: 3 mező, hármas és egyes: megint 3, kettes és kettes: 4.', SZIN('t', [[NEGYES, 'zold']]), KEDV('3 + 3 + 4 = 10')),
      S('Tíz harminchatod, vagyis öt tizennyolcad, körülbelül 0,278.', valasz(`${P(10, 36)} = ${P(5, 18)} ≈ <b>0,278</b>`)),
      S('Utakkal is megy: kétszer egy hatodszor három hatod, meg két hatodszor két hatod.', telj(ELL(`2 · ${P(1, 6)} · ${P(3, 6)} + ${P(2, 6)} · ${P(2, 6)} = ${P(10, 36)}`))),
      S('Tipikus hiba: a 9 számpárból 3 jó, tehát egy harmad. Az egyes, a kettes és a hármas nem egyenlő esélyű!', telj(jegyzet('3 : 9 rossz: az 1, 2, 3 nem egyenlő esélyű!'))),
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: három ajtó', steps: [
      S('És itt a videó eleji kérdés! Maradsz, vagy cserélsz? Játsszuk le gondolatban 300-szor!', SZ('m', AJTO, '300 játék: 100-szor elsőre eltaláltad, 200-szor nem')),
      S('Három ajtóból elsőre egy harmad eséllyel találod el. Ez 100 játék, a másik 200-ban nem találtad el.', M('m', 'n0', 'n1')),
      S('Ha eltaláltad, a cserével veszítesz. Ez 100 játék.', M('m', 'n0_0')),
      S('Ha nem találtad el, a játékvezető kénytelen a másik üres ajtót kinyitni. A csukva maradt ajtó mögött ott a nyeremény, a cserével nyersz: 200 játék.', M('m', 'n1_0')),
      S('Cserével tehát kétharmad az esélyed, maradással csak egy harmad. Cserélj! Azért nem fele-fele, mert a játékvezető tudja, hol a nyeremény.', telj(valasz(`csere: ${P(200, 300)} = <b>${P(2, 3)}</b>      maradás: ${P(1, 3)}   🚪`))),
    ] },
    // 13
    { kicker: '6. feladat', title: 'Kék és zöld sorsjegyek', steps: [
      KARTYA('A hatodik 2022 októberéből, 8 pontért. A sorsjegyek 40 százaléka kék, 60 százaléka zöld. A táblázat mutatja, melyik mekkora arányban nyer. Az A esemény: tárgynyereményt nyer, a B: a sorsjegy kék. Igazold, hogy P A egyenlő 0,38! Számítsd ki P B-t, feltéve A! Függetlenek-e?',
        6, 3, '2022. október · emelt, II. rész, 9. b)', 8, 'A sorsjegyek 40%-a kék, 60%-a zöld. Véletlenszerűen kiválasztunk egy sorsjegyet. A: ez a sorsjegy tárgynyereményt nyer; B: ez a sorsjegy kék.\nb) Igazolja, hogy P(A) = 0,38. Számítsa ki a P(B | A) feltételes valószínűséget! Függetlenek-e az A és B események?', SZ('t', SORS_T, 'a nyeremények aránya a kék és a zöld sorsjegyeknél')),
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: a 0,38 és a feltétel', steps: [
      S('Rajzolj fát! Először a szín, utána a tárgynyeremény. A 35 és a 40 százalék feltételes valószínűség.', TR('f', SORS, 'kék 0,4, zöld 0,6; tárgynyeremény 0,35 és 0,4', 580), MODELL('két út a tárgynyereményhez')),
      S('Kék és nyer: 0,4-szer 0,35, az 0,14. Zöld és nyer: 0,6-szor 0,4, az 0,24.', M('f', 'l0_0', 'l1_0'), sor('blue', '1', '0,4 · 0,35 = 0,14      0,6 · 0,4 = 0,24')),
      S('A két út kizárja egymást, az összegük 0,38. Ezt kellett igazolni.', sor('green', '2', 'P(A) = 0,14 + 0,24 = 0,38')),
      S('A feltételes valószínűség: a kék út osztva az összessel. 0,14 osztva 0,38-dal, az 7 tizenkilenced, körülbelül 0,368.', telj(valasz(`P(B | A) = ${P('0,14', '0,38')} = ${P(7, 19)} ≈ <b>0,368</b>`))),
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: függetlenek?', steps: [
      S('Függetlenség: hasonlítsd össze a metszetet és a szorzatot! A metszet 0,14.', sor('blue', '1', 'P(A ∩ B) = 0,14')),
      S('A szorzat: 0,38-szor 0,4, az 0,152.', sor('purple', '2', 'P(A) · P(B) = 0,38 · 0,4 = 0,152')),
      S('Nem egyenlő, tehát A és B nem független.', valasz('0,152 ≠ 0,14   ⟶   <b>nem függetlenek</b>')),
      S('Másképp: a kék esélye 0,4, de ha tudjuk, hogy nyert, akkor már csak 0,368. Ez is elfogadható indoklás.', ELL('P(B | A) ≈ 0,368 ≠ 0,4 = P(B)')),
      S('A P A igazolása 5 pont, a feltételes valószínűség 1, a függetlenség 2. Tipikus hiba: a közeli értékek miatt azt írják, hogy nagyjából független. Olyan nincs!', pontok('P(A) = 0,38: 5 + P(B | A): 1 + függetlenség: 2'), jegyzet('„Majdnem egyenlő” = nem független!')),
    ] },
    // 16
    { kicker: '7. feladat', title: 'Korcsolya vagy fürdő?', steps: [
      KARTYA('A hetedik a legfrissebb, 2026 októberéből. Egy téli délelőtt a korcsolyázók és a fürdőzők aránya 11 a 9-hez. A korcsolyázók 65, a fürdőzők 40 százaléka vett diákjegyet. Mekkora a valószínűsége, hogy a kiválasztott látogató a fürdőben járt, feltéve, hogy nem diákjegyet vett?',
        7, 3, '2026. október · emelt, II. rész, 5. c)', 4, 'Egy téli délelőtt a korcsolyázók és a fürdőzők aránya 11 : 9 volt. A korcsolyapályára látogatóknak a 65%-a, a fürdőbe látogatóknak pedig a 40%-a vásárolt diákjegyet (olyan látogató nem volt, aki mindkét helyre vásárolt jegyet). A két hely összes délelőtti látogatója közül véletlenszerűen kiválasztunk egy személyt.\nc) Határozza meg annak a valószínűségét, hogy a kiválasztott személy a fürdőbe látogatott, feltéve, hogy nem diákjegyet vett!'),
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: Bayes a jégen', steps: [
      S('A 11 a 9-hez arány összesen 20 rész: 0,55 a korcsolya, 0,45 a fürdő.', TR('f', KORI, 'fürdő 0,45, korcsolya 0,55; nem diákjegy 0,6 és 0,35', 730), sor('blue', '1', `${P(11, 20)} = 0,55      ${P(9, 20)} = 0,45`)),
      S('A feltétel: nem diákjegy. A fürdőben ez 60, a korcsolyapályán 35 százalék.', M('f', 'l0_1', 'l1_1'), sor('purple', '2', '0,45 · 0,6 = 0,27      0,55 · 0,35 = 0,1925')),
      S('A nevező a két út összege: 0,4625.', sor('green', '3', 'P(nem diákjegy) = 0,27 + 0,1925 = 0,4625')),
      S('A hányados körülbelül 0,584.', telj(valasz(`${P('0,27', '0,4625')} ≈ <b>0,584</b>`))),
      S('Tipikus hiba: 0,27-nél megállnak. Az a fürdő és nem diákjegy esélye, a feltétellel még osztani kell!', telj(pontok('képlet: 1 + számláló: 1 + nevező: 1 + eredmény: 1')), telj(jegyzet('„Feltéve, hogy…”: a végén osztani kell!'))),
    ] },
    // 18
    { kicker: '8. feladat', title: 'Átjárók a játékban', steps: [
      KARTYA('A nyolcadik a legnehezebb, 2023 októberéből. Egy játékban három tartomány van, köztük átjárók. Mindegyik átjáró p valószínűséggel van nyitva, egymástól függetlenül. E nulla: A-ból sehová, E egy: pontosan egy, E kettő: mindkét másik tartományba el lehet jutni. Igazold a megadott képleteket!',
        8, 3, '2023. október · emelt, II. rész, 8. a), c)', '3 + 5', 'Bármely két tartomány között egy átjáró van; mindegyik a többitől függetlenül p valószínűséggel van nyitva (0 < p < 1). E<sub>0</sub>: A-ból nem lehet másik tartományba eljutni; E<sub>1</sub>: pontosan egy másikba; E<sub>2</sub>: mindkét másikba el lehet jutni (nem feltétlenül közvetlenül).\na) Mutassa meg, hogy P(E<sub>0</sub>) = 1 − 2p + p<sup>2</sup>.\nc) Igazolja, hogy P(E<sub>1</sub>) = 2p − 4p<sup>2</sup> + 2p<sup>3</sup> és P(E<sub>2</sub>) = 3p<sup>2</sup> − 2p<sup>3</sup>.', TR('j', tartomany(), 'három tartomány, köztük egy-egy átjáró', 380)),
    ] },
    // 19
    { kicker: '8. feladat', title: '8. megoldás: E₀ és E₁', steps: [
      S('a) A-ból akkor nem jutsz sehová, ha mindkét átjárója csukva van. A harmadik átjáró, a B és C közötti, itt nem számít. Ez egy mínusz p a négyzeten, kibontva egy mínusz 2p plusz p négyzet.', TR('j', E1, 'E1 két esete: az egyik átjáró nyitva, a másik kettő csukva', 790), sor('blue', 'a', 'P(E<sub>0</sub>) = (1 − p)<sup>2</sup> = 1 − 2p + p<sup>2</sup>')),
      S('c) Pontosan egy helyre jutsz: az egyik átjáród nyitva, a másik csukva. De a B és C közöttinek is csukva kell lennie, különben kerülővel a másikba is eljutnál!', sor('red', '!', 'B és C között is csukva!')),
      S('Az ábrán a zöld átjáró nyitva, a pirosak csukva. Két ilyen eset van: kétszer p, szorozva egy mínusz p négyzetével.', telj(lev('P(E<sub>1</sub>)', '2 · p · (1 − p)<sup>2</sup>', 'négyzetre emelés'))),
      S('A négyzetet kibontjuk, aztán minden tagot szorzunk 2p-vel: 2p mínusz 4 p négyzet plusz 2 p köb. Megvan.', telj(lev('', '2p · (1 − 2p + p<sup>2</sup>)', 'zárójelbontás')), telj(lev('', '<b>2p − 4p<sup>2</sup> + 2p<sup>3</sup></b>'))),
      S('Tipikus hiba: a harmadik átjáróról megfeledkeznek. A zárójeles megjegyzés, hogy nem feltétlenül közvetlenül, pont erre figyelmeztet.', telj(jegyzet('„nem feltétlenül közvetlenül” ⟶ a kerülőút is számít!'))),
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: E₂ kétféleképpen', steps: [
      S('Mindkét helyre akkor jutsz el, ha a három átjáróból legalább kettő nyitva van. Bármelyik kettő elég!', OTLET('E<sub>2</sub>: a 3 átjáróból legalább 2 nyitva')),
      S('Mindhárom nyitva: p a köbön. Pontosan kettő: háromszor p négyzet, szorozva egy mínusz p-vel, mert 3-féle lehet a csukott.', lev('P(E<sub>2</sub>)', 'p<sup>3</sup> + 3p<sup>2</sup> · (1 − p)', 'zárójelbontás')),
      S('Kibontva p köb plusz 3 p négyzet mínusz 3 p köb. Összevonjuk: 3 p négyzet mínusz 2 p köb.', lev('', 'p<sup>3</sup> + 3p<sup>2</sup> − 3p<sup>3</sup>', 'összevonás'), lev('', '<b>3p<sup>2</sup> − 2p<sup>3</sup></b>')),
      S('Van rövidebb út is: a három esemény teljes eseményrendszer, tehát az esélyeik összege 1. Ez ellenőrzésnek is remek.', ELL('(1 − 2p + p<sup>2</sup>) + (2p − 4p<sup>2</sup> + 2p<sup>3</sup>) + (3p<sup>2</sup> − 2p<sup>3</sup>) = 1')),
      S('Az a) rész 3, a c) rész 5 pont. A feladat b) és d) részét másik videókban oldjuk meg: egyenlőtlenség és szélsőérték.', pontok('a): 3 + E<sub>1</sub>: 3 + E<sub>2</sub>: 2'), jegyzet('b): 6.4 emelt videó;   d): 10.3 emelt videó')),
    ] },
    // 21
    { kicker: 'Gyakorlás', title: 'Házi kihívás 🏠', steps: [
      S('A házi kihívás! Három íjász egyszerre lő, egymástól függetlenül 0,9, 0,8 és 0,5 eséllyel találnak. Mekkora eséllyel lesz legalább egy találat? Mekkora eséllyel pontosan egy? És ha pontosan egy találat van, mekkora eséllyel az első íjászé?',
        telj({ t: 'feladat', n: 0, szint: 3, html: 'Három íjász egyszerre lő egy céltáblára; egymástól függetlenül 0,9, 0,8 és 0,5 valószínűséggel találnak. Mekkora a valószínűsége, hogy\na)  legalább egy találat lesz;\nb)  pontosan egy találat lesz;\nc)  az első íjász talált, feltéve, hogy pontosan egy találat van?' })),
      S('Segítség: a b) résznél három út van. Az eredményt itt látod, de előbb próbáld meg egyedül!', telj(jegyzet('Eredmény: a) 0,99;   b) 0,14;   c) 9/14 ≈ 0,643'))),
      S('További gyakorlásra ajánlom a 2020. májusi emelt feladatsor nyolcadik feladatának c) részét: két vendég együttes fogyasztása, 6 pont.', telj(sor('blue', '📄', 'További gyakorlásra: 2020. május · emelt, II. rész, 8. c) – 6 pont'))),
    ] },
    // 22
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! A legalább egy álruhában is jön: lesz köztük, teljes lesz a készlet.', sor('blue', '1', '„lesz köztük”, „meglesz”   ⟶   1 − P(egyik sem)')),
      S('Ismeretlen p-nél írd le szavakkal, mit jelöl, és zárd ki a hamis gyököt!', sor('purple', '2', 'ismeretlen p: mit jelöl?   0 ≤ p ≤ 1')),
      S('Feltételnél: a kérdezett út osztva az összes jó úttal.', sor('green', '3', 'feltétel: a kérdezett út   :   az összes jó út')),
      S('Függetlenség: a metszet és a szorzat összehasonlítása, pontosan.', sor('amber', '4', 'független?   P(A ∩ B) és P(A) · P(B)')),
      S('Ügyes voltál! A következő témában a binomiális eloszlás jön. Szia!', eredmeny('Rajzolj fát, és kövesd az utakat! 💪')),
    ] },
  ],
};
