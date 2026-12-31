// Érettségi · Emelt szint · 13. Vektorok és koordinátageometria · 13.1 Vektorok, műveletek, skaláris szorzat · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/13-koordinatageometria-vektorok/01-vektorok (theory.tsx, examples.tsx); weboldal-kulcs: e-vektorok.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladat (2020. máj. 7. b)) és a gyakorló feladatok a párjában vannak: ../emelt_feladatmegoldas.
// Visszautalás: alapműveletek – 13.1 közép; a koszinusztétel vektoros bizonyítása – 12.3 E; a magasságpont elemi bizonyítása – 11.2 E.
// Az osztópont és a súlypont koordinátái a 13.2-ben. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19. Ábrák: ../abrak131.js és ../../koordgeo.js.
const { sor, lev, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET } = require('../../../../engine/elemek');
const G = require('../../koordgeo');
const { sik, ter, kocka, testElek, vet, AV, V, kk, pt } = require('../abrak131');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const H = (x) => `|${V(x)}|`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w = 600) => G.GR(id, svg, leiras, w);

// 3. felbontás két irányra: a(2; 0,4), b(0,7; 1,6), v = 2a + 1,5b
const F3 = sik({ x: [-0.8, 6.2], y: [-0.8, 4], W: 620 }, [
  { t: 'szak', k: 'p', r: true, a: [4, 0.8], b: [5.05, 3.2], szin: 'red', szagg: '10 9', w: 4 }, { t: 'szak', k: 'p', r: true, a: [1.05, 2.4], b: [5.05, 3.2], szin: 'blue', szagg: '10 9', w: 4 },
  { t: 'vektor', k: 'r', r: true, a: [0, 0], b: [4, 0.8], szin: '#8fb0ff', w: 8 }, { t: 'tx', k: 'r', r: true, p: [4, 0.8], s: '2a', szin: 'blue', d: [16, 28], m: 42 },
  { t: 'vektor', k: 'r', r: true, a: [0, 0], b: [1.05, 2.4], szin: '#f4a3ad', w: 8 }, { t: 'tx', k: 'r', r: true, p: [1.05, 2.4], s: '1,5b', szin: 'red', d: [-34, -22], m: 42 },
  { t: 'vektor', a: [0, 0], b: [5.05, 3.2], nev: 'v', szin: 'purple', w: 9 }, { t: 'vektor', a: [0, 0], b: [2, 0.4], nev: 'a', masik: true }, { t: 'vektor', a: [0, 0], b: [0.7, 1.6], nev: 'b', szin: 'red' }]);
// 4. felbontás koordinátákkal: a(2; 1), b(−1; 2), v(1; 8)
const F4 = G.koord({ x: [-4, 5], y: [-1, 9], W: 450, kihagyY: [2] }, [
  { t: 'vektor', k: 'r', r: true, a: [0, 0], b: [4, 2], szin: '#8fb0ff' }, { t: 'tx', k: 'r', r: true, p: [4, 2], s: '2a', szin: 'blue', d: [22, 26] },
  { t: 'vektor', k: 'r', r: true, a: [4, 2], b: [1, 8], nev: '3b', szin: '#e2596b', masik: true },
  { t: 'vektor', a: [0, 0], b: [1, 8], nev: 'v', szin: 'purple', masik: true }, { t: 'vektor', a: [0, 0], b: [2, 1], nev: 'a', masik: true }, { t: 'vektor', a: [0, 0], b: [-1, 2], nev: 'b', szin: 'red' }]);
// 6. szakaszarány a paralelogrammában
const P6 = { A: [0, 0], B: [5, 0], C: [6.6, 3.2], D: [1.6, 3.2], F: [5.8, 1.6], P: [5.8 * 2 / 3, 1.6 * 2 / 3] };
const F6 = sik({ x: [-0.8, 7.4], y: [-0.9, 4], W: 640, P: P6 }, [
  { t: 'szak', a: 'B', b: 'C', szin: 'szurke' }, { t: 'szak', a: 'D', b: 'C', szin: 'szurke' }, { t: 'szak', a: 'A', b: 'F', szin: 'purple' }, { t: 'szak', a: 'D', b: 'B', szin: 'green' },
  { t: 'vektor', a: 'A', b: 'B', nev: 'a', masik: true }, { t: 'vektor', a: 'A', b: 'D', nev: 'b', szin: 'red' }, { t: 'vektor', k: 'ap', r: true, a: 'A', b: 'P', szin: 'purple', w: 10 }, { t: 'vektor', k: 'bp', r: true, a: 'B', b: 'P', szin: 'green', w: 10 },
  { t: 'pont', p: 'A', nev: 'A', d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'C', nev: 'C', d: 'fj' }, { t: 'pont', p: 'D', nev: 'D', d: 'f' }, { t: 'pont', p: 'F', nev: 'F', d: 'j' }, { t: 'pont', p: 'P', nev: 'P', d: 'f', dd: 42 }]);
