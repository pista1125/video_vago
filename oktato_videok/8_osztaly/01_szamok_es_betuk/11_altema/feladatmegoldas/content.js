// 8. osztály · I. Számok és betűk · 11. Többtagú kifejezések szorzata · FELADATMEGOLDÁS
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/tobbtagu-kifejezesek-szorzata (PolynomialMultQuiz.tsx)
// Párja: ../tananyag (a tananyagvideó). Ennek a példáit itt nem ismételjük
// ((x + 3)(x + 5), (2x − 1)(3x + 4), (3 + 4)², (x + 4)², (2x + 3y)², (x − 5)², (3x − 1)², (x + 6)(x − 6), (2a + 5)(2a − 5), 42 · 38, 99², x² + 10x + 25, x² − 49, (x − 3)²).
//
// Egy feladat menete: feladatkártya (feladat) → ⏸ szünet (szunet + a lépésen pause: 5 → a gép 5 mp csendet tesz a hangba)
//   → megoldás lépésenként → válasz (valasz) → tipikus hiba (áthúzva).
// A dia hangfájlja: NN.mp3 (NN = a dia sorszáma), az 1. dia a kamerás bevezető (01.mp4).

const PAUSE = 5;
const SZUNET = (say) => ({ say: say || 'Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: PAUSE,
  show: { t: 'szunet', sec: PAUSE } });

