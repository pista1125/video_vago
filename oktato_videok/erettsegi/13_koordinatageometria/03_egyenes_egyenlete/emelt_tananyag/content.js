// Érettségi · Emelt szint · 13. Vektorok és koordinátageometria · 13.3 Az egyenes egyenlete · EMELT TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/13-koordinatageometria-vektorok/03-egyenes-egyenlete (theory.tsx, examples.tsx, emelt részek); weboldal-kulcs: e-egyenes-egyenlete.
// Hajlásszög, adott szögű egyenesek, ponthalmazok, szögfelezők, paraméteres egyenlet, tükrözés, egyenessereg. A hivatalos feladatok: ../emelt_feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../../koordgeo.js, ../abrak133.js.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET } = require('../../../../engine/elemek');
const G = require('../../koordgeo');
const { telj, N, S, ELL, nv, iv, AV, V, kk, pt } = require('../abrak133');

const GR = (id, svg, leiras, w = 560) => G.GR(id, svg, leiras, w);

// 3. hajlásszög: e: 2x − y = 1, f: x + y = 5, M(2; 3)
const F3 = G.koord({ x: [-1, 6], y: [-1, 6], W: 540, P: { M: [2, 3], E: [3, 5], H: [0, 5] } }, [
  { t: 'szog', k: 'fi', r: 60, c: 'M', a: 'E', b: 'H', nev: 'φ', m: 40 }, { t: 'egyenes', n: [2, -1, 1], nev: 'e', nx: 3.2, nd: [28, 0] }, { t: 'egyenes', n: [1, 1, 5], szin: 'red', nev: 'f', nx: 4.6, nd: [18, -22] },
  nv([1, 1], [2, -1], { k: 'n', r: true, nev: 'n₁', szin: 'blue', w: 5 }), nv([4, 1], [1, 1], { k: 'n', r: true, nev: 'n₂', szin: 'red', w: 5 }),
  { t: 'pont', p: 'M', nev: '' }]);
// 4. adott szöget bezáró egyenesek: P(1; 4), e: 2x − y = 3, 45°
const F4 = G.koord({ x: [-2, 7], y: [-1, 8], W: 540, P: { P: [1, 4] } }, [
  { t: 'egyenes', n: [2, -1, 3], nev: 'e', nx: 5.2, nd: [28, 0] },
  { t: 'egyenes', k: 'a', r: true, n: [3, 1, 7], szin: 'red', nev: 'a', nx: 0, nd: [30, 0] }, { t: 'egyenes', k: 'b', r: true, n: [1, -3, -11], szin: 'green', nev: 'b', nx: 6.4, nd: [0, 32] },
  { t: 'szog', k: 'a', r: 50, c: [2, 1], a: [3, 3], b: [1, 4], m: 30 }, { t: 'szog', k: 'b', r: 50, c: [4, 5], a: [3, 3], b: [1, 4], m: 30, szin: 'green' },
  { t: 'pont', p: 'P', nev: 'P', d: 333, dd: 42 }]);
// 5. a függőleges megoldás: P(2; 1), e: y = x/√3, 60°
const g3 = Math.sqrt(3);
const F5 = G.koord({ x: [-2, 6], y: [-2, 5], W: 540, P: { P: [2, 1], K: [2, 2 / g3] } }, [
  { t: 'egyenes', m: 1 / g3, b0: 0, nev: 'e', nx: 5.4, nd: [0, -30] },
  { t: 'egyenes', k: 'b', r: true, m: -1 / g3, b0: 1 + 2 / g3, szin: 'green', nev: 'b', nx: -0.9, nd: [0, -30] },
  { t: 'egyenes', k: 'a', r: true, n: [1, 0, 2], szin: 'red', nev: 'x = 2', ny: 4.4, nd: [54, 0], fm: 32 },
  { t: 'pont', p: 'P', nev: 'P', d: 300, dd: 42 }]);
