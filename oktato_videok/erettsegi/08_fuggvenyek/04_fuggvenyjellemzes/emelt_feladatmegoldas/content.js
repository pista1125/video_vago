// Érettségi · Emelt szint · 8. Függvények · 8.4 Függvények jellemzése · EMELT FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű érettségi feladatok: 2026. máj. 7. a), 2025. máj. 6. a), b), 2021. máj. 5. b), 2025. máj. 2. c), 2020. máj. 7. c),
// 2021. okt. 7. b) (összesen 32 pont; a pontozás a javítási-értékelési útmutatókból), egy saját gyakorló feladat és a házi kihívás.
// Más videóban már szerepel (csak visszautalás): 2025. máj. 6. c) – 8.3 E FM; 2020. okt. 1. a) – 6.3 E FM, 1. c) – 5.2 E FM; 2021. máj. 5. a) – 6.8 E FM;
// 2025. máj. 2. a) – 7.3 E FM, 2. b) – 6.6 E FM. A deriválást igénylő 2026. máj. 7. c) a 10.3 videóba kerül.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 27. Grafikonok: ../../grafikon.js, ../abrak84.js.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const { harom } = require('../../../../engine/halmazabra');
const A = require('../../../../engine/abrak');
const G = require('../../grafikon');
const J = require('../abrak84');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const rel = (bal, jel, jobb, muv, o) => lev(bal, jobb, muv, { jel, ...o });   // levezetéssor más relációval: ≥, ≤, &lt;, &gt;, ≠
const K = (x, k) => `${x}<sup>${k}</sup>`;
const H = (a, k) => `${a}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 580 });
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });

// ---- 1. feladat: a B, D, E függvény a ]−∞; 7[ intervallumon ----
const O1 = { from: -3, to: 9, lo: -6, hi: 8, sz: 560, racs: false, lepesY: 2 };
const KOB = G.koord({ ...O1,
  gorbek: [{ k: 'b', f: (x) => x ** 3 - 7, szin: 'kek', nev: 'B', nevX: 1.7 }, { k: 'd', f: (x) => (x - 7) ** 3, szin: 'lila', nev: 'D', nevX: 8.5 },
    { k: 'e1', f: (x) => 1 / (x - 7), from: -3, to: 6.85, szin: 'zold', nev: 'E', nevX: 3.5 }, { k: 'e2', f: (x) => 1 / (x - 7), from: 7.15, to: 9, szin: 'zold' }],
  sav: [{ k: 'iv', x1: -3, x2: 7, szin: '#ffe9a8' }],
  vonalak: [{ k: 'x7', x1: 7, y1: -6, x2: 7, y2: 8, szin: 'piros' }] });

// ---- 5. feladat (gyakorló): f(x) = 4x / (x² + 4) ----
const O5 = { from: -7, to: 7, lo: -2, hi: 2, sz: 620, lepesY: 1 };
const RAC = J.bovit(G.koord({ ...O5,
  gorbek: [{ k: 'f', f: (x) => (4 * x) / (x * x + 4), szin: 'lila', nev: 'f', nevX: 5.2 }],
  pontok: [{ k: 'mx', x: 2, y: 1, szin: 'piros', cimke: '(2; 1)' }, { k: 'mn', x: -2, y: -1, szin: 'piros', cimke: '(−2; −1)', fent: false, bal: true }],
  vonalak: [{ k: 'k1', x1: -7, y1: 1, x2: 7, y2: 1, szin: 'piros' }, { k: 'k2', x1: -7, y1: -1, x2: 7, y2: -1, szin: 'piros' }] }),
J.reteg(O5, [{ k: 'ry', ten: 'y', a: -1, b: 1, za: true, zb: true, szin: 'zold' }]));

// ---- 6. feladat: P, Q, R, H és a két vektor; utána az x(x + 2) függvény a [−2; 6] intervallumon ----
const O6 = { from: -3, to: 7, lo: -1, hi: 6, sz: 560 };
const PQR = J.bovit(G.koord({ ...O6,
  pontok: [{ k: 'P', x: -2, y: 0, szin: 'kek', cimke: 'P', latszik: true, bal: true }, { k: 'Q', x: 6, y: 0, szin: 'kek', cimke: 'Q', latszik: true },
    { k: 'R', x: 0, y: 5, szin: 'kek', cimke: 'R(0; 5)', latszik: true }, { k: 'H', x: 2.5, y: 0, szin: 'piros', cimke: 'H(x; 0)', fent: false }],
  vonalak: [{ k: 'pq', x1: -2, y1: 0, x2: 6, y2: 0, szin: 'kek', szag: false, latszik: true }] }),
J.reteg(O6, [{ k: 'v1', nyil: [-2, 0.15, 2.35, 0.15], szin: 'zold' }, { k: 'v2', nyil: [0, 5, 2.42, 0.25], szin: 'lila' },
  { k: 'n1', tx: 'PH', x: 0.2, y: 0.75, szin: 'zold' }, { k: 'n2', tx: 'RH', x: 1.9, y: 3, szin: 'lila' }]));
const O6b = { from: -3, to: 7, lo: -5, hi: 50, sz: 560, lepesY: 10, racs: false };
const SKAL = G.koord({ ...O6b,
  gorbek: [{ k: 'f', f: (x) => x * (x + 2), from: -2, to: 6, szin: 'lila', nev: 'x(x + 2)', nevX: 2.6 }],
  pontok: [{ k: 'mn', x: -1, y: -1, szin: 'piros', cimke: '(−1; −1)', fent: false }, { k: 'pa', x: -2, y: 0, szin: 'lila', cimke: '(−2; 0)', bal: true },
    { k: 'mx', x: 6, y: 48, szin: 'piros', cimke: '(6; 48)', bal: true }] });

// ---- 7. feladat: A, B, C és az y = 17/13 · x egyenes, függőleges távolságokkal ----
const O7 = { from: 0, to: 5.5, lo: 0, hi: 7, sz: 520 };
const m7 = 17 / 13;
const ILL = G.koord({ ...O7,
  gorbek: [{ k: 'e', f: (x) => m7 * x, szin: 'lila', nev: 'y = mx', nevX: 4.3 }],
  pontok: [{ k: 'A', x: 1, y: 3, szin: 'kek', cimke: 'A(1; 3)', bal: true }, { k: 'B', x: 3, y: 5, szin: 'kek', cimke: 'B(3; 5)', bal: true }, { k: 'C', x: 4, y: 4, szin: 'kek', cimke: 'C(4; 4)', fent: false }],
  vonalak: [{ k: 'd1', x1: 1, y1: 3, x2: 1, y2: m7, szin: 'piros', szag: false }, { k: 'd2', x1: 3, y1: 5, x2: 3, y2: 3 * m7, szin: 'piros', szag: false },
    { k: 'd3', x1: 4, y1: 4, x2: 4, y2: 4 * m7, szin: 'piros', szag: false }] });

module.exports = {
  id: 'erettsegi_8_4_emelt_fuggvenyjellemzes_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 8. Függvények',
  lesson: 'Függvények jellemzése – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az emelt tananyagban megismerted a paritást, a korlátosságot és a konvexitást. Most hat emelt szintű érettségi feladaton gyakorolunk, ez 32 pont, és lesz egy gyakorló feladat is.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Lehet-e egy függvény korlátos úgy, hogy se legnagyobb, se legkisebb értéke nincs?',
      show: [{ t: 'iras', text: 'korlátos', at: 0.2 }, { t: 'iras', text: 'de nincs max és min?', at: 0.5 }, { t: 'jel', text: '?', at: 0.8 }] },
    { say: 'A választ a gyakorló feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz konvexitás, tulajdonságok halmazábrán, értékkészlet igazolása, korlát egy modellben, és két szélsőérték-feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Konvexitás, besorolás', szo: 'konvexitás' }, { html: 'Értékkészlet igazolása', szo: 'értékkészlet' },
        { html: 'Korlát egy modellben', szo: 'korlát' }, { html: 'Szélsőérték-feladatok', szo: 'szélsőérték-feladat' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 8. Függvények · 8.4', title: 'Függvények jellemzése – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Melyik konkáv?', steps: [
      KARTYA('Az első feladat 2026 májusából való, 3 pontért. Öt függvény közül melyik konkáv a mínusz végtelentől 7-ig tartó intervallumon?', 1, 1,
        '2026. május · emelt, II. rész, 7. a)', 3,
        `Adja meg az alábbi függvények közül azoknak a betűjelét, amelyek konkávok a ]−∞; 7[ intervallumon! Válaszát itt nem kell indokolnia.\nA) ℝ → ℝ, x ↦ 7 − ${N('x')}      B) ℝ → ℝ, x ↦ ${K('x', 3)} − 7      C) ℝ → ℝ, x ↦ ${H(`(${tort('1', '7')})`, 'x')}\nD) ℝ → ℝ, x ↦ ${K('(x − 7)', 3)}      E) ℝ \\ {7} → ℝ, x ↦ ${tort('1', 'x − 7')}`),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Az ötlet: mindegyik egy alapfüggvény transzformáltja. Az alapfüggvény konvexitásából és a transzformációból döntünk. Az A a mínusz x négyzet, 7-tel feljebb tolva: a lefelé nyíló parabola mindenhol konkáv.',
        show: [GR('g1', KOB, 'az x³ − 7, az (x − 7)³ és az 1/(x − 7) grafikonja', 560), sor('green', '✓', `A) 7 − ${N('x')}: lefelé nyíló parabola, mindenhol konkáv`)] },
      { say: 'A B az x a köbön, 7-tel lejjebb tolva. Az x a köbön az origónál vált: a 0 és a 7 között már konvex. Nem jó.', show: [cs('g1', { mutat: ['iv', 'b'] }), sor('red', '✗', `B) ${K('x', 3)} − 7: a ]0; 7[ szakaszon konvex`)] },
      { say: 'A C egy exponenciális függvény, az egy heted alapú. Minden exponenciális függvény konvex. Nem jó.', show: sor('red', '✗', `C) ${H(`(${tort('1', '7')})`, 'x')}: exponenciális, konvex`) },
      { say: 'A D az x a köbön, 7-tel jobbra tolva. Az inflexiós pontja a 7-be kerül, és tőle balra konkáv. Ez jó!', show: [cs('g1', { mutat: ['d', 'x7'] }), sor('green', '✓', `D) ${K('(x − 7)', 3)}: inflexió x = 7-ben, tőle balra konkáv`)] },
      { say: 'Az E az 1 per x, 7-tel jobbra tolva. A negatív ága, ami most a 7-től balra van, konkáv. Ez is jó.', show: [cs('g1', { mutat: ['e1', 'e2'] }), sor('green', '✓', `E) ${tort('1', 'x − 7')}: a bal oldali ág konkáv`)] },
    ] },
    // 4
    { kicker: '1. feladat', title: '1. válasz és pontozás', steps: [
      { say: 'A válasz: A, D és E.', show: valasz('Konkáv a ]−∞; 7[ intervallumon: <b>A, D, E</b>') },
      { say: 'Ez 3 pont, minden jó betűjelért 1. Minden tévesen megadott betűjelért 1 pont levonás jár, ezért ne tippelj!', show: pontok('A, D, E: 1-1 pont;  minden téves betűjelért 1 pont levonás') },
      { say: 'A tipikus hiba a B: az x a köbön a negatív számokon konkáv, de a 0 és a 7 között már nem. Mindig nézd meg, hol van az inflexiós pont!', show: jegyzet(`${K('x', 3)} − 7 inflexiója a 0-ban van, nem a 7-ben!`) },
      { say: 'Ugyanennek a feladatnak a c) részében egy harmadfokú függvény paramétereit kell meghatározni a szélsőértékhelyekből. Ehhez deriválás kell: a 10.3-as videóban oldjuk meg.', show: jegyzet('A c) rész (deriválással): 10.3 videó.') },
    ] },
    // 5
    { kicker: '2. feladat', title: 'Tulajdonságok halmazábrán', steps: [
      KARTYA('A második feladat 2025 májusából való, 7 pontért. M a szigorúan monoton növekvő, K a konvex, A az alulról korlátos függvények halmaza. Helyezd el a szinusz, az 1 per x, a 2 az x-ediken és a gyök x függvényt a halmazábrán! Aztán satírozd a K metszet A, különbség M halmazt, és adj meg egy ilyen függvényt!', 2, 2,
        '2025. május · emelt, II. rész, 6. a), b)', 7,
        `Legyen a H alaphalmaz az egyváltozós valós függvények halmaza, M, K és A pedig a H alábbi részhalmazai:\nM = {az értelmezési tartományukon szigorúan monoton növekedő függvények};  K = {az értelmezési tartományukon konvex függvények};  A = {alulról korlátos függvények}.\na) Helyezze el az alábbi függvények betűjelét az ábra megfelelő részébe!   (4 pont)\nf: ℝ → ℝ, x ↦ sin x;    g: ℝ \\ {0} → ℝ, x ↦ ${tort('1', 'x')};    h: ℝ → ℝ, x ↦ 2<sup>x</sup>;    i: ℝ<sup>+</sup> ∪ {0} → ℝ, x ↦ √x\nb) Jelölje az ábrán satírozással a (K ∩ A) \\ M halmazt, és hozzárendelési szabályával adjon meg egy olyan j függvényt, amely ebbe a halmazba tartozik!   (3 pont)`),
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: a négy függvény helye', steps: [
      { say: 'Mindegyik függvényről három kérdés: szigorúan nő-e, konvex-e, alulról korlátos-e? A szinusz hullámzik: nem monoton, nem konvex, de mínusz 1-nél sosem kisebb. Csak az A-ban van.',
        show: [harom({ id: 'v', u: 'H', nevek: ['M', 'K', 'A'], ertek: { c: 'f', ki: 'g', abc: 'h', ac: 'i' }, size: 60 }), { t: 'do', id: 'v', put: [0] }] },
      { say: 'Az 1 per x mindkét ágon csökken, a negatív ágon konkáv, és alulról nem korlátos, hiszen a 0 bal oldalán tetszőlegesen kicsi. Egyik halmazban sincs: kívülre kerül.', show: { t: 'do', id: 'v', put: [1] } },
      { say: 'A 2 az x-ediken szigorúan nő, konvex, és mindig pozitív, tehát alulról korlátos. Mindhárom halmazban benne van.', show: { t: 'do', id: 'v', put: [2] } },
      { say: 'A gyök x szigorúan nő, alulról korlátos, mert legalább 0, de konkáv. Az M és az A közös részébe kerül, a K-n kívül.', show: { t: 'do', id: 'v', put: [3] } },
      { say: 'Ez 4 pont, minden helyesen elhelyezett függvény 1 pont.', show: pontok('f, g, h, i: 1-1 pont') },
    ] },
    // 7
    { kicker: '2. feladat', title: '2. megoldás: (K ∩ A) \\ M', steps: [
      { say: 'A b) részben a K és az A közös részét kell satírozni, az M-en kívül. Ezek a konvex, alulról korlátos, de nem szigorúan növekvő függvények.',
        show: [harom({ id: 'w', u: 'H', nevek: ['M', 'K', 'A'], ertek: {}, size: 60 }), { t: 'do', id: 'w', shade: '(K∩A)\\M', tone: 'purple', delay: 4 }] },
      { say: 'Példa: az x négyzet. Konvex, alulról korlátos, hiszen sosem negatív, és nem szigorúan monoton növekvő, mert a 0-ig csökken.', show: sor('green', '1', `j: ℝ → ℝ, x ↦ ${N('x')}:   konvex,   ${N('x')} ≥ 0,   nem szigorúan nő`) },
      { say: 'Jó lenne az egy ketted az x-ediken is: konvex, pozitív, és csökken.', show: sor('purple', '2', `vagy:  x ↦ ${H(`(${tort('1', '2')})`, 'x')}   (konvex, pozitív, csökken)`) },
    ] },
    // 8
    { kicker: '2. feladat', title: '2. válasz és pontozás', steps: [
      { say: 'A b) rész válasza tehát például a j x egyenlő x négyzet. Ez 3 pont: a satírozás 1, a megfelelő függvény 2 pont. Ha a megadott függvény csak két szempont szerint jó, 1 pont jár. A feladat c) részét a 8.3-as emelt videóban oldottuk meg.', show: [valasz(`(K ∩ A) \\ M:  pl. <b>j(x) = ${N('x')}</b>`), pontok('satírozás: 1 pont + megfelelő függvény: 2 pont')] },
    ] },
    // 9
    { kicker: '3. feladat', title: 'Értékkészlet igazolása', steps: [
      KARTYA('A harmadik feladat 2021 májusából való, 5 pontért. Mutasd meg, hogy a 3 per 1 plusz koszinusz x a négyzeten, plusz 2 függvény értékkészlete az egy kettedtől három kettedig tartó zárt intervallum!', 3, 2,
        '2021. május · emelt, II. rész, 5. b)', 5,
        `Mutassa meg, hogy az alábbi kijelentés igaz!\nAz f: ℝ → ℝ;  f(x) = ${tort('3', `${N('(1 + cos x)')} + 2`)} függvény értékkészlete az [${tort('1', '2')}; ${tort('3', '2')}] intervallum.`),
    ] },
    // 10
    { kicker: '3. feladat', title: '3. megoldás: egyenlőtlenséglánc', steps: [
      { say: 'Belülről kifelé építkezünk. A koszinusz mínusz 1 és 1 között van. Hozzáadunk 1-et: 0 és 2 között.', show: [rel('−1 ≤ cos x', '≤', '1', '+ 1'), rel('0 ≤ 1 + cos x', '≤', '2', 'négyzetre emelés (nemnegatív)')] },
      { say: 'Négyzetre emeljük: mivel nemnegatív, a sorrend marad, 0 és 4 között. Hozzáadunk 2-t: 2 és 6 között.', show: [rel(`0 ≤ ${N('(1 + cos x)')}`, '≤', '4', '+ 2'), rel(`2 ≤ ${N('(1 + cos x)')} + 2`, '≤', '6', 'reciprok:  a jelek megfordulnak')] },
      { say: 'Most reciprokot veszünk. A pozitív számokon az 1 per x szigorúan csökken, ezért a relációjelek megfordulnak: egy ketted és egy hatod közé esik.', show: rel(`${tort('1', '2')} ≥ ${tort('1', `${N('(1 + cos x)')} + 2`)}`, '≥', tort('1', '6'), '· 3      (az 1/x a pozitívakon csökken)') },
      { say: 'Szorzunk 3-mal: f x legfeljebb három ketted, és legalább három hatod, ami egy ketted.', show: [rel(`${tort('3', '2')} ≥ f(x)`, '≥', tort('3', '6'), 'egyszerűsítés'), rel(`${tort('3', '2')} ≥ f(x)`, '≥', tort('1', '2'))] },
    ] },
    // 11
    { kicker: '3. feladat', title: '3. megoldás: minden értéket felvesz', steps: [
      { say: 'Ez még csak annyi, hogy az értékek ebben az intervallumban vannak. Kell az is, hogy minden értéket fel is vegyen! A két végpontot felveszi: koszinusz mínusz 1-nél három kettedet, koszinusz 1-nél egy kettedet.', show: [lev('f(x)', `${tort('3', '0 + 2')} = ${tort('3', '2')}`, 'ha cos x = −1'), lev('f(x)', `${tort('3', '4 + 2')} = ${tort('1', '2')}`, 'ha cos x = 1')] },
      { say: 'És mivel f folytonos függvény, a kettő között minden értéket felvesz.', show: sor('purple', '•', 'f folytonos  ⟶  a két végpont között minden értéket felvesz') },
      { say: 'Ezzel beláttuk: az értékkészlet valóban az egy kettedtől három kettedig tartó zárt intervallum.', show: valasz(`R<sub>f</sub> = [${tort('1', '2')}; ${tort('3', '2')}]   ✓`) },
      { say: 'Ez 5 pont, a lánc minden lépése 1 pont. A legkényesebb lépés a reciprok: ott fordulnak a relációjelek, és ezt az 1 per x csökkenésével kell indokolni.', show: pontok('−1 ≤ cos x ≤ 1: 1 + négyzet: 1 + (+2): 1 + reciprok: 1 + ·3 és következtetés: 1 pont') },
      { say: 'Ugyanennek a feladatnak az a) részét, a paraméteres egyenletet, a 6.8-as emelt videóban oldottuk meg.', show: jegyzet('A feladat a) része: 6.8 emelt feladatmegoldó.') },
    ] },
    // 12
    { kicker: '4. feladat', title: 'Korlát egy populációs modellben', steps: [
      KARTYA('A negyedik feladat 2025 májusából való, 4 pontért. Egy populáció egyedszáma P t egyenlő E per 1 plusz k-szor 2 a mínusz ct-ediken, ahol E, k, c pozitív állandók. Igazold, hogy P t soha nem haladhatja meg az E eltartóképességet!', 4, 2,
        '2025. május · emelt, I. rész, 2. c)', 4,
        `Egy kis szigeten élő állatfajok populációinak egyedszámát egy modell szerint (jó közelítéssel) a következő képlet adja meg: P(t) = ${tort('E', `1 + k · ${H('2', '−ct')}`)}. A képletben P(t) az adott faj populációjának egyedszáma a vizsgálat kezdetétől számított t év elteltével, E, k és c pedig az adott faj populációjára jellemző pozitív állandók: E a sziget eltartóképessége.\nc) Igazolja, hogy egy populáció P(t) egyedszáma a modell szerint soha nem haladhatja meg a sziget (adott populációra jellemző) eltartóképességét!`),
    ] },
    // 13
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Azt kell belátni, hogy E per 1 plusz k-szor 2 a mínusz ct-ediken kisebb, mint E.', show: sor('blue', '•', `bizonyítandó:  ${tort('E', `1 + k · ${H('2', '−ct')}`)} &lt; E`) },
      { say: 'A 2 bármely kitevős hatványa pozitív. Szorzok a pozitív k-val: a szorzat is pozitív. Hozzáadok 1-et: a nevező nagyobb 1-nél.', show: [rel(H('2', '−ct'), '&gt;', '0', '· k      (k &gt; 0)'), rel(`k · ${H('2', '−ct')}`, '&gt;', '0', '+ 1'), rel(`1 + k · ${H('2', '−ct')}`, '&gt;', '1', 'reciprok:  a jel megfordul')] },
      { say: 'Mindkét oldal pozitív, reciprokot veszek, a jel megfordul: az 1 per nevező kisebb 1-nél. Szorzok a pozitív E-vel: P t kisebb, mint E.', show: [rel(tort('1', `1 + k · ${H('2', '−ct')}`), '&lt;', '1', '· E      (E &gt; 0)'), rel(tort('E', `1 + k · ${H('2', '−ct')}`), '&lt;', 'E')] },
      { say: 'Tehát P t mindig kisebb, mint E: a modell szerint a populáció sosem haladja meg az eltartóképességet. Ez 4 pont, a lánc minden lépése 1 pont.', show: [valasz('P(t) &lt; E minden t ≥ 0-ra ✓'), pontok('bizonyítandó állítás: 1 + nevező pozitív: 1 + átalakítás: 1 + 0 &lt; k · 2<sup>−ct</sup>: 1 pont')] },
      { say: 'Az E tehát felső korlát, de a P sosem veszi fel: nincs maximuma. A feladat a) részét a 7.3-as, a b) részét a 6.6-os emelt videóban oldottuk meg.', show: jegyzet('E: felső korlát, de nem maximum.   a) rész: 7.3 E,  b) rész: 6.6 E videó.') },
    ] },
    // 14
    { kicker: '5. feladat', title: 'Paritás, korlát, szélsőérték', steps: [
      KARTYA('Az ötödik egy gyakorló feladat. f x egyenlő 4x per x négyzet plusz 4. Vizsgáld meg paritás szempontjából, igazold, hogy mínusz 1 és 1 közé esik, és add meg a szélsőértékeit!', 5, 3, GY, null,
        `Adott az f: ℝ → ℝ,  f(x) = ${tort('4x', `${N('x')} + 4`)} függvény.\na) Páros, páratlan vagy egyik sem?\nb) Igazold, hogy minden valós x-re −1 ≤ f(x) ≤ 1!\nc) Add meg az f szélsőértékeit (helyét és értékét) és értékkészletét!`),
      { say: 'Az a) rész: az értelmezési tartomány a valós számok, szimmetrikus. f mínusz x egyenlő mínusz 4x per x négyzet plusz 4, ez mínusz f x: páratlan.', show: [lev('f(−x)', tort('4 · (−x)', `${N('(−x)')} + 4`)), lev('', `−${tort('4x', `${N('x')} + 4`)}`), lev('', '−f(x)', '<b>páratlan</b>')] },
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás: a korlátok', steps: [
      { say: 'A b) részhez a kulcs: x abszolút értéke mínusz 2, a négyzeten, sosem negatív. Kibontom a négyzetet, aztán hozzáadok 4-szer x abszolút értéket.', show: [rel(N('(|x| − 2)'), '≥', '0', 'négyzetre emelés'), rel(`${N('x')} − 4|x| + 4`, '≥', '0', '+ 4|x|'), rel(`${N('x')} + 4`, '≥', '4|x|', `: (${N('x')} + 4)      (pozitív)`)] },
      { say: 'Elosztjuk a pozitív x négyzet plusz 4-gyel: 4-szer x abszolút értéke per nevező legfeljebb 1. Ez éppen f x abszolút értéke. Tehát f x mínusz 1 és 1 között van.', show: [rel('1', '≥', tort('4|x|', `${N('x')} + 4`)), rel('1', '≥', '|f(x)|'), sor('purple', 'b', '|f(x)| ≤ 1   ⟶   −1 ≤ f(x) ≤ 1')] },
    ] },
    // 16
    { kicker: '5. feladat', title: '5. megoldás: szélsőértékek', steps: [
      { say: 'Az egyenlőség akkor áll, ha x abszolút értéke 2. f 2 egyenlő 8 per 8, az 1: ez a maximum. A páratlanság miatt f mínusz 2 egyenlő mínusz 1: ez a minimum.',
        show: [GR('g5', RAC, 'a 4x / (x² + 4) függvény grafikonja', 620), cs('g5', { mutat: ['f', 'k1', 'k2', 'mx', 'mn'] }), sor('green', 'c', 'maximum: x = 2-ben 1;    minimum: x = −2-ben −1')] },
      { say: 'Folytonos függvény, a minimum és a maximum között minden értéket felvesz: az értékkészlet a mínusz 1-től 1-ig tartó zárt intervallum.', show: [cs('g5', { mutat: ['ry'] }), sor('amber', 'R', 'R<sub>f</sub> = [−1; 1]')] },
      { say: 'Ellenőrzés: f 2 egyenlő 8 per 8, az 1. f 1 egyenlő 4 per 5, kisebb, mint 1.', show: ELL(`f(2) = ${tort('8', '8')} = 1 ✓,   f(1) = ${tort('4', '5')} &lt; 1 ✓`) },
      { say: 'Az eredmény: páratlan, korlátos, a maximum a 2-ben 1, a minimum a mínusz 2-ben mínusz 1.', show: valasz('páratlan;  −1 ≤ f(x) ≤ 1;  max: x = 2-ben <b>1</b>,  min: x = −2-ben <b>−1</b>;  R = [−1; 1]') },
      { say: 'Itt a korlátok egyben szélsőértékek is, mert a függvény fel is veszi őket. Ezt mindig ellenőrizd egy konkrét x-szel!', show: jegyzet('Korlát = szélsőérték csak akkor, ha a függvény <b>fel is veszi</b>.') },
    ] },
    // 17
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Lehet-e egy függvény korlátos úgy, hogy se maximuma, se minimuma nincs?', show: sor('blue', '❓', 'korlátos, de nincs se maximum, se minimum?') },
      { say: 'Igen! A legegyszerűbb példa: f x egyenlő x, a 0-tól 1-ig tartó nyílt intervallumon. Minden értéke 0 és 1 között van, tehát korlátos.', show: sor('purple', '1', 'f(x) = x,   x ∈ ]0; 1[:    0 &lt; f(x) &lt; 1') },
      { say: 'De a 0-t és az 1-et sosem veszi fel. Bármelyik értékénél van kisebb és nagyobb is: maximum és minimum nincs.', show: sor('green', '2', 'bármely értéknél van kisebb és nagyobb   ⟶   nincs max, nincs min') },
      { say: 'Tehát lehet. Ezért kell külön kérdés a korlát és a szélsőérték.', show: valasz('Lehet: pl. <b>f(x) = x</b> a ]0; 1[ intervallumon') },
    ] },
    // 18
    { kicker: '6. feladat', title: 'Skaláris szorzat szélsőértéke', steps: [
      KARTYA('A hatodik feladat 2020 májusából való, 7 pontért. Adottak a P mínusz 2; 0, a Q 6; 0 és az R 0; 5 pontok, a H pedig a PQ szakasz tetszőleges pontja. Hol legyen H, hogy a PH és az RH vektor skaláris szorzata maximális, illetve minimális legyen?', 6, 3,
        '2020. május · emelt, II. rész, 7. c)', 7,
        'A derékszögű koordináta-rendszerben adottak a P(–2; 0), Q(6; 0) és R(0; 5) pontok, a H pedig a PQ szakasz tetszőleges pontja.\nc) Adja meg a H pont koordinátáit úgy, hogy a <b>PH</b> és az <b>RH</b> vektorok skaláris szorzata maximális, illetve úgy is, hogy minimális legyen!'),
    ] },
    // 19
    { kicker: '6. feladat', title: '6. megoldás: a skaláris szorzat mint függvény', steps: [
      { say: 'Legyen H az x; 0 pont, ahol x mínusz 2 és 6 között van. A PH vektor x plusz 2; 0, az RH vektor x; mínusz 5.',
        show: [GR('g6', PQR, 'a P, Q, R pontok és a H pont a PQ szakaszon', 560), cs('g6', { mutat: ['H', 'v1', 'v2', 'n1', 'n2'] }), sor('blue', '•', 'H(x; 0),  −2 ≤ x ≤ 6:    PH = (x + 2; 0),   RH = (x; −5)')] },
      { say: 'A skaláris szorzat a megfelelő koordináták szorzatának összege: x plusz 2-szer x, plusz 0-szor mínusz 5. Ez x-szer x plusz 2.', show: [lev('PH · RH', '<span style="white-space:nowrap;font-size:.86em">(x + 2) · x + 0 · (−5)</span>'), lev('', 'x(x + 2)')] },
      { say: 'Tehát az x-szer x plusz 2 függvény szélsőértékeit keressük a mínusz 2-től 6-ig tartó zárt intervallumon. Ez már függvényjellemzés!', show: eredmeny('Keressük: f(x) = x(x + 2) szélsőértékeit a [−2; 6] intervallumon') },
    ] },
    // 20
    { kicker: '6. feladat', title: '6. megoldás: zárt intervallumon', steps: [
      { say: 'Felbontom a zárójelet: x négyzet plusz 2x. Teljes négyzetté alakítom: x plusz 1 a négyzeten, mínusz 1. A minimum a mínusz 1-nél van, az értéke mínusz 1. A mínusz 1 benne van az intervallumban.', show: [GR('g6b', SKAL, 'az x(x + 2) függvény a [−2; 6] intervallumon', 560), cs('g6b', { mutat: ['f', 'mn'] }), lev('x(x + 2)', `${N('x')} + 2x`, 'teljes négyzet'), lev('', `${N('(x + 1)')} − 1`, 'min.: x = −1-nél  −1')] },
      { say: 'A maximumhoz a végpontokat nézzük: a mínusz 1-ig csökken, onnan nő. f mínusz 2 egyenlő 0, f 6 egyenlő 48. A nagyobb a 48: a maximum a 6-nál van.', show: [cs('g6b', { mutat: ['pa', 'mx'] }), lev('f(−2)', '−2 · 0 = 0', null, { uj: true }), lev('f(6)', '6 · 8 = 48', 'max.: x = 6-nál  48')] },
      { say: 'Ellenőrzés: H mínusz 1; 0-nál PH egyenlő 1; 0, RH egyenlő mínusz 1; mínusz 5. A szorzat mínusz 1 plusz 0, az mínusz 1.', show: ELL('H(−1; 0):  PH = (1; 0),  RH = (−1; −5),  PH · RH = −1 + 0 = −1 ✓') },
    ] },
    // 21
    { kicker: '6. feladat', title: '6. válasz és pontozás', steps: [
      { say: 'A skaláris szorzat a H1 mínusz 1; 0 pontban minimális, és a H2 egyenlő Q, vagyis a 6; 0 pontban maximális.', show: valasz('minimum: <b>H₁(−1; 0)</b>  (−1);     maximum: <b>H₂ = Q(6; 0)</b>  (48)') },
      { say: 'Ez 7 pont: a H és a két vektor koordinátái, valamint a skaláris szorzat 3 pont, a minimum 2, a maximum 1, a két pont megadása 1 pont. A maximumnál sokan elfelejtik a végpontokat összehasonlítani!',
        show: [pontok('H(x; 0): 1 + vektorok: 1 + x(x + 2): 1 + minimum: 2 + maximum: 1 + H₁, H₂: 1 pont'), jegyzet('Zárt intervallum: a maximum a <b>végponton</b> van!')] },
    ] },
    // 22
    { kicker: '7. feladat', title: 'A legjobban illeszkedő egyenes', steps: [
      KARTYA('Az utolsó, hetedik feladat 2021 októberéből való, 6 pontért. Egy pont függőleges távolsága egy egyenestől: az y tengellyel párhuzamos távolság. Az A 1; 3, a B 3; 5 és a C 4; 4 pontokra keressük azt az origón átmenő y egyenlő mx egyenest, amelyre a függőleges távolságok négyzetösszege a legkisebb.', 7, 3,
        '2021. október · emelt, II. rész, 7. b)', 6,
        'Egy pontnak egy egyenestől mért <b>függőleges távolsága</b> a ponton átmenő, az y tengellyel párhuzamos szakasz hossza a pont és az egyenes között. Tekintsük azt az egyenest a pontokra legjobban illeszkedő egyenesnek, amelyre a pontok függőleges távolságainak négyzetösszege a lehető legkisebb.\nAdott három pont a koordináta-rendszerben: A(1; 3), B(3; 5) és C(4; 4).\nb) Adja meg az m értékét úgy, hogy az y = mx egyenletű (origón átmenő) egyenes a megadott módszer szerint a legjobban illeszkedjen az A, B és C pontokra! (m ∈ ℝ)'),
    ] },
    // 23
    { kicker: '7. feladat', title: '7. megoldás: a négyzetösszeg', steps: [
      { say: 'Az A pont alatt vagy fölött az egyenes pontja az 1; m. A függőleges távolság a két második koordináta különbsége: m mínusz 3, abszolút értékben.',
        show: [GR('g7', ILL, 'az A, B, C pontok és egy origón átmenő egyenes', 520), cs('g7', { mutat: ['A', 'B', 'C', 'e', 'd1', 'd2', 'd3'] }), sor('blue', '1', 'A(1; 3) és (1; m):   d₁ = |m − 3|')] },
      { say: 'Ugyanígy a B-nél 3m mínusz 5, a C-nél 4m mínusz 4.', show: sor('blue', '2', 'B(3; 5) és (3; 3m):  d₂ = |3m − 5|;     C(4; 4) és (4; 4m):  d₃ = |4m − 4|') },
    ] },
    // 24
    { kicker: '7. feladat', title: '7. megoldás: kibontás és összevonás', steps: [
      { say: 'A négyzetösszeg: m mínusz 3 a négyzeten, plusz 3m mínusz 5 a négyzeten, plusz 4m mínusz 4 a négyzeten. Az abszolút érték a négyzet miatt elhagyható.', show: sor('purple', 'S', `S(m) = ${N('(m − 3)')} + ${N('(3m − 5)')} + ${N('(4m − 4)')}`) },
      { say: 'Kibontom a három négyzetet, egymás után.', show: [lev(N('(m − 3)'), `${N('m')} − 6m + 9`), lev(N('(3m − 5)'), `9${N('m')} − 30m + 25`), lev(N('(4m − 4)'), `16${N('m')} − 32m + 16`, 'a három sor összege')] },
      { say: 'Összeadom őket. Az m négyzetek: 1 meg 9 meg 16, az 26. Az m-es tagok: mínusz 6, mínusz 30, mínusz 32, összesen mínusz 68. A számok: 9 meg 25 meg 16, az 50.', show: lev('S(m)', `26${N('m')} − 68m + 50`, null, { uj: true }) },
    ] },
    // 25
    { kicker: '7. feladat', title: '7. megoldás: a másodfokú függvény minimuma', steps: [
      { say: 'Ez egy m-ben másodfokú függvény, pozitív főegyütthatóval: minimuma van, a csúcsban. A csúcs helye mínusz b per 2a. Behelyettesítek: 68 per 2-szer 26, vagyis 68 per 52. Egyszerűsítek 4-gyel: 17 per 13.', show: [lev('m', `−${tort('b', '2a')} = ${tort('68', '2 · 26')}`, 'a = 26 &gt; 0:  minimum'), lev('', tort('68', '52'), 'egyszerűsítés 4-gyel'), lev('', tort('17', '13'))] },
      { say: 'Ugyanezt teljes négyzettel is megkapod: 26-szor m mínusz 17 per 13 a négyzeten, plusz 72 per 13.', show: sor('purple', '•', `teljes négyzettel:   S(m) = 26${N(`(m − ${tort('17', '13')})`)} + ${tort('72', '13')}`) },
      { say: 'Ellenőrzés: m egyenlő 17 per 13-nál a négyzetösszeg 72 per 13, kb. 5,54. Ha m egyenlő 1, akkor 4 plusz 4 plusz 0, az 8. Valóban nagyobb.', show: ELL(`S(${tort('17', '13')}) = ${tort('72', '13')} ≈ 5,54;    S(1) = 4 + 4 + 0 = 8 &gt; 5,54 ✓`) },
      { say: 'Az eredmény: m egyenlő 17 per 13, a legjobban illeszkedő origón átmenő egyenes az y egyenlő 17 per 13 x.', show: valasz(`m = <b>${tort('17', '13')}</b>;     y = ${tort('17', '13')} x`) },
      { say: 'Ez 6 pont: a függőleges távolságok 1 plusz 2, a négyzetösszeg 1, a rendezett alak 1, a minimumhely 1 pont. Az útmutató deriválással is elfogadja, de a másodfokú függvény csúcsa deriválás nélkül is megadja.',
        show: pontok('d₁: 1 + d₂, d₃: 2 + négyzetösszeg: 1 + 26m² − 68m + 50: 1 + m = 17/13: 1 pont') },
    ] },
    // 26
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Konvexitásnál az alapfüggvényből és a transzformációból döntesz, és megnézed, hol van az inflexiós pont.', show: sor('blue', '1', 'konvexitás: alapfüggvény + transzformáció;  inflexiós pont helye!') },
      { say: 'Értékkészletnél egyenlőtlenségláncot építesz belülről kifelé. Reciproknál fordulnak a jelek, és a végén meg kell mutatni, hogy minden értéket fel is vesz.', show: sor('purple', '2', 'értékkészlet: lánc belülről kifelé;  reciprok: fordul;  végpontok + folytonosság') },
      { say: 'Szélsőérték-feladatnál a kérdéses mennyiséget egy változó függvényeként írod fel, és jellemzed: teljes négyzet, és zárt intervallumon a végpontok.', show: sor('green', '3', 'szélsőérték: függvény felírása → teljes négyzet → végpontok') },
      { say: 'Korlátnál ne felejtsd el: a korlátot nem kell felvennie. Ha felveszi, az már szélsőérték.', show: sor('red', '4', 'korlát ≠ szélsőérték (csak ha fel is veszi)') },
    ] },
    // 27
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hat emelt szintű érettségi feladat, 32 pont, és egy gyakorló feladat! Jöjjön a házi kihívás: igazold, hogy az x négyzet per x négyzet plusz 1 függvény korlátos, és add meg az értékkészletét! Páros vagy páratlan?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Adott az f: ℝ → ℝ,  f(x) = ${tort(N('x'), `${N('x')} + 1`)} függvény.\nIgazold, hogy korlátos, add meg az értékkészletét és a szélsőértékeit! Páros vagy páratlan?` } },
      { say: 'Segítség: írd át 1 mínusz 1 per x négyzet plusz 1 alakba, és építs láncot, mint a 3. feladatban!', show: jegyzet(`Tipp: ${tort(N('x'), `${N('x')} + 1`)} = 1 − ${tort('1', `${N('x')} + 1`)}`) },
      { say: 'Ezzel az emelt szintű függvényjellemzés is a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan az emelt szintű függvényjellemzés! 💪') },
    ] },
  ],
};
