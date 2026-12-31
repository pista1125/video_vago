// Érettségi · Emelt szint · 14. Térgeometria · 14.2 Hasáb és henger · EMELT SZINTŰ FELADATMEGOLDÁS
// Négy hivatalos (OH) emelt szintű részfeladat: 2022. okt. 8. a) (2 p), 2023. máj. 3. b) (3 p), 2023. okt. 2. b) (4 p), 2026. máj. 9. b) (8 p) –
// összesen 17 pont, a pontozás a javítási-értékelési útmutatókból; három saját gyakorló feladat (ferde hasáb, boltíves fóliasátor,
// ferdén levágott henger) és házi kihívás. Az emelt tananyag példáit nem ismétli.
// Már más videóban szerepel (csak visszautalás): 2025. máj. 7. a) – 6.1 E (a terv leltárában még „feldolgozható”), 7. b) – 10.3 E; 2022. okt. 8. b) – 10.3 E;
// 2023. okt. 2. a) – 12.1 E, 2. c) – 11.6 E; 2026. máj. 9. a) – 11.4 E; 2020. okt. 7. a), 2021. máj. 9. b) – 7.2 E; 2021. okt. 9. a) – 6.8 E; 2022. okt. 6. c) – 11.6 E.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. Ábrák: ../abrak142.js és a közös ../../ter.js.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, lev, cs, SZUNET } = require('../../../../engine/elemek');
const T = require('../../ter');
const { egyben, fekvo, ferde, ivelt, ferdeHenger, kv } = require('../abrak142');

const telj = (e) => ({ ...e, teljes: true });
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const MERT = (html) => sor('amber', '📏', html);
const OTLET = (html) => sor('amber', '💡', html);
const TR = (id, svg, leiras, w = 540) => T.TR(id, svg, leiras, w);
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const [cx, sx] = kv();
const szel = (r, z, i = 1) => [i * r * cx, i * r * sx, z];

// 1. feladat: téglatest 4 × 2 × 9
const H1 = T.teglatest(4, 2, 9);
const F1 = T.ter({ W: 420, hmax: 470, P: H1.P }, [T.test(H1), { t: 'lap', k: 'al', r: true, p: ['A', 'B', 'C', 'D'], fill: 'sarga' }, { t: 'old', a: 'A', b: 'B', nev: '4 dm', tav: -28 }, { t: 'old', a: 'B', b: 'C', nev: '2 dm', tav: -30 }, { t: 'szak', k: 'm', r: true, a: 'A', b: 'E', szin: 'red', w: 8 }, { t: 'old', k: 'm', r: true, a: 'A', b: 'E', nev: '9 dm', szin: 'red', tav: 24 }]);
// 2. feladat: kút (nem méretarányos)
const F2 = T.ter({ W: 420, hmax: 470 }, [{ t: 'lap', p: [[-4, -3, 9], [4, -3, 9], [4, 3, 9], [-4, 3, 9]], fill: 'zold', szin: false, op: 0.5 }, T.henger(1, 9, { fill: 'viz', op: 0.5 }), { t: 'meret', a: szel(1, 0), b: szel(1, 9), nev: 'h = ?', tav: -30, szin: 'red' }, { t: 'pont', p: [0, 0, 9], pr: 0, nev: 'átmérő: 10 cm', d: 'f', dd: 66, m: 34 }]);
// 3. feladat: családi ház
const mt = 4 * Math.tan(42 * Math.PI / 180), FO = T.teglatest(8, 8.5, 3.2), TE = fekvo([[0, 3.2], [8, 3.2], [4, 3.2 + mt]], 8.5);
const F3 = egyben([T.ter({ W: 480, hmax: 300, pad: 14, P: FO.P }, [T.test(FO), T.test(TE, { fill: 'piros', szin: 'red', op: 0.45 }), { t: 'old', a: 'A', b: 'B', nev: '8 m', tav: -26, m: 34 }, { t: 'old', a: 'B', b: 'C', nev: '8,5 m', tav: -28, m: 34 }, { t: 'old', a: 'A', b: 'E', nev: '3,2 m', tav: 20, m: 34 }]),
  T.sik({ W: 480, hmax: 230, pad: 14, P: { A: [0, 0], B: [8, 0], C: [4, mt], M: [4, 0] } }, [{ t: 'szog', c: 'A', a: 'B', b: 'C', nev: '42°', iv: 50, ld: 32, m: 32 }, { t: 'lap', p: ['A', 'B', 'C'], fill: 'piros', szin: 'red', op: 0.2 }, { t: 'szak', a: 'M', b: 'C', szin: 'blue', w: 6 }, { t: 'derek', c: 'M', a: 'B', b: 'C', m: 20 }, { t: 'old', a: 'M', b: 'C', nev: 'm', szin: 'blue', tav: -20 }, { t: 'old', a: 'A', b: 'M', nev: '4 m', tav: -24, m: 34 }])]);
