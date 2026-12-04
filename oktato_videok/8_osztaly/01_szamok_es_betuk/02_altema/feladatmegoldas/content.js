// 8. osztály · I. Számok és betűk · 2. Mit tudunk a halmazokról? · FELADATMEGOLDÁS
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/mit-tudunk-a-halmazokrol (SetBasicsQuiz.tsx)
// Párja: ../tananyag (a tananyagvideó). Ennek a példáit itt nem ismételjük
// (10-nél kisebb prímek, MATEMATIKA, {∅}, dobókocka, {1, 2, 3} részhalmazai, pizza).
//
// Egy feladat menete: feladatkártya (feladat) → ⏸ szünet (szunet + a lépésen pause: 5 → a gép 5 mp csendet tesz a hangba)
//   → megoldás lépésenként → válasz (valasz) → tipikus hiba (áthúzva).
// A dia hangfájlja: NN.mp3 (NN = a dia sorszáma), az 1. dia a kamerás bevezető (01.mp4).

const PAUSE = 5;
const SZUNET = (say) => ({ say: say || 'Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: PAUSE,
  show: { t: 'szunet', sec: PAUSE } });

module.exports = {
  id: '8_02_mit_tudunk_a_halmazokrol_feladatmegoldas',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Mit tudunk a halmazokról? – feladatmegoldás',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamerába, 01.mp4); a feliratok a kép jobb oldalán jelennek meg
  bevezeto: [
    { say: 'Sziasztok! István vagyok. Az előző videóban megismertük a halmazokat: hogyan adjuk meg őket, mit jelent az elem, az elemszám és a részhalmaz. Most gyakorolunk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Nyolc feladat jön, a könnyebbektől a nehezebbek felé. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg először egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Lesz szó arról, mi halmaz és mi nem, a halmazok megadásáról és elemszámáról, a jelekről, és végül a részhalmazok számolásáról.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Halmaz vagy nem?', szo: 'halmaz' },
        { html: 'Felsorolás, elemszám', szo: 'megadásáról' },
        { html: '∈, ∉, ⊆ jelek', szo: 'jelekről' },
        { html: 'Részhalmazok száma', szo: 'részhalmazok' }] } },
    { say: 'A végén egy kihívás-feladat is vár rátok. Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.3 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------ kamerás bevezető
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 2. lecke', title: 'Mit tudunk a halmazokról? – feladatmegoldás', steps: [] },

    // 2 ------------------------------------------------------------------ 1. feladat
    {
      kicker: 'Mi a halmaz?',
      title: '1. feladat: Halmaz vagy nem?',
      steps: [
        { say: 'Kezdjük egy bemelegítővel! Melyik határoz meg halmazt? Emlékezz: akkor halmaz, ha minden dologról egyértelműen eldönthető, hogy beletartozik-e.',
          show: { t: 'feladat', n: 1, szint: 1, html: 'Halmazt határoz meg?\na)  az osztály 13 évesnél idősebb tanulói\nb)  a szép virágok\nc)  a 20-nál kisebb páros természetes számok\nd)  a nagy számok' } },
        SZUNET(),
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: 'Mi a halmaz?',
      title: 'Megoldás: halmaz vagy nem?',
      steps: [
        { say: 'Az a): minden tanulóról eldönthető, hogy elmúlt-e 13 éves. Ez halmaz.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'a)  13 évesnél idősebb tanulók   (életkor: eldönthető)', badge: 'Halmaz' } },
        { say: 'A b): ki dönti el, hogy egy virág szép-e? Ez ízlés kérdése, ezért nem halmaz.',
          show: { t: 'line', tone: 'red', icon: '✗', html: 'b)  a szép virágok   (ízlés kérdése)', badge: 'Nem halmaz' } },
        { say: 'A c) halmaz, és fel is tudjuk sorolni: 0, 2, 4, és így tovább, egészen 18-ig.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'c)  {0, 2, 4, 6, 8, 10, 12, 14, 16, 18}', badge: 'Halmaz' } },
        { say: 'A d) nem halmaz: a 100 nagy szám? Vagy az egymillió? Nem lehet eldönteni.',
          show: { t: 'line', tone: 'red', icon: '✗', html: 'd)  a nagy számok   (mi számít nagynak?)', badge: 'Nem halmaz' } },
        { say: 'Figyeld meg a c)-t: a 0 is páros szám, és természetes szám. Sokan kihagyják!',
          show: { t: 'note', html: 'A <b>0</b> páros természetes szám, ne hagyd ki!' } },
      ],
    },

    // 4 ------------------------------------------------------------------ 2. feladat
    {
      kicker: 'A halmaz megadása',
      title: '2. feladat: Sorold fel az elemeit!',
      steps: [
        { say: 'Második feladat. Sorold fel a két halmaz elemeit, és add meg, hány elemük van! B azoknak a természetes számoknak a halmaza, amelyek legfeljebb 3-ak. K azoknak az egész számoknak a halmaza, amelyek legalább mínusz 3-ak, és kisebbek, mint 4.',
          show: { t: 'feladat', n: 2, szint: 1, html: 'Sorold fel az elemeket, és add meg az elemszámot!\na)  B = { x ∈ ℕ  |  x ≤ 3 }\nb)  K = { x ∈ ℤ  |  −3 ≤ x < 4 }' } },
        SZUNET(),
        { say: 'Az a): természetes számok, amelyek legfeljebb 3-ak. Ne felejtsük el a nullát! A 3 pedig benne van, mert „kisebb vagy egyenlő”.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: 'B = { <b>0</b>, 1, 2, 3 }      |B| = <b>4</b>' } },
        { say: 'A b)-nél egész számok kellenek, tehát negatívak is. A mínusz 3 benne van, mert ott „kisebb vagy egyenlő” áll. A 4 viszont nincs benne, mert x szigorúan kisebb 4-nél.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: 'K = { −3, −2, −1, 0, 1, 2, 3 }      |K| = <b>7</b>' } },
        { say: 'A tipikus hiba: a 4-et is beleírni. A „kisebb” jelnél a határ nincs benne, a „kisebb vagy egyenlő” jelnél benne van.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>K = { −3, …, 3, 4 }</s>    x < 4 ⟹ a 4 nincs benne!' } },
        { say: 'Tehát B-nek 4, K-nak 7 eleme van.',
          show: { t: 'valasz', html: '|B| = <b>4</b>      |K| = <b>7</b>' } },
      ],
    },

    // 5 ------------------------------------------------------------------ 3. feladat
    {
      kicker: 'Elemszám',
      title: '3. feladat: Hány eleme van?',
      steps: [
        { say: 'Harmadik feladat. Hány eleme van az A halmaznak, amelynek elemei: 3, 5, 5, 7, 7, 7? És hány eleme van a KORONGOK szó betűiből álló halmaznak?',
          show: { t: 'feladat', n: 3, szint: 1, html: 'a)  A = {3, 5, 5, 7, 7, 7}.   |A| = ?\nb)  Hány eleme van a <b>KORONGOK</b> szó betűi halmazának?' } },
        SZUNET(),
        { say: 'Az a): a halmazban minden elem csak egyszer számít. A kétszer leírt 5 és a háromszor leírt 7 is csak egy-egy elem.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: 'A = {3, 5, <s>5</s>, 7, <s>7</s>, <s>7</s>} = {3, 5, 7}    |A| = <b>3</b>' } },
        { say: 'A b): a KORONGOK szó 8 betűből áll. Vegyük sorra: K, O, R, ez az O már volt, N, G, ez az O megint volt, és a K is volt.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: 'K, O, R, <s>O</s>, N, G, <s>O</s>, <s>K</s>' } },
        { say: 'Marad: K, O, R, N, G. Ez öt különböző betű.',
          show: { t: 'valasz', html: 'a)  |A| = <b>3</b>      b)  {K, O, R, N, G}  ⟹  <b>5</b> elem' } },
        { say: 'Aki 8-at mondott, az a betűket számolta meg, nem a különböző betűket.',
          show: { t: 'note', html: 'Az ismétlődő elem <b>csak egyszer</b> számít!' } },
      ],
    },

    // 6 ------------------------------------------------------------------ 4. feladat
    {
      kicker: 'Jelölések',
      title: '4. feladat: Igaz vagy hamis?',
      steps: [
        { say: 'Negyedik feladat. Négy jelölés, döntsd el mindegyikről, hogy igaz vagy hamis! Figyelj nagyon a jelekre!',
          show: { t: 'feladat', n: 4, szint: 2, html: 'Igaz vagy hamis?\na)  −4 ∈ ℕ          b)  {2, 4} ⊆ {1, 2, 3, 4, 5}\nc)  2 ⊆ {2, 4, 6}      d)  ∅ ⊆ {7}' } },
        SZUNET(),
      ],
    },
    // 7 ------------------------------------------------------------------
    {
      kicker: 'Jelölések',
      title: 'Megoldás: igaz vagy hamis?',
      steps: [
        { say: 'Az a): a mínusz 4 negatív szám, a természetes számok között nincsenek negatívak. Ez hamis.',
          show: { t: 'line', tone: 'red', icon: 'H', html: 'a)  −4 ∈ ℕ     ℕ = {0, 1, 2, …}', badge: 'Hamis' } },
        { say: 'A b): a 2 és a 4 is benne van a nagyobb halmazban, tehát részhalmaz. Ez igaz.',
          show: { t: 'line', tone: 'green', icon: 'I', html: 'b)  {2, 4} ⊆ {1, 2, 3, 4, 5}     2 ✓   4 ✓', badge: 'Igaz' } },
        { say: 'A c) a csapda! A 2 egy szám, nem halmaz. Egy számra azt mondjuk, hogy eleme, és a részhalmaz jel itt rossz. Ez így hamis.',
          show: { t: 'line', tone: 'red', icon: 'H', html: 'c)  <s>2 ⊆ {2, 4, 6}</s>     helyesen:  2 ∈ {2, 4, 6}', badge: 'Hamis' } },
        { say: 'A d): az üres halmaz minden halmaznak részhalmaza. Ez igaz.',
          show: { t: 'line', tone: 'green', icon: 'I', html: 'd)  ∅ ⊆ {7}     az ∅ mindennek részhalmaza', badge: 'Igaz' } },
        { say: 'Jegyezd meg: elemre a „benne van” jel, halmazra a részhalmaz jel.',
          show: { t: 'note', html: 'Elem ⟶ <b>∈</b>      halmaz ⟶ <b>⊆</b>' } },
      ],
    },

    // 8 ------------------------------------------------------------------ 5. feladat
    {
      kicker: 'Részhalmaz',
      title: '5. feladat: Részhalmaz-e?',
      steps: [
        { say: 'Ötödik feladat. C halmaz elemei: 2, 5, 8. D halmaz elemei: 2, 4, 6, 8. Igaz-e, hogy C részhalmaza D-nek? Ha nem, miért nem?',
          show: { t: 'feladat', n: 5, szint: 2, html: 'C = {2, 5, 8},    D = {2, 4, 6, 8}.\nIgaz-e, hogy  <b>C ⊆ D</b> ?  Indokold!' } },
        SZUNET(),
        { say: 'Rajzoljuk le! Először a D halmazt, benne a 2, a 4, a 6 és a 8.',
          show: [{ t: 'venn', id: 'cd', h: 500, pool: false,
            sets: [{ name: 'D', cx: 620, cy: 250, rx: 440, ry: 200, tone: 'blue', lx: 300, ly: 70 },
              { name: 'C', cx: 1010, cy: 250, rx: 420, ry: 170, tone: 'purple', later: true, lx: 1300, ly: 90 }],
            items: [{ v: '2', x: 760, y: 200 }, { v: '8', x: 880, y: 310 }, { v: '4', x: 330, y: 210 }, { v: '6', x: 420, y: 330 }, { v: '5', x: 1250, y: 250 }] },
            { t: 'do', id: 'cd', put: [0, 1, 2, 3], delay: 2.0 }] },
        { say: 'Most jön a C. A 2 és a 8 benne van D-ben is, de az 5 nincs!',
          show: { t: 'do', id: 'cd', outline: ['C'], put: [4] } },
        { say: 'Az 5 kilóg a D halmazból.',
          show: { t: 'do', id: 'cd', ring: [4], tone: 'red', tag: { item: 4, text: '5 ∉ D' } } },
        { say: 'Tehát C nem részhalmaza D-nek. Elég egyetlen elem, amely kilóg!',
          show: { t: 'valasz', html: '<b>Nem</b>, mert 5 ∈ C, de 5 ∉ D' } },
      ],
    },

    // 9 ------------------------------------------------------------------ 6. feladat
    {
      kicker: 'Részhalmazok száma',
      title: '6. feladat: Részhalmazok',
      steps: [
        { say: 'Hatodik feladat. Legyen A egy négyelemű halmaz: a, b, c, d. Hány részhalmaza van? Hány kételemű részhalmaza van? És hány nem üres részhalmaza?',
          show: { t: 'feladat', n: 6, szint: 2, html: 'A = {a, b, c, d}\na)  Hány részhalmaza van?    b)  Hány <b>2 elemű</b>?    c)  Hány <b>nem üres</b>?' } },
        SZUNET(),
      ],
    },
    // 10 -----------------------------------------------------------------
    {
      kicker: 'Részhalmazok száma',
      title: 'Megoldás: részhalmazok',
      steps: [
        { say: 'Az a)-hoz ott a képlet: n elemű halmaznak 2 az n-ediken részhalmaza van. Itt n egyenlő 4, tehát 16.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '2<sup>4</sup> = 2 · 2 · 2 · 2 = <b>16</b> részhalmaz' } },
        { say: 'A b)-nél soroljuk fel rendszerezve! Az a-val kezdődők: ab, ac, ad. A b-vel kezdődők: bc, bd. És végül: cd.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '{a,b}  {a,c}  {a,d}    {b,c}  {b,d}    {c,d}' } },
        { say: 'Ez 3 meg 2 meg 1, vagyis 6 kételemű részhalmaz.',
          show: { t: 'line', tone: 'indigo', icon: '=', html: '3 + 2 + 1 = <b>6</b>' } },
        { say: 'A c): a 16 részhalmaz közül csak egy üres, az üres halmaz. Tehát 16 mínusz 1, az 15.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '16 − 1 = <b>15</b>     (csak az ∅ üres)' } },
        { say: 'Összefoglalva: 16, 6 és 15.',
          show: { t: 'valasz', html: 'a)  <b>16</b>     b)  <b>6</b>     c)  <b>15</b>' } },
        { say: 'Tipp: ha fel kell sorolni, mindig rendszerezve tedd, különben könnyű kihagyni vagy kétszer leírni valamit!',
          show: { t: 'note', html: 'Felsorolásnál haladj <b>rendszerezve</b>!' } },
      ],
    },

    // 11 ----------------------------------------------------------------- 7. feladat
    {
      kicker: 'Részhalmazok száma',
      title: '7. feladat: Visszafelé',
      steps: [
        { say: 'Most jönnek a nehezebbek! Hetedik feladat, két kérdés. Az a): egy halmaznak pontosan 64 részhalmaza van. Hány eleme van? A b): egy halmazhoz hozzáadtunk egy új elemet, és így a részhalmazainak száma 32-vel nőtt. Hány eleme volt eredetileg?',
          show: { t: 'feladat', n: 7, szint: 3, html: 'a)  Egy halmaznak <b>64</b> részhalmaza van. Hány eleme van?\nb)  Egy új elemtől a részhalmazok száma <b>32-vel nőtt</b>.\n     Hány eleme volt eredetileg?' } },
        SZUNET(),
      ],
    },
    // 12 -----------------------------------------------------------------
    {
      kicker: 'Részhalmazok száma',
      title: 'Megoldás: visszafelé',
      steps: [
        { say: 'Az a)-nál azt keressük, 2-nek hányadik hatványa a 64. Duplázzunk: 2, 4, 8, 16, 32, 64. Ez hat lépés.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '2 → 4 → 8 → 16 → 32 → 64     2<sup>6</sup> = 64  ⟹  <b>6</b> elem' } },
        { say: 'A b)-nél gondolkozzunk! Ha egy elemet hozzáadunk, a részhalmazok száma megduplázódik, hiszen minden régi részhalmaz megvan az új elem nélkül és vele együtt is.',
          show: { t: 'line', tone: 'indigo', icon: '💡', html: '+1 elem  ⟹  a részhalmazok száma <b>duplázódik</b>' } },
        { say: 'Ha eredetileg 2 az n-ediken részhalmaz volt, most kétszer annyi. A növekedés tehát pont annyi, amennyi eredetileg volt: 2 az n-ediken egyenlő 32.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '2 · 2<sup>n</sup> − 2<sup>n</sup> = 2<sup>n</sup> = 32   ⟹   n = <b>5</b>' } },
        { say: 'Ellenőrizzük: 5 elemnek 32 részhalmaza van, 6 elemnek 64. A különbség valóban 32.',
          show: { t: 'valasz', html: 'a)  <b>6</b> elem      b)  <b>5</b> elem   (32 → 64)' } },
        { say: 'Vigyázz, a b)-nél sokan 6-ot mondanak! De a kérdés az eredeti elemszám volt, az új elem hozzáadása előtt.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>6 elem</s>     a kérdés az <b>eredeti</b> elemszám!' } },
      ],
    },

    // 13 ----------------------------------------------------------------- 8. feladat
    {
      kicker: 'Részhalmaz',
      title: '8. feladat: Halmazok láncban',
      steps: [
        { say: 'Az utolsó feladat. Tudjuk, hogy A részhalmaza B-nek, és B részhalmaza C-nek. Mit mondhatunk biztosan A és C kapcsolatáról? Egy példa segít: minden kutya emlős, és minden emlős gerinces.',
          show: { t: 'feladat', n: 8, szint: 3, html: 'Tudjuk:  <b>A ⊆ B</b>  és  <b>B ⊆ C</b>.\nMit mondhatunk <b>biztosan</b> A és C kapcsolatáról?\n(Példa: 🐕 kutyák ⊆ emlősök ⊆ gerincesek)' } },
        SZUNET(),
        { say: 'Rajzoljuk le! Az A halmaz a kutyák.',
          show: [{ t: 'venn', id: 'lanc', h: 560, pool: false,
            sets: [{ name: 'A', label: 'A 🐕', cx: 560, cy: 320, rx: 250, ry: 120, tone: 'green' },
              { name: 'B', label: 'B 🐄', cx: 720, cy: 300, rx: 520, ry: 200, tone: 'blue', later: true },
              { name: 'C', label: 'C 🐟', cx: 840, cy: 280, rx: 800, ry: 260, tone: 'purple', later: true }],
            items: [{ v: '🐕', x: 520, y: 320 }, { v: '🐩', x: 640, y: 330 }, { v: '🐄', x: 1000, y: 250 }, { v: '🐈', x: 1050, y: 380 },
              { v: '🐟', x: 1430, y: 220 }, { v: '🐦', x: 1440, y: 380 }] },
            { t: 'do', id: 'lanc', put: [0, 1], delay: 2.0 }] },
        { say: 'Minden kutya emlős, ezért A teljesen a B-ben van. A B-ben vannak más emlősök is: tehén, macska.',
          show: { t: 'do', id: 'lanc', outline: ['B'], put: [2, 3] } },
        { say: 'Minden emlős gerinces, tehát B teljesen a C-ben van. A C-ben ott vannak a halak és a madarak is.',
          show: { t: 'do', id: 'lanc', outline: ['C'], put: [4, 5] } },
        { say: 'És most nézd: az A a B-n belül van, a B a C-n belül, tehát az A is biztosan a C-n belül van!',
          show: { t: 'do', id: 'lanc', hl: ['A'], tone: 'green', tag: { text: 'A ⊆ C', x: 1400, y: 520, tone: 'green' } } },
        { say: 'Tehát A részhalmaza C-nek. Röviden: minden kutya gerinces. A részhalmaz-kapcsolat láncba fűzhető.',
          show: { t: 'valasz', html: '<b>A ⊆ C</b>     (minden kutya gerinces)' } },
      ],
    },

    // 14 ----------------------------------------------------------------- összefoglalás + házi kihívás
    {
      kicker: 'Összefoglalás',
      title: 'Mit gyakoroltunk?',
      steps: [
        { say: 'Ügyesek voltatok! Nézzük, mit gyakoroltunk.' },
        { say: 'Halmaz csak az lehet, amelyről minden dologra egyértelműen eldönthető, hogy benne van-e. Az elemszámnál az ismétlődő elem csak egyszer számít.',
          show: { t: 'line', tone: 'amber', icon: '1', html: '<b>Halmaz:</b> egyértelmű legyen;  az ismétlődés nem számít' } },
        { say: 'Elemre a „benne van” jelet, halmazra a részhalmaz jelet használjuk.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>Jelek:</b> elem ⟶ ∈,  halmaz ⟶ ⊆' } },
        { say: 'Egy n elemű halmaznak 2 az n-ediken részhalmaza van, és egy új elem megduplázza a számukat.',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>Részhalmazok:</b> 2<sup>n</sup>;  +1 elem ⟹ duplázódik' } },
        { say: 'És végül a beígért kihívás! Az A halmaz elemei: 1, 2, 3, 4, 5. Hány olyan részhalmaza van, amelyben benne van az 1-es? Oldd meg, és ellenőrizd a DiákZóna kvízében! Sziasztok!',
          show: { t: 'feladat', cim: '🏆 Házi kihívás', szint: 3, tone: 'purple', html: 'A = {1, 2, 3, 4, 5}.\nHány olyan részhalmaza van, amelyben <b>benne van az 1</b>?' } },
      ],
    },
  ],
};
