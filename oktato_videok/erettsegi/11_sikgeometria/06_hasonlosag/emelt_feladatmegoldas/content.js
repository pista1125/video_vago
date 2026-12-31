// Érettségi · Emelt szint · 11. Síkgeometria · 11.6 Hasonlóság, magasság- és befogótétel · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2024. máj. 4. c) (4 p), 2023. okt. 2. c) (4 p), 2022. okt. 6. c) (5 p), 2023. máj. 3. c) (6 p), 2020. okt. 9. b) (11 p) –
// összesen 30 pont, a pontozás a javítási-értékelési útmutatókból; két saját, emelt szintű gyakorló feladat (a terület harmadolása,
// a magasságok talppontjai – bizonyítás) és a házi kihívás (paralelogramma).
// Csak visszautalás: 2024. máj. 4. b) – 11.2 E, 4. a) – 11.7 E; 2023. máj. 3. a) – 11.3 E; 2022. okt. 6. a) – 7.2 E.
// Más témakörnek hagyva: 2023. okt. 2. a), b), 2022. okt. 6. b), 2023. máj. 3. b) – 12., illetve 14.; 2020. okt. 9. a) – 2. (kombinatorika).
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 27. Ábrák: ../abrak116.js.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const H = require('../abrak116');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const CM2 = 'cm<sup>2</sup>', M2 = 'm<sup>2</sup>';
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, o, L, leiras, w = 540) => ({ ...A.abra(id, H.rajz({ ...o, W: w }, L), leiras), bal: true, w });
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const O = [0, 0], s3 = Math.sqrt(3);

// ---- 1. feladat: 2024. máj. 4. c) ----
const FE1 = GR('n', { bb: [-3, 27, -3.4, 27], P: { A: O, B: [24, 0], C: [24, 24], D: [0, 24], F: [12, 0], P: [8, 8], Q: [18, 18] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: '#ffffff', op: 0.6, szin: 'blue' }, { t: 'szak', a: 'A', b: 'C', szin: 'szurke' },
  { k: 'nagy', r: true, t: 'sokszog', p: ['A', 'F', 'Q'], fill: 'kek', op: 0.6, szin: 'blue' }, { k: 'kis', r: true, t: 'sokszog', p: ['F', 'P', 'Q'], fill: 'sarga', op: 0.85, szin: 'amber' },
  { t: 'szak', a: 'F', b: 'P', szin: 'ink' }, { t: 'szak', a: 'F', b: 'Q', szin: 'ink' },
  { k: 'q', r: true, t: 'szog', c: 'Q', a: 'P', b: 'F', r: 70, szin: 'red', fill: 'piros' },
  { t: 'pont', p: 'A', nev: 'A', d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'C', nev: 'C', d: 'fj' }, { t: 'pont', p: 'D', nev: 'D', d: 'fb' },
  { t: 'pont', p: 'F', nev: 'F', d: 'l' }, { t: 'pont', p: 'P', nev: 'P', d: 'fb' }, { t: 'pont', p: 'Q', nev: 'Q', d: 'fb' },
  { k: 'h', r: true, ...H.cim([12, 0], [18, 18], '6√10', -44), szin: 'ink' }, { k: 'h', r: true, ...H.cim([8, 8], [18, 18], '10√2', 40), szin: 'amber' },
], 'négyzet az AC átlóval, rajta P és Q, az AB felezőpontja F', 520);

// ---- 2. feladat: 2023. okt. 2. c) – a tetőtér ----
const m42 = 4 * Math.tan(42 * Math.PI / 180), x42 = 1.9 / Math.tan(42 * Math.PI / 180);
const FE2 = GR('h', { bb: [-1, 10.2, -1.1, 7.6] }, [
  { t: 'sokszog', p: [O, [8, 0], [8, 3.2], [0, 3.2]], fill: 'szurke', op: 0.5, szin: 'blue' }, { t: 'sokszog', p: [[0, 3.2], [8, 3.2], [4, 3.2 + m42]], fill: 'kek', op: 0.3, szin: 'blue' },
  { k: 'lak', r: true, t: 'sokszog', p: [[x42, 3.2], [8 - x42, 3.2], [8 - x42, 5.1], [x42, 5.1]], fill: 'zold', op: 0.8, szin: 'green' },
  { t: 'szak', a: [x42, 3.2], b: [x42, 5.1], szin: 'red', szagg: true }, { t: 'szak', a: [8 - x42, 3.2], b: [8 - x42, 5.1], szin: 'red', szagg: true },
  { k: 'kis', r: true, t: 'sokszog', p: [[0, 3.2], [x42, 3.2], [x42, 5.1]], fill: 'sarga', op: 0.9, szin: 'amber' }, { k: 'x', r: true, t: 'tx', p: [x42 / 2, 3.2], s: 'x', d: [0, 22], szin: 'amber' },
  { k: 'm', r: true, t: 'szak', a: [4, 3.2], b: [4, 3.2 + m42], szin: 'purple', szagg: true }, { k: 'm', r: true, t: 'tx', p: [4, 4.1], s: '3,6', d: [34, 0], szin: 'purple', m: 32 },
  { t: 'szog', c: [8, 3.2], a: [0, 3.2], b: [4, 3.2 + m42], r: 60, nev: '42°', szin: 'amber', m: 28, ld: 26 },
  { t: 'tx', p: [x42, 4.1], s: '1,9', d: [30, 0], m: 30, szin: 'red' }, { t: 'tx', p: [4, 0], s: '8 m', d: [0, 28], m: 32 }, { t: 'tx', p: [8, 1.6], s: '3,2 m', d: [50, 0], m: 32 },
], 'a ház elölnézete: földszint és tetőtér, 1,9 méteres belmagasságnál szaggatott vonallal', 580);

// ---- 3. feladat: a terület harmadolása (m = 12) ----
const d1 = 12 / s3, d2 = 12 * Math.sqrt(2 / 3), fel = (d) => 6.4 * d / 12;
const FE3 = GR('t', { bb: [-9.4, 9.4, -1.2, 13.2] }, [
  { t: 'sokszog', p: [[-6.4, 0], [6.4, 0], [0, 12]], fill: 'piros', op: 0.6, szin: 'red' },
  { k: 'k2', r: true, t: 'sokszog', p: [[-fel(d2), 12 - d2], [fel(d2), 12 - d2], [0, 12]], fill: 'sarga', op: 1, szin: 'amber' }, { k: 'k1', r: true, t: 'sokszog', p: [[-fel(d1), 12 - d1], [fel(d1), 12 - d1], [0, 12]], fill: 'zold', op: 1, szin: 'green' },
  { t: 'nyil', a: [8, 12], b: [8, 0], szin: 'ink', w: 4 }, { t: 'tx', p: [8, 6], s: '12', d: [26, 0] },
  { k: 'k1', r: true, t: 'nyil', a: [-6.4, 12], b: [-6.4, 12 - d1], szin: 'green', w: 4 }, { k: 'k1', r: true, t: 'tx', p: [-6.4, 9], s: 'd₁', d: [32, 0], szin: 'green' },
  { k: 'k2', r: true, t: 'nyil', a: [-8, 12], b: [-8, 12 - d2], szin: 'amber', w: 4 }, { k: 'k2', r: true, t: 'tx', p: [-8, 6], s: 'd₂', d: [-30, 0], szin: 'amber' },
], 'háromszög az alappal párhuzamos két egyenessel, három egyenlő területű részre osztva', 540);

