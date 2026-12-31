// Érettségi · 11. Síkgeometria · 11.7 Síkidomok kerülete és területe · FELADATMEGOLDÁS (középszint)
// Öt hivatalos (OH) középszintű feladat: 2022. okt. 14. c) (3 p), 2023. máj. 14. c) (4 p), 2022. okt. 18. d) (6 p), 2020. máj. 18. b) (6 p),
// 2024. máj. 14. b) (5 p) – összesen 24 pont, a pontozás a javítási-értékelési útmutatókból; három saját gyakorló feladat (négyzetből kivágott kör,
// házfestés, sportpálya) és a házi kihívás. Csak visszautalás: 2020. okt. 14. a) – 11.2; 2025. máj. 13. b) – 6.3; 2022. máj. 15. c) – 7.1; 2023. máj. 18. d) – 6.2.
// Más témakörnek hagyva: 2025. máj. 14. b) – 12 (szögfüggvények). A tananyag példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 25. Ábrák: ../abrak117.js (gr).
const { sor, jegyzet, eredmeny, valasz, pontok, tort, cs, lev } = require('../../../../engine/elemek');
const T = require('../abrak117');
const { gr, telj, N, CM2, M2, GYF, ELL, KARTYA, ivp, keret } = T;
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);

const O = [0, 0];

// ---- 1. feladat: 10 cm-es négyzetből kivágott beírt kör ----
const NEGY = [O, [10, 0], [10, 10], [0, 10]];
const F1 = gr('a', { bb: [-1.6, 11.6, -2, 11.4] }, [
  { t: 'sokszog', p: NEGY, fill: 'kek', op: 0.65 }, { t: 'kor', c: [5, 5], r: 5, szin: 'blue', fill: '#ffffff', op: 1 }, { t: 'tx', p: [5, 0], s: '10', d: [0, 34] },
  { k: 'r', r: true, t: 'szak', a: [5, 5], b: [10, 5], szin: 'purple' }, { k: 'r', r: true, t: 'pont', p: [5, 5] }, { k: 'r', r: true, t: 'tx', p: [7.5, 5], s: 'r = 5', d: [-4, -26], szin: 'purple' },
  keret(NEGY, { k: 'ker', r: true, szin: 'red', w: 9 }), { k: 'ker', r: true, t: 'kor', c: [5, 5], r: 5, szin: 'red', w: 9 },
], '10 centis négyzet, belőle kivágva a beírt kör', 480);

// ---- 2. feladat: 2022. okt. 14. c) – lépcsőkorlát ----
const EM = Math.sqrt(125 * 125 - 115 * 115), KOR = { A: [0, 0], B: [115, EM], C: [115, EM + 80], D: [0, 80], F: [115, 80], V: [115, 0] };
const F2 = gr('k', { bb: [-32, 152, -18, 142], P: KOR }, [
  { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'sarga', op: 0.55, szin: 'blue', w: 6 },
  { t: 'tx', p: [0, 40], s: '80', d: [-32, 0] }, { t: 'tx', p: [115, EM + 40], s: '80', d: [32, 0] }, { t: 'tx', p: [57, EM / 2], s: '125', d: [16, 30] },
  { k: 'm', r: true, t: 'szak', a: 'D', b: 'F', szin: 'red', szagg: true }, { k: 'm', r: true, t: 'derek', c: 'F', a: 'D', b: 'C', szin: 'red' }, { k: 'm', r: true, t: 'tx', p: [48, 80], s: 'm = 115', d: [0, 28], szin: 'red' },
  { k: 'al', r: true, t: 'szak', a: 'A', b: 'D', szin: 'purple', w: 10 },
], 'lépcsőkorlát: paralelogramma két függőleges oldallal, amelyek távolsága 115', 560);

// ---- 3. feladat: 2023. máj. 14. c) – rombusz a téglalapban ----
const RP = { A: O, B: [12, 0], C: [12, 6], D: [0, 6], E: [7.5, 0], F: [4.5, 6], G: [7.5, 6] };
const F3 = gr('b', { bb: [-1.3, 13.3, -1.7, 7.6], P: RP }, [
  { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'kek', op: 0.3 }, { t: 'sokszog', p: ['A', 'E', 'C', 'F'], fill: 'sarga', op: 0.9, szin: 'amber', w: 5 },
  ...[['A', 'lb'], ['B', 'lj'], ['C', 'fj'], ['D', 'fb'], ['E', 'l'], ['F', 'f']].map(([p, d]) => ({ t: 'pont', p, nev: p, d })),
  { k: 'ae', r: true, t: 'szak', a: 'A', b: 'E', szin: 'red', w: 9 }, { k: 'ae', r: true, t: 'tx', p: [3.6, 0], s: '7,5', d: [0, 30], szin: 'red' },
  { k: 'm', r: true, t: 'szak', a: 'E', b: 'G', szin: 'purple', szagg: true }, { k: 'm', r: true, t: 'derek', c: 'E', a: 'G', b: 'B' }, { k: 'm', r: true, t: 'tx', p: [7.5, 3], s: '6', d: [-22, 0], szin: 'purple' },
], '12-szer 6-os téglalapba írt rombusz', 620);

// ---- fejtörő: egy nagy félkör vagy két kicsi ----
const FJ = gr('f', { bb: [-7.2, 7.2, -3.9, 6.6] }, [
  { t: 'szak', a: [-6, 0], b: [6, 0], szin: 'szurke', szagg: true, w: 3 },
  { t: 'iv', c: O, r: 6, t1: 0, t2: 180, szin: 'blue', w: 8 }, { t: 'iv', c: [-3, 0], r: 3, t1: 180, t2: 360, szin: 'red', w: 8 }, { t: 'iv', c: [3, 0], r: 3, t1: 180, t2: 360, szin: 'red', w: 8 },
  { t: 'pont', p: [-6, 0], nev: 'A', d: 'b' }, { t: 'pont', p: [6, 0], nev: 'B', d: 'j' },
  { k: 'd', r: true, t: 'tx', p: [0, 2.6], s: 'AB = d', szin: 'blue' }, { k: 'd2', r: true, t: 'tx', p: [-3, 0], s: 'd/2', d: [0, 28], szin: 'red', m: 32 }, { k: 'd2', r: true, t: 'tx', p: [3, 0], s: 'd/2', d: [0, 28], szin: 'red', m: 32 },
  ...[-4.5, -1.5, 1.5, 4.5].map((x) => ({ k: 'negy', r: true, t: 'iv', c: [x, 0], r: 1.5, t1: 0, t2: 180, szin: 'green', w: 7 })),
], 'A-ból B-be egy nagy félkörön, vagy két kisebb félkörön', 560);

