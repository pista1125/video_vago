// Érettségi · 13. Vektorok és koordinátageometria · 13.1 Vektorok, műveletek, skaláris szorzat · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/13-koordinatageometria-vektorok/01-vektorok (theory.tsx, examples.tsx); weboldal-kulcs: e-vektorok.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17. Ábrák: ../abrak131.js és a közös ../../koordgeo.js.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET } = require('../../../../engine/elemek');
const G = require('../../koordgeo');
const { sik, AV, V, kk, pt } = require('../abrak131');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w = 600) => G.GR(id, svg, leiras, w);

// 3. a vektor: ugyanaz a nyíl három helyen, és az ellentettje
const F3 = sik({ x: [0, 9], y: [0, 6], W: 620, racs: true }, [
  { t: 'vektor', a: [1, 1], v: [3, 2], nev: 'a' },
  { t: 'vektor', k: 'm1', r: true, a: [5, 1], v: [3, 2], nev: 'a' }, { t: 'vektor', k: 'm2', r: true, a: [1, 3], v: [3, 2], nev: 'a' },
  { t: 'vektor', k: 'e', r: true, a: [8, 5], v: [-3, -2], nev: '−a', szin: 'red', masik: true }]);
// 4. összeadás
const P4 = { A: [0, 0], B: [4, 1], C: [6, 4], D: [2, 3] };
const F4 = sik({ x: [-0.8, 7], y: [-0.8, 4.8], W: 620, P: P4 }, [
  { t: 'vektor', k: 'd', r: true, a: 'A', b: 'D', nev: 'b', szin: 'red' }, { t: 'vektor', k: 'd', r: true, a: 'D', b: 'C', nev: 'a' },
  { t: 'vektor', a: 'A', b: 'B', nev: 'a', masik: true }, { t: 'vektor', k: 'b', r: true, a: 'B', b: 'C', nev: 'b', szin: 'red', masik: true },
  { t: 'vektor', k: 's', r: true, a: 'A', b: 'C', nev: 'a + b', szin: 'purple', w: 9 }]);
// 5. kivonás
const F5 = sik({ x: [-0.8, 6.2], y: [-0.8, 4.8], W: 600 }, [
  { t: 'vektor', a: [0, 0], b: [5, 1], nev: 'a', masik: true }, { t: 'vektor', a: [0, 0], b: [2, 4], nev: 'b', szin: 'red' },
  { t: 'vektor', k: 'k', r: true, a: [2, 4], b: [5, 1], nev: 'a − b', szin: 'purple', w: 9 }]);
// 6. számmal szorzás
const F6 = sik({ x: [0, 10], y: [0, 6], W: 620, racs: true }, [
  { t: 'vektor', a: [1, 1], v: [2, 1], nev: 'a' }, { t: 'vektor', k: 'k', r: true, a: [1, 3], v: [4, 2], nev: '2a', szin: 'purple' },
  { t: 'vektor', k: 'm', r: true, a: [9, 4], v: [-3, -1.5], nev: '−1,5a', szin: 'red' }]);
// 7. paralelogramma
const P7 = { A: [0, 0], B: [5, 0], C: [6.8, 3.4], D: [1.8, 3.4], M: [3.4, 1.7] };
const F7 = sik({ x: [-0.8, 7.6], y: [-0.9, 4.2], W: 640, P: P7 }, [
  { t: 'szak', a: 'B', b: 'C', szin: 'szurke' }, { t: 'szak', a: 'D', b: 'C', szin: 'szurke' },
  { t: 'vektor', k: 'ac', r: true, a: 'A', b: 'C', szin: 'purple' }, { t: 'vektor', k: 'db', r: true, a: 'D', b: 'B', szin: 'green' },
  { t: 'vektor', a: 'A', b: 'B', nev: 'a', masik: true }, { t: 'vektor', a: 'A', b: 'D', nev: 'b', szin: 'red' },
  { t: 'pont', k: 'm', r: true, p: 'M', nev: 'M', d: 'j', dd: 40 },
  { t: 'pont', p: 'A', nev: 'A', d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'C', nev: 'C', d: 'fj' }, { t: 'pont', p: 'D', nev: 'D', d: 'f' }]);
// 8. két pont közti vektor
const F8 = G.koord({ x: [-2, 5], y: [-1, 5], W: 620, P: { A: [-1, 1], B: [3, 4] } }, [
  { t: 'befogok', k: 'bf', r: true, a: 'A', b: 'B', nx: '4', ny: '3' }, { t: 'vektor', k: 'v', r: true, a: 'A', b: 'B', szin: 'purple' },
  { t: 'pont', p: 'A', nev: 'A', koord: true, d: 'l' }, { t: 'pont', p: 'B', nev: 'B', koord: true, d: 'f' }]);
