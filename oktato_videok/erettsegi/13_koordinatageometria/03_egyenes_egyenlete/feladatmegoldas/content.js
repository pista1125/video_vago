// Érettségi · 13. Vektorok és koordinátageometria · 13.3 Az egyenes egyenlete · FELADATMEGOLDÁS (középszint)
// Hét hivatalos (OH) középszintű feladat: 2025. máj. 10. (2 p), 2023. máj. 10. (2 p), 2026. okt. 16. b) (3 p), 2024. okt. 14. d) (4 p),
// 2020. máj. 16. b) (4 p), 2021. okt. 16. b) (7 p), 2020. okt. 17. d) (9 p) – összesen 31 pont, a pontozás a javítási-értékelési útmutatókból;
// egy saját gyakorló feladat (oldalfelező merőleges) és a házi kihívás. A tananyag példáit nem ismétli.
// Csak visszautalás: 2024. máj. 16. b) (8.2 feladatmegoldás); 2021. okt. 16. a) (12.1), 2021. okt. 16. c) (11.6), 2026. okt. 16. c) (11.4).
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22. Ábrák: ../../koordgeo.js, ../abrak133.js.
const { sor, lev, jegyzet, eredmeny, valasz, pontok, cs, tort } = require('../../../../engine/elemek');
const G = require('../../koordgeo');
const { telj, ELL, MIKELL, KARTYA, nv, iv, AV, V, kk, pt, NB } = require('../abrak133');

const GR = (id, svg, leiras, w = 580) => G.GR(id, svg, leiras, w);

// 1. 2025. máj. 10.
const F1 = G.koord({ x: [-3, 4], y: [-1, 6], W: 500, kihagyY: [1, 4] }, [
  { t: 'egyenes', m: 2, b0: 4, nev: 'y = 2x + 4', nx: -0.6, nd: [-92, 0], fm: 32 },
  { t: 'egyenes', k: 'p', r: true, m: 2, b0: 1, szin: 'green' }, { t: 'pont', p: [0, 1], nev: '', koord: true, d: 'j' }]);
// 2. 2023. máj. 10.
const F2 = G.koord({ x: [-5, 5], y: [-1, 7], W: 580, kihagyY: [5] }, [
  { t: 'egyenes', n: [2, 5, 19], nev: 'f', nx: 3.4, nd: [8, -30] }, { t: 'egyenes', n: [0, 1, 5], szin: 'red', nev: 'y = 5', nx: 3.6, nd: [0, -28] },
  { t: 'pont', k: 'm', r: true, p: [-3, 5], nev: 'M', koord: true, d: 'fj', szin: 'purple', pr: 11 }]);
