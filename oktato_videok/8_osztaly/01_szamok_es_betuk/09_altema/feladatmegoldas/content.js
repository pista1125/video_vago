// 8. osztály · I. Számok és betűk · 9. Betűs kifejezések (ismétlés) · FELADATMEGOLDÁS
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/betus-kifejezesek-ismetles (AlgebraIntroQuiz.tsx)
// Párja: ../tananyag (a tananyagvideó). Ennek a példáit itt nem ismételjük
// (5x²y, 3x + 5x, 7a² − 10a² + 4a², 4x + 3y − 2x + 5y, 3x + 2y, 2x + 3x², x + x, „gondolj egy számra”, 3x² − 2x + 5 (x = −2), 2a − 3b + 4a + b).
//
// Egy feladat menete: feladatkártya (feladat) → ⏸ szünet (szunet + a lépésen pause: 5 → a gép 5 mp csendet tesz a hangba)
//   → megoldás lépésenként → válasz (valasz) → tipikus hiba (áthúzva).
// A dia hangfájlja: NN.mp3 (NN = a dia sorszáma), az 1. dia a kamerás bevezető (01.mp4).

const PAUSE = 5;
const SZUNET = (say) => ({ say: say || 'Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: PAUSE,
  show: { t: 'szunet', sec: PAUSE } });

