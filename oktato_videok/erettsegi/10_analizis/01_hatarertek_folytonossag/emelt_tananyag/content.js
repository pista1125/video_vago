// Érettségi · Emelt szint · 10. Analízis · 10.1 Függvény határértéke, folytonosság (CSAK EMELT) · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/10-analizis/01-hatarertek-folytonossag (theory.tsx, examples.tsx); weboldal-kulcs: e-hatarertek-folytonossag.
// Csak elmélet és kidolgozott minták. Hivatalos érettségi feladat ehhez az altémához 2020–2026 között nem volt (0/13),
// a párja (../emelt_feladatmegoldas) saját, érettségi szintű gyakorló feladatokból áll.
// Visszautalás: sorozat határértéke, ε és küszöbindex, ∞/∞ és konjugált – 9.5 E (09_sorozatok/05_vegtelen_mertani_sor).
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18. Ábrák: ../../../08_fuggvenyek/grafikon.js és ../abrak101.js.
const { lev, sor, kiemelt, jegyzet, eredmeny, valasz, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../../08_fuggvenyek/grafikon');
const H = require('../abrak101');

const telj = (e) => ({ ...e, teljes: true });
const K = (x, k) => `${x}<sup>${k}</sup>`;
const N = (x) => K(x, 2);
const LIM = (a, e) => `lim<sub>x→${a}</sub> ${e}`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 600 });

// ---- f(x) = x²/2 + 1, ha x ≠ 2; f(2) = 1 ----
const O3 = { from: -1, to: 3.6, lo: -1, hi: 8, sz: 600 };
const LYUK = H.bovit(G.koord({ ...O3,
  gorbek: [{ k: 'f', f: (x) => x * x / 2 + 1, szin: 'lila', nev: 'f', nevX: 3.1 }],
  pontok: [{ k: 'ly', x: 2, y: 3, szin: 'lila', ures: true, cimke: '(2; 3)', bal: true }, { k: 'f2', x: 2, y: 1, szin: 'piros', cimke: 'f(2) = 1', fent: false }],
  sav: [{ k: 'xs', x1: 1.7, x2: 2.3, szin: '#cfe0ff' }] }),
H.reteg(O3, [{ k: 'ys', hsav: [2.5, 3.5] }, { k: 'nb', nyil: [0.6, -0.55, 1.8, -0.55], szin: 'kek' }, { k: 'nj', nyil: [3.4, -0.55, 2.2, -0.55], szin: 'kek' }]));

// ---- a fejtörő, (x² − 1)/(x − 1) ----
const O5 = { from: -2, to: 4, lo: -2, hi: 5, sz: 600 };
const FEJ = G.koord({ ...O5,
  gorbek: [{ k: 'f', f: (x) => (x * x - 1) / (x - 1), szin: 'lila', nev: 'y = x + 1', nevX: 2.2 }],
  pontok: [{ k: 'ly', x: 1, y: 2, szin: 'lila', ures: true, cimke: '(1; 2)', bal: true }] });

// ---- ugrás ----
const O9 = { from: -1, to: 5, lo: -2, hi: 6, sz: 600 };
const UGRAS = G.koord({ ...O9,
  gorbek: [{ k: 'b', f: (x) => x - 1, to: 2, szin: 'kek', nev: 'x − 1', nevX: 0.3 }, { k: 'j', f: (x) => 6 - x, from: 2, szin: 'lila', nev: '6 − x', nevX: 3.6 }],
  pontok: [{ k: 'pb', x: 2, y: 1, szin: 'kek', ures: true, cimke: '1', fent: false }, { k: 'pj', x: 2, y: 4, szin: 'lila', cimke: '4' }] });

// ---- (2x + 1)/(x − 1), két aszimptota ----
const O10 = { from: -5, to: 7, lo: -6, hi: 10, lepes: 2, sz: 600 };
const ASZ = G.koord({ ...O10,
  gorbek: [{ k: 'f', f: (x) => (2 * x + 1) / (x - 1), szin: 'lila', nev: 'f', nevX: 5.6 }],
  vonalak: [{ k: 'fu', x1: 1, y1: -6, x2: 1, y2: 10, szin: 'piros' }, { k: 'vi', x1: -5, y1: 2, x2: 7, y2: 2, szin: 'zold' }] });

// ---- √(x² + 6x) − x → 3 ----
const O11 = { from: 0, to: 20, lo: 0, hi: 4, lepesX: 5, lepesY: 1, sz: 600 };
const GYOK = G.koord({ ...O11,
  gorbek: [{ k: 'f', f: (x) => Math.sqrt(x * x + 6 * x) - x, szin: 'lila', nev: '√(x² + 6x) − x', nevX: 7 }],
  vonalak: [{ k: 'y3', x1: 0, y1: 3, x2: 20, y2: 3, szin: 'zold' }] });

// ---- sin x / x ----
const O12 = { from: -10, to: 10, lo: -0.6, hi: 1.4, lepesX: 2, lepesY: 0.5, sz: 600 };
const SINX = G.koord({ ...O12,
  gorbek: [{ k: 'f', f: (x) => Math.sin(x) / x, szin: 'lila', nev: 'sin x / x', nevX: 4.6 }],
  pontok: [{ k: 'ly', x: 0, y: 1, szin: 'lila', ures: true, cimke: '(0; 1)' }] });

