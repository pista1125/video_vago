// Érettségi · 2. Kombinatorika és gráfok · 2.5 Gráfelméleti bizonyítások · EMELT SZINTŰ FELADATMEGOLDÁS
// 4 hivatalos (OH) emelt szintű feladat (19 pont, a pontozás a javítási-értékelési útmutatókból) és 3 saját gyakorló feladat; a házi kihívás is gyakorló feladat.
// Párja: ../emelt_tananyag. A 2.4 (gráfok) emelt feladatai: ../../04_grafok/emelt_feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, alatt, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const G = (id, pontok, o) => ({ t: 'graf', id, w: 560, h: 400, bal: true, r: 30, pontok, ...o });
// 2020. május 3.: négyzet, minden oldalán egy háromszöggel
const CSILLAG = { A: [190, 150], D: [370, 150], C: [370, 310], B: [190, 310], H: [280, 34], E: [44, 230], G: [516, 230], F: [280, 426] };
const CS_EL = ['AB', 'BC', 'CD', 'DA', 'AH', 'DH', 'DG', 'CG', 'CF', 'BF', 'BE', 'AE'];
const TIZ = A.kor('uabcdvefgh', 270, 200, 230, 175);
const KILENC = A.kor('uabcdvefg', 270, 200, 230, 175);
const GY = 'Gyakorló feladat';

