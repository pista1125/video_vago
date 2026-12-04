// 8. osztály · I. Számok és betűk · 12. Összefoglalás · FELADATMEGOLDÁS
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/osszefoglalas (ChapterSummaryQuiz.tsx)
// Párja: ../tananyag (a tananyagvideó). Ennek a példáit itt nem ismételjük
// (10 elem részhalmazai, „Minden diák szereti a matekot” tagadása, {1, 2, 3} ∩ …, 12 a nevezőben, 2⁻², √(9 + 16), (x + 1)²).
// Vegyes feladatsor: az I. fejezet minden témaköréből 1–2 feladat, dolgozat- és felvételi-felkészítés.
//
// Egy feladat menete: feladatkártya (feladat) → ⏸ szünet (szunet + a lépésen pause: 5 → a gép 5 mp csendet tesz a hangba)
//   → megoldás lépésenként → válasz (valasz) → tipikus hiba (áthúzva).
// A dia hangfájlja: NN.mp3 (NN = a dia sorszáma), az 1. dia a kamerás bevezető (01.mp4).

const PAUSE = 5;
const SZUNET = (say) => ({ say: say || 'Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: PAUSE,
  show: { t: 'szunet', sec: PAUSE } });
const SZ = (d) => `<span class="szak">${d}</span>`;

