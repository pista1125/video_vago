// 8. osztály · I. Számok és betűk · 3. Műveletek halmazokkal · FELADATMEGOLDÁS
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/muveletek-halmazokkal (SetOperationsQuiz.tsx)
// Párja: ../tananyag (a tananyagvideó). Ennek a példáit itt nem ismételjük
// (A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, U = {1…8}, páros ∩ páratlan, 28 fő foci/kosár, 30 fő angol/német, {1, 3, 5, 7, 9} \ {5, 7, 11}).
// A Venn-ábrán NEM használunk satírozást (a `shade` még nincs a motorban): a tartományokat bekarikázással és címkével jelöljük.
//
// Egy feladat menete: feladatkártya (feladat) → ⏸ szünet (szunet + a lépésen pause: 5 → a gép 5 mp csendet tesz a hangba)
//   → megoldás lépésenként → válasz (valasz) → tipikus hiba (áthúzva).
// A dia hangfájlja: NN.mp3 (NN = a dia sorszáma), az 1. dia a kamerás bevezető (01.mp4).

const PAUSE = 5;
const SZUNET = (say) => ({ say: say || 'Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: PAUSE,
  show: { t: 'szunet', sec: PAUSE } });

// két egymásba metsző halmaz (a tananyag szita-ábrájának méretei)
const KET = (a, b) => [{ name: a.name, label: a.label, cx: 650, cy: 250, rx: 340, ry: 185, tone: a.tone },
  { name: b.name, label: b.label, cx: 1030, cy: 250, rx: 340, ry: 185, tone: b.tone, lx: 1250, ly: 90 }];