// 9. |2a + 3b|, ha |a| = 3, |b| = 2, szögük 120°
const F9 = sik({ x: [-4, 7.2], y: [-1.2, 6], W: 600 }, [
  { t: 'szog', k: 'sz', r: 46, c: [0, 0], a: [6, 0], b: G.polar([0, 0], 6, 120) }, { t: 'tx', k: 'sz', r: true, p: [0.1, 1.75], s: '120°', szin: 'amber', m: 34 },
  { t: 'szak', k: 'o', r: true, a: [6, 0], b: [3, 3 * Math.sqrt(3)], szin: 'red', szagg: '10 9', w: 4 }, { t: 'szak', k: 'o', r: true, a: [-3, 3 * Math.sqrt(3)], b: [3, 3 * Math.sqrt(3)], szin: 'blue', szagg: '10 9', w: 4 },
  { t: 'vektor', k: 'n', r: true, a: [0, 0], b: [6, 0], szin: '#8fb0ff', w: 8 }, { t: 'tx', k: 'n', r: true, p: [5.2, 0], s: '2a', szin: 'blue', d: [0, 32], m: 42 },
  { t: 'vektor', k: 'n', r: true, a: [0, 0], b: G.polar([0, 0], 6, 120), szin: '#f4a3ad', w: 8 }, { t: 'tx', k: 'n', r: true, p: G.polar([0, 0], 5, 120), s: '3b', szin: 'red', d: [-34, 12], m: 42 },
  { t: 'vektor', k: 'o', r: true, a: [0, 0], b: [3, 3 * Math.sqrt(3)], nev: '2a + 3b', szin: 'purple', w: 9, masik: true, nd: [14, 0] },
  { t: 'vektor', a: [0, 0], b: [3, 0], nev: 'a', masik: true }, { t: 'vektor', a: [0, 0], b: G.polar([0, 0], 2, 120), nev: 'b', szin: 'red' }]);
// 10. Thalész-tétel
const P10 = { A: [-3, 0], B: [3, 0], O: [0, 0], P: G.polar([0, 0], 3, 62) };
const F10 = sik({ x: [-4, 4], y: [-3.4, 3.7], W: 540, P: P10 }, [
  { t: 'kor', c: 'O', r: 3, szin: 'szurke', w: 4 },
  { t: 'vektor', k: 'h', r: true, a: 'A', b: 'P', szin: 'purple' }, { t: 'vektor', k: 'h', r: true, a: 'B', b: 'P', szin: 'green' }, { t: 'derek', k: 'd', r: true, c: 'P', a: 'A', b: 'B' },
  { t: 'vektor', k: 'm', r: true, a: 'O', b: 'A', nev: '−r', szin: 'amber' }, { t: 'vektor', a: 'O', b: 'B', nev: 'r', masik: true }, { t: 'vektor', a: 'O', b: 'P', nev: 'p', szin: 'red' },
  { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' }, { t: 'pont', p: 'P', nev: 'P', d: 'fj' }, { t: 'pont', p: 'O', nev: 'O', d: 'l' }]);
// 11. magasságpont
const P11 = { A: [0, 0], B: [7, 0], C: [2.4, 5], M: [2.4, 2.4 * 4.6 / 5] };
const talp = (p, a, b) => { const u = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2); return [a[0] + t * u[0], a[1] + t * u[1]]; };
P11.Ta = talp(P11.A, P11.B, P11.C); P11.Tb = talp(P11.B, P11.A, P11.C); P11.Tc = [2.4, 0];
const F11 = sik({ x: [-0.8, 7.8], y: [-0.8, 5.8], W: 600, P: P11 }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.2, szin: 'ink' },
  { t: 'szak', a: 'M', b: 'Ta', szin: 'szurke', szagg: '10 9', w: 4 }, { t: 'szak', a: 'M', b: 'Tb', szin: 'szurke', szagg: '10 9', w: 4 }, { t: 'derek', c: 'Ta', a: 'A', b: 'C', m: 22 }, { t: 'derek', c: 'Tb', a: 'B', b: 'C', m: 22 },
  { t: 'szak', k: 'c', r: true, a: 'M', b: 'Tc', szin: 'szurke', szagg: '10 9', w: 4 }, { t: 'derek', k: 'c', r: true, c: 'Tc', a: 'M', b: 'B', m: 22 },
  { t: 'vektor', a: 'M', b: 'A', nev: 'a' }, { t: 'vektor', a: 'M', b: 'B', nev: 'b', szin: 'red' }, { t: 'vektor', k: 'mc', r: true, a: 'M', b: 'C', nev: 'c', szin: 'green' },
  { t: 'pont', p: 'M', nev: 'M', d: 10, dd: 46 }, { t: 'pont', p: 'A', nev: 'A', d: 'l' }, { t: 'pont', p: 'B', nev: 'B', d: 'l' }, { t: 'pont', p: 'C', nev: 'C', d: 'f' }]);
// 12. térvektor: v(2; 1; 2) egy 2 × 1 × 2-es téglatest testátlója
const TT = (a, b, c) => ({ A: [0, 0, 0], B: [a, 0, 0], C: [a, b, 0], D: [0, b, 0], E: [0, 0, c], F: [a, 0, c], G: [a, b, c], H: [0, b, c] });
const F12 = ter({ x: [-0.7, 4], y: [-0.6, 3.1], W: 520, P: { ...TT(2, 1.4, 2), X: [3.4, 0, 0], Y: [0, 3.1, 0], Z: [0, 0, 2.8] } }, [
  { t: 'nyil', a: 'A', b: 'X', szin: '#5a6478', w: 4 }, { t: 'nyil', a: 'A', b: 'Y', szin: '#5a6478', w: 4 }, { t: 'nyil', a: 'A', b: 'Z', szin: '#5a6478', w: 4 },
  { t: 'tx', p: 'X', s: 'x', d: [2, 30], szin: '#5a6478' }, { t: 'tx', p: 'Y', s: 'y', d: [30, 0], szin: '#5a6478' }, { t: 'tx', p: 'Z', s: 'z', d: [-28, 6], szin: '#5a6478' },
  ...testElek, { t: 'vektor', k: 'v', r: true, a: 'A', b: 'G', szin: 'purple', w: 9 },
  { t: 'tx', p: [1, 0], s: 'v₁', szin: 'blue', d: [0, 32], m: 40 }, { t: 'tx', p: vet([2, 0.7, 0]), s: 'v₂', szin: 'red', d: [38, -6], m: 40 }, { t: 'tx', p: vet([2, 1.4, 1]), s: 'v₃', szin: 'green', d: [30, 0], m: 40 }]);
