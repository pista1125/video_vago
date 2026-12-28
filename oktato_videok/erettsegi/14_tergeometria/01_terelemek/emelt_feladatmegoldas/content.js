// Érettségi · Emelt szint · 14. Térgeometria · 14.1 Térelemek, szögek és távolságok a térben · EMELT SZINTŰ FELADATMEGOLDÁS
// Három hivatalos (OH) emelt szintű részfeladat: 2024. okt. 7. b) (3 p), 2023. máj. 6. a) (3 p), 2020. okt. 7. b) (11 p) – összesen 17 pont, a pontozás a
// javítási-értékelési útmutatókból; négy saját, emelt szintű gyakorló feladat (testátló három lapszöge, háromoldalú gúla, kitérő lapátlók, tetraéder merőleges élei),
// fejtörő (két lapátló szöge) és házi kihívás. Az emelt tananyag példáit nem ismétli.
// Csak visszautalás: 2020. okt. 7. a) – 7.2 E; 2021. okt. 8. c) – 11.2 E; 2022. okt. 8. c) – 2.3 E. A 2026. okt. 3. a) a 14.3-ban.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak141.js és a közös ../../ter.js.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET } = require('../../../../engine/elemek');
const { T, test, SZ, LAP, SZOG, DER, OLD, PT } = require('../abrak141');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const nt = (x) => `<span style="white-space:nowrap">${x}</span>`;
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const OTLET = (html) => sor('amber', '💡', html);
const TR = (id, svg, leiras, w = 540) => T.TR(id, svg, leiras, w);
const KARTYA = (say, n, szint, forras, pont, html, abra) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [...(abra ? [abra, feladat(n, szint, forras, pont, html)] : [telj(feladat(n, szint, forras, pont, html))]), telj(SZUNET().show)] });

// 1. feladat: a szekrény, 20 × 30 × 35
const F1 = test(T.teglatest(20, 30, 35), [
  LAP('h', ['A', 'C', 'G'], 'sarga'), SZ('h', 'A', 'C', 'green'), SZ('h', 'C', 'G', 'red'), DER('h', 'C', 'A', 'G'), SZ('t', 'A', 'G', 'purple', { w: 10 }),
  OLD(null, 'A', 'B', '20', { tav: -26, m: 36 }), OLD(null, 'B', 'C', '30', { tav: -28, m: 36 }), OLD(null, 'C', 'G', '35', { tav: -30, m: 36 })], { W: 440, hmax: 480, yaw: 40, tilt: 20 });
// 2. feladat: nyitott doboz, két trapézlappal (magasság: bal 2, jobb 5)
const D2 = { P: { A: [0, 0, 0], B: [8, 0, 0], C: [8, 6, 0], D: [0, 6, 0], E: [0, 0, 2], F: [8, 0, 5], G: [8, 6, 5], H: [0, 6, 2] },
  lapok: [['A', 'B', 'C', 'D'], ['A', 'B', 'F', 'E'], ['B', 'C', 'G', 'F'], ['C', 'D', 'H', 'G'], ['D', 'A', 'E', 'H'], ['E', 'F', 'G', 'H']] };
D2.betuk = [['A', 'b'], ['B', 'l'], ['C', 'j'], ['D', 'j'], ['E', 'b'], ['F', 'fb'], ['G', 'f'], ['H', 'f']].map(([p, d]) => PT(null, p, p, d, { pr: 5 }));
const m2 = [OLD(null, 'A', 'B', '8', { tav: -26, m: 36 }), OLD(null, 'B', 'C', '6', { tav: -26, m: 36 }), OLD(null, 'C', 'G', '5', { tav: -26, m: 36 }), OLD(null, 'A', 'E', '2', { tav: 26, m: 36 })];
const F2 = test(D2, [
  LAP('r', ['B', 'D', 'H'], 'zold'), SZ('r', 'B', 'D', 'green'), SZ('r', 'B', 'H', 'red', { w: 9 }), DER('r', 'D', 'B', 'H', { m: 20 }),
  LAP('h', ['A', 'C', 'G'], 'sarga'), SZ('h', 'A', 'C', 'green'), SZ('h', 'A', 'G', 'purple', { w: 9 }), DER('h', 'C', 'A', 'G'), ...m2], { W: 580, yaw: 34, tilt: 26 });
const F2U = test(D2, m2, { W: 460, yaw: 34, tilt: 26, betuk: false });
// a fejtörő: két lapátló a kockán
const K = T.kocka(4);
const FF = test(K, [
  LAP('h', ['A', 'F', 'H'], 'sarga'), SZ('h', 'F', 'H', 'green'), SZ(null, 'A', 'F', 'purple', { w: 9 }), SZ(null, 'A', 'H', 'red', { w: 9 }), SZOG('h', 'A', 'F', 'H', '60°', { iv: 60, ld: 34 })], { W: 500, yaw: 36, tilt: 24 });
