// Érettségi · 14. Térgeometria · 14.1 Térelemek, szögek és távolságok a térben · FELADATMEGOLDÁS (középszint)
// Egy hivatalos (OH) középszintű részfeladat: 2026. máj. 18. b) (3 p), a pontozás a javítási-értékelési útmutatóból; hét saját, érettségi szintű
// gyakorló feladat (helyzetek a kockában, kocka lapátlóból, szoba átlója, kifeszített torony, egyenlő élű gúla, téglatest visszafelé, háromszög a téglatestben),
// fejtörő (hangya a kockán) és házi kihívás. A 2026. máj. 18. a) – 3.4 tananyag, c), d) – 9.2, e) – 2.3 feladatmegoldas (csak visszautalás).
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. Ábrák: ../abrak141.js és a közös ../../ter.js.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const { T, test, SZ, LAP, SZOG, DER, OLD, PT } = require('../abrak141');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const nt = (x) => `<span style="white-space:nowrap">${x}</span>`;
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const OTLET = (html) => sor('amber', '💡', html);
const TR = (id, svg, leiras, w = 540) => T.TR(id, svg, leiras, w);
const KARTYA = (say, n, szint, forras, pont, html, abra) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [...(abra ? [abra, feladat(n, szint, forras, pont, html)] : [telj(feladat(n, szint, forras, pont, html))]), telj({ ...SZUNET().show, eltunik: true })] });

// 1. feladat: helyzetek a kockában
const K = T.kocka(4);
const F1 = test(K, [
  SZ('a', 'A', 'H', 'purple'), SZ('a', 'B', 'G', 'red'), SZ('b', 'A', 'F', 'purple'), SZ('b', 'C', 'D', 'red'),
  SZ('c', 'A', 'C', 'purple'), SZ('c', 'B', 'D', 'red'), SZ('d', 'A', 'G', 'purple'), SZ('d', 'B', 'F', 'red')], { W: 500, yaw: 30, tilt: 22 });
const F1U = test(K, [], { W: 420, hmax: 400, yaw: 30, tilt: 22 });
// 2. feladat: a kézipoggyász, 55 × 40 × 23
const B = T.teglatest(55, 40, 23);
const F2 = test(B, [
  LAP('h', ['A', 'C', 'G'], 'sarga'), SZ('l', 'A', 'C', 'green'), SZ('h', 'C', 'G', 'red'), DER('h', 'C', 'A', 'G'), SZ('h', 'A', 'G', 'purple', { w: 9 }),
  OLD(null, 'A', 'B', '55', { tav: -26, m: 36 }), OLD(null, 'B', 'C', '40', { tav: -28, m: 36 }), OLD(null, 'C', 'G', '23', { tav: -30, m: 36 })], { W: 560, yaw: 32, tilt: 22 });
// 3. feladat: kocka a lapátlóból
const F3 = test(K, [
  LAP('t', ['A', 'C', 'G'], 'sarga'), SZ(null, 'A', 'C', 'green'), SZ('t', 'C', 'G', 'red'), SZ('t', 'A', 'G', 'purple', { w: 9 }), DER('t', 'C', 'A', 'G'),
  DER('l', 'B', 'A', 'C', { m: 28 }), OLD(null, 'A', 'B', 'a', { tav: -26, m: 40 }), OLD(null, 'B', 'C', 'a', { tav: -26, m: 40 })], { W: 480, yaw: 32, tilt: 24 });
// 4. feladat: szoba 4 × 3 × 2,6
const S = T.teglatest(4, 3, 2.6);
const F4 = test(S, [
  LAP('a', ['A', 'C', 'G'], 'sarga'), SZ('v', 'A', 'C', 'green'), SZ('a', 'C', 'G', 'red'), DER('a', 'C', 'A', 'G'), SZOG('a', 'A', 'C', 'G', 'α', { iv: 118, ld: 26 }),
  LAP('b', ['A', 'F', 'G'], 'zold'), SZ('b', 'A', 'F', 'green'), SZ('b', 'F', 'G', 'red'), DER('b', 'F', 'A', 'G'), SZOG('b', 'A', 'F', 'G', 'β', { iv: 190, ld: 24, szin: 'red' }),
  SZ(null, 'A', 'G', 'purple', { w: 9 }), OLD(null, 'A', 'B', '4', { tav: -26, m: 38 }), OLD(null, 'B', 'C', '3', { tav: -26, m: 38 }), OLD(null, 'C', 'G', '2,6', { tav: -34, m: 38 })], { W: 560, yaw: 15, tilt: 24 });
// a fejtörő: hangya a kockán – kiterítés
const FH = test(K, [SZ('e', 'A', 'B', 'red'), SZ('e', 'B', 'G', 'red'), PT(null, 'A', '', 'b', { szin: 'red', pr: 11 }), PT(null, 'G', '', 'b', { szin: 'green', pr: 11 }),
  SZ('u', 'A', [4, 0, 2], 'green'), SZ('u', [4, 0, 2], 'G', 'green'), PT('u', [4, 0, 2], 'M', 'j', { szin: 'green' })], { W: 420, hmax: 400, yaw: 34, tilt: 20 });