// ---- négy kis grafikon: folytonos, lyuk, ugrás, végtelen szakadás ----
const OP = { from: -1, to: 4, lo: -1, hi: 5 };
const NEGY = H.panelek([
  { cim: 'folytonos', szin: 'zold', o: { ...OP, gorbek: [{ k: 'f', f: (x) => 1 + x * x / 4, szin: 'zold', latszik: true }], pontok: [{ k: 'p', x: 2, y: 2, szin: 'zold', latszik: true }] } },
  { cim: 'megszüntethető (lyuk)', szin: 'kek', o: { ...OP, gorbek: [{ k: 'f', f: (x) => 1 + x * x / 4, szin: 'kek', latszik: true }],
    pontok: [{ k: 'ly', x: 2, y: 2, szin: 'kek', ures: true, latszik: true }, { k: 'p', x: 2, y: 4, szin: 'kek', latszik: true }] } },
  { cim: 'ugrás', szin: 'lila', o: { ...OP, gorbek: [{ k: 'b', f: (x) => 0.5 * x + 0.5, to: 2, szin: 'lila', latszik: true }, { k: 'j', f: (x) => 0.5 * x + 2.5, from: 2, szin: 'lila', latszik: true }],
    pontok: [{ k: 'u', x: 2, y: 1.5, szin: 'lila', ures: true, latszik: true }, { k: 't', x: 2, y: 3.5, szin: 'lila', latszik: true }] } },
  { cim: 'végtelen (aszimptota)', szin: 'piros', o: { ...OP, gorbek: [{ k: 'f', f: (x) => 1 / (x - 2) + 2, szin: 'piros', latszik: true }],
    vonalak: [{ k: 'a', x1: 2, y1: -1, x2: 2, y2: 5, szin: 'piros', latszik: true }] } },
]);

// ---- folytonossá tétel paraméterrel ----
const O14 = { from: -1, to: 4, lo: -3, hi: 12, lepesY: 2, sz: 600 };
const PARAM = G.koord({ ...O14,
  gorbek: [{ k: 'r', f: (x) => x * x - 2, to: 2, szin: 'piros', szag: true, nev: 'a = 2', nevX: -0.9 },
    { k: 'b', f: (x) => x * x + 1, to: 2, szin: 'kek', nev: 'x² + 1', nevX: -0.9 }, { k: 'j', f: (x) => 3 * x - 1, from: 2, szin: 'lila', nev: '3x − 1', nevX: 3 }],
  pontok: [{ k: 'pr', x: 2, y: 2, szin: 'piros', cimke: '(2; 2)', fent: false }, { k: 'pu', x: 2, y: 5, szin: 'lila', ures: true, cimke: '(2; 5)', bal: true },
    { k: 'pk', x: 2, y: 5, szin: 'kek', cimke: '(2; 5)', bal: true }] });

// ---- Bolzano-tétel, x³ + 2x − 5 ----
const O15 = { from: -0.5, to: 2.5, lo: -6, hi: 10, lepesY: 2, sz: 600 };
const BOLZ = G.koord({ ...O15,
  gorbek: [{ k: 'f', f: (x) => x ** 3 + 2 * x - 5, szin: 'lila', nev: 'f', nevX: 2.05 }],
  pontok: [{ k: 'p1', x: 1, y: -2, szin: 'piros', cimke: 'f(1) = −2', fent: false }, { k: 'p2', x: 2, y: 7, szin: 'zold', cimke: 'f(2) = 7', bal: true },
    { k: 'c', x: 1.328, y: 0, szin: 'lila', cimke: 'c ≈ 1,33', bal: true }],
  sav: [{ k: 'iv', x1: 1, x2: 2, szin: '#cfe0ff' }] });

