// Érettségi · 13. Vektorok és koordinátageometria · 13.2 Pontok, felezőpont, osztópont, távolság · FELADATMEGOLDÁS (középszint)
// Négy hivatalos (OH) középszintű feladat: 2022. máj. I. 8. (2 p), 2024. okt. II. 14. c) (2 p), 2020. máj. II. 16. a) (3 p), 2022. okt. II. 18. c) (3 p) – összesen 10 pont,
// a pontozás a javítási-értékelési útmutatókból; mellette négy saját, érettségi szintű gyakorló feladat és a házi kihívás.
// Már más videóban szerepel (csak visszautalás): 2021. okt. 16. a) (12.1), 2022. okt. 18. d) (11.7), 2026. máj. 15. d) (8.1). A 2021. okt. 11. a 13.4-é.
// A tananyag példáit nem ismétli. Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak132.js, ../../koordgeo.js.
const { sor, lev, jegyzet, eredmeny, valasz, pontok, tort, cs } = require('../../../../engine/elemek');
const { KARTYA, telj, ELL, GR, GY, AV, kk, pt, G } = require('../abrak132');

const szak = (a, b, o) => ({ t: 'szak', a, b, ...o });
const pont = (p, d, o) => ({ t: 'pont', p, nev: p, koord: true, d, ...o });
const nev = (p, d, o) => ({ t: 'pont', p, nev: p, d, ...o });

// 1. feladat
const F1 = G.koord({ x: [-1, 7], y: [-4, 2], W: 560, kihagyX: [1, 5], P: { A: [5, -3], B: [1, 0] } }, [
  { t: 'befogok', k: 'b', r: true, a: 'B', b: 'A' }, szak('A', 'B', { szin: 'purple', w: 7 }), pont('A', 'l'), pont('B', 'f')]);
// 2. feladat
const F2 = G.koord({ x: [-1, 8], y: [-4, 6], W: 470, kihagyX: [6], P: { P: [2, -3], Q: [6, 5] } }, [
  { t: 'befogok', k: 'b', r: true, a: 'P', b: 'Q' }, szak('P', 'Q', { szin: 'purple', w: 7 }), pont('P', 'l'), pont('Q', 'f')]);
