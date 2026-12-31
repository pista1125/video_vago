// Érettségi · Emelt szint · 11. Síkgeometria · 11.6 Hasonlóság, magasság- és befogótétel · EMELT TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/11-sikgeometria/06-hasonlosag (theory.tsx, examples.tsx emelt részei); weboldal-kulcs: e-hasonlosag.
// Csak elmélet, bizonyítások és kidolgozott minták; a hivatalos feladatok a párjában vannak: ../emelt_feladatmegoldas.
// Visszautalás: középszintű tananyag (11.6), szögfelezőtétel és Pitagorasz-tétel átdarabolással – 11.2 E, méretarány λ, λ², λ³ – 7.1 E, Thalész – 11.4.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../abrak116.js (magassag, harom, trapez, rajz).
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const H = require('../abrak116');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const CM2 = 'cm<sup>2</sup>', CM3 = 'cm<sup>3</sup>';
const AB = (id, svg, leiras, w = 560) => ({ ...A.abra(id, svg, leiras), bal: true, w });
const GR = (id, o, L, leiras, w = 560) => AB(id, H.rajz({ ...o, W: w }, L), leiras, w);
const O = [0, 0], RAD = Math.PI / 180;

// ---- 3. dia: hasonlósági transzformáció = középpontos hasonlóság + egybevágóság ----
const T0 = [[1.2, 0.6], [2.8, 0.6], [1.6, 1.8]], T1 = T0.map((q) => [q[0] * 1.8, q[1] * 1.8]);
const FOR = (q) => { const f = -70 * RAD, x = q[0] - T1[0][0], y = q[1] - T1[0][1]; return [7 + x * Math.cos(f) - y * Math.sin(f), 3.9 + x * Math.sin(f) + y * Math.cos(f)]; };
const T2 = T1.map(FOR);
const TRANSZ = GR('t', { bb: [-0.8, 10.6, -0.4, 5] }, [
  { t: 'sokszog', p: T0, fill: 'kek', op: 0.8, szin: 'blue' }, { t: 'pont', p: O, nev: 'O', d: 'f', szin: 'purple' }, { t: 'tx', p: [1.85, 1], s: 'F', m: 32, szin: 'blue' },
  ...T1.map((q) => ({ k: 'kp', r: true, t: 'szak', a: O, b: q, szin: 'szurke', w: 3, szagg: '8 8' })),
  { k: 'kp', r: true, t: 'sokszog', p: T1, fill: 'sarga', op: 0.45, szin: 'amber' }, { k: 'kp', r: true, t: 'tx', p: [3.4, 2.4], s: 'F₁', m: 34, szin: 'amber' },
  { k: 'eb', r: true, t: 'nyil', a: [5.2, 2.6], b: [6.5, 2.9], szin: 'szurke' }, { k: 'eb', r: true, t: 'sokszog', p: T2, fill: 'piros', op: 0.6, szin: 'red' },
  { k: 'eb', r: true, t: 'tx', p: [(T2[0][0] + T2[1][0] + T2[2][0]) / 3, (T2[0][1] + T2[1][1] + T2[2][1]) / 3], s: 'F′', m: 34, szin: 'red' },
], 'az F alakzat középpontosan nagyított képe, majd annak elforgatott és eltolt képe', 620);

// ---- 4. dia: a párhuzamos szelők tételének bizonyítása területekkel ----
const PA = [4.6, 9], PB = [0, 0], PC = [12, 0], PD = H.lin(PA, PB, 0.6), PE = H.lin(PA, PC, 0.6);
const SZELO = GR('s', { bb: [-1.4, 13.4, -1.4, 10.4] }, [
  { t: 'sokszog', p: [PA, PB, PC], fill: 'szurke', op: 0.4, szin: 'blue' }, { t: 'sokszog', p: [PA, PD, PE], fill: 'sarga', op: 0.8, szin: 'amber' },
  { k: 'dbe', r: true, t: 'sokszog', p: [PD, PB, PE], fill: 'zold', op: 0.75, szin: 'green' }, { k: 'dce', r: true, t: 'sokszog', p: [PD, PC, PE], fill: 'lila', op: 0.65, szin: 'purple' },
  { t: 'szak', a: PD, b: PE, szin: 'red', w: 6 },
  { t: 'pont', p: PA, nev: 'A', d: 'f' }, { t: 'pont', p: PB, nev: 'B', d: 'l' }, { t: 'pont', p: PC, nev: 'C', d: 'l' }, { t: 'pont', p: PD, nev: 'D', d: 'b' }, { t: 'pont', p: PE, nev: 'E', d: 'j' },
], 'háromszög a BC-vel párhuzamos DE szakasszal, és a DBE, DCE háromszögek', 520);

// ---- 5. dia: szakasz felosztása 3 : 5 arányban ----
const UJ = [2.7 * Math.cos(38 * RAD), 2.7 * Math.sin(38 * RAD)], PI = (i) => [UJ[0] * i, UJ[1] * i];
const OSZT = GR('o', { bb: [-1.8, 26, -2.8, 15.2] }, [
  { t: 'szak', a: O, b: [24, 0], szin: 'blue', w: 7 }, { t: 'pont', p: O, nev: 'A', d: 'l' }, { t: 'pont', p: [24, 0], nev: 'B', d: 'l' },
  { k: 'fel', r: true, t: 'szak', a: O, b: PI(8), ki: [0, 1.6], szin: 'szurke', w: 4 },
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ k: 'fel', r: true, t: 'pont', p: PI(i), nev: [3, 8].includes(i) ? 'P' + '₀₁₂₃₄₅₆₇₈'[i] : '', d: 'fb', m: 32, pr: 6, szin: i <= 3 ? 'red' : 'green' })),
  { k: 'osz', r: true, t: 'szak', a: PI(8), b: [24, 0], szin: 'purple' },
  { k: 'par', r: true, t: 'szak', a: PI(3), b: [9, 0], szin: 'purple' }, { k: 'par', r: true, t: 'pont', p: [9, 0], nev: 'T', d: 'l', szin: 'red' },
  { k: 'h', r: true, t: 'tx', p: [4.5, 0], s: '9', d: [0, 28], szin: 'red' }, { k: 'h', r: true, t: 'tx', p: [16.5, 0], s: '15', d: [0, 28], szin: 'green' },
], 'az AB szakasz, a segédfélegyenesen 8 egyenlő rész, és a P₈B-vel párhuzamos P₃T', 600);

