// Érettségi · 11. Síkgeometria · 11.4 Kör: Thalész-tétel, kerületi szög, körcikk · FELADATMEGOLDÁS (középszint)
// Négy hivatalos (OH) középszintű feladat: 2020. okt. 14. c) (4 p), 2021. máj. 18. d) (5 p), 2026. okt. 16. c) (6 p), 2026. máj. 16. d) (7 p)
// – összesen 22 pont, a pontozás a javítási-értékelési útmutatókból; négy saját gyakorló feladat (kerületi szög, pizzaszelet, ablaktörlő,
// érintőszakasz) és a házi kihívás. Csak visszautalás: 2020. okt. 14. a) – 11.2 (a befogó Pitagorasz-tétellel).
// Más témakörnek hagyva: 2020. okt. 14. b), 2026. máj. 16. c), 2026. okt. 16. a) – 12 (szögfüggvény); 2021. máj. 18. c), 2026. okt. 16. b) – 13
// (koordinátageometria); 2026. okt. 16. d) – 14 (forgástest). A tananyag példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 24. Ábrák: ../abrak114.js (rajz, racs).
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const K = require('../abrak114');

// széles levezetés: a bal (és ha kell, a jobb) hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);
const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const CM2 = 'cm<sup>2</sup>', KM2 = 'km<sup>2</sup>';
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, o, L, leiras, w = 560) => ({ ...A.abra(id, K.rajz({ ...o, W: w }, L), leiras), bal: true, w });
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const p = K.polar, O = [0, 0];

// ---- 1. feladat: kerületi szög 38° ----
const F1 = GR('a', { bb: [-6.2, 6.2, -6.4, 6.4], P: { O, A: p(O, 5, 232), B: p(O, 5, 308), C: p(O, 5, 100) } }, [
  { t: 'kor', c: O, r: 5, szin: 'blue' }, { t: 'iv', c: O, r: 5, t1: 232, t2: 308, szin: 'red', w: 10 },
  { t: 'pont', p: 'A', nev: 'A', d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'C', nev: 'C', d: 'f' }, { t: 'pont', p: 'O', nev: 'O', d: 'f' },
  { t: 'szak', a: 'C', b: 'A', szin: 'amber' }, { t: 'szak', a: 'C', b: 'B', szin: 'amber' }, { t: 'szog', c: 'C', a: 'A', b: 'B', r: 70, nev: '38°', szin: 'amber' },
  { k: 'o', r: true, t: 'szak', a: 'O', b: 'A', szin: 'purple' }, { k: 'o', r: true, t: 'szak', a: 'O', b: 'B', szin: 'purple' },
  { k: 'o', r: true, t: 'szog', c: 'O', a: 'A', b: 'B', r: 44, nev: '76°', ld: 30, szin: 'purple' },
  { k: 'ab', r: true, t: 'szak', a: 'A', b: 'B', szin: 'green' }, { k: 'ab', r: true, t: 'vonas', a: 'O', b: 'A' }, { k: 'ab', r: true, t: 'vonas', a: 'O', b: 'B' },
  { k: 'ab', r: true, t: 'szog', c: 'A', a: 'O', b: 'B', r: 54, nev: '52°', ld: 26, szin: 'green' }, { k: 'ab', r: true, t: 'szog', c: 'B', a: 'A', b: 'O', r: 54, nev: '52°', ld: 26, szin: 'green' },
], 'kör, a C-nél 38 fokos kerületi szög, az O-nál a középponti szög', 540);

// ---- 2. feladat: pizza, 32 cm, 8 szelet ----
const F2 = GR('p', { bb: [-5.2, 5.2, -5.2, 5.4] }, [
  { t: 'kor', c: O, r: 4, szin: '#b98a3a', fill: '#f6d38c', op: 0.8 },
  ...[0, 45, 90, 135].map((f) => ({ t: 'szak', a: p(O, 4, f), b: p(O, 4, f + 180), szin: '#b98a3a', w: 4 })),
  { k: 'd', r: true, t: 'szak', a: p(O, 4, 180), b: p(O, 4, 0), szin: 'purple', w: 7 }, { k: 'd', r: true, t: 'tx', p: [-2, 0], s: 'd = 32 cm', d: [0, 30], szin: 'purple' },
  { k: 'cikk', r: true, t: 'cikk', c: O, r: 4, t1: 45, t2: 90, fill: 'piros' }, { k: 'cikk', r: true, t: 'szog', c: O, a: p(O, 4, 45), b: p(O, 4, 90), r: 46, nev: '45°', szin: 'red' },
  { k: 'cikk', r: true, t: 'tx', p: p(O, 2.4, 90), s: 'r = 16', d: [-56, 0], szin: 'blue' },
  { k: 'iv', r: true, t: 'iv', c: O, r: 4, t1: 45, t2: 90, szin: 'red', w: 11 }, { k: 'iv', r: true, t: 'tx', p: p(O, 4.6, 67.5), s: 'i', szin: 'red' },
], 'kör alakú pizza nyolc szeletre vágva, egy szelet kiemelve', 460);

// ---- 3. feladat: 2020. okt. 14. (BC = 40, AB = 41) ----
const C3 = [-20.5 + 9 * 9 / 41, 9 * 40 / 41];
const F3 = GR('k', { bb: [-24.6, 24.6, -22.4, 22.4], P: { O, A: [-20.5, 0], B: [20.5, 0], C: C3 } }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.3, szin: 'blue' }, { t: 'derek', c: 'C', a: 'A', b: 'B', szin: 'red', m: 24 },
  { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' }, { t: 'pont', p: 'C', nev: 'C', d: 'f' },
  { t: 'tx', p: K.kozep(C3, [20.5, 0]), s: '40', d: [10, -26] }, { t: 'tx', p: K.kozep(C3, [-20.5, 0]), s: '9', d: [-24, -4] },
  { k: 'o', r: true, t: 'pont', p: 'O', nev: 'O', d: 'l', szin: 'purple' }, { k: 'o', r: true, t: 'vonas', a: 'A', b: 'O' }, { k: 'o', r: true, t: 'vonas', a: 'O', b: 'B' },
  { k: 'o', r: true, t: 'tx', p: [10.25, 0], s: '41', d: [0, 28], szin: 'purple' },
  { k: 'kor', r: true, t: 'kor', c: O, r: 20.5, szin: 'red', w: 6 },
], 'derékszögű háromszög a 41 cm-es átfogó fölé írt körben', 500);

