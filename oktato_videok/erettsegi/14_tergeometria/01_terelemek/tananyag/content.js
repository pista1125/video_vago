// Érettségi · 14. Térgeometria · 14.1 Térelemek, szögek és távolságok a térben · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/14-tergeometria/01-terelemek (theory.tsx, examples.tsx); weboldal-kulcs: e-terelemek.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladat (2026. máj. 18. b)) a párjában van: ../feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18. Ábrák: ../abrak141.js és a közös ../../ter.js.
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, feladat, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const { T, test, SZ, LAP, SZOG, DER, OLD, PT, latszik, siklap } = require('../abrak141');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const nt = (x) => `<span style="white-space:nowrap">${x}</span>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const TR = (id, svg, leiras, w = 560) => T.TR(id, svg, leiras, w);

// 3. a sík és három pontja; a negyedik pont
const F3 = T.ter({ W: 580, hmax: 400, yaw: 18, tilt: 26, P: { A: [-3, -1, 0], B: [2.6, -1.6, 0], C: [0.4, 1.8, 0], D: [1.6, 0.6, 3] } }, [
  LAP('s', [[-5, -3, 0], [5, -3, 0], [5, 3, 0], [-5, 3, 0]], 'kek', { op: 0.35, szin: 'blue', w: 4 }),
  LAP('h', ['A', 'B', 'C'], 'sarga', { szin: 'amber', w: 4 }), SZ('d', [1.6, 0.6, 0], 'D', 'szurke', { w: 4, szagg: true }),
  PT(null, 'A', 'A', 'b'), PT(null, 'B', 'B', 'j'), PT(null, 'C', 'C', 'f'), PT('d', 'D', 'D', 'j', { szin: 'red' })]);
// 4. két egyenes helyzete a kockában
const K = T.kocka(4);
const F4 = test(K, [
  SZ('m', 'B', 'C', 'green'), SZ('m', 'A', 'D', 'green'), SZ('m', 'A', 'E', 'green'), SZ('m', 'B', 'F', 'green'),
  SZ('p', 'D', 'C', 'amber'), SZ('p', 'E', 'F', 'amber'), SZ('p', 'H', 'G', 'amber'),
  SZ('k', 'C', 'G', 'red'), SZ('k', 'D', 'H', 'red'), SZ('k', 'E', 'H', 'red'), SZ('k', 'F', 'G', 'red'), SZ(null, 'A', 'B', 'purple', { w: 11 })]);
// 5. döntsd el
const F5 = test(K, [
  SZ('a', 'A', 'C', 'purple'), SZ('a', 'F', 'H', 'red'), SZ('b', 'A', 'B', 'purple'), SZ('b', 'G', 'H', 'red'),
  LAP('c', ['A', 'B', 'G', 'H'], 'sarga'), SZ('c', 'A', 'G', 'purple'), SZ('c', 'B', 'H', 'red')]);
// 6. merőleges a síkra
const TL = T.teglatest(5, 4, 3.4);
const F6 = test(TL, [
  LAP('s', ['A', 'B', 'C', 'D'], 'sarga'), SZ('ab', 'A', 'B', 'green'), SZ('ad', 'A', 'D', 'green'), SZ('ac', 'A', 'C', 'purple', { w: 6 }), SZ(null, 'A', 'E', 'red', { w: 10 }),
  DER('ab', 'A', 'B', 'E'), DER('ad', 'A', 'D', 'E'), DER('ac', 'A', 'C', 'E', { m: 44, szin: 'purple' })], { yaw: 36, tilt: 24 });
// 7. távolság
const F7 = T.ter({ W: 580, hmax: 420, yaw: 18, tilt: 24, P: { P: [0, 0, 3.4], T: [0, 0, 0], Q: [3, 1, 0], R: [-3, -1.2, 0] } }, [
  siklap(10, 6), SZ('q', 'P', 'Q', 'szurke', { w: 5 }), SZ('q', 'P', 'R', 'szurke', { w: 5 }), SZ('q', 'T', 'Q', 'szurke', { w: 3 }),
  SZ('m', 'P', 'T', 'red'), DER('m', 'T', 'Q', 'P'), PT(null, 'P', 'P', 'f', { szin: 'red' }), PT('m', 'T', 'T', 'lb'), PT('q', 'Q', 'Q', 'j'), PT('q', 'R', 'R', 'b')]);
// 8. vetület és hajlásszög
const F8 = T.ter({ W: 580, hmax: 440, yaw: 12, tilt: 22, P: { M: [-3, 0, 0], T: [2.6, 0, 0], P: [2.6, 0, 3.8], M2: [-4.4, 0, 0], T2: [4.4, 0, 0], Q: [-0.6, -2, 0] } }, [
  siklap(10, 6), LAP('h', ['M', 'T', 'P'], 'sarga'), SZ('v', 'M', 'T', 'green'), SZ('m', 'P', 'T', 'red', { w: 6 }), DER('m', 'T', 'M', 'P'),
  SZOG('f', 'M', 'T', 'P', 'φ', { iv: 80, ld: 30, m: 42 }), SZ(null, 'M', 'P', 'purple', { ki: [0, 1.1] }), OLD(null, 'M', 'P', 'e', { szin: 'purple', m: 42 }), OLD('v', 'M', 'T', 'e′', { tav: -30, szin: 'green', m: 42 }),
  PT(null, 'M', 'M', 'lb'), PT(null, 'P', 'P', 'j'), PT('m', 'T', 'T', 'lj')]);
// 9. drótkötélpálya
const F9 = T.sik({ W: 600, hmax: 400, P: { A: [0, 0], C: [600, 0], B: [600, 250] } }, [
  { t: 'lap', p: ['A', 'C', 'B'], fill: 'zold', op: 0.35, szin: false }, SZ(null, 'A', 'C', 'szurke', { w: 4 }), SZ(null, 'C', 'B', 'red'), SZ(null, 'A', 'B', 'purple'), DER(null, 'C', 'A', 'B'),
  SZ('v', 'A', 'C', 'green'), OLD(null, 'A', 'B', '650 m', { szin: 'purple', m: 38 }), OLD(null, 'C', 'B', '250 m', { szin: 'red', tav: -28, m: 38 }), OLD('v', 'A', 'C', '600 m', { szin: 'green', tav: -30, m: 38 }),
  SZOG('f', 'A', 'C', 'B', 'φ', { iv: 84, ld: 26, m: 40 }), PT(null, 'A', 'A', 'b'), PT(null, 'B', 'B', 'f')]);
// 10., 12. téglatest 6 × 3 × 2
const Q = T.teglatest(6, 3, 2);
const F10 = test(Q, [
  LAP('h', ['A', 'C', 'G'], 'sarga'), SZ('l', 'A', 'C', 'green'), DER('l', 'B', 'A', 'C'), SZ('t', 'C', 'G', 'red'), DER('t', 'C', 'A', 'G'), SZ('t', 'A', 'G', 'purple', { w: 9 }),
  OLD(null, 'A', 'B', '6', { tav: -26, m: 38 }), OLD(null, 'B', 'C', '3', { tav: -26, m: 38 }), OLD(null, 'C', 'G', '2', { tav: -26, m: 38 })], { W: 580, yaw: 30, tilt: 24 });
// 11. a lift
const L = T.teglatest(1.1, 1.4, 2.2);
const F11 = test(L, [
  SZ('l', 'B', 'G', 'red'), LAP('t', ['A', 'C', 'G'], 'sarga'), SZ('t', 'A', 'C', 'green', { w: 5 }), SZ('t', 'A', 'G', 'purple', { w: 10 }),
  OLD(null, 'A', 'B', '1,1', { tav: -26, m: 34 }), OLD(null, 'B', 'C', '1,4', { tav: -28, m: 34 }), OLD(null, 'C', 'G', '2,2', { tav: -30, m: 34 })], { W: 420, hmax: 520, yaw: 30 });
// 12. a testátló hajlásszöge
const F12 = test(Q, [
  LAP('a', ['A', 'C', 'G'], 'sarga'), SZ('a', 'A', 'C', 'green'), SZOG('a', 'A', 'C', 'G', 'α', { iv: 110, ld: 26 }), SZ('a', 'C', 'G', 'red'), DER('a', 'C', 'A', 'G'),
  LAP('b', ['A', 'F', 'G'], 'zold'), SZ('b', 'A', 'F', 'green'), SZ('b', 'F', 'G', 'red'), DER('b', 'F', 'A', 'G'), SZOG('b', 'A', 'F', 'G', 'β', { iv: 200, ld: 24, szin: 'red' }),
  SZ(null, 'A', 'G', 'purple')], { W: 580, yaw: 12, tilt: 24 });
// 13. kocka
const F13 = test(K, [
  LAP('t', ['A', 'C', 'G'], 'sarga'), SZ('l', 'A', 'C', 'green'), SZ('t', 'C', 'G', 'red'), SZ('t', 'A', 'G', 'purple', { w: 9 }), DER('t', 'C', 'A', 'G'), SZOG('f', 'A', 'C', 'G', 'φ', { iv: 128 }),
  OLD(null, 'A', 'B', 'a', { tav: -26, m: 40 })], { W: 480, yaw: 30, tilt: 22 });
// 14. gúla: alapél 8, magasság 7
const GU = T.szabalyosGula(4, 8, 7);
const F14 = test(GU, [
  SZ('d', 'A', 'C', 'green', { w: 5 }), LAP('h', ['A', 'O', 'S'], 'sarga'), SZ('d', 'A', 'O', 'green'), SZ(null, 'O', 'S', 'red', { w: 6 }), DER('h', 'O', 'A', 'S'), SZ('e', 'A', 'S', 'purple', { w: 9 }), SZOG('h', 'A', 'O', 'S', 'α', { iv: 62, ld: 24 }),
  OLD(null, 'O', 'S', '7', { tav: -22, m: 38, szin: 'red' }), OLD(null, 'A', 'B', '8', { tav: -26, m: 38 }), PT(null, 'O', 'O', 'lj', { pr: 5 })], { W: 520, hmax: 500, yaw: 30, tilt: 20 });
// 16. most te jössz: 10 × 5 × 10
const M = T.teglatest(10, 5, 10);
const F16 = test(M, [
  SZ('k', 'A', 'E', 'red'), SZ('k', 'D', 'H', 'red'), SZ('k', 'E', 'F', 'red'), SZ('k', 'H', 'G', 'red'), SZ('k', 'B', 'C', 'amber', { w: 11 }),
  LAP('t', ['A', 'C', 'G'], 'sarga'), SZ('t', 'A', 'C', 'green'), SZ('t', 'C', 'G', 'red'), SZ('t', 'A', 'G', 'purple', { w: 9 }), DER('t', 'C', 'A', 'G'), SZOG('f', 'A', 'C', 'G', 'φ', { iv: 118 })], { W: 500, yaw: 30, tilt: 20 });
const F15 = test(M, [OLD(null, 'A', 'B', '10', { tav: -26, m: 36 }), OLD(null, 'B', 'C', '5', { tav: -26, m: 36 }), OLD(null, 'C', 'G', '10', { tav: -32, m: 36 })], { W: 420, hmax: 380, yaw: 30, tilt: 20 });

module.exports = {
  id: 'erettsegi_14_1_terelemek',
  course: 'Érettségi · 14. Térgeometria',
  lesson: 'Térelemek, szögek és távolságok a térben',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma kilépünk a papír síkjából: a térgeometria alapjait nézzük meg.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Vettél egy 2,7 méter hosszú lécet, és lifttel vinnéd fel a lakásba. A lift alapja 1,1-szer 1,4 méter, a magassága 2,2 méter.',
      show: [{ t: 'emojik', e: ['🛗', '📏'], at: 0.1 }, { t: 'iras', text: 'léc: 2,7 m   lift: 1,1 × 1,4 × 2,2 m', at: 0.6 }] },
    { say: 'A léc minden falnál és az ajtónál is hosszabb. Befér mégis? Tippelj, a válasz a videóban lesz!',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.65 }] },
    { say: 'Ma ezekről lesz szó: hogyan állhat két egyenes a térben, mikor merőleges egy egyenes egy síkra, mi a hajlásszög, és hogyan számolod ki a testátlót.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Egyenesek a térben', szo: 'egyenes' },
        { html: 'Merőleges a síkra', szo: 'merőleges' },
        { html: 'Hajlásszög', szo: 'hajlásszög' },
        { html: 'Lapátló, testátló', szo: 'testátlót' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 14. Térgeometria · 14.1', title: 'Térelemek, szögek és távolságok a térben', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Önálló kérdésként ritkán: a testátló legutóbb 2026 májusában szerepelt, egy bőrönddel. De ne hagyd ki, mert erre épül minden más!', show: kiemelt('blue', 'Erre épül az egész témakör', 'Minden test számolása egy jól megtalált derékszögű háromszöggel indul.') },
      { say: 'A gúla magasságához, a kúp alkotójához, a tető hajlásszögéhez mind ugyanaz kell: egy derékszögű háromszög a test belsejében.', show: sor('green', '1', 'gúla magassága, kúp alkotója, tető dőlésszöge') },
      { say: 'Ezt a menetet fogod mindig követni. Rajzold le a testet, keresd meg benne a derékszögű háromszöget, rajzold ki síkban is, és számolj!', show: sor('purple', '2', 'test ⟶ síkmetszet ⟶ derékszögű háromszög ⟶ számolás ⟶ válasz') },
      { say: 'A leggyakoribb hiba, hogy a rajzon derékszögnek látszik valami, pedig nem az, vagy fordítva. A térbeli rajz torzít!', show: jegyzet('A térbeli rajz torzít: a derékszöget indokold, ne a szemednek higgy!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mi határoz meg egy síkot?', steps: [
      { say: 'Gondolj egy háromlábú székre: soha nem billeg. Három pont, ha nincs egy egyenesen, pontosan egy síkot határoz meg.',
        show: [TR('s', F3, 'három pont, A, B és C, majd a rajtuk átmenő sík', 580), cs('s', { mutat: ['h', 's'] }), sor('blue', '1', '3 pont, ha nincs egy egyenesen')] },
      { say: 'Ugyanígy egyetlen síkot ad egy egyenes és egy rajta kívüli pont.', show: sor('blue', '2', 'egyenes + rajta kívüli pont') },
      { say: 'Két metsző egyenes, vagy két párhuzamos egyenes is.', show: [sor('blue', '3', 'két metsző egyenes'), sor('blue', '4', 'két párhuzamos egyenes')] },
      { say: 'A negyedik pont már kilóghat a síkból. Ezért billeg a négylábú asztal, ha az egyik lába rövidebb.',
        show: [cs('s', { mutat: ['d'] }), telj(jegyzet('Négy pont általában <b>nincs</b> egy síkban: ezért billeg a négylábú asztal!'))] },
    ] },
    // 4
    { kicker: 'Egyenesek', title: 'Két egyenes a térben: három lehetőség', steps: [
      { say: 'A síkban két különböző egyenes vagy metszi egymást, vagy párhuzamos. A térben van egy harmadik eset is. Nézzük a kocka AB élét!',
        show: [TR('k', F4, 'az ABCDEFGH kocka, az AB él kiemelve', 540), sor('purple', '1', 'viszonyítunk az AB élhez')] },
      { say: 'Az AB élt négy él metszi: az A-ból és a B-ből induló többi él.', show: [cs('k', { mutat: ['m'] }), sor('green', '2', '<b>metsző:</b> AD, AE, BC, BF')] },
      { say: 'Három él párhuzamos vele: a DC, az EF és a HG.', show: [cs('k', { rejt: ['m'], mutat: ['p'] }), sor('amber', '3', '<b>párhuzamos:</b> DC, EF, HG')] },
      { say: 'És a maradék négy? Nem metszik az AB-t, de nem is párhuzamosak vele. Ezek a kitérő egyenesek: nincs közös pontjuk, és nincs olyan sík sem, amelyben mindkettő benne van.',
        show: [cs('k', { rejt: ['p'], mutat: ['k'] }), sor('red', '4', '<b>kitérő:</b> CG, DH, EH, FG')] },
      { say: 'Ellenőrzés: maga az AB, meg 4, meg 3, meg 4, az 12. Ennyi éle van a kockának.', show: [cs('k', { mutat: ['m', 'p'] }), telj(ELL('1 + 4 + 3 + 4 = 12 él'))] },
    ] },
    // 5
    { kicker: 'Egyenesek', title: 'Igaz vagy hamis?', steps: [
      { say: 'Az első állítás: ha két egyenesnek nincs közös pontja, akkor párhuzamosak. A síkban ez rendben lenne, a térben viszont lehetnek kitérők is. Hamis.',
        show: [TR('d', F5, 'az ABCDEFGH kocka', 520), hamis('nincs közös pont ⟶ párhuzamosak')] },
      { say: 'A második: az AC és az FH lapátló kitérő. Az egyik az alsó, a másik a felső lapon van, ezért nem találkoznak. Párhuzamosak sem, mert más irányba mutatnak. Igaz.',
        show: [cs('d', { mutat: ['a'] }), igaz('AC és FH kitérő')] },
      { say: 'A harmadik: az AB és a GH él kitérő. Messze vannak egymástól, de ugyanabba az irányba mutatnak, tehát párhuzamosak. Az állítás hamis.',
        show: [cs('d', { rejt: ['a'], mutat: ['b'] }), hamis('AB és GH kitérő')] },
      { say: 'A negyedik: az AG és a BH testátló metszi egymást. Az ABGH négyszög téglalap, és ennek ők az átlói. Igaz, a kocka középpontjában metszik egymást.',
        show: [cs('d', { rejt: ['b'], mutat: ['c'] }), igaz('AG és BH metsző')] },
      { say: 'A recept: előbb nézd meg, van-e közös pontjuk, aztán, hogy egy irányba mutatnak-e. Ha egyik sem, akkor kitérők.', show: telj(eredmeny('Nincs közös pont, és nem párhuzamos ⟶ kitérő')) },
    ] },
    // 6
    { kicker: 'Merőlegesség', title: 'Mikor merőleges egy egyenes egy síkra?', steps: [
      { say: 'Egy egyenes akkor merőleges egy síkra, ha a sík minden egyenesére merőleges. De végtelen sok egyenest nem tudsz ellenőrizni!',
        show: [TR('m', F6, 'az ABCDEFGH téglatest, az AE él kiemelve', 560), sor('red', '?', 'AE merőleges az ABCD lapra?')] },
      { say: 'Szerencsére elég kettő. Ha az egyenes merőleges a sík két metsző egyenesére, akkor merőleges az egész síkra.',
        show: [cs('m', { mutat: ['ab', 'ad'] }), sor('green', '1', 'AE ⊥ AB és AE ⊥ AD:\nkét metsző egyenes, ez elég')] },
      { say: 'Az AE tehát merőleges az alaplapra. És innentől a lap minden egyenesére merőleges, például az AC átlóra is!',
        show: [cs('m', { mutat: ['s', 'ac'] }), sor('purple', '2', 'ezért AE ⊥ AC is igaz')] },
      { say: 'Pont ezt használjuk majd a testátlónál: a függőleges él és a lapátló derékszöget zár be, akkor is, ha a rajzon nem annak látszik.',
        show: telj(kiemelt('green', 'Merőleges a síkra', 'ha a sík <b>két metsző</b> egyenesére merőleges; ekkor a sík minden egyenesére merőleges')) },
      { say: 'Egyetlen egyenes kevés! Egy ferdén kinyitott könyvlap is lehet merőleges egy vonalra az asztalon. Mindig két metszőt keress.', show: telj(jegyzet('Egy egyenes kevés, és két párhuzamos is kevés: két <b>metsző</b> kell!')) },
    ] },
    // 7
    { kicker: 'Távolság', title: 'Távolság a térben: merőlegesen', steps: [
      { say: 'Milyen messze van egy lámpa a padlótól? A P pontot sok szakasszal összekötheted a síkkal, de melyik a távolság?',
        show: [TR('t', F7, 'egy vízszintes sík és fölötte a P pont', 580), cs('t', { mutat: ['q'] }), sor('blue', '?', 'PQ, PR, …: melyik a távolság?')] },
      { say: 'Mindig a legrövidebb, és az a síkra merőleges szakasz. A T a merőleges talppontja, a távolság a PT.',
        show: [cs('t', { mutat: ['m'] }), sor('red', '1', 'pont és sík távolsága: PT ⊥ sík')] },
      { say: 'Miért ez a legrövidebb? A PTQ háromszög derékszögű, a PQ az átfogója. Az átfogó pedig mindig hosszabb a befogónál.', show: sor('blue', '2', 'PQ átfogó, PT befogó ⟶ PT &lt; PQ') },
      { say: 'Két párhuzamos sík távolsága ugyanez: bármelyik pontból merőlegest állítasz a másikra. Egy téglatest alja és teteje között ez a függőleges él hossza.',
        show: sor('green', '3', 'párhuzamos síkok: a merőleges szakasz hossza') },
      { say: 'Ha tehát távolság a kérdés, az első dolgod: keresd meg a merőlegest!', show: telj(eredmeny('Távolság = a merőleges szakasz hossza')) },
    ] },
    // 8
    { kicker: 'Hajlásszög', title: 'Egyenes és sík hajlásszöge', steps: [
      { say: 'Döntsd neki a ceruzádat az asztalnak! Mekkora szöget zár be az asztal síkjával? Az asztalon sok egyenes van, és mindegyikkel más szöget kapsz.',
        show: [TR('v', F8, 'egy sík és az őt az M pontban metsző e egyenes', 580), sor('purple', '1', 'az e egyenes az M pontban\nmetszi a síkot')] },
      { say: 'A jó egyenes az árnyék, ha a fény pontosan felülről jön. Ez a merőleges vetület. Egy P pontból merőlegest állítasz a síkra, a talppont a T, és az MT a vetület.',
        show: [cs('v', { mutat: ['m', 'v'] }), sor('green', '2', 'PT ⊥ sík,   MT: a vetület (e′)')] },
      { say: 'Az egyenes és a sík hajlásszöge az egyenes és a vetülete által bezárt szög.', show: [cs('v', { mutat: ['h', 'f'] }), sor('amber', '3', 'hajlásszög: φ = PMT szög')] },
      { say: 'És itt a derékszögű háromszög, benne minden: a szinusz PT per PM, a koszinusz MT per PM, a tangens PT per MT.',
        show: telj(kiemelt('purple', 'A hajlásszög a derékszögű háromszögből', nt(`sin φ = ${tort('PT', 'PM')}`) + '          ' + nt(`cos φ = ${tort('MT', 'PM')}`) + '          ' + nt(`tg φ = ${tort('PT', 'MT')}`))) },
      { say: 'A hajlásszög 0 és 90 fok közé esik. Ha az egyenes merőleges a síkra, akkor 90 fok.', show: telj(jegyzet('0° ≤ φ ≤ 90°,  és mindig a <b>vetülettel</b> bezárt szög!')) },
    ] },
    // 9
    { kicker: 'Hajlásszög', title: 'Példa: a drótkötélpálya', steps: [
      { say: 'Egy sífelvonó egyenes kötele 650 méter hosszú, a két végpontja között 250 méter a szintkülönbség. Mekkora szöget zár be a kötél a vízszintes síkkal?',
        show: [TR('d', F9, 'derékszögű háromszög: a 650 méteres kötél és a 250 méteres szintkülönbség', 600), sor('purple', '1', 'átfogó: 650 m, befogó: 250 m')] },
      { say: 'A szintkülönbség merőleges a vízszintes síkra, a kötél vetülete a térképen látszó távolság.', show: sor('blue', '2', 'a szintkülönbség ⊥ a vízszintesre') },
      { say: 'A szöggel szemben a 250 van, az átfogó 650. A szinusz 250 per 650, a szög körülbelül 22,6 fok.',
        show: [cs('d', { mutat: ['f'] }), lev('sin φ', tort(250, 650), 'szemközti : átfogó'), lev('', '0,3846', '', { jel: '≈' }), valasz('φ ≈ <b>22,6°</b>')] },
      { say: 'És milyen hosszú a kötél a térképen? Pitagorasz-tétellel: 650 a négyzeten mínusz 250 a négyzeten, az 360 ezer. Gyököt vonunk: pontosan 600 méter. A térkép tehát a vetületet mutatja, nem a valódi hosszt.',
        show: [cs('d', { mutat: ['v'] }), lev(N('AC'), '650² − 250²', 'Pitagorasz-tétel', { uj: true }), lev('', '360 000', '√'), lev('AC', '<b>600 m</b>', 'a vetület')] },
    ] },
    // 10
    { kicker: 'Téglatest', title: 'Lapátló és testátló', steps: [
      { say: 'Egy téglatest élei 6, 3 és 2 centiméter. Milyen hosszú a testátlója, vagyis az A-t a G-vel összekötő szakasz?',
        show: [TR('t', F10, 'az ABCDEFGH téglatest: AB = 6, BC = 3, CG = 2', 580), sor('blue', '1', 'két lépés: lapátló, aztán testátló')] },
      { say: 'Először az alaplap átlója. Az ABC háromszög derékszögű, az AC négyzete 36 plusz 9, az 45. A gyököt ne kerekítsd!',
        show: [cs('t', { mutat: ['l'] }), lev(N('AC'), '6² + 3²', 'ABC háromszög'), lev('', '36 + 9 = 45')] },
      { say: 'Most az ACG háromszög. A CG él merőleges az alaplapra, ezért az AC-re is: a C-nél derékszög van.',
        show: [cs('t', { mutat: ['h', 't'] }), sor('amber', '2', 'CG ⊥ alaplap ⟶ CG ⊥ AC')] },
      { say: 'Újra Pitagorasz-tétel: AG négyzet egyenlő AC négyzet plusz CG négyzet, vagyis 45 plusz 4, az 49.', show: [lev(N('AG'), '45 + 2²', 'ACG háromszög', { uj: true }), lev('', '45 + 4 = 49', '√')] },
      { say: 'Gyököt vonunk: a testátló pontosan 7 centiméter.', show: valasz('AG = <b>7 cm</b>') },
      { say: 'Ha a két lépést összerakod, megkapod a képletet: a testátló a három él négyzetösszegének gyöke.',
        show: telj(kiemelt('purple', 'Téglatest átlói', nt('lapátló: √(a² + b²)') + '               ' + nt('testátló: √(a² + b² + c²)'))) },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: léc a liftben', steps: [
      { say: 'És itt a videó eleji kérdés! 2,7 méteres a léc, a lift 1,1-szer 1,4-szer 2,2 méteres. Függőlegesen nem áll meg.',
        show: [TR('l', F11, 'a lift mint téglatest: 1,1 × 1,4 × 2,2 méter', 440), sor('blue', '1', 'magasság: 2,2 m &lt; 2,7 m')] },
      { say: 'Próbáld egy fal mentén, átlósan! A legnagyobb lapátló: gyök alatt 1,4 a négyzeten plusz 2,2 a négyzeten, az gyök 6,8. Ez körülbelül 2,61 méter. Ez is kevés.',
        show: [cs('l', { mutat: ['l'] }), lev('lapátló', '√(1,4² + 2,2²)'), lev('', '√6,8'), lev('', '2,61 m', '&lt; 2,7 m', { jel: '≈' })] },
      { say: 'De ott van még a testátló, a lift egyik alsó sarkából a szemközti felső sarokba! Most mindhárom él négyzete kell a gyök alá: gyök 8,01, ez körülbelül 2,83 méter.',
        show: [cs('l', { rejt: ['l'], mutat: ['t'] }), lev('testátló', '√(1,1² + 1,4² + 2,2²)', '', { uj: true }), lev('', '√8,01'), lev('', '2,83 m', '&gt; 2,7 m', { jel: '≈' })] },
      { say: 'Ez több, mint 2,7, tehát a léc befér, ha ferdén, sarokból sarokba teszed.', show: valasz('<b>igen</b>, a testátló mentén') },
      { say: 'Jegyezd meg: egy téglatestben a testátló a leghosszabb szakasz. Ha valami oda sem fér be, akkor sehogy. A valóságban persze a léc vastagsága is számít.',
        show: telj(eredmeny('A téglatest leghosszabb szakasza a testátló')) },
    ] },
    // 12
    { kicker: 'Hajlásszög', title: 'Mekkora szögben áll a testátló?', steps: [
      { say: 'Maradjunk a 6-szor 3-szor 2-es téglatestnél. Mekkora szöget zár be a 7 centis testátló az alaplappal?',
        show: [TR('t', F12, 'a 6 × 3 × 2-es téglatest az AG testátlóval', 580), sor('purple', '1', 'AG = 7 cm, vetület = ?')] },
      { say: 'Vetítsd le a G-t: a C-be érkezik. A testátló vetülete az AC lapátló, a szög az A csúcsnál van.', show: [cs('t', { mutat: ['a'] }), sor('green', '2', 'az alaplapon a vetület: AC')] },
      { say: 'A szinusz a szemközti befogó per az átfogó, vagyis CG per AG. Ez 2 per 7, a szög 16,6 fok.', show: [lev('sin α', tort('CG', 'AG')), lev('', tort(2, 7)), lev('α', '<b>16,6°</b>', '', { jel: '≈' })] },
      { say: 'És az elülső, ABFE lappal? Most a G vetülete az F, mert a GF merőleges az elülső lapra. A szinusz itt FG per AG, az 3 per 7, a szög 25,4 fok.',
        show: [cs('t', { rejt: ['a'], mutat: ['b'] }), lev('sin β', tort('FG', 'AG'), '', { uj: true }), lev('', tort(3, 7)), lev('β', '<b>25,4°</b>', '', { jel: '≈' })] },
      { say: 'Látod a szabályt? A szögnél annak az élnek a hossza áll, amelyik merőleges a választott lapra. Az átfogó mindig a testátló.',
        show: telj(eredmeny(nt(`sin (hajlásszög) = ${tort('a lapra merőleges él', 'testátló')}`))) },
    ] },
    // 13
    { kicker: 'Kocka', title: 'A kocka két híres átlója', steps: [
      { say: 'A kocka is téglatest, csak minden éle a. A lapátló: gyök a négyzet plusz a négyzet, tehát a-szor gyök 2.',
        show: [TR('k', F13, 'a élű kocka', 480), cs('k', { mutat: ['l'] }), lev('lapátló', '√(a² + a²)'), lev('', 'a√2 ≈ 1,41a')] },
      { say: 'A testátlónál már három a négyzet van a gyök alatt: a-szor gyök 3.', show: [cs('k', { mutat: ['t'] }), lev('testátló', '√(a² + a² + a²)', '', { uj: true }), lev('', 'a√3 ≈ 1,73a')] },
      { say: 'Mekkora szöget zár be a testátló az alaplappal? Sokan rávágják, hogy 45 fokot. Számold ki! A szinusz a per a gyök 3, tehát 1 per gyök 3.',
        show: [cs('k', { mutat: ['f'] }), lev('sin φ', tort('a', 'a√3'), 'egyszerűsítés a-val', { uj: true }), lev('', `${tort(1, '√3')} ≈ 0,5774`)] },
      { say: 'Ez 35,3 fok, nem 45! Az alsó befogó ugyanis a lapátló, és az hosszabb, mint az él. Az oldallapok átlója zár be 45 fokot az alaplappal.',
        show: [valasz('φ ≈ <b>35,3°</b>'), telj(jegyzet('Az oldallap átlója 45°-os, a testátló csak 35,3°-os!'))] },
      { say: 'Visszafelé is megy. Ha a testátló 12 centi, akkor a gyök 3 egyenlő 12. Osztunk gyök 3-mal: az él körülbelül 6,93 centiméter.', show: [lev('a√3', '12', ': √3', { uj: true }), lev('a', `${tort(12, '√3')} ≈ 6,93 cm`)] },
    ] },
    // 14
    { kicker: 'Gúla', title: 'A gúla oldalélének hajlásszöge', steps: [
      { say: 'Egy szabályos négyoldalú gúla alapéle 8, magassága 7 centiméter. Szabályos, tehát az alapja négyzet, és a csúcsa pontosan a négyzet középpontja fölött van.',
        show: [TR('g', F14, 'szabályos négyoldalú gúla, alapél 8, magasság 7', 520), sor('red', '1', 'SO ⊥ alaplap,   SO = 7 cm')] },
      { say: 'Az SA oldalél vetülete az AO szakasz. Ez a négyzet átlójának a fele: 8 gyök 2 osztva 2-vel, tehát 4 gyök 2, körülbelül 5,66.',
        show: [cs('g', { mutat: ['d'] }), lev('AO', tort('8√2', 2), 'az átló fele'), lev('', '4√2 ≈ 5,66 cm')] },
      { say: 'Az AOS háromszög derékszögű. Az oldalél négyzete 4 gyök 2 a négyzeten plusz 7 a négyzeten. Ez 32 plusz 49, az 81, tehát az oldalél pontosan 9 centi.',
        show: [cs('g', { mutat: ['h', 'e'] }), lev(N('AS'), '(4√2)² + 7²', 'AOS háromszög', { uj: true }), lev('', '32 + 49 = 81', '√'), lev('AS', '9 cm')] },
      { say: 'A hajlásszög szinusza 7 per 9, a szög 51,1 fok.', show: [lev('sin α', `${tort('SO', 'AS')} = ${tort(7, 9)}`, '', { uj: true }), lev('α', '51,1°', '', { jel: '≈' })] },
      { say: 'Az oldalél tehát 9 centi, és 51,1 fokos szöget zár be az alaplappal. A tipikus hiba: az AO helyett az alapél felét, 4-et írnak. Az az oldallaphoz kell, nem az oldalélhez!',
        show: [telj(valasz('AS = <b>9 cm</b>,      α ≈ <b>51,1°</b>')), telj(jegyzet('Oldalélhez a <b>fél átló</b> kell, nem a fél alapél!'))] },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az ABCDEFGH téglatestben az AB él 10, a BC él 5, a CG él 10 centiméter. a) Sorold fel a BC éllel kitérő éleket! b) Milyen hosszú az AG testátló? c) Mekkora szöget zár be az alaplappal? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [TR('m', F15, 'az ABCDEFGH téglatest: AB = 10, BC = 5, CG = 10', 440), { t: 'feladat', n: 0, szint: 2, html: 'AB = 10 cm, BC = 5 cm, CG = 10 cm.\na) Mely élek kitérők a BC éllel?\nb) Milyen hosszú az AG testátló?\nc) Mekkora szöget zár be az AG az alaplappal?' }, telj(SZUNET().show)], pause: 5 },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Megoldás: élek, testátló, szög', steps: [
      { say: 'a) A BC-t metszi a B-ből és a C-ből induló négy él, párhuzamos vele az AD, az EH és az FG. Marad négy él: az AE, a DH, az EF és a HG.',
        show: [TR('m', F16, 'az ABCDEFGH téglatest', 500), cs('m', { mutat: ['k'] }), sor('red', 'a', 'kitérő: AE, DH, EF, HG')] },
      { say: 'b) A testátló: a három él négyzetösszegének gyöke. 100 plusz 25 plusz 100, az gyök 225, vagyis 15 centiméter.',
        show: [cs('m', { rejt: ['k'], mutat: ['t'] }), lev('b)   AG', '√(10² + 5² + 10²)'), lev('', '√225 = <b>15 cm</b>')] },
      { say: 'c) Az alaplapra a CG él merőleges, ez 10. A szinusz 10 per 15, a szög 41,8 fok.',
        show: [cs('m', { mutat: ['f'] }), lev('c)   sin φ', `${tort(10, 15)} ≈ 0,6667`, 'CG : AG', { uj: true }), lev('φ', '<b>41,8°</b>', '', { jel: '≈' })] },
      { say: 'Ellenőrzés tangenssel: az AC gyök 125, körülbelül 11,18. 10 osztva 11,18 az 0,894, ennek is 41,8 fok a szöge.', show: ELL(nt(`tg φ = ${tort(10, '√125')} ≈ 0,894`)) },
      { say: 'Ha 45 fok jött ki, akkor az AB élt vetted vetületnek az AC helyett. Ügyes voltál, ha mindhárom megvan!',
        show: [telj(valasz('AE, DH, EF, HG;      <b>15 cm</b>;      <b>41,8°</b>')), telj(jegyzet('45°? Akkor az AB-vel számoltál, de a vetület az <b>AC</b>!'))] },
    ] },
    // 17
    { kicker: 'Csapdák', title: 'Igaz vagy hamis?', steps: [
      { say: 'Még négy állítás, ezek a tipikus csapdák. Az első: ha egy egyenes merőleges a sík egyik egyenesére, akkor merőleges a síkra. Két metsző egyenes kell hozzá, egy kevés. Hamis.',
        show: hamis('ha e merőleges a sík <b>egy</b> egyenesére, akkor merőleges a síkra') },
      { say: 'A második: a merőleges vetület soha nem hosszabb az eredeti szakasznál. A vetület befogó, a szakasz az átfogó. Legfeljebb egyenlők, ha a szakasz párhuzamos a síkkal. Igaz.',
        show: igaz('a szakasz vetülete nem lehet hosszabb a szakasznál') },
      { say: 'A harmadik: ha egy kocka élét kétszeresére növeled, a testátló hajlásszöge is kétszeres lesz. A szög csak az arányoktól függ, minden kockában 35,3 fok. Hamis.',
        show: hamis('kétszeres élű kockában a testátló hajlásszöge is kétszeres') },
      { say: 'A negyedik: a szabályos gúla minden oldaléle ugyanakkora szöget zár be az alaplappal. A magasság közös, a fél átlók egyenlők, tehát a derékszögű háromszögek egybevágók. Igaz.',
        show: igaz('a szabályos gúla minden oldaléle egyforma szögben áll') },
      { say: 'Ha elakadsz, vedd elő a tolltartódat vagy egy dobozt! Egy igazi tárgyon sokkal könnyebb meglátni a derékszöget.', show: jegyzet('Vizsgán is segít: egy papírlap és két toll már modellezi a síkot és az egyenest.') },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Két egyenes a térben lehet metsző, párhuzamos vagy kitérő. A kitérőknek nincs közös síkjuk.', show: sor('blue', '1', 'két egyenes: metsző, párhuzamos vagy <b>kitérő</b>') },
      { say: 'Egy egyenes merőleges a síkra, ha a sík két metsző egyenesére merőleges.', show: sor('green', '2', 'merőleges a síkra: két <b>metsző</b> egyenesére merőleges') },
      { say: 'A hajlásszöget mindig a merőleges vetülettel mérd!', show: sor('amber', '3', 'hajlásszög: az egyenes és a <b>merőleges vetülete</b> között') },
      { say: 'A téglatest testátlója gyök a négyzet plusz b négyzet plusz c négyzet. Kockában a gyök 3.', show: sor('purple', '4', nt('testátló: √(a² + b² + c²)') + ',   ' + nt('kockában: a√3')) },
      { say: 'És a menet: test, síkmetszet, derékszögű háromszög, számolás. A következő videóban ezt gyakoroljuk. Ügyes voltál, szia!', show: eredmeny('Keresd a derékszögű háromszöget! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
