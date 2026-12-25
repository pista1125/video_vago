// Érettségi · Emelt szint · 13. Vektorok és koordinátageometria · 13.4 A kör egyenlete, kör és egyenes · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2024. máj. 8. a) (3 p), 2022. okt. 1. a), b) (2 + 3 p), 2025. máj. 4. a) (7 p) – összesen 15 pont,
// a szöveg a feladatlapokról, a pontozás a javítási-értékelési útmutatókból; négy saját, emelt szintű gyakorló feladat és a házi kihívás.
// Már más videóban szerepel (csak visszautalás): 2022. okt. 1. c) – 11.4 E FM; 2024. máj. 8. c) – 3.1 E FM. Más altémáé: 2024. máj. 8. b) – 13.3 E FM; 2025. máj. 4. b), 2022. máj. 9. a), b) – 13.5 E FM.
// Párja: ../emelt_tananyag (a példáit nem ismétli). Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19. Ábrák: ../abrak134.js és a közös ../../koordgeo.js.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET } = require('../../../../engine/elemek');
const { koord, GR, kor, korR, pont, pontN, uton, sugar, erinto, KE, E, N, kk, pt, V } = require('../abrak134');

const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const S = Math.sqrt;
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

// 1. 2024. máj. 8. a)
const F1 = koord({ x: [-6, 10], y: [-2, 14], W: 500, lepes: 1, szam: 2, kihagyX: [2] }, [
  korR('kor', [2, 6], S(53)), sugar([2, 6], [9, 8], '√53', { k: 'kor' }), pont([2, 6], 'K', 'l', { k: 'k' })]);
// 2. 2022. okt. 1.
const F2 = koord({ x: [-12, 3], y: [-8, 6], W: 540, kihagyX: [-4, -2, 2], kihagyY: [2] }, [
  korR('kor', [-6, -2], 5), { t: 'vektor', k: 'n', r: true, a: [-6, -2], b: [-3, 2], nev: 'n(3; 4)', szin: 'green', masik: true, m: 32 }, erinto([-6, -2], [-3, 2], { k: 'e', nev: 'e', nx: 1.6, nd: [14, -20] }),
  pont([-6, -2], 'C', 'l', { m: 30 }), pont([-3, 2], 'P', 'fj', { m: 30 })]);
// 3. 2025. máj. 4. a)
const F3 = koord({ x: [-8, 9], y: [-1, 17], W: 560, lepes: 1, szam: 2, kihagyY: [8, 10] }, [
  { t: 'szak', a: [5, 14], b: [7, 6], szin: 'blue', w: 6 }, { t: 'egyenes', k: 'f', r: true, n: [1, -4, -34], szin: 'green', nev: 'f', nx: -7, nd: [0, -26] }, { t: 'derek', k: 'f', r: true, c: [6, 10], a: [5, 14], b: [2, 9], m: 20 },
  korR('kor', [0, 8.5], S(55.25)), { t: 'tx', k: 'f', r: true, p: [6, 10], s: 'F', szin: 'green', d: [24, 4], m: 34 }, { t: 'pont', k: 'k', r: true, p: [0, 8.5], szin: 'purple', nev: 'K(0; 8,5)', d: 'lb', dd: 62, m: 30 },
  { t: 'szak', k: 'r', r: true, a: [0, 8.5], b: [5, 14], szin: 'amber' }, { t: 'szak', k: 'r', r: true, a: [0, 8.5], b: [7, 6], szin: 'amber' }, pont([5, 14], 'A', 'f', { m: 28 }), pont([7, 6], 'B', 'l', { m: 28 })]);
// a fejtörő: az asztal a sarokban (1 egység = 10 cm)
const FF = koord({ x: [-1, 11], y: [-1, 11], W: 540, kihagyX: [1], kihagyY: [2] }, [
  korR('a', [5, 5], 5, { fill: 'sarga', op: 0.5 }), sugar([5, 5], [1, 2], 'r', { k: 'a' }), korR('b', [1, 1], 1, { szin: 'red', w: 5 }),
  { t: 'szak', a: [0, 0], b: [10.8, 0], szin: '#8a6a3a', w: 9 }, { t: 'szak', a: [0, 0], b: [0, 10.8], szin: '#8a6a3a', w: 9 }, { t: 'pont', k: 'a', r: true, p: [5, 5], szin: 'purple', nev: 'K(r; r)', d: 'j', dd: 62, m: 34 },
  { t: 'pont', p: [1, 2], nev: 'P', d: 'f', m: 34, dd: 28, szin: 'blue' }]);