// 3. 2026. okt. 16. b)
const F3 = G.koord({ x: [-1, 9], y: [-1, 7], W: 580, P: { A: [8, 0], B: [0, 6], O: [0, 0] }, kihagyX: [6, 7, 8], kihagyY: [6] }, [
  { t: 'sokszog', p: ['O', 'A', 'B'], fill: 'kek', op: 0.3, szin: false }, { t: 'egyenes', k: 'e', r: true, a: 'A', b: 'B' },
  { t: 'befogok', k: 'm', r: true, a: 'B', b: 'A', nx: '8', ny: '−6' },
  { t: 'pont', p: 'A', nev: 'A', koord: true, d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', koord: true, d: 'fj' }]);
// 4. 2024. okt. 14. d)
const F4 = G.koord({ x: [-1, 9], y: [-4, 6], W: 540, P: { P: [2, -3], Q: [6, 5] } }, [
  { t: 'gorbe', f: (x) => (x - 3) ** 2 - 4, szin: '#b9a8e8', w: 4 }, { t: 'egyenes', k: 'e', r: true, a: 'P', b: 'Q', nev: 'e', nx: 4.6, nd: [-30, -6] },
  { t: 'befogok', k: 'm', r: true, a: 'P', b: 'Q' }, { t: 'pont', p: 'P', nev: 'P', d: 'b' }, { t: 'pont', p: 'Q', nev: 'Q', d: 345 }]);
// 5. 2020. máj. 16. b)
const P5 = { A: [-8, -12], B: [8, 0], C: [-1, 12] };
P5.T = G.metsz(G.ketPont(P5.A, P5.C), [7, 24, 56]);
const F5 = G.koord({ x: [-10, 12], y: [-14, 14], W: 460, szam: 4, P: P5, kihagyX: [8, -8], kihagyY: [12] }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.35, w: 4 },
  { t: 'vektor', k: 'v', r: true, a: 'A', b: 'C', szin: 'green', nev: 'n' },
  { t: 'egyenes', k: 'm', r: true, n: [7, 24, 56], szin: 'red', nev: 'm', nx: -8.6, nd: [0, -26] }, { t: 'derek', k: 'm', r: true, c: 'T', a: 'B', b: 'C' },
  { t: 'pont', p: 'A', nev: 'A', d: 'j' }, { t: 'pont', p: 'B', nev: 'B', d: 'fj' }, { t: 'pont', p: 'C', nev: 'C', d: 'fb' }]);
// 6. az oldalfelező merőleges: két falu és a megálló
const F6 = G.koord({ x: [-1, 9], y: [-1, 8], W: 580, P: { A: [1, 2], B: [7, 6], F: [4, 4], M: [6, 1], N: [20 / 3, 0] } }, [
  { t: 'szak', a: 'A', b: 'B', szin: 'szurke' }, { t: 'pont', k: 'f', r: true, p: 'F', nev: 'F', d: 82, dd: 40, szin: 'green' },
  { t: 'egyenes', k: 'm', r: true, n: [3, 2, 20], szin: 'red', nev: 'm', nx: 2.4, nd: [32, 0] }, { t: 'derek', k: 'm', r: true, c: 'F', a: 'A', b: [2, 7] },
  { t: 'szak', k: 'x', r: true, a: 'A', b: 'M', szin: 'purple', szagg: '10 9' }, { t: 'szak', k: 'x', r: true, a: 'B', b: 'M', szin: 'purple', szagg: '10 9' },
  { t: 'egyenes', n: [0, 1, 1], szin: 'amber', nev: 'y = 1', nx: 8.1, nd: [0, -26], fm: 32 },
  { t: 'pont', k: 'x', r: true, p: 'M', nev: 'M', d: 'lb', szin: 'purple', pr: 11 },
  { t: 'pont', p: 'A', nev: 'A', koord: true, d: 'f' }, { t: 'pont', p: 'B', nev: 'B', koord: true, d: 'f' }]);
// 7. 2021. okt. 16. b)
const P7 = { A: [5, 6], B: [4, 2], C: [8, 2], M: [5, 2.75] };
P7.T = G.metsz([3, -4, 4], G.ketPont(P7.A, P7.C));
const F7 = G.koord({ x: [-1, 10], y: [-1, 8], W: 580, P: P7, kihagyX: [5] }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.35, w: 4 },
  { t: 'vektor', k: 'v', r: true, a: 'A', b: 'C', szin: 'green', nev: 'n' },
  { t: 'egyenes', k: 'b', r: true, n: [3, -4, 4], szin: 'red', nev: 'm', nx: 9, nd: [0, -34] }, { t: 'derek', k: 'b', r: true, c: 'T', a: 'B', b: 'A' },
  { t: 'egyenes', k: 'a', r: true, n: [1, 0, 5], szin: 'purple', nev: 'x = 5', ny: 7.6, nd: [58, 0], fm: 32 },
  { t: 'pont', k: 'm', r: true, p: 'M', nev: 'M', d: 345, dd: 38, szin: 'amber', pr: 10 },
  { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'l' }, { t: 'pont', p: 'C', nev: 'C', d: 'l' }]);
// 8. 2020. okt. 17. d)
const F8 = G.koord({ x: [-4, 7], y: [-2, 7], W: 580, P: { A: [-2, 0], B: [3, 2], C: [5, 5], D: [0, 3], E: [1.5, 2.5] }, kihagyX: [-2], kihagyY: [3] }, [
  { t: 'sokszog', k: 'p', r: true, p: ['A', 'B', 'C', 'D'], fill: 'sarga', szin: '#8a94ad', w: 4 },
  { t: 'egyenes', n: [2, -5, -4], nev: 'AB', nx: 6, nd: [0, 32], fm: 32 }, { t: 'egyenes', n: [3, -2, -6], szin: 'red', nev: 'AD', nx: 1.6, nd: [-36, -8], fm: 32 },
  { t: 'szak', k: 'e', r: true, a: 'A', b: 'C', szin: 'purple', szagg: '10 9' }, { t: 'szak', k: 'e', r: true, a: 'B', b: 'D', szin: 'purple', szagg: '10 9' }, { t: 'pont', k: 'e', r: true, p: 'E', nev: 'E', d: 'f', szin: 'purple' },
  { t: 'pont', p: 'C', nev: 'C', koord: true, d: 'f' }, { t: 'pont', k: 'b', r: true, p: 'B', nev: 'B', d: 'l' }, { t: 'pont', k: 'a', r: true, p: 'A', nev: 'A', d: 'f' }, { t: 'pont', k: 'd', r: true, p: 'D', nev: 'D', d: 'b' }]);
