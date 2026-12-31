// Érettségi · 1. Halmazok és logika · 1.4 Tételek és bizonyítások · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/01-halmazok-logika/04-bizonyitas (theory.tsx, EMELT részek).
// A középszintű tananyagvideóra épül (../tananyag), párja: ../emelt_feladatmegoldas. Hangfájlok: 02 … 17.
const { sor, kiemelt, jegyzet, eredmeny, valasz, tort, SZUNET, lev } = require('../../../../engine/elemek');

module.exports = {
  id: 'erettsegi_1_4_emelt_bizonyitas',
  course: 'Érettségi · Emelt szint · 1. Halmazok és logika',
  lesson: 'Bizonyítási módszerek – emelt szint',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a videó az emelt szintű érettségire készülőknek szól. Ma három igazán elegáns bizonyítási módszert tanulunk.',
      show: [{ t: 'nev', at: 0.1 }, { t: 'cimke', html: '🎓 Emelt szint', at: 0.4 }] },
    { say: 'Itt a fejtörő! Budapesten több mint másfél millióan laknak. Egy embernek biztosan kevesebb, mint 300 ezer hajszála van. Igaz-e, hogy van két budapesti, akinek pontosan ugyanannyi hajszála van?',
      show: [{ t: 'emojik', e: ['🏙️', '💇'], size: 120, at: 0.1 }, { t: 'iras', text: 'Van két egyforma?', at: 0.8 }] },
    { say: 'Megszámolni elég nehéz lenne. Szerencsére nem is kell! A videó közben megkapod a választ.',
      show: { t: 'emoji', e: '🤔', at: 0.05 } },
    { say: 'Három módszerről lesz szó. Az első az indirekt bizonyítás, a második a skatulyaelv, a harmadik a teljes indukció. A végén pedig elmondom, hogyan add ezt elő a szóbelin.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Indirekt bizonyítás', szo: 'indirekt' },
        { html: 'Skatulyaelv', szo: 'skatulyaelv' },
        { html: 'Teljes indukció', szo: 'indukció' },
        { html: 'Így add elő a szóbelin', szo: 'szóbelin' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 1.4', title: 'Bizonyítási módszerek – emelt szint', steps: [] },
    // 2
    { kicker: 'Áttekintés', title: 'Melyik módszert mikor?', steps: [
      { say: 'Középszinten a feltételből indultunk, és lépésenként eljutottunk az állításig. Ez a direkt bizonyítás. Emelt szinten még három eszközt kapsz mellé.',
        show: sor('blue', '1', '<b>Direkt:</b> feltétel ⟶ … ⟶ állítás      (ezt már ismered)') },
      { say: 'Az indirekt bizonyításra akkor gyanakodj, ha azt kell megmutatni, hogy valami nincs, vagy nem lehetséges.', show: sor('red', '2', '<b>Indirekt:</b> „nincs”, „nem lehet”, „irracionális”, „végtelen sok”') },
      { say: 'A skatulyaelv jön szóba, ha azt olvasod: biztosan van kettő, amelyik egyforma.', show: sor('amber', '3', '<b>Skatulyaelv:</b> „van közöttük kettő…”, „biztosan van olyan…”') },
      { say: 'A teljes indukció pedig akkor, ha valamit minden pozitív egész számra kell igazolni.', show: sor('green', '4', '<b>Teljes indukció:</b> „minden pozitív egész n-re…”') },
    ] },
    // 3
    { kicker: 'Indirekt', title: 'Az indirekt bizonyítás menete', steps: [
      { say: 'Az indirekt bizonyításnál azt tesszük fel, hogy az állítás nem igaz, és megmutatjuk, hogy ebből képtelenség következik.',
        show: kiemelt('red', 'Az ötlet', 'Feltesszük az állítás <b>tagadását</b>, és ellentmondásig jutunk.') },
      { say: 'Próbáljuk ki egy rövid példán! Ha n négyzete páros, akkor n is páros.', show: sor('blue', '?', 'Állítás: ha n<sup>2</sup> páros, akkor n is páros. (n egész)') },
      { say: 'Tegyük fel az ellenkezőjét: n négyzete páros, de n páratlan. Ekkor n egyenlő 2k plusz 1.', show: sor('red', '1', 'Tegyük fel: n<sup>2</sup> páros, de n páratlan:   n = 2k + 1') },
      { say: 'Emeljük négyzetre! 4k négyzet plusz 4k plusz 1. Az első két tag páros, plusz 1, tehát ez páratlan.', show: sor('indigo', '2', 'n<sup>2</sup> = 4k<sup>2</sup> + 4k + 1 = 2(2k<sup>2</sup> + 2k) + 1      páratlan') },
      { say: 'De hát abból indultunk ki, hogy páros! Ez ellentmondás. A feltevésünk volt rossz, tehát n páros.', show: valasz('Ellentmondás ⚡   ⟹   n páros ✓') },
    ] },
    // 4
    { kicker: 'Indirekt', title: 'A √2 irracionális – 1. rész', steps: [
      { say: 'Jöjjön a leghíresebb indirekt bizonyítás: a gyök 2 irracionális. Vagyis nem írható fel két egész szám hányadosaként.',
        show: kiemelt('blue', 'Tétel', 'A √2 irracionális szám.') },
      { say: 'Tegyük fel az ellenkezőjét! Legyen gyök 2 egyenlő p per q, ahol a tört már nem egyszerűsíthető. Ezt jegyezd meg, ez lesz a kulcs!',
        show: sor('red', '1', `Tegyük fel:   √2 = ${tort('p', 'q')}      p, q pozitív egész, a tört <b>nem egyszerűsíthető</b>`) },
      { say: 'Emeljük négyzetre mindkét oldalt: 2 egyenlő p négyzet per q négyzet.', show: [lev('√2', tort('p', 'q'), 'négyzetre emelés'), lev('2', tort('p<sup>2</sup>', 'q<sup>2</sup>'), '· q<sup>2</sup>')] },
      { say: 'Szorozzunk q négyzettel! 2q négyzet egyenlő p négyzet.', show: lev('2q<sup>2</sup>', 'p<sup>2</sup>') },
      { say: 'A bal oldal páros, tehát p négyzete is páros. Az előbb láttuk, hogy akkor p is páros.', show: sor('indigo', '2', 'p<sup>2</sup> páros      ⟹      p páros:   p = 2k') },
    ] },
    // 5
    { kicker: 'Indirekt', title: 'A √2 irracionális – 2. rész', steps: [
      { say: 'Ott tartunk, hogy p egyenlő 2k. Írjuk be az egyenletbe p helyére! 2q négyzet egyenlő 2k a négyzeten, vagyis 4k négyzet.', show: [lev('2q<sup>2</sup>', 'p<sup>2</sup>', 'p = 2k'), lev('2q<sup>2</sup>', '(2k)<sup>2</sup>', 'zárójelbontás'), lev('2q<sup>2</sup>', '4k<sup>2</sup>', ': 2')] },
      { say: 'Osszuk el mindkét oldalt 2-vel: q négyzet egyenlő 2k négyzet. Tehát q négyzete is páros, vagyis q is páros.', show: [lev('q<sup>2</sup>', '2k<sup>2</sup>'), sor('indigo', '3', 'q<sup>2</sup> páros      ⟹      q is páros')] },
      { say: 'De ha p is páros és q is páros, akkor a tört egyszerűsíthető 2-vel! Pedig azt mondtuk, hogy nem egyszerűsíthető.',
        show: sor('red', '⚡', 'p és q is páros   ⟹   a tört egyszerűsíthető 2-vel.   Ellentmondás!') },
      { say: 'A feltevésünk hibás volt, tehát a gyök 2 irracionális. Kész!', show: valasz('A √2 <b>irracionális</b>. ✓') },
      { say: 'A leggyakoribb hiba, hogy valaki elfelejti kimondani: a tört nem egyszerűsíthető. Anélkül nincs ellentmondás!', show: jegyzet('Ne felejtsd el az elején kimondani: a tört <b>nem egyszerűsíthető</b>!') },
    ] },
    // 6
    { kicker: 'Indirekt', title: 'Végtelen sok prímszám van', steps: [
      { say: 'A másik klasszikus több mint kétezer éves, Eukleidésztől származik: végtelen sok prímszám van.', show: kiemelt('blue', 'Tétel (Eukleidész)', 'Végtelen sok prímszám van.') },
      { say: 'Tegyük fel, hogy csak véges sok van, és ez az összes: p1, p2, egészen pn-ig.', show: sor('red', '1', 'Tegyük fel, hogy ez az összes prím:   p<sub>1</sub>, p<sub>2</sub>, …, p<sub>n</sub>') },
      { say: 'Szorozzuk össze mindet, és adjunk hozzá 1-et! Legyen ez N.', show: sor('indigo', '2', 'N = p<sub>1</sub> · p<sub>2</sub> · … · p<sub>n</sub> + 1') },
      { say: 'Ha N-et bármelyikkel elosztjuk, 1 a maradék. Tehát egyikkel sem osztható. De minden 1-nél nagyobb számnak van prímosztója! N-é nincs a listán.',
        show: sor('red', '⚡', 'N egyik listás prímmel sem osztható (a maradék 1), de van prímosztója!') },
      { say: 'Ellentmondás, hiszen azt mondtuk, a listán mind rajta van. Tehát végtelen sok prím van.', show: valasz('A lista sosem lehet teljes   ⟹   <b>végtelen sok</b> prím van. ✓') },
      { say: 'Vigyázz, N maga nem biztos, hogy prím! Például 2-szer 3-szor 5-ször 7-szer 11-szer 13 plusz 1, az 59-szer 509.', show: jegyzet('N nem biztos, hogy prím!   2·3·5·7·11·13 + 1 = 30 031 = 59 · 509') },
    ] },
    // 7
    { kicker: 'Skatulyaelv', title: 'A skatulyaelv', steps: [
      { say: 'A második módszer nagyon egyszerű. Van három dobozunk és négy almánk.',
        show: { t: 'skatulya', id: 'sk', h: 360, boxes: ['1.', '2.', '3.'], items: ['🍎', '🍎', '🍎', '🍎'] } },
      { say: 'Próbáljuk úgy elosztani, hogy sehol se legyen kettő! Az első három még elfér külön.', show: { t: 'do', id: 'sk', drop: [0, 1, 2] } },
      { say: 'De a negyedik már csak olyan dobozba kerülhet, ahol van alma.', show: { t: 'do', id: 'sk', drop: [1], hl: [1], tone: 'red', tag: { box: 1, text: 'itt kettő!' } } },
      { say: 'Ez a skatulyaelv: ha több tárgy van, mint doboz, akkor valamelyik dobozba legalább kettő kerül.', show: kiemelt('amber', 'Skatulyaelv', 'n doboz, legalább n + 1 tárgy   ⟹   valamelyikben <b>legalább 2</b> van.') },
      { say: 'Általánosabban: ha n dobozba több mint k-szor n tárgyat teszünk, akkor valamelyikbe legalább k plusz 1 kerül.', show: sor('indigo', '→', 'n doboz, több mint k · n tárgy   ⟹   valamelyikben legalább <b>k + 1</b>') },
    ] },
    // 8
    { kicker: 'Skatulyaelv', title: 'A videó eleji fejtörő', steps: [
      { say: 'Most már meg tudod válaszolni a hajszálas kérdést! Mik lesznek a dobozok?', show: kiemelt('blue', '💇 A fejtörő', 'Több mint 1 500 000 budapesti, mindenkinek 300 000-nél kevesebb hajszála van. Van két egyforma?') },
      { say: 'A dobozok a lehetséges hajszálszámok: 0, 1, 2, egészen 299 999-ig. Ez 300 ezer doboz.', show: sor('amber', '1', 'doboz: a hajszálak száma, 0-tól 299 999-ig   ⟶   300 000 doboz') },
      { say: 'A tárgyak az emberek: több mint másfél millió. Több ember van, mint doboz, tehát biztosan van két ember ugyanannyi hajszállal.', show: valasz('1 500 000 &gt; 300 000   ⟹   <b>biztosan van!</b>') },
      { say: 'Sőt, többet is tudunk! Másfél millió az 5-ször 300 ezer. Mivel ennél többen vannak, van legalább 6 ember, akinek ugyanannyi hajszála van.',
        show: sor('green', '+', 'több mint 5 · 300 000 ember   ⟹   legalább <b>6</b> egyforma is van') },
      { say: 'Azt nem tudjuk, kik ők. A skatulyaelv csak annyit mond, hogy biztosan léteznek.', show: jegyzet('A skatulyaelv nem mondja meg, <b>melyik</b> dobozban – csak hogy van ilyen.') },
    ] },
    // 9
    { kicker: 'Skatulyaelv', title: 'Mi legyen a doboz?', steps: [
      { say: 'A skatulyaelves feladatoknál egyetlen ötlet kell: mi legyen a doboz? Három tipikus választás van.',
        show: kiemelt('blue', 'A kulcskérdés', 'Mi legyen a <b>doboz</b>, és mi a <b>tárgy</b>?') },
      { say: 'Ha oszthatóságról van szó, a dobozok a maradékok. 5-tel osztva például ötféle maradék lehet.', show: sor('indigo', '1', 'oszthatóság   ⟶   <b>maradékok</b>      (n-nel osztva n-féle)') },
      { say: 'Ha pontok vannak egy alakzatban, a dobozok az alakzat kis darabjai.', show: sor('purple', '2', 'pontok egy alakzatban   ⟶   az alakzat <b>kis részei</b>') },
      { say: 'Ha számpárokról van szó, a dobozok a párok. Például az 1-től 10-ig terjedő számokat olyan párokba rendezzük, amelyek összege 11.', show: sor('green', '3', 'adott összeg   ⟶   <b>számpárok</b>      (1; 10), (2; 9), (3; 8), (4; 7), (5; 6)') },
      { say: 'A három közül az első kettőt ki is próbáljuk a feladatmegoldó videóban.', show: jegyzet('Írd le mindig: mi a doboz, hány van belőle, és hány tárgy van!') },
    ] },
    // 10
    { kicker: 'Teljes indukció', title: 'A dominóelv', steps: [
      { say: 'A harmadik módszer a teljes indukció. Képzelj el egy végtelen hosszú dominósort! Hogyan lehetsz biztos benne, hogy mind eldől?',
        show: { t: 'domino', id: 'd', h: 320, labels: ['1.', '2.', '3.', '4.', '…', 'k.', 'k+1.', '…', '…'] } },
      { say: 'Két dolog kell hozzá. Az első: az 1. dominó eldől.', show: [{ t: 'do', id: 'd', szin: [0], tone: 'green' }, sor('green', '1', '<b>Kezdőlépés:</b> az első eldől')] },
      { say: 'A második: ha bármelyik eldől, akkor eldönti a következőt is.', show: [{ t: 'do', id: 'd', szin: [5, 6], tone: 'purple' }, sor('purple', '2', '<b>Indukciós lépés:</b> ha a k. eldől, akkor a (k + 1). is')] },
      { say: 'Ha ez a kettő megvan, akkor az egész sor eldől!', show: [{ t: 'do', id: 'd', dol: true }, eredmeny('1. eldől ⟹ 2. eldől ⟹ 3. eldől ⟹ … ⟹ <b>mind!</b>')] },
    ] },
    // 11
    { kicker: 'Teljes indukció', title: 'Az első indukciónk', steps: [
      { say: 'Próbáljuk ki! Bizonyítsuk be, hogy 1 meg 2 meg 3, egészen n-ig, egyenlő n-szer n plusz 1 per 2!',
        show: kiemelt('blue', 'Állítás', `1 + 2 + 3 + … + n = ${tort('n(n + 1)', '2')}      minden pozitív egész n-re`) },
      { say: 'Kezdőlépés: n egyenlő 1. A bal oldal 1, a jobb oldal 1-szer 2 per 2, az is 1. Stimmel.', show: sor('green', '1', `n = 1:      1 = ${tort('1 · 2', '2')} ✓`) },
      { say: 'Indukciós feltevés: tegyük fel, hogy k-ra igaz.', show: sor('amber', '2', `Tegyük fel, hogy k-ra igaz:      1 + 2 + … + k = ${tort('k(k + 1)', '2')}`) },
      { say: 'Most jön az indukciós lépés: nézzük a k plusz 1-et! Az első k tag összegét a feltevésből tudjuk, ehhez jön az új tag, a k plusz 1.', show: lev('1 + … + k + (k + 1)', `${tort('k(k + 1)', '2')} + (k + 1)`, 'közös nevező') },
      { say: 'Közös nevezőre hozzuk: k-szor k plusz 1, plusz 2-szer k plusz 1, per 2.', show: lev('', tort('k(k + 1) + 2(k + 1)', '2'), '(k + 1) kiemelése') },
      { say: 'Emeljük ki a k plusz 1-et! Marad mellette a k plusz 2. Ez pont a képlet, k helyén k plusz 1-gyel. Készen vagyunk!', show: valasz(`= ${tort('(k + 1)(k + 2)', '2')} ✓`) },
    ] },
    // 12
    { kicker: 'Teljes indukció', title: 'A recept', steps: [
      { say: 'Írjuk fel receptként, mert a vizsgán is ezeket a lépéseket keresik!', show: kiemelt('blue', 'Teljes indukció', 'Négy mondat, amelyet mindig írj le!') },
      { say: 'Első: kipróbálom a legkisebb n-re.', show: sor('green', '1', '„n = 1-re az állítás igaz, mert …”') },
      { say: 'Második: felteszem, hogy valamilyen k-ra igaz.', show: sor('amber', '2', '„Tegyük fel, hogy valamely k-ra igaz: …”') },
      { say: 'Harmadik: megmutatom, hogy akkor k plusz 1-re is igaz. Itt fel kell használnod a feltevést! Ha nem használtad, valami nem stimmel.', show: sor('purple', '3', '„Megmutatjuk, hogy (k + 1)-re is igaz: …”      <b>használd a feltevést!</b>') },
      { say: 'Negyedik: levonom a következtetést.', show: sor('indigo', '4', '„Tehát az állítás minden pozitív egész n-re igaz.”') },
      { say: 'Egy tipp: még számolás előtt írd fel külön, mit szeretnél megkapni k plusz 1-re! Így látod, hová tartasz.', show: jegyzet('Írd fel előre a <b>célt</b>: a képletet k + 1-gyel!') },
    ] },
    // 13
    { kicker: 'Csapda', title: 'A kezdőlépés sem hagyható el!', steps: [
      { say: 'Miért kell a kezdőlépés, ha annyira egyszerű? Nézd meg ezt az állítást: minden n-re n egyenlő n plusz 1. Nyilván képtelenség.',
        show: sor('red', '?', 'Állítás:   n = n + 1      minden n-re      (képtelenség!)') },
      { say: 'De az indukciós lépés működik! Tegyük fel, hogy k egyenlő k plusz 1. Adj hozzá mindkét oldalhoz 1-et: k plusz 1 egyenlő k plusz 2. Ez pont az állítás k plusz 1-re!',
        show: sor('purple', '2', 'ha k = k + 1,   akkor k + 1 = k + 2 ✓      (a lépés „működik”)') },
      { say: 'Csak épp a kezdőlépés nem igaz: az 1 nem egyenlő 2-vel. A dominók szépen állnak egymás mellett, de az elsőt senki sem lökte meg!',
        show: [{ t: 'domino', id: 'c', h: 260, labels: ['1.', '2.', '3.', '4.', '5.', '6.', '7.', '8.', '…'] }, { t: 'do', id: 'c', szin: [0], tone: 'red' }] },
      { say: 'Mindkét lépés kell. Ha bármelyik hiányzik, nincs bizonyítás.', show: jegyzet('Kezdőlépés nélkül <b>nincs bizonyítás</b>! (1 ≠ 2)') },
    ] },
    // 14
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Bizonyítsd be teljes indukcióval, hogy 2 az n-ediken nagyobb, mint n, minden pozitív egész n-re!',
        show: { t: 'feladat', n: 0, szint: 2, html: 'Bizonyítsd be teljes indukcióval, hogy minden pozitív egész n-re:\n2<sup>n</sup> &gt; n' } },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Kezdőlépés: 2 az elsőn az 2, ez nagyobb, mint 1.', show: sor('green', '1', 'n = 1:      2<sup>1</sup> = 2 &gt; 1 ✓') },
      { say: 'Feltevés: 2 a k-adikon nagyobb, mint k.', show: sor('amber', '2', 'Tegyük fel:      2<sup>k</sup> &gt; k') },
      { say: 'Lépés: 2 a k plusz 1-ediken kétszer 2 a k-adikon. A feltevés szerint ez nagyobb, mint 2k.',
        show: [lev('2<sup>k+1</sup>', '2 · 2<sup>k</sup>', 'feltevés: 2<sup>k</sup> &gt; k'), lev('', '2k', null, { jel: '&gt;' })] },
      { say: 'A 2k az k meg k. És mivel k legalább 1, ez legalább k meg 1.',
        show: [lev('', 'k + k', 'k ≥ 1'), lev('', 'k + 1', null, { jel: '≥' })] },
      { say: 'Tehát 2 a k plusz 1-ediken nagyobb, mint k plusz 1. Az állítás minden pozitív egész n-re igaz.', show: valasz('2<sup>n</sup> &gt; n   minden pozitív egész n-re. ✓') },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Melyik módszer illik hozzá?', steps: [
      { say: 'Egy gyors gyakorlat! Három állítást mondok, és neked csak azt kell eldöntened, melyik módszerrel kezdenél hozzá. Első: a gyök 3 irracionális. Második: 13 ember között van kettő, aki ugyanabban a hónapban született. Harmadik: 6 az n-ediken mínusz 1 minden pozitív egész n-re osztható 5-tel.',
        show: { t: 'feladat', n: 0, szint: 1, html: 'Indirekt, skatulyaelv vagy teljes indukció?\n1)  A √3 irracionális.\n2)  13 ember között van kettő, aki ugyanabban a hónapban született.\n3)  6<sup>n</sup> − 1 minden pozitív egész n-re osztható 5-tel.' } },
      SZUNET(),
      { say: 'Az első indirekt: az irracionális szó azt jelenti, hogy nem írható fel törtként.', show: sor('red', '1', '<b>indirekt</b>      („nem írható fel törtként”)') },
      { say: 'A második skatulyaelv: 12 hónap a doboz, 13 ember a tárgy.', show: sor('amber', '2', '<b>skatulyaelv</b>      (12 doboz, 13 tárgy)') },
      { say: 'A harmadik teljes indukció: minden pozitív egész n-re szól. Egy hasonlót meg is oldunk a következő videóban.', show: sor('green', '3', '<b>teljes indukció</b>      („minden pozitív egész n-re”)') },
    ] },
    // 16
    { kicker: 'Szóbeli', title: 'Így add elő a szóbelin!', steps: [
      { say: 'Az emelt szintű szóbelin tételt is kell bizonyítani. Négy tanácsom van hozzá.', show: kiemelt('blue', '🎤 Szóbeli', 'Ne a szöveget magold, hanem a <b>szerkezetet</b>!') },
      { say: 'Első: mondd ki pontosan a tételt! Mi a feltétel, és mit állítunk?', show: sor('blue', '1', 'Mondd ki <b>pontosan</b> a tételt!') },
      { say: 'Második: nevezd meg a módszert! Például: indirekt módon bizonyítom.', show: sor('purple', '2', 'Nevezd meg a módszert!   „Indirekt módon bizonyítom…”') },
      { say: 'Harmadik: minden lépésnél mondd meg, miért igaz!', show: sor('indigo', '3', 'Minden lépésnél: <b>miért</b> igaz?') },
      { say: 'Negyedik: a végén mondd ki, hogy ezzel a tételt beláttuk. És gyakorold hangosan, akár a tükörnek is!', show: sor('green', '4', 'Zárd le:   „Ezzel a tételt beláttuk.”      Gyakorold hangosan!') },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Indirekt: feltesszük az ellenkezőjét, és ellentmondást keresünk.', show: sor('red', '1', '<b>Indirekt:</b> az ellenkezőjéből ellentmondás ⚡') },
      { say: 'Skatulyaelv: több tárgy, mint doboz. A kulcskérdés, hogy mi a doboz.', show: sor('amber', '2', '<b>Skatulyaelv:</b> több tárgy, mint doboz – mi a doboz?') },
      { say: 'Teljes indukció: kezdőlépés, feltevés, és a lépés k-ról k plusz 1-re.', show: sor('green', '3', '<b>Teljes indukció:</b> kezdőlépés, feltevés, k ⟶ k + 1') },
      { say: 'A következő videóban mindezt feladatokon gyakoroljuk, és megoldunk egy 12 pontos érettségi feladatot is. Ügyes voltál, szia!', show: eredmeny('Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