module.exports = {
  id: 'erettsegi_10_1_emelt_hatarertek_folytonossag',
  course: 'Érettségi · Emelt szint · 10. Analízis',
  lesson: 'Függvény határértéke, folytonosság',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ezzel a videóval kezdjük az analízist: a függvény határértékéről és a folytonosságról lesz szó.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Mennyi az x négyzet mínusz 1, per x mínusz 1, ha x egyenlő 1? Behelyettesítve 0 per 0 jön ki, ez nincs értelmezve. De mihez közelít a tört, ha x egyre közelebb kerül az 1-hez?',
      show: [{ t: 'iras', text: '(x² − 1) / (x − 1),  x → 1', at: 0.25 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A választ a videó elején megkapod, egy grafikonnal együtt.',
      show: [{ t: 'emoji', e: '🔍', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'A témák: a határérték fogalma, a számolási trükkök, az aszimptoták, a folytonosság, és a Bolzano-tétel.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A határérték fogalma', szo: 'fogalma' }, { html: 'Számolási trükkök', szo: 'trükkök' },
        { html: 'Aszimptoták', szo: 'aszimptoták' }, { html: 'Folytonosság, Bolzano-tétel', szo: 'folytonosság' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 10.1', title: 'Függvény határértéke, folytonosság', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Ez a téma csak az emelt szintű érettségin szerepel. Az utóbbi években önálló feladat nem volt belőle, de nélküle nem megy a deriválás és a függvényvizsgálat.',
        show: kiemelt('purple', 'Csak emelt szint', 'Az analízis alapja: erre épül a <b>derivált</b> (10.2) és a <b>függvényvizsgálat</b> (10.3).') },
      { say: 'Ha kérdezik, ilyen feladatok jönnek. Egy tört vagy egy gyökös kifejezés határértéke egy helyen vagy a végtelenben.', show: sor('blue', '1', 'határérték: törtfüggvény, gyökös kifejezés, a végtelenben') },
      { say: 'Aszimptoták és szakadási helyek egy törtfüggvénynél.', show: sor('green', '2', 'aszimptoták, szakadási helyek') },
      { say: 'Egy darabokból összerakott függvény folytonossá tétele paraméterrel. És annak igazolása, hogy egy egyenletnek van gyöke egy intervallumon.', show: sor('amber', '3', 'folytonossá tétel paraméterrel; gyök létezése (Bolzano)') },
      { say: 'A sorozat határértékét a 9.5-ös videóban már láttad. Sok ott tanult fogás itt is működik.', show: jegyzet('Sorozat határértéke, ∞/∞, konjugált: lásd a 9.5-ös emelt videót.') },
    ] },
    // 3
    { kicker: 'Határérték', title: 'Mihez közelít a függvény?', steps: [
      { say: 'Nézzük ezt a függvényt! Mindenhol x négyzet per 2, plusz 1, kivéve a 2-ben: ott a függvény értéke 1. A grafikonon a 2-nél egy lyuk van, és alatta egy külön pont.',
        show: [GR('g', LYUK, 'parabola, a 2-nél lyukkal, alatta a 2; 1 pont'), cs('g', { mutat: ['f', 'ly', 'f2'] }),
          sor('blue', '1', `f(x) = ${tort(N('x'), 2)} + 1,  ha x ≠ 2;    f(2) = 1`)] },
      { say: 'Közelítsünk balról a 2-höz! Az 1,9-ben 2,805, az 1,99-ben 2,98.', show: [cs('g', { mutat: ['nb'] }), sor('purple', '←', 'x = 1,9:  2,805      x = 1,99:  2,980')] },
      { say: 'És jobbról: a 2,1-ben 3,205, a 2,01-ben 3,02. Mindkét oldalról a 3-hoz közelítünk.', show: [cs('g', { mutat: ['nj'] }), sor('purple', '→', 'x = 2,1:  3,205      x = 2,01:  3,020')] },
      { say: 'Azt mondjuk: a függvény határértéke a 2-ben 3. Pedig a függvény értéke ott 1!', show: valasz(`${LIM(2, 'f(x)')} = <b>3</b>,    de  f(2) = 1`) },
      { say: 'A határérték azt mondja meg, mi történik a 2 körül, és nem azt, hogy mi van pont a 2-ben. A 2-beli érték bármi lehet, vagy nem is létezik.', show: jegyzet('A határérték <b>nem függ</b> az f(x₀) értéktől: x₀ körül nézünk, nem x₀-ban!') },
    ] },
    // 4
    { kicker: 'Határérték', title: 'A pontos definíció', steps: [
      { say: 'A pontos definíció sorozatokkal szól. Vegyünk bármilyen sorozatot, amely a 2-höz tart, de sosem egyenlő 2-vel. Ha a függvényértékek sorozata mindig a 3-hoz tart, akkor a határérték 3.',
        show: [GR('g', LYUK, 'parabola lyukkal, körülötte vízszintes és függőleges sáv'), cs('g', { mutat: ['f', 'ly', 'f2'] }),
          kiemelt('purple', 'A határérték definíciója', `${LIM('x₀', 'f(x)')} = A, ha minden x<sub>n</sub> → x₀ (x<sub>n</sub> ≠ x₀) sorozatra   f(x<sub>n</sub>) → A`)] },
      { say: 'A sorozat határértékét a 9.5-ös videóban tanultuk: minden epszilon sávhoz van küszöbindex. Itt ugyanez a gondolat.', show: sor('blue', '1', 'sorozat határértéke: 9.5 videó (ε-sáv, küszöbindex)') },
      { say: 'Szemléletesen: rajzolj a 3 köré egy vízszintes sávot! Ha a 2-höz elég közel maradsz, a grafikon pontjai mind a sávban vannak. A 2-beli pontot nem nézzük.',
        show: [cs('g', { mutat: ['ys', 'xs'] }), sor('green', '2', 'bármilyen szűk sáv A körül ⟶ x₀ elég kis környezetében a grafikon a sávban marad')] },
      { say: 'A határérték, ha létezik, egyértelmű. Ha két, a 2-höz tartó sorozat két különböző értéket ad, akkor a határérték nem létezik.', show: jegyzet('Két sorozat, két különböző határérték ⟶ a függvénynek <b>nincs</b> határértéke.') },
    ] },
    // 5
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 0 per 0?', steps: [
      { say: 'És itt a videó eleji kérdés! Mihez tart az x négyzet mínusz 1, per x mínusz 1, ha x tart az 1-hez? Az 1-ben 0 per 0 lenne, ezért ott a függvény nincs értelmezve.',
        show: [GR('h', FEJ, 'az x + 1 egyenes, az 1-nél lyukkal'), sor('blue', '❓', `${LIM(1, tort(`${N('x')} − 1`, 'x − 1'))} = ?     (x = 1:  ${tort(0, 0)})`)] },
      { say: 'Számoljunk! Az 1,1-ben 2,1, az 1,01-ben 2,01. A 0,9-ben 1,9, a 0,99-ben 1,99. Úgy tűnik, a 2-höz közelít.', show: sor('purple', '1', 'x = 1,1:  2,1    1,01:  2,01    0,99:  1,99    0,9:  1,9') },
      { say: 'Alakítsuk szorzattá a számlálót: x mínusz 1, szorozva x plusz 1-gyel. Mivel x nem egyenlő 1-gyel, az x mínusz 1-gyel szabad egyszerűsíteni. Marad x plusz 1.',
        show: [lev(tort(`${N('x')} − 1`, 'x − 1'), tort('(x − 1)(x + 1)', 'x − 1'), 'szorzattá alakítás'), lev('', 'x + 1', 'egyszerűsítés (x ≠ 1)')] },
      { say: 'A grafikon tehát az x plusz 1 egyenes, csak az 1-nél egy lyuk van benne. A lyuk magassága 2.', show: [cs('h', { mutat: ['f', 'ly'] }), valasz(`${LIM(1, tort(`${N('x')} − 1`, 'x − 1'))} = 1 + 1 = <b>2</b>`)] },
      { say: 'Ellenőrzés: az 1,001-ben a tört 2,001. Tényleg a 2-höz tart.', show: ELL(`x = 1,001:   ${tort('1,002001 − 1', '0,001')} = 2,001 ≈ 2 ✓`) },
    ] },
    // 6
    { kicker: 'Számolás', title: 'Első lépés: helyettesíts be!', steps: [
      { say: 'Minden határértéknél az első lépés: helyettesítsd be az x nullát! Ha szám jön ki, és nincs nullával osztás, kész is vagy. Például x négyzet plusz 1 per x plusz 2, a 3-ban: 10 per 5, vagyis 2.',
        show: sor('green', '1', `${LIM(3, tort(`${N('x')} + 1`, 'x + 2'))} = ${tort(10, 5)} = <b>2</b>   ⟶   szám: kész`) },
      { say: 'Ha c per 0 jön ki, és c nem nulla, a határérték végtelen, vagy nem is létezik. Ilyenkor az előjelet kell vizsgálni, mindkét oldalról.',
        show: sor('red', '2', `${LIM(2, tort(1, 'x − 2'))}:   ${tort(1, 0)}   ⟶   ±∞, előjelvizsgálat kell`) },
      { say: 'Ha 0 per 0 jön ki, az határozatlan alak. Ebből még semmi nem derül ki, át kell alakítani.',
        show: sor('purple', '3', `${LIM(2, tort(`${N('x')} − 4`, 'x − 2'))}:   ${tort(0, 0)}   ⟶   határozatlan, átalakítás kell`) },
      { say: 'Határozatlan alak még a végtelen per végtelen, és a végtelen mínusz végtelen. Ezeket is mind át kell alakítani.',
        show: kiemelt('purple', 'Határozatlan alakok', `${tort(0, 0)},   ${tort('∞', '∞')},   ∞ − ∞,   0 · ∞   ⟶   <b>átalakítás</b> kell`) },
      { say: 'A tipikus hiba: 0 per 0 egyenlő 1, vagy 0 per 0, tehát nincs határérték. Egyik sem igaz!', show: jegyzet(`${tort(0, 0)} ≠ 1, és nem is jelenti, hogy nincs határérték!`) },
    ] },
    // 7
    { kicker: '0 per 0', title: 'Szorzattá alakítás és egyszerűsítés', steps: [
      { say: 'Számítsuk ki az x négyzet mínusz 4, per x négyzet mínusz x mínusz 2 határértékét a 2-ben! Behelyettesítve 0 per 0.',
        show: sor('blue', '❓', `${LIM(2, tort(`${N('x')} − 4`, `${N('x')} − x − 2`))}:   ${tort('4 − 4', '4 − 2 − 2')} = ${tort(0, 0)}`) },
      { say: 'Ha a 2-ben a számláló és a nevező is nulla, akkor mindkettőben benne van az x mínusz 2 gyöktényező. A számláló két négyzet különbsége, a nevező gyökei 2 és mínusz 1.',
        show: lev(tort(`${N('x')} − 4`, `${N('x')} − x − 2`), tort('(x − 2)(x + 2)', '(x − 2)(x + 1)'), 'szorzattá alakítás') },
      { say: 'Mivel x nem egyenlő 2-vel, egyszerűsíthetünk az x mínusz 2-vel. Marad x plusz 2 per x plusz 1.', show: lev('', tort('x + 2', 'x + 1'), 'egyszerűsítés (x ≠ 2)') },
      { say: 'Most már behelyettesíthetünk: ha x a 2-höz tart, a számláló 4, a nevező 3. A határérték 4 per 3.',
        show: [lev('', tort('2 + 2', '2 + 1'), 'x → 2', { jel: '→' }), valasz(`${LIM(2, tort(`${N('x')} − 4`, `${N('x')} − x − 2`))} = <b>${tort(4, 3)}</b>`)] },
      { say: 'Ellenőrzés: a 2,001-ben a tört 1,33322. Ez tényleg közel van a négyharmadhoz.', show: ELL(`x = 2,001:   ${tort('4,001', '3,001')} ≈ 1,3332 ≈ ${tort(4, 3)} ✓`) },
      { say: 'Beépített ellenőrzés: ha 0 per 0 jött ki, az x mínusz 2-nek a számlálóban és a nevezőben is meg kell jelennie. Ha nem jelenik meg, elszámoltál valamit. Harmadfokúnál jól jön az a köb mínusz b köb azonosság.',
        show: jegyzet(`0/0 ⟶ az (x − x₀) tényező <b>mindkét helyen</b> ott van!    ${K('a', 3)} − ${K('b', 3)} = (a − b)(${N('a')} + ab + ${N('b')})`) },
    ] },
    // 8
    { kicker: '0 per 0', title: 'Gyökös tört: bővítés a konjugálttal', steps: [
      { say: 'Ha gyök van a törtben, a szorzattá alakítás nem megy olyan könnyen. Mennyi a gyök x mínusz 2, per x mínusz 4 határértéke a 4-ben? Behelyettesítve 0 per 0.',
        show: sor('blue', '❓', `${LIM(4, tort('√x − 2', 'x − 4'))}:   ${tort('2 − 2', '4 − 4')} = ${tort(0, 0)}`) },
      { say: 'Bővítsük a törtet a gyök x plusz 2-vel, a konjugálttal! A számlálóban az a mínusz b, szorozva a plusz b-vel, az a négyzet mínusz b négyzet: x mínusz 4.',
        show: [lev(tort('√x − 2', 'x − 4'), tort('(√x − 2)(√x + 2)', '(x − 4)(√x + 2)'), 'bővítés: √x + 2'), lev('', tort('x − 4', '(x − 4)(√x + 2)'), '(a − b)(a + b) = a² − b²')] },
      { say: 'Most egyszerűsíthetünk az x mínusz 4-gyel. Marad 1 per gyök x plusz 2, és ez a 4-ben 1 per 2 plusz 2, vagyis egy negyed.',
        show: [lev('', tort(1, '√x + 2'), 'egyszerűsítés (x ≠ 4)'), lev('', tort(1, '2 + 2'), 'x → 4', { jel: '→' }), valasz(`${LIM(4, tort('√x − 2', 'x − 4'))} = <b>${tort(1, 4)}</b>`)] },
      { say: 'Ellenőrzés: a 4,01-ben a tört 0,24984. Ez közel van a 0,25-höz.', show: ELL(`x = 4,01:   ${tort('√4,01 − 2', '0,01')} ≈ 0,2498 ≈ 0,25 ✓`) },
      { say: 'Ugyanezt a trükköt a 9.5-ös videóban sorozatoknál is láttad. Mindig a gyökös tag előjelét fordítsd meg a konjugáltban!', show: jegyzet('konjugált: √x − 2 ⟶ √x + 2;    (a − b)(a + b) = a² − b²') },
    ] },
    // 9
    { kicker: 'Egyoldali határérték', title: 'Balról és jobbról', steps: [
      { say: 'Ez a függvény két darabból áll: 2-nél kisebb x-re x mínusz 1, a 2-től kezdve 6 mínusz x. Ha balról közelítünk a 2-höz, a határérték 1. Ezt bal oldali határértéknek hívjuk.',
        show: [GR('u', UGRAS, 'két félegyenes, a 2-nél ugrással'), cs('u', { mutat: ['b', 'pb'] }), sor('blue', '←', `${LIM('2⁻', '(x − 1)')} = 1`)] },
      { say: 'Jobbról közelítve a 6 mínusz x a 4-hez tart. Ez a jobb oldali határérték.', show: [cs('u', { mutat: ['j', 'pj'] }), sor('purple', '→', `${LIM('2⁺', '(6 − x)')} = 4`)] },
      { say: 'A szabály: a határérték akkor és csak akkor létezik, ha a két oldali határérték létezik és egyenlő. Itt 1 és 4, a grafikon ugrik, a 2-ben nincs határérték.',
        show: kiemelt('purple', 'Létezik a határérték ⟺ a két oldal egyenlő', `${LIM('x₀⁻', 'f(x)')} = ${LIM('x₀⁺', 'f(x)')} = A`) },
      { say: 'Mikor kell külön nézni a két oldalt? Ha a függvény darabokból áll, ha abszolút érték van benne, és ha a nevező nullává válik. Például az abszolút x per x balról mínusz 1, jobbról 1.',
        show: sor('green', '!', `darabos függvény · abszolút érték · ${tort('c', 0)}:   ${tort('|x|', 'x')} ⟶ balról −1, jobbról +1`) },
    ] },
    // 10
    { kicker: 'Aszimptoták', title: 'Végtelen határérték és határérték a végtelenben', steps: [
      { say: 'Nézzük a 2x plusz 1, per x mínusz 1 függvényt! Az 1-ben a számláló 3, a nevező 0: 3 per 0. Jobbról, például 1,01-ben, a nevező kicsi pozitív, a tört plusz végtelenbe tart. Balról a nevező negatív, mínusz végtelen.',
        show: [GR('a', ASZ, 'törtfüggvény két ágban, függőleges és vízszintes aszimptotával'), cs('a', { mutat: ['f', 'fu'] }),
          sor('red', '1', `x → 1⁺:  ${tort('3', '+0')} → +∞;    x → 1⁻:  ${tort('3', '−0')} → −∞`)] },
      { say: 'Az x egyenlő 1 egyenes függőleges aszimptota: a grafikon hozzásimul, de sosem éri el. Előjel-próba: az 1,001-ben a nevező pozitív, a 0,999-ben negatív.',
        show: sor('red', '2', 'függőleges aszimptota:  <b>x = 1</b>      (próba: 1,001 − 1 &gt; 0;  0,999 − 1 &lt; 0)') },
      { say: 'És mi történik, ha x a végtelenbe tart? Osszuk el a számlálót és a nevezőt is x-szel! 2 plusz 1 per x, per 1 mínusz 1 per x. Az 1 per x nullához tart, ezért a tört a 2-höz. Az y egyenlő 2 egyenes a vízszintes aszimptota.',
        show: [cs('a', { mutat: ['vi'] }), lev(tort('2x + 1', 'x − 1'), tort(`2 + ${tort(1, 'x')}`, `1 − ${tort(1, 'x')}`), 'osztás x-szel'), lev('', `${tort(2, 1)} = 2`, 'x → ±∞', { jel: '→' }),
          sor('green', '3', 'vízszintes aszimptota:  <b>y = 2</b>')] },
      { say: 'Ellenőrzés: az 1000-ben a tört 2001 per 999, ez 2,003.', show: ELL(`f(1000) = ${tort(2001, 999)} ≈ 2,003 ≈ 2 ✓`) },
      { say: 'A szabály, mint a sorozatoknál: ha a fokszámok egyenlők, a főegyütthatók hányadosa a határérték. Ha a nevezőé nagyobb, 0. Ha a számlálóé, plusz vagy mínusz végtelen. És vigyázz: 1 per x mínusz 2 a négyzeten mindkét oldalról plusz végtelen, mert a négyzet sosem negatív.',
        show: jegyzet(`azonos fok: főegyütthatók hányadosa · nagyobb nevező: 0 · nagyobb számláló: ±∞.     ${tort(1, N('(x − 2)'))} → +∞ mindkét oldalról`) },
    ] },
    // 11
    { kicker: 'Végtelen mínusz végtelen', title: 'Gyökös különbség a végtelenben', steps: [
      { say: 'Mennyi a gyök alatt x négyzet plusz 6x, mínusz x határértéke, ha x a plusz végtelenbe tart? Mindkét tag végtelenbe tart: végtelen mínusz végtelen. Ez határozatlan!',
        show: [GR('v', GYOK, 'a gyökös különbség grafikonja, amely a 3-as vonalhoz simul'), sor('blue', '❓', `${LIM('+∞', `(√(${N('x')} + 6x) − x)`)}:   ∞ − ∞`)] },
      { say: 'Bővítsünk a konjugálttal, mintha 1 lenne a nevező! A számláló x négyzet plusz 6x mínusz x négyzet, vagyis 6x.',
        show: [lev(`√(${N('x')} + 6x) − x`, tort(`(${N('x')} + 6x) − ${N('x')}`, `√(${N('x')} + 6x) + x`), 'bővítés a konjugálttal'), lev('', tort('6x', `√(${N('x')} + 6x) + x`), 'összevonás')] },
      { say: 'Most osszunk x-szel. Pozitív x-nél a gyök x négyzet az x. A nevező gyök alatt 1 plusz 6 per x, plusz 1, ez a 2-höz tart. Az eredmény 6 per 2, vagyis 3.',
        show: [cs('v', { mutat: ['f', 'y3'] }), lev('', tort(6, `√(1 + ${tort(6, 'x')}) + 1`), 'osztás x-szel (x &gt; 0)'), lev('', `${tort(6, '1 + 1')} = 3`, 'x → +∞', { jel: '→' }), valasz('a határérték:  <b>3</b>')] },
      { say: 'Ellenőrzés: a 100-ban a különbség 2,956, az egymillióban 2,999995.', show: ELL('x = 100:  2,956;    x = 10⁶:  2,999995 ≈ 3 ✓') },
      { say: 'Két hiba is jön itt. Az egyik: végtelen mínusz végtelen egyenlő 0. A másik: mínusz végtelenben a gyök x négyzet nem x, hanem mínusz x, mert a gyök x négyzet az abszolút x!',
        show: jegyzet('∞ − ∞ ≠ 0!      √x² = |x|:   x → −∞ esetén √x² = <b>−x</b>') },
    ] },
    // 12
    { kicker: 'Nevezetes határérték', title: 'A sin x per x', steps: [
      { say: 'Egy nevezetes határérték, amit fejből érdemes tudni: a szinusz x per x a 0-ban 1, ha x radiánban van. A grafikonon a 0-nál egy lyuk van, a magassága 1.',
        show: [GR('s', SINX, 'a sin x per x hullámzó grafikonja, a 0-nál lyukkal'), cs('s', { mutat: ['f', 'ly'] }), kiemelt('purple', 'Nevezetes határérték', `${LIM(0, tort('sin x', 'x'))} = 1     (x radiánban!)`)] },
      { say: 'Ellenőrzés számológéppel, radiánban: a 0,1-ben 0,9983, a 0,01-ben 0,99998.', show: ELL(`${tort('sin 0,1', '0,1')} ≈ 0,9983;    ${tort('sin 0,01', '0,01')} ≈ 0,99998 ✓`) },
      { say: 'Mennyi a szinusz 3x per x? A szinusz belsejéhez ne nyúlj! A nevezőben hozz létre 3x-et: bővíts 3-mal. 3-szor szinusz 3x per 3x. A tört 1-hez tart, így az egész 3-szor 1, vagyis 3.',
        show: [lev(tort('sin 3x', 'x'), `3 · ${tort('sin 3x', '3x')}`, 'bővítés 3-mal'), lev('', '3 · 1 = <b>3</b>', 'x → 0', { jel: '→' })] },
      { say: 'Ellenőrzés: a 0,01-ben a tört 2,9996.', show: ELL(`${tort('sin 0,03', '0,01')} ≈ 2,9996 ≈ 3 ✓`) },
      { say: 'Egy másik nevezetes határérték: az 1 plusz 1 per x, az x-ediken, a végtelenben az e számhoz tart, ami körülbelül 2,718. Ezt elég ismerni.',
        show: jegyzet(`${K(`(1 + ${tort(1, 'x')})`, 'x')} → e ≈ 2,718   (x → ∞).    Tipikus hiba: ${tort('sin 3x', 'x')} → 1 (helyesen 3)`) },
    ] },
    // 13
    { kicker: 'Folytonosság', title: 'Folytonos függvény, szakadási helyek', steps: [
      { say: 'Egy függvény folytonos az x nulla helyen, ha három dolog teljesül. Értelmezve van ott, létezik ott véges határértéke, és a kettő egyenlő.',
        show: kiemelt('purple', 'f folytonos x₀-ban, ha', `1. létezik f(x₀);   2. létezik véges ${LIM('x₀', 'f(x)')};   3. ${LIM('x₀', 'f(x)')} = f(x₀)`) },
      { say: 'Szemléletesen: a grafikont a ceruza felemelése nélkül meg tudod rajzolni. Ha valami hibádzik, ott szakadás van. Négy eset van.',
        show: telj(A.abra('n', NEGY, 'négy kis grafikon: folytonos, lyuk, ugrás, végtelen szakadás')) },
      { say: 'Megszüntethető szakadás, vagyis lyuk: a határérték létezik, de a függvényérték hiányzik, vagy más. Egyetlen pont átírásával folytonossá tehető. Ugrás: a két oldali határérték különböző.',
        show: sor('blue', '1', 'lyuk: van határérték, de f(x₀) nincs vagy más;   ugrás: bal ≠ jobb') },
      { say: 'Végtelen szakadás: legalább az egyik oldalon végtelen a határérték, ott függőleges aszimptota van.', show: sor('red', '2', 'végtelen szakadás: ±∞, függőleges aszimptota') },
      { say: 'Jó hír: a polinomok, a törtfüggvények, a gyök, az exponenciális, a logaritmus és a szögfüggvények mind folytonosak az értelmezési tartományukon. Csak a gyanús helyeket kell vizsgálni: ahol a nevező 0, és ahol a képlet vált.',
        show: jegyzet('Elemi függvények: folytonosak. Gyanús helyek: <b>nevező = 0</b> és a <b>képletváltás</b> helye.') },
    ] },
    // 14
    { kicker: 'Folytonosság', title: 'Folytonossá tétel paraméterrel', steps: [
      { say: 'A függvény 2-ig, a 2-t is beleértve, x négyzet mínusz a, utána 3x mínusz 1. Milyen a-ra lesz folytonos? Ha például a egyenlő 2, a grafikon a 2-nél ugrik.',
        show: [GR('p', PARAM, 'két darabból álló függvény: rossz paraméterrel ugrik, jóval összefügg'), cs('p', { mutat: ['r', 'pr', 'j', 'pu'] }),
          sor('blue', '❓', `f(x) = ${N('x')} − a,  ha x ≤ 2;     f(x) = 3x − 1,  ha x &gt; 2`)] },
      { say: 'A csatlakozási pontban három dolognak kell egyenlőnek lennie: a bal oldali határértéknek, a függvényértéknek és a jobb oldali határértéknek.',
        show: kiemelt('purple', 'Folytonosság a csatlakozásnál', `${LIM('2⁻', 'f(x)')} = f(2) = ${LIM('2⁺', 'f(x)')}`) },
      { say: 'Balról és a 2-ben: 4 mínusz a. Jobbról: 3-szor 2 mínusz 1, az 5.', show: sor('purple', '1', `bal és f(2):  4 − a;      jobb:  ${LIM('2⁺', '(3x − 1)')} = 5`) },
      { say: 'A kettő egyenlő: 4 mínusz a egyenlő 5. Mindkét oldalból kivonunk 4-et: mínusz a egyenlő 1. Szorzunk mínusz 1-gyel: a egyenlő mínusz 1. A bal darab így x négyzet plusz 1, és a grafikon összefügg.',
        show: [cs('p', { rejt: ['r', 'pr', 'pu'], mutat: ['b', 'pk'] }), lev('4 − a', '5', '− 4'), lev('−a', '1', '· (−1)'), lev('a', '<b>−1</b>')] },
      { say: 'Ellenőrzés: 2 négyzet plusz 1 az 5, és 3-szor 2 mínusz 1 is 5. A tipikus hiba: csak az egyik oldalt nézik meg.', show: [ELL(`${N(2)} + 1 = 5 = 3 · 2 − 1 ✓`), jegyzet('Mindig mindhárom értéket írd fel: bal, f(x₀), jobb!')] },
    ] },
    // 15
    { kicker: 'Bolzano-tétel', title: 'Van gyöke az egyenletnek?', steps: [
      { say: 'Ha egy függvény folytonos egy zárt intervallumon, és a két végpontban ellenkező előjelű, akkor közben legalább egyszer nulla. Ez a Bolzano-tétel.',
        show: [GR('b', BOLZ, 'harmadfokú görbe, amely az 1 és a 2 között átmetszi az x tengelyt'), kiemelt('purple', 'Bolzano-tétel', 'f folytonos [a; b]-n és f(a) · f(b) &lt; 0   ⟶   van c ∈ ]a; b[, hogy f(c) = 0')] },
      { say: 'Igazoljuk, hogy az x köb plusz 2x mínusz 5 egyenlő 0 egyenletnek van gyöke az 1 és a 2 között! A bal oldal polinom, ezért folytonos. Az 1-ben mínusz 2, a 2-ben 7.',
        show: [cs('b', { mutat: ['iv', 'f', 'p1', 'p2'] }), sor('blue', '1', 'f(x) = x³ + 2x − 5 folytonos;   f(1) = −2 &lt; 0,   f(2) = 7 &gt; 0')] },
      { say: 'Az előjel vált, tehát a Bolzano-tétel szerint van gyök az 1 és a 2 között. Ez körülbelül 1,33.', show: [cs('b', { mutat: ['c'] }), valasz('van gyök az ]1; 2[ intervallumban   (c ≈ 1,33)')] },
      { say: 'Ha azt kérdezik, hogy pontosan egy gyök van-e, a monotonitás is kell. Az x köb és a 2x is szigorúan nő, így az összegük is. Ezért csak egyszer metszheti a tengelyt.',
        show: sor('green', '2', 'pontosan egy: x³ és 2x szigorúan nő ⟶ f szigorúan nő ⟶ legfeljebb egy gyök') },
      { say: 'Vigyázz, a folytonosság nem hagyható el! Az 1 per x a mínusz 1-ben mínusz 1, az 1-ben plusz 1, mégsincs gyöke, mert a 0-ban szakad.',
        show: jegyzet(`Ellenpélda: ${tort(1, 'x')} a [−1; 1]-en: előjelet vált, de nem folytonos ⟶ nincs gyöke.`) },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) Mennyi az x négyzet mínusz 9, per x négyzet mínusz 5x plusz 6 határértéke a 3-ban? b) És a 4x köb mínusz 2x plusz 5, per 2x köb plusz 7x négyzet határértéke a végtelenben? c) Milyen a-ra folytonos a függvény, ha 1-ig 2x plusz a, utána x négyzet plusz 3? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `a)  ${LIM(3, tort(`${N('x')} − 9`, `${N('x')} − 5x + 6`))} = ?\nb)  ${LIM('+∞', tort(`4${K('x', 3)} − 2x + 5`, `2${K('x', 3)} + 7${N('x')}`))} = ?\nc)  Mely a-ra folytonos:   f(x) = 2x + a, ha x ≤ 1;   f(x) = ${N('x')} + 3, ha x &gt; 1?` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz! – megoldás', steps: [
      { say: 'a) Behelyettesítve 0 per 0. Szorzattá alakítva x mínusz 3, szorozva x plusz 3-mal, per x mínusz 3, szorozva x mínusz 2-vel. Egyszerűsítünk az x mínusz 3-mal. A 3-ban 6 per 1, vagyis 6.',
        show: [lev(`a)   ${tort(`${N('x')} − 9`, `${N('x')} − 5x + 6`)}`, tort('(x − 3)(x + 3)', '(x − 3)(x − 2)'), 'szorzattá alakítás'), lev('', tort('x + 3', 'x − 2'), 'egyszerűsítés (x ≠ 3)'), lev('', `${tort(6, 1)} = <b>6</b>`, 'x → 3', { jel: '→' })] },
      { say: 'b) A fokszámok egyenlők, mindkettő 3. A határérték a főegyütthatók hányadosa: 4 per 2, vagyis 2.', show: sor('purple', 'b', `azonos fok, a főegyütthatók hányadosa:   ${tort(4, 2)} = <b>2</b>`) },
      { say: 'c) Balról és az 1-ben 2 plusz a, jobbról 1 plusz 3, vagyis 4. A kettő egyenlő. Kivonunk 2-t: a egyenlő 2.', show: [lev('c)   2 + a', '4', '− 2'), lev('a', '<b>2</b>')] },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A határérték azt mutatja, hova tart a függvény az x nulla körül, és nem függ az x nulla beli értéktől. Mindig helyettesíts be először!', show: sor('blue', '1', 'első lépés: behelyettesítés  ⟶  szám, c/0 vagy határozatlan alak') },
      { say: 'A 0 per 0-nál szorzattá alakítunk és egyszerűsítünk, gyöknél konjugálttal bővítünk. A végtelenben a legnagyobb hatvánnyal osztunk.', show: sor('purple', '2', '0/0: szorzattá alakítás, konjugált;   ∞/∞: osztás;   ∞ − ∞: konjugált') },
      { say: 'Darabos függvénynél, abszolút értéknél és c per 0-nál mindig vizsgáld külön a két oldalt. A c per 0 függőleges, a végtelenbeli határérték vízszintes aszimptotát ad.', show: sor('red', '3', 'bal = jobb?   c/0: függőleges aszimptota;   x → ±∞: vízszintes aszimptota') },
      { say: 'Folytonos, ha a bal, a függvényérték és a jobb egyenlő. A Bolzano-tétel: folytonos függvény, előjelváltás, tehát van gyök.', show: sor('green', '4', `${LIM('x₀⁻', 'f')} = f(x₀) = ${LIM('x₀⁺', 'f')};   Bolzano: f(a) · f(b) &lt; 0 ⟶ van gyök`) },
      { say: 'A következő videóban gyakorló feladatokat oldunk meg. Utána jön a derivált. Ügyes voltál, szia!', show: eredmeny('Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