// 3. feladat
const F3 = G.koord({ x: [-10, 26], y: [-14, 14], W: 620, lepes: 2, szam: 10, kihagyX: [10], kihagyY: [-10, 10], P: { A: [-8, -12], B: [8, 0], C: [-1, 12], D: [24, 12] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', szin: 'szurke', op: 0.25 }, { t: 'vektor', k: 'v1', r: true, a: 'A', b: 'B', nev: '(16; 12)', masik: true, m: 34 }, { t: 'vektor', k: 'v2', r: true, a: 'B', b: 'D', nev: '(16; 12)', masik: true, m: 34, szin: 'purple' },
  nev('A', 'b'), nev('B', 'lj', { dd: 38 }), nev('C', 'b'), { t: 'pont', k: 'v2', r: true, p: 'D', nev: 'D', d: 'f', szin: 'purple' }]);
// 4. feladat
const F4 = G.koord({ x: [-1, 8], y: [-1, 8], W: 480, kihagyX: [5], kihagyY: [3], P: { A: [1, 2], B: [5, 0], C: [6, 7] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', szin: 'blue', op: 0.3 }, szak('A', 'C', { k: 'ac', r: true, szin: 'red', w: 8 }), szak('B', 'C', { k: 'bc', r: true, szin: 'red', w: 8 }),
  { t: 'vonas', k: 'e', r: true, a: 'A', b: 'C', n: 2 }, { t: 'vonas', k: 'e', r: true, a: 'B', b: 'C', n: 2 }, pont('A', 135), nev('B', 'lj'), pont('C', 'f')]);
// fejtörő: taxi és galamb
const LEP = [[1, 1], [4, 1], [4, 3], [7, 3], [7, 7], [9, 7]];
const FT = G.koord({ x: [-1, 10], y: [-1, 8], W: 580, kihagyX: [1], kihagyY: [1, 2], P: { A: [1, 1], B: [9, 7] } }, [
  ...LEP.slice(1).map((p, i) => szak(LEP[i], p, { k: 't', r: true, szin: 'amber', w: 9 })), { t: 'vektor', k: 'g', r: true, a: 'A', b: 'B', szin: 'purple' },
  pont('A', 130), pont('B', 'f')]);
// 5. feladat
const F5 = G.koord({ x: [-8, 6], y: [-1, 9], W: 600, szam: 2, kihagyY: [6], P: { A: [-7, 2], B: [5, 8], H: [-3, 4], I: [1, 6] } }, [
  szak('A', 'B', { szin: 'szurke', w: 6 }), { t: 'vektor', k: 'h', r: true, a: 'A', b: 'H', nev: '(4; 2)', m: 32 }, { t: 'vektor', k: 'i', r: true, a: 'H', b: 'I', nev: '(4; 2)', m: 32, szin: 'red' },
  { t: 'pont', k: 'h', r: true, p: 'H', nev: '', koord: true, d: 'lj' }, { t: 'pont', k: 'i', r: true, p: 'I', nev: '', koord: true, d: 'lj' }, pont('A', 'l'), pont('B', 'f')]);
// 6. feladat
const F6 = G.koord({ x: [-4, 8], y: [-5, 9], W: 450, szam: 2, kihagyY: [2], P: { A: [-3, 2], B: [5, 8], D: [5, -4], T: [5, 2] } }, [
  { t: 'egyenes', n: [1, 0, 5], szin: 'szurke', w: 4, szagg: '10 9' }, szak('A', 'T', { k: 'v', r: true, w: 6 }), { t: 'tx', k: 'v', r: true, p: [2, 2], s: '8', szin: 'blue', d: [0, -24], m: 38 }, { t: 'derek', k: 'v', r: true, c: 'T', a: 'A', b: 'B', m: 20 },
  szak('A', 'B', { k: 'f', r: true, szin: 'red', w: 6 }), { t: 'tx', k: 'f', r: true, p: [3, 6.5], s: '10', szin: 'red', d: [-24, -18], m: 38 }, { t: 'pont', k: 'f', r: true, p: 'B', nev: 'B₁', d: 'j', szin: 'red', dd: 40 },
  szak('A', 'D', { k: 'l', r: true, szin: 'purple', w: 6 }), { t: 'tx', k: 'l', r: true, p: [3, -2.5], s: '10', szin: 'purple', d: [-24, 20], m: 38 }, { t: 'pont', k: 'l', r: true, p: 'D', nev: 'B₂', d: 'j', szin: 'purple', dd: 40 }, nev('A', 'f')]);
// 7. feladat
const F7 = G.koord({ x: [-6, 9], y: [-2, 7], W: 600, szam: 2, kihagyX: [4], P: { A: [-3, 2], B: [2, -1], C: [6, 3], D: [1, 6], K: [1.5, 2.5] } }, [
  { t: 'sokszog', k: 'd', r: true, p: ['A', 'B', 'C', 'D'], fill: 'kek', szin: 'blue', op: 0.3 }, szak('A', 'B', { w: 6 }), szak('B', 'C', { w: 6 }),
  szak('A', 'C', { k: 'a', r: true, szin: 'red', szagg: '12 9', w: 5 }), szak('B', 'D', { k: 'a', r: true, szin: 'green', szagg: '12 9', w: 5 }), { t: 'pont', k: 'k', r: true, p: 'K', nev: 'K', d: 'jl', dd: 40 },
  pont('A', 'b'), pont('B', 'j'), pont('C', 55), pont('D', 'jf', { k: 'd', r: true, szin: 'purple' })]);
// 8. feladat
const F8 = G.koord({ x: [-5, 7], y: [-3, 7], W: 540, kihagyX: [-3], kihagyY: [6], P: { A: [-3, -2], B: [5, 2], C: [1, 6], S: [1, 2], F: [3, 4] } }, [
  { t: 'sokszog', k: 'c', r: true, p: ['A', 'B', 'C'], fill: 'kek', szin: 'blue', op: 0.3 }, szak('A', 'B', { w: 6 }), szak('A', 'F', { k: 'm', r: true, szin: 'red', w: 6 }), { t: 'derek', k: 'm', r: true, c: 'F', a: 'A', b: 'B', m: 24 },
  { t: 'pont', k: 'm', r: true, p: 'F', nev: 'F', d: 'fj', szin: 'red' }, { t: 'pont', p: 'S', nev: 'S', d: 'j', szin: 'purple', dd: 38 }, { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' }, pont('C', 'j', { k: 'c', r: true, szin: 'green' })]);
// házi
const FH = G.koord({ x: [-1, 8], y: [-1, 8], W: 460, P: { A: [1, 2], C: [7, 6] } }, [szak('A', 'C', { szin: 'szurke', szagg: '12 9', w: 5 }), pont('A', 'l'), pont('C', 'f')]);

module.exports = {
  id: 'erettsegi_13_2_pontok_tavolsag_feladatmegoldas',
  course: 'Érettségi · 13. Vektorok és koordinátageometria',
  lesson: 'Pontok, felezőpont, távolság – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megtanultad a távolság és a felezőpont képletét. Most nyolc feladaton próbáljuk ki, ebből négy igazi érettségi feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy városban az utcák négyzetrácsot alkotnak. A célod 8 sarokkal keletre és 6 sarokkal északra van. Hány százalékkal megy többet a taxi, mint a galamb, amelyik légvonalban repül?',
      show: [{ t: 'emojik', e: ['🚕', '🕊️'], at: 0.1 }, { t: 'iras', text: '8 keletre, 6 északra', at: 0.45 }, { t: 'jel', text: '?', at: 0.9 }] },
    { say: 'A negyedik feladat után kiderül. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.4 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.6 }] },
    { say: 'Lesz távolság, tükörkép, egyenlő szárú háromszög, buszmegállók, egy hiányzó koordináta és egy paralelogramma is.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Távolság, tükörkép', szo: 'távolság' }, { html: 'Egyenlő szárú háromszög', szo: 'egyenlő' },
        { html: 'Buszmegállók, koordináta', szo: 'buszmegállók' }, { html: 'Paralelogramma', szo: 'paralelogramma' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 13. Vektorok és koordinátageometria · 13.2', title: 'Pontok, felezőpont, távolság – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Két pont távolsága', steps: [
      KARTYA('Az első feladat 2022 májusából, 2 pontért. Számítsd ki az A 5; mínusz 3 és B 1; 0 pontok távolságát!',
        1, 1, '2022. május · I. rész, 8. feladat', 2, 'Számítsa ki az A(5; –3) és B(1; 0) pontok távolságát!'),
      { say: 'Az ötlet: vonj ki koordinátánként, és a negatív számot tedd zárójelbe!', show: sor('blue', '💡', 'különbségek ⟶ négyzetek összege ⟶ gyök') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: a derékszögű háromszög', steps: [
      { say: 'Rajzolj vázlatot! A két pont között 4 a vízszintes különbség.', show: [GR('a', F1, 'az A(5; −3) és a B(1; 0) pont', 560), sor('blue', '1', 'x: 5 − 1 = 4')] },
      { say: 'A függőleges mínusz 3 mínusz 0, vagyis mínusz 3. A négyzete 9.', show: [cs('a', { mutat: ['b'] }), sor('red', '2', 'y: −3 − 0 = −3')] },
      { say: 'Gyök 16 plusz 9, az gyök 25, tehát 5.', show: [lev('AB', '√(4² + (−3)²)'), lev('AB', '√25'), lev('AB', '5')] },
      { say: 'A távolság 5 egység. Ez 2 pont.', show: valasz('AB = <b>5</b>   (2\u00a0pont)') },
      { say: 'A tipikus hiba: a mínusz 3 négyzetére mínusz 9-et írnak, és gyök 7 jön ki. A négyzet sosem negatív!', show: telj(jegyzet('(−3)² = 9,   nem −9!   A számológépbe is zárójellel írd be.')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Két pont a parabolán', steps: [
      KARTYA('A második 2024 októberéből, 2 pontért. Egy másodfokú függvény grafikonjára illeszkedik a P 2; mínusz 3 és a Q 6; 5 pont. Számítsd ki a P és a Q pont távolságát!',
        2, 1, '2024. október · II. rész, 14. c)', 2, 'Adott az f: ℝ → ℝ, f(x) = (x − 3)² − 4 függvény. (…)\nAz f függvény grafikonjára illeszkedik a P(2; –3) és a Q(6; 5) pont.\nc) Számítsa ki a P és a Q pont távolságát!'),
      { say: 'Az a) és a b) részt a 8.4-es feladatvideóban oldottuk meg. Itt a függvényre már nincs is szükség: két pont adott, és a távolságuk kell.', show: sor('blue', '💡', 'a függvény itt nem kell, csak a két pont') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: ne ijedj meg a gyöktől', steps: [
      { say: 'Az x-ek különbsége 6 mínusz 2, az 4.', show: [GR('a', F2, 'a P(2; −3) és a Q(6; 5) pont', 470), sor('blue', '1', 'x: 6 − 2 = 4')] },
      { say: 'Az y-oké 5 mínusz mínusz 3, az 8. Itt lehet elrontani: nem 2!', show: [cs('a', { mutat: ['b'] }), sor('red', '2', 'y: 5 − (−3) = 8')] },
      { say: 'Gyök 16 plusz 64, vagyis gyök 80. Ez körülbelül 8,94.', show: [lev('PQ', '√(4² + 8²)'), lev('PQ', '√80'), lev('PQ', '8,94', null, { jel: '≈' })] },
      { say: 'Ez 2 pont.', show: valasz('PQ = √80 ≈ <b>8,94</b>   (2\u00a0pont)') },
      { say: 'Nem baj, ha nem egész szám jön ki! Ellenőrzésnek: az átfogó legyen hosszabb a nagyobbik befogónál, de rövidebb a kettő összegénél.', show: ELL('8 &lt; 8,94 &lt; 8 + 4') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Tükörkép egy pontra', steps: [
      KARTYA('A harmadik 2020 májusából, 3 pontért. Egy háromszög csúcsai A mínusz 8; mínusz 12, B 8; 0 és C mínusz 1; 12. Az A pontnak a B pontra vonatkozó tükörképe a D pont. Számítsd ki a D pont koordinátáit!',
        3, 1, '2020. május · II. rész, 16. a)', 3, 'Egy háromszög csúcsai a koordináta-rendszerben A(–8; –12), B(8; 0) és C(–1; 12).\nAz A pontnak a B pontra vonatkozó tükörképe a D pont.\na) Számítsa ki a D pont koordinátáit!'),
      { say: 'Kérdés: melyik pont van középen? A tükrözés középpontja, vagyis a B. A C-re itt nincs szükség.', show: sor('blue', '💡', 'a <b>B</b> az AD szakasz felezőpontja') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: lépj még egyszer ugyanannyit', steps: [
      { say: 'A-ból B-be 16-ot lépsz jobbra és 12-t felfelé.', show: [GR('a', F3, 'az A, B, C háromszög a koordináta-rendszerben', 620), cs('a', { mutat: ['v1'] }), sor('blue', '1', `${AV('AB')} = ${kk('8 − (−8)', '0 − (−12)')} = ${kk(16, 12)}`)] },
      { say: 'B-ből ugyanennyit lépj tovább! 8 plusz 16 az 24, 0 plusz 12 az 12.', show: [cs('a', { mutat: ['v2'] }), sor('purple', '2', `D = ${kk('8 + 16', '0 + 12')} = ${kk(24, 12)}`)] },
      { say: 'Tehát a D a 24; 12 pont.', show: valasz(`<b>${pt('D', 24, 12)}</b>   (3\u00a0pont)`) },
      { say: 'Ellenőrzés: mínusz 8 és 24 átlaga 8, mínusz 12 és 12 átlaga 0. Ez a B.', show: ELL(`${kk(tort('−8 + 24', 2), tort('−12 + 12', 2))} = ${kk(8, 0)}`) },
      { say: 'A pontozás: az, hogy az AB és a BD vektor egyenlő, 1 pont, a koordinátái 1 pont, és a D pont 1 pont. A tipikus hiba, hogy az A és a B felezőpontját számolják ki.', show: telj(pontok(`${AV('AB')} = ${AV('BD')}: 1   +   ${kk(16, 12)}: 1   +   ${pt('D', 24, 12)}: 1`)) },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Egyenlő szárú háromszög', steps: [
      KARTYA('A negyedik 2022 októberéből, 3 pontért. Adott egy háromszög három csúcsa: A 1; 2, B 5; 0 és C 6; 7. Igazold, hogy az ABC háromszög egyenlő szárú!',
        4, 1, '2022. október · II. rész, 18. c)', 3, 'Adott egy háromszög három csúcsa a koordinátasíkon: A(1; 2), B(5; 0) és C(6; 7).\nc) Igazolja, hogy az ABC háromszög egyenlő szárú!'),
      { say: 'Az igazoláshoz két egyenlő oldalt kell találnod. A vázlat megsúgja, melyik kettőt érdemes kiszámolni.', show: sor('blue', '💡', 'vázlat ⟶ melyik két oldal tűnik egyenlőnek?') },
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: két egyenlő oldal', steps: [
      { say: 'Az ábrán az AC és a BC tűnik egyformának. De az ábra nem bizonyíték, számolj!', show: [GR('a', F4, 'az A(1; 2), B(5; 0), C(6; 7) háromszög', 480), sor('amber', '👀', 'sejtés: AC = BC')] },
      { say: 'AC: a különbségek 5 és 5. Gyök 25 plusz 25, vagyis gyök 50.', show: [cs('a', { mutat: ['ac'] }), sor('red', '1', 'AC = √((6 − 1)² + (7 − 2)²) = √50')] },
      { say: 'BC: a különbségek 1 és 7. Gyök 1 plusz 49, az is gyök 50.', show: [cs('a', { mutat: ['bc'] }), sor('red', '2', 'BC = √((6 − 5)² + (7 − 0)²) = √50')] },
      { say: 'A két oldal egyenlő, tehát a háromszög egyenlő szárú. Ezt a mondatot is írd le!', show: [cs('a', { mutat: ['e'] }), valasz('AC = BC = √50 ⟶ <b>egyenlő szárú</b>')] },
      { say: 'A két oldal kiszámítása 2 pont, a következtetés 1 pont. Hagyd gyök 50 alakban, a kerekített érték nem bizonyít! A d) részt, a területet, a 11.7-es feladatvideóban találod.',
        show: telj(pontok('AC és BC: 2   +   következtetés: 1          (d) rész: 11.7-es feladatvideó)')) },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: taxi és galamb', steps: [
      { say: 'És itt a videó eleji kérdés! A taxi csak az utcákon mehet: bármelyik legrövidebb útvonalon 8 plusz 6, vagyis 14 háztömbnyit megy.',
        show: [GR('t', FT, 'négyzetrácsos város, az A(1; 1) indulás és a B(9; 7) cél', 580), cs('t', { mutat: ['t'] }), sor('amber', '🚕', '8 + 6 = 14')] },
      { say: 'A galamb légvonalban repül: gyök 64 plusz 36, az 10 háztömb.', show: [cs('t', { mutat: ['g'] }), sor('purple', '🕊', '√(8² + 6²) = 10')] },
      { say: 'A 14 a 10-nek a 140 százaléka, tehát a taxi 40 százalékkal megy többet.', show: valasz(`${tort(14, 10)} = 1,4   ⟶   <b>40%</b>-kal`) },
      { say: 'Ezért hibás az a megoldás, amelyik a távolságnál egyszerűen összeadja a két különbséget: az a taxi útja, nem a távolság!', show: telj(jegyzet('Két különbség összege: a taxi útja. A távolság: a galambé!')) },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Két buszmegálló', steps: [
      KARTYA('Az ötödik feladat. A térképen az A falu a mínusz 7; 2, a B falu az 5; 8 pontban van, egy egység 1 kilométer. A két falut egyenes út köti össze, és két buszmegálló három egyenlő részre osztja. Hol vannak a megállók, és milyen messze van egymástól két szomszédos megálló?',
        5, 2, GY, null, 'Az A(−7; 2) és a B(5; 8) falut egyenes út köti össze (1 egység = 1 km). Az úton két buszmegálló van, ezek három egyenlő részre osztják az utat.\nAdd meg a megállók koordinátáit! Hány km-re van egymástól a két megálló?'),
      { say: 'Az ötlet: harmadold az AB vektort, és lépkedj!', show: sor('blue', '💡', `${AV('AB')} harmada = egy lépés`) },
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: lépkedés harmadokkal', steps: [
      { say: 'Az AB vektor 12; 6. Egy lépés ennek a harmada: 4; 2.', show: [GR('a', F5, 'az A(−7; 2) és a B(5; 8) falu, köztük az út'), sor('blue', '1', `${AV('AB')} = ${kk(12, 6)},   harmada ${kk(4, 2)}`)] },
      { say: 'Az első megálló: mínusz 7 plusz 4 az mínusz 3, 2 plusz 2 az 4.', show: [cs('a', { mutat: ['h'] }), sor('blue', '2', `${kk('−7 + 4', '2 + 2')} = ${kk(-3, 4)}`)] },
      { say: 'A második: mínusz 3 plusz 4 az 1, 4 plusz 2 az 6.', show: [cs('a', { mutat: ['i'] }), sor('red', '3', `${kk('−3 + 4', '4 + 2')} = ${kk(1, 6)}`)] },
      { say: 'A két megálló távolsága egy lépés hossza: gyök 16 plusz 4, vagyis gyök 20, körülbelül 4,47 kilométer.', show: sor('purple', '4', '√(4² + 2²) = √20 ≈ 4,47 km') },
      { say: 'A megállók tehát a mínusz 3; 4 és az 1; 6 pontban vannak, egymástól körülbelül 4,47 kilométerre. Ellenőrzés: még egy lépés, és a B faluba érsz.',
        show: [telj(valasz(`<b>${kk(-3, 4)}</b> és <b>${kk(1, 6)}</b>,   egymástól ≈ <b>4,47 km</b>`)), telj(ELL(`${kk('1 + 4', '6 + 2')} = ${kk(5, 8)} = B`))] },
    ] },
    // 13
    { kicker: '6. feladat', title: 'A távolságból a hiányzó koordináta', steps: [
      KARTYA('A hatodik feladat visszafelé kérdez. Az A mínusz 3; 2 és a B 5; y pont távolsága 10 egység. Mennyi lehet az y?',
        6, 2, GY, null, 'Az A(−3; 2) és a B(5; y) pont távolsága 10 egység.\nMennyi lehet az y értéke?'),
      { say: 'Az ötlet: írd fel a távolságképletet az ismeretlennel, és emelj négyzetre! Hány megoldásra számítasz?', show: sor('blue', '💡', 'távolságképlet ismeretlennel ⟶ négyzetre emelés ⟶ egyenlet') },
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: egyenlet a távolságból', steps: [
      { say: 'A B pont valahol az x egyenlő 5 függőleges egyenesen van. Az A-tól ez vízszintesen 5 mínusz mínusz 3, vagyis 8 egység.',
        show: [GR('a', F6, 'az A(−3; 2) pont és az x = 5 függőleges egyenes', 450), cs('a', { mutat: ['v'] }), sor('blue', '•', 'x: 5 − (−3) = 8')] },
      { say: 'A távolság négyzete 10 a négyzeten, vagyis 100: 64 plusz y mínusz 2 a négyzeten egyenlő 100. Kivonok 64-et: y mínusz 2 a négyzeten egyenlő 36.',
        show: [lev('8² + (y − 2)²', '10²', '− 64'), lev('(y − 2)²', '36', '√')] },
      { say: 'Gyököt vonok: az y mínusz 2 lehet 6. Hozzáadok 2-t: y egyenlő 8.',
        show: [cs('a', { mutat: ['f'] }), lev('y − 2', '6', '+ 2', { uj: true }), lev('y', '8')] },
      { say: 'De lehet mínusz 6 is, hiszen annak is 36 a négyzete. Hozzáadok 2-t: y egyenlő mínusz 4.',
        show: [cs('a', { mutat: ['l'] }), lev('y − 2', '−6', '+ 2', { uj: true, tone: 'purple' }), lev('y', '−4', null, { tone: 'purple' })] },
      { say: 'Két megoldás van: 8 és mínusz 4.', show: valasz('y = <b>8</b>   vagy   y = <b>−4</b>') },
      { say: 'A tipikus hiba: gyökvonáskor elfelejtik a mínusz 6-ot, és elveszik a másik pont. Az ábrán is látszik, hogy felfelé és lefelé is van egy megoldás.', show: telj(jegyzet('(y − 2)² = 36 ⟶ <b>két</b> megoldás: y − 2 = 6 vagy y − 2 = −6!')) },
    ] },
    // 15
    { kicker: '7. feladat', title: 'Paralelogramma és átlói', steps: [
      KARTYA('A hetedik feladat. Az ABCD paralelogramma három csúcsa: A mínusz 3; 2, B 2; mínusz 1, C 6; 3. a) Add meg a D csúcsot! b) Hol metszik egymást az átlók? c) Téglalap-e a négyszög?',
        7, 2, GY, null, 'Az ABCD paralelogramma három csúcsa A(−3; 2), B(2; −1) és C(6; 3).\na)  Add meg a D csúcs koordinátáit!\nb)  Hol metszik egymást az átlók?\nc)  Téglalap-e a négyszög? Indokold!'),
      { say: 'Az ötlet: az átlók felezik egymást. A téglalapnál pedig egyenlő hosszúak is.', show: sor('blue', '💡', 'A + C = B + D;      téglalap ⟺ egyenlő átlók') },
    ] },
    // 16
    { kicker: '7. feladat', title: '7. megoldás: átlók mindhárom kérdésre', steps: [
      { say: 'D egyenlő A plusz C mínusz B. Mínusz 3 plusz 6 mínusz 2 az 1, 2 plusz 3 plusz 1 az 6.', show: [GR('a', F7, 'az A(−3; 2), B(2; −1), C(6; 3) pont'), cs('a', { mutat: ['d'] }), sor('blue', 'a', `D = ${kk('−3 + 6 − 2', '2 + 3 − (−1)')} = <b>${kk(1, 6)}</b>`)] },
      { say: 'Az átlók metszéspontja az AC felezőpontja: 1,5; 2,5.', show: [cs('a', { mutat: ['a', 'k'] }), sor('purple', 'b', `K = ${kk(tort('−3 + 6', 2), tort('2 + 3', 2))} = <b>${kk(1.5, 2.5)}</b>`)] },
      { say: 'Az AC átló négyzete 81 plusz 1, az 82. A BD átlóé 1 plusz 49, az 50.', show: sor('red', 'c', 'AC² = 9² + 1² = 82,   BD² = 1² + 7² = 50') },
      { say: 'Nem egyenlők, tehát a négyszög nem téglalap.', show: valasz('AC ≠ BD ⟶ <b>nem téglalap</b>') },
      { say: 'A tipikus hiba: D-nek A plusz B mínusz C-t számolnak. Az is paralelogramma, csak nem ebben a betűsorrendben!', show: telj(jegyzet('ABCD: az A-val szemben a C van! D = A + C − B')) },
    ] },
    // 17
    { kicker: '8. feladat', title: 'A súlypontból a harmadik csúcs', steps: [
      KARTYA('A nyolcadik a legösszetettebb. Az ABC háromszög két csúcsa A mínusz 3; mínusz 2 és B 5; 2, a súlypontja S 1; 2. a) Add meg a C csúcsot! b) Igazold, hogy a háromszög egyenlő szárú! c) Számítsd ki a területét!',
        8, 3, GY, null, 'Az ABC háromszög két csúcsa A(−3; −2) és B(5; 2), a súlypontja S(1; 2).\na)  Add meg a C csúcs koordinátáit!\nb)  Igazold, hogy a háromszög egyenlő szárú!\nc)  Számítsd ki a területét!'),
      { say: 'Az ötlet: a három csúcs összege a súlypont háromszorosa. A területhez pedig az alap felezőpontja kell.', show: sor('blue', '💡', 'A + B + C = 3S;      egyenlő szárú: a magasság felezi az alapot') },
    ] },
    // 18
    { kicker: '8. feladat', title: '8. megoldás: súlypont, oldalak, terület', steps: [
      { say: 'C egyenlő 3S mínusz A mínusz B. Az első koordináta 3 plusz 3 mínusz 5, az 1. A második 6 plusz 2 mínusz 2, az 6.',
        show: [GR('a', F8, 'az A, a B pont és az S súlypont', 540), cs('a', { mutat: ['c'] }), sor('blue', 'a', `C = ${kk('3 + 3 − 5', '6 + 2 − 2')} = <b>${kk(1, 6)}</b>`)] },
      { say: 'Az oldalak négyzete: AB négyzet 64 plusz 16, az 80. AC négyzet 16 plusz 64, az is 80. Egyenlő szárú, az alapja a BC.', show: sor('purple', 'b', 'AB² = 8² + 4² = 80,\nAC² = 4² + 8² = 80   ⟶   AB = AC') },
      { say: 'Az alap felezőpontja 3; 4. A magasság az A-ból ide fut, a hossza gyök 36 plusz 36, vagyis gyök 72. Az alap gyök 16 plusz 16, vagyis gyök 32.',
        show: [cs('a', { mutat: ['m'] }), sor('red', 'c', `${pt('F', 3, 4)},   AF = √72,   BC = √32`)] },
      { say: 'A terület gyök 32-szer gyök 72 fele. Gyök 2304 az 48, a fele 24.', show: sor('green', 'c', `T = ${tort('√32 · √72', 2)} = ${tort(48, 2)} = 24`) },
      { say: 'A C csúcs az 1; 6, a terület 24 területegység.', show: telj(valasz(`<b>${pt('C', 1, 6)}</b>,      T = <b>24</b> területegység`)) },
      { say: 'Ellenőrzés: a három csúcs átlaga tényleg az 1; 2. Itt is jobb gyökökkel számolni, a kerekítés csak a végén jön.', show: telj(ELL(`${kk(tort('−3 + 5 + 1', 3), tort('−2 + 2 + 6', 3))} = ${kk(1, 2)}`)) },
    ] },
    // 19
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Mindig készíts vázlatot. Megmutatja, mit számolj ki, de nem helyettesíti a számolást.', show: sor('blue', '1', 'vázlat ⟶ képlet ⟶ behelyettesítés ⟶ ellenőrzés az ábrán') },
      { say: 'Tükrözésnél és felezésnél az első kérdés: melyik pont van középen?', show: sor('purple', '2', 'tükrözés, felezés: <b>melyik pont van középen?</b>') },
      { say: 'Igazolásnál pontos értékkel, gyökkel vagy négyzettel dolgozz, és írd le a következtetést is!', show: sor('green', '3', 'igazolás: √50 = √50, nem 7,07 ≈ 7,07;   és a zárómondat: 1 pont') },
      { say: 'További gyakorlásra: ilyen részfeladat van 2021 és 2022 októberében és 2026 májusában is, ezeket más videókban már megoldottuk. A kör egyenletéhez tartozó távolságos feladat pedig a 13.4-es videóban jön.',
        show: sor('amber', '📚', '2021. okt. 16. a) (12.1),   2022. okt. 18. d) (11.7),   2026. máj. 15. d) (8.1),\n2021. okt. 11. (13.4)') },
    ] },
    // 20
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, nyolc feladat! Jöjjön a házi kihívás: egy négyzet két szemközti csúcsa az A 1; 2 és a C 7; 6. Mekkora a területe, és hol van a másik két csúcsa?',
        show: [GR('h', FH, 'az A(1; 2) és a C(7; 6) pont, köztük a négyzet átlója', 460), { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Egy négyzet két szemközti csúcsa A(1; 2) és C(7; 6).\nMekkora a területe?\nHol van a másik két csúcsa?' }] },
      { say: 'Segítség: az átló felezőpontjából indulj, és forgasd el a fél átlót 90 fokkal! Csere és előjelváltás, ahogy a vektoroknál tanultad.', show: telj(jegyzet('Tipp: az AC felezőpontjából a fél átló 90°-os elforgatottja visz a csúcsokba.')) },
      { say: 'A következő videóban az egyenes egyenlete jön. Ügyes voltál, szia!', show: telj(eredmeny('Megvan a távolság és a felezőpont! 💪')) },
    ] },
  ],
};