const FK = T.sik({ W: 560, hmax: 330, P: { A: [0, 0], B: [10, 0], C: [20, 0], G: [20, 10], F: [10, 10], E: [0, 10], M: [10, 5] } }, [
  { t: 'lap', p: ['A', 'B', 'F', 'E'], fill: 'kek', op: 0.35, szin: 'blue', w: 4 }, { t: 'lap', p: ['B', 'C', 'G', 'F'], fill: 'sarga', op: 0.45, szin: 'blue', w: 4 },
  SZ('r', 'A', 'B', 'red', { w: 6 }), SZ('r', 'B', 'G', 'red', { w: 6 }), SZ('g', 'A', 'G', 'green', { w: 9 }), PT('g', 'M', 'M', 'fb', { szin: 'green' }),
  OLD(null, 'A', 'B', '10', { tav: -24, m: 34 }), OLD(null, 'B', 'C', '10', { tav: -24, m: 34 }), OLD(null, 'C', 'G', '10', { tav: -28, m: 34 }),
  PT(null, 'A', 'A', 'lb'), PT(null, 'B', 'B', 'l'), PT(null, 'C', 'C', 'lj'), PT(null, 'G', 'G', 'fj'), PT(null, 'F', 'F', 'f'), PT(null, 'E', 'E', 'fb')]);
// 5. feladat: torony három kötéllel
const ko = (f) => [10 * Math.cos(f * Math.PI / 180), 10 * Math.sin(f * Math.PI / 180), 0];
const P5 = { T: [0, 0, 0], C: [0, 0, 24], P: ko(200), Q: ko(320), R: ko(80) };
const F5 = T.ter({ W: 520, hmax: 500, yaw: 0, tilt: 20, P: P5 }, [
  { t: 'lap', p: ['P', 'Q', 'R'], fill: 'zold', op: 0.3, szin: 'szurke', w: 3 }, LAP('h', ['P', 'T', 'C'], 'sarga'), SZ('h', 'P', 'T', 'green'), DER('h', 'T', 'P', 'C'), SZOG('f', 'P', 'T', 'C', 'α', { iv: 58, ld: 24 }),
  SZ('o', 'P', 'Q', 'amber'), SZ('o', 'T', 'Q', 'green', { w: 5 }), SZ('o', 'T', 'P', 'green', { w: 5 }), SZ(null, 'T', 'C', 'red', { w: 10 }), SZ(null, 'P', 'C', 'purple', { w: 6 }), SZ(null, 'Q', 'C', 'purple', { w: 6 }), SZ(null, 'R', 'C', 'purple', { w: 6 }),
  OLD(null, 'P', 'C', '26', { m: 36, szin: 'purple' }), OLD('h', 'P', 'T', '10', { tav: -24, m: 34, szin: 'green' }), PT(null, 'C', 'C', 'f'), PT(null, 'T', 'T', 'fj'), PT(null, 'P', 'P', 'b'), PT(null, 'Q', 'Q', 'j'), PT(null, 'R', 'R', 'j')]);
const h5 = 5 * Math.sqrt(3);
const F5B = T.sik({ W: 420, hmax: 380, P: { P: [-h5, -5], Q: [h5, -5], R: [0, 10], T: [0, 0], F: [0, -5] } }, [
  { t: 'lap', p: ['P', 'Q', 'R'], fill: 'zold', op: 0.3, szin: 'szurke', w: 4 }, SZ(null, 'T', 'P', 'green'), SZ(null, 'T', 'Q', 'green'), SZ(null, 'T', 'R', 'green', { w: 4 }), SZ(null, 'P', 'Q', 'amber'), { t: 'szak', a: 'T', b: 'F', szin: 'red', w: 5 }, DER(null, 'F', 'Q', 'T'),
  SZOG(null, 'T', 'F', 'Q', '60°', { iv: 34, ld: 18, m: 26 }), OLD(null, 'P', 'T', '10', { m: 34, szin: 'green' }), PT(null, 'T', 'T', 'fj'), PT(null, 'P', 'P', 'b'), PT(null, 'Q', 'Q', 'j'), PT(null, 'R', 'R', 'f'), PT(null, 'F', 'F', 'l')]);
// 6. feladat: egyenlő élű gúla
const G6 = T.szabalyosGula(4, 10, 10 / Math.SQRT2);
const F6 = test(G6, [
  LAP('h', ['A', 'O', 'S'], 'sarga'), SZ('d', 'A', 'C', 'green', { w: 5 }), SZ('d', 'A', 'O', 'green'), SZ(null, 'O', 'S', 'red', { w: 6 }), DER('h', 'O', 'A', 'S'), SZ('h', 'A', 'S', 'purple', { w: 9 }), SZOG('h', 'A', 'O', 'S', 'α', { iv: 74, ld: 24 }),
  OLD(null, 'A', 'B', '10', { tav: -26, m: 38 }), PT(null, 'O', 'O', 'lj', { pr: 5 })], { W: 540, yaw: 32, tilt: 20 });