// 9. műveletek koordinátákkal
const F9 = G.koord({ x: [-1, 7], y: [-4, 5], W: 540, kihagyX: [4, 6] }, [
  { t: 'vektor', a: [0, 0], b: [4, 1], nev: 'a' }, { t: 'vektor', a: [0, 0], b: [2, -3], nev: 'b', szin: 'red', masik: true },
  { t: 'szak', k: 'o', r: true, a: [4, 1], b: [6, -2], szin: 'red', szagg: '10 9', w: 4 }, { t: 'szak', k: 'o', r: true, a: [2, -3], b: [6, -2], szin: 'blue', szagg: '10 9', w: 4 },
  { t: 'vektor', k: 'o', r: true, a: [0, 0], b: [6, -2], nev: 'a + b', szin: 'purple', nd: [40, 4] },
  { t: 'vektor', k: 'k', r: true, a: [0, 0], b: [2, 4], nev: 'a − b', szin: 'green' }]);
// 10. a csónak (1 egység = 10 m; a sebességnyilak: 1 m/s = 0,7 egység)
const F10 = sik({ x: [-1.9, 8.1], y: [-1.5, 9.4], W: 540 }, [
  { t: 'sokszog', p: [[-1.9, 0], [8.1, 0], [8.1, 8], [-1.9, 8]], fill: 'kek', szin: false, op: 0.35 },
  { t: 'szak', a: [-1.9, 0], b: [8.1, 0], szin: '#8a6a3a', w: 6 }, { t: 'szak', a: [-1.9, 8], b: [8.1, 8], szin: '#8a6a3a', w: 6 },
  { t: 'szak', a: [0, 0], b: [0, 8], szin: 'szurke', szagg: '12 10', w: 4 }, { t: 'tx', p: [0, 5.2], s: '80 m', d: [-54, 0], m: 38 },
  { t: 'szak', k: 'ut', r: true, a: [0, 0], b: [6, 8], szin: 'green', w: 5, szagg: '14 10' },
  { t: 'vektor', a: [0, 0], v: [0, 2.8], nev: '4', w: 8 }, { t: 'vektor', k: 's', r: true, a: [0, 0], v: [2.1, 0], nev: '3', szin: 'red', w: 8, masik: true },
  { t: 'vektor', k: 'e', r: true, a: [0, 0], v: [2.1, 2.8], nev: '5', szin: 'purple', w: 9, masik: true },
  { t: 'szak', k: 'le', r: true, a: [0, 8], b: [6, 8], szin: 'red', w: 9 }, { t: 'tx', k: 'le', r: true, p: [3, 8], s: '60 m', szin: 'red', d: [0, -30], m: 40 },
  { t: 'tx', p: [5.9, 1], s: 'sodrás ⟶', szin: '#3a5a9a', m: 34 }]);
// 11. skaláris szorzat három szögnél
const b3 = (f) => G.polar([0, 0], 3, f);
const szogek = [['h', 60, '60°'], ['d', 90, '90°'], ['t', 120, '120°']].flatMap(([k, f, nev]) => {
  const c = [0, 0], p = b3(f), l = G.polar(c, 1.25, f / 2);
  return [{ t: 'cikk', k, r: true, c, r1: 1, t1: 0, t2: f }, { t: 'vektor', k, r: true, a: c, b: p, nev: 'b', szin: 'red' }, { t: 'tx', k, r: true, p: l, s: nev, szin: 'amber', m: 38 }];
});
const F11 = sik({ x: [-2.3, 4.8], y: [-0.8, 3.6], W: 620 }, [
  ...szogek.map((e) => (e.t === 'cikk' ? { t: 'html', k: e.k, r: true, s: cikkSvg(e.t2) } : e)), { t: 'vektor', a: [0, 0], b: [4, 0], nev: 'a', masik: true }]);
// a cikk (szögív) a sik ábra px-koordinátáiban: a rajz() „r” mezője a rejtettség jele és a sugár is, ezért itt kézzel rajzoljuk
function cikkSvg(f) { const s = 620 / 7.1, X = (x) => ((x + 2.3) * s).toFixed(1), Y = (y) => ((3.6 - y) * s).toFixed(1), q = G.polar([0, 0], 0.75, f), R = (0.75 * s).toFixed(1);
  return `<path d="M${X(0)} ${Y(0)}L${X(0.75)} ${Y(0)}A${R} ${R} 0 0 0 ${X(q[0])} ${Y(q[1])}Z" fill="#ffdf80" fill-opacity="0.7" stroke="#c77700" stroke-width="4"/>`; }