// 4. két merőleges érintő
const F4 = koord({ x: [-3, 6], y: [-5, 3], W: 580, kihagyY: [-2] }, [
  { t: 'sokszog', k: 'n', r: true, p: [[1, -1], [3, -2], [4, 0], [2, 1]], fill: 'sarga', szin: false }, kor([1, -1], S(5)), erinto([1, -1], [3, -2], { k: 'e', nev: 'e₁', ny: -4, nd: [32, 0] }), erinto([1, -1], [2, 1], { k: 'e', nev: 'e₂', nx: -1.4, nd: [10, -26] }),
  { t: 'szak', k: 'n', r: true, a: [1, -1], b: [3, -2], szin: 'amber' }, { t: 'szak', k: 'n', r: true, a: [1, -1], b: [2, 1], szin: 'amber' }, { t: 'derek', k: 'n', r: true, c: [4, 0], a: [3, -2], b: [2, 1] },
  pont([1, -1], 'K', 'l', { m: 30 }), pont([4, 0], 'Q', 'fj', { m: 30 })]);
// 5. két érintkező kör
const F5 = koord({ x: [-10, 34], y: [-10, 32], W: 520, szam: 10 }, [
  kor([1, 2], 5), { t: 'szak', a: [1, 2], b: [13, 11], szin: 'szurke', w: 4 }, korR('a', [13, 11], 10, { szin: 'green' }), korR('b', [13, 11], 20, { szin: 'red' }), { t: 'pont', k: 'a', r: true, p: [5, 5], szin: 'green', nev: 'E', d: 'f', m: 36, dd: 32 }, { t: 'pont', k: 'b', r: true, p: [-3, -1], szin: 'red', nev: 'F', d: 'b', m: 36, dd: 26 },
  { t: 'egyenes', k: 'e', r: true, n: [4, 3, 35], szin: 'amber', nev: 'e', ny: 28, nd: [22, 0] }, { t: 'pont', k: 'o', r: true, p: [1, 2], nev: 'O₁', d: 'l', m: 32, dd: 26 }, { t: 'pont', p: [13, 11], nev: 'O₂', d: 'j', m: 32 }]);
// 6. paraméteres kör
const F6 = koord({ x: [-7, 8], y: [-7, 3], W: 600, kihagyY: [-4] }, [
  { t: 'szak', a: [-7, -2], b: [8, -2], szin: 'szurke', szagg: '12 9', w: 4 }, korR('b', [-1.5, -2], 1.5, { szin: 'green' }), { t: 'pont', k: 'b', r: true, p: [-1.5, -2], szin: 'green' }, { t: 'tx', k: 'b', r: true, p: [-1.5, -3.5], s: 'p = −1,5', szin: 'green', d: [-10, 26], m: 32 },
  korR('a', [4, -2], S(5)), { t: 'pont', k: 'a', r: true, p: [4, -2], szin: 'purple' }, { t: 'tx', k: 'a', r: true, p: [4, -2 - S(5)], s: 'p = 4', szin: 'purple', d: [0, 26], m: 32 }]);
// 7. legközelebbi pont
const F7 = koord({ x: [-6, 17], y: [-5, 16], W: 580, szam: 4, kihagyY: [12] }, [
  kor([1, 2], 5), { t: 'egyenes', n: [3, 4, 61], szin: 'red', nev: 'e', nx: 15, nd: [8, -24] }, { t: 'szak', k: 'd', r: true, a: [1, 2], b: [7, 10], szin: 'blue', szagg: '12 9' }, { t: 'derek', k: 'd', r: true, c: [7, 10], a: [1, 2], b: [11, 7], m: 22 },
  uton([4, 6], [7, 10], { k: 'm' }), pont([4, 6], 'P', 'j', { k: 'm', szin: 'green', m: 30 }), { t: 'pont', k: 'x', r: true, p: [-2, -2], szin: 'amber', nev: 'R', d: 'lb', m: 34 }, pont([1, 2], 'K', 'j', { m: 30 })]);

