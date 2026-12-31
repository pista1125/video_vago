// Érettségi · 3. Számok és számelmélet · 3.1 Oszthatóság · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok, a szöveg a feladatlapokról, a pontozás a javítási-értékelési útmutatókból.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

// 2024. május 8. c): az x² + y² = 53 kör és a 8 rácspontja (1 egység = 30 px)
const KOR = (() => {
  const u = 30, c = 280, X = (x) => c + x * u, Y = (y) => c - y * u;
  let b = A.huz(`M20 ${c}H540M${c} 540V20`, '#9aa6c7', 4) + A.tx(528, c + 26, 'x', 30) + A.tx(c + 24, 32, 'y', 30);
  [-7, -2, 2, 7].forEach((t) => { b += `<path d="M${X(t)} ${c - 8}V${c + 8}M${c - 8} ${Y(t)}H${c + 8}" stroke="#9aa6c7" stroke-width="4"/>`; });
  b += A.tx(X(2), c + 30, '2', 26) + A.tx(c - 26, Y(2), '2', 26);
  b += A.resz('kor', `<circle cx="${c}" cy="${c}" r="${(Math.sqrt(53) * u).toFixed(1)}" fill="none" stroke="${A.TON.blue}" stroke-width="5"/>`);
  const P = [[2, 7], [-2, 7], [2, -7], [-2, -7], [7, 2], [-7, 2], [7, -2], [-7, -2]];
  P.forEach(([x, y], i) => { b += A.resz('p' + (i + 1), `<circle cx="${X(x)}" cy="${Y(y)}" r="11" fill="${A.TON.red}"/>`, true); });
  return A.svg(560, 560, b, 460);
})();

// 2026. október 6. b): a 392 prímtényezős felbontása
const L392 = [[392, 2], [196, 2], [98, 2], [49, 7], [7, 7], [1]];

