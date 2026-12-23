// Érettségi · Emelt szint · 10. Analízis · 10.2 A derivált és a deriválási szabályok (CSAK EMELT) · EMELT FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű érettségi feladatok: 2026. okt. 9. c), 2021. máj. 7. b), 2023. máj. 9. b), 2026. máj. 7. c)
// (összesen 28 pont; a pontozás a javítási-értékelési útmutatókból), négy saját gyakorló feladat és a házi kihívás.
// Más videóban már szerepel (csak visszautalás): 2023. okt. 4. b) – 6.2 E FM (g, g′, g″ – egyenletrendszer).
// A feladatok integrálos részei (2026. okt. 9. b), 2023. máj. 9. a), 2026. máj. 7. b)) a 10.4 videóba valók; a 2026. okt. 9. a) csak említve.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. Grafikonok: ../../../08_fuggvenyek/grafikon.js, ../abrak102.js.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../../08_fuggvenyek/grafikon');
const D = require('../abrak102');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const RSZ = (...L) => `<span style="display:inline-flex;align-items:center;vertical-align:middle"><span style="font-size:1.9em;line-height:1;margin-right:.1em">{</span><span style="display:inline-flex;flex-direction:column;line-height:1.15">${L.map((l) => `<span>${l}</span>`).join('')}</span></span>`;

// ---- 2. feladat: feldobott labda, h(t) = 20t − 5t² ----
const OL = { from: 0, to: 4.6, lo: -2, hi: 25, sz: 600, lepesY: 5, xnev: 't', ynev: 'h' };
const LABDA = G.koord({ ...OL,
  gorbek: [{ k: 'h', f: (t) => 20 * t - 5 * t * t, from: 0, to: 4, szin: 'lila', nev: 'h(t)', nevX: 3.3, latszik: true }],
  pontok: [{ k: 'P1', x: 1, y: 15, szin: 'kek', cimke: '(1; 15)', bal: true }, { k: 'P2', x: 2, y: 20, szin: 'piros', cimke: '(2; 20)' },
    { k: 'P4', x: 4, y: 0, szin: 'zold', cimke: '(4; 0)', bal: true }],
  vonalak: [D.egyenes(OL, 'e1', 1, 15, 10, 'kek', false), D.egyenes(OL, 'e2', 2, 20, 0, 'piros', false), D.egyenes(OL, 'e4', 4, 0, -20, 'zold', false)] });

// ---- a fejtörő: szakaszmérés, s(t) = 2,5t + 0,3 sin(πt/2) ----
const OF = { from: 0, to: 4.6, lo: 0, hi: 11, sz: 600, lepesY: 2, xnev: 't', ynev: 's' };
const sF = (t) => 2.5 * t + 0.3 * Math.sin((Math.PI * t) / 2);
const SZAKASZ = G.koord({ ...OF,
  gorbek: [{ k: 's', f: sF, from: 0, to: 4, szin: 'lila', nev: 's(t)', nevX: 3.6, latszik: true }],
  pontok: [{ k: 'A', x: 0, y: 0, szin: 'kek' }, { k: 'B', x: 4, y: 10, szin: 'kek', cimke: '(4; 10)', bal: true },
    { k: 'T1', x: 1, y: sF(1), szin: 'piros' }, { k: 'T2', x: 3, y: sF(3), szin: 'piros' }],
  vonalak: [D.egyenes(OF, 'sz', 0, 0, 2.5, 'zold'), D.egyenes(OF, 'e1', 1, sF(1), 2.5, 'piros', false), D.egyenes(OF, 'e2', 3, sF(3), 2.5, 'piros', false)] });

// ---- 3. feladat: síugrósánc, g(x) = 0,01x³ − 0,8x + 3,5 ----
const OS = { from: 0, to: 9.5, lo: -0.5, hi: 4, sz: 600 };
const gS = (x) => 0.01 * x ** 3 - 0.8 * x + 3.5;
const SANC = G.koord({ ...OS,
  gorbek: [{ k: 'f', f: gS, from: 0, to: 6, szin: 'lila', nev: 'f', nevX: 2.5, latszik: true }, { k: 'g', f: gS, from: 6, to: 8.6, szin: 'lila', szag: true }],
  pontok: [{ k: 'P', x: 6, y: gS(6), szin: 'kek', cimke: '(6; 0,86)', fent: false }],
  vonalak: [D.egyenes(OS, 'e', 6, gS(6), 0.28, 'piros', false)] });

// ---- 4. feladat: Petra dobása, y = −90/529 · x² + x + 2 ----
const OP = { from: -1, to: 5.5, lo: 0, hi: 4.5, sz: 600 };
const aP = -90 / 529;
const PETRA = G.koord({ ...OP,
  gorbek: [{ k: 'p', f: (x) => aP * x * x + x + 2, szin: 'lila', nev: 'parabola', nevX: 2.2 }],
  pontok: [{ k: 'P', x: 0, y: 2, szin: 'kek', cimke: 'P(0; 2)', latszik: true }, { k: 'Q', x: 4.6, y: 3, szin: 'kek', cimke: 'Q(4,6; 3)', bal: true, latszik: true }],
  vonalak: [D.egyenes(OP, 'e', 0, 2, 1, 'piros')] });