// 13. a fejtörő: 12 × 4 × 3-as raktár
const F13 = ter({ x: [-0.9, 15], y: [-1.1, 5.5], W: 700, P: TT(12, 4, 3) }, [
  { t: 'szog', k: 'sz', r: 130, c: 'A', a: 'C', b: 'G', nev: 'φ', ld: 80, m: 38 },
  ...testElek, { t: 'szak', k: 'c', r: true, a: 'A', b: 'C', szin: 'amber', szagg: '12 9', w: 5 }, { t: 'vektor', k: 'v', r: true, a: 'A', b: 'G', szin: 'purple', w: 9 },
  { t: 'tx', p: [6, 0], s: '12 m', szin: 'blue', d: [0, 30], m: 40 }, { t: 'tx', p: vet([12, 2, 0]), s: '4 m', szin: 'red', d: [42, 16], m: 40 }, { t: 'tx', p: [0, 1.5], s: '3', szin: 'green', d: [-20, 0], m: 40 },
  { t: 'pont', p: 'A', nev: 'A', d: 'lb', dd: 28 }, { t: 'pont', p: 'G', nev: 'G', d: 'fj', dd: 28 }, { t: 'pont', k: 'c', r: true, p: 'C', nev: 'C', d: 'j', dd: 28 }]);
// 14. kocka: két testátló és a BD lapátló
const F14 = kocka([{ t: 'vektor', k: 'bd', r: true, a: 'B', b: 'D', szin: 'green' }, { t: 'vektor', a: 'A', b: 'G', szin: 'purple', w: 8 }, { t: 'vektor', k: 'bh', r: true, a: 'B', b: 'H', szin: 'red', w: 8 }], 4, 520);

const jh = (s) => `<span style="white-space:nowrap;margin-right:-400px">${s}</span>`;

