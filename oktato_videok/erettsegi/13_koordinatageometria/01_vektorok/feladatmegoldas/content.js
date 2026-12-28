// Érettségi · 13. Vektorok és koordinátageometria · 13.1 Vektorok, műveletek, skaláris szorzat · FELADATMEGOLDÁS (középszint)
// Hat hivatalos (OH) középszintű feladat: 2023. máj. 6. (2 p), 2022. máj. 9. (2 p), 2025. máj. 9. (3 p), 2020. okt. 17. c) (3 p),
// 2020. máj. 16. c) (4 p), 2021. máj. 18. c) (4 p) – összesen 18 pont, a pontozás a javítási-értékelési útmutatókból; két saját gyakorló feladat és házi kihívás.
// Már más videóban szerepel (csak visszautalás): 2021. okt. 16. a) – 12.1, 2021. okt. 16. c) – 11.6. A tananyag példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22. Ábrák: ../abrak131.js és a közös ../../koordgeo.js.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET } = require('../../../../engine/elemek');
const G = require('../../koordgeo');
const { sik, kocka, AV, V, kk, pt } = require('../abrak131');

const telj = (e) => ({ ...e, teljes: true });
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const OTLET = (html) => sor('amber', '💡', html);
const GR = (id, svg, leiras, w = 560) => G.GR(id, svg, leiras, w);
const ALLJ = ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!';
const KARTYA = (say, n, szint, forras, pont, html, abra) => ({ say: say + ALLJ, pause: 5,
  show: [...(abra ? [abra, feladat(n, szint, forras, pont, html)] : [telj(feladat(n, szint, forras, pont, html))]), telj(SZUNET().show)] });

// 1. feladat: A(2; 4), B(3; −1)
const F1 = G.koord({ x: [-1, 6], y: [-2, 5], W: 520, P: { A: [2, 4], B: [3, -1] } }, [
  { t: 'befogok', k: 'bf', r: true, a: 'A', b: 'B', nx: '1', ny: '−5' }, { t: 'vektor', k: 'v', r: true, a: 'A', b: 'B', szin: 'purple' },
  { t: 'pont', p: 'A', nev: 'A', koord: true, d: 'b' }, { t: 'pont', p: 'B', nev: 'B', koord: true, d: 'j' }]);
// 2. feladat: kocka
const F2 = kocka([
  { t: 'vektor', a: 'A', b: 'B', nev: 'p', masik: true }, { t: 'vektor', a: 'A', b: 'D', nev: 'q', szin: 'red' }, { t: 'vektor', a: 'A', b: 'E', nev: 'r', szin: 'green' },
  { t: 'vektor', k: 'cel', r: true, a: 'B', b: 'H', szin: 'purple', w: 9 },
  { t: 'vektor', k: 'u1', r: true, a: 'B', b: 'A', szin: 'amber', w: 10 }, { t: 'vektor', k: 'u2', r: true, a: 'A', b: 'D', szin: 'amber', w: 10 }, { t: 'vektor', k: 'u3', r: true, a: 'D', b: 'H', szin: 'amber', w: 10 }]);
// 3. feladat: szabályos hatszög (az OH-ábra állása szerint)
const q3 = Math.sqrt(3), P3 = { B: [-2, 0], A: [-1, q3], F: [1, q3], E: [2, 0], D: [1, -q3], C: [-1, -q3], O: [0, 0] };
const F3 = sik({ x: [-2.7, 2.7], y: [-2.3, 2.3], W: 540, P: P3 }, [
  ...[['A', 'F'], ['F', 'E'], ['E', 'D'], ['D', 'C']].map(([a, b]) => ({ t: 'szak', a, b, szin: '#6b7899' })),
  { t: 'vektor', k: 'be', r: true, a: 'B', b: 'E', szin: 'green', w: 9 }, { t: 'vektor', k: 'ca', r: true, a: 'C', b: 'A', szin: 'purple', w: 9 },
  { t: 'vektor', k: 'par', r: true, a: 'A', b: 'O', nev: 'c', szin: 'red' }, { t: 'vektor', k: 'par', r: true, a: 'C', b: 'O', nev: 'a', masik: true },
  { t: 'vektor', a: 'B', b: 'A', nev: 'a' }, { t: 'vektor', a: 'B', b: 'C', nev: 'c', szin: 'red', masik: true },
  { t: 'pont', p: 'O', nev: 'O', d: 60, dd: 38 }, { t: 'pont', p: 'A', nev: 'A', d: 'f' }, { t: 'pont', p: 'F', nev: 'F', d: 'f' }, { t: 'pont', p: 'E', nev: 'E', d: 'j' },
  { t: 'pont', p: 'D', nev: 'D', d: 'l' }, { t: 'pont', p: 'C', nev: 'C', d: 'l' }, { t: 'pont', p: 'B', nev: 'B', d: 'b' }]);