// ---- 4. feladat: 2022. okt. 18. d) – háromszög a koordináta-síkon ----
const HP = { A: [1, 2], B: [5, 0], C: [6, 7], P: [1, 0], Q: [6, 0], R: [1, 7], F: [3, 1] };
const F4 = gr('h', { bb: [-1.1, 8, -1.3, 8.3], P: HP }, [
  ...T.racs(0, 7, 0, 7, { szamok: [[1, 0, '1'], [5, 0, '5'], [0, 1, '1'], [0, 7, '7']] }),
  { k: 't1', r: true, t: 'sokszog', p: ['A', 'C', 'R'], fill: 'zold', op: 0.7, szin: 'green' }, { k: 't1', r: true, t: 'tx', p: [2.6, 5.5], s: '12,5', szin: 'green', m: 34 },
  { k: 't2', r: true, t: 'sokszog', p: ['A', 'P', 'B'], fill: 'zold', op: 0.7, szin: 'green' }, { k: 't2', r: true, t: 'tx', p: [2.1, 0.65], s: '4', szin: 'green', m: 34 },
  { k: 't3', r: true, t: 'sokszog', p: ['B', 'Q', 'C'], fill: 'zold', op: 0.7, szin: 'green' }, { k: 't3', r: true, t: 'tx', p: [6, 2.2], s: '3,5', d: [34, 0], szin: 'green', m: 34 },
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'sarga', op: 0.8, szin: 'blue', w: 5 },
  keret(['P', 'Q', 'C', 'R'], { k: 'teg', r: true, szin: 'red', szagg: true }),
  { k: 'fc', r: true, t: 'szak', a: 'F', b: 'C', szin: 'purple', w: 6 }, { k: 'fc', r: true, t: 'derek', c: 'F', a: 'C', b: 'B' }, { k: 'fc', r: true, t: 'pont', p: 'F', nev: 'F', d: 225, szin: 'purple', m: 32 },
  { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'fj', dd: 30 }, { t: 'pont', p: 'C', nev: 'C', d: 'fj' },
], 'háromszög a koordináta-rendszerben, köré rajzolt téglalappal', 540);

// ---- 5. feladat: 2020. máj. 18. b) – burkolókő ----
const OP = { D: O, E: T.polar(O, 10, 210), C: T.polar(O, 10, 330), A: T.polar(O, 10 * Math.SQRT2, 255), B: T.polar(O, 10 * Math.SQRT2, 285) };
OP.H = T.polar(O, 10 * Math.SQRT2 * Math.cos(30 * T.RAD), 285);
const F5 = gr('o', { bb: [-11, 11, -16, 2.2], P: OP }, [
  { k: 'szel', r: true, t: 'sokszog', p: ['A', 'E', 'D'], fill: 'kek', op: 0.7 }, { k: 'szel', r: true, t: 'sokszog', p: ['B', 'C', 'D'], fill: 'kek', op: 0.7 },
  { k: 'koz', r: true, t: 'sokszog', p: ['A', 'B', 'D'], fill: 'sarga', op: 0.8, szin: 'amber' },
  keret(['A', 'B', 'C', 'D', 'E'], { szin: 'blue', w: 6 }),
  ...[['A', 'lb'], ['B', 'lj'], ['C', 'j'], ['D', 'f'], ['E', 'b']].map(([p, d]) => ({ t: 'pont', p, nev: p, d })),
  { t: 'tx', p: T.kozep(OP.D, OP.E), s: '10', d: [-10, -26] }, { t: 'tx', p: T.kozep(OP.D, OP.C), s: '10', d: [10, -26] }, { t: 'tx', p: T.kozep(OP.E, OP.A), s: '10', d: [-28, 6] }, { t: 'tx', p: T.kozep(OP.B, OP.C), s: '10', d: [28, 6] },
  { k: 'szel', r: true, t: 'derek', c: 'E', a: 'A', b: 'D', szin: 'red' }, { k: 'szel', r: true, t: 'derek', c: 'C', a: 'B', b: 'D', szin: 'red' },
  { k: 'koz', r: true, t: 'szog', c: 'D', a: 'A', b: 'B', r: 74, nev: '30°', ld: 22, szin: 'red', m: 32 },
  { k: 'mag', r: true, t: 'szak', a: 'A', b: 'H', szin: 'red', szagg: true }, { k: 'mag', r: true, t: 'derek', c: 'H', a: 'A', b: 'D', m: 20 }, { k: 'mag', r: true, t: 'tx', p: T.kozep(OP.A, OP.H), s: 'm', d: [-6, -26], szin: 'red', m: 32 },
], 'ötszög alakú kő, a D csúcsból két átlóval három háromszögre bontva', 580);

// ---- 6. feladat: 2024. máj. 14. b) – szabályos tízszög (a = 10) ----
const R10 = 5 / Math.sin(18 * T.RAD), M10 = 5 * Math.tan(72 * T.RAD), TI = T.szabalyos(10, R10, 252);
const F6 = gr('t', { bb: [-18.6, 18.6, -19, 17.4] }, [
  { t: 'sokszog', p: TI, fill: 'kek', op: 0.35, w: 6 }, { t: 'tx', p: [0, -M10], s: '10', d: [0, 30] },
  ...[0, 1, 2, 3, 4].map((i) => ({ k: 'resz', r: true, t: 'szak', a: TI[i], b: TI[i + 5], szagg: true, w: 3 })),
  { k: 'egy', r: true, t: 'sokszog', p: [O, TI[0], TI[1]], fill: 'sarga', op: 0.95, szin: 'amber' },
  { k: 'szog', r: true, t: 'szog', c: TI[0], a: O, b: TI[1], r: 38, nev: '72°', ld: -4, szin: 'purple', m: 28, fill: 'lila' },
  { k: 'mag', r: true, t: 'szak', a: O, b: [0, -M10], szin: 'red' }, { k: 'mag', r: true, t: 'derek', c: [0, -M10], a: O, b: TI[1], m: 20 }, { k: 'mag', r: true, t: 'tx', p: [0, -8], s: 'm', d: [18, 0], szin: 'red' },
], 'szabályos tízszög tíz egyenlő szárú háromszögre bontva', 540);