module.exports = {
  id: 'erettsegi_13_1_emelt_vektorok',
  course: 'Érettségi · Emelt szint · 13. Vektorok és koordinátageometria',
  lesson: 'Vektorok, műveletek, skaláris szorzat',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma emelt szinten folytatjuk a vektorokat: bizonyítunk velük, és kilépünk a térbe.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy raktár 12 méter hosszú, 4 méter széles és 3 méter magas. Egy drón az egyik alsó sarokból egyenesen a szemközti felső sarokba repül.',
      show: [{ t: 'emojik', e: ['📦', '🚁'], at: 0.1 }, { t: 'iras', text: '12 m × 4 m × 3 m', at: 0.4 }] },
    { say: 'Hány métert tesz meg, és hány fokos szögben emelkedik? Tippelj, a válasz a videóban lesz!',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.65 }] },
    { say: 'A témák: felbontás két irányra, a skaláris szorzat szabályai, bizonyítások, és vektorok a térben.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Felbontás két irányra', szo: 'felbontás' }, { html: 'A skaláris szorzat szabályai', szo: 'szabályai' },
        { html: 'Bizonyítások', szo: 'bizonyítások' }, { html: 'Vektorok a térben', szo: 'térben' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 13.1', title: 'Vektorok, műveletek, skaláris szorzat', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Az elmúlt évek 13 emelt szintű feladatsorából kettőben volt kifejezetten vektoros kérdés. Eszközként viszont sokkal többször kell.', show: kiemelt('purple', 'Ritka kérdés, gyakori eszköz', 'A 2020–2026-os 13 emelt szintű feladatsorból 2-ben önálló kérdés.') },
      { say: 'Az írásbelin skaláris szorzatot számolsz, vagy egy koordinátás feladat egyik lépése a vektor.', show: sor('blue', '1', 'írásbeli: skaláris szorzat, szög, merőlegesség koordinátákkal') },
      { say: 'A szóbelin a vektorok önálló tételként is előjöhetnek, és nagyon elegáns bizonyításokat adnak.', show: sor('purple', '2', 'szóbeli: fogalmak, műveletek, <b>bizonyítás</b> vektorokkal') },
      { say: 'Térgeometriában pedig a szögek és távolságok kiszámítását teszik egyszerűvé.', show: sor('green', '3', 'térgeometria: szög és távolság három koordinátával') },
      { say: 'Az alapműveleteket most nem ismétlem el. Ha bizonytalan vagy, előbb nézd meg a középszintű videót!', show: jegyzet('Alap: a 13.1-es középszintű tananyagvideó') },
    ] },
    // 3
    { kicker: 'Felbontás', title: 'Felbontás két irányra', steps: [
      { say: 'Van két vektorod, a és b, és nem párhuzamosak. A sík bármelyik v vektorát ki lehet rakni belőlük. Hogyan?',
        show: [GR('f', F3, 'az a, a b és a v vektor közös kezdőpontból', 620), sor('blue', '1', `${V('a')} és ${V('b')} nem párhuzamos`)] },
      { say: 'Húzz párhuzamosokat a v végpontján át az a-val és a b-vel! Kapsz egy paralelogrammát, amelynek a v az átlója.', show: [cs('f', { mutat: ['p'] }), sor('purple', '2', `${V('v')} végén át párhuzamosok`)] },
      { say: 'A paralelogramma két oldala az a és a b számszorosa. Itt éppen 2a és 1,5b.', show: [cs('f', { mutat: ['r'] }), sor('green', '3', `${V('v')} = 2${V('a')} + 1,5${V('b')}`)] },
      { say: 'A tétel: ha a és b nem párhuzamos, akkor a sík minden vektora felírható lambda a plusz mű b alakban, és csak egyféleképpen!',
        show: telj(kiemelt('purple', 'A felbontás tétele', `${V('v')} = λ${V('a')} + μ${V('b')},   ahol a λ és a μ <b>egyértelmű</b>   (${V('a')} ∦ ${V('b')})`)) },
    ] },
    // 4
    { kicker: 'Felbontás', title: 'Felbontás koordinátákkal', steps: [
      { say: 'Koordinátákkal ez egy egyenletrendszer. Bontsd fel a v 1; 8 vektort az a 2; 1 és a b mínusz 1; 2 irányára!',
        show: [GR('k', F4, 'az a(2; 1), a b(−1; 2) és a v(1; 8) vektor', 450), sor('blue', '•', `λ · ${kk(2, 1)} + μ · ${kk(-1, 2)} = ${kk(1, 8)}`)] },
      { say: 'Az első koordinátákból 2 lambda mínusz mű egyenlő 1, a másodikakból lambda plusz 2 mű egyenlő 8.',
        show: [lev('2λ − μ', '1'), lev('λ + 2μ', '8')] },
      { say: 'Az elsőt rendezem mű-re: hozzáadok mű-t, és kivonok 1-et. 2 lambda mínusz 1 egyenlő mű.',
        show: [lev('2λ − μ', '1', '+ μ,  − 1', { uj: true }), lev('2λ − 1', 'μ')] },
      { say: 'Ezt beírom a másodikba, zárójelben: lambda plusz 2-szer 2 lambda mínusz 1 egyenlő 8. Összevonva 5 lambda mínusz 2 egyenlő 8.',
        show: [lev('λ + 2(2λ − 1)', '8', 'zárójelbontás', { uj: true, tone: 'purple' }), lev('5λ − 2', '8', '+ 2', { tone: 'purple' })] },
      { say: '5 lambda egyenlő 10, tehát lambda egyenlő 2. A mű pedig 2-ször 2 mínusz 1, az 3.',
        show: [lev('5λ', '10', ': 5', { tone: 'purple' }), lev('λ', '2', null, { tone: 'purple' }), lev('μ', '2 · 2 − 1 = 3', null, { tone: 'purple' })] },
      { say: 'Vagyis v egyenlő 2a plusz 3b. Az ábrán: két a lépés, aztán három b lépés, és ott vagy a v végén.', show: [cs('k', { mutat: ['r'] }), valasz(`${V('v')} = <b>2a + 3b</b>`)] },
      { say: 'Ellenőrzés: 4 mínusz 3 az 1, 2 plusz 6 az 8.', show: ELL(`${kk(4, 2)} + ${kk(-3, 6)} = ${kk(1, 8)}`) },
    ] },
    // 5
    { kicker: 'Felbontás', title: 'Miért fontos, hogy egyértelmű?', steps: [
      { say: 'Tegyük fel, hogy ugyanazt a vektort kétféleképpen is felírtad a-val és b-vel. Az egyértelműség miatt az együtthatóknak páronként egyenlőnek kell lenniük.',
        show: kiemelt('purple', 'Együtthatók összehasonlítása', `λ₁${V('a')} + μ₁${V('b')} = λ₂${V('a')} + μ₂${V('b')}   ⟺   λ₁ = λ₂  és  μ₁ = μ₂   (${V('a')} ∦ ${V('b')})`) },
      { say: 'Miért igaz? Rendezz át: a lambdák különbsége szorozva a-val egyenlő a műk különbsége szorozva b-vel.', show: sor('blue', '1', `(λ₁ − λ₂)${V('a')} = (μ₂ − μ₁)${V('b')}`) },
      { say: 'A bal oldal a-val, a jobb oldal b-vel párhuzamos. Az a és a b nem párhuzamos, ezért ez csak úgy lehet, ha mindkét oldal nullvektor.', show: sor('blue', '2', `bal: ∥ ${V('a')},   jobb: ∥ ${V('b')}   ⟶   mindkettő ${V('0')},   az együtthatók is 0`) },
    ] },
    // 6
    { kicker: 'Felbontás', title: 'Együtthatók összehasonlítása: egy példa', steps: [
      { say: 'Egy vektoregyenletből így két számegyenlet lesz. Nézd ezt a példát!',
        show: sor('purple', '•', `(x + y)${V('a')} + 7${V('b')} = 5${V('a')} + (3x − 2y)${V('b')}`) },
      { say: 'Az a együtthatói: x plusz y egyenlő 5. A b együtthatói: 3x mínusz 2y egyenlő 7.',
        show: [lev('x + y', '5', `az ${V('a')} együtthatói`), lev('3x − 2y', '7', `a ${V('b')} együtthatói`)] },
      { say: 'Az elsőből y egyenlő 5 mínusz x. Beírom a másodikba: 3x mínusz 2-ször, zárójel, 5 mínusz x, egyenlő 7.',
        show: [lev('y', '5 − x', null, { uj: true }), lev('3x − 2(5 − x)', '7', 'zárójelbontás')] },
      { say: 'Összevonva 5x mínusz 10 egyenlő 7. Hozzáadok 10-et: 5x egyenlő 17, x egyenlő 3,4.',
        show: [lev('5x − 10', '7', '+ 10'), lev('5x', '17', ': 5'), lev('x', '3,4')] },
      { say: 'Az y pedig 5 mínusz 3,4, az 1,6. Az együtthatók összehasonlítása lesz a bizonyítások egyik fő eszköze.',
        show: valasz('x = <b>3,4</b>,   y = 5 − 3,4 = <b>1,6</b>') },
    ] },
    // 7
    { kicker: 'Szakaszarány', title: 'Kétféle út ugyanahhoz a ponthoz', steps: [
      { say: 'Az ABCD paralelogrammában F a BC oldal felezőpontja. Az AF szakasz a BD átlót a P pontban metszi. Milyen arányban osztják egymást?',
        show: [GR('p', F6, 'az ABCD paralelogramma, F a BC felezőpontja, P az AF és a BD metszéspontja', 640), sor('blue', '1', `${AV('AB')} = ${V('a')},   ${AV('AD')} = ${V('b')}`)] },
      { say: 'Az első út: a P rajta van az AF szakaszon, tehát AP az AF valahányszorosa. Az AF pedig a plusz egy ketted b.',
        show: [cs('p', { mutat: ['ap'] }), sor('purple', '2', `${AV('AP')} = λ · ${AV('AF')} = λ${V('a')} + ${tort('λ', 2)}${V('b')}`)] },
      { say: 'A második út: A-ból B-be, onnan a BD átlón a P-ig. A BD vektor b mínusz a, ebből valamennyi, mű-ször.',
        show: [cs('p', { mutat: ['bp'] }), sor('green', '3', `${AV('AP')} = ${V('a')} + μ(${V('b')} − ${V('a')})`)] },
      { say: 'Rendezve az együtthatók szerint: 1 mínusz mű-ször a plusz mű-ször b.', show: sor('green', '4', `${AV('AP')} = (1 − μ)${V('a')} + μ${V('b')}`) },
      { say: 'Ugyanaz a vektor, kétféle felírás. Jöhet az együtthatók összehasonlítása!', show: telj(jegyzet(`Ugyanaz az ${AV('AP')} ⟶ az ${V('a')}-k és a ${V('b')}-k együtthatója is egyenlő!`)) },
    ] },
    // 8
    { kicker: 'Szakaszarány', title: 'Az arány kiszámítása', steps: [
      { say: 'Az a együtthatói: lambda egyenlő 1 mínusz mű. A b együtthatói: lambda per 2 egyenlő mű.',
        show: [GR('p', F6, 'az ABCD paralelogramma a P ponttal', 640), cs('p', { mutat: ['ap', 'bp'] }), lev('λ', '1 − μ'), lev(tort('λ', 2), 'μ')] },
      { say: 'A mű helyére lambda per 2-t írok az elsőbe: lambda egyenlő 1 mínusz lambda per 2. Szorzok 2-vel: 2 lambda egyenlő 2 mínusz lambda.',
        show: [lev('λ', `1 − ${tort('λ', 2)}`, '· 2', { uj: true, tone: 'purple' }), lev('2λ', '2 − λ', '+ λ', { tone: 'purple' })] },
      { say: 'Hozzáadok lambdát: 3 lambda egyenlő 2, vagyis lambda egyenlő kétharmad. A mű ennek a fele, egyharmad.',
        show: [lev('3λ', '2', ': 3', { tone: 'purple' }), lev('λ', tort(2, 3), null, { tone: 'purple' }), lev('μ', tort(1, 3), null, { tone: 'purple' })] },
      { say: 'AP az AF kétharmada, így AP úgy aránylik PF-hez, mint 2 az 1-hez. BP a BD egyharmada, tehát BP és PD aránya 1 a 2-höz.',
        show: [valasz('AP : PF = <b>2 : 1</b>'), valasz('BP : PD = <b>1 : 2</b>')] },
      { say: 'A recept mindig ugyanaz: két alapvektor, két út, ismeretlen arányszámok, együtthatók összehasonlítása.', show: telj(eredmeny('2 alapvektor ⟶ 2 út ⟶ együtthatók egyenlők')) },
    ] },
    // 9
    { kicker: 'Skaláris szorzat', title: 'Melyik szabály marad érvényben?', steps: [
      { say: 'A skaláris szorzatra nem minden szorzási szabály vihető át. Nézzünk négy állítást, te is dönts! Az első: a tényezők felcserélhetők. A két hossz és a szög ugyanaz marad, tehát ez igaz.',
        show: igaz(`${V('a')} · ${V('b')} = ${V('b')} · ${V('a')}`) },
      { say: 'A második: a zárójel felbontható. Koordinátákkal kiszámolva a két oldal tagonként megegyezik, ez is igaz.', show: igaz(`(${V('a')} + ${V('b')}) · ${V('c')} = ${V('a')} · ${V('c')} + ${V('b')} · ${V('c')}`) },
      { say: 'A harmadik: három vektornál átrakható a zárójel. A bal oldal egy szám szorozva c-vel, vagyis c-vel párhuzamos. A jobb oldal a-val párhuzamos. Ez általában hamis.',
        show: hamis(`(${V('a')} · ${V('b')}) · ${V('c')} = ${V('a')} · (${V('b')} · ${V('c')})`) },
      { say: 'A negyedik: ha a szorzat nulla, akkor az egyik tényező nullvektor. Gondolj két merőleges vektorra! A szorzatuk nulla, pedig egyik sem nullvektor. Hamis.', show: hamis(`${V('a')} · ${V('b')} = 0   ⟶   ${V('a')} = ${V('0')} vagy ${V('b')} = ${V('0')}`) },
      { say: 'A legfontosabb új eszköz: ha egy vektort önmagával szorzol, a szög nulla fok, ezért a hossz négyzetét kapod.', show: kiemelt('purple', 'Skaláris négyzet', `${N(V('a'))} = ${V('a')} · ${V('a')} = ${N(H('a'))}      ⟶      ${N(`|${V('a')} + ${V('b')}|`)} = ${N(H('a'))} + 2${V('a')} · ${V('b')} + ${N(H('b'))}`) },
    ] },
    // 10
    { kicker: 'Skaláris szorzat', title: 'Hossz koordináták nélkül', steps: [
      { say: 'Az a hossza 3, a b hossza 2, a szögük 120 fok. Milyen hosszú a 2a plusz 3b vektor? Koordináták nincsenek!',
        show: [GR('h', F9, 'az a és a b vektor, hajlásszögük 120 fok', 560), cs('h', { mutat: ['sz'] }), sor('blue', '1', `${H('a')} = 3,   ${H('b')} = 2,   γ = 120°`)] },
      { say: 'Először a skaláris szorzat: 3-szor 2-ször mínusz egy ketted, az mínusz 3.', show: sor('blue', '2', `${V('a')} · ${V('b')} = 3 · 2 · (−${tort(1, 2)}) = −3`) },
      { say: 'A trükk: a hossz négyzetét számold! 4-szer a négyzet, plusz 12-szer a szorzat, plusz 9-szer b négyzet.', show: [cs('h', { mutat: ['n', 'o'] }), lev(`(2${V('a')} + 3${V('b')})<sup>2</sup>`, jh(`4${N(V('a'))} + 12${V('a')}${V('b')} + 9${N(V('b'))}`))] },
      { say: 'Behelyettesítve 36 mínusz 36 plusz 36, az 36. A hossz tehát 6.', show: [lev('', jh('4 · 9 + 12 · (−3) + 9 · 4')), lev('', '36', '√'), valasz(`|2${V('a')} + 3${V('b')}| = <b>6</b>`)] },
      { say: 'Az ábrán is stimmel: a 2a és a 3b is 6 hosszú, 120 fokos szöggel, így az összegük két szabályos háromszögből álló rombusz átlója. A tipikus hiba: egyszerűen összeadják a hosszakat, és 12-t írnak.',
        show: telj(jegyzet('Vektorösszeg hossza: emeld <b>négyzetre</b>, a végén gyök!   Nem 6 + 6 = 12.')) },
    ] },
    // 11
    { kicker: 'Bizonyítás', title: 'Thalész tétele két sorban', steps: [
      { say: 'Bizonyítsuk be Thalész tételét vektorokkal! Az O a kör középpontja, AB az átmérő, P a körvonal egy másik pontja. Az O-ból B-be mutasson az r, a P-be a p vektor.',
        show: [GR('t', F10, 'kör O középponttal, AB átmérővel és a P kerületi ponttal', 520), sor('blue', '1', `${AV('OB')} = ${V('r')},   ${AV('OP')} = ${V('p')},   ${H('r')} = ${H('p')}`)] },
      { say: 'Az A az átmérő másik vége, tehát OA egyenlő mínusz r.', show: [cs('t', { mutat: ['m'] }), sor('amber', '2', `${AV('OA')} = −${V('r')}`)] },
      { say: 'A két húr végpont mínusz kezdőpont: AP egyenlő p plusz r, BP egyenlő p mínusz r.', show: [cs('t', { mutat: ['h'] }), sor('purple', '3', `${AV('AP')} = ${V('p')} + ${V('r')},   ${AV('BP')} = ${V('p')} − ${V('r')}`)] },
      { say: 'Szorozd össze! p négyzet mínusz r négyzet, vagyis a két hossz négyzetének különbsége. Mindkettő sugár, tehát ez nulla. A két húr merőleges, kész a bizonyítás.',
        show: [cs('t', { mutat: ['d'] }), sor('green', '4', `(${V('p')} + ${V('r')}) · (${V('p')} − ${V('r')}) = ${N(H('p'))} − ${N(H('r'))} = 0`), valasz(`${AV('AP')} ⊥ ${AV('BP')}`)] },
      { say: 'Ugyanez az azonosság bizonyítja, hogy a rombusz átlói merőlegesek: a két átló a plusz b és a mínusz b, és az oldalak egyenlők.',
        show: telj(eredmeny(`Rombusz: (${V('a')} + ${V('b')}) · (${V('a')} − ${V('b')}) = ${N(H('a'))} − ${N(H('b'))} = 0`)) },
    ] },
    // 12
    { kicker: 'Bizonyítás', title: 'A magasságvonalak egy pontban metszik egymást', steps: [
      { say: 'Legyen M az A-ból és a B-ből induló magasságvonal metszéspontja. Azt kell belátni, hogy a harmadik is átmegy rajta. A jó ötlet: minden vektor az M-ből induljon!',
        show: [GR('m', F11, 'az ABC háromszög, két magasságvonala és a metszéspontjuk, M', 580), cs('m', { mutat: ['mc'] }), sor('blue', '1', `${AV('MA')} = ${V('a')},   ${AV('MB')} = ${V('b')},   ${AV('MC')} = ${V('c')}`)] },
      { say: 'MA merőleges a BC-re. A BC vektor c mínusz b, ezért a-szor c mínusz b egyenlő nulla. Vagyis a-szor c egyenlő a-szor b.', show: sor('blue', '2', `${V('a')} · (${V('c')} − ${V('b')}) = 0   ⟶   ${V('a')}${V('c')} = ${V('a')}${V('b')}`) },
      { say: 'MB merőleges az AC-re: b-szer c mínusz a egyenlő nulla, tehát b-szer c egyenlő a-szor b.', show: sor('red', '3', `${V('b')} · (${V('c')} − ${V('a')}) = 0   ⟶   ${V('b')}${V('c')} = ${V('a')}${V('b')}`) },
      { say: 'A két jobb oldal ugyanaz, tehát a-szor c egyenlő b-szer c. Átrendezve: c-szer b mínusz a egyenlő nulla.', show: sor('purple', '4', `${V('a')}${V('c')} = ${V('b')}${V('c')}   ⟶   ${V('c')} · (${V('b')} − ${V('a')}) = 0`) },
      { say: 'A b mínusz a éppen az AB vektor. Az MC tehát merőleges az AB-re, vagyis a harmadik magasságvonal is átmegy az M-en. Ezt akartuk belátni.', show: [cs('m', { mutat: ['c'] }), valasz(`${AV('MC')} ⊥ ${AV('AB')}`)] },
      { say: 'Ha derékszögű a háromszög, az M egy csúcsba esik. Ilyenkor az állítás magától értetődő.', show: telj(jegyzet('Derékszögű háromszögben M a derékszögű csúcs: ott egy vektor nullvektor.')) },
    ] },
    // 13
    { kicker: 'Vektorok a térben', title: 'Három koordináta, ugyanazok a képletek', steps: [
      { say: 'A térben három koordináta van: x, y és z. Egy vektor egy téglatest testátlója: ennyit mész jobbra, hátra és fölfelé.',
        show: [GR('v', F12, 'térbeli koordináta-rendszer és egy téglatest', 520), cs('v', { mutat: ['v'] }), sor('blue', '1', `${V('v')}${kk('v₁', 'v₂', 'v₃')}`)] },
      { say: 'A hossz kétszer alkalmazott Pitagorasz-tétel: a három négyzet összegének a gyöke.', show: sor('purple', '2', `${H('v')} = √(v₁² + v₂² + v₃²)`) },
      { say: 'A skaláris szorzat is csak egy taggal bővül. A merőlegesség és a szög képlete változatlan.', show: sor('green', '3', `${V('a')} · ${V('b')} = a₁b₁ + a₂b₂ + a₃b₃`) },
      { say: 'Példa: az A 1; mínusz 2; 3 pontból a B 3; 1; mínusz 3 pontba mutató vektor 2; 3; mínusz 6. A hossza gyök 4 plusz 9 plusz 36, vagyis gyök 49, az 7.',
        show: telj(sor('blue', '4', `${pt('A', 1, -2, 3)},  ${pt('B', 3, 1, -3)}:   ${AV('AB')} = ${kk(2, 3, -6)},   |${AV('AB')}| = √(4 + 9 + 36) = 7`)) },
      { say: 'Végpont mínusz kezdőpont, mint mindig.', show: telj(eredmeny('Ugyanaz, mint a síkban, csak eggyel több tag!')) },
    ] },
    // 14
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a drón', steps: [
      { say: 'És itt a videó eleji kérdés! Tedd a raktárat koordináta-rendszerbe: az A sarok legyen az origó. A szemközti felső sarok ekkor G 12; 4; 3.',
        show: [GR('d', F13, 'a 12 × 4 × 3 méteres raktár', 700), cs('d', { mutat: ['v'] }), sor('blue', '1', `${AV('AG')} = ${kk(12, 4, 3)}`)] },
      { say: 'A hossza gyök 144 plusz 16 plusz 9, vagyis gyök 169, az 13 méter.', show: sor('purple', '2', '√(144 + 16 + 9) = √169 = 13') },
      { say: 'Az emelkedés szöge az AG és a padlón lévő vetülete, az AC közti szög. Az AC vektor 12; 4; 0.', show: [cs('d', { mutat: ['c', 'sz'] }), sor('amber', '3', `${AV('AC')} = ${kk(12, 4, 0)},   hossza √160`)] },
      { say: 'A skaláris szorzat 144 plusz 16, az 160. A koszinusz 160 per 13-szor gyök 160, körülbelül 0,973. A szög 13,3 fok.',
        show: [telj(lev('cos φ', tort('144 + 16 + 0', '13 · √160'))), telj(lev('cos φ', '0,9730', 'cos⁻¹', { jel: '≈' })), telj(lev('φ', '13,3°', null, { jel: '≈' }))] },
      { say: 'Tehát 13 métert repül, 13,3 fokos szögben. Ellenőrzés: a 3 méter magasság osztva 13-mal a szög szinusza, ebből is 13,3 fok jön ki.',
        show: [telj(valasz('<b>13 m</b>,   φ ≈ <b>13,3°</b>')), telj(ELL(`sin φ = ${tort(3, 13)} ≈ 0,2308,   φ ≈ 13,3°`))] },
    ] },
    // 15
    { kicker: 'Vektorok a térben', title: 'Kocka: szögek ránézés nélkül', steps: [
      { say: 'Legyen a kocka éle 1, az A az origó. Ekkor B 1; 0; 0, D 0; 1; 0, G 1; 1; 1, H 0; 1; 1. A szög nem függ az él hosszától, ezért vehetjük 1-nek.',
        show: [GR('k', F14, 'az ABCDEFGH kocka az AG testátlóval', 520), sor('blue', '1', `${AV('AG')} = ${kk(1, 1, 1)},   hossza √3`)] },
      { say: 'Merőleges-e a BD lapátló az AG testátlóra? BD egyenlő mínusz 1; 1; 0. A skaláris szorzat mínusz 1 plusz 1 plusz 0, az nulla. Merőleges, pedig nem is metszik egymást!',
        show: [cs('k', { mutat: ['bd'] }), sor('green', '2', `${AV('BD')} = ${kk(-1, 1, 0)}\n${AV('AG')} · ${AV('BD')} = −1 + 1 + 0 = 0   ⟶   ⊥`)] },
      { say: 'Mekkora szöget zár be két testátló? BH egyenlő mínusz 1; 1; 1. A skaláris szorzat 1, a hosszak gyök 3 és gyök 3.',
        show: [cs('k', { rejt: ['bd'], mutat: ['bh'] }), sor('red', '3', `${AV('BH')} = ${kk(-1, 1, 1)},   ${AV('AG')} · ${AV('BH')} = 1`)] },
      { say: 'A koszinusz egyharmad, a szög körülbelül 70,5 fok.', show: [sor('purple', '4', `cos φ = ${tort(1, '√3 · √3')} = ${tort(1, 3)}`), valasz('φ ≈ <b>70,5°</b>')] },
      { say: 'Vigyázz: két egyenes szöge legfeljebb 90 fok. Ha a vektorokra tompaszög jön ki, egyeneseknél vond ki 180-ból!', show: telj(jegyzet('Egyenesek szöge ≤ 90°: tompaszögnél 180° − φ a válasz.')) },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az első: adott a térben három pont, A 1; 2; 0, B 3; 5; 6 és C 4; 0; 0. Igazold, hogy a háromszög derékszögű, és számítsd ki a területét! A második: a p hossza 5, a q hossza 4, a p plusz q hossza 7. Mekkora a p és a q szöge? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [{ t: 'feladat', n: 0, szint: 2, html: `a)  ${pt('A', 1, 2, 0)},   ${pt('B', 3, 5, 6)},   ${pt('C', 4, 0, 0)}.\nIgazold, hogy az ABC háromszög derékszögű! Mekkora a területe?\nb)  ${H('p')} = 5,   ${H('q')} = 4,   |${V('p')} + ${V('q')}| = 7.   Mekkora szöget zár be ${V('p')} és ${V('q')}?` }, SZUNET().show], pause: 5 },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Megoldás: derékszög a térben', steps: [
      { say: 'a) AB egyenlő 2; 3; 6, a hossza gyök 49, vagyis 7. AC egyenlő 3; mínusz 2; 0, a hossza gyök 13.', show: sor('blue', 'a', `${AV('AB')} = ${kk(2, 3, 6)},   hossza 7;      ${AV('AC')} = ${kk(3, -2, 0)},   hossza √13`) },
      { say: 'A skaláris szorzat 6 mínusz 6 plusz 0, az nulla, tehát az A csúcsnál derékszög van. A terület 7-szer gyök 13 per 2, körülbelül 12,6.',
        show: sor('purple', 'a', `2 · 3 + 3 · (−2) + 6 · 0 = 0   ⟶   derékszög A-nál,   T = ${tort('7 · √13', 2)} ≈ 12,6`) },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Megoldás: szög a hosszakból', steps: [
      { say: 'b) Emeld négyzetre a p plusz q hosszát! p négyzet, plusz kétszer a skaláris szorzat, plusz q négyzet egyenlő 49. Beírva a hosszakat: 25 plusz 2pq plusz 16 egyenlő 49.',
        show: [lev(`${N(V('p'))} + 2${V('p')}${V('q')} + ${N(V('q'))}`, N('7')), lev(`25 + 2${V('p')}${V('q')} + 16`, '49', '− 41')] },
      { say: 'Kivonok 41-et: 2pq egyenlő 8. Osztok 2-vel: a skaláris szorzat 4.',
        show: [lev(`2${V('p')}${V('q')}`, '8', ': 2'), lev(`${V('p')}${V('q')}`, '4')] },
      { say: 'A koszinusz 4 per 5-ször 4, vagyis 0,2. A szög körülbelül 78,5 fok.',
        show: [lev('cos γ', `${tort(4, '5 · 4')} = 0,2`, 'cos⁻¹', { uj: true }), lev('γ', '78,5°', null, { jel: '≈' })] },
      { say: 'Ha a b)-ben 101,5 fok jött ki, a koszinusztételt használtad, és a háromszög szögét kaptad meg. A két vektor szöge annak a kiegészítő szöge.',
        show: [valasz('a) T ≈ <b>12,6</b>      b) γ ≈ <b>78,5°</b>'), jegyzet('101,5°? Az a háromszög szöge, nem a két vektoré!')] },
    ] },
    // 19
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Két nem párhuzamos vektorral a sík minden vektora egyértelműen felírható. Szakaszaránynál írd fel ugyanazt a vektort kétféle úton!',
        show: sor('blue', '1', `${V('v')} = λ${V('a')} + μ${V('b')} egyértelmű   ⟶   két út, együtthatók egyenlők`) },
      { say: 'A skaláris szorzatnál a zárójel felbontható, de három vektornál nem rakható át, és egyszerűsíteni sem szabad vele.', show: sor('red', '2', `(${V('a')} · ${V('b')}) · ${V('c')} ≠ ${V('a')} · (${V('b')} · ${V('c')});   nullával egyenlő: lehet merőleges is`) },
      { say: 'Hossz koordináták nélkül: a vektor négyzete a hossz négyzete.', show: sor('purple', '3', `|λ${V('a')} + μ${V('b')}|<sup>2</sup> = λ²${N(H('a'))} + 2λμ ${V('a')} · ${V('b')} + μ²${N(H('b'))}`) },
      { say: 'Bizonyításnál válassz ügyes kezdőpontot, és a merőlegességet írd át nulla skaláris szorzatra.', show: sor('green', '4', 'bizonyítás: ügyes kezdőpont,   ⊥ ⟺ skaláris szorzat 0') },
      { say: 'Térben ugyanez, három koordinátával. A következő videóban emelt szintű feladatok jönnek. Ügyes voltál, szia!', show: eredmeny('Térben is: végpont mínusz kezdőpont! 💪') },
    ] },
  ],
};
