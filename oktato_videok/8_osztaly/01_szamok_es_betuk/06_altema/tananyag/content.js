// 8. osztály · I. Számok és betűk · 6. Hatványozás
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/hatvanyozas
//
// Minden dia "steps" listája: say = amit a tanár mond, show = ami közben megjelenik / íródik / mozdul.
// A dia hangfájlja: NN.* (NN = a dia sorszáma, pl. 02.mp3); az 1. dia a kamerás bevezető (01.mp4).
// Kitevő: <sup>…</sup>

module.exports = {
  id: '8_06_hatvanyozas',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Hatványozás',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamera). Elemek: nev · cim · iras · jel · emoji · emojik · cimke · temak · csillogas
  bevezeto: [
    { say: 'Sziasztok! István vagyok, matematikatanár. Üdvözöllek titeket újra a nyolcadikos matekban!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy kérdéssel! Fogj egy papírlapot, és hajtsd félbe. Aztán még egyszer, és még egyszer. Ha 42-szer félbe tudnád hajtani, milyen vastag lenne? Mint egy könyv? Mint egy ház? Vagy még annál is vastagabb?',
      show: [{ t: 'emojik', e: ['📄', '📚', '🏠'], size: 120, at: 0.15 }, { t: 'iras', text: '42 hajtás = ?', at: 0.55 }, { t: 'jel', text: '?', at: 0.8 }] },
    { say: 'Tippeljetek! A videó végére biztosan tudni fogjátok a választ, és nagyon meg fogtok lepődni.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: felidézzük, mi az a hatvány, megnézzük a hatványozás azonosságait, megtudjuk, mit jelent a nulla és a negatív kitevő, és végül a számok normálalakját.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Mi az a hatvány?', szo: 'mi az a hatvány' },
        { html: 'A hatványozás azonosságai', szo: 'azonosságait' },
        { html: '0 és negatív kitevő', szo: 'negatív kitevő' },
        { html: 'Normálalak', szo: 'normálalak' }] } },
    { say: 'Készítsetek elő egy füzetet meg egy tollat, és kezdjük is!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------
    // Személyes bevezető: itt kamerába beszélsz (01.mp4), a szöveg fent a "bevezeto" listában van.
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 6. lecke', title: 'Hatványozás', steps: [] },
    // 2 ------------------------------------------------------------------
    {
      kicker: '1. A hatvány',
      title: 'Mi az a hatvány?',
      steps: [
        { say: 'Kezdjük az ismétléssel! A hatvány egy rövidítés: ha ugyanazt a számot többször összeszorozzuk, hatványként írjuk fel.',
          show: { t: 'callout', tone: 'blue', title: 'Hatvány', html: 'a<sup>n</sup> = a · a · … · a     (<b>n</b> darab tényező)' } },
        { say: 'Az alul lévő számot alapnak, a fent lévőt kitevőnek hívjuk. Például 2 az ötödiken: az alap 2, a kitevő 5, vagyis öt darab 2-est szorzunk össze. Ez 32.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '2<sup>5</sup> = 2 · 2 · 2 · 2 · 2 = <b>32</b>', badge: 'alap: 2, kitevő: 5' } },
        { say: 'Negatív alapnál figyelni kell a zárójelre! Mínusz 3, zárójelben, a négyzeten: mínusz 3-szor mínusz 3, ez plusz 9.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '(−3)<sup>2</sup> = (−3) · (−3) = <b>+9</b>' } },
        { say: 'De zárójel nélkül a mínusz 3 a négyzeten azt jelenti, hogy csak a 3-at emeljük négyzetre, és elé tesszük a mínuszt. Ez mínusz 9!',
          show: { t: 'line', tone: 'red', icon: '!', html: '−3<sup>2</sup> = −(3 · 3) = <b>−9</b>', badge: 'nincs zárójel!' } },
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: '1. A hatvány',
      title: 'Hajtogassunk!',
      steps: [
        { say: 'Térjünk vissza a papírhoz! Nézzük meg, hány rétege lesz a papírnak a hajtások után.',
          show: { t: 'thead', cells: ['Hajtások száma', 'Rétegek száma'] } },
        { say: 'Egy hajtás után két réteg lesz, két hajtás után négy, három hajtás után nyolc. Minden hajtásnál megduplázódik a rétegek száma.',
          show: [{ t: 'trow', cells: ['1', '2 = 2<sup>1</sup>'] }, { t: 'trow', cells: ['2', '4 = 2<sup>2</sup>'] }, { t: 'trow', cells: ['3', '8 = 2<sup>3</sup>'] }] },
        { say: 'Tíz hajtás után már 2 a tizediken, vagyis 1024 réteg!',
          show: { t: 'trow', cells: ['10', '1024 = 2<sup>10</sup>'] } },
        { say: '42 hajtás után pedig 2 a negyvenkettediken réteg. Hogy ez mekkora szám, azt a videó végén számoljuk ki, mert ehhez még kell egy kis tudás.',
          show: { t: 'trow', cells: ['42', '2<sup>42</sup> = ?'] } },
      ],
    },
    // 4 ------------------------------------------------------------------
    {
      kicker: '2. Azonosságok',
      title: 'Azonos alapú hatványok szorzása és osztása',
      steps: [
        { say: 'Most nézzük a hatványozás azonosságait! 2 a harmadikon szorozva 2 a negyedikennel: ez három 2-es, meg még négy 2-es, összesen hét 2-es szorzata. Vagyis 2 a hetediken.',
          show: { t: 'line', tone: 'blue', icon: '·', html: '2<sup>3</sup> · 2<sup>4</sup> = (2 · 2 · 2) · (2 · 2 · 2 · 2) = 2<sup>7</sup>' } },
        { say: 'Az általános szabály: azonos alapú hatványok szorzásánál a kitevőket összeadjuk.',
          show: { t: 'callout', tone: 'blue', title: '1. azonosság', html: 'a<sup>n</sup> · a<sup>m</sup> = a<sup>n + m</sup>' } },
        { say: 'Osztásnál fordítva: 5 a hatodikon osztva 5 a negyedikennel. A négy 5-ös kiesik, marad 5 a négyzeten.',
          show: { t: 'line', tone: 'indigo', icon: ':', html: '5<sup>6</sup> : 5<sup>4</sup> = 5<sup>6 − 4</sup> = 5<sup>2</sup> = 25' } },
        { say: 'Vagyis azonos alapú hatványok osztásánál a kitevőket kivonjuk.',
          show: { t: 'callout', tone: 'indigo', title: '2. azonosság', html: 'a<sup>n</sup> : a<sup>m</sup> = a<sup>n − m</sup>     (a ≠ 0)' } },
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: '2. Azonosságok',
      title: 'Hatvány hatványa, szorzat és tört hatványa',
      steps: [
        { say: 'Mi a helyzet, ha egy hatványt újra hatványozunk? 2 a harmadikon, a négyzeten: ez 2 a harmadikon kétszer, vagyis 2 a hatodikon. A kitevőket összeszorozzuk.',
          show: { t: 'callout', tone: 'purple', title: '3. azonosság: hatvány hatványa', html: '(a<sup>n</sup>)<sup>m</sup> = a<sup>n · m</sup>      pl. (2<sup>3</sup>)<sup>2</sup> = 2<sup>6</sup>' } },
        { say: 'Szorzatot úgy is hatványozhatunk, hogy minden tényezőt külön hatványozunk. Például 2-szer 5, a harmadikon, az 2 a harmadikon szorozva 5 a harmadikonnal.',
          show: { t: 'callout', tone: 'green', title: '4. azonosság: szorzat hatványa', html: '(a · b)<sup>n</sup> = a<sup>n</sup> · b<sup>n</sup>      pl. (2 · 5)<sup>3</sup> = 2<sup>3</sup> · 5<sup>3</sup> = 1000' } },
        { say: 'Törtnél pedig a számlálót és a nevezőt is külön hatványozzuk: kétharmad a négyzeten az 4 kilenced.',
          show: { t: 'callout', tone: 'cyan', title: '5. azonosság: tört hatványa', html: '(a/b)<sup>n</sup> = a<sup>n</sup> / b<sup>n</sup>      pl. (2/3)<sup>2</sup> = 4/9' } },
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: '2. Azonosságok',
      title: 'Csapdák az azonosságoknál',
      steps: [
        { say: 'Itt nagyon sokan hibáznak, ezért figyeljetek!',
          show: { t: 'note', html: 'Gyakori hiba!' } },
        { say: 'Szorzásnál a kitevőket nem összeszorozzuk, hanem összeadjuk! 2 a harmadikon szorozva 2 a negyedikennel nem 2 a tizenkettediken. Kihúzom!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>2<sup>3</sup> · 2<sup>4</sup> = 2<sup>12</sup></s>     helyesen: 2<sup>7</sup>', badge: 'összeadjuk!' } },
        { say: 'Különböző alapú hatványokat nem vonhatunk össze így: 2 a harmadikon szorozva 3 a harmadikonnal nem 6 a hatodikon, hanem 6 a harmadikon.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>2<sup>3</sup> · 3<sup>3</sup> = 6<sup>6</sup></s>     helyesen: 6<sup>3</sup>' } },
        { say: 'És a legfontosabb: összeadásra nincs ilyen azonosság! 2 a harmadikon plusz 2 a negyediken nem 2 a hetediken. 8 meg 16 az 24, a 2 a hetediken pedig 128.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>2<sup>3</sup> + 2<sup>4</sup> = 2<sup>7</sup></s>     helyesen: 8 + 16 = 24', badge: 'összeadásra nincs!' } },
      ],
    },
    // 7 ------------------------------------------------------------------
    {
      kicker: '3. 0 és negatív kitevő',
      title: 'Mennyi 2 a nulladikon?',
      steps: [
        { say: 'Mit jelent az, hogy 2 a nulladikon? Nulla darab 2-est szorzunk össze? Nézzük meg egy mintázattal! Írjuk egymás alá a 2 hatványait.',
          show: { t: 'thead', cells: ['Hatvány', 'Érték'] } },
        { say: '2 a harmadikon 8, 2 a négyzeten 4, 2 az elsőn 2. Látjátok? Ahogy a kitevő eggyel csökken, az érték mindig a felére csökken.',
          show: [{ t: 'trow', cells: ['2<sup>3</sup>', '8'] }, { t: 'trow', cells: ['2<sup>2</sup>', '4'] }, { t: 'trow', cells: ['2<sup>1</sup>', '2'] }] },
        { say: 'Folytassuk! A 2-nek a fele 1, tehát 2 a nulladikon 1.',
          show: { t: 'trow', cells: ['2<sup>0</sup>', '<b>1</b>'] } },
        { say: 'És tovább! Az 1-nek a fele egyketted, annak a fele egynegyed. Így 2 a mínusz elsőn egyketted, 2 a mínusz másodikon egynegyed.',
          show: [{ t: 'trow', cells: ['2<sup>−1</sup>', '<b>1/2</b>'] }, { t: 'trow', cells: ['2<sup>−2</sup>', '<b>1/4</b>'] }] },
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: '3. 0 és negatív kitevő',
      title: 'A nulla és a negatív kitevő',
      steps: [
        { say: 'Írjuk fel a szabályt! Bármely nem nulla szám nulladik hatványa 1.',
          show: { t: 'callout', tone: 'blue', title: 'Nulla kitevő', html: 'a<sup>0</sup> = 1      (a ≠ 0)' } },
        { say: 'A negatív kitevő pedig azt jelenti, hogy a szám reciprokát vesszük: a a mínusz n-ediken egyenlő 1 per a az n-ediken.',
          show: { t: 'callout', tone: 'purple', title: 'Negatív kitevő', html: 'a<sup>−n</sup> = 1 / a<sup>n</sup>      (a ≠ 0)' } },
        { say: 'Például 2 a mínusz harmadikon egynyolcad, 10 a mínusz harmadikon pedig egyezred, vagyis 0 egész 001.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '2<sup>−3</sup> = 1/2<sup>3</sup> = 1/8        10<sup>−3</sup> = 1/1000 = 0,001' } },
        { say: 'Törtnél a negatív kitevő megfordítja a törtet: kétharmad a mínusz másodikon az háromketted a négyzeten, vagyis kilencnegyed.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '(2/3)<sup>−2</sup> = (3/2)<sup>2</sup> = 9/4' } },
        { say: 'Vigyázat: a negatív kitevőtől a szám nem lesz negatív! 2 a mínusz harmadikon nem mínusz 8, hanem egynyolcad.',
          show: { t: 'note', html: 'A negatív kitevő <b>nem</b> negatív számot jelent:  2<sup>−3</sup> ≠ −8' } },
      ],
    },
    // 9 ------------------------------------------------------------------
    {
      kicker: '4. Normálalak',
      title: 'Nagy számok normálalakja',
      steps: [
        { say: 'Most jöjjenek a nagyon nagy számok! A csillagászatban, a fizikában rengeteg nullát kellene leírni. Ehelyett normálalakot használunk: egy 1 és 10 közötti szám szorozva 10 valahányadik hatványával.',
          show: { t: 'callout', tone: 'blue', title: 'Normálalak', html: 'a · 10<sup>k</sup>,  ahol <b>1 ≤ a < 10</b>  és  k egész szám' } },
        { say: 'Például 350 ezer. A tizedesvesszőt addig toljuk balra, amíg 1 és 10 közötti számot kapunk: 3 egész 5. Ehhez 5 helyet léptünk, tehát 3 egész 5 szorozva 10 az ötödikennel.',
          show: { t: 'line', tone: 'green', icon: '1', html: '350 000 = 3,5 · 10<sup>5</sup>', badge: '5 hely balra' } },
        { say: 'A Föld és a Hold távolsága 384 ezer 400 kilométer. Normálalakban: 3 egész 844 szorozva 10 az ötödikennel kilométer. Ezt jegyezzétek meg, még szükségünk lesz rá!',
          show: { t: 'line', tone: 'indigo', icon: '🌙', html: 'Föld–Hold: 384 400 km = 3,844 · 10<sup>5</sup> km' } },
      ],
    },
    // 10 -----------------------------------------------------------------
    {
      kicker: '4. Normálalak',
      title: 'Kis számok normálalakja',
      steps: [
        { say: 'A nagyon kicsi számokat is felírhatjuk normálalakban, csak ekkor a kitevő negatív lesz. 0 egész 00042: a tizedesvesszőt 4 hellyel jobbra toljuk, így 4 egész 2 lesz. Ez 4 egész 2 szorozva 10 a mínusz negyedikennel.',
          show: { t: 'line', tone: 'green', icon: '1', html: '0,000 42 = 4,2 · 10<sup>−4</sup>', badge: '4 hely jobbra' } },
        { say: 'Egy atom mérete körülbelül egy tízmilliárdod méter. Normálalakban: 1 szorozva 10 a mínusz tizedikennel méter.',
          show: { t: 'line', tone: 'indigo', icon: '⚛️', html: 'atom: 0,000 000 000 1 m = 1 · 10<sup>−10</sup> m' } },
        { say: 'Jegyezzétek meg: ha a szám nagy, a kitevő pozitív, ha a szám 1-nél kisebb, a kitevő negatív.',
          show: { t: 'note', html: 'Nagy szám ⟹ <b>pozitív</b> kitevő      1-nél kisebb szám ⟹ <b>negatív</b> kitevő' } },
        { say: 'És egy csapda: a 42-szer 10 a harmadikon helyes érték, de nem normálalak, mert a 42 nagyobb 10-nél. Normálalakban 4 egész 2 szorozva 10 a negyedikennel.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>42 · 10<sup>3</sup></s> nem normálalak  ⟹  4,2 · 10<sup>4</sup>', badge: 'a < 10 kell!' } },
      ],
    },
    // 11 -----------------------------------------------------------------
    {
      kicker: '4. Normálalak',
      title: 'Számolás normálalakban',
      steps: [
        { say: 'Normálalakban könnyű szorozni: a számokat összeszorozzuk, a 10 hatványainál pedig a kitevőket összeadjuk.',
          show: { t: 'line', tone: 'blue', icon: '·', html: '(2 · 10<sup>4</sup>) · (3 · 10<sup>5</sup>) = 6 · 10<sup>9</sup>' } },
        { say: 'Osztásnál a számokat elosztjuk, a kitevőket kivonjuk.',
          show: { t: 'line', tone: 'indigo', icon: ':', html: '(8 · 10<sup>7</sup>) : (4 · 10<sup>3</sup>) = 2 · 10<sup>4</sup>' } },
        { say: 'Ha a szorzás után 10-nél nagyobb szám jön ki, igazítsunk rajta! 5-ször 4 az 20, de a 20 nem normálalak. A 20 az 2-szer 10, így 2 szorozva 10 a hatodikonnal lesz.',
          show: { t: 'line', tone: 'amber', icon: '!', html: '(5 · 10<sup>3</sup>) · (4 · 10<sup>2</sup>) = 20 · 10<sup>5</sup> = <b>2 · 10<sup>6</sup></b>' } },
      ],
    },
    // 12 -----------------------------------------------------------------
    {
      kicker: '4. Normálalak',
      title: 'A videó eleji kérdés: 42 hajtás',
      steps: [
        { say: 'És most jöjjön a videó eleji kérdés! 42 hajtás után 2 a negyvenkettediken réteg lesz. Egy jó becslés: 2 a tizediken 1024, ez majdnem pont ezer, vagyis 10 a harmadikon.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '2<sup>10</sup> = 1024 ≈ 10<sup>3</sup>' } },
        { say: 'Akkor 2 a negyvenediken az 2 a tizediken a negyediken, ez körülbelül 10 a tizenkettediken. 2 a negyvenkettediken ennek a négyszerese: körülbelül 4 egész 4 szorozva 10 a tizenkettediken réteg.',
          show: { t: 'line', tone: 'blue', icon: '2', html: '2<sup>42</sup> = 4 · (2<sup>10</sup>)<sup>4</sup> ≈ <b>4,4 · 10<sup>12</sup></b> réteg' } },
        { say: 'Egy papírlap körülbelül egytized milliméter vastag. A vastagság tehát 4 egész 4 szorozva 10 a tizenegyediken milliméter, ami átváltva 4 egész 4 szorozva 10 az ötödikennel kilométer.',
          show: { t: 'line', tone: 'indigo', icon: '3', html: '4,4 · 10<sup>12</sup> · 0,1 mm = 4,4 · 10<sup>11</sup> mm = <b>4,4 · 10<sup>5</sup> km</b>' } },
        { say: 'Ez 440 ezer kilométer! A Hold pedig 384 ezer kilométerre van. Vagyis a 42-szer félbehajtott papír a Holdig érne, sőt túl is nyúlna rajta!',
          show: { t: 'result', html: '440 000 km > 384 400 km  ⟹  a Holdig érne! 🌙' } },
        { say: 'A valóságban persze egy papírt legfeljebb hét-nyolc alkalommal tudunk félbehajtani. De ez a példa jól mutatja, milyen elképesztően gyorsan nőnek a hatványok!',
          show: { t: 'note', html: 'A hatványok <b>nagyon</b> gyorsan nőnek!' } },
      ],
    },
    // 13 -----------------------------------------------------------------
    {
      kicker: 'Gyakorlás',
      title: 'Próbáld ki!',
      steps: [
        { say: 'Most ti jöttök! Mennyi 2 az ötödiken szorozva 2 a mínusz harmadikonnal? Négy válasz közül választhattok. Állítsd meg a videót, és gondold végig!',
          show: [{ t: 'callout', tone: 'amber', title: '⏸️ Kérdés', html: '2<sup>5</sup> · 2<sup>−3</sup> = ?' },
            { t: 'chips', items: [{ tone: 'blue', html: 'A) 2<sup>−15</sup>' }, { tone: 'blue', html: 'B) 4' }, { tone: 'blue', html: 'C) 1/4' }, { tone: 'blue', html: 'D) 2<sup>8</sup>' }] }] },
        { say: 'Na, megvan? Azonos alapú hatványokat szorzunk, tehát a kitevőket összeadjuk: 5 plusz mínusz 3 az 2.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '2<sup>5</sup> · 2<sup>−3</sup> = 2<sup>5 + (−3)</sup> = 2<sup>2</sup>' } },
        { say: '2 a négyzeten 4. A helyes válasz a B.',
          show: { t: 'result', html: '2<sup>2</sup> = <b>4</b>   ⟹   B' } },
      ],
    },
    // 14 -----------------------------------------------------------------
    {
      kicker: 'Összefoglalás',
      title: 'Mit tanultunk ma?',
      steps: [
        { say: 'Foglaljuk össze, mit tanultunk!' },
        { say: 'A hatvány azonos tényezők szorzata. Figyeljünk a negatív alapnál a zárójelre!',
          show: { t: 'line', tone: 'blue', icon: '1', html: '<b>Hatvány:</b> a<sup>n</sup> = a · … · a;   (−3)<sup>2</sup> = 9, de −3<sup>2</sup> = −9' } },
        { say: 'Azonos alapú hatványok szorzásánál a kitevőket összeadjuk, osztásnál kivonjuk, hatvány hatványozásánál összeszorozzuk.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '<b>Azonosságok:</b> a<sup>n</sup>·a<sup>m</sup> = a<sup>n+m</sup>,  a<sup>n</sup>:a<sup>m</sup> = a<sup>n−m</sup>,  (a<sup>n</sup>)<sup>m</sup> = a<sup>n·m</sup>' } },
        { say: 'A nulladik hatvány 1, a negatív kitevő pedig reciprokot jelent.',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>a<sup>0</sup> = 1</b>,   <b>a<sup>−n</sup> = 1/a<sup>n</sup></b>' } },
        { say: 'A normálalak egy 1 és 10 közötti szám szorozva 10 egy egész kitevős hatványával.',
          show: { t: 'line', tone: 'green', icon: '4', html: '<b>Normálalak:</b> a · 10<sup>k</sup>,  1 ≤ a < 10' } },
        { say: 'És ne felejtsétek el: 42 hajtással a Holdig jutnánk! Most pedig próbáljátok ki magatokat a gyakorló feladatokban! Sziasztok!',
          show: { t: 'result', html: 'Jöhetnek a gyakorló feladatok! 💪' } },
      ],
    },
  ],
};