module.exports = {
  id: 'erettsegi_3_1_emelt_oszthatosag_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 3. Számok és számelmélet',
  lesson: 'Oszthatóság – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Hét emelt szintű érettségi feladatot oldunk meg együtt, mindegyik oszthatóság. Ez összesen 36 pont!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Egy kis bemelegítő: egy falmászó versenyen minden út 0, 10 vagy 12 pontot ér. Kijöhet valakinek összesen 38 pont? Gondold végig, a videóban megoldjuk!',
      show: [{ t: 'iras', text: '0, 10 vagy 12 pont', at: 0.2 }, { t: 'iras', text: 'összesen 38?', at: 0.55 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: { t: 'emoji', e: '⏸️', at: 0.45 } },
    { say: 'Lesz egyenlet egész számokra, lehetetlen maradék, rácspont egy körön, szita, és mértani közép.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Egyenlet egész számokra', szo: 'egyenlet' }, { html: 'Maradékok', szo: 'maradék' },
        { html: 'Rácspontok a körön', szo: 'rácspont' }, { html: 'Szita', szo: 'szita' }, { html: 'Mértani közép', szo: 'mértani' }] } },
    { say: 'Papírt, ceruzát elő! Kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 3.1', title: 'Oszthatóság – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Egyenlet pozitív egészekre', steps: [
      { say: 'Az első feladat 2023 októberéből való, 4 pontért. Oldd meg az x per 8 egyenlő 1,5 per y egyenletet, ha x és y pozitív egész számok!',
        show: feladat(1, 1, '2023. október · 1. a)', 4, `Oldja meg az egyenletet, ha x és y <b>pozitív egész</b> számok!<br>${tort('x', '8')} = ${tort('1,5', 'y')}`) },
      SZUNET('Először szabadulj meg a törtektől! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: osztópárok', steps: [
      { say: 'Szorozzuk meg mindkét oldalt 8-cal és y-nal, vagyis szorozzunk keresztbe! x-szer y egyenlő 8-szor 1,5.', show: [lev(tort('x', '8'), tort('1,5', 'y'), '· 8,   · y'), lev('x · y', '8 · 1,5')] },
      { say: '8-szor 1,5 az 12. Tehát x-szer y egyenlő 12.', show: lev('x · y', '12') },
      { say: 'Két pozitív egész szorzata 12. Ezek a 12 osztópárjai: 1-szer 12, 2-szer 6, 3-szor 4.', show: sor('purple', '•', '12 = 1 · 12 = 2 · 6 = 3 · 4') },
      { say: 'De x és y nem cserélhető fel, ezért mindegyik pár kétféle sorrendben is megoldás. Ez 6 számpár.', show: valasz('(1; 12), (12; 1), (2; 6), (6; 2), (3; 4), (4; 3)   ⟶   <b>6 megoldás</b>') },
      { say: 'Az xy egyenlő 12 felírása 1 pont, a hat számpár 3 pont. 4 vagy 5 jó párért 2 pont jár, 3-ért 1. És vigyázz: egy hibás párért 1 pontot levonnak!', show: pontok('xy = 12 ⟶ 1,   a hat pár ⟶ 3   (4–5 jó pár: 2,  3 jó pár: 1;  hibás párért −1)') },
      { say: 'Tipikus hiba: csak a három párt írod fel, a fordítottjukat nem. Pedig az (1; 12) és a (12; 1) két különböző megoldás.', show: jegyzet('Az (1; 12) és a (12; 1) <b>két különböző</b> megoldás!') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'András pingponglabdái', steps: [
      { say: 'A második feladat 2020 októberéből való, 3 pontért. András azt állítja, hogy a labdái száma 6-tal osztva 2, 15-tel osztva 1 maradékot ad. Mutasd meg, hogy ez hamis!',
        show: feladat(2, 1, '2020. október · 4. b)', 3, 'András azt állítja, hogy az összes pingponglabdájának száma <b>6-tal osztva 2</b> maradékot, <b>15-tel osztva</b> pedig <b>1</b> maradékot ad.<br>Mutassa meg, hogy András állítása hamis!') },
      SZUNET('Mi a közös a 6-ban és a 15-ben? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: nézd 3-mal osztva!', steps: [
      { say: 'Ha 6-tal osztva 2 a maradék, a szám 6k plusz 2 alakú. Ha 15-tel osztva 1, akkor 15m plusz 1 alakú.', show: sor('blue', '1', 'n = 6k + 2        és        n = 15m + 1') },
      { say: 'A 6 és a 15 közös osztója a 3. Nézzük meg, mennyi a szám maradéka 3-mal osztva!', show: sor('purple', '2', '3 | 6  és  3 | 15   ⟶   nézzük a <b>3-as maradékot</b>!') },
      { say: 'Az első alakból: a 6k osztható 3-mal, ezért a maradék 2. A második alakból: a 15m is osztható 3-mal, ott a maradék 1.', show: sor('green', '3', '6k + 2   ⟶   maradék <b>2</b>;          15m + 1   ⟶   maradék <b>1</b>') },
      { say: 'Egy számnak nem lehet két különböző maradéka. András állítása tehát hamis.', show: valasz('a maradék nem lehet egyszerre 2 és 1   ⟶   <b>az állítás hamis</b>') },
      { say: 'A két maradék felírása 2 pont, annak kimondása, hogy ez lehetetlen, 1 pont.', show: pontok('a két 3-as maradék 2  +  „ez lehetetlen” 1') },
      { say: 'Tipikus hiba: kipróbálsz néhány számot, és azt írod, hogy nem jött ki. A próbálgatás nem bizonyítás, erre nem jár pont.', show: jegyzet('Pár szám kipróbálása <b>nem bizonyítás</b>!') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'A falmászó verseny', steps: [
      { say: 'A harmadik feladat 2026 októberéből való, 4 pontért. Ez a videó eleji kérdés! Lehet-e az összpontszám 38, illetve 68?',
        show: feladat(3, 2, '2026. október · 2. a)', 4, 'Egy falmászó versenyen 20 kiépített utat lehet megmászni. Minden út sikeres teljesítése 10 pontot ér, részpontszámok nincsenek. Ezen felül utanként további 2 pontot ér, ha a versenyző az adott utat a legelső próbálkozásra sikeresen teljesíti. (Minden egyes út esetén tehát 0, 10 vagy 12 pont szerezhető.) A verseny végén az egyes utakon szerzett pontszámokat versenyzőnként összeadják.<br>Döntse el, hogy ezen a versenyen a <b>38</b>, illetve a <b>68</b> előfordulhat-e, mint összpontszám! Válaszait indokolja!') },
      SZUNET('Hány utat teljesíthetett? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: hány utat teljesített?', steps: [
      { say: 'Kezdjük a 38-cal! Hány utat teljesíthetett? Három úttal legfeljebb 3-szor 12, vagyis 36 pont jön össze.', show: sor('blue', '1', '3 út:   legfeljebb 3 · 12 = <b>36</b> pont') },
      { say: 'Négy úttal viszont legalább 4-szer 10, vagyis 40. A 38 éppen a kettő közé esik.', show: sor('blue', '2', '4 út:   legalább 4 · 10 = <b>40</b> pont') },
      { say: 'Tehát a 38 nem fordulhat elő.', show: valasz('36 &lt; 38 &lt; 40   ⟶   a 38 <b>nem</b> fordulhat elő') },
      { say: 'És a 68? Olyan felbontás kell, ahol 10-esek és 12-esek összege 68. 2-szer 10 meg 4-szer 12 éppen 68! Hat utat teljesített, ebből négyet elsőre.', show: valasz('68 = 2 · 10 + 4 · 12   ⟶   a 68 <b>előfordulhat</b>') },
      { say: 'A négy pont: a 38-ra a válasz és az indoklás 1-1 pont, a 68-ra szintén.', show: pontok('38 nem 1  +  indoklás (36 és 40) 1  +  68 igen 1  +  példa 1') },
      { say: 'Tipikus hiba: csak annyit írsz, hogy próbálgattad, és a 38 nem jött ki. Az indoklás kell: három út kevés, négy már sok.', show: jegyzet('Indokolj: <b>3 út kevés, 4 út sok</b>!') },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Rácspontok a körön', steps: [
      { say: 'A negyedik feladat 2024 májusából való, 5 pontért. Hány olyan pont van az x négyzet plusz y négyzet egyenlő 53 körön, amelynek mindkét koordinátája egész?',
        show: feladat(4, 2, '2024. május · 8. c)', 5, 'A k<sub>2</sub> kör egyenlete a derékszögű koordináta-rendszerben <b>x<sup>2</sup> + y<sup>2</sup> = 53</b>.<br>Hány olyan pont található a k<sub>2</sub> körvonalon, amelynek <b>mindkét koordinátája egész</b> szám?') },
      SZUNET('Bontsd fel az 53-at két négyzetszám összegére! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: két négyzetszám összege', steps: [
      { say: 'Ha x és y egész, akkor x négyzet és y négyzet is négyzetszám, és az összegük 53. Vonjuk ki az 53-ból sorban a négyzetszámokat: 0, 1, 4, 9, 16, 25. Csak egyszer kapunk négyzetszámot: 53 mínusz 4 az 49.',
        show: [{ ...A.abra('k', KOR, 'az x² + y² = 53 kör a koordináta-rendszerben'), w: 480, bal: true }, sor('blue', '1', '53 − 0, 1, 4, 9, 16, 25:<br>53,  52,  <b>49</b>,  44,  37,  28')] },
      { say: 'Tehát a két négyzet a 4 és a 49. Az egyik koordináta plusz-mínusz 2, a másik plusz-mínusz 7.', show: sor('purple', '2', '{x<sup>2</sup>; y<sup>2</sup>} = {4; 49}   ⟶   ±2 és ±7') },
      { say: 'Ha x plusz-mínusz 2, akkor y plusz-mínusz 7. Ez négy pont.', show: [cs('k', { mutat: ['p1+p2+p3+p4'], leir: 'a (±2; ±7) pontok' }), sor('green', '3', '(±2; ±7):   4 pont')] },
      { say: 'Ha x plusz-mínusz 7, akkor y plusz-mínusz 2. Ez is négy pont.', show: [cs('k', { mutat: ['p5+p6+p7+p8'], leir: 'a (±7; ±2) pontok' }), sor('green', '4', '(±7; ±2):   4 pont')] },
      { say: 'Összesen 8 rácspont van a körön.', show: valasz('<b>8</b> rácspont') },
    ] },
    // 10
    { kicker: '4. feladat', title: 'Mire jár az 5 pont?', steps: [
      { say: 'Az útmutató szerint az 53 felbontása, vagyis hogy csak a 4 és a 49 jó, 2 pont. Az x négy értéke 1 pont, hogy mindegyikhez két y tartozik, 1 pont, a válasz 1 pont.', show: pontok('csak 4 + 49 ⟶ 2,   x ∈ {±2; ±7} ⟶ 1,   mindegyikhez két y ⟶ 1,   8 pont ⟶ 1') },
      { say: 'Figyelj: ha csak felsorolod a 8 pontot, indoklás nélkül, akkor 3 pontot kapsz. A maradék 2 pont azért jár, hogy megmutatod: több nincs.', show: sor('amber', '!', 'csak felsorolás ⟶ 3 pont;   „<b>több nincs</b>” indoklása ⟶ +2 pont') },
      { say: 'Tipikus hiba: csak a pozitív koordinátájú pontokat írod fel, a (2; 7)-et és a (7; 2)-t. A negatív előjeleket ne felejtsd el!', show: jegyzet('Ne felejtsd el a <b>negatív</b> koordinátákat: 2 helyett 8 pont!') },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Sem 2-vel, sem 3-mal, sem 5-tel', steps: [
      { say: 'Az ötödik feladat 2026 májusából való, 5 pontért. Ezt az 1.1-es emelt videóban szitával már megoldottuk. Most egy számelméleti utat mutatok, a maradékokkal!',
        show: feladat(5, 2, '2026. május · 3. a)', 5, 'Legyen H a 300-nál nem nagyobb pozitív egész számok halmaza.<br>Hány olyan eleme van a H halmaznak, amely <b>nem osztható sem 2-vel, sem 3-mal, sem 5-tel</b>?') },
      SZUNET('Mi a 2, a 3 és az 5 legkisebb közös többszöröse? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: 30-asával ismétlődik', steps: [
      { say: 'Hogy egy szám osztható-e 2-vel, 3-mal vagy 5-tel, az csak attól függ, mi a maradéka 30-cal osztva. Hiszen a 30 mindhárom számnak többszöröse.', show: sor('blue', '1', '2 | 30,   3 | 30,   5 | 30   ⟶   csak a <b>30-as maradék</b> számít') },
      { say: 'Az első 30 szám közül melyik nem osztható egyikkel sem? Az 1, a 7, a 11, a 13, a 17, a 19, a 23 és a 29. Ez 8 szám.', show: sor('purple', '2', '1–30:   1, 7, 11, 13, 17, 19, 23, 29   ⟶   <b>8</b> db') },
      { say: 'A 300 tízszer 30, tehát 10 ilyen blokk van, és mindegyikben pontosan 8 megfelelő szám.', show: sor('green', '3', '300 = 10 · 30   ⟶   10 blokk, mindegyikben 8') },
      { say: 'Összesen 80.', show: valasz('10 · 8 = <b>80</b>') },
      { say: 'Egy szép ellenőrzés: a számok fele nem osztható 2-vel, ennek kétharmada 3-mal sem, ennek négyötöde 5-tel sem. A 300 szorozva egy ketteddel, kétharmaddal és négyötöddel pontosan 80.', show: sor('amber', '✓', `300 · ${tort(1, 2)} · ${tort(2, 3)} · ${tort(4, 5)} = 80`) },
    ] },
    // 13
    { kicker: '5. feladat', title: 'Mire jár az 5 pont?', steps: [
      { say: 'Az útmutató a szitával pontoz. 1 pont a 150, 100 és 60, 1 pont az 50, 30 és 20, 1 pont a 30-cal oszthatók 10-es száma.', show: pontok('150, 100, 60 ⟶ 1,   50, 30, 20 ⟶ 1,   10 ⟶ 1,   220 ⟶ 1,   80 ⟶ 1') },
      { say: 'A szita eredménye, a 220, 1 pont, és a 300 mínusz 220, vagyis 80, az utolsó pont.', show: sor('purple', '🔁', '150 + 100 + 60 − (50 + 30 + 20) + 10 = 220   ⟶   300 − 220 = <b>80</b>') },
      { say: 'A blokkos megoldás is teljes értékű, ha leírod, miért ismétlődik a minta 30-asával.', show: jegyzet('Más út is jó, ha <b>indokolod</b>: miért ismétlődik 30-asával?') },
      { say: 'Tipikus hiba: levonod a páronkéntieket, de a 30-cal oszthatókat nem adod vissza. Így 210 jön ki, és a válaszod 90. Ez hibás!', show: sor('red', '✗', 'a 10 nélkül:   150 + 100 + 60 − 100 = 210   ⟶   90   <b>hibás</b>') },
    ] },
    // 14
    { kicker: '6. feladat', title: '8-cal vagy 9-cel', steps: [
      { say: 'A hatodik feladat 2021 októberéből való, 7 pontért. Hány olyan háromjegyű szám van, amely a 8 és a 9 közül legalább az egyikkel osztható?',
        show: feladat(6, 2, '2021. október · 3. a)', 7, 'Hány olyan pozitív háromjegyű szám van a tízes számrendszerben, amely a 8 és a 9 számok közül <b>legalább az egyikkel</b> osztható?') },
      SZUNET('Melyik számokat számolod kétszer? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: legkisebb és legnagyobb', steps: [
      { say: 'A 8-cal osztható háromjegyűek közül a legkisebb 104, a legnagyobb 992. Ezek között 992 mínusz 104, osztva 8-cal, plusz 1, vagyis 112 darab van.', show: sor('blue', '1', '8-cal:   104, …, 992   ⟶   (992 − 104) : 8 + 1 = <b>112</b>') },
      { say: 'A 9-cel oszthatók könnyebbek: 900 háromjegyű szám van, ennek a kilencede 100.', show: sor('green', '2', '9-cel:   900 : 9 = <b>100</b>') },
      { say: 'Ami mindkettővel osztható, az 72-vel osztható, mert a 8 és a 9 relatív prímek. 144-től 936-ig ez 12 darab.', show: sor('purple', '3', '8-cal és 9-cel = 72-vel:   144, …, 936   ⟶   <b>12</b>') },
      { say: 'Ezeket kétszer számoltuk, egyszer levonjuk. 112 plusz 100 mínusz 12, az 200.', show: valasz('112 + 100 − 12 = <b>200</b>') },
      { say: 'Pontozás: a 104 és a 992 1 pont, a 112 1 pont, a 100 1 pont. Hogy a közösek 72-vel oszthatók, 1 pont, a 12 1 pont, a végeredmény a levonással 2 pont.', show: pontok('104 és 992 ⟶ 1,   112 ⟶ 1,   100 ⟶ 1,   72-vel ⟶ 1,   12 ⟶ 1,   200 ⟶ 2') },
    ] },
    // 16
    { kicker: '6. feladat', title: 'Tipikus hibák', steps: [
      { say: 'Az első csapda: elosztod a 900-at 8-cal, és 112,5 jön ki. Ezt ne kerekítsd vaktában! Biztosabb, ha a legkisebb és a legnagyobb többszörösből számolsz.', show: sor('red', '1', '900 : 8 = 112,5   ⟶   112 vagy 113?   Inkább: <b>104 … 992</b>') },
      { say: 'Ugyanez másképp: 999-ig 124 darab 8-cal osztható szám van, 99-ig 12. A különbség 112.', show: sor('blue', '🔁', '999-ig: 124,   99-ig: 12   ⟶   124 − 12 = 112') },
      { say: 'A második csapda: a közös rész nem mindig a két szám szorzata, hanem a legkisebb közös többszörösük. Itt 72, mert a 8 és a 9 relatív prímek. De a 6-tal és 8-cal oszthatók a 24 többszörösei, nem a 48-éi!', show: sor('red', '2', 'közös rész = <b>LKKT</b>:   8 és 9 ⟶ 72,   de 6 és 8 ⟶ 24 (nem 48)') },
    ] },
    // 17
    { kicker: '7. feladat', title: 'Mértani közép egész számokkal', steps: [
      { say: 'Az utolsó feladat 2026 októberéből való, két részből, összesen 8 pontért. A c és d pozitív egészek mértani közepe gyök 392. Hány ilyen számpár van, ha c kisebb vagy egyenlő d? És hány olyan 100-nál kisebb pozitív egész van, amelynek a 12-vel vett mértani közepe egész?',
        show: feladat(7, 3, '2026. október · 6. b), c)', 8, '<b>b)</b> A c és d pozitív <b>egész</b> számok mértani közepe √392. Hány ilyen (c; d) számpár létezik, ha c ≤ d?   <i>(3 pont)</i><br><b>c)</b> Hány olyan 100-nál kisebb pozitív <b>egész</b> szám van, amelynek a 12-vel vett mértani közepe egész szám?   <i>(5 pont)</i>') },
      SZUNET('Mit jelent a mértani közép a szorzatra nézve? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 18
    { kicker: '7. feladat', title: '7. b) megoldás: osztópárok', steps: [
      { say: 'Két szám mértani közepe a szorzatuk négyzetgyöke. Ez most gyök 392. Négyzetre emelünk: c-szer d egyenlő 392.',
        show: [{ ...A.abra('l', A.letra(L392, { lathato: true, m: 50 }), 'a 392 prímtényezős felbontása létrával'), w: 330, bal: true }, lev('√(c · d)', '√392', 'négyzetre emelés'), lev('c · d', '392')] },
      { say: 'Prímtényezőkre bontva: 392 egyenlő 2 a harmadikon szorozva 7 a négyzeten. Az osztók száma 4-szer 3, vagyis 12.', show: [cs('l', { szin: [['d0+d1+d2', 'sarga'], ['d3+d4', 'zold']] }), sor('purple', '•', '392 = 2<sup>3</sup> · 7<sup>2</sup>   ⟶   (3 + 1)(2 + 1) = 12 osztó')] },
      { say: 'A 12 osztó 6 párt alkot. A 392 nem négyzetszám, így c nem lehet egyenlő d-vel. Minden párban a kisebbik a c.', show: valasz('12 : 2 = <b>6</b> számpár') },
      { say: 'Íme a hat pár: 1 és 392, 2 és 196, 4 és 98, 7 és 56, 8 és 49, végül 14 és 28.', show: sor('green', '✓', '(1; 392), (2; 196), (4; 98), (7; 56), (8; 49), (14; 28)') },
      { say: 'A felbontás 1 pont, a 12 osztó 1 pont, a 6 pár 1 pont. Ha felsorolod mind a hat párt, az is teljes pontot ér.', show: pontok('felbontás 1  +  12 osztó 1  +  6 pár 1   (a felsorolás is jó)') },
    ] },
    // 19
    { kicker: '7. feladat', title: '7. c) megoldás: páros kitevők', steps: [
      { say: 'Most n és 12 mértani közepe, gyök 12n legyen egész. Ez akkor teljesül, ha 12n négyzetszám, vagyis a felbontásában minden kitevő páros.', show: sor('blue', '1', '√(12 · n) egész   ⟺   12n <b>négyzetszám</b>') },
      { say: 'A 12 egyenlő 2 a négyzeten szorozva 3-mal. A 3 kitevője páratlan, ezért n-nek egy 3-ast kell adnia, és ezen felül csak egy négyzetszámmal szorozhat. Ugyanez volt a tananyagvideóban a 360-nál!', show: sor('purple', '2', '12 = 2<sup>2</sup> · 3   ⟶   n = <b>3 · a<sup>2</sup></b>') },
      { say: '3-szor a négyzet kisebb 100-nál. Osztunk 3-mal: az a négyzet kisebb 33,3-nál.', show: [lev('3a<sup>2</sup>', '100', ': 3', { jel: '&lt;' }), lev('a<sup>2</sup>', '33,3', null, { jel: '&lt;' })] },
      { say: 'Az a értéke tehát 1, 2, 3, 4 vagy 5, mert 6 négyzete már 36.', show: sor('green', '3', 'a = 1, 2, 3, 4, 5      (6<sup>2</sup> = 36 már sok)') },
      { say: 'A számok: 3, 12, 27, 48 és 75. Összesen 5.', show: valasz('3,  12,  27,  48,  75   ⟶   <b>5</b> szám') },
      { say: 'A négyzetszám-feltétel 1 pont, az n egyenlő 3a négyzet alak 2 pont, az a négyzet kisebb 33,3-nál 1 pont, a válasz 1 pont. Csak felsorolásért, indoklás nélkül 3 pont jár.', show: pontok('12n négyzetszám 1  +  n = 3a<sup>2</sup> 2  +  a<sup>2</sup> &lt; 33,3 1  +  5 szám 1') },
      { say: 'Tipikus hiba: a 100 alatti négyzetszámokat számolod meg. De nem az n-nek kell négyzetszámnak lennie, hanem a 12n-nek! 12-szer 4 az 48, ami nem négyzetszám.', show: jegyzet('Nem az n, hanem a <b>12n</b> legyen négyzetszám!   (12 · 4 = 48 ✗)') },
    ] },
    // 20
    { kicker: 'Összekötés', title: 'Mi volt a kulcs?', steps: [
      { say: 'Nézzük végig, mi volt a kulcs! Az egyenletnél szorzattá alakítottunk, és osztópárokat kerestünk.', show: sor('blue', '1', 'egész megoldás   ⟶   <b>szorzat</b>, aztán osztópárok') },
      { say: 'A lehetetlen maradéknál a két osztó közös osztójával néztük a maradékot.', show: sor('purple', '2', 'két maradék   ⟶   nézd a <b>közös osztóval</b> (itt 3)') },
      { say: 'A szitánál a közös rész a legkisebb közös többszörös többszörösei.', show: sor('green', '3', 'szita   ⟶   közös rész = az <b>LKKT</b> többszörösei') },
      { say: 'A négyzetszámnál és a mértani középnél: minden kitevő páros.', show: sor('amber', '4', 'négyzetszám   ⟶   minden kitevő <b>páros</b>') },
      { say: 'És mindig: ha azt kérik, igazold vagy mutasd meg, a próbálgatás nem elég.', show: jegyzet('„Mutassa meg!”  ⟶  próbálgatás helyett <b>érvelés</b>!') },
    ] },
    // 21
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, ez 36 pontnyi emelt szintű feladat volt! A házi kihívás 2021 októberéből való: hány olyan 1000-nél kisebb pozitív egész van, amellyel az 1-szer 2-szer 3-szor 4-szer 5-ször 6-ot megszorozva négyzetszámot kapsz?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: '2021. október · 6. b)', pont: 7, html: 'Hány olyan <b>1000-nél kisebb</b> pozitív egész szám van, amellyel az 1 · 2 · 3 · 4 · 5 · 6 számot megszorozva <b>négyzetszámot</b> kapunk?' } },
      { say: 'Segítségül: bontsd prímtényezőkre a 720-at, és nézd meg, melyik kitevő páratlan. Pont úgy, mint a 360-nál!', show: jegyzet('1 · 2 · 3 · 4 · 5 · 6 = 720 = ?     Melyik kitevő páratlan?') },
      { say: 'Ellenőrzésnek elárulom: 14.', show: sor('green', '✓', 'ellenőrzés:   14') },
      { say: 'Ügyes voltál, szia!', show: eredmeny('Megvan az emelt szintű oszthatóság is! 💪') },
    ] },
  ],
};