// ---- 4. feladat: ablaktörlő ----
const F4 = GR('w', { bb: [-6.9, 6.9, -1.3, 6.9] }, [
  { k: 'gy', r: true, t: 'gyuru', c: O, R: 6, r: 1.5, t1: 30, t2: 150, fill: 'kek', szin: 'blue' },
  { t: 'szak', a: O, b: p(O, 6, 30), szin: 'ink', w: 4 }, { t: 'szak', a: p(O, 1.5, 30), b: p(O, 6, 30), szin: 'ink', w: 11 },
  { t: 'pont', p: O, nev: 'O', d: 'l' },
  { t: 'tx', p: p(O, 3.8, 30), s: '45 cm', d: [40, 30], szin: 'ink' },
  { k: 'm', r: true, t: 'tx', p: p(O, 0.75, 30), s: '15', d: [26, 26], szin: 'blue' }, { k: 'm', r: true, t: 'tx', p: p(O, 6, 30), s: 'R = 60', d: [-24, -32], szin: 'red' },
  { k: 'm2', r: true, t: 'szak', a: O, b: p(O, 6, 150), szin: 'ink', w: 4, szagg: true }, { k: 'm2', r: true, t: 'szak', a: p(O, 1.5, 150), b: p(O, 6, 150), szin: 'szurke', w: 11, szagg: '6 8' },
  { k: 'm2', r: true, t: 'szog', c: O, a: p(O, 1, 30), b: p(O, 1, 150), r: 40, nev: '120°', ld: 26, szin: 'purple' },
], 'ablaktörlő: a lapát 120 fokot fordul, egy körgyűrűcikket töröl le', 600);

// ---- 5. feladat: 2021. máj. 18. d) ----
const KLM = { K: [-1, 5], L: [1, 1], M: [5, 3], F: [2, 4] };
const F5 = GR('m', { bb: [-2.2, 6.6, -0.9, 7.9], P: KLM }, [
  ...K.racs(-2, 6, -0.6, 7.4, { szamok: [[1, 0, '1'], [5, 0, '5'], [0, 1, '1'], [0, 5, '5']] }),
  { t: 'sokszog', p: ['K', 'L', 'M'], fill: 'kek', op: 0.3, szin: 'blue' },
  { t: 'pont', p: 'K', nev: 'K', d: 'b' }, { t: 'pont', p: 'L', nev: 'L', d: 'l' }, { t: 'pont', p: 'M', nev: 'M', d: 'j' },
  { k: 'd', r: true, t: 'derek', c: 'L', a: 'K', b: 'M', szin: 'red', m: 22 },
  { k: 'f', r: true, t: 'pont', p: 'F', nev: 'F(2; 4)', d: 'f', szin: 'purple', m: 32 }, { k: 'f', r: true, t: 'vonas', a: 'K', b: 'F' }, { k: 'f', r: true, t: 'vonas', a: 'F', b: 'M' },
  { k: 'kor', r: true, t: 'kor', c: 'F', r: Math.sqrt(10), szin: 'red' }, { k: 'kor', r: true, t: 'szak', a: 'F', b: 'M', szin: 'red', szagg: true },
], 'koordináta-rendszer, K, L, M háromszög, a KM átfogó fölé írt kör', 520);

// ---- 6. feladat: 2026. okt. 16. c) ----
const F6 = GR('o', { bb: [-1.9, 10.1, -2.6, 8.8], P: { O, A: [8, 0], B: [0, 6], F: [4, 3] } }, [
  ...K.racs(-1, 9, -2, 8, { szamok: [[4, 0, '4'], [8, 0, '8'], [0, 3, '3'], [0, 6, '6']] }),
  { t: 'sokszog', p: ['O', 'A', 'B'], fill: 'kek', op: 0.3, szin: 'blue' }, { t: 'derek', c: 'O', a: 'A', b: 'B', szin: 'red', m: 22 },
  { t: 'pont', p: 'O', nev: 'O', d: 'lb' }, { t: 'pont', p: 'A', nev: 'A', d: 'l' }, { t: 'pont', p: 'B', nev: 'B', d: 'b' },
  { k: 'f', r: true, t: 'pont', p: 'F', nev: 'F(4; 3)', d: 'fj', szin: 'purple', m: 32 }, { k: 'f', r: true, t: 'vonas', a: 'A', b: 'F' }, { k: 'f', r: true, t: 'vonas', a: 'F', b: 'B' },
  { k: 'kor', r: true, t: 'kor', c: 'F', r: 5, szin: 'red' }, { k: 'kor', r: true, t: 'szak', a: 'F', b: 'O', szin: 'red', szagg: true },
], 'koordináta-rendszer, az O, A, B derékszögű háromszög és köré írt köre', 540);

