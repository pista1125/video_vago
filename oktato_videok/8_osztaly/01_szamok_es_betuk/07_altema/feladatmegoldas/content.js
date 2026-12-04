// 8. osztály · I. Számok és betűk · 7. A négyzetgyök fogalma · FELADATMEGOLDÁS
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/a-negyzetgyok-fogalma (SqrtConceptQuiz.tsx)
// Párja: ../tananyag (a tananyagvideó). Ennek a példáit itt nem ismételjük
// (√25, √9, √100, √0,25, √(4/9), 49 m²-es ágyás, x² = 25, √(−4), (√7)², √((−5)²), √16 = ±4, √(−9), (√5)²).
//
// Egy feladat menete: feladatkártya (feladat) → ⏸ szünet (szunet + a lépésen pause: 5 → a gép 5 mp csendet tesz a hangba)
//   → megoldás lépésenként → válasz (valasz) → tipikus hiba (áthúzva).
// A dia hangfájlja: NN.mp3 (NN = a dia sorszáma), az 1. dia a kamerás bevezető (01.mp4).

const PAUSE = 5;
const SZUNET = (say) => ({ say: say || 'Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: PAUSE,
  show: { t: 'szunet', sec: PAUSE } });

module.exports = {
  id: '8_07_a_negyzetgyok_fogalma_feladatmegoldas',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'A négyzetgyök fogalma – feladatmegoldás',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamerába, 01.mp4); a feliratok a kép jobb oldalán jelennek meg
  bevezeto: [
    { say: 'Sziasztok! István vagyok. Az előző videóban megtanultuk, mi a négyzetgyök, miért nem negatív soha, és hogy negatív szám alatt nincs gyök. Most gyakorolunk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Nyolc feladat jön, egyre nehezebbek. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg először egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Gyököt vonunk egész számokból és tizedestörtekből, megnézzük, mikor van értelme a gyöknek, becslünk, és a végén egy gyökös egyenletet is megoldunk.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Gyökvonás', szo: 'gyököt' },
        { html: 'Mikor értelmezett?', szo: 'értelme' },
        { html: 'Becslés', szo: 'becslünk' },
        { html: 'Gyökös egyenlet', szo: 'egyenletet' }] } },
    { say: 'A végén egy kihívás-feladat is vár rátok. Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.3 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------ kamerás bevezető
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 7. lecke', title: 'A négyzetgyök fogalma – feladatmegoldás', steps: [] },

    // 2 ------------------------------------------------------------------ 1. feladat
    {
      kicker: 'Gyökvonás',
      title: '1. feladat: Melegítsünk be!',
      steps: [
        { say: 'Kezdjük egy bemelegítővel! Számold ki ezt a két kifejezést! Figyelj a b)-re!',
          show: { t: 'feladat', n: 1, szint: 1, html: 'a)  √121 − √36          b)  √(100 − 64)' } },
        SZUNET(),
        { say: 'Az a): 11-szer 11 az 121, tehát a gyöke 11. 6-szor 6 az 36, a gyöke 6. A különbség 5.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '√121 − √36 = 11 − 6 = <b>5</b>' } },
        { say: 'A b)-nél a gyökjel alatt egy egész kivonás áll. Ilyenkor először azt számoljuk ki! 100 mínusz 64 az 36, és ennek a gyöke 6.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '√(100 − 64) = √36 = <b>6</b>' } },
        { say: 'A tipikus hiba: külön gyököt vonni, 10 mínusz 8, az 2. De különbségből nem lehet tagonként gyököt vonni!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>√100 − √64 = 10 − 8 = 2</s>' } },
        { say: 'Tehát az a) 5, a b) 6.',
          show: { t: 'valasz', html: 'a)  <b>5</b>      b)  <b>6</b>' } },
      ],
    },

    // 3 ------------------------------------------------------------------ 2. feladat
    {
      kicker: 'Gyökvonás',
      title: '2. feladat: Tizedestörtek gyöke',
      steps: [
        { say: 'Második feladat. Vonj gyököt ezekből a tizedestörtekből!',
          show: { t: 'feladat', n: 2, szint: 1, html: 'a)  √0,09          b)  √0,0004          c)  √1,44' } },
        SZUNET(),
        { say: 'Az a): melyik szám négyzete 0,09? A 0,3, mert 0,3-szor 0,3 az 0,09.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '√0,09 = <b>0,3</b>     mert 0,3<sup>2</sup> = 0,09' } },
        { say: 'A b): 0,02, mert 0,02 a négyzeten 0,0004. Itt sokan 0,2-t mondanak, de 0,2 a négyzeten csak 0,04!',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '√0,0004 = <b>0,02</b>     (<s>0,2</s>:  0,2<sup>2</sup> = 0,04)' } },
        { say: 'A c): 1,2, mert 12-szer 12 az 144, és 1,2-szer 1,2 az 1,44.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '√1,44 = <b>1,2</b>     mert 1,2<sup>2</sup> = 1,44' } },
        { say: 'Egy hasznos szabály: a gyök feleannyi tizedesjegyű, mint a szám. A 0,0004 négy jegy, a gyöke, a 0,02 kettő.',
          show: { t: 'note', html: 'A gyöknek <b>feleannyi</b> tizedesjegye van!' } },
        { say: 'Tehát: 0,3, 0,02 és 1,2.',
          show: { t: 'valasz', html: 'a)  <b>0,3</b>      b)  <b>0,02</b>      c)  <b>1,2</b>' } },
      ],
    },

    // 4 ------------------------------------------------------------------ 3. feladat
    {
      kicker: 'Négyzet és gyök',
      title: '3. feladat: Négyzet és gyök együtt',
      steps: [
        { say: 'Harmadik feladat. Itt a négyzetre emelés és a gyökvonás együtt szerepel. Figyelj a sorrendre és az előjelekre!',
          show: { t: 'feladat', n: 3, szint: 2, html: 'a)  √((−9)<sup>2</sup>)          b)  (√17)<sup>2</sup>\nc)  √((−12)<sup>2</sup>) + √(12<sup>2</sup>)          d)  √((−5)<sup>2</sup>) − (√5)<sup>2</sup>' } },
        SZUNET(),
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: 'Négyzet és gyök',
      title: 'Megoldás: négyzet és gyök együtt',
      steps: [
        { say: 'Az a): először a négyzetre emelés: mínusz 9 a négyzeten az 81. Az 81 gyöke 9. A gyök sosem negatív!',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '√((−9)<sup>2</sup>) = √81 = <b>9</b>      (<s>−9</s>)' } },
        { say: 'A b): a 17 gyöke az a szám, amelynek a négyzete 17. Tehát ha négyzetre emeljük, 17-et kapunk. Nem kell kiszámolni a gyököt!',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '(√17)<sup>2</sup> = <b>17</b>' } },
        { say: 'A c): mindkettőnél 144 kerül a gyökjel alá, mindkettő gyöke 12. Összesen 24.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '√144 + √144 = 12 + 12 = <b>24</b>' } },
        { say: 'A d): mínusz 5 a négyzeten 25, a gyöke 5. A 5 gyökének a négyzete 5. A különbség 0.',
          show: { t: 'line', tone: 'purple', icon: 'd', html: '√25 − 5 = 5 − 5 = <b>0</b>' } },
        { say: 'Röviden: egy szám négyzetének a gyöke a szám abszolútértéke.',
          show: { t: 'note', html: '√(a<sup>2</sup>) = |a|      (√a)<sup>2</sup> = a' } },
        { say: 'Tehát: 9, 17, 24 és 0.',
          show: { t: 'valasz', html: 'a)  <b>9</b>     b)  <b>17</b>     c)  <b>24</b>     d)  <b>0</b>' } },
      ],
    },

    // 6 ------------------------------------------------------------------ 4. feladat
    {
      kicker: 'Értelmezés',
      title: '4. feladat: Mikor van értelme?',
      steps: [
        { say: 'Negyedik feladat. Milyen x számokra értelmezhetők ezek a kifejezések? Emlékezz: a gyökjel alatt nem lehet negatív szám!',
          show: { t: 'feladat', n: 4, szint: 2, html: 'Milyen x-re értelmezhető?\na)  √(x − 5)       b)  √(8 − 2x)       c)  √(−x)       d)  √(x<sup>2</sup> + 9)' } },
        SZUNET(),
      ],
    },
    // 7 ------------------------------------------------------------------
    {
      kicker: 'Értelmezés',
      title: 'Megoldás: mikor van értelme?',
      steps: [
        { say: 'Az a): a gyökjel alatt álló kifejezés legyen legalább 0. x mínusz 5 nagyobb vagy egyenlő 0, tehát x legalább 5.',
          show: [{ t: 'line', tone: 'blue', icon: 'a', html: 'x − 5 ≥ 0   ⟹   <b>x ≥ 5</b>' },
            { t: 'szamegyenes', id: 'e', from: -2, to: 9, big: [0, 4, 5] },
            { t: 'do', id: 'e', szakasz: [{ a: 5, b: null, za: true, tone: 'blue', szint: 0 }] }] },
        { say: 'A b): 8 mínusz 2x legalább 0. Átrendezve 8 legalább 2x, vagyis x legfeljebb 4. Figyelj: itt balra mutat a sugár!',
          show: [{ t: 'line', tone: 'indigo', icon: 'b', html: '8 − 2x ≥ 0   ⟹   8 ≥ 2x   ⟹   <b>x ≤ 4</b>' },
            { t: 'do', id: 'e', szakasz: [{ a: null, b: 4, zb: true, tone: 'purple', szint: 1 }] }] },
        { say: 'A c) csapdás: mínusz x legyen legalább 0. Ez akkor igaz, ha x legfeljebb 0. Például x egyenlő mínusz 4-nél a gyökjel alatt plusz 4 áll! Tehát a mínusz x nem mindig negatív.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '−x ≥ 0   ⟹   <b>x ≤ 0</b>      pl. x = −4:  √(−(−4)) = √4 = 2' } },
        { say: 'A d): x a négyzeten sosem negatív, és ehhez még 9-et adunk. Ez mindig pozitív, tehát minden x-re értelmezhető.',
          show: { t: 'line', tone: 'green', icon: 'd', html: 'x<sup>2</sup> + 9 ≥ 9 > 0   ⟹   <b>minden x</b>' } },
        { say: 'Tehát: x legalább 5; x legfeljebb 4; x legfeljebb 0; és minden szám.',
          show: { t: 'valasz', html: 'x ≥ 5      x ≤ 4      x ≤ 0      minden x' } },
      ],
    },

    // 8 ------------------------------------------------------------------ 5. feladat
    {
      kicker: 'Két fontos szabály',
      title: '5. feladat: Gyök vagy egyenlet?',
      steps: [
        { say: 'Ötödik feladat. Az a): mi a különbség az x négyzet egyenlő 36 egyenlet és a 36 gyöke között? A b): egyenlő-e a 36 plusz 64 gyöke a 36 gyökének és a 64 gyökének az összegével?',
          show: { t: 'feladat', n: 5, szint: 2, html: 'a)  Oldd meg:  x<sup>2</sup> = 36.    És mennyi a  √36 ?\nb)  Igaz-e:  √(36 + 64) = √36 + √64 ?' } },
        SZUNET(),
        { say: 'Az a)-nál az egyenletnek két megoldása van, mert 6 a négyzeten és mínusz 6 a négyzeten is 36.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: 'x<sup>2</sup> = 36   ⟹   x = 6   vagy   x = −6' } },
        { say: 'A gyök viszont egyetlen szám, és sosem negatív: a 36 gyöke 6.',
          show: { t: 'line', tone: 'blue', icon: '√', html: '√36 = <b>6</b>     (<s>±6</s>)' } },
        { say: 'A b): bal oldalt először összeadunk: 100, ennek a gyöke 10. Jobb oldalt: 6 plusz 8, az 14. 10 nem egyenlő 14-gyel, tehát hamis!',
          show: { t: 'line', tone: 'red', icon: 'H', html: 'b)  √100 = 10,    de    6 + 8 = 14', badge: 'Hamis' } },
        { say: 'Tehát az egyenletnek két megoldása van, a gyök egy szám, és összegből nem lehet tagonként gyököt vonni.',
          show: { t: 'valasz', html: 'a)  x = ±6,   √36 = 6      b)  hamis:  10 ≠ 14' } },
      ],
    },

    // 9 ------------------------------------------------------------------ 6. feladat
    {
      kicker: 'Alkalmazás',
      title: '6. feladat: A négyzet kerülete',
      steps: [
        { say: 'Hatodik feladat. Egy négyzet területe 169 négyzetcentiméter. Mekkora a kerülete?',
          show: { t: 'feladat', n: 6, szint: 2, html: 'Egy négyzet területe <b>169 cm<sup>2</sup></b>.  Mekkora a <b>kerülete</b>? 🟦' } },
        SZUNET(),
        { say: 'A négyzet területe az oldal négyzete. Tehát az oldal a 169 gyöke. 13-szor 13 az 169, így az oldal 13 centiméter.',
          show: { t: 'line', tone: 'blue', icon: '1', html: 'a<sup>2</sup> = 169   ⟹   a = √169 = <b>13 cm</b>' } },
        { say: 'A kerület 4-szer az oldal: 4-szer 13, az 52 centiméter.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: 'K = 4 · a = 4 · 13 = <b>52 cm</b>' } },
        { say: 'Tehát a kerület 52 centiméter.',
          show: { t: 'valasz', html: 'K = <b>52 cm</b>' } },
        { say: 'Aki 4-szer 169-et számolt, az a területet szorozta meg, nem az oldalt. Előbb mindig az oldal kell!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>4 · 169 = 676</s>     előbb az <b>oldal</b> kell!' } },
      ],
    },

    // 10 ----------------------------------------------------------------- 7. feladat
    {
      kicker: 'Becslés',
      title: '7. feladat: Hol van a számegyenesen?',
      steps: [
        { say: 'Most jönnek a nehezebbek! Hetedik feladat. Melyik két szomszédos egész szám közé esik az 54 gyöke? És a mínusz 30 gyöke? És melyik egész szám van a legközelebb a 83 gyökéhez?',
          show: { t: 'feladat', n: 7, szint: 3, html: 'a)  Mely szomszédos egészek közé esik  √54 ?    és  −√30 ?\nb)  Melyik egész van a legközelebb a  √83-hoz ?' } },
        SZUNET(),
        { say: 'Keressük a szomszédos négyzetszámokat! 49 kisebb, mint 54, ami kisebb, mint 64. Tehát az 54 gyöke 7 és 8 között van.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '49 < 54 < 64   ⟹   <b>7 < √54 < 8</b>' } },
        { say: 'A 30 a 25 és a 36 között van, tehát a gyöke 5 és 6 között. De a mínusz előjel miatt a mínusz 30 gyöke mínusz 6 és mínusz 5 között van!',
          show: { t: 'line', tone: 'purple', icon: 'a', html: '5 < √30 < 6   ⟹   <b>−6 < −√30 < −5</b>' } },
        { say: 'Nézzük meg a számegyenesen!',
          show: [{ t: 'szamegyenes', id: 'b', from: -7, to: 10, big: [0] },
            { t: 'do', id: 'b', szakasz: [{ a: 7, b: 8, za: false, zb: false, tone: 'blue', szint: 1 }, { a: -6, b: -5, za: false, zb: false, tone: 'purple', szint: 1 }],
              tags: [{ x: 7.5, szint: 1, text: '√54', tone: 'blue' }, { x: -5.5, szint: 1, text: '−√30', tone: 'purple' }] }] },
        { say: 'A b): a 83 a 81 és a 100 között van, tehát a gyöke 9 és 10 között. A 83 sokkal közelebb van a 81-hez, így a gyöke a 9-hez van közelebb. Ellenőrzés: 9,5 a négyzeten 90,25, és a 83 ennél kisebb.',
          show: { t: 'line', tone: 'green', icon: 'b', html: '81 < 83 < 100,   9,5<sup>2</sup> = 90,25 > 83   ⟹   legközelebb: <b>9</b>' } },
        { say: 'Tehát: 7 és 8, mínusz 6 és mínusz 5, és a 9.',
          show: { t: 'valasz', html: '7 < √54 < 8     −6 < −√30 < −5     √83 ≈ <b>9</b>' } },
      ],
    },

    // 11 ----------------------------------------------------------------- 8. feladat
    {
      kicker: 'Gyökös egyenlet',
      title: '8. feladat: Melyik az x?',
      steps: [
        { say: 'És az utolsó feladat. Az a): melyik x-re igaz, hogy a 2x plusz 1 gyöke 5? A b): melyik x-re igaz, hogy x gyöke mínusz 3?',
          show: { t: 'feladat', n: 8, szint: 3, html: 'a)  √(2x + 1) = 5.    x = ?          b)  √x = −3.    x = ?' } },
        SZUNET(),
        { say: 'Az a): melyik szám gyöke 5? A 25-é. Tehát a gyökjel alatt 25 áll: 2x plusz 1 egyenlő 25.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '√(2x + 1) = 5   ⟹   2x + 1 = 25' } },
        { say: 'Ebből 2x egyenlő 24, tehát x egyenlő 12.',
          show: { t: 'line', tone: 'blue', icon: '=', html: '2x = 24   ⟹   x = <b>12</b>' } },
        { say: 'Ellenőrzés: 2-szer 12 plusz 1 az 25, és a gyöke valóban 5.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '√(2 · 12 + 1) = √25 = 5' } },
        { say: 'A b) csapda! Aki azt mondja, hogy x egyenlő 9, ellenőrizze: a 9 gyöke 3, nem mínusz 3. A gyök sosem negatív, ezért ennek az egyenletnek nincs megoldása!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>x = 9</s>     √9 = 3 ≠ −3   ⟹   <b>nincs megoldás</b>' } },
        { say: 'Tehát az a) 12, a b)-nek nincs megoldása. Gyökös egyenletnél mindig ellenőrizz!',
          show: { t: 'valasz', html: 'a)  x = <b>12</b>      b)  <b>nincs</b> megoldás' } },
      ],
    },

    // 12 ----------------------------------------------------------------- összefoglalás + házi kihívás
    {
      kicker: 'Összefoglalás',
      title: 'Mit gyakoroltunk?',
      steps: [
        { say: 'Ügyesek voltatok! Nézzük, mit gyakoroltunk.' },
        { say: 'A gyök sosem negatív, és a gyökjel alatt sem állhat negatív szám.',
          show: { t: 'line', tone: 'amber', icon: '1', html: '<b>√a ≥ 0</b>,  és csak <b>a ≥ 0</b> esetén értelmezett' } },
        { say: 'Összegből és különbségből nem vonhatunk tagonként gyököt: először számolj a gyökjel alatt!',
          show: { t: 'line', tone: 'green', icon: '2', html: '√(100 − 64) = √36 = 6,   <b>nem</b> 10 − 8' } },
        { say: 'A becsléshez keresd a szomszédos négyzetszámokat, és gyökös egyenletnél mindig ellenőrizz!',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>Becslés:</b> 49 < 54 < 64;   <b>egyenlet:</b> ellenőrizz!' } },
        { say: 'És végül a beígért kihívás! Állítsd nagyság szerint sorba ezt a három számot: a 20 gyöke, a 4,5 és a 25 gyöke. Oldd meg, és ellenőrizd a DiákZóna kvízében! Sziasztok!',
          show: { t: 'feladat', cim: '🏆 Házi kihívás', szint: 3, tone: 'purple', html: 'Állítsd növekvő sorrendbe:\nA = √20,      B = 4,5,      C = √25' } },
      ],
    },
  ],
};
