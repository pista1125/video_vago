// Érettségi · 8. Függvények · 8.1 A függvény fogalma, értelmezési tartomány, értékkészlet · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) érettségi feladatok: 2020. máj. 13. b), 2021. okt. 13. a), 2023. okt. 13. a) és c), 2020. okt. 10., 2026. máj. 15. c) és d),
// 2020. okt. 15. a) (összesen 22 pont; a pontozás a javítási-értékelési útmutatókból), két saját gyakorló feladat és a házi kihívás.
// Más videóban már szerepel (csak visszautalás): 2021. okt. 13. b) – 6.1 FM, 13. d) – 6.2 FM; 2023. okt. 13. b) – 6.3 FM, 13. d) – 6.4 FM;
// 2026. máj. 15. b) – 6.3 FM; 2020. okt. 15. b) – 6.3 FM, 15. c) – 6.6 FM. A tananyag és az 1.2 feladatmegoldó példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 24. Grafikonok: ../../grafikon.js, ../abrak81.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../grafikon');
const K = require('../abrak81');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const XI = (i) => `x<sub>${i}</sub>`;
const rel = (bal, jel, jobb, muv, o) => lev(bal, jobb, muv, { jel, ...o });   // levezetéssor más relációval: ≥, ≤, &lt;, &gt;, ≠
const D = 'D<sub>f</sub>', R = 'R<sub>f</sub>';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 620 });
// kártya + megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });

// ---- 4. feladat: x² − 1 a [−2; 2] intervallumon ----
const O4 = { from: -3, to: 3, lo: -2, hi: 4, sz: 600 };
const PAR4 = K.bovit(G.koord({ ...O4,
  gorbek: [{ k: 'f', f: (x) => x * x - 1, from: -2, to: 2, szin: 'lila', nev: 'f', nevX: 1.55 }, { k: 'sz', f: (x) => x * x - 1, szin: 'lila', szag: true, w: 3 }],
  pontok: [{ k: 'v1', x: -2, y: 3, szin: 'lila', cimke: '(−2; 3)', bal: true }, { k: 'v2', x: 2, y: 3, szin: 'lila' },
    { k: 'cs', x: 0, y: -1, szin: 'kek', cimke: '(0; −1)', fent: false }, { k: 'z1', x: -1, y: 0, szin: 'zold' }, { k: 'z2', x: 1, y: 0, szin: 'zold' }],
  vonalak: [{ k: 'h3', x1: -2, y1: 3, x2: 2, y2: 3, szin: 'lila' }] }),
  K.vetulet(O4, [{ k: 'ry', ten: 'y', a: -1, b: 3, za: true, zb: true, szin: 'lila' }]));

// ---- a fejtörő: parkolási díj (megkezdett óránként 400 Ft, legfeljebb 3 óra) ----
const OP = { from: 0, to: 3.6, lo: 0, hi: 1400, lepesX: 1, lepesY: 400, racs: false, xnev: 'óra', ynev: 'Ft', sz: 600 };
const LEPCSO = G.koord({ ...OP,
  gorbek: [1, 2, 3].map((n) => ({ k: 'l' + n, f: () => 400 * n, from: n - 1, to: n, szin: 'kek', w: 8 })),
  pontok: [1, 2, 3].flatMap((n) => [{ k: 'u' + n, x: n - 1, y: 400 * n, ures: true }, { k: 't' + n, x: n, y: 400 * n }]) });

// ---- 9. feladat: leolvasás egy ugró grafikonról ----
const O9 = { from: -6, to: 5, lo: -3, hi: 4, sz: 640 };
const UGRO = G.koord({ ...O9,
  gorbek: [{ k: 'g1', f: (x) => x + 3, from: -5, to: -2, szin: 'lila' }, { k: 'g2', f: (x) => Math.abs(x - 1), from: -2, to: 4, szin: 'lila', nev: 'f', nevX: 3.3 }],
  pontok: [{ k: 'a1', x: -5, y: -2, szin: 'lila' }, { k: 'a2', x: -2, y: 1, ures: true, szin: 'lila' }, { k: 'b1', x: -2, y: 3, szin: 'lila' }, { k: 'b2', x: 4, y: 3, szin: 'lila' },
    { k: 'm1', x: 0, y: 1, szin: 'zold' }, { k: 'm2', x: 2, y: 1, szin: 'zold' }],
  vonalak: [{ k: 'c', x1: -6, y1: 1, x2: 5, y2: 1, szin: 'zold' }] });