// 4. feladat: felül nyitott téglatest
const H4 = T.teglatest(60, 60, 35);
const F4 = T.ter({ W: 540, hmax: 420, P: H4.P, tilt: 24 }, [T.test(H4, { op: 0.15 }), { t: 'lap', k: 'al', r: true, p: ['A', 'B', 'C', 'D'], fill: 'sarga', op: 0.8 }, { t: 'old', a: 'A', b: 'B', nev: 'a', tav: -28, m: 42 }, { t: 'old', a: 'B', b: 'C', nev: 'b', tav: -28, m: 42 }, { t: 'old', a: 'A', b: 'E', nev: '35 cm', tav: 22 }]);
// fejtörő: a fa és az inda
const csav = (n, r, m, i0, i1) => Array.from({ length: i1 - i0 + 1 }, (_, k) => { const i = i0 + k, t = -156 + 360 * n * i / 504; return [r * Math.cos(t * Math.PI / 180), r * Math.sin(t * Math.PI / 180), m * i / 504]; });
const inda = csav(7, 1.2, 10, 0, 504), F0 = egyben([T.ter({ W: 260, hmax: 300, pad: 12 }, [T.henger(1.2, 10, { fill: 'barna', szin: 'amber', op: 0.8 }), ...inda.slice(1).map((q, i) => { const f = ((i % 72) + 0.5) / 72 * 360 - 156; return f <= 24 ? { t: 'szak', k: 'i', a: inda[i], b: q, szin: 'green', w: 7 } : null; })]),
  T.sik({ W: 460, hmax: 270, pad: 12, P: { A: [0, 0], B: [21, 0], C: [21, 20] } }, [{ t: 'lap', k: 'p', r: true, p: [[0, 0], [21, 0], [21, 20], [0, 20]], fill: 'barna', szin: 'amber', op: 0.4 }, ...[3, 6, 9, 12, 15, 18].map((x) => ({ t: 'szak', k: 'p', r: true, a: [x, 0], b: [x, 20], szin: 'amber', szagg: true, w: 2.5 })), { t: 'szak', k: 'at', r: true, a: 'A', b: 'C', szin: 'green', w: 8 }, { t: 'old', k: 'p', r: true, a: 'A', b: 'B', nev: '7 · 3 = 21', tav: -24, m: 34 }, { t: 'old', k: 'p', r: true, a: 'B', b: 'C', nev: '20', tav: -20, m: 34 }])]);
// 5. feladat: ferde hasáb, az E csúcs az ABCD középpontja fölött (a = 6√2, b = 10, m = 8)
const a5 = 6 * Math.SQRT2, H5 = ferde([[0, 0], [a5, 0], [a5, a5], [0, a5]], [a5 / 2, a5 / 2, 8]); H5.P.O = [a5 / 2, a5 / 2, 0]; H5.P.M = [a5 / 2, 0, 0];
const F5 = egyben([T.ter({ W: 520, hmax: 330, pad: 14, P: H5.P, yaw: 32 }, [T.test(H5, { op: 0.18 }), { t: 'lap', k: 'h', r: true, p: ['A', 'O', 'E'], fill: 'sarga', op: 0.8 }, { t: 'szak', a: 'E', b: 'O', szin: 'red', w: 6 }, { t: 'lap', k: 'l', r: true, p: ['M', 'O', 'E'], fill: 'lila', szin: 'purple', op: 0.7 }, { t: 'pont', p: 'O', nev: 'O', d: 'j', m: 34 }, { t: 'pont', p: 'A', nev: 'A', d: 'b', m: 34 }, { t: 'pont', p: 'B', nev: 'B', d: 'l', m: 34 }, { t: 'pont', p: 'E', nev: 'E', d: 'f', m: 34 }]),
  T.sik({ W: 500, hmax: 230, pad: 12 }, [{ t: 'lap', p: [[0, 0], [6, 0], [6, 8]], fill: 'sarga' }, { t: 'derek', c: [6, 0], a: [0, 0], b: [6, 8], m: 18 }, { t: 'old', a: [0, 0], b: [6, 0], nev: '6', tav: -20, m: 34 }, { t: 'old', a: [6, 0], b: [6, 8], nev: 'm', szin: 'red', tav: -18, m: 34 }, { t: 'old', a: [0, 0], b: [6, 8], nev: '10', tav: 20, m: 34 },
    { t: 'lap', k: 'l', r: true, p: [[12, 0], [16.243, 0], [16.243, 8]], fill: 'lila', szin: 'purple' }, { t: 'derek', k: 'l', r: true, c: [16.243, 0], a: [12, 0], b: [16.243, 8], m: 18 }, { t: 'old', k: 'l', r: true, a: [12, 0], b: [16.243, 0], nev: '3√2', tav: -20, m: 34 }, { t: 'old', k: 'l', r: true, a: [16.243, 0], b: [16.243, 8], nev: '8', tav: -18, m: 34 }, { t: 'old', k: 'l', r: true, a: [12, 0], b: [16.243, 8], nev: '√82', tav: 18, m: 34 }])]);
// 6. feladat: fóliasátor
const iv6 = Array.from({ length: 37 }, (_, i) => [3 * Math.cos(i * Math.PI / 36), 1 + 3 * Math.sin(i * Math.PI / 36)]);
const F6 = egyben([T.ter({ W: 520, hmax: 280, pad: 12, yaw: 40 }, [...ivelt({ sz: 6, fal: 1, L: 16, yaw: 40, fill: 'zold', szin: 'green' }), { t: 'old', a: [-3, 0, 0], b: [3, 0, 0], nev: '6 m', tav: -24, m: 34 }, { t: 'old', a: [3, 0, 0], b: [3, 16, 0], nev: '20 m', tav: -28, m: 34 }]),
  T.sik({ W: 460, hmax: 270, pad: 12 }, [{ t: 'lap', p: [[-3, 0], [3, 0], ...iv6], fill: 'zold', szin: 'green', op: 0.3 }, { t: 'szak', a: [-3, 1], b: [3, 1], szin: 'szurke', szagg: true, w: 3 }, { t: 'old', a: [3, 0], b: [3, 1], nev: '1 m', tav: -20, m: 32 }, { t: 'szak', k: 'c', r: true, a: [-2.4, 2.8], b: [2.4, 2.8], szin: 'red', w: 6 }, { t: 'lap', k: 'c', r: true, p: [[0, 1], [2.4, 2.8], [0, 2.8]], fill: 'sarga', szin: 'amber', w: 4 }, { t: 'old', k: 'c', r: true, a: [0, 1], b: [0, 2.8], nev: '1,8', tav: 18, m: 32 }, { t: 'old', k: 'c', r: true, a: [0, 1], b: [2.4, 2.8], nev: '3', tav: -18, m: 32 }, { t: 'old', k: 'c', r: true, a: [0, 2.8], b: [2.4, 2.8], nev: '2,4', tav: 17, m: 30 }])]);
