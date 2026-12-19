// Érettségi · 2. Kombinatorika és gráfok · 2.4 Gráfok · EMELT SZINTŰ KIEGÉSZÍTŐ (tananyag + feladatok)
// Forrás: skillup-academy …/graduation/topics/02-kombinatorika-grafok/04-grafok (emelt rész); hivatalos (OH) feladatok.
// A bizonyítások a 05_graf_bizonyitasok mappában vannak. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, alatt, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const G = (id, pontok, o) => ({ t: 'graf', id, w: 560, h: 400, bal: true, r: 30, pontok, ...o });
// 2023. október 5. c): ötszög egy átlóval
const HAZ = { D: [180, 50], C: [380, 50], E: [60, 200], B: [500, 200], A: [280, 350] }, HAZ_EL = ['BC', 'CD', 'DE', 'EB', 'BA', 'AE'];
const HAZ_SVG = `<svg width="300" height="220" viewBox="0 0 560 400" style="display:block"><path d="M180 50L380 50L500 200L280 350L60 200ZM60 200L500 200" fill="none" stroke="currentColor" stroke-width="14" stroke-linejoin="round"/></svg>`;
const OT = A.kor('ABCDE', 270, 195, 200, 150);
const HAT = A.kor('ABCDEF', 270, 190, 200, 145);

