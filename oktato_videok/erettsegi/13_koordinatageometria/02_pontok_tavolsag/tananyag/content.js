// Érettségi · 13. Vektorok és koordinátageometria · 13.2 Pontok, felezőpont, osztópont, távolság · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/13-koordinatageometria-vektorok/02-pontok-tavolsag (theory.tsx, examples.tsx); weboldal-kulcs: e-pontok-tavolsag.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19. Ábrák: ../abrak132.js és a közös ../../koordgeo.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const { HP, telj, ELL, GR, AV, kk, pt, G } = require('../abrak132');

const szak = (a, b, o) => ({ t: 'szak', a, b, ...o });
const pont = (p, d, o) => ({ t: 'pont', p, nev: p, koord: true, d, ...o });

// 3. pont és tükörképei
const F3 = G.koord({ x: [-4, 4], y: [-3, 3], W: 560, kihagyX: [-3, 3], kihagyY: [2, -2], P: { P: [-3, 2] } }, [
  ...HP([-3, 0], [-3, 2], '2', { k: 't', r: true, szin: 'red' }), ...HP([0, 2], [-3, 2], '3', { k: 't', r: true, masik: true }),
  { t: 'pont', k: 'x', r: true, p: [-3, -2], nev: '', koord: true, d: 'l', szin: 'green' }, { t: 'pont', k: 'y', r: true, p: [3, 2], nev: '', koord: true, d: 'f', szin: 'purple' },
  { t: 'pont', k: 'o', r: true, p: [3, -2], nev: '', koord: true, d: 'l', szin: 'red' }, pont('P', 'f')]);
// 4. távolság
const F4 = G.koord({ x: [-4, 6], y: [-2, 6], W: 600, kihagyX: [-3], P: { A: [-3, -1], B: [5, 5] } }, [
  { t: 'befogok', k: 'bf', r: true, a: 'A', b: 'B' }, szak('A', 'B', { k: 'd', r: true, szin: 'purple', w: 7 }), { t: 'tx', k: 'd', r: true, p: [1, 2], s: 'd', szin: 'purple', d: [-20, -20], m: 42 },
  pont('A', 250), pont('B', 'f')]);
// 6. felezőpont
const F6 = G.koord({ x: [-2, 8], y: [-3, 5], W: 600, P: { A: [-1, 4], B: [7, -2], F: [3, 1] } }, [
  szak([-1, 4], [-1, 0], { k: 'v', r: true, szagg: '9 8', szin: 'szurke', w: 4 }), szak([7, -2], [7, 0], { k: 'v', r: true, szagg: '9 8', szin: 'szurke', w: 4 }), szak([3, 1], [3, 0], { k: 'v', r: true, szagg: '9 8', szin: 'red', w: 4 }),
  szak('A', 'B', { w: 6 }), { t: 'vonas', k: 'f', r: true, a: 'A', b: 'F', n: 2 }, { t: 'vonas', k: 'f', r: true, a: 'F', b: 'B', n: 2 }, pont('F', 'jf', { k: 'f', r: true, szin: 'red' }), pont('A', 'f'), pont('B', 'l')]);
// 7. középpontos tükrözés
const F7 = G.koord({ x: [-3, 7], y: [-1, 6], W: 600, kihagyY: [5], P: { A: [-2, 5], K: [2, 3], T: [6, 1] } }, [
  { t: 'vektor', k: 'v1', r: true, a: 'A', b: 'K', nev: '(4; −2)', m: 34 }, { t: 'vektor', k: 'v2', r: true, a: 'K', b: 'T', nev: '(4; −2)', m: 34, szin: 'purple' },
  pont('A', 'f'), pont('K', 'lb'), { t: 'pont', k: 'v2', r: true, p: 'T', nev: 'A’', koord: true, d: 'l', szin: 'purple' }]);
// 9. most te jössz 1.
const F9 = G.koord({ x: [-3, 11], y: [-1, 7], W: 620, szam: 2, P: { A: [-2, 6], B: [10, 1], F: [4, 3.5] } }, [
  { t: 'befogok', k: 'd', r: true, a: 'A', b: 'B' }, szak('A', 'B', { w: 6, szin: 'purple' }), pont('F', 'jf', { k: 'f', r: true, szin: 'red' }), pont('A', 'f'), pont('B', 215)]);
// 10. harmadolópontok
const F10 = G.koord({ x: [-5, 6], y: [-2, 6], W: 600, P: { A: [-4, 5], B: [5, -1], H: [-1, 3], I: [2, 1] } }, [
  szak('A', 'B', { szin: 'szurke' }),
  ...[['A', 'H'], ['H', 'I'], ['I', 'B']].map(([a, b], i) => ({ t: 'vektor', k: 'l' + i, r: true, a, b, szin: ['blue', 'red', 'green'][i], nev: i < 2 ? '(3; −2)' : '', m: 30 })),
  { t: 'pont', k: 'l0', r: true, p: 'H', nev: 'H₁', koord: true, d: 'lb' }, { t: 'pont', k: 'l1', r: true, p: 'I', nev: 'H₂', koord: true, d: 20 }, pont('A', 'f'), pont('B', 'l')]);
