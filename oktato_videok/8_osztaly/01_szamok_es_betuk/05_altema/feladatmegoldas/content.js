// 8. osztály · I. Számok és betűk · 5. Mit tudunk a racionális számokról? · FELADATMEGOLDÁS
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/mit-tudunk-a-racionalis-szamokrol (RationalOperationsQuiz.tsx)
// Párja: ../tananyag (a tananyagvideó). Ennek a példáit itt nem ismételjük
// (17 + 38 + 3, 7 · 102, 69 : 3, 2,5 · 17 · 4, 14 · 3/7 + 21 · 3/7, (−2)⁴, 20 − 3 · (4 − 6)² : 6, 12 : 3 · 2, 2/3 + 1/4, 3/5 : 9/10, 1/2 + 1/3 · 3/4).
//
// Egy feladat menete: feladatkártya (feladat) → ⏸ szünet (szunet + a lépésen pause: 5 → a gép 5 mp csendet tesz a hangba)
//   → megoldás lépésenként → válasz (valasz) → tipikus hiba (áthúzva).
// A dia hangfájlja: NN.mp3 (NN = a dia sorszáma), az 1. dia a kamerás bevezető (01.mp4).

const PAUSE = 5;
const SZUNET = (say) => ({ say: say || 'Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: PAUSE,
  show: { t: 'szunet', sec: PAUSE } });

