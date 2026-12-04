// 8. osztály · I. Számok és betűk · 11. Többtagú kifejezések szorzata (kiegészítő tananyag)
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/tobbtagu-kifejezesek-szorzata
//
// Minden dia "steps" listája: say = amit a tanár mond, show = ami közben megjelenik / íródik / mozdul.
// A dia hangfájlja: NN.* (NN = a dia sorszáma, pl. 02.mp3); az 1. dia a kamerás bevezető (01.mp4).
// Területmodell: táblázatként (thead/trow) – a sorok és oszlopok fejlécei a tényezők tagjai.

module.exports = {
  id: '8_11_tobbtagu_kifejezesek_szorzata',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Többtagú kifejezések szorzata',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamera). Elemek: nev · cim · iras · jel · emoji · emojik · cimke · temak · csillogas
  bevezeto: [
    { say: 'Sziasztok! István vagyok, matematikatanár. Üdvözöllek titeket újra a nyolcadikos matekban!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy fejszámolással! Mennyi 42-szer 38? Fejben, papír nélkül! Aki ismeri a mai trükköt, öt másodperc alatt megmondja.',
      show: [{ t: 'iras', text: '42 · 38 = ?', at: 0.2 }, { t: 'emoji', e: '⏱️', at: 0.6 }] },
    { say: 'Nem megy ilyen gyorsan? A videó végére nektek is menni fog!',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A trükk a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: hogyan szorzunk össze két kéttagú kifejezést, megismerjük a nevezetes azonosságokat, vagyis az összeg és a különbség négyzetét, meg az összeg és a különbség szorzatát, és végül a szorzattá alakítást. Ez kiegészítő tananyag, de a felvételin nagyon jól jön!',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Kéttagúak szorzása', szo: 'kéttagú' },
        { html: 'Összeg és különbség négyzete', szo: 'négyzetét' },
        { html: 'Összeg és különbség szorzata', szo: 'szorzatát' },
        { html: 'Szorzattá alakítás', szo: 'szorzattá' }] } },
    { say: 'Készítsetek elő egy füzetet meg egy tollat, és kezdjük is!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------
    // Személyes bevezető: itt kamerába beszélsz (01.mp4), a szöveg fent a "bevezeto" listában van.
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 11. lecke', title: 'Többtagú kifejezések szorzata', steps: [] },
    // 2 ------------------------------------------------------------------
    {
      kicker: '1. Kéttagúak szorzása',
      title: 'Minden tagot minden taggal',
      steps: [
        { say: 'Eddig egytagút szoroztunk többtagúval. Most két zárójelet szorzunk össze! A szabály: az egyik zárójel minden tagját megszorozzuk a másik zárójel minden tagjával.',
          show: { t: 'callout', tone: 'blue', title: 'Kéttagú szorzása kéttagúval', html: '(a + b) · (c + d) = ac + ad + bc + bd' } },
        { say: 'Egy táblázattal könnyű átlátni. A sorok elejére az első zárójel tagjai kerülnek, az oszlopok tetejére a második zárójel tagjai.',
          show: { t: 'thead', cells: ['·', 'c', 'd'] } },
        { say: 'Minden mezőbe a sor és az oszlop szorzata kerül: a-szor c, a-szor d, b-szer c, b-szer d.',
          show: [{ t: 'trow', cells: ['a', 'ac', 'ad'] }, { t: 'trow', cells: ['b', 'bc', 'bd'] }] },
        { say: 'Így összesen négy tagot kapunk. Ha ezek közül valamelyik egynemű, utána még összevonjuk őket.',
          show: { t: 'note', html: '2 · 2 = <b>4</b> szorzat, utána összevonás' } },
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: '1. Kéttagúak szorzása',
      title: 'Számoljunk!',
      steps: [
        { say: 'x plusz 3, szorozva x plusz 5-tel. x-szer x az x a négyzeten, x-szer 5 az 5x, 3-szor x az 3x, 3-szor 5 az 15.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '(x + 3)(x + 5) = x<sup>2</sup> + 5x + 3x + 15' } },
        { say: 'Az 5x és a 3x egynemű, összevonjuk: 8x. Az eredmény x a négyzeten plusz 8x plusz 15.',
          show: { t: 'result', html: '= <b>x<sup>2</sup> + 8x + 15</b>' } },
        { say: 'Most egy nehezebb, előjelekkel: 2x mínusz 1, szorozva 3x plusz 4-gyel. 2x-szer 3x az 6x a négyzeten, 2x-szer 4 az 8x, mínusz 1-szer 3x az mínusz 3x, mínusz 1-szer 4 az mínusz 4.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '(2x − 1)(3x + 4) = 6x<sup>2</sup> + 8x − 3x − 4' } },
        { say: 'Összevonva: 6x a négyzeten plusz 5x mínusz 4.',
          show: { t: 'result', html: '= <b>6x<sup>2</sup> + 5x − 4</b>' } },
      ],
    },
    // 4 ------------------------------------------------------------------
    {
      kicker: '2. Nevezetes azonosságok',
      title: 'Kéttagú összeg négyzete',
      steps: [
        { say: 'Vannak szorzatok, amelyek olyan gyakran előfordulnak, hogy érdemes megjegyezni az eredményüket. Ezek a nevezetes azonosságok. Az első: a plusz b a négyzeten. Ez a plusz b szorozva a plusz b-vel.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '(a + b)<sup>2</sup> = (a + b) · (a + b)' } },
        { say: 'Készítsük el a táblázatot! Ez egyben egy a plusz b oldalú négyzet területe: a mezők a négyzet darabjai.',
          show: [{ t: 'thead', cells: ['·', 'a', 'b'] }, { t: 'trow', cells: ['a', 'a<sup>2</sup>', 'ab'] }, { t: 'trow', cells: ['b', 'ab', 'b<sup>2</sup>'] }] },
        { say: 'Van egy a négyzet, egy b négyzet, és két darab ab. Összesen: a négyzet plusz 2ab plusz b négyzet.',
          show: { t: 'callout', tone: 'green', title: '1. nevezetes azonosság', html: '(a + b)<sup>2</sup> = a<sup>2</sup> + <b>2ab</b> + b<sup>2</sup>' } },
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: '2. Nevezetes azonosságok',
      title: 'Csapda: hová lett a 2ab?',
      steps: [
        { say: 'Itt van a legnagyobb csapda a témában! Sokan azt írják, hogy a plusz b a négyzeten egyenlő a négyzet plusz b négyzet. Nézzük meg számokkal!',
          show: { t: 'note', html: 'Gyakori hiba!' } },
        { say: '3 plusz 4, a négyzeten: 7 a négyzeten, az 49.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '(3 + 4)<sup>2</sup> = 7<sup>2</sup> = <b>49</b>' } },
        { say: 'De 3 a négyzeten plusz 4 a négyzeten csak 9 meg 16, az 25. Hiányzik a 24, ami pont 2-szer 3-szor 4!',
          show: { t: 'line', tone: 'amber', icon: '2', html: '3<sup>2</sup> + 4<sup>2</sup> = 9 + 16 = <b>25</b>      hiányzik: 2 · 3 · 4 = 24' } },
        { say: 'Tehát ez az egyenlőség hamis, kihúzom! A középső tagot, a 2ab-t sosem szabad elfelejteni.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>(a + b)<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup></s>', badge: 'hiányzik a 2ab!' } },
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: '2. Nevezetes azonosságok',
      title: 'Az összeg négyzete a gyakorlatban',
      steps: [
        { say: 'Használjuk az azonosságot! x plusz 4 a négyzeten: az a most x, a b most 4. x a négyzeten, plusz 2-szer x-szer 4, az 8x, plusz 4 a négyzeten, az 16.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '(x + 4)<sup>2</sup> = x<sup>2</sup> + 2 · x · 4 + 4<sup>2</sup> = <b>x<sup>2</sup> + 8x + 16</b>' } },
        { say: 'Ha a tagoknak együtthatójuk is van, figyeljünk: a 2x négyzete 4x a négyzeten, nem 2x a négyzeten! 2x plusz 3y a négyzeten: 4x négyzet, plusz 12xy, plusz 9y négyzet.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '(2x + 3y)<sup>2</sup> = (2x)<sup>2</sup> + 2 · 2x · 3y + (3y)<sup>2</sup> = <b>4x<sup>2</sup> + 12xy + 9y<sup>2</sup></b>' } },
        { say: 'Tipp: mindig zárójelbe tegyük a tagot, amikor négyzetre emeljük. Így nem felejtjük el az együtthatót is négyzetre emelni.',
          show: { t: 'note', html: '(2x)<sup>2</sup> = <b>4</b>x<sup>2</sup>, nem 2x<sup>2</sup>!' } },
      ],
    },
    // 7 ------------------------------------------------------------------
    {
      kicker: '2. Nevezetes azonosságok',
      title: 'Kéttagú különbség négyzete',
      steps: [
        { say: 'A második azonosság a különbség négyzete. Ugyanúgy működik, csak a középső tag negatív: a mínusz b a négyzeten az a négyzet mínusz 2ab plusz b négyzet.',
          show: { t: 'callout', tone: 'purple', title: '2. nevezetes azonosság', html: '(a − b)<sup>2</sup> = a<sup>2</sup> <b>− 2ab</b> + b<sup>2</sup>' } },
        { say: 'x mínusz 5 a négyzeten: x a négyzeten, mínusz 10x, plusz 25.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '(x − 5)<sup>2</sup> = x<sup>2</sup> − 10x + 25' } },
        { say: '3x mínusz 1 a négyzeten: 9x a négyzeten, mínusz 6x, plusz 1.',
          show: { t: 'line', tone: 'blue', icon: '2', html: '(3x − 1)<sup>2</sup> = 9x<sup>2</sup> − 6x + 1' } },
        { say: 'Figyeljétek meg: az utolsó tag itt is pozitív! A b négyzet mindig pozitív, hiszen mínusz 5-ször mínusz 5 is plusz 25.',
          show: { t: 'note', html: 'Csak a <b>középső</b> tag negatív, a b<sup>2</sup> mindig pozitív!' } },
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: '2. Nevezetes azonosságok',
      title: 'Összeg és különbség szorzata',
      steps: [
        { say: 'A harmadik azonosság talán a legszebb. Szorozzuk össze a plusz b-t és a mínusz b-t! a-szor a az a négyzet, a-szor mínusz b az mínusz ab, b-szer a az plusz ab, b-szer mínusz b az mínusz b négyzet.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '(a + b)(a − b) = a<sup>2</sup> − ab + ab − b<sup>2</sup>' } },
        { say: 'A mínusz ab és a plusz ab kioltja egymást! Marad a négyzet mínusz b négyzet.',
          show: { t: 'callout', tone: 'green', title: '3. nevezetes azonosság', html: '(a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup>' } },
        { say: 'x plusz 6 szorozva x mínusz 6-tal az x a négyzeten mínusz 36. A 2a plusz 5 szorozva 2a mínusz 5-tel pedig 4a a négyzeten mínusz 25.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '(x + 6)(x − 6) = x<sup>2</sup> − 36        (2a + 5)(2a − 5) = 4a<sup>2</sup> − 25' } },
      ],
    },
    // 9 ------------------------------------------------------------------
    {
      kicker: '2. Nevezetes azonosságok',
      title: 'A videó eleji feladat: 42 · 38',
      steps: [
        { say: 'És most jöjjön a videó eleji fejszámolás! 42-szer 38. Vegyétek észre: a 42 az 40 plusz 2, a 38 pedig 40 mínusz 2!',
          show: { t: 'line', tone: 'blue', icon: '1', html: '42 · 38 = (40 + 2) · (40 − 2)' } },
        { say: 'Ez pont a harmadik azonosság! 40 a négyzeten mínusz 2 a négyzeten.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '= 40<sup>2</sup> − 2<sup>2</sup> = 1600 − 4' } },
        { say: 'Ez 1596. Öt másodperc!',
          show: { t: 'result', html: '42 · 38 = <b>1596</b>  ⚡' } },
        { say: 'A második azonossággal is lehet trükközni: 99 a négyzeten az 100 mínusz 1, a négyzeten. 10 ezer, mínusz 200, plusz 1: 9801.',
          show: { t: 'line', tone: 'green', icon: '⭐', html: '99<sup>2</sup> = (100 − 1)<sup>2</sup> = 10 000 − 200 + 1 = <b>9801</b>' } },
      ],
    },
    // 10 -----------------------------------------------------------------
    {
      kicker: '3. Szorzattá alakítás',
      title: 'Az azonosságok visszafelé',
      steps: [
        { say: 'Az azonosságokat visszafelé is használhatjuk: egy összegből szorzatot készítünk. Ezt hívjuk szorzattá alakításnak.',
          show: { t: 'note', html: 'Az azonosságok <b>jobbról balra</b> is működnek!' } },
        { say: 'x a négyzeten plusz 10x plusz 25: az x négyzet és a 25 is négyzet, 25 az 5 a négyzeten. A középső tag pont 2-szer x-szer 5. Tehát ez x plusz 5 a négyzeten.',
          show: { t: 'line', tone: 'blue', icon: '1', html: 'x<sup>2</sup> + 10x + 25 = x<sup>2</sup> + 2 · x · 5 + 5<sup>2</sup> = <b>(x + 5)<sup>2</sup></b>' } },
        { say: 'x a négyzeten mínusz 49: két négyzet különbsége, hiszen 49 az 7 a négyzeten. Ez x plusz 7 szorozva x mínusz 7-tel.',
          show: { t: 'line', tone: 'purple', icon: '2', html: 'x<sup>2</sup> − 49 = x<sup>2</sup> − 7<sup>2</sup> = <b>(x + 7)(x − 7)</b>' } },
        { say: 'Ha két négyzet különbségét látjátok, mindig jusson eszetekbe a harmadik azonosság!',
          show: { t: 'result', html: 'a<sup>2</sup> − b<sup>2</sup> = (a + b)(a − b)' } },
      ],
    },
    // 11 -----------------------------------------------------------------
    {
      kicker: 'Gyakorlás',
      title: 'Próbáld ki!',
      steps: [
        { say: 'Most ti jöttök! Mennyi x mínusz 3 a négyzeten? Négy válasz közül választhattok. Állítsd meg a videót, és gondold végig!',
          show: [{ t: 'callout', tone: 'amber', title: '⏸️ Kérdés', html: '(x − 3)<sup>2</sup> = ?' },
            { t: 'chips', items: [{ tone: 'blue', html: 'A) x<sup>2</sup> − 9' }, { tone: 'blue', html: 'B) x<sup>2</sup> + 9' }, { tone: 'blue', html: 'C) x<sup>2</sup> − 6x + 9' }, { tone: 'blue', html: 'D) x<sup>2</sup> − 3x + 9' }] }] },
        { say: 'Na, megvan? A második azonosság szerint: x a négyzeten, mínusz 2-szer x-szer 3, az mínusz 6x, plusz 3 a négyzeten, az 9. A helyes válasz a C.',
          show: { t: 'result', html: '(x − 3)<sup>2</sup> = x<sup>2</sup> − 2 · x · 3 + 3<sup>2</sup> = <b>x<sup>2</sup> − 6x + 9</b>   ⟹   C' } },
        { say: 'Az A és a B a klasszikus hiba: kimaradt a középső tag. A D-nél pedig a 2-es szorzó hiányzik.',
          show: { t: 'line', tone: 'red', icon: '✗', html: 'A, B: hiányzik a −2ab;   D: <s>−3x</s> helyett −6x' } },
      ],
    },
    // 12 -----------------------------------------------------------------
    {
      kicker: 'Összefoglalás',
      title: 'Mit tanultunk ma?',
      steps: [
        { say: 'Foglaljuk össze, mit tanultunk!' },
        { say: 'Két zárójel szorzásánál minden tagot minden taggal megszorzunk, utána összevonunk.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '<b>(a + b)(c + d)</b> = ac + ad + bc + bd' } },
        { say: 'Az összeg négyzete: a négyzet plusz 2ab plusz b négyzet. A különbség négyzete: a négyzet mínusz 2ab plusz b négyzet.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>(a ± b)<sup>2</sup></b> = a<sup>2</sup> ± 2ab + b<sup>2</sup>   (a 2ab-t ne felejtsd!)' } },
        { say: 'Az összeg és a különbség szorzata a két négyzet különbsége.',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>(a + b)(a − b)</b> = a<sup>2</sup> − b<sup>2</sup>' } },
        { say: 'Az azonosságokat visszafelé, szorzattá alakításra is használhatjuk, és fejszámolásra is: 42-szer 38 az 1596. Most pedig próbáljátok ki magatokat a gyakorló feladatokban! Sziasztok!',
          show: { t: 'result', html: 'Jöhetnek a gyakorló feladatok! 💪' } },
      ],
    },
  ],
};
