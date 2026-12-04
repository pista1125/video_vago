// 8. osztály · I. Számok és betűk · 6. Hatványozás · FELADATMEGOLDÁS
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/hatvanyozas (PowersQuiz.tsx)
// Párja: ../tananyag (a tananyagvideó). Ennek a példáit itt nem ismételjük
// (2⁵, (−3)², −3², 2³ · 2⁴, 5⁶ : 5⁴, (2³)², (2 · 5)³, (2/3)², 2⁻³, (2/3)⁻², 350 000, 0,000 42, Föld–Hold, 42 · 10³, 2⁴², 2⁵ · 2⁻³).
// Kitevő: <sup>.
//
// Egy feladat menete: feladatkártya (feladat) → ⏸ szünet (szunet + a lépésen pause: 5 → a gép 5 mp csendet tesz a hangba)
//   → megoldás lépésenként → válasz (valasz) → tipikus hiba (áthúzva).
// A dia hangfájlja: NN.mp3 (NN = a dia sorszáma), az 1. dia a kamerás bevezető (01.mp4).

const PAUSE = 5;
const SZUNET = (say) => ({ say: say || 'Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: PAUSE,
  show: { t: 'szunet', sec: PAUSE } });

module.exports = {
  id: '8_06_hatvanyozas_feladatmegoldas',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Hatványozás – feladatmegoldás',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamerába, 01.mp4); a feliratok a kép jobb oldalán jelennek meg
  bevezeto: [
    { say: 'Sziasztok! István vagyok. Az előző videóban megtanultuk a hatványozás azonosságait, a nulla és a negatív kitevőt, és a normálalakot. Most gyakorolunk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Nyolc feladat jön, egyre nehezebbek. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg először egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Lesz egy kis bemelegítés, utána az azonosságok, a negatív kitevő, a normálalak, és a végén a fény sebessége is.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Hatványok értéke', szo: 'bemelegítés' },
        { html: 'Azonosságok', szo: 'azonosságok' },
        { html: 'Negatív kitevő', szo: 'negatív' },
        { html: 'Normálalak', szo: 'normálalak' }] } },
    { say: 'A végén egy kihívás-feladat is vár rátok. Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.3 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------ kamerás bevezető
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 6. lecke', title: 'Hatványozás – feladatmegoldás', steps: [] },

    // 2 ------------------------------------------------------------------ 1. feladat
    {
      kicker: 'A hatvány',
      title: '1. feladat: Mennyi az értéke?',
      steps: [
        { say: 'Kezdjük egy bemelegítővel! Számold ki ezt az öt hatványt! Figyelj a zárójelekre!',
          show: { t: 'feladat', n: 1, szint: 1, html: 'a)  0<sup>6</sup>       b)  0,1<sup>3</sup>       c)  (−5)<sup>2</sup>       d)  −5<sup>2</sup>       e)  7<sup>0</sup>' } },
        SZUNET(),
        { say: 'Az a): a nulla akárhányszor szorozva önmagával nulla.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '0<sup>6</sup> = 0 · 0 · 0 · 0 · 0 · 0 = <b>0</b>' } },
        { say: 'A b): 0,1-szer 0,1 az 0,01, még egyszer 0,1-gyel szorozva 0,001. Három tizedesjegy, mert háromszor szoroztunk.',
          show: { t: 'line', tone: 'blue', icon: 'b', html: '0,1 · 0,1 · 0,1 = <b>0,001</b>     (✗ 0,3 !)' } },
        { say: 'A c) és a d) között nagy a különbség! Zárójellel a mínusz 5-öt emeljük négyzetre: plusz 25. Zárójel nélkül csak az 5-öt, és elé jön a mínusz: mínusz 25.',
          show: { t: 'line', tone: 'indigo', icon: 'c', html: '(−5)<sup>2</sup> = (−5) · (−5) = <b>25</b>        −5<sup>2</sup> = −(5 · 5) = <b>−25</b>' } },
        { say: 'Az e): bármely nem nulla szám nulladik hatványa 1.',
          show: { t: 'line', tone: 'cyan', icon: 'e', html: '7<sup>0</sup> = <b>1</b>     (✗ 0 vagy 7)' } },
        { say: 'Összefoglalva: 0, 0,001, 25, mínusz 25 és 1.',
          show: { t: 'valasz', html: '0     0,001     25     −25     1' } },
      ],
    },

    // 3 ------------------------------------------------------------------ 2. feladat
    {
      kicker: 'Azonosságok',
      title: '2. feladat: Egyetlen hatványként',
      steps: [
        { say: 'Második feladat. Írd fel egyetlen hatványként, és számold ki az értékét!',
          show: { t: 'feladat', n: 2, szint: 1, html: 'Írd fel egy hatványként, és add meg az értékét!\na)  3<sup>4</sup> · 3<sup>3</sup> : 3<sup>5</sup>          b)  (5<sup>2</sup>)<sup>3</sup> : 5<sup>4</sup>          c)  2<sup>8</sup> : 2<sup>5</sup>' } },
        SZUNET(),
        { say: 'Az a): azonos alapú hatványoknál szorzáskor a kitevőket összeadjuk, osztáskor kivonjuk. 4 plusz 3 mínusz 5, az 2. Tehát 3 a négyzeten, az 9.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '3<sup>4 + 3 − 5</sup> = 3<sup>2</sup> = <b>9</b>' } },
        { say: 'A b): hatvány hatványánál a kitevőket szorozzuk: 2-szer 3 az 6. Utána osztás: 6 mínusz 4, az 2. 5 a négyzeten az 25.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '(5<sup>2</sup>)<sup>3</sup> = 5<sup>6</sup>      5<sup>6</sup> : 5<sup>4</sup> = 5<sup>2</sup> = <b>25</b>' } },
        { say: 'A c): 8 mínusz 5, az 3. 2 a köbön az 8.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '2<sup>8 − 5</sup> = 2<sup>3</sup> = <b>8</b>' } },
        { say: 'A b)-nél a tipikus hiba: a hatvány hatványánál összeadni a kitevőket. 2 plusz 3 az 5 lenne, de itt szorozni kell!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>(5<sup>2</sup>)<sup>3</sup> = 5<sup>5</sup></s>     a kitevőket <b>szorozzuk</b>: 5<sup>6</sup>' } },
        { say: 'Tehát: 9, 25 és 8.',
          show: { t: 'valasz', html: 'a)  3<sup>2</sup> = <b>9</b>      b)  5<sup>2</sup> = <b>25</b>      c)  2<sup>3</sup> = <b>8</b>' } },
      ],
    },

    // 4 ------------------------------------------------------------------ 3. feladat
    {
      kicker: 'Azonosságok',
      title: '3. feladat: Azonos kitevő',
      steps: [
        { say: 'Harmadik feladat. Számold ki fejben! Itt nem az alapok, hanem a kitevők egyformák.',
          show: { t: 'feladat', n: 3, szint: 2, html: 'Számold ki fejben!\na)  2<sup>5</sup> · 5<sup>5</sup>          b)  12<sup>3</sup> : 4<sup>3</sup>          c)  24<sup>4</sup> : 6<sup>4</sup>' } },
        SZUNET(),
        { say: 'Ha a kitevők egyformák, az alapokat összeszorozhatjuk, vagy eloszthatjuk. Az a): 2-szer 5 az 10, tehát 10 az ötödiken, az 100 000.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '2<sup>5</sup> · 5<sup>5</sup> = (2 · 5)<sup>5</sup> = 10<sup>5</sup> = <b>100 000</b>' } },
        { say: 'A b): 12 osztva 4-gyel az 3, tehát 3 a köbön, az 27. Nem kell kiszámolni, hogy 12 a köbön 1728!',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '12<sup>3</sup> : 4<sup>3</sup> = (12 : 4)<sup>3</sup> = 3<sup>3</sup> = <b>27</b>' } },
        { say: 'A c): 24 osztva 6-tal az 4, és 4 a negyediken az 256.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '24<sup>4</sup> : 6<sup>4</sup> = 4<sup>4</sup> = <b>256</b>' } },
        { say: 'Tehát: 100 000, 27 és 256.',
          show: { t: 'valasz', html: 'a)  <b>100 000</b>      b)  <b>27</b>      c)  <b>256</b>' } },
        { say: 'Tipp: ha a kitevők egyeznek, mindig nézd meg, nem lesz-e szép szám az alapok szorzatából vagy hányadosából!',
          show: { t: 'note', html: 'Azonos kitevő ⟹ előbb az <b>alapokkal</b> számolj!' } },
      ],
    },

    // 5 ------------------------------------------------------------------ 4. feladat
    {
      kicker: 'Negatív kitevő',
      title: '4. feladat: Negatív kitevő',
      steps: [
        { say: 'Negyedik feladat. Számold ki az értéküket! Figyelj, a negatív kitevő nem negatív számot jelent!',
          show: { t: 'feladat', n: 4, szint: 2, html: 'a)  3<sup>−2</sup>          b)  (1/2)<sup>−3</sup>          c)  10<sup>−2</sup> · 10<sup>5</sup>' } },
        SZUNET(),
        { say: 'Az a): a negatív kitevő reciprokot jelent. 3 a mínusz másodikon egyenlő 1 per 3 a négyzeten, vagyis 1 kilenced.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '3<sup>−2</sup> = 1 / 3<sup>2</sup> = <b>1/9</b>     (✗ −9, ✗ −6)' } },
        { say: 'A b): a tört reciproka a 2, tehát 2 a köbön, az 8. Egy tört negatív kitevője megfordítja a törtet.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '(1/2)<sup>−3</sup> = 2<sup>3</sup> = <b>8</b>' } },
        { say: 'A c): azonos alap, összeadjuk a kitevőket: mínusz 2 plusz 5, az 3. 10 a köbön az 1000.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '10<sup>−2 + 5</sup> = 10<sup>3</sup> = <b>1000</b>' } },
        { say: 'Tehát: 1 kilenced, 8 és 1000.',
          show: { t: 'valasz', html: 'a)  <b>1/9</b>      b)  <b>8</b>      c)  <b>1000</b>' } },
      ],
    },

    // 6 ------------------------------------------------------------------ 5. feladat
    {
      kicker: 'Normálalak',
      title: '5. feladat: Írd normálalakba!',
      steps: [
        { say: 'Ötödik feladat. Írd fel ezt a három számot normálalakban! Emlékezz: az első tényező legalább 1, de kisebb, mint 10.',
          show: { t: 'feladat', n: 5, szint: 2, html: 'Írd fel normálalakban!\na)  450 000 000          b)  0,000 007 2          c)  0,35 · 10<sup>4</sup>' } },
        SZUNET(),
        { say: 'Az a): a tizedesvesszőt a 4 és az 5 közé tesszük. Hány helyet ugrott balra? Nyolcat. Tehát 4,5 szorozva 10 a nyolcadikonnal.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '450 000 000 = <b>4,5 · 10<sup>8</sup></b>     (8 helyet balra)' } },
        { say: 'A b): kis szám, ezért negatív lesz a kitevő. A vessző a 7 után kerül: 7,2. Hat helyet ugrott jobbra, tehát mínusz 6.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '0,000 007 2 = <b>7,2 · 10<sup>−6</sup></b>     (6 helyet jobbra)' } },
        { say: 'A c) a csapda: ez nem normálalak, mert a 0,35 kisebb, mint 1. A 0,35 egyenlő 3,5-szer 10 a mínusz egyediken. Így a kitevő eggyel kisebb lesz: 3.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '0,35 · 10<sup>4</sup> = 3,5 · 10<sup>−1</sup> · 10<sup>4</sup> = <b>3,5 · 10<sup>3</sup></b>' } },
        { say: 'Ellenőrizzük a c)-t: 0,35-ször 10 000 az 3500, és 3,5-ször 1000 is 3500. Stimmel!',
          show: { t: 'valasz', html: '4,5 · 10<sup>8</sup>      7,2 · 10<sup>−6</sup>      3,5 · 10<sup>3</sup>' } },
        { say: 'Vigyázz: ha az első tényezőt csökkented, a kitevőt növelni kell, és fordítva. Sokan a c)-nél 10 az ötödiket írnak.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>3,5 · 10<sup>5</sup></s>     0,35 → 3,5 (10-szer több)  ⟹  a kitevő eggyel <b>kisebb</b>' } },
      ],
    },

    // 7 ------------------------------------------------------------------ 6. feladat
    {
      kicker: 'Normálalak',
      title: '6. feladat: Számolj normálalakban!',
      steps: [
        { say: 'Hatodik feladat. Végezd el a műveleteket, és az eredményt normálalakban add meg!',
          show: { t: 'feladat', n: 6, szint: 2, html: 'a)  (3 · 10<sup>5</sup>) · (4 · 10<sup>3</sup>)\nb)  (8,4 · 10<sup>8</sup>) : (2,1 · 10<sup>3</sup>)\nc)  (2 · 10<sup>4</sup>) + (3 · 10<sup>3</sup>)' } },
        SZUNET(),
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: 'Normálalak',
      title: 'Megoldás: számolj normálalakban!',
      steps: [
        { say: 'Az a)-nál a számokat a számokkal, a 10-hatványokat a 10-hatványokkal szorozzuk. 3-szor 4 az 12, 10 az ötödiken szorozva 10 a köbönnel az 10 a nyolcadikon.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '(3 · 4) · 10<sup>5 + 3</sup> = 12 · 10<sup>8</sup>' } },
        { say: 'De a 12-szer 10 a nyolcadikon még nem normálalak, mert a 12 nagyobb, mint 10! A 12 az 1,2-szer 10, így a kitevő eggyel nő: 1,2-szer 10 a kilencediken.',
          show: { t: 'line', tone: 'blue', icon: '=', html: '12 · 10<sup>8</sup> = <b>1,2 · 10<sup>9</sup></b>' } },
        { say: 'A b): 8,4 osztva 2,1-gyel az 4. A kitevőket kivonjuk: 8 mínusz 3 az 5. Ez már normálalak.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '(8,4 : 2,1) · 10<sup>8 − 3</sup> = <b>4 · 10<sup>5</sup></b>' } },
        { say: 'A c) összeadás! Itt nem lehet a kitevőket összeadni. Írjuk ki: 20 000 plusz 3000, az 23 000. Normálalakban: 2,3-szor 10 a negyediken.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '20 000 + 3 000 = 23 000 = <b>2,3 · 10<sup>4</sup></b>' } },
        { say: 'A c)-nél a tipikus hiba: 2 meg 3 az 5, és összeadni a kitevőket. Ez teljesen rossz! Az azonosságok csak szorzásra és osztásra vonatkoznak.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>5 · 10<sup>7</sup></s>     összeadásra nincs azonosság!' } },
        { say: 'Tehát: 1,2-szer 10 a kilencediken, 4-szer 10 az ötödiken, és 2,3-szor 10 a negyediken.',
          show: { t: 'valasz', html: '1,2 · 10<sup>9</sup>      4 · 10<sup>5</sup>      2,3 · 10<sup>4</sup>' } },
      ],
    },

    // 9 ------------------------------------------------------------------ 7. feladat
    {
      kicker: 'Normálalak',
      title: '7. feladat: A fény sebessége',
      steps: [
        { say: 'Most jönnek a nehezebbek! Hetedik feladat. A fény egy másodperc alatt körülbelül 3-szor 10 a nyolcadikon métert tesz meg. Hány métert tesz meg egy perc alatt? Add meg normálalakban!',
          show: { t: 'feladat', n: 7, szint: 3, html: 'A fény sebessége kb. <b>3 · 10<sup>8</sup> m/s</b>.  ⚡\nHány métert tesz meg <b>1 perc</b> alatt?  (normálalakban)' } },
        SZUNET(),
        { say: 'Egy perc 60 másodperc. Tehát a 3-szor 10 a nyolcadikont 60-nal kell szorozni.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '1 perc = 60 s   ⟹   3 · 10<sup>8</sup> · 60' } },
        { say: 'A 60 normálalakban 6-szor 10. Szorozzuk össze: 3-szor 6 az 18, 10 a nyolcadikon szorozva 10-zel az 10 a kilencediken.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '3 · 10<sup>8</sup> · 6 · 10 = 18 · 10<sup>9</sup>' } },
        { say: 'A 18 nagyobb, mint 10, ezért átírjuk: 1,8-szor 10 a tizediken.',
          show: { t: 'line', tone: 'indigo', icon: '3', html: '18 · 10<sup>9</sup> = <b>1,8 · 10<sup>10</sup></b> m' } },
        { say: 'Ez 18 milliárd méter, vagyis 18 millió kilométer, egyetlen perc alatt!',
          show: { t: 'valasz', html: '<b>1,8 · 10<sup>10</sup> m</b>   = 18 millió km  ⚡' } },
      ],
    },

    // 10 ----------------------------------------------------------------- 8. feladat
    {
      kicker: 'Azonosságok',
      title: '8. feladat: Minden 2-es alapon',
      steps: [
        { say: 'És az utolsó feladat. Az a): írd fel a 2 hatványaként, és számold ki: 4 a köbön szorozva 2 a negyedikennel, osztva 8 a négyzetennel. A b): melyik x-re igaz, hogy 2 az x-ediken egyenlő 8-szor 4 a köbön?',
          show: { t: 'feladat', n: 8, szint: 3, html: 'a)  (4<sup>3</sup> · 2<sup>4</sup>) : 8<sup>2</sup> = 2<sup>?</sup>          b)  2<sup>x</sup> = 8 · 4<sup>3</sup>.    x = ?' } },
        SZUNET(),
        { say: 'A trükk: a 4-et és a 8-at is felírjuk 2 hatványaként. A 4 az 2 a négyzeten, a 8 az 2 a köbön.',
          show: { t: 'line', tone: 'amber', icon: '💡', html: '4 = 2<sup>2</sup>        8 = 2<sup>3</sup>' } },
        { say: 'Az a): 4 a köbön az 2 a négyzeten a köbön, vagyis 2 a hatodikon. 8 a négyzeten az 2 a köbön a négyzeten, vagyis szintén 2 a hatodikon. Tehát 2 a hatodikon szorozva 2 a negyedikennel, osztva 2 a hatodikonnal.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '(2<sup>6</sup> · 2<sup>4</sup>) : 2<sup>6</sup> = 2<sup>6 + 4 − 6</sup> = <b>2<sup>4</sup> = 16</b>' } },
        { say: 'A b): a jobb oldal 2 a köbön szorozva 2 a hatodikonnal, az 2 a kilencediken. A bal oldalon 2 az x-ediken. Két hatvány azonos alappal akkor egyenlő, ha a kitevőjük is egyenlő.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '2<sup>x</sup> = 2<sup>3</sup> · 2<sup>6</sup> = 2<sup>9</sup>   ⟹   x = <b>9</b>' } },
        { say: 'Ellenőrizzük: 8-szor 64 az 512, és 2 a kilencediken is 512.',
          show: { t: 'valasz', html: 'a)  2<sup>4</sup> = <b>16</b>      b)  x = <b>9</b>     (2<sup>9</sup> = 512 ✓)' } },
      ],
    },

    // 11 ----------------------------------------------------------------- összefoglalás + házi kihívás
    {
      kicker: 'Összefoglalás',
      title: 'Mit gyakoroltunk?',
      steps: [
        { say: 'Ügyesek voltatok! Nézzük, mit gyakoroltunk.' },
        { say: 'Azonos alapnál a kitevőkkel, azonos kitevőnél az alapokkal számolunk. Hatvány hatványánál a kitevőket szorozzuk.',
          show: { t: 'line', tone: 'amber', icon: '1', html: '<b>Azonos alap:</b> kitevők + −     <b>azonos kitevő:</b> alapok · :' } },
        { say: 'A negatív kitevő reciprokot jelent, nem negatív számot.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>3<sup>−2</sup> = 1/9</b>,  nem −9!' } },
        { say: 'A normálalakban az első tényező 1 és 10 között van, és összeadásnál nem adjuk össze a kitevőket.',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>Normálalak:</b> 1 ≤ a < 10;   12 · 10<sup>8</sup> = 1,2 · 10<sup>9</sup>' } },
        { say: 'És végül a beígért kihívás! Számold ki ezt a törtet: a számlálóban 10 a hetediken szorozva 6 a negyedikennel, a nevezőben 2 a negyediken, szorozva 3 a negyedikennel, szorozva 10 az ötödikennel. Oldd meg, és ellenőrizd a DiákZóna kvízében! Sziasztok!',
          show: { t: 'feladat', cim: '🏆 Házi kihívás', szint: 3, tone: 'purple', html: '(10<sup>7</sup> · 6<sup>4</sup>) : (2<sup>4</sup> · 3<sup>4</sup> · 10<sup>5</sup>) = ?' } },
      ],
    },
  ],
};
