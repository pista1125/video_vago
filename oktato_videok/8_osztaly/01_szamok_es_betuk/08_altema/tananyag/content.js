// 8. osztály · I. Számok és betűk · 8. Számok négyzetgyöke
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/szamok-negyzetgyoke
//
// Minden dia "steps" listája: say = amit a tanár mond, show = ami közben megjelenik / íródik / mozdul.
// Venn-ábra: { t:'venn', id, h, u, sets, items, pool }   mozgatás: { t:'do', id, put, hl, ring, tags }
// A dia hangfájlja: NN.* (NN = a dia sorszáma, pl. 02.mp3); az 1. dia a kamerás bevezető (01.mp4).

module.exports = {
  id: '8_08_szamok_negyzetgyoke',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Számok négyzetgyöke',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamera). Elemek: nev · cim · iras · jel · emoji · emojik · cimke · temak · csillogas
  bevezeto: [
    { say: 'Sziasztok! István vagyok, matematikatanár. Üdvözöllek titeket újra a nyolcadikos matekban!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy kérdéssel! Egy négyzet alakú szoba területe 20 négyzetméter. Hosszabb-e az oldala 4 és fél méternél? Számológép nélkül kell eldönteni!',
      show: [{ t: 'emojik', e: ['🏠', '📏'], size: 120, at: 0.15 }, { t: 'iras', text: '20 m²: oldal > 4,5 m ?', at: 0.5 }, { t: 'jel', text: '?', at: 0.8 }] },
    { say: 'Gondolkozz rajta! A videó végére biztosan tudni fogod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: a gyökvonás azonosságai, hogyan lehet kiemelni a gyökjel elé, hogyan becsüljük meg egy gyök értékét, és megismerkedünk az irracionális számokkal.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A gyökvonás azonosságai', szo: 'azonosságai' },
        { html: 'Kiemelés a gyökjel elé', szo: 'kiemelni' },
        { html: 'Gyökök becslése', szo: 'becsüljük' },
        { html: 'Irracionális számok', szo: 'irracionális' }] } },
    { say: 'Készítsetek elő egy füzetet meg egy tollat, és kezdjük is!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------
    // Személyes bevezető: itt kamerába beszélsz (01.mp4), a szöveg fent a "bevezeto" listában van.
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 8. lecke', title: 'Számok négyzetgyöke', steps: [] },
    // 2 ------------------------------------------------------------------
    {
      kicker: '1. Azonosságok',
      title: 'Szorzat négyzetgyöke',
      steps: [
        { say: 'Kezdjük egy nagyon hasznos azonossággal! Egy szorzat négyzetgyöke egyenlő a tényezők négyzetgyökének szorzatával.',
          show: { t: 'callout', tone: 'blue', title: 'Szorzat négyzetgyöke', html: '√(a · b) = √a · √b      (a ≥ 0, b ≥ 0)' } },
        { say: 'Mennyi gyök 3600? Fejből nehéz. De a 3600 az 36-szor 100, és mindkettő négyzetszám! Gyök 36 az 6, gyök 100 az 10, a szorzatuk 60.',
          show: { t: 'line', tone: 'green', icon: '1', html: '√3600 = √(36 · 100) = √36 · √100 = 6 · 10 = <b>60</b>' } },
        { say: 'Visszafelé is használhatjuk! Gyök 2 szorozva gyök 18-cal: egyik sem szép szám, de együtt gyök 36, az pedig 6.',
          show: { t: 'line', tone: 'green', icon: '2', html: '√2 · √18 = √(2 · 18) = √36 = <b>6</b>' } },
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: '1. Azonosságok',
      title: 'Tört négyzetgyöke',
      steps: [
        { say: 'Törtnél hasonló a helyzet: a számlálóból és a nevezőből külön vonunk gyököt.',
          show: { t: 'callout', tone: 'indigo', title: 'Tört négyzetgyöke', html: '√(a / b) = √a / √b      (a ≥ 0, b > 0)' } },
        { say: 'Gyök 25 per 81: gyök 25 az 5, gyök 81 az 9, tehát az eredmény öt kilenced.',
          show: { t: 'line', tone: 'green', icon: '1', html: '√(25/81) = √25 / √81 = <b>5/9</b>' } },
        { say: 'Tizedestörtnél írjuk át törtté! A 0 egész 09 az 9 század, ennek a gyöke 3 tized, vagyis 0 egész 3.',
          show: { t: 'line', tone: 'green', icon: '2', html: '√0,09 = √(9/100) = 3/10 = <b>0,3</b>' } },
        { say: 'Egy gyakori hiba: gyök 0 egész 9 nem 0 egész 3! Hiszen 0 egész 3 a négyzeten 0 egész 09. Számoljátok vissza mindig!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>√0,9 = 0,3</s>      mert 0,3<sup>2</sup> = 0,09', badge: 'ellenőrizz!' } },
      ],
    },
    // 4 ------------------------------------------------------------------
    {
      kicker: '1. Azonosságok',
      title: 'Csapda: összegre nem működik!',
      steps: [
        { say: 'Itt van a legnagyobb csapda, ezért figyeljetek!',
          show: { t: 'note', html: 'Gyakori hiba!' } },
        { say: 'Szorzatra és törtre működik az azonosság. De összegre? Számoljuk ki gyök 9 plusz 16-ot! 9 meg 16 az 25, és gyök 25 az 5.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '√(9 + 16) = √25 = <b>5</b>' } },
        { say: 'Most vonjunk gyököt külön! Gyök 9 az 3, gyök 16 az 4, összesen 7. Ez nem 5!',
          show: { t: 'line', tone: 'amber', icon: '2', html: '√9 + √16 = 3 + 4 = <b>7</b>' } },
        { say: 'Tehát összeg és különbség gyöke nem egyenlő a gyökök összegével, illetve különbségével. Ezt kihúzom!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>√(a + b) = √a + √b</s>', badge: 'NEM igaz!' } },
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: '2. Kiemelés és bevitel',
      title: 'Kiemelés a gyökjel elé',
      steps: [
        { say: 'A szorzat azonosságát arra is használhatjuk, hogy egyszerűbb alakra hozzunk egy gyököt. Gyök 50: az 50 az 25-ször 2, és a 25 négyzetszám! Gyök 25 az 5, ezt kiemeljük a gyökjel elé: 5 gyök 2.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '√50 = √(25 · 2) = √25 · √2 = <b>5√2</b>' } },
        { say: 'A trükk: keressük meg a szám legnagyobb négyzetszám osztóját. A 72-nek a 36 a legnagyobb négyzetszám osztója, így gyök 72 az 6 gyök 2.',
          show: { t: 'line', tone: 'blue', icon: '2', html: '√72 = √(36 · 2) = <b>6√2</b>' } },
        { say: 'A 48-ban pedig a 16 van meg: gyök 48 az 4 gyök 3.',
          show: { t: 'line', tone: 'blue', icon: '3', html: '√48 = √(16 · 3) = <b>4√3</b>' } },
        { say: 'Vigyázat: ha kisebb négyzetszámot választunk, nem végeztünk! Gyök 72 az 2 gyök 18 is, de a 18-ból még kiemelhetünk.',
          show: { t: 'note', html: 'Mindig a <b>legnagyobb</b> négyzetszám osztót keresd!' } },
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: '2. Kiemelés és bevitel',
      title: 'Bevitel a gyökjel alá',
      steps: [
        { say: 'Visszafelé is mehetünk: a gyökjel előtti számot bevihetjük a gyökjel alá. Ehhez négyzetre kell emelni! 3 gyök 5: a 3 négyzete 9, 9-szer 5 az 45, tehát gyök 45.',
          show: { t: 'line', tone: 'purple', icon: '1', html: '3√5 = √(3<sup>2</sup> · 5) = √(9 · 5) = <b>√45</b>' } },
        { say: 'Mire jó ez? Összehasonlításra! Melyik a nagyobb: 3 gyök 5, vagy 2 gyök 11?',
          show: { t: 'line', tone: 'amber', icon: '?', html: '3√5   vagy   2√11 ?' } },
        { say: 'Vigyük be mindkettőt a gyökjel alá! 3 gyök 5 az gyök 45, 2 gyök 11 az gyök 44. A 45 nagyobb, tehát a 3 gyök 5 a nagyobb.',
          show: { t: 'result', html: '3√5 = √45  >  √44 = 2√11' } },
      ],
    },
    // 7 ------------------------------------------------------------------
    {
      kicker: '3. Becslés',
      title: 'Gyökök becslése',
      steps: [
        { say: 'Mennyi gyök 20? A 20 nem négyzetszám, így nem kapunk egész számot. De meg tudjuk becsülni! Keressük meg a 20-hoz legközelebbi négyzetszámokat: alatta a 16, fölötte a 25.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '16 < 20 < 25' } },
        { say: 'Vonjunk gyököt mindhárom számból: gyök 16 az 4, gyök 25 az 5. Tehát gyök 20 valahol 4 és 5 között van.',
          show: { t: 'line', tone: 'blue', icon: '2', html: '√16 < √20 < √25   ⟹   <b>4 < √20 < 5</b>' } },
        { say: 'Még egy: gyök 50. Alatta a 49, fölötte a 64, így gyök 50 7 és 8 közé esik, ráadásul nagyon közel a 7-hez.',
          show: { t: 'line', tone: 'indigo', icon: '3', html: '49 < 50 < 64   ⟹   <b>7 < √50 < 8</b>' } },
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: '3. Becslés',
      title: 'A videó eleji kérdés: a szoba',
      steps: [
        { say: 'És most jöjjön a videó eleji kérdés! A négyzet alakú szoba területe 20 négyzetméter, tehát az oldala gyök 20 méter. Hosszabb-e 4 és fél méternél?',
          show: { t: 'callout', tone: 'blue', title: '🏠 A szoba', html: 'Terület: 20 m<sup>2</sup>  ⟹  oldal: √20 m.   Hosszabb-e 4,5 m-nél?' } },
        { say: 'Az előbb láttuk, hogy gyök 20 4 és 5 között van. Ez még nem elég, a 4 és fél is pont ott van!',
          show: { t: 'line', tone: 'blue', icon: '1', html: '4 < √20 < 5' } },
        { say: 'Ügyes trükk: emeljük négyzetre a 4 és felet! 4 és fél a négyzeten 20 egész 25 század. Ez több, mint 20!',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '4,5<sup>2</sup> = 20,25 > 20' } },
        { say: 'Ha a 4 és fél négyzete nagyobb 20-nál, akkor a 4 és fél is nagyobb gyök 20-nál. Tehát a szoba oldala rövidebb 4 és fél méternél, körülbelül 4 egész 47 század méter.',
          show: { t: 'result', html: '√20 < 4,5   ⟹   az oldal <b>rövidebb</b>  (kb. 4,47 m)' } },
      ],
    },
    // 9 ------------------------------------------------------------------
    {
      kicker: '4. Irracionális számok',
      title: 'Gyök 2: egy különleges szám',
      steps: [
        { say: 'Mennyi pontosan gyök 2? Ha számológéppel kiszámoljuk: 1 egész 41421356, és így tovább.',
          show: { t: 'line', tone: 'blue', icon: '√', html: '√2 = 1,414 213 562 373 095 …' } },
        { say: 'A tizedesjegyek sosem érnek véget, és sosem kezdenek el ismétlődni sem. Emlékeztek? A racionális számok tizedestört alakja vagy véges, vagy szakaszos. Ez egyik sem!',
          show: { t: 'line', tone: 'amber', icon: '!', html: 'végtelen, de <b>nem szakaszos</b> tizedestört' } },
        { say: 'Ezért a gyök 2 nem írható fel két egész szám hányadosaként, vagyis nem racionális szám. Az ilyen számokat irracionális számoknak nevezzük.',
          show: { t: 'callout', tone: 'purple', title: 'Irracionális számok', html: 'Végtelen, <b>nem szakaszos</b> tizedestörtek; <b>nem</b> írhatók fel a/b alakban.' } },
        { say: 'Ilyen a gyök 3, a gyök 5, a gyök 10, és ilyen a kör számolásánál használt pí is.',
          show: { t: 'chips', items: [{ tone: 'purple', html: '√2' }, { tone: 'purple', html: '√3' }, { tone: 'purple', html: '√5' }, { tone: 'purple', html: '√10' }, { tone: 'purple', html: 'π' }] } },
      ],
    },
    // 10 -----------------------------------------------------------------
    {
      kicker: '4. Irracionális számok',
      title: 'A valós számok',
      steps: [
        { say: 'A racionális és az irracionális számok együtt alkotják a valós számok halmazát, ennek a jele dupla szárú R. Rajzoljuk le!',
          show: { t: 'venn', id: 'r', h: 560, pool: false,
            u: { label: 'ℝ  valós számok', x: 10, y: 10, w: 1660, h: 540 },
            sets: [{ name: 'Q', label: 'ℚ  racionális', cx: 620, cy: 290, rx: 470, ry: 220, tone: 'blue', lx: 300, ly: 100 }],
            items: [{ v: '−2', x: 450, y: 260 }, { v: '3/4', x: 640, y: 220 }, { v: '0,5', x: 820, y: 320 }, { v: '0,333…', x: 540, y: 380 },
              { v: '√2', x: 1260, y: 200 }, { v: '√5', x: 1420, y: 330 }, { v: 'π', x: 1280, y: 420 }] } },
        { say: 'A racionális számok kerülnek a nagy görbébe: például a mínusz 2, a háromnegyed, a 0 egész 5 és a 0 egész 333, és így tovább.',
          show: { t: 'do', id: 'r', put: [0, 1, 2, 3] } },
        { say: 'Az irracionális számok, például a gyök 2, a gyök 5 és a pí, a görbén kívül vannak, de a valós számok között.',
          show: { t: 'do', id: 'r', put: [4, 5, 6], tag: { text: 'irracionális', x: 1350, y: 100, tone: 'purple' } } },
        { say: 'Így a számhalmazaink teljes láncolata: N része Z-nek, Z része Q-nak, Q része R-nek.',
          show: { t: 'do', id: 'r', tag: { text: 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ', x: 620, y: 520, tone: 'blue' } } },
      ],
    },
    // 11 -----------------------------------------------------------------
    {
      kicker: 'Gyakorlás',
      title: 'Próbáld ki!',
      steps: [
        { say: 'Most ti jöttök! Hozzátok egyszerűbb alakra a gyök 75-öt! Négy válasz közül választhattok. Állítsd meg a videót, és gondold végig!',
          show: [{ t: 'callout', tone: 'amber', title: '⏸️ Kérdés', html: '√75 = ?' },
            { t: 'chips', items: [{ tone: 'blue', html: 'A) 3√5' }, { tone: 'blue', html: 'B) 5√3' }, { tone: 'blue', html: 'C) 25√3' }, { tone: 'blue', html: 'D) 15' }] }] },
        { say: 'Na, megvan? A 75 legnagyobb négyzetszám osztója a 25: 75 az 25-ször 3.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '√75 = √(25 · 3) = √25 · √3' } },
        { say: 'Gyök 25 az 5, tehát az eredmény 5 gyök 3. A helyes válasz a B.',
          show: { t: 'result', html: '√75 = <b>5√3</b>   ⟹   B' } },
        { say: 'Ellenőrzés: vigyük vissza az 5-öt a gyökjel alá! 5 a négyzeten 25, 25-ször 3 az 75. Stimmel!',
          show: { t: 'line', tone: 'green', icon: '✓', html: '5√3 = √(25 · 3) = √75  ✓' } },
      ],
    },
    // 12 -----------------------------------------------------------------
    {
      kicker: 'Összefoglalás',
      title: 'Mit tanultunk ma?',
      steps: [
        { say: 'Foglaljuk össze, mit tanultunk!' },
        { say: 'Szorzat és tört gyöke tényezőnként, illetve számlálóból és nevezőből külön vonható. Összegre ez nem igaz!',
          show: { t: 'line', tone: 'blue', icon: '1', html: '<b>√(a·b) = √a·√b</b>,  √(a/b) = √a/√b,  de √(a+b) ≠ √a + √b' } },
        { say: 'A legnagyobb négyzetszám osztót kiemelhetjük a gyökjel elé, és a gyökjel elé írt számot be is vihetjük négyzetre emelve.',
          show: { t: 'line', tone: 'purple', icon: '2', html: '<b>Kiemelés:</b> √50 = 5√2;   <b>bevitel:</b> 3√5 = √45' } },
        { say: 'Egy gyököt két szomszédos négyzetszám segítségével becsülhetünk meg.',
          show: { t: 'line', tone: 'indigo', icon: '3', html: '<b>Becslés:</b> 16 < 20 < 25 ⟹ 4 < √20 < 5' } },
        { say: 'Az irracionális számok végtelen, nem szakaszos tizedestörtek, és a racionálisakkal együtt adják a valós számokat.',
          show: { t: 'line', tone: 'green', icon: '4', html: '<b>Irracionális:</b> √2, √3, π …;   ℚ + irracionális = ℝ' } },
        { say: 'Most pedig próbáljátok ki magatokat a gyakorló feladatokban! Sziasztok!',
          show: { t: 'result', html: 'Jöhetnek a gyakorló feladatok! 💪' } },
      ],
    },
  ],
};
