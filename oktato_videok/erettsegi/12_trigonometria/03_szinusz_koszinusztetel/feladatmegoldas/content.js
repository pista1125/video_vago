// Érettségi · 12. Trigonometria · 12.3 Szinusztétel, koszinusztétel, terület · FELADATMEGOLDÁS (középszint)
// Nyolc hivatalos (OH) középszintű feladat: 2026. okt. I. 7., 2026. máj. I. 9., 2025. máj. I. 5., 2023. okt. II. 14. a), b),
// 2022. okt. II. 14. b), 2024. okt. II. 15. a), b), 2021. máj. II. 14. b), 2025. máj. II. 14. b) – összesen 41 pont;
// a pontozás a javítási-értékelési útmutatókból. Fejtörő (az óra mutatói) és házi kihívás: saját. A tananyag példáit nem ismétli.
// Csak visszautalás: ugyanezen feladatok derékszögű háromszöges részei – 12.1 (2021. máj. 14. a), 2022. okt. 14. a), 2023. okt. 14. c), 2025. máj. 14. a)).
// További gyakorlásra (22. dia): 2020. máj. I. 10., 2022. okt. I. 10.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. Ábrák: ../abrak123.js.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const H = require('../abrak123');

const telj = (e) => ({ ...e, teljes: true });
const EGY = (s) => `<span style="display:inline-block;width:0;white-space:nowrap">${s}</span>`;   // hosszú jobb oldal egy sorban, az egyenlőségjelek maradnak egymás alatt
const N = (x) => `${x}<sup>2</sup>`;
const GR = (id, svg, leiras, w = 600) => ({ ...A.abra(id, svg, leiras), bal: true, w });
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const OTLET = (html) => sor('amber', '💡', html);
const { sok, csucs, old, szog, ker, sz, seged, der, r } = H;

// 1. 5, 8, 60°
const F1 = H.rajz({ pontok: H.sas(8, 5, 60), e: [sok('A B C'), old('C B', '8 cm'), old('C A', '5 cm', 'kek', { o: 48 }), old('A B', 'c = ?', 'piros', { o: 52 }), szog('B C A', '60°', 'kek', { ivr: 54 }), ker('A B'), csucs('A B C')] });
// 2. 6 cm, 45°, 70°
const F2 = H.rajz({ hmax: 440, pontok: H.aas(6, 45, 70), e: [sok('A B C'), old('A B', '6 cm'), old('B C', 'x = ?', 'piros', { o: 54 }), szog('B A C', '45°'), szog('A B C', '70°'), r('g', [szog('A C B', '65°', 'lila', { ivr: 42, tav: 18 })]), ker('B C'), csucs('A B C')] });
// 3. 6 cm ⟷ 60°, 5 cm ⟷ α (az OH-ábra állása)
const al3 = Math.asin(5 * Math.sin(Math.PI / 3) / 6) * 180 / Math.PI;
const F3 = H.rajz({ pontok: H.aas(6, 120 - al3, al3), e: [sok('A B C'), old('A B', '6 cm'), old('A C', '5 cm', 'kek', { o: 50 }), szog('A C B', '60°', 'kek', { ivr: 44, tav: 20 }), szog('A B C', 'α', 'piros'),
  r('p1', [{ t: 'sz', p: 'A B', c: 'kek', w: 10 }]), r('p2', [{ t: 'sz', p: 'A C', c: 'piros', w: 10 }]), csucs('A B C')] });
// 4. paralelogramma: AB = 8, AC = 11, 32°
const P4 = { A: [0, 0], B: [8, 0], C: H.pol([0, 0], 32, 11) }; P4.D = [P4.C[0] - 8, P4.C[1]];
const F4 = H.rajz({ sz: 640, hmax: 400, pontok: P4, e: [sok('A B C D', 'szurke'), r('h', [sok('A B C', 'kek', { op: 0.8 })]), r('h2', [sok('A C D', 'sarga', { op: 0.8 })]), sz('A C', 'kek'), old('A B', '8 cm'), old('A C', '11 cm', 'kek', { o: 0, d: [-36, -34] }), szog('B A C', '32°', 'kek', { ivr: 70, tav: 28 }),
  old('B C', '?', 'piros', { o: 30, m: 44 }), ker('B C'), csucs('A B C D')] });
// 5. lépcsőkorlát
const P5 = { P: [0, 0], Q: [0, 80], R: [115, 48.99], S: [115, 128.99], T: [115, 0] };
const F5 = H.rajz({ sz: 600, hmax: 450, pontok: P5, e: [sok('P R S Q', 'szurke'), r('h', [sok('P R Q', 'kek', { op: 0.8 })]), seged('P T'), seged('R T'), old('P Q', '80', 'kek', { o: 34 }), old('R S', '80', 'kek', { o: 34 }),
  old('Q S', '125', 'kek', { o: 30 }), old('P R', '125', 'kek', { o: 0, d: [42, 36] }), old('P T', '115', 'szurke', { o: 0, d: [0, 26], m: 30 }), szog('T P R', '23°', 'sarga', { ivr: 92, tav: 20, m: 28 }),
  r('g', [szog('R P Q', '67°', 'lila', { ivr: 44, tav: 14, m: 30 })]), { t: 'sz', p: 'Q R', c: 'piros', w: 6 }, old('Q R', 'e', 'piros', { o: 0, d: [14, -30], m: 42 }), ker('Q R')] });
