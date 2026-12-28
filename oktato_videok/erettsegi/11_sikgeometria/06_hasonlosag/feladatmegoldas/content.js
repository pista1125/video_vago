// Érettségi · 11. Síkgeometria · 11.6 Hasonlóság, magasság- és befogótétel · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) középszintű feladat: 2021. okt. II. 16. c) (4 pont) – 2020 és 2026 között ez az egyetlen önálló hasonlósági részfeladat;
// a pontozás a javítási-értékelési útmutatóból. A többi hét saját, érettségi szintű gyakorló feladat, és a házi kihívás.
// Más témakörnek hagyva: 2021. okt. 16. a) (szög – 12), b) (magasságvonal egyenlete, magasságpont – 13). A tananyag példáit nem ismétli.
// Visszautalás: méretarány – 7.1. Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. Ábrák: ../abrak116.js.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const H = require('../abrak116');

// széles levezetés: a bal (és ha kell, a jobb) hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);
const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const CM2 = 'cm<sup>2</sup>';
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const AB = (id, svg, leiras, w = 540) => ({ ...A.abra(id, svg, leiras), bal: true, w });
const GR = (id, o, L, leiras, w = 540) => AB(id, H.rajz({ ...o, W: w }, L), leiras, w);
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

// ---- 1. feladat: 6, 8, 12 és a másfélszerese ----
const k1 = [[0, 0], [12, 0]], kc = H.harmadik(k1[0], k1[1], 6, 8), n1 = [[0, -11.5], [18, -11.5]], nc = H.harmadik(n1[0], n1[1], 9, 12);
const FE1 = GR('k', { bb: [-1.5, 19.5, -13.6, 5] }, [
  { t: 'sokszog', p: [...k1, kc], fill: 'kek', op: 0.5, szin: 'blue' }, H.cim(k1[0], kc, '6'), H.cim(kc, k1[1], '8'), H.cim(k1[0], k1[1], '12', -26),
  { t: 'sokszog', p: [...n1, nc], fill: 'zold', op: 0.5, szin: 'green' },
  { k: 'n', r: true, ...H.cim(n1[0], nc, '9') }, { k: 'n', r: true, ...H.cim(nc, n1[1], '12') }, { k: 'n', r: true, ...H.cim(n1[0], n1[1], '18', -26) },
], 'két hasonló háromszög egymás alatt, a kisebb oldalai 6, 8, 12', 480);

// ---- 2. feladat: 2021. okt. 16. c) ----
const FE2 = GR('c', { bb: [-1, 13.6, -1, 11.6], P: { A: [5, 6], B: [4, 2], C: [8, 2], A2: [6, 10], C2: [12, 2] } }, [
  ...H.racs(-0.6, 12.8, -0.6, 10.8, { szamok: [[4, 0, '4'], [8, 0, '8'], [12, 0, '12'], [0, 2, '2'], [0, 6, '6'], [0, 10, '10']] }),
  { k: 'nagy', r: true, t: 'sokszog', p: ['A2', 'B', 'C2'], fill: 'piros', op: 0.35, szin: 'red' }, { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.7, szin: 'blue' },
  { k: 'c2', r: true, t: 'pont', p: 'C2', nev: 'C′', d: 'fj', szin: 'red' }, { k: 'a2', r: true, t: 'pont', p: 'A2', nev: 'A′', d: 'fj', szin: 'red' },
  { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'C', nev: 'C', d: 'l' }, { t: 'pont', p: 'B', nev: 'B = B′', d: 'l', szin: 'purple', dd: 28 },
], 'az ABC háromszög és a B-ből kétszeresre nagyított képe a koordináta-rendszerben', 520);

// ---- 3. feladat: 1 : 50 000 ----
const FE3 = GR('t', { bb: [-0.6, 5.4, -0.75, 2.9] }, [
  { t: 'sokszog', p: [[0, 0], [1, 0], [1, 1], [0, 1]], fill: 'sarga', op: 0.8, szin: 'amber' }, { t: 'tx', p: [0.5, 0], s: '1 cm', d: [0, 26], m: 30 }, { t: 'tx', p: [0.5, 1], s: 'térkép', d: [0, -24], m: 32 },
  { t: 'nyil', a: [1.4, 0.8], b: [2.2, 1], szin: 'szurke' },
  { k: 'v', r: true, t: 'sokszog', p: [[2.6, 0], [5, 0], [5, 2.4], [2.6, 2.4]], fill: 'zold', op: 0.6, szin: 'green' }, { k: 'v', r: true, t: 'tx', p: [3.8, 0], s: '0,5 km', d: [0, 26], m: 32 },
  { k: 'v', r: true, t: 'tx', p: [3.8, 2.4], s: 'valóság', d: [0, -24], m: 32 }, { k: 'v', r: true, t: 'tx', p: [3.8, 1.2], s: '0,25 km²', szin: 'green', m: 40 },
], 'egy 1 centis négyzet a térképen, és a valóságban a fél kilométeres négyzet', 500);

