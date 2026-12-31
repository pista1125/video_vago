// Érettségi · Emelt szint · 13. Vektorok és koordinátageometria · 13.4 A kör egyenlete, kör és egyenes · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/13-koordinatageometria-vektorok/04-kor-egyenlete (theory.tsx, examples.tsx, emelt blokkok); weboldal-kulcs: e-kor-egyenlete.
// Épít a középszintű tananyagra (../tananyag) és a pont–egyenes távolságra (13.2 emelt tananyag). A hivatalos feladatok: ../emelt_feladatmegoldas.
// Két kör helyzetének felsorolása és a közös érintőszakasz a 11.4 emelt tananyagában szerepelt: itt csak a koordinátás alkalmazás van.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 26. Ábrák: ../abrak134.js és a közös ../../koordgeo.js.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET } = require('../../../../engine/elemek');
const { koord, GR, kor, korR, pont, pontN, uton, sugar, erinto, KE, E, N, kk, pt, V } = require('../abrak134');

const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const S = Math.sqrt;

// 3. távolság és sugár
const h3 = S(12), F0 = [2 + 2 * 0.6, -1 + 2 * 0.8], u3 = [0.8, -0.6];
const F3 = koord({ x: [-3, 8], y: [-6, 5], W: 560 }, [
  kor([2, -1], 4), pont([2, -1], 'K', 'l'), { t: 'egyenes', k: 'e', r: true, n: [3, 4, 22], szin: 'red', nev: 'e', nx: 7, nd: [6, -24] }, sugar([2, -1], [4.4, 2.2], '4', { k: 'e', nd: [28, -38] }), { t: 'derek', k: 'e', r: true, c: [4.4, 2.2], a: [2, -1], b: [8, -0.5], m: 22 },
  { t: 'egyenes', k: 'f', r: true, n: [3, 4, 12], szin: 'blue', nev: 'f', nx: -2, nd: [4, -26] }, uton([F0[0] - u3[0] * h3, F0[1] - u3[1] * h3], [F0[0] + u3[0] * h3, F0[1] + u3[1] * h3], { k: 'h', w: 9 })]);
// 4. érintő a kör egy pontjában
const F4 = koord({ x: [-4, 8], y: [-9, 4], W: 540 }, [
  kor([2, -3], 5), { t: 'vektor', k: 'n', r: true, a: [2, -3], b: [5, 1], nev: 'n(3; 4)', szin: 'green', masik: true, m: 34 }, erinto([2, -3], [5, 1], { k: 'e', nev: 'e', nx: 7, nd: [16, -18] }),
  pont([2, -3], 'K', 'l'), pont([5, 1], 'P', 'fj', { m: 30 })]);
// 5. adott irányú érintők
const F5 = koord({ x: [-5, 7], y: [-4, 8], W: 560, kihagyX: [-4] }, [
  kor([1, 2], S(20)), { t: 'egyenes', n: [2, -1, 0], szin: 'szurke', szagg: '12 9', w: 4 }, pont([1, 2], 'K', 'j', { m: 30 }),
  erinto([1, 2], [5, 0], { k: 'e', nev: 'e₁', ny: 2.4, nd: [30, 0] }), erinto([1, 2], [-3, 4], { k: 'e', nev: 'e₂', ny: 6.8, nd: [-30, 0] }),
  { t: 'pont', k: 'e', r: true, p: [5, 0], szin: 'red' }, { t: 'pont', k: 'e', r: true, p: [-3, 4], szin: 'red' }]);
// 6–7. érintők külső pontból
const Q6 = [5, 5];
const kulso = (o, extra) => koord({ x: [-5, 7], y: [-5, 7], W: o, kihagyX: [-2], kihagyY: [2, 4] }, [
  kor([0, 0], S(10)), ...extra, pontN([0, 0], 'K', 'lb', { m: 34 }), pont(Q6, 'Q', 'fb', { m: 30 })]);
const F6 = kulso(560, [erinto([0, 0], [3, -1], { k: 'e', nev: 'e₁', ny: -4.2, nd: [30, 0] }), erinto([0, 0], [-1, 3], { k: 'e', nev: 'e₂', nx: -4.2, nd: [0, -26] })]);
const F7 = kulso(560, [{ t: 'szak', a: Q6, b: [3, -1], szin: 'red' }, { t: 'szak', a: Q6, b: [-1, 3], szin: 'red' }, sugar([0, 0], [3, -1], 'r', { k: 's', masik: true }), sugar([0, 0], [-1, 3], 'r', { k: 's' }), { t: 'szak', k: 's', r: true, a: [0, 0], b: Q6, szin: 'blue', szagg: '12 9' },
  { t: 'derek', k: 's', r: true, c: [3, -1], a: [0, 0], b: Q6, m: 22 }, { t: 'derek', k: 's', r: true, c: [-1, 3], a: [0, 0], b: Q6, m: 22 },
  korR('t', [2.5, 2.5], S(12.5), { szin: 'green', w: 5, szagg: '12 9' }), pont([3, -1], 'E₁', 'j', { k: 'p', m: 28, szin: 'red' }), pont([-1, 3], 'E₂', 'f', { k: 'p', m: 28, szin: 'red' })]);
// 8. függőleges érintő
const F8 = koord({ x: [-3, 7], y: [-1, 8], W: 540, kihagyX: [3] }, [
  kor([1, 2], 2), erinto([1, 2], [-0.2, 3.6], { k: 'e', nev: 'e₁', nx: -2, nd: [-6, -26] }), erinto([1, 2], [3, 2], { k: 'f', nev: 'e₂', ny: 0.9, nd: [30, 0], szin: 'green' }), pont([1, 2], 'K', 'l', { m: 30 }), pont([3, 6], 'Q', 'j', { m: 30 })]);
// 9. érintkező körök
const F9 = koord({ x: [-6, 24], y: [-8, 22], W: 560, szam: 4, kihagyX: [-4], kihagyY: [-4] }, [
  kor([1, 2], 4), { t: 'szak', a: [1, 2], b: [9, 8], szin: 'szurke', w: 4 }, korR('a', [9, 8], 6, { szin: 'green' }), korR('b', [9, 8], 14, { szin: 'red' }),
  { t: 'pont', p: [1, 2], nev: 'O₁', d: 'f', m: 32 }, { t: 'pont', p: [9, 8], nev: 'O₂', d: 'j', m: 32, dd: 32 }, { t: 'pont', k: 'a', r: true, p: [4.2, 4.4], szin: 'green' }, { t: 'pont', k: 'b', r: true, p: [-2.2, -0.4], szin: 'red' }]);
