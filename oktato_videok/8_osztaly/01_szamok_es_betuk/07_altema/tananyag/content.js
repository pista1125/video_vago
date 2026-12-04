// 8. osztály · I. Számok és betűk · 7. A négyzetgyök fogalma
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/a-negyzetgyok-fogalma
//
// Minden dia "steps" listája: say = amit a tanár mond, show = ami közben megjelenik / íródik / mozdul.
// A dia hangfájlja: NN.* (NN = a dia sorszáma, pl. 02.mp3); az 1. dia a kamerás bevezető (01.mp4).

module.exports = {
  id: '8_07_a_negyzetgyok_fogalma',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'A négyzetgyök fogalma',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamera). Elemek: nev · cim · iras · jel · emoji · emojik · cimke · temak · csillogas
  bevezeto: [
    { say: 'Sziasztok! István vagyok, matematikatanár. Üdvözöllek titeket újra a nyolcadikos matekban!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy kérdéssel! Anyukád a kertben egy négyzet alakú virágágyást szeretne, pontosan 49 négyzetméter területűt. Hány méter kerítés kell köré?',
      show: [{ t: 'emojik', e: ['🌷', '🌻', '🌼'], size: 120, at: 0.2 }, { t: 'iras', text: 'T = 49 m², kerítés = ?', at: 0.6 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Gondolkozz rajta! A videó végére biztosan tudni fogod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: mi a négyzetgyök pontos fogalma, miért nem lehet negatív a gyökvonás eredménye, mikor nincs értelme a gyökvonásnak, és hogyan függ össze a négyzetre emelés és a gyökvonás.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A négyzetgyök fogalma', szo: 'fogalma' },
        { html: 'Az eredmény sosem negatív', szo: 'miért nem' },
        { html: 'Negatív szám alatt nincs gyök', szo: 'nincs értelme' },
        { html: 'Négyzet és gyök kapcsolata', szo: 'függ össze' }] } },
    { say: 'Készítsetek elő egy füzetet meg egy tollat, és kezdjük is!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------
    // Személyes bevezető: itt kamerába beszélsz (01.mp4), a szöveg fent a "bevezeto" listában van.
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 7. lecke', title: 'A négyzetgyök fogalma', steps: [] },
    // 2 ------------------------------------------------------------------
    {
      kicker: '1. A négyzetgyök',
      title: 'A négyzetre emelés megfordítása',
      steps: [
        { say: 'Kezdjük egy ismerős művelettel! Egy szám négyzete a szám önmagával vett szorzata: 5 a négyzeten 25. Ezt hívjuk négyzetre emelésnek.',
          show: { t: 'line', tone: 'blue', icon: '→', html: '5<sup>2</sup> = 5 · 5 = 25', badge: 'négyzetre emelés' } },
        { say: 'Egy 5 méter oldalú négyzet területe is pont ennyi: 25 négyzetméter.',
          show: { t: 'line', tone: 'blue', icon: '⬛', html: 'oldal: 5 m  ⟹  terület: 5<sup>2</sup> = 25 m<sup>2</sup>' } },
        { say: 'De mi van, ha fordítva kérdezünk? Tudjuk a területet, 25 négyzetmétert, és az oldalt keressük. Melyik szám négyzete 25? Ezt a műveletet hívjuk négyzetgyökvonásnak.',
          show: { t: 'line', tone: 'purple', icon: '←', html: '? <sup>2</sup> = 25   ⟹   √25 = 5', badge: 'négyzetgyökvonás' } },
        { say: 'A jele a gyökjel. Úgy olvassuk: négyzetgyök 25, és az eredménye 5.',
          show: { t: 'note', html: 'A gyökvonás a négyzetre emelés <b>megfordítása</b>.' } },
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: '1. A négyzetgyök',
      title: 'A négyzetgyök definíciója',
      steps: [
        { say: 'Írjuk fel pontosan! Egy nemnegatív a szám négyzetgyöke az a nemnegatív szám, amelynek a négyzete a.',
          show: { t: 'callout', tone: 'blue', title: 'Négyzetgyök: √a', html: 'Egy <b>nemnegatív</b> a szám négyzetgyöke az a <b>nemnegatív</b> szám, amelynek négyzete a.' } },
        { say: 'Képletben: gyök a a négyzeten egyenlő a, és gyök a nagyobb vagy egyenlő, mint nulla.',
          show: { t: 'result', html: '(√a)<sup>2</sup> = a     és     √a ≥ 0      (a ≥ 0)' } },
        { say: 'Nézzünk példákat! Gyök 9 az 3, mert 3 a négyzeten 9. Gyök 100 az 10.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '√9 = 3        √100 = 10' } },
        { say: 'Törtekkel és tizedestörtekkel is működik: gyök 0 egész 25 az 0 egész 5, gyök négykilenced pedig kétharmad.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '√0,25 = 0,5        √(4/9) = 2/3' } },
      ],
    },
    // 4 ------------------------------------------------------------------
    {
      kicker: '1. A négyzetgyök',
      title: 'A videó eleji kérdés: a virágágyás',
      steps: [
        { say: 'És most jöjjön a videó eleji kérdés! A négyzet alakú virágágyás területe 49 négyzetméter. Hány méter kerítés kell köré?',
          show: { t: 'callout', tone: 'blue', title: '🌷 A virágágyás', html: 'Négyzet alakú, területe <b>49 m<sup>2</sup></b>. Hány méter kerítés kell köré?' } },
        { say: 'Először az oldalát kell megtalálni. Melyik szám négyzete 49? A 7. Tehát az oldal gyök 49, vagyis 7 méter.',
          show: { t: 'line', tone: 'purple', icon: '1', html: 'oldal = √49 = <b>7 m</b>      (mert 7<sup>2</sup> = 49)' } },
        { say: 'A kerítés a négyzet kerülete: négy oldal, vagyis 4-szer 7, az 28 méter.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: 'kerület = 4 · 7 = 28 m' } },
        { say: 'Tehát 28 méter kerítés kell. Aki azt mondta, hogy 49, vagy hogy 4-szer 49, az összekeverte a területet a kerülettel!',
          show: { t: 'result', html: '<b>28 méter</b> kerítés kell  🌻' } },
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: '2. Két fontos szabály',
      title: 'A négyzetgyök sosem negatív',
      steps: [
        { say: 'Most jön egy nagyon fontos dolog! Mennyi gyök 25? Sokan azt mondják, hogy 5 vagy mínusz 5, hiszen mínusz 5 a négyzeten is 25.',
          show: { t: 'line', tone: 'amber', icon: '?', html: '5<sup>2</sup> = 25   és   (−5)<sup>2</sup> = 25   …   √25 = ?' } },
        { say: 'De a definíció szerint a négyzetgyök mindig nemnegatív! Ezért gyök 25 csak 5 lehet. A mínusz 5-öt és a plusz-mínusz 5-öt kihúzom!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>√25 = −5</s>        <s>√25 = ±5</s>', badge: 'Hibás' } },
        { say: 'Helyesen: gyök 25 egyenlő 5.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '√25 = <b>5</b>', badge: 'Helyes' } },
        { say: 'Jegyezzétek meg: a gyökvonás eredménye soha nem negatív.',
          show: { t: 'note', html: 'A gyökvonás eredménye <b>soha nem negatív</b>:  √a ≥ 0' } },
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: '2. Két fontos szabály',
      title: 'Gyök vagy egyenlet?',
      steps: [
        { say: 'Akkor hová lett a mínusz 5? Egy másik kérdésnél kerül elő. Ha azt kérdezzük, melyik szám négyzete 25, akkor ez egy egyenlet: x a négyzeten egyenlő 25.',
          show: { t: 'callout', tone: 'purple', title: 'Egyenlet', html: 'x<sup>2</sup> = 25      Melyik számok négyzete 25?' } },
        { say: 'Ennek két megoldása van: x egyenlő 5, és x egyenlő mínusz 5. Mindkettő négyzete 25.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'x<sub>1</sub> = 5,    x<sub>2</sub> = −5      röviden:  x = ±√25 = ±5' } },
        { say: 'Tehát a különbség: a gyök 25 egy szám, az 5. Az x a négyzeten egyenlő 25 egyenletnek viszont két megoldása van, plusz 5 és mínusz 5.',
          show: { t: 'thead', cells: ['√25', 'x² = 25'] } },
        { say: 'Ezt a kettőt nagyon gyakran összekeverik, úgyhogy figyeljetek rá!',
          show: { t: 'trow', cells: ['egyetlen szám: <b>5</b>', 'két megoldás: <b>5</b> és <b>−5</b>'] } },
      ],
    },
    // 7 ------------------------------------------------------------------
    {
      kicker: '2. Két fontos szabály',
      title: 'Negatív szám alatt nincs gyök',
      steps: [
        { say: 'A második szabály: mennyi gyök mínusz 4? Keressünk egy számot, amelynek a négyzete mínusz 4!',
          show: { t: 'line', tone: 'amber', icon: '?', html: '√(−4) = ?      ? <sup>2</sup> = −4' } },
        { say: 'A 2 négyzete 4, a mínusz 2 négyzete is 4. A 0 négyzete 0. Bármilyen számot emelünk négyzetre, az eredmény sosem negatív.',
          show: { t: 'line', tone: 'blue', icon: '²', html: '2<sup>2</sup> = 4      (−2)<sup>2</sup> = 4      0<sup>2</sup> = 0      ⟹  a négyzet sosem negatív' } },
        { say: 'Ezért negatív számnak nincs négyzetgyöke. Gyök mínusz 4-nek nincs értelme. A gyökjel alatt csak nemnegatív szám állhat.',
          show: { t: 'callout', tone: 'red', title: 'Szabály', html: '√a csak akkor értelmezett, ha <b>a ≥ 0</b>.   √(−4) <b>nincs értelmezve</b>.' } },
        { say: 'Két érték, amit érdemes megjegyezni: gyök 0 az 0, és gyök 1 az 1.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '√0 = 0        √1 = 1' } },
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: '3. Négyzet és gyök',
      title: 'Mi történik, ha egymás után végezzük?',
      steps: [
        { say: 'Mi történik, ha egy számból előbb gyököt vonunk, aztán négyzetre emeljük? Gyök 7 a négyzeten: a definíció szerint ez pont 7. A két művelet kioltja egymást.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '(√7)<sup>2</sup> = 7        (√a)<sup>2</sup> = a     (a ≥ 0)' } },
        { say: 'És fordítva? Előbb négyzetre emelünk, aztán gyököt vonunk. Gyök 5 a négyzeten az gyök 25, vagyis 5. Ez rendben van.',
          show: { t: 'line', tone: 'green', icon: '2', html: '√(5<sup>2</sup>) = √25 = 5' } },
        { say: 'De mi van mínusz 5-tel? Mínusz 5 a négyzeten 25, és gyök 25 az 5, nem mínusz 5! Nem kaptuk vissza az eredeti számot, csak az abszolútértékét.',
          show: { t: 'line', tone: 'amber', icon: '3', html: '√((−5)<sup>2</sup>) = √25 = 5 = |−5|' } },
        { say: 'Ezért az általános szabály: gyök a a négyzeten egyenlő a abszolútértékével. Emlékeztek? Az abszolútérték a nullától mért távolság.',
          show: { t: 'callout', tone: 'purple', title: 'Szabály', html: '√(a<sup>2</sup>) = |a|      minden a számra' } },
      ],
    },
    // 9 ------------------------------------------------------------------
    {
      kicker: '3. Négyzet és gyök',
      title: 'Érdemes fejből tudni',
      steps: [
        { say: 'A gyökvonáshoz nagyon hasznos, ha fejből tudjuk a négyzetszámokat. Nézzük az első néhányat!',
          show: { t: 'chips', items: [{ tone: 'blue', html: '1<sup>2</sup> = 1' }, { tone: 'blue', html: '2<sup>2</sup> = 4' }, { tone: 'blue', html: '3<sup>2</sup> = 9' }, { tone: 'blue', html: '4<sup>2</sup> = 16' }, { tone: 'blue', html: '5<sup>2</sup> = 25' }, { tone: 'blue', html: '6<sup>2</sup> = 36' }] } },
        { say: '7 a négyzeten 49, 8 a négyzeten 64, 9 a négyzeten 81, 10 a négyzeten 100.',
          show: { t: 'chips', items: [{ tone: 'indigo', html: '7<sup>2</sup> = 49' }, { tone: 'indigo', html: '8<sup>2</sup> = 64' }, { tone: 'indigo', html: '9<sup>2</sup> = 81' }, { tone: 'indigo', html: '10<sup>2</sup> = 100' }] } },
        { say: 'És még néhány: 11 a négyzeten 121, 12 a négyzeten 144, 13 a négyzeten 169, 15 a négyzeten 225.',
          show: { t: 'chips', items: [{ tone: 'purple', html: '11<sup>2</sup> = 121' }, { tone: 'purple', html: '12<sup>2</sup> = 144' }, { tone: 'purple', html: '13<sup>2</sup> = 169' }, { tone: 'purple', html: '15<sup>2</sup> = 225' }] } },
        { say: 'Ha ezeket tudjátok, akkor a gyökük is megvan: gyök 144 az 12, gyök 225 az 15.',
          show: { t: 'result', html: '√144 = 12        √225 = 15' } },
      ],
    },
    // 10 -----------------------------------------------------------------
    {
      kicker: 'Gyakorlás',
      title: 'Próbáld ki!',
      steps: [
        { say: 'Most ti jöttök! Az alábbi négy állítás közül melyik igaz? Állítsd meg a videót, és gondold végig!',
          show: [{ t: 'callout', tone: 'amber', title: '⏸️ Melyik igaz?', html: 'Csak egy állítás igaz a négy közül.' },
            { t: 'chips', items: [{ tone: 'blue', html: 'A) √16 = ±4' }, { tone: 'blue', html: 'B) √(−9) = −3' }, { tone: 'blue', html: 'C) √((−3)<sup>2</sup>) = 3' }, { tone: 'blue', html: 'D) (√5)<sup>2</sup> = 25' }] }] },
        { say: 'Na, nézzük! Az A hamis, mert a négyzetgyök sosem negatív: gyök 16 csak 4.',
          show: { t: 'line', tone: 'red', icon: 'A', html: '<s>√16 = ±4</s>   ⟹   √16 = 4' } },
        { say: 'A B is hamis, mert negatív számnak nincs négyzetgyöke.',
          show: { t: 'line', tone: 'red', icon: 'B', html: '<s>√(−9) = −3</s>   ⟹   nincs értelmezve' } },
        { say: 'A D is hamis: gyök 5 a négyzeten 5, nem 25.',
          show: { t: 'line', tone: 'red', icon: 'D', html: '<s>(√5)<sup>2</sup> = 25</s>   ⟹   (√5)<sup>2</sup> = 5' } },
        { say: 'A C viszont igaz: mínusz 3 a négyzeten 9, és gyök 9 az 3. A helyes válasz a C.',
          show: { t: 'result', html: '√((−3)<sup>2</sup>) = √9 = 3 = |−3|   ⟹   <b>C</b>' } },
      ],
    },
    // 11 -----------------------------------------------------------------
    {
      kicker: 'Összefoglalás',
      title: 'Mit tanultunk ma?',
      steps: [
        { say: 'Foglaljuk össze, mit tanultunk!' },
        { say: 'A négyzetgyökvonás a négyzetre emelés megfordítása: gyök a az a nemnegatív szám, amelynek a négyzete a.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '<b>√a</b> az a nemnegatív szám, amelynek négyzete a' } },
        { say: 'A gyökvonás eredménye sosem negatív: gyök 25 az 5, nem mínusz 5. Az x a négyzeten egyenlő 25 egyenletnek viszont két megoldása van.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>√a ≥ 0</b>:  √25 = 5;   de x<sup>2</sup> = 25 ⟹ x = ±5' } },
        { say: 'Negatív szám alatt nincs gyök.',
          show: { t: 'line', tone: 'red', icon: '3', html: '<b>a ≥ 0</b> kell:  √(−4) nincs értelmezve' } },
        { say: 'Gyök a a négyzeten egyenlő a, a négyzetének a gyöke pedig a abszolútértéke.',
          show: { t: 'line', tone: 'purple', icon: '4', html: '(√a)<sup>2</sup> = a,    √(a<sup>2</sup>) = |a|' } },
        { say: 'És ne felejtsétek: a 49 négyzetméteres ágyás köré 28 méter kerítés kell. Most pedig próbáljátok ki magatokat a gyakorló feladatokban! Sziasztok!',
          show: { t: 'result', html: 'Jöhetnek a gyakorló feladatok! 💪' } },
      ],
    },
  ],
};