// 11. a kincs
const F11 = G.koord({ x: [-1, 15], y: [-1, 11], W: 620, lepes: 1, szam: 2, P: { T: [2, 1], K: [14, 10], H: [6, 4], I: [10, 7] } }, [
  szak('T', 'K', { szin: 'szurke', w: 6 }), { t: 'vektor', k: 'h', r: true, a: 'T', b: 'H', nev: '5', szin: 'green' },
  pont('I', 'j', { k: 'i', r: true, szin: 'szurke' }), { t: 'pont', k: 'h', r: true, p: 'H', nev: '', koord: true, d: 'j', szin: 'red', pr: 12 }, pont('T', 'j'), pont('K', 'b')]);
// 12. súlypont
const F12 = G.koord({ x: [-3, 8], y: [-2, 7], W: 580, kihagyX: [2, 3], kihagyY: [-2], P: { A: [1, 6], B: [-2, -1], C: [7, 1], F: [2.5, 0], S: [2, 2] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', szin: 'blue', op: 0.3 }, szak('A', 'F', { k: 'sv', r: true, szin: 'red', w: 6 }), szak('B', [4, 3.5], { k: 'sv', r: true, szin: 'szurke', w: 4 }), szak('C', [-0.5, 2.5], { k: 'sv', r: true, szin: 'szurke', w: 4 }),
  { t: 'pont', k: 'sv', r: true, p: 'F', nev: 'F', d: 'lj', szin: 'red' }, pont('S', 25, { k: 's', r: true, szin: 'purple', pr: 11 }), pont('A', 'j'), pont('B', 290), pont('C', 60)]);
// 13. paralelogramma
const F13 = G.koord({ x: [-5, 8], y: [-2, 6], W: 620, P: { A: [-2, 1], B: [3, -1], C: [6, 3], D: [1, 5], K: [2, 2] } }, [
  { t: 'sokszog', k: 'd', r: true, p: ['A', 'B', 'C', 'D'], fill: 'kek', szin: 'blue', op: 0.3 }, szak('A', 'B', { w: 6 }), szak('B', 'C', { w: 6 }),
  szak('A', 'C', { k: 'atl', r: true, szin: 'red', szagg: '12 9', w: 4 }), szak('B', 'D', { k: 'atl', r: true, szin: 'green', szagg: '12 9', w: 4 }), { t: 'pont', k: 'atl', r: true, p: 'K', nev: 'K', d: -30, dd: 42 },
  pont('A', 'b'), pont('B', 'j'), pont('C', 50), pont('D', 'f', { k: 'd', r: true, szin: 'purple' })]);
// 14. három paralelogramma
const F14 = G.koord({ x: [-6, 12], y: [-4, 6], W: 640, lepes: 2, szam: 4, P: { A: [-2, 1], B: [3, -1], C: [6, 3], D: [1, 5], E: [-5, -3], H: [11, 1] } }, [
  { t: 'sokszog', k: 'd3', r: true, p: ['B', 'H', 'C', 'A'], fill: 'sarga', szin: 'amber', op: 0.35 }, { t: 'sokszog', k: 'd2', r: true, p: ['A', 'E', 'B', 'C'], fill: 'zold', szin: 'green', op: 0.35 }, { t: 'sokszog', k: 'd1', r: true, p: ['A', 'B', 'C', 'D'], fill: 'kek', szin: 'blue', op: 0.35 },
  szak('A', 'B', { szin: 'ink', w: 6 }), szak('B', 'C', { szin: 'ink', w: 6 }), szak('A', 'C', { szin: 'ink', w: 6 }),
  { t: 'pont', p: 'A', nev: 'A', d: 'fb' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'C', nev: 'C', d: 'fj' },
  { t: 'pont', k: 'd1', r: true, p: 'D', nev: 'D₁', d: 'j', dd: 42, szin: 'blue' }, { t: 'pont', k: 'd2', r: true, p: 'E', nev: 'D₂', d: 'f', dd: 38, szin: 'green' }, { t: 'pont', k: 'd3', r: true, p: 'H', nev: 'D₃', d: 'l', dd: 38, szin: 'amber' }]);
// 15. derékszögű háromszög
const F15 = G.koord({ x: [-3, 6], y: [-1, 4], W: 600, kihagyX: [4, 5], P: { P: [-2, 2], Q: [4, 0], R: [5, 3] } }, [
  { t: 'sokszog', p: ['P', 'Q', 'R'], fill: 'kek', szin: 'blue', op: 0.3 }, { t: 'derek', k: 'd', r: true, c: 'Q', a: 'P', b: 'R', m: 28 },
  { t: 'tx', k: 'h', r: true, p: [1, 1], s: '√40', szin: 'red', d: [-24, 24] }, { t: 'tx', k: 'h', r: true, p: [4.5, 1.5], s: '√10', szin: 'red', d: [42, 6] }, { t: 'tx', k: 'h', r: true, p: [1.5, 2.5], s: '√50', szin: 'red', d: [0, -24] },
  { t: 'pont', p: 'P', nev: 'P', d: 'b' }, { t: 'pont', p: 'Q', nev: 'Q', d: 'lj' }, { t: 'pont', p: 'R', nev: 'R', d: 'f' }]);
// 16. rombusz
const F16 = G.koord({ x: [-3, 6], y: [-2, 7], W: 520, kihagyY: [3], P: { A: [-2, -1], B: [2, 2], C: [5, 6], D: [1, 3] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'kek', szin: 'blue', op: 0.35 }, szak('A', 'C', { k: 'a', r: true, szin: 'red', w: 5 }), szak('B', 'D', { k: 'a', r: true, szin: 'green', w: 5 }),
  { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'C', nev: 'C', d: 'b' }, { t: 'pont', p: 'D', nev: 'D', d: 'fb' }]);
// 18. négyzet
const F18 = G.koord({ x: [-4, 4], y: [-4, 4], W: 520, P: { A: [-3, -1], B: [1, -3], C: [3, 1], D: [-1, 3] } }, [
  { t: 'sokszog', k: 'd', r: true, p: ['A', 'B', 'C', 'D'], fill: 'sarga', szin: 'amber', op: 0.45 }, szak('A', 'B', { w: 6 }), szak('B', 'C', { w: 6 }),
  szak('A', 'C', { k: 'a', r: true, szin: 'red', w: 4 }), szak('B', 'D', { k: 'a', r: true, szin: 'green', w: 4 }),
  { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'l' }, { t: 'pont', p: 'C', nev: 'C', d: 'j' }, { t: 'pont', k: 'd', r: true, p: 'D', nev: 'D', d: 'f' }]);

module.exports = {
  id: 'erettsegi_13_2_pontok_tavolsag',
  course: 'Érettségi · 13. Vektorok és koordinátageometria',
  lesson: 'Pontok, felezőpont, osztópont, távolság',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma megtanulod, hogyan mérj távolságot vonalzó nélkül, pusztán a pontok koordinátáiból.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy kincs egy tölgyfa és egy kút között van elásva, az összekötő egyenes szakaszon. A térképen a tölgy a 2; 1 pont, a kút a 14; 10 pont.',
      show: [{ t: 'emojik', e: ['🌳', '🗺️'], at: 0.1 }, { t: 'iras', text: 'T(2; 1),   K(14; 10)', at: 0.6 }] },
    { say: 'A kincs a kúttól kétszer olyan messze van, mint a tölgytől. Hol kell ásni? Tippelj, a válasz a videóban lesz!',
      show: [{ t: 'emoji', e: '⛏️', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Ma ezekről lesz szó: két pont távolsága, a felezőpont és a tükrözés, a harmadolópont és a súlypont, végül síkidomok vizsgálata.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Két pont távolsága', szo: 'távolsága' },
        { html: 'Felezőpont, tükrözés', szo: 'felezőpont' },
        { html: 'Harmadolópont, súlypont', szo: 'harmadolópont' },
        { html: 'Síkidomok koordinátákkal', szo: 'síkidomok' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 13. Vektorok és koordinátageometria · 13.2', title: 'Pontok, felezőpont, osztópont, távolság', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az elmúlt évek 13 középszintű feladatsorából 6-ban volt ilyen kérdés.', show: kiemelt('blue', 'Majdnem minden második feladatsorban', 'A 2020–2026-os 13 középszintű feladatsorból 6-ban.') },
      { say: 'Az első részben egyetlen lépés a feladat: számítsd ki két pont távolságát. Ez 2 könnyű pont.', show: sor('green', '1', 'I. rész: két pont távolsága – 2 pont') },
      { say: 'A második részben egy háromszögről kell igazolnod valamit, vagy egy pont tükörképét keresed.', show: sor('purple', '2', 'II. rész: egyenlő szárú háromszög igazolása, tükörkép – 3 pont') },
      { say: 'És a kör egyenlete is ebből születik: az nem más, mint a távolságképlet átírva.', show: sor('amber', '3', 'erre épül a kör egyenlete is') },
      { say: 'Két képletet kell biztosan tudnod, és nem szabad összekeverned őket. Erre ma külön figyelünk.', show: jegyzet('A leggyakoribb hiba: a távolság és a felezőpont képletének összekeverése!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Pont a koordináta-rendszerben', steps: [
      { say: 'Kezdjük egy ponttal. A P mínusz 3; 2: az első szám az x, a második az y koordináta. Közéjük pontosvesszőt írj, mert a vessző a tizedesvessző!',
        show: [GR('p', F3, 'a P(−3; 2) pont a koordináta-rendszerben', 560), sor('blue', '1', `${pt('P', -3, 2)}: előbb x, aztán y`)] },
      { say: 'Milyen messze van a tengelyektől? Az x tengelytől 2, az y tengelytől 3 egységre. Vigyázz, fordítva van, mint elsőre gondolnád: az x tengelytől mért távolságot az y koordináta adja!',
        show: [cs('p', { mutat: ['t'] }), sor('red', '2', 'az x tengelytől |y| = 2,\naz y tengelytől |x| = 3')] },
      { say: 'Tükrözd az x tengelyre: az y vált előjelet.', show: [cs('p', { mutat: ['x'] }), sor('green', '3', `x tengelyre: ${kk(-3, -2)}`)] },
      { say: 'Tükrözd az y tengelyre: most az x vált előjelet.', show: [cs('p', { mutat: ['y'] }), sor('purple', '4', `y tengelyre: ${kk(3, 2)}`)] },
      { say: 'Az origóra tükrözve pedig mindkettő.', show: [cs('p', { mutat: ['o'] }), sor('red', '5', `origóra: ${kk(3, -2)}`)] },
    ] },
    // 4
    { kicker: 'Távolság', title: 'Két pont távolsága', steps: [
      { say: 'Milyen messze van egymástól az A mínusz 3; mínusz 1 és a B 5; 5 pont? A rácson nem tudod leszámolni, mert ferdén mész.',
        show: [GR('d', F4, 'az A(−3; −1) és a B(5; 5) pont'), sor('blue', '1', `${pt('A', -3, -1)},   ${pt('B', 5, 5)}`)] },
      { say: 'De vízszintesen és függőlegesen igen! Jobbra 5 mínusz mínusz 3, az 8 lépés. Felfelé 5 mínusz mínusz 1, az 6 lépés.',
        show: [cs('d', { mutat: ['bf'] }), sor('red', '2', '5 − (−3) = 8,   5 − (−1) = 6')] },
      { say: 'Ez egy derékszögű háromszög, a keresett távolság az átfogója. Pitagorasz-tétel: gyök 64 plusz 36, vagyis gyök 100, az 10.',
        show: [cs('d', { mutat: ['d'] }), lev('d', '√(8² + 6²)'), lev('d', '√100'), lev('d', '10')] },
      { say: 'Általában is így megy: a két koordináta-különbség négyzetének összege, és ebből gyök. Ez éppen az AB vektor hossza az előző videóból.',
        show: telj(kiemelt('blue', 'Két pont távolsága', 'd = √((b₁ − a₁)² + (b₂ − a₂)²)')) },
    ] },
    // 5
    { kicker: 'Távolság', title: 'Mire figyelj a távolságnál?', steps: [
      { say: 'Az első csapda a negatív szám. Tedd zárójelbe! 5 mínusz mínusz 3 az 8, és nem 2.', show: sor('red', '1', '5 − (−3) = 8,   nem 5 − 3 = 2') },
      { say: 'A kivonás sorrendje viszont itt mindegy: a mínusz 8 négyzete is 64.', show: sor('green', '2', '(−8)² = 8² = 64:   a távolságnál a sorrend mindegy') },
      { say: 'A második csapda: a gyök alatt összeg áll, ezt nem szabad tagonként gyökölni! Gyök 64 plusz 36 az 10, és nem 8 plusz 6.', show: sor('red', '3', '√(8² + 6²) = 10,   nem 8 + 6 = 14') },
      { say: 'Vízszintes vagy függőleges szakasznál nem is kell képlet. A 2; 7 és a 2; mínusz 1 pont távolsága 8.', show: sor('blue', '4', `${kk(2, 7)} és ${kk(2, -1)}:   7 − (−1) = 8`) },
      { say: 'Az origótól mért távolság a legegyszerűbb: a 5; mínusz 12 pontnál gyök 25 plusz 144, vagyis 13.', show: sor('blue', '5', `${kk(5, -12)} az origótól:   √(5² + (−12)²) = √169 = 13`) },
    ] },
    // 6
    { kicker: 'Felezőpont', title: 'A felezőpont az átlag', steps: [
      { say: 'Hol van az AB szakasz közepe? Az A mínusz 1; 4, a B 7; mínusz 2.', show: [GR('f', F6, 'az A(−1; 4) és a B(7; −2) végpontú szakasz'), sor('blue', '1', `${pt('A', -1, 4)},   ${pt('B', 7, -2)}`)] },
      { say: 'Nézd az x tengelyt: a mínusz 1 és a 7 között középen a 3 van. Ez a két szám átlaga: mínusz 1 plusz 7, osztva 2-vel.',
        show: [cs('f', { mutat: ['v'] }), sor('red', 'x', `${tort('−1 + 7', 2)} = 3`)] },
      { say: 'Az y ugyanígy: 4 plusz mínusz 2, osztva 2-vel, az 1.', show: [cs('f', { mutat: ['f'] }), sor('red', 'y', `${tort('4 + (−2)', 2)} = 1`)] },
      { say: 'A felezőpont a 3; 1.', show: valasz(pt('F', 3, 1)) },
      { say: 'Jegyezd meg: távolságnál kivonsz, felezőpontnál összeadsz! A távolság egy szám, a felezőpont egy pont, két koordinátával.',
        show: telj(kiemelt('green', 'Felezőpont: a végpontok átlaga', `F = ${kk(tort('a₁ + b₁', 2), tort('a₂ + b₂', 2))}          távolság: kivonás, felezőpont: összeadás`)) },
    ] },
    // 7
    { kicker: 'Tükrözés', title: 'Tükrözés egy pontra', steps: [
      { say: 'Tükrözd az A mínusz 2; 5 pontot a K 2; 3 pontra! Most nem a közepet keresed, hanem a szakasz másik végét.',
        show: [GR('t', F7, 'az A(−2; 5) és a K(2; 3) pont'), sor('blue', '1', 'a K az AA’ szakasz felezőpontja')] },
      { say: 'Hogyan jutsz A-ból K-ba? Jobbra 4-et, lefelé 2-t lépsz.', show: [cs('t', { mutat: ['v1'] }), sor('blue', '2', `${AV('AK')} = ${kk(4, -2)}`)] },
      { say: 'Lépj tovább ugyanennyit! 2 plusz 4 az 6, 3 mínusz 2 az 1. A tükörkép a 6; 1.', show: [cs('t', { mutat: ['v2'] }), sor('purple', '3', `A’ = ${kk('2 + 4', '3 − 2')} = <b>${kk(6, 1)}</b>`)] },
      { say: 'Ellenőrzés: a mínusz 2 és a 6 átlaga 2, az 5 és az 1 átlaga 3. Ez tényleg a K.', show: ELL(`${kk(tort('−2 + 6', 2), tort('5 + 1', 2))} = ${kk(2, 3)}`) },
      { say: 'Képlettel: kétszer a középpont mínusz az eredeti pont.', show: telj(kiemelt('purple', 'Tükrözés pontra', 'A’ = 2K − A          (koordinátánként)')) },
    ] },
    // 8
    { kicker: 'Gyakorlás', title: 'Most te jössz! 1.', steps: [
      { say: 'Most te jössz! Adott az A mínusz 2; 6 és a B 10; 1 pont. a) Milyen messze vannak egymástól? b) Hol van a szakasz felezőpontja? c) Hová kerül az A, ha a B-re tükrözöd? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: `${pt('A', -2, 6)},   ${pt('B', 10, 1)}\na)  AB = ?\nb)  Az AB szakasz felezőpontja: F = ?\nc)  Az A tükörképe a B pontra: A’ = ?` }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 9
    { kicker: 'Gyakorlás', title: 'Megoldás: távolság, felező, tükörkép', steps: [
      { say: 'A különbségek 12 és mínusz 5. Gyök 144 plusz 25, vagyis gyök 169, az 13.', show: [GR('m', F9, 'az A(−2; 6) és a B(10; 1) pont', 620), cs('m', { mutat: ['d'] }), sor('blue', 'a', 'AB = √(12² + (−5)²) = √169 = <b>13</b>')] },
      { say: 'A felezőpont a koordináták átlaga: 4; 3,5. Nyugodtan lehet tört is!', show: [cs('m', { mutat: ['f'] }), sor('red', 'b', `F = ${kk(tort('−2 + 10', 2), tort('6 + 1', 2))} = <b>${kk(4, 3.5)}</b>`)] },
      { say: 'A tükörkép: kétszer B mínusz A. 20 plusz 2 az 22, 2 mínusz 6 az mínusz 4.', show: sor('purple', 'c', `A’ = ${kk('2 · 10 − (−2)', '2 · 1 − 6')} = <b>${kk(22, -4)}</b>`) },
      { say: 'Ha a c) részre is 4; 3,5 jött ki, akkor a felezőpontot számoltad ki újra. Tükrözésnél a B van középen!', show: telj(jegyzet('Tükrözésnél a B van középen, nem a keresett pont!')) },
    ] },
    // 10
    { kicker: 'Osztópont', title: 'Harmadolópontok: három egyforma lépés', steps: [
      { say: 'Oszd három egyenlő részre az AB szakaszt! Az A mínusz 4; 5, a B 5; mínusz 1. A teljes út a 9; mínusz 6 vektor.',
        show: [GR('h', F10, 'az A(−4; 5) és a B(5; −1) végpontú szakasz'), sor('blue', '1', `${AV('AB')} = ${kk('5 − (−4)', '−1 − 5')} = ${kk(9, -6)}`)] },
      { say: 'Ennek a harmada a 3; mínusz 2 vektor. Ez egy lépés. A-ból indulva az első harmadolópont a mínusz 1; 3.', show: [cs('h', { mutat: ['l0'] }), sor('blue', '2', `H₁ = ${kk('−4 + 3', '5 − 2')} = <b>${kk(-1, 3)}</b>`)] },
      { say: 'Még egy lépés: a második a 2; 1.', show: [cs('h', { mutat: ['l1'] }), sor('red', '3', `H₂ = ${kk('−1 + 3', '3 − 2')} = <b>${kk(2, 1)}</b>`)] },
      { say: 'És ha még egyet lépsz, pont a B-be érsz. Ez az ellenőrzés.', show: [cs('h', { mutat: ['l2'] }), ELL(`${kk('2 + 3', '1 − 2')} = ${kk(5, -1)} = B`)] },
      { say: 'Képlettel súlyozott átlag: amelyik végponthoz közelebb van, az kap 2-es szorzót.',
        show: telj(kiemelt('blue', 'Harmadolópontok', `H₁ = ${tort('2A + B', 3)}   (az A-hoz közelebbi)          H₂ = ${tort('A + 2B', 3)}   (a B-hez közelebbi)`)) },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a kincs', steps: [
      { say: 'És itt a videó eleji kérdés! A kincs a kúttól kétszer olyan messze van, mint a tölgytől. Vagyis a tölgytől 1 rész, a kúttól 2 rész: ez harmadolópont!',
        show: [GR('k', F11, 'a tölgy a T(2; 1), a kút a K(14; 10) pontban', 620), sor('blue', '1', '1 rész + 2 rész = 3 rész')] },
      { say: 'De a szakasznak két harmadolópontja van. A tölgyhöz közelebbi kell, mert onnan a kisebb a távolság.', show: [cs('k', { mutat: ['i'] }), sor('amber', '2', 'a tölgyhöz közelebbi kell')] },
      { say: 'A TK vektor 12; 9, a harmada 4; 3. A tölgytől ennyit lépj: 6; 4. Itt kell ásni!', show: [cs('k', { mutat: ['h'] }), sor('green', '3', `${AV('TK')} = ${kk(12, 9)},   harmada ${kk(4, 3)}`)] },
      { say: 'A távolsága a tölgytől gyök 16 plusz 9, az 5 egység.', show: valasz(`${kk(6, 4)},   a tölgytől 5 egység`) },
      { say: 'Ellenőrzés: a teljes távolság gyök 144 plusz 81, az 15. Ebből 5 a tölgyig, 10 a kútig, és ez tényleg a kétszerese.', show: ELL('TK = √(144 + 81) = 15 = 5 + 10') },
    ] },
    // 12
    { kicker: 'Súlypont', title: 'A háromszög súlypontja', steps: [
      { say: 'A háromszög súlypontja a három súlyvonal közös pontja. A koordinátája meglepően egyszerű: a három csúcs átlaga.',
        show: [GR('s', F12, 'az A(1; 6), B(−2; −1), C(7; 1) háromszög', 580), cs('s', { mutat: ['sv'] }), sor('red', '1', 'a súlyvonalak metszéspontja')] },
      { say: 'Itt az x koordináták összege 1 mínusz 2 plusz 7, az 6, osztva 3-mal 2. Az y-oké 6 mínusz 1 plusz 1, az is 6, osztva 3-mal 2.',
        show: [cs('s', { mutat: ['s'] }), sor('purple', '2', `S = ${kk(tort('1 − 2 + 7', 3), tort('6 − 1 + 1', 3))} = <b>${kk(2, 2)}</b>`)] },
      { say: 'Miért? A súlypont a súlyvonalat a csúcstól mérve 2 az 1-hez arányban osztja, vagyis harmadolópont, az oldalfelezőhöz közelebbi.', show: sor('blue', '3', 'AS : SF = 2 : 1,   az S harmadolópont') },
      { say: 'És ha a C csúcs hiányzik? Az S a három csúcs összegének a harmada. Mindkét oldalt megszorzom 3-mal: 3S egyenlő A plusz B plusz C.', show: [lev('S', tort('A + B + C', 3), '· 3'), lev('3S', 'A + B + C', '− A − B')] },
      { say: 'Kivonom az A-t és a B-t: a C egyenlő 3S mínusz A mínusz B.', show: lev('3S − A − B', 'C') },
      { say: 'Kettővel ne ossz: három pont átlaga hárommal osztva jön ki!', show: telj(kiemelt('purple', 'Súlypont', `S = ${kk(tort('a₁ + b₁ + c₁', 3), tort('a₂ + b₂ + c₂', 3))}`)) },
    ] },
    // 13
    { kicker: 'Paralelogramma', title: 'A paralelogramma negyedik csúcsa', steps: [
      { say: 'Az ABCD paralelogramma három csúcsa adott: A mínusz 2; 1, B 3; mínusz 1, C 6; 3. Hol van a D?', show: [GR('p', F13, 'az A(−2; 1), B(3; −1), C(6; 3) pont', 620), sor('blue', '1', `${AV('AD')} = ${AV('BC')}`)] },
      { say: 'Az első út: az AD oldal ugyanaz a vektor, mint a BC. A BC vektor 3; 4. Az A-ból ennyit lépve az 1; 5 pontba jutsz.',
        show: [cs('p', { mutat: ['d'] }), sor('purple', '2', `${AV('BC')} = ${kk(3, 4)}   ⟶   D = ${kk('−2 + 3', '1 + 4')} = <b>${kk(1, 5)}</b>`)] },
      { say: 'A második út: az átlók felezik egymást. Az AC közepe 2; 2, és a BD közepe is 2; 2.', show: [cs('p', { mutat: ['atl'] }), ELL(`AC közepe ${kk(2, 2)},   BD közepe ${kk(2, 2)}`)] },
      { say: 'Ebből jön a gyors képlet: a szemközti csúcsok összege egyenlő. A plusz C egyenlő B plusz D.',
        show: lev('A + C', 'B + D', '− B') },
      { say: 'Mindkét oldalból kivonom a B-t: a D egyenlő A plusz C mínusz B.', show: lev('A + C − B', 'D') },
    ] },
    // 14
    { kicker: 'Paralelogramma', title: 'Egy vagy három megoldás?', steps: [
      { say: 'Figyeld a szöveget! Ha azt kérdezik, hogy az ABCD paralelogrammának hol a D csúcsa, a betűk sorrendje rögzített. Egy megoldás van, a D egy.',
        show: [GR('h', F14, 'az ABC háromszög', 640), cs('h', { mutat: ['d1'] }), sor('blue', '1', `D₁ = A + C − B = ${kk(1, 5)}`)] },
      { say: 'De ha csak annyi a kérdés, milyen D ponttal lesz a négy pont egy paralelogramma négy csúcsa, akkor bármelyik oldal lehet átló is! Ha az AB az átló, a mínusz 5; mínusz 3 pontot kapod.',
        show: [cs('h', { mutat: ['d2'] }), sor('green', '2', `D₂ = A + B − C = ${kk(-5, -3)}`)] },
      { say: 'Ha a BC az átló, a 11; 1 pontot.', show: [cs('h', { mutat: ['d3'] }), sor('amber', '3', `D₃ = B + C − A = ${kk(11, 1)}`)] },
      { say: 'Tehát három megoldás van. Mindig azt a két pontot adod össze, amelyik az átló két vége.', show: telj(eredmeny('ABCD adott sorrendben: 1 megoldás.   Sorrend nélkül: 3.')) },
    ] },
    // 15
    { kicker: 'Síkidomok', title: 'Milyen háromszög ez?', steps: [
      { say: 'Derékszögű-e a P mínusz 2; 2, Q 4; 0, R 5; 3 háromszög? Az ábra csak sejtést ad, az igazoláshoz számolni kell!',
        show: [GR('h', F15, 'a P(−2; 2), Q(4; 0), R(5; 3) háromszög'), sor('blue', '1', 'igazold számolással!')] },
      { say: 'Számold ki az oldalak négyzetét, gyökvonás nélkül! PQ négyzet 36 plusz 4, az 40. QR négyzet 1 plusz 9, az 10. PR négyzet 49 plusz 1, az 50.',
        show: [cs('h', { mutat: ['h'] }), sor('red', '2', 'PQ² = 40,   QR² = 10,   PR² = 50')] },
      { say: '40 plusz 10 az 50, tehát teljesül a Pitagorasz-tétel. A megfordítása miatt a háromszög derékszögű, a Q-nál.',
        show: [cs('h', { mutat: ['d'] }), sor('purple', '3', '40 + 10 = 50   ⟶   Q-nál derékszög')] },
      { say: 'A terület a két befogó szorzatának fele: gyök 40-szer gyök 10, az gyök 400, vagyis 20, a fele 10.', show: sor('green', '4', `T = ${tort('√40 · √10', 2)} = ${tort('√400', 2)} = <b>10</b>`) },
      { say: 'Ne kerekíts közben! A 6,32 négyzete nem pontosan 40, és kerekített számokkal nem bizonyítottál semmit. Hogy egyenlő szárú-e, azt is a négyzetek mutatják: ha két oldal négyzete egyenlő.',
        show: telj(jegyzet('Igazolásnál a hosszak <b>négyzetével</b> számolj, kerekítés nélkül!')) },
    ] },
    // 16
    { kicker: 'Síkidomok', title: 'Rombusz vagy négyzet?', steps: [
      { say: 'Itt az A mínusz 2; mínusz 1, B 2; 2, C 5; 6, D 1; 3 négyszög. Az oldalvektorok 4; 3 és 3; 4: mind a négy oldal 5 egység. Tehát rombusz.',
        show: [GR('r', F16, 'az A(−2; −1), B(2; 2), C(5; 6), D(1; 3) négyszög', 520), sor('blue', '1', 'AB = BC = CD = DA = √(4² + 3²) = 5')] },
      { say: 'De négyzet-e? Ehhez az átlókat kell megnézned. Az AC gyök 49 plusz 49, vagyis gyök 98, a BD csak gyök 2. Nem egyenlők, tehát nem négyzet.',
        show: [cs('r', { mutat: ['a'] }), sor('red', '2', 'AC = √98,   BD = √2   ⟶   nem négyzet')] },
      { say: 'A rombusz területe a két átló szorzatának fele: gyök 196 fele, 14 fele, az 7.', show: sor('green', '3', `T = ${tort('√98 · √2', 2)} = ${tort(14, 2)} = 7`) },
      { say: 'Téglalapnál fordított a sorrend: előbb igazold, hogy paralelogramma, aztán azt, hogy az átlói egyenlők.',
        show: telj(kiemelt('blue', 'Mit kell igazolni?', 'rombusz: 4 egyenlő oldal     téglalap: paralelogramma + egyenlő átlók\nnégyzet: 4 egyenlő oldal + egyenlő átlók')) },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz! 2.', steps: [
      { say: 'Most te jössz! Az ABCD paralelogramma három csúcsa: A mínusz 3; mínusz 1, B 1; mínusz 3, C 3; 1. a) Hol van a D? b) Igazold, hogy a négyszög négyzet! c) Mekkora a területe? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `ABCD paralelogramma:   ${pt('A', -3, -1)},   ${pt('B', 1, -3)},   ${pt('C', 3, 1)}\na)  D = ?\nb)  Igazold, hogy ABCD négyzet!\nc)  T = ?` }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Megoldás: négyzet', steps: [
      { say: 'D egyenlő A plusz C mínusz B: mínusz 3 plusz 3 mínusz 1 az mínusz 1, mínusz 1 plusz 1 plusz 3 az 3.', show: [GR('n', F18, 'az A(−3; −1), B(1; −3), C(3; 1) pont', 520), cs('n', { mutat: ['d'] }), sor('blue', 'a', `D = ${kk('−3 + 3 − 1', '−1 + 1 − (−3)')} = <b>${kk(-1, 3)}</b>`)] },
      { say: 'AB négyzet 16 plusz 4, az 20. BC négyzet 4 plusz 16, az is 20. Mivel paralelogramma, mind a négy oldal egyenlő.', show: sor('purple', 'b', 'AB² = 16 + 4 = 20,   BC² = 4 + 16 = 20') },
      { say: 'Az átlók: AC négyzet 36 plusz 4, az 40, BD négyzet 4 plusz 36, az is 40. Egyenlők, tehát négyzet.', show: [cs('n', { mutat: ['a'] }), sor('purple', 'b', 'AC² = 36 + 4 = 40,   BD² = 4 + 36 = 40')] },
      { say: 'A terület az oldal négyzete. Ezt már ki is számoltad: 20.', show: sor('green', 'c', 'T = AB² = <b>20</b>') },
      { say: 'Ha csak az oldalakat nézted meg, akkor még csak rombuszt igazoltál. A négyzethez az átlók vagy egy derékszög is kell!', show: telj(jegyzet('4 egyenlő oldal: az még csak rombusz! Kellenek az egyenlő átlók vagy egy derékszög.')) },
    ] },
    // 19
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Távolság: különbségek négyzetösszege, és gyök. Az eredmény egy szám.', show: sor('blue', '1', 'távolság: d = √((b₁ − a₁)² + (b₂ − a₂)²)') },
      { say: 'A felezőpont két pont átlaga, a súlypont három pont átlaga.', show: sor('green', '2', `felezőpont: ${tort('A + B', 2)},      súlypont: ${tort('A + B + C', 3)}`) },
      { say: 'Harmadolópontnál a közelebbi végpont kap 2-es szorzót. Vagy lépkedj a vektor harmadával!', show: sor('purple', '3', `harmadolópont: ${tort('2A + B', 3)}   vagy   A + ${tort(1, 3)}${AV('AB')}`) },
      { say: 'Tükörkép: 2K mínusz A. A paralelogramma negyedik csúcsa: A plusz C mínusz B.', show: sor('amber', '4', 'tükörkép: 2K − A,      paralelogramma: D = A + C − B') },
      { say: 'Igazolásnál a távolságok négyzetével számolj. A következő videóban érettségi feladatok jönnek. Ügyes voltál, szia!', show: eredmeny('Távolság: kivonsz. Felezőpont: összeadsz! 💪') },
    ] },
  ],
};
