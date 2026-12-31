// Érettségi · Emelt szint · 13. Vektorok és koordinátageometria · 13.3 Az egyenes egyenlete · EMELT SZINTŰ FELADATMEGOLDÁS
// Két hivatalos (OH) emelt szintű részfeladat: 2021. okt. 7. a) (3 p), 2024. máj. 8. b) (8 p) – összesen 11 pont, a pontozás a javítási-értékelési
// útmutatókból; öt saját, emelt szintű gyakorló feladat (paraméteres egyenes, terület két megoldással, szögfelezők, négyzet, ponthalmaz) és a házi kihívás.
// Csak visszautalás: 2024. máj. 8. a) (13.4), 8. c) (3.1); 2021. okt. 7. b) (8.4); 2022. okt. 1. c) (11.4); 2023. máj. 9. b) és 2026. okt. 9. c) (10.2).
// Az emelt tananyag példáit nem ismétli. Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 26. Ábrák: ../../koordgeo.js, ../abrak133.js.
const { sor, lev, jegyzet, eredmeny, valasz, pontok, cs, tort } = require('../../../../engine/elemek');
const G = require('../../koordgeo');
const { telj, N, S, ELL, KARTYA, nv, AV, V, kk, pt } = require('../abrak133');

const GY = 'Gyakorló feladat';
const GR = (id, svg, leiras, w = 560) => G.GR(id, svg, leiras, w);

// 1. 2021. okt. 7. a): függőleges távolság az y = x/3 + 5/3 egyenestől
const F1 = G.koord({ x: [-1, 7], y: [-1, 6], W: 560, P: { R: [4, 2], S: [4, 5], T: [4, 3] } }, [
  { t: 'egyenes', m: 1 / 3, b0: 5 / 3, nev: 'e', nx: 6.5, nd: [0, -30] },
  { t: 'szak', k: 'r', r: true, a: 'R', b: 'T', szin: 'red', w: 7 }, { t: 'tx', k: 'r', r: true, p: [4, 2.5], s: '1', szin: 'red', d: [22, 0] },
  { t: 'szak', k: 's', r: true, a: 'S', b: 'T', szin: 'green', w: 7 }, { t: 'tx', k: 's', r: true, p: [4, 4.2], s: '2', szin: 'green', d: [22, 0] },
  { t: 'pont', k: 't', r: true, p: 'T', nev: '(4; 3)', d: 152, dd: 74, m: 32, szin: 'blue' }, { t: 'pont', p: 'R', nev: 'R', koord: true, d: 'l' }, { t: 'pont', p: 'S', nev: 'S', koord: true, d: 'f' }]);
// 2. háromszög három egyenesből: x + y = 5, 2x − y = 1, px + y = 7
const F2 = G.koord({ x: [-2, 6], y: [-1, 8], W: 520, P: { M: [2, 3] }, kihagyY: [7] }, [
  { t: 'egyenes', n: [1, 1, 5], nev: 'e', nx: 4.6, nd: [18, -20] }, { t: 'egyenes', n: [2, -1, 1], nev: 'f', nx: 3.8, nd: [28, 0] },
  { t: 'egyenes', k: 'a', r: true, n: [1, 1, 7], szin: 'red', nev: 'p = 1', nx: 5, nd: [22, -32], fm: 32 }, { t: 'egyenes', k: 'b', r: true, n: [-2, 1, 7], szin: 'green', nev: 'p = −2', nx: -1.6, nd: [-6, 44], fm: 32 },
  { t: 'egyenes', k: 'c', r: true, n: [2, 1, 7], szin: 'purple', nev: 'p = 2', nx: 4, nd: [46, 0], fm: 32 }, { t: 'pont', p: [0, 7], nev: '(0; 7)', d: 'b', dd: 60, m: 30, szin: 'ink' }, { t: 'pont', k: 'm', r: true, p: 'M', nev: 'M', d: 'j', szin: 'ink' }]);
// 3. terület 25, P(4; 3)
const F3 = G.koord({ x: [-1, 11], y: [-1, 9], W: 580, P: { P: [4, 3], O: [0, 0], A: [10, 0], B: [0, 5], C: [20 / 3, 0], D: [0, 7.5] }, kihagyX: [10], kihagyY: [5] }, [
  { t: 'sokszog', k: 'a', r: true, p: ['O', 'A', 'B'], fill: 'sarga', szin: false, op: 0.5 }, { t: 'egyenes', k: 'a', r: true, a: 'A', b: 'B', szin: 'red' }, { t: 'pont', k: 'a', r: true, p: 'A', nev: '10', d: 'l', dd: 28, szin: 'red' }, { t: 'pont', k: 'a', r: true, p: 'B', nev: '5', d: 'lb', dd: 30, szin: 'red' },
  { t: 'sokszog', k: 'b', r: true, p: ['O', 'C', 'D'], fill: 'zold', szin: false, op: 0.5 }, { t: 'egyenes', k: 'b', r: true, a: 'C', b: 'D', szin: 'green' }, { t: 'pont', k: 'b', r: true, p: 'C', nev: '', szin: 'green' }, { t: 'pont', k: 'b', r: true, p: 'D', nev: '7,5', d: 'j', dd: 46, szin: 'green' },
  { t: 'pont', p: 'P', nev: 'P', koord: true, d: 'fj' }]);