// 3. feladat: nyeregtető, 7 × 4, gerinc 3, 30°
const z3 = 2 / Math.sqrt(3), P3 = { K: [0, 0, 0], L: [7, 0, 0], M: [7, 4, 0], N: [0, 4, 0], A: [5, 2, z3], G: [2, 2, z3], B: [5, 0, 0], C: [5, 4, 0], T: [5, 2, 0], D: [7, 0, 0], E: [7, 2, 0] };
const TET = { P: P3, lapok: [['K', 'L', 'M', 'N'], ['K', 'L', 'A', 'G'], ['L', 'M', 'A'], ['M', 'N', 'G', 'A'], ['N', 'K', 'G']], betuk: [] };
const o3 = { W: 620, hmax: 420, yaw: 30, tilt: 17, betuk: false };
const F3 = test(TET, [
  LAP('m', ['A', 'B', 'C'], 'sarga', { op: 0.75 }), SZ('m', 'B', 'C', 'green', { w: 6 }), SZ('m', 'A', 'B', 'purple'), SZ('m', 'A', 'C', 'purple'), SZOG('m', 'B', 'T', 'A', '30°', { iv: 66, ld: 28, m: 28 }), PT('m', 'B', 'B', 'l'), PT('m', 'C', 'C', 'fj'),
  LAP('d', ['A', 'B', 'D'], 'zold', { op: 0.75 }), SZ('d', 'B', 'D', 'green'), SZ('d', 'A', 'B', 'purple'), SZ('d', 'A', 'D', 'red'), DER('d', 'B', 'D', 'A', { m: 20 }), PT('d', 'B', 'B', 'l'), PT('d', 'D', 'D', 'l'),
  LAP('e', ['L', 'M', 'A'], 'lila', { op: 0.75 }), SZ('e', 'L', 'M', 'green'), SZ('e', 'A', 'L', 'red'), SZ('e', 'A', 'E', 'blue'), DER('e', 'E', 'M', 'A', { m: 20 }), PT('e', 'E', 'E', 'j'), PT('e', 'D', 'D', 'l'),
  OLD(null, 'K', 'L', '7', { tav: -26, m: 36 }), OLD(null, 'G', 'A', '3', { m: 36 }), OLD(null, 'L', 'M', '4', { tav: -30, m: 36, d: [24, 10] }), PT(null, 'A', 'A', 'f')], o3);
const F3U = test(TET, [OLD(null, 'K', 'L', '7 m', { tav: -26, m: 34 }), OLD(null, 'G', 'A', '3 m', { m: 34 }), OLD(null, 'L', 'M', '4 m', { tav: -30, m: 34 })], { ...o3, W: 520 });
const F3B = T.sik({ W: 560, hmax: 300, P: { B: [-2, 0], C: [2, 0], A: [0, z3], T: [0, 0] } }, [
  { t: 'lap', p: ['A', 'B', 'C'], fill: 'sarga', op: 0.5, szin: false }, SZOG(null, 'B', 'T', 'A', '30°', { iv: 84, ld: 30, m: 32 }), SZ(null, 'B', 'C', 'green'), SZ(null, 'A', 'B', 'purple'), SZ(null, 'A', 'C', 'purple'), SZ(null, 'A', 'T', 'red', { w: 5 }), DER(null, 'T', 'C', 'A'),
  OLD(null, 'B', 'T', '2 m', { tav: -26, m: 34 }), OLD(null, 'T', 'C', '2 m', { tav: -26, m: 34 }), PT(null, 'A', 'A', 'f'), PT(null, 'B', 'B', 'b'), PT(null, 'C', 'C', 'j')]);
// 4. feladat: a testátló három hajlásszöge
const F4 = test(T.teglatest(5, 4, 3), [
  LAP('a', ['A', 'C', 'G'], 'sarga'), SZ('a', 'C', 'G', 'red'), SZ('a', 'A', 'C', 'green', { w: 5 }), SZOG('a', 'A', 'C', 'G', 'α', { iv: 110, ld: 24 }), LAP('b', ['A', 'F', 'G'], 'zold'), SZ('b', 'F', 'G', 'red'), SZ('b', 'A', 'F', 'green', { w: 5 }), LAP('c', ['A', 'H', 'G'], 'lila'), SZ('c', 'H', 'G', 'red'), SZ('c', 'A', 'H', 'green', { w: 5 }), SZ(null, 'A', 'G', 'purple', { w: 9 }),
  OLD(null, 'A', 'B', 'a', { tav: -26, m: 40 }), OLD(null, 'B', 'C', 'b', { tav: -26, m: 40 }), OLD(null, 'C', 'G', 'c', { tav: -26, m: 40 })], { W: 560, yaw: 16, tilt: 24 });
// 5. feladat: szabályos háromoldalú gúla, alapél 12, oldalél 45°
const R5 = 12 / Math.sqrt(3), G5 = T.szabalyosGula(3, 12, R5);
const F5 = test(G5, [
  LAP('a', ['C', 'O', 'S'], 'sarga'), SZ('a', 'C', 'O', 'green'), SZ('a', 'C', 'S', 'purple', { w: 9 }), DER('a', 'O', 'C', 'S'), SZOG('a', 'C', 'O', 'S', '45°', { iv: 60, ld: 34, m: 30 }),
  LAP('b', ['F', 'O', 'S'], 'zold'), SZ('b', 'F', 'O', 'green'), SZ('b', 'F', 'S', 'red', { w: 9 }), DER('b', 'O', 'F', 'S'), SZOG('b', 'F', 'O', 'S', 'β', { iv: 44, ld: 24, szin: 'red' }), PT('b', 'F', 'F', 'l'),
  SZ(null, 'O', 'S', 'blue', { w: 5 }), OLD(null, 'A', 'B', '12', { tav: -26, m: 36, d: [-50, -16] }), PT(null, 'O', 'O', 'l', { pr: 5 })], { W: 560, hmax: 470, yaw: 58, tilt: 20, P: { F: [0, -R5 / 2, 0] } });