module.exports = {
  id: 'erettsegi_2_5_emelt_graf_bizonyitasok_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 2. Kombinatorika és gráfok',
  lesson: 'Gráfelméleti bizonyítások – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Ma bizonyítós gráffeladatokat oldunk meg: négy érettségi feladatot és három gyakorló feladatot. Mindegyikben indokolni kell!', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy tízpontú gráfnak 37 éle van. Lehet, hogy mégis két darabra esik szét? Vagy biztosan összefüggő?',
      show: [{ t: 'emoji', e: '🕸️', at: 0.1 }, { t: 'iras', text: '10 pont, 37 él', at: 0.3 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Gondolkodj rajta, a videó közben megkapod a választ! Lesz még fa és komplementere, egyszínű kör, egy állítás és a megfordítása, és kézfogások.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Fa és komplementere', szo: 'komplementere' }, { html: 'Egyszínű kör', szo: 'egyszínű' },
        { html: 'Állítás és megfordítása', szo: 'megfordítása' }, { html: 'Kézfogások', szo: 'kézfogások' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 2.5', title: 'Gráfelméleti bizonyítások – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Fa és komplementere', steps: [
      { say: 'Kezdjük egy rövid érettségi feladattal! Legyen G egy ötpontú fagráf. Lehetséges-e, hogy G komplementere is fagráf?', show: feladat(1, 1, '2025. május · 8. a)', 4, 'Legyen G egy <b>ötpontú fagráf</b>. Lehetséges-e, hogy ekkor G <b>komplementere is fagráf</b>?') },
      SZUNET(),
      { say: 'G-nek 5 pontja van, tehát 4 éle. Az ötpontú teljes gráfnak 10 éle van.', show: sor('blue', '1', `G éleinek száma:   5 − 1 = 4,      a teljes gráfé:   ${alatt(5, 2)} = 10`) },
      { say: 'A komplementernek így 6 éle van. De egy ötpontú fának csak 4 lehet!', show: sor('red', '2', 'a komplementeré:   10 − 4 = 6   ≠   4') },
      { say: 'Tehát nem lehetséges.', show: valasz('<b>nem lehetséges</b>') },
      { say: 'Válasz, G élszáma, a teljes gráf élszáma, és a 6 él az ellentmondással: mind 1 pont.', show: pontok('válasz 1 + G élei 1 + teljes gráf élei 1 + ellentmondás 1') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'A videó eleji fejtörő: 37 él', steps: [
      { say: 'És itt a videó eleji kérdés, gyakorló feladatként. Egy tízpontú egyszerű gráfnak 37 éle van. Bizonyítsd be, hogy összefüggő!',
        show: feladat(2, 2, GY, null, 'Egy <b>tízpontú</b> egyszerű gráfnak <b>37 éle</b> van. Bizonyítsa be, hogy a gráf <b>összefüggő</b>!') },
      SZUNET('Segítség: tegyük fel, hogy nem összefüggő. Mit tudsz mondani két olyan pontról, amelyek különböző részben vannak? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 4
    { kicker: '2. feladat', title: '2. megoldás: két pont, két részben', steps: [
      { say: 'Indirekt bizonyítunk. Tegyük fel, hogy nem összefüggő! Akkor van két pont, u és v, amelyek között nincs út.',
        show: [G('t', TIZ, { r: 24, h: 400 }), cs('t', { pont: ['u', 'v'], tone: 'red', leir: 'u és v piros' }), sor('blue', '1', 'tegyük fel:   u és v között <b>nincs út</b>')] },
      { say: 'Az u v él biztosan hiányzik. És nézz bármelyik másik pontot, mondjuk a-t! Ha u-val és v-vel is össze volna kötve, akkor u-ból a-n át v-be jutnék. Tehát az ua és a va él közül legalább az egyik hiányzik.',
        show: [cs('t', { el: ['ua'], tone: 'green', leir: 'az ua él megvan' }), cs('t', { el: ['va'], tone: 'red', szagg: true, leir: 'a va él hiányzik' }), sor('red', '2', 'uv hiányzik;   minden más pontnál <b>legalább egy</b> a két él közül hiányzik')] },
      { say: 'A másik 8 pont mindegyikénél hiányzik legalább egy él, és hiányzik az uv is. Ez legalább 9 hiányzó él.', show: sor('purple', '3', 'hiányzik legalább   8 + 1 = 9   él') },
      { say: 'A teljes gráfnak 45 éle van, így legfeljebb 36 maradhat. De 37 van! Ellentmondás, tehát a gráf összefüggő.',
        show: telj(valasz(`legfeljebb ${alatt(10, 2)} − 9 = 45 − 9 = 36 &lt; 37   ⟶   <b>összefüggő</b> ∎`)) },
      { say: 'Figyeld meg: 36 éllel még szét is eshet. Egy pont egyedül, a többi kilenc pedig teljes gráf.', show: telj(jegyzet(`36 él még kevés: egy magányos pont + a 9 pontú teljes gráf (${alatt(9, 2)} = 36 él)`)) },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Egyszínű kör', steps: [
      { say: 'A gráf 9 élét kékre, 3 élét zöldre színezzük. Igazold, hogy bárhogyan is színezünk, mindig lesz egyszínű kör! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [G('g', CSILLAG, { elek: CS_EL, h: 460 }), feladat(3, 2, '2020. május · 3. c)', 3, 'A nyolcpontú gráf <b>9 élét kékre, 3 élét pedig zöldre</b> színezzük. <b>Igazolja</b>, hogy bármelyik ilyen színezésnél lesz a gráfban <b>egyszínű</b> (gráfelméleti) <b>kör</b>!'), SZUNET().show] },
      { say: 'Az első megoldás: négy háromszög van az ábrán, és nincs közös élük.', show: [cs('g', { el: ['AD', 'DH', 'HA'], tone: 'purple' }), cs('g', { el: ['DC', 'CG', 'GD'], tone: 'amber' }), cs('g', { el: ['CB', 'BF', 'FC'], tone: 'cyan' }), cs('g', { el: ['BA', 'AE', 'EB'], tone: 'red', leir: 'a négy háromszög négy színnel kiemelve' }), sor('purple', '1', '4 háromszög, <b>közös él nélkül</b>')] },
      { say: 'A 3 zöld él legfeljebb három háromszögbe jut. Marad legalább egy, amelynek minden éle kék. Ez egyszínű kör!', show: valasz('3 zöld él  ⟶  marad egy <b>csupa kék</b> háromszög ∎') },
      { say: 'A háromszögek észrevétele 1 pont, a befejezés 2.', show: pontok('négy háromszög, közös él nélkül 1 + a csupa kék háromszög 2') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Egy másik bizonyítás', steps: [
      { say: 'Van egy másik út is, és ez a színezés elhelyezkedését egyáltalán nem használja.', show: kiemelt('blue', 'Amit tudunk', 'Ha egy n pontú gráfban <b>nincs kör</b>, akkor legfeljebb <b>n − 1</b> éle van.') },
      { say: 'A kék élek gráfjának legfeljebb 8 pontja van. Ha nem lenne benne kör, legfeljebb 7 éle lehetne.', show: sor('blue', '1', '8 pont, kör nélkül:   legfeljebb 7 él') },
      { say: 'De 9 kék él van, tehát biztosan van benne kör.', show: valasz('9 kék él &gt; 7   ⟶   van <b>kék kör</b> ∎') },
      { say: 'Mindkét megoldás teljes értékű, 3 pont. Az n mínusz 1-es tételt érdemes mindig kéznél tartani!', show: jegyzet('Sok él ⟶ van kör: n pontnál n él már elég hozzá') },
    ] },
    // 7
    { kicker: '4. feladat', title: 'Egy állítás és a megfordítása', steps: [
      { say: 'Kilencpontú, összefüggő, egyszerű gráfokról beszélünk. Az állítás: ha minden pont fokszáma legalább 2, akkor a gráfban van kör. Igaz vagy hamis? És mi a helyzet a megfordításával?',
        show: feladat(4, 2, '2026. május · 6. a), b)', 6, 'Ha egy (kilencpontú, összefüggő, egyszerű) gráfban <b>minden pont fokszáma legalább 2</b>, akkor a gráfban <b>van kör</b>. <b>a)</b> Döntse el, hogy az állítás igaz vagy hamis! Válaszát indokolja! <b>b)</b> Fogalmazza meg az állítás <b>megfordítását</b>, és döntse el, hogy igaz vagy hamis! Válaszát indokolja!') },
      SZUNET(),
    ] },
    // 8
    { kicker: '4. feladat', title: '4. a) Az állítás igaz', steps: [
      { say: 'Az állítás igaz. Tegyük fel, hogy nincs benne kör! Akkor ez az összefüggő gráf fa.', show: sor('blue', '1', 'tegyük fel, hogy nincs kör   ⟶   összefüggő és körmentes:   <b>fa</b>') },
      { say: 'De minden fának van 1 fokú pontja, levele. Itt viszont minden fokszám legalább 2. Ellentmondás!', show: sor('red', '2', 'a fának van 1 fokú pontja,   itt <b>nincs</b>   ⟶   ellentmondás') },
      { say: 'Tehát van benne kör.', show: valasz('az állítás <b>igaz</b> ∎') },
      { say: 'Számolással is megy: a fokszámok összege legalább 18, tehát legalább 9 él van. Egy kilencpontú fának viszont csak 8 éle van.', show: sor('purple', '🔁', 'másképp:   fokszámösszeg ≥ 9 · 2 = 18   ⟶   legalább 9 él,   a fának csak 8 van') },
      { say: 'A válasz 1 pont, az indoklás 2.', show: pontok('válasz 1 + indoklás 2') },
    ] },
    // 9
    { kicker: '4. feladat', title: '4. b) A megfordítás hamis', steps: [
      { say: 'A megfordításban a feltétel és a következmény helyet cserél: ha a gráfban van kör, akkor minden pont fokszáma legalább 2.', show: telj(kiemelt('blue', 'A megfordítás', 'Ha egy ilyen gráfban <b>van kör</b>, akkor <b>minden pontjának fokszáma legalább 2</b>.')) },
      { say: 'Ez hamis. Elég egyetlen ellenpélda! Rajzolok egy háromszöget, abban van kör.',
        show: [G('e', { A: [60, 70], B: [60, 270], C: [170, 170], D: [270, 70], E: [270, 170], F: [270, 270], H: [390, 170], I: [500, 80], J: [500, 260] }, { h: 340, r: 27 }), cs('e', { el: ['AB', 'BC', 'CA'], tone: 'green' })] },
      { say: 'A többi pontot pedig úgy kötöm hozzá, hogy összefüggő legyen. Kilenc pont, van benne kör, de van 1 fokú pontja is.',
        show: [cs('e', { el: ['CD', 'CE', 'CF', 'EH', 'HI', 'HJ'], leir: 'a többi hat pont hozzákapcsolása' }), cs('e', { pont: ['D', 'F', 'I', 'J'], tone: 'red', leir: 'az 1 fokú pontok pirosak' }), sor('red', '!', 'van kör, de D, F, I, J foka <b>1</b>')] },
      { say: 'A megfordítás tehát hamis. Egy pont a megfordítás kimondása, egy a válasz, és egy az ellenpélda.', show: [telj(valasz('a megfordítás <b>hamis</b>')), telj(pontok('megfordítás 1 + válasz 1 + ellenpélda 1'))] },
    ] },
    // 10
    { kicker: '5. feladat', title: 'Hány levele van a fának?', steps: [
      { say: 'Gyakorló feladat jön. Egy fának van legalább 3 fokú pontja. Bizonyítsd be, hogy legalább 3 levele van!',
        show: feladat(5, 2, GY, null, 'Egy fagráfnak van olyan pontja, amelynek a fokszáma <b>legalább 3</b>. Bizonyítsa be, hogy a fának legalább <b>3 levele</b> (1 fokú pontja) van!') },
      { ...SZUNET('Segítség: mennyi egy n pontú fa fokszámainak összege? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Legyen n pont és L levél. Az n pontú fának n mínusz 1 éle van, ezért a fokszámok összege 2n mínusz 2.', show: sor('blue', '•', 'n pont, n − 1 él   ⟶   fokszámösszeg = 2n − 2') },
      { say: 'Becsüljük alulról! A levelek 1-et adnak, a nagy pont legalább 3-at, a többi n mínusz L mínusz 1 pont legalább 2-t, hiszen nem levél. Összevonva: 2n plusz 1 mínusz L.', show: [lev('fokszámösszeg', 'L · 1 + 3 + 2 · (n − L − 1)', 'összevonás', { jel: '≥' }), lev('', '2n + 1 − L')] },
      { say: 'Az összeg 2n mínusz 2, ez tehát legalább 2n plusz 1 mínusz L. Elveszünk mindkét oldalból 2n-et, aztán hozzáadunk L-et és 2-t.', show: [lev('2n − 2', '2n + 1 − L', '− 2n', { jel: '≥', uj: true }), lev('−2', '1 − L', '+ L,   + 2', { jel: '≥' })] },
      { say: 'Azt kaptuk, hogy L legalább 3. Vagyis a fának legalább 3 levele van.', show: [lev('L', '3', null, { jel: '≥' }), telj(valasz('a fának <b>legalább 3 levele</b> van ∎'))] },
      { say: 'A becslésnél ne felejtsd el kimondani: aki nem levél, annak a foka legalább 2. Fában nincs 0 fokú pont, ha legalább két pontja van.', show: telj(jegyzet('Kulcs: aki nem levél, annak a foka legalább 2')) },
    ] },
    // 11
    { kicker: '6. feladat', title: 'Hány kézfogás történhetett?', steps: [
      { say: 'Hat ember van az öltözőben, néhányan már kezet fogtak. Mindenkitől megkérdezzük, hány emberrel fogott kezet. A válaszok között öt különböző érték van. Hány kézfogás történhetett összesen?',
        show: feladat(6, 3, '2024. május · 9. c)', 6, 'Az öltözőben hatan vannak, akik közül néhányan már kezet fogtak egymással. Mind a hat embertől megkérdeztük, hogy eddig hány másik emberrel fogott kezet. A válaszok között van <b>öt különböző érték</b>. <b>Hány kézfogás</b> történhetett eddig összesen?') },
      SZUNET('Segítség: lehet egyszerre 0 és 5 is a válaszok között? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
      { say: 'Hat pont, a fokszám 0-tól 5-ig bármi lehet. De a 0 és az 5 nem fordulhat elő egyszerre, ezt a tananyagvideóban bizonyítottuk. Tehát az öt különböző érték vagy 0, 1, 2, 3, 4, vagy 1, 2, 3, 4, 5.',
        show: sor('blue', '1', '0 és 5 együtt nem lehet   ⟶   <b>0, 1, 2, 3, 4</b>   vagy   <b>1, 2, 3, 4, 5</b>') },
    ] },
    // 12
    { kicker: '6. feladat', title: '6. megoldás: mennyi a hatodik fokszám?', steps: [
      { say: 'Első eset: 0, 1, 2, 3, 4, és egy x. A pontokba a fokszámokat írtam. A 4-es a 0-son kívül mindenkivel össze van kötve.',
        show: [G('a', A.kor('ABCDEF', 270, 170, 200, 130), { nevek: { A: '4', B: '3', C: 'x', D: '0', E: '1', F: '2' }, h: 340, leiras: 'hat pont, bennük a fokszám: 4, 3, x, 0, 1, 2' }), cs('a', { el: ['AB', 'AC', 'AE', 'AF'], tone: 'red', leir: 'a 4-es élei' }), sor('red', '1', '4-es:   mindenkivel, csak a 0-val nem')] },
      { say: 'A 3-as a 0-son és az 1-esen kívül mindenkivel. Így a 2-es megtelt, és x foka is 2.', show: [cs('a', { el: ['BC', 'BF'], tone: 'green', leir: 'a 3-as élei' }), cs('a', { pont: ['C'], tone: 'amber' }), sor('green', '2', '3-as:   a 0-val és az 1-gyel nem   ⟶   <b>x = 2</b>')] },
      { say: 'Az élek száma a fokszámok összegének fele: 12 per 2, az 6.', show: telj(valasz(`I. eset:   ${tort('0 + 1 + 2 + 3 + 4 + 2', '2')} = <b>6</b> kézfogás`)) },
      { say: 'Második eset: 1, 2, 3, 4, 5 és x. Ugyanígy haladva x foka 3 lesz, és 18 per 2, vagyis 9 él van.', show: telj(valasz(`II. eset:   ${tort('1 + 2 + 3 + 4 + 5 + 3', '2')} = <b>9</b> kézfogás`)) },
    ] },
    // 13
    { kicker: '6. feladat', title: 'A második eset lerajzolva', steps: [
      { say: 'Rajzoljuk le a második esetet is! Az 5-ös mindenkivel össze van kötve.',
        show: [G('b', A.kor('ABCDEF', 270, 170, 200, 130), { nevek: { A: '5', B: '4', C: '3', D: 'x', E: '2', F: '1' }, h: 340, leiras: 'hat pont, bennük a fokszám: 5, 4, 3, x, 2, 1' }), cs('b', { el: ['AB', 'AC', 'AD', 'AE', 'AF'], tone: 'red', leir: 'az 5-ös élei' }), sor('red', '1', '5-ös:   mindenkivel')] },
      { say: 'A 4-es az 1-esen kívül mindenkivel. A 3-asnak már két éle van, a harmadik csak x-hez mehet.', show: [cs('b', { el: ['BC', 'BD', 'BE'], tone: 'green', leir: 'a 4-es élei' }), cs('b', { el: ['CD'], tone: 'purple', leir: 'a 3-as harmadik éle x-hez' }), sor('green', '2', '4-es:   az 1-gyel nem,      3-as: még x-szel')] },
      { say: 'X foka tehát 3, és összesen 9 él van.', show: sor('amber', '3', '<b>x = 3</b>,   9 él') },
      { say: 'A válasz tehát: 6 vagy 9 kézfogás. Aki csak az egyik esetet írja le, a pontok nagyjából felét elveszíti.', show: telj(valasz('<b>6 vagy 9</b> kézfogás történhetett')) },
      { say: 'A két lehetséges számötös 2 pont, aztán esetenként 1 a hatodik fokszám, és 1 az élek száma.', show: telj(pontok('a két számötös 2 + I. eset 2 + II. eset 2')) },
    ] },
    // 14
    { kicker: '7. feladat', title: 'Mindig van közös ismerős?', steps: [
      { say: 'Az utolsó gyakorló feladat. Kilenc ember van egy társaságban, és mindenki legalább négy másikat ismer. Bizonyítsd be, hogy bármely két ember vagy ismeri egymást, vagy van közös ismerősük!',
        show: feladat(7, 3, GY, null, 'Egy kilencfős társaságban mindenki <b>legalább négy</b> másikat ismer (az ismeretség kölcsönös). Bizonyítsa be, hogy bármely két ember vagy ismeri egymást, vagy van <b>közös ismerősük</b>!') },
      SZUNET('Segítség: hány ember jöhet szóba közös ismerősként? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 15
    { kicker: '7. feladat', title: '7. megoldás: skatulyaelv', steps: [
      { say: 'Legyen u és v két ember, akik nem ismerik egymást. A többiek száma 9 mínusz 2, vagyis 7.',
        show: [G('k', KILENC, { r: 24 }), cs('k', { pont: ['u', 'v'], tone: 'red', leir: 'u és v piros' }), sor('blue', '1', 'u és v nem ismeri egymást;   a többiek:   <b>7</b> ember')] },
      { say: 'U legalább 4 ismerőse és v legalább 4 ismerőse mind e hét ember közül kerül ki.', show: [cs('k', { el: ['ua', 'ub', 'uc', 'ud'], tone: 'green', leir: 'u négy ismerőse' }), cs('k', { el: ['vd', 've', 'vf', 'vg'], tone: 'purple', leir: 'v négy ismerőse' }), sor('green', '2', 'legalább 4 + 4 = 8 ismerős,   de csak 7 hely')] },
      { say: 'Nyolc ismerős, hét ember: a skatulyaelv miatt valaki kétszer szerepel. Ő a közös ismerős!', show: [cs('k', { pont: ['d'], tone: 'amber', leir: 'd a közös ismerős' }), telj(valasz('8 &gt; 7   ⟶   van <b>közös ismerős</b> ∎'))] },
      { say: 'Ebből az is következik, hogy a gráf összefüggő. És figyeld meg: ha a 4 helyett 3 állna, 3 meg 3 csak 6, és a bizonyítás nem működne.', show: telj(jegyzet('Ha mindenki csak 3 embert ismerne: 3 + 3 = 6 &lt; 7, a skatulyaelv nem segít')) },
    ] },
    // 16
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál! Nézd, milyen eszközöket használtunk: élszámolást, fokszámösszeget, skatulyaelvet, és indirekt bizonyítást.', show: sor('green', '✓', 'élszám ⟶ fokszámösszeg ⟶ skatulyaelv ⟶ indirekt bizonyítás') },
      { say: 'És a házi kihívás! Egy fában van egy 4 fokú és két 3 fokú pont, a többi pont foka 1 vagy 2. Hány levele van?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Egy fagráfban <b>egy 4 fokú</b> és <b>két 3 fokú</b> pont van, a többi pont fokszáma 1 vagy 2. <b>Hány levele</b> van a fának? (Vigyázz: a pontok számát nem ismerjük!)' } },
      { say: 'Segítségül: írd fel a fokszámok összegét kétféleképpen, mint az 5. feladatban!', show: jegyzet('Fokszámösszeg kétféleképpen, mint az 5. feladatban') },
      { say: 'Ellenőrzésnek elárulom: 6, akárhány 2 fokú pont van. Ezzel a teljes kombinatorika és gráfok témakör végére értünk. Ügyes voltál, szia!', show: eredmeny('✓ 6 levél      Kész a 2. témakör! 💪') },
    ] },
  ],
};
