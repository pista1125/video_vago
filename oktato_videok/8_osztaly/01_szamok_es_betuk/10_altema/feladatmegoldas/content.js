// 8. osztály · I. Számok és betűk · 10. Betűs kifejezések szorzása és a kiemelés · FELADATMEGOLDÁS
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/betus-kifejezesek-szorzasa-es-kiemeles (FactoringQuiz.tsx)
// Párja: ../tananyag (a tananyagvideó). Ennek a példáit itt nem ismételjük
// (3x · 4y, 2a² · 5a³, (−4x²y)(3xy³), 3(2x + 5), −2x(3x − 4), 4a²(2a³ − 3a + 1), 6x + 9, 8x² − 12x, 15a³b² + 10a²b³, −4x − 8, 5a + 5, 37 · 13 + 37 · 87, 12x² + 18x).
//
// Egy feladat menete: feladatkártya (feladat) → ⏸ szünet (szunet + a lépésen pause: 5 → a gép 5 mp csendet tesz a hangba)
//   → megoldás lépésenként → válasz (valasz) → tipikus hiba (áthúzva).
// A dia hangfájlja: NN.mp3 (NN = a dia sorszáma), az 1. dia a kamerás bevezető (01.mp4).

const PAUSE = 5;
const SZUNET = (say) => ({ say: say || 'Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: PAUSE,
  show: { t: 'szunet', sec: PAUSE } });