// 10. közös húr
const F10 = koord({ x: [-6, 13], y: [-6, 7], W: 640, lepes: 1, szam: 2, kihagyX: [4] }, [
  kor([0, 0], 5), kor([7, 1], 5, { szin: 'green' }), { t: 'szak', k: 'c', r: true, a: [0, 0], b: [7, 1], szin: 'szurke', szagg: '12 9', w: 4 }, { t: 'egyenes', k: 'h', r: true, n: [7, 1, 25], szin: 'red', nev: 'h', ny: 6.2, nd: [26, 0] },
  pontN([0, 0], 'O₁', 'lb', { m: 32 }), pontN([7, 1], 'O₂', 'f', { m: 32 }), pont([3, 4], 'A', 'b', { k: 'm', szin: 'red', m: 28 }), pont([4, -3], 'B', 'b', { k: 'm', szin: 'red', m: 28 })]);
// 11. a fejtörő: földrengés (1 egység = 10 km)
const F11 = koord({ x: [-14, 22], y: [-13, 23], W: 580, szam: 10 }, [
  korR('k', [0, 0], 5, { szin: 'blue' }), korR('k', [11, -2], 10, { szin: 'green' }), korR('k', [-3, 12], 10, { szin: 'amber' }),
  { t: 'egyenes', k: 'h', r: true, n: [11, -2, 25], szin: 'szurke', w: 4 }, { t: 'egyenes', k: 'h', r: true, n: [-1, 4, 13], szin: 'szurke', w: 4 },
  pont([0, 0], 'A', 'lb', { m: 28 }), pont([11, -2], 'B', 'l', { m: 28 }), pont([-3, 12], 'C', 'f', { m: 28 }), { t: 'pont', k: 'e', r: true, p: [3, 4], szin: 'red', pr: 13, nev: 'E', d: 'fj', m: 44, dd: 40 }]);
// 12. paraméteres egyenes
const F12 = koord({ x: [-7, 7], y: [-5, 11], W: 520, kihagyY: [10] }, [
  kor([0, 0], S(20)), { t: 'egyenes', k: 'k', r: true, m: 1, b0: 10, szin: 'szurke', w: 4, nev: 'm = 1', nx: -5.4, nd: [-10, -26], fm: 30 }, { t: 'egyenes', k: 's', r: true, m: 4, b0: 10, szin: 'green', w: 4, nev: 'm = 4', ny: -2.6, nd: [48, 0], fm: 30 },
  erinto([0, 0], [-4, 2], { k: 'e', nev: 'm = 2', ny: 0.8, nd: [-42, 0], fm: 30 }), erinto([0, 0], [4, 2], { k: 'e', nev: 'm = −2', ny: 5.6, nd: [52, 0], fm: 30 }), pont([0, 10], 'T', 'j', { m: 30 })]);
// 13. három ponton átmenő kör
const felez = (p, q, k) => { const f = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], n = [q[0] - p[0], q[1] - p[1]]; return [{ t: 'egyenes', k, r: true, n: [n[0], n[1], n[0] * f[0] + n[1] * f[1]], szin: 'szurke', szagg: '12 9', w: 4 }, { t: 'derek', k, r: true, c: f, a: q, b: [f[0] - n[1], f[1] + n[0]], m: 20 }]; };
const F13 = koord({ x: [-4, 8], y: [-3, 9], W: 540, kihagyY: [-2] }, [
  { t: 'sokszog', p: [[5, 7], [-2, 6], [2, -2]], fill: 'kek', szin: 'blue', op: 0.3 }, felez([5, 7], [-2, 6], 'f'), felez([-2, 6], [2, -2], 'f'), korR('kor', [2, 3], 5),
  pont([5, 7], 'A', 'fj', { m: 28 }), pont([-2, 6], 'B', 'f', { m: 28 }), pont([2, -2], 'C', 'j', { m: 28 }), pont([2, 3], 'K', 'j', { k: 'k', szin: 'purple', m: 28 })]);
// 14. Apollóniosz-kör
const F14 = koord({ x: [-2, 13], y: [-5, 6], W: 620, kihagyX: [2, 6, 8] }, [
  { t: 'szak', k: 'p', r: true, a: [0, 0], b: [8, 4], szin: 'blue' }, { t: 'szak', k: 'p', r: true, a: [8, 4], b: [6, 0], szin: 'red' }, korR('kor', [8, 0], 4), { t: 'pont', k: 'p', r: true, p: [8, 4], nev: 'P(x; y)', d: 'f', m: 32, dd: 28 },
  pont([0, 0], 'A', 'lj', { m: 28 }), pont([6, 0], 'B', 'l', { m: 28 }), { t: 'pont', k: 'kor', r: true, p: [8, 0], szin: 'purple', nev: 'K', d: 'fj', m: 32 }]);
// 16. Most te jössz: megoldás
const F16 = koord({ x: [-8, 7], y: [-5, 9], W: 580, kihagyY: [2, 4] }, [
  kor([-1, 2], 5), { t: 'vektor', k: 'n', r: true, a: [-1, 2], b: [2, 6], nev: 'n', szin: 'green' }, erinto([-1, 2], [2, 6], { k: 'n', nev: 'e', nx: 5.6, nd: [10, -26] }), { t: 'szak', k: 'f', r: true, a: [-1, 2], b: [-4, -2], szin: 'szurke', szagg: '12 9' },
  erinto([-1, 2], [-4, -2], { k: 'f', nev: 'f', nx: -7, nd: [10, -26], szin: 'amber' }), pont([-1, 2], 'K', 'j', { m: 30 }), pont([2, 6], 'P', 'fj', { m: 30 }), pont([-4, -2], 'P′', 'lb', { k: 'f', m: 28, szin: 'amber' })]);

const bh = (s) => `<span style="white-space:nowrap;margin-left:-400px">${s}</span>`;   // hosszú bal, illetve jobb oldal egy sorban
const jh = (s) => `<span style="white-space:nowrap;margin-right:-400px">${s}</span>`;

// levezetéssor rögzített (px) szélességű bal oldallal: a hosszú bal oldal is elfér, és az egyenlőségjelek egymás alatt maradnak
const szl = (w) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;text-align:right;white-space:nowrap">${b}</span>`, j, muv, o);