// ---- 6. feladat: f(x) = −x³ + kx, a k = 6 esetben ----
const OK = { from: 0, to: 3, lo: -2, hi: 8, sz: 600, lepesY: 2 };
const KOB = G.koord({ ...OK,
  gorbek: [{ k: 'f', f: (x) => -(x ** 3) + 6 * x, from: 0, szin: 'lila', nev: 'k = 6', nevX: 2.45 }],
  pontok: [{ k: 'E1', x: 1, y: 5, szin: 'kek', cimke: '(1; 5)', fent: false }, { k: 'E2', x: 2, y: 4, szin: 'kek', cimke: '(2; 4)', fent: false },
    { k: 'M', x: 14 / 9, y: 20 / 3, szin: 'piros', cimke: 'M', bal: true }],
  vonalak: [D.egyenes(OK, 'e1', 1, 5, 3, 'zold', false), D.egyenes(OK, 'e2', 2, 4, -6, 'zold', false),
    { k: 'mv', x1: 14 / 9, y1: 20 / 3, x2: 14 / 9, y2: 0, szin: 'piros', szag: true }] });

// ---- 7. feladat: g(x) = x³ − 12x² + 21x − 4 ----
const OH = { from: -1, to: 9.5, lo: -115, hi: 25, sz: 600, lepesY: 20 };
const HARMAD = G.koord({ ...OH,
  gorbek: [{ k: 'g', f: (x) => x ** 3 - 12 * x * x + 21 * x - 4, szin: 'lila', nev: 'g', nevX: 8.9 }],
  pontok: [{ k: 'mx', x: 1, y: 6, szin: 'piros', cimke: 'max: (1; 6)' }, { k: 'mn', x: 7, y: -102, szin: 'kek', cimke: 'min: (7; −102)', fent: false, bal: true }] });

// ---- 8. feladat: az 1/x érintői és a tengelyek háromszöge ----
const OX = { from: 0, to: 4.8, lo: 0, hi: 4.5, sz: 560 };
const HIP = D.bovit(G.koord({ ...OX,
  gorbek: [{ k: 'f', f: (x) => 1 / x, from: 0.22, szin: 'lila', nev: 'y = 1/x', nevX: 3.4, latszik: true }],
  pontok: [{ k: 'T1', x: 1, y: 1, szin: 'kek', cimke: '(1; 1)' }, { k: 'T2', x: 2, y: 0.5, szin: 'zold', cimke: '(2; ½)' }],
  vonalak: [D.egyenes(OX, 'e1', 1, 1, -1, 'kek', false), D.egyenes(OX, 'e2', 2, 0.5, -0.25, 'zold', false)] }),
D.reteg(OX, [{ k: 'h1', sokszog: [[0, 0], [2, 0], [0, 2]], szin: 'kek' }, { k: 'h2', sokszog: [[0, 0], [4, 0], [0, 1]], szin: 'zold' }]));

