// Érettségi · 13. Vektorok és koordinátageometria · 13.4 A kör egyenlete, kör és egyenes · FELADATMEGOLDÁS (középszint)
// Négy hivatalos (OH) középszintű feladat: 2023. okt. 10. (2 p), 2026. máj. 8. (2 p), 2021. okt. 11. (4 p), 2024. máj. 16. c) (8 p) – összesen 16 pont,
// a szöveg a feladatlapokról, a pontozás a javítási-értékelési útmutatókból; négy saját, érettségi szintű gyakorló feladat és a házi kihívás.
// Már más videóban szerepel (csak visszautalás): 2021. máj. 18. d), 2026. okt. 16. c) – 11.4 FM (háromszög köré írt köre). A tananyag példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../abrak134.js és a közös ../../koordgeo.js.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET } = require('../../../../engine/elemek');
const { koord, GR, kor, korR, pont, pontN, uton, sugar, KE, E, N, kk, pt } = require('../abrak134');

const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const gy40 = Math.sqrt(18);

const F1 = koord({ x: [-4, 8], y: [-2, 10], W: 540, kihagyX: [-2] }, [
  korR('kor', [2, 4], 5), sugar([2, 4], [7, 4], '5', { k: 'r' }), pont([2, 4], 'K', 'l', { k: 'k' })]);
const F2 = koord({ x: [-8, 3], y: [-5, 5], W: 560, kihagyX: [-7, -4, -3, -2] }, [
  korR('kor', [-3, 0], 4), sugar([-3, 0], [-3, 4], '4', { k: 'kor' }), pont([-3, 0], 'K', 'l')]);
const F3 = koord({ x: [-3, 9], y: [-4, 8], W: 560 }, [
  { t: 'befogok', k: 'bf', r: true, a: [3, 2], b: [-1, 5] }, sugar([3, 2], [-1, 5], '5', { k: 'r', masik: true }), korR('kor', [3, 2], 5),
  pont([3, 2], 'K', 'j', { m: 30 }), pont([-1, 5], 'P', 'fj', { m: 30 })]);
const F4 = koord({ x: [-7, 4], y: [-2, 8], W: 560 }, [
  korR('kor', [-2, 3], 4), sugar([-2, 3], [-6, 3], '4', { k: 'kor', masik: true }), { t: 'szak', k: 'p', r: true, a: [-2, 3], b: [1, 5], szin: 'blue', szagg: '12 9' },
  pont([-2, 3], 'K', 'l', { k: 'k' }), pont([1, 5], 'P', 'f', { k: 'p', szin: 'blue' })]);
const F5 = koord({ x: [-3, 8], y: [-4, 6], W: 580, kihagyX: [2], kihagyY: [5] }, [
  { t: 'szak', a: [-1, 4], b: [5, -2], szin: 'blue', w: 6 }, korR('kor', [2, 1], gy40), pont([2, 1], 'K', 'bl', { k: 'k', szin: 'purple', m: 30 }),
  { t: 'szak', k: 'c', r: true, a: [-1, 4], b: [5, 4], szin: 'green' }, { t: 'szak', k: 'c', r: true, a: [5, 4], b: [5, -2], szin: 'green' }, { t: 'derek', k: 'c', r: true, c: [5, 4], a: [-1, 4], b: [5, -2] },
  pont([-1, 4], 'A', 'f', { m: 30 }), pont([5, -2], 'B', 'l', { m: 30 }), pont([5, 4], 'C', 'f', { k: 'c', szin: 'green', m: 30 })]);
const F6 = koord({ x: [-4, 28], y: [-10, 24], W: 560, szam: 4, kihagyY: [16] }, [
  korR('kor', [12, 7], 15), pont([12, 7], 'K', 'j'), sugar([12, 7], [0, 16], '15', { k: 's' }), sugar([12, 7], [0, -2], '15', { k: 's', masik: true }), uton([0, -2], [0, 16], { k: 'm', w: 8 }),
  pont([0, 16], '', 'fj', { k: 'm', szin: 'green' }), pont([0, -2], '', 'lj', { k: 'm', szin: 'green' })]);
