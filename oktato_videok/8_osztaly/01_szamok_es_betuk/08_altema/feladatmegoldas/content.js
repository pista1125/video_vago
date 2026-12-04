// 8. osztály · I. Számok és betűk · 8. Számok négyzetgyöke · FELADATMEGOLDÁS
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/szamok-negyzetgyoke (SquareRootsQuiz.tsx)
// Párja: ../tananyag (a tananyagvideó). Ennek a példáit itt nem ismételjük
// (√3600, √2 · √18, √(25/81), √0,09, √(9 + 16), √50, √72, √48, 3√5 = √45, 3√5 vs 2√11, √20, a szoba, √75).
//
// Egy feladat menete: feladatkártya (feladat) → ⏸ szünet (szunet + a lépésen pause: 5 → a gép 5 mp csendet tesz a hangba)
//   → megoldás lépésenként → válasz (valasz) → tipikus hiba (áthúzva).
// A dia hangfájlja: NN.mp3 (NN = a dia sorszáma), az 1. dia a kamerás bevezető (01.mp4).

const PAUSE = 5;
const SZUNET = (say) => ({ say: say || 'Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: PAUSE,
  show: { t: 'szunet', sec: PAUSE } });

module.exports = {
  id: '8_08_szamok_negyzetgyoke_feladatmegoldas',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Számok négyzetgyöke – feladatmegoldás',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamerába, 01.mp4); a feliratok a kép jobb oldalán jelennek meg
  bevezeto: [
    { say: 'Sziasztok! István vagyok. Az előző videóban megtanultuk a gyökvonás azonosságait, a kiemelést a gyökjel elé, a becslést, és megismertük az irracionális számokat. Most gyakorolunk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Nyolc feladat jön, egyre nehezebbek. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg először egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Gyököket számolunk az azonosságokkal, kiemelünk és összevonunk, összehasonlítunk, és a végén egy nevezetes azonosság is előkerül.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Azonosságok', szo: 'azonosságokkal' },
        { html: 'Kiemelés, összevonás', szo: 'kiemelünk' },
        { html: 'Összehasonlítás', szo: 'összehasonlítunk' },
        { html: 'Irracionális számok', szo: 'nevezetes' }] } },
    { say: 'A végén egy kihívás-feladat is vár rátok. Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.3 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------ kamerás bevezető
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 8. lecke', title: 'Számok négyzetgyöke – feladatmegoldás', steps: [] },

    // 2 ------------------------------------------------------------------ 1. feladat
    {
      kicker: 'Azonosságok',
      title: '1. feladat: Számold ki!',
      steps: [
        { say: 'Kezdjük egy bemelegítővel! Négy gyökös kifejezés, használd az azonosságokat!',
          show: { t: 'feladat', n: 1, szint: 1, html: 'a)  √289       b)  √(64/121)       c)  √12 · √3       d)  √80 : √5' } },
        SZUNET(),
        { say: 'Az a): 17-szer 17 az 289. Tehát a gyöke 17.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '√289 = <b>17</b>     (17<sup>2</sup> = 289)' } },
        { say: 'A b): tört gyöke a számláló gyöke osztva a nevező gyökével: 8 per 11.',
          show: { t: 'line', tone: 'blue', icon: 'b', html: '√(64/121) = √64 / √121 = <b>8/11</b>' } },
        { say: 'A c): a 12 gyöke nem szép szám, de összeszorozhatjuk őket egy gyökjel alatt! 12-szer 3 az 36, és ennek a gyöke 6.',
          show: { t: 'line', tone: 'indigo', icon: 'c', html: '√12 · √3 = √(12 · 3) = √36 = <b>6</b>' } },
        { say: 'A d): ugyanígy osztásnál: 80 osztva 5-tel az 16, a gyöke 4.',
          show: { t: 'line', tone: 'indigo', icon: 'd', html: '√80 : √5 = √(80 : 5) = √16 = <b>4</b>' } },
        { say: 'Tehát: 17, 8 per 11, 6 és 4.',
          show: { t: 'valasz', html: 'a)  <b>17</b>     b)  <b>8/11</b>     c)  <b>6</b>     d)  <b>4</b>' } },
      ],
    },

    // 3 ------------------------------------------------------------------ 2. feladat
    {
      kicker: 'Kiemelés',
      title: '2. feladat: Emeld ki a gyökjel elé!',
      steps: [
        { say: 'Második feladat. Hozd a legegyszerűbb alakra: emelj ki a gyökjel elé, amennyit csak lehet!',
          show: { t: 'feladat', n: 2, szint: 1, html: 'Emelj ki a gyökjel elé!\na)  √108          b)  √300          c)  √98' } },
        SZUNET(),
        { say: 'Az a): keressük a 108 legnagyobb négyzetszám osztóját. A 108 egyenlő 36-szor 3. A 36 gyöke 6, tehát 6 gyök 3.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '√108 = √(36 · 3) = <b>6√3</b>' } },
        { say: 'A b): a 300 egyenlő 100-szor 3, tehát 10 gyök 3.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '√300 = √(100 · 3) = <b>10√3</b>' } },
        { say: 'A c): a 98 egyenlő 49-szer 2, tehát 7 gyök 2.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '√98 = √(49 · 2) = <b>7√2</b>' } },
        { say: 'A tipikus hiba az a)-nál: 108 egyenlő 4-szer 27, és kész, 2 gyök 27. De a 27-ben még van egy 9-es! Mindig a legnagyobb négyzetszámot keresd.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>√108 = 2√27</s>     a 27 = 9 · 3, ebből még kiemelhető!' } },
        { say: 'Tehát: 6 gyök 3, 10 gyök 3 és 7 gyök 2.',
          show: { t: 'valasz', html: 'a)  <b>6√3</b>      b)  <b>10√3</b>      c)  <b>7√2</b>' } },
      ],
    },

    // 4 ------------------------------------------------------------------ 3. feladat
    {
      kicker: 'Összevonás',
      title: '3. feladat: Vond össze!',
      steps: [
        { say: 'Harmadik feladat. Vond össze ezeket a kifejezéseket! A b)-nél és a c)-nél előbb ki kell emelni.',
          show: { t: 'feladat', n: 3, szint: 2, html: 'a)  2√3 + 5√3 − √3          b)  √20 + √45          c)  √50 + √18 − √8' } },
        SZUNET(),
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: 'Összevonás',
      title: 'Megoldás: vond össze!',
      steps: [
        { say: 'Az azonos gyökös tagokat úgy vonjuk össze, mint a betűs kifejezéseket: a gyök 3 olyan, mint egy x. 2 plusz 5 mínusz 1, az 6.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '(2 + 5 − 1)√3 = <b>6√3</b>      (mint 2x + 5x − x = 6x)' } },
        { say: 'A b)-nél a gyök 20 és a gyök 45 nem vonható össze, amíg ki nem emelünk. A 20 egyenlő 4-szer 5, a 45 egyenlő 9-szer 5. Így 2 gyök 5 plusz 3 gyök 5, az 5 gyök 5.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '√20 + √45 = 2√5 + 3√5 = <b>5√5</b>' } },
        { say: 'A c)-nél: 50 az 25-ször 2, 18 az 9-szer 2, 8 az 4-szer 2. Mindhárom gyök 2-es lesz: 5 plusz 3 mínusz 2, az 6 gyök 2.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '5√2 + 3√2 − 2√2 = <b>6√2</b>' } },
        { say: 'A tipikus hiba: a gyökjel alatti számokat összeadni. A 20 gyöke plusz a 45 gyöke nem a 65 gyöke!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>√20 + √45 = √65</s>' } },
        { say: 'Tehát: 6 gyök 3, 5 gyök 5 és 6 gyök 2.',
          show: { t: 'valasz', html: 'a)  <b>6√3</b>      b)  <b>5√5</b>      c)  <b>6√2</b>' } },
      ],
    },

    // 6 ------------------------------------------------------------------ 4. feladat
    {
      kicker: 'Bevitel a gyökjel alá',
      title: '4. feladat: Melyik a nagyobb?',
      steps: [
        { say: 'Negyedik feladat. Melyik a nagyobb: 4 gyök 2 vagy 3 gyök 3? És a négy szám közül melyik a legnagyobb?',
          show: { t: 'feladat', n: 4, szint: 2, html: 'a)  Melyik a nagyobb:   4√2   vagy   3√3 ?\nb)  Melyik a legnagyobb:   5√3,   6√2,   3√7,   2√15 ?' } },
        SZUNET(),
        { say: 'A trükk: vigyük be a számot a gyökjel alá! Ilyenkor a számot négyzetre emeljük. 4 gyök 2: 16-szor 2, az gyök 32. 3 gyök 3: 9-szer 3, az gyök 27.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '4√2 = √(16 · 2) = √32        3√3 = √(9 · 3) = √27' } },
        { say: 'A 32 nagyobb, mint a 27, ezért a 4 gyök 2 a nagyobb.',
          show: { t: 'line', tone: 'blue', icon: '>', html: '√32 > √27   ⟹   <b>4√2 > 3√3</b>' } },
        { say: 'A b)-nél mind a négyet bevisszük: 25-ször 3 az 75, 36-szor 2 az 72, 9-szer 7 az 63, 4-szer 15 az 60.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '5√3 = √75     6√2 = √72     3√7 = √63     2√15 = √60' } },
        { say: 'A legnagyobb a gyök 75, vagyis az 5 gyök 3.',
          show: { t: 'valasz', html: 'a)  <b>4√2</b>      b)  <b>5√3</b>  (= √75)' } },
        { say: 'Vigyázz: nem az számít, melyik szám áll elöl, vagy melyik áll a gyökjel alatt! Csak bevitel után lehet összehasonlítani.',
          show: { t: 'note', html: 'Összehasonlításhoz: vidd be <b>a gyökjel alá</b>!' } },
      ],
    },

    // 7 ------------------------------------------------------------------ 5. feladat
    {
      kicker: 'Négyzetre emelés',
      title: '5. feladat: Négyzetre emelés',
      steps: [
        { say: 'Ötödik feladat. Számold ki a 2 gyök 5 négyzetét! És mennyi 3 gyök 2 négyzete mínusz 2 gyök 3 négyzete?',
          show: { t: 'feladat', n: 5, szint: 2, html: 'a)  (2√5)<sup>2</sup>          b)  (3√2)<sup>2</sup> − (2√3)<sup>2</sup>' } },
        SZUNET(),
        { say: 'Az a): szorzatot úgy emelünk négyzetre, hogy minden tényezőt négyzetre emelünk. 2 a négyzeten 4, a gyök 5 négyzete 5. 4-szer 5 az 20.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '(2√5)<sup>2</sup> = 2<sup>2</sup> · (√5)<sup>2</sup> = 4 · 5 = <b>20</b>' } },
        { say: 'Sokan elfelejtik a 2-t is négyzetre emelni, és 10-et kapnak. Ez rossz!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>(2√5)<sup>2</sup> = 2 · 5 = 10</s>' } },
        { say: 'A b): 3 gyök 2 négyzete 9-szer 2, az 18. 2 gyök 3 négyzete 4-szer 3, az 12. A különbség 6.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '9 · 2 − 4 · 3 = 18 − 12 = <b>6</b>' } },
        { say: 'Tehát az a) 20, a b) 6.',
          show: { t: 'valasz', html: 'a)  <b>20</b>      b)  <b>6</b>' } },
      ],
    },

    // 8 ------------------------------------------------------------------ 6. feladat
    {
      kicker: 'Irracionális számok',
      title: '6. feladat: Racionális vagy irracionális?',
      steps: [
        { say: 'Hatodik feladat. Melyik irracionális ezek közül: a 16 gyöke, a 25 kilenced gyöke, a 8 gyöke, vagy a 0,04 gyöke?',
          show: { t: 'feladat', n: 6, szint: 2, html: 'Melyik <b>irracionális</b>?\n√16          √(25/9)          √8          √0,04' } },
        SZUNET(),
        { say: 'A 16 gyöke 4. Ez egész szám, tehát racionális.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '√16 = 4', badge: 'Racionális' } },
        { say: 'A 25 kilenced gyöke 5 harmad. Ez tört, tehát racionális.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '√(25/9) = 5/3', badge: 'Racionális' } },
        { say: 'A 8 gyöke 2 gyök 2. A gyök 2 végtelen, nem szakaszos tizedestört, tehát ez irracionális.',
          show: { t: 'line', tone: 'purple', icon: '!', html: '√8 = 2√2 = 2,828…', badge: 'Irracionális' } },
        { say: 'A 0,04 gyöke 0,2. Ez véges tizedestört, tehát racionális.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '√0,04 = 0,2', badge: 'Racionális' } },
        { say: 'Tehát csak a 8 gyöke irracionális. Jegyezd meg: egy szám gyöke akkor racionális, ha a szám egy racionális szám négyzete.',
          show: { t: 'valasz', html: 'Csak a  <b>√8</b>  irracionális.' } },
      ],
    },

    // 9 ------------------------------------------------------------------ 7. feladat
    {
      kicker: 'Nevezetes azonosság',
      title: '7. feladat: Szorozz gyökökkel!',
      steps: [
        { say: 'Most jönnek a nehezebbek! Hetedik feladat. Számold ki: gyök 7 plusz gyök 2, szorozva gyök 7 mínusz gyök 2-vel. És gyök 2 szorozva a zárójellel: gyök 8 plusz gyök 18.',
          show: { t: 'feladat', n: 7, szint: 3, html: 'a)  (√7 + √2) · (√7 − √2)          b)  √2 · (√8 + √18)' } },
        SZUNET(),
        { say: 'Az a)-nál minden tagot minden taggal szorzunk. Gyök 7-szer gyök 7 az 7. Gyök 7-szer mínusz gyök 2 az mínusz gyök 14. Gyök 2-ször gyök 7 az plusz gyök 14. Gyök 2-ször mínusz gyök 2 az mínusz 2.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '7 − √14 + √14 − 2' } },
        { say: 'A két gyök 14 kiesik! Marad 7 mínusz 2, az 5. Ez a nevezetes azonosság: a négyzetek különbsége.',
          show: { t: 'line', tone: 'blue', icon: '=', html: '7 − 2 = <b>5</b>      (a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup>' } },
        { say: 'A b)-nél bontsuk fel a zárójelet: gyök 2-ször gyök 8 az gyök 16, gyök 2-ször gyök 18 az gyök 36.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '√2 · √8 + √2 · √18 = √16 + √36' } },
        { say: 'Ezek már szép számok: 4 plusz 6, az 10.',
          show: { t: 'line', tone: 'indigo', icon: '=', html: '4 + 6 = <b>10</b>' } },
        { say: 'Tehát mindkét eredmény egész szám: 5 és 10. A gyökök eltűntek!',
          show: { t: 'valasz', html: 'a)  <b>5</b>      b)  <b>10</b>' } },
      ],
    },

    // 10 ----------------------------------------------------------------- 8. feladat
    {
      kicker: 'Becslés',
      title: '8. feladat: Becsülj és számolj!',
      steps: [
        { say: 'És az utolsó feladat. Az a): melyik két szomszédos egész szám közé esik a 2 gyök 10? A b): mennyi a gyök 2,5 szorozva gyök 10-zel?',
          show: { t: 'feladat', n: 8, szint: 3, html: 'a)  Mely szomszédos egészek közé esik  <b>2√10</b> ?\nb)  √2,5 · √10 = ?' } },
        SZUNET(),
        { say: 'Az a)-nál vigyük be a 2-t a gyökjel alá: 4-szer 10, az gyök 40.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '2√10 = √(4 · 10) = √40' } },
        { say: 'A 40 a 36 és a 49 között van. Tehát a gyöke 6 és 7 között.',
          show: { t: 'line', tone: 'blue', icon: '=', html: '36 < 40 < 49   ⟹   <b>6 < 2√10 < 7</b>' } },
        { say: 'Aki csak a gyök 10-et becsülte, az 3 és 4 közé tette, de utána elfelejtette megszorozni 2-vel! A 2 gyök 10 körülbelül 6,3.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>3 és 4 között</s>     az a √10 lenne, nem a 2√10' } },
        { say: 'A b): tizedestört a gyökjel alatt, ne ijedj meg! Vonjuk össze egy gyökjel alá: 2,5-ször 10 az 25, és a gyöke 5.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '√2,5 · √10 = √(2,5 · 10) = √25 = <b>5</b>' } },
        { say: 'Tehát az a) 6 és 7 között, a b) 5.',
          show: { t: 'valasz', html: 'a)  <b>6</b> és <b>7</b> között      b)  <b>5</b>' } },
      ],
    },

    // 11 ----------------------------------------------------------------- összefoglalás + házi kihívás
    {
      kicker: 'Összefoglalás',
      title: 'Mit gyakoroltunk?',
      steps: [
        { say: 'Ügyesek voltatok! Nézzük, mit gyakoroltunk.' },
        { say: 'Szorzatnál és hányadosnál egy gyökjel alá vonhatjuk a számokat, összegnél nem!',
          show: { t: 'line', tone: 'amber', icon: '1', html: '√12 · √3 = √36 = 6,   de  <s>√20 + √45 = √65</s>' } },
        { say: 'Kiemelésnél a legnagyobb négyzetszám osztót keresd, összevonni csak az azonos gyökös tagokat lehet.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>√108 = 6√3</b>;   2√5 + 3√5 = 5√5' } },
        { say: 'Összehasonlításnál és becslésnél vidd be a számot a gyökjel alá!',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>4√2 = √32</b>,   2√10 = √40' } },
        { say: 'És végül a beígért kihívás! Hozd a legegyszerűbb alakra: gyök 200 mínusz gyök 32. Oldd meg, és ellenőrizd a DiákZóna kvízében! Sziasztok!',
          show: { t: 'feladat', cim: '🏆 Házi kihívás', szint: 3, tone: 'purple', html: 'Hozd a legegyszerűbb alakra:\n√200 − √32 = ?' } },
      ],
    },
  ],
};