// 6. paralelogramma: AB = 6, AD = 5, 70°
const P6 = { A: [0, 0], B: [6, 0], D: H.pol([0, 0], 70, 5) }; P6.C = [P6.D[0] + 6, P6.D[1]];
const F6 = H.rajz({ sz: 640, pontok: P6, e: [sok('A B C D', 'szurke'), r('h', [sok('A B D', 'kek', { op: 0.8 })]), sz('B D', 'piros', { w: 5 }), old('A B', '6 cm'), old('A D', '5 cm', 'kek', { o: 52 }), szog('B A D', '70°', 'kek', { ivr: 44 }),
  szog('A B D', 'β', 'lila', { ivr: 52 }), szog('A D B', 'γ', 'zold', { ivr: 40, tav: 18 }), old('B D', '?', 'piros', { o: 0, d: [30, -20], m: 42 }), ker('B D'), csucs('A B C D')] });
// 7. derékszögű trapéz: CD = 12, BC = 6, 110°
const m7 = 6 * Math.sin(70 * Math.PI / 180), P7 = { D: [0, m7], C: [12, m7], B: [12 + 6 * Math.cos(70 * Math.PI / 180), 0], A: [0, 0] };
const F7 = H.rajz({ sz: 660, pontok: P7, e: [sok('A B C D', 'szurke'), r('h', [sok('B C D', 'kek', { op: 0.8 })]), der('D A B'), der('C D A'), sz('B D', 'piros', { w: 5 }), old('C D', '12 cm'), old('B C', '6', 'kek', { o: 30 }),
  szog('B C D', '110°', 'kek', { ivr: 34, tav: 18, m: 30 }), r('d', [szog('C D B', 'δ', 'zold', { ivr: 84, tav: 16 }), szog('D B C', 'β', 'lila', { ivr: 40, tav: 18 })]), ker('B D'), csucs('A B C D')] });
// 8. négyszög: AB = 12, BD = 20, BC = 15, DBC = 63°
const fBD = Math.acos(0.6) * 180 / Math.PI, P8 = { A: [0, 0], B: [12, 0], D: [0, 16], C: H.pol([12, 0], 180 - fBD - 63, 15) };
const F8 = H.rajz({ sz: 600, hmax: 560, pontok: P8, e: [sok('A B C D', 'szurke'), r('h1', [sok('A B D', 'sarga', { op: 0.8 })]), r('h2', [sok('B C D', 'kek', { op: 0.8 })]), der('B A D'), seged('B D', 'kek'), old('A B', '12 cm'), old('B C', '15 cm', 'kek', { o: 56 }),
  old('B D', '20', 'kek', { o: 0, d: [34, -18] }), szog('D B C', '63°', 'kek', { ivr: 46, tav: 20 }), r('ad', [{ t: 'sz', p: 'A D', c: 'sarga', w: 9 }]), r('cd', [{ t: 'sz', p: 'C D', c: 'piros', w: 9 }]),
  old('A D', '?', 'sarga', { o: 28, m: 42 }), old('C D', '?', 'piros', { o: 30, m: 42 }), csucs('A B C D')] });

