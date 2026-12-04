// 8. osztály · I. Számok és betűk · 4. A racionális számok halmaza · FELADATMEGOLDÁS
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/a-racionalis-szamok-halmaza (RationalSetQuiz.tsx)
// Párja: ../tananyag (a tananyagvideó). Ennek a példáit itt nem ismételjük
// (3/4, 7/8, 9/20, 1/3, 5/6, 4/7, 0,777…, 0,2555…, 0,999…, 3/12, |−5|, 4 → 1/4, −5/7, 0,6̇).
// Szakaszos tizedestört jele: <span class="szak">3</span> (pont a számjegy fölött).
//
// Egy feladat menete: feladatkártya (feladat) → ⏸ szünet (szunet + a lépésen pause: 5 → a gép 5 mp csendet tesz a hangba)
//   → megoldás lépésenként → válasz (valasz) → tipikus hiba (áthúzva).
// A dia hangfájlja: NN.mp3 (NN = a dia sorszáma), az 1. dia a kamerás bevezető (01.mp4).

const PAUSE = 5;
const SZUNET = (say) => ({ say: say || 'Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: PAUSE,
  show: { t: 'szunet', sec: PAUSE } });
const SZ = (d) => `<span class="szak">${d}</span>`;

module.exports = {
  id: '8_04_racionalis_szamok_halmaza_feladatmegoldas',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'A racionális számok halmaza – feladatmegoldás',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamerába, 01.mp4); a feliratok a kép jobb oldalán jelennek meg
  bevezeto: [
    { say: 'Sziasztok! István vagyok. Az előző videóban megismertük a racionális számokat: a tizedestörteket, a szakaszos tizedestörteket, az ellentettet, az abszolútértéket és a reciprokot. Most gyakorolunk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Nyolc feladat jön, egyre nehezebbek. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg először egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Lesz szó a számhalmazokról és a számegyenesről, az ellentettről és a reciprokról, a tizedestörtekről, és a végén egy igazi fejtörő is jön.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'ℕ, ℤ, ℚ és a számegyenes', szo: 'számhalmazokról' },
        { html: 'Ellentett, reciprok, |a|', szo: 'ellentettről' },
        { html: 'Tizedestörtek', szo: 'tizedestörtekről' },
        { html: 'Fejtörő', szo: 'fejtörő' }] } },
    { say: 'A végén egy kihívás-feladat is vár rátok. Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.3 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------ kamerás bevezető
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 4. lecke', title: 'A racionális számok halmaza – feladatmegoldás', steps: [] },

    // 2 ------------------------------------------------------------------ 1. feladat
    {
      kicker: 'Számhalmazok',
      title: '1. feladat: Hová tartozik?',
      steps: [
        { say: 'Kezdjük egy bemelegítővel! Itt van hat szám. Mindegyikről döntsd el, hogy melyik a legszűkebb számhalmaz, amelybe tartozik: a természetes, az egész vagy a racionális számok? Figyelj, van köztük egy csapda!',
          show: { t: 'feladat', n: 1, szint: 1, html: 'Melyik a legszűkebb halmaz (ℕ, ℤ vagy ℚ), amelybe tartozik?\n0      −7      3/4      12      −1,5      4/2' } },
        SZUNET(),
        { say: 'Rajzoljuk fel a három halmazt egymásba! A természetes számok a legbelső: ide kerül a 0 és a 12. És a csapda: a 4 per 2! Ez tört alakban van, de az értéke 2, tehát természetes szám.',
          show: [{ t: 'venn', id: 'sz', h: 600, pool: false,
            sets: [{ name: 'N', label: 'ℕ', cx: 640, cy: 350, rx: 260, ry: 130, tone: 'green' },
              { name: 'Z', label: 'ℤ', cx: 760, cy: 330, rx: 520, ry: 200, tone: 'blue' },
              { name: 'Q', label: 'ℚ', cx: 840, cy: 300, rx: 780, ry: 270, tone: 'purple' }],
            items: [{ v: '0', x: 540, y: 320 }, { v: '12', x: 700, y: 310 }, { v: '4/2', x: 630, y: 420 },
              { v: '−7', x: 1060, y: 330 },
              { v: '3/4', x: 1420, y: 250 }, { v: '−1,5', x: 1440, y: 400 }] },
            { t: 'do', id: 'sz', put: [0, 1, 2], delay: 3.0 }] },
        { say: 'A mínusz 7 egész szám, de nem természetes.',
          show: { t: 'do', id: 'sz', put: [3] } },
        { say: 'A 3 negyed és a mínusz 1,5 pedig racionális, de nem egész.',
          show: { t: 'do', id: 'sz', put: [4, 5] } },
        { say: 'A 4 per 2-nél mindig egyszerűsíts először! A számot az értéke alapján soroljuk be, nem az alakja alapján.',
          show: { t: 'do', id: 'sz', ring: [2], tone: 'amber', tag: { text: '4/2 = 2 ∈ ℕ', x: 1400, y: 60, tone: 'amber' } } },
      ],
    },

    // 3 ------------------------------------------------------------------ 2. feladat
    {
      kicker: 'Számegyenes',
      title: '2. feladat: Egészek a két szám között',
      steps: [
        { say: 'Második feladat. Hány egész szám esik a mínusz 3,8 és a 2,4 közé a számegyenesen?',
          show: { t: 'feladat', n: 2, szint: 1, html: 'Hány <b>egész</b> szám van  <b>−3,8</b>  és  <b>2,4</b>  között?' } },
        SZUNET(),
        { say: 'Rajzoljuk fel a számegyenesre! A mínusz 3,8 a mínusz 4 és a mínusz 3 között van, közelebb a mínusz 4-hez. A 2,4 a 2 és a 3 között.',
          show: [{ t: 'szamegyenes', id: 'n', from: -5, to: 4, big: [0] },
            { t: 'do', id: 'n', szakasz: [{ a: -3.8, b: 2.4, za: false, zb: false, tone: 'blue', szint: 1 }],
              tags: [{ x: -3.8, szint: 1, text: '−3,8', tone: 'blue' }, { x: 2.4, szint: 1, text: '2,4', tone: 'blue' }] }] },
        { say: 'A kettő közötti egészek: mínusz 3, mínusz 2, mínusz 1, 0, 1, 2. Számoljuk meg: hat darab.',
          show: { t: 'line', tone: 'indigo', icon: '✓', html: '−3,  −2,  −1,  0,  1,  2' } },
        { say: 'Sokan elfelejtik a nullát, vagy a mínusz 4-et is beleszámolják. De a mínusz 4 kisebb, mint a mínusz 3,8, tehát kívül esik!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>−4</s>     −4 < −3,8,  ezért nincs a két szám között' } },
        { say: 'Tehát 6 egész szám van a kettő között.',
          show: { t: 'valasz', html: '<b>6</b> egész szám' } },
      ],
    },

    // 4 ------------------------------------------------------------------ 3. feladat
    {
      kicker: 'Ellentett, reciprok',
      title: '3. feladat: Töltsd ki a táblázatot!',
      steps: [
        { say: 'Harmadik feladat. Add meg a mínusz 3 ötöd, a 0,25 és a mínusz 1 ellentettjét, reciprokát és abszolútértékét!',
          show: { t: 'feladat', n: 3, szint: 1, html: 'Add meg az <b>ellentettet</b>, a <b>reciprokot</b> és az <b>abszolútértéket</b>!\n−3/5        0,25        −1' } },
        SZUNET(),
        { say: 'Készítsünk táblázatot!',
          show: { t: 'thead', cells: ['szám', 'ellentett', 'reciprok', 'abszolútérték'] } },
        { say: 'A mínusz 3 ötöd ellentettje plusz 3 ötöd. A reciproka: fejre állítjuk a törtet, de az előjel marad! Mínusz 5 harmad. Az abszolútértéke 3 ötöd.',
          show: { t: 'trow', cells: ['−3/5', '3/5', '−5/3', '3/5'] } },
        { say: 'A 0,25 egyenlő 1 negyed. Ellentettje mínusz 0,25, reciproka 4, abszolútértéke 0,25.',
          show: { t: 'trow', cells: ['0,25', '−0,25', '4', '0,25'] } },
        { say: 'A mínusz 1 különleges: az ellentettje 1, de a reciproka saját maga, mínusz 1, hiszen mínusz 1-szer mínusz 1 az 1.',
          show: { t: 'trow', cells: ['−1', '1', '−1', '1'] } },
        { say: 'A tipikus hiba: a reciproknál megváltoztatni az előjelet. A reciprok előjele mindig ugyanaz, mint a számé!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '−3/5 reciproka: <s>+5/3</s>    helyesen: <b>−5/3</b>   (a · 1/a = 1)' } },
      ],
    },

    // 5 ------------------------------------------------------------------ 4. feladat
    {
      kicker: 'Tizedestörtek',
      title: '4. feladat: Véges vagy szakaszos?',
      steps: [
        { say: 'Negyedik feladat. Melyik törtből lesz véges, és melyikből végtelen szakaszos tizedestört? Előbb próbáld meg osztás nélkül eldönteni!',
          show: { t: 'feladat', n: 4, szint: 2, html: 'Véges vagy végtelen szakaszos tizedestört?\n3/8        7/20        1/9        5/12        21/28' } },
        SZUNET(),
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: 'Tizedestörtek',
      title: 'Megoldás: véges vagy szakaszos?',
      steps: [
        { say: 'A szabály: egyszerűsítünk, és megnézzük a nevezőt. Ha csak 2 és 5 van benne prímtényezőként, akkor véges. A 3 nyolcad nevezője 2 a harmadikon, ez véges: 0,375.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '3/8:   8 = 2 · 2 · 2   ⟹   0,375', badge: 'Véges' } },
        { say: 'A 7 huszad nevezője 2-szer 2-szer 5. Ez is véges: 0,35.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '7/20:   20 = 2 · 2 · 5   ⟹   0,35', badge: 'Véges' } },
        { say: 'Az 1 kilenced nevezőjében 3 van, ez szakaszos: 0,111 és így tovább.',
          show: { t: 'line', tone: 'purple', icon: '∞', html: `1/9:   9 = 3 · 3   ⟹   0,${SZ(1)}`, badge: 'Szakaszos' } },
        { say: 'Az 5 tizenketted nevezőjében is van 3, mert 12 egyenlő 2-szer 2-szer 3. Ez is szakaszos: 0,41666 és így tovább.',
          show: { t: 'line', tone: 'purple', icon: '∞', html: `5/12:   12 = 2 · 2 · <b>3</b>   ⟹   0,41${SZ(6)}`, badge: 'Szakaszos' } },
        { say: 'És a csapda: a 21 huszonnyolcad. A 28-ban van egy 7-es, de előbb egyszerűsíteni kell! 21 per 28 egyenlő 3 negyed, és az véges: 0,75.',
          show: { t: 'line', tone: 'green', icon: '!', html: '21/28 = <b>3/4</b>:   4 = 2 · 2   ⟹   0,75', badge: 'Véges' } },
        { say: 'Tehát három véges és két szakaszos. Ne felejtsd: mindig egyszerűsíts először!',
          show: { t: 'valasz', html: 'véges: 3/8, 7/20, 21/28      szakaszos: 1/9, 5/12' } },
      ],
    },

    // 7 ------------------------------------------------------------------ 5. feladat
    {
      kicker: 'Szakaszos tizedestört',
      title: '5. feladat: Írd fel törtként!',
      steps: [
        { say: 'Ötödik feladat. Írd fel ezt a két számot tovább nem egyszerűsíthető tört alakban: 0,454545 és így tovább, valamint 0,1666 és így tovább.',
          show: { t: 'feladat', n: 5, szint: 2, html: `Írd fel tovább nem egyszerűsíthető törtként!\na)  0,${SZ(4)}${SZ(5)} = 0,4545…        b)  0,1${SZ(6)} = 0,1666…` } },
        SZUNET(),
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: 'Szakaszos tizedestört',
      title: 'Megoldás: írd fel törtként!',
      steps: [
        { say: 'Az a)-nál a szakasz két jegyű, ezért 100-zal szorzunk. Legyen x egyenlő 0,4545. Akkor 100x egyenlő 45,4545.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: 'x = 0,4545…      100x = 45,4545…' } },
        { say: 'A kettőt kivonjuk egymásból: a végtelen farok kiesik. 99x egyenlő 45, tehát x egyenlő 45 per 99, és ezt 9-cel egyszerűsítve 5 per 11.',
          show: { t: 'line', tone: 'blue', icon: '=', html: '99x = 45   ⟹   x = 45/99 = <b>5/11</b>' } },
        { say: 'A b) vegyes szakaszos: az 1-es nem ismétlődik, csak a 6-os. Most két szorzás kell. 100y egyenlő 16,666, és 10y egyenlő 1,666.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: 'y = 0,1666…      100y = 16,666…      10y = 1,666…' } },
        { say: 'Kivonjuk: 100y mínusz 10y, az 90y, és 16,666 mínusz 1,666 az pont 15. Tehát y egyenlő 15 per 90, ami egyszerűsítve 1 hatod.',
          show: { t: 'line', tone: 'indigo', icon: '=', html: '90y = 15   ⟹   y = 15/90 = <b>1/6</b>' } },
        { say: 'Ellenőrizzük: 5 osztva 11-gyel 0,4545, és 1 osztva 6-tal 0,1666. Stimmel!',
          show: { t: 'valasz', html: `a)  0,${SZ(4)}${SZ(5)} = <b>5/11</b>      b)  0,1${SZ(6)} = <b>1/6</b>` } },
        { say: 'Tipp: a végén mindig egyszerűsíts! A 45 per 99 nem rossz, de nem a végleges alak.',
          show: { t: 'note', html: 'A végén <b>egyszerűsíts</b>!' } },
      ],
    },

    // 9 ------------------------------------------------------------------ 6. feladat
    {
      kicker: 'Abszolútérték',
      title: '6. feladat: Abszolútérték',
      steps: [
        { say: 'Hatodik feladat, két rész. Az a): számold ki ezt a kifejezést! A b): hány olyan egész szám van, amelynek az abszolútértéke legfeljebb 4?',
          show: { t: 'feladat', n: 6, szint: 2, html: 'a)  |−4,5| + |+3,2| − |−1,7| = ?\nb)  Hány olyan <b>egész</b> x van, amelyre  |x| ≤ 4 ?' } },
        SZUNET(),
        { say: 'Az a): az abszolútérték a 0-tól mért távolság, mindig nemnegatív. Először mindegyiket kiszámoljuk: 4,5, 3,2 és 1,7. Utána jön a művelet.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: '4,5 + 3,2 − 1,7 = 7,7 − 1,7 = <b>6</b>' } },
        { say: 'Figyelj: a mínusz jel az abszolútérték előtt megmarad! Csak a jelek közötti szám lesz pozitív.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>4,5 + 3,2 + 1,7</s>     a „− |…|” mínusza megmarad!' } },
        { say: 'A b): azok a számok, amelyek a 0-tól legfeljebb 4 távolságra vannak. A számegyenesen ez a mínusz 4-től a 4-ig tart, a végpontokkal együtt.',
          show: [{ t: 'szamegyenes', id: 'abs', from: -6, to: 6, big: [-4, 0, 4] },
            { t: 'do', id: 'abs', szakasz: [{ a: -4, b: 4, za: true, zb: true, tone: 'green', szint: 1 }], tags: [{ x: 0, szint: 1, text: '|x| ≤ 4', tone: 'green' }] }] },
        { say: 'Az egészek: mínusz 4-től 4-ig. A negatívak 4-en, a pozitívak 4-en, és ott a 0 is. Ez 9.',
          show: { t: 'valasz', html: 'a)  <b>6</b>      b)  −4, …, 0, …, 4  ⟹  <b>9</b> egész szám' } },
      ],
    },

    // 10 ----------------------------------------------------------------- 7. feladat
    {
      kicker: 'Szakaszos tizedestört',
      title: '7. feladat: Szakaszos összeg',
      steps: [
        { say: 'Most jönnek a nehezebbek! Hetedik feladat. Mennyi 0,333 és így tovább, plusz 0,666 és így tovább? És írd fel törtként a 0,121212 és így tovább számot!',
          show: { t: 'feladat', n: 7, szint: 3, html: `a)  0,${SZ(3)} + 0,${SZ(6)} = ?        b)  0,${SZ(1)}${SZ(2)} = 0,1212… = ?  (törtként)` } },
        SZUNET(),
        { say: 'Az a)-nál írjuk át törtté mindkettőt! Az egy jegyű szakasz: a szakasz per 9. Tehát 3 kilenced és 6 kilenced.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: `0,${SZ(3)} = 3/9        0,${SZ(6)} = 6/9` } },
        { say: 'Összeadva: 9 kilenced, vagyis pontosan 1! Ugyanaz a jelenség, mint a 0,999-nél.',
          show: { t: 'line', tone: 'blue', icon: '=', html: '3/9 + 6/9 = 9/9 = <b>1</b>' } },
        { say: 'Aki tizedestörtként adta össze, az 0,999-et kapott, és ez is jó, hiszen az is egyenlő 1-gyel!',
          show: { t: 'line', tone: 'amber', icon: '💡', html: '0,333… + 0,666… = 0,999… = 1' } },
        { say: 'A b): a szakasz két jegyű, 12. Ilyenkor a szakasz per 99: 12 per 99. Egyszerűsítsünk 3-mal: 4 per 33.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: `0,${SZ(1)}${SZ(2)} = 12/99 = <b>4/33</b>` } },
        { say: 'Tehát az összeg 1, a második szám pedig 4 per 33.',
          show: { t: 'valasz', html: 'a)  <b>1</b>      b)  <b>4/33</b>' } },
      ],
    },

    // 11 ----------------------------------------------------------------- 8. feladat
    {
      kicker: 'Fejtörő',
      title: '8. feladat: Reciprok = ellentett?',
      steps: [
        { say: 'És az utolsó feladat, egy igazi fejtörő. Van-e olyan racionális szám, amelynek a reciproka egyenlő az ellentettjével?',
          show: { t: 'feladat', n: 8, szint: 3, html: 'Van-e olyan racionális szám, amelynek a <b>reciproka</b>\nugyanannyi, mint az <b>ellentettje</b>?' } },
        SZUNET(),
      ],
    },
    // 12 -----------------------------------------------------------------
    {
      kicker: 'Fejtörő',
      title: 'Megoldás: reciprok = ellentett?',
      steps: [
        { say: 'Próbálgassunk! A 2 reciproka 1 ketted, az ellentettje mínusz 2. Nem egyenlők. A mínusz 1 reciproka mínusz 1, az ellentettje 1. Ez sem jó.',
          show: { t: 'line', tone: 'neutral', icon: '?', html: '2:  1/2 ≠ −2        −1:  −1 ≠ 1        1:  1 ≠ −1' } },
        { say: 'Gondolkozzunk az előjeleken! Egy pozitív szám reciproka pozitív, de az ellentettje negatív. Egy negatív szám reciproka negatív, az ellentettje pozitív.',
          show: { t: 'esetek', id: 'e', h: 330, cols: [{ cim: 'Ha a > 0', tone: 'blue' }, { cim: 'Ha a < 0', tone: 'purple' }] } },
        { say: 'Ha a pozitív: a reciproka pozitív, az ellentettje negatív. Nem lehetnek egyenlők!',
          show: { t: 'do', id: 'e', col: 0, html: '1/a > 0,   −a < 0', jel: 'x' } },
        { say: 'Ha a negatív: a reciproka negatív, az ellentettje pozitív. Megint nem lehetnek egyenlők!',
          show: { t: 'do', id: 'e', col: 1, html: '1/a < 0,   −a > 0', jel: 'x' } },
        { say: 'És a 0? Annak nincs is reciproka. Tehát nincs ilyen szám! A reciprok és az ellentett előjele mindig különböző.',
          show: { t: 'valasz', html: '<b>Nincs</b> ilyen szám   (a 0-nak nincs reciproka)' } },
        { say: 'Ez is egy jó tanulság: néha az a válasz, hogy nincs megoldás. De ezt mindig meg is kell indokolni!',
          show: { t: 'note', html: 'A „nincs ilyen” válaszhoz is kell <b>indoklás</b>!' } },
      ],
    },

    // 13 ----------------------------------------------------------------- összefoglalás + házi kihívás
    {
      kicker: 'Összefoglalás',
      title: 'Mit gyakoroltunk?',
      steps: [
        { say: 'Ügyesek voltatok! Nézzük, mit gyakoroltunk.' },
        { say: 'Egy számot az értéke alapján sorolunk be. A törtet mindig egyszerűsítsd először!',
          show: { t: 'line', tone: 'amber', icon: '1', html: '<b>Egyszerűsíts először!</b>  4/2 ∈ ℕ,  21/28 = 3/4 véges' } },
        { say: 'A reciprok előjele ugyanaz, az ellentetté ellentétes, az abszolútérték sosem negatív.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>−3/5:</b>  ellentett 3/5,  reciprok −5/3,  |−3/5| = 3/5' } },
        { say: 'A szakaszos tizedestörtnél: egy jegyű szakasz per 9, két jegyű per 99.',
          show: { t: 'line', tone: 'purple', icon: '3', html: `0,${SZ(3)} = 3/9,    0,${SZ(1)}${SZ(2)} = 12/99` } },
        { say: 'És végül a beígért kihívás! Az a egyenlő mínusz 2 harmad, a b egyenlő 3 negyed. Mennyi az a-szor b abszolútértéke? Oldd meg, és ellenőrizd a DiákZóna kvízében! Sziasztok!',
          show: { t: 'feladat', cim: '🏆 Házi kihívás', szint: 3, tone: 'purple', html: 'a = −2/3,    b = 3/4.\n|a · b| = ?' } },
      ],
    },
  ],
};