// ---- 6. dia: külső osztópont ----
const KULSO = GR('q', { bb: [-41, 29, -8, 9] }, [
  { t: 'szak', a: [-36, 0], b: [24, 0], ki: [4, 4], szin: 'szurke', w: 4 }, { t: 'szak', a: O, b: [24, 0], szin: 'blue', w: 8 },
  { t: 'pont', p: O, nev: 'A', d: 'f' }, { t: 'pont', p: [24, 0], nev: 'B', d: 'f' }, { t: 'pont', p: [9, 0], nev: 'T', d: 'f', szin: 'red' }, { t: 'tx', p: [15, 0], s: '24', d: [0, 32], szin: 'blue' },
  { k: 'k', r: true, t: 'pont', p: [-36, 0], nev: 'K', d: 'f', szin: 'purple' }, { k: 'k', r: true, t: 'szak', a: [-36, 0], b: O, szin: 'purple', w: 7 }, { k: 'k', r: true, t: 'tx', p: [-18, 0], s: 'KA = 36', d: [0, 32], szin: 'purple' },
], 'az AB egyenes a belső T és a külső K osztóponttal', 620);

// ---- 7–8. dia: a magasság- és a befogótétel ----
const MAG = AB('m', H.magassag({ p: 4, q: 9, W: 600, nev: { q: 'q', p: 'p', m: 'm', mt: 24, a: 'a', b: 'b' }, lat: ['m'] }), 'derékszögű háromszög az átfogóhoz tartozó magassággal', 600);
const HAROM = A.abra('h', H.harom({ p: 4, q: 9, W: 1240, lat: ['t1', 't2', 't3'] }), 'a három hasonló derékszögű háromszög egymás mellett, azonos állásban');

// ---- 9. dia: Pitagorasz-tétel a befogótételből ----
const C9 = [9, 6];
const PITA = GR('p', { bb: [-1.6, 14.6, -13.8, 7.4] }, [
  { k: 'n', r: true, t: 'sokszog', p: [O, [13, 0], [13, -13], [0, -13]], fill: 'szurke', op: 0.4, szin: 'ink' },
  { k: 'q', r: true, t: 'sokszog', p: [O, [9, 0], [9, -13], [0, -13]], fill: 'zold', op: 0.75, szin: 'green' }, { k: 'q', r: true, t: 'tx', p: [4.5, -6.5], s: 'c · q = b²', m: 38, szin: 'green' },
  { k: 'pp', r: true, t: 'sokszog', p: [[9, 0], [13, 0], [13, -13], [9, -13]], fill: 'sarga', op: 0.8, szin: 'amber' }, { k: 'pp', r: true, t: 'tx', p: [11, -6.5], s: 'c · p', m: 32, szin: 'amber' }, { k: 'pp', r: true, t: 'tx', p: [11, -8.2], s: '= a²', m: 32, szin: 'amber' },
  { t: 'sokszog', p: [O, [13, 0], C9], fill: 'kek', op: 0.4, szin: 'blue' }, { t: 'derek', c: C9, a: O, b: [13, 0], szin: 'red' }, { t: 'szak', a: C9, b: [9, 0], szin: 'purple' },
  H.cim(O, C9, 'b', 24, { szin: 'green' }), H.cim(C9, [13, 0], 'a', 24, { szin: 'amber' }), { t: 'tx', p: [4.5, 0], s: 'q', d: [0, -20], szin: 'green', m: 32 }, { t: 'tx', p: [11, 0], s: 'p', d: [-4, -18], szin: 'amber', m: 32 },
], 'az átfogóra rajzolt négyzet, amelyet a magasság egyenese két téglalapra bont', 430);

// ---- 10. dia: mértani közép szerkesztése (5 és 2) ----
const KOZEP = GR('g', { bb: [-0.9, 7.9, -1, 4.4] }, [
  { t: 'szak', a: O, b: [7, 0], szin: 'ink', w: 6 }, { t: 'pont', p: O, nev: 'A', d: 'b', dd: 26 }, { t: 'pont', p: [7, 0], nev: 'B', d: 'j', dd: 26 }, { t: 'pont', p: [5, 0], nev: 'D', d: 'l' },
  { t: 'tx', p: [1.6, 0], s: '5', d: [0, 28], szin: 'green' }, { t: 'tx', p: [6, 0], s: '2', d: [0, 28], szin: 'amber' },
  { k: 'kor', r: true, t: 'iv', c: [3.5, 0], r: 3.5, t1: 0, t2: 180, szin: 'blue', w: 5 }, { k: 'kor', r: true, t: 'pont', p: [3.5, 0], nev: 'O', d: 'l' },
  { k: 'm', r: true, t: 'szak', a: [5, 0], b: [5, Math.sqrt(10)], szin: 'red', w: 7 }, { k: 'm', r: true, t: 'derek', c: [5, 0], a: [7, 0], b: [5, 3] }, { k: 'm', r: true, t: 'pont', p: [5, Math.sqrt(10)], nev: 'C', d: 'fj' }, { k: 'm', r: true, t: 'tx', p: [5, 1.4], s: '√10', d: [36, 0], szin: 'red' },
  { k: 'h', r: true, t: 'szak', a: O, b: [5, Math.sqrt(10)], szin: 'szurke', w: 3 }, { k: 'h', r: true, t: 'szak', a: [7, 0], b: [5, Math.sqrt(10)], szin: 'szurke', w: 3 },
  { k: 'r', r: true, t: 'szak', a: [3.5, 0], b: [3.5, 3.5], szin: 'purple', w: 6, szagg: true }, { k: 'r', r: true, t: 'tx', p: [3.5, 1.8], s: 'r = 3,5', d: [-54, 0], szin: 'purple' },
], 'félkör az 5 + 2 egység hosszú átmérő fölött, a D-ben állított merőleges hossza √10', 600);

// ---- 11. dia: trapéz 18, 12, m = 10 ----
const TRAP = AB('x', H.trapez({ a: 18, c: 12, m: 10, x: 3, W: 440, E: true, nev: { ab: '18', cd: '', m1: '6', m2: '4' }, lat: ['atl', 'ab', 'cd'], m0: 24,
  extra: [{ k: 'tt', t: 'tx', p: [6, 1.6], s: '54', szin: 'amber' }, { k: 'tt', t: 'tx', p: [6.6, 8.8], s: '24', szin: 'green' }, { k: 'to', t: 'tx', p: [14, 5.9], s: '36', szin: 'purple' }, { k: 'to', t: 'tx', p: [4, 5.9], s: '36', szin: 'purple' },
    { k: 'E', t: 'szak', a: [9, 10], b: [9, 30], szin: 'red', szagg: true }, { k: 'E', t: 'tx', p: [9, 17], s: '20', d: [24, 0], szin: 'red' }] }), 'trapéz az átlókkal, a szárak meghosszabbítása az E pontban', 440);