module.exports = {
  id: 'erettsegi_12_3_szinusz_koszinusztetel_feladatmegoldas',
  course: 'Érettségi · 12. Trigonometria',
  lesson: 'Szinusztétel, koszinusztétel, terület – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted a szinusztételt és a koszinusztételt. Most nyolc igazi érettségi feladat jön, összesen 41 pontért.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy falióra kismutatója 8, a nagymutatója 12 centi. Két órakor 60 fokos szöget zárnak be, négy órakor kétszer akkorát. Négykor a mutatók vége is kétszer olyan messze van egymástól?',
      show: [{ t: 'emojik', e: ['🕑', '🕓'], at: 0.15 }, { t: 'iras', text: 'Kétszer akkora szög – kétszer akkora távolság?', at: 0.7 }] },
    { say: 'A végén megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz három rövid kérdés, két paralelogramma, egy lépcsőkorlát, egy trapéz és egy négyszög.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Rövid kérdések', szo: 'rövid' }, { html: 'Paralelogrammák', szo: 'paralelogramma' },
        { html: 'Lépcsőkorlát', szo: 'lépcsőkorlát' }, { html: 'Trapéz, négyszög', szo: 'trapéz' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 12. Trigonometria · 12.3', title: 'Szinusztétel, koszinusztétel, terület – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A harmadik oldal', steps: [
      KARTYA('Az első feladat 2026 októberéből. Egy háromszög két oldala 5 és 8 centiméter, a két oldal által közbezárt szög 60 fokos. Számítsd ki a harmadik oldal hosszát!',
        1, 1, '2026. október · I. rész, 7. feladat', 3, 'Egy háromszög két oldala 5 cm, illetve 8 cm hosszúságú, a két oldal által közbezárt szög 60°-os. Számítsa ki a harmadik oldal hosszát! Megoldását részletezze!'),
      { say: 'Mit ismerek? Két oldalt és a közbezárt szöget. Teljes pár nincs, tehát koszinusztétel.', show: OTLET('két oldal + közbezárt szög ⟶ <b>koszinusztétel</b>') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Rajzold le! A keresett c oldal a 60 fokkal van szemben.', show: [GR('f', F1, 'háromszög 5 és 8 cm-es oldallal, köztük 60 fok'), cs('f', { mutat: ['ker'] }), sor('blue', '1', '5 cm, 8 cm, közte 60°;   c = ?')] },
      { say: 'c négyzet egyenlő 5 négyzet plusz 8 négyzet, mínusz 2-ször 5-ször 8-szor koszinusz 60. Ez 25 plusz 64 mínusz 40, vagyis 49.',
          show: [lev(N('c'), EGY(`${N(5)} + ${N(8)} − 2 · 5 · 8 · cos 60°`)), lev(N('c'), '25 + 64 − 40'), lev(N('c'), '49', '√')] },
      { say: 'Gyököt vonunk: a harmadik oldal 7 centiméter.', show: valasz('c = <b>7 cm</b>') },
      { say: 'A felírás 2 pont, az eredmény 1. A tipikus hiba: a 89-ből levonják a 80-at, és a 9-et szorozzák koszinusz 60-nal. Előbb a szorzás, utána a kivonás!',
        show: [telj(pontok('koszinusztétel felírása és 49: 2 + c = 7: 1')), telj(jegyzet('89 − 80 · cos 60° = 89 − 40,   <b>nem</b> 9 · cos 60°'))] },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Egy oldal és két szög', steps: [
      KARTYA('A második feladat 2026 májusából. Egy háromszög egyik oldala 6 centi, az oldalon fekvő két szög 45 és 70 fokos. Határozd meg a 45 fokos szöggel szemközti oldal hosszát!',
        2, 1, '2026. május · I. rész, 9. feladat', 3, 'Egy háromszög egyik oldala 6 cm hosszú, az oldalon fekvő két szög 45°-os, illetve 70°-os. Határozza meg a 45°-os szöggel szemközti oldal hosszát! Válaszát indokolja!'),
      { say: 'Két szög adott, így a harmadik ingyen van. Az éppen a 6 centis oldallal van szemben, és máris megvan a teljes pár: szinusztétel.', show: OTLET('a harmadik szög a 6 cm-es oldallal van szemben ⟶ <b>szinusztétel</b>') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'A két szög a 6 centis oldal két végén van. A harmadik szög 180 mínusz 45 mínusz 70, vagyis 65 fok.',
        show: [GR('f', F2, 'háromszög 6 cm-es oldallal, rajta 45 és 70 fokos szög'), cs('f', { mutat: ['g'] }), sor('blue', '1', '180° − 45° − 70° = 65°   (a 6 cm-rel szemben)')] },
      { say: 'A keresett oldal a 45 fokkal van szemben. x per szinusz 45 egyenlő 6 per szinusz 65. Szorzunk szinusz 45-tel.', show: [cs('f', { mutat: ['ker'] }), lev(tort('x', 'sin 45°'), tort(6, 'sin 65°'), '· sin 45°')] },
      { say: 'Ebből x egyenlő 6-szor szinusz 45, per szinusz 65, körülbelül 4,68 centi.', show: [lev('x', tort('6 · sin 45°', 'sin 65°')), valasz('x ≈ <b>4,68 cm</b>')] },
      { say: 'Ellenőrzés: a 45 fok kisebb a 65-nél, a 4,68 kisebb a 6-nál. A lépések 1-1 pontot érnek.', show: [telj(ELL('45° &lt; 65°   és   4,68 &lt; 6 ✓')), telj(pontok('65°: 1 + szinusztétel: 1 + 4,68: 1'))] },
      { say: 'A tipikus hiba: a 6 centit a 70 fokkal párosítják, mert az van mellette. A párod mindig a szemközti szög!', show: telj(jegyzet('6 cm ⟷ 65°, nem 70°! A 70° csak <b>mellette</b> van.')) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Szög szinusztétellel', steps: [
      KARTYA('A harmadik feladat 2025 májusából. Az ábrán látható hegyesszögű háromszög 6 centis oldalával szemközti szög 60 fokos. Mekkora az 5 centis oldallal szemközti szög?',
        3, 1, '2025. május · I. rész, 5. feladat', 3, 'Az ábrán látható hegyesszögű háromszög 6 cm hosszú oldalával szemközti szög 60°-os. Mekkora a háromszög 5 cm hosszú oldalával szemközti szög? Megoldását részletezze!'),
      { say: 'A teljes pár: 6 centi és 60 fok. Az 5 centi mellé keressük a szöget: szinusztétel, és most a szinuszok legyenek felül!', show: OTLET('teljes pár: 6 cm ⟷ 60°;   szöget keresünk ⟶ a szinusz legyen a számlálóban') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Az ábrán a 6 centis oldal alul van, vele szemben, a felső csúcsnál a 60 fok. Az 5 centis oldallal a jobb alsó szög van szemben.',
        show: [GR('f', F3, 'hegyesszögű háromszög, a 6 cm-es oldallal szemben 60 fok, az 5 cm-essel szemben alfa', 560), cs('f', { mutat: ['p1', 'p2'] }), sor('blue', '1', '6 cm ⟷ 60°      5 cm ⟷ α')] },
      { say: 'Szinusz alfa per 5 egyenlő szinusz 60 per 6. Mindkét oldalt szorozzuk 5-tel.', show: lev(tort('sin α', 5), tort('sin 60°', 6), '· 5') },
      { say: 'Szinusz alfa tehát 5-ször szinusz 60, per 6, körülbelül 0,7217. Ebből keressük vissza a szöget.', show: [lev('sin α', tort('5 · sin 60°', 6)), lev('sin α', '0,7217', 'sin⁻¹', { jel: '≈' })] },
      { say: 'Alfa körülbelül 46,2 fok.', show: valasz('α ≈ <b>46,2°</b>') },
      { say: 'És a 133,8 fok? A feladat szerint a háromszög hegyesszögű, tehát nem jó. Anélkül sem lenne jó: 133,8 meg 60 már több mint 180. Ezt írd oda!',
        show: telj(sor('amber', '!', '180° − 46,2° = 133,8° nem lehet: a háromszög hegyesszögű')) },
      { say: 'Mindegyik lépés 1 pont.', show: telj(pontok('szinusztétel: 1 + sin α ≈ 0,7217: 1 + 46,2°: 1')) },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Paralelogramma oldala és területe', steps: [
      KARTYA('A negyedik feladat 2023 októberéből, két részével 6 pont. Az ABCD paralelogramma AB oldala 8, AC átlója 11 centi, és ezek 32 fokos szöget zárnak be. Számítsd ki a BC oldal hosszát és a paralelogramma területét!',
        4, 2, '2023. október · II. rész, 14. a), b)', 6, 'Az ABCD paralelogramma AB oldala 8 cm, AC átlója 11 cm hosszú. Az AB oldal és az AC átló 32°-os szöget zár be egymással.\na) Számítsa ki a BC oldal hosszát!   (3 pont)\nb) Számítsa ki a paralelogramma területét!   (3 pont)'),
      { say: 'Az átló két egybevágó háromszögre bontja a paralelogrammát. Az ABC-ben két oldal és a közbezárt szög van.', show: OTLET('dolgozz az <b>ABC háromszöggel</b>: 8, 11, közte 32°') },
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Az ábrán az ABC háromszög: AB 8, AC 11, köztük 32 fok.', show: [GR('f', F4, 'paralelogramma az AC átlóval, az ABC háromszög kiemelve', 640), cs('f', { mutat: ['h', 'ker'] }), sor('blue', 'a', 'ABC△: koszinusztétel a BC oldalra')] },
      { say: 'BC négyzet egyenlő 121 plusz 64, mínusz 2-szer 11-szer 8-szor koszinusz 32. Ez körülbelül 35,74. Gyököt vonunk: BC körülbelül 5,98, kerekítve 6 centi.',
          show: [lev(N('BC'), EGY(`${N(11)} + ${N(8)} − 2 · 11 · 8 · cos 32°`)), lev(N('BC'), '35,74', '√', { jel: '≈' }), lev('BC', '5,98 cm', null, { jel: '≈' })] },
      { say: 'A terület kétszer az ABC háromszög területe: 2-szer 8-szor 11-szer szinusz 32, per 2. A 2 kiesik, marad 88-szor szinusz 32, körülbelül 46,6 négyzetcenti.',
          show: [cs('f', { mutat: ['h2'] }), lev('T', EGY(`2 · ${tort('8 · 11 · sin 32°', 2)}`), null, { uj: true, tone: 'green' }), lev('T', EGY('88 · sin 32° ≈ 46,6 cm²'), null, { tone: 'green' })] },
      { say: 'A válasz: BC körülbelül 6 centi, a terület körülbelül 46,6 négyzetcenti.', show: telj(valasz('a) BC ≈ <b>6 cm</b>      b) T ≈ <b>46,6 cm²</b>')) },
      { say: 'Az a) részben a felírás 2, az eredmény 1 pont. A b) részben a kétszerezés, a képlet és az eredmény 1-1 pont. A tipikus hiba: csak az egyik háromszög területét adják meg.',
        show: [telj(pontok('a) koszinusztétel: 2 + BC: 1      b) kétszeres terület: 1 + képlet: 1 + 46,6: 1')), telj(jegyzet('23,3 cm²? Az csak az egyik háromszög!'))] },
    ] },
    // 10
    { kicker: '5. feladat', title: 'A lépcsőkorlát átlója', steps: [
      KARTYA('Az ötödik feladat 2022 októberéből. Egy lépcsőkorlát részlete paralelogramma alakú. A függőleges oldalai 80 centisek, a távolságuk 115 centi, a másik két oldal 125 centi. Az a) részben kiderül, hogy az alsó oldal 23 fokos szöget zár be a vízszintessel. Számítsd ki az e átló hosszát!',
        5, 2, '2022. október · II. rész, 14. b)', 4, 'A képen látható lépcsőkorlát egy részletének oldalnézete paralelogramma alakú. A paralelogramma függőleges oldalai 80 cm hosszúak, távolságuk 115 cm. A másik két oldal hossza 125 cm. […] A φ szög a paralelogramma alsó oldalának a vízszintessel bezárt szöge. […] φ = 23° […]\nb) Számítsa ki a paralelogramma e átlójának hosszát!'),
      { say: 'Az a) rész szögfüggvényes, az a 12.1-es témához tartozik. Most az e átlóhoz a paralelogramma szöge kell: a függőleges és a ferde oldal között.', show: OTLET('kell az oldalak szöge: függőleges és vízszintes között 90° van') },
    ] },
    // 11
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Az ábrán az e a rövidebb átló: a bal felső csúcsból a jobb alsóba megy. A vízszintes és az alsó oldal szöge 23 fok.',
        show: [GR('f', F5, 'a lépcsőkorlát paralelogrammája az e átlóval'), cs('f', { mutat: ['ker'] }), sor('blue', '1', 'oldalak: 80 és 125,   φ = 23°')] },
      { say: 'A függőleges oldal a vízszintesre merőleges, ezért a paralelogramma szöge 90 mínusz 23, vagyis 67 fok.', show: [cs('f', { mutat: ['h', 'g'] }), sor('purple', '2', '90° − 23° = 67°')] },
      { say: 'Koszinusztétel: e négyzet egyenlő 125 négyzet plusz 80 négyzet, mínusz 2-szer 125-ször 80-szor koszinusz 67. Ez körülbelül 14 210.',
          show: [lev(N('e'), EGY(`${N(125)} + ${N(80)} − 2 · 125 · 80 · cos 67°`)), lev(N('e'), '14 210', '√', { jel: '≈' })] },
      { say: 'Gyököt vonunk: az e átló körülbelül 119 centiméter.', show: valasz('e ≈ <b>119 cm</b>') },
      { say: 'Ellenőrzés Pitagorasszal: a jobb alsó csúcs 49 centivel van feljebb, 80 mínusz 49 az 31. 31 négyzet plusz 115 négyzet gyöke is 119. A szög 1 pont, a felírás 1, az eredmény 2.',
        show: [telj(ELL('√(125² − 115²) ≈ 49,   √(31² + 115²) ≈ 119 ✓')), telj(pontok('67°: 1 + koszinusztétel: 1 + e ≈ 119 cm: 2'))] },
      { say: 'A tipikus hiba: 23 fokkal számolnak. Az nem a két oldal szöge, csak a vízszintessel bezárt szög!', show: telj(jegyzet('A 23° nem a paralelogramma szöge!')) },
    ] },
    // 12
    { kicker: '6. feladat', title: 'Paralelogramma: terület, átló, szögek', steps: [
      KARTYA('A hatodik feladat 2024 októberéből, 8 pontért. Az ABCD paralelogramma AB oldala 6, AD oldala 5 centi, a két oldal szöge 70 fokos. Számítsd ki a területét, a BD átló hosszát, valamint az ábrán jelölt béta és gamma szögek nagyságát!',
        6, 2, '2024. október · II. rész, 15. a), b)', 8, 'Az ABCD paralelogramma AB oldala 6 cm, AD oldala 5 cm hosszú, a két oldal által bezárt szög 70°-os.\na) Számítsa ki az ABCD paralelogramma területét!   (2 pont)\nb) Számítsa ki a BD átló hosszát, valamint az ábrán jelölt β és γ szögek nagyságát! (6 pont)'),
      { say: 'Béta az ABD, gamma az ADB szög. Minden az ABD háromszögben történik.', show: OTLET('β = ABD∠,   γ = ADB∠   ⟶   az <b>ABD háromszög</b>') },
    ] },
    // 13
    { kicker: '6. feladat', title: '6. megoldás: terület és átló', steps: [
      { say: 'Rajzold le, és színezd ki az ABD háromszöget!', show: [GR('f', F6, 'ABCD paralelogramma a BD átlóval, béta és gamma szöggel', 640), cs('f', { mutat: ['h'] }), sor('blue', '1', 'AB = 6,   AD = 5,   közte 70°')] },
      { say: 'A paralelogramma területe két oldal szorzata, szorozva a szög szinuszával: 5-ször 6-szor szinusz 70, körülbelül 28,2 négyzetcenti.', show: sor('green', 'a', 'T = 5 · 6 · sin 70° ≈ <b>28,2 cm²</b>') },
      { say: 'A BD átló koszinusztétellel: 25 plusz 36, mínusz 60-szor koszinusz 70, körülbelül 40,48. Gyököt vonva 6,36 centi.',
          show: [cs('f', { mutat: ['ker'] }), lev(N('BD'), EGY(`${N(5)} + ${N(6)} − 2 · 5 · 6 · cos 70°`), null, { uj: true, tone: 'purple' }), lev(N('BD'), '40,48', '√', { jel: '≈', tone: 'purple' }), lev('BD', '<b>6,36 cm</b>', null, { jel: '≈', tone: 'purple' })] },
      { say: 'Tartsd meg a számológépben a pontos értéket, mert a szögekhez még kell!', show: telj(jegyzet('Ne kerekíts túl korán: BD-vel tovább számolunk!')) },
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: a két szög', steps: [
      { say: 'Béta az 5 centis oldallal van szemben. A teljes pár a BD és a 70 fok. Felírjuk a szinusztételt, és szorzunk 5-tel.',
          show: lev(tort('sin β', 5), tort('sin 70°', '6,36'), '· 5') },
      { say: 'Szinusz béta egyenlő 5-ször szinusz 70, per 6,36, körülbelül 0,7388.', show: [lev('sin β', tort('5 · sin 70°', '6,36')), lev('sin β', '0,7388', 'sin⁻¹', { jel: '≈' })] },
      { say: 'Béta körülbelül 47,6 fok. A 132,4 fok nem lehet, mert 70-nel együtt több lenne 180-nál.', show: [lev('β', '47,6°', null, { jel: '≈' }), sor('amber', '!', '132,4° nem lehet: 132,4° + 70° &gt; 180°')] },
      { say: 'Gamma a szögösszegből: 180 mínusz 70 mínusz 47,6, vagyis 62,4 fok.', show: lev('γ', EGY('180° − 70° − 47,6° = 62,4°'), null, { jel: '≈', uj: true }) },
      { say: 'A válaszok: a terület 28,2 négyzetcenti, a BD 6,36 centi, béta 47,6, gamma 62,4 fok.', show: valasz('T ≈ <b>28,2 cm²</b>,   BD ≈ <b>6,36 cm</b>,   β ≈ <b>47,6°</b>,   γ ≈ <b>62,4°</b>') },
      { say: 'Az a) rész 2 pont, a b) rész minden lépése 1 pont. A 132,4 fok kizárásáért külön pont jár, ezért mindig írd oda!',
        show: pontok('a) 2   b) felírás, BD, szinusztétel, sin β, β (kizárással), γ: 1-1') },
    ] },
    // 15
    { kicker: '7. feladat', title: 'A derékszögű trapéz átlója', steps: [
      KARTYA('A hetedik feladat 2021 májusából. Az ABCD derékszögű trapéz 6 centis BC szára 110 fokos szöget zár be a 12 centis CD alappal. Számítsd ki a BCD háromszög BD oldalának hosszát és ismeretlen szögeinek nagyságát!',
        7, 2, '2021. május · II. rész, 14. b)', 6, 'Az ABCD derékszögű trapéz 6 cm-es BC szára 110°-os szöget zár be a 12 cm-es CD alappal. […]\nb) Számítsa ki a BCD háromszög BD oldalának hosszát és ismeretlen szögeinek nagyságát!'),
      { say: 'Az a) részben a trapéz másik két oldala a kérdés, ott szögfüggvény kell, ezt a 12.1-es témában nézzük meg. A b) részhez elég a BCD háromszög: két oldal és a közbezárt 110 fok.', show: OTLET('BCD△: 12, 6, közte 110° ⟶ koszinusztétel, aztán szinusztétel') },
    ] },
    // 16
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'A 110 fok a C csúcsnál van, a 12 és a 6 centis oldal között. BD ezzel szemben van, koszinusztétellel számoljuk.', show: [GR('f', F7, 'derékszögű trapéz a BD átlóval, a BCD háromszög kiemelve', 660), cs('f', { mutat: ['h', 'ker'] }), lev(N('BD'), EGY(`${N(12)} + ${N(6)} − 2 · 12 · 6 · cos 110°`))] },
      { say: 'Koszinusz 110 negatív, ezért hozzáadunk. BD négyzete körülbelül 229,25, gyököt vonva BD körülbelül 15,14 centi.', show: [lev(N('BD'), '229,25', '√', { jel: '≈' }), lev('BD', '15,14 cm', null, { jel: '≈' })] },
      { say: 'Delta, a D-nél lévő szög a 6 centis oldallal van szemben. Szinusztétel: szinusz delta per 6 egyenlő szinusz 110 per 15,14. Szorzunk 6-tal.',
          show: [cs('f', { mutat: ['d'] }), lev(tort('sin δ', 6), tort('sin 110°', '15,14'), '· 6', { uj: true, tone: 'green' })] },
      { say: 'Szinusz delta körülbelül 0,3724, delta 21,9 fok. Tompaszög nem lehet, mert egy már van.',
          show: [lev('sin δ', '0,3724', 'sin⁻¹', { jel: '≈', tone: 'green' }), lev('δ', '21,9°', null, { jel: '≈', tone: 'green' })] },
      { say: 'Béta a maradék: 180 mínusz 110 mínusz 21,9, vagyis 48,1 fok.', show: telj(valasz('BD ≈ <b>15,14 cm</b>,   δ ≈ <b>21,9°</b>,   β ≈ <b>48,1°</b>')) },
      { say: 'Mind a 6 lépés 1 pont. A tipikus hiba: a negatív koszinusznál is kivonnak, és 11,4 centi jön ki. De a tompaszöggel szemben van a leghosszabb oldal, az nem lehet kisebb 12-nél!',
        show: [telj(pontok('koszinusztétel: 1 + BD: 1 + szinusztétel: 1 + sin δ: 1 + δ: 1 + β: 1')), telj(jegyzet('BD ≈ 11,4? A 110°-kal szemben kell lennie a leghosszabb oldalnak!'))] },
    ] },
    // 17
    { kicker: '8. feladat', title: 'Négyszög két háromszögből', steps: [
      KARTYA('A nyolcadik feladat 2025 májusából, 8 pontért. Az ABCD négyszögben AB 12, BC 15, BD 20 centi. Az A csúcsnál derékszög van, a DBC szög 63 fok. Számítsd ki az AD és a CD oldal hosszát, valamint a négyszög területét!',
        8, 3, '2025. május · II. rész, 14. b)', 8, 'Az ABCD négyszögben AB = 12 cm, BC = 15 cm, BD = 20 cm. Az A csúcsnál lévő belső szög derékszög, továbbá DBC∠ = 63° (az ábrának megfelelően).\nb) Számítsa ki a négyszög AD és CD oldalának hosszát, valamint a négyszög területét!'),
      { say: 'A BD átló már be van húzva. Az egyik háromszög derékszögű, a másikban két oldal és a közbezárt szög van. Mindegyikhez a saját eszköze kell!', show: OTLET('ABD△: derékszögű ⟶ Pitagorasz      DBC△: 20, 15, közte 63° ⟶ koszinusztétel') },
    ] },
    // 18
    { kicker: '8. feladat', title: '8. megoldás: a két oldal', steps: [
      { say: 'Az ábrán a sárga háromszög derékszögű, a kékben 63 fok van a B csúcsnál.', show: [GR('f', F8, 'ABCD négyszög a BD átlóval: egy derékszögű és egy általános háromszög'), cs('f', { mutat: ['h1', 'h2'] }), sor('blue', '1', 'BD = 20: átfogó a sárgában, oldal a kékben')] },
      { say: 'AD Pitagorasz-tétellel: AD négyzet plusz 12 négyzet egyenlő 20 négyzet. Levonjuk a 144-et: 400 mínusz 144 az 256, ennek a gyöke 16.',
          show: [cs('f', { mutat: ['ad'] }), lev(`${N('AD')} + 144`, '400', '− 144', { tone: 'amber' }), lev(N('AD'), '256', '√', { tone: 'amber' }), lev('AD', '<b>16 cm</b>', null, { tone: 'amber' })] },
      { say: 'CD koszinusztétellel: 400 plusz 225, mínusz 600-szor koszinusz 63, körülbelül 352,6.', show: [cs('f', { mutat: ['cd'] }), lev(N('CD'), EGY(`${N(20)} + ${N(15)} − 2 · 20 · 15 · cos 63°`), null, { uj: true }), lev(N('CD'), '352,6', '√', { jel: '≈' })] },
      { say: 'Gyököt vonunk: CD körülbelül 18,8 centi.', show: lev('CD', '<b>18,8 cm</b>', null, { jel: '≈' }) },
    ] },
    // 19
    { kicker: '8. feladat', title: '8. megoldás: a terület', steps: [
      { say: 'A derékszögű háromszög területe a két befogó szorzatának a fele: 12-szer 16 per 2, az 96.', show: sor('amber', '4', `T<sub>ABD</sub> = ${tort('12 · 16', 2)} = 96 cm²`) },
      { say: 'A másiké a szinuszos képlettel: 20-szor 15-ször szinusz 63, per 2, körülbelül 134.', show: sor('blue', '5', `T<sub>DBC</sub> = ${tort('20 · 15 · sin 63°', 2)} ≈ 134 cm²`) },
      { say: 'Együtt 230 négyzetcenti.', show: valasz('AD = <b>16 cm</b>,   CD ≈ <b>18,8 cm</b>,   T ≈ <b>230 cm²</b>') },
      { say: 'Ez 8 pont: AD 2, CD 2, a két terület 1 plusz 2, az összeg 1.', show: pontok('AD: 2 + CD felírás, eredmény: 1 + 1 + 96: 1 + 134: 1 + 1 + összeg: 1') },
      { say: 'A tipikus hiba: 230 helyett 20-szor 15-tel számolnak, szinusz nélkül, vagy lemarad a kettes osztó. És ha lehagyod a mértékegységet, 1 pontot veszítesz!', show: jegyzet('Az ½ és a sin is kell!   Mértékegység nélkül: −1 pont') },
    ] },
    // 20
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: az óra mutatói', steps: [
      { say: 'És itt a videó eleji kérdés! Két órakor a két mutató 60 fokos szöget zár be. A végük és a tengely egy háromszög: két oldal és a közbezárt szög.',
          show: [GR('o', H.ora(), 'óra: 12 cm-es nagymutató, 8 cm-es kismutató kettőkor és négykor', 540), sor('blue', '•', '2 óra: a szög 60°'), lev(N('d'), EGY(`${N(8)} + ${N(12)} − 2 · 8 · 12 · cos 60°`))] },
      { say: '64 plusz 144 mínusz 96 az 112, a gyöke körülbelül 10,6 centi.', show: [cs('o', { mutat: ['t2'] }), lev(N('d'), '64 + 144 − 96 = 112', '√'), lev('d', '10,6 cm', null, { jel: '≈' })] },
      { say: 'Négy órakor a szög 120 fok. A koszinusz negatív: 64 plusz 144 plusz 96 az 304, a gyöke körülbelül 17,4 centi.', show: [cs('o', { mutat: ['o4', 't4'] }), sor('purple', '•', '4 óra: a szög 120°'), lev(N('d'), '64 + 144 + 96 = 304', '√', { tone: 'purple' }), lev('d', '17,4 cm', null, { jel: '≈', tone: 'purple' })] },
      { say: 'Tehát nem kétszer, csak körülbelül 1,65-ször olyan messze vannak.', show: valasz('<b>nem</b>: csak kb. 1,65-szörös') },
      { say: 'A tanulság: ha a szög kétszeres, a szemközti oldal nem lesz kétszeres! Hatkor lenne a legnagyobb: 8 plusz 12, vagyis 20 centi.', show: telj(jegyzet('A szög és a szemközti oldal <b>nem</b> egyenesen arányos!')) },
    ] },
    // 21
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Minden feladat ábrával kezdődött, és azzal a kérdéssel: mit ismerek?', show: sor('blue', '1', 'ábra ⟶ mit ismerek? ⟶ melyik tétel?') },
      { say: 'Négyszögnél és trapéznál mindig egy háromszöget emelj ki.', show: sor('purple', '2', 'négyszög, trapéz ⟶ emelj ki <b>egy háromszöget</b>') },
      { say: 'Írd fel a tételt behelyettesítve, ezért már jár a pont, akkor is, ha később elszámolod.', show: sor('green', '3', 'a tétel felírása számokkal: önmagában is pont') },
      { say: 'Szinusztételnél írd le, miért nem lehet tompa a szög. És ne feledd a mértékegységet!', show: sor('amber', '4', 'tompaszög kizárása + mértékegység') },
    ] },
    // 22
    { kicker: 'Gyakorlás', title: 'További gyakorlásra', steps: [
      { say: 'Két hivatalos feladat maradt gyakorlásnak. 2020 májusa, tizedik feladat: egy 11 centis oldallal szemben 45 fok van, és van egy 122 fokos szög is. Mekkora a vele szemközti oldal? A végeredmény 13,2 centi.',
        show: sor('blue', '1', '<b>2020. május, I. 10.</b> – 11 cm ⟷ 45°,   ? ⟷ 122°   (13,2 cm)') },
      { say: 'És 2022 októbere, szintén a tizedik: a b oldal 6 centi, 30 és 100 fokos szög van rajta. A 30 fokkal szemközti oldal 3,92 centi.',
        show: sor('blue', '2', '<b>2022. október, I. 10.</b> – 6 cm, rajta 30° és 100°   (a ≈ 3,92 cm)') },
      { say: 'A mai feladatok derékszögű háromszöges részeit a 12.1-es témában találod.', show: jegyzet('A 14. a) részek (szögfüggvények): a 12.1-es témában') },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: nyolc érettségi feladat, 41 pont! Jöjjön a házi kihívás: egy háromszög alakú virágágyás két oldala 5 és 16 méter, a közbezárt szög 120 fok. Hány méter szegély kell köré, és mekkora a területe?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: 'Gyakorló feladat', html: 'Egy háromszög alakú virágágyás két oldala 5 m és 16 m, a közbezárt szög 120°.\nHány méter szegély kell köré? Mekkora a területe?' } },
      { say: 'Segítség: a harmadik oldal egész szám lesz. Vigyázz a koszinusz előjelére!', show: jegyzet('Tipp: a harmadik oldal egész szám, és cos 120° = −0,5') },
      { say: 'Ezzel bármelyik háromszöget ki tudod számolni. Ügyes voltál, szia!', show: eredmeny('Bármelyik háromszög megvan! 💪') },
    ] },
  ],
};
