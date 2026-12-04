// 8. osztály · I. Számok és betűk · 3. Műveletek halmazokkal
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/muveletek-halmazokkal
//
// Minden dia "steps" listája: say = amit a tanár mond, show = ami közben megjelenik / íródik / mozdul.
// Venn-ábra: { t:'venn', id, h, u, sets, items, pool }   mozgatás: { t:'do', id, outline, put, hl, ring, tags, shade }
// ÚJ (a motorba még be kell építeni): shade: 'A∩B' | 'A∪B' | 'A\\B' | 'B\\A' | "A'"  -> a ceruza besatírozza azt a tartományt
//   (egy új shade a korábbit lecseréli)
// A dia hangfájlja: NN.* (NN = a dia sorszáma, pl. 02.mp3); az 1. dia a kamerás bevezető (01.mp4).

// A végig használt példa: U = {1, …, 8}, A = {1, 2, 3, 4}, B = {3, 4, 5, 6}
// dy: függőleges eltolás (a "beugró" változatnál felül kell hely az elemek sorának)
const U8 = (dy) => ({ label: 'U', x: 10, y: 10 + dy, w: 1660, h: 420 });
const AB = (dy) => [
  { name: 'A', cx: 650, cy: 220 + dy, rx: 340, ry: 165, tone: 'blue' },
  { name: 'B', cx: 1030, cy: 220 + dy, rx: 340, ry: 165, tone: 'green', lx: 1250, ly: 70 + dy },
];
const AB_ITEMS = (dy) => [
  { v: '1', x: 470, y: 170 + dy }, { v: '2', x: 550, y: 290 + dy }, { v: '3', x: 840, y: 160 + dy }, { v: '4', x: 840, y: 290 + dy },
  { v: '5', x: 1130, y: 170 + dy }, { v: '6', x: 1210, y: 290 + dy }, { v: '7', x: 170, y: 340 + dy }, { v: '8', x: 1540, y: 160 + dy },
];
// a műveletes diákon: az ábra kész állapotban jelenik meg (a ceruza megrajzolja, a számok előugranak)
const OP_VENN = (id) => [
  { t: 'venn', id, h: 440, u: U8(0), sets: AB(0), items: AB_ITEMS(0), pool: false },
  { t: 'do', id, put: [0, 1, 2, 3, 4, 5, 6, 7], delay: 3.2 },
];

