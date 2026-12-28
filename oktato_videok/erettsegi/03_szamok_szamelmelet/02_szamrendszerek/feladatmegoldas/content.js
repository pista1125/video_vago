// Érettségi · 3. Számok és számelmélet · 3.2 Számrendszerek · FELADATMEGOLDÁS (középszint)
// Középszinten 2020 óta nem volt önálló számrendszeres érettségi feladat, ezért ezek saját, érettségi szintű gyakorló feladatok.
// Az 1–3. feladat a tananyagvideó végéről került ide (2026 kettesben, 212₃, 100₇ vagy 1000₃). Párja: ../tananyag.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 14.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const bal = (id, html, leiras, w) => ({ ...A.abra(id, html, leiras), w, bal: true });
const GY = 'Gyakorló feladat';
// egy feladat két dián: az elsőn a kártya és a megállás, a másodikon a megoldás
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];
const KARTYA = (say, n, szint, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, GY, null, html)), telj({ ...SZUNET().show, eltunik: true })] });

module.exports = {
  id: 'erettsegi_3_2_szamrendszerek_feladatmegoldas',
  course: 'Érettségi · 3. Számok és számelmélet',
  lesson: 'Számrendszerek – gyakorló feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megnézted a számrendszereket. Most nyolc feladaton gyakoroljuk az átváltást oda és vissza.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Középszinten 2020 óta nem volt önálló számrendszeres érettségi feladat, de a követelményben benne van. Ezért ezek gyakorló feladatok, olyanok, amilyeneket az érettségin kérhetnek.',
      show: [{ t: 'emoji', e: '📋', at: 0.1 }, { t: 'iras', text: 'gyakorló feladatok', at: 0.5 }] },
    { say: 'Itt egy fejtörő! Lehet-e egy rövidebb szám nagyobb egy hosszabbnál? Melyik nagyobb: az 1, 0, 0 a hetes számrendszerben, vagy az 1, 0, 0, 0 a hármasban?',
      show: [{ t: 'iras', text: '100₇  vagy  1000₃ ?', at: 0.4 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Lesz átváltás tízesbe és tízesből, helyiérték, a legkisebb és a legnagyobb négyjegyű szám, összeadás kettesben, és egy kakukktojás.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Átváltás oda és vissza', szo: 'tízesbe' }, { html: 'Helyiérték', szo: 'helyiérték' },
        { html: 'Legkisebb, legnagyobb', szo: 'legkisebb' }, { html: 'Műveletek, kakukktojás', szo: 'összeadás' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 3. Számok és számelmélet · 3.2', title: 'Számrendszerek – gyakorló feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Hármasból tízesbe', steps: [
      KARTYA('Kezdjük egy könnyűvel! Mennyi a 2, 1, 2 hármas számrendszerben, tízes számrendszerben felírva?', 1, 1, 'Írja fel tízes számrendszerben a <b>212<sub>3</sub></b> számot!'),
      { say: 'A hármas számrendszerben a helyiértékek jobbról: 1, 3, 9.',
        show: bal('h', A.helyiertek('212', 3, { ertek: true, szorzat: true, osszeg: '18 + 3 + 2 = 23', latszik: ['h', 'e', 'j'], s: 200 }), 'helyiérték-táblázat: 212 hármasban, 9, 3, 1', 560) },
      { say: 'Kétszer 9, egyszer 3, és kétszer 1. Az 18 meg 3 meg 2, vagyis 23.',
        show: [cs('h', { mutat: ['p0', 'p1', 'p2', 'ossz'] }), valasz('212<sub>3</sub> = 2 · 9 + 1 · 3 + 2 = <b>23</b>')] },
      { say: 'A tipikus hiba: balról kezdeni a helyiértékeket, és az első 2-t egyesnek venni. A jobb szélső jegy az egyes!',
        show: jegyzet('A jobb szélső jegy az egyes: 3<sup>0</sup> = 1.') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'A videó eleji fejtörő: 100₇ vagy 1000₃?', steps: [
      KARTYA('És itt a videó eleji kérdés! Melyik nagyobb: az 1, 0, 0 hetes számrendszerben, vagy az 1, 0, 0, 0 hármas számrendszerben?', 2, 1, 'Melyik szám nagyobb: <b>100<sub>7</sub></b> vagy <b>1000<sub>3</sub></b>?'),
      { say: 'Ne ránézésre dönts! Váltsd át mindkettőt tízesbe. Az 1, 0, 0 hetesben 7 a négyzeten, vagyis 49.',
        show: sor('blue', '1', '100<sub>7</sub> = 7<sup>2</sup> = <b>49</b>') },
      { say: 'Az 1, 0, 0, 0 hármasban 3 a köbön, vagyis 27.',
        show: sor('green', '2', '1000<sub>3</sub> = 3<sup>3</sup> = <b>27</b>') },
      { say: 'Tehát a rövidebb szám a nagyobb! Ez csak úgy lehet, hogy a két alap különböző.',
        show: valasz('100<sub>7</sub> = 49  &gt;  27 = 1000<sub>3</sub>   –   a rövidebb a nagyobb!') },
      { say: 'A szabály: különböző alapú számokat mindig tízesben hasonlíts össze.',
        show: jegyzet('Különböző alap? Előbb mindkettőt tízesbe!') },
    ] },
    // 4–5
    ...ket({ kicker: '3. feladat', title: 'A 2026 kettes számrendszerben', steps: [
      KARTYA('Írd fel a 2026-ot kettes számrendszerben!', 3, 1, 'Írja fel a <b>2026</b>-ot kettes számrendszerben!'),
      { say: 'Most a hatványok levonását mutatom meg. Felírom a 2 hatványait 1024-ig, mert a 2048 már nagyobb, mint 2026.',
        show: A.abra('g', A.helyiertek('11111101010', 2, { ertek: true, latszik: ['h', 'e'], s: 140, m: 46, osszeg: '1024 + 512 + 256 + 128 + 64 + 32 + 8 + 2 = 2026' }), '2026 kettes számrendszerben: helyiérték-táblázat 1024-től 1-ig') },
      { say: 'A 2026-ba belefér az 1024, marad 1002. Abba az 512, marad 490. Aztán 256, 128, 64 és 32: marad 10.',
        show: [cs('g', { mutat: ['j0', 'j1', 'j2', 'j3', 'j4', 'j5'], szin: [['j0+j1+j2+j3+j4+j5', 'sarga']] }), sor('blue', '1', '2026 − 1024 − 512 − 256 − 128 − 64 − 32 = 10')] },
      { say: 'A 16 nem fér bele a 10-be, oda 0 kerül. A 8 belefér, marad 2. A 4 nem, a 2 igen, az 1 megint nem.',
        show: [cs('g', { mutat: ['j6', 'j7', 'j8', 'j9', 'j10'], szin: [['j7+j9', 'sarga']] }), sor('blue', '2', '10 = 8 + 2')] },
      { say: 'Ahol egy hatvány belefért, ott 1-es áll. A 2026 kettesben tizenegy jegyű.',
        show: [cs('g', { mutat: ['ossz'] }), valasz('2026 = <b>11111101010<sub>2</sub></b>')] },
      { say: 'Ha a maradékos osztással csináltad, az is tökéletes: ugyanez jön ki, csak több sorban. A maradékokat alulról felfelé olvasd!',
        show: jegyzet('Maradékos osztással is ugyanez jön ki – a maradékok alulról felfelé!') },
    ] }),
    // 6
    { kicker: '4. feladat', title: 'Mennyit ér a 3-as?', steps: [
      KARTYA('Mennyit ér a 3-as jegy a 2, 3, 0, 1 négyes számrendszerbeli számban? És mennyi maga a szám tízesben?', 4, 1, 'a) Mennyi a <b>3</b>-as számjegy valódi értéke a <b>2301<sub>4</sub></b> számban?\nb) Írja fel a 2301<sub>4</sub> számot tízes számrendszerben!'),
      { say: 'A négyes számrendszerben a helyiértékek: 1, 4, 16, 64.',
        show: bal('n', A.helyiertek('2301', 4, { ertek: true, szorzat: true, osszeg: '128 + 48 + 0 + 1 = 177', latszik: ['h', 'e', 'j'], s: 170 }), 'helyiérték-táblázat: 2301 négyesben, 64, 16, 4, 1', 640) },
      { say: 'A 3-as a 16-osok helyén áll. Az alaki értéke 3, a helyiértéke 16, a valódi értéke ezek szorzata: 48.',
        show: [cs('n', { mutat: ['p1'], szin: [['j1', 'sarga']] }), valasz('a)   3 · 16 = <b>48</b>')] },
      { say: 'Az egész szám: kétszer 64, az 128, meg 48, meg 0, meg 1. Ez 177.',
        show: [cs('n', { mutat: ['p0', 'p2', 'p3', 'ossz'] }), valasz('b)   2301<sub>4</sub> = 128 + 48 + 0 + 1 = <b>177</b>')] },
      { say: 'A tipikus hiba: azt felelni, hogy a 3-as hármat ér. Az csak az alaki értéke!',
        show: jegyzet('alaki érték · helyiérték = valódi érték') },
    ] },
    // 7
    { kicker: '5. feladat', title: 'A legkisebb és a legnagyobb négyjegyű', steps: [
      KARTYA('Melyik a legkisebb és melyik a legnagyobb négyjegyű szám a hármas számrendszerben? Add meg őket tízesben is! Hány négyjegyű szám van a hármas számrendszerben?', 5, 2,
        'a) Melyik a legkisebb és melyik a legnagyobb <b>négyjegyű</b> szám a <b>hármas</b> számrendszerben? Adja meg őket tízes számrendszerben is!\nb) Hány négyjegyű szám van a hármas számrendszerben?'),
      { say: 'A legkisebb: az első jegy nem lehet 0, tehát 1, utána csupa 0. Az 1, 0, 0, 0 hármasban 27.',
        show: sor('blue', '1', 'legkisebb:   1000<sub>3</sub> = 3<sup>3</sup> = <b>27</b>') },
      { say: 'A legnagyobb: minden helyre a legnagyobb jegy kerül. Hármasban ez a 2. A 2, 2, 2, 2 hármasban 54 meg 18 meg 6 meg 2, vagyis 80.',
        show: sor('green', '2', 'legnagyobb:   2222<sub>3</sub> = 54 + 18 + 6 + 2 = <b>80</b>') },
      { say: 'Ügyesebben: a 2, 2, 2, 2 eggyel kisebb, mint az 1, 0, 0, 0, 0. Az 3 a negyediken, 81. Mínusz 1, az 80.',
        show: sor('purple', '3', '2222<sub>3</sub> = 10000<sub>3</sub> − 1 = 81 − 1 = 80') },
      { say: 'Hány négyjegyű van? 27-től 80-ig: 80 mínusz 27 meg 1, az 54. Vigyázz, a plusz 1 kell, mert mindkét végpont benne van!',
        show: valasz('27 … 80   ⟶   80 − 27 + 1 = <b>54</b> négyjegyű szám') },
      { say: 'Ellenőrzés kombinatorikával: az első jegy 2-féle, a másik három 3-féle lehet. 2-szer 27, az 54. Stimmel!',
        show: jegyzet('2 · 3 · 3 · 3 = 54 ✓') },
    ] },
    // 8–9
    ...ket({ kicker: '6. feladat', title: 'Összeadás kettes számrendszerben', steps: [
      KARTYA('Add össze az 1011-et és az 110-et kettes számrendszerben, és az eredményt is kettesben add meg!', 6, 2, 'Számítsa ki: <b>1011<sub>2</sub> + 110<sub>2</sub></b>! Az eredményt kettes számrendszerben adja meg!'),
      { say: 'Első út: tízesen keresztül. Az 1011 kettesben 8 meg 2 meg 1, az 11. Az 110 kettesben 4 meg 2, az 6.',
        show: sor('blue', '1', '1011<sub>2</sub> = 11      110<sub>2</sub> = 6      11 + 6 = 17') },
      { say: 'A 17-et visszaírjuk kettesbe: a 16 belefér, marad 1. Tehát 16 és 1: 1, 0, 0, 0, 1.',
        show: valasz('17 = 16 + 1 = <b>10001<sub>2</sub></b>') },
      { say: 'Második út: írásban, közvetlenül kettesben. Ugyanúgy, mint tízesben, csak 2-nél váltunk: 1 meg 1 az 1, 0, vagyis írok 0-t, és viszek 1-et.',
        show: kiemelt('purple', 'Írásban, kettesben', '1 + 1 = 10<sub>2</sub>   ⟶   írok 0-t, viszek 1-et') },
      { say: 'Jobbról: 1 meg 0 az 1. 1 meg 1 az 0, viszek 1-et. 0 meg 1 meg 1 az 0, viszek 1-et. 1 meg 1 az 0, viszek 1-et. Az átvitt 1 kerül az elejére: 1, 0, 0, 0, 1.',
        show: sor('green', '2', '1011 + 110 = 10001   (jobbról: 1, 0, 0, 0, és az átvitt 1)') },
      { say: 'Mindkét úton ugyanaz jött ki. Az érettségin bármelyik jó, de a visszaszámolással ellenőrizz!',
        show: jegyzet('10001<sub>2</sub> = 16 + 1 = 17 = 11 + 6 ✓') },
    ] }),
    // 10
    { kicker: '7. feladat', title: 'Melyik alapban?', steps: [
      KARTYA('Melyik számrendszerben írjuk a tízes 22-t 3, 1 alakban?', 7, 2, 'Melyik alapú számrendszerben igaz, hogy a tízes számrendszerbeli <b>22</b> alakja <b>31</b>?'),
      { say: 'Legyen az alap a. A 3, 1 az a-as számrendszerben 3-szor a, meg 1.',
        show: sor('blue', '•', '31<sub>a</sub> = 3 · a + 1') },
      { say: 'Ez egyenlő 22-vel, tehát az egyenlet: 3a plusz 1 egyenlő 22. Mindkét oldalból kivonok 1-et: 3a egyenlő 21.',
        show: [lev('3a + 1', '22', '− 1'), lev('3a', '21', ': 3')] },
      { say: 'Osztok 3-mal: a egyenlő 7. Tehát a hetes számrendszerről van szó.',
        show: lev('a', '7') },
      { say: 'Még egy ellenőrzés: a hetes számrendszerben a 3-as jegy használható, mert a jegyek 0-tól 6-ig mennek.',
        show: valasz('a = <b>7</b>      31<sub>7</sub> = 21 + 1 = 22 ✓') },
      { say: 'Ha az egyenletnek nem egész szám, vagy túl kicsi alap lenne a megoldása, akkor nincs ilyen számrendszer. Ezt mindig nézd meg!',
        show: jegyzet('Az alap egész, és nagyobb minden jegynél!') },
    ] },
    // 11–12
    ...ket({ kicker: '8. feladat', title: 'Kakukktojás', steps: [
      KARTYA('A négy szám közül három ugyanazt a számot jelöli, egy nem. Melyik a kakukktojás? Az 1, 0, 1, 1, 0, 1 kettesben, az 1, 2, 0, 0 hármasban, a 2E tizenhatosban, és az 1, 4, 0 ötösben.', 8, 3,
        'Az alábbi négy szám közül három egyenlő, egy különbözik a többitől. Melyik a „kakukktojás”?\n<b>101101<sub>2</sub></b>      <b>1200<sub>3</sub></b>      <b>2E<sub>16</sub></b>      <b>140<sub>5</sub></b>'),
      { say: 'Mindet tízesbe váltjuk. Az 1, 0, 1, 1, 0, 1 kettesben 32 meg 8 meg 4 meg 1, az 45.',
        show: sor('blue', '1', '101101<sub>2</sub> = 32 + 8 + 4 + 1 = <b>45</b>') },
      { say: 'Az 1, 2, 0, 0 hármasban egyszer 27, meg kétszer 9, az 45.',
        show: sor('blue', '2', '1200<sub>3</sub> = 27 + 2 · 9 = <b>45</b>') },
      { say: 'Az 1, 4, 0 ötösben egyszer 25, meg négyszer 5, az szintén 45.',
        show: sor('blue', '3', '140<sub>5</sub> = 25 + 4 · 5 = <b>45</b>') },
      { say: 'A 2E tizenhatosban: kétszer 16, az 32, és az E 14-et ér. Ez 46!',
        show: sor('red', '4', '2E<sub>16</sub> = 2 · 16 + 14 = <b>46</b>') },
      { say: 'A kakukktojás tehát a 2E. A 45 tizenhatosban 2D lett volna.',
        show: valasz('a kakukktojás: <b>2E<sub>16</sub></b> = 46      (45 = 2D<sub>16</sub>)') },
    ] }),
    // 13
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! A helyiértékeket mindig jobbról, a nulladik hatvánnyal kezdd.', show: sor('blue', '1', 'helyiérték: jobbról, a<sup>0</sup> = 1-gyel kezdve') },
      { say: 'Tízesből más alapra: hatványok levonása vagy maradékos osztás. A maradékokat alulról felfelé olvasd.', show: sor('green', '2', 'tízes ⟶ a-as: hatványok levonása vagy maradékos osztás, <b>alulról felfelé</b>') },
      { say: 'Különböző alapú számokat csak tízesben hasonlíts össze.', show: sor('purple', '3', 'összehasonlítás: előbb mindent tízesbe') },
      { say: 'És mindig ellenőrizz visszaszámolással! Öt másodperc, és biztosra mész.', show: sor('amber', '4', 'ellenőrzés visszaszámolással') },
    ] },
    // 14
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, nyolc feladat! Jöjjön a házi kihívás, a tananyagvideó fejtörőjéből: tíz ujjon 1023-ig lehet elszámolni. Hány ujj kellene ahhoz, hogy 2026-ig el tudj számolni?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Tíz ujjon kettes számrendszerben 1023-ig lehet elszámolni (minden ujj egy jegy). Legalább hány ujj kellene ahhoz, hogy <b>2026</b>-ig el tudj számolni?' } },
      { say: 'Segítség: n ujjon a legnagyobb szám 2 az n-ediken mínusz 1. Melyik az első 2-hatvány, amelyik már nagyobb 2026-nál? A 3. feladat is segít!',
        show: jegyzet('n ujjon a legnagyobb szám: 2<sup>n</sup> − 1. Mikor lesz ez legalább 2026?') },
      { say: 'Ezzel a számrendszerek a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak a számrendszerek! 💪') },
    ] },
  ],
};