module.exports = {
  id: 'erettsegi_13_4_emelt_kor_egyenlete',
  course: 'Érettségi · Emelt szint · 13. Vektorok és koordinátageometria',
  lesson: 'A kör egyenlete, érintők, két kör – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. A kör egyenletét már fel tudod írni. Ma az emelt szintű rész jön: érintők, két kör, és körök, amelyek egy feltételből születnek.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Földrengés volt. Három mérőállomás csak azt tudja megmondani, milyen messze volt tőle a rengés: az egyiktől 50, a másik kettőtől 100 kilométerre.',
      show: [{ t: 'emoji', e: '📡', at: 0.1 }, { t: 'iras', text: '50 km, 100 km, 100 km', at: 0.65 }] },
    { say: 'Az irányt egyik sem ismeri. Hogyan lehet ebből pontosan megtalálni a helyet? A válasz a videóban lesz!',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.65 }] },
    { say: 'Ma ezekről lesz szó: érintő a kör egy pontjában, érintő külső pontból, két kör helyzete és közös húrja, végül a paraméteres feladatok.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Érintő a kör pontjában', szo: 'egy pontjában' }, { html: 'Érintő külső pontból', szo: 'külső pontból' },
        { html: 'Két kör, közös húr', szo: 'két kör' }, { html: 'Paraméteres feladatok', szo: 'paraméteres' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 13.4', title: 'A kör egyenlete, érintők, két kör', steps: [] },
    // 2
    { kicker: 'Az emelt érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Az elmúlt évek 13 emelt szintű feladatsorából 4-ben volt a kör egyenlete, mindig egy nagyobb feladat részeként.', show: kiemelt('purple', 'Majdnem minden harmadik feladatsorban', 'A 2020–2026-os 13 emelt szintű feladatsorból 4-ben.') },
      { say: 'Kérték az érintő egyenletét a kör egy pontjában.', show: sor('blue', '1', 'érintő egyenlete a kör adott pontjában') },
      { say: 'Kértek kört feltételekből: két ponton megy át, és a középpontja egy egyenesen van.', show: sor('purple', '2', 'kör feltételekből: két pont + a középpont egy egyenesen') },
      { say: 'És jött kör parabolával, közös érintővel. A parabola a következő altéma, de az eszközöket itt tanulod meg.', show: sor('amber', '3', 'kör és parabola, közös érintő   ⟶   az eszközök itt') },
      { say: 'A két fő eszköz: a sugár merőleges az érintőre, és a középpont távolsága az érintőtől éppen a sugár.', show: telj(eredmeny('érintő:   sugár ⊥ érintő,   és   d = r')) },
    ] },
    // 3
    { kicker: 'Kör és egyenes', title: 'A távolság mindent eldönt', steps: [
      { say: 'Hány közös pontja van egy körnek és egy egyenesnek? A diszkrimináns helyett nézd a középpont távolságát az egyenestől! Ezt a képletet a 13.2-es emelt videóból ismered.',
        show: [GR('d', F3, 'a K(2; −1) középpontú, 4 sugarú kör', 560), sor('blue', '1', `d = ${tort('|Au + Bv − C|', `√(${N('A')} + ${N('B')})`)}   (Ax + By = C)`)] },
      { say: 'Az e egyenes: 3x plusz 4y egyenlő 22. A távolság: 6 mínusz 4 mínusz 22 abszolút értéke 20, osztva 5-tel, az 4. Ez éppen a sugár: érintő.',
        show: [cs('d', { mutat: ['e'] }), sor('red', 'e', `3x + 4y = 22:   d = ${tort('|6 − 4 − 22|', 5)} = 4 = r\n⟶   érintő`)] },
      { say: 'Az f egyenes: 3x plusz 4y egyenlő 12. A távolság 10 osztva 5-tel, vagyis 2, kisebb a sugárnál. Ez szelő.',
        show: [cs('d', { mutat: ['f'] }), sor('blue', 'f', `3x + 4y = 12:   d = ${tort('|6 − 4 − 12|', 5)} = 2 &lt; r\n⟶   szelő`)] },
      { say: 'És a húr hossza is megvan metszéspontok nélkül! A sugár az átfogó, d az egyik befogó, a fél húr a másik. 2-szer gyök 16 mínusz 4, körülbelül 6,93.',
        show: [cs('d', { mutat: ['h'] }), sor('green', 'h', `h = 2√(${N('r')} − ${N('d')}) = 2√12 ≈ 6,93`)] },
      { say: 'Tehát: ha csak a helyzet vagy a húr kell, távolsággal számolj. Ha a metszéspontok is, akkor behelyettesítéssel.', show: telj(eredmeny('d &lt; r: szelő      d = r: érintő      d &gt; r: nincs közös pont')) },
    ] },
    // 4
    { kicker: 'Érintő', title: 'Érintő a kör egy pontjában', steps: [
      { say: 'A kör: x mínusz 2 a négyzeten plusz y plusz 3 a négyzeten egyenlő 25. Írjuk fel az érintőt a P 5; 1 pontban! Először ellenőrizd, hogy a P a körön van: 9 plusz 16 az 25. Igen.',
        show: [GR('e', F4, 'a K(2; −3) középpontú, 5 sugarú kör és a P(5; 1) pont', 540), sor('blue', '1', `${pt('P', 5, 1)}:   ${N('3')} + ${N('4')} = 25,   a körön van`)] },
      { say: 'Az érintő merőleges az érintési pontba húzott sugárra. Ezért a KP vektor az érintő normálvektora: 3; 4.',
        show: [cs('e', { mutat: ['n'] }), sor('green', '2', `${V('n')} = KP vektor = ${kk('5 − 2', '1 − (−3)')} = ${kk(3, 4)}`)] },
      { say: 'Normálvektor és pont megvan, jöhet az egyenes: 3x plusz 4y egyenlő 3-szor 5 plusz 4-szer 1. A jobb oldal 19.',
        show: [lev('3x + 4y', '3 · 5 + 4 · 1', 'a P pont'), cs('e', { mutat: ['e'] }), lev('3x + 4y', '19')] },
      { say: 'Ez az érintő egyenlete. Ellenőrzés: a középpont távolsága az egyenestől 6 mínusz 12 mínusz 19, abszolút értékben 25, osztva 5-tel, az 5. Ez a sugár.', show: ELL(`${tort('|3 · 2 + 4 · (−3) − 19|', 5)} = 5 = r ✓`) },
      { say: 'Ez csak akkor működik, ha a P a körön van. Ha a pont kívül van, a KP nem normálvektora semelyik érintőnek!', show: telj(jegyzet('Először mindig ellenőrizd: <b>rajta van-e</b> a pont a körön?')) },
    ] },
    // 5
    { kicker: 'Érintő', title: 'Érintő adott irányban', steps: [
      { say: 'Most az irány adott. Az x mínusz 1 a négyzeten plusz y mínusz 2 a négyzeten egyenlő 20 körhöz keressük azokat az érintőket, amelyek párhuzamosak az y egyenlő 2x egyenessel.',
        show: [GR('i', F5, 'a K(1; 2) középpontú kör és a szaggatott y = 2x egyenes', 560), sor('blue', '❓', `${KE(1, 2, 20)}\nérintő ∥ ${E('y = 2x')}`)] },
      { say: 'A meredekség 2, csak a b hiányzik: y egyenlő 2x plusz b. Rendezve: 2x mínusz y plusz b egyenlő 0.', show: sor('blue', '1', `${E('y = 2x + b')}   ⟶   ${E('2x − y + b = 0')}`) },
      { say: 'A középpont távolsága legyen a sugár, vagyis gyök 20. A 2 mínusz 2 kiesik, marad b abszolút értéke per gyök 5 egyenlő gyök 20. Szorzok gyök 5-tel: b abszolút értéke gyök 100, vagyis 10.',
        show: [lev(tort('|2 · 1 − 2 + b|', '√5'), '√20', '· √5'), lev('|b|', '√100 = 10', '2 eset')] },
      { say: 'Az egyik eset: b egyenlő 10, a másik: b egyenlő mínusz 10. Két érintő van, a kör két átellenes pontjában.', show: [cs('i', { mutat: ['e'] }), valasz(`${E('y = 2x − 10')},   ${E('y = 2x + 10')}`)] },
      { say: 'Mindig kettő van! Ha csak egyet kapsz, elfelejtetted az abszolút értéket.', show: jegyzet('Adott irányhoz mindig <b>két</b> érintő tartozik!') },
    ] },
    // 6
    { kicker: 'Érintő', title: 'Érintők külső pontból: az egyenlet', steps: [
      { say: 'A kör x négyzet plusz y négyzet egyenlő 10, a pont Q 5; 5. Beírva 50 jön ki, ez nagyobb 10-nél, tehát a Q külső pont. Két érintőt várunk.',
        show: [GR('q', F6, 'az origó középpontú, √10 sugarú kör és a Q(5; 5) pont', 560), sor('blue', '1', `${N('5')} + ${N('5')} = 50 &gt; 10   ⟶   Q kívül van`)] },
      { say: 'A Q-n átmenő, m meredekségű egyenes: y mínusz 5 egyenlő m-szer x mínusz 5. Rendezve: mx mínusz y plusz 5 mínusz 5m egyenlő 0.',
        show: sor('blue', '2', `${E('y − 5 = m(x − 5)')}\n⟶   ${E('mx − y + 5 − 5m = 0')}`) },
      { say: 'Az origó távolsága ettől gyök 10 kell legyen. Szorzok a nevezővel, és mindkét oldalt négyzetre emelem. Egyik oldal sem negatív, ezért ez szabad.',
        show: [lev(tort('|5 − 5m|', '√(m² + 1)'), '√10', '· √(m² + 1),  ( )²'), lev(N('(5 − 5m)'), jh(E(`10(${N('m')} + 1)`)))] },
    ] },
    // 7
    { kicker: 'Érintő', title: 'Érintők külső pontból: a két meredekség', steps: [
      { say: 'Felbontom a zárójeleket. Kivonok 10m négyzetet és 10-et: 15m négyzet mínusz 50m plusz 15 egyenlő 0.',
        show: [GR('q', F6, 'az origó középpontú, √10 sugarú kör és a Q(5; 5) pont', 520), lev(bh(E(`25 − 50m + 25${N('m')}`)), E(`10${N('m')} + 10`), E(`− 10${N('m')},  − 10`)), lev(bh(E(`15${N('m')} − 50m + 15`)), '0', ': 5')] },
      { say: 'Osztok 5-tel: 3m négyzet mínusz 10m plusz 3 egyenlő 0. A megoldóképletben a gyökjel alatt 100 mínusz 36, vagyis 64 áll, a gyöke 8.',
        show: [lev(E(`3${N('m')} − 10m + 3`), '0', 'megoldóképlet'), lev('m<sub>1,2</sub>', jh(`${tort('10 ± √(100 − 36)', 6)} = ${tort('10 ± 8', 6)}`))] },
      { say: 'Az egyik meredekség 18 hatod, vagyis 3. A másik 2 hatod, vagyis egyharmad.',
        show: [lev('m<sub>1</sub>', `${tort(18, 6)} = 3`, null, { uj: true, tone: 'purple' }), lev('m<sub>2</sub>', `${tort(2, 6)} = ${tort(1, 3)}`, null, { tone: 'purple' })] },
      { say: 'Visszaírom az egyenes egyenletébe. A két érintő: y egyenlő 3x mínusz 10, és x mínusz 3y egyenlő mínusz 10.',
        show: [cs('q', { mutat: ['e'] }), valasz(`m = 3:   ${E('3x − y = 10')}\nm = ${tort(1, 3)}:   ${E('x − 3y = −10')}`)] },
      { say: 'Az ábra szimmetrikus az y egyenlő x egyenesre, és a két meredekség egymás reciproka. Ez jó jel.', show: telj(sor('green', '✓', `Ellenőrzés: szimmetria az y = x egyenesre: 3 és ${tort(1, 3)} egymás reciproka ✓`)) },
    ] },
    // 8
    { kicker: 'Érintő', title: 'Külső pont: Thalész-kör', steps: [
      { say: 'Ha az érintési pontok is kellenek, van egy szebb út. A sugár merőleges az érintőre, ezért az érintési pontokból a KQ szakasz derékszögben látszik.',
        show: [GR('t', F7, 'a kör, a Q(5; 5) pont és a két érintőszakasz', 560), cs('t', { mutat: ['s'] }), sor('blue', '1', 'KE₁Q és KE₂Q szög = 90°')] },
      { say: 'Tehát rajta vannak a KQ átmérőjű Thalész-körön! A középpontja 2,5; 2,5, a sugár négyzete 12,5. Kibontva: x négyzet plusz y négyzet mínusz 5x mínusz 5y egyenlő 0.',
        show: [cs('t', { mutat: ['t'] }), sor('green', '2', `Thalész-kör:\n${E(`${N('x')} + ${N('y')} − 5x − 5y = 0`)}`)] },
      { say: 'Az eredeti körön x négyzet plusz y négyzet egyenlő 10. Ezt beírva: 10 mínusz 5x mínusz 5y egyenlő 0. Hozzáadok 5x-et és 5y-t, aztán osztok 5-tel: x plusz y egyenlő 2.',
        show: [lev('10 − 5x − 5y', '0', '+ 5x,  + 5y'), lev('10', '5x + 5y', ': 5'), lev('2', 'x + y')] },
    ] },
    // 9
    { kicker: 'Érintő', title: 'Érintési pontok és az érintőszakasz', steps: [
      { say: 'Kivonok x-et: y egyenlő 2 mínusz x. Ezt visszaírom az eredeti körbe, felbontom a zárójelet, és összevonok.',
        show: [GR('t', F7, 'a kör, a Q(5; 5) pont és a két érintőszakasz', 500), cs('t', { mutat: ['s', 't'] }), lev(E(`${N('x')} + ${N('(2 − x)')}`), '10', 'zárójelbontás'), lev(E(`2${N('x')} − 4x + 4`), '10', '− 10')] },
      { say: 'Kivonok 10-et, és osztok 2-vel: x négyzet mínusz 2x mínusz 3 egyenlő 0.',
        show: [lev(E(`2${N('x')} − 4x − 6`), '0', ': 2'), lev(E(`${N('x')} − 2x − 3`), '0', 'megoldóképlet')] },
      { say: 'A gyökjel alatt 4 plusz 12, vagyis 16 áll. Az egyik gyök 6 fele, az 3, a másik mínusz 2 fele, az mínusz 1.',
        show: [lev('x<sub>1,2</sub>', jh(`${tort('2 ± √(4 + 12)', 2)} = ${tort('2 ± 4', 2)}`)), lev('x<sub>1</sub>', '3', 'y = 2 − 3 = −1', { uj: true, tone: 'purple' }), lev('x<sub>2</sub>', '−1', 'y = 2 + 1 = 3', { tone: 'purple' })] },
      { say: 'Az érintési pontok 3; mínusz 1 és mínusz 1; 3.',
        show: [cs('t', { mutat: ['p'] }), valasz(`${pt('E₁', 3, -1)},   ${pt('E₂', -1, 3)}`)] },
      { say: 'Az érintőszakasz hosszához még ez sem kell, csak Pitagorasz: KQ négyzet mínusz r négyzet, 50 mínusz 10, a gyöke körülbelül 6,32.',
        show: telj(kiemelt('green', 'Az érintőszakasz hossza', `QE = √(${N('KQ')} − ${N('r')}) = √(50 − 10) = √40 ≈ 6,32`)) },
    ] },
    // 10
    { kicker: 'Csapda', title: 'Az eltűnő érintő', steps: [
      { say: 'Egy csapda! A kör középpontja 1; 2, a sugara 2, a külső pont Q 3; 6. Ugyanúgy indulunk, m meredekséggel.',
        show: [GR('f', F8, 'a K(1; 2) középpontú, 2 sugarú kör és a Q(3; 6) pont', 540), sor('blue', '1', E('mx − y + 6 − 3m = 0'))] },
      { say: 'A középpont távolsága az egyenestől legyen 2. Szorzok a nevezővel, és négyzetre emelek.',
        show: [lev(tort('|4 − 2m|', '√(m² + 1)'), '2', '· √(m² + 1),  ( )²'), lev(N('(4 − 2m)'), E(`4(${N('m')} + 1)`), 'zárójelbontás')] },
      { say: 'Felbontom a zárójeleket, és osztok 4-gyel. Mindkét oldalon m négyzet van, és kiesik!',
        show: [lev(bh(E(`16 − 16m + 4${N('m')}`)), E(`4${N('m')} + 4`), ': 4'), lev(E(`4 − 4m + ${N('m')}`), E(`${N('m')} + 1`), E(`− ${N('m')},  − 4`))] },
      { say: 'Kivonok 4-et is: mínusz 4m egyenlő mínusz 3. Osztok mínusz 4-gyel. Csak egy megoldás marad: m egyenlő háromnegyed.',
        show: [lev('−4m', '−3', ': (−4)'), cs('f', { mutat: ['e'] }), lev('m', tort(3, 4))] },
    ] },
    // 11
    { kicker: 'Csapda', title: 'Hol van a másik érintő?', steps: [
      { say: 'A háromnegyed meredekségű érintő egyenlete rendezve 3x mínusz 4y egyenlő mínusz 15.',
        show: [GR('f', F8, 'a K(1; 2) középpontú, 2 sugarú kör és a Q(3; 6) pont', 540), cs('f', { mutat: ['e'] }), sor('purple', '1', `m = ${tort(3, 4)}:   ${E('3x − 4y = −15')}`)] },
      { say: 'De külső pontból két érintő van. Hol a másik? A függőleges egyenesnek nincs meredeksége, ezért az m-es egyenlet nem találja meg! Ez az x egyenlő 3.',
        show: [cs('f', { mutat: ['f'] }), sor('green', '!', 'a függőleges érintő: x = 3')] },
      { say: 'Ellenőrzés: az x egyenlő 3 egyenes a középponttól 3 mínusz 1, vagyis 2 egységre van, ez a sugár.', show: [valasz(`${E('3x − 4y = −15')}   és   ${E('x = 3')}`), telj(eredmeny('Ha csak egy m jön ki: a másik érintő függőleges!'))] },
    ] },
    // 12
    { kicker: 'Két kör', title: 'Mikor érinti egymást két kör?', steps: [
      { say: 'Két kör helyzetét a középpontok távolsága dönti el, ezt a 11.4-es emelt videóban láttad. Az egyik kör középpontja 1; 2, a sugara 4. A másiké 9; 8. Mekkora sugárral érinti az elsőt?',
        show: [GR('k', F9, 'az O₁(1; 2) középpontú, 4 sugarú kör és az O₂(9; 8) pont', 560), sor('blue', '❓', `r₁ = 4,   ${pt('O₁', 1, 2)},   ${pt('O₂', 9, 8)}`)] },
      { say: 'A középpontok távolsága gyök 64 plusz 36, vagyis 10.', show: sor('blue', '1', 'd = √(8² + 6²) = 10') },
      { say: 'Kívülről érintik egymást, ha a sugarak összege 10. Tehát 4 plusz r 2 egyenlő 10. Kivonok 4-et: a másik sugár 6.',
        show: [cs('k', { mutat: ['a'] }), lev('4 + r₂', '10', '− 4,  kívülről', { tone: 'green' }), lev('r₂', '6', null, { tone: 'green' })] },
      { say: 'Belülről érintik egymást, ha a sugarak különbsége 10. Tehát r 2 mínusz 4 egyenlő 10. Hozzáadok 4-et: a másik sugár 14, a nagy kör magába zárja a kicsit.',
        show: [cs('k', { mutat: ['b'] }), lev('r₂ − 4', '10', '+ 4,  belülről', { uj: true, tone: 'red' }), lev('r₂', '14', null, { tone: 'red' })] },
      { say: 'Ha a feladat csak annyit mond, hogy érintik egymást, mindkét esetet vizsgálni kell!', show: [valasz('r₂ = <b>6</b>   vagy   r₂ = <b>14</b>'), jegyzet('„Érintik egymást” = kívülről <b>vagy</b> belülről!')] },
    ] },
    // 13
    { kicker: 'Két kör', title: 'Két kör közös húrja', steps: [
      { say: 'Hol metszi egymást ez a két kör? Az egyik x négyzet plusz y négyzet egyenlő 25, a másik x mínusz 7 a négyzeten plusz y mínusz 1 a négyzeten egyenlő 25.',
        show: [GR('h', F10, 'két egymást metsző, 5 sugarú kör', 640), sor('blue', '❓', `${E(`${N('x')} + ${N('y')} = 25`)}\n${KE(7, 1, 25)}`)] },
      { say: 'Kibontom a másodikat: x négyzet plusz y négyzet mínusz 14x mínusz 2y plusz 50 egyenlő 25.',
        show: sor('blue', '•', `kibontva a második:\n${E(`${N('x')} + ${N('y')} − 14x − 2y + 50 = 25`)}`) },
      { say: 'Kivonom az első egyenletből. A négyzetes tagok kiesnek, és marad 14x plusz 2y mínusz 50 egyenlő 0. Hozzáadok 50-et.',
        show: [lev('14x + 2y − 50', '0', '+ 50'), lev('14x + 2y', '50', ': 2')] },
      { say: 'Osztok 2-vel: 7x plusz y egyenlő 25. Mindkét közös pont teljesíti ezt az egyenletet, tehát ez a közös húr egyenese.',
        show: [lev('7x + y', '25'), cs('h', { mutat: ['h'] })] },
    ] },
    // 14
    { kicker: 'Két kör', title: 'Két kör metszéspontjai', steps: [
      { say: 'Az egyenes egyenletéből y egyenlő 25 mínusz 7x. Ezt írd vissza az első körbe! Felbontom a zárójelet, és összevonok.',
        show: [GR('h', F10, 'két egymást metsző, 5 sugarú kör', 580), cs('h', { mutat: ['h'] }), lev(bh(E(`${N('x')} + ${N('(25 − 7x)')}`)), '25', 'zárójelbontás'), lev(bh(E(`50${N('x')} − 350x + 625`)), '25', '− 25')] },
      { say: 'Kivonok 25-öt, és osztok 50-nel: x négyzet mínusz 7x plusz 12 egyenlő 0.',
        show: [lev(bh(E(`50${N('x')} − 350x + 600`)), '0', ': 50'), lev(E(`${N('x')} − 7x + 12`), '0', 'megoldóképlet')] },
      { say: 'A gyökjel alatt 49 mínusz 48, vagyis 1 áll. A gyökök 3 és 4. Az y pedig 25 mínusz 21, az 4, illetve 25 mínusz 28, az mínusz 3.',
        show: [lev('x<sub>1,2</sub>', jh(`${tort('7 ± √(49 − 48)', 2)} = ${tort('7 ± 1', 2)}`)), lev('x<sub>1</sub>', '3', 'y = 25 − 21 = 4', { uj: true, tone: 'purple' }), lev('x<sub>2</sub>', '4', 'y = 25 − 28 = −3', { tone: 'purple' }), cs('h', { mutat: ['m'] }), valasz(`${pt('A', 3, 4)},   ${pt('B', 4, -3)}`)] },
      { say: 'Az egyenes normálvektora 7; 1, ez éppen a két középpontot összekötő vektor. A közös húr mindig merőleges a középpontok egyenesére.',
        show: [cs('h', { mutat: ['c'] }), telj(eredmeny('Két kör: vond ki egymásból az egyenleteket!'))] },
    ] },
    // 15
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: hol volt a földrengés?', steps: [
      { say: 'És itt a videó eleji kérdés! Az állomások: A az origó, B 11; mínusz 2, C mínusz 3; 12, egy egység 10 kilométer. A távolságok 5, 10 és 10 egység: mindegyik állomás egy kört ad.',
        show: [GR('g', F11, 'a három mérőállomás: A(0; 0), B(11; −2), C(−3; 12)', 580), cs('g', { mutat: ['k'] }), sor('blue', '1', `${E(`${N('x')} + ${N('y')} = 25`)}\n${KE(11, -2, 100)}\n${KE(-3, 12, 100)}`)] },
      { say: 'Kibontom a zárójeleket, és kivonom az elsőből a másodikat. A négyzetes tagok kiesnek, marad 22x mínusz 4y mínusz 125 egyenlő mínusz 75. Hozzáadok 125-öt: 22x mínusz 4y egyenlő 50.',
        show: [szl(360)('22x − 4y − 125', '25 − 100', '+ 125'), szl(360)('22x − 4y', '50')] },
      { say: 'Most az elsőből a harmadikat vonom ki: mínusz 6x plusz 24y mínusz 153 egyenlő mínusz 75. Hozzáadok 153-at, és osztok 6-tal: mínusz x plusz 4y egyenlő 13. Megvan a két egyenes!',
        show: [szl(360)('−6x + 24y − 153', '25 − 100', '+ 153', { uj: true, tone: 'purple' }), szl(360)('−6x + 24y', '78', ': 6', { tone: 'purple' }), cs('g', { mutat: ['h'] }), szl(360)('−x + 4y', '13', null, { tone: 'purple' })] },
    ] },
    // 16
    { kicker: 'A fejtörő', title: 'A földrengés helye: a két egyenes', steps: [
      { say: 'Megoldom az egyenletrendszert. Az y-os tagok egymás ellentettjei, ezért összeadom a két egyenletet: 21x egyenlő 63.',
        show: [GR('g', F11, 'a három mérőállomás: A(0; 0), B(11; −2), C(−3; 12)', 580), cs('g', { mutat: ['k', 'h'] }), lev('22x − 4y', '50'), lev('−x + 4y', '13', 'összeadás'), lev('21x', '63', ': 21', { uj: true, tone: 'purple' })] },
      { say: 'Az x egyenlő 3. Beírom a másodikba: mínusz 3 plusz 4y egyenlő 13. Hozzáadok 3-at, osztok 4-gyel: y egyenlő 4.',
        show: [lev('x', '3', null, { tone: 'purple' }), lev('−3 + 4y', '13', '+ 3', { uj: true }), lev('4y', '16', ': 4'), lev('y', '4')] },
      { say: 'Itt volt a földrengés: 30 kilométerre keletre és 40 kilométerre északra az A állomástól!',
        show: [cs('g', { mutat: ['e'] }), valasz(`${pt('E', 3, 4)}:   30 km keletre,\n40 km északra az A-tól`)] },
      { say: 'Két kör két helyet adna, ezért kell a harmadik állomás. Nagyon hasonlóan, csak gömbökkel dolgozik a GPS is.', show: jegyzet('Két kör: 2 lehetséges hely.   Három kör: 1.') },
      { say: 'Ellenőrzés: a B-től a különbség 8 és 6, a távolság 10. A C-től 6 és 8, ez is 10.', show: telj(ELL('EA = 5,   EB = √(8² + 6²) = 10,   EC = √(6² + 8²) = 10 ✓')) },
    ] },
    // 17
    { kicker: 'Paraméter', title: 'Hány közös pont van az m értékétől függően?', steps: [
      { say: 'Hány közös pontja van az x négyzet plusz y négyzet egyenlő 20 körnek és az y egyenlő mx plusz 10 egyenesnek? Az egyenes mindig átmegy a 0; 10 ponton, csak a meredeksége változik.',
        show: [GR('m', F12, 'az origó középpontú, √20 sugarú kör és a T(0; 10) pont', 520), sor('blue', '❓', `${E(`${N('x')} + ${N('y')} = 20`)},   ${E('y = mx + 10')}`)] },
      { say: 'Az origó távolsága az egyenestől 10 per gyök m négyzet plusz 1. Érintőnél ez a sugár, gyök 20. Négyzetre emelek, és szorzok a nevezővel.',
        show: [lev(tort(10, '√(m² + 1)'), '√20', '( )²'), lev(tort(100, 'm² + 1'), '20', E(`· (${N('m')} + 1)`)), lev('100', E(`20(${N('m')} + 1)`), ': 20')] },
      { say: 'Osztok 20-szal, kivonok 1-et: m négyzet egyenlő 4. Két eset van, m egyenlő 2 vagy mínusz 2. Ez a két érintő.',
        show: [lev('5', E(`${N('m')} + 1`), '− 1'), lev('4', N('m'), '√,  2 eset'), cs('m', { mutat: ['e'] }), sor('red', '•', 'm = 2   vagy   m = −2:   érintő (1 pont)')] },
    ] },
    // 18
    { kicker: 'Paraméter', title: 'Szelő, vagy nincs közös pont', steps: [
      { say: 'Ha az egyenes meredekebb ennél, például m egyenlő 4, akkor belevág a körbe. Két közös pont van.', show: [GR('m', F12, 'az origó középpontú, √20 sugarú kör és a T(0; 10) pont', 520), cs('m', { mutat: ['e', 's'] }), sor('red', '1', 'm = 2   vagy   m = −2:   érintő (1 pont)'), sor('green', '2', 'm &lt; −2   vagy   m &gt; 2:   szelő (2 pont)')] },
      { say: 'Ha laposabb, például m egyenlő 1, elmegy a kör fölött. Nincs közös pont.', show: [cs('m', { mutat: ['k'] }), sor('amber', '3', '−2 &lt; m &lt; 2:   nincs közös pont')] },
      { say: 'Paraméteres feladatnál először a határesetet, az érintést keresd meg, aztán nézd meg, mi van a két oldalán!', show: telj(eredmeny('Először az érintés, aztán a két oldala')) },
    ] },
    // 19
    { kicker: 'Kör feltételekből', title: 'Kör három ponton át: két egyenlő távolság', steps: [
      { say: 'Írjuk fel az A 5; 7, B mínusz 2; 6 és C 2; mínusz 2 ponton átmenő kör egyenletét!',
        show: [GR('p', F13, 'az ABC háromszög', 540), sor('blue', '❓', `${pt('A', 5, 7)},   ${pt('B', -2, 6)},   ${pt('C', 2, -2)}`)] },
      { say: 'A K u; v középpont egyenlő messze van mindhárom ponttól. Felírom az A-tól és a B-től mért távolság négyzetét. Kibontva az u négyzet és a v négyzet kiesik.',
        show: [sor('purple', '1', `KA = KB:   ${E(`${N('(5 − u)')} + ${N('(7 − v)')} =`)}\n${E(`= ${N('(−2 − u)')} + ${N('(6 − v)')}`)}`), lev(bh('74 − 10u − 14v'), jh('40 + 4u − 12v'))] },
      { say: 'Egy oldalra rendezem az ismeretleneket: mínusz 14u mínusz 2v egyenlő mínusz 34. Osztok mínusz 2-vel: 7u plusz v egyenlő 17. Ez az AB felezőmerőlegese.',
        show: [lev('−14u − 2v', '−34', ': (−2)'), cs('p', { mutat: ['f'] }), lev('7u + v', '17')] },
      { say: 'Ugyanígy a B és a C pontra: 40 plusz 4u mínusz 12v egyenlő 8 mínusz 4u plusz 4v. Rendezve 8u mínusz 16v egyenlő mínusz 32, 8-cal osztva u mínusz 2v egyenlő mínusz 4.',
        show: [lev(bh('40 + 4u − 12v'), jh('8 − 4u + 4v'), null, { uj: true, tone: 'purple' }), lev('8u − 16v', '−32', ': 8', { tone: 'purple' }), lev('u − 2v', '−4', null, { tone: 'purple' })] },
    ] },
    // 20
    { kicker: 'Kör feltételekből', title: 'Kör három ponton át: a középpont', steps: [
      { say: 'Jöhet az egyenletrendszer. Az elsőből v egyenlő 17 mínusz 7u. Ezt írom be a másodikba a v helyére.',
        show: [GR('p', F13, 'az ABC háromszög', 540), cs('p', { mutat: ['f'] }), lev('v', '17 − 7u', '1. egyenlet'), lev('u − 2(17 − 7u)', '−4', 'zárójelbontás', { uj: true, tone: 'purple' })] },
      { say: 'Felbontva és összevonva 15u mínusz 34 egyenlő mínusz 4. Hozzáadok 34-et: 15u egyenlő 30, tehát u egyenlő 2.',
        show: [lev('15u − 34', '−4', '+ 34', { tone: 'purple' }), lev('15u', '30', ': 15', { tone: 'purple' }), lev('u', '2', null, { tone: 'purple' })] },
      { say: 'Az v pedig 17 mínusz 14, az 3. A középpont 2; 3, a sugár négyzete a KA-ból 9 plusz 16, 25.',
        show: [lev('v', '17 − 7 · 2 = 3', null, { uj: true }), cs('p', { mutat: ['k', 'kor'] }), sor('purple', '•', `${pt('K', 2, 3)},   ${N('r')} = ${N('3')} + ${N('4')} = 25`), valasz(KE(2, 3, 25))] },
      { say: 'Mielőtt nekiállsz: nézd meg, nincs-e derékszög a háromszögben! Ha van, Thalész miatt az átfogó felezőpontja a középpont, és két sorban kész vagy.',
        show: telj(jegyzet('Derékszögű háromszögnél gyorsabb: a középpont az átfogó felezőpontja!')) },
    ] },
    // 21
    { kicker: 'Ponthalmaz', title: 'Ha a feltételből kör születik', steps: [
      { say: 'Mely P pontok vannak kétszer olyan messze az A pontból, mint a B-ből? Az A az origó, a B a 6; 0.',
        show: [GR('a', F14, 'az A(0; 0) és a B(6; 0) pont', 620), cs('a', { mutat: ['p'] }), sor('blue', '❓', 'PA = 2 · PB')] },
      { say: 'Legyen P x; y. A gyökök miatt a távolságok négyzetével számolok, ezért mindkét oldalt négyzetre emelem. A kettes is négyzetre emelődik, abból 4 lesz!',
        show: [lev('PA', '2 · PB', '( )²'), lev(N('PA'), `<b>4</b> · ${N('PB')}`)] },
    ] },
    // 22
    { kicker: 'Ponthalmaz', title: 'A feltétel egyenlete', steps: [
      { say: 'Beírom a koordinátákat: x négyzet plusz y négyzet egyenlő 4-szer, zárójelben x mínusz 6 a négyzeten plusz y négyzet.',
        show: lev(E(`${N('x')} + ${N('y')}`), E(`4 · (${N('(x − 6)')} + ${N('y')})`), 'zárójelbontás') },
      { say: 'Felbontom a zárójelet: a jobb oldal 4x négyzet mínusz 48x plusz 144 plusz 4y négyzet. Kivonok x négyzetet és y négyzetet.',
        show: [lev(E(`${N('x')} + ${N('y')}`), jh(E(`4${N('x')} − 48x + 144 + 4${N('y')}`)), E(`− ${N('x')},  − ${N('y')}`)), lev('0', jh(E(`3${N('x')} − 48x + 144 + 3${N('y')}`)), ': 3')] },
      { say: 'Osztok 3-mal, aztán kivonok 48-at. A teljes négyzethez a 16 felének a négyzete kell, vagyis 64: ezt mindkét oldalhoz hozzáadom.',
        show: [lev('0', E(`${N('x')} − 16x + 48 + ${N('y')}`), '− 48'), lev('−48', E(`${N('x')} − 16x + ${N('y')}`), '+ 64')] },
      { say: 'Mínusz 48 plusz 64 az 16. A jobb oldalon összeállt a teljes négyzet: x mínusz 8 a négyzeten plusz y négyzet.',
        show: lev('16', E(`${N('(x − 8)')} + ${N('y')}`)) },
    ] },
    // 23
    { kicker: 'Ponthalmaz', title: 'A ponthalmaz egy kör', steps: [
      { say: 'Nézd meg, mit kaptunk: x mínusz 8 a négyzeten plusz y négyzet egyenlő 16. Ez egy kör!', show: [GR('a', F14, 'az A(0; 0) és a B(6; 0) pont', 620), cs('a', { mutat: ['p', 'kor'] }), valasz(KE(8, 0, 16))] },
      { say: 'Ellenőrzés: a 12; 0 pont az A-tól 12, a B-től 6 egységre van. A tipikus hiba, hogy a 2-es nem emelődik négyzetre, akkor egészen más jön ki.',
        show: [telj(ELL(`${kk(12, 0)}:   PA = 12 = 2 · 6 = 2 · PB ✓`)), telj(jegyzet(`PA = 2PB   ⟶   ${N('PA')} = <b>4</b>${N('PB')}`))] },
    ] },
    // 24
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! A kör egyenlete: x plusz 1 a négyzeten plusz y mínusz 2 a négyzeten egyenlő 25. a) Igazold, hogy a P 2; 6 pont a körön van, és írd fel a P-beli érintő egyenletét! b) Írd fel a vele párhuzamos másik érintő egyenletét is! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 3, html: `A kör egyenlete:   ${KE(-1, 2, 25)}.\na)  Igazold, hogy a ${pt('P', 2, 6)} pont a körön van, és írd fel a P-beli érintő egyenletét!\nb)  Írd fel a vele párhuzamos másik érintő egyenletét is!` }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 25
    { kicker: 'Gyakorlás', title: 'Megoldás: két párhuzamos érintő', steps: [
      { say: 'A P-t beírva: 2 plusz 1 a négyzeten 9, 6 mínusz 2 a négyzeten 16, összesen 25. Rajta van.',
        show: [GR('s', F16, 'a K(−1; 2) középpontú, 5 sugarú kör és a P(2; 6) pont', 580), sor('blue', 'a', `${N('3')} + ${N('4')} = 25   ⟶   a körön van`)] },
      { say: 'A normálvektor a KP: 3; 4. Az érintő: 3x plusz 4y egyenlő 3-szor 2 plusz 4-szer 6, vagyis 30.',
        show: [cs('s', { mutat: ['n'] }), lev('3x + 4y', '3 · 2 + 4 · 6', `${V('n')} = ${kk(3, 4)}`, { tone: 'red' }), lev('3x + 4y', '30', null, { tone: 'red' })] },
      { say: 'A másik érintő a P átellenes pontjában van. A P-t tükrözöd a középpontra: mínusz 4; mínusz 2.', show: [cs('s', { mutat: ['f'] }), sor('amber', 'b', `P′ = ${kk('2 · (−1) − 2', '2 · 2 − 6')} = ${kk(-4, -2)}`)] },
      { say: 'Ugyanaz a normálvektor, csak más pont: 3x plusz 4y egyenlő mínusz 12 mínusz 8, vagyis mínusz 20.',
        show: [lev('3x + 4y', '3 · (−4) + 4 · (−2)', null, { tone: 'amber' }), lev('3x + 4y', '−20', null, { tone: 'amber' }), telj(valasz(`${E('3x + 4y = 30')},   ${E('3x + 4y = −20')}`))] },
      { say: 'Ellenőrzés: a két párhuzamos érintő távolsága 50 osztva 5-tel, az 10. Ez pont az átmérő.', show: telj(ELL(`${tort('|30 − (−20)|', 5)} = 10 = 2r ✓`)) },
    ] },
    // 26
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Érintő a kör egy pontjában: a sugár a normálvektor. De előbb ellenőrizd, hogy a pont a körön van!', show: sor('blue', '1', `érintő a P pontban: ${V('n')} = KP vektor   (P legyen a körön!)`) },
      { say: 'Adott irányból vagy külső pontból: a középpont távolsága az egyenestől a sugár. Ha csak egy meredekség jön ki, a másik érintő függőleges.', show: sor('purple', '2', 'adott irány, külső pont: d = r;      egyetlen m   ⟶   a másik függőleges') },
      { say: 'Két körnél a középpontok távolságát nézed, a metszéspontokhoz pedig kivonod egymásból az egyenleteket.', show: sor('green', '3', 'két kör: d és r₁ ± r₂;      közös húr: a két egyenlet különbsége') },
      { say: 'Kör feltételekből: írd fel, hogy a középpont egyenlő messze van a pontoktól.', show: sor('amber', '4', 'kör pontokból: KA = KB = KC   ⟶   egyenletrendszer') },
      { say: 'A következő videóban emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Sugár ⊥ érintő, és d = r! 💪') },
    ] },
  ],
};
