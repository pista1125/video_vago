// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.4 Másodfokú egyenlőtlenségek · FELADATMEGOLDÁS (középszint)
// Egy hivatalos (OH) középszintű feladat (2023. október, II. rész, 13. d), 4 pont; a pontozás a javítási-értékelési útmutatóból),
// hét saját, érettségi szintű gyakorló feladat és a házi kihívás. A tananyagvideó példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 14.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { parabola } = require('../abrak64');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 260, axisY: 170, padL: 230, koz: 80, big, ...o });
const PAR = (id, o, leiras) => ({ ...A.abra(id, parabola({ sz: 600, ...o }), leiras), bal: true, w: 620 });

module.exports = {
  id: 'erettsegi_6_4_masodfoku_egyenlotlenseg_feladatmegoldas',
  course: 'Érettségi · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Másodfokú egyenlőtlenségek – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megtanultad a parabolamódszert. Most nyolc feladaton gyakorolunk: egy igazi érettségi feladat és hét gyakorló feladat jön.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Melyek azok a számok, amelyeknek a négyzete kisebb, mint a háromszorosuk? Az 1 jó: 1 kisebb, mint 3. A 4 nem jó: 16 nem kisebb, mint 12. És a többi?',
      show: [{ t: 'iras', text: 'x² < 3x', at: 0.2 }, { t: 'iras', text: '1 ✓    4 ✗', at: 0.55 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A választ a hatodik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz intervallum, egész megoldások száma, értelmezési tartomány, különleges esetek és két szöveges feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Megoldás intervallummal', szo: 'intervallum' }, { html: 'Egész megoldások', szo: 'egész' },
        { html: 'Értelmezési tartomány', szo: 'értelmezési' }, { html: 'Szöveges feladatok', szo: 'szöveges' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.4', title: 'Másodfokú egyenlőtlenségek – feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Bemelegítés: a gyökök között', steps: [
      { say: 'Oldd meg a valós számok halmazán: x négyzet mínusz 7x plusz 10 kisebb vagy egyenlő nulla! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(1, 1, GY, null, `Oldd meg a valós számok halmazán!\n${N('x')} − 7x + 10 ≤ 0`)), telj(SZUNET().show)] },
      { say: 'Az egyenlőtlenség már nullára van rendezve. A gyökök: a két szám, amelyek összege 7, szorzata 10. Ez a 2 és az 5.',
        show: [PAR('p', { f: (x) => x * x - 7 * x + 10, from: 0.2, to: 6.8, lo: -3, hi: 8, gyok: [2, 5] }, 'az x négyzet mínusz 7x plusz 10 parabolája, gyökei 2 és 5'),
          cs('p', { mutat: ['gy'] }), sor('blue', '1', `${N('x')} − 7x + 10 = (x − 2)(x − 5)   ⟶   x₁ = 2,   x₂ = 5`)] },
      { say: 'Az a egyenlő 1, a parabola felfelé nyílik. Kisebb vagy egyenlő nullát keresünk: a gyökök között, a gyökökkel együtt.',
        show: [cs('p', { mutat: ['p', 'neg+jn'] }), sor('purple', '2', 'a = 1 &gt; 0, ≤ 0   ⟶   a gyökök között, zárt')] },
      { say: 'Ellenőrzés: a 3 benne van, és 9 mínusz 21 plusz 10, az mínusz 2, ez tényleg nem pozitív. A 0 nincs benne, és ott 10 jön ki.',
        show: ELL('x = 3 → −2 ≤ 0 ✓      x = 0 → 10 ≤ 0 ✗ (nincs is benne)') },
      { say: 'A megoldás: a 2-től 5-ig tartó zárt intervallum.', show: valasz('M = [2; 5]') },
      { say: 'Ha nálad nyílt intervallum lett, nézd meg újra a jelet: kisebb vagy egyenlő esetén a gyökök is megoldások.', show: jegyzet('≤ esetén a gyökök is megoldások: <b>zárt</b> intervallum!') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Negatív főegyüttható', steps: [
      { say: 'Add meg intervallummal a mínusz x négyzet mínusz 2x plusz 15 nagyobb, mint nulla egyenlőtlenség megoldáshalmazát! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(2, 1, GY, null, `Add meg intervallummal az alábbi egyenlőtlenség megoldáshalmazát!\n−${N('x')} − 2x + 15 &gt; 0`)), telj(SZUNET().show)] },
      { say: 'Szorzom mínusz 1-gyel, és a jel megfordul: x négyzet plusz 2x mínusz 15 kisebb, mint nulla.', show: sor('red', '1', `· (−1):      ${N('x')} + 2x − 15 <b>&lt;</b> 0`) },
      { say: 'A gyökök: az összegük mínusz 2, a szorzatuk mínusz 15. Ez a mínusz 5 és a 3.', show: sor('blue', '2', `${N('x')} + 2x − 15 = (x + 5)(x − 3)   ⟶   x₁ = −5,   x₂ = 3`) },
      { say: 'A felfelé nyíló parabola a gyökök között negatív. A gyökök nem megoldások, mert a jel szigorú.', show: sor('purple', '3', 'a gyökök között, a gyökök nélkül   ⟶   −5 &lt; x &lt; 3') },
      { say: 'Ellenőrzés az eredeti egyenlőtlenségben: a nullánál 15 nagyobb, mint nulla, igaz. A 4-nél mínusz 16 mínusz 8 plusz 15, az mínusz 9, ez nem pozitív, és a 4 nincs is benne.',
        show: ELL('x = 0 → 15 &gt; 0 ✓      x = 4 → −9 &gt; 0 ✗ (nincs is benne)') },
      { say: 'Intervallummal: mínusz 5-től 3-ig, mindkét végén nyílt.', show: valasz('M = ]−5; 3[') },
      { say: 'A leggyakoribb hiba itt a jel megfordításának elfelejtése: aki nem fordít, a két félegyenest kapja, éppen a rossz részt.', show: jegyzet('· (−1) ⟶ a jel megfordul! Különben épp a rossz rész jön ki.') },
    ] },
    // 4
    { kicker: '3. feladat', title: 'Érettségi: egész megoldások', steps: [
      { say: 'Az első érettségi feladat egy függvényes feladat utolsó része. Oldd meg az x négyzet mínusz 6x plusz 11 kisebb vagy egyenlő 3 egyenlőtlenséget az egész számok halmazán! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(3, 2, '2023. október · II. rész, 13. d)', 4, `Oldja meg az alábbi egyenlőtlenséget az egész számok halmazán!\n${N('x')} − 6x + 11 ≤ 3`)), telj(SZUNET().show)] },
      { say: 'Először nullára rendezünk: kivonunk 3-at. x négyzet mínusz 6x plusz 8 kisebb vagy egyenlő nulla.',
        show: [PAR('q', { f: (x) => x * x - 6 * x + 8, from: 0.6, to: 5.4, lo: -2, hi: 5, gyok: [2, 4] }, 'az x négyzet mínusz 6x plusz 8 parabolája, gyökei 2 és 4'),
          sor('blue', '1', `${N('x')} − 6x + 8 ≤ 0`)] },
      { say: 'A gyökök 2 és 4, mert összegük 6, szorzatuk 8. A parabola felfelé nyílik, tehát a két gyök között nem pozitív.',
        show: [cs('q', { mutat: ['gy', 'p', 'neg+jn'] }), sor('blue', '2', 'gyökök: 2 és 4   ⟶   2 ≤ x ≤ 4')] },
      { say: 'De a feladat az egész számokat kérdezi! Ebben az intervallumban három egész szám van: a 2, a 3 és a 4.', show: valasz('x ∈ {2; 3; 4}') },
      { say: 'Ellenőrzés: a 3-nál 9 mínusz 18 plusz 11, az 2, és 2 kisebb, mint 3. A 2-nél és a 4-nél pont 3 jön ki, ezek is jók.', show: ELL('x = 3 → 2 ≤ 3 ✓      x = 2 és x = 4 → 3 ≤ 3 ✓') },
      { say: 'Ez 4 pont. A nullára rendezés 1, a gyökök 1, hogy a gyökök között van a megoldás, 1, és az egész megoldások felsorolása 1. Aki a valós számok halmazán oldja meg, és nem sorolja fel az egészeket, legfeljebb 3 pontot kap.',
        show: telj(pontok('nullára rendezés 1 + gyökök (2 és 4) 1 + a gyökök között 1 + egész megoldások: 2, 3, 4: 1')) },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Egy másik út: teljes négyzet', steps: [
      { say: 'Az útmutató egy másik utat is elfogad. Az x négyzet mínusz 6x plusz 11 teljes négyzetté alakítva: x mínusz 3 a négyzeten plusz 2.', show: sor('purple', '1', `${N('x')} − 6x + 11 = ${N('(x − 3)')} + 2 ≤ 3   ⟶   ${N('(x − 3)')} ≤ 1`) },
      { say: 'Egy szám négyzete legfeljebb 1: ez azt jelenti, hogy a szám abszolút értéke legfeljebb 1. Tehát x mínusz 3 a mínusz 1, a 0 vagy az 1 lehet, ha egész.', show: sor('purple', '2', '|x − 3| ≤ 1   ⟶   x − 3 ∈ {−1; 0; 1}') },
      { say: 'Ebből x a 2, a 3 vagy a 4. Ugyanaz jött ki!', show: eredmeny('x ∈ {2; 3; 4}') },
      { say: 'Ha próbálgatással találod meg a három számot, az 2 pontot ér. A teljes pontszámhoz meg kell indokolni, hogy más megoldás nincs. Erre való a parabola vagy a teljes négyzet.',
        show: jegyzet('Próbálgatás: 2 pont. Indoklás, hogy nincs más: további 2 pont.') },
    ] },
    // 6
    { kicker: '4. feladat', title: 'Hány egész megoldás van?', steps: [
      { say: 'Hány egész szám megoldása van a 2x négyzet mínusz 5x mínusz 12 kisebb, mint nulla egyenlőtlenségnek? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(4, 2, GY, null, `Hány egész szám megoldása van az alábbi egyenlőtlenségnek?\n2${N('x')} − 5x − 12 &lt; 0`)), telj(SZUNET().show)] },
      { say: 'Itt a megoldóképlet kell: 5 plusz-mínusz gyök alatt 25 plusz 96, osztva 4-gyel. A gyök alatt 121, a gyöke 11. A két gyök: 16 per 4, az 4, és mínusz 6 per 4, az mínusz 1,5.', show: sor('blue', '1', 'x = (5 ± √(25 + 96)) : 4 = (5 ± 11) : 4   ⟶   x₁ = −1,5,   x₂ = 4') },
      { say: 'Az a egyenlő 2, pozitív, a negatív rész a két gyök között van, a gyökök nélkül.',
        show: [VONAL('n', -3, 6, [], { labels: [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6] }), { t: 'do', id: 'n', szakasz: [{ a: -1.5, b: 4, za: false, zb: false, tone: 'blue', szint: 1, nev: '−1,5 &lt; x &lt; 4' }], delay: 1.2 }] },
      { say: 'Az egész számok ebben az intervallumban: mínusz 1, 0, 1, 2 és 3. A 4 már nem, mert ott a kifejezés nulla. Ez öt egész szám.', show: valasz('−1; 0; 1; 2; 3   ⟶   <b>5</b> egész megoldás') },
      { say: 'Ellenőrzés a két szélsővel: a mínusz 1-nél 2 plusz 5 mínusz 12, az mínusz 5, jó. A 4-nél 32 mínusz 20 mínusz 12, az 0, és a 0 nem kisebb, mint 0.', show: ELL('x = −1 → −5 &lt; 0 ✓      x = 4 → 0 &lt; 0 ✗') },
    ] },
    // 7
    { kicker: '5. feladat', title: 'Értelmezési tartomány', steps: [
      { say: 'Melyik az a legbővebb részhalmaza a valós számoknak, ahol a gyök alatt 12 plusz x mínusz x négyzet kifejezés értelmezhető? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(5, 2, GY, null, `Add meg a valós számok halmazának azt a legbővebb részhalmazát, amelyen az alábbi kifejezés értelmezhető!\n√(12 + x − ${N('x')})`)), telj(SZUNET().show)] },
      { say: 'A gyök alatt nem állhat negatív szám: 12 plusz x mínusz x négyzet nagyobb vagy egyenlő nulla.', show: sor('blue', '1', `12 + x − ${N('x')} ≥ 0`) },
      { say: 'Rendezem a tagokat, és szorzok mínusz 1-gyel. A jel megfordul: x négyzet mínusz x mínusz 12 kisebb vagy egyenlő nulla.', show: sor('red', '2', `· (−1):      ${N('x')} − x − 12 ≤ 0`) },
      { say: 'A gyökök: x mínusz 4-szer x plusz 3, tehát 4 és mínusz 3. A megoldás a gyökök között, a gyökökkel együtt.', show: sor('blue', '3', `(x − 4)(x + 3) ≤ 0   ⟶   −3 ≤ x ≤ 4`) },
      { say: 'Ellenőrzés: a 0-nál a gyök alatt 12, ez rendben. Az 5-nél 12 plusz 5 mínusz 25, az mínusz 8: ott nincs értelme a gyöknek, és az 5 nincs is benne.', show: ELL('x = 0 → √12 ✓      x = 5 → √(−8) ✗ (nincs is benne)') },
      { say: 'A kifejezés a mínusz 3-tól 4-ig tartó zárt intervallumon értelmezhető.', show: valasz('[−3; 4]') },
    ] },
    // 8
    { kicker: '6. feladat', title: 'Különleges esetek', steps: [
      { say: 'Oldd meg a valós számok halmazán: x négyzet plusz 10x plusz 25 nagyobb, mint nulla; 2x négyzet mínusz 4x plusz 5 kisebb vagy egyenlő nulla; és mínusz x négyzet plusz 6x mínusz 9 nagyobb vagy egyenlő nulla! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(6, 2, GY, null, `Oldd meg a valós számok halmazán!\na)  ${N('x')} + 10x + 25 &gt; 0          b)  2${N('x')} − 4x + 5 ≤ 0          c)  −${N('x')} + 6x − 9 ≥ 0`)), telj(SZUNET().show)] },
      { say: 'Az a) rész teljes négyzet: x plusz 5 a négyzeten. Ez mindig pozitív, kivéve a mínusz 5-öt, ahol nulla.', show: sor('blue', 'a', `${N('(x + 5)')} &gt; 0   ⟶   x ∈ ℝ \\ {−5}`) },
      { say: 'A b) részben a diszkrimináns 16 mínusz 40, az mínusz 24. Nincs gyök, a parabola felfelé nyílik, végig a tengely fölött. Kisebb vagy egyenlő nulla soha nem lesz.', show: sor('red', 'b', 'D = 16 − 40 = −24 &lt; 0,   a = 2 &gt; 0   ⟶   M = ∅') },
      { say: 'A c) részben kiemelem a mínusz egyet: mínusz x mínusz 3 a négyzeten. Ez sehol sem pozitív, és csak a 3-nál nulla. Egyetlen megoldás van, a 3.', show: sor('purple', 'c', `−${N('(x − 3)')} ≥ 0   ⟶   x = 3`) },
      { say: 'Ellenőrzés a c) részre: a 3-nál mínusz 9 plusz 18 mínusz 9, az 0, és 0 nagyobb vagy egyenlő nulla. A 4-nél mínusz 1 jön ki, az már nem jó.', show: ELL('c) x = 3 → 0 ≥ 0 ✓      x = 4 → −1 ≥ 0 ✗') },
      { say: 'Az eredmények: minden szám a mínusz 5 kivételével; üres halmaz; és egyetlen szám, a 3.', show: valasz('a) ℝ \\ {−5}      b) ∅      c) {3}') },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Melyik számnak kisebb a négyzete, mint a háromszorosa?', show: sor('blue', '❓', `${N('x')} &lt; 3x`) },
      { say: 'Nem osztunk x-szel! Nullára rendezünk, és kiemeljük az x-et: x-szer x mínusz 3 kisebb, mint nulla.',
        show: [PAR('f', { f: (x) => x * x - 3 * x, from: -1.2, to: 4.2, lo: -3, hi: 5, gyok: [0, 3] }, 'az x négyzet mínusz 3x parabolája, gyökei 0 és 3'),
          cs('f', { mutat: ['gy', 'p'] }), sor('purple', '1', `${N('x')} − 3x &lt; 0   ⟶   x(x − 3) &lt; 0`)] },
      { say: 'A gyökök 0 és 3, a parabola felfelé nyílik, a negatív rész a kettő között van.', show: [cs('f', { mutat: ['neg+jn'] }), sor('green', '2', 'gyökök: 0 és 3, felfelé nyílik   ⟶   közöttük negatív')] },
      { say: 'Tehát a nulla és a 3 közötti számok. Az egészek közül csak az 1 és a 2. Ellenőrzés: a 2 négyzete 4, a háromszorosa 6, és 4 tényleg kisebb.',
        show: [valasz('0 &lt; x &lt; 3      egészek: 1 és 2'), ELL(`x = 2 → ${N('2')} = 4 &lt; 6 ✓`)] },
      { say: 'Aki x-szel osztott volna, az x kisebb, mint 3-at kapná, és a negatív számokat is megoldásnak hinné. Pedig a mínusz 1 négyzete 1, és az nem kisebb, mint mínusz 3.', show: jegyzet('x-szel osztás ⟶ x &lt; 3?   De x = −1: 1 &lt; −3 hamis!') },
    ] },
    // 10
    { kicker: '7. feladat', title: 'Szöveges feladat: téglalap', steps: [
      { say: 'Egy téglalap egyik oldala 3 centiméterrel hosszabb a másiknál. A területe legalább 28 négyzetcentiméter, a kerülete legfeljebb 30 centiméter. Milyen hosszú lehet a rövidebb oldala? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(7, 3, GY, null, 'Egy téglalap egyik oldala <b>3 cm-rel hosszabb</b> a másiknál. A területe <b>legalább 28 cm²</b>, a kerülete <b>legfeljebb 30 cm</b>.\nMilyen hosszú lehet a téglalap rövidebb oldala?')), telj(SZUNET().show)] },
      { say: 'Legyen a rövidebb oldal x centiméter. A hosszabb x plusz 3. Mivel oldalhossz, x pozitív.', show: sor('blue', '1', 'oldalak: x és x + 3   (x &gt; 0)') },
      { say: 'A terület legalább 28: x-szer x plusz 3 nagyobb vagy egyenlő 28. Nullára rendezve: x négyzet plusz 3x mínusz 28 nagyobb vagy egyenlő nulla.', show: sor('blue', '2', `x(x + 3) ≥ 28   ⟶   ${N('x')} + 3x − 28 ≥ 0`) },
      { say: 'A gyökök 4 és mínusz 7. A felfelé nyíló parabola kívül nem negatív: x kisebb vagy egyenlő mínusz 7, vagy x nagyobb vagy egyenlő 4. De x pozitív, ezért csak az x nagyobb vagy egyenlő 4 marad.',
        show: sor('purple', '3', '(x + 7)(x − 4) ≥ 0   ⟶   x ≤ −7  vagy  x ≥ 4   ⟶   (x &gt; 0)   x ≥ 4') },
      { say: 'A kerület legfeljebb 30: 2-szer x plusz x plusz 3, vagyis 4x plusz 6 kisebb vagy egyenlő 30. Ebből x kisebb vagy egyenlő 6.', show: sor('blue', '4', '2(x + x + 3) ≤ 30   ⟶   4x + 6 ≤ 30   ⟶   x ≤ 6') },
      { say: 'Mindkét feltételnek teljesülnie kell, tehát a közös részt vesszük.', show: eredmeny('4 ≤ x ≤ 6') },
    ] },
    // 11
    { kicker: '7. feladat', title: '7. megoldás: a két feltétel együtt', steps: [
      { say: 'A számegyenesen: a terület feltétele a 4-től jobbra, a kerület feltétele a 6-tól balra. A pozitív számok közül a közös rész a 4-től a 6-ig tart.',
        show: [VONAL('t', 0, 8, [4, 6]), { t: 'do', id: 't', szakasz: [{ a: 4, b: null, za: true, tone: 'blue', szint: 1, nev: 'terület' }, { a: 0, b: 6, za: false, zb: true, tone: 'purple', szint: 2, nev: 'kerület' }], delay: 1.0 }] },
      { say: 'Ellenőrzés a két szélső értékkel: a 4 centiméteres oldalnál a másik 7, a terület 28, a kerület 22. A 6-nál a másik 9, a terület 54, a kerület 30. Mindkettő megfelel.',
        show: ELL('x = 4 → T = 28, K = 22 ✓      x = 6 → T = 54, K = 30 ✓') },
      { say: 'A rövidebb oldal tehát legalább 4 és legfeljebb 6 centiméter.', show: valasz('4 cm ≤ x ≤ 6 cm') },
      { say: 'A tipikus hiba: a másodfokú egyenlőtlenség megoldásából a negatív részt is meghagyják. Szöveges feladatban mindig vesd össze a megoldást a valóságos feltételekkel!', show: jegyzet('Oldalhossz, idő, darabszám: vesd össze a <b>valóságos feltételekkel</b>!') },
    ] },
    // 12
    { kicker: '8. feladat', title: 'Szöveges feladat: nyereség', steps: [
      { say: 'Egy cukrászda napi nyeresége ezer forintban: N egyenlő mínusz x négyzet plusz 14x mínusz 40, ahol x a naponta eladott torták száma. a) Hány torta eladása esetén nyereséges a nap? b) Hány torta eladása esetén lesz a nyereség legalább 8 ezer forint? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(8, 3, GY, null, `Egy cukrászda napi nyeresége (ezer Ft-ban) N(x) = −${N('x')} + 14x − 40, ahol x a naponta eladott torták száma.\na)  Hány torta eladása esetén nyereséges a nap (N(x) &gt; 0)?\nb)  Hány torta eladása esetén lesz a napi nyereség legalább 8 ezer Ft?`)), telj(SZUNET().show)] },
      { say: 'Az a) részben: mínusz x négyzet plusz 14x mínusz 40 nagyobb, mint nulla. Mínusz 1-gyel szorzok, a jel megfordul.', show: sor('red', 'a', `${N('x')} − 14x + 40 &lt; 0`) },
      { say: 'A gyökök: összegük 14, szorzatuk 40, ez a 4 és a 10. A megoldás a két gyök között van. Mivel x darabszám, egész szám: 5, 6, 7, 8 vagy 9 torta.',
        show: sor('blue', '', '(x − 4)(x − 10) &lt; 0   ⟶   4 &lt; x &lt; 10   ⟶   x ∈ {5; 6; 7; 8; 9}') },
      { say: 'A b) részben: mínusz x négyzet plusz 14x mínusz 40 nagyobb vagy egyenlő 8. Nullára rendezve és mínusz 1-gyel szorozva: x négyzet mínusz 14x plusz 48 kisebb vagy egyenlő nulla.', show: sor('purple', 'b', `${N('x')} − 14x + 48 ≤ 0`) },
      { say: 'A gyökök 6 és 8, a megoldás közöttük, velük együtt: 6, 7 vagy 8 torta.', show: sor('purple', '', '(x − 6)(x − 8) ≤ 0   ⟶   6 ≤ x ≤ 8   ⟶   x ∈ {6; 7; 8}') },
      { say: 'Ellenőrzés: 6 tortánál mínusz 36 plusz 84 mínusz 40, az pont 8 ezer forint. 7 tortánál 9 ezer. 5 tortánál csak 5 ezer, ez kevés.',
        show: ELL('N(6) = 8 ✓   N(7) = 9 ✓   N(5) = 5 &lt; 8 ✗') },
    ] },
    // 13
    { kicker: '8. feladat', title: '8. megoldás: válasz és vizsgatipp', steps: [
      { say: 'A válasz: a nap 5 és 9 közötti torta eladása esetén nyereséges, és 6, 7 vagy 8 torta esetén lesz legalább 8 ezer forint a nyereség.', show: valasz('a) 5, 6, 7, 8 vagy 9 torta      b) 6, 7 vagy 8 torta') },
      { say: 'Nézzük, mit tanultunk ma! Az első lépés mindig a nullára rendezés.', show: sor('blue', '1', 'nullára rendezés, és csak utána gyökök') },
      { say: 'Ha egész megoldásokat kérnek, sorold fel őket, és vigyázz a végpontokra: szigorú jelnél a gyök nem megoldás.', show: sor('purple', '2', 'egész megoldások: <b>sorold fel</b>, figyelj a végpontokra') },
      { say: 'Negatív főegyütthatónál ne feledd a jelfordítást, és szöveges feladatban a valóságos feltételeket.', show: sor('red', '3', '· (−1) ⟶ a jel megfordul;   szöveges feladat ⟶ valós feltételek') },
      { say: 'És a végén mindig egy próbaszám az eredeti egyenlőtlenségbe.', show: sor('green', '4', 'próba egy számmal az <b>eredeti</b> egyenlőtlenségbe') },
    ] },
    // 14
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: egy érettségi feladat és hét gyakorló feladat! Jöjjön a házi kihívás: oldd meg az x mínusz 1-szer x plusz 2 kisebb vagy egyenlő 4 egyenlőtlenséget, és add meg az egész megoldásait!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Oldd meg a valós számok halmazán, majd add meg az egész megoldásokat!\n(x − 1)(x + 2) ≤ 4' } },
      { say: 'Segítség: először bontsd ki a szorzatot, és rendezd nullára! Ne a 4-et bontsd szét két tényezőre.', show: jegyzet('Tipp: kibontás és nullára rendezés, utána parabola.') },
      { say: 'Ezzel a másodfokú egyenlőtlenségek a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak a másodfokú egyenlőtlenségek! 💪') },
    ] },
  ],
};
