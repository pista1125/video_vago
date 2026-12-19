// Érettségi · 2. Kombinatorika és gráfok · 2.4–2.5 Gráfok és bizonyítások · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok, a pontozás a javítási-értékelési útmutatókból. Párja: ../emelt_tananyag és ../../04_grafok/emelt_tananyag.
// Hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, alatt, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const G = (id, pontok, o) => ({ t: 'graf', id, w: 560, h: 400, bal: true, r: 30, pontok, ...o });
// 2020. május 3.: négyzet, minden oldalán egy háromszöggel
const CSILLAG = { A: [190, 150], D: [370, 150], C: [370, 310], B: [190, 310], H: [280, 34], E: [44, 230], G: [516, 230], F: [280, 426] };
const CS_EL = ['AB', 'BC', 'CD', 'DA', 'AH', 'DH', 'DG', 'CG', 'CF', 'BF', 'BE', 'AE'];
const HAT = A.kor('ABCDEF', 270, 190, 200, 145);

module.exports = {
  id: 'erettsegi_2_5_emelt_graf_bizonyitasok_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 2. Kombinatorika és gráfok',
  lesson: 'Gráfok és bizonyítások – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Öt emelt szintű gráfos feladatot oldunk meg együtt, összesen 29 pontért. Mindegyikben indokolni kell!', show: { t: 'nev', at: 0.1 } },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül. A gráfot mindig rajzold le, úgy sokkal könnyebb!', show: { t: 'emoji', e: '⏸️', at: 0.15 } },
    { say: 'Lesz színezett gráf, egy állítás és a megfordítása, kézfogások, és két pingpongos feladat is.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Színezett gráf', szo: 'színezett' }, { html: 'Állítás és megfordítása', szo: 'megfordítása' },
        { html: 'Kézfogások', szo: 'kézfogások' }, { html: 'Két bajnokság', szo: 'pingpongos' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 2.4–2.5', title: 'Gráfok és bizonyítások – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Egyszínű kör', steps: [
      { say: 'A gráf 9 élét kékre, 3 élét zöldre színezzük. Igazold, hogy bárhogyan is színezünk, mindig lesz egyszínű kör!', pause: 5,
        show: [G('g', CSILLAG, { elek: CS_EL, h: 460 }), feladat(1, 2, '2020. május · 3. c)', 3, 'A nyolcpontú gráf <b>9 élét kékre, 3 élét pedig zöldre</b> színezzük. <b>Igazolja</b>, hogy bármelyik ilyen színezésnél lesz a gráfban <b>egyszínű</b> (gráfelméleti) <b>kör</b>!'), SZUNET().show] },
      { say: 'Az első megoldás: négy háromszög van az ábrán, és nincs közös élük.', show: [cs('g', { el: ['AD', 'DH', 'HA'], tone: 'purple' }), cs('g', { el: ['DC', 'CG', 'GD'], tone: 'amber' }), cs('g', { el: ['CB', 'BF', 'FC'], tone: 'cyan' }), cs('g', { el: ['BA', 'AE', 'EB'], tone: 'red', leir: 'a négy háromszög négy színnel kiemelve' }), sor('purple', '1', '4 háromszög, <b>közös él nélkül</b>')] },
      { say: 'A 3 zöld él legfeljebb három háromszögbe jut. Marad legalább egy, amelynek minden éle kék. Ez egyszínű kör!', show: valasz('3 zöld él  ⟶  marad egy <b>csupa kék</b> háromszög ∎') },
    ] },
    // 3
    { kicker: '1. feladat', title: 'Egy másik bizonyítás', steps: [
      { say: 'Van egy másik út is, és ez a színezés elhelyezkedését egyáltalán nem használja.', show: kiemelt('blue', 'Amit tudunk', 'Ha egy n pontú gráfban <b>nincs kör</b>, akkor legfeljebb <b>n − 1</b> éle van.') },
      { say: 'A kék élek gráfjának legfeljebb 8 pontja van. Ha nem lenne benne kör, legfeljebb 7 éle lehetne.', show: sor('blue', '1', '8 pont, kör nélkül:   legfeljebb 7 él') },
      { say: 'De 9 kék él van, tehát biztosan van benne kör.', show: valasz('9 kék él &gt; 7   ⟶   van <b>kék kör</b> ∎') },
      { say: 'Mindkét megoldás teljes értékű, 3 pont. Az n mínusz 1-es tételt érdemes mindig kéznél tartani!', show: jegyzet('Sok él ⟶ van kör: n pontnál n él már elég hozzá') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Egy állítás és a megfordítása', steps: [
      { say: 'Kilencpontú, összefüggő, egyszerű gráfokról beszélünk. Az állítás: ha minden pont fokszáma legalább 2, akkor a gráfban van kör. Igaz vagy hamis? És mi a helyzet a megfordításával?',
        show: feladat(2, 2, '2026. május · 6. a), b)', 6, 'Ha egy (kilencpontú, összefüggő, egyszerű) gráfban <b>minden pont fokszáma legalább 2</b>, akkor a gráfban <b>van kör</b>. <b>a)</b> Döntse el, hogy az állítás igaz vagy hamis! Válaszát indokolja! <b>b)</b> Fogalmazza meg az állítás <b>megfordítását</b>, és döntse el, hogy igaz vagy hamis! Válaszát indokolja!') },
      SZUNET(),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. a) Az állítás igaz', steps: [
      { say: 'Az állítás igaz. Tegyük fel, hogy nincs benne kör! Akkor ez az összefüggő gráf fa.', show: sor('blue', '1', 'tegyük fel, hogy nincs kör   ⟶   összefüggő és körmentes:   <b>fa</b>') },
      { say: 'De minden fának van 1 fokú pontja, levele. Itt viszont minden fokszám legalább 2. Ellentmondás!', show: sor('red', '2', 'a fának van 1 fokú pontja,   itt <b>nincs</b>   ⟶   ellentmondás') },
      { say: 'Tehát van benne kör.', show: valasz('az állítás <b>igaz</b> ∎') },
      { say: 'Számolással is megy: a fokszámok összege legalább 18, tehát legalább 9 él van. Egy kilencpontú fának viszont csak 8 éle van.', show: sor('purple', '🔁', 'másképp:   fokszámösszeg ≥ 9 · 2 = 18   ⟶   legalább 9 él,   a fának csak 8 van') },
      { say: 'A válasz 1 pont, az indoklás 2.', show: pontok('válasz 1 + indoklás 2') },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. b) A megfordítás hamis', steps: [
      { say: 'A megfordításban a feltétel és a következmény helyet cserél: ha a gráfban van kör, akkor minden pont fokszáma legalább 2.', show: { ...kiemelt('blue', 'A megfordítás', 'Ha egy ilyen gráfban <b>van kör</b>, akkor <b>minden pontjának fokszáma legalább 2</b>.'), teljes: true } },
      { say: 'Ez hamis. Elég egyetlen ellenpélda! Rajzolok egy háromszöget, abban van kör.',
        show: [G('e', { A: [60, 70], B: [60, 270], C: [170, 170], D: [270, 70], E: [270, 170], F: [270, 270], H: [390, 170], I: [500, 80], J: [500, 260] }, { h: 340, r: 27 }), cs('e', { el: ['AB', 'BC', 'CA'], tone: 'green' })] },
      { say: 'A többi pontot pedig úgy kötöm hozzá, hogy összefüggő legyen. Kilenc pont, van benne kör, de van 1 fokú pontja is.',
        show: [cs('e', { el: ['CD', 'CE', 'CF', 'EH', 'HI', 'HJ'], leir: 'a többi hat pont hozzákapcsolása' }), cs('e', { pont: ['D', 'F', 'I', 'J'], tone: 'red', leir: 'az 1 fokú pontok pirosak' }), sor('red', '!', 'van kör, de D, F, I, J foka <b>1</b>')] },
      { say: 'A megfordítás tehát hamis. Egy pont a megfordítás kimondása, egy a válasz, és egy az ellenpélda.', show: [{ ...valasz('a megfordítás <b>hamis</b>'), teljes: true }, { ...pontok('megfordítás 1 + válasz 1 + ellenpélda 1'), teljes: true }] },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Hány kézfogás történhetett?', steps: [
      { say: 'Hat ember van az öltözőben, néhányan már kezet fogtak. Mindenkitől megkérdezzük, hány emberrel fogott kezet. A válaszok között öt különböző érték van. Hány kézfogás történhetett összesen?',
        show: feladat(3, 3, '2024. május · 9. c)', 6, 'Az öltözőben hatan vannak, akik közül néhányan már kezet fogtak egymással. Mind a hat embertől megkérdeztük, hogy eddig hány másik emberrel fogott kezet. A válaszok között van <b>öt különböző érték</b>. <b>Hány kézfogás</b> történhetett eddig összesen?') },
      SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Segítség: lehet egyszerre 0 és 5 is a válaszok között?'),
      { say: 'Hat pont, a fokszám 0-tól 5-ig bármi lehet. De a 0 és az 5 nem fordulhat elő egyszerre, ezt az előző videóban bizonyítottuk. Tehát az öt különböző érték vagy 0, 1, 2, 3, 4, vagy 1, 2, 3, 4, 5.',
        show: sor('blue', '1', '0 és 5 együtt nem lehet   ⟶   <b>0, 1, 2, 3, 4</b>   vagy   <b>1, 2, 3, 4, 5</b>') },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: mennyi a hatodik fokszám?', steps: [
      { say: 'Első eset: 0, 1, 2, 3, 4, és egy x. A pontokba a fokszámokat írtam. A 4-es a 0-son kívül mindenkivel össze van kötve.',
        show: [G('a', A.kor('ABCDEF', 270, 170, 200, 130), { nevek: { A: '4', B: '3', C: 'x', D: '0', E: '1', F: '2' }, h: 340, leiras: 'hat pont, bennük a fokszám: 4, 3, x, 0, 1, 2' }), cs('a', { el: ['AB', 'AC', 'AE', 'AF'], tone: 'red', leir: 'a 4-es élei' }), sor('red', '1', '4-es:   mindenkivel, csak a 0-val nem')] },
      { say: 'A 3-as a 0-son és az 1-esen kívül mindenkivel. Így a 2-es megtelt, és x foka is 2.', show: [cs('a', { el: ['BC', 'BF'], tone: 'green', leir: 'a 3-as élei' }), cs('a', { pont: ['C'], tone: 'amber' }), sor('green', '2', '3-as:   a 0-val és az 1-gyel nem   ⟶   <b>x = 2</b>')] },
      { say: 'Az élek száma a fokszámok összegének fele: 12 per 2, az 6.', show: { ...valasz(`I. eset:   ${tort('0 + 1 + 2 + 3 + 4 + 2', '2')} = <b>6</b> kézfogás`), teljes: true } },
      { say: 'Második eset: 1, 2, 3, 4, 5 és x. Ugyanígy haladva x foka 3 lesz, és 18 per 2, vagyis 9 él van.', show: { ...valasz(`II. eset:   ${tort('1 + 2 + 3 + 4 + 5 + 3', '2')} = <b>9</b> kézfogás`), teljes: true } },
    ] },
    // 9
    { kicker: '3. feladat', title: 'A második eset lerajzolva', steps: [
      { say: 'Rajzoljuk le a második esetet is! Az 5-ös mindenkivel össze van kötve.',
        show: [G('b', A.kor('ABCDEF', 270, 170, 200, 130), { nevek: { A: '5', B: '4', C: '3', D: 'x', E: '2', F: '1' }, h: 340, leiras: 'hat pont, bennük a fokszám: 5, 4, 3, x, 2, 1' }), cs('b', { el: ['AB', 'AC', 'AD', 'AE', 'AF'], tone: 'red', leir: 'az 5-ös élei' }), sor('red', '1', '5-ös:   mindenkivel')] },
      { say: 'A 4-es az 1-esen kívül mindenkivel. A 3-asnak már két éle van, a harmadik csak x-hez mehet.', show: [cs('b', { el: ['BC', 'BD', 'BE'], tone: 'green', leir: 'a 4-es élei' }), cs('b', { el: ['CD'], tone: 'purple', leir: 'a 3-as harmadik éle x-hez' }), sor('green', '2', '4-es:   az 1-gyel nem,      3-as: még x-szel')] },
      { say: 'X foka tehát 3, és összesen 9 él van.', show: sor('amber', '3', '<b>x = 3</b>,   9 él') },
      { say: 'A válasz tehát: 6 vagy 9 kézfogás. Aki csak az egyik esetet írja le, a pontok nagyjából felét elveszíti.', show: { ...valasz('<b>6 vagy 9</b> kézfogás történhetett'), teljes: true } },
      { say: 'A két lehetséges számötös 2 pont, aztán esetenként 1 a hatodik fokszám, és 1 az élek száma.', show: { ...pontok('a két számötös 2 + I. eset 2 + II. eset 2'), teljes: true } },
    ] },
    // 10
    { kicker: '4. feladat', title: 'Játszott-e Dóra Fanni ellen?', steps: [
      { say: 'Hat barát pingpongbajnokságot játszik, mindenki mindenkivel egyszer. 9 mérkőzés után mindenki páratlan számú mérkőzésen van túl. András csak Bori ellen játszott, Csaba még nem játszott Ervin ellen. Játszott-e már Dóra Fanni ellen?',
        show: feladat(4, 3, '2022. május · 8. b)', 7, 'András, Bori, Csaba, Dóra, Ervin és Fanni bajnokságán mindenki mindenki ellen egy mérkőzést játszik. <b>9 mérkőzés</b> után mindegyikük <b>páratlan számú</b> mérkőzésen van túl. András az eddigi <b>egyetlen meccsét Bori ellen</b> játszotta, <b>Csaba még nem játszott Ervin ellen</b>. Játszott-e már <b>Dóra Fanni ellen</b>?') },
      SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Kezdd a fokszámok összegével!'),
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: a fokszámok', steps: [
      { say: '9 él van, tehát a fokszámok összege 18. Andrásé 1, a másik ötnek összesen 17 jut.', show: [G('p', HAT, { fok: true }), cs('p', { el: ['AB'], tone: 'red' }), sor('blue', '1', '2 · 9 = 18,      B + C + D + E + F = 17')] },
      { say: 'Mind az öt páratlan: 1, 3 vagy 5. Ha nem lenne köztük 5-ös, legfeljebb 5-ször 3, vagyis 15 jönne ki. Tehát van 5-ös.', show: sor('purple', '2', 'mind páratlan; 5-ös nélkül legfeljebb 15   ⟶   <b>van 5-ös</b>') },
      { say: '5-ös csak az lehet, aki Andrással is játszott, vagyis Bori.', show: [cs('p', { el: ['BC', 'BD', 'BE', 'BF'], tone: 'blue', pont: ['B'] }), sor('blue', '3', 'az 5-ös András ellen is játszott   ⟶   <b>Bori</b>')] },
      { say: 'Csabára, Dórára, Ervinre és Fannira 12 marad. Egyikük sem 5-ös, tehát mindegyikük foka pontosan 3.', show: { ...sor('green', '4', 'C + D + E + F = 12,   mindegyik legfeljebb 3   ⟶   <b>mindegyik 3</b>'), teljes: true } },
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás: a hiányzó él', steps: [
      { say: 'Itt tartunk. Csaba nem játszott Ervinnel és Andrással. A 3 mérkőzése tehát Bori, Dóra és Fanni ellen volt.',
        show: [G('p', HAT, { fok: true, elek: ['AB', 'BC', 'BD', 'BE', 'BF'] }), cs('p', { el: ['CD', 'CF'], tone: 'green' }), sor('green', '1', 'Csaba:   B, D, F')] },
      { say: 'Ervin ugyanígy: Bori, Dóra és Fanni.', show: [cs('p', { el: ['ED', 'EF'], tone: 'purple' }), sor('purple', '2', 'Ervin:   B, D, F')] },
      { say: 'Most nézd Dórát! Bori, Csaba, Ervin: megvan a három mérkőzése. Több nem lehet.', show: [cs('p', { pont: ['D'], tone: 'red' }), sor('red', '3', 'Dóra:   B, C, E   ⟶   <b>megvan a 3</b>')] },
      { say: 'Tehát Dóra még nem játszott Fanni ellen.', show: { ...valasz('Dóra <b>még nem játszott</b> Fanni ellen'), teljes: true } },
      { say: 'Ha csak a kész gráfot rajzolod le, indoklás nélkül, 7 helyett 4 pontot kapsz.', show: { ...jegyzet('Csak a kész gráf, indoklás nélkül: 7 helyett 4 pont'), teljes: true } },
    ] },
    // 13
    { kicker: '5. feladat', title: 'Hányat játszott Boróka?', steps: [
      { say: 'Három kétfős csapat van: Attila és Boróka, Csaba és Dóra, Emil és Fanni. Mindenki a másik két csapat mindkét tagjával játszik egyszer. Egy adott pillanatban a többi öt játékos mind különböző számú mérkőzést játszott. Hányat játszott Boróka?',
        show: feladat(5, 3, '2023. október · 6. c)', 7, 'A csapatok: <b>Attila–Boróka, Csaba–Dóra, Emil–Fanni</b>. Mindhárom csapat mindkét tagja egyszer játszik a másik két csapat mindkét tagjával (az egy csapatba tartozók nem játszanak egymás ellen). Az egyik mérkőzés után Attila megfigyelte, hogy a <b>többi öt játékos mind különböző számú</b> mérkőzést játszott eddig. <b>Hány mérkőzést játszott eddig Boróka?</b>') },
      SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Segítség: legfeljebb hány mérkőzése lehet valakinek?'),
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: ki a 4-es és ki a 0-s?', steps: [
      { say: 'Mindenkinek legfeljebb 4 ellenfele van. Öt ember, öt különböző szám: 0, 1, 2, 3 és 4, mindegyik pontosan egyszer.',
        show: [G('q', { A: [90, 130], B: [90, 280], C: [280, 60], D: [280, 310], E: [470, 130], F: [470, 280] }, { fok: true, leiras: 'A–B, C–D, E–F csapattársak egymás alatt' }), sor('blue', '1', 'legfeljebb 4 meccs   ⟶   <b>0, 1, 2, 3, 4</b> mind egyszer')] },
      { say: 'Aki 4-et játszott, az mindenkivel játszott, csak a csapattársával nem. A 0-s tehát csak a 4-es csapattársa lehet!', show: sor('red', '2', 'a 0-s a 4-es <b>csapattársa</b>') },
      { say: 'Boróka nem lehet a 4-es, mert az ő csapattársa Attila, és a 0-nak a többi öt között kell lennie. A 0-s sem lehet, ugyanezért. Legyen mondjuk Csaba a 4-es, akkor Dóra a 0-s.',
        show: [cs('q', { el: ['CA', 'CB', 'CE', 'CF'], tone: 'red', pont: ['C'] }), sor('red', '3', 'legyen Csaba 4-es, Dóra 0-s')] },
      { say: 'Boróka, Emil és Fanni foka így valamilyen sorrendben 1, 2, 3.', show: { ...sor('purple', '4', 'Boróka, Emil, Fanni:   <b>1, 2, 3</b> valamilyen sorrendben'), teljes: true } },
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás: 1, 2 vagy 3?', steps: [
      { say: 'Mindhármuk játszott már Csabával, tehát egy mérkőzésük van. Ha Borókának 3 lenne, akkor Emillel és Fannival is játszott volna. Így mindkettőnek legalább 2 lenne, és senkié sem lenne 1.',
        show: [G('q', { A: [90, 130], B: [90, 280], C: [280, 60], D: [280, 310], E: [470, 130], F: [470, 280] }, { fok: true, elek: ['CA', 'CB', 'CE', 'CF'] }), sor('red', '✗', 'Boróka 3:   Emil és Fanni is legalább 2   ⟶   nincs 1-es')] },
      { say: 'Ha Borókának 1 lenne, akkor sem Emillel, sem Fannival nem játszott. Így Emil és Fanni csak Csabával és Attilával játszhatott, legfeljebb kettőt, és senkié sem lenne 3.', show: sor('red', '✗', 'Boróka 1:   Emil és Fanni legfeljebb 2   ⟶   nincs 3-as') },
      { say: 'Marad a 2. És ez lehetséges is: Emil játszott Attilával és Borókával is, Fanni csak Csabával.', show: [cs('q', { el: ['EA', 'EB'], tone: 'green' }), cs('q', { pont: ['B'], tone: 'green' }), sor('green', '✓', 'Emil 3, Boróka 2, Fanni 1')] },
      { say: 'Boróka tehát 2 mérkőzést játszott. Egyetlen jó rajzért indoklás nélkül csak 2 pont járna a 7-ből!', show: { ...valasz('Boróka <b>2</b> mérkőzést játszott      (csak egy rajz: 7 helyett 2 pont)'), teljes: true } },
    ] },
    // 16
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, ez 29 pontnyi emelt szintű gráfos feladat volt! A közös recept: fokszámösszeg, a legnagyobb fokszám, aztán ellentmondás.', show: sor('green', '✓', 'recept:   fokszámösszeg ⟶ legnagyobb fokszám ⟶ ellentmondás') },
      { say: 'És a házi kihívás, 9 pontért! Egy hattagú társaságban A-nak 5, B-nek 4, C-nek 3 ismerőse van, és D, E, F mind ismerik egymást. Hányféle lehet az ismeretségi háló?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: '2021. május · 6. b)', pont: 9, html: 'Az A, B, C, D, E, F hattagú társaságban <b>A-nak 5, B-nek 4, C-nek 3</b> ismerőse van, és a <b>D, E, F</b> csoportban mindenki ismeri a másik két személyt. (Az ismeretség kölcsönös.) <b>Hányféle</b> lehet a társaság ismeretségi hálója?' } },
      { say: 'Segítségül: rajzold be, ami biztos, aztán bontsd két esetre: ismeri-e egymást B és C?', show: jegyzet('Két eset: ismeri-e egymást B és C?') },
      { say: 'Ellenőrzésnek elárulom: 12. Ezzel a teljes kombinatorika és gráfok témakör végére értünk. Ügyes voltál, szia!', show: eredmeny('✓ 12      Kész a 2. témakör! 💪') },
    ] },
  ],
};
