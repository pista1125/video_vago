// Érettségi · 11. Síkgeometria · 11.7 Síkidomok kerülete és területe · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/11-sikgeometria/07-kerulet-terulet (theory.tsx, examples.tsx); weboldal-kulcs: e-kerulet-terulet.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Visszautalás: Pitagorasz-tétel – 11.2; a négyszögek tulajdonságai – 11.3; körív, körcikk, körgyűrű – 11.4; a szinuszos területképlet – 12.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17. Ábrák: ../abrak117.js (gr) és ../../04_kor/abrak114.js (rajz).
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET } = require('../../../../engine/elemek');
const T = require('../abrak117');
const { gr, telj, N, CM2, M2, ELL, ivp, keret } = T;

const O = [0, 0], S3 = Math.sqrt(3);

// ---- 3. dia: telek 240 × 125 m ----
const TK = [[0, 0], [240, 0], [240, 125], [0, 125]];
const TELEK = gr('t', { bb: [-20, 290, -32, 150] }, [
  { t: 'sokszog', p: TK, fill: '#ffffff', op: 1, szin: 'szurke' },
  { k: 'ter', r: true, t: 'sokszog', p: TK, fill: 'zold', op: 0.7, szin: 'green' },
  { k: 'ter', r: true, t: 'tx', p: [120, 62], s: 'terület', szin: 'green' },
  keret(TK, { k: 'ker', r: true, szin: 'red', w: 10 }), { k: 'ker', r: true, t: 'tx', p: [120, 125], s: 'kerület', d: [0, -30], szin: 'red' },
  { t: 'tx', p: [120, 0], s: '240 m', d: [0, 32] }, { t: 'tx', p: [240, 62], s: '125 m', d: [52, 0] },
], 'téglalap alakú telek, a határvonala a kerület, a belseje a terület', 600);

// ---- 4. dia: paralelogramma (a = 12, b = 8, m = 6) ----
const PE = Math.sqrt(28), PB = { bb: [-1.6, 19.2, -1.9, 7.6], P: { A: [0, 0], B: [12, 0], C: [12 + PE, 6], D: [PE, 6], E: [PE, 0] } };
const PARA = gr('p', PB, [
  { t: 'sokszog', p: ['E', 'B', 'C', 'D'], fill: 'kek', op: 0.6 },
  { k: 'har', t: 'sokszog', p: ['A', 'E', 'D'], fill: 'sarga', op: 0.85, szin: 'amber' },
  { k: 'b', t: 'tx', p: [PE / 2, 3], s: 'b = 8', d: [-46, -12] },
  { t: 'tx', p: [7, 0], s: 'a = 12', d: [0, 32] },
  { k: 'm', r: true, t: 'szak', a: 'D', b: 'E', szin: 'red', szagg: true }, { k: 'm', r: true, t: 'derek', c: 'E', a: 'D', b: 'B' },
  { k: 'm', r: true, t: 'tx', p: [PE, 3], s: 'm = 6', d: [56, 0], szin: 'red' },
], 'paralelogramma, a levágott háromszöget áttoljuk a másik oldalra: téglalap lesz', 600);

// ---- 5. dia: háromszög (15, 20, 25) ----
const HA = [0, 0], HB = [25, 0], HC = [9, 12], HD = [34, 12];
const HARI = gr('h', { bb: [-1.5, 36, -3, 14.6], P: { A: HA, B: HB, C: HC, F: [9, 0] } }, [
  { k: 'mas', r: true, t: 'sokszog', p: [HB, HD, HC], fill: 'sarga', op: 0.5, szin: 'amber' },
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.6 }, { k: 'd', r: true, t: 'derek', c: 'C', a: 'A', b: 'B', szin: 'purple' },
  { k: 'd', r: true, t: 'tx', p: [4.5, 6], s: '15', d: [-22, -16], szin: 'purple' }, { k: 'd', r: true, t: 'tx', p: [17, 6], s: '20', d: [-26, 16], szin: 'purple' },
  { k: 'a', r: true, t: 'tx', p: [12.5, 0], s: 'a', d: [0, 30] }, { k: 'c', r: true, t: 'tx', p: [12.5, 0], s: '25', d: [0, 30], szin: 'purple' },
  { k: 'm', r: true, t: 'szak', a: 'C', b: 'F', szin: 'red', szagg: true }, { k: 'm', r: true, t: 'derek', c: 'F', a: 'C', b: 'B' }, { k: 'm', r: true, t: 'tx', p: [9, 3.6], s: 'm', d: [-24, 0], szin: 'red' },
], 'háromszög és elforgatott másolata együtt egy paralelogramma', 620);

// ---- 6. dia: derékszögű trapéz (16, 10, 8) ----
const TB = [16, 0], TC = [10, 8];
const TRAP = gr('r', { bb: [-3.4, 28, -2.2, 10] }, [
  { k: 'mas', r: true, t: 'sokszog', p: [TB, [26, 0], [26, 8], TC], fill: 'sarga', op: 0.5, szin: 'amber' },
  { k: 'mas', r: true, t: 'tx', p: [21, 0], s: 'c = 10', d: [0, 30], szin: 'amber' }, { k: 'mas', r: true, t: 'tx', p: [18, 8], s: 'a = 16', d: [0, -28], szin: 'amber' },
  { t: 'sokszog', p: [O, TB, TC, [0, 8]], fill: 'kek', op: 0.6 }, { t: 'derek', c: O, a: TB, b: [0, 8] }, { t: 'derek', c: [0, 8], a: O, b: TC },
  { t: 'tx', p: [8, 0], s: 'a = 16', d: [0, 30] }, { t: 'tx', p: [5, 8], s: 'c = 10', d: [0, -28] }, { t: 'tx', p: [0, 4], s: 'm = 8', d: [-46, 0], szin: 'red', m: 34 },
  { k: 'sz', r: true, t: 'szak', a: TC, b: [10, 0], szagg: true, szin: 'purple' }, { k: 'sz', r: true, t: 'derek', c: [10, 0], a: TC, b: TB },
  { k: 'sz', r: true, t: 'tx', p: [13, 0], s: '6', d: [0, -20], szin: 'purple' }, { k: 'sz', r: true, t: 'tx', p: [13, 4], s: 'b = ?', d: [48, -14], szin: 'purple' },
], 'derékszögű trapéz és elforgatott másolata együtt egy 26-szor 8-as téglalap', 640);

