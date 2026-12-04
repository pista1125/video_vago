// 8. osztály · I. Számok és betűk · 10. Betűs kifejezések szorzása és a kiemelés
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/betus-kifejezesek-szorzasa-es-kiemeles
//
// Minden dia "steps" listája: say = amit a tanár mond, show = ami közben megjelenik / íródik / mozdul.
// A dia hangfájlja: NN.* (NN = a dia sorszáma, pl. 02.mp3); az 1. dia a kamerás bevezető (01.mp4).

module.exports = {
  id: '8_10_betus_kifejezesek_szorzasa_es_kiemeles',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Betűs kifejezések szorzása és a kiemelés',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamera). Elemek: nev · cim · iras · jel · emoji · emojik · cimke · temak · csillogas
  bevezeto: [
    { say: 'Sziasztok! István vagyok, matematikatanár. Üdvözöllek titeket újra a nyolcadikos matekban!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy fejszámolással! Mennyi 37-szer 13, plusz 37-szer 87? Számológép nélkül, fejben! Adok rá tíz másodpercet.',
      show: [{ t: 'iras', text: '37 · 13 + 37 · 87 = ?', at: 0.25 }, { t: 'emoji', e: '⏱️', at: 0.75 }] },
    { say: 'Túl nehéz? Pedig van egy trükk, amivel pár másodperc alatt megvan. A videóban megmutatom!',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A trükk a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: hogyan szorzunk össze egytagú kifejezéseket, hogyan bontunk fel egy zárójelet, és végül a kiemelés, ami a zárójelbontás megfordítása.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Egytagúak szorzása', szo: 'egytagú' },
        { html: 'Zárójelbontás', szo: 'zárójelet' },
        { html: 'Kiemelés', szo: 'kiemelés' }] } },
    { say: 'Készítsetek elő egy füzetet meg egy tollat, és kezdjük is!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------
    // Személyes bevezető: itt kamerába beszélsz (01.mp4), a szöveg fent a "bevezeto" listában van.
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 10. lecke', title: 'Betűs kifejezések szorzása és a kiemelés', steps: [] },
    // 2 ------------------------------------------------------------------
    {
      kicker: '1. Egytagúak szorzása',
      title: 'Egytagú szorzása egytagúval',
      steps: [
        { say: 'Kezdjük az egytagú kifejezések szorzásával! A szabály: az együtthatókat összeszorozzuk, az azonos betűk kitevőit pedig összeadjuk, ahogy a hatványozásnál tanultuk.',
          show: { t: 'callout', tone: 'blue', title: 'Szabály', html: 'Együttható · együttható,   azonos betűknél a <b>kitevőket összeadjuk</b>:  a<sup>n</sup> · a<sup>m</sup> = a<sup>n+m</sup>' } },
        { say: '3x szorozva 4y-nal: 3-szor 4 az 12, a betűk mellé kerülnek: 12xy.',
          show: { t: 'line', tone: 'green', icon: '1', html: '3x · 4y = <b>12xy</b>' } },
        { say: '2a a négyzeten szorozva 5a a köbön: 2-szer 5 az 10, az a kitevői 2 meg 3, az 5. Tehát 10a az ötödiken.',
          show: { t: 'line', tone: 'green', icon: '2', html: '2a<sup>2</sup> · 5a<sup>3</sup> = (2 · 5) · a<sup>2+3</sup> = <b>10a<sup>5</sup></b>' } },
        { say: 'Előjellel is: mínusz 4x négyzet y szorozva 3xy köbbel. Az együttható mínusz 12, az x kitevője 2 meg 1, az 3, az y kitevője 1 meg 3, az 4.',
          show: { t: 'line', tone: 'green', icon: '3', html: '(−4x<sup>2</sup>y) · (3xy<sup>3</sup>) = <b>−12x<sup>3</sup>y<sup>4</sup></b>' } },
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: '2. Zárójelbontás',
      title: 'Egytagú szorzása többtagúval',
      steps: [
        { say: 'Mi a helyzet, ha egy zárójelet szorzunk? A széttagolhatóság szerint a zárójelen belül minden egyes tagot megszorzunk a kinti számmal.',
          show: { t: 'callout', tone: 'indigo', title: 'Zárójelbontás', html: 'a · (b + c − d) = ab + ac − ad      <b>minden</b> tagot megszorzunk!' } },
        { say: '3-szor, zárójelben 2x plusz 5: 3-szor 2x az 6x, 3-szor 5 az 15. Tehát 6x plusz 15.',
          show: { t: 'line', tone: 'green', icon: '1', html: '3 · (2x + 5) = <b>6x + 15</b>' } },
        { say: 'Itt van a leggyakoribb hiba: sokan csak az első tagot szorozzák meg, és 6x plusz 5 jön ki. Ez nem jó, kihúzom!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>3 · (2x + 5) = 6x + 5</s>', badge: 'az 5-öt is szorozni kell!' } },
        { say: 'Tipp: rajzoljatok egy-egy kis ívet a kinti számtól minden belső taghoz. Így egyiket sem felejtitek ki!',
          show: { t: 'note', html: 'Húzz ívet a kinti tényezőtől <b>minden</b> belső taghoz!' } },
      ],
    },
    // 4 ------------------------------------------------------------------
    {
      kicker: '2. Zárójelbontás',
      title: 'Figyelj az előjelekre!',
      steps: [
        { say: 'Ha a kinti tényező negatív, nagyon figyeljünk az előjelekre! Mínusz 2x szorozva, zárójelben 3x mínusz 4-gyel.',
          show: { t: 'callout', tone: 'blue', title: 'Feladat', html: '−2x · (3x − 4) = ?' } },
        { say: 'Mínusz 2x szorozva 3x-szel: mínusz 6x a négyzeten. Mínusz 2x szorozva mínusz 4-gyel: ez plusz 8x, mert két negatív szorzata pozitív!',
          show: { t: 'line', tone: 'green', icon: '✓', html: '= −6x<sup>2</sup> <b>+ 8x</b>', badge: '(−) · (−) = (+)' } },
        { say: 'Háromtagú zárójellel is ugyanígy megy: 4a négyzet szorozva 2a köb mínusz 3a plusz 1-gyel. Minden tagot megszorzunk: 8a az ötödiken, mínusz 12a a köbön, plusz 4a a négyzeten.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '4a<sup>2</sup> · (2a<sup>3</sup> − 3a + 1) = <b>8a<sup>5</sup> − 12a<sup>3</sup> + 4a<sup>2</sup></b>' } },
        { say: 'Figyeljétek meg: a plusz 1-et is megszoroztuk, ebből lett a 4a a négyzeten.',
          show: { t: 'note', html: 'Az <b>1</b>-es tagot se felejtsd el: 4a<sup>2</sup> · 1 = 4a<sup>2</sup>' } },
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: '3. Kiemelés',
      title: 'Kiemelés: a zárójelbontás visszafelé',
      steps: [
        { say: 'És most fordítsuk meg az egészet! A kiemelésnél egy összegből szorzatot csinálunk: a tagok közös tényezőjét a zárójel elé írjuk.',
          show: { t: 'callout', tone: 'purple', title: 'Kiemelés', html: 'ab + ac = <b>a</b> · (b + c)      a közös tényező a zárójel elé kerül' } },
        { say: 'Nézzük: 6x plusz 9. Mi a 6 és a 9 legnagyobb közös osztója? A 3. Ezt emeljük ki.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '6x + 9:    lnko(6, 9) = <b>3</b>' } },
        { say: 'Most minden tagot elosztunk 3-mal: 6x osztva 3-mal az 2x, 9 osztva 3-mal az 3. Ezek kerülnek a zárójelbe.',
          show: { t: 'result', html: '6x + 9 = <b>3 · (2x + 3)</b>' } },
        { say: 'Ellenőrizzük mindig fejben zárójelbontással! 3-szor 2x az 6x, 3-szor 3 az 9. Visszakaptuk, tehát jó!',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'Ellenőrzés: 3 · (2x + 3) = 6x + 9  ✓' } },
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: '3. Kiemelés',
      title: 'Betűket is kiemelhetünk',
      steps: [
        { say: 'Nemcsak számot, hanem betűt is kiemelhetünk! 8x a négyzeten mínusz 12x: a számokból a 4-et emeljük ki, és mindkét tagban van x is. Tehát 4x-et emelünk ki.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '8x<sup>2</sup> − 12x = <b>4x</b> · (2x − 3)' } },
        { say: 'Betűnél mindig a legkisebb kitevőt emeljük ki. 15a köb b négyzet plusz 10a négyzet b köb: a számokból 5, az a-ból a legkisebb kitevő a 2, a b-ből szintén 2.',
          show: { t: 'line', tone: 'blue', icon: '2', html: '15a<sup>3</sup>b<sup>2</sup> + 10a<sup>2</sup>b<sup>3</sup> = <b>5a<sup>2</sup>b<sup>2</sup></b> · (3a + 2b)' } },
        { say: 'A szabály: a számokból a legnagyobb közös osztót, a betűkből a legkisebb kitevőjű hatványt emeljük ki.',
          show: { t: 'callout', tone: 'green', title: 'Mit emelünk ki?', html: 'Számokból: a <b>legnagyobb közös osztót</b>.   Betűkből: a <b>legkisebb kitevőjű</b> hatványt.' } },
      ],
    },
    // 7 ------------------------------------------------------------------
    {
      kicker: '3. Kiemelés',
      title: 'Csapdák a kiemelésnél',
      steps: [
        { say: 'Nézzünk két csapdát! Az első: mínusz 4x mínusz 8. Ha mínusz 4-et emelünk ki, a zárójelben minden előjel megfordul: x plusz 2 marad.',
          show: { t: 'line', tone: 'amber', icon: '1', html: '−4x − 8 = <b>−4</b> · (x <b>+</b> 2)', badge: 'az előjelek megfordulnak!' } },
        { say: 'Ellenőrizzük: mínusz 4-szer x az mínusz 4x, mínusz 4-szer plusz 2 az mínusz 8. Stimmel!',
          show: { t: 'line', tone: 'green', icon: '✓', html: '−4 · (x + 2) = −4x − 8  ✓' } },
        { say: 'A második: 5a plusz 5. Ha kiemeljük az 5-öt, mi marad a második tag helyén? Sokan semmit sem írnak, de ott 1 marad! Hiszen 5 osztva 5-tel az 1.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>5a + 5 = 5 · (a)</s>      helyesen: 5a + 5 = 5 · (a <b>+ 1</b>)' } },
        { say: 'Jegyezzétek meg: ha egy tagot teljes egészében kiemelünk, a helyén 1 marad.',
          show: { t: 'note', html: 'Ha egy tag teljesen „elfogy”, a helyén <b>1</b> marad!' } },
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: '3. Kiemelés',
      title: 'A videó eleji feladat: 37 · 13 + 37 · 87',
      steps: [
        { say: 'És most jöjjön a videó eleji fejszámolás! 37-szer 13 plusz 37-szer 87. Észrevettétek? Mindkét tagban ott van a 37!',
          show: { t: 'line', tone: 'blue', icon: '1', html: '<b>37</b> · 13 + <b>37</b> · 87' } },
        { say: 'Emeljük ki! 37-szer, zárójelben 13 plusz 87.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '= 37 · (13 + 87)' } },
        { say: '13 meg 87 az pont 100! És 37-szer 100 az 3700. Kész is!',
          show: { t: 'result', html: '= 37 · 100 = <b>3700</b>  ⚡' } },
        { say: 'Még egy: 99-szer 7 plusz 7. A 7-et kiemeljük, és ne felejtsük el a helyén az 1-et! 7-szer, zárójelben 99 plusz 1, az 7-szer 100, vagyis 700.',
          show: { t: 'line', tone: 'green', icon: '⭐', html: '99 · 7 + 7 = 7 · (99 + 1) = 7 · 100 = <b>700</b>' } },
      ],
    },
    // 9 ------------------------------------------------------------------
    {
      kicker: 'Gyakorlás',
      title: 'Próbáld ki!',
      steps: [
        { say: 'Most ti jöttök! Emeljetek ki a 12x a négyzeten plusz 18x kifejezésből a lehető legtöbbet! Négy válasz közül választhattok. Állítsd meg a videót, és gondold végig!',
          show: [{ t: 'callout', tone: 'amber', title: '⏸️ Kérdés', html: '12x<sup>2</sup> + 18x = ?   (emelj ki a lehető legtöbbet!)' },
            { t: 'chips', items: [{ tone: 'blue', html: 'A) 6 · (2x<sup>2</sup> + 3x)' }, { tone: 'blue', html: 'B) 6x · (2x + 3)' }, { tone: 'blue', html: 'C) 3x · (4x + 6)' }, { tone: 'blue', html: 'D) 6x · (2x + 18)' }] }] },
        { say: 'Na, megvan? A 12 és a 18 legnagyobb közös osztója a 6, és mindkét tagban van x. Tehát 6x-et emelünk ki: marad 2x plusz 3. A helyes válasz a B.',
          show: { t: 'result', html: '12x<sup>2</sup> + 18x = <b>6x · (2x + 3)</b>   ⟹   B' } },
        { say: 'Az A és a C is egyenlő a kifejezéssel, de ott nem emeltünk ki mindent: az A-ban még kiemelhető egy x, a C-ben még egy 2. A D pedig hibás, mert a 18-at nem osztottuk el.',
          show: { t: 'line', tone: 'amber', icon: '!', html: 'A, C: nem a legtöbb;   D: <s>2x + 18</s> hibás' } },
      ],
    },
    // 10 -----------------------------------------------------------------
    {
      kicker: 'Összefoglalás',
      title: 'Mit tanultunk ma?',
      steps: [
        { say: 'Foglaljuk össze, mit tanultunk!' },
        { say: 'Egytagúak szorzásánál az együtthatókat összeszorozzuk, az azonos betűk kitevőit összeadjuk.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '<b>Egytagúak:</b> 2a<sup>2</sup> · 5a<sup>3</sup> = 10a<sup>5</sup>' } },
        { say: 'Zárójelbontásnál a kinti tényezővel minden belső tagot megszorzunk, és figyelünk az előjelekre.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '<b>Zárójelbontás:</b> −2x · (3x − 4) = −6x<sup>2</sup> + 8x' } },
        { say: 'A kiemelés a zárójelbontás megfordítása: a legnagyobb közös osztót és a legkisebb kitevőjű betűket emeljük ki, és mindig ellenőrzünk.',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>Kiemelés:</b> 8x<sup>2</sup> − 12x = 4x · (2x − 3)' } },
        { say: 'És a kiemeléssel fejben is villámgyorsan számolhattok. Most pedig próbáljátok ki magatokat a gyakorló feladatokban! Sziasztok!',
          show: { t: 'result', html: 'Jöhetnek a gyakorló feladatok! 💪' } },
      ],
    },
  ],
};
