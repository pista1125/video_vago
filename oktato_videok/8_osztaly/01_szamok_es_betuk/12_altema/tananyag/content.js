// 8. osztály · I. Számok és betűk · 12. Összefoglalás
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/osszefoglalas
//
// Minden dia "steps" listája: say = amit a tanár mond, show = ami közben megjelenik / íródik / mozdul.
// A dia hangfájlja: NN.* (NN = a dia sorszáma, pl. 02.mp3); az 1. dia a kamerás bevezető (01.mp4).

module.exports = {
  id: '8_12_osszefoglalas',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Összefoglalás – Számok és betűk',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamera). Elemek: nev · cim · iras · jel · emoji · emojik · cimke · temak · csillogas
  bevezeto: [
    { say: 'Sziasztok! István vagyok, matematikatanár. Üdvözöllek titeket az első fejezet utolsó videójában!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Ma átismételjük az egész fejezetet. Kezdésnek egy kérdés, ami két témát is összeköt: hány részhalmaza van egy 10 elemű halmaznak? Több, vagy kevesebb, mint ezer?',
      show: [{ t: 'iras', text: '10 elem: részhalmaz > 1000 ?', at: 0.45 }, { t: 'jel', text: '?', at: 0.8 }] },
    { say: 'Gondolkozz rajta! A videóban kiderül a válasz.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.35 }] },
    { say: 'Ma végigmegyünk a fejezet minden témáján: logika és halmazok, a racionális számok, a hatványozás és a négyzetgyök, a betűs kifejezések, és a végén jönnek a villámkérdések, amikkel ellenőrizhetitek magatokat.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Logika és halmazok', szo: 'logika' },
        { html: 'Racionális számok', szo: 'racionális' },
        { html: 'Hatvány és négyzetgyök', szo: 'hatványozás' },
        { html: 'Betűs kifejezések', szo: 'betűs' },
        { html: 'Villámkérdések ⚡', szo: 'villám' }] } },
    { say: 'Készítsetek elő egy füzetet meg egy tollat, és kezdjük is!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------
    // Személyes bevezető: itt kamerába beszélsz (01.mp4), a szöveg fent a "bevezeto" listában van.
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 12. lecke', title: 'Összefoglalás', steps: [] },
    // 2 ------------------------------------------------------------------
    {
      kicker: 'Áttekintés',
      title: 'A fejezet térképe',
      steps: [
        { say: 'Nézzük meg először madártávlatból, miről szólt ez a fejezet! Négy nagy témakört jártunk be. Az első a logika és a halmazok.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '<b>Logika és halmazok</b> – állítások, tagadás, skatulya-elv, halmazműveletek' } },
        { say: 'A második a racionális számok: törtek, tizedestörtek és a velük végzett műveletek.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>Racionális számok</b> – ℚ, tizedestörtek, előjelek, műveleti sorrend' } },
        { say: 'A harmadik a hatványozás és a négyzetgyökvonás.',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>Hatvány és gyök</b> – azonosságok, normálalak, négyzetgyök' } },
        { say: 'A negyedik pedig a betűs kifejezések, egészen a nevezetes azonosságokig.',
          show: { t: 'line', tone: 'indigo', icon: '4', html: '<b>Betűs kifejezések</b> – összevonás, kiemelés, nevezetes azonosságok' } },
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: '1. Logika',
      title: 'Logika: a legfontosabbak',
      steps: [
        { say: 'Kezdjük a logikával! A legfontosabb a tagadás. A „minden” tagadása: „van olyan, amelyik nem”. A „van olyan” tagadása: „egyik sem”.',
          show: { t: 'callout', tone: 'purple', title: 'Tagadás', html: '<b>minden</b> ⟶ van olyan, amelyik <b>nem</b>      <b>van olyan</b> ⟶ <b>egyik sem</b>' } },
        { say: 'Az „és” csak akkor igaz, ha mindkét állítás igaz. A „vagy” akkor igaz, ha legalább az egyik igaz.',
          show: { t: 'line', tone: 'indigo', icon: '∧', html: '<b>ÉS:</b> mindkettő igaz      <b>VAGY:</b> legalább az egyik igaz' } },
        { say: 'A skatulya-elv: ha több tárgyat teszünk a skatulyákba, mint ahány skatulya van, valamelyikbe legalább kettő kerül. Emlékeztek a zoknikra? Két szín, tehát három zokni elég.',
          show: { t: 'line', tone: 'green', icon: '🧦', html: '<b>Skatulya-elv:</b> n + 1 tárgy, n skatulya ⟹ valahol legalább 2' } },
      ],
    },
    // 4 ------------------------------------------------------------------
    {
      kicker: '2. Halmazok',
      title: 'Halmazok: a legfontosabbak',
      steps: [
        { say: 'Jöjjenek a halmazok! Egy n elemű halmaznak 2 az n-ediken részhalmaza van.',
          show: { t: 'line', tone: 'blue', icon: '⊆', html: '<b>Részhalmazok száma:</b> n elem ⟹ 2<sup>n</sup> részhalmaz' } },
        { say: 'A halmazműveletek: a metszet a közös rész, az unió az egyesítés, a különbségnél pedig számít a sorrend.',
          show: { t: 'line', tone: 'indigo', icon: '∩', html: '<b>A ∩ B</b> közös,  <b>A ∪ B</b> egyesítés,  <b>A \\ B</b> ≠ B \\ A' } },
        { say: 'A szita-formula pedig: az unió elemszáma egyenlő a két elemszám összege, mínusz a metszet elemszáma.',
          show: { t: 'callout', tone: 'green', title: 'Szita-formula', html: '|A ∪ B| = |A| + |B| − |A ∩ B|' } },
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: '2. Halmazok',
      title: 'A videó eleji kérdés: 10 elem',
      steps: [
        { say: 'És most jöjjön a videó eleji kérdés! Hány részhalmaza van egy 10 elemű halmaznak? A képlet szerint 2 a tizediken.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '10 elem ⟹ 2<sup>10</sup> részhalmaz' } },
        { say: 'Számoljuk ki! 2 az ötödiken 32, és 2 a tizediken az 2 az ötödiken a négyzeten, vagyis 32-szer 32. Ez 1024.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '2<sup>10</sup> = (2<sup>5</sup>)<sup>2</sup> = 32<sup>2</sup> = <b>1024</b>' } },
        { say: 'Tehát több, mint ezer! Egy mindössze 10 elemű halmaznak már több mint ezer részhalmaza van. Itt összeért a halmazok és a hatványozás témája.',
          show: { t: 'result', html: '1024 > 1000  ⟹  <b>több</b>, mint ezer! 🎉' } },
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: '3. Racionális számok',
      title: 'Racionális számok: a legfontosabbak',
      steps: [
        { say: 'A racionális számok felírhatók két egész szám hányadosaként. A számhalmazok egymásba ágyazódnak.',
          show: { t: 'line', tone: 'purple', icon: 'ℚ', html: '<b>ℚ:</b> a/b alakú számok (b ≠ 0);   ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ' } },
        { say: 'Egy tört akkor véges tizedestört, ha az egyszerűsített nevezőjében csak 2 és 5 van. A szakaszos tizedestörtet a 10-zel szorzás trükkjével írjuk vissza törtté.',
          show: { t: 'line', tone: 'green', icon: ',', html: '<b>Véges:</b> nevezőben csak 2 és 5;   0,777… = 7/9,   0,999… = 1' } },
        { say: 'Szorzásnál és osztásnál egyforma előjel esetén pozitív, különböző esetén negatív az eredmény.',
          show: { t: 'line', tone: 'blue', icon: '±', html: '<b>Előjelek:</b> (−) · (−) = (+),   (+) · (−) = (−)' } },
        { say: 'A műveleti sorrend: zárójel, hatvány, szorzás és osztás, végül összeadás és kivonás, balról jobbra.',
          show: { t: 'line', tone: 'indigo', icon: '↓', html: '<b>Sorrend:</b> zárójel → hatvány → · : → + −' } },
      ],
    },
    // 7 ------------------------------------------------------------------
    {
      kicker: '4. Hatványozás',
      title: 'Hatványozás: a legfontosabbak',
      steps: [
        { say: 'A hatványozás azonosságai: azonos alapú hatványok szorzásánál a kitevőket összeadjuk, osztásánál kivonjuk, hatvány hatványozásánál összeszorozzuk.',
          show: { t: 'callout', tone: 'blue', title: 'Azonosságok', html: 'a<sup>n</sup> · a<sup>m</sup> = a<sup>n+m</sup>     a<sup>n</sup> : a<sup>m</sup> = a<sup>n−m</sup>     (a<sup>n</sup>)<sup>m</sup> = a<sup>n·m</sup>' } },
        { say: 'Szorzatot és törtet tényezőnként hatványozunk.',
          show: { t: 'line', tone: 'indigo', icon: '·', html: '(ab)<sup>n</sup> = a<sup>n</sup>b<sup>n</sup>       (a/b)<sup>n</sup> = a<sup>n</sup>/b<sup>n</sup>' } },
        { say: 'A nulladik hatvány 1, a negatív kitevő reciprokot jelent.',
          show: { t: 'line', tone: 'purple', icon: '0', html: 'a<sup>0</sup> = 1       a<sup>−n</sup> = 1/a<sup>n</sup>       (a ≠ 0)' } },
        { say: 'A normálalak: egy 1 és 10 közötti szám szorozva 10 valahányadik hatványával. Emlékeztek? 42 hajtással a Holdig érnénk!',
          show: { t: 'line', tone: 'green', icon: '🌙', html: '<b>Normálalak:</b> a · 10<sup>k</sup>,  1 ≤ a < 10' } },
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: '5. Négyzetgyök',
      title: 'Négyzetgyök: a legfontosabbak',
      steps: [
        { say: 'A négyzetgyök az a nemnegatív szám, amelynek a négyzete a gyökjel alatti szám. Negatív szám alatt nincs gyök, és az eredmény sosem negatív.',
          show: { t: 'callout', tone: 'purple', title: 'Négyzetgyök', html: '√a = b  ⟺  b<sup>2</sup> = a,   ahol a ≥ 0 és b ≥ 0' } },
        { say: 'A négyzetre emelés és a gyökvonás kapcsolata: gyök a négyzet egyenlő a abszolútértékével.',
          show: { t: 'line', tone: 'blue', icon: '|a|', html: '√(a<sup>2</sup>) = |a|        (√a)<sup>2</sup> = a' } },
        { say: 'Szorzat és tört gyöke tényezőnként vonható, de összegé nem!',
          show: { t: 'line', tone: 'green', icon: '√', html: '√(ab) = √a · √b,   √(a/b) = √a / √b,   de <s>√(a + b) = √a + √b</s>' } },
        { say: 'Kiemelhetünk a gyökjel elé, becsülhetünk két négyzetszám között, és vannak irracionális számok, mint a gyök 2.',
          show: { t: 'line', tone: 'indigo', icon: '≈', html: '√50 = 5√2;    4 < √20 < 5;    √2 irracionális' } },
      ],
    },
    // 9 ------------------------------------------------------------------
    {
      kicker: '6. Betűs kifejezések',
      title: 'Betűs kifejezések: a legfontosabbak',
      steps: [
        { say: 'A betűs kifejezéseknél csak egynemű tagokat vonhatunk össze. A negatív számot mindig zárójelben helyettesítjük be.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '3x + 5x = 8x,   de 3x + 2y marad;    (−3)<sup>2</sup> = 9' } },
        { say: 'Zárójelbontásnál minden tagot megszorzunk, a kiemelés pedig ennek a megfordítása.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '3(2x + 5) = 6x + 15      6x + 9 = 3(2x + 3)' } },
        { say: 'És a három nevezetes azonosság, amit a felvételin is nagyon gyakran használunk.',
          show: { t: 'callout', tone: 'green', title: 'Nevezetes azonosságok', html: '(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup><br>(a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup><br>(a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup>' } },
      ],
    },
    // 10 -----------------------------------------------------------------
    {
      kicker: 'Villámkérdések',
      title: 'Villámkérdések – 1. rész',
      steps: [
        { say: 'És most jöjjenek a villámkérdések! Itt van három kérdés. Állítsd meg a videót, írd le a válaszaidat, és utána ellenőrizd!',
          show: { t: 'callout', tone: 'amber', title: '⏸️ Állítsd meg a videót!', html: '1. Tagadd: „Minden diák szereti a matekot.”<br>2. A = {1, 2, 3}, B = {2, 3, 4}.  A ∩ B = ?<br>3. A 7/12 véges vagy szakaszos tizedestört?' } },
        { say: 'Na, nézzük! Az első: a „minden” tagadása „van olyan, amelyik nem”: van olyan diák, aki nem szereti a matekot.',
          show: { t: 'line', tone: 'green', icon: '1', html: '„<b>Van olyan</b> diák, aki <b>nem</b> szereti a matekot.”' } },
        { say: 'A második: a közös elemek a 2 és a 3.',
          show: { t: 'line', tone: 'green', icon: '2', html: 'A ∩ B = <b>{2, 3}</b>' } },
        { say: 'A harmadik: a 12 az 2-szer 2-szer 3, van benne 3-as, és a 7 tizenketted nem egyszerűsíthető. Tehát szakaszos.',
          show: { t: 'line', tone: 'green', icon: '3', html: '12 = 2<sup>2</sup> · 3  ⟹  <b>szakaszos</b>' } },
      ],
    },
    // 11 -----------------------------------------------------------------
    {
      kicker: 'Villámkérdések',
      title: 'Villámkérdések – 2. rész',
      steps: [
        { say: 'Jöjjön még három kérdés! Állítsd meg a videót, és válaszolj!',
          show: { t: 'callout', tone: 'amber', title: '⏸️ Állítsd meg a videót!', html: '4. 2<sup>−2</sup> = ?<br>5. √(9 + 16) = ?<br>6. (x + 1)<sup>2</sup> = ?' } },
        { say: 'A negyedik: a negatív kitevő reciprokot jelent, 2 a mínusz másodikon egynegyed.',
          show: { t: 'line', tone: 'green', icon: '4', html: '2<sup>−2</sup> = 1/2<sup>2</sup> = <b>1/4</b>' } },
        { say: 'Az ötödik: előbb összeadunk, 9 meg 16 az 25, és gyök 25 az 5. Aki 7-et mondott, az beleesett a csapdába!',
          show: { t: 'line', tone: 'green', icon: '5', html: '√(9 + 16) = √25 = <b>5</b>    (nem 7!)' } },
        { say: 'A hatodik: az első nevezetes azonosság szerint x a négyzeten, plusz 2x, plusz 1. A középső tagot ne felejtsétek!',
          show: { t: 'line', tone: 'green', icon: '6', html: '(x + 1)<sup>2</sup> = <b>x<sup>2</sup> + 2x + 1</b>' } },
        { say: 'Hányat találtatok el? Ha mind a hatot, gratulálok! Ha nem, nézzétek vissza az adott témáról szóló videót.',
          show: { t: 'result', html: '6 / 6? Gratulálok! 🏆' } },
      ],
    },
    // 12 -----------------------------------------------------------------
    {
      kicker: 'Tippek',
      title: 'A leggyakoribb csapdák',
      steps: [
        { say: 'Végül összegyűjtöttem a fejezet leggyakoribb csapdáit. Ezekre a dolgozatban és a felvételin is nagyon figyeljetek!',
          show: { t: 'note', html: 'Ezekre figyelj a dolgozatban és a felvételin!' } },
        { say: 'A „minden” tagadása nem az, hogy „egyik sem”, hanem hogy „van olyan, amelyik nem”.',
          show: { t: 'line', tone: 'red', icon: '1', html: 'Tagadás: minden ⟶ <s>egyik sem</s> ⟶ <b>van olyan, amelyik nem</b>' } },
        { say: 'A negatív szám négyzete pozitív, de csak ha zárójelben van.',
          show: { t: 'line', tone: 'red', icon: '2', html: '(−3)<sup>2</sup> = 9,   de −3<sup>2</sup> = −9' } },
        { say: 'A négyzetgyök sosem negatív, és összegből nem vonhatunk tagonként gyököt.',
          show: { t: 'line', tone: 'red', icon: '3', html: '√25 = 5 (<s>±5</s>);    √(a + b) ≠ √a + √b' } },
        { say: 'Az összeg négyzeténél pedig sose felejtsétek el a középső tagot, a 2ab-t!',
          show: { t: 'line', tone: 'red', icon: '4', html: '(a + b)<sup>2</sup> ≠ a<sup>2</sup> + b<sup>2</sup>  —  ott a <b>2ab</b>!' } },
      ],
    },
    // 13 -----------------------------------------------------------------
    {
      kicker: 'Búcsú',
      title: 'Végigértünk az első fejezeten!',
      steps: [
        { say: 'Gratulálok, végigértetek a „Számok és betűk” fejezeten! Ez egy hosszú út volt a logikától a nevezetes azonosságokig.',
          show: { t: 'result', html: 'Kész az I. fejezet: Számok és betűk! 🎉' } },
        { say: 'Mielőtt témazáró dolgozatot írtok, oldjátok meg a gyakorló feladatokat, és ha valami nem megy, nézzétek vissza az adott videót.',
          show: { t: 'line', tone: 'blue', icon: '💡', html: 'Gyakorló feladatok + a nehéz részek videóinak visszanézése' } },
        { say: 'A következő fejezetben a geometriával folytatjuk. Ott találkozunk! Sziasztok!',
          show: { t: 'line', tone: 'purple', icon: '📐', html: 'Következik: <b>II. Geometria</b>  👋' } },
      ],
    },
  ],
};