// ---- 4. feladat: 2022. okt. 6. c) – a vályú ----
const h38 = 19 * s3, k0 = 38 / s3 / 2;
const FE4 = GR('v', { bb: [-27, 31, -5, 39] }, [
  { t: 'sokszog', p: [O, [19, h38], [-19, h38]], fill: '#ffffff', op: 0.7, szin: 'ink' }, { t: 'sokszog', p: [O, [k0, 19], [-k0, 19]], fill: 'kek', op: 0.85, szin: 'blue' },
  { t: 'tx', p: [0, h38], s: '38 cm', d: [0, -26], m: 32 }, { t: 'tx', p: [9.5, h38 / 2 - 4], s: '38 cm', d: [54, 10], m: 32 },
  { k: 'm', r: true, t: 'nyil', a: [-22, 0], b: [-22, h38], szin: 'purple', w: 4 }, { k: 'm', r: true, t: 'tx', p: [-22, 14], s: 'm', d: [-24, 0], szin: 'purple' }, { k: 'h', r: true, t: 'szak', a: O, b: [0, 19], szin: 'red', szagg: true }, { k: 'h', r: true, t: 'tx', p: [0, 13], s: 'h', d: [22, 0], szin: 'red' },
], 'a vízszintes vályú keresztmetszete: lefelé mutató szabályos háromszög, benne a víz', 520);

// ---- a fejtörő: fénymásoló ----
const lap = (x, a, fill, szin, s, k) => [{ k, r: !!k, t: 'sokszog', p: [[x, 0], [x + a, 0], [x + a, a * 1.414], [x, a * 1.414]], fill, op: 0.75, szin }, { k, r: !!k, t: 'tx', p: [x + a / 2, a * 0.707], s, m: 38, szin }];
const FR = GR('f', { bb: [-0.5, 26.5, -1, 15.2] }, [...lap(0, 10, 'kek', 'blue', '100%'), ...lap(12.4, 7, 'zold', 'green', '49%', 'e'), ...lap(21.2, 4.9, 'piros', 'red', '24%', 'k')],
  'az eredeti lap, a 70 százalékos másolat és annak a 70 százalékos másolata', 580);

// ---- 5. feladat: 2023. máj. 3. c) – a trapéz alakú kert ----
const E5 = [-8 * 9 / 11, 9], F5 = [36 * 2 / 11, 9];
const FE5 = GR('k', { bb: [-11.6, 40, -4.6, 15.2], P: { A: O, B: [36, 0], C: [0, 11], D: [-8, 11], E: E5, F: F5, M: [0, 9] } }, [
  { k: 'k1', r: true, t: 'sokszog', p: ['A', 'M', 'E'], fill: 'sarga', op: 0.9, szin: 'amber' }, { k: 'k2', r: true, t: 'sokszog', p: ['C', 'M', 'F'], fill: 'zold', op: 0.9, szin: 'green' },
  { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'kek', op: 0.18, szin: 'blue' }, { t: 'szak', a: 'A', b: 'C', szin: 'purple' }, { t: 'derek', c: 'A', a: 'B', b: 'C', m: 20 },
  { t: 'szak', a: 'E', b: 'F', ki: [2, 3], szin: 'red', w: 4 }, { t: 'tx', p: [F5[0] + 3, 9], s: 'e', d: [20, -2], szin: 'red', m: 32 },
  { t: 'pont', p: 'A', nev: 'A', d: 'l' }, { t: 'pont', p: 'B', nev: 'B', d: 'l' }, { t: 'pont', p: 'C', nev: 'C', d: 'f' }, { t: 'pont', p: 'D', nev: 'D', d: 'f' },
  { t: 'pont', p: 'E', nev: 'E', d: 'lb', m: 32, pr: 6 }, { t: 'pont', p: 'F', nev: 'F', d: 'lj', m: 32, pr: 6 }, { t: 'pont', p: 'M', nev: 'M', d: 'lj', m: 32, pr: 6 },
  { t: 'tx', p: [18, 0], s: '36', d: [0, 26], m: 32 }, { t: 'tx', p: [-4, 11], s: '8', d: [0, -22], m: 32 }, { k: 'y', r: true, t: 'tx', p: [0, 4], s: 'y', d: [20, 0], szin: 'purple', m: 34 },
], 'trapéz alakú kert, az AC átló merőleges az alapokra, az e egyenes párhuzamos velük', 640);

// ---- 6. feladat: a magasságok talppontjai (CA = 10, CB = 12, AB = 10) ----
const A6 = O, B6 = [10, 0], C6 = H.harmadik(A6, B6, 10, 12), A1 = H.talp(A6, B6, C6), B1 = H.talp(B6, C6, A6);
const FE6 = GR('p', { bb: [-1.4, 11.4, -1.4, 11], P: { A: A6, B: B6, C: C6, A1, B1 } }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.25, szin: 'blue' }, { k: 'kis', r: true, t: 'sokszog', p: ['C', 'A1', 'B1'], fill: 'sarga', op: 0.85, szin: 'amber' },
  { k: 'h1', r: true, t: 'sokszog', p: ['C', 'A', 'A1'], fill: 'zold', op: 0.35, szin: 'green' }, { k: 'h2', r: true, t: 'sokszog', p: ['C', 'B', 'B1'], fill: 'lila', op: 0.35, szin: 'purple' },
  { t: 'szak', a: 'A', b: 'A1', szin: 'green' }, { t: 'szak', a: 'B', b: 'B1', szin: 'purple' }, { t: 'derek', c: 'A1', a: 'A', b: 'C' }, { t: 'derek', c: 'B1', a: 'B', b: 'C' },
  { k: 'g', r: true, t: 'szog', c: 'C', a: 'A', b: 'B', r: 56, nev: 'γ', szin: 'red', fill: 'piros' }, { k: 'ab', r: true, t: 'szak', a: 'A1', b: 'B1', szin: 'red', w: 7 },
  { t: 'pont', p: 'A', nev: 'A', d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'C', nev: 'C', d: 'f' }, { t: 'pont', p: 'A1', nev: 'A₁', d: 'fj' }, { t: 'pont', p: 'B1', nev: 'B₁', d: 'fb' },
], 'hegyesszögű háromszög az A-ból és a B-ből húzott magassággal', 500);