// 6. feladat: AF és BG kitérő lapátlók
const F6 = test(K, [
  SZ('e', 'A', 'H', 'red', { szagg: '16 12' }), SZ('e', 'F', 'H', 'green', { w: 5 }), SZOG('e', 'A', 'F', 'H', '60°', { iv: 56, ld: 34, m: 30 }), LAP('s', ['A', 'F', 'H'], 'lila'), LAP('s', ['B', 'D', 'G'], 'sarga'), SZ('s', 'E', 'C', 'green', { w: 8 }),
  SZ(null, 'A', 'F', 'purple', { w: 9 }), SZ(null, 'B', 'G', 'red', { w: 9 })], { W: 500, yaw: 38, tilt: 22 });
// az AEKC metszet: az ACGE téglalap, benne EC, AK' (az AFH sík nyoma) és GO (a BDG sík nyoma)
const w6 = 4 * Math.SQRT2;
const F6B = T.sik({ W: 580, hmax: 430, P: { A: [0, 0], C: [w6, 0], G: [w6, 4], E: [0, 4], K: [w6 / 2, 4], O: [w6 / 2, 0], X: [w6 / 3, 8 / 3], Y: [2 * w6 / 3, 4 / 3] } }, [
  { t: 'lap', p: ['A', 'C', 'G', 'E'], fill: 'kek', op: 0.2, szin: 'blue', w: 4 }, LAP('x', ['A', 'E', 'K'], 'lila', { op: 0.5 }), SZ(null, 'A', 'K', 'purple'), SZ(null, 'O', 'G', 'amber'), SZ(null, 'E', 'C', 'green', { w: 6 }), DER('x', 'X', 'K', 'C', { m: 20 }), DER('x', 'Y', 'O', 'E', { m: 20 }), SZ('d', 'X', 'Y', 'red', { w: 12 }),
  OLD(null, 'A', 'E', 'a', { m: 38 }), PT(null, 'A', 'A', 'lb'), PT(null, 'C', 'C', 'lj'), PT(null, 'G', 'G', 'fj'), PT(null, 'E', 'E', 'fb'), PT(null, 'K', 'K', 'f'), PT(null, 'O', 'O', 'l'), PT('x', 'X', 'X', 'b', { dd: 34 }), PT('x', 'Y', 'Y', 'j', { dd: 34 })]);
// 7. feladat: tetraéder, a D-ből induló magasság talppontja az ABC magasságpontja
const A7 = [-3.4, -1.6, 0], B7 = [3.6, -1.9, 0], C7 = [0.6, 3.4, 0];
const M7 = (() => { const [x1, y1] = A7, [x2, y2] = B7, [x3, y3] = C7, d = (x3 - x2), e = (y3 - y2), f = (x3 - x1), g = (y3 - y1), p = d * x1 + e * y1, r = f * x2 + g * y2, D = d * g - e * f; return [(p * g - e * r) / D, (d * r - f * p) / D, 0]; })();
const E7 = (() => { const v = [C7[0] - B7[0], C7[1] - B7[1]], t = ((A7[0] - B7[0]) * v[0] + (A7[1] - B7[1]) * v[1]) / (v[0] ** 2 + v[1] ** 2); return [B7[0] + t * v[0], B7[1] + t * v[1], 0]; })();
const G7 = T.gula([[A7[0], A7[1]], [B7[0], B7[1]], [C7[0], C7[1]]], [M7[0], M7[1], 5], ['A', 'B', 'C', 'D']);
const F7 = test(G7, [
  SZ('v', 'D', 'A', 'red'), SZ('v', 'D', 'B', 'green'), SZ('v', 'D', 'C', 'purple'), OLD('v', 'D', 'A', 'a', { szin: 'red', tav: -26, m: 40 }), OLD('v', 'D', 'B', 'b', { szin: 'green', m: 40 }), OLD('v', 'D', 'C', 'c', { szin: 'purple', m: 40 }),
  LAP('m', ['A', 'E', 'D'], 'sarga'), SZ('m', 'A', 'E', 'blue'), SZ('m', 'D', 'M', 'amber'), SZ('m', 'A', 'D', 'red'), SZ('m', 'B', 'C', 'green'), DER('m', 'E', 'B', 'A', { m: 22 }), PT('m', 'M', 'M', 'l', { pr: 6 }), PT('m', 'E', '', 'j', { pr: 6 })], { W: 560, hmax: 480, yaw: -22, tilt: 26, P: { M: M7, E: E7 } });
// házi: minden él egyenlő
const F8 = test(T.szabalyosGula(4, 6, 6 / Math.SQRT2), [], { W: 420, hmax: 340, yaw: 32, tilt: 20 });

