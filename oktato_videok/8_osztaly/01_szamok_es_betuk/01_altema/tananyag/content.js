// 8. osztály · I. Számok és betűk · 1. Logikai feladatok
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/logika-feladatok
//
// Minden dia "steps" listája: say = amit a tanár mond, show = ami közben megjelenik / íródik / mozdul.
// Ábrák: { t:'skatulya', id, boxes, items }  és  { t:'huzas', id, balls };  mozgatás: { t:'do', id, drop|draw, hl, tag }
// A dia hangfájlja: hang/NN.* (NN = a dia sorszáma, pl. 01.m4a)

// egyetlen zokni (a 🧦 emoji egy párt mutat): fekete / fehér rajz
const zokni = require('../../../../engine/zokni');
const SOCK = (f) => ({ e: zokni(f) });

module.exports = {
  id: '8_01_logikai_feladatok',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Logikai feladatok',
  theme: 'blue',
  // 01. dia – személyes bevezető: a tanár kamerába beszél (01.mp4 a lecke mappájában), a feliratok a kép jobb oldalán jelennek meg.
  // Elemek: nev (névkártya, a tanar.json-ból) · cim · iras (a ceruza felírja) · jel (nagy írásjel) · emoji · emojik · cimke · csillogas
  // at: a lépésen belül mikor jelenjen meg (0 = a lépés elején, 1 = a végén)
  bevezeto: [
    { say: 'Sziasztok! István vagyok, matematikatanár. Üdvözöllek titeket a nyolcadikos matek videósorozatban!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy kérdéssel! Reggel sietsz, még sötét van, és a fiókban összevissza fekete meg fehér zoknik vannak. Hány zoknit kell kihúznod, hogy biztosan legyen egy párod?',
      show: [{ t: 'emojik', e: [SOCK('black'), SOCK('white'), SOCK('black'), SOCK('white')], size: 120, at: 0.2 },
        { t: 'iras', text: 'Hány zoknit kell kihúzni?', at: 0.62 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Gondolkozz rajta! A videó végére biztosan tudni fogod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: mi az a matematikai állítás, hogyan tagadunk helyesen, mit jelent az „és”, meg a „vagy”, mi az a skatulya-elv, és végül ellátogatunk a lovagok és lókötők szigetére.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Mi az a matematikai állítás?', szo: 'állítás' },
        { html: 'Állítások tagadása', szo: 'tagadunk' },
        { html: 'Az ÉS és a VAGY', szo: '„és”' },
        { html: 'A skatulya-elv', szo: 'skatulya' },
        { html: 'Lovagok és lókötők', szo: 'lovagok' }] } },
    { say: 'Készítsetek elő egy füzetet meg egy tollat, és kezdjük is!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------
    // Személyes bevezető: itt kamerába beszélsz (01.mp4), a szöveg fent a "bevezeto" listában van.
    // A leckevideóba nem kerül be dia; a kicker és a cím az intro címkártyájához kell.
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 1. lecke', title: 'Logikai feladatok', steps: [] },
    // 2 ------------------------------------------------------------------
    {
      kicker: '1. Állítások',
      title: 'Mi az a matematikai állítás?',
      steps: [
        { say: 'Kezdjük az alapokkal! Felírom a definíciót: állításnak nevezünk minden olyan kijelentő mondatot, amelyről egyértelműen eldönthető, hogy igaz vagy hamis.',
          show: { t: 'callout', tone: 'blue', title: 'Állítás (kijelentés)', html: 'Olyan kijelentő mondat, amelyről <b>egyértelműen eldönthető</b>, hogy <b>igaz</b> vagy <b>hamis</b>.' } },
        { say: 'Az igazat egy nagy I betűvel jelöljük, a hamisat pedig egy nagy H betűvel.',
          show: { t: 'chips', items: [{ tone: 'green', html: '<b>I</b> = igaz' }, { tone: 'red', html: '<b>H</b> = hamis' }] } },
        { say: 'Ezt a kettőt, az igazat és a hamisat együtt az állítás logikai értékének hívjuk.',
          show: { t: 'line', tone: 'blue', icon: '★', html: 'Az igaz és a hamis az állítás <b>logikai értéke</b>.' } },
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: '1. Állítások',
      title: 'Állítás vagy nem?',
      steps: [
        { say: 'Nézzünk példákat, és mindegyikről döntsük el, mi a helyzet! Az első: a 17 prímszám. Ez állítás, méghozzá igaz, hiszen a 17-nek csak két osztója van, az 1 és önmaga.',
          show: { t: 'line', tone: 'green', icon: 'I', html: '„A 17 prímszám.”', badge: 'Igaz (I)' } },
        { say: 'A háromszög belső szögeinek összege 360 fok. Ez is állítás, csak éppen hamis, mert a helyes érték 180 fok.',
          show: { t: 'line', tone: 'red', icon: 'H', html: '„A háromszög belső szögeinek összege 360°.”', badge: 'Hamis (H)' } },
        { say: 'Minden páros szám osztható 4-gyel. Ez is hamis: a 6 például páros, mégsem osztható 4-gyel.',
          show: { t: 'line', tone: 'red', icon: 'H', html: '„Minden páros szám osztható 4-gyel.”', badge: 'Hamis (H)' } },
        { say: 'És most jön a csavar! Hány óra van? Ez kérdés. Erre nem mondhatjuk, hogy igaz vagy hamis, tehát nem állítás.',
          show: { t: 'line', tone: 'amber', icon: '?', html: '„Hány óra van?”', badge: 'Kérdés' } },
        { say: 'Nyisd ki a tankönyvet! Ez felszólítás, ennek sincs logikai értéke.',
          show: { t: 'line', tone: 'amber', icon: '!', html: '„Nyisd ki a tankönyvet!”', badge: 'Felszólítás' } },
        { say: 'Végül: a matematika a legszebb tudomány. Ezzel én teljesen egyetértek, de ez vélemény, nem eldönthető tény, ezért ez sem matematikai állítás.',
          show: { t: 'line', tone: 'amber', icon: '💭', html: '„A matematika a legszebb tudomány.”', badge: 'Vélemény' } },
      ],
    },
    // 4 ------------------------------------------------------------------
    {
      kicker: '2. Tagadás',
      title: 'Állítások tagadása',
      steps: [
        { say: 'Jöjjön a tagadás! Egy A állítás tagadása pontosan akkor igaz, amikor A hamis, és pontosan akkor hamis, amikor A igaz. Jelölése: nem A.',
          show: { t: 'callout', tone: 'amber', title: 'Tagadás (negáció): ¬A', html: 'Pontosan akkor <b>igaz</b>, ha <i>A</i> hamis, és pontosan akkor <b>hamis</b>, ha <i>A</i> igaz.' } },
        { say: 'Itt van az első csapda. Péter magas. Mi ennek a tagadása? Sokan rávágják, hogy Péter alacsony. De ezt rögtön ki is húzom, mert nem jó!',
          show: { t: 'line', tone: 'red', icon: '✗', html: '„Péter magas.” ⟶ <s>„Péter alacsony.”</s>', badge: 'Hibás' } },
        { say: 'A helyes tagadás: Péter nem magas. Hiszen Péter lehet átlagos magasságú is, és akkor se nem magas, se nem alacsony.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '„Péter magas.” ⟶ „Péter <b>nem</b> magas.”', badge: 'Helyes' } },
        { say: 'A második csapda a számoknál van. Az x szám pozitív. A tagadása nem az, hogy x negatív, ezt is kihúzom,',
          show: { t: 'line', tone: 'red', icon: '✗', html: '„<i>x</i> pozitív.” ⟶ <s>„<i>x</i> negatív.”</s>', badge: 'Hibás' } },
        { say: 'hanem az, hogy x nem pozitív, vagyis x negatív vagy nulla. A nulla ugyanis se nem pozitív, se nem negatív!',
          show: { t: 'line', tone: 'green', icon: '✓', html: '„<i>x</i> pozitív.” ⟶ „<i>x</i> <b>nem</b> pozitív”, azaz <b><i>x</i> ≤ 0</b>', badge: 'Helyes' } },
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: '2. Tagadás',
      title: 'A „minden” és a „van olyan” tagadása',
      steps: [
        { say: 'A tagadásnál a legfontosabb szabály a „minden” és a „van olyan” szavakhoz kapcsolódik. Figyeljetek, mert ezt nagyon sokan elrontják!',
          show: { t: 'note', html: 'A legtöbb hiba itt születik!' } },
        { say: 'Minden madár tud repülni. Ennek a tagadása nem az, hogy egyik madár sem tud repülni. Ezt kihúzom.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '„<b>Minden</b> madár tud repülni.” ⟶ <s>„Egyik madár sem tud repülni.”</s>' } },
        { say: 'A helyes tagadás: van olyan madár, amelyik nem tud repülni. Gondoljatok csak a pingvinre vagy a struccra!',
          show: { t: 'line', tone: 'green', icon: '✓', html: '⟶ „<b>Van olyan</b> madár, amelyik <b>nem</b> tud repülni.” 🐧' } },
        { say: 'Fordítva is működik. Van olyan diák, aki kitűnő. A tagadása nem az, hogy van olyan diák, aki nem kitűnő,',
          show: { t: 'line', tone: 'red', icon: '✗', html: '„<b>Van olyan</b> diák, aki kitűnő.” ⟶ <s>„Van olyan diák, aki nem kitűnő.”</s>' } },
        { say: 'hanem az, hogy egyetlen diák sem kitűnő.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '⟶ „<b>Egyetlen</b> diák <b>sem</b> kitűnő.”' } },
        { say: 'Írjuk fel a szabályt! A „minden” tagadása: „van olyan, amelyik nem”. A „van olyan” tagadása pedig: „egyik sem”.',
          show: { t: 'callout', tone: 'purple', title: 'Szabály', html: '<b>minden</b> ⟶ <b>van olyan, amelyik nem</b><br><b>van olyan</b> ⟶ <b>egyik sem</b>' } },
      ],
    },
    // 6 ------------------------------------------------------------------
    {
      kicker: '3. ÉS és VAGY',
      title: 'Összetett állítások',
      steps: [
        { say: 'Az állításokat össze is kapcsolhatjuk. Az első kötőszó az „és”. Az „A és B” csak akkor igaz, ha mindkét állítás igaz.',
          show: { t: 'callout', tone: 'indigo', title: 'ÉS (A ∧ B)', html: 'Csak akkor igaz, ha <b>mindkét</b> állítás igaz.' } },
        { say: 'Például: a 12 osztható 3-mal és 4-gyel is. Mindkét rész igaz, tehát az egész állítás igaz.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '„A 12 osztható 3-mal <b>ÉS</b> 4-gyel is.”', badge: 'I ∧ I = I' } },
        { say: 'A második kötőszó a „vagy”. Figyelem: a matematikában a „vagy” megengedő! Az „A vagy B” akkor igaz, ha legalább az egyik igaz, akár mindkettő is.',
          show: { t: 'callout', tone: 'cyan', title: 'VAGY (A ∨ B)', html: 'Akkor igaz, ha <b>legalább az egyik</b> állítás igaz (akár mindkettő).' } },
        { say: 'Például: a 7 páros vagy prímszám. A 7 nem páros, de prím, így az állítás igaz.',
          show: { t: 'line', tone: 'green', icon: '✓', html: '„A 7 páros <b>VAGY</b> prímszám.”', badge: 'H ∨ I = I' } },
      ],
    },
    // 7 ------------------------------------------------------------------
    {
      kicker: '3. ÉS és VAGY',
      title: 'Az igazságtáblázat',
      steps: [
        { say: 'Mindezt egy táblázatban is összefoglalhatjuk, ezt hívjuk igazságtáblázatnak. Töltsük ki soronként!',
          show: { t: 'thead', cells: ['A', 'B', 'A ÉS B', 'A VAGY B'] } },
        { say: 'Ha mindkét állítás igaz, akkor az „és” is, meg a „vagy” is igaz.',
          show: { t: 'trow', cells: ['I', 'I', 'I', 'I'] } },
        { say: 'Ha csak az egyik igaz, akkor az „és” már hamis, de a „vagy” még mindig igaz. Ez mindkét sorrendben így van.',
          show: [{ t: 'trow', cells: ['I', 'H', 'H', 'I'] }, { t: 'trow', cells: ['H', 'I', 'H', 'I'] }] },
        { say: 'És ha mindkettő hamis, akkor mindkét összetett állítás hamis.',
          show: { t: 'trow', cells: ['H', 'H', 'H', 'H'] } },
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: '4. Skatulya-elv',
      title: 'A skatulya-elv',
      steps: [
        { say: 'Most jöjjön a skatulya-elv. Kezdjük egy egyszerű kísérlettel! Van három dobozunk, más néven skatulyánk, és négy almánk.',
          show: { t: 'skatulya', id: 'sk', h: 400, boxes: ['1.', '2.', '3.'], items: ['🍎', '🍎', '🍎', '🍎'] } },
        { say: 'Tegyük bele az almákat úgy, hogy lehetőleg egyik dobozba se kerüljön kettő. Az első alma ide kerül, a második ide, a harmadik pedig ide.',
          show: { t: 'do', id: 'sk', drop: [0, 1, 2] } },
        { say: 'És a negyedik? Már minden dobozban van egy alma, így akárhová tesszük, valamelyik dobozban biztosan kettő lesz!',
          show: { t: 'do', id: 'sk', drop: [1], hl: [1], tone: 'red', tag: { box: 1, text: '2 alma!' } } },
        { say: 'Ez a skatulya-elv, más néven Dirichlet-elv: ha n plusz egy tárgyat teszünk n darab skatulyába, akkor biztosan lesz olyan skatulya, amelyikbe legalább két tárgy kerül.',
          show: { t: 'callout', tone: 'green', title: 'Skatulya-elv (Dirichlet-elv)', html: '<b>n + 1</b> tárgy, <b>n</b> skatulya ⟹ valamelyikben <b>legalább 2</b> tárgy van.' } },
      ],
    },
    // 9 ------------------------------------------------------------------
    {
      kicker: '4. Skatulya-elv',
      title: '13 diák, 12 hónap',
      steps: [
        { say: 'Nézzünk egy valódi példát! Egy osztályba 13 diák jár. Állítom, hogy biztosan van közöttük kettő, aki ugyanabban a hónapban született.',
          show: { t: 'skatulya', id: 'ho', h: 400, boxes: ['jan', 'feb', 'márc', 'ápr', 'máj', 'jún', 'júl', 'aug', 'szept', 'okt', 'nov', 'dec'], items: ['🧒', '👧', '🧑', '👦', '🧒', '👧', '🧑', '👦', '🧒', '👧', '🧑', '👦', '🧒'] } },
        { say: 'A skatulyák most a hónapok, ebből tizenkettő van. Ha a lehető legjobban szétosztjuk a diákokat, akkor is csak tizenkét diáknak jut saját hónap.',
          show: { t: 'do', id: 'ho', drop: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] } },
        { say: 'A tizenharmadik diák születésnapja már csak olyan hónapba eshet, ahol már van valaki. Tehát biztosan lesz két diák, aki ugyanabban a hónapban született.',
          show: { t: 'do', id: 'ho', drop: [4], hl: [4], tone: 'red', tag: { box: 4, text: 'ketten!' } } },
        { say: 'Röviden: tizenhárom diák, tizenkét hónap, és mivel tizenhárom több, mint tizenkettő, valamelyik hónapra legalább két születésnap esik.',
          show: { t: 'line', tone: 'green', icon: '🎂', html: '13 diák, 12 hónap ⟹ legalább 2 diák <b>ugyanabban a hónapban</b> született.', badge: '13 > 12' } },
      ],
    },
    // 10 -----------------------------------------------------------------
    {
      kicker: '4. Skatulya-elv',
      title: 'Hét dobás egy kockával',
      steps: [
        { say: 'Egy másik példa: egy dobókockával hétszer dobunk. Állítom, hogy lesz olyan szám, amit legalább kétszer dobtunk. Most a skatulyák a kocka lehetséges számai: egytől hatig.',
          show: { t: 'skatulya', id: 'ko', h: 400, boxes: ['1', '2', '3', '4', '5', '6'], items: ['🎲', '🎲', '🎲', '🎲', '🎲', '🎲', '🎲'] } },
        { say: 'Minden dobást abba a skatulyába teszünk, amilyen számot dobtunk. A legjobb esetben az első hat dobás mind különböző.',
          show: { t: 'do', id: 'ko', drop: [0, 1, 2, 3, 4, 5] } },
        { say: 'A hetedik dobás viszont már biztosan egy olyan szám, ami korábban is kijött.',
          show: { t: 'do', id: 'ko', drop: [3], hl: [3], tone: 'red', tag: { box: 3, text: 'kétszer!' } } },
        { say: 'Hét dobás, hat lehetséges szám: valamelyik számot biztosan legalább kétszer dobjuk.',
          show: { t: 'line', tone: 'green', icon: '🎲', html: '7 dobás, 6 lehetséges szám ⟹ valamelyiket <b>legalább kétszer</b> dobjuk.', badge: '7 > 6' } },
      ],
    },
    // 11 -----------------------------------------------------------------
    {
      kicker: '4. Skatulya-elv',
      title: 'Zoknik a sötétben',
      steps: [
        { say: 'És most visszatérünk a videó eleji kérdésre! Emlékeztek? Reggel sietsz, még sötét van, és a fiókban összevissza fekete meg fehér zoknik vannak. Hány zoknit kell kihúznod, hogy biztosan legyen egy párod? A skatulya-elvvel most már meg tudjuk oldani!',
          show: [{ t: 'callout', tone: 'blue', title: '🌙 A reggeli kérdés', html: 'Fekete és fehér zoknik, sötétben. Hányat kell kihúzni, hogy <b>biztosan</b> legyen egy pár?' },
            { t: 'skatulya', id: 'zo', h: 380, boxes: ['fekete', 'fehér'], items: [SOCK('black'), SOCK('white'), SOCK('black')] }] },
        { say: 'Két szín van, a fekete és a fehér, ez lesz a két skatulya. Legyünk pechesek: az első zokni fekete, a második fehér. Még nincs párunk.',
          show: { t: 'do', id: 'zo', drop: [0, 1] } },
        { say: 'De a harmadik zokni akármilyen színű, valamelyikhez biztosan párt alkot!',
          show: { t: 'do', id: 'zo', drop: [0], hl: [0], tone: 'green', tag: { box: 0, text: 'pár!' } } },
        { say: 'Tehát két szín, két skatulya, plusz egy: három zokni elég. Akármilyen sötét van, három zoknival biztosan lesz párod!',
          show: { t: 'result', html: '2 szín + 1 = <b>3 zokni</b>' } },
        { say: 'És figyeljétek meg: az nem is számít, hány zokni van a fiókban. Csak az számít, hány színük van!',
          show: { t: 'note', html: 'Nem a zoknik száma számít, hanem a <b>színeké</b>!' } },
      ],
    },
    // 12 -----------------------------------------------------------------
    {
      kicker: '4. Skatulya-elv',
      title: 'A legrosszabb eset módszere',
      steps: [
        { say: 'A felvételin gyakran előkerül egy ilyen feladat. Egy dobozban 10 piros, 8 kék és 6 zöld golyó van. Hányat kell vaktában kihúzni, hogy biztosan legyen köztük zöld?',
          show: { t: 'callout', tone: 'blue', title: 'Feladat', html: 'Egy dobozban <b class="c-red">10 piros</b>, <b class="c-blue">8 kék</b> és <b class="c-green">6 zöld</b> golyó van. Hányat kell vaktában kihúzni, hogy <b>biztosan</b> legyen köztük zöld?' } },
        { say: 'A trükk az, hogy a legrosszabb esetre gondolunk. Képzeljük el, hogy nagyon pechesek vagyunk, és amíg csak lehet, nem zöld golyót húzunk.',
          show: { t: 'line', tone: 'amber', icon: '💡', html: 'Gondoljunk a <b>legrosszabb esetre</b>: amíg lehet, nem zöldet húzunk!' } },
      ],
    },
    // 13 -----------------------------------------------------------------
    {
      kicker: '4. Skatulya-elv',
      title: 'Húzzuk ki a golyókat!',
      steps: [
        { say: 'Itt a doboz, benne a 10 piros, a 8 kék és a 6 zöld golyó. Kezdjük a húzást!',
          show: { t: 'huzas', id: 'gh', h: 480, balls: { '🔴': 10, '🔵': 8, '🟢': 6 } } },
        { say: 'A legrosszabb esetben először kihúzzuk mind a tíz piros golyót.',
          show: { t: 'do', id: 'gh', draw: [['🔴', 10]] } },
        { say: 'Aztán mind a nyolc kéket. Ez már tizennyolc golyó, és még egyetlen zöld sincs köztük!',
          show: { t: 'do', id: 'gh', draw: [['🔵', 8]] } },
        { say: 'De most már csak zöld maradt a dobozban, így a tizenkilencedik golyó biztosan zöld!',
          show: { t: 'do', id: 'gh', draw: [['🟢', 1]], hl: true, tone: 'green', tag: 'biztosan zöld!' } },
        { say: 'Tehát a válasz: 19 golyót kell kihúzni.',
          show: { t: 'result', html: '10 + 8 + 1 = <b>19</b> golyó' } },
      ],
    },
    // 14 -----------------------------------------------------------------
    {
      kicker: '5. Fejtörők',
      title: 'Lovagok és lókötők szigete',
      steps: [
        { say: 'Végül egy klasszikus fejtörő. Egy szigeten kétféle ember él: a lovagok mindig igazat mondanak, a lókötők pedig mindig hazudnak.',
          show: { t: 'chips', items: [{ tone: 'green', html: '🛡️ <b>Lovag</b>: mindig igazat mond' }, { tone: 'red', html: '🎭 <b>Lókötő</b>: mindig hazudik' }] } },
        { say: 'Találkozunk két szigetlakóval, A-val és B-vel. A azt mondja: „Mindketten lókötők vagyunk!” Ki kicsoda?',
          show: { t: 'callout', tone: 'purple', title: 'A mondja:', html: '„Mindketten lókötők vagyunk!”  Ki kicsoda?' } },
        { say: 'Próbáljuk ki, mi lenne, ha A lovag lenne. Akkor igazat mondana, vagyis mindketten lókötők lennének. De akkor A is lókötő lenne, nem lovag. Ez ellentmondás!',
          show: { t: 'line', tone: 'purple', icon: '1', html: 'Ha A lovag ⟹ igazat mond ⟹ A is lókötő. <b>Ellentmondás!</b>' } },
        { say: 'Tehát A biztosan lókötő, és amit mondott, az hazugság.',
          show: { t: 'line', tone: 'purple', icon: '2', html: 'Tehát A <b>lókötő</b>, az állítása hamis.' } },
        { say: 'Ha hazugság, hogy mindketten lókötők, akkor legalább egyikük nem lókötő. A az, tehát B csak lovag lehet.',
          show: { t: 'line', tone: 'purple', icon: '3', html: 'Nem igaz, hogy mindketten lókötők ⟹ <b>B lovag</b>.' } },
        { say: 'A megoldás tehát: A lókötő, B lovag.',
          show: { t: 'result', html: 'A: <b>lókötő</b> 🎭  ·  B: <b>lovag</b> 🛡️' } },
      ],
    },
    // 15 -----------------------------------------------------------------
    {
      kicker: 'Összefoglalás',
      title: 'Mit tanultunk ma?',
      steps: [
        { say: 'Foglaljuk össze, mit tanultunk!' },
        { say: 'Az állítás olyan kijelentés, amelyről eldönthető, hogy igaz vagy hamis.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '<b>Állítás:</b> eldönthető, hogy igaz vagy hamis.' } },
        { say: 'A tagadás nem az ellentét! A „minden” tagadása az, hogy „van olyan, amelyik nem”.',
          show: { t: 'line', tone: 'amber', icon: '2', html: '<b>Tagadás:</b> nem az ellentét! „minden” ⟶ „van olyan, amelyik nem”' } },
        { say: 'Az „és” akkor igaz, ha mindkét rész igaz, a „vagy” pedig akkor, ha legalább az egyik.',
          show: { t: 'line', tone: 'indigo', icon: '3', html: '<b>ÉS:</b> mindkettő igaz · <b>VAGY:</b> legalább az egyik' } },
        { say: 'A skatulya-elv: ha több a tárgy, mint a skatulya, akkor valahol legalább kettő lesz. Ilyenkor mindig a legrosszabb esetre gondoljunk.',
          show: { t: 'line', tone: 'green', icon: '4', html: '<b>Skatulya-elv:</b> több tárgy, mint skatulya ⟹ valahol legalább 2' } },
        { say: 'A logikai fejtörőknél pedig tegyünk fel valamit, és keressük az ellentmondást.',
          show: { t: 'line', tone: 'purple', icon: '5', html: '<b>Fejtörők:</b> tegyünk fel valamit, és keressük az ellentmondást.' } },
        { say: 'Most pedig próbáljátok ki magatokat a gyakorló feladatokban! Sziasztok!',
          show: { t: 'result', html: 'Jöhetnek a gyakorló feladatok! 💪' } },
      ],
    },
  ],
};