// ---- 7. dia: deltoid (e = 14, f = 10) ----
const DP = { A: [0, 0], C: [14, 0], B: [4, -5], D: [4, 5], M: [4, 0] };
const DELT = gr('d', { bb: [-1.7, 15.7, -6.6, 6.6], P: DP }, [
  keret([[0, -5], [14, -5], [14, 5], [0, 5]], { k: 'tegla', r: true, szagg: true, szin: 'amber' }),
  { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'kek', op: 0.6 }, { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'C', nev: 'C', d: 'j' }, { t: 'pont', p: 'B', nev: 'B', d: 'l' }, { t: 'pont', p: 'D', nev: 'D', d: 'f' },
  { k: 'atl', r: true, t: 'szak', a: 'A', b: 'C', szin: 'red' }, { k: 'atl', r: true, t: 'szak', a: 'B', b: 'D', szin: 'purple' }, { k: 'atl', r: true, t: 'derek', c: 'M', a: 'C', b: 'D' },
  { k: 'atl', r: true, t: 'tx', p: [9, 0], s: 'e = 14', d: [0, 26], szin: 'red' }, { k: 'atl', r: true, t: 'tx', p: [4, 2.9], s: 'f = 10', d: [58, 0], szin: 'purple' },
], 'deltoid a két merőleges átlóval és a köré rajzolt téglalappal', 560);

// ---- 9. dia: szabályos háromszög és hatszög (a = 6) ----
const HX = [16, 3 * S3], HEX = T.szabalyos(6, 6, 0, HX);
const HATSZ = gr('s', { bb: [-1.6, 23.2, -1.8, 11.8], P: { F: [3, 0], C: [3, 3 * S3] } }, [
  { t: 'sokszog', p: [O, [6, 0], 'C'], fill: 'sarga', op: 0.7, szin: 'amber' }, { t: 'tx', p: [3, 0], s: '6', d: [0, 28] },
  { k: 'm', r: true, t: 'szak', a: 'C', b: 'F', szin: 'red', szagg: true }, { k: 'm', r: true, t: 'derek', c: 'F', a: 'C', b: [6, 0], m: 20 }, { k: 'm', r: true, t: 'tx', p: [3, 1.8], s: 'm', d: [-20, 0], szin: 'red', m: 32 },
  { k: 'm', r: true, t: 'tx', p: [4.5, 0], s: '3', d: [6, -16], szin: 'purple', m: 28 },
  { k: 'hat', r: true, t: 'sokszog', p: HEX, fill: 'sarga', op: 0.45, szin: 'purple', w: 6 },
  ...[0, 1, 2].map((i) => ({ k: 'hatok', r: true, t: 'szak', a: HEX[i], b: HEX[i + 3], szin: 'amber', szagg: true })), { k: 'hat', r: true, t: 'tx', p: [16, 0], s: '6', d: [0, 28] },
], 'szabályos háromszög a magasságával, mellette hat ilyen háromszögből álló szabályos hatszög', 640);

// ---- 10. dia: szabályos nyolcszög (a = 10) ----
const R8 = 5 / Math.sin(22.5 * T.RAD), RO8 = 5 / Math.tan(22.5 * T.RAD), OC = T.szabalyos(8, R8, 247.5);
const NYOLC = gr('n', { bb: [-15, 15, -15.4, 13.6] }, [
  { t: 'sokszog', p: OC, fill: 'kek', op: 0.4, w: 6 },
  { k: 'kuldo', r: true, t: 'sokszog', p: [O, OC[0], OC[1]], fill: 'sarga', op: 0.9, szin: 'amber' },
  ...[0, 1, 2, 3].map((i) => ({ k: 'resz', r: true, t: 'szak', a: OC[i], b: OC[i + 4], szagg: true, w: 3 })),
  { k: 'kuldo', r: true, t: 'szak', a: O, b: [0, -RO8], szin: 'red' }, { k: 'kuldo', r: true, t: 'derek', c: [0, -RO8], a: O, b: OC[1] }, { k: 'kuldo', r: true, t: 'tx', p: [0, -7.6], s: 'ϱ', d: [18, 0], szin: 'red' },
  { t: 'tx', p: [0, -RO8], s: 'a = 10', d: [0, 32] },
], 'szabályos nyolcszög nyolc egybevágó háromszögre bontva', 520);