// ---- 4. feladat: lámpaoszlop ----
const FE4 = GR('l', { bb: [-1.2, 11, -1.4, 5.6] }, [
  { t: 'szak', a: [-1, 0], b: [10.8, 0], szin: 'ink', w: 4 }, { t: 'szak', a: [0, 0], b: [0, 4.5], szin: 'szurke', w: 10 }, { t: 'pont', p: [0, 4.5], pr: 16, szin: 'amber' },
  { t: 'szak', a: [6, 0], b: [6, 1.8], szin: 'blue', w: 10 }, { t: 'szak', a: [0, 4.5], b: [10, 0], szin: 'amber', szagg: true, w: 4 },
  { k: 'kis', r: true, t: 'sokszog', p: [[6, 0], [10, 0], [6, 1.8]], fill: 'sarga', op: 0.8, szin: 'amber' },
  { t: 'szak', a: [6, 0], b: [10, 0], szin: '#5a6478', w: 10 },
  { t: 'tx', p: [0, 2.2], s: '4,5 m', d: [52, 0], m: 32 }, { t: 'tx', p: [6, 0.9], s: '1,8 m', d: [-46, 0], m: 32, szin: 'blue' }, { t: 'tx', p: [3, 0], s: '6 m', d: [0, 32], m: 32 }, { t: 'tx', p: [8, 0], s: 'x', d: [0, 30], szin: 'red' },
  { k: 'sz', r: true, t: 'szog', c: [10, 0], a: [6, 0], b: [6, 1.8], r: 60, szin: 'red', fill: 'piros' },
], 'lámpaoszlop, tőle 6 méterre egy ember és az árnyéka', 560);

// ---- a fejtörő: a Hold (nem arányos) ----
const FR = GR('h', { bb: [-1, 14.6, -3.4, 3.4] }, [
  { t: 'szak', a: [0, 0], b: [12, 2.4], szin: 'amber', szagg: true, w: 4 }, { t: 'szak', a: [0, 0], b: [12, -2.4], szin: 'amber', szagg: true, w: 4 },
  { t: 'szak', a: [12, -2.4], b: [12, 2.4], szin: 'blue', w: 10 }, { t: 'kor', c: [12, 0], r: 2.4, szin: 'szurke', fill: 'szurke', w: 4 }, { t: 'szak', a: [12, -2.4], b: [12, 2.4], szin: 'blue', w: 8 },
  { t: 'szak', a: [3, -0.6], b: [3, 0.6], szin: 'red', w: 12 }, { t: 'pont', p: [0, 0], nev: 'szem', d: 'f', m: 32 },
  { t: 'tx', p: [3, 0.6], s: '1 cm', d: [0, -30], m: 32, szin: 'red' }, { t: 'tx', p: [12, 0], s: '3500 km', d: [0, 116], m: 32, szin: 'blue' },
  { k: 'd', r: true, t: 'szak', a: [0, 0], b: [12, 0], szin: 'ink', w: 3 }, { k: 'd', r: true, t: 'tx', p: [7.5, 0], s: '385 000 km', d: [0, -20], m: 28 }, { k: 'd', r: true, t: 'tx', p: [1.6, 0], s: 'x', d: [0, 26], szin: 'red' },
], 'a szemből nézve az 1 centis korong éppen eltakarja a Holdat (az ábra nem arányos)', 560);

// ---- 5. feladat: DE ∥ AB, AB = 15, CA = 12, CB = 18, CD = 4 ----
const C5 = H.harmadik([0, 0], [15, 0], 12, 18);
const FE5 = AB('d', H.aAlak({ A: C5, B: [0, 0], C: [15, 0], t: 1 / 3, W: 500, csucs: ['C', 'A', 'B', 'D', 'E'], nev: { ad: '4', db: '8', ae: 'CE', bc: '15' }, lat: ['de', 'ad', 'bc'] }), 'háromszög, a CA oldalon D, a CB oldalon E, DE párhuzamos AB-vel', 500);

// ---- 6. feladat: szeletek 4 és 6 ----
const FE6 = AB('g', H.magassag({ p: 4, q: 6, W: 560, nev: { q: '6', p: '4', a: 'a', b: 'b', m: 'm', mt: 24 }, lat: ['m', 'q', 'p'] }), 'derékszögű háromszög, az átfogó szeletei 6 és 4 centi', 560);

// ---- 7. feladat: trapéz, AB = 12, CD = 8, AC = 15, m = 7,5 ----
const X7 = Math.sqrt(225 - 56.25) - 8;
const FE7 = AB('x', H.trapez({ a: 12, c: 8, m: 7.5, x: X7, W: 560, nev: { ab: '12', cd: '8', m1: '4,5', m2: '3' }, lat: ['atl', 'ab', 'cd'], m0: -34,
  extra: [{ k: 'am', ...H.cim([0, 0], [X7 + 8, 7.5], '9', -26, { hol: 0.28 }), szin: 'red' }, { k: 'am', ...H.cim([0, 0], [X7 + 8, 7.5], '6', 26, { hol: 0.84 }), szin: 'red' }] }), 'trapéz a két átlójával', 560);