module.exports = {
  id: 'erettsegi_2_4_emelt_grafok',
  course: 'Érettségi · Emelt szint · 2. Kombinatorika és gráfok',
  lesson: 'Gráfok emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a gráfok emelt szintű kiegészítője.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Le tudod rajzolni ezt az ábrát úgy, hogy nem emeled fel a ceruzát, és egy vonalon sem mész végig kétszer? És ha igen, hányféleképpen?',
      show: { t: 'cimke', html: HAZ_SVG, at: 0.15 } },
    { say: 'Próbáld ki most egy papíron! A videó közben megkapod a választ, méghozzá egy érettségi feladatban.',
      show: [{ t: 'emoji', e: '✏️', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.45 }] },
    { say: 'Ma ezekről lesz szó: séta, út és kör, a komplementer gráf, az izomorf gráfok, és a végén négy érettségi feladat.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Séta, út, kör', szo: 'séta' }, { html: 'Komplementer gráf', szo: 'komplementer' },
        { html: 'Izomorf gráfok', szo: 'izomorf' }, { html: 'Négy érettségi feladat', szo: 'érettségi' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 2.4', title: 'Gráfok emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelten?', steps: [
      { say: 'Az alapok ugyanazok: pont, él, fokszám, és hogy a fokszámok összege az élek számának kétszerese.', show: kiemelt('purple', 'Amire építünk', 'fokszámok összege = 2 · élek száma,      n pontú fa: n − 1 él') },
      { say: 'Emelten pontosabban kell beszélni: meg kell különböztetned a sétát, az utat és a kört.', show: sor('blue', '1', 'séta, út, körséta, kör') },
      { say: 'Új fogalom a komplementer gráf és az izomorf gráfok.', show: sor('green', '2', 'komplementer gráf,   izomorf gráfok') },
      { say: 'A feladatok pedig szinte mindig indoklást kérnek: miért lehetséges, vagy miért nem. A tételek bizonyítása a következő videóban jön.', show: sor('amber', '3', '„Lehetséges-e?”  ⟶  <b>indoklás</b> vagy ellenpélda') },
    ] },
    // 3
    { kicker: 'Fogalmak', title: 'Séta és út', steps: [
      { say: 'Itt egy gráf, öt ponttal. Induljunk el az A pontból, és lépkedjünk az éleken!', show: G('s', { A: [60, 200], B: [220, 80], C: [220, 320], D: [390, 200], E: [520, 80] }, { elek: ['AB', 'AC', 'BC', 'BD', 'CD', 'DE'] }) },
      { say: 'A, B, C, A, B, D. Ez séta: mehetsz, amerre akarsz, pont is, él is ismétlődhet. Az AB élen itt kétszer mentünk végig.',
        show: [cs('s', { el: ['AB', 'BC', 'CA', 'BD'], tone: 'amber', leir: 'séta: A–B–C–A–B–D' }), sor('amber', '1', '<b>séta</b>:   A–B–C–A–B–D   (bármi ismétlődhet)')] },
      { say: 'A, C, D, E. Ez út: minden pontot legfeljebb egyszer érintünk.',
        show: [cs('s', { el: ['AB', 'BC', 'BD'], tone: 'blue', leir: 'a séta élei visszakékülnek' }), cs('s', { el: ['AC', 'CD', 'DE'], tone: 'green', leir: 'út: A–C–D–E' }), sor('green', '2', '<b>út</b>:   A–C–D–E   (egyik pont sem ismétlődik)')] },
      { say: 'Ha két pont között van séta, akkor út is van: a fölösleges kanyarokat egyszerűen kihagyod.', show: { ...jegyzet('Ha van séta két pont között, akkor út is van: a kanyarokat kihagyod'), teljes: true } },
    ] },
    // 4
    { kicker: 'Fogalmak', title: 'Körséta és kör', steps: [
      { say: 'Ha a végén visszaérsz a kezdőpontba, körsétát tettél. Közben itt is ismétlődhet pont és él.', show: [G('k', { A: [60, 90], B: [60, 310], C: [270, 200], D: [480, 90], E: [480, 310] }, { elek: ['AB', 'AC', 'BC', 'CD', 'CE', 'DE'] }), sor('amber', '1', '<b>körséta</b>:   visszaér a kezdőpontba')] },
      { say: 'Például A, C, D, E, C, B, A. Visszaértünk, de a C ponton kétszer is átmentünk. Tehát körséta, de nem kör.',
        show: [cs('k', { el: ['AC', 'CD', 'DE', 'EC', 'CB', 'BA'], tone: 'amber', vastag: true, leir: 'körséta: A–C–D–E–C–B–A' }), sor('amber', '2', 'A–C–D–E–C–B–A:   C kétszer   ⟶   <b>nem kör</b>')] },
      { say: 'A kör ennél szigorúbb: a kezdőponton kívül semmi sem ismétlődik, és legalább három éle van. Ilyen az A, B, C, A.',
        show: [cs('k', { el: ['CD', 'DE', 'EC'], tone: 'blue', leir: 'a jobb oldali háromszög visszakékül' }), cs('k', { el: ['AB', 'BC', 'CA'], tone: 'green', leir: 'kör: A–B–C–A' }), sor('green', '3', '<b>kör</b>:   A–B–C–A   (semmi más nem ismétlődik)')] },
      { say: 'Minden kör körséta, de nem minden körséta kör.', show: { ...jegyzet('Minden kör körséta, de fordítva nem igaz!'), teljes: true } },
    ] },
    // 5
    { kicker: 'Komplementer', title: 'A komplementer gráf', steps: [
      { say: 'Öt pont, négy él. Ez a G gráf.', show: G('g', OT, { elek: ['AB', 'BC', 'CD', 'DE'] }) },
      { say: 'A komplementer gráfban ugyanezek a pontok vannak, de pontosan azok vannak összekötve, akik eddig nem voltak. Rajzoljuk be pirossal!',
        show: [cs('g', { el: ['AC', 'AD', 'AE', 'BD', 'BE', 'CE'], tone: 'red', leir: 'a hiányzó hat él pirossal' }), sor('red', '1', 'komplementer:   ami eddig <b>nem</b> volt összekötve')] },
      { say: 'A kettő együtt a teljes gráf. Ötpontú teljes gráfnak 10 éle van: 4 meg 6, az 10.', show: sor('blue', '2', `együtt a teljes gráf:   4 + 6 = 10 = ${alatt(5, 2)}`) },
      { say: 'Ezért a komplementer éleinek száma: n-szer n mínusz 1 per 2, mínusz az eredeti élek száma.', show: { ...valasz(`a komplementer éleinek száma:   ${tort('n(n − 1)', '2')} − e`), teljes: true } },
    ] },
    // 6
    { kicker: 'Komplementer', title: 'Mire jó a komplementer?', steps: [
      { say: 'A fokszámok is kiegészítik egymást. Egy pontból összesen n mínusz 1 él indulhat. Ha d már megvan, a komplementerben n mínusz 1 mínusz d marad.', show: sor('blue', '1', 'fokszám a komplementerben:   (n − 1) − d') },
      { say: 'Bajnokságnál ez nagyon hasznos: ha a gráf a lejátszott meccseket mutatja, a komplementere a hátralévőket.', show: kiemelt('green', 'Bajnokság', 'G: <b>lejátszott</b> mérkőzések      ⟷      komplementer: <b>hátralévő</b> mérkőzések') },
      { say: 'És akkor is, ha nagyok a fokszámok. Hat pont, és a fokszámok 5, 4, 4, 4, 4, 3? A komplementerben 0, 1, 1, 1, 1, 2. Ezt sokkal könnyebb lerajzolni!', show: sor('purple', '2', '5, 4, 4, 4, 4, 3      ⟶      0, 1, 1, 1, 1, 2') },
      { say: 'Nagy fokszámok esetén tehát rajzold le előbb a komplementert!', show: jegyzet('Nagy fokszámok ⟶ rajzold le a komplementert!') },
    ] },
    // 7
    { kicker: 'Izomorf', title: 'Ugyanaz a gráf, másképp rajzolva', steps: [
      { say: 'Ez egy négyzet: A, B, C, D, négy éllel.', show: G('i', { A: [130, 70], B: [430, 70], C: [430, 330], D: [130, 330] }, { elek: ['AB', 'BC', 'CD', 'DA'] }) },
      { say: 'Most kicserélem B és C helyét. Egész másképp néz ki, két él keresztezi egymást. De ugyanazok vannak összekötve!',
        show: [cs('i', { mozog: { B: [430, 330], C: [430, 70] }, leir: 'B és C helyet cserél, az élek velük mozognak' }), sor('blue', '1', 'ugyanazok a kapcsolatok, más rajz')] },
      { say: 'Két gráf izomorf, ha a pontjaik úgy párosíthatók, hogy az összekötött pontokból összekötött pontok lesznek.', show: { ...kiemelt('purple', 'Izomorf gráfok', 'A pontjaik párosíthatók úgy, hogy az <b>élek élekbe</b> mennek át. Ugyanaz a szerkezet, legfeljebb a rajz és a nevek mások.'), teljes: true } },
    ] },
    // 8
    { kicker: 'Izomorf', title: 'Egyforma fokszámok, mégsem izomorfak', steps: [
      { say: 'Ha két gráf izomorf, akkor ugyanannyi a pontjuk, az élük, és ugyanazok a fokszámaik. De visszafelé ez nem igaz!', show: [G('h', HAT, { elek: ['AB', 'BC', 'CD', 'DE', 'EF', 'FA'] }), sor('blue', '1', 'hatszög:   minden fokszám 2')] },
      { say: 'Itt a hatszög. Átalakítom két háromszöggé: A, B, C és D, E, F. Minden fokszám megint 2, és 6 él van.',
        show: [cs('h', { torol: ['CD', 'FA'], el: ['CA', 'FD'], tone: 'red', leir: 'CD és FA törlése, CA és FD berajzolása: két háromszög' }), sor('red', '2', 'két háromszög:   minden fokszám 2')] },
      { say: 'A hatszög összefüggő, a két háromszög nem. Tehát nem izomorfak.', show: { ...valasz('az egyik összefüggő, a másik nem  ⟶  <b>nem izomorfak</b>'), teljes: true } },
      { say: 'Ha tehát azt kell megmutatnod, hogy két gráf nem izomorf, keress olyan tulajdonságot, amiben különböznek!', show: { ...jegyzet('Nem izomorf? Keress eltérést: élszám, fokszámok, kör hossza, összefüggőség'), teljes: true } },
    ] },
    // 9
    { kicker: 'Fokszámok', title: 'Van ilyen gráf? 3, 3, 3, 1', steps: [
      { say: 'Van-e olyan négypontú egyszerű gráf, amelyben a fokszámok 3, 3, 3 és 1? Az összeg 10, páros. Eddig tehát semmi baj.', show: [G('f', { A: [130, 70], B: [430, 70], C: [430, 330], D: [130, 330] }, { fok: true }), sor('green', '1', '3 + 3 + 3 + 1 = 10, páros')] },
      { say: 'De négy pontnál a 3-as azt jelenti: mindenkivel össze van kötve. A, B és C is ilyen. Rajzoljuk be!', show: [cs('f', { el: ['AB', 'AC', 'AD', 'BC', 'BD', 'CD'], tone: 'blue' }), sor('blue', '2', 'A, B, C mindenkivel össze van kötve')] },
      { say: 'Ekkor viszont D is mind a hárommal össze van kötve, tehát a fokszáma 3, nem pedig 1. Ellentmondás, ilyen gráf nincs!', show: [cs('f', { pont: ['D'], tone: 'red' }), sor('red', '3', 'D foka is 3, nem 1   ⟶   <b>ellentmondás</b>')] },
      { say: 'A páros összeg tehát szükséges, de nem elég.', show: { ...jegyzet('A páros összeg szükséges, de nem elég!'), teljes: true } },
    ] },
    // 10
    { kicker: '1. feladat', title: 'A videó eleji fejtörő: bejárás', steps: [
      { say: 'És itt a videó eleji ábra, ahogy az érettségin szerepelt! Hányféleképpen járható be ez a gráf, ha minden élén pontosan egyszer kell végigmenni?', pause: 5,
        show: [G('b', HAZ, { elek: HAZ_EL }), feladat(1, 2, '2023. október · 5. c)', 4, 'Hányféleképpen járható be az ábrán látható ABCDE ötpontú gráf, ha <b>mindegyik élén pontosan egyszer</b> kell végighaladnunk? (A bejárás kezdőpontja a gráf egyik csúcsa.)'), SZUNET().show] },
      { say: 'Nézd a fokszámokat! A, C és D foka 2, de B és E foka 3. Egy páratlan fokú pontból nem tudsz mindig ki-be járni, ezért ott kell kezdeni vagy befejezni.', show: cs('b', { fok: true, pont: ['B', 'E'], tone: 'red', leir: 'fokszámok; a két páratlan fokú pont, B és E piros' }) },
      { say: 'Tehát aki B-ből indul, E-be érkezik, és fordítva.', show: { ...sor('red', '1', 'B és E foka páratlan (3)   ⟶   az egyikből indulok, a másikba érkezem'), teljes: true } },
    ] },
    // 11
    { kicker: '1. feladat', title: '1. megoldás: számoljuk meg!', steps: [
      { say: 'Induljunk B-ből! Háromféleképpen juthatok E-be: a C és D felé, az átlón, vagy az A ponton át.', show: [G('b', HAZ, { elek: HAZ_EL }), sor('blue', '1', 'B-ből E-be 3 ág:   C–D,   átló,   A')] },
      { say: 'Mondjuk a C, D felé mentem. E-ből vissza kell mennem B-be, ez a maradék két ágból 2 lehetőség. Az utolsó ág pedig visszavisz E-be.',
        show: [cs('b', { el: ['BC', 'CD', 'DE', 'EB', 'BA', 'AE'], tone: 'red', vastag: true, leir: 'egy bejárás: B–C–D–E–B–A–E' }), sor('blue', '2', 'E-ből vissza 2 ág, aztán már csak 1')] },
      { say: 'B-ből indulva 3-szor 2-szer 1, az 6. E-ből indulva ugyanennyi.', show: sor('green', '3', 'B-ből:   3 · 2 · 1 = 6,      E-ből:   6') },
      { say: 'Összesen 12 bejárás van. Sikerült legalább egyet megtalálnod?', show: { ...valasz('6 + 6 = <b>12</b> bejárás'), teljes: true } },
      { say: 'Pont jár azért is, ha leírod, miért nem lehet A-ból, C-ből vagy D-ből indulni.', show: { ...pontok('indulópontok 1 + az ágak 1 + a B-ből induló bejárások 1 + végeredmény 1'), teljes: true } },
    ] },
    // 12
    { kicker: '2. feladat', title: 'Két teljes gráf', steps: [
      { say: 'Egy k pontú és egy 2k pontú teljes gráfnak összesen 697 éle van. Mennyi a k?', show: feladat(2, 2, '2024. május · 9. a)', 5, 'Egy <b>k</b> és egy <b>2k</b> pontú teljes gráfnak összesen <b>697</b> éle van. Határozza meg k értékét!') },
      SZUNET(),
      { say: 'Felírjuk a két élszámot, és összeadjuk.', show: sor('blue', '1', `${tort('k(k − 1)', '2')} + ${tort('2k(2k − 1)', '2')} = 697`) },
      { say: 'Kettővel szorzunk és rendezünk: 5k négyzet mínusz 3k mínusz 1394 egyenlő nulla.', show: sor('purple', '2', '5k<sup>2</sup> − 3k − 1394 = 0      ⟶      k = 17   vagy   k = −16,4') },
      { say: 'A k pozitív egész, tehát 17. Ellenőrzés: 136 meg 561, az 697.', show: valasz('<b>k = 17</b>      (136 + 561 = 697 ✓)') },
    ] },
    // 13
    { kicker: '3. feladat', title: 'Függvények fagráfja', steps: [
      { say: 'Négy függvény egy gráf négy pontja. Kettőt akkor kötünk össze, ha van közös zérushelyük. A p elsőfokú, x meg c. Hányféleképpen választható a c úgy, hogy a gráf fa legyen?',
        show: feladat(3, 3, '2020. október · 5. c)', 5, 'Egy négypontú gráf csúcsai a <b>k, m, n, p</b> függvények; két csúcsot akkor kötünk össze, ha a két függvénynek van <b>közös zérushelye</b>. k zérushelyei −5 és 3, m zérushelyei 3 és −3, n zérushelyei 5 és −5, és p(x) = x + c. Hányféleképpen választható meg c értéke úgy, hogy a gráf <b>fagráf</b> legyen?') },
      SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Segítség: előbb rajzold le a k, m, n pontokat!'),
    ] },
    // 14
    { kicker: '3. feladat', title: '3. megoldás: hová kapcsolódhat a p?', steps: [
      { say: 'K és m közös zérushelye a 3, k és n közös zérushelye a mínusz 5. M és n között nincs közös.',
        show: [G('p', { k: [280, 70], m: [100, 230], n: [460, 230], p: [280, 350] }, { rejtve: ['p'] }), cs('p', { el: ['km', 'kn'] }), sor('blue', '1', 'k–m: a 3 miatt,      k–n: a −5 miatt')] },
      { say: 'Egy négypontú fának 3 éle van, kettő már megvan. A p-nek tehát pontosan egy éle kell, hogy legyen.', show: [cs('p', { mutat: ['p'] }), sor('purple', '2', 'a fához p-nek <b>pontosan egy</b> éle kell')] },
      { say: 'P egyetlen zérushelye mínusz c. Ha ez 3 volna, k-val és m-mel is össze lenne kötve, és kör keletkezne. Ha mínusz 5, akkor k-val és n-nel, az is kör.',
        show: sor('red', '✗', 'p zérushelye 3 vagy −5:   két él, <b>kör</b> keletkezik') },
      { say: 'Ha mínusz 3, akkor csak m-mel van összekötve. Ha 5, akkor csak n-nel. Mindkettő jó!', show: [cs('p', { el: ['mp'], tone: 'green' }), cs('p', { el: ['np'], tone: 'green', szagg: true }), sor('green', '✓', 'p zérushelye −3 (csak m),   vagy 5 (csak n)')] },
      { say: 'Tehát c kétféle lehet: 3 vagy mínusz 5.', show: { ...valasz('<b>kétféleképpen</b>:   c = 3   vagy   c = −5'), teljes: true } },
    ] },
    // 15
    { kicker: '4. feladat', title: 'Lehetséges-e 23 mérkőzés után?', steps: [
      { say: 'Kilenc versenyző körmérkőzést játszik. Eddig 23 mérkőzés volt. Lehetséges-e, hogy Balázs és Attila még csak egymás ellen játszott?',
        show: feladat(4, 2, '2026. május · 6. c)', 4, 'Egy tollaslabda-bajnokságban 9 versenyző indult, köztük Balázs és Attila. Bármely két versenyző pontosan egyszer játszik egymás ellen. Január végéig <b>23 mérkőzésre</b> került sor. Lehetséges-e, hogy <b>Balázs és Attila</b> január végéig még <b>csak az egymás elleni</b> mérkőzésüket játszották le?') },
      SZUNET(),
      { say: 'Tegyük fel, hogy igen! Akkor a többi 22 mérkőzést a másik hét ember játszotta egymás között.', show: sor('blue', '1', 'tegyük fel, hogy igen   ⟶   a többi 22 mérkőzés 7 ember között volt') },
      { say: 'Hét ember között legfeljebb 7 alatt a 2, vagyis 21 mérkőzés lehet.', show: sor('red', '2', `7 ember között legfeljebb ${alatt(7, 2)} = 21 mérkőzés   &lt;   22`) },
      { say: 'Ez ellentmondás, tehát nem lehetséges.', show: valasz('<b>nem lehetséges</b>') },
    ] },
    // 16
    { kicker: '4. feladat', title: 'Ugyanez a komplementerrel', steps: [
      { say: 'Nézzük a hátralévő mérkőzések gráfját, vagyis a komplementert!', show: kiemelt('purple', 'Másik megoldás', 'nézzük a <b>hátralévő</b> mérkőzéseket') },
      { say: 'Összesen 9 alatt a 2, azaz 36 mérkőzés lesz. 23 után még 13 van hátra.', show: sor('blue', '1', `hátravan:   ${alatt(9, 2)} − 23 = 36 − 23 = 13`) },
      { say: 'De ha Balázs és Attila csak egymással játszott, akkor mindkettőjüknek 7-7 meccse hiányzik. Ez legalább 14.', show: sor('red', '2', 'Balázs 7 + Attila 7 = 14 hátralévő mérkőzés kellene') },
      { say: '14 nagyobb, mint 13, tehát nem lehetséges. Mindkét megoldás 4 pontot ér.', show: valasz('14 &gt; 13   ⟶   <b>nem lehetséges</b>') },
    ] },
    // 17
    { kicker: 'Vizsgatipp', title: 'Hogyan indokolj?', steps: [
      { say: 'Ha a válasz igen, elég egyetlen példa: rajzold le a gráfot!', show: sor('green', '1', '„lehetséges”  ⟶  egy jó <b>példa</b> elég') },
      { say: 'Ha a válasz nem, akkor minden esetet ki kell zárnod. Kezdd így: tegyük fel, hogy létezik ilyen. Aztán juss ellentmondásra!', show: sor('red', '2', '„nem lehetséges”  ⟶  tegyük fel, hogy igen… <b>ellentmondás</b>') },
      { say: 'Néhány elrontott próbálkozás nem bizonyítás! Attól még lehetne egy hetedik rajz, ami jó.', show: sor('amber', '3', 'néhány rossz próba <b>nem bizonyítás</b>') },
      { say: 'És mindig írd oda, melyik tételt használtad, például hogy az n pontú fának n mínusz 1 éle van.', show: jegyzet('Nevezd meg a felhasznált tételt!') },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Sétában bármi ismétlődhet, útban egyik pont sem. A kör visszaér, és közben semmit sem ismétel.', show: sor('blue', '1', 'séta: bármi ismétlődhet;   út: semmi;   kör: zárt út') },
      { say: 'A komplementerben az van összekötve, ami eddig nem. Bajnokságnál ezek a hátralévő meccsek.', show: sor('red', '2', `komplementer:   ${tort('n(n − 1)', '2')} − e él,   fokszám (n − 1) − d`) },
      { say: 'Izomorf gráfoknál ugyanazok a fokszámok, de ez önmagában nem elég.', show: sor('purple', '3', 'izomorf ⟶ egyforma fokszámok,   de fordítva nem igaz') },
      { say: 'Ma 18 pontnyi emelt feladatot oldottunk meg. A következő videóban bizonyítunk. Ügyes voltál, szia!', show: eredmeny('Ez 18 pont volt! Jöhetnek a bizonyítások! 💪') },
    ] },
  ],
};
