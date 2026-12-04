// 8. osztály · I. Számok és betűk · 4. A racionális számok halmaza
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/a-racionalis-szamok-halmaza
//
// Minden dia "steps" listája: say = amit a tanár mond, show = ami közben megjelenik / íródik / mozdul.
// Venn-ábra: { t:'venn', id, h, u, sets, items, pool }   mozgatás: { t:'do', id, outline, put, hl, ring, tags }
// A dia hangfájlja: NN.* (NN = a dia sorszáma, pl. 02.mp3); az 1. dia a kamerás bevezető (01.mp4).
// Szakaszos tizedestört jelölése: pont a szakasz számjegye(i) fölött (0,3̇; a content.js-ben: <span class="szak">3</span>), mellette a kiírt alak (0,333…).

module.exports = {
  id: '8_04_racionalis_szamok_halmaza',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'A racionális számok halmaza',
  theme: 'blue',
  // 01. dia – személyes bevezető: a tanár kamerába beszél (01.mp4 a lecke mappájában), a feliratok a kép jobb oldalán jelennek meg.
  // Elemek: nev · cim · iras (a ceruza felírja) · jel · emoji · emojik · cimke · temak (témalista) · csillogas;  at: mikor jelenjen meg a lépésen belül (0–1)
  bevezeto: [
    { say: 'Sziasztok! István vagyok, matematikatanár. Üdvözöllek titeket újra a nyolcadikos matekban!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy kérdéssel! Melyik a nagyobb: a nulla egész kilenc-kilenc-kilenc, ahol a kilencesek sosem érnek véget, vagy az 1? Sokan rávágják, hogy az 1. Biztos ez?',
      show: [{ t: 'iras', text: '0,999…  vagy  1', at: 0.3 }, { t: 'jel', text: '?', at: 0.62 }, { t: 'emoji', e: '🤨', at: 0.85 }] },
    { say: 'Gondolkozz rajta! A videó végére biztosan tudni fogod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: hogyan épülnek egymásra a számhalmazok, mikor lesz egy tört véges és mikor végtelen tizedestört, hogyan írjuk vissza a szakaszos tizedestörtet törtté, és végül az ellentett, az abszolútérték és a reciprok.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Számhalmazok: ℕ ⊂ ℤ ⊂ ℚ', szo: 'számhalmazok' },
        { html: 'Véges és szakaszos tizedestörtek', szo: 'véges' },
        { html: 'Szakaszos tizedestört → tört', szo: 'írjuk vissza' },
        { html: 'Ellentett, abszolútérték, reciprok', szo: 'ellentett' }] } },
    { say: 'Készítsetek elő egy füzetet meg egy tollat, és kezdjük is!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------
    // Személyes bevezető: itt kamerába beszélsz (01.mp4), a szöveg fent a "bevezeto" listában van.
    // A leckevideóba nem kerül be dia; a kicker és a cím az intro címkártyájához kell.
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 4. lecke', title: 'A racionális számok halmaza', steps: [] },
    // 2 ------------------------------------------------------------------
    {
      kicker: '1. Számhalmazok',
      title: 'Miért kellettek új számok?',
      steps: [
        { say: 'Kezdjük egy kis történelemmel! A természetes számokkal tudunk összeadni és szorozni, de a kivonás nem mindig megy. Mennyi 3 mínusz 5? A természetes számok között nincs ilyen szám.',
          show: { t: 'line', tone: 'green', icon: 'ℕ', html: '3 − 5 = ?   ⟹  kellenek a negatív számok' } },
        { say: 'Ezért bevezették a negatív számokat, így lettek az egész számok. Ott már a kivonás mindig elvégezhető. De mi a helyzet az osztással? Mennyi 3 osztva 4-gyel? Egész szám ez sem.',
          show: { t: 'line', tone: 'blue', icon: 'ℤ', html: '3 : 4 = ?   ⟹  kellenek a törtek' } },
        { say: 'Így jutunk el a racionális számokhoz. Racionális szám minden olyan szám, amely felírható két egész szám hányadosaként, vagyis a per b alakban.',
          show: { t: 'callout', tone: 'purple', title: 'Racionális számok: ℚ', html: 'Azok a számok, amelyek felírhatók <b>két egész szám hányadosaként</b>:  <b>a/b</b>, ahol a, b egész és <b>b ≠ 0</b>.' } },
        { say: 'Egy fontos feltétel: a nevező nem lehet nulla, mert nullával nem osztunk!',
          show: { t: 'note', html: 'Nullával nem osztunk!  (b ≠ 0)' } },
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: '1. Számhalmazok',
      title: 'Hová tartozik?',
      steps: [
        { say: 'Rajzoljuk le a három számhalmazt! Középen a természetes számok, körülöttük az egész számok, és mindezt körbeveszik a racionális számok. Nézzük, hová kerül néhány szám!',
          show: { t: 'venn', id: 'nzq', h: 600, pool: false,
            sets: [{ name: 'N', label: 'ℕ', cx: 640, cy: 350, rx: 260, ry: 130, tone: 'green' },
              { name: 'Z', label: 'ℤ', cx: 760, cy: 330, rx: 520, ry: 200, tone: 'blue' },
              { name: 'Q', label: 'ℚ', cx: 840, cy: 300, rx: 780, ry: 270, tone: 'purple' }],
            items: [{ v: '7', x: 560, y: 330 }, { v: '0', x: 720, y: 330 },
              { v: '−3', x: 1040, y: 300 }, { v: '−18', x: 1120, y: 420 },
              { v: '3/4', x: 1420, y: 250 }, { v: '−2,5', x: 1440, y: 400 }, { v: '0,8', x: 170, y: 300 }, { v: '−1/3', x: 260, y: 440 }] } },
        { say: 'A 7 és a 0 természetes szám, ezek kerülnek a legbelső halmazba.',
          show: { t: 'do', id: 'nzq', put: [0, 1] } },
        { say: 'A mínusz 3 és a mínusz 18 egész szám, de nem természetes. Ezek az egész számok közé kerülnek, a természetes számokon kívülre.',
          show: { t: 'do', id: 'nzq', put: [2, 3] } },
        { say: 'A háromnegyed, a mínusz 2 egész 5 tized, a 0 egész 8 tized és a mínusz egyharmad nem egész szám, de racionális. Ezek a legkülső halmazba kerülnek.',
          show: { t: 'do', id: 'nzq', put: [4, 5, 6, 7] } },
        { say: 'Minden természetes szám egész szám is, és minden egész szám racionális is. A három halmaz tehát egymásba ágyazódik.',
          show: { t: 'do', id: 'nzq', tag: { text: 'ℕ ⊂ ℤ ⊂ ℚ', x: 1400, y: 540, tone: 'purple' } } },
      ],
    },
    // 4 ------------------------------------------------------------------
    {
      kicker: '1. Számhalmazok',
      title: 'Írjuk fel törtként!',
      steps: [
        { say: 'De honnan tudjuk, hogy egy szám racionális? Úgy, hogy felírjuk két egész szám hányadosaként. Kezdjük az egész számokkal: az 5 felírható úgy, hogy 5 per 1.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '5 = 5/1        −3 = −3/1        0 = 0/1', badge: 'egész számok' } },
        { say: 'A tizedestörtek is felírhatók törtként. A mínusz 2 egész 5 tized az mínusz 25 tized, vagyis egyszerűsítve mínusz öt ketted.',
          show: { t: 'line', tone: 'purple', icon: '✓', html: '−2,5 = −25/10 = −5/2' } },
        { say: 'A 0 egész 8 tized pedig 8 tized, vagyis négyötöd.',
          show: { t: 'line', tone: 'purple', icon: '✓', html: '0,8 = 8/10 = 4/5' } },
        { say: 'Tehát ezek mind racionális számok. A kérdés az, fordítva hogyan megy: egy törtből milyen tizedestört lesz?',
          show: { t: 'result', html: 'Mind felírható a/b alakban ⟹ mind <b>racionális</b>' } },
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: '2. Tizedestörtek',
      title: 'Véges tizedestörtek',
      steps: [
        { say: 'Minden racionális szám felírható tizedestört alakban is: egyszerűen elosztjuk a számlálót a nevezővel. 3 osztva 4-gyel 0 egész 75 század. Itt az osztás véget ér, ez egy véges tizedestört.',
          show: { t: 'line', tone: 'green', icon: '1', html: '3/4 = 0,75', badge: 'nevező: 4 = 2²' } },
        { say: '7 osztva 8-cal 0 egész 875 ezred. Ez is véges.',
          show: { t: 'line', tone: 'green', icon: '2', html: '7/8 = 0,875', badge: 'nevező: 8 = 2³' } },
        { say: '9 osztva 20-szal 0 egész 45 század. Ez is véges.',
          show: { t: 'line', tone: 'green', icon: '3', html: '9/20 = 0,45', badge: 'nevező: 20 = 2² · 5' } },
        { say: 'Látjátok, mi a közös bennük? A nevezőben csak a 2 és az 5 szerepel prímtényezőként. Ez nem véletlen: a 10 is 2-szer 5, ezért az ilyen nevezőt mindig fel tudjuk bővíteni 10-re, 100-ra vagy 1000-re.',
          show: { t: 'callout', tone: 'green', title: 'Mikor véges?', html: 'Ha a <b>tovább nem egyszerűsíthető</b> tört nevezőjében <b>csak a 2 és az 5</b> szerepel prímtényezőként.' } },
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: '2. Tizedestörtek',
      title: 'Végtelen szakaszos tizedestörtek',
      steps: [
        { say: 'És mi van, ha a nevezőben más prím is van? Osszuk el az 1-et 3-mal! 0 egész 3, 3, 3, és így tovább, az osztás sosem ér véget. A 3-as végtelen sokszor ismétlődik.',
          show: { t: 'line', tone: 'purple', icon: '1', html: '1/3 = 0,333… = 0,<span class="szak">3</span>', badge: 'tiszta szakaszos' } },
        { say: 'Az ismétlődő részt szakasznak hívjuk. Röviden úgy jelöljük, hogy a szakasz fölé pontot teszünk.',
          show: { t: 'note', html: 'Az ismétlődő rész a <b>szakasz</b>; jele: pont a szakasz fölött.' } },
        { say: '5 osztva 6-tal 0 egész 8, 3, 3, 3, és így tovább. Itt a 8 csak egyszer szerepel, utána ismétlődik a 3. Ez a vegyes szakaszos tizedestört.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '5/6 = 0,8333… = 0,8<span class="szak">3</span>', badge: 'vegyes szakaszos' } },
        { say: 'A szakasz hosszabb is lehet. A 4 heted például 0 egész 571428, és ez a hat számjegy ismétlődik újra és újra. Ilyenkor az első és az utolsó jegy fölé teszünk pontot.',
          show: { t: 'line', tone: 'indigo', icon: '3', html: '4/7 = 0,571428 571428… = 0,<span class="szak">5</span>7142<span class="szak">8</span>', badge: '6 jegyű szakasz' } },
        { say: 'A szabály tehát: ha a tovább nem egyszerűsíthető tört nevezőjében a 2-n és az 5-ön kívül más prím is van, például 3 vagy 7, akkor végtelen szakaszos tizedestört lesz belőle.',
          show: { t: 'callout', tone: 'purple', title: 'Mikor végtelen szakaszos?', html: 'Ha a nevezőben <b>a 2-n és az 5-ön kívül más prím is</b> van (3, 7, 11, …).' } },
      ],
    },
    // 7 ------------------------------------------------------------------
    {
      kicker: '2. Tizedestörtek',
      title: 'Véges vagy szakaszos?',
      steps: [
        { say: 'Most ti jöttök! Döntsétek el osztás nélkül, csak a nevezőt megnézve, hogy véges vagy végtelen szakaszos tizedestört lesz-e! Állítsd meg a videót, és gondold végig!',
          show: { t: 'thead', cells: ['Tört', 'Nevező', 'Tizedestört'] } },
        { say: 'Na, nézzük! A 3 nyolcad nevezője 8, ami 2 a harmadikon. Csak 2-es van benne, tehát véges.',
          show: { t: 'trow', cells: ['3/8', '8 = 2³', 'véges ✓'] } },
        { say: 'A 2 tizenötöd nevezője 15, ami 3-szor 5. Van benne 3-as, tehát végtelen szakaszos.',
          show: { t: 'trow', cells: ['2/15', '15 = 3 · 5', 'szakaszos ∞'] } },
        { say: 'A 7 huszad nevezője 20, ami 2-szer 2-szer 5. Ez véges.',
          show: { t: 'trow', cells: ['7/20', '20 = 2² · 5', 'véges ✓'] } },
        { say: 'És itt a csapda: 3 tizenketted. A 12-ben van 3-as, mégis véges! Miért? Mert a tört egyszerűsíthető: 3 tizenketted az egynegyed, és a 4-ben már csak 2-es van. Ezért kell mindig először egyszerűsíteni!',
          show: [{ t: 'trow', cells: ['3/12 = 1/4', '4 = 2²', 'véges ✓'] }, { t: 'note', html: 'Előbb mindig egyszerűsíts!' }] },
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: '3. Átírás törtté',
      title: 'Szakaszos tizedestörtből tört',
      steps: [
        { say: 'Most fordítva: egy végtelen szakaszos tizedestörtet írjunk vissza törtté! Hogyan szabadulhatunk meg a végtelen sok számjegytől? Van egy nagyon ügyes trükk. Legyen x egyenlő 0 egész 7, 7, 7, és így tovább.',
          show: { t: 'line', tone: 'blue', icon: '1', html: 'x = 0,777…' } },
        { say: 'Szorozzuk meg mindkét oldalt 10-zel! 10x egyenlő 7 egész 7, 7, 7, és így tovább.',
          show: { t: 'line', tone: 'blue', icon: '2', html: '10x = 7,777…' } },
        { say: 'És most jön a trükk: vonjuk ki az alsó sorból a felsőt! A tizedesvessző után mindkét számban pontosan ugyanazok a végtelen sok 7-esek állnak, ezért ezek kiesnek. 10x mínusz x az 9x, a jobb oldalon pedig 7 marad.',
          show: { t: 'line', tone: 'indigo', icon: '3', html: '10x − x = 7,777… − 0,777…   ⟹   9x = 7' } },
        { say: 'Ebből x egyenlő 7 kilenced. Ellenőrizhetitek: 7 osztva 9-cel tényleg 0 egész 777 és így tovább.',
          show: { t: 'result', html: 'x = <b>7/9</b>' } },
        { say: 'Ebből egy szabály is adódik: ha a szakasz egyjegyű, a szakasz számjegye kerül a számlálóba, a nevezőbe pedig 9. Ha kétjegyű, akkor 99 kerül a nevezőbe: például 0 egész 45, 45 és így tovább az 45 kilencvenkilenced, vagyis 5 tizenegyed.',
          show: { t: 'callout', tone: 'green', title: 'Szabály (tiszta szakaszos)', html: '0,<span class="szak">a</span> = a/9    ·    0,<span class="szak">4</span><span class="szak">5</span> = 45/99 = 5/11' } },
      ],
    },
    // 9 ------------------------------------------------------------------
    {
      kicker: '3. Átírás törtté',
      title: 'Vegyes szakaszos tizedestört',
      steps: [
        { say: 'A vegyes szakaszosnál egy kicsit többet kell dolgozni. Legyen y egyenlő 0 egész 2, 5, 5, 5, és így tovább. Itt a 2 nem ismétlődik, csak az 5.',
          show: { t: 'line', tone: 'blue', icon: '1', html: 'y = 0,2555…' } },
        { say: 'Most két szorzásra van szükség. Úgy szorzunk, hogy mindkét számban közvetlenül a tizedesvessző után kezdődjön a szakasz. 100y egyenlő 25 egész 5, 5, 5, a 10y pedig 2 egész 5, 5, 5.',
          show: [{ t: 'line', tone: 'blue', icon: '2', html: '100y = 25,555…' }, { t: 'line', tone: 'blue', icon: '3', html: '10y = 2,555…' }] },
        { say: 'Vonjuk ki egymásból a kettőt! A végtelen sok 5-ös ismét kiesik: 100y mínusz 10y az 90y, a jobb oldalon pedig 25 mínusz 2, vagyis 23.',
          show: { t: 'line', tone: 'indigo', icon: '4', html: '100y − 10y = 25 − 2   ⟹   90y = 23' } },
        { say: 'Tehát y egyenlő 23 kilencvened.',
          show: { t: 'result', html: 'y = <b>23/90</b>' } },
        { say: 'Jegyezzétek meg: a nevezőben annyi 9-es van, ahány számjegyű a szakasz, és utána annyi 0, ahány nem ismétlődő számjegy van előtte.',
          show: { t: 'note', html: 'Nevező: annyi <b>9</b>, ahány jegyű a szakasz, utána annyi <b>0</b>, ahány jegy előtte van.' } },
      ],
    },
    // 10 -----------------------------------------------------------------
    {
      kicker: '3. Átírás törtté',
      title: 'A videó eleji kérdés: 0,999… = 1?',
      steps: [
        { say: 'És most jöjjön a videó eleji kérdés! Melyik a nagyobb: a 0 egész 9, 9, 9 és így tovább, vagy az 1? Használjuk az előbbi trükköt! Legyen x egyenlő 0 egész 999 és így tovább.',
          show: { t: 'line', tone: 'blue', icon: '1', html: 'x = 0,999…' } },
        { say: 'Szorozzuk meg 10-zel: 10x egyenlő 9 egész 999 és így tovább.',
          show: { t: 'line', tone: 'blue', icon: '2', html: '10x = 9,999…' } },
        { say: 'Vonjuk ki az egyikből a másikat: 9x egyenlő 9.',
          show: { t: 'line', tone: 'indigo', icon: '3', html: '10x − x = 9,999… − 0,999…   ⟹   9x = 9' } },
        { say: 'Vagyis x egyenlő 1! A 0 egész 999 és így tovább nem kisebb az 1-nél, hanem pontosan egyenlő vele. Ugyanaz a szám, csak kétféleképpen leírva!',
          show: { t: 'result', html: '0,999… = <b>1</b>  🤯' } },
        { say: 'Ha nem hiszitek, gondoljátok meg: ha két szám különböző, akkor van köztük egy harmadik szám, például a kettő átlaga. De a 0 egész 999 és így tovább meg az 1 közé semmit sem tudunk beírni, mert a kilencesek sosem érnek véget.',
          show: { t: 'line', tone: 'amber', icon: '💡', html: 'A 0,999… és az 1 között <b>nincs más szám</b> ⟹ egyenlők.' } },
      ],
    },
    // 11 -----------------------------------------------------------------
    {
      kicker: '4. Ellentett, abszolútérték, reciprok',
      title: 'Ellentett és abszolútérték',
      steps: [
        { say: 'Végül három fontos fogalom. Az első az ellentett. Egy szám ellentettje az, amelyik csak az előjelében különbözik tőle. Egy szám és az ellentettje összege mindig 0.',
          show: { t: 'callout', tone: 'blue', title: 'Ellentett: −a', html: 'Ugyanaz a szám, <b>ellenkező előjellel</b>.  a + (−a) = 0' } },
        { say: 'Például az 5 ellentettje mínusz 5, a mínusz háromnegyed ellentettje pedig plusz háromnegyed.',
          show: { t: 'line', tone: 'blue', icon: '±', html: '5 ⟶ −5        −3/4 ⟶ +3/4' } },
        { say: 'A második az abszolútérték. Egy szám abszolútértéke azt mutatja meg, milyen messze van a számegyenesen a 0-tól. Két függőleges vonal közé írjuk.',
          show: { t: 'callout', tone: 'green', title: 'Abszolútérték: |a|', html: 'A szám <b>távolsága a 0-tól</b> a számegyenesen.' } },
        { say: 'A plusz 7 és a mínusz 7 is 7 egységre van a nullától, ezért mindkettő abszolútértéke 7. A nulla abszolútértéke pedig 0.',
          show: { t: 'line', tone: 'green', icon: '📏', html: '|+7| = 7        |−7| = 7        |0| = 0' } },
        { say: 'Mivel távolságról van szó, az abszolútérték soha nem lehet negatív!',
          show: { t: 'note', html: 'Az abszolútérték <b>soha nem negatív</b>:  |a| ≥ 0' } },
      ],
    },
    // 12 -----------------------------------------------------------------
    {
      kicker: '4. Ellentett, abszolútérték, reciprok',
      title: 'A reciprok',
      steps: [
        { say: 'A harmadik fogalom a reciprok. Egy szám reciproka az a szám, amellyel megszorozva 1-et kapunk. Törteknél ez egyszerű: fejre állítjuk a törtet.',
          show: { t: 'callout', tone: 'purple', title: 'Reciprok: 1/a', html: 'Az a szám, amellyel <b>a</b>-t megszorozva <b>1</b>-et kapunk:  a · (1/a) = 1' } },
        { say: 'A 4 reciproka egynegyed, hiszen 4-szer egynegyed az 1. A kétharmad reciproka háromketted.',
          show: { t: 'line', tone: 'purple', icon: '⇅', html: '4 ⟶ 1/4        2/3 ⟶ 3/2' } },
        { say: 'Figyelem: negatív szám reciproka is negatív! A mínusz öt heted reciproka mínusz hét ötöd, az előjel nem változik. Ezt sokan összekeverik az ellentettel.',
          show: { t: 'line', tone: 'amber', icon: '!', html: '−5/7 ⟶ −7/5', badge: 'az előjel marad!' } },
        { say: 'És egy fontos kivétel: a 0-nak nincs reciproka, mert a 0-t bármivel szorozva 0-t kapunk, sosem 1-et.',
          show: { t: 'line', tone: 'red', icon: '✗', html: 'A <b>0</b>-nak nincs reciproka.' } },
      ],
    },
    // 13 -----------------------------------------------------------------
    {
      kicker: '4. Ellentett, abszolútérték, reciprok',
      title: 'Csapda: az abszolútérték és a mínusz',
      steps: [
        { say: 'Itt nagyon sokan hibáznak, ezért figyeljetek!',
          show: { t: 'note', html: 'Gyakori hiba!' } },
        { say: 'Az abszolútérték mínusz 5 az plusz 5, hiszen a mínusz 5 is 5 egységre van a nullától.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '|−5| = 5' } },
        { say: 'De mi a helyzet ezzel: mínusz abszolútérték mínusz 5? Sokan rávágják, hogy 5. Ez nem jó, kihúzom!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>−|−5| = 5</s>', badge: 'Hibás' } },
        { say: 'Először kiszámoljuk a belsejét: az abszolútérték mínusz 5 az 5. Utána elé tesszük a mínuszt, így az eredmény mínusz 5.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '−|−5| = −(5) = <b>−5</b>', badge: 'Helyes' } },
        { say: 'Tehát: először mindig az abszolútértéket számoljuk ki, és csak utána foglalkozunk az előtte álló előjellel.',
          show: { t: 'line', tone: 'amber', icon: '💡', html: 'Először a <b>|…|</b> belsejét, utána az előjelet!' } },
      ],
    },
    // 14 -----------------------------------------------------------------
    {
      kicker: 'Gyakorlás',
      title: 'Próbáld ki!',
      steps: [
        { say: 'Végül egy kérdés nektek! Írjátok fel a 0 egész 6, 6, 6 és így tovább tizedestörtet tovább már nem egyszerűsíthető törtként! Négy válasz közül választhattok. Állítsd meg a videót, és gondold végig!',
          show: [{ t: 'callout', tone: 'amber', title: '⏸️ Kérdés', html: 'Írd fel a <b>0,666… = 0,<span class="szak">6</span></b> számot tovább nem egyszerűsíthető törtként!' },
            { t: 'chips', items: [{ tone: 'blue', html: 'A) 6/10' }, { tone: 'blue', html: 'B) 2/3' }, { tone: 'blue', html: 'C) 6/99' }, { tone: 'blue', html: 'D) 3/5' }] }] },
        { say: 'Na, megvan? Tiszta szakaszos, egyjegyű a szakasz, tehát a szabály szerint 6 kilenced.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '0,<span class="szak">6</span> = 6/9' } },
        { say: 'Ezt még 3-mal egyszerűsíthetjük: 2 harmad. A helyes válasz tehát a B.',
          show: { t: 'result', html: '6/9 = <b>2/3</b>   ⟹   a helyes válasz: <b>B</b>' } },
        { say: 'Ellenőrzés: 2 osztva 3-mal tényleg 0 egész 666 és így tovább. A 6 tized azért nem jó, mert az csak 0 egész 6, a végtelen sok 6-os nélkül.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '2 : 3 = 0,666…    (a 6/10 csak 0,6!)' } },
      ],
    },
    // 15 -----------------------------------------------------------------
    {
      kicker: 'Összefoglalás',
      title: 'Mit tanultunk ma?',
      steps: [
        { say: 'Foglaljuk össze, mit tanultunk!' },
        { say: 'A racionális számok felírhatók két egész szám hányadosaként, és a számhalmazok egymásba ágyazódnak: N része Z-nek, Z része Q-nak.',
          show: { t: 'line', tone: 'purple', icon: '1', html: '<b>ℚ:</b> a/b alakú számok (b ≠ 0) · ℕ ⊂ ℤ ⊂ ℚ' } },
        { say: 'Ha az egyszerűsített tört nevezőjében csak 2 és 5 van, véges tizedestört lesz, különben végtelen szakaszos.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>Véges</b>, ha a nevezőben csak 2 és 5 van; különben <b>szakaszos</b>' } },
        { say: 'A szakaszos tizedestörtet a 10-zel szorzás és a kivonás trükkjével írhatjuk vissza törtté.',
          show: { t: 'line', tone: 'indigo', icon: '3', html: '<b>Szakaszos → tört:</b> 0,<span class="szak">7</span> = 7/9 · 0,2<span class="szak">5</span> = 23/90' } },
        { say: 'Az ellentett előjelet vált, az abszolútérték a 0-tól mért távolság, a reciprok pedig a fejre állított tört.',
          show: { t: 'line', tone: 'blue', icon: '4', html: '<b>Ellentett</b> −a · <b>abszolútérték</b> |a| ≥ 0 · <b>reciprok</b> 1/a' } },
        { say: 'És ne felejtsétek el: a 0 egész 999 és így tovább pontosan 1!',
          show: { t: 'line', tone: 'amber', icon: '🤯', html: '0,999… = 1' } },
        { say: 'Most pedig próbáljátok ki magatokat a gyakorló feladatokban! Sziasztok!',
          show: { t: 'result', html: 'Jöhetnek a gyakorló feladatok! 💪' } },
      ],
    },
  ],
};