module.exports = {
  id: '8_10_betus_kifejezesek_szorzasa_es_kiemeles_feladatmegoldas',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Betűs kifejezések szorzása és a kiemelés – feladatmegoldás',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamerába, 01.mp4); a feliratok a kép jobb oldalán jelennek meg
  bevezeto: [
    { say: 'Sziasztok! István vagyok. Az előző videóban megtanultuk, hogyan szorzunk betűs kifejezéseket, hogyan bontjuk fel a zárójelet, és hogyan emelünk ki. Most gyakorolunk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Nyolc feladat jön, egyre nehezebbek. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg először egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Szorzunk egytagúakat, felbontjuk a zárójeleket, kiemelünk, és a végén két igazi trükkös feladat is jön.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Egytagúak szorzása', szo: 'egytagúakat' },
        { html: 'Zárójelbontás', szo: 'zárójeleket' },
        { html: 'Kiemelés', szo: 'kiemelünk' },
        { html: 'Trükkös feladatok', szo: 'trükkös' }] } },
    { say: 'A végén egy kihívás-feladat is vár rátok. Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.3 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------ kamerás bevezető
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 10. lecke', title: 'Betűs kifejezések szorzása és a kiemelés – feladatmegoldás', steps: [] },

    // 2 ------------------------------------------------------------------ 1. feladat
    {
      kicker: 'Egytagúak szorzása',
      title: '1. feladat: Szorozd össze!',
      steps: [
        { say: 'Kezdjük egy bemelegítővel! Szorozd össze ezeket az egytagú kifejezéseket!',
          show: { t: 'feladat', n: 1, szint: 1, html: 'a)  5x<sup>3</sup> · (−2x)          b)  (3xy)<sup>2</sup>          c)  (−2a<sup>2</sup>b) · (3ab<sup>3</sup>) · (−4a)' } },
        SZUNET(),
        { say: 'Az a): az együtthatókat összeszorozzuk: 5-ször mínusz 2 az mínusz 10. Az x-eknél a kitevőket összeadjuk: 3 plusz 1 az 4. Mert az x az x az elsőn!',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '5x<sup>3</sup> · (−2x) = (5 · (−2)) · x<sup>3 + 1</sup> = <b>−10x<sup>4</sup></b>' } },
        { say: 'A b): a négyzetre emelés azt jelenti, hogy önmagával szorozzuk. Minden tényező négyzetre emelkedik: 9x négyzet y négyzet.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '(3xy)<sup>2</sup> = 3<sup>2</sup> · x<sup>2</sup> · y<sup>2</sup> = <b>9x<sup>2</sup>y<sup>2</sup></b>     (<s>3x<sup>2</sup>y<sup>2</sup></s>)' } },
        { say: 'A c): először az előjel: két negatív tényező, tehát pozitív. A számok: 2-szer 3-szor 4 az 24. Az a-k: 2 plusz 1 plusz 1, az 4. A b-k: 1 plusz 3, az 4.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '(+) · 24 · a<sup>2+1+1</sup> · b<sup>1+3</sup> = <b>24a<sup>4</sup>b<sup>4</sup></b>' } },
        { say: 'Tehát: mínusz 10x a negyediken, 9x négyzet y négyzet, és 24a a negyediken b a negyediken.',
          show: { t: 'valasz', html: 'a)  <b>−10x<sup>4</sup></b>      b)  <b>9x<sup>2</sup>y<sup>2</sup></b>      c)  <b>24a<sup>4</sup>b<sup>4</sup></b>' } },
      ],
    },

    // 3 ------------------------------------------------------------------ 2. feladat
    {
      kicker: 'Zárójelbontás',
      title: '2. feladat: Bontsd fel a zárójelet!',
      steps: [
        { say: 'Második feladat. Bontsd fel a zárójeleket! Ne felejtsd: a kinti tényezővel minden tagot meg kell szorozni.',
          show: { t: 'feladat', n: 2, szint: 1, html: 'a)  2x · (3x<sup>2</sup> − 4x + 1)          b)  −5a · (2a − 3b)' } },
        SZUNET(),
        { say: 'Az a): 2x-szer 3x négyzet az 6x köb. 2x-szer mínusz 4x az mínusz 8x négyzet. És 2x-szer 1 az 2x. Ezt a harmadik tagot sokan elfelejtik!',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '6x<sup>3</sup> − 8x<sup>2</sup> <b>+ 2x</b>' } },
        { say: 'A b): mínusz 5a-szor 2a az mínusz 10a négyzet. Mínusz 5a-szor mínusz 3b az plusz 15ab. Figyelj, két mínusz szorzata plusz!',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '−10a<sup>2</sup> <b>+ 15ab</b>' } },
        { say: 'A tipikus hiba a b)-nél: a második tagnál elfelejteni az előjelet, és mínusz 15ab-t írni.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>−10a<sup>2</sup> − 15ab</s>     (−5a) · (−3b) = <b>+</b>15ab' } },
        { say: 'Tehát: 6x köb mínusz 8x négyzet plusz 2x, és mínusz 10a négyzet plusz 15ab.',
          show: { t: 'valasz', html: 'a)  <b>6x<sup>3</sup> − 8x<sup>2</sup> + 2x</b>      b)  <b>−10a<sup>2</sup> + 15ab</b>' } },
      ],
    },

    // 4 ------------------------------------------------------------------ 3. feladat
    {
      kicker: 'Zárójelbontás',
      title: '3. feladat: Bonts és vonj össze!',
      steps: [
        { say: 'Harmadik feladat. Bontsd fel a zárójeleket, és vond össze!',
          show: { t: 'feladat', n: 3, szint: 2, html: 'a)  4x<sup>2</sup>(2x − 3) − 3x(x<sup>2</sup> − 4x)          b)  7x(x − 2) − x(7x − 14)' } },
        SZUNET(),
        { say: 'Az a): az első szorzat: 8x köb mínusz 12x négyzet. A második: mínusz 3x-szel szorzunk, ez mínusz 3x köb, és mínusz 3x-szer mínusz 4x, az plusz 12x négyzet.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '8x<sup>3</sup> − 12x<sup>2</sup> − 3x<sup>3</sup> + 12x<sup>2</sup>' } },
        { say: 'Most összevonunk: 8x köb mínusz 3x köb az 5x köb. A mínusz 12x négyzet és a plusz 12x négyzet kiesik!',
          show: { t: 'line', tone: 'blue', icon: '=', html: '= <b>5x<sup>3</sup></b>     (−12x<sup>2</sup> + 12x<sup>2</sup> = 0)' } },
        { say: 'A b): 7x négyzet mínusz 14x, mínusz 7x négyzet plusz 14x. Minden kiesik, az eredmény 0!',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '7x<sup>2</sup> − 14x − 7x<sup>2</sup> + 14x = <b>0</b>' } },
        { say: 'Ez nem véletlen: a második zárójelben a 7x mínusz 14 az 7-szer x mínusz 2. Tehát mindkét tag 7x-szer x mínusz 2.',
          show: { t: 'line', tone: 'amber', icon: '💡', html: 'x(7x − 14) = x · 7(x − 2) = 7x(x − 2)' } },
        { say: 'Tehát az a) 5x köb, a b) 0.',
          show: { t: 'valasz', html: 'a)  <b>5x<sup>3</sup></b>      b)  <b>0</b>' } },
      ],
    },

    // 5 ------------------------------------------------------------------ 4. feladat
    {
      kicker: 'Kiemelés',
      title: '4. feladat: Emeld ki!',
      steps: [
        { say: 'Negyedik feladat. Emeld ki a legnagyobb közös tényezőt! A c)-nél negatív számot emelj ki!',
          show: { t: 'feladat', n: 4, szint: 2, html: 'a)  15a<sup>2</sup>b + 10ab<sup>2</sup>          b)  18x<sup>4</sup> − 24x<sup>3</sup> + 12x<sup>2</sup>          c)  −6x − 18' } },
        SZUNET(),
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: 'Kiemelés',
      title: 'Megoldás: emeld ki!',
      steps: [
        { say: 'Az a): a számokból a legnagyobb közös osztó: 15 és 10, az 5. A betűkből a legkisebb kitevőt vesszük: a-ból egyet, b-ből egyet. Tehát 5ab-t emelünk ki.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: 'lnko(15, 10) = 5;   a, b   ⟹   <b>5ab</b> · (3a + 2b)' } },
        { say: 'A b): 18, 24 és 12 legnagyobb közös osztója 6. Az x-ből a legkisebb kitevő a 2. Tehát 6x négyzetet emelünk ki. Ami a zárójelben marad: 3x négyzet mínusz 4x plusz 2.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '<b>6x<sup>2</sup></b> · (3x<sup>2</sup> − 4x + 2)' } },
        { say: 'A c): mínusz 6-ot emelünk ki. Mínusz 6x osztva mínusz 6-tal az x, mínusz 18 osztva mínusz 6-tal az plusz 3!',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '<b>−6</b> · (x <b>+</b> 3)' } },
        { say: 'Mindig ellenőrizz visszaszorzással! Mínusz 6-szor x az mínusz 6x, mínusz 6-szor 3 az mínusz 18. Stimmel.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '−6 · (x + 3) = −6x − 18' } },
        { say: 'A tipikus hiba a c)-nél: x mínusz 3-at írni a zárójelbe. De ha negatívat emelünk ki, a zárójelben minden előjel megfordul!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>−6 · (x − 3)</s>     ez −6x + 18 lenne!' } },
        { say: 'Tehát: 5ab-szer 3a plusz 2b, 6x négyzet szer a zárójel, és mínusz 6-szor x plusz 3.',
          show: { t: 'valasz', html: '5ab(3a + 2b)     6x<sup>2</sup>(3x<sup>2</sup> − 4x + 2)     −6(x + 3)' } },
      ],
    },

    // 7 ------------------------------------------------------------------ 5. feladat
    {
      kicker: 'Kiemelés',
      title: '5. feladat: Melyik a kakukktojás?',
      steps: [
        { say: 'Ötödik feladat. Melyik kifejezés nem egyenlő a 12x négyzet mínusz 18x-szel?',
          show: { t: 'feladat', n: 5, szint: 2, html: 'Melyik <b>NEM</b> egyenlő ezzel:  12x<sup>2</sup> − 18x ?\nA)  6x(2x − 3)      B)  3x(4x − 6)      C)  2x(6x − 9)      D)  6x(2x + 3)' } },
        SZUNET(),
        { say: 'Szorozzuk vissza mindegyiket! Az A: 6x-szer 2x az 12x négyzet, 6x-szer mínusz 3 az mínusz 18x. Ez jó.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'A)  6x(2x − 3) = 12x<sup>2</sup> − 18x' } },
        { say: 'A B: 3x-szer 4x az 12x négyzet, 3x-szer mínusz 6 az mínusz 18x. Ez is jó, csak nem a legtöbbet emeltük ki.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'B)  3x(4x − 6) = 12x<sup>2</sup> − 18x' } },
        { say: 'A C: 2x-szer 6x az 12x négyzet, 2x-szer mínusz 9 az mínusz 18x. Ez is jó.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'C)  2x(6x − 9) = 12x<sup>2</sup> − 18x' } },
        { say: 'A D: 6x-szer plusz 3 az plusz 18x. Ez rossz, itt elrontották az előjelet!',
          show: { t: 'line', tone: 'red', icon: '✗', html: 'D)  6x(2x + 3) = 12x<sup>2</sup> <b>+ 18x</b>' } },
        { say: 'Tehát a D a kakukktojás. Az A, a B és a C mind egyenlő vele, de a legszebb alak az A, mert ott emeltük ki a legtöbbet.',
          show: { t: 'valasz', html: '<b>D</b>     (a legjobb kiemelés: A)' } },
      ],
    },

    // 8 ------------------------------------------------------------------ 6. feladat
    {
      kicker: 'Alkalmazás',
      title: '6. feladat: A téglalap',
      steps: [
        { say: 'Hatodik feladat. Egy téglalap egyik oldala 3x, a másik oldala 2x mínusz 5. Írd fel a területét és a kerületét zárójel nélkül!',
          show: { t: 'feladat', n: 6, szint: 2, html: 'Egy téglalap oldalai:  <b>3x</b>  és  <b>2x − 5</b>.  ▭\nÍrd fel a <b>területét</b> és a <b>kerületét</b> zárójel nélkül!' } },
        SZUNET(),
        { say: 'A terület a két oldal szorzata: 3x-szer 2x mínusz 5. Bontsuk fel: 6x négyzet mínusz 15x.',
          show: { t: 'line', tone: 'blue', icon: 'T', html: 'T = 3x · (2x − 5) = <b>6x<sup>2</sup> − 15x</b>' } },
        { say: 'A kerület kétszer a két oldal összege. 3x plusz 2x mínusz 5 az 5x mínusz 5. Ennek a kétszerese 10x mínusz 10.',
          show: { t: 'line', tone: 'indigo', icon: 'K', html: 'K = 2 · (3x + 2x − 5) = 2 · (5x − 5) = <b>10x − 10</b>' } },
        { say: 'Ellenőrizzük egy számmal! Ha x egyenlő 4, az oldalak 12 és 3. A terület 36, a kerület 30. A képletekkel: 6-szor 16 mínusz 60 az 36, és 40 mínusz 10 az 30. Stimmel!',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'x = 4:   12 · 3 = 36 = 96 − 60 ✓      2 · 15 = 30 = 40 − 10 ✓' } },
        { say: 'Tehát a terület 6x négyzet mínusz 15x, a kerület 10x mínusz 10.',
          show: { t: 'valasz', html: 'T = <b>6x<sup>2</sup> − 15x</b>      K = <b>10x − 10</b>' } },
      ],
    },

    // 9 ------------------------------------------------------------------ 7. feladat
    {
      kicker: 'Trükkös feladat',
      title: '7. feladat: Ne helyettesíts be rögtön!',
      steps: [
        { say: 'Most jönnek a nehezebbek! Hetedik feladat. Mennyi ennek a kifejezésnek az értéke, ha x egyenlő 199? Tipp: ne helyettesíts be rögtön!',
          show: { t: 'feladat', n: 7, szint: 3, html: '4(2x − 3) − 3(2x − 4) = ?,     ha  <b>x = 199</b>' } },
        SZUNET(),
        { say: 'Először egyszerűsítsük a kifejezést! 4-szer a zárójel: 8x mínusz 12. Mínusz 3-szor a zárójel: mínusz 6x plusz 12.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '8x − 12 − 6x + 12' } },
        { say: 'Összevonva: 8x mínusz 6x az 2x, a mínusz 12 és a plusz 12 kiesik. Marad 2x!',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '= <b>2x</b>' } },
        { say: 'Most már könnyű behelyettesíteni: 2-szer 199, az 398.',
          show: { t: 'line', tone: 'green', icon: '3', html: '2 · 199 = <b>398</b>' } },
        { say: 'Tehát az érték 398. Tanulság: előbb egyszerűsíts, utána helyettesíts!',
          show: { t: 'valasz', html: '<b>398</b>' } },
        { say: 'Ha rögtön behelyettesítünk, nagy számokkal kell számolni, és sokkal könnyebb elrontani.',
          show: { t: 'note', html: 'Előbb <b>egyszerűsíts</b>, utána helyettesíts!' } },
      ],
    },

    // 10 ----------------------------------------------------------------- 8. feladat
    {
      kicker: 'Trükkös feladat',
      title: '8. feladat: Rejtett közös tényező',
      steps: [
        { say: 'És az utolsó feladat. Az a): alakítsd szorzattá: a-szor x mínusz y, plusz b-szer y mínusz x. A b): egyszerűsítsd: 6x négyzet mínusz 9x, osztva 3x-szel.',
          show: { t: 'feladat', n: 8, szint: 3, html: 'a)  Alakítsd szorzattá:   a(x − y) + b(y − x)\nb)  Egyszerűsítsd:   (6x<sup>2</sup> − 9x) / (3x)     (x ≠ 0)' } },
        SZUNET(),
        { say: 'Az a)-nál a két zárójel majdnem ugyanaz, csak fordítva van benne a kivonás. Az y mínusz x egyenlő mínusz 1-szer x mínusz y.',
          show: { t: 'line', tone: 'amber', icon: '💡', html: '(y − x) = <b>−(x − y)</b>' } },
        { say: 'Így a kifejezés: a-szor x mínusz y, mínusz b-szer x mínusz y. Most már kiemelhetjük az x mínusz y-t!',
          show: { t: 'line', tone: 'blue', icon: 'a', html: 'a(x − y) <b>−</b> b(x − y) = <b>(x − y)(a − b)</b>' } },
        { say: 'A b)-nél a számlálóból emeljünk ki 3x-et: 3x-szer 2x mínusz 3. Utána a 3x-szel egyszerűsíthetünk.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '3x(2x − 3) / (3x) = <b>2x − 3</b>' } },
        { say: 'A tipikus hiba: csak az egyik tagot elosztani, például 6x négyzet per 3x az 2x, és a mínusz 9x-et ottfelejteni. Törtet csak szorzatból lehet egyszerűsíteni!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>2x − 9x</s>     előbb <b>kiemelés</b>, utána egyszerűsítés' } },
        { say: 'Tehát az a) x mínusz y szorozva a mínusz b-vel, a b) 2x mínusz 3.',
          show: { t: 'valasz', html: 'a)  <b>(x − y)(a − b)</b>      b)  <b>2x − 3</b>' } },
      ],
    },

    // 11 ----------------------------------------------------------------- összefoglalás + házi kihívás
    {
      kicker: 'Összefoglalás',
      title: 'Mit gyakoroltunk?',
      steps: [
        { say: 'Ügyesek voltatok! Nézzük, mit gyakoroltunk.' },
        { say: 'Szorzásnál az együtthatókat összeszorozzuk, a kitevőket összeadjuk. Zárójelbontásnál minden tagot szorzunk, az előjelekkel együtt.',
          show: { t: 'line', tone: 'amber', icon: '1', html: '5x<sup>3</sup> · (−2x) = −10x<sup>4</sup>;   −5a(2a − 3b) = −10a<sup>2</sup> + 15ab' } },
        { say: 'Kiemelésnél: a számokból a legnagyobb közös osztót, a betűkből a legkisebb kitevőt. És mindig ellenőrizz visszaszorzással!',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>Kiemelés:</b> 18x<sup>4</sup> − 24x<sup>3</sup> + 12x<sup>2</sup> = 6x<sup>2</sup>(3x<sup>2</sup> − 4x + 2)' } },
        { say: 'És a trükkök: előbb egyszerűsíts, utána helyettesíts, és keresd a rejtett közös tényezőt!',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>Trükkök:</b> (y − x) = −(x − y)' } },
        { say: 'És végül a beígért kihívás! Mi kerül a pontozott helyre: 20x köb y négyzet mínusz 15x négyzet y köb egyenlő 5x négyzet y négyzet szorozva a zárójellel? Oldd meg, és ellenőrizd a DiákZóna kvízében! Sziasztok!',
          show: { t: 'feladat', cim: '🏆 Házi kihívás', szint: 3, tone: 'purple', html: '20x<sup>3</sup>y<sup>2</sup> − 15x<sup>2</sup>y<sup>3</sup> = 5x<sup>2</sup>y<sup>2</sup> · ( . . . )\nMi kerül a zárójelbe?' } },
      ],
    },
  ],
};