// fejtörő: a két gyertya (x: óra, y: cm)
const FGY = G.koord({ x: [0, 14], y: [0, 20], W: 440, szam: 4 }, [
  { t: 'egyenes', m: -2, b0: 20, szin: 'red', nev: 'piros', nx: 2.6, nd: [44, 0], fm: 32 }, { t: 'egyenes', m: -1, b0: 14, nev: 'kék', nx: 9.6, nd: [38, -6], fm: 32 },
  { t: 'vetulet', k: 'm', r: true, p: [6, 8] }, { t: 'pont', k: 'm', r: true, p: [6, 8], nev: '', koord: true, d: 'fj', szin: 'purple', pr: 11 }]);

module.exports = {
  id: 'erettsegi_13_3_egyenes_egyenlete_feladatmegoldas',
  course: 'Érettségi · 13. Vektorok és koordinátageometria',
  lesson: 'Az egyenes egyenlete – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megtanultad felírni az egyenes egyenletét. Most hét igazi érettségi feladaton gyakorolunk, ez összesen 31 pont.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Két gyertyát egyszerre gyújtasz meg. A piros 20 centi magas, és óránként 2 centit ég. A kék csak 14 centi, de óránként 1 centit ég.',
      show: [{ t: 'emojik', e: ['🕯️', '🕯️'], at: 0.1 }, { t: 'iras', text: '20 cm, −2 cm/óra', at: 0.45 }, { t: 'iras', text: '14 cm, −1 cm/óra', at: 0.75 }] },
    { say: 'Mikor lesznek egyforma magasak? A végén megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.5 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.7 }] },
    { say: 'Lesz párhuzamos egyenes, metszéspont, két ponton átmenő egyenes, magasságvonal, és egy paralelogramma 9 pontért.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Rövid kérdések', szo: 'párhuzamos' }, { html: 'Két pontból egyenes', szo: 'két ponton' },
        { html: 'Magasságvonal', szo: 'magasságvonal' }, { html: 'Paralelogramma', szo: 'paralelogramma' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 13. Vektorok és koordinátageometria · 13.3', title: 'Az egyenes egyenlete – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Párhuzamos egyenes', steps: [
      KARTYA('Az első feladat 2025 májusából, 2 pontért. Írd fel annak a 0; 1 ponton átmenő egyenesnek az egyenletét, amely párhuzamos az y egyenlő 2x plusz 4 egyenletű egyenessel!',
        1, 1, '2025. május · I. rész, 10. feladat', 2, 'Írja fel annak a (0; 1) ponton átmenő egyenesnek az egyenletét, amely párhuzamos az   y = 2x + 4   egyenletű egyenessel!'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: ugyanaz a meredekség', steps: [
      { say: 'Vázlat: itt az adott egyenes és a 0; 1 pont. Mi kell az egyeneshez? Egy pont megvan, az irányt a párhuzamosság adja.',
        show: [GR('a', F1, 'az y = 2x + 4 egyenes és a (0; 1) pont', 500), sor('blue', '1', 'párhuzamos   ⟶   m = 2')] },
      { say: 'A 0; 1 pont éppen az y tengelyen van. Ezért a b azonnal leolvasható: 1.', show: sor('purple', '2', `${kk(0, 1)} az y tengelyen   ⟶   b = 1`) },
      { say: 'Az egyenlet tehát y egyenlő 2x plusz 1. Ez 2 pont.', show: [cs('a', { mutat: ['p'] }), valasz('<b>y = 2x + 1</b>')] },
      { say: 'Ellenőrzés: x helyére nullát írva y egyenlő 1, tehát tényleg átmegy a ponton.', show: ELL('2 · 0 + 1 = 1') },
      { say: 'A tipikus hiba: valaki a merőleges meredekségét, a mínusz egy kettedet írja. A párhuzamosnál a meredekség nem változik!', show: telj(jegyzet('Párhuzamos: ugyanaz az m. A −1/m a merőlegeshez kell!')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Egyenes és vízszintes egyenes', steps: [
      KARTYA('A második 2023 májusából, szintén 2 pont. Adott a 2x plusz 5y egyenlő 19 egyenletű f egyenes. Add meg az f egyenes és az y egyenlő 5 egyenletű egyenes metszéspontjának koordinátáit!',
        2, 1, '2023. május · I. rész, 10. feladat', 2, 'Adott a   2x + 5y = 19   egyenletű f egyenes. Adja meg az f egyenes és az   y = 5   egyenletű egyenes metszéspontjának koordinátáit!'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: az y már megvan', steps: [
      { say: 'Az y egyenlő 5 egy vízszintes egyenes. A metszéspont rajta van, ezért a második koordinátája biztosan 5.',
        show: [GR('b', F2, 'a 2x + 5y = 19 és az y = 5 egyenes'), sor('blue', '•', 'y = 5')] },
      { say: 'Ezt írd be a másik egyenletbe: 2x plusz 5-ször 5, vagyis 2x plusz 25 egyenlő 19.',
        show: [lev('2x + 5 · 5', '19', 'összevonás'), lev('2x + 25', '19', '− 25')] },
      { say: 'Kivonok 25-öt: 2x egyenlő mínusz 6. Osztok 2-vel: x egyenlő mínusz 3.',
        show: [lev('2x', '−6', ': 2'), lev('x', '−3')] },
      { say: 'A metszéspont a mínusz 3; 5 pont. Az ábrán is ott van.', show: [cs('b', { mutat: ['m'] }), valasz(`<b>${pt('M', -3, 5)}</b>`), ELL('2 · (−3) + 5 · 5 = 19')] },
      { say: 'Vigyázz a sorrendre: elöl az x, mögötte az y. Az 5; mínusz 3 egészen más pont!', show: telj(jegyzet(`${kk(5, -3)}? Fordított sorrend: elöl mindig az x áll!`)) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Egy háromszög oldalegyenese', steps: [
      KARTYA('A harmadik 2026 októberéből, 3 pontért. Az ABO háromszög csúcsai A 8; 0, B 0; 6, az O pedig az origó. Írd fel az A és B pontokra illeszkedő egyenes egyenletét!',
        3, 1, '2026. október · II. rész, 16. b)', 3, 'Az ABO háromszög csúcsai a koordináta-rendszerben: A(8; 0), B(0; 6), az O csúcs pedig az origó.\nb) Írja fel az A és B pontokra illeszkedő egyenes egyenletét!'),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: vektorral és meredekséggel', steps: [
      { say: 'Két pontot ismerünk. Az AB vektor mínusz 8; 6, ez irányvektor. A normálvektor 6; 8, egyszerűsítve 3; 4.',
        show: [GR('c', F3, 'az A(8; 0), B(0; 6), O(0; 0) háromszög'), sor('blue', '1', `${AV('AB')} = ${kk(-8, 6)} ⟶ ${V('n')}${kk(3, 4)}`)] },
      { say: 'Az A pontot helyettesítve 3x plusz 4y egyenlő 3-szor 8 plusz 4-szer 0, vagyis 24.',
        show: [lev('3x + 4y', '3 · 8 + 4 · 0', 'az A pont'), cs('c', { mutat: ['e'] }), lev('3x + 4y', '24')] },
      { say: 'Másik út: B-ből A-ba 8-at jobbra, 6-ot lefelé lépsz. A meredekség mínusz 6 nyolcad, vagyis mínusz 0,75, az y tengelyt 6-nál metszi.',
        show: [cs('c', { mutat: ['m'] }), lev('y', `−${tort(6, 8)}x + 6`, 'másik út', { uj: true, tone: 'green' }), lev('y', '−0,75x + 6', null, { tone: 'green' })] },
      { say: 'A kettő ugyanaz az egyenes. Az útmutató bármelyik alakot elfogadja.', show: [valasz('<b>3x + 4y = 24</b>'), ELL('B-vel:   3 · 0 + 4 · 6 = 24')] },
      { say: 'Meredekséggel dolgozva: a meredekség 1 pont, a tengelymetszet 1 pont, az egyenlet 1 pont. A tipikus hiba, hogy a mínuszjel lemarad, pedig az egyenes süllyed.',
        show: [telj(pontok(`m = −${tort(6, 8)}: 1 + b = 6: 1 + egyenlet: 1`))] },
    ] },
    // 8
    { kicker: '4. feladat', title: 'A parabola két pontján át', steps: [
      KARTYA('A negyedik 2024 októberéből, 4 pontért. Az f függvény x mínusz 3 a négyzeten, mínusz 4. A grafikonjára illeszkedik a P 2; mínusz 3 és a Q 6; 5 pont. Határozd meg a P és Q pontokra illeszkedő egyenes egyenletét!',
        4, 1, '2024. október · II. rész, 14. d)', 4, `Adott az   f: <b>R</b> → <b>R</b>,   f(x) = (x − 3)<sup>2</sup> − 4   függvény. […]\nAz f függvény grafikonjára illeszkedik a P(2; –3) és a Q(6; 5) pont. […]\nd) Határozza meg a P és Q pontokra illeszkedő egyenes egyenletét!`),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: két pont, egy egyenes', steps: [
      { say: 'A parabola itt csak háttér. Két pont kell: a P és a Q. P-ből Q-ba 4-et lépsz jobbra és 8-at fel, a meredekség 2.',
        show: [GR('d', F4, 'a parabola, rajta a P(2; −3) és a Q(6; 5) pont', 540), cs('d', { mutat: ['m'] }), sor('blue', '1', `m = ${tort('5 − (−3)', '6 − 2')} = ${tort(8, 4)} = 2`)] },
      { say: 'Az y egyenlő 2x plusz b alakba írd be a P-t: mínusz 3 egyenlő 2-szer 2 plusz b.',
        show: [lev('y', '2x + b', `${pt('P', 2, -3)}`), lev('−3', '2 · 2 + b', '− 4')] },
      { say: 'Kivonok 4-et mindkét oldalból: mínusz 7 egyenlő b.',
        show: lev('−7', 'b') },
      { say: 'Az egyenlet y egyenlő 2x mínusz 7. Ellenőrzés a Q-val: 12 mínusz 7, az 5. Jó.', show: [cs('d', { mutat: ['e'] }), valasz('<b>y = 2x − 7</b>'), ELL('Q-val:   2 · 6 − 7 = 5')] },
      { say: 'A pontozás: a meredekség 2 pont, a behelyettesítés 1, a b és az egyenlet 1 pont.', show: telj(pontok('m = 2: 2 + P behelyettesítése: 1 + b = −7 és az egyenlet: 1')) },
      { say: 'A hibaforrás itt a mínusz mínusz: 5 mínusz mínusz 3, az 8 és nem 2.', show: telj(jegyzet('5 − (−3) = 8,   nem 2!')) },
    ] },
    // 10
    { kicker: '5. feladat', title: 'Magasságvonal egyenlete', steps: [
      KARTYA('Az ötödik 2020 májusából, 4 pontért. Egy háromszög csúcsai A mínusz 8; mínusz 12, B 8; 0 és C mínusz 1; 12. Írd fel a B csúcson áthaladó magasságvonal egyenletét!',
        5, 2, '2020. május · II. rész, 16. b)', 4, 'Egy háromszög csúcsai a koordináta-rendszerben A(–8; –12), B(8; 0) és C(–1; 12). […]\nb) Írja fel az ABC háromszög B csúcsán áthaladó magasságvonalának egyenletét!'),
    ] },
    // 11
    { kicker: '5. feladat', title: '5. megoldás: a szemközti oldal a normálvektor', steps: [
      { say: 'A magasságvonal átmegy a B csúcson, és merőleges a szemközti oldalra, az AC-re. Ezt írd is le!',
        show: [GR('e', F5, 'az A(−8; −12), B(8; 0), C(−1; 12) háromszög', 460), sor('blue', '1', `átmegy B-n, és merőleges az AC-re`)] },
      { say: 'Az AC vektor tehát a normálvektora. Mínusz 1 mínusz mínusz 8, az 7, és 12 mínusz mínusz 12, az 24.',
        show: [cs('e', { mutat: ['v'] }), sor('green', '2', `${V('n')} = ${AV('AC')} = ${kk('−1 + 8', '12 + 12')} = ${kk(7, 24)}`)] },
      { say: 'A B-t helyettesítve 7x plusz 24y egyenlő 7-szer 8, plusz 24-szer 0, vagyis 56.',
        show: [lev('7x + 24y', '7 · 8 + 24 · 0', 'a B pont'), cs('e', { mutat: ['m'] }), lev('7x + 24y', '56'), valasz('<b>7x + 24y = 56</b>')] },
      { say: 'A pontozás: a magasságvonal fogalma 1, a normálvektor 1, az egyenlet 2 pont.', show: telj(pontok('merőleges, átmegy B-n: 1 + normálvektor: 1 + egyenlet: 2')) },
      { say: 'A tipikus hiba: az AC vektort irányvektornak veszik. Az a B-n átmenő, AC-vel párhuzamos egyenes lenne!', show: telj(jegyzet('Az oldal vektora itt normálvektor, nem irányvektor!')) },
    ] },
    // 12
    { kicker: '6. feladat', title: 'Hová kerüljön a megálló?', steps: [
      KARTYA('A hatodik gyakorló feladat. Két falu a térképen az A 1; 2 és a B 7; 6 pontban van, az út egyenlete y egyenlő 1. a) Írd fel az AB szakasz felezőmerőlegesének egyenletét! b) Az út melyik pontjába kerüljön a buszmegálló, hogy mindkét falutól egyforma messze legyen?',
        6, 2, 'Gyakorló feladat', undefined, `Két falu a térképen az A(1; 2) és a B(7; 6) pontban van, az út egyenlete   y = 1.\na) Írd fel az AB szakasz felezőmerőlegesének egyenletét!\nb) Az út melyik pontjába kerüljön a buszmegálló, hogy légvonalban mindkét falutól egyforma messze legyen?`),
    ] },
    // 13
    { kicker: '6. feladat', title: '6. megoldás: a felezőmerőleges', steps: [
      { say: 'Az A-tól és a B-től egyenlő távolságra lévő pontok az AB felezőmerőlegesén vannak. Ehhez a felezőpont kell: 4; 4.',
        show: [GR('f', F6, 'az A(1; 2) és a B(7; 6) falu és az y = 1 út'), cs('f', { mutat: ['f'] }), sor('blue', '•', `F = (${tort('1 + 7', 2)};${NB}${tort('2 + 6', 2)}) = ${kk(4, 4)}`)] },
      { say: 'a) A normálvektor az AB vektor: 6; 4, egyszerűsítve 3; 2. A felezőpontot beírva 3x plusz 2y egyenlő 3-szor 4 plusz 2-ször 4, vagyis 20.',
        show: [lev('3x + 2y', '3 · 4 + 2 · 4', `${V('n')}${kk(3, 2)}`), cs('f', { mutat: ['m'] }), lev('3x + 2y', '20')] },
      { say: 'b) A megálló az úton van, tehát y egyenlő 1. Ezt beírom: 3x plusz 2 egyenlő 20. Kivonok 2-t: 3x egyenlő 18, x egyenlő 6.',
        show: [lev('3x + 2 · 1', '20', '− 2', { uj: true, tone: 'purple' }), lev('3x', '18', ': 3', { tone: 'purple' }), cs('f', { mutat: ['x'] }), lev('x', '6', null, { tone: 'purple' })] },
      { say: 'Ellenőrzés: az M-től az A gyök 25 plusz 1, a B gyök 1 plusz 25 messze van. Egyenlők.', show: ELL('MA = √(5² + 1²) = √26 = MB') },
      { say: 'A megálló a 6; 1 pontba kerüljön. A tipikus hiba: a felezőpont helyett az A-t vagy a B-t helyettesítik be.',
        show: [telj(valasz(`3x + 2y = 20,      <b>${pt('M', 6, 1)}</b>`)), telj(jegyzet('Felezőmerőleges: a <b>felezőponton</b> megy át, nem a csúcson!'))] },
    ] },
    // 14
    { kicker: '7. feladat', title: 'Magasságvonal és magasságpont', steps: [
      KARTYA('A hetedik 2021 októberéből, 7 pontért. Egy háromszög csúcsai A 5; 6, B 4; 2 és C 8; 2. Írd fel a B-re illeszkedő magasságvonal egyenletét, és számítsd ki az M magasságpont koordinátáit!',
        7, 2, '2021. október · II. rész, 16. b)', 7, 'Egy háromszög csúcsai a koordináta-rendszerben: A(5; 6), B(4; 2) és C(8; 2). […]\nb) Írja fel a háromszög B-re illeszkedő magasságvonalának egyenletét, és számítsa ki a háromszög M magasságpontjának koordinátáit!'),
    ] },
    // 15
    { kicker: '7. feladat', title: '7. megoldás: két magasságvonal metszéspontja', steps: [
      { say: 'A B-re illeszkedő magasságvonal merőleges az AC-re. Az AC vektor 3; mínusz 4, ez a normálvektor.',
        show: [GR('g', F7, 'az A(5; 6), B(4; 2), C(8; 2) háromszög'), cs('g', { mutat: ['v'] }), sor('green', '1', `${V('n')} = ${AV('AC')} = ${kk(3, -4)}`)] },
      { say: 'A B-t helyettesítve 3x mínusz 4y egyenlő 3-szor 4 mínusz 4-szer 2, vagyis 4.',
        show: [lev('3x − 4y', '3 · 4 − 4 · 2', 'a B pont'), cs('g', { mutat: ['b'] }), lev('3x − 4y', '4')] },
      { say: 'A magasságponthoz még egy magasságvonal kell. Válaszd a legkönnyebbet! A BC oldal vízszintes, ezért az A-ból induló magasság függőleges: x egyenlő 5.',
        show: [cs('g', { mutat: ['a'] }), sor('purple', '2', 'BC vízszintes   ⟶   A-ból:   x = 5')] },
      { say: 'Ezt beírom az egyenletbe: 3-szor 5 mínusz 4y egyenlő 4. Kivonok 15-öt: mínusz 4y egyenlő mínusz 11. Osztok mínusz 4-gyel: y egyenlő 2,75.',
        show: [lev('3 · 5 − 4y', '4', '− 15'), lev('−4y', '−11', ': (−4)'), cs('g', { mutat: ['m'] }), lev('y', '2,75')] },
      { say: 'A magasságpont az 5; 2,75. A háromszög hegyesszögű, tehát belül kell lennie, és az ábrán ott is van.',
        show: telj(valasz(`3x − 4y = 4,      <b>${pt('M', 5, 2.75)}</b>`)) },
    ] },
    // 16
    { kicker: '7. feladat', title: '7. megoldás: ellenőrzés és pontozás', steps: [
      { say: 'Ellenőrizzük a harmadik magasságvonallal! A C-n átmenő normálvektora az AB vektor, mínusz 1; mínusz 4, vagy szebben 1; 4. A C-t beírva x plusz 4y egyenlő 8 plusz 4-szer 2, vagyis 16.',
        show: [lev('x + 4y', '8 + 4 · 2', `C-ből:   ${V('n')}${kk(1, 4)}`), lev('x + 4y', '16')] },
      { say: 'Az M-et behelyettesítve 5 plusz 4-szer 2,75, az 5 plusz 11, vagyis 16. Mind a három magasságvonal átmegy rajta.', show: ELL('5 + 4 · 2,75 = 5 + 11 = 16') },
      { say: 'A 7 pont: a normálvektor 2, az egyenlet 2, az első koordináta 1, a második 2 pont.', show: pontok('normálvektor: 2 + egyenlet: 2 + x = 5: 1 + y = 2,75: 2') },
      { say: 'A feladat a) részét, a szöget a 12.1-es, a c) részét, a nagyítást a 11.6-os feladatvideóban találod.', show: sor('indigo', '↺', 'a) szög: a 12.1-es videóban      c) nagyítás: a 11.6-os videóban') },
      { say: 'A tanulság: ha van vízszintes vagy függőleges oldal, azzal kezdj, mert az ahhoz tartozó magasságvonal számolás nélkül kész.', show: jegyzet('Vízszintes oldalhoz függőleges magasság: x = állandó, azonnal kész!') },
    ] },
    // 17
    { kicker: '8. feladat', title: 'A paralelogramma csúcsai', steps: [
      KARTYA('A nyolcadik 2020 októberéből, 9 pontért. Egy ABCD paralelogramma AB egyenesének egyenlete 2x mínusz 5y egyenlő mínusz 4, az AD egyenesé 3x mínusz 2y egyenlő mínusz 6. A C pont 5; 5, a B első koordinátája 3. Határozd meg az A, a B és a D csúcs koordinátáit!',
        8, 3, '2020. október · II. rész, 17. d)', 9, 'Egy ABCD paralelogrammát elhelyeztünk a koordináta-rendszerben. Tudjuk, hogy az AB egyenes egyenlete   2x – 5y = – 4,   az AD egyenes egyenlete pedig   3x – 2y = – 6.   A C pont koordinátái (5; 5), a B pont első koordinátája 3.\nd) Határozza meg a paralelogramma A, B és D csúcsának koordinátáit!'),
    ] },
    // 18
    { kicker: '8. feladat', title: '8. megoldás: a B csúcs', steps: [
      { say: 'A B rajta van az AB egyenesen, és az első koordinátája 3. Beírom: 6 mínusz 5y egyenlő mínusz 4.',
        show: [GR('h', F8, 'az AB és az AD egyenes és a C(5; 5) pont'), lev('2 · 3 − 5y', '−4', '− 6')] },
      { say: 'Kivonok 6-ot: mínusz 5y egyenlő mínusz 10. Osztok mínusz 5-tel: y egyenlő 2. A B a 3; 2 pont.',
        show: [lev('−5y', '−10', ': (−5)'), lev('y', '2'), cs('h', { mutat: ['b'] }), sor('blue', 'B', `<b>${pt('B', 3, 2)}</b>`)] },
      { say: 'Az A mindkét egyenesen rajta van, ez a metszéspont. Az első egyenletet szorzom 3-mal, a másodikat 2-vel, így az x együtthatója mindkettőben 6 lesz.',
        show: [lev('2x − 5y', '−4', '· 3', { tone: 'red' }), lev('3x − 2y', '−6', '· 2', { tone: 'red' })] },
    ] },
    // 19
    { kicker: '8. feladat', title: '8. megoldás: az A és a D csúcs', steps: [
      { say: 'Itt a két új egyenlet: 6x mínusz 15y egyenlő mínusz 12, és 6x mínusz 4y egyenlő mínusz 12. Az elsőből kivonom a másodikat.',
        show: [GR('h', F8, 'az AB és az AD egyenes és a C(5; 5) pont'), cs('h', { mutat: ['b'] }), lev('6x − 15y', '−12', null, { tone: 'red' }), lev('6x − 4y', '−12', 'kivonás', { tone: 'red' })] },
      { say: 'Az x kiesik: mínusz 11y egyenlő nulla. Osztok mínusz 11-gyel: y egyenlő nulla.',
        show: [lev('−11y', '0', ': (−11)', { uj: true, tone: 'red' }), lev('y', '0', null, { tone: 'red' })] },
      { say: 'Visszaírom az AB egyenletébe: 2x mínusz 5-ször 0 egyenlő mínusz 4. Osztok 2-vel: x egyenlő mínusz 2. Az A a mínusz 2; 0 pont.',
        show: [lev('2x − 5 · 0', '−4', ': 2', { uj: true }), cs('h', { mutat: ['a'] }), lev('x', '−2', `${pt('A', -2, 0)}`)] },
      { say: 'A D-hez a B-ből C-be mutató vektor kell: 2; 3. Az AD ugyanez a vektor, tehát D egyenlő mínusz 2 plusz 2; 0 plusz 3, vagyis 0; 3.',
        show: [cs('h', { mutat: ['p', 'd'] }), sor('green', 'D', `${AV('AD')} = ${AV('BC')} = ${kk(2, 3)}   ⟶   ${pt('D', 0, 3)}`)] },
      { say: 'Az útmutató az átlók felezőpontjával számol. Az AC felezőpontja 1,5; 2,5, és a BD-é is ugyanaz. Jó ellenőrzés!',
        show: [cs('h', { mutat: ['e'] }), telj(valasz(`<b>${pt('A', -2, 0)},   ${pt('B', 3, 2)},   ${pt('D', 0, 3)}</b>`))] },
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: ellenőrzés és pontozás', steps: [
      { say: 'Van még egy ellenőrzés: a D-nek rajta kell lennie az AD egyenesen. 3-szor 0 mínusz 2-szer 3, az mínusz 6. Jó!', show: ELL('D az AD egyenesen:   3 · 0 − 2 · 3 = −6') },
      { say: 'A 9 pont: a B csúcs 2, az egyenletrendszer megoldása 4, a D csúcs 3 pont.', show: pontok('B: 2 + A (egyenletrendszer): 4 + D: 3') },
      { say: 'A tipikus hiba: a D-t rossz irányba lépik ki. Az ABCD sorrend azt jelenti, hogy az AB és a DC, meg az AD és a BC mutat egy irányba.', show: jegyzet(`ABCD körben halad:   ${AV('AD')} = ${AV('BC')},   nem ${AV('CB')}!`) },
      { say: 'A 2024. májusi, két pontból felírt lineáris függvényt a 8.2-es feladatvideóban már megoldottuk. Azt is érdemes átnézned.', show: sor('indigo', '↺', 'Hasonló: 2024. május, 16. b) – a 8.2-es feladatvideóban') },
    ] },
    // 21
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a két gyertya', steps: [
      { say: 'És itt a videó eleji kérdés! A piros gyertya magassága x óra múlva 20 mínusz 2x, a kéké 14 mínusz x. Mindkettő egy egyenes!',
        show: [GR('i', FGY, 'a két gyertya magassága az idő függvényében, két süllyedő egyenes', 440), sor('red', '1', 'piros:   y = −2x + 20'), sor('blue', '2', 'kék:   y = −x + 14')] },
      { say: 'Akkor egyforma magasak, amikor a két egyenes metszi egymást. 20 mínusz 2x egyenlő 14 mínusz x. Hozzáadok 2x-et: 20 egyenlő 14 plusz x.',
        show: [lev('20 − 2x', '14 − x', '+ 2x'), lev('20', '14 + x', '− 14')] },
      { say: 'Kivonok 14-et: 6 egyenlő x.',
        show: lev('6', 'x') },
      { say: '6 óra múlva mindkettő 8 centi magas.', show: [cs('i', { mutat: ['m'] }), valasz('<b>6 óra múlva</b> (8 cm)')] },
      { say: 'Ellenőrzés: 20 mínusz 12 az 8, és 14 mínusz 6 is 8.', show: ELL('20 − 12 = 8,   14 − 6 = 8') },
    ] },
    // 22
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hét érettségi feladat, 31 pont! Mindegyikben ugyanaz a kártya segített: egy pont és egy irány.', show: MIKELL('P', `${V('n')}, ${V('v')} vagy m`) },
      { say: 'Jöjjön a házi kihívás! Egy háromszög csúcsai A mínusz 2; 1, B 6; 5 és C 4; mínusz 1. Írd fel a C-ből induló súlyvonal és az AB felezőmerőlegesének egyenletét! Mit veszel észre, és mit jelent ez a háromszögre?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: 'Gyakorló feladat', html: `${pt('A', -2, 1)},   ${pt('B', 6, 5)},   ${pt('C', 4, -1)}\nÍrd fel a C-ből induló súlyvonal és az AB felezőmerőlegesének egyenletét! Mit veszel észre? Mit jelent ez a háromszögre?` } },
      { say: 'Segítség: mindkét egyenes átmegy az AB felezőpontján. A következő videóban a kör egyenlete jön. Ügyes voltál, szia!', show: [jegyzet('Tipp: mindkettő átmegy az AB felezőpontján.'), eredmeny('Megvan az egyenes egyenlete! 💪')] },
    ] },
  ],
};