// ---- 12. dia: háromszögbe írt négyzet ----
const NEGYZET = GR('n', { bb: [-1.2, 13.4, -1.9, 9.1], P: { A: O, B: [12, 0], C: [4.5, 8] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.3, szin: 'blue' }, { t: 'sokszog', p: [[2.7, 0], [7.5, 0], [7.5, 4.8], [2.7, 4.8]], fill: 'sarga', op: 0.8, szin: 'amber' },
  { k: 'kis', r: true, t: 'sokszog', p: [[2.7, 4.8], [7.5, 4.8], 'C'], fill: 'zold', op: 0.7, szin: 'green' },
  { t: 'szak', a: 'C', b: [4.5, 0], szin: 'purple', szagg: true, w: 4 },
  { t: 'pont', p: 'A', nev: 'A', d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'C', nev: 'C', d: 'f' }, { t: 'pont', p: [2.7, 4.8], nev: 'S', d: 'b', m: 32, pr: 6 }, { t: 'pont', p: [7.5, 4.8], nev: 'R', d: 'fj', m: 32, pr: 6 },
  { t: 'pont', p: [2.7, 0], nev: 'P', d: 'l', m: 32, pr: 6 }, { t: 'pont', p: [7.5, 0], nev: 'Q', d: 'l', m: 32, pr: 6 },
  { t: 'tx', p: [10, 0], s: 'c = 12', d: [0, 30], m: 32 }, { t: 'tx', p: [7.5, 2.4], s: 'x', d: [20, 0], szin: 'amber' }, { t: 'tx', p: [4.5, 2.2], s: 'm = 8', d: [48, 0], szin: 'purple', m: 32 },
  { k: 'kis', r: true, t: 'tx', p: [4.5, 5.9], s: '8 − x', d: [36, 0], szin: 'green', m: 26 },
], 'hegyesszögű háromszögbe írt négyzet, egyik oldala az AB alapon', 580);

// ---- 13. dia: a fejtörő – a háromszög alakú torta ----
const Y = 10 * (1 - Math.SQRT1_2), sz = (y) => 3.6 * (10 - y) / 10;
const TORTA = GR('d', { bb: [-6.4, 6.4, -1.2, 11.2] }, [
  { t: 'sokszog', p: [[-3.6, 0], [3.6, 0], [0, 10]], fill: 'sarga', op: 0.7, szin: 'amber' },
  { k: 'fele', r: true, t: 'szak', a: [-3.4, 5], b: [3.4, 5], szin: 'red', szagg: true }, { k: 'fele', r: true, t: 'tx', p: [3.4, 5], s: 'csak ¼', d: [58, 0], szin: 'red', m: 32 },
  { k: 'jo', r: true, t: 'sokszog', p: [[-sz(Y), Y], [sz(Y), Y], [0, 10]], fill: 'zold', op: 0.7, szin: 'green' }, { k: 'jo', r: true, t: 'szak', a: [-4.4, Y], b: [4.4, Y], szin: 'green', w: 7 },
  { k: 'jo', r: true, t: 'tx', p: [0, 5.2], s: 'T/2', szin: 'green' }, { k: 'jo', r: true, t: 'tx', p: [0, 1.4], s: 'T/2', szin: 'amber' },
  { k: 'jo', r: true, t: 'nyil', a: [-5, 10], b: [-5, Y], szin: 'purple', w: 4 }, { k: 'jo', r: true, t: 'tx', p: [-5, 6.6], s: 'd', d: [-24, 0], szin: 'purple' },
], 'háromszög alakú torta, a felénél és a 70,7 százalékánál húzott vágással', 520);

// ---- 14. dia: kúp elmetszése ----
const ell = (y, r, f1, f2) => Array.from({ length: 37 }, (_, i) => { const f = (f1 + (f2 - f1) * i / 36) * RAD; return [r * Math.cos(f), y + r * 0.24 * Math.sin(f)]; });
const KUP = GR('u', { bb: [-7.6, 9.4, -2.2, 13] }, [
  { t: 'sokszog', p: [...ell(0, 5, 180, 360), [0, 12]], fill: 'kek', op: 0.5, szin: 'blue' },
  { t: 'sokszog', p: [...ell(4, 10 / 3, 180, 360), [0, 12]], fill: 'zold', op: 0.8, szin: 'green' }, { t: 'sokszog', p: ell(4, 10 / 3, 0, 360), fill: 'sarga', op: 0.7, szin: 'green' },
  { t: 'nyil', a: [6.4, 12], b: [6.4, 0], szin: 'ink', w: 4 }, { t: 'tx', p: [6.4, 5], s: '12', d: [28, 0] }, { t: 'nyil', a: [-5.6, 12], b: [-5.6, 4], szin: 'green', w: 4 }, { t: 'tx', p: [-5.6, 8], s: '8', d: [-24, 0], szin: 'green' },
], 'kúp, a csúcstól 8 centire az alaplappal párhuzamos síkkal elvágva', 480);

