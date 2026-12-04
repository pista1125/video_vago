// 8. osztály · I. Számok és betűk · 2. Mit tudunk a halmazokról?
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/mit-tudunk-a-halmazokrol
//
// Minden dia "steps" listája: say = amit a tanár mond, show = ami közben megjelenik / íródik / mozdul.
// Venn-ábra: { t:'venn', id, h, u, sets, items, pool }   mozgatás: { t:'do', id, outline, put, hl, ring, tags }
// A dia hangfájlja: hang/NN.* (NN = a dia sorszáma, pl. 01.m4a)

// Venn-diagram: alaphalmaz = 10-nél kisebb természetes számok, A = 10-nél kisebb prímek
const PRIM_SETS = [{ name: 'A', cx: 560, cy: 330, rx: 320, ry: 170, tone: 'blue' }];
const PRIM_ITEMS = [
  { v: '0', x: 125, y: 250 }, { v: '1', x: 125, y: 430 }, { v: '2', x: 420, y: 290 }, { v: '3', x: 580, y: 240 },
  { v: '4', x: 1010, y: 220 }, { v: '5', x: 720, y: 320 }, { v: '6', x: 1180, y: 320 }, { v: '7', x: 540, y: 410 },
  { v: '8', x: 1340, y: 210 }, { v: '9', x: 1520, y: 300 },
];
const PRIM_U = { label: 'U', x: 10, y: 110, w: 1660, h: 460 };