module.exports = {
  id: '8_05_mit_tudunk_a_racionalis_szamokrol_feladatmegoldas',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Mit tudunk a racionális számokról? – feladatmegoldás',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamerába, 01.mp4); a feliratok a kép jobb oldalán jelennek meg
  bevezeto: [
    { say: 'Sziasztok! István vagyok. Az előző videóban átismételtük a műveleteket a racionális számokkal: az előjelszabályokat, a műveleti sorrendet, a törteket és az ésszerű számolás trükkjeit. Most gyakorolunk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Nyolc feladat jön, egyre nehezebbek. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg először egyedül! Számológépet most tegyétek el!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.35 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.55 }, { t: 'cimke', html: '🚫 számológép', at: 0.85 }] },
    { say: 'Lesznek előjeles feladatok, műveleti sorrend, ésszerű számolás, törtek, és a végén két igazi trükkös feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Előjelek', szo: 'előjeles' },
        { html: 'Műveleti sorrend', szo: 'sorrend' },
        { html: 'Ésszerű számolás', szo: 'ésszerű' },
        { html: 'Törtek', szo: 'törtek' }] } },
    { say: 'A végén egy kihívás-feladat is vár rátok. Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.3 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------ kamerás bevezető
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 5. lecke', title: 'Mit tudunk a racionális számokról? – feladatmegoldás', steps: [] },

    // 2 ------------------------------------------------------------------ 1. feladat
    {
      kicker: 'Előjelek',
      title: '1. feladat: Figyelj az előjelre!',
      steps: [
        { say: 'Kezdjük egy bemelegítővel! Négy rövid művelet, figyelj az előjelekre!',
          show: { t: 'feladat', n: 1, szint: 1, html: 'a)  (−4) · (−3) · (−2)          b)  (−6) − (−14)\nc)  (−18) : (−3)                   d)  0 : (−5)' } },
        SZUNET(),
        { say: 'Az a): három negatív tényező, ez páratlan sok, tehát a szorzat negatív. 4-szer 3-szor 2 az 24, így mínusz 24.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '3 negatív tényező (páratlan) ⟹ <b>−</b>     4 · 3 · 2 = 24   ⟹   <b>−24</b>' } },
        { say: 'A b): negatív szám kivonása ugyanaz, mint a hozzáadása. Mínusz 6 plusz 14, az 8.',
          show: { t: 'line', tone: 'blue', icon: 'b', html: '(−6) − (−14) = −6 <b>+ 14</b> = <b>8</b>' } },
        { say: 'A c): negatív osztva negatívval pozitív: 6.',
          show: { t: 'line', tone: 'blue', icon: 'c', html: '(−18) : (−3) = <b>+6</b>' } },
        { say: 'A d): a nullát bármivel elosztva nulla. Ez szabályos, hiszen nem nullával osztunk, hanem a nullát osztjuk!',
          show: { t: 'line', tone: 'blue', icon: 'd', html: '0 : (−5) = <b>0</b>     (0-val osztani nem lehet, de 0-t osztani igen!)' } },
        { say: 'Tehát: mínusz 24, 8, 6 és 0.',
          show: { t: 'valasz', html: '<b>−24</b>      <b>8</b>      <b>6</b>      <b>0</b>' } },
      ],
    },

    // 3 ------------------------------------------------------------------ 2. feladat
    {
      kicker: 'Műveleti sorrend',
      title: '2. feladat: Mi jön először?',
      steps: [
        { say: 'Második feladat. Számold ki ezt a két kifejezést a helyes műveleti sorrend szerint!',
          show: { t: 'feladat', n: 2, szint: 1, html: 'a)  8 − 2 · 3 + 4          b)  15 − 3 · (7 − 4)' } },
        SZUNET(),
        { say: 'Az a)-nál először a szorzás jön: 2-szer 3 az 6. Utána balról jobbra: 8 mínusz 6 az 2, plusz 4 az 6.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '8 − <b>2 · 3</b> + 4 = 8 − 6 + 4 = <b>6</b>' } },
        { say: 'Aki balról jobbra haladt, az 8 mínusz 2 az 6, szorozva 3-mal 18, plusz 4, az 22-t kapott. Ez rossz!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>(8 − 2) · 3 + 4 = 22</s>     a szorzás előbb jön!' } },
        { say: 'A b)-nél először a zárójel: 7 mínusz 4 az 3. Aztán a szorzás: 3-szor 3 az 9. Végül 15 mínusz 9, az 6.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '15 − 3 · <b>(7 − 4)</b> = 15 − 3 · 3 = 15 − 9 = <b>6</b>' } },
        { say: 'Itt is van egy csapda: 15 mínusz 3 az 12, és 12-szer 3 az 36. Ez megint rossz, mert a kivonás nem előzheti meg a szorzást.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>12 · 3 = 36</s>' } },
        { say: 'Mindkettő eredménye 6.',
          show: { t: 'valasz', html: 'a)  <b>6</b>      b)  <b>6</b>' } },
      ],
    },

    // 4 ------------------------------------------------------------------ 3. feladat
    {
      kicker: 'Ésszerű számolás',
      title: '3. feladat: Számolj okosan!',
      steps: [
        { say: 'Harmadik feladat. Számold ki fejben, a lehető legügyesebben!',
          show: { t: 'feladat', n: 3, szint: 2, html: 'Számold ki fejben, ésszerűen!\na)  125 · 7,8 · 0,8          b)  7,4 · 13,8 − 7,4 · 3,8' } },
        SZUNET(),
        { say: 'Az a)-nál keressünk kerek számot adó párt! A 125-ször 8 az 1000, így 125-ször 0,8 az 100. Csoportosítsunk!',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '(125 · 0,8) · 7,8 = 100 · 7,8 = <b>780</b>' } },
        { say: 'A b)-nél mindkét szorzatban ott a 7,4. Emeljük ki! 13,8 mínusz 3,8 az pont 10.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '7,4 · (13,8 − 3,8) = 7,4 · 10 = <b>74</b>' } },
        { say: 'Látod? Ügyesen csoportosítva vagy kiemelve a nehéznek látszó feladat fejben is megy.',
          show: { t: 'valasz', html: 'a)  <b>780</b>      b)  <b>74</b>' } },
        { say: 'Tipp: a 125 és a 8, a 25 és a 4, az 5 és a 2 jó párok!',
          show: { t: 'note', html: 'Jó párok: <b>125 · 8 = 1000</b>,  25 · 4 = 100,  5 · 2 = 10' } },
      ],
    },

    // 5 ------------------------------------------------------------------ 4. feladat
    {
      kicker: 'Törtek',
      title: '4. feladat: Törtek',
      steps: [
        { say: 'Negyedik feladat, három művelet törtekkel. Az eredményt a legegyszerűbb alakban add meg!',
          show: { t: 'feladat', n: 4, szint: 2, html: 'a)  3/4 + 2/5          b)  5/6 − 7/9          c)  5/12 : 15/16' } },
        SZUNET(),
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: 'Törtek',
      title: 'Megoldás: törtek',
      steps: [
        { say: 'Az a)-nál közös nevező kell. A 4 és az 5 legkisebb közös többszöröse 20. 3 negyed az 15 huszad, 2 ötöd az 8 huszad. Összesen 23 huszad.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '3/4 + 2/5 = 15/20 + 8/20 = <b>23/20</b>' } },
        { say: 'A b)-nél a 6 és a 9 legkisebb közös többszöröse 18. Nem kell 54-et venni! 5 hatod az 15 tizennyolcad, 7 kilenced az 14 tizennyolcad. A különbség 1 tizennyolcad.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '5/6 − 7/9 = 15/18 − 14/18 = <b>1/18</b>' } },
        { say: 'A c): törttel úgy osztunk, hogy a reciprokával szorzunk. Utána szorzás előtt egyszerűsítünk keresztben: az 5 és a 15 hárommal, a 16 és a 12 néggyel.',
          show: { t: 'line', tone: 'cyan', icon: 'c', html: '5/12 : 15/16 = 5/12 · <b>16/15</b> = 1/3 · 4/3 = <b>4/9</b>' } },
        { say: 'Tehát: 23 huszad, 1 tizennyolcad és 4 kilenced.',
          show: { t: 'valasz', html: 'a)  <b>23/20</b>      b)  <b>1/18</b>      c)  <b>4/9</b>' } },
        { say: 'Vigyázz, törteket összeadni nem úgy kell, hogy a számlálókat és a nevezőket külön adjuk össze!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>3/4 + 2/5 = 5/9</s>' } },
      ],
    },

    // 7 ------------------------------------------------------------------ 5. feladat
    {
      kicker: 'Hatványok és előjelek',
      title: '5. feladat: Páros vagy páratlan?',
      steps: [
        { say: 'Ötödik feladat. Mennyi mínusz 1 a 2026-odikon, plusz mínusz 1 a 2027-ediken? És mennyi mínusz 2 a köbön, plusz mínusz 3 a négyzeten?',
          show: { t: 'feladat', n: 5, szint: 2, html: 'a)  (−1)<sup>2026</sup> + (−1)<sup>2027</sup>          b)  (−2)<sup>3</sup> + (−3)<sup>2</sup>' } },
        SZUNET(),
        { say: 'Nem kell kétezerszer szorozni! A mínusz 1 páros kitevőn 1, páratlan kitevőn mínusz 1. A 2026 páros, a 2027 páratlan.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '(−1)<sup>páros</sup> = 1,   (−1)<sup>páratlan</sup> = −1   ⟹   1 + (−1) = <b>0</b>' } },
        { say: 'A b): mínusz 2 a köbön: három negatív tényező, tehát mínusz 8. Mínusz 3 a négyzeten: két negatív tényező, tehát plusz 9. Az összeg 1.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '(−2)<sup>3</sup> = −8,    (−3)<sup>2</sup> = +9    ⟹    −8 + 9 = <b>1</b>' } },
        { say: 'Tehát az a) 0, a b) 1.',
          show: { t: 'valasz', html: 'a)  <b>0</b>      b)  <b>1</b>' } },
      ],
    },

    // 8 ------------------------------------------------------------------ 6. feladat
    {
      kicker: 'Műveleti sorrend',
      title: '6. feladat: Zárójelek',
      steps: [
        { say: 'Hatodik feladat, két hosszabb kifejezés. Az elsőben törtek vannak, a másodikban kétféle zárójel.',
          show: { t: 'feladat', n: 6, szint: 2, html: 'a)  (2/3 − 1/2) : 5/6          b)  12 − 4 · [ 3 − 2 · (5 − 8) ]' } },
        SZUNET(),
        { say: 'Az a)-nál először a zárójel: 2 harmad mínusz 1 ketted, közös nevezővel 4 hatod mínusz 3 hatod, az 1 hatod.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '2/3 − 1/2 = 4/6 − 3/6 = 1/6' } },
        { say: 'Utána az osztás: 1 hatod osztva 5 hatoddal, az 1 hatod szorozva 6 ötöddel. A 6-os kiesik, marad 1 ötöd.',
          show: { t: 'line', tone: 'blue', icon: '=', html: '1/6 : 5/6 = 1/6 · 6/5 = <b>1/5</b>' } },
        { say: 'A b)-nél belülről kifelé haladunk. A kerek zárójel: 5 mínusz 8, az mínusz 3. Utána a szögletesben: 2-szer mínusz 3 az mínusz 6, és 3 mínusz mínusz 6 az 9.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '3 − 2 · (−3) = 3 + 6 = 9' } },
        { say: 'Végül: 12 mínusz 4-szer 9, az 12 mínusz 36, ami mínusz 24.',
          show: { t: 'line', tone: 'indigo', icon: '=', html: '12 − 4 · 9 = 12 − 36 = <b>−24</b>' } },
        { say: 'Tehát az a) 1 ötöd, a b) mínusz 24.',
          show: { t: 'valasz', html: 'a)  <b>1/5</b>      b)  <b>−24</b>' } },
      ],
    },

    // 9 ------------------------------------------------------------------ 7. feladat
    {
      kicker: 'Trükkös feladat',
      title: '7. feladat: Láncszorzat',
      steps: [
        { say: 'Most jönnek a nehezebbek! Hetedik feladat. Mennyi ez a szorzat: 1 mínusz 1 harmad, szorozva 1 mínusz 1 negyeddel, szorozva 1 mínusz 1 ötöddel?',
          show: { t: 'feladat', n: 7, szint: 3, html: '(1 − 1/3) · (1 − 1/4) · (1 − 1/5) = ?\nBónusz: és ha a szorzat egészen  (1 − 1/100)-ig tart?' } },
        SZUNET(),
        { say: 'Számoljuk ki a zárójeleket! 1 mínusz 1 harmad az 2 harmad, 1 mínusz 1 negyed az 3 negyed, 1 mínusz 1 ötöd az 4 ötöd.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '2/3 · 3/4 · 4/5' } },
        { say: 'És most figyelj! Az egyik tört nevezője a következő tört számlálója. A 3-as és a 4-es kiesik, egyszerűsíthetünk!',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '2/<s>3</s> · <s>3</s>/<s>4</s> · <s>4</s>/5 = <b>2/5</b>' } },
        { say: 'A bónusz: ha 1 mínusz 1 századig folytatjuk, akkor is minden kiesik, csak az első számláló, a 2, és az utolsó nevező, a 100 marad. 2 per 100, az 1 ötvened.',
          show: { t: 'line', tone: 'purple', icon: '★', html: '2/3 · 3/4 · … · 99/100 = 2/100 = <b>1/50</b>' } },
        { say: 'Tehát a szorzat 2 ötöd, a bónusz pedig 1 ötvened.',
          show: { t: 'valasz', html: '<b>2/5</b>      bónusz:  <b>1/50</b>' } },
      ],
    },

    // 10 ----------------------------------------------------------------- 8. feladat
    {
      kicker: 'Trükkös feladat',
      title: '8. feladat: Szorozz be okosan!',
      steps: [
        { say: 'És az utolsó feladat. Számold ki: 48 szorozva a zárójellel, amelyben 5 hatod mínusz 3 nyolcad plusz 7 tizenketted van. Próbáld meg közös nevező nélkül!',
          show: { t: 'feladat', n: 8, szint: 3, html: '48 · ( 5/6 − 3/8 + 7/12 ) = ?\n(Próbáld meg közös nevező nélkül!)' } },
        SZUNET(),
        { say: 'A trükk a széttagolás: a 48-at minden taggal külön szorozzuk. A 48 osztható 6-tal, 8-cal és 12-vel is!',
          show: { t: 'line', tone: 'amber', icon: '💡', html: '48 · 5/6 − 48 · 3/8 + 48 · 7/12' } },
        { say: '48 osztva 6-tal az 8, szorozva 5-tel 40. 48 osztva 8-cal az 6, szorozva 3-mal 18. 48 osztva 12-vel az 4, szorozva 7-tel 28.',
          show: { t: 'line', tone: 'indigo', icon: '=', html: '8 · 5 − 6 · 3 + 4 · 7 = 40 − 18 + 28' } },
        { say: '40 mínusz 18 az 22, plusz 28 az 50.',
          show: { t: 'valasz', html: '<b>50</b>' } },
        { say: 'Vigyázz: a beszorzásnál a 48-cal minden tagot meg kell szorozni, nem csak az elsőt!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>48 · 5/6 − 3/8 + 7/12</s>     minden tagot szorozz!' } },
      ],
    },

    // 11 ----------------------------------------------------------------- összefoglalás + házi kihívás
    {
      kicker: 'Összefoglalás',
      title: 'Mit gyakoroltunk?',
      steps: [
        { say: 'Ügyesek voltatok! Nézzük, mit gyakoroltunk.' },
        { say: 'Szorzásnál számold meg a negatív tényezőket: ha páros sok, pozitív, ha páratlan sok, negatív az eredmény.',
          show: { t: 'line', tone: 'amber', icon: '1', html: '<b>Előjel:</b> páros sok negatív ⟹ +,   páratlan sok ⟹ −' } },
        { say: 'A sorrend: zárójel, hatvány, szorzás és osztás, végül összeadás és kivonás.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>Sorrend:</b> ( ) [ ] → hatvány → · : → + −' } },
        { say: 'És keresd a trükköt: jó párokat, kiemelést, széttagolást, egyszerűsítést!',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>Trükkök:</b> csoportosítás, kiemelés, széttagolás' } },
        { say: 'És végül a beígért kihívás! Ez egy lánctört: 1 osztva 1 plusz egy törttel, amelyben 1 osztva 1 plusz 1 ketteddel. Belülről kifelé haladj! Oldd meg, és ellenőrizd a DiákZóna kvízében! Sziasztok!',
          show: { t: 'feladat', cim: '🏆 Házi kihívás', szint: 3, tone: 'purple', html: '1 : ( 1 + 1 : ( 1 + 1/2 ) ) = ?\n(Tipp: belülről kifelé!)' } },
      ],
    },
  ],
};