const F7 = koord({ x: [-4, 8], y: [-7, 6], W: 520, kihagyX: [2] }, [
  korR('kor', [2, -1], 5), pont([5, 3], 'P', 'j', { m: 28 }), { t: 'egyenes', k: 'e', r: true, n: [1, 1, 6], szin: 'blue', nev: 'e', nx: 0.6, nd: [22, -8] },
  { t: 'sokszog', k: 'h', r: true, p: [[2, -1], [2, 4], [7, -1]], fill: 'sarga', szin: 'amber' }, { t: 'derek', k: 'h', r: true, c: [2, -1], a: [2, 4], b: [7, -1] },
  pont([2, -1], 'K', 'l', { m: 28 }), pont([2, 4], 'A', 'fb', { k: 'm', szin: 'green', m: 28 }), pont([7, -1], 'B', 'lb', { k: 'm', szin: 'green', m: 28 })]);
const F8 = koord({ x: [-8, 10], y: [-5, 6], W: 640, lepes: 1, szam: 2, kihagyX: [-2, 4] }, [
  korR('a', [4, 0], 5), sugar([1, 4], [4, 0], '5', { k: 'a' }), pont([4, 0], 'K', 'l', { k: 'a', szin: 'purple', m: 28 }),
  korR('b', [-2, 0], 5, { szin: 'green' }), sugar([1, 4], [-2, 0], '5', { k: 'b', masik: true }), pont([-2, 0], 'L', 'l', { k: 'b', szin: 'green', m: 28 }), pont([1, 4], 'P', 'fj', { m: 28 })]);
const FF = koord({ x: [-1, 11], y: [-1, 13], W: 500, kihagyX: [6] }, [
  kor([6, 8], 4, { fill: 'kek', op: 0.5, szin: 'blue' }), { t: 'szak', k: 'v', r: true, a: [0, 0], b: [8.4, 11.2], szin: 'szurke', szagg: '12 9' }, pont([6, 8], 'K', 'j'),
  uton([0, 0], [3.6, 4.8], { k: 'a' }), { t: 'tx', k: 'a', r: true, p: [1.8, 2.4], s: '6', szin: 'green', d: [24, 14], m: 40 }, { t: 'pont', k: 'a', r: true, p: [3.6, 4.8], szin: 'green', nev: 'A', d: 'b', dd: 32 },
  { t: 'pont', k: 'b', r: true, p: [8.4, 11.2], szin: 'red', nev: 'B', d: 'fj', dd: 32 }]);

const bh = (s) => `<span style="white-space:nowrap;margin-left:-400px">${s}</span>`;   // hosszú bal, illetve jobb oldal egy sorban
const jh = (s) => `<span style="white-space:nowrap;margin-right:-400px">${s}</span>`;