module.exports = {
  id: 'erettsegi_14_1_emelt_terelemek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 14. Térgeometria',
  lesson: 'Szögek és távolságok a térben – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Emelt szintű térgeometria jön: három érettségi feladat, összesen 17 pontért, és négy gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy kocka két szomszédos lapjára rajzolj egy-egy átlót úgy, hogy ugyanabból a csúcsból induljanak! Mekkora szöget zár be a két átló?',
      show: [{ t: 'emojik', e: ['🧊', '✏️'], at: 0.1 }, { t: 'iras', text: 'két lapátló szöge = ?', at: 0.65 }] },
    { say: 'Tippelj, és a második feladat után meglátod, jól láttad-e. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.5 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.7 }] },
    { say: 'Lesz testátló, egy cserepes tető, gúla, kitérő egyenesek, és a végén egy szép bizonyítás.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Testátlók', szo: 'testátló' }, { html: 'Tető és gúla', szo: 'tető' },
        { html: 'Kitérő egyenesek', szo: 'kitérő' }, { html: 'Bizonyítás', szo: 'bizonyítás' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 14.1', title: 'Szögek és távolságok a térben – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A leghosszabb pálca', steps: [
      KARTYA('Az első 2024 októberéből való, 3 pontért. Egy téglatest alakú szekrény belseje 20 centi széles, 35 centi magas és 30 centi mély. Milyen hosszú a leghosszabb egyenes pálca, ami elhelyezhető benne?',
        1, 1, '2024. október · emelt, II. rész, 7. b)', 3, 'A szekrények téglatest alakúak. Egy-egy szekrény belseje 20 cm széles, 35 cm magas és 30 cm mély.\nb) Határozza meg a leghosszabb egyenes pálca hosszát, ami elhelyezhető a szekrényben! (A pálca vastagságától eltekinthetünk.)'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: a testátló', steps: [
      { say: 'A téglatestben a leghosszabb szakasz a testátló. Ezt a mondatot írd le, mert pont jár érte!', show: [TR('t', F1, 'a szekrény téglatestként: 20 × 30 × 35 cm', 440), cs('t', { mutat: ['t'] }), sor('purple', '1', 'a leghosszabb pálca a testátló')] },
      { say: 'Gyök 20 a négyzeten plusz 30 a négyzeten plusz 35 a négyzeten, ez gyök 2525.', show: [cs('t', { mutat: ['h'] }), sor('blue', '2', nt('√(20² + 30² + 35²) = √2525 ≈ 50,2'))] },
      { say: 'A leghosszabb pálca tehát körülbelül 50 centis.', show: valasz('kb. <b>50 cm</b>') },
      { say: 'Ellenőrzés: a testátló legyen hosszabb minden élnél, de rövidebb a három él összegénél. Az 50 a 35 és a 85 között van, rendben.', show: ELL('35 &lt; 50 &lt; 20 + 30 + 35') },
      { say: 'Az emelt szinten az ilyen 3 pontos rész ajándék. Ne add oda egy kapkodással, például a 35-ös lapátlóval!', show: telj(jegyzet('Csak a legnagyobb lapátló: √(30² + 35²) ≈ 46 cm. A testátló hosszabb!')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Doboz trapéz alakú oldalakkal', steps: [
      KARTYA('A második 2023 májusából, szintén 3 pont. Egy felül nyitott dobozt három téglalap és két derékszögű trapéz határol. A vízszintes lapja 8-szor 6 centis, két szemközti függőleges lapja 6-szor 5, illetve 6-szor 2 centis téglalap. Számítsd ki a doboz testátlóinak hosszát!',
        2, 2, '2023. május · emelt, II. rész, 6. a)', 3, `Egy felül nyitott doboz vízszintes asztallapon áll. A dobozt három téglalap és két derékszögű trapéz határolja. A doboznak a vízszintes síkra illeszkedő lapja ${nt('8 cm × 6 cm')} méretű, két egymással szemközti függőleges síkú lapja pedig ${nt('6 cm × 5 cm')}, illetve ${nt('6 cm × 2 cm')} méretű téglalap.\na) Számítsa ki a doboz testátlóinak hosszát!`, TR('d', F2U, 'a felül nyitott doboz, két trapéz alakú oldallappal', 470)),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: kétféle testátló', steps: [
      { say: 'Hány testátló van? Az alaplap minden csúcsából egy, tehát négy. De a doboz szimmetrikus a 6 centis élek felezőpontjain átmenő síkra, ezért csak kétféle hosszúság van.',
        show: [TR('d', F2, 'a doboz: az alap 8 × 6, a magassága 2, illetve 5 cm', 580), OTLET('szimmetria ⟶ csak kétféle hossz')] },
      { say: 'Az alaplap átlója mindkettőnél 10 centi, a 6, 8, 10-es háromszögből.', show: sor('green', '1', 'az alaplap átlója: √(8² + 6²) = 10 cm') },
      { say: 'A rövidebb a 2 centis oldalhoz fut fel: gyök 100 plusz 4, körülbelül 10,2 centi.', show: [cs('d', { mutat: ['r'] }), sor('red', '2', nt('BH = √(10² + 2²) = √104 ≈ 10,2 cm'))] },
      { say: 'A hosszabb az 5 centis oldalhoz: gyök 100 plusz 25, körülbelül 11,2 centi.', show: [cs('d', { rejt: ['r'], mutat: ['h'] }), sor('purple', '3', nt('AG = √(10² + 5²) = √125 ≈ 11,2 cm'))] },
      { say: 'Ez a két hossz a válasz, mindegyikből két darab van. A szimmetria 1 pont, a két hossz 1-1 pont. A tipikus hiba: csak az egyiket számolják ki.',
        show: [telj(valasz('<b>10,2 cm</b> és <b>11,2 cm</b>')), telj(pontok('csak kétféle hossz: 1 + rövidebb: 1 + hosszabb: 1'))] },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: két lapátló', steps: [
      { say: 'És itt a videó eleji kérdés! Az AF az elülső lap átlója, az AH a bal oldali lapé. Mekkora a szögük? Sokan 90 fokot mondanak, mert a két lap merőleges.',
        show: [TR('k', FF, 'kocka, az A csúcsból induló AF és AH lapátló', 500), sor('red', '?', 'a két lap merőleges, de az átlók?')] },
      { say: 'Kösd össze a két végpontot! Az FH is lapátló, a felső lapon.', show: [cs('k', { mutat: ['h'] }), sor('green', '1', 'FH is lapátló')] },
      { say: 'Az AFH háromszög mindhárom oldala a gyök 2, tehát szabályos háromszög.', show: sor('blue', '2', 'AF = AH = FH = a√2: szabályos') },
      { say: 'A szög tehát 60 fok.', show: valasz('<b>60°</b>') },
      { say: 'A trükk ugyanaz, mint mindig: keress egy háromszöget, amelyikben a szög benne van. Ezt az ötletet nemsokára újra használjuk!', show: telj(eredmeny('Szög a térben ⟶ zárd be egy háromszögbe!')) },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Mennyi cserép kell a tetőre?', steps: [
      KARTYA('A harmadik 2020 októberéből, 11 pontért. Egy ház felülnézete 7-szer 4 méteres téglalap. A tető négy síkidomból áll. A 7 méteres oldalakhoz két egybevágó húrtrapéz csatlakozik, a síkjuk 30 fokos szöget zár be a vízszintessel, a rövidebb, közös oldaluk 3 méter. A 4 méteres oldalakhoz két egybevágó, egyenlő szárú háromszög csatlakozik. Hány cserép kell, ha négyzetméterenként 30 darab szükséges, és a megvásárolt mennyiség 8 százaléka hulladék?',
        3, 3, '2020. október · emelt, II. rész, 7. b)', 11, `[A ház felülnézete egy ${nt('7 m × 4 m-es')} téglalap.] A tető felülete négy síkidomból áll. A háztető 7 méteres oldalaihoz két egybevágó húrtrapéz csatlakozik, amelyek síkja a vízszintessel egyaránt 30 fokos szöget zár be. A trapézok egymáshoz csatlakozó, rövidebb oldala 3 méter hosszú. A háztető 4 méteres oldalaihoz két egybevágó, egyenlő szárú háromszög csatlakozik.\nb) Hány darab cserepet kell vásárolnia Ádámnak a tető újracserepezéséhez, ha a tetőfelület egy négyzetméterére 30 darabra van szükség, és a megvásárolt mennyiség 8%-a hulladék lesz?`),
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: hol van a 30 fok?', steps: [
      { say: 'Így néz ki a tető. A 30 fok két sík hajlásszöge, ezért a metszésvonalra, a 7 méteres ereszre merőlegesen kell vágni.',
        show: [TR('t', F3, 'a tető: 7 × 4 méteres alap, 3 méteres gerinc', 620), OTLET('két sík szöge ⟶\nmetszet az ereszre merőlegesen')] },
      { say: 'Az A csúcson át, függőlegesen elvágva az ABC egyenlő szárú háromszöget kapod. Az alapja 4 méter, az alapon fekvő szögei 30 fokosak.',
        show: [cs('t', { mutat: ['m'] }), sor('amber', '1', 'ABC: BC = 4 m, a szögek 30°')] },
      { say: 'A szár a trapéz magassága. 2 osztva koszinusz 30 fokkal, ez 4 per gyök 3, körülbelül 2,31 méter.',
        show: sor('purple', '2', nt(`AB = ${tort(2, 'cos 30°')} = ${tort(4, '√3')} ≈ 2,31 m`)) },
      { say: 'Egy trapéz területe: 7 plusz 3 osztva 2-vel, szorozva ezzel a magassággal. Ez 20 per gyök 3, körülbelül 11,55 négyzetméter.',
        show: sor('blue', '3', nt(`T₁ = ${tort('7 + 3', 2)} · ${tort(4, '√3')} = ${tort(20, '√3')} ≈ 11,55 m²`)) },
      { say: 'A pontos értékeket tartsd meg, a gyök 3 még jól jön! Eddig 4 pont.', show: [telj(pontok('síkmetszet: 2 + AB: 1 + trapéz területe: 1')), telj(jegyzet('A 2,31 m a tetősíkban fekvő <b>ferde</b> szakasz, nem a padlás magassága!'))] },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás: a háromszög alakú lapok', steps: [
      { say: 'A háromszög alapja 4 méter, a szára a trapéz szára: ez az AD. Az ABD derékszögű háromszögben a BD 7 mínusz 3 fele, tehát 2 méter.',
        show: [TR('t', F3, 'a tető az ABD derékszögű háromszöggel', 620), cs('t', { mutat: ['d'] }), sor('green', '4', nt(`BD = ${tort('7 − 3', 2)} = 2 m`))] },
      { say: 'Pitagorasz-tétellel: AD négyzet egyenlő 4 plusz 16 harmad, az 28 harmad. Az AD körülbelül 3,06 méter.',
        show: sor('red', '5', nt(`AD = √(2² + ${tort(16, 3)}) = √${tort(28, 3)} ≈ 3,06 m`)) },
      { say: 'A háromszög magassága, az AE: 28 harmad mínusz 4, az 16 harmad. A gyöke megint 4 per gyök 3, ugyanannyi, mint a trapézé!',
        show: [cs('t', { rejt: ['d'], mutat: ['e'] }), sor('blue', '6', nt(`AE = √(${tort(28, 3)} − 2²) = ${tort(4, '√3')} ≈ 2,31 m`))] },
      { say: 'A háromszög területe 4-szer 4 per gyök 3 osztva 2-vel, az 8 per gyök 3, körülbelül 4,62 négyzetméter.',
        show: sor('purple', '7', nt(`T₂ = ${tort(1, 2)} · 4 · ${tort(4, '√3')} = ${tort(8, '√3')} ≈ 4,62 m²`)) },
      { say: 'Az egyenlő magasság nem véletlen: a csúcs mindhárom eresztől 2 méterre van felülnézetben, ezért ez a sík is 30 fokos.', show: telj(ELL('az A vetülete mindhárom eresztől 2 m-re van ⟶ egyenlő magasságok')) },
    ] },
    // 10
    { kicker: '3. feladat', title: '3. megoldás: a cserepek száma', steps: [
      { say: 'A teljes felület két trapéz és két háromszög: kétszer 28 per gyök 3, az 56 per gyök 3, körülbelül 32,33 négyzetméter.', show: sor('blue', '8', nt(`2(T₁ + T₂) = ${tort(56, '√3')} ≈ 32,33 m²`)) },
      { say: 'Erre 32,33-szor 30, körülbelül 970 cserép kerül.', show: sor('green', '9', '32,33 · 30 ≈ 970 cserép kerül a tetőre') },
      { say: 'És most a csapda! A 8 százalék a megvásárolt mennyiségre vonatkozik. A 970 tehát a vásárolt cserép 92 százaléka: 970-et 0,92-vel osztani kell.', show: sor('amber', '10', nt(`a vásárolt 92%-a = 970   ⟶   ${tort(970, '0,92')} ≈ 1054,3`)) },
      { say: 'Fölfelé kerekítünk, mert 1054 már kevés: 1055 darab cserepet kell venni.', show: valasz('<b>1055</b> darab cserép') },
      { say: 'Ha 1048 jött ki, akkor 1,08-dal szoroztál. Az a 970-nek a 8 százaléka, nem a vásárolt mennyiségnek!', show: [jegyzet('970 · 1,08 ≈ 1048 <b>hibás</b>: a 8% a megvásárolt mennyiségé!'), pontok('T₁-ig: 4 + AD: 2 + AE: 1 + T₂: 1 + felület: 1 + 970: 1 + 1055: 1 = 11 pont')] },
      { say: 'A feladat a) részét, a csapadékot a hordókban, a 7.2-es emelt feladatvideóban oldottuk meg.', show: sor('indigo', '↺', 'a) rész, az esővíz: a 7.2-es emelt feladatvideóban') },
    ] },
    // 11
    { kicker: '4. feladat', title: 'A testátló három hajlásszöge', steps: [
      KARTYA('A negyedik gyakorló feladat. Egy téglatest testátlója a három, egy csúcsban találkozó lappal alfa, béta és gamma szöget zár be. a) Igazold, hogy a három szinusz négyzetösszege 1! b) Lehet-e két szög 45 és 60 fok? c) Ha két szög 45 és 30 fok, mekkora a harmadik?',
        4, 2, GY, undefined, `Egy téglatest testátlója a három, egy csúcsban találkozó lappal α, β és γ szöget zár be.\na) Igazold, hogy   ${nt('sin²α + sin²β + sin²γ = 1.')}\nb) Lehet-e a három szög közül kettő 45° és 60°?\nc) Mekkora a harmadik szög, ha kettő 45° és 30°?`),
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás: egy átfogó, három befogó', steps: [
      { say: 'Mindhárom lapnál derékszögű háromszöget kapsz, és mindig a d testátló az átfogó. Az alaplapnál a szöggel szemben a c él van.',
        show: [TR('t', F4, 'az a, b, c élű téglatest az AG testátlóval', 560), cs('t', { mutat: ['a'] }), sor('amber', '1', nt(`alaplap:   sin α = ${tort('c', 'd')}`))] },
      { say: 'Az elülső lapnál a b, a bal oldalinál az a él.', show: [cs('t', { rejt: ['a'], mutat: ['b', 'c'] }), sor('green', '2', nt(`elülső lap: sin β = ${tort('b', 'd')},   bal lap: sin γ = ${tort('a', 'd')}`))] },
      { say: 'a) A négyzetösszeg a négyzet plusz b négyzet plusz c négyzet osztva d négyzettel. A számláló éppen d négyzet, tehát az összeg 1.',
        show: sor('purple', 'a', nt(`${tort('a² + b² + c²', 'd²')} = ${tort('d²', 'd²')} = 1`)) },
      { say: 'b) 45 foknál a négyzet egy ketted, 60 foknál háromnegyed. Ez együtt már 1,25, több, mint 1. Nem lehet!',
        show: valasz(nt(`b) ${tort(1, 2)} + ${tort(3, 4)} &gt; 1,   <b>nem lehet</b>`)) },
      { say: 'c) Egy ketted plusz egy negyed az háromnegyed, a harmadikra egy negyed marad. A szinusz egy ketted, a szög 30 fok.',
        show: [valasz(nt(`c) sin²γ = 1 − ${tort(1, 2)} − ${tort(1, 4)} = ${tort(1, 4)},   γ = <b>30°</b>`)), telj(jegyzet('Tipikus hiba: 180°-ra vagy 90°-ra kiegészíteni. Ez nem egy háromszög három szöge!'))] },
    ] },
    // 13
    { kicker: '5. feladat', title: 'Háromoldalú gúla', steps: [
      KARTYA('Az ötödik gyakorló feladat. Egy szabályos háromoldalú gúla alapéle 12 centi, az oldalélei 45 fokos szöget zárnak be az alaplappal. a) Milyen magas a gúla? b) Mekkora az oldallapok és az alaplap hajlásszöge?',
        5, 2, GY, undefined, 'Egy szabályos háromoldalú gúla alapéle 12 cm, az oldalélei 45°-os szöget zárnak be az alaplappal.\na) Milyen magas a gúla?\nb) Mekkora az oldallapok és az alaplap hajlásszöge?'),
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: súlypont és harmadolás', steps: [
      { say: 'Az S vetülete az alap középpontja, az O. Szabályos háromszögben ez a súlypont is. Az alap magassága 6 gyök 3, ennek a kétharmada az OC: 4 gyök 3.',
        show: [TR('g', F5, 'szabályos háromoldalú gúla, alapél 12', 560), sor('green', '1', nt(`OC = ${tort(2, 3)} · 6√3 = 4√3 ≈ 6,93 cm`))] },
      { say: 'a) A COS háromszögben 45 fok van, tehát egyenlő szárú: a magasság is 4 gyök 3, körülbelül 6,93 centi.',
        show: [cs('g', { mutat: ['a'] }), valasz(nt('a) SO = OC = 4√3 ≈ <b>6,93 cm</b>'))] },
      { say: 'b) Az oldallaphoz az AB él F felezőpontja kell. Az OF az alap magasságának harmada, 2 gyök 3.',
        show: [cs('g', { rejt: ['a'], mutat: ['b'] }), sor('red', '2', nt(`OF = ${tort(1, 3)} · 6√3 = 2√3,   SF ⊥ AB`))] },
      { say: 'A tangens 4 gyök 3 per 2 gyök 3, pontosan 2. A szög 63,4 fok.', show: valasz(nt(`b) tg β = ${tort('4√3', '2√3')} = 2   ⟶   β ≈ <b>63,4°</b>`)) },
      { say: 'Az alapél ki is esik: a b) válasz minden ilyen gúlában 63,4 fok. A tipikus hiba a kétharmad és az egyharmad felcserélése.',
        show: telj(jegyzet('Csúcshoz ⅔, élhez ⅓: a súlypont a csúcstól van messzebb!')) },
    ] },
    // 15
    { kicker: '6. feladat', title: 'Két kitérő lapátló', steps: [
      KARTYA('A hatodik nehezebb. Az a élű ABCDEFGH kockában az AF és a BG lapátló kitérő. a) Mekkora a hajlásszögük? b) Milyen messze vannak egymástól? A b)-nél segítség: az EC testátló merőleges az AFH és a BDG síkra is.',
        6, 3, GY, undefined, 'Az a élű ABCDEFGH kockában az AF és a BG lapátló kitérő.\na) Mekkora a hajlásszögük?\nb) Milyen messze vannak egymástól?\nSegítség: az EC testátló merőleges az AFH és a BDG síkra is.'),
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: eltolás, párhuzamos síkok', steps: [
      { say: 'a) Told el a BG-t az A pontba! Az ABGH téglalap, tehát a BG párhuzamos az AH-val.', show: [TR('k', F6, 'a élű kocka, az AF és a BG lapátló kiemelve', 500), sor('red', '1', 'BG ∥ AH')] },
      { say: 'Az AF és az AH szögét már ismered a fejtörőből: 60 fok.', show: [cs('k', { mutat: ['e'] }), valasz('a) az AFH szabályos ⟶ <b>60°</b>')] },
      { say: 'b) Tedd a két egyenest párhuzamos síkokba! Az AF benne van az AFH síkban, a BG a BDG síkban. A BG párhuzamos az AH-val, a BD pedig az FH-val.',
        show: [cs('k', { rejt: ['e'], mutat: ['s'] }), sor('purple', '2', 'BG ∥ AH és BD ∥ FH\n⟶ AFH sík ∥ BDG sík')] },
      { say: 'Az EC testátló merőleges mindkét síkra. Ugyanaz a fogás igazolja, mint az emelt tananyagban: az EC merőleges a BD-re és a BG-re is, mert mindkettő merőleges a megfelelő átlós síkra.',
        show: sor('green', '3', 'EC ⊥ BD és EC ⊥ BG ⟶ EC ⊥ BDG') },
      { say: 'A keresett távolság tehát az a darab, amit a két sík az EC testátlóból kivág.', show: telj(eredmeny('távolság = a testátló két sík közti darabja')) },
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás: az átlós síkmetszet', steps: [
      { say: 'Rajzold ki síkban az ACGE téglalapot! Az AFH síkból az AK szakasz látszik, ahol a K a felső lap középpontja, a BDG síkból pedig a GO.',
        show: [TR('m', F6B, 'az ACGE téglalap, benne az EC átló, az AK és a GO szakasz', 580), sor('blue', '4', nt('AE = a,   AC = a√2'))] },
      { say: 'Az AXC és a KXE háromszög hasonló, az AC kétszerese az EK-nak. Ezért az X az EC-t 1 a 2-höz osztja: EX a testátló harmada.',
        show: [cs('m', { mutat: ['x'] }), sor('purple', '5', nt(`EK : AC = 1 : 2   ⟶   EX = ${tort(1, 3)}EC`))] },
      { say: 'A másik végén ugyanez igaz: a CY is harmad. Középen is egyharmad marad.', show: [cs('m', { mutat: ['d'] }), sor('red', '6', nt(`CY = ${tort(1, 3)}EC   ⟶   XY = ${tort(1, 3)}EC`))] },
      { say: 'A testátló a gyök 3, a harmada a per gyök 3, körülbelül 0,58a.', show: valasz(nt(`b) ${tort('a√3', 3)} = ${tort('a', '√3')} ≈ <b>0,58a</b>`)) },
      { say: 'Ellenőrzés: a távolságnak kisebbnek kell lennie, mint a B pont és az AF egyenes távolsága, ami 0,71a. 0,58 kisebb, mint 0,71. A tipikus hiba: ezt a 0,71a-t adják meg válasznak.',
        show: [telj(ELL('0,58a &lt; 0,71a (a B pont és az AF távolsága)')), telj(jegyzet('Egy pont távolsága az egyenestől még nem a két kitérő egyenes távolsága!'))] },
    ] },
    // 18
    { kicker: '7. feladat', title: 'Bizonyítás: merőleges szemközti élek', steps: [
      KARTYA('A hetedik egy bizonyítás. Az ABCD tetraéderben az AD él merőleges a BC-re, a BD él pedig az AC-re. a) Igazold, hogy a CD él is merőleges az AB-re! b) Igazold, hogy a D-ből induló testmagasság talppontja az ABC háromszög magasságpontja!',
        7, 3, GY, undefined, 'Az ABCD tetraéderben AD ⊥ BC és BD ⊥ AC.\na) Igazold, hogy CD ⊥ AB is teljesül!\nb) Igazold, hogy a D csúcsból induló testmagasság talppontja az ABC háromszög magasságpontja!'),
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: vektorok és egy jó sík', steps: [
      { say: 'a) Mutasson a D-ből az A-ba, a B-be és a C-be az a, b és c vektor. A két feltétel: a-szor c mínusz b nulla, és b-szer c mínusz a is nulla.',
        show: [TR('t', F7, 'az ABCD tetraéder', 520), cs('t', { mutat: ['v'] }), sor('blue', '1', '<b>a</b>(<b>c</b> − <b>b</b>) = 0   és   <b>b</b>(<b>c</b> − <b>a</b>) = 0')] },
      { say: 'Felbontva: ac egyenlő ab, és bc is egyenlő ab. Tehát ac egyenlő bc, vagyis c-szer b mínusz a nulla. Ez éppen azt jelenti, hogy a CD merőleges az AB-re.',
        show: sor('purple', 'a', '<b>ac</b> = <b>ab</b> = <b>bc</b>\n⟶ <b>c</b>(<b>b</b> − <b>a</b>) = 0 ⟶ CD ⊥ AB') },
      { say: 'b) Legyen a talppont M. A DM merőleges az alaplapra, így a BC-re is. A BC az AD-re is merőleges, a feltétel szerint.',
        show: [cs('t', { rejt: ['v'], mutat: ['m'] }), sor('green', '2', 'BC ⊥ DM és BC ⊥ AD\n⟶ BC ⊥ ADM sík')] },
      { say: 'A BC tehát merőleges az ADM síkra, és így az AM-re is. Az M rajta van az A-ból induló magasságvonalon. Ugyanígy a B-ből indulón is, tehát M a magasságpont.',
        show: sor('green', 'b', 'BC ⊥ AM, ugyanígy AC ⊥ BM\n⟶ M a magasságpont') },
      { say: 'A b) rész lényege a három merőleges tételének megfordítása. A tipikus hiba, hogy szabályos tetraédert rajzolnak, és abból olvassák le a választ. Az állítás minden ilyen tetraéderre szól!',
        show: telj(jegyzet('Ne feltételezd, hogy szabályos: csak a megadott merőlegességeket használd!')) },
    ] },
    // 20
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Mit vigyél magaddal? A síkok szögénél a metszésvonalra merőlegesen vágj, a kitérő egyeneseket pedig tedd párhuzamos síkokba.', show: [TR('g', F8, 'négyzet alapú gúla, minden éle egyenlő', 420), sor('blue', '1', 'két sík szöge: vágj merőlegesen a metszésvonalra'), sor('purple', '2', 'kitérő egyenesek: párhuzamos síkok')] },
      { say: 'Volt még két ilyen részfeladat az érettségin. A kocka ABG háromszögének beírt körét a 11.2-es, a téglatest csúcshármasait a 2.3-as emelt feladatvideóban találod.',
        show: sor('indigo', '↺', '2021. okt. 8. c): 11.2-es emelt,\n2022. okt. 8. c): 2.3-as emelt feladatvideó') },
      { say: 'A házi kihívás: egy négyzet alapú gúla minden éle egyenlő. Mekkora szöget zár be egy oldallap az alaplappal, és mekkorát két szomszédos oldallap egymással?',
        show: telj({ t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Egy négyzet alapú gúla minden éle egyenlő. Mekkora szöget zár be egy oldallap az alaplappal, és mekkorát két szomszédos oldallap egymással?' }) },
      { say: 'Segítség: válaszd az élt 2 egységnek. Az oldallapok szabályos háromszögek, tehát minden magasságuk gyök 3. Ügyes voltál, szia!', show: telj(jegyzet('Tipp: legyen az él 2 egység, ekkor az oldallapok minden magassága √3.')) },
    ] },
  ],
};