module.exports = {
  id: 'erettsegi_10_2_emelt_derivalas_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 10. Analízis',
  lesson: 'A derivált és a deriválási szabályok – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. A tananyagvideóban megtanultad a deriválást. Most négy emelt szintű érettségi feladaton gyakorolunk, ez 28 pont, és lesz négy gyakorló feladat is.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Az autópályán szakaszmérés van: két kamera 10 kilométerre egymástól. Egy autó 4 perc alatt ér át. A sofőr azt mondja: egy pillanatig sem mentem 130 fölött. Igaza lehet?',
      show: [{ t: 'iras', text: '10 km, 4 perc', at: 0.2 }, { t: 'iras', text: 'sosem ment 130 fölött?', at: 0.5 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A választ a második feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz deriválás, pillanatnyi sebesség, érintő egy modellben, és paraméteres függvények.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Deriválási szabályok', szo: 'deriválás' }, { html: 'Pillanatnyi sebesség', szo: 'sebesség' },
        { html: 'Érintő egy modellben', szo: 'érintő' }, { html: 'Paraméteres függvények', szo: 'paraméteres' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 10. Analízis · 10.2', title: 'A derivált és a deriválási szabályok – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Bemelegítés: deriválás', steps: [
      KARTYA('Az első egy gyakorló feladat, bemelegítésnek. Deriváld az öt függvényt! Mindegyiknél először azt döntsd el, melyik szabály kell.', 1, 1, GY, null,
        `Deriváld az alábbi függvényeket!\na)  f(x) = 3${K('x', 4)} − ${tort(2, 'x')} + √x      b)  g(x) = x · ln x      c)  h(x) = ${tort('x', `${N('x')} + 1`)}\nd)  k(x) = ${K('e', `−${N('x')}`)}      e)  m(x) = ${K(`(${N('x')} − 4x)`, 3)}`),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Az a) összeg: tagonként deriválunk, hatványalakban. 3x a negyediken deriváltja 12x a köbön. Mínusz 2 x a mínusz elsőn deriváltja plusz 2 per x négyzet. A gyök x-é 1 per 2 gyök x.',
        show: sor('blue', 'a', `f′(x) = 12${K('x', 3)} + ${tort(2, N('x'))} + ${tort(1, '2√x')}`) },
      { say: 'A b) szorzat: 1-szer ln x, plusz x-szer 1 per x. Ez ln x plusz 1.', show: sor('purple', 'b', `g′(x) = 1 · ln x + x · ${tort(1, 'x')} = ln x + 1`) },
      { say: 'A c) hányados: 1-szer x négyzet plusz 1, mínusz x-szer 2x, per a nevező négyzete. A számláló 1 mínusz x négyzet.',
        show: sor('purple', 'c', `h′(x) = ${tort(`1 · (${N('x')} + 1) − x · 2x`, N(`(${N('x')} + 1)`))} = ${tort(`1 − ${N('x')}`, N(`(${N('x')} + 1)`))}`) },
      { say: 'A d) összetett: a külső e a valamiediken, önmaga. A belső mínusz x négyzet, a deriváltja mínusz 2x.', show: sor('green', 'd', `k′(x) = ${K('e', `−${N('x')}`)} · (−2x) = −2x${K('e', `−${N('x')}`)}`) },
      { say: 'Az e) is összetett: 3-szor a belső a négyzeten, szorozva a belső deriváltjával, 2x mínusz 4-gyel.', show: sor('green', 'e', `m′(x) = 3${N(`(${N('x')} − 4x)`)} · (2x − 4)`) },
      { say: 'Ellenőrzés a c)-ben: x egyenlő 2-nél mínusz 3 per 25, vagyis mínusz 0,12. A számológépes differenciahányados is ennyi.', show: ELL(`h′(2) = ${tort(-3, 25)} = −0,12;   ${tort('h(2,001) − h(2)', '0,001')} ≈ −0,12 ✓`) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'A feldobott labda', steps: [
      KARTYA('A második is gyakorló feladat. Egy labdát függőlegesen feldobunk, a magassága t másodperc múlva 20t mínusz 5t négyzet méter. Mekkora a sebessége 1 másodperc múlva? Mikor és milyen magasan fordul vissza? Mekkora sebességgel ér földet?', 2, 1, GY, null,
        `Egy labdát függőlegesen feldobunk. A magassága t másodperc múlva h(t) = 20t − 5${N('t')} méter (0 ≤ t ≤ 4).\na)  Mekkora a labda pillanatnyi sebessége t = 1 s-nál?\nb)  Mikor van a legmagasabban, és milyen magasan?\nc)  Mekkora sebességgel ér földet?`),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: a sebesség a derivált', steps: [
      { say: 'Az ötlet: a pillanatnyi sebesség a magasság deriváltja. v t egyenlő 20 mínusz 10t. Az a) részben v 1 egyenlő 10 méter per szekundum: ennyivel emelkedik.',
        show: [GR('l', LABDA, 'a h(t) = 20t − 5t² grafikon három érintővel'), cs('l', { mutat: ['P1', 'e1'] }), sor('blue', 'a', 'v(t) = h′(t) = 20 − 10t,     v(1) = 10 m/s')] },
      { say: 'A b) részben: a legmagasabb pontban a labda egy pillanatra megáll, a sebessége 0. 20 mínusz 10t egyenlő 0, t egyenlő 2. A magasság h 2 egyenlő 40 mínusz 20, az 20 méter. Itt az érintő vízszintes.',
        show: [cs('l', { mutat: ['P2', 'e2'] }), sor('purple', 'b', 'v(t) = 0  ⟶  t = 2 s,     h(2) = 40 − 20 = 20 m')] },
      { say: 'A c) részben: földet ér, ha h t egyenlő 0. 5t-szer 4 mínusz t egyenlő 0, t egyenlő 4. A sebesség v 4 egyenlő mínusz 20. A mínusz jel azt jelenti: lefelé mozog.',
        show: [cs('l', { mutat: ['P4', 'e4'] }), sor('green', 'c', 'h(t) = 5t(4 − t) = 0  ⟶  t = 4 s,     v(4) = −20 m/s')] },
      { say: 'Az eredmény: 10 méter per szekundum, a 2. másodpercben 20 méter magasan, és 20 méter per szekundummal ér földet.', show: valasz('a) <b>10 m/s</b>     b) <b>t = 2 s, 20 m</b>     c) <b>20 m/s</b> (lefelé)') },
      { say: 'Ellenőrzés: a gyorsulás a sebesség deriváltja, mínusz 10. Ez a nehézségi gyorsulás, lefelé. Stimmel.', show: ELL('a(t) = v′(t) = −10 m/s²   (≈ −g) ✓') },
      { say: 'A tipikus hiba: a legmagasabb pontot a h nulla helyeinél keresik. Ott a labda a földön van! A legmagasabb pont ott van, ahol a derivált nulla.', show: jegyzet('Legmagasabb pont: h′(t) = 0, nem h(t) = 0!') },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a szakaszmérés', steps: [
      { say: 'És itt a videó eleji kérdés! 10 kilométer 4 perc alatt. Az átlagsebesség 10 kilométer osztva 4 hatvanad órával, vagyis 150 kilométer per óra.',
        show: [GR('f', SZAKASZ, 'az autó út–idő grafikonja, a szelő és két vele párhuzamos érintő'), cs('f', { mutat: ['A', 'B', 'sz'] }), sor('blue', '1', `v<sub>átl</sub> = 10 km : ${tort(4, 60)} h = 150 km/h`)] },
      { say: 'Az átlagsebesség a zöld szelő meredeksége. Ha végig 130 alatt ment volna, a grafikon minden érintője laposabb lenne, és 4 perc alatt legfeljebb 8,7 kilométert tehetett volna meg.',
        show: sor('purple', '2', '130 km/h-val 4 perc alatt:   130 · 4/60 ≈ 8,7 km &lt; 10 km') },
      { say: 'Sőt, több is igaz: biztosan volt olyan pillanat, amikor pontosan 150-nel ment. Ott az érintő párhuzamos a szelővel. Ez a Lagrange-féle középértéktétel.',
        show: [cs('f', { mutat: ['T1', 'e1', 'T2', 'e2'] }), sor('green', '3', 'van olyan pillanat, amikor s′(t) = v<sub>átl</sub>   (érintő ∥ szelő)')] },
      { say: 'Tehát a sofőrnek nincs igaza: valamikor legalább 150-nel ment.', show: valasz('Nincs igaza: volt pillanat, amikor <b>pontosan 150 km/h</b>-val ment.') },
    ] },
    // 7
    { kicker: '3. feladat', title: 'A síugrósánc érintője', steps: [
      KARTYA('A harmadik feladat 2026 októberéből való, 4 pontért. A síugrósánc pályáját a 0,01x a köbön mínusz 0,8x plusz 3,5 függvény írja le, egy egység 10 méter. A síelő a sánc végéről, az x egyenlő 6 pontból érintőirányban repül tovább. Írd fel ennek az érintőnek az egyenletét!', 3, 2,
        '2026. október · emelt, II. rész, 9. c)', 4,
        `A szabad stílusú síversenyzés egyik ágában a sportolók egy meredek sáncon lecsúszva, majd a sánc végéről elrugaszkodva látványos trükköket mutatnak be a levegőben. A síugrósánc oldalnézetét elhelyeztük egy derékszögű koordináta-rendszerben, ahol egy egység a valóságban 10 méternek felel meg. Ebben a koordináta-rendszerben az x tengely a talaj szintje, a sánc legfelső pontja pedig az y tengelyre illeszkedik. Az f függvény grafikonja a síelők pályáját szemlélteti a sáncon. Az f függvény hozzárendelési szabálya f: [0; 6] → ℝ, f(x) = 0,01${K('x', 3)} − 0,8x + 3,5.\nAz elugrás pillanatától a síelők röppályája egy rövid ideig érintőirányban folytatódik. A röppályának ez a része a modellben a g: ℝ → ℝ, g(x) = 0,01${K('x', 3)} − 0,8x + 3,5 függvény grafikonjához az x = 6 abszcisszájú pontjában húzott érintőegyenesre illeszkedik. (A g függvény az f kiterjesztése a valós számok halmazára.)\nc) Határozza meg ennek az érintőegyenesnek az egyenletét!`),
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Az ötlet: érintő adott pontban. Kell az érintési pont és a meredekség. Az érintési pont: g 6 egyenlő 2,16 mínusz 4,8 plusz 3,5, az 0,86.',
        show: [GR('s', SANC, 'a sánc grafikonja és az érintő az x = 6 pontban'), cs('s', { mutat: ['P'] }), sor('blue', '1', 'g(6) = 0,01 · 216 − 4,8 + 3,5 = 0,86   ⟶   (6; 0,86)')] },
      { say: 'A derivált: g vessző x egyenlő 0,03x négyzet mínusz 0,8. A meredekség g vessző 6 egyenlő 1,08 mínusz 0,8, az 0,28.',
        show: sor('purple', '2', `g′(x) = 0,03${N('x')} − 0,8   ⟶   m = g′(6) = 1,08 − 0,8 = 0,28`) },
      { say: 'Az érintő: y egyenlő 0,28-szor x mínusz 6, plusz 0,86. Rendezve y egyenlő 0,28x mínusz 0,82.',
        show: [cs('s', { mutat: ['g', 'e'] }), valasz('y = 0,28(x − 6) + 0,86   ⟶   <b>y = 0,28x − 0,82</b>')] },
      { say: 'Ellenőrzés: x egyenlő 6-nál 1,68 mínusz 0,82, az 0,86. Átmegy az érintési ponton.', show: ELL('0,28 · 6 − 0,82 = 0,86 ✓') },
      { say: 'Ez 4 pont: az érintési pont 1, a deriváltfüggvény 1, a meredekség 1, az egyenlet 1 pont. A pozitív meredekség azt jelenti, hogy a sánc vége felfelé ível: a síelő felfelé rugaszkodik el. A feladat a) és b) részét, a magasságot és az integrállal számolt területet, a 10.4-es videóban nézzük meg.',
        show: [pontok('(6; 0,86): 1 + g′(x): 1 + m = 0,28: 1 + egyenlet: 1 pont'), jegyzet('a) f(0) = 3,5 → 35 m;  b) terület integrállal: 10.4 videó.')] },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Petra büntetődobása', steps: [
      KARTYA('A negyedik feladat 2021 májusából való, 8 pontért. Petra 2 méter magasról, 45 fokos szögben dobja a labdát a 4,6 méterre lévő, 3 méter magas gyűrűre. Add meg a parabolát, ami átmegy a P 0; 2 és a Q 4,6; 3 ponton, és a P-beli érintőjének irányszöge 45 fok!', 4, 2,
        '2021. május · emelt, II. rész, 7. b)', 8,
        `A kosárlabda büntetődobást 4,6 méter távolságról kell elvégezni, a gyűrű 3 méter magasan van. Petra a dobás pillanatában 2 méter magasságból engedi el a labdát, és az ideális, vízszintessel bezárt 45°-os szögre törekszik a dobás indításánál.\nb) Petra dobásának modellezéséhez határozza meg annak a parabolának az egyenletét, amely áthalad a P(0; 2) és a Q(4,6; 3) ponton, a P pontban húzott érintőjének irányszöge pedig 45°! A parabola egyenletét y = a${N('x')} + bx + c alakban adja meg!`),
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: három feltétel, három egyenlet', steps: [
      { say: 'Az ötlet: három ismeretlen, a, b és c, és három feltétel. A parabola az f x egyenlő ax négyzet plusz bx plusz c függvény grafikonja, ahol a nem nulla.',
        show: [GR('p', PETRA, 'a P és a Q pont, a parabola és a P-beli érintő'), sor('blue', '1', `f(x) = a${N('x')} + bx + c   (a ≠ 0)`)] },
      { say: 'Az első feltétel: átmegy a P 0; 2 ponton. f 0 egyenlő c, tehát c egyenlő 2.', show: sor('purple', '2', 'f(0) = 2   ⟶   c = 2') },
      { say: 'A második: a P-beli érintő irányszöge 45 fok. A meredekség tangens 45 fok, vagyis 1. A derivált 2ax plusz b, a nullában b. Tehát b egyenlő 1.',
        show: [cs('p', { mutat: ['e'] }), sor('purple', '3', 'f′(0) = m = tg 45° = 1;     f′(x) = 2ax + b   ⟶   f′(0) = b = 1')] },
      { say: 'A harmadik: átmegy a Q 4,6; 3 ponton. a-szor 4,6 a négyzeten, plusz 4,6, plusz 2 egyenlő 3. Ebből 21,16a egyenlő mínusz 3,6.',
        show: sor('purple', '4', `f(4,6) = a · ${N('4,6')} + 4,6 + 2 = 3   ⟶   21,16a = −3,6`) },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: a parabola', steps: [
      { say: 'a egyenlő mínusz 3,6 per 21,16, pontosan mínusz 90 per 529, kerekítve mínusz 0,17.',
        show: sor('blue', '5', `a = ${tort('−3,6', '21,16')} = −${tort(90, 529)} ≈ −0,17`) },
      { say: 'A parabola egyenlete: y egyenlő mínusz 0,17x négyzet plusz x plusz 2.',
        show: [GR('p2', PETRA, 'Petra dobásának parabolája'), cs('p2', { mutat: ['p', 'e'] }), valasz(`<b>y = −0,17${N('x')} + x + 2</b>   (pontosan a = −${tort(90, 529)})`)] },
      { say: 'Ellenőrzés a pontos a-val: 4,6-nál mínusz 3,6 plusz 4,6 plusz 2, az 3. A labda a gyűrűbe megy!', show: ELL(`−${tort(90, 529)} · 21,16 + 4,6 + 2 = −3,6 + 6,6 = 3 ✓`) },
      { say: 'Ez 8 pont: a függvény felírása 1, a c 1, a tangens 45 fok 1, a derivált 1, a b 1, a Q pont behelyettesítése 1, az a értéke 1, az egyenlet 1 pont.',
        show: pontok('f(x) = ax² + bx + c: 1 + c = 2: 1 + f′(0) = tg 45° = 1: 1 + f′(x): 1 + b = 1: 1 + f(4,6) = 3: 1 + a ≈ −0,17: 1 + egyenlet: 1 pont') },
      { say: 'A tipikus hiba: az irányszöget, a 45-öt írják be meredekségnek. A meredekség a szög tangense!', show: jegyzet('Irányszög α → meredekség m = tg α   (45° → 1, nem 45!)') },
    ] },
    // 12
    { kicker: '5. feladat', title: 'Vízszintes érintők', steps: [
      KARTYA('Az ötödik egy gyakorló feladat. f x egyenlő x négyzet plusz 3, per x mínusz 1. Hol vízszintes a grafikon érintője? És írd fel az érintő egyenletét az x egyenlő 2 pontban!', 5, 2, GY, null,
        `Adott az f(x) = ${tort(`${N('x')} + 3`, 'x − 1')} függvény (x ≠ 1).\na)  Mely pontokban vízszintes a grafikon érintője?\nb)  Írd fel a grafikon x₀ = 2 abszcisszájú pontjában húzott érintőjének egyenletét!`),
      { say: 'Az ötlet: vízszintes érintő ott van, ahol a derivált nulla. Hányadosszabály: 2x-szer x mínusz 1, mínusz x négyzet plusz 3, per x mínusz 1 a négyzeten.',
        show: sor('blue', '1', `f′(x) = ${tort(`2x(x − 1) − (${N('x')} + 3)`, N('(x − 1)'))} = ${tort(`${N('x')} − 2x − 3`, N('(x − 1)'))}`) },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Egy tört akkor nulla, ha a számlálója nulla. x négyzet mínusz 2x mínusz 3 egyenlő 0, a gyökök 3 és mínusz 1. Egyik sem 1, mindkettő jó.',
        show: sor('purple', 'a', `${N('x')} − 2x − 3 = 0   ⟶   x = 3  vagy  x = −1`) },
      { say: 'A pontok: f 3 egyenlő 12 per 2, az 6. f mínusz 1 egyenlő 4 per mínusz 2, az mínusz 2. A vízszintes érintők a 3; 6 és a mínusz 1; mínusz 2 pontban vannak.',
        show: valasz('a) vízszintes érintő:   <b>(3; 6)</b>  és  <b>(−1; −2)</b>') },
      { say: 'A b) részben: f 2 egyenlő 7 per 1, az 7. A meredekség f vessző 2 egyenlő 4 mínusz 4 mínusz 3, per 1, az mínusz 3. Az érintő y mínusz 7 egyenlő mínusz 3-szor x mínusz 2, vagyis y egyenlő mínusz 3x plusz 13.',
        show: sor('green', 'b', 'f(2) = 7,   f′(2) = −3   ⟶   y − 7 = −3(x − 2)   ⟶   <b>y = −3x + 13</b>') },
      { say: 'Ellenőrzés: f vessző 3 egyenlő 9 mínusz 6 mínusz 3, per 4, az 0. És mínusz 3-szor 2 plusz 13, az 7.', show: ELL(`f′(3) = ${tort('9 − 6 − 3', 4)} = 0 ✓      −3 · 2 + 13 = 7 ✓`) },
      { say: 'A tipikus hiba: a hányados deriváltjánál a nevezőt is kibontják, és elvesznek a számolásban. A nevezőt hagyd szorzat alakban: úgysem lehet nulla!', show: jegyzet('f′(x) = 0  ⟺  a számláló = 0   (a nevezőt nem kell kibontani)') },
    ] },
    // 14
    { kicker: '6. feladat', title: 'Két érintő metszéspontja', steps: [
      KARTYA('A hatodik feladat 2023 májusából való, 8 pontért. f x egyenlő mínusz x a köbön plusz kx, ahol k valós paraméter. A grafikonhoz érintőt húzunk az x egyenlő 1 és az x egyenlő 2 pontban. Igazold, hogy a két érintő metszéspontjának első koordinátája k-tól függetlenül 14 kilenced!', 6, 3,
        '2023. május · emelt, II. rész, 9. b)', 8,
        `Adott az f: ℝ<sup>+</sup> → ℝ; f(x) = −${K('x', 3)} + kx függvény (k valós paraméter). Az f függvény grafikonjához egy-egy érintőt húzunk az x = 1, illetve az x = 2 abszcisszájú pontjában.\nb) Igazolja, hogy a két érintő metszéspontjának első koordinátája (a k paraméter értékétől függetlenül) ${tort(14, 9)}.`),
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: két érintő paraméterrel', steps: [
      { say: 'Az ötlet: a paraméter ne ijesszen meg, ugyanúgy számolunk, mintha szám lenne. A derivált: mínusz 3x négyzet plusz k.',
        show: [GR('k', KOB, 'a k = 6 esetben az f grafikonja és a két érintő'), sor('blue', '1', `f′(x) = −3${N('x')} + k`)] },
      { say: 'A meredekségek: f vessző 1 egyenlő k mínusz 3, f vessző 2 egyenlő k mínusz 12. Az érintési pontok: 1; k mínusz 1, és 2; 2k mínusz 8.',
        show: [cs('k', { mutat: ['E1', 'E2'] }), sor('purple', '2', 'm₁ = k − 3,  (1; k − 1);      m₂ = k − 12,  (2; 2k − 8)')] },
      { say: 'Az érintők: y egyenlő k mínusz 3-szor x mínusz 1, plusz k mínusz 1. Kibontva y egyenlő kx mínusz 3x plusz 2. A másik: y egyenlő kx mínusz 12x plusz 16.',
        show: [cs('k', { mutat: ['e1', 'e2'] }), sor('purple', '3', `${RSZ('y = (k − 3)(x − 1) + k − 1 = kx − 3x + 2', 'y = (k − 12)(x − 2) + 2k − 8 = kx − 12x + 16')}`)] },
      { say: 'A metszéspontban a két y egyenlő. A kx mindkét oldalon ott van, kiesik! Marad mínusz 3x plusz 2 egyenlő mínusz 12x plusz 16, vagyis 9x egyenlő 14.',
        show: [cs('k', { mutat: ['M', 'mv'] }), sor('green', '4', 'kx − 3x + 2 = kx − 12x + 16   ⟶   9x = 14   ⟶   x = 14/9')] },
    ] },
    // 16
    { kicker: '6. feladat', title: '6. válasz és pontozás', steps: [
      { say: 'Mivel a k kiesett, a metszéspont első koordinátája bármely k-ra 14 kilenced. Ezt kellett igazolni.', show: valasz(`x = <b>${tort(14, 9)}</b>,   k értékétől függetlenül ✓`) },
      { say: 'Ellenőrzés k egyenlő 6-ra: az érintők y egyenlő 3x plusz 2 és y egyenlő mínusz 6x plusz 16. 3x plusz 2 egyenlő mínusz 6x plusz 16, x egyenlő 14 kilenced. A grafikonon is ott metszik egymást.',
        show: ELL(`k = 6:   3x + 2 = −6x + 16   ⟶   x = ${tort(14, 9)} ✓`) },
      { say: 'Ez 8 pont: a derivált 1, a meredekségek 1, az érintési pontok 1, a két érintő egyenlete 1 plusz 1, a metszéspont egyenlete 1, az x 1, és a következtetés 1 pont.',
        show: pontok('f′: 1 + meredekségek: 1 + érintési pontok: 1 + két érintő: 1 + 1 + egyenlet: 1 + x = 14/9: 1 + következtetés: 1 pont') },
      { say: 'Ugyanennek a feladatnak az a) része egy terület, integrállal. Azt a 10.4-es videóban oldjuk meg.', show: jegyzet('A feladat a) része (medence területe, integrál): 10.4 videó.') },
      { say: 'Tipp: igazolós feladatnál ne helyettesíts be konkrét k-t a megoldásba, az csak ellenőrzés! A bizonyítás attól jó, hogy általános k-val számolsz.', show: jegyzet('„k-tól függetlenül”: végig betűvel számolj; a konkrét k csak ellenőrzés.') },
    ] },
    // 17
    { kicker: '7. feladat', title: 'Harmadfokú függvény paraméterei', steps: [
      KARTYA('A hetedik feladat 2026 májusából való, 8 pontért. A g x egyenlő x a köbön plusz bx négyzet plusz cx plusz d függvénynek az 1-ben és a 7-ben lokális szélsőértéke van, a lokális maximuma 6. Határozd meg b, c és d értékét!', 7, 3,
        '2026. május · emelt, II. rész, 7. c)', 8,
        `A valós számok halmazán értelmezett g(x) = ${K('x', 3)} + b${N('x')} + cx + d harmadfokú függvénynek x = 1-ben és x = 7-ben lokális szélsőértéke van, lokális maximumának értéke pedig 6.\nc) Határozza meg a b, c és d paraméterek értékét!`),
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: a derivált nulla', steps: [
      { say: 'Az ötlet: egy deriválható függvény lokális szélsőértékhelyén a derivált nulla, az érintő vízszintes. Tehát g vessző 1 és g vessző 7 is nulla.',
        show: sor('blue', '1', 'szélsőérték 1-ben és 7-ben   ⟶   g′(1) = g′(7) = 0') },
      { say: 'A derivált: 3x négyzet plusz 2bx plusz c. Beírjuk az 1-et és a 7-et.',
        show: sor('purple', '2', `g′(x) = 3${N('x')} + 2bx + c:     ${RSZ('g′(1) = 3 + 2b + c = 0', 'g′(7) = 147 + 14b + c = 0')}`) },
      { say: 'A másodikból kivonjuk az elsőt: a c kiesik. 144 plusz 12b egyenlő 0, b egyenlő mínusz 12. Visszaírva az elsőbe: 3 mínusz 24 plusz c egyenlő 0, c egyenlő 21.',
        show: sor('purple', '3', '144 + 12b = 0   ⟶   b = −12;      3 − 24 + c = 0   ⟶   c = 21') },
      { say: 'Ez ugyanaz a módszer, mint a 2023 októberi feladatnál a 6.2-es emelt videóban: a deriváltakra adott feltételekből egyenletrendszer.', show: jegyzet('Hasonló: 2023. okt. 4. b) – g(1), g′(1), g″(1) feltételekből p, q, r (6.2 emelt feladatmegoldó).') },
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: melyik a maximum?', steps: [
      { say: 'Most el kell dönteni, hol van a maximum: az 1-ben vagy a 7-ben? A második derivált: 6x mínusz 24. Az 1-ben mínusz 18, negatív: ott maximum van. A 7-ben 18, pozitív: ott minimum.',
        show: [GR('h', HARMAD, 'a g(x) = x³ − 12x² + 21x − 4 grafikonja'), sor('blue', '4', 'g″(x) = 6x − 24:   g″(1) = −18 &lt; 0  ⟶  max;     g″(7) = 18 &gt; 0  ⟶  min')] },
      { say: 'A lokális maximum értéke 6: g 1 egyenlő 1 mínusz 12 plusz 21 plusz d, az 10 plusz d. Ez 6, tehát d egyenlő mínusz 4.',
        show: [cs('h', { mutat: ['g', 'mx', 'mn'] }), sor('purple', '5', 'g(1) = 1 − 12 + 21 + d = 10 + d = 6   ⟶   d = −4')] },
      { say: 'Az eredmény: b egyenlő mínusz 12, c egyenlő 21, d egyenlő mínusz 4.', show: valasz(`b = <b>−12</b>,   c = <b>21</b>,   d = <b>−4</b>;     g(x) = ${K('x', 3)} − 12${N('x')} + 21x − 4`) },
      { say: 'Ellenőrzés: g vessző 7 egyenlő 147 mínusz 168 plusz 21, az 0. És g 1 egyenlő 1 mínusz 12 plusz 21 mínusz 4, az 6.', show: ELL('g′(7) = 147 − 168 + 21 = 0 ✓      g(1) = 1 − 12 + 21 − 4 = 6 ✓') },
      { say: 'Ez 8 pont: g vessző 1 és 7 nulla 1, a derivált 1, az egyenletrendszer 1, b 1, c 1, a második derivált 1, a max és min eldöntése 1, d 1 pont. Második derivált helyett elég az is, hogy pozitív főegyütthatós harmadfokú függvénynél a kisebbik hely a maximum. A tipikus hiba: d-t a 7-ből számolják, ott pedig minimum van!',
        show: pontok('g′(1) = g′(7) = 0: 1 + g′: 1 + rendszer: 1 + b: 1 + c: 1 + g″: 1 + max/min: 1 + d: 1 pont') },
    ] },
    // 20
    { kicker: '8. feladat', title: 'Az 1/x érintői és a tengelyek', steps: [
      KARTYA('Az utolsó, nyolcadik egy gyakorló feladat. Igazold, hogy az 1 per x függvény grafikonjának bármely érintője a két koordinátatengellyel 2 területegységnyi háromszöget zár be!', 8, 3, GY, null,
        `Adott az f: ℝ<sup>+</sup> → ℝ,  f(x) = ${tort(1, 'x')} függvény.\nIgazold, hogy a grafikon bármely pontjában húzott érintő a két koordinátatengellyel egy 2 területegységnyi háromszöget zár be!`),
    ] },
    // 21
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'Az ötlet: az érintési pont tetszőleges, ezért paraméterrel írjuk: a; 1 per a, ahol a pozitív. A derivált mínusz 1 per x négyzet, a meredekség mínusz 1 per a négyzet.',
        show: [GR('x', HIP, 'az 1/x grafikonja, két érintő és a tengelyekkel bezárt háromszögek', 560), sor('blue', '1', `(a; ${tort(1, 'a')}),   f′(x) = −${tort(1, N('x'))}   ⟶   m = −${tort(1, N('a'))}`)] },
      { say: 'Az érintő: y mínusz 1 per a egyenlő mínusz 1 per a négyzet, szorozva x mínusz a-val. Rendezve: y egyenlő mínusz x per a négyzet plusz 2 per a.',
        show: sor('purple', '2', `y = −${tort(1, N('a'))}(x − a) + ${tort(1, 'a')} = −${tort('x', N('a'))} + ${tort(2, 'a')}`) },
      { say: 'A tengelymetszetek: x egyenlő 0-nál y egyenlő 2 per a. y egyenlő 0-nál x egyenlő 2a.',
        show: sor('purple', '3', `x = 0:  y = ${tort(2, 'a')};      y = 0:  x = 2a`) },
      { say: 'A derékszögű háromszög területe a két befogó szorzatának fele: egy ketted szorozva 2a-val és 2 per a-val. Az a kiesik: a terület 2!',
        show: [cs('x', { mutat: ['T1', 'e1', 'h1'] }), valasz(`T = ${tort(1, 2)} · 2a · ${tort(2, 'a')} = <b>2</b>   (a-tól függetlenül) ✓`)] },
      { say: 'Ellenőrzés a 2-nél: az érintő y egyenlő mínusz egy negyed x plusz 1, a metszetek 4 és 1, a terület 4-szer 1 per 2, az 2.',
        show: [cs('x', { mutat: ['T2', 'e2', 'h2'] }), ELL(`a = 2:  y = −${tort('x', 4)} + 1,   T = ${tort('4 · 1', 2)} = 2 ✓`)] },
    ] },
    // 22
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Érintőnél mindig két dolog kell: az érintési pont, és a meredekség, ami a derivált értéke egy számként.', show: sor('blue', '1', 'érintő: pont (x₀; f(x₀)) + meredekség f′(x₀) → y − f(x₀) = f′(x₀)(x − x₀)') },
      { say: 'Irányszögből a meredekség a tangens. Vízszintes érintőnél és szélsőértékhelyen a derivált nulla.', show: sor('purple', '2', 'm = tg α;     vízszintes érintő, szélsőértékhely: f′(x₀) = 0') },
      { say: 'Mozgásnál a sebesség az út deriváltja, a gyorsulás a sebességé.', show: sor('green', '3', 'v = s′,   a = v′ = s″') },
      { say: 'Paraméteres feladatnál végig betűvel számolj, a feltételekből egyenletrendszer lesz. A végén ellenőrizz egy konkrét értékkel!', show: sor('amber', '4', 'paraméter: betűvel végig → egyenletrendszer → ellenőrzés konkrét értékkel') },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: négy emelt szintű érettségi feladat, 28 pont, és négy gyakorló feladat! Jöjjön a házi kihívás: az origóból érintőket húzunk az x négyzet mínusz 4x plusz 5 parabolához. Add meg az érintési pontokat és az érintők egyenletét!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Az origóból érintőket húzunk az f(x) = ${N('x')} − 4x + 5 függvény grafikonjához.\nAdd meg az érintési pontokat és az érintők egyenletét!` } },
      { say: 'Segítség: az érintési pont legyen a; f a, írd fel az érintőt a-val, és írd be az origót, mint a tananyagvideó külső pontos példájában!', show: jegyzet('Tipp: érintési pont (a; a² − 4a + 5), az érintőbe írd be a (0; 0) pontot!') },
      { say: 'Ezzel a deriválás is a zsebedben van. A következő lépés a függvényvizsgálat. Ügyes voltál, szia!', show: eredmeny('Megvan az emelt szintű deriválás! 💪') },
    ] },
  ],
};
