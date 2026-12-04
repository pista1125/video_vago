// 8. osztály · I. Számok és betűk · 9. Betűs kifejezések (ismétlés)
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/betus-kifejezesek-ismetles
//
// Minden dia "steps" listája: say = amit a tanár mond, show = ami közben megjelenik / íródik / mozdul.
// A dia hangfájlja: NN.* (NN = a dia sorszáma, pl. 02.mp3); az 1. dia a kamerás bevezető (01.mp4).

module.exports = {
  id: '8_09_betus_kifejezesek_ismetles',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Betűs kifejezések (ismétlés)',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamera). Elemek: nev · cim · iras · jel · emoji · emojik · cimke · temak · csillogas
  bevezeto: [
    { say: 'Sziasztok! István vagyok, matematikatanár. Üdvözöllek titeket újra a nyolcadikos matekban!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy játékkal! Gondolj egy számra. Szorozd meg 2-vel. Adj hozzá 10-et. Oszd el 2-vel. Végül vond ki belőle azt a számot, amire gondoltál.',
      show: [{ t: 'emoji', e: '🎩', at: 0.05 }, { t: 'iras', text: 'Gondolj egy számra!', at: 0.15 }] },
    { say: 'Megvan? Az eredményed 5. Ugye? Honnan tudtam? Nem gondolatolvasás, hanem matek! A videó közepén kiderül a titok.',
      show: [{ t: 'jel', text: '5', at: 0.1 }, { t: 'emoji', e: '😲', at: 0.3 }, { t: 'cimke', html: '🔍 A titok a videóban!', at: 0.6 }] },
    { say: 'Ma átismételjük a betűs kifejezéseket: mi a változó és az együttható, mik az egynemű kifejezések, hogyan vonjuk össze őket, és hogyan számoljuk ki a helyettesítési értéket.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Változó és együttható', szo: 'változó' },
        { html: 'Egynemű kifejezések', szo: 'egynemű' },
        { html: 'Összevonás', szo: 'vonjuk össze' },
        { html: 'Helyettesítési érték', szo: 'helyettesítési' }] } },
    { say: 'Készítsetek elő egy füzetet meg egy tollat, és kezdjük is!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------
    // Személyes bevezető: itt kamerába beszélsz (01.mp4), a szöveg fent a "bevezeto" listában van.
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 9. lecke', title: 'Betűs kifejezések (ismétlés)', steps: [] },
    // 2 ------------------------------------------------------------------
    {
      kicker: '1. Alapfogalmak',
      title: 'Betűk a matematikában',
      steps: [
        { say: 'Kezdjük az alapokkal! A matematikában gyakran betűvel jelölünk egy számot, amit még nem ismerünk, vagy ami változhat. Ezt változónak hívjuk. Leggyakrabban az x, y, a és b betűt használjuk.',
          show: { t: 'callout', tone: 'blue', title: 'Változó', html: 'Betűvel jelölt szám:  x, y, a, b …' } },
        { say: 'A számok és a változók szorzatát egytagú kifejezésnek nevezzük. Például 5 x a négyzeten y. Az elején álló szám az együttható, itt az 5. A betűs rész a változós rész: x a négyzeten y.',
          show: { t: 'line', tone: 'indigo', icon: '1', html: '<b>5</b>x<sup>2</sup>y:   együttható: <b>5</b>,   változós rész: <b>x<sup>2</sup>y</b>' } },
        { say: 'Ha nincs szám a betű előtt, az együttható 1. Az x tehát ugyanaz, mint 1x. Ha csak egy mínusz jel áll előtte, az együttható mínusz 1.',
          show: { t: 'line', tone: 'purple', icon: '2', html: 'x = <b>1</b>x        −x = <b>−1</b>x' } },
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: '2. Egynemű kifejezések',
      title: 'Egynemű vagy nem?',
      steps: [
        { say: 'Két egytagú kifejezés egynemű, ha a változós részük pontosan megegyezik: ugyanazok a betűk, ugyanazokon a kitevőkön. Az együttható bármi lehet.',
          show: { t: 'callout', tone: 'green', title: 'Egynemű kifejezések', html: 'A <b>változós részük</b> pontosan megegyezik (betűk és kitevők is).' } },
        { say: 'Nézzünk példákat! Döntsük el, egyneműek-e!',
          show: { t: 'thead', cells: ['Kifejezések', 'Egyneműek?'] } },
        { say: 'A 3x és a mínusz 7x egyneműek, mindkettőben csak x van. A 4a négyzet b és a fél a négyzet b is egyneműek.',
          show: [{ t: 'trow', cells: ['3x  és  −7x', 'igen ✓'] }, { t: 'trow', cells: ['4a<sup>2</sup>b  és  ½a<sup>2</sup>b', 'igen ✓'] }] },
        { say: 'A 3x és a 3x a négyzeten viszont nem egyneműek, mert más a kitevő. Az 5ab és az 5a négyzet b sem, ugyanazért.',
          show: [{ t: 'trow', cells: ['3x  és  3x<sup>2</sup>', 'nem ✗ (más a kitevő)'] }, { t: 'trow', cells: ['5ab  és  5a<sup>2</sup>b', 'nem ✗'] }] },
      ],
    },
    // 4 ------------------------------------------------------------------
    {
      kicker: '3. Összevonás',
      title: 'Az összevonás',
      steps: [
        { say: 'Egynemű kifejezéseket összevonhatunk: az együtthatókat összeadjuk, a változós rész marad. Olyan ez, mint az almák: 3 alma meg 5 alma az 8 alma.',
          show: { t: 'line', tone: 'green', icon: '🍎', html: '3x + 5x = (3 + 5)x = <b>8x</b>' } },
        { say: 'Több tagnál is így megy: 7a négyzet mínusz 10a négyzet plusz 4a négyzet. Az együtthatók: 7 mínusz 10 plusz 4, az 1. Tehát a négyzet.',
          show: { t: 'line', tone: 'green', icon: '2', html: '7a<sup>2</sup> − 10a<sup>2</sup> + 4a<sup>2</sup> = (7 − 10 + 4)a<sup>2</sup> = <b>a<sup>2</sup></b>' } },
        { say: 'Ha többféle tag van, mindig csak az egyneműeket vonjuk össze. Az x-eseket az x-esekkel, az y-osokat az y-osokkal: 4x mínusz 2x az 2x, 3y plusz 5y az 8y.',
          show: { t: 'line', tone: 'indigo', icon: '3', html: '4x + 3y − 2x + 5y = <b>2x + 8y</b>' } },
        { say: 'Az almát a körtével nem lehet összevonni: a 2x plusz 8y-nál nem tudunk tovább egyszerűsíteni.',
          show: { t: 'note', html: 'Csak <b>egynemű</b> tagokat vonhatunk össze! 🍎 + 🍐 ≠ …' } },
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: '3. Összevonás',
      title: 'Csapdák az összevonásnál',
      steps: [
        { say: 'Nézzük a leggyakoribb hibákat!',
          show: { t: 'note', html: 'Gyakori hiba!' } },
        { say: 'A 3x plusz 2y nem 5xy! Ezek nem egyneműek, nem vonhatók össze. Kihúzom!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>3x + 2y = 5xy</s>      helyesen: 3x + 2y marad', badge: 'nem egyneműek' } },
        { say: 'A 2x plusz 3x a négyzeten sem 5x a köbön. Más a kitevő, így ez sem vonható össze.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>2x + 3x<sup>2</sup> = 5x<sup>3</sup></s>      helyesen: marad', badge: 'más a kitevő' } },
        { say: 'És az x plusz x nem x a négyzeten, hanem 2x! Az x a négyzeten az x-szer x lenne.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>x + x = x<sup>2</sup></s>      helyesen: x + x = <b>2x</b>', badge: 'összeadás ≠ szorzás' } },
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: '3. Összevonás',
      title: 'A videó eleji trükk: gondolj egy számra!',
      steps: [
        { say: 'És most leleplezzük a videó eleji trükköt! Nem tudom, melyik számra gondoltál, ezért jelöljük x-szel.',
          show: { t: 'line', tone: 'blue', icon: '1', html: 'Gondolj egy számra:   <b>x</b>' } },
        { say: 'Szorozd meg 2-vel: 2x. Adj hozzá 10-et: 2x plusz 10.',
          show: { t: 'line', tone: 'blue', icon: '2', html: '· 2   ⟹   2x      + 10   ⟹   2x + 10' } },
        { say: 'Oszd el 2-vel: a széttagolhatóság miatt mindkét tagot elosztjuk, 2x-ből x lesz, 10-ből 5. Tehát x plusz 5.',
          show: { t: 'line', tone: 'indigo', icon: '3', html: ': 2   ⟹   (2x + 10) : 2 = x + 5' } },
        { say: 'Végül vond ki a gondolt számot, vagyis x-et: x plusz 5 mínusz x. Az x-ek kiesnek, és marad az 5. Akármire gondoltál, mindig 5 jön ki!',
          show: { t: 'result', html: 'x + 5 − x = <b>5</b>   🎩' } },
        { say: 'Ez a betűs kifejezések ereje: egyszerre minden számra kiszámoltuk az eredményt. Próbáljátok ki a családon!',
          show: { t: 'note', html: 'A betűvel <b>minden számra egyszerre</b> számolunk!' } },
      ],
    },
    // 7 ------------------------------------------------------------------
    {
      kicker: '4. Helyettesítési érték',
      title: 'Helyettesítsünk be!',
      steps: [
        { say: 'Ha a betűk helyére konkrét számot írunk, megkapjuk a kifejezés helyettesítési értékét. Mennyi 3x a négyzeten mínusz 2x plusz 5, ha x egyenlő mínusz 2?',
          show: { t: 'callout', tone: 'blue', title: 'Feladat', html: '3x<sup>2</sup> − 2x + 5 = ?,   ha  x = −2' } },
        { say: 'Írjuk be az x helyére a mínusz 2-t, mindig zárójelben!',
          show: { t: 'line', tone: 'blue', icon: '1', html: '3 · (−2)<sup>2</sup> − 2 · (−2) + 5' } },
        { say: 'Mínusz 2 a négyzeten plusz 4, 3-szor 4 az 12. Mínusz 2-szer mínusz 2 az plusz 4.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '= 3 · 4 + 4 + 5 = 12 + 4 + 5' } },
        { say: 'Összeadva 21.',
          show: { t: 'result', html: '= <b>21</b>' } },
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: '4. Helyettesítési érték',
      title: 'Csapda: a negatív szám négyzete',
      steps: [
        { say: 'A helyettesítésnél a legtöbb hiba a negatív számoknál történik. Mínusz 3 zárójelben a négyzeten az plusz 9, mert mínusz 3-at szorozzuk mínusz 3-mal.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '(−3)<sup>2</sup> = (−3) · (−3) = <b>+9</b>' } },
        { say: 'De zárójel nélkül a mínusz 3 a négyzeten mínusz 9! Itt csak a 3 van a négyzeten.',
          show: { t: 'line', tone: 'amber', icon: '!', html: '−3<sup>2</sup> = −(3 · 3) = <b>−9</b>' } },
        { say: 'Ezért ha x helyére negatív számot írunk, mindig tegyük zárójelbe! Ha x egyenlő mínusz 3, akkor x a négyzeten az mínusz 3, zárójelben, a négyzeten, vagyis 9. Nem mínusz 9! Ezt kihúzom.',
          show: { t: 'line', tone: 'red', icon: '✗', html: 'x = −3:   x<sup>2</sup> = (−3)<sup>2</sup> = 9      <s>x<sup>2</sup> = −3<sup>2</sup> = −9</s>' } },
        { say: 'Jegyezzétek meg: negatív számot mindig zárójelben helyettesítünk be!',
          show: { t: 'note', html: 'Negatív számot mindig <b>zárójelben</b> írj be!' } },
      ],
    },
    // 9 ------------------------------------------------------------------
    {
      kicker: 'Gyakorlás',
      title: 'Próbáld ki!',
      steps: [
        { say: 'Most ti jöttök! Vonjátok össze: 2a mínusz 3b plusz 4a plusz b. Négy válasz közül választhattok. Állítsd meg a videót, és gondold végig!',
          show: [{ t: 'callout', tone: 'amber', title: '⏸️ Kérdés', html: '2a − 3b + 4a + b = ?' },
            { t: 'chips', items: [{ tone: 'blue', html: 'A) 3ab' }, { tone: 'blue', html: 'B) 6a − 2b' }, { tone: 'blue', html: 'C) 6a + 4b' }, { tone: 'blue', html: 'D) 6a − 4b' }] }] },
        { say: 'Na, megvan? Az a-sok: 2a plusz 4a az 6a. A b-sek: mínusz 3b plusz b, ami mínusz 2b. A helyes válasz a B.',
          show: { t: 'result', html: '(2 + 4)a + (−3 + 1)b = <b>6a − 2b</b>   ⟹   B' } },
        { say: 'Bónusz kérdés: mennyi ennek az értéke, ha a egyenlő 1 és b egyenlő mínusz 2? 6-szor 1 az 6, mínusz 2-szer mínusz 2 az plusz 4, együtt 10.',
          show: { t: 'line', tone: 'green', icon: '⭐', html: 'a = 1, b = −2:   6 · 1 − 2 · (−2) = 6 + 4 = <b>10</b>' } },
      ],
    },
    // 10 -----------------------------------------------------------------
    {
      kicker: 'Összefoglalás',
      title: 'Mit tanultunk ma?',
      steps: [
        { say: 'Foglaljuk össze, mit tanultunk!' },
        { say: 'Az egytagú kifejezés egy együtthatóból és egy változós részből áll.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '<b>5x<sup>2</sup>y:</b> együttható 5, változós rész x<sup>2</sup>y;   x = 1x' } },
        { say: 'Egyneműek azok a kifejezések, amelyeknek a változós része pontosan megegyezik, és csak ezeket vonhatjuk össze.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>Összevonás:</b> csak egynemű tagokat:  3x + 5x = 8x' } },
        { say: 'A helyettesítési értéknél a negatív számot mindig zárójelben írjuk be.',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>Helyettesítés:</b> (−3)<sup>2</sup> = 9,  de −3<sup>2</sup> = −9' } },
        { say: 'És most már tudjátok a gondolatolvasós trükk titkát is! Most pedig próbáljátok ki magatokat a gyakorló feladatokban! Sziasztok!',
          show: { t: 'result', html: 'Jöhetnek a gyakorló feladatok! 💪' } },
      ],
    },
  ],
};