// ---- 11. dia: a fejtörő (tó és sétaút) ----
const TO = gr('f', { bb: [-5.4, 5.4, -5.2, 5.2] }, [
  { t: 'kor', c: O, r: 3.2, szin: 'blue', fill: 'kek', w: 7 }, { t: 'tx', p: [0, -1.5], s: 'tó', szin: 'blue' },
  { k: 'r', r: true, t: 'szak', a: O, b: T.polar(O, 3.2, 35), szin: 'ink' }, { k: 'r', r: true, t: 'tx', p: T.polar(O, 1.6, 35), s: 'r', d: [-14, -22] },
  { k: 'ut', r: true, t: 'kor', c: O, r: 4.4, szin: 'red', szagg: true, w: 7 }, { k: 'ut', r: true, t: 'szak', a: T.polar(O, 3.2, 35), b: T.polar(O, 4.4, 35), szin: 'red', w: 7 },
  { k: 'ut', r: true, t: 'tx', p: T.polar(O, 4.4, 35), s: '1 m', d: [38, -12], szin: 'red' }, { t: 'pont', p: O },
], 'kör alakú tó, körülötte 1 méterrel kijjebb a sétaút', 500);

// ---- 12. dia: körcikk, körszelet (r = 10, 60°) ----
const Q1 = T.polar(O, 10, 60), Q2 = T.polar(O, 10, 120);
const SZEL = gr('k', { bb: [-7.4, 7.4, -1.8, 12] }, [
  { t: 'cikk', c: O, r: 10, t1: 60, t2: 120, fill: 'sarga', op: 0.35 }, { t: 'szog', c: O, a: Q1, b: Q2, r: 60, nev: '60°', szin: 'purple' },
  { k: 'har', r: true, t: 'sokszog', p: [O, Q1, Q2], fill: 'kek', op: 0.6 }, { k: 'har', r: true, t: 'tx', p: [0, Q1[1]], s: '10', d: [0, 30], szin: 'blue' },
  { k: 'szel', r: true, t: 'szelet', c: O, r: 10, t1: 60, t2: 120, fill: 'piros', szin: 'red' },
  { t: 'tx', p: T.polar(O, 5, 60), s: 'r = 10', d: [62, 6] }, { t: 'pont', p: O, nev: 'O', d: 'l' },
], '60 fokos körcikk, benne szabályos háromszög és a körszelet', 480);

// ---- 13. dia: téglalap + félkör ----
const FK = ivp([10, 3], 3, -90, 90);
const FELKOR = gr('o', { bb: [-2, 15, -2, 8] }, [
  { t: 'sokszog', p: [O, [10, 0], [10, 6], [0, 6]], fill: 'kek', op: 0.6 }, { k: 'fk', r: true, t: 'sokszog', p: FK, fill: 'sarga', op: 0.85, szin: 'amber' },
  { t: 'tx', p: [5, 0], s: '10', d: [0, 32] }, { t: 'tx', p: [0, 3], s: '6', d: [-28, 0] }, { k: 'fk', r: true, t: 'tx', p: [11.4, 3], s: 'r = 3', szin: 'amber', m: 32 },
  { k: 'ker', r: true, t: 'szak', a: [10, 0], b: O, szin: 'red', w: 10 }, { k: 'ker', r: true, t: 'szak', a: O, b: [0, 6], szin: 'red', w: 10 }, { k: 'ker', r: true, t: 'szak', a: [0, 6], b: [10, 6], szin: 'red', w: 10 },
  { k: 'ker', r: true, t: 'iv', c: [10, 3], r: 3, t1: -90, t2: 90, szin: 'red', w: 10 },
], '10-szer 6-os téglalap, a jobb oldalához félkör csatlakozik', 620);

// ---- 14. dia: négyzet, négy negyedkör ----
const NG = [O, [12, 0], [12, 12], [0, 12]], CSILLAG = [...ivp(O, 6, 0, 90), ...ivp([0, 12], 6, -90, 0), ...ivp([12, 12], 6, 180, 270), ...ivp([12, 0], 6, 90, 180)];
const KIVAG = gr('v', { bb: [-1.6, 13.6, -2.2, 13.4] }, [
  { t: 'sokszog', p: NG, fill: 'kek', op: 0.6 }, { t: 'tx', p: [6, 0], s: '12', d: [0, 34] },
  ...[[0, 0, 90], [1, 90, 180], [2, 180, 270], [3, 270, 360]].map(([i, a, b]) => ({ k: 'ki', r: true, t: 'cikk', c: NG[i], r: 6, t1: a, t2: b, fill: '#ffffff', op: 0.95, szin: 'szurke' })),
  { k: 'ki', r: true, t: 'tx', p: [3, 0], s: 'r = 6', d: [6, -24], m: 32 },
  { k: 'mar', r: true, t: 'sokszog', p: CSILLAG, fill: 'sarga', op: 0.95, szin: 'amber' },
  ...[[0, 0, 90], [1, 90, 180], [2, 180, 270], [3, 270, 360]].map(([i, a, b]) => ({ k: 'ker', r: true, t: 'iv', c: NG[i], r: 6, t1: a, t2: b, szin: 'red', w: 9 })),
], '12-es négyzet, a négy sarkából 6 sugarú negyedköröket vágunk ki', 480);

// ---- 16. dia: a levél (a = 10) ----
const LEV = [...ivp(O, 10, 0, 90), ...ivp([10, 10], 10, 180, 270)];
const LEVEL = gr('l', { bb: [-1.4, 11.4, -1.9, 11.2] }, [
  { t: 'sokszog', p: [O, [10, 0], [10, 10], [0, 10]], fill: 'kek', op: 0.3 }, { t: 'tx', p: [5, 0], s: '10', d: [0, 32] },
  { t: 'sokszog', p: LEV, fill: 'zold', op: 0.95, szin: 'green', w: 6 },
  { t: 'iv', c: O, r: 10, t1: 0, t2: 90, szin: 'green', w: 6 }, { t: 'iv', c: [10, 10], r: 10, t1: 180, t2: 270, szin: 'green', w: 6 },
], 'négyzet, két szemközti csúcsa körül rajzolt negyedkörök közös része egy levél', 420);