module.exports = {
  id: '8_03_muveletek_halmazokkal',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Műveletek halmazokkal',
  theme: 'blue',
  // 01. dia – személyes bevezető: a tanár kamerába beszél (01.mp4 a lecke mappájában), a feliratok a kép jobb oldalán jelennek meg.
  // Elemek: nev · cim · iras (a ceruza felírja) · jel · emoji · emojik · cimke · temak (témalista) · csillogas;  at: mikor jelenjen meg a lépésen belül (0–1)
  bevezeto: [
    { say: 'Sziasztok! István vagyok, matematikatanár. Üdvözöllek titeket újra a nyolcadikos matekban!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy fejtörővel! Egy 28 fős osztályban mindenki szereti a focit vagy a kosarat, legalább az egyiket. 18-an a focit, 16-an a kosarat. De 18 meg 16 az 34! Hogy lehet ez? Hányan szeretik mindkettőt?',
      show: [{ t: 'emojik', e: ['⚽', '🏀'], size: 120, at: 0.12 }, { t: 'iras', text: '18 + 16 = 34 > 28', at: 0.6 }, { t: 'jel', text: '?', at: 0.82 }] },
    { say: 'Gondolkozz rajta! A videó végére biztosan tudni fogod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: két halmaz metszete és uniója, a különbségük, a komplementer halmaz, és végül a szita-formula, amivel az ilyen fejtörők gyerekjátékká válnak.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Metszet (∩)', szo: 'metszete' },
        { html: 'Unió (∪)', szo: 'uniója' },
        { html: 'Különbség (\\)', szo: 'különbségük' },
        { html: 'Komplementer (A\')', szo: 'komplementer' },
        { html: 'Szita-formula', szo: 'szita' }] } },
    { say: 'Készítsetek elő egy füzetet meg egy tollat, és kezdjük is!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------
    // Személyes bevezető: itt kamerába beszélsz (01.mp4), a szöveg fent a "bevezeto" listában van.
    // A leckevideóba nem kerül be dia; a kicker és a cím az intro címkártyájához kell.
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 3. lecke', title: 'Műveletek halmazokkal', steps: [] },
    // 2 ------------------------------------------------------------------
    {
      kicker: 'Bevezetés',
      title: 'Halmazokkal is lehet számolni',
      steps: [
        { say: 'Ahogy a számokkal műveleteket végzünk, például összeadunk vagy kivonunk, úgy a halmazokból is készíthetünk új halmazokat. Ehhez végig ugyanazt a példát használjuk. Az alaphalmaz legyen az 1-től 8-ig terjedő egész számok halmaza. Belerajzolok két halmazt: A legyen 1, 2, 3, 4, B pedig 3, 4, 5, 6.',
          show: { t: 'venn', id: 'v0', h: 560, poolY: 40, u: U8(100), sets: AB(100), items: AB_ITEMS(100) } },
        { say: 'Az A halmaz elemei: 1, 2, 3, 4. A 3 és a 4 B-ben is benne van, ezért ezek a két görbe közös részébe kerülnek.',
          show: { t: 'do', id: 'v0', put: [0, 1, 2, 3] } },
        { say: 'B-ből még az 5 és a 6 hiányzik. Ezek csak B-ben vannak.',
          show: { t: 'do', id: 'v0', put: [4, 5] } },
        { say: 'A 7 és a 8 egyik halmazba sem tartozik. Ezek kívül maradnak, de az alaphalmazon belül.',
          show: { t: 'do', id: 'v0', put: [6, 7] } },
        { say: 'Ezen az ábrán nézzük meg mind a négy halmazműveletet!',
          show: { t: 'do', id: 'v0', tags: [{ text: 'A = {1, 2, 3, 4}', x: 500, y: 50 }, { text: 'B = {3, 4, 5, 6}', x: 1180, y: 50 }] } },
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: '1. Metszet',
      title: 'A metszet: a közös rész',
      steps: [
        { say: 'Az első művelet a metszet. Két halmaz metszete azokból az elemekből áll, amelyek mindkét halmaznak elemei, vagyis A-ban is és B-ben is benne vannak. A jele egy fejjel lefelé fordított U betű.',
          show: { t: 'callout', tone: 'indigo', title: 'Metszet: A ∩ B', html: 'Azok az elemek, amelyek <b>A-nak és B-nek is</b> elemei.' } },
        { say: 'Nézzük az ábrán! Melyik számok vannak benne mindkét görbében?',
          show: OP_VENN('m1') },
        { say: 'A két görbe közös részében a 3 és a 4 van. Ezt a részt besatírozom.',
          show: { t: 'do', id: 'm1', shade: 'A∩B', tone: 'indigo' } },
        { say: 'Tehát A metszet B egyenlő 3, 4.',
          show: { t: 'do', id: 'm1', tag: { text: 'A ∩ B = {3, 4}', x: 1430, y: 395, tone: 'indigo' } } },
      ],
    },
    // 4 ------------------------------------------------------------------
    {
      kicker: '1. Metszet',
      title: 'Metszet és az „és”',
      steps: [
        { say: 'Emlékeztek a logikai feladatokra? A metszet pontosan az „és” kapcsolat: egy szám akkor eleme a metszetnek, ha eleme A-nak, és eleme B-nek is.',
          show: { t: 'line', tone: 'indigo', icon: '∧', html: 'x ∈ A ∩ B  ⟺  x ∈ A <b>és</b> x ∈ B' } },
        { say: 'És mi van, ha két halmaznak nincs közös eleme? Például a páros és a páratlan számoknak? Ilyenkor a metszetük az üres halmaz.',
          show: { t: 'line', tone: 'red', icon: '∅', html: 'páros számok ∩ páratlan számok = ∅' } },
        { say: 'Az ilyen halmazokat diszjunkt halmazoknak nevezzük. Ez új szó, jegyezzétek meg!',
          show: { t: 'callout', tone: 'purple', title: 'Diszjunkt halmazok', html: 'Nincs közös elemük:  <b>A ∩ B = ∅</b>' } },
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: '2. Unió',
      title: 'Az unió: az egyesítés',
      steps: [
        { say: 'A második művelet az unió, más néven egyesítés. Az unióba minden olyan elem bekerül, amelyik legalább az egyik halmaznak eleme. A jele egy U betű.',
          show: { t: 'callout', tone: 'purple', title: 'Unió: A ∪ B', html: 'Azok az elemek, amelyek <b>legalább az egyik</b> halmaznak elemei.' } },
        { say: 'Nézzük megint az ábrát!',
          show: OP_VENN('u1') },
        { say: 'Az unió a két görbe teljes belseje. Besatírozom az egészet.',
          show: { t: 'do', id: 'u1', shade: 'A∪B', tone: 'purple' } },
        { say: 'Tehát A unió B egyenlő 1, 2, 3, 4, 5, 6. Figyelem: a 3-at és a 4-et csak egyszer írjuk le, hiszen egy halmazban minden elem csak egyszer szerepel!',
          show: { t: 'do', id: 'u1', tag: { text: 'A ∪ B = {1, 2, 3, 4, 5, 6}', x: 1400, y: 395, tone: 'purple' } } },
        { say: 'Az unió a „vagy” kapcsolat, méghozzá a megengedő vagy: a közös elemek is beletartoznak.',
          show: { t: 'line', tone: 'purple', icon: '∨', html: 'x ∈ A ∪ B  ⟺  x ∈ A <b>vagy</b> x ∈ B' } },
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: '3. Különbség',
      title: 'A különbség',
      steps: [
        { say: 'A harmadik művelet a különbség. A mínusz B-be azok az elemek kerülnek, amelyek benne vannak A-ban, de nincsenek benne B-ben. A jele egy balra dőlő ferde vonal, és úgy olvassuk: A mínusz B.',
          show: { t: 'callout', tone: 'red', title: 'Különbség: A \\ B', html: 'Azok az elemek, amelyek <b>A-nak elemei, de B-nek nem</b>.' } },
        { say: 'Az A halmazból tehát elveszünk mindent, ami B-ben is benne van.',
          show: OP_VENN('k1') },
        { say: 'Marad A-nak az a része, amelyik nem fedi B-t. Ide az 1 és a 2 tartozik.',
          show: [{ t: 'do', id: 'k1', shade: 'A\\B', tone: 'red' }] },
        { say: 'Tehát A mínusz B egyenlő 1, 2.',
          show: { t: 'do', id: 'k1', tag: { text: 'A \\ B = {1, 2}', x: 330, y: 395, tone: 'red' } } },
        { say: 'És fordítva? B mínusz A azokból áll, amelyek B-ben vannak, de A-ban nem: az 5 és a 6.',
          show: { t: 'do', id: 'k1', shade: 'B\\A', tone: 'green', tag: { text: 'B \\ A = {5, 6}', x: 1430, y: 395, tone: 'green' } } },
      ],
    },
    // 7 ------------------------------------------------------------------
    {
      kicker: '3. Különbség',
      title: 'Vigyázat: itt a sorrend számít!',
      steps: [
        { say: 'A metszetnél és az uniónál mindegy a sorrend: A metszet B ugyanaz, mint B metszet A, és az unióval is így van.',
          show: { t: 'line', tone: 'blue', icon: '⇄', html: 'A ∩ B = B ∩ A   ·   A ∪ B = B ∪ A', badge: 'Itt mindegy' } },
        { say: 'A különbségnél viszont nem! Azt írni, hogy A mínusz B egyenlő B mínusz A, hibás. Kihúzom!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>A \\ B = B \\ A</s>', badge: 'Hibás' } },
        { say: 'Az előbb láttuk: A mínusz B az 1, 2, B mínusz A pedig az 5, 6. Ez két teljesen különböző halmaz.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'A \\ B = {1, 2}, de B \\ A = {5, 6}', badge: 'Különböző!' } },
        { say: 'Pont úgy, mint a számok kivonásánál: 5 mínusz 3 sem ugyanaz, mint 3 mínusz 5.',
          show: { t: 'line', tone: 'amber', icon: '💡', html: 'Mint a számoknál:  5 − 3 ≠ 3 − 5' } },
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: '4. Komplementer',
      title: 'A komplementer halmaz',
      steps: [
        { say: 'A negyedik művelet a komplementer, magyarul kiegészítő halmaz. Az A halmaz komplementere az alaphalmaz azon elemeiből áll, amelyek nem tartoznak A-hoz. A jele A vessző, vagy A felülvonással.',
          show: { t: 'callout', tone: 'cyan', title: 'Komplementer: A\' (vagy Ā)', html: 'Az alaphalmaz azon elemei, amelyek <b>nem tartoznak A-hoz</b>:  A\' = U \\ A' } },
        { say: 'Nézzük megint az ábrát! Most csak az A halmaz számít.',
          show: OP_VENN('c1') },
        { say: 'Az A-n kívüli részt satírozom be, egészen az alaphalmaz széléig. Ide tartozik az 5, a 6, a 7 és a 8.',
          show: { t: 'do', id: 'c1', shade: 'A\'', tone: 'cyan' } },
        { say: 'Tehát A komplementere 5, 6, 7, 8. Figyeljétek meg: az 5 és a 6 benne van ugyan B-ben, de ez most nem számít. Csak az számít, hogy A-n kívül vannak.',
          show: { t: 'do', id: 'c1', tag: { text: 'A\' = {5, 6, 7, 8}', x: 1430, y: 395, tone: 'cyan' } } },
      ],
    },
    // 9 ------------------------------------------------------------------
    {
      kicker: '4. Komplementer',
      title: 'Hasznos összefüggések',
      steps: [
        { say: 'Nézzünk néhány hasznos összefüggést! Ezeket nem kell bemagolni: ha értitek, maguktól adódnak.',
          show: { t: 'thead', cells: ['Összefüggés', 'Mit jelent?'] } },
        { say: 'A unió A komplementere az alaphalmaz: a halmaz és a kiegészítője együtt mindent lefed.',
          show: { t: 'trow', cells: ['A ∪ A\' = U', 'együtt kiadják az alaphalmazt'] } },
        { say: 'A metszet A komplementere az üres halmaz: egy elem vagy A-ban van, vagy azon kívül, egyszerre a kettő nem megy.',
          show: { t: 'trow', cells: ['A ∩ A\' = ∅', 'nincs közös elemük'] } },
        { say: 'A komplementer komplementere maga A. Olyan ez, mint a kettős tagadás a logikában!',
          show: { t: 'trow', cells: ['(A\')\' = A', 'visszakapjuk A-t'] } },
        { say: 'Végül: az üres halmazzal vett metszet üres, az üres halmazzal vett unió pedig maga A. Az üres halmaz nem ad hozzá semmit.',
          show: [{ t: 'trow', cells: ['A ∩ ∅ = ∅', 'nincs közös elem'] }, { t: 'trow', cells: ['A ∪ ∅ = A', 'az ∅ nem ad hozzá semmit'] }] },
      ],
    },
    // 10 -----------------------------------------------------------------
    {
      kicker: '5. Szita-formula',
      title: 'A videó eleji fejtörő',
      steps: [
        { say: 'És most jöjjön a videó eleji fejtörő! Egy 28 fős osztályban mindenki szereti a focit vagy a kosárlabdát, legalább az egyiket. 18-an a focit, 16-an a kosarat. Hányan szeretik mindkettőt?',
          show: { t: 'callout', tone: 'blue', title: '⚽ 🏀 A fejtörő', html: '28 fős osztály, mindenki szereti legalább az egyiket. 18-an a focit, 16-an a kosarat. Hányan szeretik <b>mindkettőt</b>?' } },
        { say: 'Ha összeadjuk, 18 meg 16 az 34. De az osztályba csak 28-an járnak! Honnan jön a 6 fölösleges?',
          show: { t: 'line', tone: 'amber', icon: '?', html: '18 + 16 = 34,  de csak 28-an vannak!' } },
        { say: 'Aki mindkét sportot szereti, azt kétszer számoltuk meg: egyszer a focisoknál, egyszer a kosarasoknál. Ezért jött ki 6-tal több. Vagyis pontosan 6 diák szereti mindkettőt!',
          show: { t: 'line', tone: 'green', icon: '✓', html: '34 − 28 = <b>6</b> diákot számoltunk kétszer', badge: '6-an mindkettőt' } },
      ],
    },
    // 11 -----------------------------------------------------------------
    {
      kicker: '5. Szita-formula',
      title: 'Rajzoljuk le!',
      steps: [
        { say: 'Rajzoljuk le Venn-diagrammal! Az alaphalmaz az osztály, 28 fő. Az egyik halmaz a focit szeretők, a másik a kosarat szeretők.',
          show: { t: 'venn', id: 'sp', h: 520, pool: false,
            u: { label: 'Osztály: 28 fő', x: 10, y: 10, w: 1660, h: 500 },
            sets: [{ name: 'F', label: 'F ⚽', cx: 650, cy: 250, rx: 340, ry: 185, tone: 'green' },
              { name: 'K', label: 'K 🏀', cx: 1030, cy: 250, rx: 340, ry: 185, tone: 'amber', lx: 1250, ly: 90 }],
            items: [{ v: '6', x: 840, y: 250, size: 84 }, { v: '12', x: 500, y: 250, size: 84 }, { v: '10', x: 1180, y: 250, size: 84 }] } },
        { say: 'A közös részbe kerül az a 6 diák, aki mindkettőt szereti.',
          show: { t: 'do', id: 'sp', put: [0], ring: [0], tone: 'green' } },
        { say: 'Csak focit 18 mínusz 6, vagyis 12-en szeretnek.',
          show: { t: 'do', id: 'sp', put: [1] } },
        { say: 'Csak kosarat pedig 16 mínusz 6, vagyis 10-en.',
          show: { t: 'do', id: 'sp', put: [2] } },
        { say: 'Ellenőrizzük: 12 meg 6 meg 10 az 28. Pont kijön az egész osztály!',
          show: { t: 'do', id: 'sp', tag: { text: '12 + 6 + 10 = 28 ✓', x: 840, y: 470, tone: 'green' } } },
      ],
    },
    // 12 -----------------------------------------------------------------
    {
      kicker: '5. Szita-formula',
      title: 'A szita-formula',
      steps: [
        { say: 'Amit most csináltunk, egy képletben is felírhatjuk. Ez a szita-formula: az unió elemszáma egyenlő A elemszáma plusz B elemszáma, mínusz a metszet elemszáma.',
          show: { t: 'callout', tone: 'green', title: 'Szita-formula két halmazra', html: '|A ∪ B| = |A| + |B| − |A ∩ B|' } },
        { say: 'Miért kell levonni a metszetet? Mert a közös elemeket az összeadásnál kétszer számoltuk.',
          show: { t: 'line', tone: 'amber', icon: '💡', html: 'A közös részt kétszer számoltuk, ezért egyszer levonjuk.' } },
        { say: 'A fejtörőnkben: 28 egyenlő 18 plusz 16 mínusz a metszet. Ebből a metszet 6.',
          show: { t: 'result', html: '28 = 18 + 16 − |F ∩ K|   ⟹   |F ∩ K| = <b>6</b>' } },
        { say: 'És még egy hasznos képlet: a csak A-ban lévő elemek száma A elemszáma mínusz a metszet elemszáma. Így jött ki a 12 és a 10 is.',
          show: { t: 'line', tone: 'blue', icon: '➖', html: '|A \\ B| = |A| − |A ∩ B|     (18 − 6 = 12,  16 − 6 = 10)' } },
      ],
    },
    // 13 -----------------------------------------------------------------
    {
      kicker: '5. Szita-formula',
      title: 'Felvételi feladat: nyelvtanulók',
      steps: [
        { say: 'Most nézzünk egy igazi felvételi feladatot! Egy 30 fős osztályban mindenki tanul legalább egy idegen nyelvet. 20-an tanulnak angolul, 15-en németül. Hányan tanulják mindkét nyelvet, és hányan tanulnak csak angolul? Állítsd meg a videót, és próbáld meg előbb egyedül!',
          show: { t: 'callout', tone: 'blue', title: '🎯 Feladat', html: '30 fős osztály, mindenki tanul legalább egy nyelvet. 20-an angolul, 15-en németül. Hányan tanulják <b>mindkettőt</b>? Hányan <b>csak angolt</b>?' } },
        { say: 'Na, megvan? Legyen A az angolosok, N a németesek halmaza. A elemszáma 20, N elemszáma 15. Mivel mindenki tanul nyelvet, az unió elemszáma 30.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '|A| = 20,   |N| = 15,   |A ∪ N| = 30' } },
        { say: 'A szita-formulából a metszet: 20 plusz 15 mínusz 30, vagyis 5.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '|A ∩ N| = 20 + 15 − 30 = <b>5</b>' } },
        { say: 'Csak angolul pedig 20 mínusz 5, azaz 15-en tanulnak.',
          show: { t: 'line', tone: 'indigo', icon: '3', html: '|A \\ N| = 20 − 5 = <b>15</b>' } },
        { say: 'A válasz tehát: 5 diák tanulja mindkét nyelvet, és 15-en csak angolt.',
          show: { t: 'result', html: '5 diák mindkettőt, <b>15</b> csak angolt' } },
      ],
    },
    // 14 -----------------------------------------------------------------
    {
      kicker: 'Gyakorlás',
      title: 'Próbáld ki!',
      steps: [
        { say: 'Végül egy gyors kérdés nektek! A egyenlő 1, 3, 5, 7, 9, B pedig 5, 7, 11. Hány eleme van A mínusz B-nek? Állítsd meg a videót, és gondold végig!',
          show: { t: 'callout', tone: 'amber', title: '⏸️ Kérdés', html: 'A = {1, 3, 5, 7, 9},  B = {5, 7, 11}.  Hány eleme van az <b>A \\ B</b> halmaznak?' } },
        { say: 'Na, megvan? Először keressük meg a közös elemeket: ez az 5 és a 7.',
          show: { t: 'line', tone: 'blue', icon: '1', html: 'Közös elemek:  A ∩ B = {5, 7}' } },
        { say: 'Ezeket kihúzzuk A-ból.',
          show: { t: 'line', tone: 'blue', icon: '2', html: 'A-ból kihúzzuk őket:  {1, 3, <s>5</s>, <s>7</s>, 9}' } },
        { say: 'Marad az 1, a 3 és a 9. Tehát A mínusz B-nek 3 eleme van. A 11-gyel nem kell foglalkozni, mert az nincs benne A-ban!',
          show: { t: 'result', html: 'A \\ B = {1, 3, 9}   ⟹   |A \\ B| = <b>3</b>' } },
      ],
    },
    // 15 -----------------------------------------------------------------
    {
      kicker: 'Összefoglalás',
      title: 'Mit tanultunk ma?',
      steps: [
        { say: 'Foglaljuk össze, mit tanultunk!' },
        { say: 'A metszet a közös elemek halmaza. Ez az „és” kapcsolat.',
          show: { t: 'line', tone: 'indigo', icon: '∩', html: '<b>Metszet:</b> A ∩ B – a közös elemek (ÉS)' } },
        { say: 'Az unió azokból áll, amelyek legalább az egyik halmazban benne vannak. Ez a „vagy” kapcsolat.',
          show: { t: 'line', tone: 'purple', icon: '∪', html: '<b>Unió:</b> A ∪ B – legalább az egyikben (VAGY)' } },
        { say: 'A mínusz B: ami A-ban benne van, de B-ben nincs. Itt a sorrend számít!',
          show: { t: 'line', tone: 'red', icon: '\\', html: '<b>Különbség:</b> A \\ B – A-ban igen, B-ben nem; a sorrend számít!' } },
        { say: 'A komplementere: ami az alaphalmazban benne van, de A-ban nincs.',
          show: { t: 'line', tone: 'cyan', icon: '′', html: '<b>Komplementer:</b> A\' – ami U-ban van, de A-ban nincs' } },
        { say: 'A szita-formula pedig: az unió elemszáma A elemszáma plusz B elemszáma, mínusz a metszet elemszáma.',
          show: { t: 'line', tone: 'green', icon: '#', html: '<b>Szita-formula:</b> |A ∪ B| = |A| + |B| − |A ∩ B|' } },
        { say: 'Most pedig próbáljátok ki magatokat a gyakorló feladatokban! Sziasztok!',
          show: { t: 'result', html: 'Jöhetnek a gyakorló feladatok! 💪' } },
      ],
    },
  ],
};