module.exports = {
  id: 'erettsegi_8_1_fuggveny_fogalma_feladatmegoldas',
  course: 'Érettségi · 8. Függvények',
  lesson: 'A függvény fogalma – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megismerted a függvény fogalmát. Most hat igazi érettségi feladaton gyakorolunk, ez 22 pont, és lesz két gyakorló feladat is.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy parkolóházban minden megkezdett óráért 400 forintot kell fizetni, és legfeljebb 3 órát lehet maradni. Milyen összegeket fizethetsz? Ez a parkolási díj függvény értékkészlete.',
      show: [{ t: 'emoji', e: '🅿️', at: 0.15 }, { t: 'iras', text: 'megkezdett óra: 400 Ft', at: 0.35 }, { t: 'iras', text: 'értékkészlet = ?', at: 0.7 }] },
    { say: 'A választ a negyedik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz helyettesítési érték, szöveges hozzárendelés, értékkészlet, értelmezési tartomány, és leolvasás a grafikonról.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Helyettesítési érték', szo: 'helyettesítési' }, { html: 'Értékkészlet', szo: 'értékkészlet' },
        { html: 'Értelmezési tartomány', szo: 'értelmezési' }, { html: 'Leolvasás a grafikonról', szo: 'grafikonról' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 8. Függvények · 8.1', title: 'A függvény fogalma – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Melyik függvény?', steps: [
      KARTYA('Az első feladat 2020 májusából való, 2 pontért. Három függvény: f x egyenlő x mínusz 1, g x egyenlő 2 az x-ediken, h x egyenlő x abszolút értéke mínusz 3. Melyik rendeli a mínusz 2-höz a mínusz 1-et?', 1, 1,
        '2020. május · II. rész, 13. b)', 2,
        'Legyenek f, g és h függvények a valós számok halmazán értelmezve úgy, hogy\nf(x) = x − 1,      g(x) = 2<sup>x</sup>,      h(x) = |x| − 3.\nAdja meg annak a függvénynek a betűjelét, amely a (−2)-höz (−1)-et rendel!'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Az ötlet: mindhárom függvénybe behelyettesítjük a mínusz 2-t, zárójellel, és megnézzük, melyiknél jön ki mínusz 1.', show: kiemelt('amber', 'Ötlet', 'Helyettesítsd be a −2-t mindháromba!') },
      { say: 'f mínusz 2: mínusz 2 mínusz 1, az mínusz 3. Nem ez az.', show: sor('blue', 'f', 'f(−2) = −2 − 1 = −3') },
      { say: 'g mínusz 2: 2 a mínusz másodikon, az egy negyed. Pozitív, ez sem az.', show: sor('purple', 'g', `g(−2) = 2<sup>−2</sup> = ${tort('1', '4')}`) },
      { say: 'h mínusz 2: a mínusz 2 abszolút értéke 2, mínusz 3, az mínusz 1. Megvan!', show: sor('green', 'h', 'h(−2) = |−2| − 3 = 2 − 3 = −1') },
      { say: 'A válasz a h függvény. Ez 2 pont.', show: valasz('a <b>h</b> függvény          (2 pont)') },
      { say: 'A tipikus hiba: a mínusz 2 abszolút értékét mínusz 2-nek veszik, és mínusz 5 jön ki. Az abszolút érték sosem negatív!', show: jegyzet('|−2| = 2, nem −2!') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Taxi: szövegből függvény', steps: [
      KARTYA('A második feladat 2021 októberéből, 2 pontért. A taxi alapdíja 700 forint, a kilométerdíj kilométerenként 300 forint. Mennyi a viteldíj 12,5 kilométerre?', 2, 1,
        '2021. október · II. rész, 13. a)', 2,
        'Egy kisvárosban, ha taxival utazunk, a szolgáltatásért fizetendő viteldíj az alapdíj és a kilométerdíj összege. Az út hosszától független alapdíj 700 Ft, a megtett út hosszával egyenesen arányos kilométerdíj pedig kilométerenként 300 Ft. (A taxióra folyamatosan pörög, nemcsak egész kilométerenként mér.)\na) Hány forint a viteldíj ebben a kisvárosban, ha 12,5 kilométert utazunk taxival?'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Írjuk fel a hozzárendelési szabályt! Ha x kilométert utazunk, a viteldíj 700 plusz 300x forint.', show: sor('blue', '•', 'v(x) = 700 + 300x      (x: a megtett út km-ben)') },
      { say: 'Az értelmezési tartomány a nemnegatív számok: negatív utat nem lehet megtenni. És mivel a taxióra folyamatosan pörög, a tört kilométer is számít.', show: sor('indigo', 'D', 'D<sub>v</sub> = [0; ∞[      a tört km is számít') },
      { say: 'Most behelyettesítünk: v 12,5 egyenlő 700 plusz 300-szor 12,5. A szorzat 3750. Hozzáadom a 700-at: 4450 forint.', show: [lev('v(12,5)', '700 + 300 · 12,5', 'szorzás'), lev('', '700 + 3750', 'összeadás'), lev('', '<b>4450</b>')] },
      { say: 'A viteldíj 4450 forint.', show: valasz('A viteldíj <b>4450 Ft</b>.') },
      { say: 'Mire jár a pont? 1 pont a felírásra, 1 pont az eredményre.', show: pontok('700 + 12,5 · 300: 1 pont;   4450 Ft: 1 pont') },
      { say: 'Ennek a feladatnak a b) részét, a fordított kérdést, a 6.1-es videóban oldottuk meg: ott a viteldíjból számoltuk vissza a kilométert. A tipikus hiba itt: lemarad az alapdíj, és 3750 jön ki.', show: jegyzet('Az alapdíj egyszer mindig hozzáadódik! (A b) rész: 6.1-es videó.)') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Érték és értékkészlet', steps: [
      KARTYA('A harmadik feladat 2023 októberéből, kétszer 2 pontért. Az f függvény: x mínusz 3 a négyzeten, plusz 2. Mit rendel a 3,5-höz, és melyik az értékkészlete?', 3, 1,
        '2023. október · II. rész, 13. a), c)', 4,
        `Adott a valós számok halmazán értelmezett f függvény:  f(x) = ${N('(x − 3)')} + 2.\na) Mit rendel az f függvény az x = 3,5-hez?\nc) Válassza ki az alábbiak közül az f függvény értékkészletét!\nA: [−3; ∞[      B: [2; ∞[      C: [3; ∞[      D: [2; 3]      E: ℝ`),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Az a) részben az x helyére 3,5-et írunk. 3,5 mínusz 3 az 0,5. Ennek a négyzete 0,25, plusz 2, az 2,25.', show: [lev('f(3,5)', `${N('(3,5 − 3)')} + 2`, 'zárójel'), lev('', `${N('0,5')} + 2`, 'négyzetre emelés'), lev('', '0,25 + 2 = <b>2,25</b>')] },
      { say: 'A c) részben az ötlet: egy négyzet sosem negatív, x mínusz 3 a négyzeten legalább 0. Mindkét oldalhoz hozzáadok 2-t: a bal oldalon éppen f x áll, és ez legalább 2.', show: [rel(N('(x − 3)'), '≥', '0', '+ 2', { uj: true }), rel(`${N('(x − 3)')} + 2`, '≥', '2', 'a bal oldal éppen f(x)'), rel('f(x)', '≥', '2')] },
      { say: 'És a 2-t fel is veszi, az x egyenlő 3-nál. Felfelé pedig bármekkora lehet. Az értékkészlet 2-től végtelenig tart: ez a B.', show: sor('green', '✓', 'f(3) = 0 + 2 = 2   ⟶   a 2-t felveszi, felfelé nincs korlát') },
      { say: 'A válaszok: 2,25, és a B.', show: valasz(`a) f(3,5) = <b>2,25</b>          c) <b>B</b>: ${R} = [2; ∞[`) },
      { say: 'Mindkettő 2 pont, a c) nem bontható. Ugyanennek a feladatnak a b) részét a 6.3-as, a d) részét a 6.4-es videóban oldottuk meg.', show: pontok('a) 2,25: 2 pont;   c) B: 2 pont (nem bontható)') },
      { say: 'A tipikus hiba: a C-t választják, mert a zárójelben 3 áll. De a 3 a hely, ahol a minimum van, az érték a 2!', show: jegyzet('A minimum helye x = 3, az értéke 2: az értékkészlet a 2-től indul!') },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Értékkészlet egy intervallumon', steps: [
      KARTYA('A negyedik feladat 2020 októberéből, 4 pontért. A függvény x négyzet mínusz 1, de csak a mínusz 2-től 2-ig tartó zárt intervallumon értelmezett. Mi az értékkészlete, és mik a zérushelyei?', 4, 2,
        '2020. október · I. rész, 10. feladat', 4,
        `Adott a [−2; 2] zárt intervallumon értelmezett  x ↦ ${N('x')} − 1  függvény.\na) Határozza meg a függvény értékkészletét!\nb) Adja meg a függvény zérushelyeit!`),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Az ötlet: rajzoljuk fel! Az x négyzet mínusz 1 egy parabola, a csúcsa a 0; mínusz 1 pont. De csak a mínusz 2 és a 2 között kell.',
        show: [GR('p', PAR4, 'az x² − 1 parabola a [−2; 2] intervallumon', 600), cs('p', { mutat: ['sz', 'f'] }), kiemelt('amber', 'Ötlet', 'Rajzold fel! A csúcs és a két végpont dönt.')] },
      { say: 'A két végpontban az érték 4 mínusz 1, vagyis 3. A legkisebb érték a csúcsban van: mínusz 1.', show: [cs('p', { mutat: ['v1+v2', 'cs'] }), sor('blue', '•', 'f(−2) = f(2) = 3,      f(0) = −1  (csúcs)')] },
      { say: 'Az értékkészletet az y tengelyről olvasod le: mínusz 1-től 3-ig, mindkét végpont benne van.', show: [cs('p', { mutat: ['h3', 'ry'] }), sor('purple', 'a', `${R} = [−1; 3]`)] },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: a zérushelyek', steps: [
      { say: 'A zérushelyeknél a függvény értéke nulla: x négyzet mínusz 1 egyenlő nulla. Hozzáadok 1-et: x négyzet egyenlő 1.', show: [GR('p2', PAR4, 'az x² − 1 parabola a [−2; 2] intervallumon', 600), cs('p2', { mutat: ['sz', 'f'] }), lev(`${N('x')} − 1`, '0', '+ 1'), lev(N('x'), '1', '√   (két előjel: ±)')] },
      { say: 'Gyököt vonok, két előjellel: x egyenlő 1 vagy mínusz 1. Mindkettő benne van az intervallumban.', show: [cs('p2', { mutat: ['z1+z2'] }), lev(XI(1), '1'), lev(XI(2), '−1')] },
      { say: 'A válasz: az értékkészlet mínusz 1-től 3-ig, a zérushelyek mínusz 1 és 1. Mindkét rész 2 pont.', show: [telj(valasz(`a) ${R} = <b>[−1; 3]</b>          b) <b>−1</b> és <b>1</b>`)), telj(pontok('a) [−1; 3]: 2 pont;   b) −1 és 1: 2 pont'))] },
      { say: 'A tipikus hiba: csak a végpontokat helyettesítik be, és kimarad a csúcs. Ha a csúcs az intervallumban van, ott a legkisebb érték!', show: telj(jegyzet('Ne csak a végpontokat nézd: a csúcs is az intervallumban van!')) },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: parkolóház', steps: [
      { say: 'És itt a videó eleji kérdés! Minden megkezdett óráért 400 forint, legfeljebb 3 óra. Milyen összegeket fizethetsz?',
        show: [GR('l', LEPCSO, 'lépcsős parkolási díj grafikon', 600), sor('blue', '❓', 'megkezdett óránként 400 Ft,   legfeljebb 3 óra')] },
      { say: 'Ha legfeljebb egy órát maradsz, 400 forint. Egy óra fölött, de legfeljebb kettőig 800, két óra fölött 1200.', show: [cs('l', { mutat: ['l1+u1+t1', 'l2+u2+t2', 'l3+u3+t3'] }), sor('purple', '•', ']0; 1] ⟶ 400,     ]1; 2] ⟶ 800,     ]2; 3] ⟶ 1200')] },
      { say: 'A grafikon egy lépcső. Az értelmezési tartomány a 0-tól 3-ig tartó intervallum, de az értékkészlet csak három szám!', show: sor('indigo', 'D', 'D = ]0; 3]   (intervallum)') },
      { say: 'Fizethetsz 400, 800 vagy 1200 forintot. Ez az értékkészlet: három szám, nem intervallum.', show: valasz('R = <b>{400; 800; 1200}</b>') },
      { say: 'Ha az értelmezési tartomány intervallum, az értékkészlet még lehet véges halmaz. Ilyen lépcsős függvény a postaköltség is.', show: jegyzet('Intervallumon értelmezett függvény értékkészlete is lehet véges halmaz!') },
    ] },
    // 12
    { kicker: '5. feladat', title: 'Két pont a parabolán', steps: [
      KARTYA('Az ötödik feladat 2026 májusából, 2 és 4 pontért. Az f függvény: x mínusz 1 a négyzeten, mínusz 4. Melyik az értékkészlete, és milyen messze van egymástól a grafikon két pontja, amelyek első koordinátája 0 és 4?', 5, 2,
        '2026. május · II. rész, 15. c), d)', 6,
        `Adott az f: ℝ → ℝ,  f(x) = ${N('(x − 1)')} − 4  függvény.\nc) Válassza ki az alábbi lehetőségek közül az f értékkészletét!\nA) [1; ∞[      B) [4; ∞[      C) [−4; ∞[      D) ℝ\nd) Határozza meg annak a két pontnak a távolságát, amelyek az f grafikonján helyezkednek el, és első koordinátájuk x = 0, illetve x = 4.`),
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'A c) rész olyan, mint az előbb. Az x mínusz 1 négyzete legalább 0. Mindkét oldalból kivonok 4-et: a bal oldalon f x áll, tehát f x legalább mínusz 4.', show: [rel(N('(x − 1)'), '≥', '0', '− 4'), rel(`${N('(x − 1)')} − 4`, '≥', '−4', 'a bal oldal éppen f(x)'), rel('f(x)', '≥', '−4')] },
      { say: 'Ezt a mínusz 4-et x egyenlő 1-nél fel is veszi, felfelé pedig nincs korlát. A válasz a C.', show: [sor('green', '✓', 'f(1) = 0 − 4 = −4   ⟶   a −4-et felveszi, felfelé nincs korlát'), valasz('c) <b>C</b>: [−4; ∞[')] },
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: a két pont távolsága', steps: [
      { say: 'A d) részben először a két pont második koordinátája kell. f 0: mínusz 1 a négyzeten, mínusz 4. Ez 1 mínusz 4, vagyis mínusz 3. Az első pont a 0; mínusz 3.', show: [lev('f(0)', `${N('(0 − 1)')} − 4`), lev('', '1 − 4 = −3', 'P(0; −3)')] },
      { say: 'f 4: 3 a négyzeten, mínusz 4. Ez 9 mínusz 4, vagyis 5. A második pont a 4; 5.', show: [lev('f(4)', `${N('(4 − 1)')} − 4`, null, { uj: true }), lev('', '9 − 4 = 5', 'Q(4; 5)')] },
      { say: 'A két pont távolsága: a koordináták különbségeinek négyzetösszegéből gyököt vonunk. Az első koordináták különbsége 4, a másodiké 5 mínusz mínusz 3, az 8. 4 a négyzeten plusz 8 a négyzeten, az 16 plusz 64.', show: [lev('PQ', `√(${N('4')} + ${N('8')})`, 'különbségek: 4 − 0 = 4,   5 − (−3) = 8', { uj: true }), lev('', '√(16 + 64)')] },
      { say: 'Ez gyök 80, körülbelül 8,94.', show: lev('', '√80 ≈ 8,94') },
      { say: 'A válaszok: C, és gyök 80, körülbelül 8,94 egység.', show: valasz('c) <b>C</b>          d) PQ = <b>√80 ≈ 8,94</b>') },
      { say: 'A pontozás: a c) 2 pont. A d) részben 1 pont az f 0, 1 pont az f 4, és 2 pont a távolság. A b) részt, a zérushelyeket, a 6.3-as videóban oldottuk meg.', show: telj(pontok('c) C: 2 pont;   d) f(0) = −3: 1,  f(4) = 5: 1,  √80: 2 pont')) },
      { say: 'A tipikus hiba: a pontot P 0; 0-nak veszik, és a 0 és a 4 távolságát számolják. A pont a grafikonon van, a második koordinátája f x!', show: jegyzet('A grafikon pontja: (x; f(x)) – a második koordinátát ki kell számolni!') },
    ] },
    // 15
    { kicker: '6. feladat', title: 'Legbővebb értelmezési tartomány', steps: [
      KARTYA('A hatodik egy gyakorló feladat: négy képlet, mindegyiknél a legbővebb értelmezési tartomány a kérdés.', 6, 2, GY, null,
        `Add meg az alábbi függvények legbővebb értelmezési tartományát a valós számok halmazán!\na)  f(x) = ${tort('3', `${N('x')} − 36`)}          b)  g(x) = √(15 − 3x)\nc)  h(x) = lg(2x + 8)          d)  k(x) = √(x + 6) + lg(4 − x)`),
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'Az a) részben a nevező nem lehet nulla. Hozzáadok 36-ot: x négyzet nem lehet 36. Tehát x nem lehet sem 6, sem mínusz 6. Ezt a kettőt kivesszük.', show: [sor('blue', 'a', `f(x) = ${tort('3', `${N('x')} − 36`)}`), rel(`${N('x')} − 36`, '≠', '0', '+ 36'), rel(N('x'), '≠', '36', `${N('6')} = ${N('(−6)')} = 36`), rel('x', '≠', '±6', `tehát  ${D} = ℝ \\ {−6; 6}`)] },
      { say: 'A b) részben a gyök alatt legalább 0 kell: 15 mínusz 3x legalább 0. Kivonok 15-öt: mínusz 3x legalább mínusz 15.', show: [sor('purple', 'b', 'g(x) = √(15 − 3x)'), rel('15 − 3x', '≥', '0', '− 15', { tone: 'purple' }), rel('−3x', '≥', '−15', ': (−3),  a jel megfordul', { tone: 'purple' })] },
      { say: 'Osztok mínusz 3-mal. Negatív számmal osztok, ezért a reláció megfordul: x legfeljebb 5. Az 5 is jó, ott a gyök nulla. A tipikus hiba éppen az, hogy a jel nem fordul meg, és x legalább 5 lesz belőle.', show: rel('x', '≤', '5', 'tehát  D<sub>g</sub> = ]−∞; 5]', { tone: 'purple' }) },
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás: c) és d)', steps: [
      { say: 'A c) részben a logaritmus mögött pozitív szám kell: 2x plusz 8 nagyobb 0-nál. Kivonok 8-at: 2x nagyobb mínusz 8-nál. Osztok 2-vel: x nagyobb mínusz 4-nél.', show: [sor('green', 'c', 'h(x) = lg(2x + 8)'), rel('2x + 8', '&gt;', '0', '− 8', { tone: 'green' }), rel('2x', '&gt;', '−8', ': 2', { tone: 'green' }), rel('x', '&gt;', '−4', 'tehát  D<sub>h</sub> = ]−4; ∞[', { tone: 'green' })] },
      { say: 'A d) részben két feltétel van egyszerre. A gyök miatt x plusz 6 legalább 0. Kivonok 6-ot: x legalább mínusz 6.', show: [sor('amber', 'd', 'k(x) = √(x + 6) + lg(4 − x)'), rel('x + 6', '≥', '0', '− 6', { tone: 'amber' }), rel('x', '≥', '−6', null, { tone: 'amber' })] },
      { say: 'A logaritmus miatt 4 mínusz x pozitív. Hozzáadok x-et: 4 nagyobb x-nél. A kettő közös része kell: mínusz 6-tól 4-ig, a mínusz 6 benne van, a 4 nincs.', show: [rel('4 − x', '&gt;', '0', '+ x', { tone: 'amber', uj: true }), rel('4', '&gt;', 'x', 'közös rész:  D<sub>k</sub> = [−6; 4[', { tone: 'amber' })] },
      { say: 'Ellenőrzés a végpontokra: a d) részben x egyenlő mínusz 6-nál a gyök 0, a logaritmus lg 10, az 1: értelmes. x egyenlő 4-nél lg 0 lenne: nincs értelme.', show: ELL('k(−6) = √0 + lg 10 = 1 ✓      k(4) = √10 + lg 0 ✗') },
    ] },
    // 18
    { kicker: '7. feladat', title: 'Hőmérséklet-modell', steps: [
      KARTYA('A hetedik feladat 2020 októberéből, 4 pontért. Egy klímakutató másodfokú függvénnyel modellezi az éves középhőmérsékletet. Hány fokkal volt melegebb 2018-ban, mint 1998-ban?', 7, 3,
        '2020. október · II. rész, 15. a)', 4,
        `Egy klímakutató a globális éves középhőmérséklet alakulását vizsgálja. A kutató az adatok alapján az alábbi f függvénnyel modellezi az éves középhőmérséklet alakulását:\nf(x) = 0,0001${N('x')} − 0,0063x + 15,2.\nA képletben x az 1900 óta eltelt évek számát, f(x) pedig az adott év középhőmérsékletét jelöli Celsius-fokban (0 ≤ x ≤ 119).\na) Számítsa ki, hogy a modell szerint 2018-ban hány fokkal volt magasabb az éves középhőmérséklet, mint 1998-ban!`),
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'Az ötlet: az x nem az évszám, hanem az 1900 óta eltelt évek száma! 1998-hoz x egyenlő 98, 2018-hoz x egyenlő 118 tartozik.', show: kiemelt('amber', 'Ötlet', 'x = az 1900 óta eltelt évek:   1998 ⟶ x = 98,   2018 ⟶ x = 118') },
      { say: 'Kezdjük az f 98-cal, tagonként! 0,0001-szer 98 a négyzeten, az 0,9604. 0,0063-szor 98, az 0,6174.', show: [lev(`0,0001 · ${N('98')}`, '0,9604'), lev('0,0063 · 98', '0,6174')] },
      { say: 'Tehát f 98 egyenlő 0,9604 mínusz 0,6174 plusz 15,2. Ez 15,543.', show: [lev('f(98)', '0,9604 − 0,6174 + 15,2'), lev('', '15,543')] },
    ] },
    // 20
    { kicker: '7. feladat', title: '7. megoldás: a különbség', steps: [
      { say: 'Most az f 118 jön, ugyanígy. 0,0001-szer 118 a négyzeten, az 1,3924. 0,0063-szor 118, az 0,7434.', show: [lev(`0,0001 · ${N('118')}`, '1,3924'), lev('0,0063 · 118', '0,7434')] },
      { say: 'Tehát f 118 egyenlő 1,3924 mínusz 0,7434 plusz 15,2. Ez 15,849.', show: [lev('f(118)', '1,3924 − 0,7434 + 15,2'), lev('', '15,849')] },
      { say: 'A különbség 15,849 mínusz 15,543, az 0,306, vagyis körülbelül 0,3 fok.', show: [lev('f(118) − f(98)', '15,849 − 15,543', null, { uj: true }), lev('', '0,306 ≈ 0,3')] },
      { say: 'A modell szerint 2018-ban körülbelül 0,3 Celsius-fokkal volt melegebb, mint 1998-ban.', show: valasz('kb. <b>0,3 °C</b>-kal volt magasabb') },
      { say: 'A pontozás: 1 pont, hogy x egyenlő 98 és 118, 1-1 pont a két függvényérték, és 1 pont a különbség. A b) részt a 6.3-as, a c) részt a 6.6-os videóban oldottuk meg.', show: pontok('x = 98 és x = 118: 1;   f(98): 1;   f(118): 1;   0,3 °C: 1 pont') },
      { say: 'A tipikus hiba: x helyére az évszámot, 2018-at írják. Mindig olvasd el, mit jelent a változó!', show: jegyzet('x ≠ 2018! Mindig olvasd el, mit jelent a változó a szövegben.') },
    ] },
    // 21
    { kicker: '8. feladat', title: 'Leolvasás a grafikonról', steps: [
      KARTYA('A nyolcadik egy gyakorló feladat. Az ábrán egy függvény grafikonja látható. Olvasd le az értelmezési tartományát, az értékkészletét, az f mínusz 2 értékét, és oldd meg az f x egyenlő 1 egyenletet!', 8, 3, GY, null,
        'Az ábrán az f függvény grafikonja látható (a teli pont a grafikon része, az üres karika nem).\na) Add meg az f értelmezési tartományát és értékkészletét!\nb) Mennyi f(−2)?          c) Oldd meg az f(x) = 1 egyenletet!'),
    ] },
    // 22
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'Itt a grafikon. Két darabból áll: egy egyenesdarabból mínusz 5 és mínusz 2 között, és egy V alakú részből mínusz 2 és 4 között.',
        show: [GR('u', UGRO, 'két darabból álló grafikon', 640), cs('u', { mutat: ['g1+a1+a2', 'g2+b1+b2'] })] },
      { say: 'Az értelmezési tartomány: a bal szélső pont mínusz 5, teli; a jobb szélső 4, teli. Mínusz 5-től 4-ig, mindkét végpont benne van.', show: sor('blue', 'a', `${D} = [−5; 4]`) },
      { say: 'Az értékkészlet: a legkisebb érték mínusz 2, a bal végén, a legnagyobb 3. Az 1-et a bal darab nem veszi fel, de a jobb igen. Mínusz 2-től 3-ig, minden érték.', show: sor('purple', 'a', `${R} = [−2; 3]`) },
      { say: 'f mínusz 2: a mínusz 2-nél az alsó karika üres, a felső pont teli. Tehát f mínusz 2 egyenlő 3.', show: sor('green', 'b', 'f(−2) = 3   (a teli pont számít, az üres karika nem)') },
      { say: 'f x egyenlő 1: húzzunk vízszintes egyenest az 1-es magasságban! A bal darabon az 1 éppen az üres karikánál lenne: az nem megoldás. A jobb darabon két metszéspont van: 0 és 2.', show: [cs('u', { mutat: ['c', 'm1+m2'] }), sor('amber', 'c', 'f(x) = 1   ⟶   x = 0   vagy   x = 2      (a −2 nem!)')] },
      { say: 'Ellenőrzés: a jobb darab az x mínusz 1 abszolút értéke. 0-nál és 2-nél is 1 jön ki.', show: ELL('|0 − 1| = 1 ✓      |2 − 1| = 1 ✓') },
      { say: 'Az eredmények: mínusz 5-től 4-ig, mínusz 2-től 3-ig, f mínusz 2 egyenlő 3, és x egyenlő 0 vagy 2.', show: valasz(`${D} = [−5; 4],   ${R} = [−2; 3],   f(−2) = 3,   x = <b>0</b> vagy <b>2</b>`) },
    ] },
    // 23
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Negatív szám behelyettesítésénél zárójel, abszolút értéknél pozitív szám.', show: sor('blue', '1', 'behelyettesítés: zárójel;   |−2| = 2') },
      { say: 'Szöveges feladatnál olvasd el, mit jelent a változó: kilométer, vagy az 1900 óta eltelt évek.', show: sor('purple', '2', 'a változó jelentése: x = 118, nem 2018') },
      { say: 'Az értékkészlethez rajzolj! Teljes négyzetes alaknál a négyzet legalább 0, intervallumnál a végpontok és a csúcs dönt.', show: sor('green', '3', `értékkészlet: ${N('(x − u)')} ≥ 0;   intervallumon: végpontok + csúcs`) },
      { say: 'Grafikonnál a teli pont számít, az üres karika nem. Értelmezési tartomány az x tengelyen, értékkészlet az y tengelyen.', show: sor('amber', '4', 'teli pont: része,  üres karika: nem része') },
    ] },
    // 24
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hat érettségi feladat, 22 pont, és két gyakorló feladat! Jöjjön a házi kihívás: egy mobilszolgáltató havidíja 2000 forint, ebben 100 perc beszélgetés van. A 100 perc fölötti percekért percenként 15 forintot kell fizetni.',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Egy mobilszolgáltató havidíja 2000 Ft, ez 100 perc beszélgetést tartalmaz. A 100 perc fölötti percekért percenként 15 Ft-ot kell fizetni.\na) Írd fel a havi díjat a lebeszélt percek (x) függvényében!\nb) Mennyi a díj 160 perc után?          c) Hány percet beszélt, aki 3500 Ft-ot fizetett?' } },
      { say: 'Segítség: ez egy szakaszosan megadott függvény. 100 percig a díj állandó, utána minden perc 15 forinttal növeli.', show: jegyzet('Tipp: ha x ≤ 100, akkor 2000;   ha x &gt; 100, akkor 2000 + 15(x − 100)') },
      { say: 'Ezzel a függvény fogalma a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan a függvény fogalma! 💪') },
    ] },
  ],
};
