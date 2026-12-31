// Érettségi · 3. Számok és számelmélet · 3.3 Racionális és irracionális számok · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/03-szamok-szamelmelet/03-valos-szamok (theory.tsx, emelt rész)
// Az egyetlen emelt szintű érettségi feladatot (2022. okt. 7. a), b)) az 1.2 E videó dolgozta fel, itt csak visszautalás.
// Fő cél: a szóbeli tétel (√2 irracionális). Gyakorló feladatok: ../emelt_feladatmegoldas. Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 13.
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, cs, tort, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const SZ = (s) => `<span class="szak">${s}</span>`;

// Négyzet az átlójával (a fejtörőhöz): kulcsok: n (a négyzet), a (az átló), e (az oldal egységekre osztva), k (kérdőjel az átlón)
const NEGYZET = A.svg(520, 440, A.resz('n', A.huz('M60 380H380V60H60Z', A.VON, 7))
  + A.resz('a', A.huz('M60 380L380 60', A.TON.purple, 7), true)
  + A.resz('e', [1, 2, 3, 4].map((i) => `<path d="M${60 + i * 64} 362V398" stroke="${A.TON.blue}" stroke-width="6" stroke-linecap="round"/>`).join('')
    + A.tx(220, 420, 'oldal: 5 egység', 34, { c: A.TON.blue }), true)
  + A.resz('k', A.tx(290, 250, 'átló: ?', 36, { c: A.TON.purple, halo: true }), true));