// a fejtörő: három egyforma erő
const E = (f) => G.polar([0, 0], 2, f);
const FF = sik({ x: [-2.6, 2.6], y: [-2.5, 2.5], W: 500 }, [
  { t: 'szak', k: 'par', r: true, a: E(210), b: [0, -2], szin: 'red', szagg: '10 9', w: 4 }, { t: 'szak', k: 'par', r: true, a: E(330), b: [0, -2], szin: 'blue', szagg: '10 9', w: 4 },
  { t: 'vektor', k: 'ossz', r: true, a: [0, 0], b: [0, -2], nev: 'a + b', szin: 'purple', w: 9, nd: [4, 20], m: 38 },
  { t: 'vektor', a: [0, 0], b: E(210), nev: 'a', masik: true }, { t: 'vektor', a: [0, 0], b: E(330), nev: 'b', szin: 'red' }, { t: 'vektor', a: [0, 0], b: E(90), nev: 'c', szin: 'green' },
  { t: 'szog', k: 'sz', r: 52, c: [0, 0], a: E(330), b: E(90), nev: '120°', ld: 44, m: 34 }, { t: 'pont', p: [0, 0], pr: 13 }]);
// 4. feladat: paralelogramma, E az átlók metszéspontja
const P4 = { A: [0, 0], B: [5.4, 0], C: [7, 3.4], D: [1.6, 3.4], E: [3.5, 1.7] };
const F4 = sik({ x: [-0.8, 7.8], y: [-0.9, 4.2], W: 620, P: P4 }, [
  { t: 'szak', a: 'A', b: 'B', szin: 'szurke' }, { t: 'szak', a: 'B', b: 'C', szin: 'szurke' }, { t: 'szak', a: 'D', b: 'C', szin: 'szurke' }, { t: 'szak', a: 'A', b: 'C', szin: 'szurke', w: 3 }, { t: 'szak', a: 'E', b: 'B', szin: 'szurke', w: 3 },
  { t: 'vektor', k: 'db', r: true, a: 'E', b: 'B', szin: 'red' }, { t: 'vektor', k: 'ab', r: true, a: 'A', b: 'B', szin: 'purple', w: 9 },
  { t: 'vektor', a: 'D', b: 'A' }, { t: 'vektor', a: 'D', b: 'E', szin: 'red' },
  { t: 'pont', p: 'A', nev: 'A', d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'C', nev: 'C', d: 'fj' }, { t: 'pont', p: 'D', nev: 'D', d: 'fb' }, { t: 'pont', p: 'E', nev: 'E', d: 'f', dd: 38 }]);
// 5. feladat: A(−8; −12), B(8; 0), C(−1; 12)
const F5 = G.koord({ x: [-10, 10], y: [-14, 14], W: 440, lepes: 2, szam: 4, kihagyX: [8], kihagyY: [12], P: { A: [-8, -12], B: [8, 0], C: [-1, 12] } }, [
  { t: 'szak', a: 'A', b: 'C', szin: 'szurke' }, { t: 'szak', a: 'A', b: 'B', szin: 'szurke' }, { t: 'szak', a: 'B', b: 'C', szin: 'szurke' },
  { t: 'vektor', k: 'v', r: true, a: 'B', b: 'A' }, { t: 'vektor', k: 'v', r: true, a: 'B', b: 'C', szin: 'red' }, { t: 'derek', k: 'd', r: true, c: 'B', a: 'A', b: 'C' },
  { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'fj' }, { t: 'pont', p: 'C', nev: 'C', d: 'b' }]);
// 6. feladat: K(−1; 5), L(1; 1), M(5; 3)
const F6 = G.koord({ x: [-2, 6], y: [-1, 6], W: 560, P: { K: [-1, 5], L: [1, 1], M: [5, 3] } }, [
  { t: 'szak', a: 'K', b: 'L', szin: 'szurke' }, { t: 'szak', a: 'L', b: 'M', szin: 'szurke' }, { t: 'szak', a: 'K', b: 'M', szin: 'szurke' },
  { t: 'vektor', k: 'v', r: true, a: 'L', b: 'K' }, { t: 'vektor', k: 'v', r: true, a: 'L', b: 'M', szin: 'red' }, { t: 'derek', k: 'd', r: true, c: 'L', a: 'K', b: 'M', m: 32 },
  { t: 'pont', p: 'K', nev: 'K', d: 'f' }, { t: 'pont', p: 'L', nev: 'L', d: 'lj' }, { t: 'pont', p: 'M', nev: 'M', d: 'f' }]);