module.exports = {
  id: 'erettsegi_11_6_emelt_hasonlosag',
  course: 'Érettségi · Emelt szint · 11. Síkgeometria',
  lesson: 'Hasonlóság – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a hasonlóság emelt szinten: itt már bizonyítunk is.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Van egy háromszög alakú tortád. Az alapjával párhuzamosan egyetlen vágással két egyforma területű részre szeretnéd vágni. Hol vágj? A magasság felénél?',
      show: [{ t: 'emoji', e: '🍰', at: 0.1 }, { t: 'iras', text: 'Hol a fele?', at: 0.55 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Eláruljam? A felénél biztosan nem! A pontos választ a videó második felében kapod meg.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.55 }] },
    { say: 'Ma ezekről lesz szó: a hasonlósági transzformáció, a párhuzamos szelők tétele, szakasz felosztása, a magasságtétel és a befogótétel bizonyítása, végül terület és térfogat aránya.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Hasonlósági transzformáció', szo: 'transzformáció' },
        { html: 'Szelők, szakasz felosztása', szo: 'felosztása' },
        { html: 'Magasságtétel, befogótétel – bizonyítás', szo: 'bizonyítása' },
        { html: 'Terület- és térfogatarány', szo: 'térfogat' }] } },
    { say: 'Papírt, ceruzát, vonalzót elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 11.6', title: 'Hasonlóság – emelt szint', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Hasonlóság az elmúlt évek 13 emelt szintű feladatsora közül 5-ben szerepelt. Általában egy nagyobb feladat egyik része, 4–11 pontért.',
        show: kiemelt('purple', 'Az írásbelin', '5 feladatsorban a 13-ból (2020–2026), részfeladatonként 4–11 pont.') },
      { say: 'Kétféle kérdés jön: számolj ki egy szakaszt vagy területet, vagy igazold, hogy két háromszög hasonló.',
        show: sor('blue', '1', 'számolás aránypárral   vagy   „<b>igazolja, hogy hasonló</b>”') },
      { say: 'A szóbelin a magasságtételt, a befogótételt és a Pitagorasz-tételt is érdemes bizonyítani tudni. Egyetlen ábrából mindhárom kijön!',
        show: sor('green', '2', 'szóbeli: magasságtétel, befogótétel, Pitagorasz-tétel – <b>egy ábrából</b>') },
      { say: 'A középszintű alapokat, a négy alapesetet és az A-alakot, X-alakot ismertnek veszem. Ha kell, nézd meg előbb azt a videót!',
        show: jegyzet('Előzmény: a 11.6 középszintű videója (alapesetek, A- és X-alak, λ és λ²)') },
    ] },
    // 3
    { kicker: 'Fogalom', title: 'Mi a hasonlósági transzformáció?', steps: [
      { say: 'Vegyünk egy F alakzatot, és nagyítsuk egy O pontból! Ez a középpontos hasonlóság: minden távolság lambdaszoros lesz, és az irányok megmaradnak.',
        show: [TRANSZ, cs('t', { mutat: ['kp'] }), sor('blue', '1', 'középpontos hasonlóság: F ⟶ F₁')] },
      { say: 'Most forgasd el és told el a képet! Ezek egybevágósági transzformációk, a méret már nem változik. Az eredmény F vessző.',
        show: [cs('t', { mutat: ['eb'] }), sor('red', '2', 'egybevágóság (eltolás, forgatás, tükrözés): F₁ ⟶ F′')] },
      { say: 'Az F és az F vessző hasonló. A definíció: a hasonlósági transzformáció minden távolságot ugyanazzal a pozitív lambda számmal szoroz.',
        show: kiemelt('purple', 'Hasonlósági transzformáció', 'Bármely két pontra: A′B′ = λ · AB   (λ &gt; 0)') },
      { say: 'És az alaptétel: minden hasonlóság előáll egy középpontos hasonlóság és egy egybevágóság egymásutánjaként. Pont úgy, ahogy az ábrán.',
        show: eredmeny('hasonlóság = középpontos hasonlóság + egybevágóság') },
      { say: 'Mit őriz meg? A szögeket, a párhuzamosságot, a merőlegességet és a szakaszok arányát. Ezért például a felezőpont képe is felezőpont.',
        show: telj(sor('green', '✓', 'megmarad: szög, párhuzamosság, merőlegesség, <b>arány</b> (felezőpont ⟶ felezőpont)')) },
    ] },
    // 4
    { kicker: 'Bizonyítás', title: 'A párhuzamos szelők tétele: bizonyítás területekkel', steps: [
      { say: 'Az ABC háromszögben DE párhuzamos BC-vel. Azt állítjuk, hogy AD úgy aránylik a DB-hez, mint AE az EC-hez. Miért igaz? Területekkel mutatom meg.',
        show: [SZELO, sor('blue', '❓', `DE ∥ BC   ⟹   ${tort('AD', 'DB')} = ${tort('AE', 'EC')}`)] },
      { say: 'Húzd be a BE szakaszt! Az ADE és a DBE háromszög magassága az E-ből közös, ezért a területük aránya az alapok aránya: AD a DB-hez.',
        show: [cs('s', { mutat: ['dbe'] }), sor('green', '1', `közös magasság E-ből:   ${tort('T(ADE)', 'T(DBE)')} = ${tort('AD', 'DB')}`)] },
      { say: 'Most húzd be a DC szakaszt! Ugyanígy az ADE és a DCE területének aránya AE az EC-hez.',
        show: [cs('s', { mutat: ['dce'] }), sor('purple', '2', `közös magasság D-ből:   ${tort('T(ADE)', 'T(DCE)')} = ${tort('AE', 'EC')}`)] },
      { say: 'A kulcs: a DBE és a DCE háromszög területe egyenlő! Közös az alapjuk, a DE, és mivel BC párhuzamos vele, a B és a C ugyanolyan messze van tőle. A két bal oldal tehát egyenlő, így a két jobb oldal is.',
        show: [sor('red', '3', 'DE közös alap, BC ∥ DE   ⟶   T(DBE) = T(DCE)'), eredmeny(`${tort('AD', 'DB')} = ${tort('AE', 'EC')}   ∎`)] },
      { say: 'A megfordítás is igaz: ha a két száron az arány egyenlő, akkor DE párhuzamos BC-vel. De vigyázz: abból, hogy AD per AB egyenlő DE per BC, ez még nem következik!',
        show: telj(jegyzet('Megfordítás: AD : DB = AE : EC ⟹ DE ∥ BC.   (AD : AB = DE : BC <b>nem elég</b>!)')) },
    ] },
    // 5
    { kicker: 'Szerkesztés', title: 'Szakasz felosztása adott arányban', steps: [
      { say: 'Osszuk fel az AB szakaszt 3 az 5-höz arányban, mérés nélkül, körzővel és vonalzóval! Húzz A-ból egy tetszőleges segédfélegyenest!',
        show: [OSZT, sor('blue', '❓', 'AT : TB = 3 : 5')] },
      { say: 'Mérj fel rá A-ból 3 plusz 5, vagyis 8 egyenlő szakaszt! A hosszuk bármekkora lehet, csak egyformák legyenek.',
        show: [cs('o', { mutat: ['fel'] }), sor('green', '1', '3 + 5 = 8 egyenlő rész:   P₁, P₂, …, P₈')] },
      { say: 'Az utolsó pontot, P 8-at kösd össze a B-vel!', show: [cs('o', { mutat: ['osz'] }), sor('purple', '2', 'P₈ összekötése B-vel')] },
      { say: 'Végül a P 3-on át húzz párhuzamost ezzel a szakasszal! Ahol az AB-t metszi, ott van a T pont.', show: [cs('o', { mutat: ['par'] }), sor('purple', '3', 'P₃-on át párhuzamos P₈B-vel   ⟶   T')] },
      { say: 'Miért jó? A párhuzamos szelők tétele miatt: AT úgy aránylik a TB-hez, mint 3 egység az 5 egységhez. Ha AB 24 centi, akkor AT a háromnyolcada, 9 centi, TB pedig 15.',
        show: [cs('o', { mutat: ['h'] }), eredmeny(`${tort('AT', 'TB')} = ${tort('AP₃', 'P₃P₈')} = ${tort(3, 5)}`), telj(sor('green', '✓', `AB = 24 cm:   AT = ${tort(3, 8)} · 24 = <b>9 cm</b>,   TB = <b>15 cm</b>`))] },
    ] },
    // 6
    { kicker: 'Osztópontok', title: 'Belső és külső osztópont', steps: [
      { say: 'Az AB szakasz 24 centi. A T belső pont 3 az 5-höz osztja. De van az AB egyenesen még egy pont, amely A-tól és B-től mért távolságának aránya szintén 3 az 5-höz!',
        show: [KULSO, sor('blue', '❓', 'K az egyenesen, a szakaszon <b>kívül</b>:   KA : KB = 3 : 5')] },
      { say: 'Ez a külső osztópont, K. Az A-hoz van közelebb, ezért az A-n túl fekszik. A KB szakasz 24-gyel hosszabb, mint a KA.',
        show: [cs('q', { mutat: ['k'] }), sor('purple', '1', 'KB = KA + 24')] },
      { say: 'Az aránypár: KA per KA plusz 24 egyenlő háromötöd. Szorzok mindkét nevezővel: 5-ször KA egyenlő 3-szor KA plusz 24.',
        show: [lev(tort('KA', 'KA + 24'), tort(3, 5), '· 5(KA + 24)'), lev('5 · KA', '3 · (KA + 24)', 'zárójelbontás')] },
      { say: 'Felbontom a zárójelet: 5-ször KA egyenlő 3-szor KA plusz 72. Kivonok 3-szor KA-t: 2-ször KA egyenlő 72. Osztok 2-vel: KA egyenlő 36 centi.',
        show: [lev('5 · KA', '3 · KA + 72', '− 3 · KA'), lev('2 · KA', '72', ': 2'), lev('KA', '<b>36</b>')] },
      { say: 'Ellenőrzés: KB 60 centi, és 36 a 60-hoz tényleg 3 az 5-höz. A szögfelezőtételnél, a 11.2-es emelt videóban, a belső osztópontot használtuk.',
        show: [sor('green', '✓', 'Ellenőrzés: 36 : 60 = 3 : 5 ✓'), telj(jegyzet('„Az AB <b>szakasz</b> pontja”: 1 megoldás.   „Az AB <b>egyenes</b> pontja”: 2 megoldás (ha az arány nem 1 : 1)!'))] },
    ] },
    // 7
    { kicker: 'Bizonyítás', title: 'A magasságtétel bizonyítása', steps: [
      { say: 'Jöjjön a szóbeli egyik kedvence! Az ABC háromszög a C-nél derékszögű, a magasság talppontja D. Először jelöld be a szögeket: A-nál alfa, B-nél béta.',
        show: [MAG, cs('m', { mutat: ['q', 'p', 'a', 'b', 'sz'] }), sor('blue', '1', 'α + β = 90°')] },
      { say: 'Az ACD háromszögben a D-nél derékszög van, A-nál alfa, tehát a C-nél béta marad. A másik oldalon ugyanígy alfa. Minden szög egyezik.',
        show: [cs('m', { mutat: ['sz2'] }), sor('purple', '2', '∠ACD = 90° − α = β,      ∠DCB = 90° − β = α')] },
      { say: 'Az ACD és a CBD háromszögnek tehát ugyanazok a szögei: hasonlók. Írjuk fel az alfával szemközti és az alfa melletti befogó arányát mindkettőben!',
        show: [cs('m', { mutat: ['kis', 'mn'] }), sor('green', '3', 'ACD ~ CBD   (két-két szögük egyenlő)')] },
      { say: 'A bal oldali háromszögben ez m per q, a jobb oldaliban p per m. A kettő egyenlő.',
        show: [sor('green', '4', 'az α-val szemközti és az α melletti befogó aránya:'), lev(tort('m', 'q'), tort('p', 'm'), '· m · q')] },
      { say: 'Szorzok m-mel és q-val: a bal oldalon m négyzet, a jobb oldalon p-szer q marad. Kész!', show: [lev(N('m'), 'p · q'), eredmeny(`${N('m')} = p · q   ∎`)] },
    ] },
    // 8
    { kicker: 'Bizonyítás', title: 'A befogótétel: tedd egymás mellé a háromszögeket!', steps: [
      { say: 'A befogótételhez a nagy háromszög is kell. Segít, ha a három háromszöget kirajzolod egymás mellé, ugyanabban az állásban, és ráírod az oldalakat.',
        show: [HAROM, cs('h', { mutat: ['n1', 'n2', 'n3'] })] },
      { say: 'ABC hasonló CBD-hez. Az alfával szemközti befogó és az átfogó aránya: a per c, illetve p per a. Szorzok a-val és c-vel: a négyzet egyenlő c-szer p.',
        show: [sor('amber', '1', 'ABC ~ CBD:   α-val szemközti befogó és átfogó aránya'), lev(tort('a', 'c'), tort('p', 'a'), '· a · c'), lev(`<b>${N('a')}</b>`, '<b>c · p</b>')] },
    ] },
    // 9
    { kicker: 'Bizonyítás', title: 'A befogótétel a másik befogóra', steps: [
      { say: 'ABC hasonló ACD-hez. Az alfa melletti befogó és az átfogó aránya: b per c, illetve q per b. Szorzok b-vel és c-vel: b négyzet egyenlő c-szer q.',
        show: [{ ...HAROM, id: 'h3' }, cs('h3', { mutat: ['n1', 'n2', 'n3'] }), sor('green', '•', 'ABC ~ ACD:   α melletti befogó és átfogó aránya'), lev(tort('b', 'c'), tort('q', 'b'), '· b · c'), lev(`<b>${N('b')}</b>`, '<b>c · q</b>')] },
      { say: 'Szóbelin mondd is ki, melyik két szög egyenlő és miért! E nélkül a hasonlóság csak állítás, nem bizonyítás.', show: jegyzet('A bizonyítás lelke az indoklás: melyik két szög egyenlő, és <b>miért</b>?') },
    ] },
    // 10
    { kicker: 'Következmény', title: 'A vetületek aránya', steps: [
      { say: 'Oszd el egymással a két befogótételt! a négyzet per b négyzet egyenlő c-szer p per c-szer q. A c-vel egyszerűsítek: p per q marad.',
        show: [{ ...HAROM, id: 'h2' }, cs('h2', { mutat: ['n1', 'n2', 'n3'] }), lev(tort(N('a'), N('b')), tort('c · p', 'c · q'), 'egyszerűsítés c-vel'), lev(tort(N('a'), N('b')), tort('p', 'q'))] },
      { say: 'Hasznos következmény: a vetületek aránya a befogók arányának négyzete. Például ha a befogók aránya 2 a 3-hoz, a vetületeké 4 a 9-hez.', show: sor('purple', '✓', 'pl. a : b = 2 : 3   ⟶   p : q = 4 : 9') },
    ] },
    // 11
    { kicker: 'Bizonyítás', title: 'Pitagorasz-tétel a befogótételből', steps: [
      { say: 'A Pitagorasz-tételt a 11.2-es emelt videóban átdarabolással bizonyítottuk. Most két sorban kijön a befogótételből!',
        show: [PITA, sor('blue', '1', `${N('a')} = c · p      és      ${N('b')} = c · q`)] },
      { say: 'Add össze a két egyenletet! a négyzet plusz b négyzet egyenlő c-szer p plusz c-szer q. Emeld ki a c-t: c-szer p plusz q.',
        show: [lev(`${N('a')} + ${N('b')}`, 'c · p + c · q', 'kiemelés'), lev(`${N('a')} + ${N('b')}`, 'c · (p + q)', 'p + q = c')] },
      { say: 'De p plusz q éppen az átfogó, a c. Így c-szer c áll a jobb oldalon.', show: lev(`${N('a')} + ${N('b')}`, 'c · c') },
      { say: 'Tehát a négyzet plusz b négyzet egyenlő c négyzet.', show: eredmeny(`${N('a')} + ${N('b')} = ${N('c')}   ∎`) },
      { say: 'És nézd meg az ábrán! Rajzolj négyzetet az átfogóra, és hosszabbítsd meg a magasságot! A négyzet két téglalapra esik szét: az egyik területe c-szer q, vagyis b négyzet, a másiké c-szer p, vagyis a négyzet.',
        show: [cs('p', { mutat: ['n', 'q', 'pp'] }), sor('purple', '2', 'c oldalú négyzet = (c · q) + (c · p) téglalap')] },
      { say: 'Szóbelin ez a három tétel együtt egy kerek felelet: szögek, három hasonló háromszög, két tétel, majd az összeadás.', show: jegyzet('Szóbeli lánc: szögek ⟶ hasonlóság ⟶ m² = pq ⟶ a² = cp, b² = cq ⟶ Pitagorasz') },
    ] },
    // 12
    { kicker: 'Alkalmazás', title: 'Mértani közép szerkesztése', steps: [
      { say: 'Hogyan szerkesztenél pontosan gyök 10 hosszú szakaszt? A 10 az 5-ször 2. Mérj fel egymás mellé egy 5 és egy 2 egységes szakaszt!',
        show: [KOZEP, sor('blue', '❓', '√10 = √(5 · 2):   AD = 5,   DB = 2')] },
      { say: 'Rajzolj félkört az AB fölé! A Thalész-tétel miatt a félkör minden pontjából derékszögben látszik az AB.',
        show: [cs('g', { mutat: ['kor'] }), sor('purple', '1', 'Thalész-félkör az AB = 7 átmérő fölött')] },
      { say: 'A D-ben állíts merőlegest! Ahol a félkört metszi, ott a C pont. Az ABC háromszög derékszögű, tehát a CD magasságra igaz a magasságtétel: CD négyzet egyenlő 5-ször 2, az 10.',
        show: [cs('g', { mutat: ['m', 'h'] }), lev(N('CD'), '5 · 2'), lev(N('CD'), '10', '√   (CD &gt; 0)')] },
      { say: 'Gyököt vonok: CD egyenlő gyök 10. Ezt kerestük! Körülbelül 3,16.', show: [lev('CD', '√10'), sor('green', '✓', 'CD = √10 ≈ <b>3,16</b>')] },
      { say: 'És egy szép ráadás: a CD sosem hosszabb a sugárnál. A sugár a két szakasz számtani közepe, a CD a mértani közepe. Tehát a mértani közép legfeljebb akkora, mint a számtani.',
        show: [cs('g', { mutat: ['r'] }), eredmeny(`√(p · q) ≤ ${tort('p + q', 2)}`)] },
      { say: 'Egyenlőség csak akkor van, ha D a kör középpontja, vagyis ha p egyenlő q-val.', show: telj(sor('amber', '=', 'egyenlőség pontosan akkor, ha p = q   (itt: 3,16 &lt; 3,5)')) },
    ] },
    // 13
    { kicker: 'Alkalmazás', title: 'A trapéz négy háromszöge', steps: [
      { say: 'Egy trapéz alapjai 18 és 12, a magassága 10 centi. Az átlók négy háromszögre bontják. Mekkora a területük?',
        show: [TRAP, sor('blue', '❓', 'AB = 18,   CD = 12,   m = 10 cm')] },
      { say: 'Az alapokon lévő két háromszög hasonló, az arány 3 a 2-höz. A magasságuk 6 és 4, a területük 54 és 24 négyzetcenti. Az arányuk 9 a 4-hez, ahogy vártuk.',
        show: [cs('x', { mutat: ['t1', 't2', 'mag', 'tt'] }), sor('green', '1', `λ = ${tort(3, 2)}:   ${tort('18 · 6', 2)} = <b>54</b>,   ${tort('12 · 4', 2)} = <b>24 ${CM2}</b>`)] },
      { say: 'A két oldalsó háromszög területe egyenlő! Az ABC és az ABD háromszög ugyanis egyforma területű, 18-szor 10 per 2, vagyis 90, és mindkettőből ugyanazt az ABM-et vesszük el.',
        show: [cs('x', { mutat: ['t3'] }), sor('purple', '2', `T(ABC) = T(ABD) = ${tort('18 · 10', 2)} = 90`)] },
      { say: 'A BCM területe tehát 90 mínusz 54, az 36 négyzetcenti, és az ADM is ugyanennyi.', show: [cs('x', { mutat: ['to'] }), lev('T(BCM)', 'T(ABC) − T(ABM)'), lev('T(BCM)', '90 − 54'), lev('T(BCM)', '36')] },
      { say: 'És a 36 éppen az 54 és a 24 mértani közepe! Ez minden trapézra igaz.', show: eredmeny('T<sub>oldalsó</sub> = √(T₁ · T₂) = √(54 · 24) = 36') },
    ] },
    // 14
    { kicker: 'Alkalmazás', title: 'A trapéz szárainak metszéspontja', steps: [
      { say: 'Ha a szárakat meghosszabbítod az E pontig, egy A-alakot kapsz. Az E távolsága a CD-től legyen h. A kis háromszög magassága h, a nagyé h plusz 10.',
        show: [{ ...TRAP, id: 'x2' }, cs('x2', { mutat: ['E'] }), sor('red', '1', 'ECD ~ EBA:   magasságok h és h + 10')] },
      { say: 'A magasságok aránya az alapok aránya: h per h plusz 10 egyenlő 12 per 18, egyszerűsítve kétharmad.', show: [lev(tort('h', 'h + 10'), tort(12, 18), 'egyszerűsítés 6-tal'), lev(tort('h', 'h + 10'), tort(2, 3), '· 3(h + 10)')] },
      { say: 'Szorzok a nevezőkkel: 3h egyenlő 2-szer h plusz 10. Felbontom a zárójelet: 3h egyenlő 2h plusz 20. Kivonok 2h-t: h egyenlő 20.',
        show: [lev('3h', '2(h + 10)', 'zárójelbontás'), lev('3h', '2h + 20', '− 2h'), lev('h', '20')] },
      { say: 'Az E pont tehát 20 centire van a rövidebb alaptól.', show: valasz('h = <b>20 cm</b>') },
    ] },
    // 15
    { kicker: 'Alkalmazás', title: 'Háromszögbe írt négyzet', steps: [
      { say: 'Egy hegyesszögű háromszög alapja 12, a magassága 8 centi. Írj bele négyzetet úgy, hogy az egyik oldala az alapon legyen! Mekkora a négyzet oldala?',
        show: [NEGYZET, sor('blue', '❓', 'c = 12 cm,   m = 8 cm,   x = ?')] },
      { say: 'Az S, R oldal párhuzamos az alappal. A felső kis háromszög tehát hasonló az egészhez. Az alapja x, a magassága 8 mínusz x.',
        show: [cs('n', { mutat: ['kis'] }), sor('green', '1', 'SR ∥ AB   ⟶   SRC ~ ABC;   a kicsi magassága 8 − x')] },
      { say: 'Az alapok aránya egyenlő a magasságok arányával: x per 12 egyenlő 8 mínusz x per 8. Szorzok 12-vel és 8-cal: 8x egyenlő 12-ször 8 mínusz x.',
        show: [lev(tort('x', 12), tort('8 − x', 8), '· 12 · 8'), lev('8x', '12(8 − x)', 'zárójelbontás')] },
      { say: 'Felbontom a zárójelet: 8x egyenlő 96 mínusz 12x. Hozzáadok 12x-et: 20x egyenlő 96. Osztok 20-szal: x egyenlő 4,8 centi.',
        show: [lev('8x', '96 − 12x', '+ 12x'), lev('20x', '96', ': 20'), lev('x', '4,8'), valasz('x = <b>4,8 cm</b>')] },
      { say: 'Betűkkel ugyanígy: x egyenlő c-szer m per c plusz m. Téglalapnál is ez a módszer: a felső háromszög hasonlósága adja az összefüggést a két oldal között.',
        show: telj(eredmeny(`x = ${tort('c · m', 'c + m')}      (${tort('12 · 8', 20)} = 4,8 ✓)`)) },
    ] },
    // 16
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: félbevágni a tortát', steps: [
      { say: 'És itt a videó eleji kérdés! Hol vágd el a háromszög alakú tortát az alapjával párhuzamosan, hogy két egyforma rész legyen? Ha a magasság felénél vágsz, a felső rész csak negyed akkora: egyketted a négyzeten.',
        show: [TORTA, cs('d', { mutat: ['fele'] }), sor('red', '✗', `a felénél:   (${tort(1, 2)})<sup>2</sup> = ${tort(1, 4)} – a csúcs csak a negyede`)] },
      { say: 'Legyen a vágás a csúcstól d távolságra, az egész magasság m! A levágott háromszög hasonló az egészhez, az arány d per m. A területarány ennek a négyzete, és ez legyen egyketted.',
        show: [cs('d', { rejt: ['fele'], mutat: ['jo'] }), sor('purple', '1', `λ = ${tort('d', 'm')},   területarány: ${N('λ')}`), lev(N(`(${tort('d', 'm')})`), tort(1, 2), '√')] },
      { say: 'Gyököt vonok: d per m egyenlő 1 per gyök 2. Szorzok m-mel: d egyenlő m per gyök 2.', show: [lev(tort('d', 'm'), tort(1, '√2'), '· m'), lev('d', tort('m', '√2'))] },
      { say: 'Az 1 per gyök 2 körülbelül 0,707. A csúcstól a magasság 70,7 százalékánál kell vágni!', show: valasz('d ≈ <b>0,707 · m</b>') },
      { say: 'Ha a torta magassága 20 centi, a csúcstól 14,1 centire vágj!', show: sor('green', '✓', 'm = 20 cm:   d = 20 : √2 ≈ 14,1 cm') },
    ] },
    // 17
    { kicker: 'Terület és térfogat', title: 'A harmadik hatvány: hasonló testek', steps: [
      { say: 'A hosszak lambdaszorosak, a területek lambda négyzetszeresek, a térfogatok pedig lambda köbszörösek. Egy 12 centi magas, 540 köbcentis kúpot a csúcstól 8 centire elvágunk az alappal párhuzamosan.',
        show: [KUP, eredmeny(`hossz: λ      terület, felszín: ${N('λ')}      térfogat: λ<sup>3</sup>`)] },
      { say: 'A levágott kis kúp hasonló az egészhez, az arány 8 a 12-höz, vagyis kétharmad.', show: sor('green', '1', `λ = ${tort(8, 12)} = ${tort(2, 3)}`) },
      { say: 'A térfogata a kétharmad köbe, vagyis 8 huszonheted: 540-nek a 8 huszonhetede 160 köbcenti.',
        show: [lev('V<sub>kis</sub>', `(${tort(2, 3)})<sup>3</sup> · 540`), lev('V<sub>kis</sub>', `${tort(8, 27)} · 540`), lev('V<sub>kis</sub>', '<b>160</b>')] },
      { say: 'A csonkakúp a maradék: 540 mínusz 160, az 380 köbcenti.', show: sor('blue', '✓', `V<sub>csonka</sub> = 540 − 160 = <b>380 ${CM3}</b>`) },
      { say: 'A csonkakúp nem hasonló a kúphoz, ezért rá nem írhatsz lambdát! Mindig a levágott részt számold ki, és vond ki az egészből.', show: telj(jegyzet('A csonka test <b>nem hasonló</b> az egészhez: kivonással számold!')) },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az a) részben egy trapéz alapjai 15 és 6 centi, a területe 98 négyzetcenti. Mekkora a négy háromszög, amelyre az átlók bontják? A b) részben bizonyítsd be, hogy a derékszögű háromszögben 1 per m négyzet egyenlő 1 per a négyzet plusz 1 per b négyzet! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 3, html: `a)  Egy trapéz alapjai 15 cm és 6 cm, területe 98 cm². Mekkora a négy háromszög területe, amelyekre az átlók bontják?\nb)  Bizonyítsd be: ha a derékszögű háromszög befogói a és b, az átfogóhoz tartozó magassága m, akkor ${tort(1, N('m'))} = ${tort(1, N('a'))} + ${tort(1, N('b'))}.` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a lambda 5 a 2-höz, a két alapon lévő háromszög területe 25 rész és 4 rész. Az oldalsóak a mértani közép: 25-ször 4 gyöke, 10-10 rész.',
        show: sor('blue', 'a', `λ = ${tort(15, 6)} = ${tort(5, 2)}:   területek 25, 4, 10, 10 rész   (√(25 · 4) = 10)`) },
      { say: 'Az összesen 49 rész, és ez 98 négyzetcenti. Osztok 49-cel: egy rész 2 négyzetcenti.', show: [lev('49 rész', '98', ': 49'), lev('1 rész', '2')] },
      { say: 'A területek tehát: 50, 8, 20 és 20 négyzetcenti.', show: valasz(`a) <b>50, 8, 20, 20 ${CM2}</b>`) },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz! – b) a bizonyítás', steps: [
      { say: 'A b) részben a jobb oldalból indulunk ki. A befogótétel szerint a négyzet c-szer p, b négyzet c-szer q. Írd be ezeket!',
        show: [sor('purple', 'b', `bizonyítandó: ${tort(1, N('a'))} + ${tort(1, N('b'))} = ${tort(1, N('m'))}`), lev(`${tort(1, N('a'))} + ${tort(1, N('b'))}`, `${tort(1, 'c · p')} + ${tort(1, 'c · q')}`, 'közös nevező')] },
      { say: 'Közös nevezőre hozok: a számláló q plusz p, a nevező c-szer p-szer q. De p plusz q az c.', show: [lev('', tort('q + p', 'c · p · q'), 'p + q = c'), lev('', tort('c', 'c · p · q'), 'egyszerűsítés c-vel')] },
      { say: 'Egyszerűsítek c-vel: 1 per p-szer q marad. A magasságtétel szerint p-szer q éppen m négyzet. Kész!', show: [lev('', tort(1, 'p · q'), `p · q = ${N('m')}`), lev('', tort(1, N('m')))] },
      { say: 'Például a 6, 8, 10-es háromszögnél m 4,8, és 1 per 36 plusz 1 per 64 tényleg 1 per 4,8 a négyzeten.', show: sor('green', '✓', `6, 8, 10:   ${tort(1, 36)} + ${tort(1, 64)} = ${tort(1, '4,8²')} ✓`) },
    ] },
    // 20
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amiért pontot vonnak le! Az első: a hasonlóságot kijelented, de nem indoklod. Mindig írd oda, melyik két szög egyenlő!', show: sor('red', '1', 'indoklás nélkül nincs pont: melyik két szög, és miért?') },
      { say: 'A második: rossz a csúcsok sorrendje. ACD hasonló CBD-hez: az A párja C, a C párja B. A sorrendből olvasd ki a megfelelő oldalakat!', show: sor('red', '2', 'ACD ~ CBD:   A ↔ C,   C ↔ B,   D ↔ D   ⟶   AC ↔ CB, CD ↔ BD, AD ↔ CD') },
      { say: 'A harmadik: az alapesetnél nem a közbezárt szöget nézed. Két oldal aránya mellé a közbezárt szög kell, vagy a nagyobbik oldallal szemközti.', show: sor('red', '3', 'két oldal aránya + a <b>közbezárt</b> szög (vagy a nagyobbikkal szemközti)') },
      { say: 'A negyedik: a területarányból nem vonsz gyököt. Ha a terület a harmada, a hossz nem a harmada, hanem 1 per gyök 3-szorosa.', show: sor('red', '4', `T′ = ${tort('T', 3)}   ⟶   λ = ${tort(1, '√3')} ≈ 0,577,   nem ${tort(1, 3)}`) },
      { say: 'Az ötödik: igazolásnál közelítő értékkel számolsz. Gyökökkel számolj végig, a kerekítés nem bizonyít!', show: sor('red', '5', '„Igazolja!” ⟶ pontos értékek, gyökök, nem tizedestörtek') },
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Minden hasonlóság egy középpontos hasonlóság és egy egybevágóság egymásutánja. A szögek és az arányok megmaradnak.', show: sor('blue', '1', 'hasonlóság = középpontos hasonlóság + egybevágóság;   A′B′ = λ · AB') },
      { say: 'A párhuzamos szelők tételét területekkel bizonyítottuk. Ezzel osztasz fel egy szakaszt is adott arányban: m plusz n egyenlő rész, majd párhuzamos.', show: sor('green', '2', 'm : n arányú osztás: m + n egyenlő rész, majd párhuzamos') },
      { say: 'Az átfogó magassága három hasonló háromszöget ad, ebből jön a magasságtétel, a befogótétel és a Pitagorasz-tétel.', show: sor('purple', '3', `ABC ~ ACD ~ CBD   ⟶   ${N('m')} = pq,   ${N('a')} = cp,   ${N('b')} = cq   ⟶   ${N('a')} + ${N('b')} = ${N('c')}`) },
      { say: 'Hossz lambda, terület lambda négyzet, térfogat lambda köb. Visszafelé gyököt vonunk.', show: sor('amber', '4', `λ,  ${N('λ')},  λ<sup>3</sup>;      visszafelé: √,  ∛`) },
      { say: 'A következő videóban öt hivatalos emelt szintű feladat vár. Ügyes voltál, szia!', show: eredmeny('Megvan az emelt szintű hasonlóság! 💪') },
    ] },
  ],
};