// ---- 8. feladat: m = 12, a szeletek különbsége 7 ----
const FE8 = AB('v', H.magassag({ p: 9, q: 16, W: 560, nev: { q: 'x + 7', p: 'x', a: 'a', b: 'b', m: '12', mt: 30 }, lat: ['m', 'q', 'p', 'mn'] }), 'derékszögű háromszög, a magasság 12, az átfogó szeletei x és x + 7', 560);

module.exports = {
  id: 'erettsegi_11_6_hasonlosag_feladatmegoldas',
  course: 'Érettségi · 11. Síkgeometria',
  lesson: 'Hasonlóság – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban átvettük a hasonlóságot. Most nyolc feladat jön: egy hivatalos érettségi feladat és hét gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Vágj ki egy 1 centi átmérőjű papírkorongot, hunyd be az egyik szemed, és takard el vele pontosan a teliholdat! Milyen messze kell tartanod a szemedtől?',
      show: [{ t: 'emoji', e: '🌕', at: 0.15 }, { t: 'iras', text: '1 cm-es korong takarja a Holdat', at: 0.5 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Tippelj, aztán a negyedik feladat után kiszámoljuk! Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül a feladatot!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz nagyítás koordinátákkal, térkép, lámpa és árnyék, párhuzamos szelő, trapéz, és persze magasságtétel és befogótétel.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Nagyítás koordinátákkal', szo: 'nagyítás' }, { html: 'Térkép, árnyék', szo: 'térkép' },
        { html: 'Szelők, trapéz', szo: 'szelő' }, { html: 'Magasságtétel, befogótétel', szo: 'magasságtétel' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 11. Síkgeometria · 11.6', title: 'Hasonlóság – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Hasonló háromszög oldalai', steps: [
      KARTYA('Az első egy bemelegítő gyakorló feladat. Egy háromszög oldalai 6, 8 és 12 centisek. Egy hozzá hasonló háromszög kerülete 39 centi. Mekkorák az oldalai?',
        1, 1, GY, null, 'Egy háromszög oldalai 6 cm, 8 cm és 12 cm hosszúak. Egy hozzá hasonló háromszög kerülete 39 cm.\nMekkorák a másik háromszög oldalai?'),
      { say: 'Az ötlet: a kerületek aránya ugyanaz, mint az oldalaké.', show: sor('blue', '💡', `${tort('K′', 'K')} = λ`) },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: a kerületből a λ', steps: [
      { say: 'Az első háromszög kerülete 6 plusz 8 plusz 12, az 26 centi.', show: [FE1, sor('blue', '1', 'K = 6 + 8 + 12 = 26 cm')] },
      { say: 'A kerületek aránya a lambda: lambdaszor 26 egyenlő 39. Osztunk 26-tal: lambda egyenlő másfél.', show: [lev('26λ', '39', ': 26'), lev('λ', '1,5')] },
      { say: 'Minden oldal másfélszeres: 9, 12 és 18 centi.', show: [cs('k', { mutat: ['n'] }), valasz('<b>9 cm, 12 cm, 18 cm</b>')] },
      { say: 'Ellenőrzés: 9 plusz 12 plusz 18 az 39. A tipikus hiba: a 13 centis különbséget hármas osztással szétosztod az oldalak között. De a hasonlóság szorzás, nem összeadás!',
        show: [ELL('9 + 12 + 18 = 39 ✓'), jegyzet('A hasonlóság <b>szorzás</b>: nem adhatsz minden oldalhoz ugyanannyit!')] },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Nagyítás a koordináta-rendszerben', steps: [
      KARTYA('A második hivatalos érettségi feladat 2021 októberéből, 4 pontért. Egy háromszög csúcsai A 5; 6, B 4; 2 és C 8; 2. A háromszöget a B pontból középpontosan a kétszeresére nagyítjuk. Add meg a kapott háromszög csúcsainak koordinátáit!',
        2, 1, '2021. október · II. rész, 16. c)', 4, 'Egy háromszög csúcsai a koordináta-rendszerben: A(5; 6), B(4; 2) és C(8; 2).\nAz ABC háromszöget a B pontból középpontosan a kétszeresére nagyítjuk, így az A’B’C’ háromszöget kapjuk.\nc) Adja meg az A’B’C’ háromszög csúcsainak koordinátáit!'),
      { say: 'Az ötlet: a középpont most nem az origó, hanem a B. Nézd meg, hogyan lépsz B-ből a csúcsokba, és lépj kétszer annyit!', show: sor('blue', '💡', 'B a középpont: a B-ből induló <b>lépést</b> kétszerezzük') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: lépések a B pontból', steps: [
      { say: 'Rajzold fel az ábrát! A középpont képe önmaga, tehát B vessző a 4; 2 pont.', show: [FE2, sor('purple', '1', 'a középpont fix:   B′ = B = (4; 2)')] },
      { say: 'B-ből C-be 4-et lépünk jobbra. Kétszer annyi: 8. 4 plusz 8 az 12, tehát C vessző a 12; 2 pont.', show: [cs('c', { mutat: ['c2'] }), sor('blue', '2', 'BC lépés: (4; 0) ⟶ (8; 0):   C′ = <b>(12; 2)</b>')] },
      { say: 'B-ből A-ba 1-et lépünk jobbra és 4-et fel. Kétszer annyi: 2 jobbra, 8 fel. A vessző a 6; 10 pont.', show: [cs('c', { mutat: ['a2', 'nagy'] }), sor('blue', '3', 'BA lépés: (1; 4) ⟶ (2; 8):   A′ = <b>(6; 10)</b>')] },
      { say: 'A válasz: 6; 10, 4; 2 és 12; 2. A pontozás: az ábra vagy az elv 1 pont, és a három csúcs 1-1 pont.',
        show: [valasz('A′<b>(6; 10)</b>,   B′<b>(4; 2)</b>,   C′<b>(12; 2)</b>'), telj(pontok('ábra: 1 + B′: 1 + C′: 1 + A′: 1'))] },
      { say: 'A tipikus hiba: minden koordinátát megszorzol 2-vel. Az az origóból való nagyítás lenne! A feladat a) része, a szög, a trigonometria témakörben, a b) része, a magasságpont, a koordinátageometriában jön.',
        show: telj(jegyzet('(10; 12), (8; 4), (16; 4) – ez az <b>origóból</b> nagyított háromszög! Az a) rész a 12., a b) a 13. témakörben.')) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Út és tó a térképen', steps: [
      KARTYA('A harmadik gyakorló feladat. Egy 1 az 50 ezerhez méretarányú térképen egy út 2,4 centi hosszú, egy tó területe 3,2 négyzetcenti. Hány kilométer az út, és hány négyzetkilométer a tó a valóságban?',
        3, 1, GY, null, 'Egy 1 : 50 000 méretarányú térképen egy út 2,4 cm hosszú, egy tó területe 3,2 cm<sup>2</sup>.\nHány km hosszú az út, és hány km<sup>2</sup> a tó területe a valóságban?'),
      { say: 'Az ötlet: előbb írd fel, mennyi 1 centi a valóságban, kilométerben! A területhez ezt négyzetre emeled.', show: sor('blue', '💡', 'előbb 1 cm ⟶ ? km,   aztán 1 cm² ⟶ ? km²') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: hossz és terület', steps: [
      { say: '1 centi a térképen 50 ezer centi a valóságban. Az 500 méter, vagyis fél kilométer.', show: [FE3, sor('blue', '1', '1 cm ⟶ 50 000 cm = 500 m = 0,5 km')] },
      { say: 'Az út 2,4-szer 0,5, az 1,2 kilométer.', show: sor('green', '2', '2,4 · 0,5 = <b>1,2 km</b>') },
      { say: '1 négyzetcenti pedig egy 0,5 kilométer oldalú négyzet: 0,25 négyzetkilométer. A tó 3,2-szer 0,25, az 0,8 négyzetkilométer.',
        show: [cs('t', { mutat: ['v'] }), sor('green', '3', '1 cm² ⟶ (0,5 km)² = 0,25 km²;   3,2 · 0,25 = <b>0,8 km²</b>')] },
      { say: 'A válasz: 1,2 kilométer és 0,8 négyzetkilométer.', show: valasz('út: <b>1,2 km</b>,   tó: <b>0,8 km²</b>') },
      { say: 'A tipikus hiba: a területet is csak 0,5-del szorzod, és 1,6 jön ki. A területnél a méretarány négyzete számít!', show: jegyzet('1,6 km²? A területhez <b>0,5²</b> = 0,25 kell!') },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Árnyék a lámpa alatt', steps: [
      KARTYA('A negyedik gyakorló feladat. Egy 4,5 méter magas lámpaoszloptól 6 méterre áll egy 1,8 méter magas ember. Milyen hosszú az árnyéka a vízszintes járdán?',
        4, 2, GY, null, 'Egy 4,5 m magas lámpaoszloptól 6 m-re áll egy 1,8 m magas ember. A lámpa az oszlop tetején világít.\nMilyen hosszú az ember árnyéka a vízszintes járdán?'),
      { say: 'Az ötlet: rajzold meg a fénysugarat, amely az ember feje fölött elhalad! A kis és a nagy háromszög hasonló.', show: sor('blue', '💡', 'kis háromszög: ember + árnyék;   nagy: oszlop + (6 + árnyék)') },
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: kis és nagy háromszög', steps: [
      { say: 'Az árnyék hossza legyen x. Az ember és az oszlop is függőleges, az árnyék végénél lévő szög pedig közös. Két szög egyenlő: a két háromszög hasonló.',
        show: [FE4, cs('l', { mutat: ['kis', 'sz'] }), sor('blue', '1', 'derékszög + közös szög   ⟶   hasonlók')] },
      { say: 'A nagy háromszög vízszintes befogója nem 6, hanem x plusz 6! Az aránypár: x úgy aránylik az 1,8-hoz, mint x plusz 6 a 4,5-höz. Szorzunk mindkét nevezővel: 4,5x egyenlő 1,8-szor x plusz 6.',
        show: [lev(tort('x', '1,8'), tort('x + 6', '4,5'), '· 1,8 · 4,5'), lev('4,5x', '1,8 · (x + 6)', 'zárójelbontás')] },
      { say: 'Felbontjuk a zárójelet: 4,5x egyenlő 1,8x plusz 10,8. Kivonunk 1,8x-et: 2,7x egyenlő 10,8. Osztunk 2,7-del: x egyenlő 4.',
        show: [lev('4,5x', '1,8x + 10,8', '− 1,8x'), lev('2,7x', '10,8', ': 2,7'), lev('x', '4')] },
      { say: 'Az árnyék 4 méter hosszú. Ellenőrzés: 4 per 1,8 és 10 per 4,5 is körülbelül 2,22.', show: [valasz('Az árnyék <b>4 m</b> hosszú.'), ELL('4 : 1,8 ≈ 2,22;   10 : 4,5 ≈ 2,22 ✓')] },
      { say: 'A tipikus hiba: a nagy háromszögnél csak a 6 métert írod be, és 2,4 jön ki. A nagy háromszög az oszloptól az árnyék végéig tart.', show: telj(jegyzet('2,4 m? A nagy háromszög alapja <b>6 + x</b>, nem 6!')) },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: eltakarni a Holdat', steps: [
      { say: 'És itt a videó eleji kérdés! Milyen messze tartsd az 1 centis korongot, hogy pont eltakarja a teliholdat? A Hold átmérője kerekítve 3500, a távolsága 385 ezer kilométer.',
        show: [FR, sor('blue', '❓', 'Hold: átmérő ≈ 3500 km,   távolság ≈ 385 000 km')] },
      { say: 'A szemed, a korong és a Hold két hasonló háromszöget alkot. A távolság és az átmérő aránya mindkettőnél ugyanaz: x per 1 egyenlő 385 ezer per 3500.', show: [cs('h', { mutat: ['d'] }), lev(tort('x', 1), tort('385 000', 3500))] },
      { say: 'Elvégezzük az osztást: x egyenlő 110. Tehát a korongot 110 centire, több mint egy méterre kell tartanod! A karod ennél rövidebb. A legtöbben 10-20 centit tippelnek.', show: [lev('x', '110'), valasz('x = <b>110 cm</b>,   több mint 1 méter!')] },
      { say: 'Kinyújtott karral, nagyjából 60 centire, már egy 6 milliméteres borsó is eltakarja a Holdat. Próbáld ki a következő teliholdnál!', show: telj(jegyzet('Az ábra nem arányos. A Hold jóval kisebbnek látszik, mint gondolnád!')) },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Párhuzamos egyenes a háromszögben', steps: [
      KARTYA('Az ötödik gyakorló feladat. Az ABC háromszögben AB 15, CA 12, CB 18 centi. A CA oldalon a C-től 4 centire van a D pont. A D-n át párhuzamost húzunk AB-vel, ez a CB oldalt az E pontban metszi. Mekkora CE és DE? A háromszög területének hányad része a CDE háromszög?',
        5, 2, GY, null, 'Az ABC háromszögben AB = 15 cm, CA = 12 cm, CB = 18 cm. A CA oldal D pontjára CD = 4 cm. A D-n átmenő, AB-vel párhuzamos egyenes a CB oldalt E-ben metszi.\na) Milyen hosszú a CE és a DE szakasz?\nb) Az ABC háromszög területének hányadrésze a CDE háromszög, és hányadrésze az ABED trapéz?'),
      { say: 'Az ötlet: ez egy A-alak, csak a csúcs most a C. A kis háromszög a CDE, a nagy a CAB.', show: sor('blue', '💡', 'CDE ~ CAB,   λ = CD : CA') },
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: λ és λ²', steps: [
      { say: 'DE párhuzamos AB-vel, tehát a C-nél közös a szög, a többi egyállású. A két háromszög hasonló, az arány 4 a 12-höz, vagyis egyharmad.',
        show: [FE5, cs('d', { mutat: ['kis'] }), sor('blue', '1', `CDE ~ CAB,   λ = ${tort(4, 12)} = ${tort(1, 3)}`)] },
      { say: 'CE a 18 centis CB-hez tartozik: CE per 18 egyenlő egyharmad. Szorzunk 18-cal: CE egyenlő 6 centi.', show: [cs('d', { mutat: ['ae'] }), lev(tort('CE', 18), tort(1, 3), '· 18'), lev('CE', '6')] },
      { say: 'DE a 15 centis AB-hez tartozik: DE per 15 egyenlő egyharmad. Szorzunk 15-tel: DE egyenlő 5 centi.', show: [cs('d', { mutat: ['db'] }), lev(tort('DE', 15), tort(1, 3), '· 15', { uj: true }), lev('DE', '5')] },
      { say: 'A területek aránya az egyharmad négyzete, egykilenced. A trapéz a maradék, nyolckilenced.', show: sor('green', 'b', `(${tort(1, 3)})<sup>2</sup> = ${tort(1, 9)};   trapéz: 1 − ${tort(1, 9)} = ${tort(8, 9)}`) },
      { say: 'A válasz: 6 és 5 centi, a kis háromszög a terület kilencede, a trapéz a nyolckilencede.', show: valasz('CE = <b>6 cm</b>,  DE = <b>5 cm</b>;   <b>1/9</b> és <b>8/9</b>') },
      { say: 'Két hiba is leselkedik: a 4 a 8-hoz arány, mert a nagy háromszög oldala az egész CA. És hogy a területnél is egyharmadot írsz.', show: telj(jegyzet('λ = CD : <b>CA</b> = 4 : 12, nem 4 : 8.   A területaránynál négyzetre emelj!')) },
    ] },
    // 13
    { kicker: '6. feladat', title: 'Az átfogó két szelete', steps: [
      KARTYA('A hatodik gyakorló feladat. Egy derékszögű háromszögben az átfogóhoz tartozó magasság az átfogót 4 és 6 centis részekre osztja. Mekkora a magasság, a két befogó és a terület? Két tizedesjegyre kerekíts!',
        6, 2, GY, null, 'Egy derékszögű háromszögben az átfogóhoz tartozó magasság az átfogót 4 cm-es és 6 cm-es részekre osztja.\nMekkora a magasság, a két befogó és a háromszög területe? (Két tizedesjegyre kerekíts!)'),
      { say: 'Az ötlet: a két szelet ismert, ezért a magassághoz magasságtétel, a befogókhoz befogótétel kell.', show: sor('blue', '💡', `${N('m')} = p · q,      befogó<sup>2</sup> = átfogó · saját vetület`) },
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: a két tétel', steps: [
      { say: 'A magasságtétel: m négyzet egyenlő 4-szer 6, az 24. Gyököt vonunk: a magasság körülbelül 4,90 centi.', show: [FE6, cs('g', { mutat: ['mn'] }), lev(N('m'), '4 · 6 = 24', '√'), lev('m', '√24', '≈ 4,90 cm')] },
      { say: 'Az átfogó 4 plusz 6, az 10 centi. A 4-es szelet fölötti befogó: a négyzet egyenlő 10-szer 4, az 40. Gyököt vonunk: a körülbelül 6,32 centi.',
        show: [cs('g', { mutat: ['a'] }), lev(N('a'), '10 · 4 = 40', '√', { uj: true }), lev('a', '√40', '≈ 6,32 cm')] },
      { say: 'A másik befogó: b négyzet egyenlő 10-szer 6, az 60. Gyököt vonunk: b körülbelül 7,75 centi.',
        show: [cs('g', { mutat: ['b'] }), lev(N('b'), '10 · 6 = 60', '√', { uj: true }), lev('b', '√60', '≈ 7,75 cm')] },
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: terület és ellenőrzés', steps: [
      { say: 'A terület 10-szer gyök 24 per 2, vagyis 5-ször gyök 24, körülbelül 24,49 négyzetcenti. A pontos gyökkel számolj, ne a kerekített 4,90-nel!',
        show: [lev('T', tort('10 · √24', 2)), lev('T', '5 · √24', `≈ 24,49 ${CM2}`)] },
      { say: 'Ellenőrzés Pitagorasz-tétellel: 40 plusz 60 az 100, és ez 10 négyzete. Stimmel!', show: ELL(`40 + 60 = 100 = ${N(10)} ✓`) },
      { say: 'A válasz tehát: a magasság 4,90, a befogók 6,32 és 7,75 centi, a terület 24,49 négyzetcenti. A tipikus hiba: a magasságra 24 centit írsz, mert elmarad a gyök.',
        show: [telj(valasz(`m ≈ <b>4,90 cm</b>;   a ≈ <b>6,32 cm</b>,  b ≈ <b>7,75 cm</b>;   T ≈ <b>24,49 ${CM2}</b>`)), telj(jegyzet('m = 24 cm? Hosszabb lenne, mint az átfogó: elmaradt a gyökvonás!'))] },
    ] },
    // 16
    { kicker: '7. feladat', title: 'A trapéz átlói', steps: [
      KARTYA('A hetedik gyakorló feladat. Az ABCD trapéz alapjai AB 12 és CD 8 centi, a magassága 7,5, az AC átló 15 centi. Az átlók metszéspontja M. Mekkora AM és MC? Mekkora az ABM, a CDM és a BCM háromszög területe?',
        7, 2, GY, null, 'Az ABCD trapéz alapjai AB = 12 cm és CD = 8 cm, magassága 7,5 cm, az AC átló 15 cm. Az átlók metszéspontja M.\na) Milyen hosszú az AM és az MC szakasz?\nb) Mekkora az ABM, a CDM és a BCM háromszög területe?'),
      { say: 'Az ötlet: X-alak. Az ABM és a CDM háromszög hasonló, az arány 12 a 8-hoz.', show: sor('blue', '💡', 'ABM ~ CDM   (csúcsszög + váltószögek)') },
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: az arány mindent eloszt', steps: [
      { say: 'Az arány 12 a 8-hoz, vagyis 3 a 2-höz. Legyen tehát AM 3x, MC 2x. A kettő együtt az átló: 3x plusz 2x egyenlő 15.',
        show: [FE7, cs('x', { mutat: ['t1', 't2'] }), sor('blue', 'a', `λ = ${tort(12, 8)} = ${tort(3, 2)}:   AM = 3x,   MC = 2x`), lev('3x + 2x', '15'), lev('5x', '15', ': 5')] },
      { say: 'Osztunk 5-tel: x egyenlő 3. Így AM háromszor 3, vagyis 9, MC kétszer 3, vagyis 6 centi.',
        show: [lev('x', '3', 'AM = 9,   MC = 6'), cs('x', { mutat: ['am'] })] },
      { say: 'A 7,5 centis magasság ugyanígy oszlik: 3y plusz 2y egyenlő 7,5, vagyis 5y egyenlő 7,5. Osztunk 5-tel: y egyenlő 1,5. A két magasság tehát 4,5 és 3 centi.', show: [lev('3y + 2y', '7,5', null, { uj: true }), lev('5y', '7,5', ': 5'), lev('y', '1,5', 'magasságok: 4,5 és 3'), cs('x', { mutat: ['mag'] })] },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: a területek', steps: [
      { say: 'Az ABM területe 12-ször 4,5 per 2, az 27 négyzetcenti.', show: [FE7, cs('x', { mutat: ['t1', 't2', 'am', 'mag'] }), SZ(150, 330)('T(ABM)', `${tort('12 · 4,5', 2)} = <b>27</b>`)] },
      { say: 'A CDM területe 8-szor 3 per 2, az 12 négyzetcenti.', show: SZ(150, 330)('T(CDM)', `${tort('8 · 3', 2)} = <b>12</b>`) },
      { say: 'A BCM-hez vedd az egész ABC háromszöget: 12-ször 7,5 per 2, az 45. Ebből levonjuk a 27-et: 18 négyzetcenti.',
        show: [cs('x', { mutat: ['t3'] }), SZ(150, 330)('T(BCM)', 'T(ABC) − T(ABM)', null, { uj: true }), SZ(150, 330)('T(BCM)', `${tort('12 · 7,5', 2)} − 27`), SZ(150, 330)('T(BCM)', '45 − 27 = <b>18</b>')] },
      { say: 'A másik oldalsó háromszög, az ADM is 18. Ellenőrzés: 27 plusz 12 plusz kétszer 18, az 75, és a trapéz területe is 12 plusz 8 per 2, szorozva 7,5-del, 75.',
        show: [telj(valasz(`AM = <b>9 cm</b>, MC = <b>6 cm</b>;   <b>27</b>, <b>12</b> és <b>18 ${CM2}</b>`)), telj(ELL(`27 + 12 + 18 + 18 = 75 = ${tort('12 + 8', 2)} · 7,5 ✓      (tipikus hiba: 15 felezése – az átlók itt nem felezik egymást!)`))] },
    ] },
    // 19
    { kicker: '8. feladat', title: 'Magasságtétel és egyenlet', steps: [
      KARTYA('A nyolcadik, a legnehezebb gyakorló feladat. Egy derékszögű háromszög átfogóhoz tartozó magassága 12 centi. Az átfogó két szelete közül az egyik 7 centivel hosszabb a másiknál. Mekkorák a háromszög oldalai, a kerülete és a területe?',
        8, 3, GY, null, 'Egy derékszögű háromszögben az átfogóhoz tartozó magasság 12 cm. A magasság talppontja az átfogót két részre osztja, az egyik rész 7 cm-rel hosszabb a másiknál.\nMekkorák a háromszög oldalai, a kerülete és a területe?'),
      { say: 'Az ötlet: legyen a rövidebb szelet x, a hosszabb x plusz 7. A magasságtétel egy másodfokú egyenletet ad.', show: sor('blue', '💡', 'x · (x + 7) = 12²') },
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: másodfokú egyenlet', steps: [
      { say: 'A magasságtétel: x-szer x plusz 7 egyenlő 12 négyzet. Felbontjuk a zárójelet: x négyzet plusz 7x egyenlő 144. Kivonunk 144-et: x négyzet plusz 7x mínusz 144 egyenlő 0.',
        show: [FE8, SZ(230, 330)('x · (x + 7)', N(12), 'zárójelbontás'), SZ(230, 330)(`${N('x')} + 7x`, '144', '− 144'), SZ(230, 330)(`${N('x')} + 7x − 144`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképletben a gyök alatt 7 négyzet plusz négyszer 144, vagyis 625 áll, a gyöke 25.',
        show: [SZ(230, 330)('x<sub>1,2</sub>', tort(`−7 ± √(${N(7)} + 4 · 144)`, 2)), SZ(230, 330)('x<sub>1,2</sub>', `${tort('−7 ± √625', 2)} = ${tort('−7 ± 25', 2)}`)] },
      { say: 'Az egyik gyök 9, a másik mínusz 16, de hossz nem lehet negatív. A rövidebb szelet tehát 9, a hosszabb 16 centi.',
        show: [SZ(230, 330)('x<sub>1</sub>', '9'), SZ(230, 330)('x<sub>2</sub>', '−16', 'nem lehet hossz'), sor('green', '✓', 'a szeletek: <b>9 cm</b> és <b>16 cm</b>')] },
    ] },
    // 21
    { kicker: '8. feladat', title: '8. megoldás: oldalak, kerület, terület', steps: [
      { say: 'Az átfogó 9 meg 16, az 25 centi. A befogótétel: a négyzet egyenlő 25-ször 9, az 225. Gyököt vonunk: a egyenlő 15 centi.',
        show: [FE8, cs('v', { mutat: ['a'] }), sor('blue', '1', 'x = 9,   x + 7 = 16   ⟶   c = 9 + 16 = 25'), lev(N('a'), '25 · 9 = 225', '√'), lev('a', '15')] },
      { say: 'A másik befogó: b négyzet egyenlő 25-ször 16, az 400. Gyököt vonunk: b egyenlő 20 centi.', show: [cs('v', { mutat: ['b'] }), lev(N('b'), '25 · 16 = 400', '√', { uj: true }), lev('b', '20')] },
      { say: 'A kerület 15 plusz 20 plusz 25, az 60 centi. A terület a két befogóból 15-ször 20 per 2, az 150 négyzetcenti.',
        show: [lev('K', '15 + 20 + 25 = 60', null, { uj: true }), lev('T', `${tort('15 · 20', 2)} = 150`), valasz(`<b>15, 20, 25 cm</b>;   K = <b>60 cm</b>,   T = <b>150 ${CM2}</b>`)] },
      { say: 'Ellenőrzés: 25-ször 12 per 2, az is 150. A tipikus hiba: megállsz az x egyenlő 9-nél. Mindig olvasd vissza, mit kérdeznek!',
        show: [ELL(`T = ${tort('25 · 12', 2)} = 150 ✓`), telj(jegyzet('Az x = 9 még nem a válasz: az <b>oldalak</b> a kérdés!'))] },
    ] },
    // 22
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Mindig indokold a hasonlóságot: írd le, melyik két szög egyenlő, és miért. Ez a lépés gyakran külön pontot ér.', show: sor('blue', '1', 'indoklás: közös szög, csúcsszög, egyállású szög, váltószög, derékszög') },
      { say: 'A kis háromszöget a nagyhoz hasonlítsd! A nagy háromszög oldala az egész szakasz.', show: sor('purple', '2', 'kis / nagy: a nagy háromszög oldala az <b>egész</b> szakasz (6 + x, 4 + 8)') },
      { say: 'Hossz: lambda. Terület: lambda négyzet.', show: sor('green', '3', `hossz, kerület: λ;   terület: ${N('λ')}`) },
      { say: 'Ha derékszögű háromszögben az átfogó magasságáról van szó, írd fel a két szeletet, és jöhet a magasságtétel vagy a befogótétel.', show: sor('amber', '4', `átfogó magassága ⟶ ${N('m')} = p · q,   ${N('a')} = c · p`) },
      { say: 'Ha még gyakorolnál, a 7.1-es feladatmegoldó videóban is van térképes feladat, az emelt szintű videóban pedig öt hivatalos hasonlósági feladatot oldunk meg.', show: telj(jegyzet('További gyakorlás: 7.1 (méretarány) · 11.6 emelt szintű feladatmegoldó')) },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, nyolc feladaton vagy túl! Jöjjön a házi kihívás: egy derékszögű háromszög egyik befogója 12 centi, ennek a vetülete az átfogón 7,2 centi. Mekkora az átfogó, a másik befogó, a magasság és a terület?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Egy derékszögű háromszög egyik befogója 12 cm, ennek az átfogóra eső merőleges vetülete 7,2 cm.\nMekkora az átfogó, a másik befogó, az átfogóhoz tartozó magasság és a terület?' } },
      { say: 'Segítség: kezdd a befogótétellel, 12 négyzet egyenlő c-szer 7,2. Szép, egész átfogó jön ki!', show: jegyzet(`Tipp: ${N(12)} = c · 7,2`) },
      { say: 'Ezzel a hasonlóság a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan a hasonlóság! 💪') },
    ] },
  ],
};