// 4. 2024. máj. 8. b): húrtrapéz a k1 körben
const P4 = { A: [4, 13], B: [-5, 4], C: [4, -1], D: [9, 4], T: [-3, 6], O: [2, 6] };
const F4 = G.koord({ x: [-7, 11], y: [-3, 15], W: 540, P: P4, szam: 4, kihagyX: [4], kihagyY: [4, 0] }, [
  { t: 'kor', c: 'O', r: Math.sqrt(53), szin: '#b8c3e0', w: 4 }, { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'kek', op: 0.4, w: 5 },
  { t: 'egyenes', k: 'ab', r: true, a: 'A', b: 'B', w: 6 }, { t: 'egyenes', k: 'm', r: true, a: 'C', b: 'T', szin: 'red', w: 4 }, { t: 'derek', k: 't', r: true, c: 'T', a: 'A', b: 'C' },
  { t: 'szak', k: 't', r: true, a: 'T', b: 'C', szin: 'red', w: 8 }, { t: 'pont', k: 't', r: true, p: 'T', nev: 'T', d: 'fb', szin: 'red' }, { t: 'szog', k: 'b', r: 52, c: 'B', a: 'A', b: 'C', nev: 'β', m: 36 },
  { t: 'pont', p: 'A', nev: 'A', d: 'f' }, { t: 'pont', p: 'B', nev: 'B', d: 'b' }, { t: 'pont', p: 'C', nev: 'C', d: 'lj' }, { t: 'pont', p: 'D', nev: 'D', d: 'j' }]);
// 5. négyzet az átlójából: A(6; 1), e: 2x − y = 1
const F5 = G.koord({ x: [-4, 8], y: [-2, 8], W: 580, P: { A: [6, 1], K: [2, 3], C: [-2, 5], B: [4, 7], D: [0, -1] } }, [
  { t: 'sokszog', k: 'n', r: true, p: ['A', 'B', 'C', 'D'], fill: 'sarga', szin: 'amber', w: 5 },
  { t: 'egyenes', n: [2, -1, 1], nev: 'e', nx: 3.1, nd: [-28, -6] }, { t: 'szak', k: 'k', r: true, a: 'A', b: 'K', szin: 'red', szagg: '12 9' }, { t: 'derek', k: 'k', r: true, c: 'K', a: 'A', b: 'B' }, { t: 'pont', k: 'k', r: true, p: 'K', nev: 'K', d: 292, szin: 'red' },
  { t: 'szak', k: 'c', r: true, a: 'K', b: 'C', szin: 'red', szagg: '12 9' }, { t: 'pont', k: 'c', r: true, p: 'C', nev: 'C', d: 'b' },
  { t: 'pont', k: 'n', r: true, p: 'B', nev: 'B', d: 'j' }, { t: 'pont', k: 'n', r: true, p: 'D', nev: 'D', d: 'b' }, { t: 'pont', p: 'A', nev: 'A', d: 'j' }]);
// 6. a beírt kör középpontja: A(0; 0), B(14; 0), C(5; 12)
// alsó index svg-feliratban: a <sub> kilépne az svg-ből
const SV = (x, i) => `${x}<tspan font-size="70%" dy="8">${i}</tspan>`;
const F6 = G.koord({ x: [-1, 15], y: [-1, 13], W: 580, szam: 2, P: { A: [0, 0], B: [14, 0], C: [5, 12], I: [6, 4], E: [6, 0] }, kihagyX: [14, 6], kihagyY: [12] }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.3, w: 5 },
  { t: 'egyenes', k: 'fa', r: true, n: [2, -3, 0], szin: 'red', nev: SV('f', 'A'), nx: 13.6, nd: [0, -34] }, { t: 'egyenes', k: 'fb', r: true, n: [1, 2, 14], szin: 'green', nev: SV('f', 'B'), nx: 0.9, nd: [10, -30] },
  { t: 'kor', k: 'k', r: 4, c: 'I', szin: 'purple', w: 6 }, { t: 'szak', k: 'k', r: true, a: 'I', b: 'E', szin: 'purple', w: 5 }, { t: 'pont', k: 'i', r: true, p: 'I', nev: 'O', d: 'f', szin: 'purple', pr: 10 },
  { t: 'pont', p: 'A', nev: 'A', d: 'fb' }, { t: 'pont', p: 'B', nev: 'B', d: 'fj' }, { t: 'pont', p: 'C', nev: 'C', d: 'fj' }]);