module.exports = {
  id: 'erettsegi_3_3_emelt_valos_szamok',
  course: 'Érettségi · Emelt szint · 3. Számok és számelmélet',
  lesson: 'Racionális és irracionális számok emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a racionális és irracionális számok emelt szintű kiegészítője, és benne van egy szóbeli tétel is.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Van egy négyzeted. Létezik-e olyan kicsi mértékegység, amely az oldalába is és az átlójába is pontosan egész számszor fér bele?',
      show: [{ t: 'emoji', e: '⬛', at: 0.15 }, { t: 'iras', text: 'oldal és átló: közös egység?', at: 0.45 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Gondold végig! Ez a kérdés kétezer-ötszáz éve nagy megrázkódtatást okozott. A videóban kiderül, miért.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: hogyan írunk át szakaszos tizedes törtet törtté, hogyan bizonyítjuk, hogy a gyök 2 irracionális, mi lesz a műveletek eredménye, és hogyan oldunk meg több abszolútértékes egyenletet.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Szakaszos tört ⟶ tört', szo: 'szakaszos' },
        { html: '√2 irracionális', szo: 'bizonyítjuk' },
        { html: 'Műveletek', szo: 'műveletek' },
        { html: 'Több abszolútérték', szo: 'abszolútértékes' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 3.3', title: 'Racionális és irracionális számok emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten ritkán van erről külön feladat, de a gondolatok sok helyen kellenek.',
        show: kiemelt('purple', 'Eszköz és szóbeli tétel', 'Ritkán önálló feladat, de a szóbelin tétel.') },
      { say: 'Kérhetik, hogy egy szakaszos tizedes törtet írj fel két egész szám hányadosaként.', show: sor('blue', '1', 'szakaszos tizedes tört ⟶ közönséges tört') },
      { say: 'Kérdezhetik, hogy egy művelet eredménye racionális-e.', show: sor('green', '2', 'racionális vagy irracionális lesz az eredmény?') },
      { say: 'És a szóbelin tétel: bizonyítsd be, hogy a gyök 2 irracionális! Ezt ma lépésről lépésre végigvesszük.',
        show: sor('amber', '3', 'szóbeli: <b>√2 irracionális</b> – indirekt bizonyítás') },
    ] },
    // 3
    { kicker: 'Szakaszos tört', title: 'Tiszta szakaszos tört átírása', steps: [
      { say: 'Írjuk fel törtként a 0,36 szakaszost! A szakasz a 36, és rögtön a vessző után kezdődik. Legyen ez a szám x.',
        show: lev('x', `0,${SZ('36')} = 0,3636…`, '· 100') },
      { say: 'A szakasz 2 jegyű, ezért szorozzuk meg mindkét oldalt 100-zal! Ettől a vessző két hellyel jobbra ugrik, és a farok ugyanaz marad.',
        show: lev('100x', `36,${SZ('36')} = 36,3636…`, '− x') },
      { say: 'Most vonjuk ki a kettőt egymásból! A végtelen farok kiesik, mert pontosan ugyanaz. Marad 99x egyenlő 36.',
        show: [lev('100x − x', '36,3636… − 0,3636…', 'összevonás', { uj: true }), lev('99x', '36', ': 99')] },
      { say: 'Osztunk 99-cel: x egyenlő 36 per 99, és ez egyszerűsítve négy tizenegyed.',
        show: valasz(`x = ${tort('36', '99')} = <b>${tort('4', '11')}</b>`) },
      { say: 'Ebből egy gyors szabály is jön: a tiszta szakaszos tört a szakasz per annyi kilences, ahány jegyű a szakasz.',
        show: jegyzet(`0,${SZ('36')} = ${tort('36', '99')}      0,${SZ('123')} = ${tort('123', '999')}`) },
    ] },
    // 4
    { kicker: 'Szakaszos tört', title: 'Vegyes szakaszos tört', steps: [
      { say: 'És ha a szakasz nem rögtön a vessző után kezdődik? Írjuk át a 0,1 hat szakaszost! Az 1 nem ismétlődik, csak a 6-os.',
        show: lev('x', `0,1${SZ('6')} = 0,1666…`, '· 10,   illetve · 100') },
      { say: 'Két szorzást csinálunk. Tízzel: így a vessző a szakasz elé kerül. Százzal: így egy teljes szakasszal tovább.',
        show: [lev('10x', `1,${SZ('6')} = 1,666…`), lev('100x', `16,${SZ('6')} = 16,666…`, '− 10x')] },
      { say: 'A kettő farka ugyanaz, tehát a különbségükből kiesik. Marad 90x egyenlő 15.',
        show: [lev('100x − 10x', '16,666… − 1,666…', 'összevonás', { uj: true }), lev('90x', '15', ': 90')] },
      { say: 'Osztunk 90-nel: x egyenlő 15 per 90, vagyis egyhatod.',
        show: valasz(`x = ${tort('15', '90')} = <b>${tort('1', '6')}</b>`) },
      { say: 'A lényeg: úgy szorozz, hogy a két szám farka pontosan megegyezzen!', show: jegyzet('Úgy szorozz, hogy a két farok <b>ugyanaz</b> legyen!') },
    ] },
    // 5
    { kicker: 'Szakaszos tört', title: '0,999… = 1 most már pontosan', steps: [
      { say: 'A középszintű videóban az egyharmaddal láttuk, hogy a 0,999 és így tovább egyenlő 1-gyel. Most ugyanezt a módszerrel is megmutatom.',
        show: lev('x', `0,${SZ('9')} = 0,999…`, '· 10') },
      { say: 'Tízzel szorzunk: 10x egyenlő 9,999 és így tovább.', show: lev('10x', `9,${SZ('9')} = 9,999…`, '− x') },
      { say: 'Kivonjuk belőle az x-et: a farok kiesik, marad 9x egyenlő 9.', show: [lev('10x − x', '9,999… − 0,999…', 'összevonás', { uj: true }), lev('9x', '9', ': 9')] },
      { say: 'Osztunk 9-cel: x egyenlő 1.', show: lev('x', '1') },
      { say: 'Most már bizonyítottuk is: 0,999 és így tovább pontosan 1.', show: valasz(`0,${SZ('9')} = <b>1</b>`) },
    ] },
    // 6
    { kicker: 'Szóbeli tétel', title: 'A √2 irracionális – 1. rész', steps: [
      { say: 'Most jön a szóbeli tétel! Állítás: a gyök 2 irracionális. Hogyan bizonyítjuk, hogy valami nem írható fel törtként? Indirekt módon!',
        show: kiemelt('purple', 'Tétel', '√2 irracionális, vagyis nem írható fel két egész szám hányadosaként.') },
      { say: 'Tegyük fel az ellenkezőjét: a gyök 2 mégis felírható p per q alakban. Mindjárt egyszerűsítsük is, ameddig lehet! Tehát p és q relatív prímek.',
        show: sor('red', '1', `indirekt feltevés:   √2 = ${tort('p', 'q')},   p, q pozitív egészek, <b>tovább nem egyszerűsíthető</b>`) },
      { say: 'Emeljük négyzetre mindkét oldalt! 2 egyenlő p négyzet per q négyzet.',
        show: [lev('√2', tort('p', 'q'), 'négyzetre emelés'), lev('2', tort('p<sup>2</sup>', 'q<sup>2</sup>'), '· q<sup>2</sup>')] },
      { say: 'Szorozzunk q négyzettel: 2 q négyzet egyenlő p négyzet. Ez a kulcs!',
        show: lev('2q<sup>2</sup>', 'p<sup>2</sup>') },
      { say: 'Ebből látszik, hogy a p négyzet páros, hiszen 2-szer valami.', show: sor('blue', '2', 'p<sup>2</sup> = 2q<sup>2</sup>   ⟹   p<sup>2</sup> páros') },
    ] },
    // 7
    { kicker: 'Szóbeli tétel', title: 'A √2 irracionális – 2. rész', steps: [
      { say: 'Ha p négyzet páros, akkor p is páros. Miért? Mert egy páratlan szám négyzete páratlan lenne.',
        show: sor('blue', '3', 'p<sup>2</sup> páros   ⟹   p páros   (páratlan szám négyzete páratlan)') },
      { say: 'Tehát p felírható 2k alakban. Írjuk be p helyére! 2 q négyzet egyenlő 2k a négyzeten, vagyis 4 k négyzet.',
        show: [lev('2q<sup>2</sup>', 'p<sup>2</sup>', 'p = 2k'), lev('2q<sup>2</sup>', '(2k)<sup>2</sup>', 'zárójelbontás'), lev('2q<sup>2</sup>', '4k<sup>2</sup>', ': 2')] },
      { say: 'Osztunk kettővel: q négyzet egyenlő 2 k négyzet. Pont ugyanaz a helyzet, mint az előbb: tehát q is páros!',
        show: [lev('q<sup>2</sup>', '2k<sup>2</sup>'), sor('blue', '4', 'q<sup>2</sup> páros   ⟹   q páros')] },
      { say: 'De akkor p és q is páros, tehát a tört egyszerűsíthető kettővel. Pedig azt mondtuk, hogy tovább nem egyszerűsíthető! Ez ellentmondás.',
        show: sor('red', '!', 'p és q is páros ⟶ egyszerűsíthető 2-vel   –   <b>ellentmondás!</b>') },
      { say: 'Az indirekt feltevés tehát hamis volt. A gyök 2 nem írható fel törtként: irracionális.',
        show: valasz('√2 <b>irracionális</b>   ∎') },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: oldal és átló', steps: [
      { say: 'És itt a videó eleji kérdés! Van-e közös egység a négyzet oldalához és átlójához?',
        show: { ...A.abra('q', NEGYZET, 'négyzet az átlójával'), w: 560, bal: true } },
      { say: 'Tegyük fel, hogy van. Az oldal legyen q egység, mondjuk 5. Az átló pedig p egység.',
        show: [cs('q', { mutat: ['e', 'a', 'k'] }), sor('blue', '1', 'oldal = q egység,   átló = p egység')] },
      { say: 'A Pitagorasz-tétel szerint az átló az oldal gyök 2-szöröse. Tehát p per q egyenlő gyök 2.',
        show: sor('purple', '2', `átló = √2 · oldal   ⟹   ${tort('p', 'q')} = √2`) },
      { say: 'De az előbb bebizonyítottuk, hogy ez lehetetlen! Tehát nincs ilyen közös egység, akármilyen kicsit választasz.',
        show: valasz('<b>Nincs</b> közös egység, mert √2 irracionális.') },
      { say: 'Ez volt Püthagorasz tanítványainak nagy meglepetése. Ők azt hitték, hogy minden mennyiség egész számok arányával leírható.',
        show: jegyzet('A püthagoreusok azt hitték: minden arány egész számok aránya. Tévedtek!') },
    ] },
    // 9
    { kicker: 'Általánosítás', title: 'Melyik gyök irracionális?', steps: [
      { say: 'Általánosan: ha n pozitív egész, de nem négyzetszám, akkor a gyök n irracionális.',
        show: kiemelt('purple', 'Általánosítás', 'n pozitív egész, <b>nem négyzetszám</b>   ⟹   √n irracionális') },
      { say: 'A gyök 3-ra ugyanígy megy: p négyzet egyenlő 3 q négyzet. A 3 prím, ezért ha osztja a p négyzetet, akkor a p-t is. Ugyanúgy ellentmondás jön ki.',
        show: sor('green', '1', 'p<sup>2</sup> = 3q<sup>2</sup>   ⟹   3 | p   ⟹   3 | q   ⟶   ellentmondás') },
      { say: 'És a gyök 4-re? A szóbelin gyakran megkérdezik: hol akad el a bizonyítás? p négyzet egyenlő 4 q négyzet, tehát p páros, p egyenlő 2k. Beírjuk: 4 k négyzet egyenlő 4 q négyzet.',
        show: [lev('p<sup>2</sup>', '4q<sup>2</sup>', 'p páros:  p = 2k'), lev('4k<sup>2</sup>', '4q<sup>2</sup>', ': 4')] },
      { say: 'Osztunk 4-gyel: k négyzet egyenlő q négyzet. Ebből semmi nem következik a q-ra, nem kell párosnak lennie. Nincs ellentmondás, és rendben is van: a gyök 4 az 2.',
        show: [lev('k<sup>2</sup>', 'q<sup>2</sup>'), sor('red', '2', 'q bármi lehet, <b>nincs ellentmondás</b>   (√4 = 2)')] },
    ] },
    // 10
    { kicker: 'Műveletek', title: 'Racionális és irracionális együtt', steps: [
      { say: 'Négy állítás jön, mindegyikről döntsd el, hogy helytálló-e! Az első: egy racionális és egy irracionális szám összege mindig irracionális. Ez igaz!',
        show: igaz('racionális + irracionális = mindig irracionális') },
      { say: 'Miért? Indirekt: ha az összeg racionális lenne, akkor az irracionális szám a két racionális különbsége volna, vagyis racionális.',
        show: sor('green', '1', 'ha q + α = r racionális, akkor α = r − q is racionális   ⟶   ellentmondás') },
      { say: 'A második: két irracionális szám összege mindig irracionális. Ez hamis! Gyök 2 plusz 2 mínusz gyök 2, az 2.',
        show: hamis('két irracionális összege mindig irracionális      √2 + (2 − √2) = 2') },
      { say: 'A harmadik: két irracionális szám szorzata mindig irracionális. Ez is hamis: gyök 2-ször gyök 8 az 4.',
        show: hamis('két irracionális szorzata mindig irracionális      √2 · √8 = 4') },
      { say: 'A negyedik, a csapda: egy racionális és egy irracionális szorzata mindig irracionális. Ez hamis, mert 0-szor gyök 2 az 0! Ha a racionális szám nem 0, akkor már igaz.',
        show: hamis('racionális · irracionális mindig irracionális      0 · √2 = 0') },
      { say: 'Az egyetlen ilyen emelt feladat, a 2022. októberi, pont erre épült. Azt az 1.2-es emelt videóban már megoldottuk.',
        show: jegyzet('Érettségin: 2022. október, emelt 7. – megoldva az 1.2 emelt videóban.') },
    ] },
    // 11
    { kicker: 'Abszolútérték', title: 'Két abszolútérték egy egyenletben', steps: [
      { say: 'Végül egy szép feladat! Oldjuk meg: x mínusz 1 abszolútértéke plusz x mínusz 5 abszolútértéke egyenlő 6. Gondolj a távolságokra!',
        show: [sor('blue', '1', '|x − 1| + |x − 5| = 6   ⟺   x távolsága az 1-től + az 5-től = 6'),
          { t: 'szamegyenes', id: 'v', from: -2, to: 8, h: 300, axisY: 210, koz: 80, big: [1, 5] }] },
      { say: 'Ha x az 1 és az 5 között van, a két távolság összege mindig 4, a két pont távolsága. Ez kevés.',
        show: [{ t: 'do', id: 'v', szakasz: [{ a: 1, b: 5, za: true, zb: true, tone: 'purple', szint: 1 }], tags: [{ x: 3, text: 'összeg: 4', szint: 1, tone: 'purple' }] }, sor('purple', '2', '1 ≤ x ≤ 5:   az összeg 4 ≠ 6')] },
      { say: 'Ha d egységgel kilépek a szakaszból, a többlet kétszer számít, mert mindkét távolság nő vele. Az összeg 4 plusz 2d, ennek kell 6-nak lennie.',
        show: [lev('4 + 2d', '6', '− 4'), lev('2d', '2', ': 2')] },
      { say: 'Tehát d egyenlő 1: 1 egységet lépek ki, mindkét oldalon.',
        show: [{ t: 'do', id: 'v', szakasz: [{ a: 0, b: 1, za: true, zb: false, tone: 'green', szint: 1 }, { a: 5, b: 6, za: false, zb: true, tone: 'green', szint: 1 }], tags: [{ x: 0.5, text: '1', szint: 1, tone: 'green' }, { x: 5.5, text: '1', szint: 1, tone: 'green' }] },
          lev('d', '1', 'ennyit lépek ki')] },
      { say: 'A megoldás a 0 és a 6. Ellenőrzés: 1 meg 5, illetve 5 meg 1, mindkettő 6.',
        show: valasz('x = <b>0</b>   vagy   x = <b>6</b>      |0 − 1| + |0 − 5| = 6 ✓   |6 − 1| + |6 − 5| = 6 ✓') },
      { say: 'Algebrával is megy: az 1 és az 5 három részre osztja a számegyenest, és mindegyik részen leveszed az abszolútértéket. Hosszabb, de mindig működik.',
        show: jegyzet('Algebrával: esetek x &lt; 1,  1 ≤ x ≤ 5,  x &gt; 5') },
    ] },
    // 12
    { kicker: 'Szóbeli', title: 'Így mondd el a szóbelin', steps: [
      { say: 'Hogyan mondd el a szóbelin? Először mondd ki a tételt, és azt, hogy indirekt bizonyítás jön.',
        show: sor('blue', '1', 'kimondás: √2 irracionális; módszer: <b>indirekt</b>') },
      { say: 'Aztán a feltevés: p per q alak, és ami a legfontosabb: tovább nem egyszerűsíthető. Ezt sokan elfelejtik, pedig erre épül az ellentmondás!',
        show: sor('red', '2', `feltevés: √2 = ${tort('p', 'q')}, <b>tovább nem egyszerűsíthető</b>`) },
      { say: 'Négyzetre emelés, p négyzet egyenlő 2 q négyzet. Indokold meg, miért páros a p: páratlan szám négyzete páratlan.',
        show: sor('purple', '3', 'p<sup>2</sup> = 2q<sup>2</sup> ⟶ p páros, <b>indoklással</b>') },
      { say: 'Aztán q is páros, és ez ellentmond a feltevésnek.', show: sor('green', '4', 'q is páros ⟶ ellentmondás ⟶ √2 irracionális') },
      { say: 'A végén egy saját példa vagy általánosítás: a gyök 3 is irracionális, de a gyök 4-nél nem jön ki ellentmondás. Ezzel megmutatod, hogy érted is, nem csak megtanultad.',
        show: jegyzet('Plusz pont: általánosítás és a √4 „ellenpélda”.') },
    ] },
    // 13
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Szakaszos tört átírásakor úgy szorozz 10 hatványaival, hogy a két farok megegyezzen, aztán vond ki őket.',
        show: sor('blue', '1', `0,${SZ('36')} = ${tort('4', '11')}      0,1${SZ('6')} = ${tort('1', '6')}      0,${SZ('9')} = 1`) },
      { say: 'A gyök 2 irracionális: indirekt bizonyítás, a kulcs a p négyzet egyenlő 2 q négyzet.', show: sor('purple', '2', '√2 ∉ ℚ:   p<sup>2</sup> = 2q<sup>2</sup> ⟶ p és q is páros ⟶ ellentmondás') },
      { say: 'Racionális meg irracionális: irracionális. Két irracionálisból viszont lehet racionális is.', show: sor('green', '3', 'ℚ + (ℝ \\ ℚ) ⊂ ℝ \\ ℚ      két irracionális ⟶ bármi lehet') },
      { say: 'Az abszolútérték távolság, ezzel a több abszolútértékes egyenlet is gyorsan megy.', show: sor('amber', '4', '|x − a| + |x − b|: távolságok összege') },
      { say: 'A szóbelin pedig te is el tudod mondani ezt a tételt. A következő, feladatmegoldó videóban emelt szintű feladatokon gyakorolsz. Ügyes voltál, szia!', show: eredmeny('Kész a szóbeli tétel! 💪') },
    ] },
  ],
};