// 7. feladat: ferdén levágott henger
const F7 = T.ter({ W: 480, hmax: 520 }, [...ferdeHenger(5, 8, 14), ...ferdeHenger(5, 8, 14, { k: 'm', r: true, fejjel: true, fill: 'sarga', szin: 'amber' }),
  { t: 'old', a: szel(5, 0, -1), b: szel(5, 9, -1), nev: '8 cm', tav: 26 }, { t: 'old', a: szel(5, 0), b: szel(5, 14), nev: '14 cm', tav: -26 }, { t: 'old', k: 'm', r: true, a: szel(5, 8, -1), b: szel(5, 22, -1), nev: '14', tav: 26, szin: 'amber' }, { t: 'old', k: 'm', r: true, a: szel(5, 14), b: szel(5, 22), nev: '8', tav: -24, szin: 'amber' }]);

module.exports = {
  id: 'erettsegi_14_2_emelt_hasab_henger_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 14. Térgeometria',
  lesson: 'Hasáb és henger – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most emelt szintű feladatokon gyakoroljuk a hasábot és a hengert: négy igazi érettségi részfeladat, 17 pont, és három gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'A fejtörő egy kétezer éves kínai könyvből való! Egy fa 20 láb magas, a kerülete 3 láb. Egy inda a tövétől a csúcsáig pontosan hétszer tekeredik körbe rajta.',
      show: [{ t: 'emojik', e: ['🌳', '🌿'], at: 0.1 }, { t: 'iras', text: '20 láb magas, 3 láb kerület, 7-szer', at: 0.4 }] },
    { say: 'Milyen hosszú az inda? Tippelj! A választ a negyedik feladat után kapod meg.',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.6 }] },
    { say: 'Lesz téglatest és kút, családi ház, egy legkisebb felszínű akvárium, ferde hasáb és ferdén elvágott henger.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Téglatest, kút', szo: 'kút' }, { html: 'Családi ház', szo: 'családi' },
        { html: 'Legkisebb felszín', szo: 'legkisebb' }, { html: 'Ferde hasáb, ferde metszet', szo: 'ferde' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 14.2', title: 'Hasáb és henger – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Bemelegítés: téglatest', steps: [
      KARTYA('Az első feladat 2022 októberéből, 2 pontért. Egy téglatest egyik éle 4 deciméter, egy másik éle 2 deciméter hosszú. A téglatest térfogata 72 köbdeciméter. Mekkora a felszíne?',
        1, 1, '2022. október · emelt, II. rész, 8. a)', 2, 'Egy téglatest egyik éle 4 dm, egy másik éle 2 dm hosszú. A téglatest térfogata 72 dm³.\na) Határozza meg a téglatest felszínét!'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: a hiányzó él', steps: [
      { say: 'A felszínhez mindhárom él kell. A harmadikat a térfogatból kapod meg.', show: [TR('t', F1, 'a téglatest két ismert éllel', 400), cs('t', { mutat: ['al'] }), OTLET('térfogat ⟶ harmadik él ⟶ felszín')] },
      { say: 'Legyen a harmadik él c. A térfogat 4-szer 2-ször c, vagyis 8c egyenlő 72. Osztunk 8-cal: a harmadik él 9 deciméter.', show: [cs('t', { mutat: ['m'] }), lev('4 · 2 · c', '72', ': 8'), lev('c', '9 dm')] },
      { say: 'A felszín kétszer a három különböző lap területe: 8 plusz 36 plusz 18. Ez kétszer 62.', show: [lev('A', '2 · (4·2 + 4·9 + 2·9)', '', { uj: true }), lev('', '2 · (8 + 36 + 18)'), lev('', '2 · 62')] },
      { say: 'Ez 124 négyzetdeciméter. Az él 1 pont, a felszín 1 pont.', show: [valasz('A = <b>124 dm²</b>'), pontok('harmadik él: 1 + felszín: 1')] },
      { say: 'A folytatásban, a b) részben ugyanekkora térfogathoz a legkisebb felszínt keresték. Ezt a 10.3-as emelt feladatvideóban oldottuk meg: ott 108 négyzetdeciméter jött ki, tehát ez a 124 nem a legjobb.', show: telj(jegyzet('Folytatás: 8. b), a legkisebb felszín (108 dm²) – a 10.3-as emelt feladatvideóban')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Milyen mély a kút?', steps: [
      KARTYA('A második 2023 májusából, 3 pontért. Egy kertben 10 centiméter átmérőjű, henger alakú kutat fúrtak. Hány méter mély lett a kút, ha a térfogata 0,1 köbméter?',
        2, 1, '2023. május · emelt, I. rész, 3. b)', 3, 'A kert tulajdonosa egy 10 cm átmérőjű, henger alakú kutat fúratott a kertben.\nb) Hány méter mély lett a kút, ha a térfogata 0,1 köbméter?'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: minden méterben', steps: [
      { say: 'Két csapda van egyetlen adatban! A 10 centi átmérő, nem sugár, és centiben van, miközben a térfogat köbméterben.', show: [TR('k', F2, 'a kút (nem méretarányos)', 420), MERT('r = 5 cm = 0,05 m')] },
      { say: 'A henger térfogata r négyzet pi-szer h. Beírva: 0,05 a négyzeten, szorozva pivel és h-val, egyenlő 0,1.', show: lev('0,05² · π · h', '0,1', 'r²π · h = V') },
      { say: 'A 0,05 négyzete 0,0025. Osztunk 0,0025 pi-vel: a mélység 0,1 osztva 0,0025 pi-vel.', show: [lev('0,0025π · h', '0,1', ': 0,0025π'), lev('h', tort('0,1', '0,0025π'))] },
      { say: 'Ez körülbelül 12,7 méter. Egy fúrt kútnál ez teljesen reális mélység.', show: [valasz('h ≈ <b>12,7 m</b>'), pontok('sugár méterben: 1 + egyenlet: 1 + mélység: 1')] },
      { say: 'Ha 3,2 méter jött ki, akkor az átmérővel számoltál. A kert kerületéről és területéről szóló a) részt pedig a 11.3-as emelt feladatvideóban találod.', show: telj(jegyzet('3,2 m? Átmérővel számoltál sugár helyett!')) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'A családi ház térfogata', steps: [
      KARTYA('A harmadik 2023 októberéből, 4 pontért. Egy családi ház földszintje téglatest: 8 méter széles, 8,5 méter hosszú és 3,2 méter magas. Rajta háromoldalú egyenes hasáb alakú tetőtér van, a tető hajlásszöge mindkét oldalon 42 fok. Hány köbméter a ház teljes térfogata?',
        3, 2, '2023. október · emelt, I. rész, 2. b)', 4, 'Egy családi ház egy téglatest alakú földszinti részből és a rá illeszkedő, háromoldalú egyenes hasáb alakú tetőtérből áll. (Az ábra adatai: szélesség 8 m, hosszúság 8,5 m, a földszint magassága 3,2 m, a tető hajlásszöge mindkét oldalon 42°.)\nb) Hány köbméter a ház teljes térfogata (földszint és tetőtér összesen)?'),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: téglatest és fekvő hasáb', steps: [
      { say: 'Két test, külön számoljuk. A földszint téglatest: 8-szor 8,5-szer 3,2, az körülbelül 218 köbméter.', show: [TR('h', F3, 'a ház és a tetőtér háromszöge', 500), lev('földszint', '8 · 8,5 · 3,2'), lev('', '217,6 m³')] },
      { say: 'A tetőtér fekvő hasáb, az alaplapja az oromfal háromszöge. Ennek a magasságát nem ismered, legyen m. A magasság felezi a 8 métert, így tangens 42 fok egyenlő m per 4. Szorzunk 4-gyel: az m 4-szer tangens 42, körülbelül 3,6 méter.',
        show: [lev('tg 42°', tort('m', 4), '· 4', { uj: true }), lev('4 · tg 42°', 'm'), lev('3,60 m', 'm', '', { jel: '≈' })] },
      { say: 'A háromszög területe 8-szor 3,6 per 2, szorozva a ház hosszával, 8,5-del. Ez körülbelül 122 köbméter.', show: [lev('tetőtér', `${tort('8 · 3,60', 2)} · 8,5`, 'háromszög · hossz', { uj: true }), lev('', '122,5 m³', '', { jel: '≈' })] },
      { say: 'A kettő összege körülbelül 340 köbméter. Négy lépés, négy pont.', show: [lev('V', '217,6 + 122,5', '', { jel: '≈', uj: true }), valasz('V ≈ <b>340 m³</b>'), pontok('földszint, magasság, tetőtér, összeg: 1–1')] },
      { say: 'Tipikus hiba: a tetőnél lemarad az osztás kettővel, vagy a tető ferde élével, az 5,4 méterrel számolnak a magasság helyett. Az a) rész tetőfelülete a 12.1-es, a c) rész lakóterülete a 11.6-os emelt feladatvideóban van.',
        show: telj(jegyzet('A tető ferde éle (≈ 5,4 m) csak a felszínhez kell, a térfogathoz a magasság!')) },
    ] },
    // 8
    { kicker: '4. feladat', title: 'A legkisebb felszínű akvárium', steps: [
      KARTYA('A negyedik 2026 májusából, 8 pontért. Egy felül nyitott téglatest magassága 35 centiméter, a térfogata 126 ezer köbcentiméter. Mekkorának válasszuk az alaplap éleit, hogy a felszíne, vagyis az alaplap és a négy oldallap területének összege, minimális legyen?',
        4, 3, '2026. május · emelt, II. rész, 9. b)', 8, 'Egy felül nyitott téglatest magassága 35 cm, a térfogata 126 000 cm³.\nb) Mekkorának válasszuk a téglatest alaplapjának az éleit, hogy a felszíne (az alaplap és a négy oldallap területének összege) minimális legyen?'),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: a célfüggvény', steps: [
      { say: 'Szélsőérték-feladat, a menet ugyanaz, mint a 10.3-as emelt videóban. Az alapélek legyenek a és b.', show: [TR('d', F4, 'felül nyitott téglatest, magassága 35 cm', 520), OTLET('egy változó ⟶ célfüggvény ⟶ derivált')] },
      { say: 'A térfogatból a-szor b-szer 35 egyenlő 126 ezer. Osztunk 35-tel: ab egyenlő 3600. Osztunk a-val is: b egyenlő 3600 per a.', show: [lev('a · b · 35', '126 000', ': 35'), lev('ab', '3600', ': a'), lev('b', tort(3600, 'a'))] },
      { say: 'A felszín: egyetlen alaplap, mert felül nyitott, plusz a négy oldallap. Kétszer 35a és kétszer 35b.', show: [cs('d', { mutat: ['al'] }), lev('A', 'ab + 2 · 35a + 2 · 35b', '', { uj: true })] },
      { say: 'Vedd észre: az alaplap területe állandó, mindig 3600! A b helyére 3600 per a-t írunk, és 70-szer 3600 az 252 ezer. Csak az oldallapokon múlik a dolog.', show: [lev('f(a)', `3600 + 70a + 70 · ${tort(3600, 'a')}`), lev('', `3600 + 70a + ${tort('252 000', 'a')}`, 'a &gt; 0')] },
      { say: 'Ez a célfüggvény, a pozitív számokon értelmezve. Eddig 4 pont a 8-ból!', show: telj(pontok('jelölés: 1 + térfogat: 1 + b kifejezve: 1 + felszín egy változóval: 1')) },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: a derivált', steps: [
      { say: 'Deriválunk. A 3600 állandó, a deriváltja nulla. Marad 70 mínusz 252 ezer per a négyzet.', show: [lev('f(a)', `3600 + 70a + ${tort('252 000', 'a')}`, 'deriválunk'), lev('f′(a)', `70 − ${tort('252 000', 'a²')}`)] },
      { say: 'Hol nulla a derivált? Szorzunk a négyzettel: 70a négyzet mínusz 252 ezer egyenlő nulla. Hozzáadunk 252 ezret, és osztunk 70-nel: a négyzet egyenlő 3600. Gyököt vonunk. Az a pozitív, tehát 60.',
        show: [lev(`70 − ${tort('252 000', 'a²')}`, '0', '· a²', { uj: true }), lev('70a² − 252 000', '0', '+ 252 000,   : 70'), lev('a²', '3600', '√   (a &gt; 0)'), lev('a', '60')] },
      { say: '60 előtt a derivált negatív, 60 után pozitív. A függvény csökken, aztán nő, tehát itt valóban minimuma van. Ezt a mondatot mindig írd le!', show: sor('green', '•', '0 &lt; a &lt; 60: f′ &lt; 0;      a &gt; 60: f′ &gt; 0      ⟶   minimum') },
      { say: 'A másik él 3600 per 60, az is 60 centi. Az alaplap tehát négyzet.', show: [lev('b', `${tort(3600, 60)} = 60`), valasz('a = b = <b>60 cm</b>')] },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: ugyanez derivált nélkül', steps: [
      { say: 'A másik út a számtani és a mértani közép közti egyenlőtlenség. A négy oldallapból kiemelünk 70-et: 70-szer a plusz 3600 per a.', show: lev(`70a + ${tort('252 000', 'a')}`, `70 · (a + ${tort(3600, 'a')})`, 'kiemelés') },
      { say: 'Két pozitív szám összege legalább a mértani közepük kétszerese. A szorzatukból kiesik az a, a gyök 3600 pedig 60. Így 70-szer 2-ször 60, vagyis 8400 a legkisebb érték.', show: [lev('', `70 · 2 · √(a · ${tort(3600, 'a')})`, 'számtani ≥ mértani közép', { jel: '≥' }), lev('', '70 · 2 · 60 = 8400')] },
      { say: 'Egyenlőség akkor van, ha a két szám egyenlő: a egyenlő 3600 per a. Szorzunk a-val: a négyzet egyenlő 3600, tehát az a megint 60.', show: [lev('a', tort(3600, 'a'), '· a,   egyenlőség esete', { uj: true }), lev('a²', '3600', '√   (a &gt; 0)'), lev('a', '60')] },
      { say: 'A legkisebb felszín 3600 plusz 8400, vagyis 12 ezer négyzetcentiméter. Ellenőrizd egy másik alappal: 50-szer 72-vel 12 140 jönne ki, az több. Az indoklás nélküli 60 nem ér teljes pontot!',
        show: [ELL('A(60; 60) = 12 000 cm²,      A(50; 72) = 12 140 cm²'), pontok('derivált: 1 + a = 60: 1 + a minimum igazolása: 1 + b = 60: 1')] },
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: az inda', steps: [
      { say: 'És itt a videó eleji kérdés! A fa henger, a kerülete 3, a magassága 20 láb. Az inda hétszer tekeredik körbe. Hogyan méred meg?',
        show: [TR('f', F0, 'a fa az indával, alatta a kiterített palást', 480), OTLET('terítsd ki a palástot!')] },
      { say: 'Képzeld el, hogy a fát végiggördíted a földön! Hét fordulat alatt 7-szer 3, vagyis 21 láb széles csíkot hagy, ami 20 láb magas.', show: [cs('f', { mutat: ['p'] }), sor('amber', '1', '7 kerület egymás mellett: 21 láb')] },
      { say: 'Az inda ezen egy egyenes: a téglalap átlója. A síkban ez a legrövidebb út.', show: [cs('f', { mutat: ['at'] }), sor('green', '2', 'az inda a téglalap átlója')] },
      { say: 'Pitagorasz-tétellel az inda hosszának négyzete 21 a négyzeten plusz 20 a négyzeten, vagyis 441 plusz 400, az 841. A gyöke pontosan 29.', show: [lev('x²', '21² + 20²'), lev('', '441 + 400 = 841', '√'), lev('x', '29')] },
      { say: 'Az inda 29 láb hosszú. Ez a feladat a Matematika kilenc fejezetben című kínai könyvben szerepel, körülbelül kétezer éves!', show: [valasz('az inda <b>29 láb</b> hosszú'), telj(jegyzet('Legrövidebb út a paláston: terítsd ki, és húzz egyenest!'))] },
    ] },
    // 13
    { kicker: '5. feladat', title: 'Ferde hasáb, egyik csúcsa középen', steps: [
      KARTYA('Az ötödik gyakorló feladat. Az ABCDEFGH ferde hasáb alapja 6 gyök 2 centi oldalú négyzet, az oldalélei 10 centisek. Az E csúcs merőleges vetülete az ABCD négyzet O középpontja. a) Mekkora a hasáb térfogata? b) Mekkora szöget zár be az oldalél az alapsíkkal? c) Mekkora a felszíne?',
        5, 3, GY, undefined, 'Az ABCDEFGH ferde hasáb ABCD alaplapja 6√2 cm oldalú négyzet, oldalélei (AE, BF, CG, DH) 10 cm hosszúak. Az E csúcs merőleges vetülete az ABCD négyzet O középpontja.\na) Mekkora a hasáb térfogata?\nb) Mekkora szöget zár be az oldalél az alapsíkkal?\nc) Mekkora a hasáb felszíne?'),
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: a) és b) rész', steps: [
      { say: 'Az EO szakasz merőleges az alapsíkra, ez a magasság. Az AOE háromszög tehát derékszögű: ezt rajzold ki külön!', show: [TR('f', F5, 'a ferde hasáb és a derékszögű háromszögei', 520), cs('f', { mutat: ['h'] }), OTLET('derékszögű háromszög: A, O, E')] },
      { say: 'Az AO a négyzet átlójának a fele. Az átló 6 gyök 2-ször gyök 2, az 12. Osztunk 2-vel: az AO 6.', show: [lev('AC', '6√2 · √2 = 12', ': 2'), lev('AO', '6 cm')] },
      { say: 'Pitagorasz-tétellel m négyzet plusz 6 a négyzeten egyenlő 10 a négyzeten. Kivonunk 36-ot: m négyzet egyenlő 64, tehát a magasság 8.', show: [lev('m² + 6²', '10²', '− 36', { uj: true }), lev('m²', '64', '√'), lev('m', '8 cm')] },
      { say: 'A térfogat alapterület szorozva a magassággal. A 6 gyök 2 négyzete 72, a 72-szer 8 pedig 576 köbcentiméter.', show: [lev('a)   V', '(6√2)² · 8'), lev('', '72 · 8 = 576 cm³')] },
      { say: 'b) Az oldalél vetülete az AO, ezért a keresett szög az EAO szög. A koszinusza AO per AE, vagyis 6 per 10, az 0,6. A szög körülbelül 53,1 fok.', show: [lev('b)   cos α', `${tort('AO', 'AE')} = ${tort(6, 10)}`, '', { uj: true }), lev('α', '53,1°', '', { jel: '≈' })] },
      { say: 'Az első két válasz: 576 köbcentiméter és 53,1 fok.', show: telj(valasz('a) <b>576 cm³</b>      b) ≈ <b>53,1°</b>')) },
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás: c) rész, a felszín', steps: [
      { say: 'c) Az oldallapok paralelogrammák. Az ABFE lap területe AB szorozva az E csúcs és az AB egyenes távolságával.', show: [TR('f', F5, 'a ferde hasáb és a derékszögű háromszögei', 520), cs('f', { mutat: ['l'] }), OTLET('kell: az E távolsága az AB-től')] },
      { say: 'Az O pont 3 gyök 2 távolságra van az AB oldaltól, az E pedig 8 centivel az O fölött van. Újabb derékszögű háromszög! A keresett távolság d: a négyzete 18 plusz 64, az 82. A d tehát gyök 82.', show: [lev('d²', '(3√2)² + 8²'), lev('', '18 + 64 = 82', '√'), lev('d', '√82 ≈ 9,06 cm')] },
      { say: 'Az O mind a négy oldaltól egyforma messze van, ezért a négy oldallap területe egyenlő. Egy oldallap 6 gyök 2-ször gyök 82, körülbelül 76,8 négyzetcentiméter.', show: [lev('egy oldallap', '6√2 · √82', 'AB · d', { uj: true }), lev('', '76,8 cm²', '', { jel: '≈' })] },
      { say: 'A felszín kétszer 72 plusz négyszer 6 gyök 2-ször gyök 82, körülbelül 451,3 négyzetcentiméter.', show: [lev('négy oldallap', '24√2 · √82 ≈ 307,3'), lev('A', '2 · 72 + 307,3', '', { uj: true, jel: '≈' }), valasz('c) A ≈ <b>451,3 cm²</b>')] },
      { say: 'Tipikus hiba: az oldallapokat 6 gyök 2-ször 10-es téglalapnak nézik. A paralelogramma magassága gyök 82, nem 10.', show: telj(jegyzet('Az oldallap paralelogramma: a magassága √82, nem 10!')) },
    ] },
    // 16
    { kicker: '6. feladat', title: 'A fóliasátor', steps: [
      KARTYA('A hatodik is gyakorló feladat. Egy 6 méter széles, 20 méter hosszú fóliasátor két oldalfala 1 méter magas, függőleges, fölötte félhenger alakú a teteje. a) Hány köbméter a légtere? b) Hány négyzetméter fólia borítja, ha a két vége is fóliából van? c) Milyen széles sávban legalább 2,8 méter a belmagasság?',
        6, 3, GY, undefined, 'Egy 6 m széles és 20 m hosszú fóliasátor oldalfalai 1 m magasak és függőlegesek, fölöttük félhenger alakú a tető.\na) Hány m³ a sátor légtere?\nb) Hány m² fólia borítja, ha az elejét és a hátulját is fólia zárja?\nc) Milyen széles az a sáv, ahol a belmagasság legalább 2,8 m?'),
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás: téglatest és félhenger', steps: [
      { say: 'a) Az alja 6-szor 20-szor 1-es téglatest, 120 köbméter. A teteje 3 méter sugarú félhenger, a térfogata 90 pi. Együtt körülbelül 402,7 köbméter.',
        show: [TR('s', F6, 'a fóliasátor és a keresztmetszete', 520), lev('a)   V', `120 + ${tort('3²π · 20', 2)}`, 'téglatest: 6 · 20 · 1 = 120'), lev('', '120 + 90π'), lev('', '402,7 m³', '', { jel: '≈' })] },
      { say: 'b) Mi van fóliából? Két hosszú oldalfal, 40. Elöl és hátul egy téglalap és egy félkör: két téglalap 12, a két félkör egy teljes kör, 9 pi.', show: [lev('b)   falak', '40 + 12 = 52', '', { uj: true }), lev('két félkör', '3²π = 9π')] },
      { say: 'A boltív a henger palástjának a fele: 3 pi-szer 20, az 60 pi. Összesen 52 plusz 9 pi plusz 60 pi, vagyis 52 plusz 69 pi, körülbelül 268,8 négyzetméter.', show: [lev('boltív', '3π · 20 = 60π'), lev('A', '52 + 9π + 60π', '', { uj: true }), lev('', '52 + 69π'), lev('', '268,8 m²', '', { jel: '≈' })] },
      { say: 'A tipikus hiba a b) részben: hozzáveszik a talajt vagy a téglatest fedőlapját.', show: telj(jegyzet('A talaj és a téglatest fedőlapja nincs fóliából!')) },
    ] },
    // 18
    { kicker: '6. feladat', title: '6. megoldás: c) rész, a belmagasság', steps: [
      { say: 'c) A 2,8 méterből 1 méter a fal, tehát a félkör középpontja fölött 1,8 méterrel járunk.', show: [TR('s', F6, 'a fóliasátor és a keresztmetszete', 520), cs('s', { mutat: ['c'] }), lev('2,8 − 1', '1,8 m', 'a középpont fölött')] },
      { say: 'Legyen a fél sáv x. A sugár 3, tehát x négyzet plusz 1,8 a négyzeten egyenlő 3 a négyzeten. Kivonunk 3,24-ot: x négyzet egyenlő 5,76. Gyököt vonunk: az x 2,4 méter.', show: [lev('x² + 1,8²', '3²', '− 3,24', { uj: true }), lev('x²', '5,76', '√'), lev('x', '2,4 m', '· 2')] },
      { say: 'A teljes sáv ennek a kétszerese, 4,8 méter széles.', show: lev('2x', '4,8 m') },
      { say: 'A tipikus hiba: 2,8-del számolnak 1,8 helyett. Megvan mind a három válasz!', show: telj(valasz('a) ≈ <b>402,7 m³</b>      b) ≈ <b>268,8 m²</b>      c) <b>4,8 m</b>')) },
    ] },
    // 19
    { kicker: '7. feladat', title: 'A ferdén levágott henger', steps: [
      KARTYA('A hetedik gyakorló feladat. Egy 10 centi átmérőjű hengert egy ferde síkkal levágtunk. A megmaradt test legrövidebb alkotója 8, a leghosszabb 14 centi. a) Mekkora a térfogata? b) Mekkora a palástja? c) Mekkora szöget zár be a metsző sík az alapsíkkal?',
        7, 3, GY, undefined, 'Egy 10 cm átmérőjű egyenes körhengert egy ferde síkkal levágunk. A megmaradt test legrövidebb alkotója 8 cm, a leghosszabb 14 cm.\na) Mekkora a test térfogata?\nb) Mekkora a palástjának a területe?\nc) Mekkora szöget zár be a metsző sík az alapsíkkal?'),
    ] },
    // 20
    { kicker: '7. feladat', title: '7. megoldás: még egy ugyanilyen', steps: [
      { say: 'Erre a testre nincs képlet a függvénytáblában. De van egy trükk: végy még egy ugyanilyet, fordítsd fejjel lefelé, és illeszd rá!', show: [TR('c', F7, 'a ferdén levágott henger, rajta a megfordított párja', 460), cs('c', { mutat: ['m'] }), OTLET('két egyforma test = egy teljes henger')] },
      { say: 'Ahol az egyik 8 centis, ott a másik 14. Mindenhol 22 centi, tehát egy teljes hengert kaptál, a mienk ennek a fele.', show: sor('amber', '•', 'a teljes henger magassága: 8 + 14 = 22') },
      { say: 'a) A térfogat 5 a négyzeten pi-szer 22, és ennek a fele. Ez 25 pi-szer 11, vagyis 275 pi, körülbelül 863,9 köbcentiméter.', show: [lev('a)   V', tort('5²π · 22', 2)), lev('', '275π ≈ 863,9 cm³')] },
      { say: 'b) A palást is fele a teljes hengerének: 10 pi-szer 22 per 2, az 110 pi, körülbelül 345,6 négyzetcentiméter.', show: [lev('b)   P', tort('10π · 22', 2), '', { uj: true }), lev('', '110π ≈ 345,6 cm²')] },
      { say: 'c) A tengelymetszeten 10 centin 6 centit emelkedik a sík. A tangens 6 per 10, vagyis 0,6, a szög körülbelül 31 fok.', show: [lev('c)   tg φ', `${tort('14 − 8', 10)} = 0,6`, '', { uj: true }), lev('φ', '31,0°', '', { jel: '≈' })] },
      { say: 'Tehát a legrövidebb és a leghosszabb alkotó átlagával számolhatsz, mintha egyenes henger lenne. Ez ugyanaz a szimmetria, mint a megdöntött pohárnál a tananyagvideóban.',
        show: telj(valasz('a) ≈ <b>863,9 cm³</b>      b) ≈ <b>345,6 cm²</b>      c) ≈ <b>31°</b>')) },
    ] },
    // 21
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Mit tanultunk? Minden térbeli feladatban keresd meg azt a derékszögű háromszöget, amiben a hiányzó adat van, és rajzold le külön.', show: sor('blue', '1', 'rajzold ki külön a derékszögű háromszöget!') },
      { say: 'Összetett testnél térfogatot részenként számolsz. Felszínnél sorold fel, mi van ténylegesen a határon.', show: sor('green', '2', 'térfogat részenként;   felszín: ami tényleg a határon van') },
      { say: 'Szélsőértéknél egy változó, értelmezési tartomány, derivált, és az előjelváltás indoklása.', show: sor('purple', '3', 'szélsőérték: egy változó, tartomány, derivált, <b>indoklás</b>') },
      { say: 'Paláston futó legrövidebb útnál teríts ki. Ferde vágásnál keress szimmetriát.', show: sor('amber', '4', 'legrövidebb út: kiterítés;   ferde vágás: szimmetria') },
      { say: 'És itt is: sugár vagy átmérő, centi vagy méter? Emelt szinten is ezen megy el a legtöbb könnyű pont.', show: MERT('sugár vagy átmérő? cm vagy m? nyitott vagy zárt?') },
    ] },
    // 22
    { kicker: 'Gyakorlás', title: 'További gyakorlásra', steps: [
      { say: 'Ebben a témában sok a hivatalos feladat, a legtöbbet más videóban már megoldottuk. A nyitott tárolódobozt, 2025 májusából, két helyen találod: az a) rész a 6.1-es, a maximális térfogat a 10.3-as emelt feladatvideóban van.',
        show: sor('blue', '1', '2025. május, 7. a) (6.1-es) és 7. b) (10.3-as emelt feladatvideó) – tárolódoboz') },
      { say: 'A körszelet alapú akvárium, 2026 májusából, a 11.4-esben. A megdöntött vályú vízszintje, 2022 októberéből, a 11.6-osban.', show: sor('cyan', '2', '2026. május, 9. a) (11.4-es) – akvárium;   2022. október, 6. c) (11.6-os) – vályú') },
      { say: 'A hordókba gyűjtött csapadék és a farönkök a 7.2-es videóban.', show: sor('green', '3', '2020. október, 7. a) és 2021. május, 9. b) (7.2-es) – hordók, farönkök') },
      { say: 'Az összeöntött gyertyák a 6.8-asban, a legkisebb felszínű téglatest a 10.3-asban.', show: sor('purple', '4', '2021. október, 9. a) (6.8-as) – gyertyák;   2022. október, 8. b) (10.3-as) – téglatest') },
      { say: 'Ezek mind emelt szintű feladatvideók. Oldd meg őket újra, most már a térgeometria szemével!', show: eredmeny('Oldd meg újra: test ⟶ metszet ⟶ háromszög') },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás. Egy acél csavaranya szabályos hatszög alapú hasáb: az alapéle 10 milliméter, a magassága 8 milliméter, és a közepén 10 milliméter átmérőjű, henger alakú furat van. Az acél sűrűsége 7,8 gramm per köbcentiméter. Hány gramm egy anya, és hány darab van egy 1 kilós dobozban?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Egy acél csavaranya szabályos hatszög alapú egyenes hasáb: alapéle 10 mm, magassága 8 mm, a közepén 10 mm átmérőjű, henger alakú furattal. Az acél sűrűsége 7,8 g/cm³.\nHány gramm egy csavaranya? Hány darab van egy 1 kg-os dobozban?' } },
      { say: 'Segítség: számolj centiben! Egy anya térfogata körülbelül 1,45 köbcentiméter.', show: jegyzet('Tipp: a = 1 cm,   m = 0,8 cm,   r = 0,5 cm;   V ≈ 1,45 cm³') },
      { say: 'A következő altémában a gúla, a kúp és a csonka testek jönnek. Ügyes voltál, szia!', show: eredmeny('Megvan a hasáb és a henger emelt szinten is! 💪') },
    ] },
  ],
};