module.exports = {
  id: '8_11_tobbtagu_kifejezesek_szorzata_feladatmegoldas',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Többtagú kifejezések szorzata – feladatmegoldás',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamerába, 01.mp4); a feliratok a kép jobb oldalán jelennek meg
  bevezeto: [
    { say: 'Sziasztok! István vagyok. Az előző videóban megtanultuk, hogyan szorzunk össze két kéttagú kifejezést, és megismertük a nevezetes azonosságokat. Most gyakorolunk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Nyolc feladat jön, egyre nehezebbek. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg először egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Szorzunk kéttagúakat, használjuk a nevezetes azonosságokat oda és vissza, fejben számolunk velük, és a végén egy négyzetes feladat is jön.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Kéttagúak szorzása', szo: 'kéttagúakat' },
        { html: 'Nevezetes azonosságok', szo: 'nevezetes' },
        { html: 'Fejszámolás trükkökkel', szo: 'fejben' },
        { html: 'Szorzattá alakítás', szo: 'vissza' }] } },
    { say: 'A végén egy kihívás-feladat is vár rátok. Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.3 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------ kamerás bevezető
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 11. lecke', title: 'Többtagú kifejezések szorzata – feladatmegoldás', steps: [] },

    // 2 ------------------------------------------------------------------ 1. feladat
    {
      kicker: 'Kéttagúak szorzása',
      title: '1. feladat: Minden tagot minden taggal',
      steps: [
        { say: 'Kezdjük egy bemelegítővel! Végezd el a szorzásokat, és vond össze!',
          show: { t: 'feladat', n: 1, szint: 1, html: 'a)  (x − 7)(x − 2)          b)  (2x − 3)(3x + 2)' } },
        SZUNET(),
        { say: 'Az a): x-szer x az x négyzet, x-szer mínusz 2 az mínusz 2x, mínusz 7-szer x az mínusz 7x, és mínusz 7-szer mínusz 2 az plusz 14.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: 'x<sup>2</sup> − 2x − 7x <b>+ 14</b>   =   <b>x<sup>2</sup> − 9x + 14</b>' } },
        { say: 'A b): 2x-szer 3x az 6x négyzet, 2x-szer 2 az 4x, mínusz 3-szor 3x az mínusz 9x, mínusz 3-szor 2 az mínusz 6. A 4x mínusz 9x az mínusz 5x.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '6x<sup>2</sup> + 4x − 9x − 6   =   <b>6x<sup>2</sup> − 5x − 6</b>' } },
        { say: 'Az a)-nál a tipikus hiba: a két negatív szám szorzatát negatívnak venni. De mínusz 7-szer mínusz 2 az plusz 14!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>x<sup>2</sup> − 9x − 14</s>     (−7) · (−2) = <b>+14</b>' } },
        { say: 'Tehát: x négyzet mínusz 9x plusz 14, és 6x négyzet mínusz 5x mínusz 6.',
          show: { t: 'valasz', html: 'a)  <b>x<sup>2</sup> − 9x + 14</b>      b)  <b>6x<sup>2</sup> − 5x − 6</b>' } },
      ],
    },

    // 3 ------------------------------------------------------------------ 2. feladat
    {
      kicker: 'Nevezetes azonosságok',
      title: '2. feladat: Kéttagú négyzete',
      steps: [
        { say: 'Második feladat. Fejtsd ki a nevezetes azonossággal!',
          show: { t: 'feladat', n: 2, szint: 1, html: 'a)  (2x + 3)<sup>2</sup>          b)  (3x − 4)<sup>2</sup>' } },
        SZUNET(),
        { say: 'Az azonosság: a plusz b a négyzeten egyenlő a négyzet plusz 2ab plusz b négyzet. Az a)-nál a az 2x, b az 3.',
          show: { t: 'line', tone: 'amber', icon: '💡', html: '(a ± b)<sup>2</sup> = a<sup>2</sup> ± 2ab + b<sup>2</sup>' } },
        { say: '2x a négyzeten az 4x négyzet. 2-szer 2x-szer 3 az 12x. 3 a négyzeten az 9.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '(2x)<sup>2</sup> + 2 · 2x · 3 + 3<sup>2</sup> = <b>4x<sup>2</sup> + 12x + 9</b>' } },
        { say: 'A b)-nél különbség van, ezért a középső tag negatív. 3x a négyzeten az 9x négyzet. 2-szer 3x-szer 4 az 24x, mínusszal. 4 a négyzeten 16, és az pozitív!',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '(3x)<sup>2</sup> − 2 · 3x · 4 + 4<sup>2</sup> = <b>9x<sup>2</sup> − 24x + 16</b>' } },
        { say: 'A leggyakoribb hiba: elfelejteni a középső tagot, és csak 9x négyzet mínusz 16-ot írni. Vagy 9x négyzet helyett 3x négyzetet.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>9x<sup>2</sup> − 16</s>     <s>3x<sup>2</sup> − 24x + 16</s>' } },
        { say: 'Tehát: 4x négyzet plusz 12x plusz 9, és 9x négyzet mínusz 24x plusz 16.',
          show: { t: 'valasz', html: 'a)  <b>4x<sup>2</sup> + 12x + 9</b>      b)  <b>9x<sup>2</sup> − 24x + 16</b>' } },
      ],
    },

    // 4 ------------------------------------------------------------------ 3. feladat
    {
      kicker: 'Nevezetes azonosságok',
      title: '3. feladat: Összeg és különbség',
      steps: [
        { say: 'Harmadik feladat. Végezd el a szorzásokat a lehető legrövidebben!',
          show: { t: 'feladat', n: 3, szint: 1, html: 'a)  (4x + 5)(4x − 5)          b)  (5x − 2y)(5x + 2y)' } },
        SZUNET(),
        { say: 'Mindkettő egy összeg és egy különbség szorzata, ugyanazokkal a tagokkal. Ez a négyzetek különbsége: a négyzet mínusz b négyzet.',
          show: { t: 'line', tone: 'amber', icon: '💡', html: '(a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup>' } },
        { say: 'Az a): 4x a négyzeten 16x négyzet, 5 a négyzeten 25.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '(4x)<sup>2</sup> − 5<sup>2</sup> = <b>16x<sup>2</sup> − 25</b>' } },
        { say: 'A b): a sorrend mindegy, a különbség a második tagot vonja ki. 5x a négyzeten 25x négyzet, 2y a négyzeten 4y négyzet.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '(5x)<sup>2</sup> − (2y)<sup>2</sup> = <b>25x<sup>2</sup> − 4y<sup>2</sup></b>' } },
        { say: 'Itt nincs középső tag, mert a két vegyes szorzat kiejti egymást.',
          show: { t: 'valasz', html: 'a)  <b>16x<sup>2</sup> − 25</b>      b)  <b>25x<sup>2</sup> − 4y<sup>2</sup></b>' } },
      ],
    },

    // 5 ------------------------------------------------------------------ 4. feladat
    {
      kicker: 'Nevezetes azonosságok',
      title: '4. feladat: Mi hiányzik?',
      steps: [
        { say: 'Negyedik feladat. Mi kerül a pontozott helyre, hogy az egyenlőség igaz legyen?',
          show: { t: 'feladat', n: 4, szint: 2, html: 'a)  9x<sup>2</sup> + . . . + 25 = (3x + 5)<sup>2</sup>          b)  x<sup>2</sup> − . . . + 49 = (x − 7)<sup>2</sup>\nc)  . . . − 12x + 4 = (3x − 2)<sup>2</sup>' } },
        SZUNET(),
        { say: 'Az a)-nál a hiányzó tag a középső, a 2ab. 2-szer 3x-szer 5, az 30x.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '2 · 3x · 5 = <b>30x</b>' } },
        { say: 'A b)-nél is a középső tag hiányzik: 2-szer x-szer 7, az 14x.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '2 · x · 7 = <b>14x</b>' } },
        { say: 'A c)-nél az első tag hiányzik: 3x a négyzeten, az 9x négyzet. Ellenőrzés: 2-szer 3x-szer 2 az valóban 12x, és 2 a négyzeten 4.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '(3x)<sup>2</sup> = <b>9x<sup>2</sup></b>      2 · 3x · 2 = 12x ✓' } },
        { say: 'Tehát: 30x, 14x és 9x négyzet.',
          show: { t: 'valasz', html: 'a)  <b>30x</b>      b)  <b>14x</b>      c)  <b>9x<sup>2</sup></b>' } },
      ],
    },

    // 6 ------------------------------------------------------------------ 5. feladat
    {
      kicker: 'Fejszámolás',
      title: '5. feladat: Számolj fejben!',
      steps: [
        { say: 'Ötödik feladat. Számold ki fejben, a nevezetes azonosságok segítségével!',
          show: { t: 'feladat', n: 5, szint: 2, html: 'Számold ki fejben!\na)  52 · 48          b)  103 · 97          c)  65<sup>2</sup> − 35<sup>2</sup>' } },
        SZUNET(),
        { say: 'Az a): az 52 az 50 plusz 2, a 48 az 50 mínusz 2. Ez összeg és különbség szorzata: 50 a négyzeten mínusz 2 a négyzeten, az 2500 mínusz 4, vagyis 2496.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '(50 + 2)(50 − 2) = 2500 − 4 = <b>2496</b>' } },
        { say: 'A b): 100 plusz 3, szorozva 100 mínusz 3-mal. 10 000 mínusz 9, az 9991.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '(100 + 3)(100 − 3) = 10 000 − 9 = <b>9991</b>' } },
        { say: 'A c): most visszafelé használjuk az azonosságot! A négyzetek különbsége egyenlő az összeg és a különbség szorzatával. 65 plusz 35 az 100, 65 mínusz 35 az 30. 100-szor 30 az 3000.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '65<sup>2</sup> − 35<sup>2</sup> = (65 + 35)(65 − 35) = 100 · 30 = <b>3000</b>' } },
        { say: 'Tehát: 2496, 9991 és 3000. Számológép nélkül, fejben!',
          show: { t: 'valasz', html: 'a)  <b>2496</b>      b)  <b>9991</b>      c)  <b>3000</b>   ⚡' } },
      ],
    },

    // 7 ------------------------------------------------------------------ 6. feladat
    {
      kicker: 'Szorzattá alakítás',
      title: '6. feladat: Alakítsd szorzattá!',
      steps: [
        { say: 'Hatodik feladat. Most visszafelé dolgozunk: alakítsd szorzattá ezeket a kifejezéseket!',
          show: { t: 'feladat', n: 6, szint: 2, html: 'Alakítsd szorzattá!\na)  x<sup>2</sup> − 81          b)  4x<sup>2</sup> − 49          c)  x<sup>2</sup> − 14x + 49' } },
        SZUNET(),
        { say: 'Az a): két négyzet különbsége. Az x négyzet az x négyzete, a 81 a 9 négyzete. Tehát x plusz 9, szorozva x mínusz 9-cel.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: 'x<sup>2</sup> − 9<sup>2</sup> = <b>(x + 9)(x − 9)</b>' } },
        { say: 'A b): a 4x négyzet a 2x négyzete, a 49 a 7 négyzete. Tehát 2x plusz 7, szorozva 2x mínusz 7-tel.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '(2x)<sup>2</sup> − 7<sup>2</sup> = <b>(2x + 7)(2x − 7)</b>' } },
        { say: 'A c)-nél három tag van. Az x négyzet és a 49 négyzetszám, és a középső tag pont 2-szer x-szer 7. Ez egy teljes négyzet: x mínusz 7 a négyzeten.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: 'x<sup>2</sup> − 2 · x · 7 + 7<sup>2</sup> = <b>(x − 7)<sup>2</sup></b>' } },
        { say: 'Vigyázz: az x négyzet plusz 81 nem alakítható így szorzattá! Csak a különbség működik.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>x<sup>2</sup> + 81 = (x + 9)(x − 9)</s>     csak <b>különbségre</b> igaz!' } },
        { say: 'Tehát: x plusz 9-szer x mínusz 9, 2x plusz 7-szer 2x mínusz 7, és x mínusz 7 a négyzeten.',
          show: { t: 'valasz', html: '(x + 9)(x − 9)      (2x + 7)(2x − 7)      (x − 7)<sup>2</sup>' } },
      ],
    },

    // 8 ------------------------------------------------------------------ 7. feladat
    {
      kicker: 'Összevonás',
      title: '7. feladat: Egyszerűsíts!',
      steps: [
        { say: 'Most jönnek a nehezebbek! Hetedik feladat. Végezd el a műveleteket, és egyszerűsíts!',
          show: { t: 'feladat', n: 7, szint: 3, html: 'a)  (x + 3)<sup>2</sup> − (x − 3)<sup>2</sup>          b)  (2x − 1)(x + 4) − (x + 2)<sup>2</sup>' } },
        SZUNET(),
        { say: 'Az a): az első négyzet x négyzet plusz 6x plusz 9. A második x négyzet mínusz 6x plusz 9. A második előtt mínusz áll, ezért zárójelben hagyjuk!',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '(x<sup>2</sup> + 6x + 9) − (x<sup>2</sup> − 6x + 9)' } },
        { say: 'A zárójel felbontásakor minden előjel megfordul: x négyzet plusz 6x plusz 9 mínusz x négyzet plusz 6x mínusz 9. Ami marad: 12x.',
          show: { t: 'line', tone: 'blue', icon: '=', html: 'x<sup>2</sup> + 6x + 9 − x<sup>2</sup> + 6x − 9 = <b>12x</b>' } },
        { say: 'A b): az első szorzat 2x négyzet plusz 8x mínusz x mínusz 4, vagyis 2x négyzet plusz 7x mínusz 4. A négyzet: x négyzet plusz 4x plusz 4.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '(2x<sup>2</sup> + 7x − 4) − (x<sup>2</sup> + 4x + 4)' } },
        { say: 'Kivonjuk: 2x négyzet mínusz x négyzet az x négyzet, 7x mínusz 4x az 3x, mínusz 4 mínusz 4 az mínusz 8.',
          show: { t: 'line', tone: 'indigo', icon: '=', html: '= <b>x<sup>2</sup> + 3x − 8</b>' } },
        { say: 'A tipikus hiba: a mínusz jel után zárójel nélkül írni a négyzetet. Akkor csak az első tag előjele fordul meg, és rossz lesz az eredmény!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>… − x<sup>2</sup> + 4x + 4</s>     a kifejtett négyzetet <b>zárójelbe</b> tedd!' } },
        { say: 'Tehát az a) 12x, a b) x négyzet plusz 3x mínusz 8.',
          show: { t: 'valasz', html: 'a)  <b>12x</b>      b)  <b>x<sup>2</sup> + 3x − 8</b>' } },
      ],
    },

    // 9 ------------------------------------------------------------------ 8. feladat
    {
      kicker: 'Alkalmazás',
      title: '8. feladat: A megnövelt négyzet',
      steps: [
        { say: 'És az utolsó feladat. Egy négyzet oldala x centiméter. Megnöveljük az oldalát 4 centiméterrel. Mennyivel nő a területe? Bónusz: egyszerűsítsd az x négyzet mínusz 25 per x mínusz 5 törtet!',
          show: { t: 'feladat', n: 8, szint: 3, html: 'Egy négyzet oldala <b>x</b> cm. Az oldalát <b>4 cm-rel</b> megnöveljük. 🟦\nMennyivel nő a <b>területe</b>?\nBónusz:  (x<sup>2</sup> − 25) / (x − 5) = ?   (x ≠ 5)' } },
        SZUNET(),
        { say: 'A régi terület x négyzet. Az új oldal x plusz 4, tehát az új terület x plusz 4 a négyzeten.',
          show: { t: 'line', tone: 'blue', icon: '1', html: 'régi: x<sup>2</sup>        új: (x + 4)<sup>2</sup> = x<sup>2</sup> + 8x + 16' } },
        { say: 'A növekmény a kettő különbsége: x négyzet plusz 8x plusz 16, mínusz x négyzet. Marad 8x plusz 16.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '(x<sup>2</sup> + 8x + 16) − x<sup>2</sup> = <b>8x + 16</b>' } },
        { say: 'Sokan azt mondják, hogy 16-tal nő, mert 4 a négyzeten 16. De ott van a két keskeny téglalap is, egyenként 4x területtel!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>16 cm<sup>2</sup></s>     ott a két 4 · x-es csík is: 2 · 4x = 8x' } },
        { say: 'A bónusz: a számláló két négyzet különbsége, x plusz 5-ször x mínusz 5. Az x mínusz 5-tel egyszerűsítünk, marad x plusz 5.',
          show: { t: 'line', tone: 'cyan', icon: '★', html: '(x + 5)(x − 5) / (x − 5) = <b>x + 5</b>' } },
        { say: 'Tehát a terület 8x plusz 16 négyzetcentiméterrel nő, a bónusz eredménye x plusz 5.',
          show: { t: 'valasz', html: '<b>8x + 16</b> cm<sup>2</sup>-rel nő      bónusz:  <b>x + 5</b>' } },
      ],
    },

    // 10 ----------------------------------------------------------------- összefoglalás + házi kihívás
    {
      kicker: 'Összefoglalás',
      title: 'Mit gyakoroltunk?',
      steps: [
        { say: 'Ügyesek voltatok! Nézzük, mit gyakoroltunk.' },
        { say: 'Két kéttagú szorzatánál minden tagot minden taggal szorzunk: 4 szorzat, aztán összevonás.',
          show: { t: 'line', tone: 'amber', icon: '1', html: '(x − 7)(x − 2) = x<sup>2</sup> − 9x + 14' } },
        { say: 'A kéttagú négyzeténél ne felejtsd a középső tagot, a 2ab-t!',
          show: { t: 'line', tone: 'green', icon: '2', html: '(3x − 4)<sup>2</sup> = 9x<sup>2</sup> <b>− 24x</b> + 16' } },
        { say: 'Az azonosságok visszafelé is működnek: szorzattá alakításra és fejszámolásra.',
          show: { t: 'line', tone: 'purple', icon: '3', html: '65<sup>2</sup> − 35<sup>2</sup> = 100 · 30;    x<sup>2</sup> − 81 = (x + 9)(x − 9)' } },
        { say: 'És végül a beígért kihívás! Egyszerűsítsd: x négyzet plusz 6x plusz 9, per x plusz 3. Oldd meg, és ellenőrizd a DiákZóna kvízében! Sziasztok!',
          show: { t: 'feladat', cim: '🏆 Házi kihívás', szint: 3, tone: 'purple', html: 'Egyszerűsítsd:   (x<sup>2</sup> + 6x + 9) / (x + 3) = ?     (x ≠ −3)' } },
      ],
    },
  ],
};