module.exports = {
  id: '8_02_mit_tudunk_a_halmazokrol',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Mit tudunk a halmazokról?',
  theme: 'blue',
  // 01. dia – személyes bevezető: a tanár kamerába beszél (01.mp4 a lecke mappájában), a feliratok a kép jobb oldalán jelennek meg.
  // Elemek: nev · cim · iras (a ceruza felírja) · jel · emoji · emojik · cimke · temak (témalista) · csillogas;  at: mikor jelenjen meg a lépésen belül (0–1)
  bevezeto: [
    { say: 'Sziasztok! István vagyok, matematikatanár. Üdvözöllek titeket a nyolcadikos matek videósorozat következő részében!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy kérdéssel! A pizzázóban háromféle feltétből választhatsz: gomba, kukorica és sonka. Bármennyit kérhetsz belőlük, akár egyet sem. Hányféle pizzát rendelhetsz?',
      show: [{ t: 'emojik', e: ['🍄', '🌽', '🥓'], size: 120, at: 0.15 }, { t: 'emoji', e: '🍕', size: 120, at: 0.55 },
        { t: 'iras', text: 'Hányféle pizza rendelhető?', at: 0.68 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Gondolkozz rajta! A videó végére biztosan tudni fogod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: mi az a halmaz, hogyan rajzolunk Venn-diagramot, mi az üres halmaz és melyek a nevezetes számhalmazok, mi az a részhalmaz, és végül kiszámoljuk, hány részhalmaza van egy halmaznak.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Mi az a halmaz?', szo: 'mi az a halmaz' },
        { html: 'Venn-diagram, jelölések', szo: 'venn' },
        { html: 'Üres halmaz, számhalmazok', szo: 'üres halmaz' },
        { html: 'Részhalmazok', szo: 'mi az a részhalmaz' },
        { html: 'Hány részhalmaza van?', szo: 'kiszámoljuk' }] } },
    { say: 'Készítsetek elő egy füzetet meg egy tollat, és kezdjük is!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------
    // Személyes bevezető: itt kamerába beszélsz (01.mp4), a szöveg fent a "bevezeto" listában van.
    // A leckevideóba nem kerül be dia; a kicker és a cím az intro címkártyájához kell.
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 2. lecke', title: 'Mit tudunk a halmazokról?', steps: [] },
    // 2 ------------------------------------------------------------------
    {
      kicker: '1. A halmaz',
      title: 'Mi az a halmaz?',
      steps: [
        { say: 'Kezdjük a definícióval! A halmaz bizonyos dolgok összessége. Ezeket a dolgokat a halmaz elemeinek hívjuk. A lényeg: minden dologról egyértelműen el kell tudnunk dönteni, hogy beletartozik-e a halmazba, vagy sem.',
          show: { t: 'callout', tone: 'blue', title: 'Halmaz', html: 'Dolgok (<b>elemek</b>) összessége, amelyről minden dologra <b>egyértelműen eldönthető</b>, hogy beletartozik-e vagy sem.' } },
        { say: 'Például a 10-nél kisebb prímszámok halmazt alkotnak. Bármelyik számról meg tudjuk mondani, hogy ide tartozik-e.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'A 10-nél kisebb prímszámok', badge: 'Halmaz' } },
        { say: 'Az osztályunk tanulói is halmazt alkotnak: mindenkiről tudjuk, hogy ebbe az osztályba jár-e.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'Az osztályunk tanulói', badge: 'Halmaz' } },
        { say: 'De mi a helyzet az osztály magas tanulóival? Ki számít magasnak? Ezt nem lehet egyértelműen eldönteni, ezért ez nem halmaz. Emlékeztek? Az állításoknál is pontosan ez volt a lényeg.',
          show: { t: 'line', tone: 'red', icon: '✗', html: 'Az osztály <b>magas</b> tanulói', badge: 'Nem halmaz' } },
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: '1. A halmaz',
      title: 'Hogyan adhatunk meg egy halmazt?',
      steps: [
        { say: 'A halmazokat nagybetűvel jelöljük. Megadni háromféleképpen tudjuk őket. Az első: felsorolással. Az elemeket kapcsos zárójelbe írjuk, vesszővel elválasztva: A egyenlő 2, 3, 5, 7.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '<b>Felsorolással:</b>  A = {2, 3, 5, 7}' } },
        { say: 'A második: megadjuk az elemek közös tulajdonságát. Ugyanez a halmaz így is leírható: A a 10-nél kisebb prímszámok halmaza.',
          show: { t: 'line', tone: 'blue', icon: '2', html: '<b>Közös tulajdonsággal:</b>  A = a 10-nél kisebb prímszámok' } },
        { say: 'A harmadik pedig a rajz, vagyis a Venn-diagram. Ezt mindjárt meg is nézzük!',
          show: { t: 'line', tone: 'blue', icon: '3', html: '<b>Venn-diagrammal:</b>  zárt görbével lerajzolva' } },
      ],
    },
    // 4 ------------------------------------------------------------------
    {
      kicker: '2. Venn-diagram',
      title: 'Rajzoljuk le!',
      steps: [
        { say: 'Először egy téglalapot rajzolok. Ez az alaphalmaz, a jele U: ebben van minden elem, ami a feladatban szóba jöhet. Most legyen ez a 10-nél kisebb természetes számok halmaza. Belé rajzolok egy zárt görbét: ez lesz az A halmaz, a 10-nél kisebb prímszámok.',
          show: { t: 'venn', id: 'v1', h: 580, u: PRIM_U, sets: PRIM_SETS, items: PRIM_ITEMS, poolY: 40 } },
        { say: 'A prímszámok a görbén belülre kerülnek: a 2, a 3, az 5 és a 7.',
          show: { t: 'do', id: 'v1', put: [2, 3, 5, 7] } },
        { say: 'A többi szám nem prím. Ezek a görbén kívülre kerülnek, de az alaphalmazon belül maradnak.',
          show: { t: 'do', id: 'v1', put: [0, 1, 4, 6, 8, 9] } },
        { say: 'Kész is a Venn-diagram! Ha leolvassuk, megkapjuk a felsorolást: A egyenlő 2, 3, 5, 7.',
          show: { t: 'do', id: 'v1', hl: ['A'], tag: { text: 'A = {2, 3, 5, 7}', x: 1330, y: 450, tone: 'blue' } } },
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: '2. Venn-diagram',
      title: 'Eleme, nem eleme, elemszám',
      steps: [
        { say: 'Nézzük meg újra az előbbi Venn-diagramot, és tanuljunk meg hozzá három fontos jelölést. Ezeket a dolgozatokban és a felvételin is használni fogjuk.',
          show: [{ t: 'venn', id: 'v2', h: 580, u: PRIM_U, sets: PRIM_SETS, items: PRIM_ITEMS, pool: false },
            { t: 'do', id: 'v2', put: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], delay: 3.4 }] },
        { say: 'Az 5 benne van az A halmazban. Azt mondjuk: az 5 eleme az A halmaznak. A jele egy kerekített E betűre hasonlít: 5 eleme A.',
          show: { t: 'do', id: 'v2', ring: [5], tone: 'green', tag: { item: 5, text: '5 ∈ A' } } },
        { say: 'A 6 viszont kívül van. A 6 nem eleme az A halmaznak. Ezt ugyanezzel a jellel írjuk, csak áthúzzuk: 6 nem eleme A.',
          show: { t: 'do', id: 'v2', ring: [6], tone: 'red', tag: { item: 6, text: '6 ∉ A' } } },
        { say: 'Végül számoljuk meg, hány eleme van A-nak: négy. Ez az A halmaz elemszáma, és két függőleges vonal közé írjuk: A elemszáma egyenlő 4.',
          show: { t: 'do', id: 'v2', hl: ['A'], tag: { text: '|A| = 4', x: 1330, y: 450, tone: 'blue' } } },
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: '2. Jelölések',
      title: 'Mikor egyenlő két halmaz?',
      steps: [
        { say: 'Két halmaz akkor egyenlő, ha pontosan ugyanazok az elemeik. És itt jön két fontos szabály!',
          show: { t: 'callout', tone: 'indigo', title: 'Egyenlő halmazok: A = B', html: 'Ha <b>pontosan ugyanazok</b> az elemeik.' } },
        { say: 'Az első: a sorrend nem számít. Az 1, 2, 3 ugyanaz a halmaz, mint a 3, 1, 2.',
          show: { t: 'line', tone: 'green', icon: '1', html: '{1, 2, 3} = {3, 1, 2}', badge: 'A sorrend nem számít' } },
        { say: 'A második: az ismétlődés sem számít. Ha egy elemet többször leírunk, az akkor is csak egyszer számít, a fölösleges példányokat nyugodtan kihúzhatjuk.',
          show: { t: 'line', tone: 'green', icon: '2', html: '{1, 2, <s>2</s>, 3, <s>3</s>, <s>3</s>} = {1, 2, 3}', badge: 'Az ismétlés nem számít' } },
      ],
    },
    // 7 ------------------------------------------------------------------
    {
      kicker: '2. Jelölések',
      title: 'A MATEMATIKA szó betűi',
      steps: [
        { say: 'Nézzünk erre egy szép példát! Legyen D a MATEMATIKA szó betűinek a halmaza. A szó tíz betűből áll. Rajzoljuk meg a D halmazt!',
          show: { t: 'venn', id: 'mt', h: 560, poolY: 40,
            sets: [{ name: 'D', cx: 840, cy: 360, rx: 520, ry: 170, tone: 'purple' }],
            items: [{ v: 'M', x: 520, y: 330 }, { v: 'A', x: 680, y: 410 }, { v: 'T', x: 800, y: 300 }, { v: 'E', x: 950, y: 410 },
              { v: 'M' }, { v: 'A' }, { v: 'T' }, { v: 'I', x: 1080, y: 310 }, { v: 'K', x: 1190, y: 400 }, { v: 'A' }] } },
        { say: 'Sorban tesszük bele a betűket: M, A, T, E.',
          show: { t: 'do', id: 'mt', put: [0, 1, 2, 3] } },
        { say: 'A következő M már benne van a halmazban, és ugyanígy az A és a T is. Ezeket nem tesszük be még egyszer!',
          show: { t: 'do', id: 'mt', ring: [4, 5, 6], tone: 'red' } },
        { say: 'Az I és a K még új betűk, ezek bekerülnek. Az utolsó A viszont megint csak ismétlés.',
          show: { t: 'do', id: 'mt', put: [7, 8], ring: [9], tone: 'red' } },
        { say: 'Tehát D egyenlő M, A, T, E, I, K. A tíz betűből csak hat különböző van, így D elemszáma 6.',
          show: { t: 'do', id: 'mt', hl: ['D'], tone: 'purple', tags: [{ text: 'D = {M, A, T, E, I, K}', x: 840, y: 98 }, { text: '|D| = 6', x: 840, y: 455 }] } },
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: '3. Speciális halmazok',
      title: 'Véges, végtelen, üres',
      steps: [
        { say: 'Az elemszám alapján háromféle halmazzal találkozhatunk. A 10-nél kisebb prímszámok halmazának 4 eleme van: ez egy véges halmaz.',
          show: { t: 'line', tone: 'blue', icon: '4', html: 'A = {2, 3, 5, 7}', badge: 'véges, |A| = 4' } },
        { say: 'A 3-mal osztható természetes számok: 0, 3, 6, 9, 12, és így tovább. Ezek sosem fogynak el, ez egy végtelen halmaz.',
          show: { t: 'line', tone: 'purple', icon: '∞', html: 'B = {0, 3, 6, 9, 12, …}', badge: 'végtelen' } },
        { say: 'És a negatív természetes számok? Ilyen nincs, hiszen a természetes számok 0-tól kezdődnek. Ennek a halmaznak egyetlen eleme sincs: ez az üres halmaz.',
          show: { t: 'line', tone: 'red', icon: '∅', html: 'C = a negatív természetes számok', badge: 'üres, |C| = 0' } },
      ],
    },
    // 9 ------------------------------------------------------------------
    {
      kicker: '3. Speciális halmazok',
      title: 'Az üres halmaz',
      steps: [
        { say: 'Az üres halmaz az a halmaz, amelynek egyetlen eleme sincs. A jele egy áthúzott nulla, vagy egy üres kapcsos zárójel. Az elemszáma természetesen 0.',
          show: { t: 'callout', tone: 'red', title: 'Üres halmaz: ∅ vagy { }', html: 'Olyan halmaz, amelynek <b>egyetlen eleme sincs</b>.  |∅| = 0' } },
        { say: 'Itt van egy gyakori hiba! Sokan így írják: kapcsos zárójelben az üres halmaz jele. Ez nem jó, kihúzom!',
          show: { t: 'line', tone: 'red', icon: '✗', html: 'Az üres halmaz: <s>{∅}</s>', badge: 'Hibás' } },
        { say: 'Ez ugyanis egy olyan halmaz, amelynek van egy eleme: maga az üres halmaz. Helyesen tehát vagy csak az áthúzott nulla, vagy csak az üres kapcsos zárójel.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'Az üres halmaz: <b>∅</b> vagy <b>{ }</b>', badge: 'Helyes' } },
        { say: 'Képzeljétek el így: az üres halmaz egy üres doboz. A kapcsos zárójeles változat pedig egy doboz, amiben ott van egy üres doboz. Az már nem üres!',
          show: { t: 'line', tone: 'amber', icon: '📦', html: '∅ = üres doboz  ·  {∅} = doboz, benne egy üres dobozzal' } },
      ],
    },
    // 10 -----------------------------------------------------------------
    {
      kicker: '3. Speciális halmazok',
      title: 'Nevezetes számhalmazok',
      steps: [
        { say: 'Most nézzük a nevezetes számhalmazokat! A természetes számok halmazát dupla szárú N betűvel jelöljük. Ide tartozik a 0, az 5, a 12, és így tovább.',
          show: [{ t: 'venn', id: 'sz', h: 600, pool: false,
            sets: [{ name: 'N', label: 'ℕ', cx: 640, cy: 350, rx: 260, ry: 130, tone: 'green' },
              { name: 'Z', label: 'ℤ', cx: 760, cy: 330, rx: 520, ry: 200, tone: 'blue', later: true },
              { name: 'Q', label: 'ℚ', cx: 840, cy: 300, rx: 780, ry: 270, tone: 'purple', later: true }],
            items: [{ v: '0', x: 560, y: 330 }, { v: '5', x: 720, y: 330 }, { v: '12', x: 640, y: 420 },
              { v: '−3', x: 1040, y: 300 }, { v: '−10', x: 1120, y: 420 },
              { v: '1/2', x: 1420, y: 250 }, { v: '−0,75', x: 1440, y: 400 }, { v: '2/3', x: 160, y: 300 }] },
            { t: 'do', id: 'sz', put: [0, 1, 2], delay: 2.2 }] },
        { say: 'Ha hozzávesszük a negatív egész számokat is, megkapjuk az egész számok halmazát, ennek a jele Z. Ide tartozik például a mínusz 3 és a mínusz 10. Minden természetes szám egész szám is, ezért az N a Z belsejében van.',
          show: { t: 'do', id: 'sz', outline: ['Z'], put: [3, 4] } },
        { say: 'Végül a racionális számok, a jelük Q. Ezek felírhatók két egész szám hányadosaként, például egyketted, mínusz nulla egész hetvenöt vagy kétharmad. És persze minden egész szám is racionális.',
          show: { t: 'do', id: 'sz', outline: ['Q'], put: [5, 6, 7] } },
        { say: 'A három halmaz tehát egymásba ágyazódik: N része Z-nek, Z pedig része Q-nak.',
          show: { t: 'do', id: 'sz', tag: { text: 'ℕ ⊂ ℤ ⊂ ℚ', x: 1400, y: 525, tone: 'purple' } } },
      ],
    },
    // 11 -----------------------------------------------------------------
    {
      kicker: '4. Részhalmazok',
      title: 'Mi az a részhalmaz?',
      steps: [
        { say: 'Dobjunk egy dobókockával! A lehetséges eredmények halmaza legyen A: 1, 2, 3, 4, 5, 6.',
          show: [{ t: 'venn', id: 'rh', h: 580, pool: false,
            sets: [{ name: 'A', cx: 760, cy: 300, rx: 560, ry: 240, tone: 'blue' },
              { name: 'B', cx: 930, cy: 320, rx: 250, ry: 150, tone: 'green', later: true }],
            items: [{ v: '1', x: 420, y: 220 }, { v: '2', x: 820, y: 250 }, { v: '3', x: 380, y: 400 },
              { v: '4', x: 1000, y: 330 }, { v: '5', x: 590, y: 300 }, { v: '6', x: 880, y: 400 }] },
            { t: 'do', id: 'rh', put: [0, 1, 2, 3, 4, 5], delay: 2.0 }] },
        { say: 'Most karikázzuk be a páros dobásokat! Ez lesz a B halmaz: 2, 4, 6.',
          show: { t: 'do', id: 'rh', outline: ['B'], hl: ['B'] } },
        { say: 'Figyeljük meg: B minden eleme egyben A-nak is eleme. Ilyenkor azt mondjuk, hogy B részhalmaza A-nak. A jele olyan, mint egy kisebb-egyenlő jel, csak elfordítva: B részhalmaza A.',
          show: { t: 'do', id: 'rh', tag: { text: 'B ⊆ A', x: 1420, y: 470, tone: 'green' } } },
      ],
    },
    // 12 -----------------------------------------------------------------
    {
      kicker: '4. Részhalmazok',
      title: 'A részhalmaz szabályai',
      steps: [
        { say: 'Írjuk fel pontosan! B részhalmaza A-nak, ha B minden eleme eleme A-nak is.',
          show: { t: 'callout', tone: 'green', title: 'Részhalmaz: B ⊆ A', html: 'Ha B <b>minden eleme</b> eleme A-nak is.' } },
        { say: 'Ebből két meglepő dolog következik. Az első: minden halmaz részhalmaza önmagának, hiszen A minden eleme A-ban van.',
          show: { t: 'line', tone: 'blue', icon: '1', html: 'Minden halmaz részhalmaza önmagának:  <b>A ⊆ A</b>' } },
        { say: 'A második: az üres halmaz minden halmaznak részhalmaza. Neki nincs olyan eleme, ami kilógna.',
          show: { t: 'line', tone: 'blue', icon: '2', html: 'Az üres halmaz mindennek részhalmaza:  <b>∅ ⊆ A</b>' } },
        { say: 'Ha B részhalmaza A-nak, de nem egyenlő vele, vagyis A-ban van olyan elem, ami B-ben nincs, akkor B valódi részhalmaza A-nak. Ilyen volt a páros dobások halmaza: 2, 4, 6 valódi részhalmaza az 1-től 6-ig terjedő számoknak.',
          show: { t: 'callout', tone: 'purple', title: 'Valódi részhalmaz: B ⊂ A', html: 'B ⊆ A, de B ≠ A.  Például: {2, 4, 6} ⊂ {1, 2, 3, 4, 5, 6}' } },
      ],
    },
    // 13 -----------------------------------------------------------------
    {
      kicker: '4. Részhalmazok',
      title: 'Elem vagy részhalmaz?',
      steps: [
        { say: 'Itt nagyon sokan hibáznak, ezért figyeljetek!',
          show: { t: 'note', html: 'Gyakori hiba!' } },
        { say: 'A 3 eleme az 1, 2, 3 halmaznak. Ez így helyes, mert a 3 egy szám, egy elem.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '3 ∈ {1, 2, 3}', badge: 'a 3 egy elem' } },
        { say: 'De azt írni, hogy a 3 részhalmaza ennek a halmaznak, hibás. Részhalmaz csak halmaz lehet! Kihúzom.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>3 ⊆ {1, 2, 3}</s>', badge: 'Hibás' } },
        { say: 'Ha viszont kapcsos zárójelbe tesszük a 3-at, az már egy egyelemű halmaz, és az valóban részhalmaz.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '{3} ⊆ {1, 2, 3}', badge: 'a {3} egy halmaz' } },
        { say: 'Jegyezzük meg: elemre az eleme jelet, halmazra a részhalmaz jelet használjuk.',
          show: { t: 'line', tone: 'amber', icon: '💡', html: 'Elemre: <b>∈</b>   ·   halmazra: <b>⊆</b>' } },
      ],
    },
    // 14 -----------------------------------------------------------------
    {
      kicker: '5. A részhalmazok száma',
      title: 'Hány részhalmaza van?',
      steps: [
        { say: 'Most keressük meg az 1, 2, 3 halmaz összes részhalmazát! Kezdjük a legkisebbel: nulla elemű részhalmaz az üres halmaz. Ebből egy van.',
          show: { t: 'line', tone: 'red', icon: '0', html: '<b>0 elemű:</b>  ∅', badge: '1 db' } },
        { say: 'Egyelemű részhalmazból három van: az 1, a 2 és a 3.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '<b>1 elemű:</b>  {1},  {2},  {3}', badge: '3 db' } },
        { say: 'Kételeműből is három: 1, 2; 1, 3; és 2, 3.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '<b>2 elemű:</b>  {1, 2},  {1, 3},  {2, 3}', badge: '3 db' } },
        { say: 'Háromelemű részhalmaz pedig egy van: maga a halmaz.',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>3 elemű:</b>  {1, 2, 3}', badge: '1 db' } },
        { say: 'Adjuk össze: 1 plusz 3 plusz 3 plusz 1, az 8. A háromelemű halmaznak tehát 8 részhalmaza van.',
          show: { t: 'result', html: '1 + 3 + 3 + 1 = <b>8</b> részhalmaz' } },
      ],
    },
    // 15 -----------------------------------------------------------------
    {
      kicker: '5. A részhalmazok száma',
      title: 'Miért éppen 2ⁿ?',
      steps: [
        { say: 'Van erre egy ügyes gondolatmenet. Amikor egy részhalmazt összeállítunk, minden elemről egyetlen kérdést teszünk fel: benne van, vagy nincs benne?',
          show: { t: 'chips', items: [{ tone: 'green', html: '✓ benne van' }, { tone: 'red', html: '✗ nincs benne' }] } },
        { say: 'Az 1-ről két döntésünk lehet, a 2-ről is kettő, és a 3-ról is kettő. Ez összesen 2-szer 2-szer 2, vagyis 2 a harmadikon, ami 8. Pont annyi, amennyit az előbb megszámoltunk!',
          show: { t: 'result', html: '2 · 2 · 2 = 2³ = <b>8</b>' } },
        { say: 'Általánosan: egy n elemű halmaznak 2 az n-ediken darab részhalmaza van. Ebben benne van az üres halmaz és maga a halmaz is.',
          show: { t: 'callout', tone: 'green', title: 'Képlet', html: '<b>n</b> elemű halmaznak <b>2ⁿ</b> részhalmaza van (az ∅ és önmaga is).' } },
        { say: 'Például egy négyelemű halmaznak 16, egy ötelemű halmaznak pedig már 32 részhalmaza van.',
          show: { t: 'line', tone: 'blue', icon: '🔢', html: '4 elem ⟹ 2⁴ = <b>16</b>   ·   5 elem ⟹ 2⁵ = <b>32</b>' } },
        { say: 'És most már a videó eleji pizzás kérdésre is tudjuk a választ! Három feltét van, és mindegyikről eldöntjük: kérjük, vagy nem kérjük. Ez 2 a harmadikon, vagyis 8-féle pizza. És ebben benne van a feltét nélküli, sima pizza is: ez az üres halmaz!',
          show: { t: 'line', tone: 'green', icon: '🍕', html: '3 feltét ⟹ 2³ = <b>8</b>-féle pizza  (a sima pizza is: ∅)' } },
      ],
    },
    // 16 -----------------------------------------------------------------
    {
      kicker: 'Összefoglalás',
      title: 'Mit tanultunk ma?',
      steps: [
        { say: 'Foglaljuk össze, mit tanultunk!' },
        { say: 'A halmaz elemek összessége, amelyről minden dologra eldönthető, hogy beletartozik-e. Megadhatjuk felsorolással, közös tulajdonsággal vagy Venn-diagrammal.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '<b>Halmaz:</b> felsorolás, tulajdonság, Venn-diagram' } },
        { say: 'Az eleme jel azt mutatja, hogy valami benne van a halmazban, az elemszám pedig a különböző elemek száma. A sorrend és az ismétlődés nem számít.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '<b>∈, ∉, |A|</b> · a sorrend és az ismétlés nem számít' } },
        { say: 'Az üres halmaznak nincs eleme. A jele áthúzott nulla, vagy üres kapcsos zárójel.',
          show: { t: 'line', tone: 'red', icon: '3', html: '<b>Üres halmaz:</b> ∅ vagy { }, de <b>nem</b> {∅}' } },
        { say: 'B részhalmaza A-nak, ha B minden eleme A-ban is benne van.',
          show: { t: 'line', tone: 'green', icon: '4', html: '<b>Részhalmaz:</b> B ⊆ A, ha B minden eleme A-ban is van' } },
        { say: 'Egy n elemű halmaznak pedig 2 az n-ediken részhalmaza van.',
          show: { t: 'line', tone: 'purple', icon: '5', html: '<b>n elem ⟹ 2ⁿ részhalmaz</b>' } },
        { say: 'Most pedig próbáljátok ki magatokat a gyakorló feladatokban! Sziasztok!',
          show: { t: 'result', html: 'Jöhetnek a gyakorló feladatok! 💪' } },
      ],
    },
  ],
};