module.exports = {
  id: 'erettsegi_11_7_kerulet_terulet',
  course: 'Érettségi · 11. Síkgeometria',
  lesson: 'Síkidomok kerülete és területe',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a síkidomok kerületét és területét vesszük végig, a háromszögtől a körig.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy kerek tó körül sétálsz, de végig 1 méterrel kijjebb a partnál. Mennyivel hosszabb az utad? És ha az Egyenlítő körül feszítünk ki egy kötelet, 1 méterrel a föld felett? Az mennyivel hosszabb az Egyenlítőnél?',
      show: [{ t: 'emoji', e: '🌍', at: 0.1 }, { t: 'iras', text: '+1 m kijjebb: mennyivel hosszabb?', at: 0.4 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Tippelj, mielőtt számolnál! A választ a videó második felében megkapod.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: a háromszög és a négyszögek területe, a szabályos sokszögek, a kör és részei, végül az összetett síkidomok.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Háromszög, négyszögek', szo: 'háromszög' }, { html: 'Szabályos sokszögek', szo: 'szabályos' },
        { html: 'A kör és részei', szo: 'kör' }, { html: 'Összetett síkidomok', szo: 'összetett' }] } },
    { say: 'Füzetet, ceruzát, számológépet elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 11. Síkgeometria · 11.7', title: 'Síkidomok kerülete és területe', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Ez a síkgeometria egyik legfontosabb témája. Az elmúlt hét év tizenhárom középszintű feladatsorából nyolcban, az emelt szintűekből tízben szerepelt.',
        show: kiemelt('blue', 'Kerület és terület a feladatsorokban', 'középszinten 13-ból 8, emelt szinten 13-ból 10 alkalommal (2020–2026)') },
      { say: 'A leggyakoribb a hosszabb feladat egyik része: egy burkolókő, egy lépcsőkorlát, egy téglalapba írt rombusz területe.',
        show: sor('green', '1', 'síkidom területe egy hosszabb feladatban: burkolókő, lépcsőkorlát, rombusz') },
      { say: 'A második: a területet egy másik kérdéshez kell használnod. Hány százalék a hulladék? Kisebb-e 1 négyzetméternél?',
        show: sor('purple', '2', 'a terület csak egy lépés: százalék, költség, mértékegység-váltás') },
      { say: 'A harmadik: összetett síkidom, amit neked kell részekre bontani. A képletek benne vannak a függvénytáblázatban, a felbontást viszont neked kell meglátnod.',
        show: sor('amber', '3', 'összetett síkidom: a képlet a táblázatban van, a <b>felbontás</b> a te dolgod') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Kerület, terület, mértékegységek', steps: [
      { say: 'Egy téglalap alakú telek 240 méter hosszú és 125 méter széles. A kerület a határvonal hossza: ennyi kerítés kell.',
        show: [TELEK, cs('t', { mutat: ['ker'] }), sor('red', 'K', 'K = 2 · (240 + 125) = <b>730 m</b>   (hossz: m, cm)')] },
      { say: 'A terület a belső rész nagysága: ennyi füvet kell vetni. 240-szer 125, az 30 ezer négyzetméter.',
        show: [cs('t', { mutat: ['ter'] }), sor('green', 'T', `T = 240 · 125 = <b>30 000 ${M2}</b>   (${M2}, ${CM2})`)] },
      { say: 'A telkeket gyakran hektárban mérik. 1 hektár egy 100-szor 100 méteres négyzet, tehát 10 ezer négyzetméter. A mi telkünk 3 hektár.',
        show: sor('blue', '!', `1 ha = 100 m · 100 m = 10 000 ${M2}   ⟶   T = <b>3 ha</b>`) },
      { say: 'A területnél a váltószám is négyzetre emelődik. 1 méter 100 centi, de 1 négyzetméter 100-szor 100, vagyis 10 ezer négyzetcenti!',
        show: eredmeny(`1 ${M2} = 100 dm<sup>2</sup> = 10 000 ${CM2}`) },
      { say: 'A legbiztosabb, ha már az elején minden hosszt ugyanarra az egységre váltasz.', show: jegyzet('Előbb a <b>hosszakat</b> váltsd át, utána számolj területet!') },
    ] },
    // 4
    { kicker: 'Átdarabolás', title: 'A paralelogramma területe', steps: [
      { say: 'Ennek a paralelogrammának az oldalai 12 és 8 centisek, a 12 centis oldalhoz tartozó magassága 6 centi. Húzd be a magasságot!',
        show: [PARA, cs('p', { mutat: ['m'] }), sor('blue', '1', 'a = 12 cm,   b = 8 cm,   m<sub>a</sub> = 6 cm')] },
      { say: 'Vágd le a sárga háromszöget, és told át a másik oldalra! Téglalap lett belőle, 12-szer 6-os. A területe nem változott.',
        show: [cs('p', { rejt: ['b'], mozgat: { har: [12 * T.lep(PB, 600), 0] } }), sor('amber', '2', 'átdarabolva: 12 × 6-os téglalap')] },
      { say: 'Ezért a paralelogramma területe oldal szorozva a hozzá tartozó magassággal: 72 négyzetcenti.',
        show: eredmeny(`T = a · m<sub>a</sub> = 12 · 6 = 72 ${CM2}`) },
      { say: 'Ugyanez a terület a másik oldallal is felírható: 8-szor m b, az is 72. Tehát a másik magasság 9 centi.',
        show: sor('green', '3', `b · m<sub>b</sub> = 72   ⟶   m<sub>b</sub> = ${tort(72, 8)} = <b>9 cm</b>`) },
      { say: 'A leggyakoribb hiba: 12-szer 8, vagyis a két oldal szorzata. Az csak téglalapnál igaz! A kerület viszont tényleg az oldalakból jön: 40 centi.',
        show: jegyzet('T ≠ a · b   (az csak téglalapnál igaz)!<br>K = 2 · (12 + 8) = 40 cm') },
    ] },
    // 5
    { kicker: 'Háromszög', title: 'A háromszög területe', steps: [
      { say: 'Vegyél két egyforma háromszöget! Az egyiket fordítsd el fél fordulattal, és illeszd a másikhoz: paralelogrammát kapsz. Tehát a háromszög területe a paralelogramma fele.',
        show: [HARI, cs('h', { mutat: ['a', 'm', 'mas'] }), eredmeny(`T = ${tort('a · m<sub>a</sub>', 2)}`)] },
      { say: 'Derékszögű háromszögnél az egyik befogó az alap, a másik a magasság. Ha a befogók 15 és 20 centisek, a terület 150 négyzetcenti.',
        show: [cs('h', { rejt: ['mas', 'a', 'm'], mutat: ['d'] }), sor('purple', '1', `befogók: 15, 20   ⟶   T = ${tort('15 · 20', 2)} = <b>150 ${CM2}</b>`)] },
      { say: 'És mekkora az átfogóhoz tartozó magasság? Az átfogó Pitagorasz-tétellel 25. Írd fel a területet kétféleképpen! 25-ször m per 2 is 150, tehát m egyenlő 12 centi.',
        show: [cs('h', { mutat: ['c', 'm'] }), sor('red', '2', `${tort('25 · m', 2)} = 150   ⟶   m = ${tort(300, 25)} = <b>12 cm</b>`)] },
      { say: 'Ezt jegyezd meg: ha magasságot keresel, írd fel a területet kétféleképpen.', show: jegyzet('Magasság kell? Terület <b>kétféleképpen</b>!') },
      { say: 'Ha csak a három oldalt ismered, a függvénytáblázatban ott a Hérón-képlet, ahol s a kerület fele. Itt s egyenlő 30, és megint 150 jön ki. Két oldalból és a közbezárt szögből a szinuszos képlettel számolsz, az a 12. témakör.',
        show: sor('blue', '3', `Hérón: T = √(s(s − a)(s − b)(s − c))<br>= √(30 · 15 · 10 · 5) = 150 ✓`) },
    ] },
    // 6
    { kicker: 'Négyszögek', title: 'A trapéz területe', steps: [
      { say: 'Egy derékszögű trapéz alapjai 16 és 10 centisek, a magassága 8 centi. Ezt is megduplázzuk: a két példány együtt egy téglalap, 26-szor 8-as.',
        show: [TRAP, cs('r', { mutat: ['mas'] }), sor('amber', '1', 'két trapéz = egy 26 × 8-as téglalap')] },
      { say: 'Egy trapéz ennek a fele. A képlet: a két alap összegének a fele, szorozva a magassággal. 13-szor 8, az 104 négyzetcenti.',
        show: eredmeny(`T = ${tort('a + c', 2)} · m = ${tort('16 + 10', 2)} · 8 = 104 ${CM2}`) },
      { say: 'Ferde trapéznál ugyanígy működik, csak ott a két példány paralelogrammát ad.', show: jegyzet('Ferde trapéznál a két példány paralelogramma – a képlet ugyanaz.') },
      { say: 'A kerülethez a ferde szár is kell. Húzd be a magasságot! A levágott háromszög befogói 6 és 8, tehát a szár Pitagorasz-tétellel 10 centi.',
        show: [cs('r', { rejt: ['mas'], mutat: ['sz'] }), sor('purple', '2', `16 − 10 = 6   ⟶   b = √(${N(6)} + ${N(8)}) = 10 cm`)] },
      { say: 'A kerület: 16 plusz 10 plusz 10 plusz 8, az 44 centi.', show: valasz(`T = <b>104 ${CM2}</b><br>K = 16 + 10 + 10 + 8 = <b>44 cm</b>`) },
    ] },
    // 7
    { kicker: 'Négyszögek', title: 'Deltoid, rombusz: az átlókból', steps: [
      { say: 'A deltoid és a rombusz átlói merőlegesek egymásra. Itt az átlók 14 és 10 centisek.',
        show: [DELT, cs('d', { mutat: ['atl'] }), sor('blue', '1', 'e ⊥ f,   e = 14 cm,   f = 10 cm')] },
      { say: 'Rajzolj köré téglalapot, az átlókkal párhuzamosan! A téglalap 14-szer 10-es, és a deltoid pontosan a fele.',
        show: [cs('d', { mutat: ['tegla'] }), eredmeny(`T = ${tort('e · f', 2)} = ${tort('14 · 10', 2)} = 70 ${CM2}`)] },
      { say: 'Ez minden olyan négyszögre igaz, amelynek az átlói merőlegesek: a rombuszra és a négyzetre is. Egy 10 centis átlójú négyzet területe 50 négyzetcenti.',
        show: sor('green', '2', `négyzet az átlójából:   T = ${tort(N('d'), 2)} = ${tort(100, 2)} = 50 ${CM2}`) },
      { say: 'A rombusz egyszerre paralelogramma is, ezért a területe oldal szorozva magassággal is lehet. Azt a képletet válaszd, amelyikhez megvannak az adatok.',
        show: sor('purple', '3', `rombusz:   T = ${tort('e · f', 2)} = a · m`) },
      { say: 'És ne felejtsd el a 2-vel osztást: 14-szer 10 a téglalap területe, nem a deltoidé!', show: jegyzet('Az <b>osztva 2-vel</b> a leggyakrabban lemaradó lépés!') },
    ] },
    // 8
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Az a) részben egy trapéz alapjai 14 és 8 centisek, a területe 66 négyzetcenti. Mekkora a magassága? A b) részben egy rombusz átlói 18 és 24 centisek. Mekkora a területe és a kerülete? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: `a)  Trapéz: a = 14 cm,  c = 8 cm,  T = 66 ${CM2}.   m = ?\nb)  Rombusz: e = 18 cm,  f = 24 cm.   T = ?   K = ?` }), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben az alapok számtani közepe 11. 11-szer m egyenlő 66, tehát a magasság 6 centi.',
        show: sor('blue', 'a', `${tort('14 + 8', 2)} · m = 66   ⟶   11m = 66   ⟶   m = <b>6 cm</b>`) },
      { say: 'A b) részben a terület 18-szor 24 per 2, az 216 négyzetcenti.', show: sor('green', 'b', `T = ${tort('18 · 24', 2)} = <b>216 ${CM2}</b>`) },
      { say: 'A kerülethez az oldal kell. A rombusz átlói merőlegesen felezik egymást: a befogók 9 és 12, az oldal Pitagorasz-tétellel 15. A kerület 60 centi.',
        show: sor('green', '→', `a = √(${N(9)} + ${N(12)}) = 15 cm   ⟶   K = 4 · 15 = <b>60 cm</b>`) },
      { say: 'Ha 432 jött ki, lemaradt a 2-vel osztás. Ha az oldalra 30, akkor a fél átlók helyett az egészekkel számoltál.',
        show: jegyzet(`432 ${CM2}? Lemaradt a : 2.      a = 30? A <b>fél</b> átlók a befogók!`) },
    ] },
    // 9
    { kicker: 'Szabályos sokszögek', title: 'Szabályos háromszög és hatszög', steps: [
      { say: 'Egy szabályos háromszög oldala 6 centi. A magasság felezi az alapot, tehát Pitagorasz-tétellel: 6 négyzet mínusz 3 négyzet gyöke, az 3 gyök 3, körülbelül 5,2.',
        show: [HATSZ, cs('s', { mutat: ['m'] }), sor('red', '1', `m = √(${N(6)} − ${N(3)}) = √27 = 3√3 ≈ 5,20 cm`)] },
      { say: 'A terület: 6-szor 3 gyök 3 per 2, az 9 gyök 3, körülbelül 15,59 négyzetcenti.',
        show: sor('amber', '2', `T = ${tort('6 · 3√3', 2)} = 9√3 ≈ <b>15,59 ${CM2}</b>`) },
      { say: 'Általánosan: az oldal négyzete szorozva gyök 3-mal, osztva 4-gyel. Ez a képlet a táblázatban is megvan.',
        show: eredmeny(`T<sub>háromszög</sub> = ${tort(N('a') + '√3', 4)}`) },
      { say: 'A szabályos hatszög hat ilyen háromszögből áll! A 6 centis oldalú hatszög területe hatszor 9 gyök 3, az 54 gyök 3, körülbelül 93,53 négyzetcenti.',
        show: [cs('s', { mutat: ['hat', 'hatok'] }), sor('purple', '3', `T<sub>hatszög</sub> = 6 · 9√3 = 54√3 ≈ <b>93,53 ${CM2}</b>`)] },
      { say: 'Bónusz: a hatszög köré írt körének sugara ugyanakkora, mint az oldala.', show: jegyzet('Szabályos hatszög: a köré írt kör sugara R = a') },
    ] },
    // 10
    { kicker: 'Szabályos sokszögek', title: 'Bármelyik szabályos sokszög', steps: [
      { say: 'Egy szabályos nyolcszöget a középpontjából nyolc egybevágó háromszögre bontunk. Az oldala 10 centi.',
        show: [NYOLC, cs('n', { mutat: ['resz'] }), sor('blue', '1', '8 egybevágó, egyenlő szárú háromszög')] },
      { say: 'Egy háromszög alapja az oldal, a magassága a beírt kör sugara. Itt ez körülbelül 12,07 centi, így egy háromszög 60,35 négyzetcenti.',
        show: [cs('n', { mutat: ['kuldo'] }), sor('amber', '2', `ϱ ≈ 12,07 cm   ⟶   ${tort('10 · 12,07', 2)} ≈ 60,35 ${CM2}`)] },
      { say: 'A nyolcszög ennek a nyolcszorosa: körülbelül 482,8 négyzetcenti.', show: sor('green', '3', `T = 8 · 60,35 = <b>482,8 ${CM2}</b>`) },
      { say: 'Általánosan: a terület a kerület szorozva a beírt kör sugarával, osztva 2-vel.', show: eredmeny(`T = n · ${tort('a · ϱ', 2)} = ${tort('K · ϱ', 2)}`) },
      { say: 'Ha a beírt kör sugara nincs megadva, egy derékszögű háromszögből, tangenssel jön ki. Ezt a feladatmegoldó videóban, a tízszögnél látod.',
        show: jegyzet('ϱ nincs megadva? Derékszögű háromszög + tangens (a tízszögnél megnézzük).') },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 1 méterrel kijjebb', steps: [
      { say: 'És itt a videó eleji kérdés! A tó sugara legyen r méter. A part hossza a kör kerülete: 2-szer r-szer pí.',
        show: [TO, cs('f', { mutat: ['r'] }), sor('blue', '1', 'a part hossza:   K<sub>1</sub> = 2rπ')] },
      { say: 'Ha 1 méterrel kijjebb sétálsz, a te köröd sugara r plusz 1. Az utad 2-szer r plusz 1, szorozva pível.',
        show: [cs('f', { mutat: ['ut'] }), sor('red', '2', 'a te utad:   K<sub>2</sub> = 2(r + 1)π = 2rπ + 2π')] },
      { say: 'A különbség 2 pí, körülbelül 6,28 méter. Vedd észre: az r kiesett! Teljesen mindegy, mekkora a tó.',
        show: valasz('K<sub>2</sub> − K<sub>1</sub> = 2π ≈ <b>6,28 m</b>   – bármekkora a kör!') },
      { say: 'Ezért az Egyenlítőnél is ugyanez a válasz! A 40 ezer kilométeres kötelet elég alig 6 és fél méterrel megtoldani, hogy mindenhol 1 méter magasan legyen.',
        show: sor('green', '🌍', 'Egyenlítő (kb. 40 000 km): ott is csak <b>6,28 m</b>!') },
      { say: 'A kerület a sugárral egyenesen arányos. A terület viszont a sugár négyzetével: kétszer akkora sugárnál négyszer akkora!',
        show: jegyzet(`K = 2rπ,   T = ${N('r')}π:   2-szeres sugár ⟶ 2-szeres kerület, de <b>4-szeres</b> terület`) },
    ] },
    // 12
    { kicker: 'A kör részei', title: 'Körcikk és körszelet', steps: [
      { say: 'A kör részeit a 11.4-es videóban részletesen néztük, most egy gyors példa. A sugár 10 centi, a középponti szög 60 fok. A körcikk a teljes kör hatoda.',
        show: [SZEL, sor('blue', '1', `T<sub>cikk</sub> = ${N(10)}π · ${tort(60, 360)} ≈ <b>52,36 ${CM2}</b>`)] },
      { say: 'A két sugár és a húr háromszöge itt szabályos, mert a közbezárt szög 60 fok. A területe 100 gyök 3 per 4, körülbelül 43,30.',
        show: [cs('k', { mutat: ['har'] }), sor('purple', '2', `T<sub>háromszög</sub> = ${tort('100√3', 4)} ≈ <b>43,30 ${CM2}</b>`)] },
      { say: 'A körszelet a körcikk mínusz a háromszög: 9,06 négyzetcenti.',
        show: [cs('k', { mutat: ['szel'] }), valasz(`T<sub>szelet</sub> ≈ 52,36 − 43,30 = <b>9,06 ${CM2}</b>`)] },
      { say: 'A kerületek! A körcikket az ív és a két sugár határolja, a körszeletet az ív és a húr. Az ív itt 20 pí per 6, körülbelül 10,47 centi.',
        show: sor('red', '3', 'i ≈ 10,47:   K<sub>cikk</sub> = i + 2r ≈ 30,47 cm,   K<sub>szelet</sub> = i + h ≈ 20,47 cm') },
      { say: 'A körgyűrűnél a két körlapot vonod ki egymásból: pí szorozva nagy R négyzet mínusz kis r négyzettel.', show: jegyzet(`körgyűrű:   T = π(${N('R')} − ${N('r')}),   K = 2Rπ + 2rπ`) },
    ] },
    // 13
    { kicker: 'Összetett síkidomok', title: 'Felbontás: összeadjuk a részeket', steps: [
      { say: 'Egy asztallap egy 10-szer 6 deciméteres téglalap, és az egyik rövidebb oldalához egy félkör csatlakozik. A félkör átmérője 6, a sugara 3.',
        show: [FELKOR, cs('o', { mutat: ['fk'] }), sor('blue', '1', 'téglalap 10 × 6   +   félkör, r = 3')] },
      { say: 'A területeket összeadjuk: 60 plusz 9 pí fele, körülbelül 74,14 négyzetdeci.',
        show: sor('green', 'T', `T = 60 + ${tort('9π', 2)} ≈ 60 + 14,14 = <b>74,14 dm<sup>2</sup></b>`) },
      { say: 'A kerülethez járd körbe az ujjaddal a határvonalat! 10, 6, 10, és a félkörív, ami 3 pí. Összesen 26 plusz 3 pí, körülbelül 35,42 deci.',
        show: [cs('o', { mutat: ['ker'] }), sor('red', 'K', 'K = 10 + 6 + 10 + 3π ≈ <b>35,42 dm</b>')] },
      { say: 'A téglalap és a félkör közös, 6 deciméteres szakasza a síkidom belsejében van. Az nem része a kerületnek!',
        show: jegyzet('A belső választóvonal <b>nem</b> tartozik a kerülethez!') },
    ] },
    // 14
    { kicker: 'Összetett síkidomok', title: 'Kiegészítés: kivonjuk, ami hiányzik', steps: [
      { say: 'Egy 12 centis négyzet mind a négy sarkából 6 centi sugarú negyedkört vágunk ki. Mi marad?',
        show: [KIVAG, cs('v', { mutat: ['ki'] }), sor('blue', '1', 'négyzet − 4 negyedkör')] },
      { say: 'A négy negyedkör együtt egy teljes kör! Tehát 144-ből vonunk ki 36 pít, körülbelül 30,90 négyzetcenti marad.',
        show: [cs('v', { mutat: ['mar'] }), sor('green', 'T', `T = ${N(12)} − ${N(6)}π = 144 − 36π ≈ <b>30,90 ${CM2}</b>`)] },
      { say: 'És a kerület? A négyzet oldalaiból semmi sem maradt, csak a négy negyedkörív: együtt egy teljes kör kerülete, 12 pí, körülbelül 37,70 centi.',
        show: [cs('v', { mutat: ['ker'] }), sor('red', 'K', 'K = 4 · negyedkörív = 2 · 6π = 12π ≈ <b>37,70 cm</b>')] },
      { say: 'Vedd észre: a terület a kivágással csökken, a kerület viszont nőhet is.', show: jegyzet('Kivágás: a terület mindig csökken, a kerület <b>nőhet</b> is.') },
      { say: 'Ez a két módszer minden összetett síkidomra elég: felbontás és összeadás, vagy kiegészítés és kivonás.', show: eredmeny('felbontás: +      kiegészítés: −') },
    ] },
    // 15
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: paralelogrammánál oldalt oldallal szorzol magasság helyett.', show: sor('red', '1', 'paralelogramma: T = a · m<sub>a</sub>,   nem a · b') },
      { say: 'A második: lemarad a 2-vel osztás a háromszögnél, a deltoidnál, a rombusznál.', show: sor('red', '2', `háromszög: ${tort('a · m', 2)},   deltoid, rombusz: ${tort('e · f', 2)}`) },
      { say: 'A harmadik: rossz váltószám. 1 négyzetméter 10 ezer négyzetcenti, nem 100.', show: sor('red', '3', `1 ${M2} = 10 000 ${CM2},   1 ha = 10 000 ${M2}`) },
      { say: 'A negyedik: a kerületbe belszámolod a belső választóvonalat, vagy a körcikknél lehagyod a két sugarat.', show: sor('red', '4', 'kerület = a <b>külső határvonal</b> – járd körbe az ujjaddal!') },
      { say: 'Az ötödik: átmérővel számolsz sugár helyett. A területnél ez négyszeres hiba!', show: sor('red', '5', `átmérő helyett <b>sugár</b>:   T = ${N('r')}π   (d-vel 4-szeres eredmény jönne ki)`) },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Az a) részben egy 20 méter sugarú, kerek tavat 3 méter széles sétány vesz körül. Mekkora a sétány területe? A b) részben egy 10 centis négyzet két szemközti csúcsa körül 10 centi sugarú negyedkört rajzolunk. A közös részük egy levél. Mekkora a levél területe és kerülete? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  Kerek tó, r = 20 m, körülötte 3 m széles sétány.   T(sétány) = ?\nb)  10 cm-es négyzet, két szemközti csúcsa körül 10 cm sugarú negyedkör; a közös rész egy „levél”.   T = ?   K = ?' }), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben a sétány körgyűrű, a külső sugár 23 méter. Pí szorozva 529 mínusz 400-zal, az 129 pí, körülbelül 405,27 négyzetméter.',
        show: [LEVEL, sor('blue', 'a', `T = π(${N(23)} − ${N(20)}) = 129π ≈ <b>405,27 ${M2}</b>`)] },
      { say: 'A b) részben add össze a két negyedkört! Lefedik az egész négyzetet, de a levelet kétszer. Ezért a levél a két negyedkör mínusz a négyzet: 50 pí mínusz 100, körülbelül 57,08 négyzetcenti.',
        show: sor('green', 'b', `T = 2 · ${tort('100π', 4)} − 100 = 50π − 100 ≈ <b>57,08 ${CM2}</b>`) },
      { say: 'A kerülete a két negyedkörív: 2-szer 5 pí, az 10 pí, körülbelül 31,42 centi.', show: sor('green', '→', `K = 2 · ${tort('20π', 4)} = 10π ≈ <b>31,42 cm</b>`) },
      { say: 'Ha a sétányra 9 pí jött ki, a 3 métert emelted négyzetre. A két sugarat külön kell!', show: jegyzet('9π? Nem a 3 m-t kell négyzetre emelni, hanem a két sugarat külön!') },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A háromszög területe alapszor magasság per 2, a paralelogrammáé alapszor magasság.', show: sor('blue', '1', `háromszög: ${tort('a · m<sub>a</sub>', 2)};   paralelogramma: a · m<sub>a</sub>`) },
      { say: 'A trapézé az alapok számtani közepe szorozva a magassággal, a deltoidé és a rombuszé az átlók szorzatának a fele.', show: sor('purple', '2', `trapéz: ${tort('a + c', 2)} · m;   deltoid, rombusz: ${tort('e · f', 2)}`) },
      { say: 'Szabályos sokszögnél bontsd egyforma háromszögekre. Körnél a kerület 2 r pí, a terület r négyzet pí.', show: sor('green', '3', `szabályos háromszög: ${tort(N('a') + '√3', 4)};   szabályos n-szög: ${tort('K · ϱ', 2)};   kör: 2rπ,  ${N('r')}π`) },
      { say: 'Összetett síkidomnál a területet részekből rakod össze, a kerülethez pedig körbejárod a határvonalat.', show: sor('amber', '4', 'összetett síkidom: T = részek ±;   K = a külső határvonal') },
      { say: 'A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Megvan a kerület és a terület! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