// ---- 7. feladat: homlokzat ----
const AJ = [[3.5, 0], [4.5, 0], ...ivp([4, 2], 0.5, 0, 180)];
const F7 = gr('w', { bb: [-1.2, 9.4, -1.1, 8.7] }, [
  { t: 'sokszog', p: [O, [8, 0], [8, 5], [0, 5]], fill: 'sarga', op: 0.6, szin: 'amber' }, { t: 'sokszog', p: [[0, 5], [8, 5], [4, 8]], fill: 'piros', op: 0.4, szin: 'red' },
  ...[[1, 2], [5.5, 2]].map(([x, y]) => ({ t: 'sokszog', p: [[x, y], [x + 1.5, y], [x + 1.5, y + 1.2], [x, y + 1.2]], fill: 'kek', op: 0.8 })), { t: 'sokszog', p: AJ, fill: '#c9a26b', op: 0.9, szin: '#7a5a2a' },
  { t: 'tx', p: [4, 0], s: '8 m', d: [0, 30] }, { t: 'tx', p: [8, 2.5], s: '5 m', d: [40, 0] }, { t: 'tx', p: [6, 6.5], s: '5 m', d: [26, -20] }, { t: 'tx', p: [2, 6.5], s: '5 m', d: [-26, -20] },
  { k: 'm', r: true, t: 'szak', a: [4, 8], b: [4, 5], szin: 'purple', szagg: true }, { k: 'm', r: true, t: 'derek', c: [4, 5], a: [4, 8], b: [8, 5], m: 20 }, { k: 'm', r: true, t: 'tx', p: [4, 6.1], s: '3 m', d: [34, 0], szin: 'purple', m: 32 },
  { k: 'aj', r: true, t: 'szak', a: [3.5, 2], b: [4.5, 2], szin: 'red', szagg: true }, { k: 'aj', r: true, t: 'tx', p: [4, 2.5], s: 'r = 0,5', d: [0, -20], szin: 'red', m: 30 },
], 'házfal: téglalap és fölötte egyenlő szárú háromszög, két ablak és egy félköríves ajtó', 560);

// ---- 8. feladat: sportpálya ----
const stad = (R) => [...ivp([50, 0], R, -90, 90), ...ivp([-50, 0], R, 90, 270)];
const F8 = gr('s', { bb: [-96, 96, -50, 50] }, [
  { k: 'sav', r: true, t: 'sokszog', p: stad(37), fill: 'piros', op: 0.75, szin: 'red' },
  { t: 'sokszog', p: stad(32), fill: '#cdeecf', op: 1, szin: 'green', w: 5 },
  { t: 'szak', a: [-50, -32], b: [-50, 32], szagg: true, w: 3 }, { t: 'szak', a: [50, -32], b: [50, 32], szagg: true, w: 3 },
  { t: 'tx', p: [0, -32], s: '100 m', d: [0, -24] }, { t: 'tx', p: [-50, 0], s: '64 m', d: [44, 0] },
  { k: 'r', r: true, t: 'szak', a: [50, 0], b: T.polar([50, 0], 32, 30), szin: 'purple' }, { k: 'r', r: true, t: 'pont', p: [50, 0] }, { k: 'r', r: true, t: 'tx', p: [64, 0], s: '32', d: [4, 14], szin: 'purple', m: 32 },
  { k: 'sav', r: true, t: 'szak', a: [0, 32], b: [0, 37], szin: 'ink', w: 6 }, { k: 'sav', r: true, t: 'tx', p: [0, 37], s: '5 m széles futósáv', d: [0, -26], szin: 'red', m: 32 },
], 'téglalap és két félkör alakú sportpálya, körülötte futósáv', 640);