// 7. feladat: a(4; 2), b(t; 6)
const F7 = G.koord({ x: [-4, 13], y: [-1, 7], W: 640, lepes: 1, szam: 2, kihagyX: [2, 4] }, [
  { t: 'szak', a: [-4, 6], b: [13, 6], szin: 'red', szagg: '10 9', w: 4 },
  { t: 'vektor', k: 'p', r: true, a: [0, 0], b: [12, 6], szin: 'green', w: 5 }, { t: 'tx', k: 'p', r: true, p: [12, 6], s: 't = 12', szin: 'green', d: [-26, -26], m: 34 },
  { t: 'vektor', k: 'm', r: true, a: [0, 0], b: [-3, 6], szin: 'purple' }, { t: 'derek', k: 'm', r: true, c: [0, 0], a: [4, 2], b: [-3, 6] }, { t: 'tx', k: 'm', r: true, p: [-3, 6], s: 't = −3', szin: 'purple', d: [0, -26], m: 34 },
  { t: 'szog', k: 'c', r: 62, c: [0, 0], a: [4, 2], b: [2, 6] }, { t: 'vektor', k: 'c', r: true, a: [0, 0], b: [2, 6], szin: 'red' }, { t: 'tx', k: 'c', r: true, p: [2, 6], s: 't = 2', szin: 'red', d: [14, -26], m: 34 },
  { t: 'vektor', a: [0, 0], b: [4, 2], nev: 'a', masik: true }]);