// 7. feladat: négyzetes téglatest a testátlóból
const a7 = 6 / Math.SQRT2, T7 = T.teglatest(a7, a7, 6 * Math.sqrt(3));
const F7 = test(T7, [
  LAP('h', ['A', 'C', 'G'], 'sarga'), SZ('h', 'A', 'C', 'green'), SZ('h', 'C', 'G', 'red'), DER('h', 'C', 'A', 'G'), SZ(null, 'A', 'G', 'purple', { w: 9 }), SZOG(null, 'A', 'C', 'G', '60°', { iv: 46, ld: 22, m: 28 }), SZ('n', 'A', 'B', 'amber'), SZ('n', 'B', 'C', 'amber')], { W: 380, hmax: 500, yaw: 39, tilt: 22 });
// 8. feladat: ACF háromszög a 4 × 3 × 4-es téglatestben
const T8 = T.teglatest(4, 3, 4);
const F8 = test(T8, [
  LAP(null, ['A', 'C', 'F'], 'sarga', { op: 0.7 }), SZ(null, 'A', 'C', 'green'), SZ(null, 'C', 'F', 'red'), SZ(null, 'A', 'F', 'purple'),
  OLD(null, 'A', 'B', '4', { tav: -26, m: 38 }), OLD(null, 'B', 'C', '3', { tav: -26, m: 38 }), OLD(null, 'C', 'G', '4', { tav: -26, m: 38 })], { W: 500, yaw: 32, tilt: 24 });
const f8 = Math.sqrt(32), m8 = Math.sqrt(17);
const F8B = T.sik({ W: 460, hmax: 430, P: { A: [-f8 / 2, 0], F: [f8 / 2, 0], C: [0, m8], M: [0, 0] } }, [
  { t: 'lap', p: ['A', 'F', 'C'], fill: 'sarga', op: 0.45, szin: false }, SZOG('sz', 'A', 'M', 'C', 'α', { iv: 58 }), SZOG('sz', 'C', 'A', 'F', 'γ', { iv: 52, ld: 28 }), SZ(null, 'A', 'F', 'purple'), SZ(null, 'A', 'C', 'green'), SZ(null, 'F', 'C', 'red'),
  SZ('m', 'C', 'M', 'blue', { w: 5 }), DER('m', 'M', 'F', 'C'), OLD(null, 'A', 'C', '5', { szin: 'green', m: 38 }), OLD(null, 'C', 'F', '5', { szin: 'red', m: 38 }), OLD(null, 'A', 'F', '√32', { tav: -26, szin: 'purple', m: 38 }), OLD('m', 'M', 'C', 'm', { tav: -22, szin: 'blue', m: 36 }),
  PT(null, 'A', 'A', 'lb'), PT(null, 'F', 'F', 'lj'), PT(null, 'C', 'C', 'f')]);
// házi: szabályos hatoldalú gúla
const G9 = T.szabalyosGula(6, 6, 8);
const F9 = test(G9, [OLD(null, 'A', 'B', '6', { tav: -26, m: 38 }), OLD(null, 'C', 'S', '10', { tav: -32, m: 38 })], { W: 440, hmax: 360, yaw: 20, tilt: 20 });