module.exports = {
  id: 'erettsegi_11_7_kerulet_terulet_feladatmegoldas',
  course: 'Érettségi · 11. Síkgeometria',
  lesson: 'Síkidomok kerülete és területe – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban átvettük a kerület- és területképleteket. Most nyolc feladaton gyakorolunk, ebből öt igazi érettségi feladat, összesen 24 pontért.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! A-ból B-be két út vezet. Az egyik egy nagy félkör, a másik két egyforma, kisebb félkör egymás után. Melyik a rövidebb?',
      show: [{ t: 'emoji', e: '🚶', at: 0.12 }, { t: 'iras', text: '1 nagy félkör vagy 2 kicsi?', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ a harmadik feladat után megkapod. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz kivágott kör, lépcsőkorlát, rombusz, háromszög a koordináta-síkon, burkolókő, tízszög, házfestés és egy sportpálya.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Kivágott kör, lépcsőkorlát', szo: 'lépcsőkorlát' }, { html: 'Rombusz, háromszög', szo: 'háromszög' },
        { html: 'Burkolókő, tízszög', szo: 'tízszög' }, { html: 'Házfestés, sportpálya', szo: 'sportpálya' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 11. Síkgeometria · 11.7', title: 'Síkidomok kerülete és területe – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Kör a négyzetben', steps: [
      KARTYA('Az első egy bemelegítő gyakorló feladat. Egy 10 centi oldalú, négyzet alakú kartonból kivágjuk a négyzetbe írt kört. Mekkora a megmaradó rész területe? És mekkora a megmaradó rész teljes határvonala? Két tizedesjegyre kerekíts!',
        1, 1, GYF, null, 'Egy 10 cm oldalú, négyzet alakú kartonból kivágjuk a négyzetbe írt kört.\na) Mekkora a megmaradó rész területe?\nb) Milyen hosszú a megmaradó rész teljes határvonala? (Két tizedesjegyre kerekíts!)'),
      { say: 'Az ötlet: a beírt kör átmérője éppen a négyzet oldala. A sugár tehát 5 centi. A terület kivonással jön, a határvonalhoz pedig a lyuk széle is hozzátartozik!', show: sor('blue', '💡', 'd = 10 cm ⟶ <b>r = 5 cm</b>;   terület: kivonás;   határvonal: a <b>lyuk széle is</b>') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: négyzet mínusz kör', steps: [
      { say: 'Az ábrán a kör sugara a négyzet oldalának a fele, 5 centi.', show: [F1, cs('a', { mutat: ['r'] }), sor('blue', '1', 'a = 10 cm,   r = 10 : 2 = 5 cm')] },
      { say: 'A maradék területe a négyzet mínusz a kör: 10 négyzet mínusz 5 négyzet pí. Ez 100 mínusz 25 pí, körülbelül 21,46 négyzetcenti.', show: [lev('T', `${N(10)} − ${N(5)}π`), lev('T', '100 − 25π', `≈ 21,46 ${CM2}`)] },
      { say: 'A határvonal két részből áll: kívül a négyzet kerülete, 40 centi, belül a kör kerülete, 10 pí. Összesen körülbelül 71,42 centi.',
        show: [cs('a', { mutat: ['ker'] }), lev('K', '4 · 10 + 2 · 5π', null, { uj: true }), lev('K', '40 + 10π', '≈ 71,42 cm')] },
      { say: 'A válasz tehát 21,46 négyzetcenti és 71,42 centi.', show: valasz(`T ≈ <b>21,46 ${CM2}</b>,   K ≈ <b>71,42 cm</b>`) },
      { say: 'A tipikus hiba: a kerületnél is kivonod a kört. A lyuk a területet csökkenti, a határvonalat viszont növeli!', show: jegyzet('40 − 10π? A lyuk széle is határvonal: <b>hozzáadjuk</b>!') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'A lépcsőkorlát', steps: [
      KARTYA('A második 2022 októberéből, 3 pontért. Egy lépcsőkorlát egy részletének oldalnézete paralelogramma alakú. A függőleges oldalai 80 centisek, a távolságuk 115 centi. A másik két oldal 125 centi. Mekkora területű nádszövettel lehet a paralelogramma alakú részt lefedni? Igaz-e, hogy kisebb 1 négyzetméternél?',
        2, 1, '2022. október · II. rész, 14. c)', 3, `Egy lépcsőkorlát egy részletének oldalnézete paralelogramma alakú. A paralelogramma függőleges oldalai 80 cm hosszúak, távolságuk 115 cm. A másik két oldal hossza 125 cm.\nc) A lépcsőkorlátra szélfogót szerelnek nádszövetből. Mekkora területű nádszövettel lehet a paralelogramma alakú részt lefedni? Igaz-e, hogy a felszerelt nádszövet területe kisebb 1 ${M2}-nél?`),
      { say: 'Az ötlet: három számot kaptál, de csak kettő kell! Keresd meg, melyik oldalhoz tartozik a megadott távolság!', show: sor('blue', '💡', 'T = oldal · <b>hozzá tartozó</b> magasság:   melyik oldalhoz tartozik a 115?') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: a magasság „fekszik”', steps: [
      { say: 'Az ábrán a két függőleges oldal 80 centi. Ezek távolsága 115: ez a 80 centis oldalhoz tartozó magasság, csak most vízszintes.',
        show: [F2, cs('k', { mutat: ['al', 'm'] }), sor('purple', '1', 'a = 80 cm,   m<sub>a</sub> = 115 cm   (vízszintes!)')] },
      { say: 'A terület oldalszor magasság: 80-szor 115, az 9200 négyzetcenti.', show: [lev('T', '80 · 115'), lev('T', `9200 ${CM2}`)] },
      { say: '1 négyzetméter 10 ezer négyzetcenti. 9200 kisebb ennél, tehát az állítás igaz.', show: [sor('green', '2', `1 ${M2} = 10 000 ${CM2} > 9200 ${CM2}`), valasz(`T = 9200 ${CM2} = <b>0,92 ${M2}</b>, az állítás <b>igaz</b>`)] },
      { say: 'A pontozás: a képlet behelyettesítése, a terület, és az összehasonlítás 1-1 pont.', show: telj(pontok(`T = 80 · 115: 1 + 9200 ${CM2}: 1 + átváltás és válasz: 1`)) },
      { say: 'A csapda: 80-szor 125 pontosan 10 ezer, és akkor hamisnak mondanád az állítást. A 125 centis oldal ferde, az nem magasság!', show: telj(jegyzet('80 · 125 = 10 000? A 125 <b>oldal</b>, nem magasság!')) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Rombusz a téglalapban', steps: [
      KARTYA('A harmadik 2023 májusából, 4 pontért. Az A, B, C, D téglalap A, B oldala 12, a B, C oldala 6 centi. A téglalapba az A, E, C, F rombuszt írjuk, E az A, B oldal, F a C, D oldal egy pontja. Az a) részben igazolták, hogy a rombusz oldala 7,5 centi. Hány százaléka a rombusz területe a téglalap területének?',
        3, 1, '2023. május · II. rész, 14. c)', 4, 'Az ABCD téglalap AB oldalának hossza 12 cm, a BC oldal hossza 6 cm. A téglalapba az AECF rombuszt írjuk (E az AB oldal, F a CD oldal egy pontja).\na) Igazolja, hogy a rombusz oldalainak hossza 7,5 cm!\nc) Hány százaléka a rombusz területe a téglalap területének?'),
      { say: 'Az ötlet: a rombusz is paralelogramma, tehát a területe oldal szorozva magassággal. Az a) részt a 11.2-es feladatmegoldóban már megoldottuk.', show: sor('blue', '💡', 'rombusz: T = a · m   (a = 7,5 cm: a 11.2-ben láttad)') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: két terület aránya', steps: [
      { say: 'Rajzold meg a téglalapot és benne a rombuszt! A rombusz A, E oldala 7,5 centi.', show: [F3, cs('b', { mutat: ['ae'] }), sor('blue', '1', 'AE = 7,5 cm a rombusz oldala')] },
      { say: 'A rombusz két vízszintes oldala a téglalap két szemközti oldalán fekszik. Ezért a magassága a téglalap szélessége, 6 centi. A területe 7,5-ször 6, az 45 négyzetcenti.',
        show: [cs('b', { mutat: ['m'] }), SZ(170, 330)('T<sub>rombusz</sub>', `7,5 · 6 = <b>45 ${CM2}</b>`)] },
      { say: 'A téglalap területe 12-szer 6, az 72.', show: SZ(170, 330)('T<sub>téglalap</sub>', `12 · 6 = <b>72 ${CM2}</b>`) },
      { say: 'Legyen a keresett arány p. A rombusz területét osztjuk a téglalapéval: 45 per 72, az 0,625. Tehát a rombusz területe a téglalap területének 62,5 százaléka.',
        show: [SZ(170, 330)('p', tort(45, 72), null, { uj: true }), SZ(170, 330)('p', '0,625', '· 100%'), valasz('<b>62,5%</b>')] },
      { say: 'A pontozás: a téglalap területe 1, a rombuszé 1, a hányados 1, a százalék 1 pont. Rövidebben: a magasság közös, ezért elég a 7,5 per 12.',
        show: telj(pontok('72: 1 + 45: 1 + 0,625: 1 + 62,5%: 1      (rövid út: közös magasság ⟶ 7,5 : 12)')) },
      { say: 'Figyelj, minek a százaléka! Aki a 72-t osztja 45-tel, 160 százalékot kap, pedig a rombusz a kisebb.', show: telj(jegyzet('Aminek a százalékát keressük, az a <b>nevező</b>: itt a téglalap.')) },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: félkörök', steps: [
      { say: 'És itt a videó eleji kérdés! Az A és a B pont távolsága legyen d. A kék út egy nagy félkör, a hossza d pí per 2.',
        show: [FJ, cs('f', { mutat: ['d'] }), sor('blue', '1', `kék út:   ${tort('d · π', 2)}`)] },
      { say: 'A piros úton két félkör van, mindkettőnek feleakkora az átmérője. Egy ilyen félkör hossza d pí per 4, a kettő együtt d pí per 2.',
        show: [cs('f', { mutat: ['d2'] }), sor('red', '2', `piros út:   2 · ${tort('(d/2) · π', 2)} = ${tort('d · π', 2)}`)] },
      { say: 'Ugyanaz jött ki! A két út pontosan egyforma hosszú.', show: valasz('a két út <b>egyenlő hosszú</b>') },
      { say: 'Sőt, négy zöld félkörrel is ugyanennyi, vagy akár százzal. Mert a félkör hossza egyenesen arányos az átmérővel, és az átmérők összege mindig d.',
        show: [cs('f', { mutat: ['negy'] }), sor('green', '3', 'akárhány félkör: az átmérők összege mindig d')] },
      { say: 'A területük viszont nagyon különböző: ott a sugár négyzete számít.', show: jegyzet('A kerület az átmérővel arányos, a terület a <b>négyzetével</b>.') },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Háromszög a koordináta-síkon', steps: [
      KARTYA('A negyedik 2022 októberéből, 6 pontért. Adott egy háromszög három csúcsa a koordinátasíkon: A 1; 2, B 5; 0 és C 6; 7. Határozd meg az A, B, C háromszög területét!',
        4, 2, '2022. október · II. rész, 18. d)', 6, 'Adott egy háromszög három csúcsa a koordinátasíkon: A(1; 2), B(5; 0) és C(6; 7).\nc) Igazolja, hogy az ABC háromszög egyenlő szárú!\nd) Határozza meg az ABC háromszög területét!'),
      { say: 'Az ötlet: a háromszög ferdén áll, ezért foglald téglalapba! A téglalap és a sarkokban lévő derékszögű háromszögek területe számolás nélkül leolvasható oldalakból jön.', show: sor('blue', '💡', 'ferde háromszög ⟶ foglald <b>téglalapba</b>, és vond ki a sarkokat!') },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: téglalap mínusz sarkok', steps: [
      { say: 'Rajzolj a háromszög köré téglalapot, a tengelyekkel párhuzamos oldalakkal! A szélessége 6 mínusz 1, az 5, a magassága 7. A területe 35.',
        show: [F4, cs('h', { mutat: ['teg'] }), sor('red', '1', 'téglalap: 5 · 7 = <b>35</b>')] },
      { say: 'Három derékszögű háromszög lóg ki. A bal felső befogói 5 és 5, a területe 12,5. A bal alsóé 2 és 4, a területe 4. A jobb alsóé 1 és 7, a területe 3,5.',
        show: [cs('h', { mutat: ['t1', 't2', 't3'] }), sor('green', '2', `${tort('5 · 5', 2)} = 12,5;   ${tort('2 · 4', 2)} = 4;   ${tort('1 · 7', 2)} = 3,5`)] },
      { say: 'A háromszög területe: 35 mínusz a három sarok összege. 35 mínusz 20, az 15 területegység.', show: [SZ(60, 330)('T', '35 − (12,5 + 4 + 3,5)'), SZ(60, 330)('T', '35 − 20 = 15'), valasz('T = <b>15</b> területegység')] },
      { say: 'A pontozás: a befoglaló téglalap 1, a területe 1, a három kis háromszög 2, a kivonás 1, az eredmény 1 pont.', show: telj(pontok('befoglalás: 1 + 35: 1 + három háromszög: 2 + kivonás: 1 + 15: 1')) },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: második út, ellenőrzés', steps: [
      { say: 'Ellenőrizzük egy másik úton! A c) rész szerint a háromszög egyenlő szárú: A, C és B, C is gyök 50. Ezért a C-ből húzott magasság felezi az A, B alapot.',
        show: [{ ...F4, id: 'h2' }, cs('h2', { mutat: ['fc'] }), sor('blue', '1', 'AC = BC = √50   ⟶   a magasság az AB felezőpontjába fut')] },
      { say: 'Az A, B felezőpontja F 3; 1.', show: sor('purple', '2', `F = (${tort('1 + 5', 2)}; ${tort('2 + 0', 2)}) = (3; 1)`) },
      { say: 'Az alap négyzete 4 négyzet plusz 2 négyzet, az 20. Gyököt vonunk: AB gyök 20.', show: [lev('AB²', `${N(4)} + ${N(2)} = 20`, '√'), lev('AB', '√20')] },
      { say: 'A magasság négyzete 3 négyzet plusz 6 négyzet, az 45. Gyököt vonunk: FC gyök 45.', show: [lev('FC²', `${N(3)} + ${N(6)} = 45`, '√', { uj: true }), lev('FC', '√45')] },
      { say: 'A terület gyök 20-szor gyök 45 per 2, vagyis gyök 900 per 2, az 15. Stimmel!', show: [lev('T', `${tort('√20 · √45', 2)} = ${tort('√900', 2)}`, null, { uj: true }), lev('T', '15 ✓')] },
      { say: 'Tipp: ne kerekíts közben! Gyök 20-szor gyök 45 pontosan 30, a 4,47-szer 6,71 viszont csak közelítő érték.', show: jegyzet('Gyökökkel számolj végig, a végén kerekíts!') },
    ] },
    // 12
    { kicker: '5. feladat', title: 'A burkolókő területe', steps: [
      KARTYA('Az ötödik 2020 májusából, 6 pontért. Egy díszburkolat kövének az alapja az A, B, C, D, E ötszög. Tengelyesen szimmetrikus egy, a D csúcson átmenő egyenesre, négy oldala 10 centi hosszú, három szöge 120 fokos: az A, a B és a D csúcsnál. Számítsd ki az ötszög területét!',
        5, 2, '2020. május · II. rész, 18. b)', 6, 'A kő alapját képező ABCDE ötszög tengelyesen szimmetrikus (egy, a D csúcson átmenő egyenesre), négy oldala 10 cm hosszú, három szöge 120°-os, az ábrának megfelelően (az A, B, D csúcsnál; AB a rövidebb oldal).\na) Számítással igazolja, hogy az AED és a BCD háromszög derékszögű!\nb) Számítsa ki az ABCDE ötszög területét!'),
      { say: 'Az ötlet: az a) rész elárulja a felbontást. Húzd be a D-ből induló két átlót, D, A-t és D, B-t! Három háromszög lesz.', show: sor('blue', '💡', 'az a) rész súg: a DA és a DB átló <b>három háromszögre</b> bont') },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: három háromszög', steps: [
      { say: 'A két szélső háromszög derékszögű, a befogóik 10 centisek. A területük darabonként 10-szer 10 per 2, az 50 négyzetcenti.',
        show: [F5, cs('o', { mutat: ['szel'] }), SZ(230, 330)('T<sub>AED</sub> = T<sub>BCD</sub>', `${tort('10 · 10', 2)} = <b>50</b>`)] },
      { say: 'Az átlók Pitagorasz-tétellel: DA négyzet egyenlő 10 négyzet plusz 10 négyzet, az 200. Gyököt vonunk: DA egyenlő 10 gyök 2, és DB is ugyanennyi.',
        show: [SZ(230, 330)('DA²', `${N(10)} + ${N(10)} = 200`, '√', { uj: true }), SZ(230, 330)('DA', '10√2', 'DB = DA')] },
      { say: 'A két szélső háromszög egyenlő szárú is, ezért D-nél 45 fokos szögük van. A középső szög plusz kétszer 45 egyenlő 120. Kivonunk 90-et: 30 fok marad.',
        show: [SZ(230, 330)('∠ADB + 2 · 45°', '120°', '− 90°', { uj: true }), SZ(230, 330)('∠ADB', '30°'), cs('o', { mutat: ['koz'] })] },
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: a középső háromszög', steps: [
      { say: 'A középső háromszögben húzd be az A-ból induló magasságot! 30 fok mellett ez az átfogó, D, A fele: 5 gyök 2.',
        show: [F5, cs('o', { mutat: ['szel', 'koz', 'mag'] }), sor('red', '1', '30° mellett: fél szabályos háromszög'), SZ(120, 330)('m', `${tort('DA', 2)} = 5√2`)] },
      { say: 'A területe 10 gyök 2-ször 5 gyök 2 per 2, vagyis 100 per 2, az megint pontosan 50!', show: [SZ(120, 330)('T<sub>ADB</sub>', tort('10√2 · 5√2', 2), null, { uj: true }), SZ(120, 330)('T<sub>ADB</sub>', `${tort(100, 2)} = <b>50</b>`)] },
      { say: 'Az ötszög területe tehát háromszor 50, az 150 négyzetcenti.', show: valasz(`T = 50 + 50 + 50 = <b>150 ${CM2}</b>`) },
      { say: 'A pontozás: a felbontás 1, a derékszögű háromszögek 1, az átló 1, a középső háromszög 2, az összeg 1 pont.', show: telj(pontok('felbontás: 1 + 50: 1 + DA = 10√2: 1 + középső háromszög: 2 + összeg: 1')) },
    ] },
    // 15
    { kicker: '6. feladat', title: 'A szabályos tízszög területe', steps: [
      KARTYA('A hatodik 2024 májusából, 5 pontért. Egy szabályos tízszög egy oldalának hossza 10 centi. Az a) részben igazolták, hogy egy belső szöge 144 fokos. Számítsd ki a tízszög területét!',
        6, 2, '2024. május · II. rész, 14. b)', 5, 'Egy szabályos tízszög egy oldalának hossza 10 cm.\na) Igazolja, hogy a tízszög egy belső szöge 144°-os!\nb) Számítsa ki a tízszög területét!'),
      { say: 'Az ötlet: a középpontból tíz egyforma, egyenlő szárú háromszög. Elég egynek a területe, abból pedig csak a magasság hiányzik. Az a) részt a 11.3-as feladatmegoldóban találod.', show: sor('blue', '💡', '10 egybevágó háromszög; alap: 10 cm; a <b>magasság</b> kell') },
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: tízszer egy háromszög', steps: [
      { say: 'Kösd össze a középpontot a csúcsokkal! A sugarak felezik a belső szögeket, tehát az alapon fekvő szögek 144 fele, 72 fok.',
        show: [F6, cs('t', { mutat: ['resz', 'egy', 'szog'] }), sor('purple', '1', '144° : 2 = <b>72°</b>')] },
      { say: 'Húzd be a magasságot! Egy derékszögű háromszögben a 72 fok melletti befogó 5, a szemközti a magasság. Tangens 72 fok egyenlő m per 5. Szorzunk 5-tel: m egyenlő 5-ször tangens 72 fok, körülbelül 15,4 centi.',
        show: [cs('t', { mutat: ['mag'] }), lev(tort('m', 5), 'tg 72°', '· 5'), lev('m', '5 · tg 72°', '≈ 15,4 cm')] },
      { say: 'Egy háromszög területe 10-szer 15,4 per 2, az 77 négyzetcenti.', show: lev('T<sub>1</sub>', `${tort('10 · 15,4', 2)} = 77`, null, { uj: true, jel: '≈' }) },
      { say: 'A tízszögé ennek a tízszerese, körülbelül 770 négyzetcenti.', show: [lev('T', '10 · 77 = 770', null, { jel: '≈' }), valasz(`T ≈ <b>770 ${CM2}</b>`)] },
      { say: 'A pontozás: a felbontás a szöggel 1, a tangens 1, a magasság 1, a háromszög 1, a tízszög 1 pont.', show: telj(pontok('felbontás, 72°: 1 + tg 72° = m/5: 1 + m ≈ 15,4: 1 + 77: 1 + 770: 1')) },
      { say: 'Kerekítés nélkül 769,4 jön ki. Mindkettő jó, de ha a 15,4-et még tovább kerekíted 15-re, már 750 lesz, és az hibás!', show: telj(jegyzet('Pontosabban ≈ 769,4 – a részeredményt legalább egy tizedesre tartsd meg!')) },
    ] },
    // 17
    { kicker: '7. feladat', title: 'Házfestés', steps: [
      KARTYA('A hetedik gyakorló feladat. Egy ház homlokzata egy 8 méter széles, 5 méter magas téglalap, fölötte egy egyenlő szárú háromszög, aminek a szárai 5 méteresek. A falon két 1,5-ször 1,2 méteres ablak van, és egy ajtó: 1 méter széles, 2 méter magas téglalap, a tetején félkörrel. Mekkora a festendő felület? A falat kétszer festik át, 1 liter festék 6 négyzetméterre elég. Hány darab 5 literes vödör kell?',
        7, 2, GYF, null, `Egy ház homlokzata egy 8 m széles, 5 m magas téglalapból és a fölötte lévő, 5 m szárú, egyenlő szárú háromszögből áll. Rajta két 1,5 m × 1,2 m-es ablak és egy ajtó van: 1 m széles, 2 m magas téglalap, a tetején félkörrel.\na) Mekkora a festendő felület?\nb) Kétszer festik át, 1 liter festék 6 ${M2}-re elég. Hány 5 literes vödör kell?`),
      { say: 'Az ötlet: felbontás és kivonás egyszerre. Téglalap plusz háromszög, mínusz két ablak, mínusz az ajtó.', show: sor('blue', '💡', 'téglalap + háromszög − 2 ablak − ajtó (téglalap + félkör)') },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: hozzáadunk és kivonunk', steps: [
      { say: 'A homlokzat magassága Pitagorasz-tétellel: m négyzet plusz 4 négyzet egyenlő 5 négyzet. Kivonunk 16-ot: m négyzet egyenlő 9. Gyököt vonunk: a magasság 3 méter.', show: [F7, SZ(170, 360)(`${N('m')} + ${N(4)}`, N(5), '− 16'), SZ(170, 360)(N('m'), '9', '√'), SZ(170, 360)('m', '3'), cs('w', { mutat: ['m'] })] },
      { say: 'A teljes homlokzat 8-szor 5, plusz 8-szor 3 per 2, az 52 négyzetméter.', show: SZ(170, 360)('T<sub>homlokzat</sub>', `8 · 5 + ${tort('8 · 3', 2)} = <b>52</b>`, null, { uj: true }) },
      { say: 'A két ablak együtt 3,6 négyzetméter.', show: SZ(170, 360)('T<sub>ablakok</sub>', '2 · 1,5 · 1,2 = <b>3,6</b>') },
      { say: 'Az ajtó 1-szer 2, plusz egy fél méter sugarú félkör, körülbelül 2,39.', show: [cs('w', { mutat: ['aj'] }), SZ(170, 360)('T<sub>ajtó</sub>', `1 · 2 + ${tort(`${N('0,5')}π`, 2)}`, '≈ <b>2,39</b>')] },
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: a festék', steps: [
      { say: 'A festendő felület: 52 mínusz 3,6 mínusz 2,39, körülbelül 46,01 négyzetméter.', show: [lev('T', '52 − 3,6 − 2,39', null, { jel: '≈' }), lev('T', `46,01 ${M2}`, null, { jel: '≈' })] },
      { say: 'Kétszer festik, ez 92,02 négyzetméter. Ha x liter kell, akkor 6x egyenlő 2-szer 46,01. Osztunk 6-tal: körülbelül 15,3 liter.',
        show: [lev('6x', '2 · 46,01', null, { uj: true }), lev('6x', '92,02', ': 6'), lev('x', '15,3', 'liter', { jel: '≈' })] },
      { say: 'Három vödörben csak 15 liter van, tehát 4 vödör kell!', show: [sor('blue', 'b', '15,3 : 5 ≈ 3,07'), valasz(`a) ≈ <b>46 ${M2}</b>      b) <b>4 vödör</b>`)] },
      { say: 'A tipikus hiba itt a kerekítés: 3,07 majdnem 3, de három vödör kevés. Vásárlásnál mindig felfelé kerekíts!', show: telj(jegyzet('3,07 ⟶ <b>4</b> vödör: vásárlásnál mindig <b>felfelé</b> kerekítünk!')) },
    ] },
    // 20
    { kicker: '8. feladat', title: 'A sportpálya', steps: [
      KARTYA('A nyolcadik is gyakorló feladat, három részből. Egy sportpálya egy 100-szor 64 méteres téglalap, és a két 64 méteres oldalához kívülről egy-egy félkör csatlakozik. A pálya körül 5 méter széles futósáv van. Mekkora a pálya területe és kerülete? Mekkora a futósáv területe? Mennyivel hosszabb egy kör a sáv külső szélén, mint a belsőn?',
        8, 3, GYF, null, 'Egy sportpálya egy 100 m × 64 m-es téglalapból és a két 64 m-es oldalához kívülről csatlakozó félkörből áll. A pálya körül mindenhol 5 m széles futósáv van.\na) Mekkora a pálya területe és kerülete?\nb) Mekkora a futósáv területe?\nc) Mennyivel hosszabb egy kör a sáv külső szélén, mint a belső szélén?'),
      { say: 'Az ötlet: a két félkör együtt egy teljes kör. És a c) résznél gondolj a tananyagvideó fejtörőjére!', show: sor('blue', '💡', 'két félkör = <b>egy teljes kör</b>;   c) – emlékszel a tóra?') },
    ] },
    // 21
    { kicker: '8. feladat', title: '8. megoldás: a pálya', steps: [
      { say: 'A félkörök sugara 64 fele, 32 méter. A pálya területe 100-szor 64, plusz 32 négyzet pí. Ez 6400 plusz 1024 pí, körülbelül 9617 négyzetméter.',
        show: [F8, cs('s', { mutat: ['r'] }), SZ(60, 270)('T', `100 · 64 + ${N(32)}π`), SZ(60, 270)('T', '6400 + 1024π', `≈ 9617 ${M2}`)] },
      { say: 'A kerülete két egyenes szakasz és egy teljes kör: 200 plusz 64 pí, körülbelül 401 méter. Az atlétikai pályák belső köre is nagyjából 400 méter!',
        show: [SZ(60, 270)('K', '2 · 100 + 2 · 32π', null, { uj: true }), SZ(60, 270)('K', '200 + 64π', '≈ 401,1 m'), valasz(`a) T ≈ <b>9617 ${M2}</b>,   K ≈ <b>401 m</b>`)] },
    ] },
    // 22
    { kicker: '8. feladat', title: '8. megoldás: a futósáv', steps: [
      { say: 'A futósáv két részből áll. Az egyenesek mentén két 100-szor 5 méteres téglalap, a végein pedig a két fél körgyűrű együtt egy teljes körgyűrű, 37 és 32 méteres sugárral.',
        show: [F8, cs('s', { mutat: ['r', 'sav'] }), SZ(150, 400)('T', `2 · 100 · 5 + π(${N(37)} − ${N(32)})`)] },
      { say: '1000 plusz 345 pí, körülbelül 2084 négyzetméter.', show: SZ(150, 400)('T', '1000 + 345π', `≈ 2084 ${M2}`) },
      { say: 'A külső körön az egyenesek ugyanakkorák, csak a kör sugara nagyobb 5 méterrel. A különbség 2-szer 37 pí mínusz 2-szer 32 pí, az 10 pí, körülbelül 31,4 méter.',
        show: [SZ(150, 400)('K<sub>2</sub> − K<sub>1</sub>', '2 · 37π − 2 · 32π', null, { uj: true }), SZ(150, 400)('K<sub>2</sub> − K<sub>1</sub>', '10π', '≈ 31,4 m')] },
    ] },
    // 23
    { kicker: '8. feladat', title: '8. megoldás: ellenőrzés', steps: [
      { say: 'Írjuk össze a válaszokat!', show: valasz(`a) ≈ <b>9617 ${M2}</b>, ≈ <b>401 m</b>      b) ≈ <b>2084 ${M2}</b>      c) ≈ <b>31,4 m</b>`) },
      { say: 'Ellenőrizzük a futósávot becsléssel! Egy átlagos kör hossza a 401 és a 432 méter közepe, körülbelül 416,8 méter. Ezt szorozd a sáv szélességével, 5-tel: 2084. Stimmel!',
        show: ELL('középvonal · szélesség:   416,8 · 5 ≈ 2084 ✓') },
      { say: 'Az első tipikus hiba: a kerülethez hozzáadod a téglalap két 64 méteres oldalát. Azok a pálya belsejében vannak!', show: sor('red', '1', 'a 64 m-es oldalak <b>belső</b> vonalak: nem részei a kerületnek') },
      { say: 'A második: a félkör sugarának 64-et veszel. A 64 az átmérő!', show: sor('red', '2', '64 m az <b>átmérő</b>, a sugár 32 m') },
      { say: 'És ezért indulnak eltolva a 400 méteres futók: a külső pályán hosszabb lenne egy kör.', show: jegyzet('Ezért indulnak eltolva a futók a 400 méteres síkfutásnál! 🏃') },
    ] },
    // 24
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Minden feladatnál rajzolj, írd rá az adatokat, és csak utána keress képletet.', show: sor('blue', '1', 'ábra ⟶ adatok ⟶ összefüggés ⟶ számolás ⟶ válasz') },
      { say: 'Ha nincs kész képlet, bonts háromszögekre, vagy foglald téglalapba.', show: sor('purple', '2', 'nincs képlet? <b>háromszögek</b> vagy <b>befoglaló téglalap</b>') },
      { say: 'A magasság mindig merőleges az oldalra, és feküdhet vízszintesen is.', show: sor('green', '3', 'magasság: <b>merőleges</b> az oldalra, akár vízszintes is') },
      { say: 'Mértékegység, kerekítés, szöveges válasz: ezek is pontot érnek.', show: sor('amber', '4', 'mértékegység + kerekítés + szöveges válasz') },
      { say: 'További területes érettségi feladatokat más videókban oldottunk meg: a téglalap kerületét a másodfokú egyenleteknél, a telkeket az aránynál és az egyenletrendszereknél. A 2025 májusi négyszöghöz szögfüggvény kell, azt a 12. témakörben nézzük.',
        show: telj(jegyzet('Még: 2025. máj. 13. b) (6.3) · 2022. máj. 15. c) (7.1) · 2023. máj. 18. d) (6.2) · 2020. okt. 14. a) (11.2) · 2025. máj. 14. b) (12. témakör)')) },
    ] },
    // 25
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: öt érettségi feladat, 24 pont, és három gyakorló feladat! Jöjjön a házi kihívás: egy 8 centi oldalú szabályos háromszögből kivágjuk a beírt kört. Mekkora a maradék területe?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GYF, html: 'Egy 8 cm oldalú szabályos háromszögből kivágjuk a beírt kört.\nMekkora a megmaradó rész területe? (Két tizedesjegyre kerekíts!)' } },
      { say: 'Segítség: a háromszög területe a kerület szorozva a beírt kör sugarával, per 2. Ebből megkapod a sugarat.', show: jegyzet(`Tipp: T = ${tort(N('a') + '√3', 4)}, és T = ${tort('K · ϱ', 2)} ⟶ ϱ = ?`) },
      { say: 'A következő videóban emelt szinten folytatjuk. Ügyes voltál, szia!', show: eredmeny('Kerület, terület: pipa! 💪') },
    ] },
  ],
};
