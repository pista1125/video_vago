// 8. osztály · I. Számok és betűk · 5. Mit tudunk a racionális számokról?
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/mit-tudunk-a-racionalis-szamokrol
//
// Minden dia "steps" listája: say = amit a tanár mond, show = ami közben megjelenik / íródik / mozdul.
// A dia hangfájlja: NN.* (NN = a dia sorszáma, pl. 02.mp3); az 1. dia a kamerás bevezető (01.mp4).

module.exports = {
  id: '8_05_mit_tudunk_a_racionalis_szamokrol',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Mit tudunk a racionális számokról?',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamera). Elemek: nev · cim · iras · jel · emoji · emojik · cimke · temak · csillogas
  bevezeto: [
    { say: 'Sziasztok! István vagyok, matematikatanár. Üdvözöllek titeket újra a nyolcadikos matekban!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy fejszámolással! Mennyi 2 egész 5 tized szorozva 17-tel, szorozva 4-gyel? Számológép nincs, papír sincs. Adok rá tíz másodpercet!',
      show: [{ t: 'iras', text: '2,5 · 17 · 4 = ?', at: 0.25 }, { t: 'emoji', e: '⏱️', at: 0.75 }] },
    { say: 'Nehéz? A videóban megmutatom, hogyan lehet kiszámolni három másodperc alatt!',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A trükk a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: a műveletek tulajdonságai és az ésszerű számolás, az előjelszabályok, a műveleti sorrend, és végül a törtekkel végzett műveletek.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A műveletek tulajdonságai', szo: 'tulajdonságai' },
        { html: 'Ésszerű számolás', szo: 'ésszerű' },
        { html: 'Előjelszabályok', szo: 'előjel' },
        { html: 'Műveleti sorrend', szo: 'sorrend' },
        { html: 'Műveletek törtekkel', szo: 'törtekkel' }] } },
    { say: 'Készítsetek elő egy füzetet meg egy tollat, és kezdjük is!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------
    // Személyes bevezető: itt kamerába beszélsz (01.mp4), a szöveg fent a "bevezeto" listában van.
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 5. lecke', title: 'Mit tudunk a racionális számokról?', steps: [] },
    // 2 ------------------------------------------------------------------
    {
      kicker: '1. Műveleti tulajdonságok',
      title: 'Felcserélhetőség és csoportosíthatóság',
      steps: [
        { say: 'Kezdjük a műveletek tulajdonságaival! Az első a felcserélhetőség: összeadásnál és szorzásnál mindegy, milyen sorrendben írjuk a tagokat vagy a tényezőket.',
          show: { t: 'callout', tone: 'blue', title: 'Felcserélhetőség (kommutativitás)', html: 'a + b = b + a        a · b = b · a' } },
        { say: 'Vigyázat: kivonásnál és osztásnál ez nem igaz! 5 mínusz 3 nem ugyanaz, mint 3 mínusz 5, és 8 osztva 2-vel sem ugyanaz, mint 2 osztva 8-cal.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '5 − 3 ≠ 3 − 5        8 : 2 ≠ 2 : 8', badge: 'kivonás, osztás' } },
        { say: 'A második a csoportosíthatóság: ha több számot adunk össze vagy szorzunk össze, mindegy, melyik kettővel kezdjük.',
          show: { t: 'callout', tone: 'indigo', title: 'Csoportosíthatóság (asszociativitás)', html: '(a + b) + c = a + (b + c)        (a · b) · c = a · (b · c)' } },
        { say: 'Ez nagyon hasznos! 17 plusz 38 plusz 3: ha előbb a 17-et és a 3-at adom össze, az 20, és 20 meg 38 az 58. Sokkal könnyebb!',
          show: { t: 'line', tone: 'green', icon: '✓', html: '17 + 38 + 3 = (17 + 3) + 38 = 20 + 38 = <b>58</b>' } },
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: '1. Műveleti tulajdonságok',
      title: 'Széttagolhatóság',
      steps: [
        { say: 'A harmadik tulajdonság a széttagolhatóság. Ha egy összeget szorzunk egy számmal, akkor az összeg minden tagját külön megszorozhatjuk, és utána összeadjuk.',
          show: { t: 'callout', tone: 'purple', title: 'Széttagolhatóság (disztributivitás)', html: 'a · (b + c) = a · b + a · c' } },
        { say: 'Például 7-szer 102: a 102 az 100 meg 2. 7-szer 100 az 700, 7-szer 2 az 14, együtt 714.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '7 · 102 = 7 · (100 + 2) = 700 + 14 = <b>714</b>' } },
        { say: 'Osztással is működik: egy összeget úgy is eloszthatunk, hogy minden tagját külön elosztjuk.',
          show: { t: 'callout', tone: 'purple', title: 'Osztásnál is', html: '(a + b) : c = a : c + b : c     (c ≠ 0)' } },
        { say: 'Például 69 osztva 3-mal: a 69 az 60 meg 9. 60 osztva 3-mal 20, 9 osztva 3-mal 3, együtt 23.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '69 : 3 = (60 + 9) : 3 = 20 + 3 = <b>23</b>' } },
      ],
    },
    // 4 ------------------------------------------------------------------
    {
      kicker: '2. Ésszerű számolás',
      title: 'A videó eleji feladat: 2,5 · 17 · 4',
      steps: [
        { say: 'És most jöjjön a videó eleji fejszámolás! 2 egész 5 tized szorozva 17-tel, szorozva 4-gyel. Ha balról jobbra számolunk, 2 egész 5 tized szorozva 17-tel az 42 egész 5 tized, és ezt még szorozni kell 4-gyel. Ez fejben elég nehéz.',
          show: { t: 'line', tone: 'amber', icon: '😓', html: '2,5 · 17 · 4 = 42,5 · 4 = …' } },
        { say: 'De a tulajdonságaink szerint a tényezőket felcserélhetjük és csoportosíthatjuk! Vegyük előre a 2 egész 5 tizedet és a 4-et: ezek szorzata pont 10.',
          show: { t: 'line', tone: 'blue', icon: '⇄', html: '2,5 · 17 · 4 = (2,5 · 4) · 17' } },
        { say: '10-szer 17 pedig 170. Három másodperc!',
          show: { t: 'result', html: '(2,5 · 4) · 17 = 10 · 17 = <b>170</b>  ⚡' } },
        { say: 'Ez az ésszerű számolás lényege: mielőtt nekiállunk számolni, nézzük meg, mely számok adnak össze vagy szoroznak össze kerek számot!',
          show: { t: 'note', html: 'Keresd a <b>kerek</b> számot adó párokat: 2,5 · 4 = 10,  25 · 4 = 100,  0,5 · 2 = 1' } },
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: '2. Ésszerű számolás',
      title: 'Még egy trükk: a kiemelés',
      steps: [
        { say: 'Nézzünk még egy trükköt! 14-szer háromheted, plusz 21-szer háromheted. Ha külön kiszámolnánk mindkét szorzatot, sok törttel kellene dolgozni.',
          show: { t: 'line', tone: 'amber', icon: '?', html: '14 · 3/7 + 21 · 3/7 = ?' } },
        { say: 'De figyeljük meg: mindkét tagban ott van a háromheted! A széttagolhatóságot visszafelé is használhatjuk: a közös tényezőt kiemeljük.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '14 · 3/7 + 21 · 3/7 = (14 + 21) · 3/7' } },
        { say: '14 meg 21 az 35, és 35-ször háromheted: 35 osztva 7-tel 5, szorozva 3-mal 15.',
          show: { t: 'result', html: '35 · 3/7 = 5 · 3 = <b>15</b>' } },
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: '3. Előjelszabályok',
      title: 'Szorzás és osztás előjele',
      steps: [
        { say: 'Most jöjjenek az előjelek! Szorzásnál és osztásnál az előjelet külön határozzuk meg. Készítsünk egy táblázatot!',
          show: { t: 'thead', cells: ['·  vagy  :', '+', '−'] } },
        { say: 'Pozitív szorozva pozitívval pozitív, pozitív szorozva negatívval negatív.',
          show: { t: 'trow', cells: ['+', '+', '−'] } },
        { say: 'Negatív szorozva pozitívval negatív, és negatív szorozva negatívval pozitív!',
          show: { t: 'trow', cells: ['−', '−', '+'] } },
        { say: 'Röviden: ha a két előjel egyforma, az eredmény pozitív, ha különböző, negatív. Például mínusz 3 szorozva mínusz 4-gyel plusz 12, mínusz 12 osztva 4-gyel pedig mínusz 3.',
          show: { t: 'line', tone: 'green', icon: '±', html: '(−3) · (−4) = <b>+12</b>        (−12) : 4 = <b>−3</b>', badge: 'egyforma: +, különböző: −' } },
      ],
    },
    // 7 ------------------------------------------------------------------
    {
      kicker: '3. Előjelszabályok',
      title: 'Ha sok a negatív tényező',
      steps: [
        { say: 'És ha sok tényezőt szorzunk össze? Mínusz 1 szorozva mínusz 2-vel, szorozva mínusz 3-mal. Az első kettő szorzata plusz 2, ezt szorozzuk mínusz 3-mal: mínusz 6.',
          show: { t: 'line', tone: 'red', icon: '3', html: '(−1) · (−2) · (−3) = <b>−6</b>', badge: '3 negatív' } },
        { say: 'Mínusz 2 négyszer egymás után szorozva: plusz 16. Itt négy negatív tényező van.',
          show: { t: 'line', tone: 'green', icon: '4', html: '(−2) · (−2) · (−2) · (−2) = <b>+16</b>', badge: '4 negatív' } },
        { say: 'A szabály: a negatív tényezők párosával kioltják egymást. Ha páros sok negatív tényező van, a szorzat pozitív, ha páratlan sok, negatív.',
          show: { t: 'callout', tone: 'purple', title: 'Szabály', html: '<b>Páros</b> sok negatív tényező ⟹ <b>pozitív</b>      <b>páratlan</b> sok ⟹ <b>negatív</b>' } },
        { say: 'Tipp: először csak számoljátok meg a mínuszokat, és írjátok le az előjelet. Utána már csak a számokkal kell foglalkozni.',
          show: { t: 'note', html: 'Előbb számold meg a mínuszokat!' } },
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: '4. Műveleti sorrend',
      title: 'Milyen sorrendben számolunk?',
      steps: [
        { say: 'Ha egy feladatban többféle művelet van, fontos a sorrend. Először mindig a zárójeleket számoljuk ki, a legbelsőtől kifelé haladva.',
          show: { t: 'line', tone: 'purple', icon: '1', html: '<b>Zárójelek</b> – belülről kifelé:  ( )  [ ]  { }' } },
        { say: 'Utána jön a hatványozás és a gyökvonás.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '<b>Hatványozás</b>, gyökvonás' } },
        { say: 'Aztán a szorzás és az osztás, balról jobbra haladva.',
          show: { t: 'line', tone: 'blue', icon: '3', html: '<b>Szorzás, osztás</b> – balról jobbra' } },
        { say: 'És végül az összeadás és a kivonás, szintén balról jobbra.',
          show: { t: 'line', tone: 'green', icon: '4', html: '<b>Összeadás, kivonás</b> – balról jobbra' } },
      ],
    },
    // 9 ------------------------------------------------------------------
    {
      kicker: '4. Műveleti sorrend',
      title: 'Számoljunk lépésről lépésre!',
      steps: [
        { say: 'Nézzünk egy példát! 20 mínusz 3-szor, zárójelben 4 mínusz 6, a négyzeten, osztva 6-tal.',
          show: { t: 'callout', tone: 'blue', title: 'Feladat', html: '20 − 3 · (4 − 6)<sup>2</sup> : 6 = ?' } },
        { say: 'Először a zárójel: 4 mínusz 6 az mínusz 2. Utána a hatvány: mínusz 2 a négyzeten plusz 4.',
          show: { t: 'line', tone: 'purple', icon: '1', html: '= 20 − 3 · (−2)<sup>2</sup> : 6 = 20 − 3 · 4 : 6' } },
        { say: 'Most a szorzás és az osztás, balról jobbra: 3-szor 4 az 12, 12 osztva 6-tal 2.',
          show: { t: 'line', tone: 'blue', icon: '2', html: '= 20 − 12 : 6 = 20 − 2' } },
        { say: 'Végül a kivonás: 20 mínusz 2 az 18.',
          show: { t: 'result', html: '= <b>18</b>' } },
        { say: 'Egy gyakori csapda: 12 osztva 3-mal, szorozva 2-vel. Sokan előbb a 3-szor 2-t számolják, és 2 jön ki. De a szorzás és az osztás egyenrangú, balról jobbra haladunk: 12 osztva 3-mal 4, szorozva 2-vel 8.',
          show: { t: 'line', tone: 'red', icon: '!', html: '12 : 3 · 2 = 4 · 2 = <b>8</b>    (<s>12 : 6 = 2</s>)', badge: 'balról jobbra!' } },
      ],
    },
    // 10 -----------------------------------------------------------------
    {
      kicker: '5. Műveletek törtekkel',
      title: 'Törtek összeadása és kivonása',
      steps: [
        { say: 'Végül a törtek. Összeadni és kivonni csak azonos nevezőjű törteket tudunk, ezért először közös nevezőre hozzuk őket.',
          show: { t: 'callout', tone: 'blue', title: 'Összeadás, kivonás', html: 'Előbb <b>közös nevezőre</b> hozunk, utána a számlálókat adjuk össze vagy vonjuk ki.' } },
        { say: 'Kétharmad meg egynegyed: a közös nevező 12. Kétharmad az 8 tizenketted, egynegyed az 3 tizenketted, együtt 11 tizenketted.',
          show: { t: 'line', tone: 'green', icon: '+', html: '2/3 + 1/4 = 8/12 + 3/12 = <b>11/12</b>' } },
        { say: 'Itt van egy nagyon gyakori hiba: a számlálókat is összeadják, meg a nevezőket is, és kijön 3 heted. Ez nem jó, kihúzom!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>2/3 + 1/4 = 3/7</s>', badge: 'Hibás' } },
        { say: 'Kivonással ugyanígy: öthatod mínusz egynegyed az 10 tizenketted mínusz 3 tizenketted, vagyis 7 tizenketted.',
          show: { t: 'line', tone: 'green', icon: '−', html: '5/6 − 1/4 = 10/12 − 3/12 = <b>7/12</b>' } },
      ],
    },
    // 11 -----------------------------------------------------------------
    {
      kicker: '5. Műveletek törtekkel',
      title: 'Törtek szorzása és osztása',
      steps: [
        { say: 'A szorzás egyszerűbb: számlálót a számlálóval, nevezőt a nevezővel szorzunk. Közös nevező nem kell!',
          show: { t: 'callout', tone: 'indigo', title: 'Szorzás', html: 'a/b · c/d = (a · c) / (b · d)' } },
        { say: 'Tipp: szorzás előtt egyszerűsítsünk! Háromnegyed szorozva kétkilenceddel: a 3-at és a 9-et 3-mal, a 2-t és a 4-et 2-vel egyszerűsítjük. Marad egyketted szorozva egyharmaddal, az egyhatod.',
          show: { t: 'line', tone: 'green', icon: '·', html: '3/4 · 2/9 = 1/2 · 1/3 = <b>1/6</b>', badge: 'előbb egyszerűsíts!' } },
        { say: 'Osztásnál egy szabályt kell megjegyezni: törttel úgy osztunk, hogy a reciprokával szorzunk.',
          show: { t: 'callout', tone: 'purple', title: 'Osztás', html: 'a/b : c/d = a/b · <b>d/c</b>     (szorzás a reciprokkal)' } },
        { say: 'Háromötöd osztva kilenctizeddel: ez háromötöd szorozva tízkilenceddel. Egyszerűsítünk, és kétharmad jön ki.',
          show: { t: 'line', tone: 'green', icon: ':', html: '3/5 : 9/10 = 3/5 · 10/9 = <b>2/3</b>' } },
      ],
    },
    // 12 -----------------------------------------------------------------
    {
      kicker: 'Gyakorlás',
      title: 'Próbáld ki!',
      steps: [
        { say: 'Most ti jöttök! Mennyi egyketted plusz egyharmad szorozva háromnegyeddel? Négy válasz közül választhattok. Állítsd meg a videót, és gondold végig!',
          show: [{ t: 'callout', tone: 'amber', title: '⏸️ Kérdés', html: '1/2 + 1/3 · 3/4 = ?' },
            { t: 'chips', items: [{ tone: 'blue', html: 'A) 5/8' }, { tone: 'blue', html: 'B) 3/4' }, { tone: 'blue', html: 'C) 2/9' }, { tone: 'blue', html: 'D) 1/8' }] }] },
        { say: 'Na, megvan? A műveleti sorrend szerint először a szorzást végezzük el: egyharmad szorozva háromnegyeddel az egynegyed.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '1/3 · 3/4 = 1/4' } },
        { say: 'Utána az összeadás: egyketted meg egynegyed az háromnegyed. A helyes válasz a B.',
          show: { t: 'result', html: '1/2 + 1/4 = <b>3/4</b>   ⟹   B' } },
        { say: 'Aki az A-t választotta, az balról jobbra számolt, és előbb összeadott. Ez a műveleti sorrend miatt hibás!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>(1/2 + 1/3) · 3/4 = 5/8</s>', badge: 'előbb a szorzás!' } },
      ],
    },
    // 13 -----------------------------------------------------------------
    {
      kicker: 'Összefoglalás',
      title: 'Mit tanultunk ma?',
      steps: [
        { say: 'Foglaljuk össze, mit tanultunk!' },
        { say: 'Összeadásnál és szorzásnál a tagok, tényezők felcserélhetők és csoportosíthatók, és a szorzás széttagolható. Ezekkel ésszerűen, gyorsan számolhatunk.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '<b>Tulajdonságok:</b> felcserélés, csoportosítás, széttagolás ⟹ ésszerű számolás' } },
        { say: 'Szorzásnál és osztásnál: egyforma előjel esetén pozitív, különböző esetén negatív az eredmény.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>Előjelek:</b> (−) · (−) = (+),  (+) · (−) = (−)' } },
        { say: 'A műveleti sorrend: zárójel, hatvány, szorzás és osztás, végül összeadás és kivonás.',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>Sorrend:</b> zárójel → hatvány → · : → + −' } },
        { say: 'Törteknél összeadás előtt közös nevezőre hozunk, osztásnál pedig a reciprokkal szorzunk.',
          show: { t: 'line', tone: 'indigo', icon: '4', html: '<b>Törtek:</b> + − közös nevezővel;  : helyett · a reciprokkal' } },
        { say: 'Most pedig próbáljátok ki magatokat a gyakorló feladatokban! Sziasztok!',
          show: { t: 'result', html: 'Jöhetnek a gyakorló feladatok! 💪' } },
      ],
    },
  ],
};