module.exports = {
  id: '8_03_muveletek_halmazokkal_feladatmegoldas',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Műveletek halmazokkal – feladatmegoldás',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamerába, 01.mp4); a feliratok a kép jobb oldalán jelennek meg
  bevezeto: [
    { say: 'Sziasztok! István vagyok. Az előző videóban megtanultuk a halmazműveleteket: a metszetet, az uniót, a különbséget, a komplementert, és a szita-formulát. Most gyakorolunk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Nyolc feladat jön, egyre nehezebbek. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg először egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Először halmazokkal számolunk, aztán az elemszámokkal, és a végén szöveges feladatok jönnek: nyelvtanulók, tábor, és az 1-től 100-ig terjedő számok.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: '∩, ∪, \\, komplementer', szo: 'halmazokkal' },
        { html: 'Elemszámok', szo: 'elemszámokkal' },
        { html: 'Szöveges feladatok', szo: 'szöveges' },
        { html: 'Számok 1-től 100-ig', szo: '100-ig' }] } },
    { say: 'A végén egy kihívás-feladat is vár rátok. Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.3 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------ kamerás bevezető
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 3. lecke', title: 'Műveletek halmazokkal – feladatmegoldás', steps: [] },

    // 2 ------------------------------------------------------------------ 1. feladat
    {
      kicker: 'Halmazműveletek',
      title: '1. feladat: Négy művelet',
      steps: [
        { say: 'Kezdjük egy bemelegítővel! Az A halmaz elemei: 1, 2, 3, 4, 5. A B halmaz elemei: 3, 4, 5, 6, 7. Add meg a metszetüket, az uniójukat, és mindkét különbséget!',
          show: { t: 'feladat', n: 1, szint: 1, html: 'A = {1, 2, 3, 4, 5},    B = {3, 4, 5, 6, 7}\na)  A ∩ B     b)  A ∪ B     c)  A \\ B     d)  B \\ A' } },
        SZUNET(),
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: 'Halmazműveletek',
      title: 'Megoldás: négy művelet',
      steps: [
        { say: 'Rajzoljuk le! Először az A halmaz elemeit tesszük a helyükre.',
          show: [{ t: 'venn', id: 'v1', h: 500, pool: false,
            sets: KET({ name: 'A', tone: 'blue' }, { name: 'B', tone: 'green' }),
            items: [{ v: '1', x: 420, y: 200 }, { v: '2', x: 470, y: 330 }, { v: '3', x: 800, y: 170 }, { v: '4', x: 860, y: 260 },
              { v: '5', x: 800, y: 350 }, { v: '6', x: 1230, y: 200 }, { v: '7', x: 1190, y: 330 }] },
            { t: 'do', id: 'v1', put: [0, 1, 2, 3, 4], delay: 2.4 }] },
        { say: 'A 3, a 4 és az 5 a B-nek is eleme, ezért ezek a közös részbe kerültek. Most jön a B másik két eleme: a 6 és a 7.',
          show: { t: 'do', id: 'v1', put: [5, 6] } },
        { say: 'A metszet a közös rész: 3, 4, 5.',
          show: { t: 'do', id: 'v1', ring: [2, 3, 4], tone: 'indigo', tags: [{ text: 'A ∩ B = {3, 4, 5}', x: 840, y: 470 }] } },
        { say: 'Most olvassuk le az ábráról mind a négyet! A metszet: 3, 4, 5. Az unió: minden, ami az ábrán van, 1-től 7-ig. A közös elemeket csak egyszer írjuk le!',
          show: { t: 'line', tone: 'indigo', icon: '1', html: 'A ∩ B = {3, 4, 5}      A ∪ B = {1, 2, 3, 4, 5, 6, 7}' } },
        { say: 'A különbség: A mínusz B azok, amelyek A-ban vannak, de B-ben nincsenek: 1 és 2. B mínusz A pedig: 6 és 7.',
          show: { t: 'line', tone: 'purple', icon: '2', html: 'A \\ B = {1, 2}      B \\ A = {6, 7}' } },
        { say: 'Ennyi volt! Látod, az ábráról mind a négy könnyen leolvasható.',
          show: { t: 'valasz', html: '{3, 4, 5} ·  {1, …, 7} ·  {1, 2} ·  {6, 7}' } },
      ],
    },

    // 4 ------------------------------------------------------------------ 2. feladat
    {
      kicker: 'Komplementer',
      title: '2. feladat: Ami kimarad',
      steps: [
        { say: 'Második feladat. Az alaphalmaz a számok 1-től 10-ig. Az A halmaz a prímszámok ebből: 2, 3, 5, 7. Mi az A komplementere?',
          show: { t: 'feladat', n: 2, szint: 1, html: 'U = {1, 2, 3, …, 10},    A = a prímszámok = {2, 3, 5, 7}.\nAdd meg:  <b>A\'</b>  (az A komplementere)' } },
        SZUNET(),
        { say: 'Rajzoljuk le! Az alaphalmaz egy téglalap, benne az A halmaz.',
          show: [{ t: 'venn', id: 'k', h: 500, pool: false,
            u: { label: 'U', x: 10, y: 10, w: 1660, h: 480 },
            sets: [{ name: 'A', cx: 640, cy: 250, rx: 330, ry: 170, tone: 'blue' }],
            items: [{ v: '2', x: 520, y: 200 }, { v: '3', x: 700, y: 180 }, { v: '5', x: 560, y: 320 }, { v: '7', x: 760, y: 300 },
              { v: '1', x: 150, y: 120 }, { v: '4', x: 1100, y: 150 }, { v: '6', x: 1300, y: 330 }, { v: '8', x: 1500, y: 150 },
              { v: '9', x: 200, y: 400 }, { v: '10', x: 1050, y: 400 }] },
            { t: 'do', id: 'k', put: [0, 1, 2, 3], delay: 2.4 }] },
        { say: 'A többi szám az A-n kívül marad: 1, 4, 6, 8, 9, 10.',
          show: { t: 'do', id: 'k', put: [4, 5, 6, 7, 8, 9] } },
        { say: 'A komplementer pont ezek: az alaphalmaz azon elemei, amelyek nincsenek A-ban.',
          show: { t: 'do', id: 'k', ring: [4, 5, 6, 7, 8, 9], tone: 'cyan', tags: [{ text: "A' = {1, 4, 6, 8, 9, 10}", x: 1330, y: 440 }] } },
        { say: 'Figyelj az 1-esre! Az 1 nem prímszám, ezért a komplementerbe tartozik.',
          show: { t: 'valasz', html: "A' = {<b>1</b>, 4, 6, 8, 9, 10}     (az 1 nem prím!)" } },
      ],
    },

    // 5 ------------------------------------------------------------------ 3. feladat
    {
      kicker: 'Tulajdonságok',
      title: '3. feladat: Mindig igaz?',
      steps: [
        { say: 'Harmadik feladat. Négy állítás, amelyek bármilyen A és B halmazra vonatkoznak. Melyik igaz mindig?',
          show: { t: 'feladat', n: 3, szint: 2, html: 'Igaz-e minden A, B halmazra?\na)  A ∩ ∅ = ∅          b)  A ∪ A = A\nc)  A \\ B = B \\ A      d)  Ha A ⊆ B, akkor A ∩ B = A' } },
        SZUNET(),
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: 'Tulajdonságok',
      title: 'Megoldás: mindig igaz?',
      steps: [
        { say: 'Az a): az üres halmaznak nincs eleme, így közös eleme sem lehet semmivel. Igaz.',
          show: { t: 'line', tone: 'green', icon: 'I', html: 'a)  A ∩ ∅ = ∅     nincs közös elem', badge: 'Igaz' } },
        { say: 'A b): ha egy halmazt önmagával egyesítünk, semmi új nem kerül bele. Ez is igaz.',
          show: { t: 'line', tone: 'green', icon: 'I', html: 'b)  A ∪ A = A     semmi új', badge: 'Igaz' } },
        { say: 'A c) hamis! Ehhez elég egyetlen ellenpélda. Legyen A egyenlő 1, 2, és B egyenlő 2. Akkor A mínusz B az 1, de B mínusz A üres.',
          show: { t: 'line', tone: 'red', icon: 'H', html: 'c)  A = {1, 2},  B = {2}:   A \\ B = {1},  de  B \\ A = ∅', badge: 'Hamis' } },
        { say: 'A d): ha A részhalmaza B-nek, akkor A minden eleme a B-ben is benne van. Tehát a közös rész maga az A. Igaz.',
          show: { t: 'line', tone: 'green', icon: 'I', html: 'd)  A ⊆ B  ⟹  A ∩ B = A', badge: 'Igaz' } },
        { say: 'Jegyezd meg: ha valami nem mindig igaz, elég egyetlen ellenpélda, és már meg is cáfoltuk.',
          show: { t: 'note', html: 'A cáfolathoz <b>egy ellenpélda</b> elég!' } },
      ],
    },

    // 7 ------------------------------------------------------------------ 4. feladat
    {
      kicker: 'Elemszámok',
      title: '4. feladat: Számoljunk elemszámokkal!',
      steps: [
        { say: 'Negyedik feladat, két rész. Az a): az A-nak 12, a B-nek 8 eleme van, és nincs közös elemük. Hány eleme van az uniónak? A b): az A-nak 25, a B-nek 20 eleme van, az uniónak 35. Hány eleme van a metszetnek, és hány elem van csak a B-ben?',
          show: { t: 'feladat', n: 4, szint: 2, html: 'a)  |A| = 12,  |B| = 8,  A ∩ B = ∅.    |A ∪ B| = ?\nb)  |A| = 25,  |B| = 20,  |A ∪ B| = 35.    |A ∩ B| = ?    |B \\ A| = ?' } },
        SZUNET(),
        { say: 'Az a): ha nincs közös elemük, vagyis diszjunktak, akkor egyszerűen összeadjuk: 12 meg 8, az 20.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: 'diszjunktak  ⟹  |A ∪ B| = 12 + 8 = <b>20</b>' } },
        { say: 'A b)-nél jön a szita-formula. Az unió egyenlő A plusz B mínusz a metszet. Behelyettesítve: 35 egyenlő 25 plusz 20 mínusz a metszet.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '35 = 25 + 20 − |A ∩ B|   ⟹   |A ∩ B| = 45 − 35 = <b>10</b>' } },
        { say: 'Csak a B-ben azok vannak, amelyek B-ben igen, de A-ban nem. A B 20 eleméből elvesszük a közös 10-et: marad 10.',
          show: { t: 'line', tone: 'indigo', icon: 'b', html: '|B \\ A| = |B| − |A ∩ B| = 20 − 10 = <b>10</b>' } },
        { say: 'Tehát az a) 20, a b)-nél a metszet 10, és csak B-ben is 10 elem van.',
          show: { t: 'valasz', html: 'a)  <b>20</b>      b)  |A ∩ B| = <b>10</b>,   |B \\ A| = <b>10</b>' } },
      ],
    },

    // 8 ------------------------------------------------------------------ 5. feladat
    {
      kicker: 'Szöveges feladat',
      title: '5. feladat: Nyelvtanulók',
      steps: [
        { say: 'Ötödik feladat. Egy 32 fős osztályban 20-an tanulnak angolul, 15-en németül, és 5-en egyik nyelvet sem tanulják. Hányan tanulják mindkét nyelvet?',
          show: { t: 'feladat', n: 5, szint: 2, html: '32 fős osztály:  <b>20</b> angol,  <b>15</b> német,  <b>5</b> egyiket sem.\nHányan tanulják <b>mindkét</b> nyelvet?' } },
        SZUNET(),
      ],
    },
    // 9 ------------------------------------------------------------------
    {
      kicker: 'Szöveges feladat',
      title: 'Megoldás: nyelvtanulók',
      steps: [
        { say: 'Itt van egy csapda: nem mindenki tanul nyelvet! Az 5 diák kívül marad, ők nincsenek az unióban. Tehát legalább egy nyelvet 32 mínusz 5, vagyis 27-en tanulnak.',
          show: { t: 'line', tone: 'amber', icon: '1', html: '|A ∪ N| = 32 − 5 = <b>27</b>' } },
        { say: 'Most a szita-formula: 27 egyenlő 20 plusz 15 mínusz a metszet. A 20 meg 15 az 35, így a metszet 35 mínusz 27, az 8.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '27 = 20 + 15 − |A ∩ N|   ⟹   |A ∩ N| = 35 − 27 = <b>8</b>' } },
        { say: 'Rajzoljuk le, és ellenőrizzük! A közepére kerül a 8. Csak angolul 20 mínusz 8, az 12-en, csak németül 15 mínusz 8, az 7-en tanulnak. És kívül marad az 5.',
          show: [{ t: 'venn', id: 'ny', h: 470, pool: false,
            u: { label: 'Osztály: 32 fő', x: 130, y: 10, w: 1420, h: 450 },
            sets: [{ name: 'A', label: 'A (angol)', cx: 650, cy: 235, rx: 330, ry: 175, tone: 'blue' },
              { name: 'N', label: 'N (német)', cx: 1030, cy: 235, rx: 330, ry: 175, tone: 'amber', lx: 1250, ly: 80 }],
            items: [{ v: '8', x: 840, y: 235, size: 84 }, { v: '12', x: 500, y: 235, size: 84 }, { v: '7', x: 1180, y: 235, size: 84 }, { v: '5', x: 230, y: 400, size: 70 }] },
            { t: 'do', id: 'ny', put: [0, 1, 2, 3], delay: 2.6 }] },
        { say: 'Összesen: 12 meg 8 meg 7 meg 5, az pont 32. Stimmel!',
          show: { t: 'valasz', html: '<b>8</b> diák     (12 + 8 + 7 + 5 = 32 ✓)' } },
      ],
    },

    // 10 ----------------------------------------------------------------- 6. feladat
    {
      kicker: 'Szöveges feladat',
      title: '6. feladat: A táborban',
      steps: [
        { say: 'Hatodik feladat, ez már nehezebb. Egy táborban 40 gyerek van. 22-en tudnak úszni, 25-en tudnak biciklizni. Legalább hányan tudnak mindkettőt? És legfeljebb hányan?',
          show: { t: 'feladat', n: 6, szint: 3, html: 'Táborban <b>40</b> gyerek:  <b>22</b> tud úszni 🏊,  <b>25</b> tud biciklizni 🚲.\nHányan tudnak mindkettőt  a)  <b>legalább</b>,   b)  <b>legfeljebb</b>?' } },
        SZUNET(),
      ],
    },
    // 11 -----------------------------------------------------------------
    {
      kicker: 'Szöveges feladat',
      title: 'Megoldás: a táborban',
      steps: [
        { say: 'Most nem tudjuk, hányan nem tudnak egyiket sem. Ezért két szélső esetet nézünk. Az a): a közös rész akkor a legkisebb, ha a két halmaz a lehető legjobban szétterül, és mindenki tud legalább az egyiket.',
          show: { t: 'line', tone: 'blue', icon: 'a', html: 'legkevesebb közös  ⟸  mindenki tud legalább egyet:  |Ú ∪ B| = 40' } },
        { say: 'Akkor a szita-formula szerint: 22 meg 25 az 47, de csak 40 gyerek van. A 7 gyereket kétszer számoltuk, ők tudnak mindkettőt.',
          show: { t: 'line', tone: 'blue', icon: '=', html: '22 + 25 − 40 = <b>7</b>' } },
        { say: 'A b): a közös rész akkor a legnagyobb, ha az egyik halmaz teljesen benne van a másikban. Ha minden úszó tud biciklizni is, akkor mind a 22 úszó a közös részben van. Ennél több nem lehet, hiszen csak 22-en úsznak.',
          show: { t: 'line', tone: 'purple', icon: 'b', html: 'legtöbb közös  ⟸  Ú ⊆ B:   |Ú ∩ B| = <b>22</b>' } },
        { say: 'Tehát legalább 7, és legfeljebb 22 gyerek tud mindkettőt.',
          show: { t: 'valasz', html: 'legalább <b>7</b>,   legfeljebb <b>22</b>' } },
        { say: 'Aki a b)-re 25-öt mondott: a közös rész nem lehet nagyobb a kisebbik halmaznál!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>25</s>     |Ú ∩ B| ≤ |Ú| = 22' } },
      ],
    },

    // 12 ----------------------------------------------------------------- 7. feladat
    {
      kicker: 'Szita-formula',
      title: '7. feladat: Számok 1-től 100-ig',
      steps: [
        { say: 'És az utolsó feladat. Az 1-től 100-ig terjedő egész számok között hány olyan van, amely osztható 3-mal vagy 5-tel? És hány olyan, amely sem 3-mal, sem 5-tel nem osztható?',
          show: { t: 'feladat', n: 7, szint: 3, html: 'Az <b>1, 2, …, 100</b> számok közül hány osztható\na)  <b>3-mal VAGY 5-tel</b>?      b)  <b>sem</b> 3-mal, <b>sem</b> 5-tel?' } },
        SZUNET(),
      ],
    },
    // 13 -----------------------------------------------------------------
    {
      kicker: 'Szita-formula',
      title: 'Megoldás: számok 1-től 100-ig',
      steps: [
        { say: 'Hány 3-mal osztható szám van 100-ig? 100 osztva 3-mal 33, maradék 1. Tehát 33: a 3, a 6, és így tovább a 99-ig.',
          show: { t: 'line', tone: 'blue', icon: '3', html: '3, 6, 9, …, 99   ⟹   100 : 3 = 33, m. 1   ⟹   <b>33</b> db' } },
        { say: 'Az 5-tel oszthatók: 5, 10, és így tovább a 100-ig. Ez 20 darab.',
          show: { t: 'line', tone: 'green', icon: '5', html: '5, 10, 15, …, 100   ⟹   <b>20</b> db' } },
        { say: 'De vigyázz! Vannak, amelyek 3-mal és 5-tel is oszthatók, ezek a 15 többszörösei: 15, 30, 45, 60, 75, 90. Ez 6 szám, őket kétszer számoltuk.',
          show: { t: 'line', tone: 'amber', icon: '15', html: '15, 30, 45, 60, 75, 90   ⟹   <b>6</b> db  (kétszer számoltuk!)' } },
        { say: 'A szita-formula: 33 plusz 20 mínusz 6, az 47.',
          show: { t: 'line', tone: 'indigo', icon: 'a', html: '33 + 20 − 6 = <b>47</b>' } },
        { say: 'A b)-hez már nem kell számolni: a 100 számból elvesszük ezt a 47-et. Marad 53.',
          show: { t: 'line', tone: 'cyan', icon: 'b', html: '100 − 47 = <b>53</b>     (a komplementer!)' } },
        { say: 'Tehát 47 szám osztható 3-mal vagy 5-tel, és 53 egyikkel sem.',
          show: { t: 'valasz', html: 'a)  <b>47</b>      b)  <b>53</b>' } },
      ],
    },

    // 14 ----------------------------------------------------------------- összefoglalás + házi kihívás
    {
      kicker: 'Összefoglalás',
      title: 'Mit gyakoroltunk?',
      steps: [
        { say: 'Ügyesek voltatok! Nézzük, mit gyakoroltunk.' },
        { say: 'A halmazműveleteket Venn-diagramról a legkönnyebb leolvasni. A különbségnél a sorrend számít!',
          show: { t: 'line', tone: 'amber', icon: '1', html: '<b>Rajzolj Venn-diagramot!</b>   A \\ B ≠ B \\ A' } },
        { say: 'Az unió elemszámát a szita-formulával számoljuk: a közös részt egyszer levonjuk.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>Szita:</b> |A ∪ B| = |A| + |B| − |A ∩ B|' } },
        { say: 'Szöveges feladatnál figyelj azokra, akik egyik halmazba sem tartoznak!',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>„Egyik sem”:</b> ők az unión <b>kívül</b> vannak!' } },
        { say: 'És végül a beígért kihívás! Egy vetélkedőn 50 diák vett részt. Matematikából 30-an, fizikából 25-en kaptak dicséretet, és 5 diák egyikből sem. Hányan kaptak csak fizikából dicséretet? Oldd meg, és ellenőrizd a DiákZóna kvízében! Sziasztok!',
          show: { t: 'feladat', cim: '🏆 Házi kihívás', szint: 3, tone: 'purple', html: '50 diák:  <b>30</b> matek-dicséret,  <b>25</b> fizika-dicséret,  <b>5</b> egyik sem.\nHányan kaptak dicséretet <b>csak fizikából</b>?' } },
      ],
    },
  ],
};