// ---- 7. feladat: érintőszakasz (r = 10, OP = 26) ----
const T1 = [100 / 26, 240 / 26], T2 = [100 / 26, -240 / 26], FF = [100 / 26, 0];
const F7 = GR('e', { bb: [-11.2, 29.6, -13, 13], P: { O, P: [26, 0], T1, T2, F: FF } }, [
  { t: 'kor', c: O, r: 10, szin: 'blue' }, { t: 'pont', p: 'O', nev: 'O', d: 'b' }, { t: 'pont', p: 'P', nev: 'P', d: 'j' },
  { t: 'szak', a: 'P', b: 'T1', ki: [0, 3], szin: 'amber' }, { t: 'szak', a: 'P', b: 'T2', ki: [0, 3], szin: 'amber' },
  { t: 'pont', p: 'T1', nev: 'T₁', d: 'f' }, { t: 'pont', p: 'T2', nev: 'T₂', d: 'l' },
  { k: 'r', r: true, t: 'szak', a: 'O', b: 'T1', szin: 'red' }, { k: 'r', r: true, t: 'derek', c: 'T1', a: 'O', b: 'P' }, { k: 'r', r: true, t: 'tx', p: K.kozep(O, T1), s: '10', d: [-28, 0], szin: 'red' },
  { k: 'r', r: true, t: 'szak', a: 'O', b: 'P', szagg: true }, { k: 'r', r: true, t: 'tx', p: [15, 0], s: '26', d: [0, 26] },
  { k: 'pt', r: true, t: 'tx', p: K.kozep([26, 0], T1), s: '24', d: [14, -26], szin: 'amber' },
  { k: 'h', r: true, t: 'szak', a: 'T1', b: 'T2', szin: 'purple', w: 6 }, { k: 'h', r: true, t: 'pont', p: 'F', nev: 'F', d: 'lj', szin: 'purple' },
  { k: 'h', r: true, t: 'derek', c: 'F', a: 'T1', b: 'P' }, { k: 'h', r: true, t: 'tx', p: K.kozep(FF, T1), s: 'x', d: [24, 0], szin: 'purple' },
], 'kör, a külső P pontból húzott két érintő, az érintési pontokat összekötő húr', 620);

// ---- 8. feladat: 2026. máj. 16. d) – a világítótorony ----
const X1 = [-Math.sqrt(891), 0], X2 = [Math.sqrt(891), 0], LT = [0, -3];
const segPts = Array.from({ length: 61 }, (_, i) => p(LT, 30, 5.739 + (168.522 * i) / 60));
const F8 = GR('l', { bb: [-33.5, 33.5, -34, 31.5], P: { L: LT, X1, X2, M: [0, 0], H: [0, 27] } }, [
  { t: 'sokszog', p: [[-33.5, 0], [33.5, 0], [33.5, 31.5], [-33.5, 31.5]], fill: 'kek', op: 0.35, szin: false },
  { t: 'sokszog', p: [[-33.5, 0], [33.5, 0], [33.5, -34], [-33.5, -34]], fill: 'zold', op: 0.35, szin: false },
  { t: 'szak', a: [-33.5, 0], b: [33.5, 0], szin: '#2f7d4f', w: 6 }, { t: 'tx', p: [-21, 0], s: 'tengerpart', d: [0, 26], m: 28, szin: '#2f7d4f' },
  { t: 'tx', p: [-21, 22], s: 'tenger', m: 30, szin: 'blue' }, { t: 'pont', p: 'L', nev: 'torony', d: 'l', szin: 'red', m: 30 },
  { k: 'kor', r: true, t: 'kor', c: 'L', r: 30, szin: 'red', szagg: true, w: 4 },
  { k: 'sz', r: true, t: 'sokszog', p: segPts, fill: 'sarga', op: 0.85, szin: 'amber' },
  { k: 'tav', r: true, t: 'szak', a: 'L', b: 'M', szin: 'purple', w: 6 }, { k: 'tav', r: true, t: 'tx', p: [0, -1.5], s: '3', d: [22, 0], szin: 'purple' },
  { k: 'tav', r: true, t: 'szak', a: 'M', b: 'H', szin: 'purple', szagg: true }, { k: 'tav', r: true, t: 'tx', p: [0, 15], s: 'm = 27', d: [56, 0], szin: 'purple' },
  { k: 'sug', r: true, t: 'szak', a: 'L', b: 'X1', szin: 'red' }, { k: 'sug', r: true, t: 'szak', a: 'L', b: 'X2', szin: 'red' },
  { k: 'sug', r: true, t: 'tx', p: K.kozep(LT, X2), s: '30', d: [6, 24], szin: 'red' },
  { k: 'szog', r: true, t: 'szog', c: 'L', a: 'M', b: 'X2', r: 46, nev: 'α', ld: 18, szin: 'blue' },
], 'a parttól 3 km-re álló torony 30 km sugarú fénykörének tengeri része egy körszelet', 520);

