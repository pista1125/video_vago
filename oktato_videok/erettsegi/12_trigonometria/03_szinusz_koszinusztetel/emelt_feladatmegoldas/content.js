// Érettségi · Emelt szint · 12. Trigonometria · 12.3 Szinusztétel, koszinusztétel, terület · EMELT SZINTŰ FELADATMEGOLDÁS
// Öt hivatalos (OH) emelt szintű feladat: 2026. máj. 4. a), b), 2021. okt. 4. b), 2020. máj. 7. a), 2025. máj. 3. b), 2021. máj. 2. a) – összesen 37 pont
// (a pontozás a javítási-értékelési útmutatókból); két gyakorló feladat: szögfelező területtel, bizonyítás koszinusztétellel. Fejtörő (a paralelogramma átlói) és házi: saját.
// Csak visszautalás (24. dia): 2024. okt. 4. a) – 6.3 E; 2024. okt. 4. b), 6. a) – 11.7 E; 2026. okt. 3. b) – 11.3 E; 2020. okt. 9. b) – 11.6 E; 2022. okt. 6. a) – 7.2 E.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 25. Ábrák: ../abrak123.js.
const { lev, indok, sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const H = require('../abrak123');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const NW = (x) => `<span style="display:inline-block;width:0;white-space:nowrap">${x}</span>`;   // a jobb oldal ne törjön két sorba
const GR = (id, svg, leiras, w = 600) => ({ ...A.abra(id, svg, leiras), bal: true, w });
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const OTLET = (html) => sor('amber', '💡', html);
const { sok, csucs, old, szog, ker, sz, seged, der, r } = H;

// 1. derékszögű háromszög belső D ponttal (65, 39, 52; 35, 40, 120°)
const P1 = { ...H.sss(52, 39, 65), D: H.sss(40, 35, 65).C };
const F1 = H.rajz({ sz: 660, hmax: 450, pontok: P1, e: [sok('A B C', 'none'), r('t', [sok('A D B C', 'sarga', { c: 'sarga', op: 0.8 })]), r('d', [sok('A B D', 'kek', { op: 0.8 })]), sz('A D', 'kek'), sz('B D', 'kek'), der('A C B'),
  old('A C', '39', 'kek', { o: 28 }), old('A D', '35', 'kek', { o: 0, d: [14, 26], m: 34 }), old('B D', '40', 'kek', { o: 0, d: [-14, 26], m: 34 }), szog('A D B', '120°', 'kek', { ivr: 30, tav: 16, m: 30 }),
  old('A B', '65', 'piros', { o: 32 }), ker('A B'), r('bc', [{ t: 'sz', p: 'B C', c: 'zold', w: 9 }, old('B C', '52', 'zold', { o: 28 })]), { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }, { t: 'pt', p: 'D', d: [0, -26], m: 34 }] });
// 2. AB = AC = 130, BC = 100, T(BCD) = 2000
const P2 = { B: [0, 0], C: [100, 0], A: [50, 120], F: [50, 0], D: [50 / 3, 40], E: [50 / 3, 0] };
const F2 = H.rajz({ sz: 560, hmax: 480, pontok: P2, kozep: [50, 45], e: [sok('A B C', 'szurke'), r('t', [sok('B C D', 'sarga', { op: 0.9 })]), sz('C D', 'piros', { w: 7 }), old('A C', '130', 'kek'), { t: 'tx', at: [24, 0], s: '100', c: 'kek', d: [0, 36], m: 38 }, old('A B', '130', 'kek', { o: 34 }),
  r('m', [seged('A F'), der('A F C'), { t: 'pt', p: 'F', d: [0, 32], m: 32 }]), r('be', [szog('C B A', 'β', 'lila', { ivr: 36, tav: 14 })]), old('C D', '?', 'piros', { o: 0, d: [16, -26], m: 42 }), csucs('A B C D')] });
// 3. húrnégyszög
const P3 = { A: [0, 0], B: [20, 0], C: [20 + 18 * Math.cos(110 * Math.PI / 180), 18 * Math.sin(110 * Math.PI / 180)] };
{ const f = Math.atan2(P3.C[1], P3.C[0]) * 180 / Math.PI; P3.D = H.pol([0, 0], f + 50, 21.857 * Math.sin(20 * Math.PI / 180) / Math.sin(110 * Math.PI / 180)); P3.O = H.koreirt(P3.A, P3.B, P3.C); }
const F3 = H.rajz({ sz: 600, hmax: 500, pad: 44, pontok: P3, kozep: P3.O, e: [{ t: 'kor', o: 'O', sug: Math.hypot(P3.O[0], P3.O[1]), c: 'szurke', w: 4 }, r('h1', [sok('A B C', 'kek', { op: 0.8 })]), r('h2', [sok('A C D', 'sarga', { op: 0.8 })]), sok('A B C D', 'none'), sz('A C', 'zold', { w: 5 }),
  old('A B', '20', 'kek', { o: 0, d: [0, -24] }), old('B C', '18', 'kek', { o: 0, d: [-30, -4] }), szog('A B C', '70°', 'kek', { ivr: 38, tav: 22, m: 30 }), szog('C A D', '50°', 'sarga', { ivr: 40, tav: 26, m: 30 }),
  r('de', [szog('A D C', '110°', 'lila', { ivr: 30, tav: 18, m: 28 })]), r('ga', [szog('A C D', '20°', 'lila', { ivr: 58, tav: 58, m: 26 })]), ker('C D'), { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }, { t: 'pt', p: 'D' }] });
// 4. négyszög: AB = 18, AD = 15, AC = 20, A: 90°, B: 70°
const P4 = { A: [0, 0], B: [18, 0], C: H.pol([0, 0], 52.25, 20), D: [0, 15] };
const F4 = H.rajz({ sz: 600, hmax: 540, pontok: P4, e: [r('h1', [sok('A B C', 'kek', { op: 0.8 })]), r('h2', [sok('A C D', 'sarga', { op: 0.8 })]), sok('A B C D', 'none'), sz('A C', 'kek', { w: 5 }), der('B A D', { s: 20 }), old('A B', '18'), old('A D', '15', 'kek', { o: 34 }), old('A C', '20', 'kek', { o: 0, d: [26, 16] }),
  szog('A B C', '70°', 'kek', { ivr: 40, tav: 26, m: 30 }), r('g', [szog('A C B', '57,75°', 'lila', { ivr: 40, tav: 52, m: 26 })]), r('al', [szog('B A C', '52,25°', 'lila', { ivr: 62, tav: 32, m: 26 })]), r('de', [szog('C A D', '37,75°', 'zold', { ivr: 84, tav: 44, m: 26 })]),
  r('bc', [{ t: 'sz', p: 'B C', c: 'piros', w: 9 }]), r('cd', [{ t: 'sz', p: 'C D', c: 'piros', w: 9 }]), csucs('A B C D')] });
// 5. négyszög: AB = 50, BC = 60, CD = 70, A = C = 100,3°
const P5 = { A: [0, 0], B: [50, 0], D: H.pol([0, 0], 100.3, 78.13) };
{ const f = Math.atan2(P5.D[1], P5.D[0] - 50) * 180 / Math.PI, BD = Math.hypot(P5.D[0] - 50, P5.D[1]), g = Math.acos((60 * 60 + BD * BD - 70 * 70) / (2 * 60 * BD)) * 180 / Math.PI; P5.C = H.pol(P5.B, f - g, 60); }
const F5 = H.rajz({ sz: 600, hmax: 560, pontok: P5, e: [r('h1', [sok('B C D', 'kek', { op: 0.8 })]), r('h2', [sok('A B D', 'sarga', { op: 0.8 })]), sok('A B C D', 'none'), r('bd', [seged('B D', 'piros', { w: 5 }), old('B D', '100', 'piros', { o: 0, d: [30, -20], m: 34 })]),
  old('A B', '50'), old('B C', '60', 'kek', { o: 36 }), old('C D', '70', 'kek', { o: 34 }), szog('B A D', '100,3°', 'kek', { ivr: 32, tav: 30, m: 28 }), szog('B C D', '100,3°', 'kek', { ivr: 32, tav: 34, m: 28 }),
  r('e', [szog('A D B', 'ε', 'lila', { ivr: 60, tav: 16 })]), r('b', [szog('A B D', '', 'lila', { ivr: 34 })]), csucs('A B C D')] });
// 6. szögfelező: 10, 15, 120°
const P6 = H.sss(15, 10, Math.sqrt(475)); P6.P = [P6.B[0] * 0.4, 0];
const F6 = H.rajz({ sz: 660, hmax: 420, pontok: P6, e: [r('h', [sok('A P C', 'kek', { op: 0.8 }), sok('P B C', 'sarga', { op: 0.8 })]), sok('A B C', 'none'), old('A C', '10', 'kek', { o: 30 }), old('B C', '15', 'kek', { o: 30 }), sz('C P', 'piros', { w: 7 }), old('C P', 'f', 'piros', { o: 0, d: [24, 34], m: 44 }),
  szog('A C P', '60°', 'kek', { ivr: 36, tav: 20, m: 28 }), szog('P C B', '60°', 'sarga', { ivr: 36, tav: 20, m: 28 }), csucs('A B C P', { P: { d: [0, 32] } })] });
// 7. általános háromszög
const F7 = H.rajz({ sz: 560, hmax: 420, pontok: H.sss(6.4, 5.2, 7.4), e: [sok('A B C', 'lila', { op: 0.6 }), old('B C', 'a', 'kek', { m: 44 }), old('A C', 'b', 'zold', { m: 44 }), old('A B', 'c', 'szurke', { m: 44 }), szog('B A C', 'α', 'kek'), szog('A B C', 'β', 'zold'), csucs('A B C')] });
// a paralelogramma átlói
const P8 = { A: [0, 0], B: [9, 0], D: H.pol([0, 0], Math.acos(66 / 126) * 180 / Math.PI, 7) }; P8.C = [P8.D[0] + 9, P8.D[1]];
const F8 = H.rajz({ sz: 640, hmax: 440, pontok: P8, e: [sok('A B C D', 'szurke'), sz('B D', 'kek', { w: 5 }), r('f', [{ t: 'sz', p: 'A C', c: 'piros', w: 7, huz: true }]), old('A B', '9'), old('A D', '7', 'kek', { o: 28 }), old('B C', '7', 'kek', { o: 28 }), { t: 'tx', at: H.pol(P8.D, -50, 2), s: '8', c: 'kek', d: [26, -8], m: 38 },
  szog('B A D', '', 'lila', { ivr: 34 }), { t: 'tx', at: 'A', s: 'α', c: 'lila', d: [52, -50], m: 34 }, r('f', [szog('A B C', '', 'lila', { ivr: 26 }), { t: 'tx', at: 'B', s: '180° − α', c: 'lila', d: [-62, 34], m: 28 }]), csucs('A B C D')] });

module.exports = {
  id: 'erettsegi_12_3_emelt_szinusz_koszinusztetel_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 12. Trigonometria',
  lesson: 'Szinusztétel, koszinusztétel, terület – emelt feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban bebizonyítottuk a szinusztételt és a koszinusztételt. Most öt emelt szintű érettségi feladat jön, 37 pontért, és két gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy paralelogramma oldalai 7 és 9 centisek, az egyik átlója 8 centi. Mekkora a másik átlója? Szöget nem árulok el, és számológép sem kell.',
      show: [{ t: 'iras', text: 'oldalak: 7 és 9, egyik átló: 8', at: 0.25 }, { t: 'jel', text: '?', at: 0.7 }] },
    { say: 'A végén megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz egy konkáv négyszög, egy kerítés, egy húrnégyszög, két általános négyszög, egy szögfelező és egy bizonyítás.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Konkáv négyszög, kerítés', szo: 'konkáv' }, { html: 'Húrnégyszög', szo: 'húrnégyszög' },
        { html: 'Általános négyszögek', szo: 'általános' }, { html: 'Szögfelező, bizonyítás', szo: 'szögfelező' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 12.3', title: 'Szinusztétel, koszinusztétel, terület – emelt feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Konkáv négyszög a derékszögű háromszögben', steps: [
      KARTYA('Az első feladat 2026 májusából, 7 pontért. Az ABC derékszögű háromszög egy belső D pontjából az AB átfogó 120 fokos szög alatt látszik. AD 35, BD 40 és AC 39 centi. Igazold, hogy az átfogó 65 centi, és határozd meg az ADBC konkáv négyszög területét!',
        1, 2, '2026. május · 4. a), b)', 7, 'Az ábrán látható ABC derékszögű háromszög egy belső D pontjából az AB átfogó 120°-os szög alatt látszik. AD = 35 cm, BD = 40 cm és AC = 39 cm hosszú.\na) Igazolja, hogy az AB átfogó hossza 65 cm!   (2 pont)\nb) Határozza meg az ADBC konkáv négyszög területét!   (5 pont)'),
      { say: 'Az „120 fok alatt látszik” azt jelenti: az ADB szög 120 fokos. A konkáv négyszög pedig a nagy háromszög mínusz a kicsi.', show: OTLET('ADB∠ = 120°;   T<sub>ADBC</sub> = T<sub>ABC</sub> − T<sub>ABD</sub>') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: az AB átfogó', steps: [
      { say: 'Az ABD háromszögben két oldal és a közbezárt szög van: koszinusztétel. A koszinusz 120 mínusz 0,5, így 1225 plusz 1600 plusz 1400, az 4225.',
        show: [GR('f', F1, 'derékszögű háromszög belső D ponttal, az ADB szög 120 fok', 660), cs('f', { mutat: ['d', 'ker'] }), telj(lev(N('AB'), NW(`${N(35)} + ${N(40)} − 2 · 35 · 40 · cos 120°`))), telj(lev('', NW('1225 + 1600 + 1400 = 4225'), '√   (AB &gt; 0)'))] },
      { say: 'A gyöke pontosan 65. Az a) részt igazoltuk.', show: telj(lev('AB', '<b>65 cm</b>  ✓')) },
    ] },
    // 4
    { kicker: '1. feladat', title: '1. megoldás: a terület', steps: [
      { say: 'A derékszögű háromszög másik befogója Pitagorasszal: 65 négyzet mínusz 39 négyzet, az 2704. A gyöke 52.', show: [GR('f', F1, 'derékszögű háromszög belső D ponttal, az ADB szög 120 fok', 660), cs('f', { mutat: ['d', 'ker', 'bc'] }), lev(N('BC'), NW(`${N(65)} − ${N(39)}`)), lev(N('BC'), '2704', '√   (BC &gt; 0)'), lev('BC', '52 cm')] },
      { say: 'A nagy háromszög területe 39-szer 52 per 2, az 1014.', show: lev('T<sub>ABC</sub>', NW(`${tort('39 · 52', 2)} = 1014`), null, { uj: true }) },
      { say: 'A kis háromszög területe 35-ször 40-szer szinusz 120, per 2, körülbelül 606,2.', show: lev('T<sub>ABD</sub>', NW(`${tort('35 · 40 · sin 120°', 2)} ≈ 606,2`)) },
      { say: 'A különbség körülbelül 407,8 négyzetcenti.', show: [cs('f', { mutat: ['t'] }), telj(valasz('T<sub>ADBC</sub> = 1014 − 606,2 ≈ <b>407,8 cm²</b>'))] },
      { say: 'Az a) rész 2 pont, a b) rész öt lépése 1-1. A tipikus hiba az a) részben: a 65-öt felhasználják a bizonyításban. Azt éppen most kell megkapnod!',
        show: [telj(pontok('a) koszinusztétel: 1 + 65: 1      b) BC felírás, 52, 1014, 606,2, különbség: 1-1')), telj(jegyzet('„Igazolja”: a 65-öt <b>nem</b> használhatod fel, ki kell jönnie!'))] },
    ] },
    // 5
    { kicker: '2. feladat', title: 'A kerítés hossza', steps: [
      KARTYA('A második feladat 2021 októberéből. Egy háromszög alakú területen AB és AC 130 méter, BC 100 méter. Az egyenes CD kerítés úgy osztja ketté, hogy a BCD háromszög területe 2000 négyzetméter, és a D az AB oldalon van. Milyen hosszú a kerítés?',
        2, 2, '2021. október · 4. b)', 7, 'A konferencia épülete egy háromszög alakú területen van. Ha a háromszög csúcsai A, B és C, akkor AB = AC = 130 méter, és BC = 100 méter. A háromszög alakú területet kettéosztja az egyenes CD kerítés úgy, hogy a BCD háromszög alakú rész területe 2000 m². (D az AB oldalon van.)\nb) Milyen hosszú a CD kerítés?'),
      { say: 'A terv: a B-nél lévő szög, abból a terület segítségével BD, végül koszinusztétellel CD.', show: OTLET('β ⟶ (terület) BD ⟶ (koszinusztétel) CD') },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: a B szög és a BD szakasz', steps: [
      { say: 'Az egyenlő szárú háromszög magassága felezi az alapot. Az ABF derékszögű háromszögben koszinusz béta 50 per 130, vagyis 5 tizenharmad. A szög 67,4 fok.',
        show: [GR('f', F2, 'egyenlő szárú háromszög, a BCD rész kiemelve', 540), cs('f', { mutat: ['m', 'be'] }), lev('cos β', `${tort(50, 130)} = ${tort(5, 13)}`, 'visszakeresés'), lev('β', '67,4°', null, { jel: '≈' })] },
      { say: 'A magasság Pitagorasszal 120, ezért szinusz béta 120 per 130, vagyis 12 tizenharmad.', show: lev('sin β', `${tort(120, 130)} = ${tort(12, 13)}`) },
      { say: 'A BCD háromszög területe BD-szer 100-szor szinusz béta, per 2, és ez 2000. Szorzunk 2-vel, és osztunk 100-zal: BD-szer 12 tizenharmad egyenlő 40.',
        show: [cs('f', { mutat: ['t'] }), lev(tort('BD · 100 · sin β', 2), '2000', '· 2,  : 100', { uj: true }), lev(`BD · ${tort(12, 13)}`, '40', `: ${tort(12, 13)}`)] },
      { say: 'Ebből BD 130 harmad, körülbelül 43,3 méter.', show: lev('BD', `${tort(130, 3)} ≈ 43,3 m`) },
    ] },
    // 7
    { kicker: '2. feladat', title: '2. megoldás: a CD kerítés', steps: [
      { say: 'Végül koszinusztétel a BCD háromszögben. A koszinusz béta 5 tizenharmad.', show: lev(N('CD'), NW(`(${tort(130, 3)})<sup>2</sup> + ${N(100)} − 2 · ${tort(130, 3)} · 100 · ${tort(5, 13)}`)) },
      { say: 'Ez körülbelül 8544,4. Gyököt vonunk.', show: lev(N('CD'), '8544,4', '√   (CD &gt; 0)', { jel: '≈' }) },
      { say: 'A kerítés körülbelül 92,4 méter hosszú.', show: valasz('CD ≈ <b>92,4 m</b>') },
      { say: 'Ellenőrzés szögek nélkül: a nagy háromszög területe 6000, a BCD ennek a harmada, tehát a magassága is harmad, 40 méter. A talppont B-től 50 harmad, C-től 250 harmad. Pitagorasszal ugyanaz jön ki.',
        show: [telj(ELL(`√(40² + (250/3)²) ≈ 92,4 ✓   (a magasság harmada: 40 m)`)), telj(pontok('ábra 1 + cos β 1 + β 1 + területképlet 1 + BD 1 + koszinusztétel 1 + CD 1'))] },
    ] },
    // 8
    { kicker: '3. feladat', title: 'A húrnégyszög oldala és területe', steps: [
      KARTYA('A harmadik feladat 2020 májusából. Az ABCD húrnégyszögben AB 20, BC 18, az ABC szög 70 fok, a CAD szög 50 fok. Milyen hosszú a CD oldal, és mekkora a húrnégyszög területe?',
        3, 2, '2020. május · 7. a)', 7, 'Az ABCD húrnégyszögben AB = 20, BC = 18, ABC∠ = 70°, CAD∠ = 50°.\na) Milyen hosszú a CD oldal, és mekkora a húrnégyszög területe?'),
      { say: 'Az AC átló a kulcs: az ABC háromszögből megvan. A „húrnégyszög” szó pedig egy ingyen szöget ad: a B-vel szemközti szög 110 fok.', show: OTLET('AC az ABC△-ből;   húrnégyszög ⟶ D-nél 180° − 70° = 110°') },
    ] },
    // 9
      { kicker: '3. feladat', title: '3. megoldás: a CD oldal', steps: [
      { say: 'Az ABC háromszögben koszinusztétellel AC négyzet 400 plusz 324, mínusz 720 koszinusz 70, körülbelül 477,7. Gyököt vonunk: AC körülbelül 21,86.',
        show: [GR('f', F3, 'ABCD húrnégyszög a köré írt körrel és az AC átlóval', 580), cs('f', { mutat: ['h1'] }), lev(N('AC'), NW(`${N(20)} + ${N(18)} − 2 · 20 · 18 · cos 70°`)), lev(N('AC'), '477,7', '√   (AC &gt; 0)', { jel: '≈' }), lev('AC', '21,86', null, { jel: '≈' })] },
      { say: 'Az ACD háromszögben a D-nél 110 fok van, az AC-vel szemben: teljes pár! CD az 50 fokkal van szemben. A szinusztételből szinusz 50-nel szorozva CD körülbelül 17,82.',
        show: [cs('f', { mutat: ['h2', 'de', 'ker'] }), lev(tort('CD', 'sin 50°'), tort('21,86', 'sin 110°'), '· sin 50°', { uj: true }), lev('CD', NW(`${tort('21,86 · sin 50°', 'sin 110°')} ≈ <b>17,82</b>`))] },
    ] },
    // 10
    { kicker: '3. feladat', title: '3. megoldás: a terület', steps: [
      { say: 'A terület két háromszög. Az ACD-ben a C-nél 180 mínusz 50 mínusz 110, vagyis 20 fok van.', show: [GR('f', F3, 'ABCD húrnégyszög a köré írt körrel és az AC átlóval', 580), cs('f', { mutat: ['h1', 'h2', 'de', 'ker', 'ga'] }), sor('amber', '•', 'ACD∠ = 180° − 50° − 110° = 20°'), lev('T<sub>ABC</sub>', NW(`${tort('20 · 18 · sin 70°', 2)} ≈ 169,1`)), lev('T<sub>ACD</sub>', NW(`${tort('21,86 · 17,82 · sin 20°', 2)} ≈ 66,6`))] },
      { say: '169,1 plusz 66,6, körülbelül 235,7 területegység. Mértékegység itt nincs, mert a feladat sem adott.', show: telj(valasz('CD ≈ <b>17,82</b>,   T ≈ 169,1 + 66,6 = <b>235,7</b>')) },
      { say: 'A pontozás: AC 2 pont, a 110 fok 1, CD 2, a terület 2 pont. Írd oda, miért 110 fok: a húrnégyszög szemközti szögeinek összege 180.', show: telj(pontok('AC: 1 + 1   110°: 1   CD: 1 + 1   terület: 2')) },
    ] },
    // 11
    { kicker: '4. feladat', title: 'Négyszög két hiányzó oldala', steps: [
      KARTYA('A negyedik feladat 2025 májusából. Az ABCD négyszögben AB 18, AD 15, az AC átló 20 centi. A DAB szög 90, az ABC szög 70 fok. Határozd meg a BC és a CD oldal hosszát!',
        4, 2, '2025. május · 3. b)', 7, 'Az ABCD négyszög oldalai, átlói és szögei közül ismertek a következők: AB = 18 cm, AD = 15 cm, AC = 20 cm, DAB∠ = 90°, ABC∠ = 70°.\nb) Határozza meg a négyszög BC és CD oldalának hosszát!'),
      { say: 'Az ABC háromszögben van teljes pár: AC 20 centi és a 70 fok. Innen indulunk, és a 90 fokos szöget az átló két részre vágja.', show: OTLET('teljes pár: AC = 20 ⟷ 70°;   DAC∠ = 90° − CAB∠') },
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás: a szögek', steps: [
      { say: 'Az AB oldal, a 18, a C-nél lévő szöggel van szemben. A szinusztétel: szinusz gamma per 18 egyenlő szinusz 70 per 20. Szorzunk 18-cal: szinusz gamma körülbelül 0,8457.',
        show: [GR('f', F4, 'ABCD négyszög az AC átlóval, az A-nál derékszög, a B-nél 70 fok'), cs('f', { mutat: ['h1'] }), lev(tort('sin γ', 18), tort('sin 70°', 20), '· 18'), lev('sin γ', '0,8457', 'visszakeresés', { jel: '≈' })] },
      { say: 'Gamma körülbelül 57,75 fok. Tompaszög nem lehet, mert a 18 rövidebb a 20-nál, és rövidebb oldallal szemben kisebb szög van.',
        show: [cs('f', { mutat: ['g'] }), lev('γ', '57,75°', 'nem tompa: 18 &lt; 20', { jel: '≈' })] },
      { say: 'Az A-nál az ABC háromszögben 180 mínusz 70 mínusz 57,75, vagyis 52,25 fok van.', show: [cs('f', { mutat: ['al'] }), sor('blue', '•', 'CAB∠ = 180° − 70° − 57,75° = 52,25°')] },
      { say: 'A maradék a derékszögből 37,75 fok.', show: [cs('f', { mutat: ['h2', 'de'] }), sor('green', '•', 'DAC∠ = 90° − 52,25° = 37,75°')] },
    ] },
    // 13
    { kicker: '4. feladat', title: '4. megoldás: a két oldal', steps: [
      { say: 'BC koszinusztétellel az ABC háromszögből: 400 plusz 324, mínusz 720 koszinusz 52,25, körülbelül 283,2. Gyököt vonunk: BC 16,83 centi.', show: [lev(N('BC'), NW(`${N(20)} + ${N(18)} − 2 · 20 · 18 · cos 52,25°`)), lev(N('BC'), '283,2', '√   (BC &gt; 0)', { jel: '≈' }), lev('BC', '16,83 cm', null, { jel: '≈' })] },
      { say: 'CD az ACD háromszögből: 400 plusz 225, mínusz 600 koszinusz 37,75, körülbelül 150,6. Gyököt vonunk: CD 12,27 centi.', show: [lev(N('CD'), NW(`${N(20)} + ${N(15)} − 2 · 20 · 15 · cos 37,75°`), null, { uj: true }), lev(N('CD'), '150,6', '√   (CD &gt; 0)', { jel: '≈' }), lev('CD', '12,27 cm', null, { jel: '≈' })] },
      { say: 'A két oldal tehát 16,83 és 12,27 centi.', show: valasz('BC ≈ <b>16,83 cm</b>,   CD ≈ <b>12,27 cm</b>') },
      { say: 'BC szinusztétellel is kijön: 20-szor szinusz 52,25, per szinusz 70, szintén 16,83.', show: ELL(`BC = ${tort('20 · sin 52,25°', 'sin 70°')} ≈ 16,83 ✓`) },
      { say: 'Ez 7 pont, minden lépés 1. A tompaszög kizárása is a pontozás része, ezért ne hagyd ki az indoklást!', show: pontok('szinusztétel, γ, CAB∠, DAC∠, BC felírása, BC, CD: 1-1') },
    ] },
    // 14
    { kicker: '5. feladat', title: 'Négyszög területe hiányzó oldallal', steps: [
      KARTYA('Az ötödik feladat 2021 májusából, 9 pontért. Az ABCD konvex négyszögben AB 50, BC 60, CD 70 méter, a BAD és a BCD szög is 100,3 fok. Számítsd ki a négyszög területét!',
        5, 3, '2021. május · 2. a)', 9, 'Az ABCD konvex négyszögben AB = 50 m, BC = 60 m, CD = 70 m, továbbá BAD∠ = BCD∠ = 100,3°.\na) Számítsa ki a négyszög területét!'),
      { say: 'Melyik átló? A BD! A C-nél két oldal és a közbezárt szög van, onnan elindulhatsz. Az AC átló kettévágná az ismert szögeket.', show: OTLET('a <b>BD</b> átló: a BCD△-ben két oldal és a közbezárt szög') },
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás: a BCD háromszög', steps: [
      { say: 'A BCD háromszög területe rögtön megvan: 60-szor 70-szer szinusz 100,3, per 2, körülbelül 2066 négyzetméter.',
        show: [GR('f', F5, 'ABCD négyszög a BD átlóval, az A-nál és a C-nél 100,3 fok'), cs('f', { mutat: ['h1'] }), lev('T<sub>BCD</sub>', NW(`${tort('60 · 70 · sin 100,3°', 2)} ≈ 2066 m²`))] },
      { say: 'A BD átló koszinusztétellel: 3600 plusz 4900, mínusz 8400 koszinusz 100,3. A koszinusz negatív, így hozzáadunk: körülbelül 10 002. A gyöke, BD körülbelül 100 méter.',
        show: [cs('f', { mutat: ['bd'] }), lev(N('BD'), NW(`${N(60)} + ${N(70)} − 2 · 60 · 70 · cos 100,3°`), null, { uj: true }), lev(N('BD'), '10 002', '√   (BD &gt; 0)', { jel: '≈' }), lev('BD', '100 m', null, { jel: '≈' })] },
      { say: 'Az ABD háromszögben most van teljes pár: 100 méter és 100,3 fok. Az AB-vel, az 50-nel szemközti szög legyen epszilon. A szinusztételt 50-nel szorozzuk: szinusz epszilon 0,4919, epszilon 29,5 fok. Tompa nem lehet, mert egy tompaszög már van.',
        show: [cs('f', { mutat: ['h2', 'e'] }), lev(tort('sin ε', 50), tort('sin 100,3°', 100), '· 50', { uj: true }), lev('sin ε', '0,4919', 'visszakeresés', { jel: '≈' }), lev('ε', '29,5°', null, { jel: '≈' })] },
      { say: 'A B-nél a maradék: 180 mínusz 100,3 mínusz 29,5, vagyis 50,2 fok.', show: [cs('f', { mutat: ['b'] }), sor('amber', '•', 'ABD∠ = 180° − 100,3° − 29,5° = 50,2°')] },
    ] },
    // 16
    { kicker: '5. feladat', title: '5. megoldás: a teljes terület', steps: [
      { say: 'Az ABD háromszög területe 50-szer 100-szor szinusz 50,2, per 2, körülbelül 1921 négyzetméter.', show: [lev('T<sub>ABD</sub>', NW(`${tort('50 · 100 · sin 50,2°', 2)} ≈ 1921 m²`))] },
      { say: 'A kettő együtt 3987 négyzetméter.', show: valasz('T ≈ 2066 + 1921 = <b>3987 m²</b>') },
      { say: 'Ez 9 pont: az ábra 1, minden további lépés 1-1.', show: pontok('ábra, 2066, koszinusztétel, BD, szinusztétel, ε, 50,2°, 1921, összeg: 1-1') },
      { say: 'A tipikus hiba: két egyenlő szemközti szög láttán paralelogrammának nézik. De az oldalak 60 és 50, ez nem az!', show: jegyzet('Két egyenlő szemközti szög még <b>nem</b> paralelogramma!') },
    ] },
    // 17
    { kicker: '5. feladat', title: '5. megoldás: másik út az ABD háromszögre', steps: [
      { say: 'Van másik út is: az ismeretlen AD legyen x! A koszinusztételt a BD-re írjuk fel az ABD háromszögben.', show: lev(N(100), NW(`${N(50)} + ${N('x')} − 2 · 50 · x · cos 100,3°`)) },
      { say: 'Kiszámoljuk az együtthatót, és kivonunk 10 000-et. Másodfokú egyenletet kapunk: 0 egyenlő x négyzet plusz 17,88x mínusz 7500.', show: [lev('10 000', NW(`2500 + ${N('x')} + 17,88x`), '− 10 000', { jel: '≈' }), lev('0', NW(`${N('x')} + 17,88x − 7500`), 'megoldóképlet', { jel: '≈' })] },
      { say: 'A távolság pozitív, ezért csak a plusz előjel jó: x körülbelül 78,1 méter.', show: lev('x', NW(`${tort('−17,88 + √(17,88<sup>2</sup> + 30 000)', 2)} ≈ 78,1`), null, { jel: '≈' }) },
      { say: 'A terület innen 50-szer 78,1-szer szinusz 100,3, per 2, ugyanúgy 1921 négyzetméter.', show: [lev('T<sub>ABD</sub>', NW(`${tort('50 · 78,1 · sin 100,3°', 2)} ≈ 1921 m²  ✓`), null, { uj: true })] },
    ] },
    // 18
    { kicker: '6. feladat', title: 'A szögfelező hossza', steps: [
      KARTYA('A hatodik egy gyakorló feladat. Egy háromszög két oldala 10 és 15 centi, a közbezárt szögük 120 fok. Milyen hosszú a 120 fokos szög szögfelezőjének a háromszögbe eső szakasza? Pontos értéket kérek.',
        6, 3, 'Gyakorló feladat', undefined, 'Egy háromszög két oldala 10 cm és 15 cm hosszú, a közbezárt szögük 120°. Milyen hosszú a 120°-os szög szögfelezőjének a háromszögbe eső szakasza? Pontos értéket adj meg!'),
      { say: 'A szögfelező két háromszögre bontja a területet. Írd fel a területet kétféleképpen! Az ismeretlen f mindkét kis háromszögnek oldala.', show: OTLET('nagy terület = a két kis háromszög területe együtt') },
    ] },
    // 19
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'A szögfelező 60 és 60 fokra vágja a szöget.', show: [GR('f', F6, 'háromszög 10 és 15 cm-es oldallal, köztük 120 fok, a szögfelező két háromszögre bontja', 660), cs('f', { mutat: ['h'] }), sor('blue', '•', 'T = T₁ + T₂,   a szögek: 120° = 60° + 60°')] },
      { say: 'A nagy háromszög: 10-szer 15-ször szinusz 120, per 2. A két kicsi: 10-szer f-szer szinusz 60, per 2, meg 15-ször f-szer szinusz 60, per 2.',
        show: telj(lev(tort('10 · 15 · sin 120°', 2), NW(`${tort('10 · f · sin 60°', 2)} + ${tort('15 · f · sin 60°', 2)}`), '· 2,  : sin 60°')) },
      { say: 'Szorzunk 2-vel, és osztunk szinusz 60-nal, ami ugyanannyi, mint szinusz 120. Marad: 150 egyenlő 25f.', show: [telj(lev('150', '10f + 15f', 'sin 120° = sin 60°')), telj(lev('150', '25f', ': 25'))] },
      { say: 'Osztunk 25-tel: a szögfelező pontosan 6 centi.', show: telj(valasz('f = <b>6 cm</b>')) },
      { say: 'Kerülőút is van: a harmadik oldal koszinusztétellel, a szögfelezőtétel a 11.2-es emelt videóból, aztán megint koszinusztétel. Jó, de háromszor ennyi munka.',
        show: telj(jegyzet('Terület kétféleképpen: a legrövidebb út, ha egy szakasz két háromszögben közös!')) },
    ] },
    // 20
    { kicker: '7. feladat', title: 'Bizonyítás koszinusztétellel', steps: [
      KARTYA('A hetedik is gyakorló feladat, egy bizonyítás. Egy háromszögben a szokásos jelölésekkel a-szor koszinusz alfa egyenlő b-szer koszinusz béta. Bizonyítsd be, hogy a háromszög egyenlő szárú vagy derékszögű!',
        7, 3, 'Gyakorló feladat', undefined, 'Egy háromszögben (a szokásos jelölésekkel)   a · cos α = b · cos β.\nBizonyítsd be, hogy a háromszög egyenlő szárú vagy derékszögű!'),
      { say: 'Az állítás oldalakról szól. Fejezd ki a két koszinuszt az oldalakkal, a koszinusztételből!', show: OTLET(`cos α = ${tort(`${N('b')} + ${N('c')} − ${N('a')}`, '2bc')},      cos β = ${tort(`${N('a')} + ${N('c')} − ${N('b')}`, '2ac')}`) },
    ] },
    // 21
    { kicker: '7. feladat', title: '7. megoldás: a feltétel átírása', steps: [
      { say: 'Induljunk ki a feltételből, és írjuk be a két koszinuszt!',
        show: [GR('f', F7, 'általános háromszög a szokásos jelölésekkel', 520), sor('blue', '•', 'feltétel:   a · cos α = b · cos β'), telj(lev(`a · ${tort(`${N('b')} + ${N('c')} − ${N('a')}`, '2bc')}`, `b · ${tort(`${N('a')} + ${N('c')} − ${N('b')}`, '2ac')}`, '· 2abc'))] },
      { say: 'Szorzunk 2abc-vel, ami pozitív. Így a négyzet és b négyzet kerül a zárójelek elé.', show: telj(lev(`${N('a')}(${N('b')} + ${N('c')} − ${N('a')})`, `${N('b')}(${N('a')} + ${N('c')} − ${N('b')})`, 'zárójelbontás')) },
    ] },
    // 22
    { kicker: '7. feladat', title: '7. megoldás: szorzattá alakítás', steps: [
      { say: 'Kibontjuk a zárójeleket. Az a négyzet b négyzet mindkét oldalon ott van, kivonjuk.', show: [lev(`${N('a')}${N('b')} + ${N('a')}${N('c')} − a<sup>4</sup>`, `${N('a')}${N('b')} + ${N('b')}${N('c')} − b<sup>4</sup>`, `− ${N('a')}${N('b')}`), lev(`${N('a')}${N('c')} − a<sup>4</sup>`, `${N('b')}${N('c')} − b<sup>4</sup>`, `+ a<sup>4</sup>,  − ${N('b')}${N('c')}`)] },
      { say: 'Rendezve: c négyzetszer a négyzet mínusz b négyzet egyenlő a a negyediken mínusz b a negyediken. A jobb oldal két négyzet különbsége, szorzattá alakítjuk.',
        show: [lev(`${N('c')}(${N('a')} − ${N('b')})`, 'a<sup>4</sup> − b<sup>4</sup>', 'szorzattá alakítás'), lev(`${N('c')}(${N('a')} − ${N('b')})`, `(${N('a')} − ${N('b')})(${N('a')} + ${N('b')})`, '− jobb oldal')] },
      { say: 'Ne ossz a négyzet mínusz b négyzettel, mert nulla is lehet! Vigyél mindent egy oldalra, és emeld ki a közös tényezőt!', show: lev(`(${N('a')} − ${N('b')})(${N('c')} − ${N('a')} − ${N('b')})`, '0') },
      { say: 'Egy szorzat akkor nulla, ha valamelyik tényezője nulla. Vagy a egyenlő b, a háromszög egyenlő szárú, vagy c négyzet egyenlő a négyzet plusz b négyzet, és a Pitagorasz-tétel megfordítása miatt derékszögű.',
        show: telj(valasz(`a = b (<b>egyenlő szárú</b>)   vagy   ${N('c')} = ${N('a')} + ${N('b')} (<b>derékszögű</b>) ✓`)) },
      { say: 'A tipikus hiba: leosztanak, és elveszik az egyenlő szárú eset. A fele bizonyítás hiányzik!', show: telj(jegyzet('Ismeretlennel csak akkor ossz, ha biztosan nem nulla!')) },
    ] },
    // 23
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a paralelogramma átlói', steps: [
      { say: 'És itt a videó eleji kérdés! Az oldalak 7 és 9, az egyik átló 8 centi. Írjuk fel erre a koszinusztételt: 64 egyenlő 49 plusz 81, mínusz 126 koszinusz alfa.',
        show: [GR('p', F8, 'paralelogramma 7 és 9 cm-es oldalakkal, az egyik átlója 8 cm', 640), lev(N(8), NW(`${N(7)} + ${N(9)} − 2 · 7 · 9 · cos α`))] },
      { say: 'A másik átlónál a szög 180 mínusz alfa. A koszinusza mínusz koszinusz alfa, ezért ott plusz lesz.', show: [cs('p', { mutat: ['f'] }), lev(N('f'), NW(`${N(7)} + ${N(9)} + 2 · 7 · 9 · cos α`))] },
      { say: 'Adjuk össze a két egyenletet! A koszinuszos tagok kiesnek: 64 plusz f négyzet egyenlő 2-szer 130, vagyis 260.', show: [lev(`${N(8)} + ${N('f')}`, `2 · (${N(7)} + ${N(9)})`, null, { uj: true }), lev(`64 + ${N('f')}`, '260', '− 64')] },
      { say: 'Kivonunk 64-et: f négyzet 196, tehát a másik átló pontosan 14 centi.', show: [lev(N('f'), '196', '√   (f &gt; 0)'), valasz('f = <b>14 cm</b>')] },
      { say: 'Ez egy szép tétel: a paralelogramma átlóinak négyzetösszege egyenlő a négy oldal négyzetösszegével.', show: telj(eredmeny(`${N('e')} + ${N('f')} = 2 · (${N('a')} + ${N('b')})`)) },
    ] },
    // 24
    { kicker: 'Vizsgatipp', title: 'Mire figyelj, és mit gyakorolj még?', steps: [
      { say: 'Négyszögnél az első döntés: melyik átló? Azt húzd be, amelyik nem vág ketté ismert szöget, és ahol két oldal és a közbezárt szög megvan.', show: sor('blue', '1', 'az átló ne vágjon ketté ismert szöget') },
      { say: 'Ha szinuszból számolsz szöget, mindig írd le, miért nem tompa, vagy számold végig mindkét esetet.', show: sor('purple', '2', 'szinuszból szög: indokold, miért nem tompa') },
      { say: 'Ha egy szakasz két háromszögben is szerepel, írd fel kétféleképpen: területtel vagy koszinusztétellel.', show: sor('green', '3', 'közös szakasz ⟶ írd fel kétféleképpen') },
      { say: 'A téma többi hivatalos feladata már szerepelt más videóban. A 120 fokos háromszög a 6.3-asban, a szimmetrikus trapéz a 11.3-asban, a negyedelőpontos feladat a 11.6-osban, a háromszög és a körív a 11.7-esben, a legelő területe pedig a 7.2-esben.',
        show: sor('indigo', '↺', '2024. okt. 4. a) – 6.3   ·   2026. okt. 3. b) – 11.3   ·   2020. okt. 9. b) – 11.6   ·<br>2024. okt. 4. b), 6. a) – 11.7   ·   2022. okt. 6. a) – 7.2   (emelt feladatvideók)') },
    ] },
    // 25
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás: egy paralelogramma oldalai 6 és 10 centisek, az egyik szöge 60 fok. Mekkorák az átlói, és mekkora szöget zárnak be egymással?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: 'Gyakorló feladat', html: 'Egy paralelogramma oldalai 6 cm és 10 cm hosszúak, az egyik szöge 60°.\nMekkorák az átlói, és mekkora szöget zárnak be egymással?' } },
      { say: 'Segítség: az átlók felezik egymást, ezért a fél átlók és egy oldal háromszögében minden oldal ismert. Ellenőrizd az átlókat a fejtörő tételével!', show: jegyzet('Tipp: a fél átlók és egy oldal háromszöge ⟶ három oldalból szög') },
      { say: 'Ezzel az emelt szintű háromszög-számítás is megvan. Ügyes voltál, szia!', show: eredmeny('Bármelyik négyszög szétszedhető! 💪') },
    ] },
  ],
};