module.exports = {
  id: '8_09_betus_kifejezesek_ismetles_feladatmegoldas',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Betűs kifejezések (ismétlés) – feladatmegoldás',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamerába, 01.mp4); a feliratok a kép jobb oldalán jelennek meg
  bevezeto: [
    { say: 'Sziasztok! István vagyok. Az előző videóban átismételtük a betűs kifejezéseket: az együtthatót, az egynemű tagokat, az összevonást és a helyettesítési értéket. Most gyakorolunk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Nyolc feladat jön, egyre nehezebbek. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg először egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Lesz szó az alapfogalmakról, zárójelbontásról és összevonásról, helyettesítésről, és a végén egy kis bizonyítás is jön.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Együttható, egynemű tagok', szo: 'alapfogalmakról' },
        { html: 'Zárójelbontás, összevonás', szo: 'zárójelbontásról' },
        { html: 'Helyettesítési érték', szo: 'helyettesítésről' },
        { html: 'Bizonyítás betűkkel', szo: 'bizonyítás' }] } },
    { say: 'A végén egy kihívás-feladat is vár rátok. Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.3 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------ kamerás bevezető
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 9. lecke', title: 'Betűs kifejezések (ismétlés) – feladatmegoldás', steps: [] },

    // 2 ------------------------------------------------------------------ 1. feladat
    {
      kicker: 'Alapfogalmak',
      title: '1. feladat: Tagok és együtthatók',
      steps: [
        { say: 'Kezdjük egy bemelegítővel! Nézd ezt a kifejezést: 2x négyzet mínusz 5x plusz 8, mínusz x a köbön. Hány tagja van? Mi az együtthatója az egyes tagoknak? És melyik a konstans tag?',
          show: { t: 'feladat', n: 1, szint: 1, html: '2x<sup>2</sup> − 5x + 8 − x<sup>3</sup>\nHány tagja van?  Mik az együtthatók?  Melyik a konstans tag?' } },
        SZUNET(),
        { say: 'A tagokat a plusz és mínusz jelek választják el. Négy tagja van. Az előjel mindig a taghoz tartozik!',
          show: { t: 'line', tone: 'blue', icon: '1', html: '<b>+2x<sup>2</sup></b>     <b>−5x</b>     <b>+8</b>     <b>−x<sup>3</sup></b>      ⟹   4 tag' } },
        { say: 'Az együtthatók: a 2x négyzetnél 2. A mínusz 5x-nél mínusz 5, az előjellel együtt! A mínusz x köbnél mínusz 1, mert az x előtt ott van egy láthatatlan 1-es.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: 'együtthatók:   2,    <b>−5</b>,    <b>−1</b>   (−x<sup>3</sup> = −1 · x<sup>3</sup>)' } },
        { say: 'A konstans tag az, amelyikben nincs betű: a 8.',
          show: { t: 'valasz', html: '4 tag;   együtthatók: 2, −5, −1;   konstans tag: <b>8</b>' } },
        { say: 'A tipikus hiba: az 5x együtthatóját 5-nek mondani. Az előjel is hozzá tartozik!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '−5x együtthatója:  <s>5</s>   ⟶   <b>−5</b>' } },
      ],
    },

    // 3 ------------------------------------------------------------------ 2. feladat
    {
      kicker: 'Egynemű kifejezések',
      title: '2. feladat: Egynemű vagy nem?',
      steps: [
        { say: 'Második feladat. Melyik pár egynemű? Emlékezz: akkor egynemű, ha a betűk és a kitevők is pontosan megegyeznek.',
          show: { t: 'feladat', n: 2, szint: 1, html: 'Egyneműek?\na)  3x<sup>2</sup>  és  2x          b)  4ab  és  −ba\nc)  5x<sup>2</sup>y  és  5xy<sup>2</sup>          d)  7  és  −2' } },
        SZUNET(),
        { say: 'Az a): az x négyzet és az x nem ugyanaz, mert más a kitevő. Nem egyneműek.',
          show: { t: 'line', tone: 'red', icon: '✗', html: 'a)  3x<sup>2</sup>  és  2x     a kitevő más', badge: 'Nem egyneműek' } },
        { say: 'A b): az ab és a ba ugyanaz, hiszen a szorzás felcserélhető. Ezek egyneműek, össze is vonhatjuk őket: 3ab.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'b)  4ab  és  −ba     ab = ba   ⟹   4ab − ab = 3ab', badge: 'Egyneműek' } },
        { say: 'A c) csapda! Ugyanazok a betűk, ugyanaz az együttható, de az egyikben az x van a négyzeten, a másikban az y. Nem egyneműek.',
          show: { t: 'line', tone: 'red', icon: '✗', html: 'c)  5x<sup>2</sup>y  és  5xy<sup>2</sup>     a kitevők máshol vannak', badge: 'Nem egyneműek' } },
        { say: 'A d): két szám, betű nélkül. Ezek is egyneműek, mindkettő konstans tag.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'd)  7  és  −2     mindkettő konstans', badge: 'Egyneműek' } },
        { say: 'Jegyezd meg: az együttható nem számít, csak a betűk és a kitevők!',
          show: { t: 'note', html: 'Az együttható <b>nem</b> számít, csak a <b>betűk és a kitevők</b>!' } },
      ],
    },

    // 4 ------------------------------------------------------------------ 3. feladat
    {
      kicker: 'Zárójelbontás',
      title: '3. feladat: Mínusz a zárójel előtt',
      steps: [
        { say: 'Harmadik feladat. Bontsd fel a zárójeleket, és vond össze!',
          show: { t: 'feladat', n: 3, szint: 1, html: 'a)  −(4x − 7)          b)  5x − (3x − 4) + 2' } },
        SZUNET(),
        { say: 'Az a): ha mínusz áll a zárójel előtt, akkor a zárójelben minden tag előjele megfordul. A 4x-ből mínusz 4x, a mínusz 7-ből plusz 7.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '−(4x − 7) = <b>−4x + 7</b>' } },
        { say: 'A b): a zárójel előtti mínusz miatt a 3x-ből mínusz 3x, a mínusz 4-ből plusz 4 lesz. Utána összevonunk: 5x mínusz 3x az 2x, 4 plusz 2 az 6.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '5x − 3x <b>+ 4</b> + 2 = <b>2x + 6</b>' } },
        { say: 'A tipikus hiba: csak az első tag előjelét fordítjuk meg. Így 5x mínusz 3x mínusz 4 plusz 2 lenne, ami rossz!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>5x − 3x − 4 + 2 = 2x − 2</s>     <b>minden</b> tag előjele fordul!' } },
        { say: 'Tehát: mínusz 4x plusz 7, és 2x plusz 6.',
          show: { t: 'valasz', html: 'a)  <b>−4x + 7</b>      b)  <b>2x + 6</b>' } },
      ],
    },

    // 5 ------------------------------------------------------------------ 4. feladat
    {
      kicker: 'Összevonás',
      title: '4. feladat: Bonts és vonj össze!',
      steps: [
        { say: 'Negyedik feladat. Itt már szorzás is van a zárójelek előtt. Bontsd fel, és vond össze!',
          show: { t: 'feladat', n: 4, szint: 2, html: 'a)  2(x + 3) − 3(x − 2)          b)  4(2x − 1) − 3(3x − 2) + x' } },
        SZUNET(),
        { say: 'Az a): 2-szer x az 2x, 2-szer 3 az 6. Utána mínusz 3-mal szorzunk: mínusz 3x, és mínusz 3-szor mínusz 2, az plusz 6!',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '2x + 6 − 3x <b>+ 6</b>' } },
        { say: 'Összevonva: 2x mínusz 3x az mínusz x, 6 plusz 6 az 12.',
          show: { t: 'line', tone: 'blue', icon: '=', html: '= <b>−x + 12</b>' } },
        { say: 'A b): 4-szer a zárójel: 8x mínusz 4. Mínusz 3-szor a zárójel: mínusz 9x plusz 6. És ott a végén még egy x.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '8x − 4 − 9x + 6 + x' } },
        { say: 'Az x-es tagok: 8x mínusz 9x plusz x, az 0! A számok: mínusz 4 plusz 6, az 2. Tehát az egész kifejezés értéke 2, bármi is az x!',
          show: { t: 'line', tone: 'indigo', icon: '=', html: '(8 − 9 + 1)x + 2 = 0 · x + 2 = <b>2</b>   🤯' } },
        { say: 'Tehát: mínusz x plusz 12, és 2.',
          show: { t: 'valasz', html: 'a)  <b>−x + 12</b>      b)  <b>2</b>' } },
      ],
    },

    // 6 ------------------------------------------------------------------ 5. feladat
    {
      kicker: 'Helyettesítési érték',
      title: '5. feladat: Helyettesíts be!',
      steps: [
        { say: 'Ötödik feladat. Számold ki a kifejezések értékét! Az a)-nál x egyenlő mínusz 3, a b)-nél x egyenlő mínusz 4.',
          show: { t: 'feladat', n: 5, szint: 2, html: 'a)  x<sup>2</sup> − 4x,   ha  x = −3          b)  −x<sup>2</sup> + 2x,   ha  x = −4' } },
        SZUNET(),
        { say: 'Negatív számot mindig zárójelben helyettesítünk be! Az a): mínusz 3 a négyzeten az plusz 9. Mínusz 4-szer mínusz 3 az plusz 12. Összesen 21.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '(−3)<sup>2</sup> − 4 · (−3) = 9 + 12 = <b>21</b>' } },
        { say: 'A b) trükkösebb. Mínusz x négyzet: itt csak az x-et emeljük négyzetre, és elé jön a mínusz. Mínusz 4 a négyzeten az 16, tehát mínusz 16.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '−(−4)<sup>2</sup> = −16' } },
        { say: 'Utána 2-szer mínusz 4, az mínusz 8. Összesen mínusz 16 mínusz 8, az mínusz 24.',
          show: { t: 'line', tone: 'indigo', icon: '=', html: '−16 + 2 · (−4) = −16 − 8 = <b>−24</b>' } },
        { say: 'A tipikus hiba: a mínusz x négyzetet plusz 16-nak venni. De a mínusz előjel a négyzetre emelés után jön!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>−x<sup>2</sup> = +16</s>     előbb négyzetre emelünk, utána jön a mínusz' } },
        { say: 'Tehát az a) 21, a b) mínusz 24.',
          show: { t: 'valasz', html: 'a)  <b>21</b>      b)  <b>−24</b>' } },
      ],
    },

    // 7 ------------------------------------------------------------------ 6. feladat
    {
      kicker: 'Helyettesítési érték',
      title: '6. feladat: Két betű',
      steps: [
        { say: 'Hatodik feladat, két betűvel. Mennyi az a négyzet mínusz 2ab plusz b négyzet, ha a egyenlő 5, és b egyenlő mínusz 3?',
          show: { t: 'feladat', n: 6, szint: 2, html: 'a<sup>2</sup> − 2ab + b<sup>2</sup> = ?,     ha   a = 5,   b = −3' } },
        SZUNET(),
        { say: 'Tagonként haladunk. Az a négyzet: 5 a négyzeten, az 25.',
          show: { t: 'line', tone: 'blue', icon: '1', html: 'a<sup>2</sup> = 5<sup>2</sup> = 25' } },
        { say: 'A mínusz 2ab: mínusz 2-szer 5-ször mínusz 3. Két negatív tényező van, ezért pozitív: plusz 30.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '−2ab = −2 · 5 · (−3) = <b>+30</b>' } },
        { say: 'A b négyzet: mínusz 3 a négyzeten, az plusz 9.',
          show: { t: 'line', tone: 'cyan', icon: '3', html: 'b<sup>2</sup> = (−3)<sup>2</sup> = +9' } },
        { say: 'Összesen: 25 plusz 30 plusz 9, az 64.',
          show: { t: 'valasz', html: '25 + 30 + 9 = <b>64</b>' } },
        { say: 'Egy érdekesség: 5 mínusz mínusz 3 az 8, és 8 a négyzeten pont 64! Ez nem véletlen, ezt a többtagú kifejezések szorzásánál fogjuk megérteni.',
          show: { t: 'line', tone: 'amber', icon: '💡', html: '(a − b)<sup>2</sup> = (5 − (−3))<sup>2</sup> = 8<sup>2</sup> = 64   — nem véletlen!' } },
      ],
    },

    // 8 ------------------------------------------------------------------ 7. feladat
    {
      kicker: 'Bizonyítás betűkkel',
      title: '7. feladat: Három szomszédos szám',
      steps: [
        { say: 'Most jönnek a nehezebbek! Hetedik feladat. Adjunk össze három egymást követő egész számot! Például 4, 5, 6: az összegük 15. Vagy 10, 11, 12: az összegük 33. Mindig osztható az összeg 3-mal? Bizonyítsd be betűkkel!',
          show: { t: 'feladat', n: 7, szint: 3, html: '4 + 5 + 6 = 15        10 + 11 + 12 = 33\nIgaz-e, hogy három egymást követő egész szám összege\n<b>mindig</b> osztható 3-mal?  Bizonyítsd betűkkel!' } },
        SZUNET(),
        { say: 'Legyen a legkisebb szám n. Akkor a következő n plusz 1, utána n plusz 2.',
          show: { t: 'line', tone: 'blue', icon: '1', html: 'a három szám:   <b>n</b>,    <b>n + 1</b>,    <b>n + 2</b>' } },
        { say: 'Adjuk össze és vonjuk össze! Három n, és 1 plusz 2, az 3. Tehát 3n plusz 3.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: 'n + (n + 1) + (n + 2) = <b>3n + 3</b>' } },
        { say: 'És most emeljünk ki 3-at: 3-szor n plusz 1. Ez egy 3-szoros szám, tehát mindig osztható 3-mal!',
          show: { t: 'line', tone: 'green', icon: '3', html: '3n + 3 = <b>3 · (n + 1)</b>   ⟹   osztható 3-mal ✓' } },
        { say: 'Sőt, azt is látjuk, hogy az összeg mindig a középső szám háromszorosa. A 4, 5, 6 összege 3-szor 5, az 15.',
          show: { t: 'valasz', html: 'Igen!   összeg = 3 · (n + 1) = 3 · a középső szám' } },
        { say: 'Figyeld meg: néhány példa nem bizonyítás! A betűvel viszont egyszerre minden számra beláttuk.',
          show: { t: 'note', html: 'Néhány példa ≠ bizonyítás.  A betű <b>minden</b> számra igaz!' } },
      ],
    },

    // 9 ------------------------------------------------------------------ 8. feladat
    {
      kicker: 'Törtek betűkkel',
      title: '8. feladat: Betűs törtek',
      steps: [
        { say: 'És az utolsó feladat, betűs törtekkel. Az a): vond össze: x per 2 plusz x per 3. A b): egyszerűsítsd: 2x mínusz 4 per 2, mínusz 3x mínusz 9 per 3.',
          show: { t: 'feladat', n: 8, szint: 3, html: 'a)  x/2 + x/3 = ?          b)  (2x − 4)/2 − (3x − 9)/3 = ?' } },
        SZUNET(),
        { say: 'Az a)-nál ugyanúgy hozunk közös nevezőre, mint a számoknál. A közös nevező 6. x per 2 az 3x per 6, x per 3 az 2x per 6. Összesen 5x per 6.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: 'x/2 + x/3 = 3x/6 + 2x/6 = <b>5x/6</b>' } },
        { say: 'A b)-nél minden tagot elosztunk a nevezővel. 2x mínusz 4 per 2 az x mínusz 2. 3x mínusz 9 per 3 az x mínusz 3.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '(2x − 4)/2 = x − 2        (3x − 9)/3 = x − 3' } },
        { say: 'A kettő különbsége: x mínusz 2, mínusz zárójelben x mínusz 3. A zárójel előtti mínusz miatt: x mínusz 2 mínusz x plusz 3. Az x-ek kiesnek, marad 1!',
          show: { t: 'line', tone: 'indigo', icon: '=', html: '(x − 2) − (x − 3) = x − 2 − x + 3 = <b>1</b>' } },
        { say: 'A tipikus hiba az a)-nál: összeadni a számlálókat és a nevezőket is, és 2x per 5-öt írni. Közös nevező kell!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>x/2 + x/3 = 2x/5</s>' } },
        { say: 'Tehát az a) 5x per 6, a b) 1.',
          show: { t: 'valasz', html: 'a)  <b>5x/6</b>      b)  <b>1</b>' } },
      ],
    },

    // 10 ----------------------------------------------------------------- összefoglalás + házi kihívás
    {
      kicker: 'Összefoglalás',
      title: 'Mit gyakoroltunk?',
      steps: [
        { say: 'Ügyesek voltatok! Nézzük, mit gyakoroltunk.' },
        { say: 'Az előjel mindig a taghoz tartozik, és csak egynemű tagokat vonhatunk össze.',
          show: { t: 'line', tone: 'amber', icon: '1', html: '<b>−5x</b> együtthatója −5;   4ab − ba = 3ab' } },
        { say: 'Ha mínusz áll a zárójel előtt, a zárójelben minden tag előjele megfordul.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>−(3x − 4) = −3x + 4</b>' } },
        { say: 'Negatív számot zárójelben helyettesíts be, és a betűkkel minden számra egyszerre be tudunk bizonyítani valamit.',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>(−3)<sup>2</sup> = 9</b>,   −(−4)<sup>2</sup> = −16;   n + (n+1) + (n+2) = 3(n+1)' } },
        { say: 'És végül a beígért kihívás! Mennyi a 2x mínusz 5 abszolútértéke, mínusz 3x, ha x egyenlő mínusz 2? Oldd meg, és ellenőrizd a DiákZóna kvízében! Sziasztok!',
          show: { t: 'feladat', cim: '🏆 Házi kihívás', szint: 3, tone: 'purple', html: '|2x − 5| − 3x = ?,     ha  x = −2' } },
      ],
    },
  ],
};