module.exports = {
  id: 'erettsegi_13_4_emelt_kor_egyenlete_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 13. Vektorok és koordinátageometria',
  lesson: 'A kör egyenlete, érintők – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most három emelt szintű érettségi feladat jön a körre, összesen 15 pontért, és négy gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy kerek asztalt betolsz a szoba sarkába, úgy, hogy mindkét falhoz hozzáér. A peremének egyik pontja az egyik faltól 10, a másiktól 20 centire van. Mekkora az asztal sugara?',
      show: [{ t: 'iras', text: 'perem: 10 cm és 20 cm a két faltól', at: 0.5 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Két szám is kijön, de csak az egyik lehet asztal. A válasz a videóban lesz! Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.6 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.75 }] },
    { say: 'Lesz érintő a kör pontjában, kör két ponton át, érintkező körök és paraméteres feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Érintő a kör pontjában', szo: 'érintő' }, { html: 'Kör két ponton át', szo: 'két ponton' },
        { html: 'Érintkező körök', szo: 'érintkező' }, { html: 'Paraméter', szo: 'paraméteres' }] } },
    { say: 'Papírt, ceruzát, vonalzót elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '📐'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 13.4', title: 'A kör egyenlete, érintők – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Középpont és sugár a kibontott alakból', steps: [
      KARTYA('Az első 2024 májusából, 3 pontért. A k 1 kör egyenlete: x négyzet mínusz 4x plusz y négyzet mínusz 12y egyenlő 13. Határozd meg a kör sugarát és középpontjának koordinátáit!',
        1, 1, '2024. május · emelt, II. rész, 8. a)', 3, `A k<sub>1</sub> kör egyenlete a derékszögű koordináta-rendszerben   ${E(`${N('x')} − 4x + ${N('y')} − 12y = 13`)}.\na) Határozza meg a k<sub>1</sub> kör sugarát és középpontjának koordinátáit!`),
      { say: 'Teljes négyzetté alakítás! Itt a tagok már jó sorrendben állnak, csak ki kell egészíteni őket.', show: sor('blue', '💡', `−4 fele: −2,   −12 fele: −6`) },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: teljes négyzetek', steps: [
      { say: 'Mindkét oldalhoz hozzáadsz 4-et és 36-ot.',
        show: [GR('a', F1, 'koordináta-rendszer, benne lépésenként a kör', 500), sor('blue', '1', `${E(`(${N('x')} − 4x + <b>4</b>) + (${N('y')} − 12y + <b>36</b>)`)}\n${E('= 13 + <b>4</b> + <b>36</b>')}`)] },
      { say: 'Tehát x mínusz 2 a négyzeten plusz y mínusz 6 a négyzeten egyenlő 53.', show: [cs('a', { mutat: ['k'] }), sor('purple', '2', KE(2, 6, 53))] },
      { say: 'A középpont 2; 6, a sugár gyök 53. Hagyd gyökös alakban, nem kértek kerekítést.', show: [cs('a', { mutat: ['kor'] }), valasz(`${pt('K', 2, 6)},   r = <b>√53</b> (≈ 7,28)`), pontok('átalakítás: 1 + sugár: 1 + középpont: 1')] },
      { say: 'Ellenőrzés: a 9; 8 pontban 49 plusz 4, az 53. Az eredeti egyenletben 81 mínusz 36 plusz 64 mínusz 96, az 13. Stimmel.', show: telj(ELL(`${kk(9, 8)}:   49 + 4 = 53 ✓      81 − 36 + 64 − 96 = 13 ✓`)) },
      { say: 'A feladat folytatása, a körbe írt húrtrapéz, a 13.3-as emelt feladatvideóban van, a c) rész, a rácspontok, a 3.1-es emelt feladatvideóban.', show: telj(sor('indigo', '↺', 'b) húrtrapéz: a 13.3-as,   c) rácspontok: a 3.1-es emelt feladatvideóban')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Kör és érintő', steps: [
      KARTYA('A második 2022 októberéből, 5 pontért. Adott a C mínusz 6; mínusz 2 és a P mínusz 3; 2 pont. a) Írd fel a C középpontú, P ponton átmenő k kör egyenletét! b) Írd fel a k kör P pontra illeszkedő érintőegyenesének egyenletét!',
        2, 1, '2022. október · emelt, I. rész, 1. a), b)', '2 + 3', 'Adott a C(–6; –2) és a P(–3; 2) pont.\na) Írja fel a C középpontú, P ponton átmenő k kör egyenletét!\nb) Írja fel a k kör P pontra illeszkedő érintőegyenesének egyenletét!'),
      { say: 'Mindkét részhez ugyanaz a vektor kell: a CP. A hossza a sugár, az iránya pedig merőleges az érintőre.', show: sor('blue', '💡', 'CP vektor:   a hossza r,   és az érintő normálvektora') },
      { say: 'A c) részt, a tengelyekkel alkotott háromszöget, a 11.4-es emelt feladatvideóban találod.', show: sor('indigo', '↺', 'c) A tengelyekkel alkotott háromszög köré írt köre: a 11.4-es emelt feladatvideóban') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: egy vektor, két válasz', steps: [
      { say: 'A CP vektor végpont mínusz kezdőpont: mínusz 3 mínusz mínusz 6, az 3, és 2 mínusz mínusz 2, az 4. A hossza 5.',
        show: [GR('b', F2, 'a C(−6; −2) és a P(−3; 2) pont', 540), cs('b', { mutat: ['n'] }), sor('blue', '1', `CP vektor = ${kk(3, 4)},   r = √(3² + 4²) = 5`)] },
      { say: 'A kör: x plusz 6 a négyzeten plusz y plusz 2 a négyzeten egyenlő 25.', show: [cs('b', { mutat: ['kor'] }), sor('purple', 'a', KE(-6, -2, 25))] },
      { say: 'Az érintő normálvektora a 3; 4, és átmegy a P-n: 3x plusz 4y egyenlő mínusz 9 plusz 8, vagyis mínusz 1.',
        show: [cs('b', { mutat: ['e'] }), sor('purple', 'b', E('3x + 4y = 3 · (−3) + 4 · 2 = −1'))] },
      { say: 'Kész mindkét egyenlet. A pontozás: a sugár 1, a kör egyenlete 1; a merőlegesség 1, a normálvektor 1, az érintő egyenlete 1 pont.',
        show: [valasz(`a) ${KE(-6, -2, 25)}\nb) ${E('3x + 4y = −1')}`), telj(pontok('a) 1 + 1      b) merőleges: 1 + normálvektor: 1 + egyenlet: 1'))] },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Kör két ponton át', steps: [
      KARTYA('A harmadik 2025 májusából, 7 pontért. Adott az A 5; 14 és a B 7; 6 pont. Írd fel annak a körnek az egyenletét, amely illeszkedik az A és a B pontokra, és a középpontja az y tengelyen van!',
        3, 2, '2025. május · emelt, I. rész, 4. a)', 7, 'Adott az A(5; 14) és a B(7; 6) pont a koordináta-rendszerben.\na) Írja fel annak a körnek az egyenletét, amely illeszkedik az A és a B pontokra, és a középpontja az y tengelyen van!'),
      { say: 'Hol lehet a középpont? Az A-tól és a B-től egyenlő messze van, tehát rajta van az AB felezőmerőlegesén. És rajta van az y tengelyen. A kettő metszéspontja kell!', show: sor('blue', '💡', 'középpont = AB felezőmerőlegese ∩ y tengely') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: a felezőmerőlegessel', steps: [
      { say: 'Az AB felezőpontja 6; 10. Az AB vektor 2; mínusz 8, ez a felezőmerőleges normálvektora, vagy egyszerűbben az 1; mínusz 4.',
        show: [GR('c', F3, 'az A(5; 14) és a B(7; 6) pont', 560), sor('blue', '1', `${pt('F', 6, 10)},   AB vektor = ${kk(2, -8)}\n${V('n')} = ${kk(1, -4)}`)] },
      { say: 'A felezőmerőleges: x mínusz 4y egyenlő 6 mínusz 40, vagyis mínusz 34.', show: [cs('c', { mutat: ['f'] }), sor('green', '2', `f:   ${E('x − 4y = −34')}`)] },
      { say: 'Az y tengelyen x egyenlő 0, így y egyenlő 8,5. A középpont 0; 8,5.', show: [cs('c', { mutat: ['k'] }), sor('purple', '3', `x = 0   ⟶   y = 8,5   ⟶   K${kk(0, '8,5')}`)] },
      { say: 'A sugár négyzete a KA távolság négyzete: 25 plusz 5,5 négyzet, vagyis 55,25.', show: [cs('c', { mutat: ['r'] }), sor('purple', '4', `${N('r')} = ${N('5')} + ${N('5,5')} = 55,25`)] },
      { say: 'A kör egyenlete: x négyzet plusz y mínusz 8,5 a négyzeten egyenlő 55,25.', show: [cs('c', { mutat: ['kor'] }), valasz(KE(0, 8.5, 55.25))] },
      { say: 'Ellenőrzés a B ponttal: 49 plusz mínusz 2,5 a négyzeten, az 49 plusz 6,25, szintén 55,25.', show: telj(ELL(`${pt('B', 7, 6)}:   ${N('7')} + ${N('(−2,5)')} = 49 + 6,25 = 55,25 ✓`)) },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: rövidebben, és a pontozás', steps: [
      { say: 'Van egy rövidebb út is, felezőmerőleges nélkül. A középpont az y tengelyen van, legyen 0; v. A CA és a CB egyenlő, írd fel a négyzetüket!',
        show: sor('blue', '1', `${pt('C', 0, 'v')}:   ${E(`${N('5')} + ${N('(14 − v)')} = ${N('7')} + ${N('(6 − v)')}`)}`) },
      { say: 'A v négyzet mindkét oldalon kiesik: 221 mínusz 28v egyenlő 85 mínusz 12v. Ebből 16v egyenlő 136, v egyenlő 8,5.',
        show: sor('purple', '2', `${E('221 − 28v = 85 − 12v')}   ⟶   ${E('16v = 136')}   ⟶   v = 8,5`) },
      { say: 'A pontozás az első úton: a gondolat 1, a felezőpont 1, a normálvektor 1, a felezőmerőleges 1, a középpont 1, a sugár 1, a kör egyenlete 1 pont.',
        show: pontok('gondolat: 1 + F: 1 + normálvektor: 1 + f: 1 + középpont: 1 + r: 1 + egyenlet: 1') },
      { say: 'A tipikus hiba: a sugarat 7,43-ra kerekítik, és azt emelik négyzetre. A jobb oldalra a pontos 55,25 kerül!', show: jegyzet(`${N('r')} = 55,25 pontosan; a 7,43² = 55,2049 már nem az!`) },
      { say: 'A b) rész parabolás, az a 13.5-ös emelt feladatvideóban lesz.', show: sor('indigo', '↺', 'A b) rész (parabola): a 13.5-ös emelt feladatvideóban') },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: asztal a sarokban', steps: [
      { say: 'És itt a videó eleji kérdés! A két fal legyen a két tengely, egy egység 10 centi. A perem pontja P 1; 2.',
        show: [GR('t', FF, 'a szoba sarka: a két fal a két tengely, a perem pontja P(1; 2)', 540), sor('blue', '1', `a két fal = a két tengely,   ${pt('P', 1, 2)}`)] },
      { say: 'Az asztal mindkét falat érinti, tehát a középpontja r; r. Az egyenlete: x mínusz r a négyzeten plusz y mínusz r a négyzeten egyenlő r négyzet.',
        show: sor('blue', '2', KE('r', 'r', N('r'))) },
      { say: 'A P-t beírva: 1 mínusz r a négyzeten plusz 2 mínusz r a négyzeten egyenlő r négyzet. Rendezve r négyzet mínusz 6r plusz 5 egyenlő 0.',
        show: sor('purple', '3', `${E(`${N('(1 − r)')} + ${N('(2 − r)')} = ${N('r')}`)}\n⟶   ${E(`${N('r')} − 6r + 5 = 0`)}`) },
      { say: 'A gyökök: 5 és 1, vagyis 50 centi és 10 centi. A 10 centis kör is jó geometriailag, csak éppen nem asztal, legfeljebb egy bögre.',
        show: [cs('t', { mutat: ['a', 'b'] }), sor('purple', '4', 'r = 5 (50 cm)   vagy   r = 1 (10 cm)')] },
      { say: 'Az asztal sugara tehát 50 centi. Ellenőrzés: 4 négyzet plusz 3 négyzet az 5 négyzet.', show: [valasz('az asztal sugara <b>50 cm</b>'), ELL('(1 − 5)² + (2 − 5)² = 16 + 9 = 25 ✓')] },
    ] },
    // 10
    { kicker: '4. feladat', title: 'Két érintő egy külső pontból', steps: [
      KARTYA('A negyedik gyakorló feladat. A kör egyenlete: x mínusz 1 a négyzeten plusz y plusz 1 a négyzeten egyenlő 5, és Q a 4; 0 pont. a) Írd fel a Q-ból a körhöz húzott érintők egyenletét! b) Igazold, hogy a két érintő merőleges! c) Mekkora területű négyszöget határol a két érintőszakasz és az érintési pontokba húzott két sugár?',
        4, 2, GY, undefined, `Adott a   ${KE(1, -1, 5)}   egyenletű kör és a ${pt('Q', 4, 0)} pont.\na)  Írd fel a Q-ból a körhöz húzott érintők egyenletét!\nb)  Igazold, hogy a két érintő merőleges egymásra!\nc)  Mekkora területű négyszöget határol a két érintőszakasz és az érintési pontokba húzott két sugár?`),
      { say: 'A Q-n átmenő egyenes y egyenlő m-szer x mínusz 4, és a középpont távolsága ettől gyök 5.', show: sor('blue', '💡', `${E('y = m(x − 4)')}   ⟶   ${E('mx − y − 4m = 0')},   d = r = √5`) },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: meredekségek és egy négyzet', steps: [
      { say: 'A K 1; mínusz 1 távolsága: m plusz 1 mínusz 4m, vagyis 1 mínusz 3m abszolút értéke per gyök m négyzet plusz 1.',
        show: [GR('d', F4, 'a K(1; −1) középpontú, √5 sugarú kör és a Q(4; 0) pont', 580), sor('blue', '1', `${tort('|1 − 3m|', '√(m² + 1)')} = √5`)] },
      { say: 'Négyzetre emelve, rendezve, 2-vel osztva: 2m négyzet mínusz 3m mínusz 2 egyenlő 0. A gyökök 2 és mínusz egyketted.',
        show: sor('purple', '2', `${E(`2${N('m')} − 3m − 2 = 0`)}   ⟶   m = 2,   m = −${tort(1, 2)}`) },
      { say: 'Az érintők: y egyenlő 2x mínusz 8, és y egyenlő mínusz egyketted x plusz 2.', show: [cs('d', { mutat: ['e'] }), sor('purple', 'a', `${E('y = 2x − 8')},   y = −${tort(1, 2)}x + 2`)] },
      { say: 'A két meredekség szorzata mínusz 1, tehát merőlegesek.', show: sor('green', 'b', `2 · (−${tort(1, 2)}) = −1   ⟶   merőlegesek`) },
      { say: 'A négyszögnek így mind a négy szöge derékszög, és két szomszédos oldala egyenlő sugár. Ez egy négyzet, a területe r négyzet, vagyis 5.',
        show: [cs('d', { mutat: ['n'] }), valasz(`c) négyzet:   T = ${N('r')} = <b>5</b>`)] },
      { say: 'Ellenőrzés: a KQ szakasz a négyzet átlója. A négyzete 9 plusz 1, az 10, és ez tényleg kétszer 5.',
        show: telj(ELL(`${N('KQ')} = ${N('3')} + ${N('1')} = 10 = 2 · 5 ✓`)) },
    ] },
    // 12
    { kicker: '5. feladat', title: 'Érintkező körök', steps: [
      KARTYA('Az ötödik gyakorló feladat. A k 1 kör egyenlete: x négyzet plusz y négyzet mínusz 2x mínusz 4y mínusz 20 egyenlő 0. A k 2 kör középpontja 13; 11, és a két kör érinti egymást. a) Mekkora lehet a k 2 sugara? b) Add meg az érintési pontot, ha kívülről érintik egymást! c) Írd fel ebben a pontban a közös érintő egyenletét!',
        5, 3, GY, undefined, `A k₁ kör egyenlete   ${E(`${N('x')} + ${N('y')} − 2x − 4y − 20 = 0`)},   a k₂ kör középpontja ${pt('O₂', 13, 11)}. A két kör érinti egymást.\na)  Mekkora lehet a k₂ kör sugara?\nb)  Add meg az érintési pontot, ha a két kör kívülről érinti egymást!\nc)  Írd fel ebben a pontban a közös érintő egyenletét!`),
      { say: 'Először a k 1 középpontja és sugara kell. Utána a két középpont távolsága dönt.', show: sor('blue', '💡', 'k₁: teljes négyzet   ⟶   d = O₁O₂   ⟶   kívülről vagy belülről') },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: két eset, egy érintő', steps: [
      { say: 'Teljes négyzetté alakítva: x mínusz 1 a négyzeten plusz y mínusz 2 a négyzeten egyenlő 25. A középpont 1; 2, a sugár 5.',
        show: [GR('e', F5, 'a k₁ kör és az O₂(13; 11) pont', 520), cs('e', { mutat: ['o'] }), sor('blue', '1', `${KE(1, 2, 25)}\n${pt('O₁', 1, 2)},   r₁ = 5`)] },
      { say: 'A középpontok távolsága gyök 144 plusz 81, vagyis 15. Kívülről: a másik sugár 10. Belülről: a másik sugár 20.',
        show: [cs('e', { mutat: ['a', 'b'] }), sor('purple', 'a', 'd = √(12² + 9²) = 15\nr₂ = 15 − 5 = 10   vagy   r₂ = 15 + 5 = 20')] },
      { say: 'Kívülről: az érintési pont az O 1-től 5 egységre van a 15-ből, vagyis az út harmadánál. A 12; 9 harmada 4; 3, így E az 5; 5 pont.',
        show: sor('green', 'b', `E = O₁ + ${tort(1, 3)}${kk(12, 9)} = ${kk('1 + 4', '2 + 3')} = ${kk(5, 5)}`) },
      { say: 'A közös érintő merőleges a középpontok egyenesére, a normálvektora 4; 3. Az egyenlete: 4x plusz 3y egyenlő 35.',
        show: [cs('e', { mutat: ['e'] }), sor('amber', 'c', `${V('n')} = ${kk(4, 3)}   ⟶   ${E('4x + 3y = 35')}`)] },
      { say: 'Ellenőrzés: az E az O 2-től 8 és 6, vagyis 10 egységre van. A tipikus hiba, hogy a belső érintés, a 20-as sugár kimarad.',
        show: [telj(valasz(`r₂ = <b>10</b> vagy <b>20</b>;   ${pt('E', 5, 5)};   ${E('4x + 3y = 35')}`)), telj(ELL('EO₂ = √(8² + 6²) = 10 ✓'))] },
    ] },
    // 14
    { kicker: '6. feladat', title: 'Paraméteres kör', steps: [
      KARTYA('A hatodik gyakorló feladat. Adott az x négyzet plusz y négyzet mínusz 2px plusz 4y plusz 2p plusz 7 egyenlő 0 egyenlet, ahol p valós szám. a) Milyen p értékekre lesz ez egy kör egyenlete? b) Melyik p esetén érinti a kör az y tengelyt?',
        6, 3, GY, undefined, `Adott az   ${E(`${N('x')} + ${N('y')} − 2px + 4y + 2p + 7 = 0`)}   egyenlet, ahol p valós szám.\na)  Milyen p értékekre lesz ez egy kör egyenlete?\nb)  Melyik p esetén érinti a kör az y tengelyt?`),
      { say: 'Ugyanúgy teljes négyzetet készítesz, csak most a p is benne marad. Kör akkor lesz, ha a jobb oldal pozitív.', show: sor('blue', '💡', `teljes négyzet p-vel   ⟶   a jobb oldal ${N('r')}, ez legyen &gt; 0`) },
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: a jobb oldal előjele', steps: [
      { say: 'Mindkét oldalhoz p négyzetet és 4-et adsz: x mínusz p a négyzeten plusz y plusz 2 a négyzeten egyenlő p négyzet mínusz 2p mínusz 3.',
        show: [GR('p', F6, 'a középpontok egyenese: y = −2', 600), sor('blue', '1', E(`${N('(x − p)')} + ${N('(y + 2)')} = ${N('p')} − 2p − 3`))] },
      { say: 'Ez akkor kör, ha a jobb oldal pozitív. A gyökök 3 és mínusz 1, a parabola felfelé nyitott, tehát a két gyökön kívül pozitív.',
        show: [cs('p', { mutat: ['a'] }), sor('purple', 'a', `${E('(p − 3)(p + 1) &gt; 0')}\n⟶   p &lt; −1   vagy   p &gt; 3`)] },
      { say: 'A középpont p; mínusz 2. Az y tengelyt akkor érinti, ha a sugár p abszolút értéke, vagyis r négyzet egyenlő p négyzet.',
        show: sor('green', 'b', `r = |p|:   ${E(`${N('p')} − 2p − 3 = ${N('p')}`)}\n⟶   p = −1,5`) },
      { say: 'A mínusz 1,5 kisebb mínusz 1-nél, tehát tényleg kört ad. A sugara 1,5.', show: [cs('p', { mutat: ['b'] }), valasz('a) p &lt; −1 vagy p &gt; 3\nb) p = <b>−1,5</b>')] },
      { say: 'Ezt az összevetést soha ne hagyd ki! A paraméteres feladat végén mindig nézd meg, hogy a kapott érték benne van-e az a) rész tartományában.',
        show: telj(jegyzet('A végén mindig: beleesik-e a kapott p az a) rész tartományába?   −1,5 &lt; −1 ✓')) },
    ] },
    // 16
    { kicker: '7. feladat', title: 'A körpálya és az út', steps: [
      KARTYA('A hetedik gyakorló feladat. Egy robot az x mínusz 1 a négyzeten plusz y mínusz 2 a négyzeten egyenlő 25 egyenletű körpályán mozog, az út a 3x plusz 4y egyenlő 61 egyenes. a) A pálya melyik pontja van a legközelebb az úthoz, és milyen messze van tőle? b) Mekkora a legnagyobb távolság, amennyire a robot az úttól eltávolodik?',
        7, 3, GY, undefined, `Egy robot az   ${KE(1, 2, 25)}   egyenletű körpályán mozog, az út a   ${E('3x + 4y = 61')}   egyenes.\na)  A pálya melyik pontja van a legközelebb az úthoz, és milyen messze van tőle?\nb)  Legfeljebb milyen messze kerül a robot az úttól?`),
      { say: 'Deriválni nem kell. A legközelebbi és a legtávolabbi pont is azon az egyenesen van, amely a középponton át merőleges az útra.', show: sor('blue', '💡', 'a középponton át merőleges az útra') },
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: középponton át, merőlegesen', steps: [
      { say: 'A középpont távolsága az úttól: 3 plusz 8 mínusz 61 abszolút értéke 50, osztva 5-tel, az 10. Nagyobb a sugárnál, tehát az út elkerüli a pályát.',
        show: [GR('r', F7, 'a K(1; 2) középpontú körpálya és az út egyenese', 580), cs('r', { mutat: ['d'] }), sor('blue', '1', `d = ${tort('|3 · 1 + 4 · 2 − 61|', 5)} = 10 &gt; 5`)] },
      { say: 'A legkisebb távolság 10 mínusz 5, vagyis 5.', show: sor('green', 'a', 'legközelebb: d − r = 10 − 5 = 5') },
      { say: 'A pont: a középpontból a 3; 4 normálvektor irányába lépsz 5-öt. Ennek a vektornak éppen 5 a hossza! Így 1 plusz 3 és 2 plusz 4: a P 4; 6.',
        show: [cs('r', { mutat: ['m'] }), sor('green', 'a', `P = ${kk('1 + 3', '2 + 4')} = ${kk(4, 6)}`)] },
      { say: 'A legnagyobb távolság az ellenkező oldalon van: 10 plusz 5, vagyis 15.', show: [cs('r', { mutat: ['x'] }), sor('amber', 'b', 'legtávolabb: d + r = 10 + 5 = 15')] },
      { say: 'Ellenőrzés: a P 4; 6 távolsága az úttól 12 plusz 24 mínusz 61 abszolút értéke 25, osztva 5-tel, az 5.',
        show: [valasz(`${pt('P', 4, 6)},   <b>5</b>;   legfeljebb <b>15</b>`), telj(ELL(`P távolsága az úttól: ${tort('|3 · 4 + 4 · 6 − 61|', 5)} = 5 ✓`))] },
    ] },
    // 18
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Kibontott egyenletnél az első lépés mindig a teljes négyzet, paraméterrel is.', show: sor('blue', '1', `teljes négyzet   ⟶   K és ${N('r')};   paraméternél: ${N('r')} &gt; 0`) },
      { say: 'Érintőnél a középpontból az érintési pontba mutató vektor a normálvektor. Külső pontnál a távolság egyenlő a sugárral.', show: sor('purple', '2', 'érintő: a sugár vektora a normálvektor;   külső pont: d = r') },
      { say: 'Ha a középpont egy egyenesen van, és két pont adott, a felezőmerőleges vagy az egyenlő távolság a kulcs.', show: sor('green', '3', 'két pont a körön:   KA = KB   (felezőmerőleges)') },
      { say: 'Érintkező köröknél két eset van, távolságos szélsőértéknél pedig mindig a középponton át nézz!', show: sor('amber', '4', 'érintés: kívülről vagy belülről;   legközelebbi pont: a középponton át') },
      { say: 'És mindig rajzolj! Az ábrán egy pillantással kiszűröd a rossz előjelet.', show: jegyzet('Vázlat minden feladathoz: az ellenőrzés fele már az ábrán megvan.') },
    ] },
    // 19
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: három emelt szintű érettségi feladat, 15 pont, és négy gyakorló feladat! Jöjjön a házi kihívás. Az egyik kör x négyzet plusz y négyzet egyenlő 25, a másik x mínusz 8 a négyzeten plusz y mínusz 6 a négyzeten egyenlő 65. Igazold, hogy metszik egymást, írd fel a közös húr egyenesének egyenletét, és számítsd ki a húr hosszát!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `k₁:   ${E(`${N('x')} + ${N('y')} = 25`)}          k₂:   ${KE(8, 6, 65)}\nIgazold, hogy a két kör metszi egymást! Írd fel a közös húr egyenesének egyenletét, és számítsd ki a húr hosszát!` } },
      { say: 'Tipp: vond ki egymásból a két egyenletet, a hosszhoz pedig elég az origó távolsága a húrtól. Metszéspontok nem kellenek!', show: jegyzet(`Tipp: a két egyenlet különbsége, majd   h = 2√(${N('r')} − ${N('d')})`) },
      { say: 'Megvan? Írd meg a hozzászólásokban! A következő altéma a parabola. Szia!', show: eredmeny('15 emelt szintű pont a zsebedben! 🎉') },
    ] },
  ],
};