// 6. egyenlő távolság két ponttól: A(1; 1), B(5; 3)
const F6 = G.koord({ x: [-1, 7], y: [-1, 7], W: 520, P: { A: [1, 1], B: [5, 3], F: [3, 2], P: [2, 4] } }, [
  { t: 'szak', a: 'A', b: 'B', szin: 'szurke', w: 4 }, { t: 'egyenes', k: 'f', r: true, n: [2, 1, 8], szin: 'red', nev: 'f', nx: 1.2, nd: [28, 0] }, { t: 'derek', k: 'f', r: true, c: 'F', a: 'B', b: 'P' },
  { t: 'szak', k: 'p', r: true, a: 'A', b: 'P', szin: 'purple', szagg: '10 9' }, { t: 'szak', k: 'p', r: true, a: 'B', b: 'P', szin: 'purple', szagg: '10 9' }, { t: 'pont', k: 'p', r: true, p: 'P', nev: 'P(x; y)', d: 'fj', dd: 62, m: 32, szin: 'purple' },
  { t: 'pont', p: 'A', nev: 'A', d: 'l' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' }]);
// 7. szögfelezők: 2x − y = 1, x − 2y = −1
const F7 = G.koord({ x: [-3, 6], y: [-3, 6], W: 540, P: { M: [1, 1] } }, [
  { t: 'egyenes', n: [2, -1, 1], nev: 'e', nx: 3, nd: [-32, -8] }, { t: 'egyenes', n: [1, -2, -1], nev: 'f', nx: 5.3, nd: [0, 34] },
  { t: 'egyenes', k: 's1', r: true, n: [1, 1, 2], szin: 'red', nev: 's₁', nx: 4, nd: [26, -12] }, { t: 'egyenes', k: 's2', r: true, n: [1, -1, 0], szin: 'green', nev: 's₂', nx: 4.6, nd: [34, 8] },
  { t: 'derek', k: 's2', r: true, c: 'M', a: [2, 0], b: [0, 0] }, { t: 'pont', p: 'M', nev: '' }]);
// 8. a háromszög belső szögfelezője: A(1; 1), B(9; 7), C(1; 6)
const F8 = G.koord({ x: [-1, 10], y: [-1, 8], W: 580, P: { A: [1, 1], B: [9, 7], C: [1, 6], D: [11 / 3, 19 / 3] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.3, w: 4 },
  { t: 'vektor', k: 'e', r: true, a: 'A', v: [0.8 * 2.5, 0.6 * 2.5], szin: 'green' }, { t: 'vektor', k: 'e', r: true, a: 'A', v: [0, 2.5], szin: 'green' },
  { t: 'szak', k: 'o', r: true, a: [3, 2.5], b: [3, 5], szin: 'green', szagg: '9 8', w: 3 }, { t: 'szak', k: 'o', r: true, a: [1, 3.5], b: [3, 5], szin: 'green', szagg: '9 8', w: 3 },
  { t: 'egyenes', k: 'o', r: true, n: [2, -1, 1], szin: 'red', nev: 's', nx: 4.3, nd: [28, 0] }, { t: 'pont', k: 'd', r: true, p: 'D', nev: 'D', d: 'fb', szin: 'red' },
  { t: 'pont', p: 'A', nev: 'A', d: 'lj' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' }, { t: 'pont', p: 'C', nev: 'C', d: 'fb' }]);
// 9. párhuzamosok adott távolságra: 3x − 4y = 2, d = 2
const F9 = G.koord({ x: [-4, 7], y: [-4, 6], W: 560, P: { T: [2, 1] } }, [
  { t: 'egyenes', n: [3, -4, 2], nev: 'e', nx: 6.4, nd: [0, -34] },
  { t: 'egyenes', k: 'a', r: true, n: [3, -4, 12], szin: 'red', nev: 'p₁', nx: 6.2, nd: [0, 36] }, { t: 'egyenes', k: 'b', r: true, n: [3, -4, -8], szin: 'green', nev: 'p₂', nx: 3.4, nd: [-16, -30] },
  { t: 'szak', k: 'a', r: true, a: 'T', b: [2 + 1.2, 1 - 1.6], szin: 'ink', w: 4 }, { t: 'szak', k: 'b', r: true, a: 'T', b: [2 - 1.2, 1 + 1.6], szin: 'ink', w: 4 },
  { t: 'tx', k: 'a', r: true, p: [2.6, 0.2], s: '2', d: [22, -4] }, { t: 'tx', k: 'b', r: true, p: [1.4, 1.8], s: '2', d: [22, -4] }]);
// 10. paraméteres egyenlet: P0(1; 1), v(2; 1)
const F10 = G.koord({ x: [-2, 8], y: [-1, 5], W: 600, P: { A: [1, 1], B: [5, 3] } }, [
  { t: 'egyenes', n: [1, -2, -1], szin: 'szurke', w: 4 },
  { t: 'szak', k: 'sz', r: true, a: 'A', b: 'B', szin: 'red', w: 10 }, iv('A', [2, 1], { szin: 'blue', nd: [0, -4] }),
  { t: 'pont', k: 't', r: true, p: [-1, 0], nev: 't = −1', d: 'f', dd: 32, m: 32, szin: 'purple' }, { t: 'pont', k: 't', r: true, p: 'B', nev: 't = 2', d: 'f', dd: 36, m: 32, szin: 'purple' }, { t: 'pont', k: 't', r: true, p: [7, 4], nev: 't = 3', d: 'f', dd: 32, m: 32, szin: 'purple' },
  { t: 'pont', p: 'A', nev: 'P₀', d: 'l' }]);
// 11. tükrözés: P(6; 5), e: x + 2y = 6
const F11 = G.koord({ x: [-1, 8], y: [-4, 6], W: 500, P: { P: [6, 5], T: [4, 1], Q: [2, -3] } }, [
  { t: 'egyenes', n: [1, 2, 6], nev: 'e', nx: 0.8, nd: [6, -30] },
  { t: 'szak', k: 'm', r: true, a: 'P', b: 'T', szin: 'red', szagg: '12 9' }, { t: 'derek', k: 'm', r: true, c: 'T', a: 'P', b: [2, 2] }, { t: 'pont', k: 'm', r: true, p: 'T', nev: 'T', d: 'lj', szin: 'red' },
  { t: 'szak', k: 'q', r: true, a: 'T', b: 'Q', szin: 'red', szagg: '12 9' }, { t: 'pont', k: 'q', r: true, p: 'Q', nev: 'P′', d: 'j', dd: 40, szin: 'purple' },
  { t: 'pont', p: 'P', nev: 'P', koord: true, d: 'b' }]);
// 12. a lézer és a tükör: A(2; 3), B(10; 5)
const F12 = G.koord({ x: [-1, 11], y: [-4, 6], W: 600, P: { A: [2, 3], B: [10, 5], T: [5, 0], Q: [2, -3] }, kihagyX: [5] }, [
  { t: 'szak', a: [0, 0], b: [11, 0], szin: '#7fb3d9', w: 10 },
  { t: 'szak', k: 'q', r: true, a: 'A', b: 'Q', szin: 'szurke', szagg: '10 9', w: 4 }, { t: 'pont', k: 'q', r: true, p: 'Q', nev: 'A′', koord: false, d: 'b', dd: 38, szin: 'purple' },
  { t: 'szak', k: 'e', r: true, a: 'Q', b: 'T', szin: 'purple', szagg: '12 9' }, { t: 'szak', k: 'u', r: true, a: 'A', b: 'T', szin: 'red', w: 7 }, { t: 'szak', k: 'e', r: true, a: 'T', b: 'B', szin: 'red', w: 7 },
  { t: 'pont', k: 'e', r: true, p: 'T', nev: 'T', d: 'lj', szin: 'red' }, { t: 'pont', p: 'A', nev: 'A', koord: true, d: 'fj' }, { t: 'pont', p: 'B', nev: 'B', koord: true, d: 'b' }]);
// 13. egyenessereg: kx − y = 2k − 3
const ser = (k) => [k, -1, 2 * k - 3];
const F13 = G.koord({ x: [-2, 7], y: [-1, 7], W: 560, P: { Q: [2, 3] } }, [
  ...[-2, 0, 1].map((k) => ({ t: 'egyenes', n: ser(k), szin: '#8fa6dd', w: 4 })),
  { t: 'egyenes', k: 'p', r: true, n: ser(-0.5), szin: 'green', w: 7 }, { t: 'egyenes', k: 'm', r: true, n: ser(2), szin: 'red', w: 7 },
  { t: 'egyenes', k: 'f', r: true, n: [1, 2, 4], szin: 'ink', szagg: '12 9', w: 4, nev: 'f', nx: 6, nd: [26, -6] },
  { t: 'pont', k: 'q', r: true, p: 'Q', nev: '(2; 3)', d: 'j', dd: 62, m: 32, szin: 'purple', pr: 11 }]);
// 15. Most te jössz: e: x − 3y = −5, f: 2x − y = 0, P(3; 6)
const F15 = G.koord({ x: [-2, 7], y: [-1, 7], W: 560, P: { P: [3, 6], M: [1, 2], T: [4, 3], Q: [5, 0] }, kihagyX: [5] }, [
  { t: 'szog', k: 'fi', r: 60, c: 'M', a: 'T', b: 'P', nev: '45°', m: 28 }, { t: 'egyenes', n: [1, -3, -5], nev: 'e', nx: 6.4, nd: [0, -30] }, { t: 'egyenes', n: [2, -1, 0], szin: 'red', nev: 'f', nx: 2.4, nd: [-28, 0] },
  { t: 'szak', k: 'q', r: true, a: 'P', b: 'Q', szin: 'purple', szagg: '12 9' }, { t: 'pont', k: 'q', r: true, p: 'T', nev: 'T', d: 'fj', szin: 'purple' }, { t: 'pont', k: 'q', r: true, p: 'Q', nev: 'P′', d: 'fj', dd: 40, szin: 'purple' },
  { t: 'egyenes', k: 'g', r: true, n: [1, 2, 5], szin: 'green', nev: 'f′', nx: -0.9, nd: [0, -32] },
  { t: 'pont', p: 'P', nev: 'P', d: 'j' }]);

const jh = (s) => `<span style="white-space:nowrap;margin-right:-400px">${s}</span>`;

const bh = (s) => `<span style="white-space:nowrap;margin-left:-400px">${s}</span>`;   // hosszú bal, illetve jobb oldal egy sorban

// levezetéssor rögzített (px) szélességű bal oldallal: a hosszú bal oldal is elfér, és az egyenlőségjelek egymás alatt maradnak
const szl = (w) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;text-align:right;white-space:nowrap">${b}</span>`, j, muv, o);

module.exports = {
  id: 'erettsegi_13_3_emelt_egyenes_egyenlete',
  course: 'Érettségi · Emelt szint · 13. Vektorok és koordinátageometria',
  lesson: 'Hajlásszög, szögfelezők, ponthalmazok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az egyenes egyenletét már fel tudod írni. Ma jön, ami emelt szinten erre épül.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Az x tengely egy tükör. Az A 2; 3 pontból egy lézersugarat indítasz, és a tükörről visszaverődve a B 10; 5 pontot kell eltalálnod.',
      show: [{ t: 'emojik', e: ['🔦', '🪞', '🎯'], at: 0.1 }, { t: 'iras', text: 'A(2; 3) → tükör → B(10; 5)', at: 0.5 }] },
    { say: 'A tükör melyik pontjára célozz? Próbálgatni nem kell, egyetlen egyenes megoldja. A válasz a videóban lesz!',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'A témák: két egyenes hajlásszöge, ponthalmazok és szögfelezők, a paraméteres egyenlet, a tükrözés, és az egyenessereg.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Két egyenes hajlásszöge', szo: 'hajlásszöge' }, { html: 'Ponthalmazok, szögfelezők', szo: 'ponthalmazok' },
        { html: 'Paraméter és tükrözés', szo: 'paraméteres' }, { html: 'Egyenessereg', szo: 'egyenessereg' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 13.3', title: 'Hajlásszög, szögfelezők, ponthalmazok', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Az elmúlt évek 13 emelt feladatsorából 5-ben kellett egyenes egyenlete. Ritkán önálló kérdés, inkább eszköz egy nagyobb feladatban.', show: kiemelt('purple', 'Eszköz a nagyobb feladatokban', 'A 2020–2026-os 13 emelt szintű feladatsorból 5-ben.') },
      { say: 'Körhöz, parabolához, érintőhöz, trapéz magasságához is egyenest írsz fel.', show: sor('blue', '1', 'kör, parabola, érintő, sokszögek magassága és szögei') },
      { say: 'Gyakran két megoldás van, és az egyik elvész, ha csak meredekséggel dolgozol. Ma erre külön figyelünk.', show: sor('red', '2', 'két megoldás: a függőleges egyenest könnyű elveszíteni!') },
      { say: 'A pont és az egyenes távolságának képletét a 13.2-es emelt videóból használjuk.',
        show: kiemelt('blue', 'Amit már tudsz', `d = ${tort('|Ax₀ + By₀ − C|', `√(${N('A')} + ${N('B')})`)}          az Ax + By = C egyenes és P₀(x₀; y₀) távolsága`) },
    ] },
    // 3
    { kicker: 'Hajlásszög', title: 'Két egyenes hajlásszöge', steps: [
      { say: 'Két metsző egyenes kétféle szöget alkot. A hajlásszög mindig a kisebbik, tehát legfeljebb 90 fok.',
        show: [GR('h', F3, 'a 2x − y = 1 és az x + y = 5 egyenes', 540), cs('h', { mutat: ['fi'] }), sor('amber', 'φ', '0° ≤ φ ≤ 90°')] },
      { say: 'A normálvektorok ugyanakkora szöget zárnak be, vagy a kiegészítő szögét. Itt a 2; mínusz 1 és az 1; 1.',
        show: [cs('h', { mutat: ['n'] }), sor('blue', '1', `${S('n', 1)}${kk(2, -1)},   ${S('n', 2)}${kk(1, 1)}`)] },
      { say: 'A skaláris szorzat 2 mínusz 1, az 1. A hosszak gyök 5 és gyök 2. A koszinusz 1 per gyök 10, a szög 71,57 fok.',
        show: [lev('cos φ', tort('|2 − 1|', '√5 · √2')), lev('cos φ', tort(1, '√10'), 'cos⁻¹'), lev('φ', '71,57°', null, { jel: '≈' })] },
      { say: 'Ellenőrzés irányszögekkel: az e irányszöge 63,43 fok, az f-é 135 fok. A különbség 71,57.', show: ELL('135° − 63,43° = 71,57°') },
      { say: 'Az abszolút érték a kulcs: ettől lesz a szög biztosan hegyesszög, vagy legfeljebb derékszög.',
        show: telj(kiemelt('purple', 'Hajlásszög', `cos φ = ${tort(`|${S('n', 1)} · ${S('n', 2)}|`, `|${S('n', 1)}| · |${S('n', 2)}|`)}`)) },
    ] },
    // 4
    { kicker: 'Hajlásszög', title: 'Adott szögű egyenes: két megoldás', steps: [
      { say: 'Írd fel azokat az egyeneseket, amelyek átmennek a P 1; 4 ponton, és 45 fokot zárnak be a 2x mínusz y egyenlő 3 egyenessel!',
        show: [GR('a', F4, 'a 2x − y = 3 egyenes és a P(1; 4) pont', 540), sor('blue', 'e', `2x − y = 3,   ${pt('P', 1, 4)},   45°`)] },
      { say: 'Az e meredeksége 2. A keresett m-re a tangens képlete kell: a meredekségek különbsége osztva 1 plusz a szorzatukkal, abszolút értékben. Ez tangens 45 fok, vagyis 1.',
        show: [sor('purple', '1', `tg φ = |${tort('m₂ − m₁', '1 + m₁m₂')}|`), lev(`|${tort('m − 2', '1 + 2m')}|`, 'tg 45°'), lev(`|${tort('m − 2', '1 + 2m')}|`, '1', '2 eset')] },
      { say: 'Az első eset: a tört értéke 1, tehát m mínusz 2 egyenlő 1 plusz 2m. Kivonok m-et és 1-et: mínusz 3 egyenlő m.',
        show: [lev('m − 2', '1 + 2m', '− m,  − 1', { uj: true, tone: 'red' }), lev('−3', 'm', null, { tone: 'red' })] },
      { say: 'A meredekség mínusz 3, a normálvektor 3; 1. A P-t beírva 3x plusz y egyenlő 3-szor 1 plusz 4, az 7.',
        show: [lev('3x + y', '3 · 1 + 4', `${pt('P', 1, 4)}`, { uj: true, tone: 'red' }), cs('a', { mutat: ['a'] }), lev('3x + y', '7', null, { tone: 'red' })] },
    ] },
    // 5
    { kicker: 'Hajlásszög', title: 'Adott szögű egyenes: a második megoldás', steps: [
      { say: 'A második eset: a tört értéke mínusz 1. Ekkor m mínusz 2 egyenlő mínusz 1 mínusz 2m.',
        show: [GR('a', F4, 'a 2x − y = 3 egyenes és a P(1; 4) pont', 540), cs('a', { mutat: ['a'] }), lev(tort('m − 2', '1 + 2m'), '−1', '· (1 + 2m)', { tone: 'green' }), lev('m − 2', '−1 − 2m', '+ 2m,  + 2', { tone: 'green' })] },
      { say: 'Hozzáadok 2m-et és 2-t: 3m egyenlő 1. Osztok 3-mal: m egyenlő egyharmad.',
        show: [lev('3m', '1', ': 3', { tone: 'green' }), lev('m', tort(1, 3), null, { tone: 'green' })] },
      { say: 'A normálvektor most 1; mínusz 3. A P-t beírva x mínusz 3y egyenlő 1 mínusz 3-szor 4, az mínusz 11.',
        show: [lev('x − 3y', '1 − 3 · 4', `${pt('P', 1, 4)}`, { uj: true, tone: 'green' }), cs('a', { mutat: ['b'] }), lev('x − 3y', '−11', null, { tone: 'green' })] },
      { say: 'Ellenőrzés: a két megoldás egymásra merőleges, mert 45 plusz 45 az 90. A két meredekség szorzata, mínusz 3-szor egyharmad tényleg mínusz 1.',
        show: [telj(valasz('<b>3x + y = 7</b>   és   <b>x − 3y = −11</b>')), telj(ELL(`a ⊥ b,   mert −3 · ${tort(1, 3)} = −1`))] },
    ] },
    // 6
    { kicker: 'Csapda', title: 'Hová tűnt a második megoldás?', steps: [
      { say: 'Most az e egyenes y egyenlő x per gyök 3, a pont P 2; 1, a szög 60 fok. Az e irányszöge 30 fok.',
        show: [GR('c', F5, 'az y = x/√3 egyenes és a P(2; 1) pont', 540), sor('blue', 'e', `y = ${tort(1, '√3')}x,   irányszöge 30°`)] },
      { say: 'A képletből csak egy megoldás jön ki: m egyenlő mínusz 1 per gyök 3. A másik esetben az m kiesik, és ellentmondást kapsz.',
        show: [cs('c', { mutat: ['b'] }), sor('green', 'b', `30° − 60° = −30°   ⟶   m = −${tort(1, '√3')}`)] },
      { say: 'Hol a másik? 30 plusz 60 az 90 fok: a második egyenes függőleges, nincs meredeksége. Az egyenlete x egyenlő 2.',
        show: [cs('c', { mutat: ['a'] }), sor('red', 'a', '30° + 60° = 90°   ⟶   x = 2')] },
      { say: 'A tanulság: ha csak egy meredekség jön ki, mindig nézd meg a függőleges egyenest is!', show: telj(jegyzet('Csak egy m jött ki? Vizsgáld meg az   x = állandó   egyenest!')) },
      { say: 'Vagy dolgozz irányszöggel, esetleg normálvektorral, abban a függőleges is benne van.', show: telj(eredmeny('Biztos út: irányszög  α ± φ,   vagy normálvektor')) },
    ] },
    // 7
    { kicker: 'Ponthalmazok', title: 'Két ponttól egyenlő távolságra', steps: [
      { say: 'Ponthalmaz egyenletét mindig ugyanúgy írod fel. Veszel egy P x; y pontot, leírod rá a feltételt, és rendezed.',
        show: [GR('p', F6, 'az A(1; 1) és a B(5; 3) pont', 520), cs('p', { mutat: ['p'] }), sor('blue', '1', 'P(x; y):   PA = PB   ⟶   PA² = PB²')] },
      { say: 'Az A 1; 1, a B 5; 3. A két távolságnégyzet egyenlő.',
        show: szl(400)(N('(x − 1)') + ' + ' + N('(y − 1)'), jh(N('(x − 5)') + ' + ' + N('(y − 3)'))) },
      { say: 'A négyzeteket kibontva az x négyzet és az y négyzet mindkét oldalon ott van, ezért kiesik! Marad mínusz 2x mínusz 2y plusz 2 egyenlő mínusz 10x mínusz 6y plusz 34.',
        show: szl(400)('−2x − 2y + 2', jh('−10x − 6y + 34')) },
      { say: 'Hozzáadok 10x-et és 6y-t, kivonok 2-t: 8x plusz 4y egyenlő 32. Osztok 4-gyel: 2x plusz y egyenlő 8. Elsőfokú, tehát egyenes.',
        show: [szl(400)('8x + 4y', '32', ': 4'), cs('p', { mutat: ['f'] }), szl(400)('2x + y', '8'), valasz('<b>2x + y = 8</b>')] },
      { say: 'Ez persze a felezőmerőleges: átmegy a 3; 2 felezőponton, és a normálvektora 2; 1, ami párhuzamos az AB-vel. Két út, egy eredmény.',
        show: telj(ELL(`F${kk(3, 2)}:   2 · 3 + 2 = 8,   ${AV('AB')} = ${kk(4, 2)} ∥ ${kk(2, 1)}`)) },
    ] },
    // 8
    { kicker: 'Ponthalmazok', title: 'Két egyenestől egyenlő távolságra: szögfelezők', steps: [
      { say: 'Most az e, 2x mínusz y egyenlő 1, és az f, x mínusz 2y egyenlő mínusz 1 egyenestől egyenlő távolságra lévő pontokat keressük. A két nevező egyforma, gyök 5.',
        show: [GR('s', F7, 'a 2x − y = 1 és az x − 2y = −1 egyenes', 540), lev(tort('|2x − y − 1|', '√5'), tort('|x − 2y + 1|', '√5'), '· √5')] },
      { say: 'Szorzok gyök 5-tel, a nevező kiesik. Két abszolút érték akkor egyenlő, ha a belsejük egyenlő, vagy egymás ellentettje.',
        show: lev('|2x − y − 1|', '|x − 2y + 1|', '2 eset') },
      { say: 'Plusz jellel: 2x mínusz y mínusz 1 egyenlő x mínusz 2y plusz 1. Kivonok x-et, hozzáadok 2y-t és 1-et: x plusz y egyenlő 2.',
        show: [lev('2x − y − 1', 'x − 2y + 1', '− x,  + 2y,  + 1', { uj: true, tone: 'red' }), cs('s', { mutat: ['s1'] }), lev('x + y', '2', S('s', 1), { tone: 'red' })] },
      { say: 'Mínusz jellel: 2x mínusz y mínusz 1 egyenlő mínusz x plusz 2y mínusz 1. Rendezve 3x mínusz 3y egyenlő 0, vagyis x egyenlő y.',
        show: [lev('2x − y − 1', '−x + 2y − 1', '+ x,  − 2y,  + 1', { uj: true, tone: 'green' }), lev('3x − 3y', '0', '+ 3y,  : 3', { tone: 'green' }), cs('s', { mutat: ['s2'] }), lev('x', 'y', S('s', 2), { tone: 'green' })] },
      { say: 'Két szögfelező van, és mindig merőlegesek egymásra. A skaláris szorzat 1 mínusz 1, nulla.', show: ELL(`${kk(1, 1)} · ${kk(1, -1)} = 0`) },
      { say: 'Vigyázz: ha a normálvektorok hossza különböző, a nevezők nem esnek ki! És ne hagyd el a mínusz esetet.',
        show: telj(jegyzet('Különböző hosszú normálvektoroknál a nevezőt is írd ki!')) },
    ] },
    // 9
    { kicker: 'Háromszögben', title: 'Melyik a belső szögfelező?', steps: [
      { say: 'Háromszögnél csak a belső szögfelező kell. Van egy ügyes út: az egységvektorok összege. Az A 1; 1, a B 9; 7, a C 1; 6.',
        show: [GR('b', F8, 'az A(1; 1), B(9; 7), C(1; 6) háromszög', 580), sor('blue', '1', `${AV('AB')} = ${kk(8, 6)}, hossza 10\n${AV('AC')} = ${kk(0, 5)}, hossza 5`)] },
      { say: 'Osszd el mindkettőt a hosszával: 0,8; 0,6 és 0; 1. Ezek egyforma hosszúak.', show: [cs('b', { mutat: ['e'] }), sor('green', '2', `${kk(0.8, 0.6)}   és   ${kk(0, 1)}`)] },
      { say: 'Az összegük egy rombusz átlója, és a rombusz átlója felezi a szöget. 0,8; 1,6, egyszerűsítve 1; 2.',
        show: [cs('b', { mutat: ['o'] }), sor('red', '3', `összeg: ${kk(0.8, 1.6)}   ⟶   ${V('v')}${kk(1, 2)}`)] },
      { say: 'A normálvektor 2; mínusz 1. Az A 1; 1 pontot beírva 2x mínusz y egyenlő 2-szer 1 mínusz 1, vagyis 1.',
        show: [lev('2x − y', '2 · 1 − 1'), valasz('<b>2x − y = 1</b>')] },
      { say: 'Ellenőrzés a szögfelezőtétellel: a BC-t 10 az 5-höz, vagyis 2 az 1-hez arányban osztja. Ez a D pont, 11 harmad; 19 harmad, és 22 harmad mínusz 19 harmad az 1.',
        show: [cs('b', { mutat: ['d'] }), telj(ELL(`D = ${tort('B + 2C', 3)} = (${tort(11, 3)}; ${tort(19, 3)}):   ${tort(22, 3)} − ${tort(19, 3)} = 1`))] },
    ] },
    // 10
    { kicker: 'Ponthalmazok', title: 'Adott távolságra lévő párhuzamosok', steps: [
      { say: 'Hol vannak azok a pontok, amelyek a 3x mínusz 4y egyenlő 2 egyenestől pontosan 2 egységre vannak? A nevező gyök 9 plusz 16, vagyis 5.',
        show: [GR('d', F9, 'a 3x − 4y = 2 egyenes'), lev(tort('|3x − 4y − 2|', 5), '2', '· 5')] },
      { say: 'Szorzok 5-tel. Tehát 3x mínusz 4y mínusz 2 abszolút értéke 10. Ez két eset.',
        show: lev('|3x − 4y − 2|', '10', '2 eset') },
      { say: 'Ha 10, akkor hozzáadok 2-t: 3x mínusz 4y egyenlő 12.',
        show: [lev('3x − 4y − 2', '10', '+ 2', { uj: true, tone: 'red' }), cs('d', { mutat: ['a'] }), lev('3x − 4y', '12', null, { tone: 'red' })] },
      { say: 'Ha mínusz 10, akkor ugyanígy 3x mínusz 4y egyenlő mínusz 8.',
        show: [lev('3x − 4y − 2', '−10', '+ 2', { uj: true, tone: 'green' }), cs('d', { mutat: ['b'] }), lev('3x − 4y', '−8', null, { tone: 'green' })] },
      { say: 'Két párhuzamos egyenes, a két oldalon. Az abszolút érték megint két megoldást adott.', show: telj(eredmeny('Adott távolság egyenestől: két párhuzamos egyenes')) },
    ] },
    // 11
    { kicker: 'Paraméter', title: 'Az egyenes paraméteres egyenlete', steps: [
      { say: 'Az egyenest be is lehet járni. Indulj a P nulla 1; 1 pontból, és lépj t-szer a 2; 1 irányvektorral!',
        show: [GR('t', F10, 'egy egyenes, rajta a P₀(1; 1) pont és a v(2; 1) vektor', 600), sor('blue', '1', 'x = 1 + 2t\ny = 1 + t')] },
      { say: 'Minden t-hez egy pont tartozik. A t egyenlő 2-höz az 5; 3, a mínusz 1-hez a mínusz 1; 0.', show: [cs('t', { mutat: ['t'] }), sor('purple', '2', `t = 2:   ${kk(5, 3)}\nt = −1:   ${kk(-1, 0)}`)] },
      { say: 'Ha t nulla és 2 között van, akkor pont a P nulla és az 5; 3 közötti szakaszt kapod. Így szakaszt és félegyenest is le tudsz írni.',
        show: [cs('t', { mutat: ['sz'] }), sor('red', '3', '0 ≤ t ≤ 2:   szakasz')] },
      { say: 'Mire jó? Két ismeretlen helyett csak egy van, a t. Metszéspontnál, tükrözésnél ez sokat egyszerűsít.',
        show: telj(kiemelt('purple', 'Paraméteres egyenlet', 'x = x₀ + t · v₁,      y = y₀ + t · v₂      (t valós szám)')) },
    ] },
    // 12
    { kicker: 'Tükrözés', title: 'Pont tükörképe egyenesre', steps: [
      { say: 'Tükrözzük a P 6; 5 pontot az x plusz 2y egyenlő 6 egyenesre! A P-ből az egyenesre merőlegesen indulunk, vagyis az 1; 2 normálvektor irányában.',
        show: [GR('u', F11, 'az x + 2y = 6 egyenes és a P(6; 5) pont', 500), sor('blue', '1', 'x = 6 + t,   y = 5 + 2t')] },
      { say: 'Hol érjük el az egyenest? Írd be az x plusz 2y egyenlő 6-ba: 6 plusz t, plusz 2-szer 5 plusz 2t egyenlő 6. Felbontva és összevonva 16 plusz 5t egyenlő 6.',
        show: [lev('6 + t + 2(5 + 2t)', '6', 'zárójelbontás'), lev('16 + 5t', '6', '− 16')] },
      { say: 'Kivonok 16-ot: 5t egyenlő mínusz 10. Osztok 5-tel: t egyenlő mínusz 2.',
        show: [lev('5t', '−10', ': 5'), lev('t', '−2')] },
      { say: 'A talppont a 4; 1.', show: [cs('u', { mutat: ['m'] }), sor('red', '2', `t = −2:   ${pt('T', 4, 1)}`)] },
      { say: 'A tükörkép kétszer olyan messze van, mint a talppont. Ezért csak duplázd meg a t-t: mínusz 4. A tükörkép a 2; mínusz 3.',
        show: [cs('u', { mutat: ['q'] }), valasz(`t = −4:   <b>${pt('P′', 2, -3)}</b>`)] },
      { say: 'Ellenőrzés: a P és a tükörkép felezőpontja 4; 1, ez tényleg a T.', show: telj(ELL(`${tort('6 + 2', 2)} = 4,   ${tort('5 + (−3)', 2)} = 1`)) },
    ] },
    // 13
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a lézer és a tükör', steps: [
      { say: 'És itt a videó eleji kérdés! A 2; 3-ból indulva a tükörről visszaverődve a 10; 5-öt kell eltalálni.',
        show: [GR('l', F12, 'az x tengely mint tükör, az A(2; 3) és a B(10; 5) pont', 600), sor('blue', '1', `${pt('A', 2, 3)},   ${pt('B', 10, 5)}`)] },
      { say: 'A trükk: tükrözd az A-t az x tengelyre! Az A vessző a 2; mínusz 3. A visszavert sugár úgy halad, mintha innen indult volna.',
        show: [cs('l', { mutat: ['q'] }), sor('purple', '2', pt('A′', 2, -3))] },
      { say: 'Az A vessző B vektor 8; 8, egyszerűsítve 1; 1, a normálvektor 1; mínusz 1. Az A vesszőt beírva x mínusz y egyenlő 2 mínusz mínusz 3, vagyis 5.',
        show: [cs('l', { mutat: ['e'] }), sor('purple', '3', `${AV('A′B')} = ${kk(8, 8)}   ⟶   ${V('n')}${kk(1, -1)}`), lev('x − y', '2 − (−3)', pt('A′', 2, -3)), lev('x − y', '5')] },
      { say: 'Az x tengelyen y egyenlő 0, tehát x mínusz 0 egyenlő 5, x egyenlő 5.',
        show: [lev('x − 0', '5', 'y = 0', { uj: true, tone: 'purple' }), lev('x', '5', null, { tone: 'purple' })] },
      { say: 'A keresett pont az 5; 0. Ide kell célozni!',
        show: [cs('l', { mutat: ['u'] }), valasz(`<b>${pt('T', 5, 0)}</b>`)] },
      { say: 'Ellenőrzés: az AT meredeksége mínusz 1, a TB-é 1. A beesési és a visszaverődési szög tényleg egyenlő.', show: telj(ELL('AT meredeksége −1,   TB meredeksége 1:   egyenlő szögek')) },
    ] },
    // 14
    { kicker: 'Paraméter', title: 'Egyenessereg: egy közös pont', steps: [
      { say: 'A kx mínusz y egyenlő 2k mínusz 3 egyenletben k tetszőleges szám. Minden k-ra egy másik egyenest kapsz. Van közös pontjuk?',
        show: [GR('q', F13, 'az egyenessereg néhány tagja'), sor('blue', '1', 'kx − y = 2k − 3')] },
      { say: 'Gyűjtsd össze a k-s tagokat! Kivonok 2k-t, hozzáadok y-t, és kiemelek k-t: k-szor x mínusz 2 egyenlő y mínusz 3.',
        show: [lev('kx − y', '2k − 3', '− 2k,  + y'), lev('kx − 2k', 'y − 3', 'kiemelés'), lev('k(x − 2)', 'y − 3')] },
      { say: 'Ez minden k-ra akkor teljesül, ha mindkét oldal nulla: x mínusz 2 egyenlő 0, és y mínusz 3 egyenlő 0. A közös pont a 2; 3.',
        show: [lev('x − 2', '0', '+ 2', { uj: true, tone: 'purple' }), lev('y − 3', '0', '+ 3', { tone: 'purple' }), cs('q', { mutat: ['q'] }), valasz(`a közös pont: <b>${kk(2, 3)}</b>`)] },
    ] },
    // 15
    { kicker: 'Paraméter', title: 'Egyenessereg: párhuzamos és merőleges tag', steps: [
      { say: 'Melyik párhuzamos az x plusz 2y egyenlő 4 egyenessel? A k; mínusz 1 és az 1; 2 normálvektor párhuzamos, tehát a koordináták aránya egyenlő: k per 1 egyenlő mínusz 1 per 2.',
        show: [GR('q', F13, 'az egyenessereg néhány tagja'), cs('q', { mutat: ['q', 'f'] }), sor('green', '∥', `${kk('k', -1)} ∥ ${kk(1, 2)}`), lev(tort('k', 1), tort(-1, 2).replace('-', '−'), null, { tone: 'green' })] },
      { say: 'Vagyis k egyenlő mínusz egy ketted.',
        show: [cs('q', { mutat: ['p'] }), lev('k', `−${tort(1, 2)}`, null, { tone: 'green' })] },
      { say: 'És melyik merőleges rá? A skaláris szorzat nulla: k-szor 1 mínusz 1-szer 2 egyenlő 0. Hozzáadok 2-t: k egyenlő 2.',
        show: [sor('red', '⊥', `${kk('k', -1)} ⊥ ${kk(1, 2)}`), lev('k · 1 − 1 · 2', '0', '+ 2', { tone: 'red' }), cs('q', { mutat: ['m'] }), lev('k', '2', null, { tone: 'red' })] },
      { say: 'Párhuzamosnál mindig nézd meg, hogy a két egyenes nem esik-e egybe! Itt a 2; 3 nincs rajta az x plusz 2y egyenlő 4-en, tehát tényleg párhuzamosak.',
        show: telj(ELL('2 + 2 · 3 = 8 ≠ 4,   tehát nem esnek egybe')) },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az e egyenes x mínusz 3y egyenlő mínusz 5, az f egyenes 2x mínusz y egyenlő 0. a) Mekkora a hajlásszögük? b) Tükrözd az f egyenes P 3; 6 pontját az e-re! c) Írd fel az f tükörképének egyenletét! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 3, html: `e:   x − 3y = −5,      f:   2x − y = 0\na)  Mekkora a két egyenes hajlásszöge?\nb)  Mi a ${pt('P', 3, 6)} pont tükörképe az e egyenesre?\nc)  Mi az f egyenes e-re vonatkozó tükörképének egyenlete?` }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Megoldás: a hajlásszög', steps: [
      { say: 'A normálvektorok 1; mínusz 3 és 2; mínusz 1. A skaláris szorzat 5, a hosszak gyök 10 és gyök 5. A koszinusz 5 per gyök 50, vagyis 1 per gyök 2.',
        show: [GR('m', F15, 'az e és az f egyenes és a P(3; 6) pont'), sor('amber', 'a', `${S('n', 1)}${kk(1, -3)},   ${S('n', 2)}${kk(2, -1)}`), lev('cos φ', tort('|2 + 3|', '√10 · √5')), lev('cos φ', tort(1, '√2'), 'cos⁻¹')] },
      { say: 'Ez éppen 45 fok.',
        show: [cs('m', { mutat: ['fi'] }), lev('φ', '45°')] },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Megoldás: a pont és az egyenes tükörképe', steps: [
      { say: 'b) A P-ből az 1; mínusz 3 irányba indulunk: x egyenlő 3 plusz t, y egyenlő 6 mínusz 3t. Beírom az e egyenletébe: 3 plusz t, mínusz 3-szor 6 mínusz 3t egyenlő mínusz 5.',
        show: [GR('m', F15, 'az e és az f egyenes és a P(3; 6) pont'), cs('m', { mutat: ['fi'] }), lev('3 + t − 3(6 − 3t)', '−5', 'zárójelbontás'), lev('10t − 15', '−5', '+ 15')] },
      { say: 'Hozzáadok 15-öt: 10t egyenlő 10. Osztok 10-zel: t egyenlő 1.',
        show: [lev('10t', '10', ': 10'), lev('t', '1')] },
      { say: 'A tükörképhez t egyenlő 2: az 5; 0 pont.', show: [cs('m', { mutat: ['q'] }), sor('purple', 'b', `t = 2:   ${pt('P′', 5, 0)}`)] },
      { say: 'c) Az f tükörképe átmegy a P vesszőn és a két egyenes metszéspontján, ami az 1; 2. A köztük lévő vektor 4; mínusz 2, a normálvektor 1; 2. Az 5; 0 pontot beírva x plusz 2y egyenlő 5.',
        show: [cs('m', { mutat: ['g'] }), sor('green', 'c', `${kk(1, 2)} és ${kk(5, 0)}   ⟶   ${V('n')}${kk(1, 2)}`), lev('x + 2y', '5 + 2 · 0 = 5', null, { tone: 'green' })] },
      { say: 'Ellenőrzés: 45 meg 45 az 90 fok, tehát az f és a tükörképe merőleges. 2-szer 1 mínusz 1-szer 2 tényleg nulla.',
        show: [telj(valasz(`45°,      ${pt('P′', 5, 0)},      x + 2y = 5`)), telj(ELL(`f ⊥ f′:   ${kk(2, -1)} · ${kk(1, 2)} = 0`))] },
    ] },
    // 19
    { kicker: 'Csapdák', title: 'Hol vész el a pont?', steps: [
      { say: 'Nézzük a leggyakoribb hibákat! Az első: tompaszöget adsz meg hajlásszögnek. Ha 110 fok jön ki, a hajlásszög 70 fok.', show: sor('red', '1', 'hajlásszög: legfeljebb 90°!      110° ⟶ 70°') },
      { say: 'A második: az abszolút értékből csak a plusz esetet írod fel. Így elvész az egyik szögfelező vagy az egyik párhuzamos.', show: sor('red', '2', '|a| = |b|   ⟶   a = b   <b>vagy</b>   a = −b') },
      { say: 'A harmadik: az y egyenlő mx plusz b alakból kimarad a függőleges egyenes.', show: sor('red', '3', 'y = mx + b:   az   x = állandó   egyenesek kimaradnak') },
      { say: 'A negyedik: a tükörkép helyett a talppontot adod meg. A t-t meg kell duplázni!', show: sor('red', '4', 'talppont: t;      tükörkép: 2t') },
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A hajlásszöghöz a normálvektorok skaláris szorzatának abszolút értéke kell.', show: sor('blue', '1', `cos φ = ${tort(`|${S('n', 1)} · ${S('n', 2)}|`, `|${S('n', 1)}| · |${S('n', 2)}|`)}`) },
      { say: 'Ponthalmaznál vegyél egy P x; y pontot, írd le a feltételt, és rendezd.', show: sor('purple', '2', 'ponthalmaz: P(x; y) ⟶ feltétel ⟶ rendezés') },
      { say: 'A belső szögfelező iránya az egységvektorok összege.', show: sor('green', '3', `belső szögfelező:   ${V('v')} = ${tort(AV('AB'), 'AB')} + ${tort(AV('AC'), 'AC')}`) },
      { say: 'Tükrözésnél a normálvektor irányában indulsz, és a talppont t-jét duplázod.', show: sor('red', '4', 'tükörkép:   P + 2t · <b>n</b>') },
      { say: 'És mindig kérdezd meg: hány megoldás lehet? A következő videóban emelt szintű feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Hány megoldás lehet? Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