// 7. ponthalmaz: PA² − PB² = 20, A(−1; 1), B(5; 3)
const F7 = G.koord({ x: [-2, 7], y: [-1, 7], W: 560, P: { A: [-1, 1], B: [5, 3], T: [3.5, 2.5], P: [2.4, 5.8] } }, [
  { t: 'szak', a: 'A', b: 'B', szin: 'szurke' }, { t: 'szak', k: 'p', r: true, a: 'A', b: 'P', szin: 'purple', szagg: '10 9' }, { t: 'szak', k: 'p', r: true, a: 'B', b: 'P', szin: 'purple', szagg: '10 9' },
  { t: 'egyenes', k: 'e', r: true, n: [3, 1, 13], szin: 'red', nev: 'e', nx: 4.2, nd: [30, 0] }, { t: 'derek', k: 't', r: true, c: 'T', a: 'A', b: 'P' }, { t: 'pont', k: 't', r: true, p: 'T', nev: 'T', d: 300, szin: 'red' },
  { t: 'pont', k: 'p', r: true, p: 'P', nev: 'P(x; y)', d: 'b', dd: 72, m: 32, szin: 'purple' }, { t: 'pont', p: 'A', nev: 'A', d: 'f' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' }]);
// a fejtörő: a kút a kerítésnél (utak: y = 0 és 3x − 4y = 0, kerítés: x + y = 8)
const F8 = G.koord({ x: [-6, 9], y: [-2, 13], W: 520, szam: 2, P: { A: [6, 2], B: [-4, 12] }, kihagyY: [12] }, [
  { t: 'szak', a: [-6, 0], b: [9, 0], szin: '#8a6a3a', w: 9 }, { t: 'egyenes', n: [3, -4, 0], szin: '#8a6a3a', w: 9 },
  { t: 'egyenes', n: [1, 1, 8], szin: 'green', szagg: '6 10', w: 6, nev: 'kerítés', nx: 1.4, nd: [74, 0], fm: 32 },
  { t: 'egyenes', k: 's', r: true, n: [1, -3, 0], szin: 'red', w: 4 }, { t: 'egyenes', k: 's', r: true, n: [3, 1, 0], szin: 'red', w: 4 },
  { t: 'pont', k: 'a', r: true, p: 'A', nev: '(6; 2)', d: 36, dd: 76, m: 32, szin: 'blue', pr: 11 }, { t: 'pont', k: 'a', r: true, p: 'B', nev: '(−4; 12)', d: 'j', dd: 68, m: 32, szin: 'blue', pr: 11 }]);

module.exports = {
  id: 'erettsegi_13_3_emelt_egyenes_egyenlete_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 13. Vektorok és koordinátageometria',
  lesson: 'Az egyenes egyenlete – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most két emelt szintű érettségi feladat jön, 11 pontért, és öt gyakorló feladat, mind egyenesekkel.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Két egyenes út keresztezi egymást: az egyik az x tengely, a másik a 3x egyenlő 4y egyenes. Egy hosszú kerítés az x plusz y egyenlő 8 egyenesen fut.',
      show: [{ t: 'emoji', e: '🛣️', at: 0.1 }, { t: 'iras', text: 'utak: y = 0,  3x = 4y', at: 0.4 }, { t: 'iras', text: 'kerítés: x + y = 8', at: 0.75 }] },
    { say: 'A kerítésnél kutat ásnak, mindkét úttól egyforma messze. Hány hely jó erre? A végén megkapod a választ!',
      show: [{ t: 'emoji', e: '💧', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videó végén!', at: 0.7 }] },
    { say: 'Lesz függőleges távolság, paraméter, egy háromszög adott területtel, egy körbe írt húrtrapéz, négyzet, szögfelezők és egy ponthalmaz.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Távolság, paraméter', szo: 'paraméter' }, { html: 'Háromszög, húrtrapéz', szo: 'húrtrapéz' },
        { html: 'Négyzet, szögfelezők', szo: 'szögfelezők' }, { html: 'Ponthalmaz', szo: 'ponthalmaz' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 13.3', title: 'Az egyenes egyenlete – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Függőleges távolság egyenestől', steps: [
      KARTYA('Az első 2021 októberéből, 3 pontért. Egy pont függőleges távolsága az egyenestől annak a szakasznak a hossza, amely az y tengellyel párhuzamosan köti össze őket. Határozd meg az R 4; 2 és az S 4; 5 pont függőleges távolságát az y egyenlő egyharmad x plusz öt harmad egyenestől!',
        1, 1, '2021. október · emelt, II. rész, 7. a)', 3, `[…] Egy ilyen jellemző lehet a pontnak egy megadott egyenestől mért <b>függőleges távolsága</b>. […] (A távolságokat megadó szakaszok párhuzamosak az y tengellyel.)\na) Határozza meg az R(4; 2) és az S(4; 5) pontok függőleges távolságát az   <span style="white-space:nowrap">y = ${tort(1, 3)}x + ${tort(5, 3)}</span>   egyenestől!`),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: ugyanaz az első koordináta', steps: [
      { say: 'Mindkét pont első koordinátája 4. A függőleges szakasz az egyenest a 4 abszcisszájú pontban éri el. Egyharmadszor 4 plusz öt harmad az 9 harmad, vagyis 3.',
        show: [GR('a', F1, 'az y = x/3 + 5/3 egyenes, az R(4; 2) és az S(4; 5) pont'), lev('y', `${tort(1, 3)} · 4 + ${tort(5, 3)}`, 'x = 4'), lev('y', `${tort(9, 3)} = 3`), cs('a', { mutat: ['t'] })] },
      { say: 'Az R második koordinátája 2, az egyenesé 3. A távolság 1.', show: [cs('a', { mutat: ['r'] }), sor('red', 'R', '3 − 2 = 1')] },
      { say: 'Az S-é 5, a távolság 5 mínusz 3, vagyis 2.', show: [cs('a', { mutat: ['s'] }), sor('green', 'S', '5 − 3 = 2')] },
      { say: 'Tehát 1 és 2. A pontozás: az egyenes pontja 1, a két távolság 1-1 pont.', show: [valasz('R: <b>1</b>,   S: <b>2</b>'), telj(pontok('a (4; 3) pont: 1 + R távolsága: 1 + S távolsága: 1'))] },
      { say: 'A csapda: itt nem a merőleges távolság kell! A képlettel gyök 10-zel is osztanál, és rossz eredményt kapnál.',
        show: telj(jegyzet('<b>Függőleges</b> távolság: nem a pont–egyenes távolságképlet kell!')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Mikor nincs háromszög?', steps: [
      KARTYA('A második gyakorló feladat. Adott három egyenes: x plusz y egyenlő 5, 2x mínusz y egyenlő 1, és px plusz y egyenlő 7. A p valós szám mely értékeire nem határoz meg a három egyenes háromszöget?',
        2, 2, GY, undefined, 'Adott három egyenes:\ne:   x + y = 5,      f:   2x − y = 1,      g:   px + y = 7      (p valós szám).\nA p mely értékeire <b>nem</b> határoz meg a három egyenes háromszöget?'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: a párhuzamos esetek', steps: [
      { say: 'Az e és az f metszi egymást. Háromszög akkor nincs, ha a g párhuzamos valamelyikkel, vagy átmegy a metszéspontjukon.',
        show: [GR('b', F2, 'az e és az f egyenes, és a (0; 7) pont, amelyen a g mindig átmegy', 520), sor('blue', '!', 'párhuzamos, vagy egy pontban metszik')] },
      { say: 'Az első eset: g párhuzamos e-vel. A p; 1 és az 1; 1 párhuzamos, ha p egyenlő 1. Mivel 7 nem 5, nem esnek egybe.', show: [cs('b', { mutat: ['a'] }), sor('red', '1', `g ∥ e:   ${kk('p', 1)} ∥ ${kk(1, 1)}   ⟶   p = 1`)] },
      { say: 'A második: g párhuzamos f-fel. A 2; mínusz 1 ellentettje mínusz 2; 1, tehát p egyenlő mínusz 2.', show: [cs('b', { mutat: ['b'] }), sor('green', '2', `g ∥ f:   ${kk('p', 1)} ∥ ${kk(2, -1)}   ⟶   p = −2`)] },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: a közös pont', steps: [
      { say: 'A harmadik eset: a g átmegy az e és az f metszéspontján. Ehhez kell a metszéspont. Összeadom az e és az f egyenletét, az y kiesik.',
        show: [GR('b', F2, 'az e és az f egyenes, és a (0; 7) pont, amelyen a g mindig átmegy', 520), cs('b', { mutat: ['a', 'b'] }), lev('x + y', '5'), lev('2x − y', '1', 'összeadás')] },
      { say: '3x egyenlő 6, tehát x egyenlő 2. Az első egyenletből 2 plusz y egyenlő 5, y egyenlő 3.',
        show: [lev('3x', '6', ': 3', { uj: true, tone: 'purple' }), lev('x', '2', null, { tone: 'purple' }), cs('b', { mutat: ['m'] }), lev('2 + y', '5', '− 2', { tone: 'purple' }), lev('y', '3', null, { tone: 'purple' })] },
      { say: 'A 2; 3 pontot beírom a g egyenletébe: 2p plusz 3 egyenlő 7. Kivonok 3-at: 2p egyenlő 4, p egyenlő 2.',
        show: [lev('p · 2 + 3', '7', '− 3', { uj: true }), lev('2p', '4', ': 2'), cs('b', { mutat: ['c'] }), lev('p', '2')] },
      { say: 'Három érték van: mínusz 2, 1 és 2. A legtöbben a harmadik esetet felejtik el!',
        show: [valasz('p = <b>−2</b>;   <b>1</b>;   <b>2</b>'), telj(jegyzet('Ne csak a párhuzamost nézd: a közös pont is elrontja a háromszöget!'))] },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Háromszög adott területtel', steps: [
      KARTYA('A harmadik gyakorló feladat. Egy egyenes átmegy a P 4; 3 ponton, és a koordinátatengelyek pozitív felével 25 egység területű háromszöget zár közre. Írd fel az egyenes egyenletét!',
        3, 2, GY, undefined, 'Egy egyenes átmegy a P(4; 3) ponton, a két koordinátatengelyt a pozitív felén metszi, és a tengelyekkel 25 területegységű háromszöget zár közre.\nÍrd fel az egyenes egyenletét!'),
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: tengelymetszetekkel', steps: [
      { say: 'Legyen a két tengelymetszet a; 0 és 0; b. Az egyenes egyenlete ekkor x per a plusz y per b egyenlő 1. Írd be a P-t! Szorzok ab-vel: 4b plusz 3a egyenlő ab.',
        show: [GR('c', F3, 'a P(4; 3) pont a koordináta-rendszerben', 580), sor('blue', '•', `${tort('x', 'a')} + ${tort('y', 'b')} = 1`), lev(`${tort(4, 'a')} + ${tort(3, 'b')}`, '1', '· ab'), lev('4b + 3a', 'ab')] },
      { say: 'A háromszög derékszögű, a területe a-szor b per 2, és ez 25. Szorzok 2-vel: ab egyenlő 50. Osztok a-val: b egyenlő 50 per a.',
        show: [lev(tort('ab', 2), '25', '· 2', { uj: true, tone: 'purple' }), lev('ab', '50', ': a', { tone: 'purple' }), lev('b', tort(50, 'a'), null, { tone: 'purple' })] },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás: a másodfokú egyenlet', steps: [
      { say: 'Az első egyenletbe beírom, hogy ab egyenlő 50, és b egyenlő 50 per a: 4-szer 50 per a, plusz 3a egyenlő 50.',
        show: lev(`4 · ${tort(50, 'a')} + 3a`, '50', '· a') },
      { say: 'Szorzok a-val: 200 plusz 3a négyzet egyenlő 50a. Kivonok 50a-t, és nullára rendeztem.',
        show: [lev(`200 + 3${N('a')}`, '50a', '− 50a'), lev(`3${N('a')} − 50a + 200`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképletben a gyökjel alatt 50 négyzete mínusz 4-szer 3-szor 200 áll. Ez 2500 mínusz 2400, vagyis 100.',
        show: [lev('a<sub>1,2</sub>', tort(`50 ± √(${N('50')} − 4 · 3 · 200)`, '2 · 3')), lev('a<sub>1,2</sub>', `${tort('50 ± √100', 6)} = ${tort('50 ± 10', 6)}`)] },
      { say: 'Az egyik gyök 60 hatod, vagyis 10. A másik 40 hatod, vagyis 20 harmad. Mindkettő pozitív, mindkettő jó.',
        show: [lev('a<sub>1</sub>', `${tort(60, 6)} = 10`, null, { uj: true, tone: 'purple' }), lev('a<sub>2</sub>', `${tort(40, 6)} = ${tort(20, 3)}`, null, { tone: 'purple' })] },
    ] },
    // 10
    { kicker: '3. feladat', title: '3. megoldás: a két egyenes', steps: [
      { say: 'Ha a egyenlő 10, akkor b egyenlő 50 per 10, az 5. Az egyenlet x per 10 plusz y per 5 egyenlő 1. Szorzok 10-zel: x plusz 2y egyenlő 10.',
        show: [GR('c', F3, 'a P(4; 3) pont a koordináta-rendszerben', 580), sor('red', '1', 'a = 10,   b = 50 : 10 = 5'), lev(`${tort('x', 10)} + ${tort('y', 5)}`, '1', '· 10', { tone: 'red' }), cs('c', { mutat: ['a'] }), lev('x + 2y', '10', null, { tone: 'red' })] },
      { say: 'Ha a egyenlő 20 harmad, akkor b egyenlő 50-szer 3 huszad, az 7,5. Az egyenlet 3x per 20 plusz 2y per 15 egyenlő 1. Szorzok 60-nal: 9x plusz 8y egyenlő 60.',
        show: [sor('green', '2', `a = ${tort(20, 3)},   b = 50 · ${tort(3, 20)} = 7,5 = ${tort(15, 2)}`), lev(`${tort('3x', 20)} + ${tort('2y', 15)}`, '1', '· 60', { tone: 'green' }), cs('c', { mutat: ['b'] }), lev('9x + 8y', '60', null, { tone: 'green' })] },
      { say: 'Két megoldás van. Ellenőrzés: 4 plusz 6 az 10, és 36 plusz 24 az 60. Mindkettő átmegy a P-n.',
        show: [telj(valasz('<b>x + 2y = 10</b>   és   <b>9x + 8y = 60</b>')), telj(ELL('4 + 2 · 3 = 10,      9 · 4 + 8 · 3 = 60'))] },
    ] },
    // 11
    { kicker: '4. feladat', title: 'Húrtrapéz a körben', steps: [
      KARTYA('A negyedik 2024 májusából, 8 pontért. A k 1 körbe írható ABCD húrtrapéz csúcsai A 4; 13, B mínusz 5; 4, C 4; mínusz 1 és D 9; 4. Határozd meg a húrtrapéz magasságát és szögeit!',
        4, 2, '2024. május · emelt, II. rész, 8. b)', 8, `A k<sub>1</sub> kör egyenlete a derékszögű koordináta-rendszerben   ${N('x')} − 4x + ${N('y')} − 12y = 13. […]\nA k<sub>1</sub> körbe írható ABCD húrtrapéz csúcsai A(4; 13), B(–5; 4), C(4; –1) és D(9; 4).\nb) Határozza meg a húrtrapéz magasságát és szögeit!`),
      { say: 'Az a) rész a kör középpontja és sugara volt: 2; 6 és gyök 53. Azt a 13.4-es emelt feladatvideóban oldjuk meg, ide nem is kell.',
        show: telj(sor('indigo', '↺', `a) rész a 13.4-es emelt videóban: középpont ${kk(2, 6)}, r = √53 (itt nem kell)`)) },
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás: a magasság egyenesekkel', steps: [
      { say: 'Melyik két oldal párhuzamos? Az AB vektor mínusz 9; mínusz 9, a DC vektor mínusz 5; mínusz 5. Tehát az AB és a CD az alap.',
        show: [GR('d', F4, 'a kör és benne az ABCD húrtrapéz', 540), sor('blue', '1', `${AV('AB')} = ${kk(-9, -9)} ∥ ${AV('DC')} = ${kk(-5, -5)}`)] },
      { say: 'Az AB irányvektora 1; 1, az egyenlete y egyenlő x plusz 9.', show: [cs('d', { mutat: ['ab'] }), sor('blue', '2', 'AB:   y = x + 9')] },
      { say: 'A C-ből merőlegest állítunk az AB-re: a meredeksége mínusz 1, az egyenlete y egyenlő mínusz x plusz 3.', show: [cs('d', { mutat: ['m'] }), sor('red', '3', 'C-ből merőleges:   y = −x + 3')] },
      { say: 'A talppont a kettő metszéspontja: x plusz 9 egyenlő mínusz x plusz 3. Hozzáadok x-et, kivonok 9-et: 2x egyenlő mínusz 6.',
        show: [lev('x + 9', '−x + 3', '+ x,  − 9'), lev('2x', '−6', ': 2')] },
      { say: 'Osztok 2-vel: x egyenlő mínusz 3. Az y pedig mínusz 3 plusz 9, az 6.',
        show: [lev('x', '−3'), cs('d', { mutat: ['t'] }), lev('y', '−3 + 9 = 6', pt('T', -3, 6))] },
      { say: 'A magasság a TC szakasz: gyök 49 plusz 49, vagyis 7 gyök 2, körülbelül 9,90.', show: valasz('m = √(7² + 7²) = <b>7√2</b> ≈ 9,90') },
    ] },
    // 13
    { kicker: '4. feladat', title: '4. megoldás: a szögek skaláris szorzattal', steps: [
      { say: 'A B csúcsnál lévő szöghöz a BA és a BC vektor kell, mindkettő B-ből induljon!', show: [GR('d', F4, 'a kör és benne az ABCD húrtrapéz', 540), cs('d', { mutat: ['b'] }), sor('blue', '1', `${AV('BA')} = ${kk(9, 9)},   ${AV('BC')} = ${kk(9, -5)}`)] },
      { say: 'A skaláris szorzat 81 mínusz 45, az 36. A hosszak 9 gyök 2 és gyök 106. A hányados 2 per gyök 53, körülbelül 0,2747.',
        show: [lev('cos β', tort('81 − 45', '9√2 · √106')), lev('cos β', `${tort(2, '√53')} ≈ 0,2747`, 'cos⁻¹')] },
      { say: 'Ebből a béta körülbelül 74,05 fok.',
        show: lev('β', '74,05°', null, { jel: '≈' }) },
      { say: 'A húrtrapéz szimmetrikus: az A-nál ugyanekkora a szög, a C-nél és a D-nél pedig a 180 fokra kiegészítő, 105,95 fok.',
        show: valasz('<b>74,05°</b> (A, B)\n<b>105,95°</b> (C, D)') },
      { say: 'A pontozás: a magasság 4 pont, a szögek 4 pont. Az útmutató több utat is elfogad, például derékszögű háromszöggel.',
        show: telj(pontok('a magasság: 4 + a szögek: 4')) },
      { say: 'A csapda: ha az AB és a BC vektorral számolsz, a 105,95 fokot kapod a B-nél. Az ábra elárulja, hogy ott hegyesszög van.', show: telj(jegyzet(`B-nél ${AV('BA')} és ${AV('BC')} kell, nem ${AV('AB')} és ${AV('BC')}!`)) },
    ] },
    // 14
    { kicker: '5. feladat', title: 'Négyzet az átló egyeneséből', steps: [
      KARTYA('Az ötödik gyakorló feladat. Egy ABCD négyzet egyik csúcsa A 6; 1. A BD átló egyenese 2x mínusz y egyenlő 1. Határozd meg a négyzet másik három csúcsát!',
        5, 2, GY, undefined, 'Egy ABCD négyzet egyik csúcsa A(6; 1). A BD átló egyenesének egyenlete   2x − y = 1.\nHatározd meg a négyzet másik három csúcsának koordinátáit!'),
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás: tükrözés és forgatás', steps: [
      { say: 'A négyzet átlói merőlegesek és felezik egymást. A középpont tehát az A merőleges vetülete az e-re. Induljunk a 2; mínusz 1 normálvektor irányába!',
        show: [GR('e', F5, 'a 2x − y = 1 egyenes és az A(6; 1) pont', 580), sor('blue', '1', 'x = 6 + 2t,   y = 1 − t')] },
      { say: 'Beírom a 2x mínusz y egyenlő 1 egyenletbe: 2-szer 6 plusz 2t, mínusz, zárójel, 1 mínusz t, egyenlő 1. Felbontva és összevonva 5t plusz 11 egyenlő 1.',
        show: [lev('2(6 + 2t) − (1 − t)', '1', 'zárójelbontás'), lev('5t + 11', '1', '− 11')] },
      { say: 'Kivonok 11-et: 5t egyenlő mínusz 10, t egyenlő mínusz 2. Ezzel x egyenlő 2, y egyenlő 3: ez a K.',
        show: [lev('5t', '−10', ': 5'), cs('e', { mutat: ['k'] }), lev('t', '−2', pt('K', 2, 3))] },
      { say: 'A C az A tükörképe: t egyenlő mínusz 4, a mínusz 2; 5 pont.', show: [cs('e', { mutat: ['c'] }), sor('red', '2', `t = −4:   ${pt('C', -2, 5)}`)] },
      { say: 'A KA vektor 4; mínusz 2. Forgasd el 90 fokkal: 2; 4. Ezt a K-hoz hozzáadva és levonva kapod a másik két csúcsot.',
        show: [cs('e', { mutat: ['n'] }), sor('green', '3', `${AV('KA')} = ${kk(4, -2)}   ⟶   ± ${kk(2, 4)}\n${kk(4, 7)}   és   ${kk(0, -1)}`)] },
      { say: 'Ellenőrzés: mindkettő rajta van az e-n, 8 mínusz 7 az 1, és 0 plusz 1 is 1. A B és a D betű felcserélhető.',
        show: [telj(valasz(`${pt('C', -2, 5)},   ${pt('B', 4, 7)},   ${pt('D', 0, -1)}`)), telj(ELL('2 · 4 − 7 = 1,      2 · 0 − (−1) = 1      (B és D felcserélhető)'))] },
    ] },
    // 16
    { kicker: '6. feladat', title: 'Szögfelezők és beírt kör', steps: [
      KARTYA('A hatodik gyakorló feladat. Egy háromszög csúcsai A 0; 0, B 14; 0 és C 5; 12. a) Írd fel az A-nál és a B-nél lévő belső szögfelező egyenletét! b) Határozd meg a beírt kör középpontját és sugarát!',
        6, 3, GY, undefined, 'Egy háromszög csúcsai A(0; 0), B(14; 0) és C(5; 12).\na) Írd fel az A és a B csúcsnál lévő belső szög szögfelezőjének egyenletét!\nb) Határozd meg a háromszögbe írt kör középpontját és sugarát!'),
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás: egységvektorok összege', steps: [
      { say: 'Az A-nál: az AB irányú egységvektor 1; 0. Az AC hossza 13, az egységvektor 5 tizenharmad; 12 tizenharmad. Az összeg 18 tizenharmad; 12 tizenharmad, vagyis a 3; 2 irány.',
        show: [GR('f', F6, 'az A(0; 0), B(14; 0), C(5; 12) háromszög', 580), sor('red', 'A', `${kk(1, 0)} + (${tort(5, 13)}; ${tort(12, 13)})   ∥   ${kk(3, 2)}`)] },
      { say: 'A normálvektor 2; mínusz 3, és átmegy az origón: 2x mínusz 3y egyenlő 0.', show: [cs('f', { mutat: ['fa'] }), sor('red', 'f', `${S('f', 'A')}:   2x − 3y = 0`)] },
      { say: 'A B-nél: a BA egységvektora mínusz 1; 0, a BC vektor mínusz 9; 12, a hossza 15, az egységvektor mínusz 0,6; 0,8. Az összeg mínusz 1,6; 0,8, vagyis a mínusz 2; 1 irány.',
        show: sor('green', 'B', `${kk(-1, 0)} + ${kk(-0.6, 0.8)} = ${kk(-1.6, 0.8)}   ∥   ${kk(-2, 1)}`) },
      { say: 'A normálvektor 1; 2. A B pontot beírva az egyenlet x plusz 2y egyenlő 14.', show: [cs('f', { mutat: ['fb'] }), sor('green', 'f', `${S('f', 'B')}:   x + 2y = 14 + 2 · 0 = 14`)] },
    ] },
    // 18
    { kicker: '6. feladat', title: '6. megoldás: a beírt kör', steps: [
      { say: 'A beírt kör középpontja a két szögfelező metszéspontja. Az elsőhöz hozzáadok 3y-t, és osztok 2-vel: x egyenlő 1,5y.',
        show: [GR('f', F6, 'az A(0; 0), B(14; 0), C(5; 12) háromszög', 580), cs('f', { mutat: ['fa', 'fb'] }), lev('2x − 3y', '0', '+ 3y,  : 2'), lev('x', '1,5y')] },
      { say: 'Beírom a másodikba: 1,5y plusz 2y egyenlő 14. Összevonva 3,5y egyenlő 14. Osztok 3,5-del: y egyenlő 4.',
        show: [lev('1,5y + 2y', '14', 'összevonás', { uj: true, tone: 'purple' }), lev('3,5y', '14', ': 3,5', { tone: 'purple' }), lev('y', '4', null, { tone: 'purple' })] },
      { say: 'Az x egyenlő 1,5-szer 4, az 6. A sugár az x tengelytől mért távolság: 4.',
        show: [lev('x', '1,5 · 4 = 6', null, { uj: true }), cs('f', { mutat: ['i', 'k'] }), sor('purple', 'O', `${pt('O', 6, 4)},   r = 4`)] },
      { say: 'Ellenőrzés a területtel: a terület 14-szer 12 per 2, az 84, a fél kerület 21, és 84 osztva 21-gyel tényleg 4.',
        show: [telj(valasz(`2x − 3y = 0,   x + 2y = 14;      ${pt('O', 6, 4)},   r = 4`)), telj(ELL(`r = ${tort('T', 's')} = ${tort(84, 21)} = 4`))] },
    ] },
    // 19
    { kicker: '7. feladat', title: 'Távolságnégyzetek különbsége', steps: [
      KARTYA('A hetedik gyakorló feladat. Adott az A mínusz 1; 1 és a B 5; 3 pont. a) Mi azoknak a P pontoknak a halmaza, amelyekre PA négyzet mínusz PB négyzet egyenlő 20? b) Igazold, hogy ez a ponthalmaz merőleges az AB egyenesre, és add meg a közös pontjukat!',
        7, 3, GY, undefined, `Adott az A(−1; 1) és a B(5; 3) pont.\na) Határozd meg azoknak a P pontoknak a halmazát a síkon, amelyekre   <span style="white-space:nowrap">${N('PA')} − ${N('PB')} = 20</span>.\nb) Igazold, hogy ez a ponthalmaz merőleges az AB egyenesre, és add meg a közös pontjukat!`),
    ] },
    // 20
    { kicker: '7. feladat', title: '7. megoldás: a négyzetes tagok kiesnek', steps: [
      { say: 'Legyen P x; y, és írd fel a feltételt a távolságképlettel!', show: [GR('g', F7, 'az A(−1; 1) és a B(5; 3) pont'), cs('g', { mutat: ['p'] }), sor('blue', '1', `${N('(x + 1)')} + ${N('(y − 1)')} − ${N('(x − 5)')} − ${N('(y − 3)')} = 20`)] },
      { say: 'A négyzeteket kibontva az x négyzet és az y négyzet kiesik. Marad 12x plusz 4y mínusz 32 egyenlő 20. Hozzáadok 32-t: 12x plusz 4y egyenlő 52.',
        show: [lev('12x + 4y − 32', '20', '+ 32'), lev('12x + 4y', '52', ': 4')] },
      { say: 'Osztok 4-gyel: 3x plusz y egyenlő 13. Az átalakítások megfordíthatók, ezért a ponthalmaz a teljes egyenes.',
        show: [cs('g', { mutat: ['e'] }), lev('3x + y', '13'), sor('red', 'a', '3x + y = 13   (a teljes egyenes)')] },
    ] },
    // 21
    { kicker: '7. feladat', title: '7. megoldás: merőlegesség és közös pont', steps: [
      { say: 'Az AB vektor 6; 2, ez a 3; 1 normálvektor kétszerese. Tehát az egyenes merőleges az AB-re.', show: [GR('g', F7, 'az A(−1; 1) és a B(5; 3) pont'), cs('g', { mutat: ['e'] }), sor('green', 'b', `${AV('AB')} = ${kk(6, 2)} = 2 · ${kk(3, 1)}   ⟶   merőleges`)] },
      { say: 'Az AB egyenes normálvektora 1; mínusz 3. Az A-t beírva x mínusz 3y egyenlő mínusz 1 mínusz 3, az mínusz 4. A ponthalmaz egyenletéből pedig y egyenlő 13 mínusz 3x.',
        show: [lev('x − 3y', '−1 − 3 · 1 = −4', 'AB'), lev('y', '13 − 3x', 'a ponthalmaz')] },
      { say: 'Beírom az elsőbe: x mínusz 3-szor 13 mínusz 3x egyenlő mínusz 4. Felbontva és összevonva 10x mínusz 39 egyenlő mínusz 4.',
        show: [lev('x − 3(13 − 3x)', '−4', 'zárójelbontás', { uj: true, tone: 'purple' }), lev('10x − 39', '−4', '+ 39', { tone: 'purple' })] },
      { say: 'Hozzáadok 39-et: 10x egyenlő 35, x egyenlő 3,5. Az y egyenlő 13 mínusz 10,5, az 2,5.',
        show: [lev('10x', '35', ': 10', { tone: 'purple' }), lev('x', '3,5', null, { tone: 'purple' }), cs('g', { mutat: ['t'] }), lev('y', '13 − 3 · 3,5 = 2,5', null, { uj: true })] },
      { say: 'Ellenőrzés a T-ben: TA négyzet 22,5, TB négyzet 2,5, a különbség 20.',
        show: [telj(valasz(`3x + y = 13,      ${pt('T', 3.5, 2.5)}`)), telj(ELL(`${N('TA')} − ${N('TB')} = 22,5 − 2,5 = 20`))] },
    ] },
    // 22
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a kút', steps: [
      { say: 'És itt a videó eleji kérdés! Az utak y egyenlő 0 és 3x mínusz 4y egyenlő 0. A kút mindkettőtől egyforma messze van, tehát a szögfelezőkön. A normálvektorok hossza különböző, 1 és 5, ezért az egyik nevező marad!',
        show: [GR('h', F8, 'a két út és a kerítés egyenese', 520), lev(tort('|3x − 4y|', 5), '|y|', '· 5'), lev('|3x − 4y|', '|5y|', '2 eset')] },
      { say: 'Az első eset: 3x mínusz 4y egyenlő 5y. Hozzáadok 4y-t: 3x egyenlő 9y. Osztok 3-mal: x egyenlő 3y.',
        show: [lev('3x − 4y', '5y', '+ 4y', { uj: true, tone: 'red' }), lev('3x', '9y', ': 3', { tone: 'red' }), lev('x', '3y', null, { tone: 'red' })] },
      { say: 'A második: 3x mínusz 4y egyenlő mínusz 5y. Hozzáadok 4y-t: 3x egyenlő mínusz y, vagyis y egyenlő mínusz 3x.',
        show: [lev('3x − 4y', '−5y', '+ 4y', { uj: true, tone: 'green' }), lev('3x', '−y', '· (−1)', { tone: 'green' }), cs('h', { mutat: ['s'] }), lev('−3x', 'y', null, { tone: 'green' })] },
    ] },
    // 23
    { kicker: 'A fejtörő', title: 'A fejtörő: a kút két lehetséges helye', steps: [
      { say: 'A kút a kerítésen is rajta van, ennek az egyenlete x plusz y egyenlő 8. Az első szögfelezőnél az x helyére 3y-t írok: 4y egyenlő 8, y egyenlő 2, x pedig 6.',
        show: [GR('h', F8, 'a két út és a kerítés egyenese', 520), cs('h', { mutat: ['s'] }), lev('3y + y', '8', 'összevonás', { tone: 'red' }), lev('4y', '8', ': 4', { tone: 'red' }), lev('y', '2', 'x = 3 · 2 = 6', { tone: 'red' })] },
      { say: 'A másiknál az y helyére írok mínusz 3x-et: mínusz 2x egyenlő 8, x egyenlő mínusz 4, y pedig 12.',
        show: [lev('x − 3x', '8', 'összevonás', { uj: true, tone: 'green' }), lev('−2x', '8', ': (−2)', { tone: 'green' }), cs('h', { mutat: ['a'] }), lev('x', '−4', 'y = −3 · (−4) = 12', { tone: 'green' })] },
      { say: 'Két hely is jó! Ellenőrzés: a 6; 2 mindkét úttól 2 egységre van, a mínusz 4; 12 pedig 12 egységre.',
        show: [telj(valasz(`<b>Két hely:</b>   ${kk(6, 2)}   és   ${kk(-4, 12)}`)), telj(ELL(`${tort('|18 − 8|', 5)} = 2,      ${tort('|−12 − 48|', 5)} = 12`))] },
    ] },
    // 24
    { kicker: 'További gyakorlás', title: 'Egyenes más témakörökben', steps: [
      { say: 'Az egyenes egyenlete emelten sokszor más témában bújik meg. Ezeket már megoldottuk, érdemes visszanézned!', show: sor('blue', '↺', '2022. október, 1. c): kör érintője és háromszög – a 11.4-es emelt feladatvideóban') },
      { say: 'Két érintő metszéspontja 2023 májusából, és a síugrósánc érintője 2026 októberéből: mindkettő a 10.2-es emelt feladatvideóban van.', show: sor('purple', '↺', '2023. május, 9. b) és 2026. október, 9. c): érintők – a 10.2-es emelt feladatvideóban') },
      { say: 'Az első feladatunk folytatása, a legjobban illeszkedő egyenes, a 8.4-es emelt feladatvideóban szerepelt.', show: sor('green', '↺', '2021. október, 7. b): legjobban illeszkedő egyenes – a 8.4-es emelt feladatvideóban') },
      { say: 'A húrtrapézos feladat c) része, a rácspontok a körön, a 3.1-es emelt feladatvideóban van.', show: sor('amber', '↺', '2024. május, 8. c): rácspontok a körön – a 3.1-es emelt feladatvideóban') },
    ] },
    // 25
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Mindig készíts pontos vázlatot, és kérdezd meg: hány megoldás lehet?', show: sor('blue', '1', 'vázlat, és: <b>hány megoldás</b> lehet?') },
      { say: 'Abszolút értéknél és másodfokú egyenletnél írd fel mindkét esetet.', show: sor('purple', '2', '± és másodfokú egyenlet: mindkét eset kell') },
      { say: 'Tükrözéshez, merőleges vetülethez a normálvektor irányában indulj, egyetlen t paraméterrel.', show: sor('green', '3', 'vetület, tükörkép: P + t · <b>n</b>') },
      { say: 'És olvasd el figyelmesen, milyen távolság kell: merőleges vagy függőleges.', show: sor('red', '4', '„függőleges távolság” ≠ merőleges távolság') },
    ] },
    // 26
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: két érettségi feladat, 11 pont, és öt gyakorló feladat! Jöjjön a házi kihívás: írd fel azoknak az egyeneseknek az egyenletét, amelyek átmennek a P 4; 2 ponton, és egyenlő távolságra vannak az A 1; 5 és a B 5; 7 ponttól!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Írd fel azoknak az egyeneseknek az egyenletét, amelyek átmennek a P(4; 2) ponton, és egyenlő távolságra vannak az A(1; 5) és a B(5; 7) ponttól!' } },
      { say: 'Segítség: két ilyen egyenes van. Az egyiknél a két pont az egyenes azonos oldalán van, a másiknál különböző oldalán.', show: jegyzet('Tipp: párhuzamos AB-vel, vagy átmegy az AB felezőpontján.') },
      { say: 'A következő videóban a kör egyenlete jön. Ügyes voltál, szia!', show: eredmeny('Hány megoldás lehet? Mindig kérdezd meg! 💪') },
    ] },
  ],
};