module.exports = {
  id: 'erettsegi_14_1_terelemek_feladatmegoldas',
  course: 'Érettségi · 14. Térgeometria',
  lesson: 'Szögek és távolságok a térben – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most a térbeli szögeket és távolságokat gyakoroljuk: egy igazi érettségi feladattal és hét gyakorló feladattal.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy hangya egy 10 centis kocka egyik csúcsában ül. A testátló túlsó végén, az átellenes csúcsban egy morzsa van. A hangya csak a kocka felületén mászhat. Legalább mekkora utat kell megtennie?',
      show: [{ t: 'emojik', e: ['🐜', '🧊', '🍞'], at: 0.1 }, { t: 'iras', text: 'él: 10 cm, legrövidebb út = ?', at: 0.7 }] },
    { say: 'A választ a negyedik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz kocka, bőrönd, egy szoba és egy torony, aztán gúla, és a végén egy háromszög a téglatest belsejében.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Kocka és bőrönd', szo: 'bőrönd' }, { html: 'Szoba, torony', szo: 'torony' },
        { html: 'Gúla', szo: 'gúla' }, { html: 'Háromszög a testben', szo: 'háromszög' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 14. Térgeometria · 14.1', title: 'Szögek és távolságok a térben – feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Egyenesek a kockában', steps: [
      KARTYA('Bemelegítés, gyakorló feladat. Az ABCDEFGH kockában döntsd el, hogy a két egyenes metsző, párhuzamos vagy kitérő! a) AH és BG, b) AF és CD, c) AC és BD, d) AG és BF.',
        1, 1, GY, undefined, 'Metsző, párhuzamos vagy kitérő?\na) AH és BG          b) AF és CD\nc) AC és BD          d) AG és BF', TR('k', F1U, 'az ABCDEFGH kocka', 430)),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: két kérdés a helyzethez', steps: [
      { say: 'Két kérdést tegyél fel! Egy irányba mutatnak? Van közös pontjuk? a) Az AH a bal lap átlója, a BG a jobb lapé. Az ABGH négyszög téglalap, tehát párhuzamosak.',
        show: [TR('k', F1, 'az ABCDEFGH kocka a vizsgált egyenesekkel', 500), cs('k', { mutat: ['a'] }), sor('green', 'a', 'AH ∥ BG: <b>párhuzamosak</b>')] },
      { say: 'b) Az AF az elülső lapon van, a CD a hátsón, ezért nem találkoznak. Az irányuk is más: kitérők.', show: [cs('k', { rejt: ['a'], mutat: ['b'] }), sor('red', 'b', 'elülső és hátsó lap, más irány: <b>kitérők</b>')] },
      { say: 'c) Az AC és a BD az alaplap két átlója. Metszik egymást, a négyzet középpontjában.', show: [cs('k', { rejt: ['b'], mutat: ['c'] }), sor('blue', 'c', 'az alaplap átlói: <b>metszők</b>')] },
      { say: 'd) Vigyázat, az AG és a BF a rajzon keresztezi egymást! De a testátló a kocka belsejében fut, a BF pedig egy él. Kitérők.',
        show: [cs('k', { rejt: ['c'], mutat: ['d'] }), sor('red', 'd', 'a rajzon keresztezik, de <b>kitérők</b>')] },
      { say: 'Ez a tipikus hiba: a rajzon látszó metszéspont nem biztos, hogy a térben is létezik.', show: telj(jegyzet('A rajzon látszó kereszteződés nem bizonyíték a metszésre!')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Esernyő a kézipoggyászban', steps: [
      KARTYA('A második igazi érettségi feladat, 2026 májusából, 3 pontért. Egy légitársaságnál a téglatest alakú szabványos kézipoggyász méretei 55-ször 40-szer 23 centiméter. Igazold, hogy egy 75 centi hosszú esernyő még átlósan sem fér el benne!',
        2, 1, '2026. május · II. rész, 18. b)', 3, `Egy légitársaságnál a (téglatest alakú) szabványos kézipoggyász méretei:\n${nt('55 cm × 40 cm × 23 cm.')}\nb) Igazolja, hogy egy 75 cm hosszú esernyő még átlósan sem fér el egy ilyen szabványos kézipoggyászban!`),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: a leghosszabb szakasz', steps: [
      { say: 'A téglatest leghosszabb szakasza a testátló. Ha az is rövidebb 75-nél, akkor az esernyő sehogy sem fér be.',
        show: [TR('b', F2, 'a kézipoggyász téglatestként: 55 × 40 × 23 cm', 560), OTLET('elég a testátlót megnézni')] },
      { say: 'Az 55-ször 40-es lap átlója Pitagorasz-tétellel: 55 a négyzeten plusz 40 a négyzeten, a gyök alatt 4625. Ez körülbelül 68 centi.', show: [cs('b', { mutat: ['l'] }), lev('lapátló', '√(55² + 40²)'), lev('', '√4625 ≈ 68 cm')] },
      { say: 'A testátló: gyök 4625 plusz 23 a négyzeten, vagyis gyök 5154. Ez körülbelül 71,8 centi.', show: [cs('b', { mutat: ['h'] }), lev('testátló', '√(4625 + 23²)', '', { uj: true }), lev('', '√5154 ≈ 71,8 cm')] },
      { say: '71,8 kisebb, mint 75, tehát az esernyő valóban nem fér el. Ezt a mondatot is írd le, mert igazolás volt a feladat!', show: valasz(nt('71,8 &lt; 75, <b>nem fér el</b>')) },
      { say: 'A pontozás: 1 pont a lapátló, 1 pont a testátló, 1 pont a következtetés. Egy lépésben, a testátló képletével is teljes a megoldás.',
        show: [telj(pontok('lapátló: 1 + testátló: 1 + következtetés: 1')), telj(jegyzet('Aki csak a lapátlót számolja ki, még nem igazolt semmit!'))] },
      { say: 'Ennek a feladatnak a többi részét már megoldottuk: a poggyász térfogatát a 3.4-es, az utasforgalmat a 9.2-es, az ülőhelyeket a 2.3-as videóban.',
        show: telj(sor('indigo', '↺', 'a) 3.4-es tananyag;   c), d) 9.2-es,   e) 2.3-as feladatvideó')) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Kocka a lapátlójából', steps: [
      KARTYA('A harmadik gyakorló feladat. Egy kocka lapátlója 10 centiméter. a) Milyen hosszú a kocka éle? b) Milyen hosszú a testátlója? Két tizedesjegyre kerekíts!',
        3, 1, GY, undefined, 'Egy kocka lapátlója 10 cm. Számítsd ki két tizedesjegyre kerekítve\na) a kocka élét,\nb) a kocka testátlóját!'),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: előbb az él', steps: [
      { say: 'Az ABC háromszög derékszögű, mindkét befogója az a él, az átfogója 10. A Pitagorasz-tétel szerint 2a négyzet egyenlő 100. Osztunk 2-vel: a négyzet egyenlő 50.',
        show: [TR('k', F3, 'a élű kocka, az AC lapátló 10 cm', 480), cs('k', { mutat: ['l'] }), lev(`${N('a')} + ${N('a')}`, '10²', 'összevonás'), lev(`2${N('a')}`, '100', ': 2'), lev(N('a'), '50', '√')] },
      { say: 'Az él gyök 50, körülbelül 7,07 centi. A pontos értéket vidd tovább!', show: valasz(nt('a) a = √50 ≈ <b>7,07 cm</b>')) },
      { say: 'A testátlónál az ACG háromszög kell: a befogók 10 és gyök 50, az átfogó négyzete 100 plusz 50.', show: [cs('k', { mutat: ['t'] }), lev(N('AG'), '10² + 50', 'ACG háromszög', { uj: true }), lev('', '150', '√')] },
      { say: 'A testátló gyök 150, körülbelül 12,25 centi.', show: valasz(nt('b) AG = √150 ≈ <b>12,25 cm</b>')) },
      { say: 'Ellenőrzés: a testátló az él gyök 3-szorosa. 7,07-szer 1,732 az 12,25. A tipikus hiba: a 10-et veszik élnek. Olvasd el még egyszer, mi volt adott!',
        show: [telj(ELL('7,071 · √3 ≈ 12,25')), telj(jegyzet('A 10 cm a <b>lapátló</b>, nem az él!'))] },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Zsinór a szobában', steps: [
      KARTYA('A negyedik gyakorló feladat. Egy szoba 4 méter hosszú, 3 méter széles és 2,6 méter magas. A padló egyik sarkából zsinórt feszítünk a mennyezet átellenes sarkába. a) Milyen hosszú a zsinór? b) Mekkora szöget zár be a padlóval? c) És a 4 méter hosszú fallal?',
        4, 2, GY, undefined, 'Egy szoba 4 m hosszú, 3 m széles és 2,6 m magas. A padló egyik sarkából egyenes zsinórt feszítünk a mennyezet átellenes sarkába.\na) Milyen hosszú a zsinór?\nb) Mekkora szöget zár be a padlóval?\nc) Mekkora szöget zár be a 4 m hosszú fallal?'),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: két lap, két vetület', steps: [
      { say: 'a) A padló átlója 3, 4, 5-ös háromszögből pontosan 5 méter. A zsinór négyzete 25 plusz 2,6 a négyzeten, az 31,76. Ennek a gyöke körülbelül 5,64 méter.',
        show: [TR('s', F4, 'a szoba: 4 × 3 × 2,6 méter, AG a zsinór', 560), cs('s', { mutat: ['v'] }), lev('a)   AC', '√(4² + 3²) = 5 m'), lev(N('AG'), '5² + 2,6² = 31,76', '√'), lev('AG', '√31,76 ≈ <b>5,64 m</b>')] },
      { say: 'b) A padlón a zsinór vetülete az AC. A tangens 2,6 per 5, a szög 27,5 fok.', show: [cs('s', { mutat: ['a'] }), lev('b)   tg α', `${tort('2,6', 5)} = 0,52`, 'CG : AC', { uj: true }), lev('α', '<b>27,5°</b>', '', { jel: '≈' })] },
      { say: 'c) A 4 méteres fal az elülső lap. Erre a 3 méteres él merőleges, ezért a G vetülete az F. A szinusz 3 per 5,64, a szög 32,2 fok.',
        show: [cs('s', { rejt: ['a', 'v'], mutat: ['b'] }), lev('c)   sin β', `${tort(3, '√31,76')} ≈ 0,5323`, 'FG : AG', { uj: true }), lev('β', '<b>32,2°</b>', '', { jel: '≈' })] },
      { say: 'A válaszok: 5,64 méter, 27,5 fok és 32,2 fok.', show: telj(valasz('<b>5,64 m</b>;      <b>27,5°</b>;      <b>32,2°</b>')) },
      { say: 'A tipikus hiba: a falnál is a padló átlóját használják. Minden laphoz új vetület, új háromszög tartozik! Az átfogó viszont mindig a zsinór.', show: telj(jegyzet('Másik lap ⟶ másik vetület. Az átfogó marad a testátló.')) },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a hangya útja', steps: [
      { say: 'És itt a videó eleji kérdés! A 10 centis kockán az A csúcsból a G-be kell jutni, de csak a felületen. A testátló, a 17,3 centi, tehát nem járható.',
        show: [TR('h', FH, 'a kocka, a hangya az A csúcsban, a morzsa a G-ben', 420), sor('blue', '1', nt('testátló: 10√3 ≈ 17,3 cm, nem járható'))] },
      { say: 'Sokan így mennének: végig egy élen, aztán a lap átlóján. Ez 10 plusz 14,14, összesen 24,1 centi.', show: [cs('h', { mutat: ['e'] }), lev('él + lapátló', '10 + 10√2'), lev('', '24,1 cm', '', { jel: '≈' })] },
      { say: 'Van jobb! Hajtsd ki a két szomszédos lapot egy síkba, mint egy dobozt. Egy 20-szor 10-es téglalapot kapsz.', show: OTLET('hajtsd ki a két lapot egy síkba:\n20 × 10-es téglalap') },
      { say: 'Ezen a legrövidebb út az egyenes, a téglalap átlója: gyök 500, körülbelül 22,4 centi.', show: [cs('h', { rejt: ['e'], mutat: ['u'] }), lev('átló', '√(20² + 10²)', '', { uj: true }), lev('', '√500 ≈ 22,4 cm')] },
      { say: 'A hangya tehát egy él felezőpontján megy át, és 22,4 centit mászik.', show: valasz('kb. <b>22,4 cm</b>, egy él felezőpontján át') },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'Így látszik a kihajtott lapokon', steps: [
      { say: 'Nézd meg síkban is! A piros út megtörik a B-nél, a zöld egyenes.', show: [TR('k', FK, 'a kocka két szomszédos lapja egy síkba hajtva', 580), cs('k', { mutat: ['r', 'g'] }), sor('green', '1', 'két pont között az egyenes a legrövidebb')] },
      { say: 'A háromszög-egyenlőtlenség miatt a zöld biztosan rövidebb. Az M pont pedig a szimmetria miatt a BF él felezőpontja.', show: sor('blue', '2', 'M a BF él felezőpontja') },
      { say: 'Ez a trükk, a kiterítés, a henger és a kúp palástjánál is előjön majd. Ha felületen kell utat keresni, teríts ki!', show: telj(eredmeny('Legrövidebb út a felületen? Terítsd ki!')) },
    ] },
    // 12
    { kicker: '5. feladat', title: 'Kifeszített torony', steps: [
      KARTYA('Az ötödik gyakorló feladat. Egy függőleges adótornyot a csúcsánál három, egyenként 26 méteres, egyenesen kifeszített kötél tart. A kötelek a vízszintes talajon a torony talppontjától 10 méterre vannak rögzítve, egy szabályos háromszög csúcsaiban. a) Milyen magas a torony? b) Mekkora szöget zárnak be a kötelek a talajjal? c) Milyen messze van egymástól két rögzítési pont?',
        5, 2, GY, undefined, 'Egy függőleges adótornyot a csúcsánál három, egyenként 26 m-es, egyenesen kifeszített kötél tart. A kötelek a vízszintes talajon, a torony talppontjától 10 m-re vannak rögzítve, egy szabályos háromszög csúcsaiban.\na) Milyen magas a torony?\nb) Mekkora szöget zárnak be a kötelek a talajjal?\nc) Milyen messze van egymástól két rögzítési pont?'),
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: a torony és egy kötél', steps: [
      { say: 'A torony merőleges a talajra, tehát a talaj minden egyenesére is. A PTC háromszög derékszögű, az átfogója a 26 méteres kötél.',
        show: [TR('t', F5, 'a TC torony három kötéllel, a rögzítési pontok: P, Q, R', 460), cs('t', { mutat: ['h'] }), sor('blue', '1', 'TC ⊥ talaj ⟶ TC ⊥ PT')] },
      { say: 'A torony befogó, ezért kivonunk: 26 a négyzeten mínusz 10 a négyzeten, az 676 mínusz 100, vagyis 576.', show: [lev(N('TC'), '26² − 10²', 'Pitagorasz-tétel'), lev('', '676 − 100 = 576', '√')] },
      { say: 'Gyököt vonunk: a torony 24 méter magas.', show: valasz(nt('a) TC = <b>24 m</b>')) },
      { say: 'A kötél vetülete a talajon a PT. A koszinusz 10 per 26, a szög 67,4 fok.', show: [cs('t', { mutat: ['f'] }), lev('cos α', `${tort(10, 26)} ≈ 0,3846`, 'PT : PC', { uj: true }), valasz(nt('b) α ≈ <b>67,4°</b>'))] },
      { say: 'Mindhárom kötélre ugyanaz a háromszög jön ki, ezért a szögek is egyenlők.', show: sor('green', '2', 'mindhárom kötélnél ugyanaz a háromszög') },
      { say: 'A tipikus hiba: a 10 métert két rögzítési pont távolságának veszik. Az a c) kérdés, nézzük!', show: telj(jegyzet('A 10 m a <b>talpponttól</b> mért távolság, nem két rögzítési ponté!')) },
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: a talaj felülnézetben', steps: [
      { say: 'c) Itt a talaj felülnézetben. A T a szabályos háromszög középpontja, tőle mindhárom csúcs 10 méterre van.',
        show: [TR('f', F5B, 'a PQR szabályos háromszög és a középpontja, T', 440), sor('blue', '3', 'TP = TQ = TR = 10 m')] },
      { say: 'A PTQ szög 120 fok, egyenlő szárú a háromszög. Felezd meg a T-ből induló magassággal: 60 fokos derékszögű háromszöget kapsz.', show: sor('amber', '4', 'PTQ szög = 360° : 3 = 120°, a fele 60°') },
      { say: 'A PQ fele 10-szer szinusz 60 fok, az 8,66. A PQ ennek a kétszerese, 17,3 méter.', show: [lev(tort('PQ', 2), '10 · sin 60°', '· 2'), lev('PQ', '20 · sin 60°'), valasz(nt('c) PQ ≈ <b>17,3 m</b>'))] },
      { say: 'Ellenőrzés Pitagorasz-tétellel: a másik befogó 5. 5 a négyzeten plusz 8,66 a négyzeten az 100, vagyis 10 a négyzeten. Jó.', show: telj(ELL('5² + 8,66² ≈ 100 = 10²')) },
      { say: 'Jegyezd meg: ha egy sík részletet nézel, rajzold le külön, felülnézetben. Ott a szögek és a hosszak nem torzulnak.', show: telj(eredmeny('Felülnézetben semmi sem torzul')) },
    ] },
    // 15
    { kicker: '6. feladat', title: 'Gúla egyforma élekkel', steps: [
      KARTYA('A hatodik gyakorló feladat. Egy négyzet alapú gúla mind a nyolc éle 10 centiméter. a) Milyen magas a gúla? b) Mekkora szöget zárnak be az oldalélek az alaplappal?',
        6, 2, GY, undefined, 'Egy négyzet alapú gúla mind a nyolc éle 10 cm hosszú.\na) Milyen magas a gúla?\nb) Mekkora szöget zárnak be az oldalélek az alaplappal?'),
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: egy meglepő szög', steps: [
      { say: 'Az oldalélek egyenlők, ezért a csúcs az alapnégyzet középpontja fölött van. Az AOS háromszöget keressük.',
        show: [TR('g', F6, 'négyzet alapú gúla, minden éle 10 cm', 540), sor('blue', '1', 'SO ⊥ alaplap, AS = 10 cm')] },
      { say: 'Az AO az átló fele: 10 gyök 2 osztva 2-vel, az 5 gyök 2, körülbelül 7,07.', show: [cs('g', { mutat: ['d'] }), lev('AO', tort('10√2', 2), 'az átló fele'), lev('', '5√2 ≈ 7,07 cm')] },
      { say: 'A magasság négyzete 10 a négyzeten mínusz 5 gyök 2 a négyzeten: 100 mínusz 50, az 50. A magasság is gyök 50, vagyis 7,07 centi.', show: [cs('g', { mutat: ['h'] }), lev(N('SO'), '10² − (5√2)²', 'Pitagorasz-tétel', { uj: true }), lev('', '100 − 50 = 50', '√'), valasz(nt('a) SO = √50 ≈ <b>7,07 cm</b>'))] },
      { say: 'Nézd csak: a két befogó egyenlő! Számológép sem kell, a szög pontosan 45 fok.', show: valasz(nt('b) AO = SO   ⟶   α = <b>45°</b>')) },
      { say: 'A tipikus hiba a 60 fok. Az oldallapok valóban szabályos háromszögek, de az ő 60 fokuk az él és az alapél szöge, nem az él és az alaplap szöge.',
        show: telj(jegyzet('60° az oldalél és az <b>alapél</b> szöge. Az <b>alaplappal</b> 45°-ot zár be!')) },
    ] },
    // 17
    { kicker: '7. feladat', title: 'Téglatest visszafelé', steps: [
      KARTYA('A hetedik gyakorló feladat. Egy négyzet alapú téglatest testátlója 12 centi, és 60 fokos szöget zár be az alaplappal. Milyen hosszúak a téglatest élei?',
        7, 3, GY, undefined, 'Egy négyzet alapú téglatest testátlója 12 cm, és 60°-os szöget zár be az alaplappal.\nMilyen hosszúak a téglatest élei?'),
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: a testátlóból az élek', steps: [
      { say: 'A testátló vetülete az alaplap átlója, az AC. A 60 fok tehát az ACG háromszög A csúcsánál van.',
        show: [TR('t', F7, 'négyzet alapú téglatest, AG = 12 cm, 60°-os hajlásszög', 400), cs('t', { mutat: ['h'] }), sor('blue', '1', 'átfogó: AG = 12 cm, szög: 60°')] },
      { say: 'A magasság a szöggel szemben van: szinusz 60 fok egyenlő CG per 12. Szorzunk 12-vel: CG 6 gyök 3, körülbelül 10,39 centi.', show: [lev('sin 60°', tort('CG', 12), '· 12'), lev('CG', '12 · sin 60°'), lev('', '6√3 ≈ <b>10,39 cm</b>')] },
      { say: 'Az alapátló a szög melletti befogó, ide a koszinusz kell. AC egyenlő 12-szer koszinusz 60 fok, az 6 centi.', show: [lev('cos 60°', tort('AC', 12), '· 12', { uj: true }), lev('AC', '12 · cos 60° = 6 cm')] },
      { say: 'Ez még nem az alapél! A négyzet átlója az oldal gyök 2-szöröse, tehát osztunk gyök 2-vel: 6 per gyök 2, körülbelül 4,24 centi.', show: [cs('t', { mutat: ['n'] }), lev('AB · √2', '6', ': √2', { uj: true }), lev('AB', `${tort(6, '√2')} ≈ <b>4,24 cm</b>`)] },
      { say: 'Az élek tehát 4,24, 4,24 és 10,39 centiméteresek. Ellenőrzés: 18 plusz 18 plusz 108 az 144, ez 12 a négyzeten.',
        show: [telj(valasz('<b>4,24 cm</b>, <b>4,24 cm</b>, <b>10,39 cm</b>')), telj(ELL('18 + 18 + 108 = 144 = 12²'))] },
    ] },
    // 19
    { kicker: '8. feladat', title: 'Háromszög a téglatestben', steps: [
      KARTYA('A nyolcadik a legnehezebb. Az ABCDEFGH téglatestben AB 4, BC 3, CG 4 centiméter. Három lapátló az ACF háromszöget adja. a) Mekkorák az oldalai? b) Mekkorák a szögei? c) Mekkora a területe?',
        8, 3, GY, undefined, 'AB = 4 cm, BC = 3 cm, CG = 4 cm.\nAz ACF háromszög oldalai lapátlók.\na) Mekkorák az oldalai?\nb) Mekkorák a szögei?\nc) Mekkora a területe?', TR('h', F8, 'az ABCDEFGH téglatest, benne az ACF háromszög', 500)),
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: rajzold ki síkban!', steps: [
      { say: 'a) Minden oldal egy lap átlója. AC gyök 16 plusz 9, az 5. CF gyök 9 plusz 16, az is 5. Az AF gyök 16 plusz 16, vagyis gyök 32, körülbelül 5,66.',
        show: [TR('s', F8B, 'az ACF háromszög síkban: 5, 5 és √32', 460), lev('a)   AC', '√(4² + 3²) = <b>5</b>'), lev('CF', '√(3² + 4²) = <b>5</b>'), lev('AF', '√(4² + 4²)'), lev('', '√32 ≈ <b>5,66</b>')] },
      { say: 'Egyenlő szárú! Húzd be a magasságot, ez felezi az alapot. Az alfa koszinusza gyök 32 fele osztva 5-tel, körülbelül 0,5657, ebből alfa 55,6 fok.',
        show: [cs('s', { mutat: ['m', 'sz'] }), lev('b)   cos α', `${tort('√32 : 2', 5)} ≈ 0,5657`, 'fél alap : szár', { uj: true }), lev('α', '<b>55,6°</b>', '', { jel: '≈' })] },
      { say: 'Az F-nél is ennyi. A C-nél a maradék: 180-ból levonjuk a két egyenlő szöget, ez 68,9 fok.', show: [lev('γ', '180° − 2 · 55,55°', 'szögösszeg', { uj: true }), lev('', '<b>68,9°</b>', '', { jel: '≈' })] },
    ] },
    // 21
    { kicker: '8. feladat', title: '8. megoldás: a háromszög területe', steps: [
      { say: 'c) Ugyanez a rajz, a behúzott magassággal. A szár 5, az alap fele gyök 32 per 2, ennek a négyzete 8. Így a magasság négyzete 25 mínusz 8, az 17.',
        show: [TR('s2', F8B, 'az ACF háromszög síkban: 5, 5 és √32, behúzott magassággal', 460), cs('s2', { mutat: ['m'] }), lev(N('m'), `5² − (${tort('√32', 2)})²`, 'Pitagorasz-tétel'), lev('', '25 − 8 = 17', '√'), lev('m', '√17 ≈ 4,12 cm')] },
      { say: 'A terület alapszor magasság per 2: gyök 32-ször gyök 17 per 2, körülbelül 11,7 négyzetcenti.',
        show: [lev('t', tort('√32 · √17', 2), 'alap · magasság : 2', { uj: true }), lev('', '<b>11,7 cm²</b>', '', { jel: '≈' })] },
      { say: 'A tipikus hiba: a B-nél lévő derékszögek miatt az ACF-et is derékszögűnek veszik. Nem az! Síkban kirajzolva ez rögtön látszik.',
        show: [telj(valasz('<b>5; 5; 5,66 cm</b>;    <b>55,6°; 55,6°; 68,9°</b>;    <b>11,7 cm²</b>')), telj(jegyzet('Az ACF háromszögben nincs derékszög: rajzold ki síkban!'))] },
    ] },
    // 22
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Mit tanultunk? „Elfér-e” kérdésnél a leghosszabb szakaszt nézd, téglatestben ez a testátló.', show: sor('blue', '1', '„elfér-e?” ⟶ testátló, és a végén mondat') },
      { say: 'Hajlásszögnél előbb a vetületet nevezd meg, csak utána számolj.', show: sor('amber', '2', 'hajlásszög ⟶ nevezd meg a vetületet!') },
      { say: 'Gúlánál az oldalélhez a fél átló kell.', show: sor('green', '3', 'gúla oldaléle ⟶ fél átló, nem fél alapél') },
      { say: 'És a kiemelt háromszöget mindig rajzold le külön is, síkban. A gyököket pontosan vidd tovább, csak a végén kerekíts.', show: sor('purple', '4', 'a háromszöget rajzold ki síkban; kerekítés csak a végén') },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás. Egy szabályos hatoldalú gúla alapéle 6, oldaléle 10 centiméter. Milyen magas a gúla, és mekkora szöget zárnak be az oldalélek az alaplappal?',
        show: [TR('g', F9, 'szabályos hatoldalú gúla, alapél 6, oldalél 10', 440), { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Egy szabályos hatoldalú gúla alapéle 6 cm, oldaléle 10 cm.\nMilyen magas a gúla, és mekkora szöget zárnak be az oldalélek az alaplappal?' }] },
      { say: 'Segítség: a szabályos hatszög hat szabályos háromszögből áll, ezért a középpontja 6 centire van a csúcsoktól.', show: telj(jegyzet('Tipp: a szabályos hatszögben a középpont és a csúcs távolsága = az oldal.')) },
      { say: 'A következő altémában a hasáb és a henger jön. Szia!', show: telj(eredmeny('Már térben is látsz! 💪')) },
    ] },
  ],
};