// ---- 7. feladat: 2020. okt. 9. b) ----
const HP = { A: O, B: [4, 0], C: [2, 2 * s3] };
HP.P = H.lin(HP.B, HP.C, 1 / 4); HP.Q = H.lin(HP.C, HP.A, 1 / 4); HP.R = H.lin(HP.A, HP.B, 1 / 4);
HP.X = H.metsz(HP.A, HP.P, HP.B, HP.Q); HP.Y = H.metsz(HP.B, HP.Q, HP.C, HP.R); HP.Z = H.metsz(HP.C, HP.R, HP.A, HP.P); HP.V = [3.5, 0];
const FE7 = GR('x', { bb: [-0.5, 4.5, -0.5, 3.95], P: HP }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.2, szin: 'blue' }, { k: 'xyz', r: true, t: 'sokszog', p: ['X', 'Y', 'Z'], fill: 'sarga', op: 0.9, szin: 'amber' },
  { k: 'sar', r: true, t: 'sokszog', p: ['A', 'R', 'Z'], fill: 'zold', op: 0.9, szin: 'green' }, { k: 'sar', r: true, t: 'sokszog', p: ['B', 'P', 'X'], fill: 'zold', op: 0.9, szin: 'green' }, { k: 'sar', r: true, t: 'sokszog', p: ['C', 'Q', 'Y'], fill: 'zold', op: 0.9, szin: 'green' },
  { t: 'szak', a: 'A', b: 'P', szin: 'ink', w: 4 }, { t: 'szak', a: 'B', b: 'Q', szin: 'ink', w: 4 }, { t: 'szak', a: 'C', b: 'R', szin: 'ink', w: 4 },
  { t: 'pont', p: 'A', nev: 'A', d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'C', nev: 'C', d: 'f' }, { t: 'pont', p: 'P', nev: 'P', d: 'j', m: 32 }, { t: 'pont', p: 'Q', nev: 'Q', d: 'b', m: 32 }, { t: 'pont', p: 'R', nev: 'R', d: 'l', m: 32 },
  { t: 'pont', p: 'X', nev: 'X', d: 100, m: 30, pr: 6 }, { t: 'pont', p: 'Y', nev: 'Y', d: 345, m: 30, pr: 6 }, { t: 'pont', p: 'Z', nev: 'Z', d: 135, m: 30, pr: 6 },
], 'szabályos háromszög a negyedelőpontokhoz húzott három szakasszal, középen az XYZ háromszög', 560);
const FE8 = GR('y', { bb: [-0.35, 4.45, -0.45, 1.35], P: HP }, [
  { t: 'sokszog', p: ['A', 'B', 'P'], fill: 'kek', op: 0.3, szin: 'blue' },
  { k: 'bxp', r: true, t: 'sokszog', p: ['B', 'X', 'P'], fill: 'zold', op: 0.9, szin: 'green' },
  { k: 'v', r: true, t: 'szak', a: 'P', b: 'V', szin: 'purple', szagg: true }, { k: 'v', r: true, t: 'derek', c: 'V', a: 'A', b: 'P', m: 20 }, { k: 'v', r: true, t: 'pont', p: 'V', nev: 'V', d: 'l', m: 30, pr: 6 },
  { t: 'pont', p: 'A', nev: 'A', d: 'l' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'P', nev: 'P', d: 'f' }, { k: 'bxp', r: true, t: 'pont', p: 'X', nev: 'X', d: 'fb', m: 32, pr: 6 },
  { t: 'tx', p: [1.8, 0], s: '4', d: [0, 26], m: 32 }, { t: 'tx', p: H.kozep(HP.B, HP.P), s: '1', d: [20, -6], m: 32 }, { k: 'ap', r: true, ...H.cim(HP.A, HP.P, '√13', 24), szin: 'red' },
], 'az ABP háromszög kinagyítva, benne a BXP háromszög', 640);