// 13. forgatás 90°-kal
const F13 = G.koord({ x: [-3, 5], y: [-5, 5], W: 520 }, [
  { t: 'vektor', k: 'n1', r: true, a: [0, 0], b: [-2, 4], szin: 'green' }, { t: 'derek', k: 'n1', r: true, c: [0, 0], a: [4, 2], b: [-2, 4] }, { t: 'tx', k: 'n1', r: true, p: [-2, 4], s: '(−2; 4)', szin: 'green', d: [4, -26] },
  { t: 'vektor', k: 'n2', r: true, a: [0, 0], b: [2, -4], szin: 'red' }, { t: 'derek', k: 'n2', r: true, c: [0, 0], a: [4, 2], b: [2, -4] }, { t: 'tx', k: 'n2', r: true, p: [2, -4], s: '(2; −4)', szin: 'red', d: [66, 6] },
  { t: 'vektor', a: [0, 0], b: [4, 2] }, { t: 'tx', p: [4, 2], s: 'v(4; 2)', szin: 'blue', d: [-6, -28] }]);
// 14. a háromszög szöge
const F14 = G.koord({ x: [-1, 8], y: [-1, 6], W: 640, P: { A: [1, 1], B: [6, 2], C: [3, 5] } }, [
  { t: 'szog', k: 'al', r: 60, c: 'A', a: 'B', b: 'C', nev: 'α', m: 40 }, { t: 'szak', a: 'A', b: 'B', szin: 'szurke' }, { t: 'szak', a: 'B', b: 'C', szin: 'szurke' }, { t: 'szak', a: 'A', b: 'C', szin: 'szurke' },
  { t: 'vektor', k: 'v', r: true, a: 'A', b: 'B' }, { t: 'vektor', k: 'v', r: true, a: 'A', b: 'C', szin: 'red' },
  { t: 'pont', p: 'A', nev: 'A', d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', koord: true, d: 'j' }, { t: 'pont', p: 'C', nev: 'C', koord: true, d: 'f' }]);
// 15. Most te jössz: négyzet
const F15 = G.koord({ x: [-3, 6], y: [-4, 5], W: 580, P: { A: [-2, 1], B: [2, 4], C: [1, -3], D: [5, 0] } }, [
  { t: 'sokszog', k: 'd', r: true, p: ['A', 'B', 'D', 'C'], fill: 'sarga', szin: false }, { t: 'vektor', a: 'A', b: 'B' }, { t: 'vektor', a: 'A', b: 'C', szin: 'red' },
  { t: 'derek', k: 'm', r: true, c: 'A', a: 'B', b: 'C' }, { t: 'vektor', k: 'd', r: true, a: 'B', b: 'D', szin: 'red' }, { t: 'pont', k: 'd', r: true, p: 'D', nev: 'D', d: 'fj' },
  { t: 'pont', p: 'A', nev: 'A', d: 'fb' }, { t: 'pont', p: 'B', nev: 'B', d: 'f' }, { t: 'pont', p: 'C', nev: 'C', d: 'l' }]);

module.exports = {
  id: 'erettsegi_13_1_vektorok',
  course: 'Érettségi · 13. Vektorok és koordinátageometria',
  lesson: 'Vektorok, műveletek, skaláris szorzat',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a vektorokról lesz szó. Ezekkel a nyilakkal a geometria egyszerű számolássá válik.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy csónak a partra merőlegesen 4 méter per szekundummal halad, de a folyó közben 3 méter per szekundummal lefelé sodorja. A meder 80 méter széles.',
      show: [{ t: 'emojik', e: ['🚣', '🌊'], at: 0.1 }, { t: 'iras', text: '4 m/s át, 3 m/s sodrás, 80 m', at: 0.6 }] },
    { say: 'Milyen gyorsan mozog a parthoz képest, és mennyivel lejjebb ér partot? Tippelj, a válasz a videóban lesz!',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.65 }] },
    { say: 'Ma ezekről lesz szó: mi a vektor és hogyan adod össze, hogyan számolsz a koordinátáival, mi a skaláris szorzat, és hogyan kapsz belőle szöget.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A vektor és a műveletek', szo: 'mi a vektor' },
        { html: 'Számolás koordinátákkal', szo: 'koordinátáival' },
        { html: 'Skaláris szorzat', szo: 'skaláris' },
        { html: 'Merőlegesség és szög', szo: 'szöget' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 13. Vektorok és koordinátageometria · 13.1', title: 'Vektorok, műveletek, skaláris szorzat', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az elmúlt évek 13 középszintű feladatsorából 7-ben volt vektoros kérdés.', show: kiemelt('blue', 'Minden második feladatsorban', 'A 2020–2026-os 13 középszintű feladatsorból 7-ben.') },
      { say: 'Az első részben rövid kérdés: add meg két pont közti vektor koordinátáit, vagy fejezz ki egy vektort két másikkal.', show: sor('green', '1', 'I. rész: vektor koordinátái, vektor kifejezése két másikkal – 2–3 pont') },
      { say: 'A második részben a skaláris szorzat a leggyorsabb út, ha derékszöget kell igazolnod, vagy egy szög a kérdés.', show: sor('purple', '2', 'II. rész: derékszög igazolása, háromszög szöge – 3–6 pont') },
      { say: 'És ez az egész témakör alapja: az egyenes és a kör egyenlete is vektorokra épül.', show: sor('amber', '3', 'erre épül a távolság, az egyenes és a kör egyenlete is') },
      { say: 'A leggyakoribb hiba a rossz kivonási sorrend. Ma megtanulod, hogyan ne keverd össze.', show: jegyzet('A leggyakoribb hiba: rossz sorrend a kivonásnál!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mi a vektor?', steps: [
      { say: 'A vektor egy irányított szakasz, egy nyíl. Azt mondja meg, merre és mennyit mész.',
        show: [GR('v', F3, 'az a vektor nyila négyzetrácson'), sor('blue', '1', 'vektor = irányított szakasz')] },
      { say: 'Három adata van: a hossza, az iránya és az irányítása, vagyis hogy merre mutat a hegye. A hosszát abszolút értékkel jelöljük.', show: sor('blue', '2', `hossz (|${V('a')}|), irány, irányítás`) },
      { say: 'Nem számít, honnan indul! Ha eltolod, ugyanaz a vektor marad. Ez mind a három ugyanaz az a vektor.',
        show: [cs('v', { mutat: ['m1', 'm2'] }), sor('green', '=', 'eltolva ugyanaz a vektor marad')] },
      { say: 'Ha megfordítod a nyilat, az ellentett vektort kapod, a mínusz a-t. Ugyanolyan hosszú, de ellenkező irányítású.',
        show: [cs('v', { mutat: ['e'] }), sor('red', '−', `ellentett: ${AV('BA')} = −${AV('AB')}`)] },
      { say: 'A nullvektor hossza nulla, a kezdőpontja és a végpontja ugyanaz. Kézzel írva mindig tegyél nyilat a vektor fölé, a könyvekben félkövér betű a jele.',
        show: telj(jegyzet('Könyvben félkövér betű, kézzel írva nyíl a betű fölött!')) },
    ] },
    // 4
    { kicker: 'Műveletek', title: 'Összeadás: két út egymás után', steps: [
      { say: 'Először megteszed az a utat, és onnan, ahová érkeztél, megteszed a b utat.',
        show: [GR('o', F4, 'az a vektor, a végpontjához fűzve a b vektor'), cs('o', { mutat: ['b'] }), sor('blue', '1', `${V('b')}-t az ${V('a')} végpontjához fűzöd`)] },
      { say: 'Az összeg az, ahová összesen jutottál: az első kezdőpontjától a második végpontjáig. Ez a háromszögszabály.',
        show: [cs('o', { mutat: ['s'] }), sor('purple', '2', `háromszögszabály:\n${AV('AB')} + ${AV('BC')} = ${AV('AC')}`)] },
      { say: 'Ha a két vektor közös pontból indul, egészítsd ki paralelogrammává! Az összeg a közös pontból induló átló. Ez a paralelogrammaszabály.',
        show: [cs('o', { mutat: ['d'] }), sor('red', '3', 'paralelogrammaszabály:\na közös pontból induló átló')] },
      { say: 'A rajzon látszik az is, hogy a sorrend mindegy: a plusz b ugyanaz, mint b plusz a.', show: sor('green', '4', `${V('a')} + ${V('b')} = ${V('b')} + ${V('a')}`) },
      { say: 'Vigyázz: az összeg hossza általában nem a hosszak összege! A kerülőút hosszabb, mint az egyenes.', show: telj(jegyzet(`|${V('a')} + ${V('b')}| általában <b>nem</b> |${V('a')}| + |${V('b')}|, hanem annál kisebb!`)) },
    ] },
    // 5
    { kicker: 'Műveletek', title: 'Kivonás: melyik végpontból melyikbe?', steps: [
      { say: 'A kivonásnál a két vektor közös pontból indul. Az a mínusz b a két végpontot köti össze. De merre mutat?',
        show: [GR('k', F5, 'az a és a b vektor közös kezdőpontból'), sor('blue', '1', 'közös kezdőpontból indulnak')] },
      { say: 'A kivonandó, vagyis a b végpontjából mutat az a végpontjába.', show: [cs('k', { mutat: ['k'] }), sor('purple', '2', `${V('a')} − ${V('b')}: a ${V('b')} végéből az ${V('a')} végébe`)] },
      { say: 'Ha bizonytalan vagy, próbáld ki: a b-hez hozzáadva az a mínusz b-t, az a-t kell kapnod. A rajzon ez teljesül.', show: ELL(`${V('b')} + (${V('a')} − ${V('b')}) = ${V('a')}`) },
      { say: 'Tehát a hegye mindig annál a vektornál van, amelyikből kivonsz.', show: telj(eredmeny('A nyíl hegye annál van, amelyikből kivonsz.')) },
    ] },
    // 6
    { kicker: 'Műveletek', title: 'Szorzás számmal, párhuzamosság', steps: [
      { say: 'Szorozd meg az a vektort 2-vel: ugyanarra mutat, csak kétszer olyan hosszú.',
        show: [GR('s', F6, 'az a vektor négyzetrácson'), cs('s', { mutat: ['k'] }), sor('purple', '1', `2${V('a')}: ugyanaz az irány, 2-szeres hossz`)] },
      { say: 'Ha negatív számmal szorzol, megfordul az irányítás. A mínusz 1,5-szeres másfélszer olyan hosszú, és ellenkező irányba mutat.',
        show: [cs('s', { mutat: ['m'] }), sor('red', '2', `−1,5${V('a')}: fordított, 1,5-szeres hossz`)] },
      { say: 'A hossz az abszolút értékkel szorzódik, mert hossz nem lehet negatív.', show: sor('blue', '3', `|λ${V('a')}| = |λ| · |${V('a')}|`) },
      { say: 'Az a számszorosai mind párhuzamosak az a-val. És fordítva: két párhuzamos vektor közül az egyik mindig a másik számszorosa.',
        show: telj(kiemelt('blue', 'Párhuzamos vektorok', `${V('a')} ∥ ${V('b')}   ⟺   ${V('b')} = λ · ${V('a')}   (egyik sem nullvektor)`)) },
    ] },
    // 7
    { kicker: 'Vektorok kifejezése', title: 'Paralelogramma: menj körbe az úton!', steps: [
      { say: 'Tipikus feladat: fejezz ki egy vektort két adott vektorral. Az AB legyen a, az AD legyen b.',
        show: [GR('p', F7, 'paralelogramma, AB = a, AD = b', 620), sor('blue', '1', `${AV('AB')} = ${V('a')},   ${AV('AD')} = ${V('b')}`)] },
      { say: 'Az AC átlóhoz menj A-ból B-be, aztán C-be. A BC oldal ugyanaz a vektor, mint az AD, tehát b. Az összeg a plusz b.',
        show: [cs('p', { mutat: ['ac'] }), sor('purple', '2', `${AV('AC')} = ${AV('AB')} + ${AV('BC')} = ${V('a')} + ${V('b')}`)] },
      { say: 'A DB átlóhoz D-ből A-ba mész, ez a b visszafelé, vagyis mínusz b. Aztán A-ból B-be, ez a.',
        show: [cs('p', { mutat: ['db'] }), sor('green', '3', `${AV('DB')} = ${AV('DA')} + ${AV('AB')} = −${V('b')} + ${V('a')}`)] },
      { say: 'Az átlók felezik egymást, ezért az AM vektor az AC fele.', show: [cs('p', { mutat: ['m'] }), sor('amber', '4', `${AV('AM')} = ${tort(1, 2)}(${V('a')} + ${V('b')})`)] },
      { say: 'A recept: keress egy utat az ismert vektorok mentén. A nyíl irányában plusz, a nyíllal szemben mínusz.', show: telj(eredmeny('A nyíl irányában +, szembe vele −')) },
    ] },
    // 8
    { kicker: 'Koordináták', title: 'Végpont mínusz kezdőpont', steps: [
      { say: 'A koordináta-rendszerben a vektort két szám adja meg: mennyit lépsz jobbra, és mennyit felfelé. Menjünk A-ból B-be!',
        show: [GR('k', F8, 'az A(−1; 1) és a B(3; 4) pont'), sor('blue', '1', `${pt('A', -1, 1)},   ${pt('B', 3, 4)}`)] },
      { say: 'Jobbra 4-et, felfelé 3-at léptél. Ez számolva a végpont koordinátái mínusz a kezdőpont koordinátái: 3 mínusz mínusz 1, az 4, és 4 mínusz 1, az 3.',
        show: [cs('k', { mutat: ['bf', 'v'] }), sor('purple', '2', `${AV('AB')} = ${kk('3 − (−1)', '4 − 1')} = ${kk(4, 3)}`)] },
      { say: 'A hossza a derékszögű háromszög átfogója. Pitagorasz-tétellel gyök 16 plusz 9, az 5.', show: sor('green', '3', `|${AV('AB')}| = √(4² + 3²) = √25 = 5`) },
      { say: 'Ellenőrzés: ha az A-hoz hozzáadod a vektort, a B-be kell érned. Mínusz 1 plusz 4 az 3, 1 plusz 3 az 4. Jó.', show: ELL(`${kk('−1 + 4', '1 + 3')} = ${kk(3, 4)}`) },
      { say: 'Ezt jegyezd meg egy életre: végpont mínusz kezdőpont!',
        show: telj(kiemelt('blue', 'Végpont mínusz kezdőpont', `${AV('AB')} = ${kk('b₁ − a₁', 'b₂ − a₂')}          |${V('v')}| = √(v₁² + v₂²)`)) },
    ] },
    // 9
    { kicker: 'Koordináták', title: 'Műveletek koordinátákkal', steps: [
      { say: 'Legyen az a vektor 4; 1, a b vektor 2; mínusz 3. Összeadni koordinátánként kell: 4 plusz 2 az 6, 1 mínusz 3 az mínusz 2.',
        show: [GR('m', F9, 'az a(4; 1) és a b(2; −3) vektor az origóból', 540), cs('m', { mutat: ['o'] }), sor('purple', '+', `${V('a')} + ${V('b')} = ${kk('4 + 2', '1 + (−3)')} = ${kk(6, -2)}`)] },
      { say: 'Kivonni ugyanígy: 4 mínusz 2 az 2, 1 mínusz mínusz 3 az 4. A mínusz mínusznál figyelj!',
        show: [cs('m', { mutat: ['k'] }), sor('green', '−', `${V('a')} − ${V('b')} = ${kk('4 − 2', '1 − (−3)')} = ${kk(2, 4)}`)] },
      { say: 'Számmal szorzásnál mindkét koordinátát szorozd meg! 2a mínusz 3b egyenlő 8 mínusz 6, és 2 plusz 9. Ez a 2; 11 vektor.',
        show: sor('blue', '·', `2${V('a')} − 3${V('b')} = ${kk('8 − 6', '2 + 9')} = ${kk(2, 11)}`) },
      { say: 'Ennek a hossza gyök 4 plusz 121, vagyis gyök 125, körülbelül 11,18.', show: sor('blue', '|·|', `|2${V('a')} − 3${V('b')}| = √(2² + 11²) = √125 ≈ 11,18`) },
      { say: 'Tipikus hiba: csak az első koordinátát szorzod meg. Mindkettőt kell!', show: jegyzet(`3${V('b')} = ${kk(6, -9)},   nem ${kk(6, -3)}!`) },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a csónak', steps: [
      { say: 'És itt a videó eleji kérdés! A csónak sebessége egy vektor: merőleges a partra, a hossza 4. A sodrás is vektor: a part mentén mutat, a hossza 3.',
        show: [GR('c', F10, 'a 80 méter széles folyó felülnézetben, a csónak sebességvektora', 540), cs('c', { mutat: ['s'] }), sor('blue', '1', `csónak: ${kk(0, 4)},   sodrás: ${kk(3, 0)}`)] },
      { say: 'A valódi sebesség a kettő összege: a 3; 4 vektor. A hossza gyök 9 plusz 16, tehát 5 méter per szekundum.',
        show: [cs('c', { mutat: ['e'] }), sor('purple', '2', `${kk(3, 4)},   hossza √(3² + 4²) = 5 m/s`)] },
      { say: 'Mennyi idő alatt ér át? A 80 métert csak a merőleges sebesség viszi: 80 osztva 4-gyel, 20 másodperc. A sodrás ezen nem változtat!',
        show: [cs('c', { mutat: ['ut'] }), sor('blue', '3', 'átérés: 80 : 4 = 20 s')] },
      { say: 'Ezalatt a folyó 20-szor 3, vagyis 60 méterrel viszi lejjebb.', show: [cs('c', { mutat: ['le'] }), sor('red', '4', 'sodródás: 20 · 3 = 60 m')] },
      { say: 'Tehát 5 méter per szekundummal halad, és 60 méterrel lejjebb köt ki. Ellenőrzés: a megtett út 20-szor 5, azaz 100 méter, és 60 négyzet plusz 80 négyzet éppen 100 négyzet.',
        show: [valasz('<b>5 m/s</b>,   <b>60 m</b>-rel lejjebb'), ELL('60² + 80² = 100²')] },
    ] },
    // 11
    { kicker: 'Skaláris szorzat', title: 'A skaláris szorzat: vektorokból szám', steps: [
      { say: 'Két vektort össze is lehet szorozni. A skaláris szorzat a két hossz és a közbezárt szög koszinuszának szorzata. Az eredmény egy szám, nem vektor!',
        show: telj(kiemelt('purple', 'Skaláris szorzat', `${V('a')} · ${V('b')} = |${V('a')}| · |${V('b')}| · cos γ   (γ a közös kezdőpontú vektorok szöge)`)) },
      { say: 'Legyen az a hossza 4, a b hossza 3, a szögük 60 fok. 4-szer 3-szor egy ketted, az 6. Hegyesszögnél pozitív.',
        show: [GR('s', F11, 'az a vektor és a b vektor három különböző szögben', 600), cs('s', { mutat: ['h'] }), sor('green', '+', `60°:   4 · 3 · ${tort(1, 2)} = 6 &gt; 0`)] },
      { say: 'Forgasd a b-t 90 fokig! A 90 fok koszinusza nulla, tehát a szorzat is nulla.', show: [cs('s', { rejt: ['h'], mutat: ['d'] }), sor('blue', '0', '90°:   4 · 3 · 0 = 0')] },
      { say: '120 foknál a koszinusz mínusz egy ketted, a szorzat mínusz 6. Tompaszögnél negatív.', show: [cs('s', { rejt: ['d'], mutat: ['t'] }), sor('red', '−', `120°:   4 · 3 · (−${tort(1, 2)}) = −6 &lt; 0`)] },
      { say: 'Az előjel tehát elárulja a szög fajtáját. A legfontosabb: két vektor pontosan akkor merőleges, ha a skaláris szorzatuk nulla.',
        show: telj(eredmeny(`${V('a')} ⊥ ${V('b')}   ⟺   ${V('a')} · ${V('b')} = 0`)) },
    ] },
    // 12
    { kicker: 'Skaláris szorzat', title: 'Koordinátákkal még egyszerűbb', steps: [
      { say: 'Koordinátákkal szög sem kell! Szorozd össze az első koordinátákat, szorozd össze a másodikakat, és add össze a kettőt.',
        show: kiemelt('blue', 'Koordinátákkal', `${V('a')}(a₁; a₂),   ${V('b')}(b₁; b₂):          ${V('a')} · ${V('b')} = a₁b₁ + a₂b₂`) },
      { say: 'Példa: az 5; 2 és az 1; mínusz 3 vektor. 5-ször 1 az 5, 2-szer mínusz 3 az mínusz 6, összesen mínusz 1. Negatív, tehát a szögük tompa.',
        show: sor('purple', '1', `${kk(5, 2)} · ${kk(1, -3)} = 5 · 1 + 2 · (−3) = −1   ⟶   tompaszög`) },
      { say: 'Merőleges-e a 6; 4 és a mínusz 2; 3? Mínusz 12 plusz 12 az nulla. Igen, merőlegesek.',
        show: sor('green', '2', `${kk(6, 4)} · ${kk(-2, 3)} = −12 + 12 = 0   ⟶   merőlegesek`) },
      { say: 'Milyen k-ra merőleges a k; 6 és a 3; mínusz 2? A skaláris szorzat legyen nulla: k-szor 3 plusz 6-szor mínusz 2 egyenlő nulla.',
        show: [sor('blue', '3', `${kk('k', 6)} ⊥ ${kk(3, -2)},   k = ?`), lev('k · 3 + 6 · (−2)', '0', 'összevonás')] },
      { say: 'Vagyis 3k mínusz 12 egyenlő nulla. Mindkét oldalhoz hozzáadok 12-t: 3k egyenlő 12. Osztok 3-mal: k egyenlő 4.',
        show: [lev('3k − 12', '0', '+ 12'), lev('3k', '12', ': 3'), lev('k', '4')] },
      { say: 'Ne írj koordinátapárt eredménynek! A skaláris szorzat egyetlen szám, a két szorzat összege.',
        show: jegyzet(`${kk(5, 2)} · ${kk(1, -3)} = −1,   <b>nem</b> ${kk(5, -6)}!`) },
    ] },
    // 13
    { kicker: 'Merőlegesség', title: 'Forgatás 90 fokkal: csere és előjel', steps: [
      { say: 'Hogyan kapsz gyorsan egy merőleges vektort? Itt a 4; 2 vektor.', show: [GR('f', F13, 'a v(4; 2) vektor az origóból', 520), sor('blue', '1', `${V('v')}${kk(4, 2)}`)] },
      { say: 'Cseréld fel a két számot, és változtasd meg az egyik előjelét! Ha az elsőét, a mínusz 2; 4 vektort kapod. Ez a plusz 90 fokos elforgatott, az óramutató járásával ellentétesen.',
        show: [cs('f', { mutat: ['n1'] }), sor('green', '2', `+90°:   ${kk(-2, 4)}`)] },
      { say: 'Ha a másodikét, a 2; mínusz 4-et kapod. Ez a mínusz 90 fokos elforgatott.', show: [cs('f', { mutat: ['n2'] }), sor('red', '3', `−90°:   ${kk(2, -4)}`)] },
      { say: 'Ellenőrizd skaláris szorzattal! 4-szer mínusz 2 plusz 2-szer 4 az nulla. Merőlegesek, és a hosszuk is egyenlő: gyök 20.',
        show: ELL('4 · (−2) + 2 · 4 = 0') },
      { say: 'Ez a trükk négyzet csúcsainál és az egyenes egyenleténél is jól jön majd.',
        show: kiemelt('green', 'Csere és előjelváltás', `${kk('x', 'y')} ⟶ ${kk('−y', 'x')}   vagy   ${kk('y', '−x')}`) },
    ] },
    // 14
    { kicker: 'Szög', title: 'Két vektor szöge', steps: [
      { say: 'A skaláris szorzatot kétféleképpen tudod felírni: szöggel és koordinátákkal. Ebből a szög koszinusza kiszámolható.',
        show: telj(kiemelt('purple', 'Két vektor szöge', `cos γ = ${tort(`${V('a')} · ${V('b')}`, `|${V('a')}| · |${V('b')}|`)}`)) },
      { say: 'Mekkora az ABC háromszög szöge az A csúcsnál? A lényeg: mindkét vektor az A csúcsból induljon!',
        show: [GR('h', F14, 'az A(1; 1), B(6; 2), C(3; 5) háromszög', 640), cs('h', { mutat: ['v', 'al'] }), sor('blue', '1', `${AV('AB')} = ${kk(5, 1)},   ${AV('AC')} = ${kk(2, 4)}`)] },
      { say: 'A skaláris szorzat 5-ször 2 plusz 1-szer 4, az 14. A hosszak gyök 26 és gyök 20.', show: sor('blue', '2', `5 · 2 + 1 · 4 = 14;   √26 és √20`) },
      { say: 'A koszinusz 14 per gyök 26-szor gyök 20, körülbelül 0,6139. Innen a szöget a számológép inverz koszinusz gombja adja meg.',
        show: [lev('cos α', tort(14, '√26 · √20')), lev('cos α', '0,6139', 'cos⁻¹', { jel: '≈' })] },
      { say: 'A szög körülbelül 52,1 fok. Ez az ábrán is hihető: egy kicsit több, mint a derékszög fele. A számológép fok módban legyen!',
        show: valasz('α ≈ <b>52,1°</b>') },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Adott három pont: A mínusz 2; 1, B 2; 4, C 1; mínusz 3. a) Add meg az AB és az AC vektort és a hosszukat! b) Mekkora szöget zárnak be? c) Az ABDC négyszög négyzet. Hol van a D? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `${pt('A', -2, 1)},   ${pt('B', 2, 4)},   ${pt('C', 1, -3)}\na)  ${AV('AB')} = ?   ${AV('AC')} = ?   Mekkora a hosszuk?\nb)  Mekkora szöget zárnak be?      c)  ABDC négyzet.   D = ?` }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Megoldás: egy négyzet három csúcsa', steps: [
      { say: 'Végpont mínusz kezdőpont. AB egyenlő 4; 3, AC egyenlő 3; mínusz 4.', show: [GR('n', F15, 'az A, B, C pont, az AB és az AC vektor', 580), sor('blue', 'a', `${AV('AB')} = ${kk(4, 3)},   ${AV('AC')} = ${kk(3, -4)}`)] },
      { say: 'Mindkettő hossza gyök 16 plusz 9, vagyis 5.', show: sor('blue', 'a', `|${AV('AB')}| = |${AV('AC')}| = √25 = 5`) },
      { say: 'A skaláris szorzat 4-szer 3 plusz 3-szor mínusz 4, az nulla. A szög tehát 90 fok.', show: [cs('n', { mutat: ['m'] }), sor('purple', 'b', '4 · 3 + 3 · (−4) = 0   ⟶   90°')] },
      { say: 'A D-hez a B-ből ugyanannyit lépsz, mint A-ból C-be. 2 plusz 3 az 5, 4 mínusz 4 az 0.', show: [cs('n', { mutat: ['d'] }), sor('green', 'c', `D = ${kk('2 + 3', '4 − 4')} = ${kk(5, 0)}`)] },
      { say: 'Ha neked mínusz 4; mínusz 3 lett az AB, akkor fordított sorrendben vontál ki.', show: [telj(valasz(`90°,      ${pt('D', 5, 0)}`)), telj(jegyzet(`${kk(-4, -3)}? Ez a ${AV('BA')}: rossz sorrendben vontál ki!`))] },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Két pont közti vektor: végpont mínusz kezdőpont. A hossza Pitagorasz-tétellel jön.', show: sor('blue', '1', `${AV('AB')} = ${kk('b₁ − a₁', 'b₂ − a₂')},      |${V('v')}| = √(v₁² + v₂²)`) },
      { say: 'Összeadásnál egymás után fűzöd őket. Kivonásnál a nyíl hegye annál van, amelyikből kivonsz. Koordinátákkal mindent koordinátánként számolsz.', show: sor('purple', '2', `összeg: egymás után fűzve;   ${V('a')} − ${V('b')}: a ${V('b')} végéből az ${V('a')} végébe`) },
      { say: 'A skaláris szorzat egy szám. Ha nulla, a két vektor merőleges.', show: sor('green', '3', `${V('a')} · ${V('b')} = a₁b₁ + a₂b₂ = |${V('a')}| · |${V('b')}| · cos γ;      0 ⟺ merőleges`) },
      { say: 'Szögnél mindkét vektor ugyanabból a csúcsból induljon, különben a kiegészítő szöget kapod.', show: sor('red', '4', `a B-nél lévő szöghöz: ${AV('BA')} és ${AV('BC')},   nem ${AV('AB')} és ${AV('BC')}!`) },
      { say: 'Merőleges vektor: csere és előjelváltás. A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Végpont mínusz kezdőpont! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
