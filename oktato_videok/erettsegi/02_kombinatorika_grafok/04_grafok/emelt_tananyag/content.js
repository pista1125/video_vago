// Érettségi · 2. Kombinatorika és gráfok · 2.4 Gráfok · EMELT SZINTŰ KIEGÉSZÍTŐ (tananyag + feladatok)
// Forrás: skillup-academy …/graduation/topics/02-kombinatorika-grafok/04-grafok (emelt rész).
// Az érettségi feladatok a ../emelt_feladatmegoldas videóban, a bizonyítások a 05_graf_bizonyitasok mappában vannak.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 13.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, alatt, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const G = (id, pontok, o) => ({ t: 'graf', id, w: 560, h: 400, bal: true, r: 30, pontok, ...o });
const OT = A.kor('ABCDE', 270, 195, 200, 150);
const HAT = A.kor('ABCDEF', 270, 190, 200, 145);
const telj = (e) => ({ ...e, teljes: true });

module.exports = {
  id: 'erettsegi_2_4_emelt_grafok',
  course: 'Érettségi · Emelt szint · 2. Kombinatorika és gráfok',
  lesson: 'Gráfok emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a gráfok emelt szintű kiegészítője.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Hat ember van egy társaságban, és mindenki pontosan négy másikat ismer. Hány ismeretség van köztük? És le tudod rajzolni az ismeretségi hálót?',
      show: [{ t: 'emojik', e: ['👩', '👨', '👧', '👦', '👵', '👴'], at: 0.1 }, { t: 'iras', text: 'mindenki 4-et ismer', at: 0.45 }] },
    { say: 'Próbáld ki most egy papíron! Ha belegabalyodsz, ne aggódj: a videó közben megmutatom, hogyan lesz könnyű.',
      show: [{ t: 'emoji', e: '✏️', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.55 }] },
    { say: 'Ma ezekről lesz szó: séta, út és kör, a komplementer gráf, az izomorf gráfok, és hogy hogyan indokolj.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Séta, út, kör', szo: 'séta' }, { html: 'Komplementer gráf', szo: 'komplementer' },
        { html: 'Izomorf gráfok', szo: 'izomorf' }, { html: 'Hogyan indokolj?', szo: 'indokolj' }] } },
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
      { say: 'A feladatok pedig szinte mindig indoklást kérnek: miért lehetséges, vagy miért nem. Az érettségi feladatokat a feladatmegoldó videóban oldjuk meg, a tételek bizonyítása pedig a 2.5-ös videóban jön.', show: sor('amber', '3', '„Lehetséges-e?”  ⟶  <b>indoklás</b> vagy ellenpélda') },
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
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: mindenki négyet ismer', steps: [
      { say: 'És itt a videó eleji kérdés! Hat ember, mindenki négy másikat ismer. Az ismeretségek száma a fokszámok összegének fele: 6-szor 4 per 2, az 12.', show: [G('f', HAT, { h: 400 }), sor('blue', '1', `ismeretségek:   ${tort('6 · 4', '2')} = 12`)] },
      { say: 'Lerajzolni már nehezebb. Nézzük inkább a komplementert, vagyis azt, hogy ki kit nem ismer! Mindenki 5 mínusz 4, vagyis egyetlen embert nem ismer.', show: sor('red', '2', 'komplementer:   mindenki (6 − 1) − 4 = <b>1</b> embert nem ismer') },
      { say: 'Ez három pár! Például A nem ismeri D-t, B nem ismeri E-t, C nem ismeri F-et.', show: cs('f', { el: ['AD', 'BE', 'CF'], tone: 'red', szagg: true, leir: 'a három szaggatott piros él: AD, BE, CF – ők nem ismerik egymást' }) },
      { say: 'Minden más pár ismeri egymást. Ez a 12 kék él, és kész a rajz!', show: [cs('f', { el: ['AB', 'AC', 'AE', 'AF', 'BC', 'BD', 'BF', 'CD', 'CE', 'DE', 'DF', 'EF'], tone: 'blue', leir: 'a többi 12 él kék' }), telj(valasz('12 ismeretség;   a komplementer: <b>három pár</b>'))] },
      { say: 'És akárhogy választod a párokat, mindig ugyanilyen szerkezetű hálót kapsz. Ezt hívjuk majd izomorfnak.', show: telj(jegyzet('Akármelyik három párt választod, ugyanaz a szerkezet jön ki')) },
    ] },
    // 8
    { kicker: 'Izomorf', title: 'Ugyanaz a gráf, másképp rajzolva', steps: [
      { say: 'Ez egy négyzet: A, B, C, D, négy éllel.', show: G('i', { A: [130, 70], B: [430, 70], C: [430, 330], D: [130, 330] }, { elek: ['AB', 'BC', 'CD', 'DA'] }) },
      { say: 'Most kicserélem B és C helyét. Egész másképp néz ki, két él keresztezi egymást. De ugyanazok vannak összekötve!',
        show: [cs('i', { mozog: { B: [430, 330], C: [430, 70] }, leir: 'B és C helyet cserél, az élek velük mozognak' }), sor('blue', '1', 'ugyanazok a kapcsolatok, más rajz')] },
      { say: 'Két gráf izomorf, ha a pontjaik úgy párosíthatók, hogy az összekötött pontokból összekötött pontok lesznek.', show: { ...kiemelt('purple', 'Izomorf gráfok', 'A pontjaik párosíthatók úgy, hogy az <b>élek élekbe</b> mennek át. Ugyanaz a szerkezet, legfeljebb a rajz és a nevek mások.'), teljes: true } },
    ] },
    // 9
    { kicker: 'Izomorf', title: 'Egyforma fokszámok, mégsem izomorfak', steps: [
      { say: 'Ha két gráf izomorf, akkor ugyanannyi a pontjuk, az élük, és ugyanazok a fokszámaik. De visszafelé ez nem igaz!', show: [G('h', HAT, { elek: ['AB', 'BC', 'CD', 'DE', 'EF', 'FA'] }), sor('blue', '1', 'hatszög:   minden fokszám 2')] },
      { say: 'Itt a hatszög. Átalakítom két háromszöggé: A, B, C és D, E, F. Minden fokszám megint 2, és 6 él van.',
        show: [cs('h', { torol: ['CD', 'FA'], el: ['CA', 'FD'], tone: 'red', leir: 'CD és FA törlése, CA és FD berajzolása: két háromszög' }), sor('red', '2', 'két háromszög:   minden fokszám 2')] },
      { say: 'A hatszög összefüggő, a két háromszög nem. Tehát nem izomorfak.', show: { ...valasz('az egyik összefüggő, a másik nem  ⟶  <b>nem izomorfak</b>'), teljes: true } },
      { say: 'Ha tehát azt kell megmutatnod, hogy két gráf nem izomorf, keress olyan tulajdonságot, amiben különböznek!', show: { ...jegyzet('Nem izomorf? Keress eltérést: élszám, fokszámok, kör hossza, összefüggőség'), teljes: true } },
    ] },
    // 10
    { kicker: 'Fokszámok', title: 'Van ilyen gráf? 3, 3, 3, 1', steps: [
      { say: 'Van-e olyan négypontú egyszerű gráf, amelyben a fokszámok 3, 3, 3 és 1? Az összeg 10, páros. Eddig tehát semmi baj.', show: [G('f', { A: [130, 70], B: [430, 70], C: [430, 330], D: [130, 330] }, { fok: true }), sor('green', '1', '3 + 3 + 3 + 1 = 10, páros')] },
      { say: 'De négy pontnál a 3-as azt jelenti: mindenkivel össze van kötve. A, B és C is ilyen. Rajzoljuk be!', show: [cs('f', { el: ['AB', 'AC', 'AD', 'BC', 'BD', 'CD'], tone: 'blue' }), sor('blue', '2', 'A, B, C mindenkivel össze van kötve')] },
      { say: 'Ekkor viszont D is mind a hárommal össze van kötve, tehát a fokszáma 3, nem pedig 1. Ellentmondás, ilyen gráf nincs!', show: [cs('f', { pont: ['D'], tone: 'red' }), sor('red', '3', 'D foka is 3, nem 1   ⟶   <b>ellentmondás</b>')] },
      { say: 'A páros összeg tehát szükséges, de nem elég.', show: { ...jegyzet('A páros összeg szükséges, de nem elég!'), teljes: true } },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Két rövid kérdés. Az első: egy 8 pontú egyszerű gráfnak 20 éle van. Hány éle van a komplementerének?', show: sor('blue', '1', '8 pontú gráf, 20 él:   hány éle van a komplementernek?') },
      { say: 'A második: hét ember, mindenki pontosan öt másikat ismer. Lehetséges ez?', show: sor('purple', '2', '7 ember, mindenki pontosan 5 másikat ismer:   lehetséges?') },
      SZUNET(),
      { say: 'Az első: a 8 pontú teljes gráfnak 28 éle van, tehát a komplementernek 28 mínusz 20, vagyis 8.', show: valasz(`1.   ${alatt(8, 2)} − 20 = 28 − 20 = <b>8</b> él`) },
      { say: 'A második: a komplementerben mindenki pontosan egy embert nem ismer, vagyis a hét ember párokba állna. De hét embert nem lehet párokba állítani! Nem lehetséges. A fokszámösszeg is ezt mondja: 7-szer 5, az 35, páratlan.', show: valasz('2.   7 embert nem lehet párokba állítani (35 is páratlan)   ⟶   <b>nem lehetséges</b>') },
    ] },
    // 12
    { kicker: 'Vizsgatipp', title: 'Hogyan indokolj?', steps: [
      { say: 'Ha a válasz igen, elég egyetlen példa: rajzold le a gráfot!', show: sor('green', '1', '„lehetséges”  ⟶  egy jó <b>példa</b> elég') },
      { say: 'Ha a válasz nem, akkor minden esetet ki kell zárnod. Kezdd így: tegyük fel, hogy létezik ilyen. Aztán juss ellentmondásra!', show: sor('red', '2', '„nem lehetséges”  ⟶  tegyük fel, hogy igen… <b>ellentmondás</b>') },
      { say: 'Néhány elrontott próbálkozás nem bizonyítás! Attól még lehetne egy hetedik rajz, ami jó.', show: sor('amber', '3', 'néhány rossz próba <b>nem bizonyítás</b>') },
      { say: 'És mindig írd oda, melyik tételt használtad, például hogy az n pontú fának n mínusz 1 éle van.', show: jegyzet('Nevezd meg a felhasznált tételt!') },
    ] },
    // 13
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Sétában bármi ismétlődhet, útban egyik pont sem. A kör visszaér, és közben semmit sem ismétel.', show: sor('blue', '1', 'séta: bármi ismétlődhet;   út: semmi;   kör: zárt út') },
      { say: 'A komplementerben az van összekötve, ami eddig nem. Bajnokságnál ezek a hátralévő meccsek.', show: sor('red', '2', `komplementer:   ${tort('n(n − 1)', '2')} − e él,   fokszám (n − 1) − d`) },
      { say: 'Izomorf gráfoknál ugyanazok a fokszámok, de ez önmagában nem elég.', show: sor('purple', '3', 'izomorf ⟶ egyforma fokszámok,   de fordítva nem igaz') },
      { say: 'A feladatmegoldó videóban mindezt nyolc érettségi feladaton gyakoroljuk, a bizonyítások pedig a 2.5-ös videóban jönnek. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