module.exports = {
  id: 'erettsegi_11_4_kor_feladatmegoldas',
  course: 'Érettségi · 11. Síkgeometria',
  lesson: 'Kör – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted a kör tételeit. Most nyolc feladaton gyakorolunk, ebből négy igazi érettségi feladat, összesen 22 pontért.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy kerékpár kereke 70 centi átmérőjű. Hányat fordul a kerék, amíg 1 kilométert tekersz?',
      show: [{ t: 'emoji', e: '🚲', at: 0.15 }, { t: 'iras', text: 'd = 70 cm,  1 km = hány fordulat?', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ a második feladat után megkapod. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz kerületi szög, pizzaszelet, köré írt kör, ablaktörlő, két koordinátás feladat, érintő és egy világítótorony.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Kerületi szög, pizzaszelet', szo: 'pizzaszelet' }, { html: 'Köré írt kör, ablaktörlő', szo: 'ablaktörlő' },
        { html: 'Koordinátás feladatok', szo: 'koordinátás' }, { html: 'Érintő, világítótorony', szo: 'világítótorony' }] } },
    { say: 'Papírt, ceruzát, körzőt elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 11. Síkgeometria · 11.4', title: 'Kör – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Kerületi szögből a középponti', steps: [
      KARTYA('Az első egy bemelegítő gyakorló feladat. Egy O középpontú kör A, B, C pontjaira az A, C, B kerületi szög 38 fok, és O a háromszög belsejében van. Mekkora az A, O, B szög? Mekkorák az O, A, B háromszög szögei?',
        1, 1, GY, null, 'Az O középpontú kör A, B, C pontjaira ∠ACB = 38°, és O az ABC háromszög belsejében van.\na) Mekkora az AOB szög?\nb) Mekkorák az OAB háromszög szögei?'),
      { say: 'Az ötlet: a C-nél lévő szög és az O-nál lévő szög ugyanarra az AB ívre néz. Akkor a középponti a kétszerese.', show: sor('blue', '💡', 'ugyanarra az AB ívre néznek ⟶ középponti = 2 · kerületi') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: szögek a körben', steps: [
      { say: 'Rajzold meg az ábrát! A C-nél 38 fokos kerületi szög, a hozzá tartozó ív pirossal.', show: [F1, sor('blue', '1', 'ábra: ∠ACB = 38°, az AB ív kiemelve')] },
      { say: 'A középponti szög a kétszerese: 76 fok.', show: [cs('a', { mutat: ['o'] }), sor('purple', '2', '∠AOB = 2 · 38° = <b>76°</b>')] },
      { say: 'Az O, A, B háromszögben O, A és O, B is sugár, tehát egyenlő szárú. Az alapon fekvő két szög egyenlő, legyen mindkettő x. A szögek összege: 2x plusz 76 egyenlő 180.',
        show: [cs('a', { mutat: ['ab'] }), sor('green', '3', 'OA = OB ⟶ egyenlő szárú'), lev('2x + 76°', '180°', '− 76°')] },
      { say: 'Kivonok 76-ot: 2x egyenlő 104. Osztok 2-vel: x egyenlő 52 fok.', show: [lev('2x', '104°', ': 2'), lev('x', '52°')] },
      { say: 'Az O, A, B háromszög szögei tehát 76, 52 és 52 fok.', show: valasz('a) ∠AOB = <b>76°</b>      b) <b>76°, 52°, 52°</b>') },
      { say: 'Ellenőrzés: 76 plusz 52 plusz 52 az 180. A tipikus hiba itt a 19 fok: aki felezi a kerületi szöget, felcserélte a kettőt.', show: [ELL('76° + 52° + 52° = 180° ✓'), jegyzet('19°? A kerületi a kisebb: a középponti a <b>kétszerese</b>!')] },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Egy szelet pizza', steps: [
      KARTYA('A második is gyakorló feladat. Egy 32 centi átmérőjű, kör alakú pizzát 8 egyforma szeletre vágunk. Mekkora egy szelet területe, és mekkora a kerülete? Két tizedesjegyre kerekíts!',
        2, 1, GY, null, 'Egy 32 cm átmérőjű, kör alakú pizzát 8 egyforma szeletre vágunk.\nMekkora egy szelet területe és kerülete? (Két tizedesjegyre kerekíts!)'),
      { say: 'Az első lépés: írd ki a sugarat! Az átmérő 32, tehát a sugár 16 centi. Egy szelet a pizza nyolcada, egy 45 fokos körcikk.', show: sor('blue', '💡', 'd = 32 cm ⟶ <b>r = 16 cm</b>;   egy szelet: 360° : 8 = 45°-os körcikk') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: körcikk területe és kerülete', steps: [
      { say: 'Az ábrán a 32 centi az átmérő, a sugár ennek a fele. Egy szelet egy 45 fokos körcikk.', show: [F2, cs('p', { mutat: ['d', 'cikk'] }), sor('blue', '1', 'r = 16 cm,   α = 45° = a kör nyolcada')] },
      { say: 'A szelet területe a teljes pizza nyolcada: 16 négyzet pí per 8. A 256 nyolcada 32, tehát 32 pí, körülbelül 100,53 négyzetcenti.', show: [lev('T', tort(`${N(16)}π`, 8)), lev('T', '32π', `≈ 100,53 ${CM2}`)] },
      { say: 'Az ív a kerület nyolcada: 32 pí per 8, az 4 pí, körülbelül 12,57 centi.', show: [cs('p', { mutat: ['iv'] }), lev('i', tort('2 · 16π', 8), null, { uj: true }), lev('i', '4π', '≈ 12,57 cm')] },
      { say: 'A szelet kerülete: az ív plusz a két vágás, vagyis a két sugár. 4 pí plusz 32, körülbelül 44,57 centi.', show: [lev('K', 'i + 2r', null, { uj: true }), lev('K', '4π + 32', '≈ 44,57 cm'), valasz(`T ≈ <b>100,53 ${CM2}</b>,   K ≈ <b>44,57 cm</b>`)] },
      { say: 'Két csapda: aki 32-vel számol sugárként, négyszer akkora területet kap. Aki a kerülethez csak az ívet adja meg, lehagyja a két vágási élt.', show: jegyzet('Átmérő ≠ sugár!   A szelet kerülete: ív + 2 sugár.') },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a bicikli kereke', steps: [
      { say: 'És itt a videó eleji kérdés! Egy 70 centi átmérőjű kerék hányat fordul 1 kilométeren?', show: sor('blue', '❓', 'd = 70 cm,   út: 1 km = 100 000 cm') },
      { say: 'Egy fordulat alatt a kerék a saját kerületével gurul előre: ez átmérő szorozva pível, 70 pí, körülbelül 219,9 centi.', show: sor('purple', '1', 'egy fordulat = a kerület:   K = d · π = 70π ≈ 219,9 cm') },
      { say: 'Legyen a fordulatok száma x. Az x fordulat alatt megtett út x-szer 70 pí, ez egyenlő az 1 kilométerrel, vagyis 100 ezer centivel.', show: lev('x · 70π', '100 000', ': 70π') },
      { say: 'Osztok 70 píval: x körülbelül 454,7. Tehát nagyjából 455 fordulat.', show: [lev('x', '454,7', null, { jel: '≈' }), valasz('kb. <b>455 fordulat</b>')] },
      { say: 'Vedd észre: itt is az átmérővel számoltunk, csak most a kerületképletben, ahol d szorozva pí éppen jó. Mindig nézd meg, melyik adat van meg!', show: jegyzet('K = 2rπ = dπ – itt az átmérő a kényelmes.') },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Derékszögű háromszög köré írt köre', steps: [
      KARTYA('A harmadik 2020 októberéből, 4 pontért. Az A, B, C derékszögű háromszög B, C befogója 40 centi, az A, B átfogója 41 centi. Mekkora a háromszög köré írt kör kerülete? Egész centire kerekíts!',
        3, 1, '2020. október · II. rész, 14. c)', 4, 'Az ABC derékszögű háromszög BC befogójának hossza 40 cm, AB átfogójának hossza 41 cm.\nc) Mekkora a háromszög köré írt kör kerülete? Válaszát egész centiméterre kerekítve adja meg!'),
      { say: 'Az ötlet: derékszögű háromszög, köré írt kör. Ez a Thalész-tétel megfordítása! Az a) részben a harmadik oldalt, 9 centit, a 11.2-es videóban már kiszámoltuk, de ide nem is kell.', show: sor('blue', '💡', 'derékszögű háromszög köré írt köre ⟶ <b>Thalész</b>   (AC = 9 cm: 11.2)') },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: az átfogó az átmérő', steps: [
      { say: 'Az ábrán a derékszög a C-nél van, az A, B az átfogó.', show: [F3, sor('blue', '1', 'ábra: ∠ACB = 90°,   AB = 41 cm')] },
      { say: 'A Thalész-tétel megfordítása miatt a köré írt kör középpontja az átfogó felezőpontja. Ezt írd is le: ezért jár az első pont!', show: [cs('k', { mutat: ['o', 'kor'] }), sor('purple', '2', 'Thalész megfordítása: a középpont az AB felezőpontja')] },
      { say: 'Tehát a kör átmérője maga az átfogó: 41 centi. A kerület átmérő szorozva pível: 41 pí, körülbelül 128,8, egészre kerekítve 129 centi.', show: [sor('green', '3', 'átmérő: d = AB = 41 cm'), lev('K', 'd · π'), lev('K', '41π', '≈ 128,8 cm'), valasz('K ≈ <b>129 cm</b>')] },
      { say: 'A pontozás: a Thalész-gondolat 1, az átmérő 1, a kerület képlete 1, és a helyes kerekítés 1 pont. Ha nem kerekítesz, vagy rosszul, az utolsó pont elvész!', show: telj(pontok('középpont = az átfogó felezőpontja: 1 + d = 41: 1 + K = 41π: 1 + ≈ 129 cm (kerekítés): 1')) },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Mennyit töröl az ablaktörlő?', steps: [
      KARTYA('A negyedik gyakorló feladat. Egy autó ablaktörlőjének karja 60 centi hosszú, a gumilapát a kar külső 45 centijén van. A kar 120 fokos szögben fordul el. Mekkora területet töröl le a lapát? Egész négyzetcentire kerekíts!',
        4, 2, GY, null, 'Egy autó ablaktörlőjének karja 60 cm hosszú; a gumilapát a kar külső 45 cm-es szakaszán van. A kar egy mozdulattal 120°-os szögben fordul el.\nMekkora területet töröl le a lapát? (Egész cm²-re kerekíts!)'),
      { say: 'Az ötlet: a lapát belső vége 60 mínusz 45, vagyis 15 centire van a forgásponttól. A letörölt rész egy körgyűrűcikk.', show: sor('blue', '💡', 'R = 60 cm,   r = 60 − 45 = 15 cm,   α = 120° ⟶ körgyűrűcikk') },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: körgyűrűcikk', steps: [
      { say: 'Az ábrán a kar az O pont körül fordul. A lapát egy 120 fokos körgyűrűcikket söpör végig.', show: [F4, cs('w', { mutat: ['m2', 'gy', 'm'] }), sor('blue', '1', 'ábra: O forgáspont, R = 60, r = 15, α = 120°')] },
      { say: 'A teljes körgyűrű területe pí szorozva 60 négyzet mínusz 15 négyzettel: 3600 mínusz 225, az 3375 pí.', show: [SZ(180, 340)('T<sub>gyűrű</sub>', `π(${N(60)} − ${N(15)})`), SZ(180, 340)('T<sub>gyűrű</sub>', '3375π')] },
      { say: 'A 120 fok a teljes kör harmada, ezért a letörölt rész a gyűrű harmada: 1125 pí, körülbelül 3534 négyzetcenti. Ez nagyjából 0,35 négyzetméter.', show: [SZ(180, 340)('T', `${tort('120°', '360°')} · 3375π`, null, { uj: true }), SZ(180, 340)('T', '1125π', `≈ 3534,3 ${CM2}`), valasz(`T ≈ <b>3534 ${CM2}</b>   (≈ 0,35 m²)`)] },
      { say: 'Ellenőrzés: egy 60 centis teljes körcikk 3770 négyzetcenti lenne, a lapát nélküli belső rész 236. A különbség 3534. Stimmel!', show: ELL(`${tort(1, 3)} · 3600π − ${tort(1, 3)} · 225π ≈ 3769,9 − 235,6 = 3534,3 ✓`) },
      { say: 'A tipikus hiba: 45 centivel mint sugárral számolni. A 45 a lapát hossza, a sugarak a forgásponttól mért távolságok!', show: jegyzet('A sugár mindig a <b>középponttól</b> mért távolság: 60 és 15, nem 45.') },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Koordinátás háromszög köré írt köre', steps: [
      KARTYA('Az ötödik 2021 májusából, 5 pontért. Egy háromszög csúcsai: K mínusz 1; 5, L 1; 1, M 5; 3. A c) részben igazolták, hogy az L-nél lévő szög derékszög. A d) rész: írd fel a háromszög körülírt körének az egyenletét!',
        5, 2, '2021. május · II. rész, 18. d)', 5, 'Egy háromszög csúcsai: K(–1; 5), L(1; 1), M(5; 3).\nc) Igazolja, hogy a háromszög L-nél lévő szöge derékszög!\nd) Írja fel a háromszög körülírt körének az egyenletét!'),
      { say: 'Az ötlet: derékszögű háromszög, tehát Thalész! A középpont a K, M átfogó felezőpontja, a sugár az átfogó fele. A kör egyenletéhez ez a két adat kell.', show: sor('blue', '💡', 'derékszög L-nél ⟶ középpont: a KM felezőpontja, sugár: KM / 2') },
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: középpont és sugár', steps: [
      { say: 'A c) rész gyors ellenőrzése: L, K négyzete 20, L, M négyzete 20, K, M négyzete 40. A 20 plusz 20 éppen 40, tehát a Pitagorasz-tétel megfordítása miatt az L-nél derékszög van.',
        show: [F5, cs('m', { mutat: ['d'] }), sor('blue', '1', `${N('LK')} = 4 + 16 = 20,   ${N('LM')} = 16 + 4 = 20,   ${N('KM')} = 36 + 4 = 40 ✓`)] },
      { say: 'Thalész miatt a középpont a K, M felezőpontja: mínusz 1 plusz 5 per 2 az 2, 5 plusz 3 per 2 az 4. A középpont F 2; 4.',
        show: [cs('m', { mutat: ['f'] }), sor('purple', '2', `F = (${tort('−1 + 5', 2)}; ${tort('5 + 3', 2)}) = (2; 4)`)] },
      { say: 'A sugár a K, M fele. Négyzetre emelem: r négyzet egyenlő K, M négyzet per 4, vagyis 40 per 4, az 10. A sugár gyök 10.',
        show: [cs('m', { mutat: ['kor'] }), lev('r', tort('KM', 2), 'négyzetre emelés'), lev(N('r'), `${tort(N('KM'), 4)} = ${tort(40, 4)}`), lev(N('r'), '10', '√'), lev('r', '√10')] },
      { say: 'A kör egyenlete: x mínusz 2 a négyzeten, plusz y mínusz 4 a négyzeten, egyenlő 10. A kör egyenletét a koordinátageometria témakörében részletesen is átnézzük.',
        show: valasz(`(x − 2)<sup>2</sup> + (y − 4)<sup>2</sup> = <b>10</b>`) },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: ellenőrzés és pontozás', steps: [
      { say: 'Ellenőrzés: mindhárom csúcsnak rajta kell lennie a körön. Az L pontra: 1 mínusz 2 a négyzeten 1, 1 mínusz 4 a négyzeten 9, összesen 10. Stimmel!', show: ELL('L(1; 1): (1 − 2)² + (1 − 4)² = 1 + 9 = 10 ✓      K: 9 + 1 = 10 ✓      M: 9 + 1 = 10 ✓') },
      { say: 'A pontozás: a Thalész-gondolat 1, a középpont 1, a sugár 1, és a kör egyenlete 2 pont.', show: telj(pontok('Thalész: középpont = átfogó felezőpontja, r = átfogó fele: 1 + F(2; 4): 1 + r = √10: 1 + egyenlet: 2')) },
      { say: 'A tipikus hiba: a jobb oldalra gyök 10 kerül r négyzet helyett. Az egyenletben a sugár négyzete áll, itt 10.', show: jegyzet('A jobb oldalon <b>r²</b> áll: 10, nem √10!') },
    ] },
    // 14
    { kicker: '6. feladat', title: 'Háromszög az origóban', steps: [
      KARTYA('A hatodik 2026 októberéből, 6 pontért. Az A, B, O háromszög csúcsai: A 8; 0, B 0; 6, az O csúcs pedig az origó. Írd fel az O, A, B háromszög köré írt kör egyenletét!',
        6, 2, '2026. október · II. rész, 16. c)', 6, 'Az ABO háromszög csúcsai a koordináta-rendszerben: A(8; 0), B(0; 6), az O csúcs pedig az origó.\nc) Írja fel az OAB háromszög köré írt kör egyenletét!'),
      { say: 'Az ötlet: a két tengely merőleges, ezért az O-nál derékszög van. Itt az átfogó az A, B szakasz.', show: sor('blue', '💡', 'a tengelyek merőlegesek ⟶ ∠AOB = 90° ⟶ Thalész') },
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: kör az átfogó fölött', steps: [
      { say: 'Az ábrán a derékszög az origónál van. A Thalész-tétel megfordítása miatt a köré írt kör középpontja az A, B átfogó felezőpontja: 4; 3.',
        show: [F6, cs('o', { mutat: ['f'] }), sor('purple', '1', `F = (${tort('8 + 0', 2)}; ${tort('0 + 6', 2)}) = (4; 3)`)] },
      { say: 'Az átfogó Pitagorasz-tétellel: 8 négyzet plusz 6 négyzet egyenlő AB négyzet, vagyis 100 egyenlő AB négyzet. Gyököt vonok: AB egyenlő 10. A sugár ennek a fele, 5.',
        show: [cs('o', { mutat: ['kor'] }), lev(`${N(8)} + ${N(6)}`, N('AB')), lev('100', N('AB'), '√'), lev('10', 'AB', 'r = 10 : 2 = 5')] },
      { say: 'A kör egyenlete: x mínusz 4 a négyzeten, plusz y mínusz 3 a négyzeten, egyenlő 25.', show: valasz('(x − 4)<sup>2</sup> + (y − 3)<sup>2</sup> = <b>25</b>') },
      { say: 'Ellenőrzés az origóval: 16 plusz 9 az 25. Az origó is a körön van, ahogy kell!', show: ELL('O(0; 0): (0 − 4)² + (0 − 3)² = 16 + 9 = 25 ✓') },
      { say: 'A pontozás: a Thalész-gondolat 1, a középpont 1, az átfogó 1, a sugár 1, az egyenlet 2 pont. Az útmutató a másik utat is elfogadja: a befogók felezőmerőlegesei x egyenlő 4 és y egyenlő 3, ezek metszéspontja is a 4; 3.',
        show: telj(pontok('Thalész: 1 + F(4; 3): 1 + AB = 10: 1 + r = 5: 1 + egyenlet: 2      (vagy: felezőmerőlegesek x = 4, y = 3)')) },
    ] },
    // 16
    { kicker: '7. feladat', title: 'Két érintő és a húr', steps: [
      KARTYA('A hetedik gyakorló feladat. Egy 10 centi sugarú kör O középpontjától 26 centire van a P pont. P-ből két érintőt húzunk a körhöz, az érintési pontok T1 és T2. Milyen hosszú a P, T1 érintőszakasz? Milyen hosszú a T1, T2 húr?',
        7, 2, GY, null, 'Egy 10 cm sugarú kör O középpontjától 26 cm-re van a P pont. P-ből két érintőt húzunk a körhöz, az érintési pontok T₁ és T₂.\na) Milyen hosszú a PT₁ érintőszakasz?\nb) Milyen hosszú a T₁T₂ húr? (Két tizedesjegyre kerekíts!)'),
      { say: 'Az ötlet: az érintő merőleges az érintési sugárra, így O, T1, P derékszögű háromszög. A húr fele ennek a háromszögnek az átfogóhoz tartozó magassága.', show: sor('blue', '💡', 'OT₁ ⊥ PT₁ ⟶ derékszögű háromszög;   T₁T₂ / 2 = az átfogóhoz tartozó magasság') },
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: az érintőszakasz', steps: [
      { say: 'Rajzold be az érintési sugarat! A derékszögű háromszög átfogója az O, P, 26 centi.', show: [F7, cs('e', { mutat: ['r'] }), sor('blue', '1', 'OT₁ = 10,   OP = 26,   ∠OT₁P = 90°')] },
      { say: 'Az érintőszakasz Pitagorasz-tétellel: PT egy négyzet plusz 10 négyzet egyenlő 26 négyzet. A négyzetek: 100 és 676.',
        show: [lev(`PT₁² + ${N(10)}`, N(26)), lev('PT₁² + 100', '676', '− 100')] },
      { say: 'Kivonok 100-at: PT egy négyzet egyenlő 576. Gyököt vonok: az érintőszakasz 24 centi.',
        show: [lev('PT₁²', '576', '√'), lev('PT₁', '24'), cs('e', { mutat: ['pt'] }), valasz('a) PT₁ = <b>24 cm</b>')] },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: a húr, terület kétféleképpen', steps: [
      { say: 'A T1, T2 húr merőleges az O, P egyenesre, és az F pontban metszi, ami a húr felezőpontja. A fele, T1, F, a derékszögű háromszög magassága. Legyen ez x.', show: [F7, cs('e', { mutat: ['r', 'pt', 'h'] }), sor('purple', 'b', 'T₁F = x: a magasság az OP átfogóhoz')] },
      { say: 'A háromszög területét kétféleképpen írjuk fel: a magassággal 26-szor x per 2, a befogókkal 10-szer 24 per 2. Szorzok 2-vel: 26x egyenlő 240.',
        show: [lev(tort('26 · x', 2), tort('10 · 24', 2), '· 2'), lev('26x', '240', ': 26')] },
      { say: 'Osztok 26-tal: x körülbelül 9,23. A húr ennek a kétszerese: körülbelül 18,46 centi.', show: [lev('x', '9,23', '· 2', { jel: '≈' }), lev('2x', '18,46', null, { jel: '≈' }), valasz('b) T₁T₂ = 2x ≈ <b>18,46 cm</b>')] },
    ] },
    // 19
    { kicker: '8. feladat', title: 'A világítótorony fénye', steps: [
      KARTYA('A nyolcadik 2026 májusából, 7 pontért. Egy világítótorony a tengerparttól 3 kilométerre van a szárazföld belseje felé. A fénye 30 kilométerig látható. Mekkora az a terület a tengeren, ahonnan a torony fénye látható? A Föld görbületétől tekintsünk el, a partot vegyük egyenesnek.',
        8, 3, '2026. május · II. rész, 16. d)', 7, 'Az Ír-tengerhez közeli Bidston Lighthouse nevű világítótorony a tengerparttól 3 km-re található a szárazföld belseje felé (a valaha működő világítótornyok közül ez található a legmesszebb a tengertől). A világítótorony fénye jó látási viszonyok között kb. 30 km-ig látható.\nd) Határozza meg annak a területnek a nagyságát a tengeren, ahonnan – jó látási viszonyok között – egy, a tengerparttól 3 km-re található világítótorony fénye látható! (A Föld görbületétől tekintsünk el. A tengerpartot – jó közelítéssel – tekinthetjük egyenesnek.)'),
      { say: 'Az ötlet: a fény egy 30 kilométer sugarú körlapon látszik. Ebből a part egyenese levág egy darabot: a tengeri rész egy körszelet. A körszelet területe a körcikk mínusz a háromszög.', show: sor('blue', '💡', 'fénykör: r = 30 km;   a tengeri rész <b>körszelet</b> = körcikk − háromszög') },
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: ábra és középponti szög', steps: [
      { say: 'Az ábra pontot ér! A torony 3 kilométerre van a parttól, a 30 kilométeres fénykörből a part fölötti rész kell. Ennek a magassága 30 mínusz 3, vagyis 27 kilométer.',
        show: [F8, cs('l', { mutat: ['kor', 'sz', 'tav'] }), sor('blue', '1', 'körszelet: r = 30 km,   m = 30 − 3 = 27 km')] },
      { say: 'Kösd össze a tornyot a part és a kör két metszéspontjával! A torony, a part legközelebbi pontja és egy metszéspont derékszögű háromszöget alkot.',
        show: [cs('l', { mutat: ['sug', 'szog'] }), sor('purple', '2', 'derékszögű háromszög: befogó 3 km, átfogó 30 km')] },
      { say: 'A középponti szög fele legyen alfa. A derékszögű háromszögben koszinusz alfa egyenlő 3 per 30, vagyis 0,1. Ebből alfa körülbelül 84,26 fok, a középponti szög ennek a kétszerese, körülbelül 168,5 fok.',
        show: [lev('cos α', `${tort(3, 30)} = 0,1`), lev('α', '84,26°', '· 2', { jel: '≈' }), lev('2α', '168,5°', 'középponti szög', { jel: '≈' })] },
      { say: 'A szögfüggvényt a 12. témakörben, a trigonometriánál részletesen átnézzük. Itt elég ennyi: a szomszédos befogó osztva az átfogóval.', show: jegyzet('cos α = szomszédos befogó : átfogó (12. témakör)') },
    ] },
    // 21
    { kicker: '8. feladat', title: '8. megoldás: a körcikk és a háromszög', steps: [
      { say: 'A körcikk területe: 168,5 per 360, szorozva 30 négyzet pível. Ez körülbelül 1323,4 négyzetkilométer.', show: [F8, cs('l', { mutat: ['kor', 'sz', 'tav', 'sug', 'szog'] }), SZ(200, 330)('T<sub>cikk</sub>', `${tort('168,5°', '360°')} · ${N(30)}π`), SZ(200, 330)('T<sub>cikk</sub>', '1323,4', KM2, { jel: '≈' })] },
      { say: 'A háromszög alapja a húr, legyen a fele x. Pitagorasz-tétel: x négyzet plusz 3 négyzet egyenlő 30 négyzet. Kivonok 9-et: x négyzet egyenlő 891. Gyököt vonok: x körülbelül 29,85, a teljes húr 59,7 kilométer.',
        show: [SZ(200, 330)(`${N('x')} + ${N(3)}`, N(30), '− 9', { uj: true }), SZ(200, 330)(N('x'), '891', '√'), SZ(200, 330)('x', '29,85', 'húr: 2x ≈ 59,7', { jel: '≈' })] },
      { say: 'A háromszög magassága 3, tehát a területe 59,7-szer 3 per 2, körülbelül 89,5 négyzetkilométer.', show: [SZ(200, 330)('T<sub>háromszög</sub>', tort('59,7 · 3', 2), null, { uj: true }), SZ(200, 330)('T<sub>háromszög</sub>', '89,5', KM2, { jel: '≈' })] },
    ] },
    // 22
    { kicker: '8. feladat', title: '8. megoldás: a körszelet területe', steps: [
      { say: 'A körszelet a kettő különbsége: 1323,4 mínusz 89,5, körülbelül 1234 négyzetkilométer. Az útmutató szinusszal 89,7-et kap a háromszögre, és 1233,7-et a végén. A kerekítés miatti kis eltérés nem baj.',
        show: [lev('T', 'T<sub>cikk</sub> − T<sub>háromszög</sub>'), lev('T', '1323,4 − 89,5', null, { jel: '≈' }), lev('T', `1234 ${KM2}`, null, { jel: '≈' }), valasz(`A tengeri terület kb. <b>1234 ${KM2}</b>   (az útmutatóban 1233,7)`)] },
      { say: 'A pontozás: a jó ábra 1, a körszelet felismerése 1, a koszinusz 1, a középponti szög 1, a körcikk 1, a háromszög 1, a végeredmény 1 pont.', show: telj(pontok('ábra: 1 + körszelet (r = 30, m = 27): 1 + cos α = 0,1: 1 + 2α ≈ 168,5°: 1 + körcikk: 1 + háromszög: 1 + ≈ 1234 km²: 1')) },
      { say: 'A tipikus hiba: a teljes fél kört veszik, 1414 négyzetkilométert. A torony nem a parton áll, a part 3 kilométerrel levág belőle!', show: jegyzet('Nem félkör (450π ≈ 1414 km²): a torony 3 km-re van a parttól!') },
    ] },
    // 23
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Mindig ábrával kezdj: a kör, a középpont, a sugarak. Az útmutató az ábráért is pontot ad.', show: sor('blue', '1', 'ábra: kör, középpont, sugarak – <b>pontot ér</b>') },
      { say: 'Ha derékszögű háromszöget látsz és kört, gondolj Thalészra: a középpont az átfogó felezőpontja. Ezt írd is le!', show: sor('purple', '2', 'derékszög + kör ⟶ Thalész: középpont = az átfogó felezőpontja (írd le!)') },
      { say: 'Érintőnél és húrnál rajzold be a sugarat a derékszöggel: jöhet Pitagorasz. Körcikknél, körgyűrűnél írd ki külön a sugarakat.', show: sor('green', '3', 'érintő ⊥ sugár, merőleges a húrra ⟶ Pitagorasz;   körcikk: r külön kiírva') },
      { say: 'A végén kerekíts úgy, ahogy kérik, és írj mértékegységet. Egy rossz kerekítés egy pontba kerül.', show: sor('amber', '4', 'kerekítés és mértékegység a válaszban') },
    ] },
    // 24
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: nyolc feladat, ebből négy érettségi feladat, 22 pont! Jöjjön a házi kihívás: egy derékszögű háromszög befogói 5 és 12 centisek. Mekkora a köré írt kör területe, és milyen hosszú az átfogóhoz tartozó súlyvonal?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Egy derékszögű háromszög befogói 5 cm és 12 cm.\nMekkora a háromszög köré írt körének területe? Milyen hosszú az átfogóhoz tartozó súlyvonal?' } },
      { say: 'Segítség: az átfogó Pitagorasz-tétellel jön, és a súlyvonal is sugár!', show: jegyzet('Tipp: c = √(5² + 12²), és Thalész: R = c / 2 = s<sub>c</sub>') },
      { say: 'Ezzel a kör a zsebedben van. A következő videóban egybevágósági transzformációk jönnek. Ügyes voltál, szia!', show: eredmeny('Megvan a kör! 💪') },
    ] },
  ],
};