module.exports = {
  id: '8_12_osszefoglalas_feladatmegoldas',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Összefoglalás – feladatmegoldás',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamerába, 01.mp4); a feliratok a kép jobb oldalán jelennek meg
  bevezeto: [
    { say: 'Sziasztok! István vagyok. Elérkeztünk az első fejezet utolsó feladatvideójához. Ez egy vegyes feladatsor, olyan, mint egy témazáró dolgozat. Minden témakörből jön egy-két feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Nyolc feladat jön, egyre nehezebbek. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg először egyedül! Ha egy feladat nem megy, nézd vissza a témakör videóját!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.5 }] },
    { say: 'Lesz logika és halmazok, racionális számok, hatványok és gyökök, és betűs kifejezések.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Logika és halmazok', szo: 'logika' },
        { html: 'Racionális számok', szo: 'racionális' },
        { html: 'Hatvány és gyök', szo: 'hatványok' },
        { html: 'Betűs kifejezések', szo: 'betűs' }] } },
    { say: 'A végén egy kihívás-feladat is vár rátok. Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.3 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------ kamerás bevezető
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 12. lecke', title: 'Összefoglalás – feladatmegoldás', steps: [] },

    // 2 ------------------------------------------------------------------ 1. feladat
    {
      kicker: 'Logika',
      title: '1. feladat: Tagadás és skatulya',
      steps: [
        { say: 'Kezdjük a logikával! Az a): tagadd ezt az állítást: minden hétvégén esik az eső. A b): egy 25 fős osztályban legalább hányan születtek ugyanabban a hónapban?',
          show: { t: 'feladat', n: 1, szint: 1, html: 'a)  Tagadd:  „<b>Minden</b> hétvégén esik az eső.” 🌧️\nb)  25 tanuló közül <b>legalább</b> hányan születtek ugyanabban a hónapban?' } },
        SZUNET(),
        { say: 'Az a)-nál a „minden” tagadása: van olyan, amelyikre nem igaz. Tehát: van olyan hétvége, amikor nem esik az eső.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'a)  „<b>Van olyan</b> hétvége, amikor <b>nem</b> esik az eső.”' } },
        { say: 'És nem az, hogy egyik hétvégén sem esik! Ehhez elég egyetlen száraz hétvége.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>„Egyik hétvégén sem esik az eső.”</s>' } },
        { say: 'A b) a skatulya-elv: 12 hónap, 12 skatulya. 25 egyenlő 2-szer 12 plusz 1. Ha minden hónapba 2 tanuló jut, az 24, és a huszonötödik már valahol a harmadik lesz.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '25 = 2 · 12 + 1   ⟹   legalább <b>3</b> tanuló' } },
        { say: 'Tehát: van olyan hétvége, amikor nem esik, és legalább 3 tanuló.',
          show: { t: 'valasz', html: 'a)  „Van olyan hétvége, amikor nem esik.”      b)  <b>3</b>' } },
      ],
    },

    // 3 ------------------------------------------------------------------ 2. feladat
    {
      kicker: 'Halmazok',
      title: '2. feladat: Osztók halmaza',
      steps: [
        { say: 'Második feladat, a halmazok. Az A halmaz a 12 osztói, a B halmaz a 8 osztói. Add meg a metszetüket, az uniójukat, és az A mínusz B-t!',
          show: { t: 'feladat', n: 2, szint: 1, html: 'A = a 12 osztói,    B = a 8 osztói.\nAdd meg:   A ∩ B,    A ∪ B,    A \\ B' } },
        SZUNET(),
        { say: 'Először soroljuk fel az elemeket! A 12 osztói: 1, 2, 3, 4, 6, 12. A 8 osztói: 1, 2, 4, 8.',
          show: { t: 'line', tone: 'blue', icon: '1', html: 'A = {1, 2, 3, 4, 6, 12}        B = {1, 2, 4, 8}' } },
        { say: 'Rajzoljuk le! A közös részbe kerül az 1, a 2 és a 4. Ezek a közös osztók!',
          show: [{ t: 'venn', id: 'o', h: 440, pool: false,
            sets: [{ name: 'A', cx: 650, cy: 220, rx: 360, ry: 175, tone: 'blue' },
              { name: 'B', cx: 1060, cy: 220, rx: 330, ry: 175, tone: 'green', lx: 1290, ly: 70 }],
            items: [{ v: '1', x: 820, y: 150 }, { v: '2', x: 890, y: 240 }, { v: '4', x: 820, y: 320 },
              { v: '3', x: 420, y: 150 }, { v: '6', x: 520, y: 250 }, { v: '12', x: 440, y: 330 }, { v: '8', x: 1200, y: 220 }] },
            { t: 'do', id: 'o', put: [0, 1, 2, 3, 4, 5, 6], delay: 2.4 }] },
        { say: 'A metszet a közös rész: 1, 2, 4. Az unió minden, ami az ábrán van. Az A mínusz B azok, amelyek csak A-ban vannak: 3, 6, 12.',
          show: { t: 'do', id: 'o', ring: [0, 1, 2], tone: 'indigo', tags: [{ text: 'A ∩ B = {1, 2, 4}', x: 860, y: 420 }] } },
        { say: 'Tehát: a metszet 1, 2, 4. Az unió 1, 2, 3, 4, 6, 8, 12. Az A mínusz B pedig 3, 6, 12.',
          show: { t: 'valasz', html: 'A ∩ B = {1, 2, 4}     A ∪ B = {1, 2, 3, 4, 6, 8, 12}     A \\ B = {3, 6, 12}' } },
        { say: 'Érdekesség: a metszet legnagyobb eleme, a 4, éppen a 12 és a 8 legnagyobb közös osztója!',
          show: { t: 'note', html: 'max(A ∩ B) = 4 = <b>lnko(12, 8)</b>' } },
      ],
    },

    // 4 ------------------------------------------------------------------ 3. feladat
    {
      kicker: 'Racionális számok',
      title: '3. feladat: Számolj törtekkel!',
      steps: [
        { say: 'Harmadik feladat, racionális számok. Számold ki: 0,333 és így tovább, plusz 1 hatod. És: mínusz 2 harmad szorozva 9 negyeddel, mínusz mínusz 1 ketted.',
          show: { t: 'feladat', n: 3, szint: 2, html: `a)  0,${SZ(3)} + 1/6          b)  (−2/3) · 9/4 − (−1/2)` } },
        SZUNET(),
        { say: 'Az a)-nál a szakaszos tizedestörtet írjuk át törtté: 0,333 az 3 kilenced, vagyis 1 harmad. 1 harmad plusz 1 hatod: 2 hatod plusz 1 hatod, az 3 hatod, vagyis 1 ketted.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: `0,${SZ(3)} = 1/3      1/3 + 1/6 = 2/6 + 1/6 = 3/6 = <b>1/2</b>` } },
        { say: 'A b)-nél először a szorzás. Egyszerűsítsünk keresztben: a 2 és a 4 kettővel, a 9 és a 3 hárommal. Mínusz 1-szer 3 per 1-szer 2, az mínusz 3 ketted.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '(−2/3) · 9/4 = −(1 · 3)/(1 · 2) = −3/2' } },
        { say: 'Utána: mínusz 3 ketted mínusz mínusz 1 ketted. A negatív szám kivonása összeadás: mínusz 3 ketted plusz 1 ketted, az mínusz 2 ketted, vagyis mínusz 1.',
          show: { t: 'line', tone: 'indigo', icon: '=', html: '−3/2 <b>+ 1/2</b> = −2/2 = <b>−1</b>' } },
        { say: 'Tehát az a) 1 ketted, a b) mínusz 1.',
          show: { t: 'valasz', html: 'a)  <b>1/2</b>      b)  <b>−1</b>' } },
      ],
    },

    // 5 ------------------------------------------------------------------ 4. feladat
    {
      kicker: 'Hatványozás',
      title: '4. feladat: Hatványok és normálalak',
      steps: [
        { say: 'Negyedik feladat, hatványok. Az a): mennyi 2 a mínusz harmadikon szorozva 4 a négyzetennel? A b): számold ki normálalakban: 6-szor 10 a mínusz harmadikon, szorozva 5-ször 10 a hetedikennel.',
          show: { t: 'feladat', n: 4, szint: 2, html: 'a)  2<sup>−3</sup> · 4<sup>2</sup>          b)  (6 · 10<sup>−3</sup>) · (5 · 10<sup>7</sup>)   normálalakban' } },
        SZUNET(),
        { say: 'Az a)-nál írjuk át a 4-et 2 hatványaként: 4 a négyzeten az 2 a negyediken. Mínusz 3 plusz 4 az 1. Tehát 2 az elsőn, vagyis 2.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '2<sup>−3</sup> · (2<sup>2</sup>)<sup>2</sup> = 2<sup>−3</sup> · 2<sup>4</sup> = 2<sup>1</sup> = <b>2</b>' } },
        { say: 'Ellenőrzés másképp: 2 a mínusz harmadikon az 1 nyolcad, 4 a négyzeten 16. 16 nyolcad az 2. Stimmel.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '1/8 · 16 = 2' } },
        { say: 'A b): 6-szor 5 az 30. A kitevők: mínusz 3 plusz 7 az 4. Tehát 30-szor 10 a negyediken. De ez nem normálalak! 30 az 3-szor 10, így 3-szor 10 az ötödiken.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '30 · 10<sup>4</sup> = <b>3 · 10<sup>5</sup></b>' } },
        { say: 'Tehát az a) 2, a b) 3-szor 10 az ötödiken.',
          show: { t: 'valasz', html: 'a)  <b>2</b>      b)  <b>3 · 10<sup>5</sup></b>' } },
      ],
    },

    // 6 ------------------------------------------------------------------ 5. feladat
    {
      kicker: 'Négyzetgyök',
      title: '5. feladat: Gyökök',
      steps: [
        { say: 'Ötödik feladat, négyzetgyök. Az a): mennyi gyök 50 mínusz gyök 18, osztva gyök 2-vel? A b): melyik egész számhoz van a legközelebb a 110 gyöke?',
          show: { t: 'feladat', n: 5, szint: 2, html: 'a)  (√50 − √18) : √2          b)  Melyik egészhez van a legközelebb a  √110 ?' } },
        SZUNET(),
        { say: 'Az a)-nál a gyök 2-vel tagonként osztunk: gyök 50 per gyök 2 az gyök 25, gyök 18 per gyök 2 az gyök 9.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '√(50 : 2) − √(18 : 2) = √25 − √9 = 5 − 3 = <b>2</b>' } },
        { say: 'Másképp: gyök 50 az 5 gyök 2, gyök 18 az 3 gyök 2. A különbség 2 gyök 2, és ezt elosztva gyök 2-vel 2.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '(5√2 − 3√2) : √2 = 2√2 : √2 = 2' } },
        { say: 'A b): a 110 a 100 és a 121 között van, tehát a gyöke 10 és 11 között. Melyikhez van közelebb? Nézzük meg a 10,5 négyzetét: 110,25. A 110 ennél kisebb, tehát a gyöke a 10-hez van közelebb!',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '10<sup>2</sup> = 100 < 110 < 110,25 = 10,5<sup>2</sup>   ⟹   <b>10</b>' } },
        { say: 'Vigyázz: a 110 a 121-hez van közelebb, mint a 100-hoz, de a gyök mégis a 10-hez van közelebb! Ezért kell a 10,5 négyzetével összehasonlítani.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>11</s>     a felezőpont nem 110,5, hanem 10,5<sup>2</sup> = 110,25' } },
        { say: 'Tehát az a) 2, a b) 10.',
          show: { t: 'valasz', html: 'a)  <b>2</b>      b)  <b>10</b>   (√110 ≈ 10,49)' } },
      ],
    },

    // 7 ------------------------------------------------------------------ 6. feladat
    {
      kicker: 'Betűs kifejezések',
      title: '6. feladat: Azonosságok',
      steps: [
        { say: 'Hatodik feladat, betűs kifejezések. Az a): alakítsd szorzattá: 9a négyzet plusz 12ab plusz 4b négyzet. A b): egyszerűsítsd: 3x mínusz 2y a négyzeten, mínusz 3x plusz 2y a négyzeten.',
          show: { t: 'feladat', n: 6, szint: 2, html: 'a)  Alakítsd szorzattá:   9a<sup>2</sup> + 12ab + 4b<sup>2</sup>\nb)  Egyszerűsítsd:   (3x − 2y)<sup>2</sup> − (3x + 2y)<sup>2</sup>' } },
        SZUNET(),
        { say: 'Az a)-nál: a 9a négyzet a 3a négyzete, a 4b négyzet a 2b négyzete. A középső tag: 2-szer 3a-szor 2b, az pont 12ab. Ez egy teljes négyzet!',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '(3a)<sup>2</sup> + 2 · 3a · 2b + (2b)<sup>2</sup> = <b>(3a + 2b)<sup>2</sup></b>' } },
        { say: 'A b)-nél fejtsük ki mindkettőt! Az első: 9x négyzet mínusz 12xy plusz 4y négyzet. A második: 9x négyzet plusz 12xy plusz 4y négyzet.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '(9x<sup>2</sup> − 12xy + 4y<sup>2</sup>) − (9x<sup>2</sup> + 12xy + 4y<sup>2</sup>)' } },
        { say: 'A kivonásnál a négyzetek kiesnek, és marad mínusz 12xy mínusz 12xy, az mínusz 24xy.',
          show: { t: 'line', tone: 'indigo', icon: '=', html: '−12xy − 12xy = <b>−24xy</b>' } },
        { say: 'Tehát az a) 3a plusz 2b a négyzeten, a b) mínusz 24xy.',
          show: { t: 'valasz', html: 'a)  <b>(3a + 2b)<sup>2</sup></b>      b)  <b>−24xy</b>' } },
      ],
    },

    // 8 ------------------------------------------------------------------ 7. feladat
    {
      kicker: 'Gyök és azonosság',
      title: '7. feladat: Gyökös négyzet',
      steps: [
        { say: 'Most jönnek a nehezebbek! Hetedik feladat. Fejtsd ki: gyök 3 plusz gyök 2, a négyzeten. Itt két témakör találkozik: a gyökök és a nevezetes azonosságok.',
          show: { t: 'feladat', n: 7, szint: 3, html: '(√3 + √2)<sup>2</sup> = ?' } },
        SZUNET(),
        { say: 'Használjuk az azonosságot: a négyzet plusz 2ab plusz b négyzet. Az a a gyök 3, a b a gyök 2.',
          show: { t: 'line', tone: 'amber', icon: '💡', html: '(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>,     a = √3,   b = √2' } },
        { say: 'Gyök 3 a négyzeten az 3. Gyök 2 a négyzeten az 2. A középső tag: 2-szer gyök 3-szor gyök 2, az 2 gyök 6.',
          show: { t: 'line', tone: 'blue', icon: '=', html: '(√3)<sup>2</sup> + 2 · √3 · √2 + (√2)<sup>2</sup> = 3 + 2√6 + 2' } },
        { say: 'Összevonva: 5 plusz 2 gyök 6.',
          show: { t: 'valasz', html: '<b>5 + 2√6</b>' } },
        { say: 'A leggyakoribb hiba: 3 plusz 2, az 5, és kész. De a középső tag itt sem maradhat el!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>(√3 + √2)<sup>2</sup> = 3 + 2 = 5</s>     hiányzik a 2√6!' } },
      ],
    },

    // 9 ------------------------------------------------------------------ 8. feladat
    {
      kicker: 'Logika és hatvány',
      title: '8. feladat: Páratlan jegyek',
      steps: [
        { say: 'És az utolsó feladat! Hány olyan négyjegyű szám van, amelynek minden számjegye páratlan?',
          show: { t: 'feladat', n: 8, szint: 3, html: 'Hány olyan <b>négyjegyű</b> szám van, amelynek <b>minden</b> számjegye <b>páratlan</b>?\n(pl. 1357, 9911, 3333)' } },
        SZUNET(),
        { say: 'A páratlan számjegyek: 1, 3, 5, 7, 9. Ez öt lehetőség.',
          show: { t: 'line', tone: 'blue', icon: '1', html: 'páratlan jegyek:  1, 3, 5, 7, 9   ⟹   <b>5</b> lehetőség' } },
        { say: 'Mind a négy helyre ötféle számjegyet írhatunk, egymástól függetlenül. És a 0 nem páratlan, ezért az első helyen sem kell külön figyelni rá.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '<b>5</b>  ·  <b>5</b>  ·  <b>5</b>  ·  <b>5</b>     (ezres · százas · tízes · egyes)' } },
        { say: 'Ez 5 a negyediken, az 625. Ugyanúgy gondolkodtunk, mint a részhalmazoknál a 2 az n-ediknél, csak ott minden elemnél kétféle döntés volt, itt minden helyen ötféle.',
          show: { t: 'line', tone: 'purple', icon: '3', html: '5<sup>4</sup> = <b>625</b>      (mint a részhalmazoknál: 2 · 2 · … · 2 = 2<sup>n</sup>)' } },
        { say: 'Tehát 625 ilyen szám van.',
          show: { t: 'valasz', html: '<b>625</b> szám' } },
      ],
    },

    // 10 ----------------------------------------------------------------- összefoglalás + házi kihívás
    {
      kicker: 'Összefoglalás',
      title: 'Kész az első fejezet!',
      steps: [
        { say: 'Gratulálok, végigértetek az első fejezet összes feladatán! Nézzük, mire figyelj a témazáróban.' },
        { say: 'A tagadásnál a „minden” tagadása: van olyan, amelyik nem. A „biztosan” kérdéseknél gondolj a legrosszabb esetre.',
          show: { t: 'line', tone: 'amber', icon: '1', html: '<b>Logika:</b> minden ⟶ van olyan, amelyik nem;   legrosszabb eset' } },
        { say: 'A törteket egyszerűsítsd, a normálalakot ellenőrizd, és a gyököknél a legnagyobb négyzetszámot keresd.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>Számok:</b> 30 · 10<sup>4</sup> = 3 · 10<sup>5</sup>;   √50 = 5√2' } },
        { say: 'És a nevezetes azonosságoknál soha ne felejtsd el a középső tagot!',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>Azonosságok:</b> (a + b)<sup>2</sup> = a<sup>2</sup> <b>+ 2ab</b> + b<sup>2</sup>' } },
        { say: 'És végül a beígért kihívás! Egyszerűsítsd ezt az összeget: x négyzet mínusz 9 per x plusz 3, plusz x négyzet plusz 6x plusz 9 per x plusz 3. Oldd meg, és ellenőrizd a DiákZóna kvízében! A következő fejezet a geometria lesz. Sziasztok!',
          show: { t: 'feladat', cim: '🏆 Házi kihívás', szint: 3, tone: 'purple', html: '(x<sup>2</sup> − 9)/(x + 3)  +  (x<sup>2</sup> + 6x + 9)/(x + 3) = ?     (x ≠ −3)' } },
      ],
    },
  ],
};