module.exports = {
  id: 'erettsegi_13_4_kor_egyenlete_feladatmegoldas',
  course: 'Érettségi · 13. Vektorok és koordinátageometria',
  lesson: 'A kör egyenlete – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. A kör egyenletét már ismered. Most négy igazi érettségi feladat jön, 16 pontért, és négy gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy kerek tó közepe a térképen a 6; 8 pontban van, a sugara 4 egység. Te az origóban állsz. Milyen messze van tőled a part legközelebbi pontja? És a legtávolabbi?',
      show: [{ t: 'emojik', e: ['🏞️', '🚶'], at: 0.1 }, { t: 'iras', text: 'tó: (6; 8), sugár: 4', at: 0.35 }, { t: 'jel', text: '?', at: 0.8 }] },
    { say: 'A válasz a videóban lesz. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz leolvasás és felírás az első részből, teljes négyzetté alakítás, metszéspontok, és egy feladat két megoldással.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Leolvasás, felírás', szo: 'leolvasás' }, { html: 'Teljes négyzet', szo: 'négyzetté' },
        { html: 'Metszéspontok', szo: 'metszéspontok' }, { html: 'Két megoldás', szo: 'két megoldással' }] } },
    { say: 'Papírt, ceruzát, vonalzót elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '📐'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 13. Vektorok és koordinátageometria · 13.4', title: 'A kör egyenlete – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Mit árul el az egyenlet?', steps: [
      KARTYA('Az első feladat 2023 októberéből, 2 pontért. Egy kör egyenlete: x mínusz 2 a négyzeten plusz y mínusz 4 a négyzeten egyenlő 25. Add meg a kör középpontját és sugarát!',
        1, 1, '2023. október · I. rész, 10. feladat', 2, `Egy kör egyenlete:   ${KE(2, 4, 25)}.\nAdja meg a kör középpontjának koordinátáit és a kör sugarát!`),
      { say: 'Az ötlet: melyik számnál lesz nulla a két zárójel? És minek a négyzete a 25?', show: sor('blue', '💡', 'mikor nulla a zárójel?   minek a négyzete a 25?') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: leolvasás', steps: [
      { say: 'Az x mínusz 2 a 2-nél nulla, az y mínusz 4 a 4-nél. A középpont a 2; 4 pont.',
        show: [GR('a', F1, 'koordináta-rendszer, benne lépésenként a kör', 540), cs('a', { mutat: ['k'] }), sor('blue', '1', `x = 2,   y = 4   ⟶   ${pt('K', 2, 4)}`)] },
      { say: 'A jobb oldalon a sugár négyzete áll: r négyzet egyenlő 25. Gyököt vonok, a sugár pozitív, tehát r egyenlő 5.',
        show: [cs('a', { mutat: ['r', 'kor'] }), lev(N('r'), '25', '√,  r &gt; 0'), lev('r', '5')] },
      { say: 'Ez a két válasz 1-1 pontot ér.', show: [valasz(`${pt('K', 2, 4)},   r = <b>5</b>`), pontok('középpont: 1 + sugár: 1')] },
      { say: 'A tipikus hibák: a mínusz 2; mínusz 4 középpont, és a 25 mint sugár. Mindkettő egy elveszett pont.', show: jegyzet(`Nem ${kk(-2, -4)}, és a sugár nem 25!`) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Középpont az x tengelyen', steps: [
      KARTYA('A második 2026 májusából, szintén 2 pontért. Írd fel annak a körnek az egyenletét, amelynek a középpontja a mínusz 3; 0 pont, a sugara pedig 4 egység!',
        2, 1, '2026. május · I. rész, 8. feladat', 2, 'Írja fel annak a körnek az egyenletét, melynek középpontja a (–3; 0) pont, sugara pedig 4 egység hosszú!'),
      { say: 'Itt minden adat megvan, csak be kell helyettesíteni. Figyelj a mínusz 3-ra!', show: sor('blue', '💡', `u = −3,   v = 0,   r = 4   ⟶   ${KE('u', 'v', N('r'))}`) },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: behelyettesítés', steps: [
      { say: 'x mínusz mínusz 3, az x plusz 3. Az y mínusz 0 pedig egyszerűen y.',
        show: [GR('b', F2, 'a K(−3; 0) pont', 560), cs('b', { mutat: ['kor'] }), sor('blue', '1', E(`x − (−3) = x + 3,   y − 0 = y`))] },
      { say: 'A sugár négyzete 16. Az egyenlet: x plusz 3 a négyzeten plusz y négyzet egyenlő 16.', show: [valasz(KE(-3, 0, 16)), pontok('bal oldal: 1 + jobb oldal: 1')] },
      { say: 'Ellenőrzés: a középpont fölött 4-gyel a mínusz 3; 4 pont van. Beírva 0 plusz 16, az 16. Rajta van.', show: ELL(`${kk(-3, 4)}:   0 + 16 = 16 ✓`) },
      { say: 'A tipikus hiba: x mínusz 3-at írnak, és a kör átugrik a tengely másik oldalára.', show: jegyzet(`${N('(x − 3)')} középpontja ${kk(3, 0)} lenne!`) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Kör adott ponton át', steps: [
      KARTYA('A harmadik 2021 októberéből, 4 pontért. Egy kör középpontja a K 3; 2 pont, a kör átmegy a P mínusz 1; 5 ponton. Add meg a kör sugarának hosszát, és írd fel a kör egyenletét!',
        3, 1, '2021. október · I. rész, 11. feladat', 4, 'Egy kör középpontja a K(3; 2) pont, a kör átmegy a P(–1; 5) ponton.\nAdja meg a kör sugarának hosszát, és írja fel a kör egyenletét!'),
      { say: 'A sugár a középpont és a P pont távolsága. Rajzold be a derékszögű háromszöget!', show: sor('blue', '💡', 'r = KP   ⟶   két pont távolsága') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: a sugár egy távolság', steps: [
      { say: 'A K-tól a P-ig vízszintesen mínusz 1 mínusz 3, vagyis mínusz 4, függőlegesen 5 mínusz 2, vagyis 3 a különbség.',
        show: [GR('c', F3, 'a K(3; 2) és a P(−1; 5) pont', 560), cs('c', { mutat: ['bf'] }), sor('blue', '1', `−1 − 3 = −4,   5 − 2 = 3`)] },
      { say: 'Pitagorasz-tétellel a sugár gyök alatt mínusz 4 a négyzeten plusz 3 a négyzeten. Ez gyök 25, vagyis 5.',
        show: [cs('c', { mutat: ['r'] }), lev('r', '√((−4)² + 3²)'), lev('r', '√25 = 5')] },
      { say: 'Az egyenlet: x mínusz 3 a négyzeten plusz y mínusz 2 a négyzeten egyenlő 25.', show: [cs('c', { mutat: ['kor'] }), valasz(`r = <b>5</b>,   ${KE(3, 2, 25)}`), pontok('sugár: 2 + egyenlet: 2')] },
      { say: 'A tipikus hiba, hogy a P koordinátái kerülnek az egyenletbe. Oda mindig a középpont való!', show: jegyzet('Az egyenletbe a <b>középpont</b> kerül, nem a P!') },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Kibontott egyenlet, és egy pont', steps: [
      KARTYA('A negyedik egy gyakorló feladat. Egy kör egyenlete: x négyzet plusz y négyzet plusz 4x mínusz 6y mínusz 3 egyenlő 0. a) Add meg a középpontját és a sugarát! b) Hol van a P 1; 5 pont: a körön, belül vagy kívül?',
        4, 2, GY, undefined, `Egy kör egyenlete:   ${E(`${N('x')} + ${N('y')} + 4x − 6y − 3 = 0`)}.\na)  Add meg a középpontját és a sugarát!\nb)  Számítással döntsd el, hogy a ${pt('P', 1, 5)} pont a körön, a körön belül vagy kívül van!`),
      { say: 'Az ötlet: teljes négyzetté alakítás. A 4 fele 2, a mínusz 6 fele mínusz 3.', show: sor('blue', '💡', `4x   ⟶   ${N('(x + 2)')},      −6y   ⟶   ${N('(y − 3)')}`) },
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: teljes négyzetek', steps: [
      { say: 'A mínusz 3-at átviszem a jobb oldalra, vagyis mindkét oldalhoz hozzáadok 3-at. Egymás mellé teszem az x-es és az y-os tagokat. Aztán jön a kiegészítés: a 4x-hez 4 kell, a mínusz 6y-hoz 9, és mindkettőt mindkét oldalhoz hozzáadom.',
        show: [GR('d', F4, 'koordináta-rendszer, benne lépésenként a kör és a P pont', 560), lev(bh(E(`${N('x')} + 4x + ${N('y')} − 6y`)), '3', '+ 4,  + 9')] },
      { say: 'A bal oldalon két teljes négyzet lett, a jobb oldalon 3 plusz 4 plusz 9, vagyis 16.',
        show: [lev(bh(KE(-2, 3)), '3 + 4 + 9'), lev(bh(KE(-2, 3)), '16')] },
      { say: 'A középpont mínusz 2; 3, a sugár gyök 16, vagyis 4.',
        show: [cs('d', { mutat: ['k', 'kor'] }), sor('purple', 'a', `${pt('K', -2, 3)},   r = 4`)] },
      { say: 'A P-t beírva: 1 plusz 2 a négyzeten 9, 5 mínusz 3 a négyzeten 4, összesen 13. Ez kisebb 16-nál, tehát a P belül van.',
        show: [cs('d', { mutat: ['p'] }), sor('green', 'b', `P:   ${N('3')} + ${N('2')} = 13 &lt; 16`)] },
      { say: 'A válasz tehát ez. Az ábrán a KP szakasz tényleg egy kicsit rövidebb a sugárnál: gyök 13, körülbelül 3,6.',
        show: [valasz(`${pt('K', -2, 3)}, r = <b>4</b>;   P <b>belül</b> van`), ELL('KP = √13 ≈ 3,6 &lt; 4 ✓')] },
      { say: 'A tipikus hiba: a 13-at a 4-gyel hasonlítják össze, nem a 16-tal. Négyzetet a négyzettel!', show: telj(jegyzet('A 13 a távolság <b>négyzete</b>: a 16-tal hasonlítsd, ne a 4-gyel!')) },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a kerek tó', steps: [
      { say: 'És itt a videó eleji kérdés! A tó közepe a 6; 8 pont, a sugara 4, te az origóban állsz. A tó közepe tőled gyök 36 plusz 64, vagyis 10 egységre van.',
        show: [GR('t', FF, 'a tó: K(6; 8) középpontú, 4 sugarú kör', 500), cs('t', { mutat: ['v'] }), sor('blue', '1', 'OK = √(6² + 8²) = 10')] },
      { say: 'A legközelebbi parti pont a közép felé vezető egyenesen van: 10 mínusz 4, az 6 egység.', show: [cs('t', { mutat: ['a'] }), sor('green', '2', 'legközelebb: 10 − 4 = 6')] },
      { say: 'A legtávolabbi ugyanezen az egyenesen, a túlparton: 10 plusz 4, az 14 egység.', show: [cs('t', { mutat: ['b'] }), sor('red', '3', 'legtávolabb: 10 + 4 = 14')] },
      { say: 'Tehát 6 és 14. Jegyezd meg: ha egy kör pontjai közül a legközelebbi kell, mindig a középponton átmenő egyenest nézd!',
        show: [valasz('<b>6</b> és <b>14</b> egység'), eredmeny('Mindig a középponton át!')] },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Átmérőből kör – és egy harmadik pont', steps: [
      KARTYA('Az ötödik gyakorló feladat. Egy kör átmérőjének végpontjai A mínusz 1; 4 és B 5; mínusz 2. a) Írd fel a kör egyenletét! b) Igazold, hogy a C 5; 4 pont rajta van a körön! c) Mekkora az ACB szög?',
        5, 2, GY, undefined, `Egy kör átmérőjének két végpontja ${pt('A', -1, 4)} és ${pt('B', 5, -2)}.\na)  Írd fel a kör egyenletét!\nb)  Igazold, hogy a ${pt('C', 5, 4)} pont rajta van a körön!\nc)  Mekkora az ACB szög? Számolni nem kell!`),
      { say: 'A középpont az átmérő felezőpontja. A c) részhez pedig jusson eszedbe Thalész!', show: sor('blue', '💡', 'középpont: felezőpont;   c) átmérő + pont a körön = ?') },
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: felezőpont és Thalész', steps: [
      { say: 'A felezőpont: mínusz 1 plusz 5 fele az 2, 4 mínusz 2 fele az 1.',
        show: [GR('e', F5, 'az AB átmérő', 580), cs('e', { mutat: ['k'] }), sor('blue', 'a', `K = (${tort('−1 + 5', 2)}; ${tort('4 + (−2)', 2)}) = ${kk(2, 1)}`)] },
      { say: 'A sugár négyzete a KA távolság négyzete: 9 plusz 9, az 18.', show: [cs('e', { mutat: ['kor'] }), sor('blue', 'a', `${N('r')} = ${N('3')} + ${N('3')} = 18\n${KE(2, 1, 18)}`)] },
      { say: 'A C pontot beírva: 5 mínusz 2 a négyzeten 9, 4 mínusz 1 a négyzeten 9, összesen 18. Rajta van.', show: [cs('e', { mutat: ['c'] }), sor('green', 'b', `C:   ${N('3')} + ${N('3')} = 18   ⟶   rajta van`)] },
      { say: 'Az AB átmérő, a C a körön van, ezért Thalész tétele miatt a szög 90 fok. Az ábrán is látszik: az AC vízszintes, a BC függőleges.',
        show: valasz(`${KE(2, 1, 18)}\nACB szög = <b>90°</b>`) },
      { say: 'A tipikus hiba: az AB hossza gyök 72, és ezt írják be sugárnak. Az az átmérő!', show: telj(jegyzet('AB = √72 az átmérő;   r = √72 : 2 = √18 ≈ 4,24')) },
    ] },
    // 13
    { kicker: '6. feladat', title: 'Hol metszi az y tengelyt?', steps: [
      KARTYA('A hatodik 2024 májusából, 8 pontért. Írd fel a 12; 7 középpontú, 15 egység sugarú kör egyenletét, és számítsd ki a kör és az y tengely metszéspontjainak koordinátáit!',
        6, 2, '2024. május · II. rész, 16. c)', 8, 'Írja fel a (12; 7) középpontú, 15 egység sugarú kör egyenletét, és számítsa ki a kör és az y tengely metszéspontjainak koordinátáit!'),
      { say: 'A kulcs: mi igaz az y tengely minden pontjára? Az első koordinátája nulla.', show: sor('blue', '💡', 'y tengely   ⟶   x = 0') },
      { say: 'Ennek a feladatnak a b) részét, a lineáris függvényt, a 8.2-es feladatvideóban már megoldottuk.', show: sor('indigo', '↺', 'A b) rész (egyenes két ponton át): a 8.2-es feladatvideóban') },
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: behelyettesítés x = 0-val', steps: [
      { say: 'Az egyenlet: x mínusz 12 a négyzeten plusz y mínusz 7 a négyzeten egyenlő 225.',
        show: [GR('f', F6, 'a K(12; 7) pont', 560), cs('f', { mutat: ['kor'] }), sor('blue', '•', KE(12, 7, 225))] },
      { say: 'Az y tengelyen x egyenlő 0. A 0 mínusz 12 négyzete 144, így 144 plusz y mínusz 7 a négyzeten egyenlő 225. Ne bontsd ki, így gyorsabb! Kivonok 144-et: y mínusz 7 a négyzeten egyenlő 81.',
        show: [lev(E(`144 + ${N('(y − 7)')}`), '225', '− 144'), lev(N('(y − 7)'), '81', '√,  2 eset')] },
      { say: 'Gyökvonásnál két eset van. Az első: y mínusz 7 egyenlő 9. Hozzáadok 7-et: y egyenlő 16.',
        show: [lev('y − 7', '9', '+ 7', { uj: true, tone: 'purple' }), lev('y', '16', null, { tone: 'purple' })] },
      { say: 'A második: y mínusz 7 egyenlő mínusz 9, vagyis y egyenlő mínusz 2.',
        show: [lev('y − 7', '−9', '+ 7', { uj: true, tone: 'green' }), lev('y', '−2', null, { tone: 'green' })] },
      { say: 'A két metszéspont 0; 16 és 0; mínusz 2.',
        show: [cs('f', { mutat: ['m'] }), valasz(`${kk(0, 16)}   és   ${kk(0, -2)}`)] },
      { say: 'Ellenőrzés: mindkét pont a középponttól vízszintesen 12-re, függőlegesen 9-re van, és 12 négyzet plusz 9 négyzet pont 225.', show: [cs('f', { mutat: ['s'] }), ELL('12² + 9² = 144 + 81 = 225 ✓')] },
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: pontozás', steps: [
      { say: 'A pontozás: a kör egyenlete 2, az x egyenlő 0 gondolat 1, a behelyettesített egyenlet 1, a rendezés 1, a két gyök 2, és a két pont megadása 1 pont.',
        show: pontok('egyenlet: 2 + x = 0: 1 + behelyettesítés: 1 + rendezés: 1 + két gyök: 2 + a pontok: 1') },
      { say: 'Ha inkább kibontod: 144 plusz y négyzet mínusz 14y plusz 49 egyenlő 225. Összevonok, és kivonok 225-öt: y négyzet mínusz 14y mínusz 32 egyenlő 0.',
        show: [lev(E(`144 + ${N('y')} − 14y + 49`), '225', '− 225'), lev(E(`${N('y')} − 14y − 32`), '0', 'megoldóképlet')] },
      { say: 'A megoldóképlet ugyanazt adja: 14 plusz-mínusz 18 per 2. Az egyik gyök 16, a másik mínusz 2.',
        show: [lev('y<sub>1,2</sub>', `${tort('14 ± √(196 + 128)', 2)} = ${tort('14 ± 18', 2)}`), lev('y<sub>1</sub>', '16', null, { uj: true, tone: 'purple' }), lev('y<sub>2</sub>', '−2', null, { tone: 'purple' })] },
      { say: 'Vigyázz az utolsó pontra! A feladat a metszéspontok koordinátáit kéri. Ha megállsz az y egyenlő 16-nál és mínusz 2-nél, elúszik 1 pont.',
        show: jegyzet(`Pontot kérnek: ${kk(0, 16)} és ${kk(0, -2)}, nem csak y = 16 és y = −2!`) },
      { say: 'Ugyanilyen jól jön a kör egyenlete a háromszög köré írt körénél. Két ilyen hivatalos feladat a 11.4-es feladatvideóban van.',
        show: sor('indigo', '↺', 'Köré írt kör: 2021. május 18. d) és 2026. október 16. c) – a 11.4-es feladatvideóban') },
    ] },
    // 16
    { kicker: '7. feladat', title: 'Kör, egyenes és háromszög', steps: [
      KARTYA('A hetedik gyakorló feladat, egy teljes második részes kérdéssor. Egy kör középpontja K 2; mínusz 1, és átmegy a P 5; 3 ponton. Az e egyenes egyenlete x plusz y egyenlő 6. a) Írd fel a kör egyenletét! b) Számítsd ki a kör és az e egyenes A és B metszéspontját! c) Mekkora a KAB háromszög területe?',
        7, 3, GY, undefined, `Egy kör középpontja ${pt('K', 2, -1)}, és átmegy a ${pt('P', 5, 3)} ponton. Az e egyenes egyenlete ${E('x + y = 6')}.\na)  Írd fel a kör egyenletét!\nb)  Számítsd ki a kör és az e egyenes A és B metszéspontját!\nc)  Mekkora a KAB háromszög területe?`),
      { say: 'A b) részhez fejezd ki az y-t: y egyenlő 6 mínusz x, és írd be a kör egyenletébe!', show: sor('blue', '💡', `b)   ${E('y = 6 − x')}   a kör egyenletébe`) },
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: a) és b) rész', steps: [
      { say: 'A sugár négyzete 3 négyzet plusz 4 négyzet, 25. A kör: x mínusz 2 a négyzeten plusz y plusz 1 a négyzeten egyenlő 25.',
        show: [GR('g', F7, 'a K(2; −1) és a P(5; 3) pont', 520), cs('g', { mutat: ['kor'] }), sor('blue', 'a', KE(2, -1, 25))] },
      { say: 'Az e egyenesből kivonok x-et: y egyenlő 6 mínusz x. Ezt írom a körbe az y helyére. Az y plusz 1-ből 7 mínusz x lesz.',
        show: [cs('g', { mutat: ['e'] }), lev(E(`${N('(x − 2)')} + ${N('(7 − x)')}`), '25', 'zárójelbontás')] },
      { say: 'Felbontom a két zárójelet, és összevonok: 2x négyzet mínusz 18x plusz 53 egyenlő 25. Kivonok 25-öt, és osztok 2-vel: x négyzet mínusz 9x plusz 14 egyenlő 0.',
        show: [lev(E(`2${N('x')} − 18x + 53`), '25', '− 25'), lev(E(`2${N('x')} − 18x + 28`), '0', ': 2'), lev(E(`${N('x')} − 9x + 14`), '0', 'megoldóképlet')] },
      { say: 'A gyökjel alatt 81 mínusz 56, vagyis 25 áll. Az egyik gyök 14 fele, az 7, a másik 4 fele, az 2.',
        show: [lev('x<sub>1,2</sub>', jh(`${tort('9 ± √(81 − 56)', 2)} = ${tort('9 ± 5', 2)}`)), lev('x<sub>1</sub>', '7', null, { uj: true, tone: 'purple' }), lev('x<sub>2</sub>', '2', null, { tone: 'purple' })] },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: a pontok és a terület', steps: [
      { say: 'Az y-t az egyenesből számolom: 6 mínusz 2 az 4, 6 mínusz 7 az mínusz 1. A két metszéspont A 2; 4 és B 7; mínusz 1.',
        show: [GR('g', F7, 'a K(2; −1) és a P(5; 3) pont', 520), cs('g', { mutat: ['kor', 'e'] }), lev('y', '6 − 2 = 4', 'x = 2'), lev('y', '6 − 7 = −1', 'x = 7'), cs('g', { mutat: ['m'] }), sor('purple', 'b', `${pt('A', 2, 4)},   ${pt('B', 7, -1)}`)] },
      { say: 'A KA függőleges, a KB vízszintes, mindkettő 5. Derékszögű a háromszög! A területe 5-ször 5 per 2, vagyis 12,5.',
        show: [cs('g', { mutat: ['h'] }), sor('green', 'c', `KA ⊥ KB, mindkettő 5:   T = ${tort('5 · 5', 2)}`)] },
      { say: 'Tehát a terület 12,5 területegység. Ellenőrzés: a B a körön: 25 plusz 0 az 25, és az egyenesen: 7 mínusz 1 az 6.',
        show: [valasz(`${pt('A', 2, 4)},   ${pt('B', 7, -1)},   T = <b>12,5</b>`), telj(ELL('B:   (7 − 2)² + (−1 + 1)² = 25 ✓      7 + (−1) = 6 ✓'))] },
    ] },
    // 19
    { kicker: '8. feladat', title: 'Hol lehet a középpont?', steps: [
      KARTYA('A nyolcadik gyakorló feladat. Egy 5 egység sugarú kör középpontja az x tengelyen van, és a kör átmegy a P 1; 4 ponton. Írd fel a kör egyenletét! Vigyázz, gondold végig, hány ilyen kör van!',
        8, 3, GY, undefined, `Egy 5 egység sugarú kör középpontja az x tengelyen van, és a kör átmegy a ${pt('P', 1, 4)} ponton.\nÍrd fel az összes ilyen kör egyenletét!`),
      { say: 'A középpont második koordinátája nulla, az elsőt nem tudjuk. Legyen u, és írd fel az egyenletet!', show: sor('blue', '💡', `${pt('K', 'u', 0)}   ⟶   ${E(`${N('(x − u)')} + ${N('y')} = 25`)}`) },
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: két kör is jó', steps: [
      { say: 'A P rajta van a körön, tehát beírhatod: 1 mínusz u a négyzeten plusz 4 a négyzeten, az 16, egyenlő 25. Kivonok 16-ot: 1 mínusz u a négyzeten egyenlő 9.',
        show: [GR('h', F8, 'a P(1; 4) pont', 640), lev(E(`${N('(1 − u)')} + 16`), '25', '− 16'), lev(N('(1 − u)'), '9', '√,  2 eset')] },
      { say: 'Az egyik eset: 1 mínusz u egyenlő 3. Kivonok 1-et: mínusz u egyenlő 2, tehát u egyenlő mínusz 2.',
        show: [lev('1 − u', '3', '− 1', { uj: true, tone: 'purple' }), lev('−u', '2', '· (−1)', { tone: 'purple' }), lev('u', '−2', null, { tone: 'purple' })] },
      { say: 'A másik eset: 1 mínusz u egyenlő mínusz 3. Ebből mínusz u egyenlő mínusz 4, vagyis u egyenlő 4. Két középpont van, tehát két kör.',
        show: [lev('1 − u', '−3', '− 1', { uj: true, tone: 'green' }), lev('−u', '−4', '· (−1)', { tone: 'green' }), lev('u', '4', null, { tone: 'green' }), cs('h', { mutat: ['a', 'b'] }), telj(sor('purple', '•', `${pt('K', 4, 0)}   vagy   ${pt('L', -2, 0)}`))] },
      { say: 'Az egyik kör: x mínusz 4 a négyzeten plusz y négyzet egyenlő 25. A másik: x plusz 2 a négyzeten plusz y négyzet egyenlő 25.',
        show: telj(valasz(`${KE(4, 0, 25)}      vagy      ${KE(-2, 0, 25)}`)) },
      { say: 'Az ábrán is látszik: a P-től 5 egységre az x tengely két pontja van. A tipikus hiba, hogy csak az egyiket írják le.', show: telj(jegyzet('Négyzetgyökvonásnál mindig ±: itt mindkettő igazi megoldás!')) },
    ] },
    // 21
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál! Nézzük, mi volt a kulcs: a két adat, a középpont és a sugár négyzete.', show: sor('blue', '1', `középpont és ${N('r')}   ⟶   ${KE('u', 'v', N('r'))}`) },
      { say: 'Metszéspontnál behelyettesítesz, és a gyökvonásnál mindkét előjelet leírod. A végén pontot adsz meg, két koordinátával.', show: sor('green', '2', 'behelyettesítés   ⟶   ± gyök   ⟶   pontok két koordinátával') },
      { say: 'Jöjjön a házi kihívás! Egy kör egyenlete: x négyzet plusz y négyzet mínusz 10x plusz 2y plusz 1 egyenlő 0. Hol metszi a tengelyeket? Mit veszel észre az y tengelynél?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Egy kör egyenlete:   ${E(`${N('x')} + ${N('y')} − 10x + 2y + 1 = 0`)}.\nHol metszi a kör a két tengelyt? Mit veszel észre az y tengelynél?` } },
      { say: 'Tipp: először alakítsd teljes négyzetekké, és készíts vázlatot!', show: jegyzet('Tipp: a középpont milyen messze van az y tengelytől?') },
      { say: 'Ha emelt szintre készülsz, az érintők és a két kör a következő videóban várnak. Szia!', show: eredmeny('16 pont a zsebedben! 🎉') },
    ] },
  ],
};