// 8. feladat: A(−2; −1), B(4; 1), C(1; 5)
const F8 = G.koord({ x: [-3, 6], y: [-2, 6], W: 500, kihagyX: [-1, -2], P: { A: [-2, -1], B: [4, 1], C: [1, 5] } }, [
  { t: 'szog', k: 'al', r: 52, c: 'A', a: 'B', b: 'C', nev: 'α' }, { t: 'szog', k: 'be', r: 46, c: 'B', a: 'A', b: 'C', nev: 'β' }, { t: 'szog', k: 'ga', r: 46, c: 'C', a: 'A', b: 'B', nev: 'γ' },
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.2, szin: 'szurke' },
  { t: 'vektor', k: 'v1', r: true, a: 'A', b: 'B' }, { t: 'vektor', k: 'v1', r: true, a: 'A', b: 'C', szin: 'red' },
  { t: 'vektor', k: 'v2', r: true, a: 'B', b: 'A' }, { t: 'vektor', k: 'v2', r: true, a: 'B', b: 'C', szin: 'red' },
  { t: 'pont', p: 'A', nev: 'A', d: 'lj' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' }, { t: 'pont', p: 'C', nev: 'C', d: 'f' }]);

module.exports = {
  id: 'erettsegi_13_1_vektorok_feladatmegoldas',
  course: 'Érettségi · 13. Vektorok és koordinátageometria',
  lesson: 'Vektorok, skaláris szorzat – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most a vektorokat gyakoroljuk: hat igazi érettségi feladat jön, összesen 18 pontért, és két gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Három barát egy karikát húz három kötéllel, mindhárman pontosan ugyanakkora erővel. A karika meg sem mozdul. Mekkora szöget zárnak be a kötelek?',
      show: [{ t: 'emojik', e: ['🧍', '🪢', '⭕'], at: 0.1 }, { t: 'iras', text: '3 egyforma erő, szög = ?', at: 0.6 }] },
    { say: 'A választ a harmadik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz vektor két pontból, vektorok a kockában és a hatszögben, derékszög igazolása és szögszámítás.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Vektor két pontból', szo: 'pontból' }, { html: 'Kocka, hatszög', szo: 'kockában' },
        { html: 'Derékszög igazolása', szo: 'derékszög' }, { html: 'Szögszámítás', szo: 'szögszámítás' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 13. Vektorok és koordinátageometria · 13.1', title: 'Vektorok, skaláris szorzat – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Két pontot összekötő vektor', steps: [
      KARTYA('Az első feladat 2023 májusából való, 2 pontért. Adott az A 2; 4 és a B 3; mínusz 1 pont. Írd fel az AB vektort a koordinátáival!',
        1, 1, '2023. május · I. rész, 6. feladat', 2, `Adott az ${pt('A', 2, 4)} és a ${pt('B', 3, -1)} pont a koordináta-rendszerben. Írja fel az ${AV('AB')} vektort a koordinátáival!`),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: végpont mínusz kezdőpont', steps: [
      { say: 'Az AB vektor az A-ból indul, és a B-be mutat. A végpont a B, a kezdőpont az A.',
        show: [GR('f', F1, 'az A(2; 4) és a B(3; −1) pont', 520), OTLET('végpont: B,   kezdőpont: A')] },
      { say: 'Végpont mínusz kezdőpont: 3 mínusz 2 az 1, és mínusz 1 mínusz 4 az mínusz 5.',
        show: [cs('f', { mutat: ['v'] }), sor('purple', '1', `${AV('AB')} = ${kk('3 − 2', '−1 − 4')}`)] },
      { say: 'Az AB vektor tehát 1; mínusz 5.', show: valasz(`${AV('AB')} = <b>${kk(1, -5)}</b>`) },
      { say: 'Ellenőrzés az ábrán: A-ból egyet lépsz jobbra, ötöt lefelé, és pont a B-be érsz.', show: [cs('f', { mutat: ['bf'] }), ELL(`${kk('2 + 1', '4 − 5')} = ${kk(3, -1)}`)] },
      { say: 'A tipikus hiba a mínusz 1; 5. Az a BA vektor, fordított sorrendben vontak ki.', show: telj(jegyzet(`${kk(-1, 5)} a ${AV('BA')} vektor: rossz a kivonás sorrendje!`)) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Vektorok a kockában', steps: [
      KARTYA('A második 2022 májusából, szintén 2 pont. Az ábrán látható kocka A csúcsából kiinduló élvektorok p, q és r. Fejezd ki a segítségükkel a BH vektort!',
        2, 1, '2022. május · I. rész, 9. feladat', 2, `Az ábrán látható kocka A csúcsából kiinduló élvektorai ${V('p')}, ${V('q')} és ${V('r')}. Fejezze ki ${V('p')}, ${V('q')} és ${V('r')} segítségével a ${AV('BH')} vektort!`,
        GR('k', F2, 'az ABCDEFGH kocka, p = AB, q = AD, r = AE', 540)),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: sétálj az élek mentén!', steps: [
      { say: 'A B-ből kell eljutnod a H-ba. Az ötlet: csak az éleken menj, mert azokat ismered!', show: [GR('k', F2, 'az ABCDEFGH kocka, p = AB, q = AD, r = AE', 540), cs('k', { mutat: ['cel'] }), OTLET('út B-ből H-ba, csak éleken')] },
      { say: 'Az első lépés B-ből A-ba. Ez a p vektor visszafelé, tehát mínusz p.', show: [cs('k', { mutat: ['u1'] }), sor('blue', '1', `${AV('BA')} = −${V('p')}`)] },
      { say: 'A-ból D-be, ez a q.', show: [cs('k', { mutat: ['u2'] }), sor('red', '2', `${AV('AD')} = ${V('q')}`)] },
      { say: 'D-ből H-ba fölfelé. Ez az él párhuzamos az AE éllel, ugyanolyan hosszú, és ugyanarra mutat, tehát r.', show: [cs('k', { mutat: ['u3'] }), sor('green', '3', `${AV('DH')} = ${AV('AE')} = ${V('r')}`)] },
      { say: 'Összeadva: BH egyenlő mínusz p plusz q plusz r.', show: valasz(`${AV('BH')} = <b>−p + q + r</b>`) },
      { say: 'Bármelyik úton mehetsz, mindig ugyanez jön ki. Az útmutató például F-en és G-n át megy. A tipikus hiba: a p elől lemarad a mínusz.',
        show: telj(jegyzet(`Más úton is ugyanaz:   ${AV('BF')} + ${AV('FG')} + ${AV('GH')} = ${V('r')} + ${V('q')} − ${V('p')}`)) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Vektorok a szabályos hatszögben', steps: [
      KARTYA('A harmadik 2025 májusából, 3 pontért. Az ABCDEF szabályos hatszögben a egyenlő BA, c egyenlő BC. Fejezd ki az a és a c segítségével a CA és a BE vektort!',
        3, 2, '2025. május · I. rész, 9. feladat', 3, `Az ábrán látható ABCDEF szabályos hatszögben ${V('a')} = ${AV('BA')} és ${V('c')} = ${AV('BC')}. Fejezze ki ${V('a')} és ${V('c')} vektorok segítségével a ${AV('CA')} és ${AV('BE')} vektorokat!`,
        GR('h', F3, 'szabályos hatszög, a = BA, c = BC', 540)),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: a középpont segít', steps: [
      { say: 'A CA vektorhoz menj C-ből B-be, aztán A-ba. C-ből B-be a c visszafelé, mínusz c, aztán plusz a.',
        show: [GR('h', F3, 'szabályos hatszög, a = BA, c = BC', 540), cs('h', { mutat: ['ca'] }), sor('purple', '1', `${AV('CA')} = ${AV('CB')} + ${AV('BA')} = −${V('c')} + ${V('a')}`)] },
      { say: 'A BE-hez a középpont a kulcs. A szabályos hatszög hat egyforma szabályos háromszögből áll, ezért a BCOA négyszög rombusz.',
        show: [cs('h', { rejt: ['ca'], mutat: ['par'] }), OTLET('BCOA rombusz: minden oldala egyenlő')] },
      { say: 'A rombuszban a közös pontból induló átló az összeg: BO egyenlő a plusz c.', show: sor('blue', '2', `${AV('BO')} = ${V('a')} + ${V('c')}`) },
      { say: 'A BE ennek a kétszerese, mert az O a BE felezőpontja.', show: [cs('h', { mutat: ['be'] }), sor('green', '3', `${AV('BE')} = 2 · ${AV('BO')} = 2(${V('a')} + ${V('c')})`)] },
      { say: 'A válasz: CA egyenlő a mínusz c, BE egyenlő kétszer a plusz c. Az első 1 pont, a második 2 pont.',
        show: [telj(valasz(`${AV('CA')} = <b>a − c</b>,      ${AV('BE')} = <b>2(a + c)</b>`)), telj(pontok(`${AV('CA')}: 1 + ${AV('BE')}: 2`))] },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: három egyforma erő', steps: [
      { say: 'És itt a videó eleji kérdés! Az erő is vektor. Ha a karika nem mozdul, a három erő összege nullvektor.',
        show: [GR('e', FF, 'három egyforma hosszú vektor közös kezdőpontból', 500), sor('blue', '1', `${V('a')} + ${V('b')} + ${V('c')} = ${V('0')}`)] },
      { say: 'Ezért az a plusz b a c ellentettje: ugyanolyan hosszú, mint a c, csak ellenkező irányba mutat.',
        show: [cs('e', { mutat: ['par', 'ossz'] }), sor('purple', '2', `${V('a')} + ${V('b')} = −${V('c')},   ugyanolyan hosszú`)] },
      { say: 'Ez éppen az előző feladat rombusza! Az oldala és az átlója egyforma, tehát két szabályos háromszögből áll. Az a és a b szöge kétszer 60, azaz 120 fok.',
        show: sor('green', '3', '2 szabályos háromszög: 2 · 60° = 120°') },
      { say: 'Ugyanez igaz bármelyik kettőre: a kötelek páronként 120 fokos szöget zárnak be.', show: [cs('e', { mutat: ['sz'] }), valasz('páronként <b>120°</b>')] },
      { say: 'Ellenőrzés: háromszor 120 fok az 360 fok, a teljes kör.', show: ELL('3 · 120° = 360°') },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Paralelogramma, de más vektorokkal', steps: [
      KARTYA('A negyedik 2020 októberéből, 3 pontért. Az ABCD paralelogramma átlóinak metszéspontja E. Fejezd ki az AB vektort a DA és a DE vektor segítségével!',
        4, 2, '2020. október · II. rész, 17. c)', 3, `Az A, B, C, D pontok egy paralelogrammát alkotnak, az E pont az átlók metszéspontja.\nc) Fejezze ki az ${AV('AB')} vektort a ${AV('DA')} és ${AV('DE')} vektorok segítségével!`),
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: út a D ponton át', steps: [
      { say: 'Az OH-lapon nincs ábra, ezért az első lépés mindig a vázlat. Rajzold be a két ismert vektort: DA kék, DE piros.',
        show: [GR('p', F4, 'az ABCD paralelogramma, E az átlók metszéspontja, a DA és a DE vektor', 620), OTLET(`ismert: ${AV('DA')} és ${AV('DE')}`)] },
      { say: 'Az A-ból a B-be menj a D-n keresztül! Az AD a DA ellentettje.', show: [cs('p', { mutat: ['ab'] }), sor('blue', '1', `${AV('AB')} = ${AV('AD')} + ${AV('DB')},   ${AV('AD')} = −${AV('DA')}`)] },
      { say: 'Az átlók felezik egymást, ezért a DB a DE kétszerese.', show: [cs('p', { mutat: ['db'] }), sor('red', '2', `${AV('DB')} = 2 · ${AV('DE')}`)] },
      { say: 'Az AB vektor tehát mínusz DA plusz kétszer DE.', show: valasz(`${AV('AB')} = <b>−${AV('DA')} + 2 · ${AV('DE')}</b>`) },
      { say: 'A pontozás: a két részlet 1-1 pont, az összerakás 1 pont. A tipikus hiba: az AD-re is DA-t írnak, mínusz nélkül. A nyíl irányára figyelj!',
        show: [telj(pontok(`${AV('AD')} = −${AV('DA')}: 1 + ${AV('DB')} = 2 · ${AV('DE')}: 1 + eredmény: 1`)), telj(jegyzet(`${AV('AD')} ≠ ${AV('DA')}: a sorrend az irány!`))] },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Derékszög igazolása', steps: [
      KARTYA('Az ötödik 2020 májusából, 4 pontért. Egy háromszög csúcsai: A mínusz 8; mínusz 12, B 8; 0 és C mínusz 1; 12. Igazold, hogy a háromszög B csúcsánál derékszög van!',
        5, 2, '2020. május · II. rész, 16. c)', 4, `Egy háromszög csúcsai a koordináta-rendszerben ${pt('A', -8, -12)}, ${pt('B', 8, 0)} és ${pt('C', -1, 12)}.\nc) Igazolja, hogy az ABC háromszög B csúcsánál derékszög van!`),
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: skaláris szorzat', steps: [
      { say: 'Derékszögnél a skaláris szorzat nulla. A B csúcsnál vagyunk, ezért mindkét vektor a B-ből induljon!',
        show: [GR('d', F5, 'az A(−8; −12), B(8; 0), C(−1; 12) háromszög', 440), cs('d', { mutat: ['v'] }), OTLET(`B-ből induló vektorok:   ${AV('BA')} és ${AV('BC')}`)] },
      { say: 'BA: mínusz 8 mínusz 8 az mínusz 16, mínusz 12 mínusz 0 az mínusz 12.', show: sor('blue', '1', `${AV('BA')} = ${kk('−8 − 8', '−12 − 0')} = ${kk(-16, -12)}`) },
      { say: 'BC: mínusz 1 mínusz 8 az mínusz 9, 12 mínusz 0 az 12.', show: sor('red', '2', `${AV('BC')} = ${kk('−1 − 8', '12 − 0')} = ${kk(-9, 12)}`) },
      { say: 'A skaláris szorzat: mínusz 16-szor mínusz 9 az 144, mínusz 12-ször 12 az mínusz 144. Az összeg nulla.',
        show: sor('purple', '3', `${AV('BA')} · ${AV('BC')} = (−16) · (−9) + (−12) · 12\n= 144 − 144 = 0`) },
      { say: 'A skaláris szorzat nulla, tehát a B csúcsnál valóban derékszög van. Ezt a mondatot is írd le!', show: [cs('d', { mutat: ['d'] }), valasz(`${AV('BA')} · ${AV('BC')} = 0   ⟶   <b>derékszög</b>`)] },
      { say: 'A két vektor 2 pont, a skaláris szorzat és a következtetés 2 pont. Pitagorasz-tétellel is megy: 15 a négyzeten plusz 20 a négyzeten az 25 a négyzeten. Ott három hosszt kell kiszámolni.',
        show: telj(pontok('a két vektor: 2 + skaláris szorzat 0, derékszög: 2      (vagy: 15² + 20² = 25²)')) },
    ] },
    // 13
    { kicker: '6. feladat', title: 'Derékszög más módszerrel', steps: [
      KARTYA('A hatodik 2021 májusából, szintén 4 pont. Egy háromszög csúcsai: K mínusz 1; 5, L 1; 1, M 5; 3. Igazold, hogy a háromszög L-nél lévő szöge derékszög!',
        6, 2, '2021. május · II. rész, 18. c)', 4, `Egy háromszög csúcsai: ${pt('K', -1, 5)}, ${pt('L', 1, 1)}, ${pt('M', 5, 3)}.\nc) Igazolja, hogy a háromszög L-nél lévő szöge derékszög!`),
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: csere és előjelváltás', steps: [
      { say: 'Most is az L-ből induló két vektor kell. LK egyenlő mínusz 2; 4, LM egyenlő 4; 2.',
        show: [GR('g', F6, 'a K(−1; 5), L(1; 1), M(5; 3) háromszög', 560), cs('g', { mutat: ['v'] }), sor('blue', '1', `${AV('LK')} = ${kk('−1 − 1', '5 − 1')} = ${kk(-2, 4)}\n${AV('LM')} = ${kk('5 − 1', '3 − 1')} = ${kk(4, 2)}`)] },
      { say: 'Nézd meg a két vektort! Ugyanazok a számok, felcserélve, és az egyik előjel más. Ha a 4; 2 vektort plusz 90 fokkal elforgatod, éppen a mínusz 2; 4-et kapod.',
        show: OTLET(`${kk(4, 2)}  +90°-kal elforgatva: ${kk(-2, 4)}`) },
      { say: 'Az LK tehát az LM 90 fokos elforgatottja, így az L-nél derékszög van.', show: [cs('g', { mutat: ['d'] }), valasz(`${AV('LK')} ⊥ ${AV('LM')},   <b>derékszög</b>`)] },
      { say: 'Ellenőrzés skaláris szorzattal: mínusz 2-ször 4 plusz 4-szer 2 az nulla. Ez önmagában is teljes értékű megoldás.', show: ELL('−2 · 4 + 4 · 2 = 0') },
      { say: 'Ráadás: a két befogó egyenlő is, mert a forgatás nem változtat a hosszon. A pontozás: a két vektor 1-1 pont, az indoklás 1, a következtetés 1 pont.',
        show: telj(pontok(`${AV('LK')}: 1 + ${AV('LM')}: 1 + skaláris szorzat (vagy forgatás): 1 + derékszög: 1`)) },
    ] },
    // 15
    { kicker: '7. feladat', title: 'Egy ismeretlen koordináta', steps: [
      KARTYA('A hetedik gyakorló feladat. Adott az a 4; 2 és a b t; 6 vektor. a) Milyen t-re párhuzamosak? b) Milyen t-re merőlegesek? c) Mekkora a szögük, ha t egyenlő 2?',
        7, 2, GY, undefined, `Adott az ${V('a')}${kk(4, 2)} és a ${V('b')}${kk('t', 6)} vektor, ahol t valós szám.\na) Milyen t esetén párhuzamos a két vektor?\nb) Milyen t esetén merőlegesek egymásra?\nc) Mekkora szöget zárnak be, ha t = 2?`),
    ] },
    // 16
    { kicker: '7. feladat', title: '7. megoldás: párhuzamos és merőleges', steps: [
      { say: 'A b vektor végpontja mindig a 6 magasságú vízszintes vonalon van. A t mondja meg, hogy hol.',
        show: [GR('t', F7, 'az a(4; 2) vektor, a b végpontja az y = 6 egyenesen', 640), OTLET('b végpontja a piros vonalon mozog')] },
      { say: 'a) Párhuzamosak, ha a b az a számszorosa. Legyen k-szoros! A második koordinátákból 2k egyenlő 6. Osztok 2-vel: k egyenlő 3.',
        show: [lev('2k', '6', ': 2'), lev('k', '3')] },
      { say: 'Az első koordináta is háromszorozódik: t egyenlő 4-szer 3, az 12.',
        show: [cs('t', { mutat: ['p'] }), lev('t', '4 · 3 = 12')] },
      { say: 'b) Merőlegesek, ha a skaláris szorzat nulla: 4-szer t plusz 2-ször 6 egyenlő nulla.',
        show: lev('4t + 2 · 6', '0', '− 12', { uj: true, tone: 'purple' }) },
      { say: 'Kivonok 12-t: 4t egyenlő mínusz 12. Osztok 4-gyel: t egyenlő mínusz 3.',
        show: [cs('t', { mutat: ['m'] }), lev('4t', '−12', ': 4', { tone: 'purple' }), lev('t', '−3', null, { tone: 'purple' })] },
      { say: 'Ellenőrzés az ábrán: 12-nél egy egyenesbe esnek, mínusz 3-nál derékszög látszik.', show: telj(ELL(`${kk(12, 6)} = 3 · ${kk(4, 2)},      ${kk(4, 2)} · ${kk(-3, 6)} = −12 + 12 = 0`)) },
      { say: 'A tipikus hiba a két feltétel felcserélése. Merőleges: a skaláris szorzat nulla. Párhuzamos: az egyik a másik számszorosa.', show: telj(jegyzet('merőleges: skaláris szorzat 0      párhuzamos: számszoros')) },
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: c) rész, a szög', steps: [
      { say: 'c) Ha t egyenlő 2, a b vektor 2; 6. A skaláris szorzat 4-szer 2 plusz 2-szer 6, az 20.',
        show: [GR('t', F7, 'az a(4; 2) és a b(2; 6) vektor', 640), cs('t', { mutat: ['c'] }), sor('blue', '1', `${V('a')} · ${V('b')} = 4 · 2 + 2 · 6 = 20`)] },
      { say: 'A hosszak: gyök 16 plusz 4, azaz gyök 20, és gyök 4 plusz 36, azaz gyök 40.', show: sor('blue', '2', `|${V('a')}| = √20,   |${V('b')}| = √40`) },
      { say: 'A koszinusz 20 per gyök 20-szor gyök 40, ez körülbelül 0,7071.',
        show: [lev('cos γ', tort(20, '√20 · √40')), lev('cos γ', '0,7071', 'cos⁻¹', { jel: '≈' })] },
      { say: 'A szög 45 fok, méghozzá pontosan, mert a gyök 20 per gyök 40 éppen 1 per gyök 2.', show: valasz('γ = <b>45°</b>') },
      { say: 'A válaszok együtt: 12, mínusz 3 és 45 fok.', show: telj(valasz('a) t = <b>12</b>      b) t = <b>−3</b>      c) <b>45°</b>')) },
    ] },
    // 18
    { kicker: '8. feladat', title: 'Egy háromszög mindhárom szöge', steps: [
      KARTYA('A nyolcadik is gyakorló feladat. Egy háromszög csúcsai: A mínusz 2; mínusz 1, B 4; 1 és C 1; 5. Számítsd ki a háromszög szögeit tizedfokra kerekítve!',
        8, 3, GY, undefined, `Egy háromszög csúcsai: ${pt('A', -2, -1)}, ${pt('B', 4, 1)} és ${pt('C', 1, 5)}.\nSzámítsd ki a háromszög szögeit tizedfokra kerekítve!`),
    ] },
    // 19
    { kicker: '8. feladat', title: '8. megoldás: a szög az A csúcsnál', steps: [
      { say: 'A terv: két szöget skaláris szorzattal, a harmadikat a 180 fokos szögösszegből. Az A csúcsból induló vektorok: AB 6; 2 és AC 3; 6.',
        show: [GR('n', F8, 'az A(−2; −1), B(4; 1), C(1; 5) háromszög', 500), cs('n', { mutat: ['v1', 'al'] }), sor('blue', '1', `${AV('AB')} = ${kk(6, 2)},   ${AV('AC')} = ${kk(3, 6)}`)] },
      { say: 'A skaláris szorzat 18 plusz 12, az 30. A hosszak gyök 40 és gyök 45.', show: sor('blue', '2', '6 · 3 + 2 · 6 = 30;   √40 és √45') },
      { say: 'A koszinusz 30 per gyök 40-szer gyök 45, körülbelül 0,7071.',
        show: [lev('cos α', tort(30, '√40 · √45')), lev('cos α', '0,7071', 'cos⁻¹', { jel: '≈' })] },
      { say: 'Az alfa tehát 45 fok.', show: valasz('α = <b>45°</b>') },
      { say: 'A gyököket ne kerekítsd menet közben, írd be a számológépbe egyben az egészet!', show: telj(jegyzet('Csak a legvégén kerekíts!   30 : (√40 · √45), majd cos⁻¹')) },
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: a másik két szög', steps: [
      { say: 'A B csúcsnál a vektorok a B-ből indulnak. BA mínusz 6; mínusz 2, BC mínusz 3; 4.',
        show: [GR('n', F8, 'az A(−2; −1), B(4; 1), C(1; 5) háromszög', 500), cs('n', { mutat: ['v2', 'be'] }), sor('blue', '1', `${AV('BA')} = ${kk(-6, -2)},   ${AV('BC')} = ${kk(-3, 4)}`)] },
      { say: 'A skaláris szorzat 18 mínusz 8, az 10. A hosszak gyök 40 és 5. A koszinusz 10 per gyök 40-szer 5, körülbelül 0,3162.',
        show: [lev('cos β', tort(10, '√40 · 5')), lev('cos β', '0,3162', 'cos⁻¹', { jel: '≈' })] },
      { say: 'A béta tehát körülbelül 71,6 fok.',
        show: lev('β', '71,6°', null, { jel: '≈' }) },
      { say: 'A gamma a maradék: 180 mínusz 45 mínusz 71,6, az 63,4 fok.',
        show: [cs('n', { mutat: ['al', 'ga'] }), lev('γ', '180° − 45° − 71,6°', null, { jel: '≈', uj: true, tone: 'green' }), lev('γ', '63,4°', null, { jel: '≈', tone: 'green' })] },
      { say: 'Ellenőrzés a C csúcsnál: a mínusz 3; mínusz 6 és a 3; mínusz 4 skaláris szorzata 15, a koszinusz 15 per gyök 45-ször 5, ebből is 63,4 fok jön ki.',
        show: ELL(`cos γ = ${tort(15, '√45 · 5')} ≈ 0,4472`) },
      { say: 'A szögek: 45, 71,6 és 63,4 fok. A tipikus hiba: AB-vel számolnak BA helyett. Akkor a B-nél 108,4 fok, a külső szög jön ki!',
        show: [telj(valasz('α = <b>45°</b>,   β ≈ <b>71,6°</b>,   γ ≈ <b>63,4°</b>')), telj(jegyzet(`${AV('AB')} és ${AV('BC')} szöge 108,4°: ez a külső szög!`))] },
    ] },
    // 21
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Vektor két pontból: végpont mínusz kezdőpont, és ellenőrizd visszaadással.', show: sor('blue', '1', `${AV('AB')}: végpont − kezdőpont;   próba: A-hoz hozzáadva B-t ad`) },
      { say: 'Vektor kifejezésénél keress utat az ismert vektorok mentén. A nyíllal szemben mínusz.', show: sor('purple', '2', 'kifejezés: út az ismert vektorokon;   nyíllal szemben: −') },
      { say: 'Derékszög igazolása: a csúcsból induló két vektor skaláris szorzata nulla. A végén írd oda a következtetést is!', show: sor('green', '3', 'derékszög: a csúcsból induló két vektor skaláris szorzata 0') },
      { say: 'Szögszámításnál mindkét vektor ugyanabból a csúcsból induljon.', show: sor('red', '4', 'szög: közös csúcsból induló vektorok, fok módban') },
      { say: 'Van még egy hivatalos vektoros háromszögfeladat, 2021 októberéből. A szögét a 12.1-es, a nagyítását a 11.6-os feladatvideóban már megoldottuk. Oldd meg most vektorokkal is! A 6. feladat háromszögének köré írt köre pedig a 11.4-es videóban van.',
        show: sor('indigo', '↺', 'Gyakorlásra: 2021. október, 16. a) (12.1-es) és c) (11.6-os feladatvideó);\na 6. feladat köré írt köre: a 11.4-es feladatvideóban') },
    ] },
    // 22
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hat érettségi feladat, 18 pont! Jöjjön a házi kihívás. Egy négyszög csúcsai: A mínusz 1; mínusz 2, B 5; 1, C 3; 5 és D mínusz 3; 2. Igazold vektorokkal, hogy az ABCD négyszög téglalap!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: `Egy négyszög csúcsai: ${pt('A', -1, -2)}, ${pt('B', 5, 1)}, ${pt('C', 3, 5)} és ${pt('D', -3, 2)}.\nIgazold vektorokkal, hogy az ABCD négyszög téglalap!` } },
      { say: 'Segítség: két lépés kell. Előbb mutasd meg, hogy paralelogramma, vagyis az AB és a DC vektor egyenlő. Utána elég egyetlen derékszög.', show: jegyzet(`Tipp:  1. ${AV('AB')} = ${AV('DC')}      2. ${AV('AB')} · ${AV('BC')} = 0`) },
      { say: 'A következő altémában a pontok távolsága és a felezőpont jön. Ügyes voltál, szia!', show: eredmeny('Megvannak a vektorok! 💪') },
    ] },
  ],
};