module.exports = {
  id: 'erettsegi_11_6_emelt_hasonlosag_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 11. Síkgeometria',
  lesson: 'Hasonlóság – emelt szintű érettségi feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban emelt szinten bizonyítottuk a hasonlóság tételeit. Most hét feladat jön: öt hivatalos érettségi feladat 30 pontért, és két gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! A fénymásolón 70 százalékra állítod a kicsinyítést, aztán a másolatot újra lemásolod 70 százalékon. Hány százaléka a második másolat területe az eredetinek? És hány százalékra állítsd a gépet, hogy visszakapd az eredeti méretet?',
      show: [{ t: 'emoji', e: '🖨️', at: 0.1 }, { t: 'iras', text: '70% ⟶ 70% ⟶ hány %?', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A válasz a negyedik feladat után jön. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz négyzet az átlójával, egy ház tetőtere, egy itatóvályú, egy trapéz alakú kert, egy bizonyítás, és a végén egy igazi 11 pontos feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Hasonlóság igazolása', szo: 'négyzet' }, { html: 'Tetőtér, vályú', szo: 'vályú' },
        { html: 'Trapéz alakú kert', szo: 'trapéz' }, { html: 'Bizonyítás, 11 pontos feladat', szo: 'pontos' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 11.6', title: 'Hasonlóság – emelt szintű érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Hasonló háromszögek a négyzetben', steps: [
      KARTYA('Az első 2024 májusából, 4 pontért. Az ABCD négyzet AC átlóját a P és a Q pont 4 az 5-höz a 3-hoz arányban három részre bontja. F az AB felezőpontja, a négyzet oldala 24 egység. Igazold, hogy az AFQ és az FPQ háromszög hasonló! A b) részből tudjuk, hogy QF egyenlő 6 gyök 10.',
        1, 1, '2024. május · emelt, I. rész, 4. c)', 4, 'Az ábrán látható ABCD négyzet AC átlóját a P és a Q pont három szakaszra bontja, mégpedig úgy, hogy AP : PQ : QC = 4 : 5 : 3 teljesül. Jelölje F a négyzet AB oldalának felezőpontját.\nA négyzet oldala 24 egység hosszú.   [b) FP = 4√5 és QF = 6√10]\nc) Igazolja, hogy az AFQ háromszög és az FPQ háromszög hasonló!'),
      { say: 'Az ötlet: a két háromszögnek van egy közös szöge a Q-nál. Nézd meg az ezt közrefogó oldalak arányát!', show: sor('blue', '💡', 'közös szög a Q-nál + a két közrefogó oldal aránya') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: közös szög, egyenlő arány', steps: [
      { say: 'A P pont rajta van az AQ szakaszon, ezért az AFQ és az FPQ háromszög Q-nál lévő szöge közös.', show: [FE1, cs('n', { mutat: ['nagy', 'kis', 'q'] }), sor('red', '1', 'a Q-nál lévő szög <b>közös</b>')] },
      { say: 'Az átló 24 gyök 2, tizenkét rész. Az AQ 9 rész, 18 gyök 2, a PQ 5 rész, 10 gyök 2.', show: [cs('n', { mutat: ['h'] }), sor('blue', '2', 'AC = 24√2:   AQ = 18√2,   PQ = 10√2')] },
      { say: 'A nagy háromszögben a szöget közrefogó oldalak AQ és QF, a kicsiben QF és PQ. AQ per QF: 18 gyök 2 per 6 gyök 10. Egyszerűsítek 6 gyök 2-vel: 3 per gyök 5.',
        show: [lev(tort('AQ', 'QF'), tort('18√2', '6√10'), 'egyszerűsítés 6√2-vel'), lev(tort('AQ', 'QF'), tort(3, '√5'))] },
      { say: 'QF per PQ: 6 gyök 10 per 10 gyök 2. Egyszerűsítek 2 gyök 2-vel: 3 gyök 5 per 5. Ez pedig szintén 3 per gyök 5.',
        show: [lev(tort('QF', 'PQ'), tort('6√10', '10√2'), 'egyszerűsítés 2√2-vel', { uj: true }), lev(tort('QF', 'PQ'), tort('3√5', 5), 'egyszerűsítés √5-tel'), lev(tort('QF', 'PQ'), tort(3, '√5'))] },
      { say: 'Egy szög és a közrefogó oldalak aránya egyenlő: a két háromszög hasonló.', show: valasz('AFQ ~ FPQ   ∎') },
    ] },
    // 4
    { kicker: '1. feladat', title: '1. megoldás: pontozás és csapda', steps: [
      { say: 'A pontozás: a közös szög 1, a két arány 2, a következtetés 1 pont. A csapda: a QF mindkét háromszögben szerepel, de nem ugyanabban a szerepben! A b) részt a 11.2-es, az a) részt a 11.7-es emelt videóban találod.',
        show: [telj(pontok('közös szög: 1 + a két arány: 2 + alapeset, következtetés: 1')), telj(jegyzet('Megfeleltetés: AQ ↔ QF és QF ↔ PQ. A QF az egyikben a rövidebb, a másikban a hosszabb oldal!'))] },
    ] },
    // 5
    { kicker: '2. feladat', title: 'Lakóterület a tetőtérben', steps: [
      KARTYA('A második 2023 októberéből, 4 pontért. Egy családi ház földszintje 8-szor 8,5 méteres téglalap. A tető két oldalt 42 fokos szögben emelkedik. A tetőtérből csak az a rész számít lakóterületnek, ahol a belmagasság legalább 1,9 méter. Hány négyzetméter a ház teljes lakóterülete?',
        2, 1, '2023. október · emelt, I. rész, 2. c)', 4, 'Egy családi ház egy téglatest alakú földszinti részből és a rá illeszkedő, háromoldalú egyenes hasáb alakú tetőtérből áll. [Az ábrán: a ház 8 m széles, 8,5 m hosszú, a földszint 3,2 m magas, a tető hajlásszöge mindkét oldalon 42°. A falvastagságtól mindenütt eltekintünk.]\nA beépített tetőtér alapterületének csak az a része számít lakóterületnek, ahol a belmagasság legalább 1,9 méter.\nc) Hány négyzetméter a ház teljes lakóterülete (a földszinti és tetőtérbeli lakóterület összesen)?'),
      { say: 'Az ötlet: mindkét szélen levágunk egy kis derékszögű háromszöget, amelynek a magassága 1,9 méter. Ez hasonló a fél tetőhöz.', show: sor('blue', '💡', 'kis háromszög (magassága 1,9) ~ fél tető') },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: a hasznos szélesség', steps: [
      { say: 'A fél tető derékszögű háromszög: az alapja 4 méter, a magassága 4-szer tangens 42 fok, körülbelül 3,6 méter. Ezt a b) részben is ki kellett számolni.', show: [FE2, cs('h', { mutat: ['m'] }), sor('purple', '1', 'fél tető:   alap 4 m,   magasság 4 · tg 42° ≈ 3,6 m')] },
      { say: 'A szélen kieső rész legyen x széles! A kis háromszög hasonló a fél tetőhöz: x per 4 egyenlő 1,9 per 3,6.', show: [cs('h', { mutat: ['kis', 'x'] }), lev(tort('x', 4), tort('1,9', '3,6'), '· 4')] },
      { say: 'Szorzok 4-gyel: x egyenlő 7,6 per 3,6, ami körülbelül 2,1 méter.', show: [lev('x', tort('7,6', '3,6')), lev('x', '2,1', null, { jel: '≈' })] },
      { say: 'Mindkét oldalon kiesik ennyi, tehát a hasznos szélesség 8 mínusz 4,2, az 3,8 méter. A tetőtéri lakóterület 3,8-szor 8,5, körülbelül 32 négyzetméter.', show: [cs('h', { mutat: ['lak'] }), sor('green', '2', `8 − 2 · 2,1 = 3,8 m;      3,8 · 8,5 ≈ 32 ${M2}`)] },
      { say: 'A földszint 8-szor 8,5, az 68 négyzetméter. Összesen 100 négyzetméter.', show: [sor('green', '3', `földszint: 8 · 8,5 = 68 ${M2}`), valasz(`A teljes lakóterület kb. <b>100 ${M2}</b>.`)] },
      { say: 'A pontozás soronként 1-1 pont. Az útmutató az x-et közvetlenül a tangensből számolja, ez ugyanaz a hasonlóság. A csapda: csak az egyik oldalon vonod le az x-et.',
        show: [telj(pontok('x ≈ 2,1: 1 + tetőtér ≈ 32: 1 + földszint 68: 1 + összesen 100: 1      (közvetlenül: tg 42° = 1,9 : x)')), telj(jegyzet('Két oldalon esik ki 2,1 m, és a <b>földszintet</b> se hagyd ki!'))] },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Három egyenlő terület', steps: [
      KARTYA('A harmadik gyakorló feladat, a tananyag tortás fejtörőjének folytatása. Egy háromszög magassága 12 centi. Az alapjával párhuzamos két egyenessel három egyenlő területű részre osztjuk. Milyen messze vannak az egyenesek a csúcstól? Milyen széles a három sáv?',
        3, 2, GY, null, 'Egy háromszög egyik oldalához tartozó magassága 12 cm. Ezzel az oldallal párhuzamos két egyenessel a háromszöget három egyenlő területű részre osztjuk.\nMilyen távol vannak az egyenesek a szemközti csúcstól, és milyen magas a három rész? (Két tizedesjegyre kerekíts!)'),
      { say: 'Az ötlet: ne a sávokat nézd, hanem a csúcsnál lévő háromszögeket! Az egyik az egésznek a harmada, a másik a kétharmada.', show: sor('blue', '💡', 'a csúcstól: T/3 és 2T/3 területű, az egészhez <b>hasonló</b> háromszögek') },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: az első egyenes', steps: [
      { say: 'A felső háromszög területe az egész harmada. A hasonlóság arányának négyzete tehát egyharmad. Gyököt vonok: a lambda 1 per gyök 3.',
        show: [FE3, cs('t', { mutat: ['k1'] }), sor('green', '1', 'felső háromszög: T/3'), lev(N('λ<sub>1</sub>'), tort(1, 3), '√   (λ<sub>1</sub> &gt; 0)'), lev('λ<sub>1</sub>', tort(1, '√3'))] },
      { say: 'A csúcstól mért távolság a 12 centis magasság lambdaszorosa: 12 per gyök 3, vagyis 4 gyök 3, körülbelül 6,93 centi.',
        show: [lev('d<sub>1</sub>', `12 · ${tort(1, '√3')}`), lev('d<sub>1</sub>', '4√3'), lev('d<sub>1</sub>', '6,93', null, { jel: '≈' })] },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás: a második egyenes és a sávok', steps: [
      { say: 'A második egyenesig a terület kétharmada van. A lambda négyzete kétharmad, gyököt vonok: a lambda gyök kétharmad.',
        show: [{ ...FE3, id: 't2' }, cs('t2', { mutat: ['k1', 'k2'] }), sor('amber', '2', 'a második egyenesig: 2T/3'), lev(N('λ<sub>2</sub>'), tort(2, 3), '√   (λ<sub>2</sub> &gt; 0)'), lev('λ<sub>2</sub>', `√${tort(2, 3)}`)] },
      { say: 'Megint szorzok 12-vel: 12-ször gyök kétharmad, az 4 gyök 6, körülbelül 9,80 centi.', show: [lev('d<sub>2</sub>', `12 · √${tort(2, 3)}`), lev('d<sub>2</sub>', '4√6'), lev('d<sub>2</sub>', '9,80', null, { jel: '≈' })] },
      { say: 'A sávok magassága: 6,93, aztán 9,80 mínusz 6,93, az 2,87, végül 12 mínusz 9,80, az 2,20 centi. Lefelé egyre keskenyebbek, mert ott szélesebb a háromszög.', show: sor('purple', '3', 'magasságok:   6,93 cm,   2,87 cm,   2,20 cm') },
      { say: 'A válasz: 6,93 és 9,80 centire a csúcstól. A csapda: 4 és 8 centinél húzod meg a vonalakat. Ott a területek 1, 3 és 5 arányúak lennének!',
        show: [valasz('d₁ ≈ <b>6,93 cm</b>,   d₂ ≈ <b>9,80 cm</b>'), telj(jegyzet('4 és 8 cm-nél a területek aránya 1 : 3 : 5   (1, 4 − 1, 9 − 4)'))] },
    ] },
    // 10
    { kicker: '4. feladat', title: 'Az itatóvályú', steps: [
      KARTYA('A negyedik 2022 októberéből, 5 pontért. Egy itatóvályú felül nyitott, háromszög alapú hasáb. A két vége 38 centis szabályos háromszög, a hossza 72 centi. A tele vályú egyik végét megemelték, és ekkor a b) rész szerint 15 liter víz maradt benne. Ezután visszafektették vízszintesen. Hány centi magasan áll benne a víz?',
        4, 2, '2022. október · emelt, II. rész, 6. c)', 5, 'Egy itatóvályú alakja háromszög alapú egyenes hasáb. Vízszintes helyzetében a vályú felül nyitott […]. A szabályos háromszög alakú lemezek oldalai 38 cm hosszúak, a két téglalap alakú oldallap pedig 38 cm × 72 cm-es.\n[A tele vályú egyik végét megemelték, így kb. 15 liter víz maradt benne: egy 38 cm alapélű, 72 cm magas, szabályos háromszög alapú gúla.]\nA vályút ezután visszafektetjük eredeti, vízszintes helyzetébe.\nc) Hány cm magasan áll a víz a vályúban ekkor?'),
      { say: 'Az ötlet: vízszintes helyzetben a víz is hasáb, ugyanolyan hosszú, mint a vályú. Ezért a térfogatok aránya a keresztmetszetek területének aránya. A keresztmetszetek pedig hasonló háromszögek!', show: sor('blue', '💡', 'azonos hosszú hasábok: V-arány = keresztmetszet T-aránya = λ²') },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: harmadnyi víz, 1/√3 magasság', steps: [
      { say: 'A megdöntött vályúban a víz gúla volt: ugyanaz az alapja és a magassága, mint a teljes hasábé. A gúla a hasáb harmada, tehát a vályú harmadáig maradt víz.', show: [FE4, sor('blue', '1', `V<sub>gúla</sub> = ${tort(1, 3)} V<sub>hasáb</sub>   ⟶   a víz a vályú harmada`)] },
      { say: 'Visszafektetve a víz keresztmetszete is harmada a 38-as háromszögnek. A két háromszög hasonló, így a lambda négyzete egyharmad. Gyököt vonok: a lambda 1 per gyök 3.',
        show: [sor('purple', '2', `T′ = ${tort(1, 3)} T,   hasonló háromszögek`), lev(N('λ'), tort(1, 3), '√   (λ &gt; 0)'), lev('λ', tort(1, '√3'))] },
      { say: 'A vályú magassága, a szabályos háromszög magassága 38-szor gyök 3 per 2, vagyis 19 gyök 3, körülbelül 32,9 centi.', show: [cs('v', { mutat: ['m'] }), sor('purple', '3', `m = 38 · ${tort('√3', 2)} = 19√3 ≈ 32,9 cm`)] },
      { say: 'A víz magassága ennek az 1 per gyök 3-szorosa. A gyök 3 kiesik: pontosan 19 centi!', show: [cs('v', { mutat: ['h'] }), lev('h', `19√3 · ${tort(1, '√3')}`, 'egyszerűsítés √3-mal'), lev('h', '19'), valasz('A víz <b>19 cm</b> magasan áll.')] },
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás: pontozás és csapda', steps: [
      { say: 'A pontozás: a harmad térfogat, a harmad alapterület, a hasonlóság, az arány és a végeredmény 1-1 pont. Másképp: 15 ezer per 72 az 208,3, ebből a kis oldal 21,9, a magasság 19. A csapda: a 32,9-et osztod hárommal.',
        show: [telj(pontok('V harmada: 1 + T harmada: 1 + hasonló: 1 + λ = 1/√3: 1 + 19 cm: 1')), telj(jegyzet('32,9 : 3 ≈ 11 cm? A <b>terület</b> a harmada, nem a magasság!'))] },
    ] },
    // 13
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a fénymásoló', steps: [
      { say: 'És itt a videó eleji kérdés! A 70 százalék a hosszakra vonatkozik: minden oldal 0,7-szeres. A terület tehát 0,7 a négyzeten, 0,49-szeres. Az első másolat már csak fele akkora!', show: [FR, cs('f', { mutat: ['e'] }), sor('green', '1', `1. másolat:   λ = 0,7,   terület: 0,7<sup>2</sup> = 0,49`)] },
      { say: 'A második másolatnál a hossz 0,7-szer 0,7, vagyis 0,49-szeres, a terület 0,49 a négyzeten, körülbelül 24 százalék.', show: [cs('f', { mutat: ['k'] }), sor('red', '2', '2. másolat:   λ = 0,7 · 0,7 = 0,49,   terület: 0,49² ≈ 0,24')] },
      { say: 'És visszafelé? 1 per 0,49, az körülbelül 2,04. A gépet 204 százalékra kell állítani, nem 160-ra! Az arányok szorzódnak, nem összeadódnak.', show: [valasz('a terület kb. <b>24%</b>;   vissza: 1 : 0,49 ≈ <b>204%</b>'), telj(jegyzet('Egymás utáni hasonlóságok aránya <b>szorzódik</b>: λ = λ₁ · λ₂'))] },
    ] },
    // 14
    { kicker: '5. feladat', title: 'Párhuzamos egyenes a kertben', steps: [
      KARTYA('Az ötödik 2023 májusából, 6 pontért. Egy trapéz alakú kert alapjai AB 36 és CD 8 méter. A 11 méteres AC átló merőleges az alapokra. Az e egyenes párhuzamos az alapokkal, az AD szárat E-ben, a BC szárat F-ben metszi, és az AC átló felezi az EF szakaszt. Milyen messze metszi az e egyenes az átlót az A ponttól?',
        5, 2, '2023. május · emelt, I. rész, 3. c)', 6, 'Az ábrán látható trapéz alakú kert alapjainak hossza: AB = 36 m, CD = 8 m. A 11 méter hosszú AC átló merőleges a trapéz alapjaira.\nAz e egyenes párhuzamos a fenti ABCD trapéz alapjaival, és az AD szárat az E pontban, a BC szárat pedig az F pontban metszi. Az AC átló felezi az EF szakaszt.\nc) Az A ponttól mekkora távolságra metszi az e egyenes az AC átlót?'),
      { say: 'Az ötlet: az átló két háromszögre vágja a kertet, és mindkettőben keletkezik egy A-alak. Az egyiknek A, a másiknak C a csúcsa. A két vízszintes szakasz egyenlő.', show: sor('blue', '💡', 'két A-alak az átló két oldalán, és EM = MF') },
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás: két aránypár', steps: [
      { say: 'Az átlót az e egyenes az M pontban metszi. Legyen AM egyenlő y, és EM egyenlő MF egyenlő x! Az y-t keressük.', show: [FE5, cs('k', { mutat: ['y'] }), sor('blue', '1', 'EM = MF = x,   AM = y,   MC = 11 − y')] },
      { say: 'Az AME háromszög hasonló az ACD-hez, mert EM párhuzamos DC-vel. x a 8-hoz úgy aránylik, mint y a 11-hez. Szorzok 8-cal: x egyenlő 8y per 11.',
        show: [cs('k', { mutat: ['k1'] }), sor('amber', '2', 'AME ~ ACD'), lev(tort('x', 8), tort('y', 11), '· 8'), lev('x', tort('8y', 11))] },
      { say: 'A CMF háromszög hasonló a CAB-hez. x a 36-hoz úgy aránylik, mint 11 mínusz y a 11-hez. Szorzok 36-tal.',
        show: [cs('k', { mutat: ['k2'] }), sor('green', '3', 'CMF ~ CAB'), lev(tort('x', 36), tort('11 − y', 11), '· 36'), lev('x', tort('36(11 − y)', 11))] },
    ] },
    // 16
    { kicker: '5. feladat', title: '5. megoldás: az egyenlet', steps: [
      { say: 'Ugyanazt az x-et kétféleképpen írtuk fel, tehát a két jobb oldal egyenlő. Szorzok 11-gyel: 8y egyenlő 36-szor 11 mínusz y.',
        show: [{ ...FE5, id: 'k0' }, cs('k0', { mutat: ['y', 'k1', 'k2'] }), lev(tort('8y', 11), tort('36(11 − y)', 11), '· 11'), lev('8y', '36(11 − y)', 'zárójelbontás')] },
      { say: 'Felbontom a zárójelet: 8y egyenlő 396 mínusz 36y. Hozzáadok 36y-t: 44y egyenlő 396. Osztok 44-gyel: y egyenlő 9.',
        show: [lev('8y', '396 − 36y', '+ 36y'), lev('44y', '396', ': 44'), lev('y', '9')] },
      { say: 'Az e egyenes tehát 9 méterre metszi az átlót az A ponttól.', show: valasz('Az A ponttól <b>9 m</b>-re.') },
      { say: 'Ellenőrzés: x az egyikből 72 tizenegyed, a másikból 36-szor 2 per 11, szintén 72 tizenegyed. A pontozás: a jelölések az ábrán 1, a két aránypár 2, a behelyettesítés, az egyenlet és a válasz 1-1 pont.',
        show: [telj(ELL(`x = ${tort('8 · 9', 11)} = ${tort(72, 11)}   és   x = ${tort('36 · 2', 11)} = ${tort(72, 11)} ✓`)), telj(pontok('jelölések, EM = MF = x: 1 + két aránypár: 2 + behelyettesítés: 1 + 8y = 36(11 − y): 1 + y = 9: 1'))] },
      { say: 'A csapda: a felező egyenes nem a trapéz középvonala! A középvonal az átlót 5,5 méternél metszené, de ott a két szakasz 4 és 18 méter.', show: telj(jegyzet('Nem a középvonal (5,5 m)! Ott a két darab 4 m és 18 m lenne.')) },
    ] },
    // 17
    { kicker: '6. feladat', title: 'Bizonyítás: a magasságok talppontjai', steps: [
      KARTYA('A hatodik gyakorló feladat, bizonyítás. Az ABC hegyesszögű háromszög A-ból és B-ből húzott magasságának talppontja A1 és B1. Bizonyítsd be, hogy az A1 B1 C háromszög hasonló az ABC háromszöghöz! Mekkora az A1 B1 szakasz, ha AB és CA 10, CB 12 centi?',
        6, 3, GY, null, 'Az ABC hegyesszögű háromszög A-ból, illetve B-ből induló magasságának talppontja A₁ (a BC oldalon) és B₁ (a CA oldalon).\na) Bizonyítsd be, hogy az A₁B₁C háromszög hasonló az ABC háromszöghöz!\nb) Mekkora az A₁B₁ szakasz, ha AB = CA = 10 cm és CB = 12 cm?'),
      { say: 'Az ötlet: két lépésben megyünk. Először a két derékszögű háromszög, a CAA1 és a CBB1 hasonló. Ebből kapunk egy oldalarányt, és ezt visszük tovább.', show: sor('blue', '💡', '1. lépés: CAA₁ ~ CBB₁      2. lépés: ebből oldalarány + közös γ') },
    ] },
    // 18
    { kicker: '6. feladat', title: '6. megoldás: hasonlóság két lépésben', steps: [
      { say: 'A CAA1 és a CBB1 háromszög derékszögű, és a C-nél lévő gamma szögük közös. Két szög egyenlő: hasonlók.', show: [FE6, cs('p', { mutat: ['h1', 'h2', 'g'] }), sor('green', '1', '90° + közös γ   ⟶   CAA₁ ~ CBB₁')] },
      { say: 'A megfelelő oldalak aránya egyenlő: CA1 úgy aránylik a CB1-hez, mint CA a CB-hez. Szorzok CB1-gyel, és osztok CA-val: CA1 per CA egyenlő CB1 per CB.',
        show: [lev(tort('CA₁', 'CB₁'), tort('CA', 'CB'), '· CB₁,  : CA'), lev(tort('CA₁', 'CA'), tort('CB₁', 'CB'))] },
      { say: 'Most nézd az A1 B1 C és az ABC háromszöget! A gamma közös, és a közrefogó oldalak aránya egyenlő. Tehát hasonlók. Figyelj a párosításra: A1 párja A, B1 párja B!',
        show: [cs('p', { rejt: ['h1', 'h2'], mutat: ['kis', 'ab'] }), sor('red', '2', 'közös γ + egyenlő arány   ⟶   A₁B₁C ~ ABC   ∎')] },
    ] },
    // 19
    { kicker: '6. feladat', title: '6. megoldás: b) a szakasz hossza', steps: [
      { say: 'A b) részben AB egyenlő CA, a háromszög egyenlő szárú, ezért az A-ból húzott magasság felezi a CB oldalt: CA1 6 centi.',
        show: [{ ...FE6, id: 'p2' }, cs('p2', { mutat: ['g', 'kis', 'ab'] }), sor('blue', 'b', 'AB = CA   ⟶   CA₁ = 12 : 2 = 6')] },
      { say: 'A kis háromszög hasonló a nagyhoz, ezért A1 B1 úgy aránylik az AB-hez, mint CA1 a CA-hoz. Behelyettesítek: A1 B1 per 10 egyenlő 6 per 10.',
        show: [lev(tort('A₁B₁', 'AB'), tort('CA₁', 'CA')), lev(tort('A₁B₁', 10), tort(6, 10), '· 10')] },
      { say: 'Szorzok 10-zel: A1 B1 egyenlő 6 centi.', show: [lev('A₁B₁', '6'), valasz('A₁B₁ = <b>6 cm</b>')] },
      { say: 'A csapda: ránézésre párhuzamosnak hinnéd az A1 B1-et az AB-vel, de általában nem az! Az A1 a CB oldalon van, a párja, az A viszont a CA-n: a kis háromszög tükrözve áll.', show: telj(jegyzet('A₁B₁ általában <b>nem párhuzamos</b> AB-vel! Itt CA₁ : CB = 1 : 2, de CB₁ : CA = 7,2 : 10.')) },
    ] },
    // 20
    { kicker: '7. feladat', title: 'Háromszög a háromszögben', steps: [
      KARTYA('Az utolsó 2020 októberéből, 11 pontért. A 4 egység oldalú szabályos ABC háromszög BC oldalának B-hez közelebbi negyedelőpontja P, a CA oldal C-hez közelebbi negyedelőpontja Q, az AB oldal A-hoz közelebbi negyedelőpontja R. Az AP, BQ és CR szakaszok az X, Y, Z pontokban metszik egymást. Határozd meg az XYZ háromszög területét!',
        7, 3, '2020. október · emelt, II. rész, 9. b)', 11, 'Jelölje a 4 egység oldalú ABC szabályos háromszög BC oldalának B-hez közelebbi negyedelőpontját P, a CA oldal C-hez közelebbi negyedelőpontját Q, az AB oldal A-hoz közelebbi negyedelőpontját pedig R. Jelölje továbbá AP és BQ szakaszok metszéspontját X, BQ és CR szakaszok metszéspontját Y, végül CR és AP szakaszok metszéspontját Z.\nb) Határozza meg az XYZ háromszög területét!'),
      { say: 'Az ötlet: az ábra 120 fokos forgatásra szimmetrikus. Ezért elég egyetlen szakaszt, a ZX-et kiszámolni. A trigonometria helyett hasonlósággal!', show: sor('blue', '💡', 'forgásszimmetria ⟶ XYZ szabályos ⟶ elég a ZX oldal') },
    ] },
    // 21
    { kicker: '7. feladat', title: '7. megoldás: a szimmetria', steps: [
      { say: 'Ha a háromszöget a középpontja körül 120 fokkal elforgatod, A-ból B lesz, B-ből C, és P-ből Q, Q-ból R. Az ábra önmagába megy át.', show: [FE7, sor('blue', '1', '120°-os forgatás:   A → B → C → A,   P → Q → R → P')] },
      { say: 'Ezért a három kis sarokháromszög, ARZ, BPX és CQY egybevágó, az XYZ háromszög pedig szabályos.', show: [cs('x', { mutat: ['sar', 'xyz'] }), sor('green', '2', 'ARZ ≅ BPX ≅ CQY,   és   XYZ <b>szabályos</b>')] },
      { say: 'A ZX oldal az AP szakaszon van: AP mínusz AZ mínusz XP. Az egybevágóság miatt AZ egyenlő BX.', show: sor('purple', '3', 'ZX = AP − AZ − XP = AP − <b>BX</b> − XP') },
      { say: 'Tehát három hossz kell: AP, BX és XP. Mindhárom megvan az ABP háromszögben. Nagyítsuk ki!', show: jegyzet('Cél: AP, BX, XP – mind az ABP háromszögből') },
    ] },
    // 22
    { kicker: '7. feladat', title: '7. megoldás: Pitagorasz-tétel', steps: [
      { say: 'Az ABP háromszögben AB 4, BP 1, köztük 60 fok. A P-ből húzott magasság egy 1 oldalú szabályos háromszög magassága: gyök 3 per 2. A VB fél, így AV 3,5.', show: [FE8, cs('y', { mutat: ['v'] }), sor('purple', '1', `PV = ${tort('√3', 2)},   VB = ${tort(1, 2)},   AV = ${tort(7, 2)}`)] },
      { say: 'Az APV háromszögben a Pitagorasz-tétel: AP négyzet egyenlő PV négyzet meg AV négyzet, vagyis 3 negyed meg 49 negyed.', show: [cs('y', { mutat: ['ap'] }), lev(N('AP'), `${N('PV')} + ${N('AV')}`), lev(N('AP'), `${tort(3, 4)} + ${tort(49, 4)}`, 'összevonás')] },
      { say: 'Ez 52 negyed, vagyis 13. Gyököt vonok: AP egyenlő gyök 13.', show: [lev(N('AP'), '13', '√   (AP &gt; 0)'), lev('AP', '√13')] },
    ] },
    // 23
    { kicker: '7. feladat', title: '7. megoldás: hasonlóság', steps: [
      { say: 'Most jön a kulcs: az ABP és a BXP háromszög hasonló! A P-nél lévő szög közös. A BXP szög pedig 60 fok, mert az XYZ háromszög 60 fokos szögének csúcsszöge. Az ABP szög is 60 fok.',
        show: [{ ...FE8, id: 'y2' }, cs('y2', { mutat: ['ap', 'bxp'] }), sor('green', '2', '∠P közös,   ∠BXP = 60° = ∠ABP   ⟶   ABP ~ BXP')] },
      { say: 'Az AP oldalnak a kicsiben a BP felel meg, ami 1. A lambda tehát 1 per gyök 13.', show: sor('green', '3', `λ = ${tort('BP', 'AP')} = ${tort(1, '√13')}`) },
      { say: 'A nagy háromszög BP oldalának párja az XP: XP per BP egyenlő 1 per gyök 13. Mivel BP egyenlő 1, az XP is 1 per gyök 13.', show: [lev(tort('XP', 'BP'), tort(1, '√13'), '· BP   (BP = 1)'), lev('XP', tort(1, '√13'))] },
      { say: 'Az AB párja a BX: BX per AB egyenlő 1 per gyök 13. Szorzok AB-vel, vagyis 4-gyel: BX egyenlő 4 per gyök 13.', show: [lev(tort('BX', 'AB'), tort(1, '√13'), '· AB   (AB = 4)', { uj: true }), lev('BX', tort(4, '√13'))] },
    ] },
    // 24
    { kicker: '7. feladat', title: '7. megoldás: a terület', steps: [
      { say: 'A ZX oldal az AP mínusz BX mínusz XP: gyök 13 mínusz 4 per gyök 13 mínusz 1 per gyök 13.',
        show: [lev('ZX', 'AP − BX − XP'), lev('ZX', `√13 − ${tort(4, '√13')} − ${tort(1, '√13')}`, 'közös nevező')] },
      { say: 'Közös nevezőn 13 mínusz 5, vagyis 8 per gyök 13, körülbelül 2,22.', show: [lev('ZX', tort('13 − 4 − 1', '√13')), lev('ZX', tort(8, '√13'))] },
      { say: 'A szabályos háromszög területe gyök 3 per 4-szer az oldal négyzete. A ZX négyzete 64 per 13.', show: [lev('T', `${tort('√3', 4)} · ${N('ZX')}`, null, { uj: true }), lev('T', `${tort('√3', 4)} · ${tort(64, 13)}`, 'egyszerűsítés 4-gyel')] },
      { say: 'Egyszerűsítek 4-gyel: 16 gyök 3 per 13, körülbelül 2,13 területegység.', show: valasz(`T = ${tort('16√3', 13)} ≈ <b>2,13</b> területegység`) },
    ] },
    // 25
    { kicker: '7. feladat', title: '7. megoldás: ellenőrzés és pontozás', steps: [
      { say: 'Ellenőrzés: az egész háromszög területe 4 gyök 3, ennek az XYZ pontosan a négy tizenharmada. Az AP szakaszon pedig AZ, ZX és XP aránya 4 a 8-hoz az 1-hez.', show: ELL(`${tort('16√3', 13)} : 4√3 = ${tort(4, 13)} ≈ 0,31;   AZ : ZX : XP = 4 : 8 : 1,   összegük √13 ✓`) },
      { say: 'A pontozás 11 pont: a szimmetria 1, a ZX felírása 1, PV, AV és AP 1-1, a hasonlóság 1, az XP 2, az XB, a ZX és a terület 1-1 pont. Az útmutató szinusztétellel és koszinusztétellel is megoldja, de így végig pontos értékekkel dolgozol.',
        show: pontok('szimmetria: 1 + ZX felírása: 1 + PV: 1 + AV: 1 + AP: 1 + hasonlóság: 1 + XP: 2 + XB: 1 + ZX: 1 + T: 1') },
      { say: 'A tipikus hiba: rátippelsz, hogy az XYZ az egész negyede, vagy a szimmetriát meg sem említed. Írd le, miért szabályos a belső háromszög!', show: jegyzet('A „látszik, hogy szabályos” nem indoklás: hivatkozz a 120°-os forgatásra!') },
    ] },
    // 26
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Hasonlóság igazolásához keress közös szöget vagy derékszöget, aztán egy második szöget vagy a közrefogó oldalak arányát.', show: sor('blue', '1', 'igazolás: közös szög / derékszög + második szög <b>vagy</b> oldalarány') },
      { say: 'Ha terület vagy térfogat aránya ismert, vonj gyököt, és megvan a hosszak aránya.', show: sor('purple', '2', 'területarány ⟶ √ ⟶ hosszak aránya') },
      { say: 'Ha két A-alak ugyanazt a szakaszt használja, fejezd ki mindkettőből, és tedd egyenlővé.', show: sor('green', '3', 'két A-alak, közös szakasz: két aránypár ⟶ egy egyenlet') },
      { say: 'Szabályos alakzatnál keresd a forgásszimmetriát, sokat egyszerűsít.', show: sor('amber', '4', 'szabályos alakzat ⟶ forgatás ⟶ egybevágó részek') },
      { say: 'A feladatok többi része más videókban van: a négyzet a 11.2-es és a 11.7-es, a kert a) része a 11.3-as, a legelő a 7.2-es emelt videóban, a ház tetője és térfogata, valamint a kút és a vályú gúlája a trigonometriánál és a térgeometriánál jön.',
        show: telj(jegyzet('Többi rész: 2024. máj. 4. b) (11.2 E), a) (11.7 E) · 2023. máj. 3. a) (11.3 E) · 2022. okt. 6. a) (7.2 E) · a térbeliek: 12. és 14. témakör')) },
    ] },
    // 27
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: öt hivatalos feladat, 30 pont, és két gyakorló feladat! Jöjjön a házi kihívás: az ABCD paralelogramma AB oldalának felezőpontja F. A DF szakasz az AC átlót az M pontban metszi. Milyen arányban osztja M az átlót? A paralelogramma területének hányadrésze az AFM háromszög?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Az ABCD paralelogramma AB oldalának felezőpontja F. A DF szakasz az AC átlót az M pontban metszi.\na) Milyen arányban osztja M az AC átlót?\nb) A paralelogramma területének hányadrésze az AFM háromszög területe?' } },
      { say: 'Segítség: keresd az X-alakot! Az AFM és a CDM háromszög hasonló.', show: jegyzet('Tipp: AFM ~ CDM, és AF : CD = 1 : 2') },
      { say: 'Ezzel a hasonlóság emelt szinten is a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan az emelt szintű hasonlóság! 💪') },
    ] },
  ],
};
