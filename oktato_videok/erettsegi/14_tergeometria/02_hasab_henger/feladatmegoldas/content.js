// Érettségi · 14. Térgeometria · 14.2 Hasáb és henger · FELADATMEGOLDÁS (középszint)
// Hat hivatalos (OH) középszintű feladat, nyolc részfeladat: 2020. máj. 1. (2 p), 2026. máj. 17. d) (3 p), 2024. máj. 17. a), b) (3 + 5 p),
// 2022. okt. 17. a) (6 p), 2023. okt. 18. a), b) (4 + 8 p), 2025. máj. 17. c) (7 p) – összesen 38 pont, a pontozás a javítási-értékelési
// útmutatókból; két saját gyakorló feladat és házi kihívás. A tananyag példáit nem ismétli.
// Már más videóban szerepel (csak visszautalás): 2021. okt. 6. – 4.2, 2022. máj. 15. b) – 3.4, 2026. máj. 18. a) – 3.4 tananyag.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 25. Ábrák: ../abrak142.js és a közös ../../ter.js.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev: lev0 } = require('../../../../engine/elemek');
const T = require('../../ter');
const { egyben, fekvo, cso, ivelt, retegek, kv } = require('../abrak142');
// a levezetés jobb oldala ne törjön két sorba, és az egyenlőségjelek maradjanak egymás alatt
const lev = (bal, jobb, muv, o) => lev0(bal, `<span style="display:inline-block;width:0;white-space:nowrap">${jobb}</span>`, muv, o);

const telj = (e) => ({ ...e, teljes: true });
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const MERT = (html) => sor('amber', '📏', html);
const OTLET = (html) => sor('amber', '💡', html);
const TR = (id, svg, leiras, w = 540) => T.TR(id, svg, leiras, w);
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
const [cx, sx] = kv();
const szel = (r, z, i = 1) => [i * r * cx, i * r * sx, z];   // a henger szélső alkotójának pontja

// 1. feladat: téglatest
const H1 = T.teglatest(3, 2, 2.5);
const F1 = T.ter({ W: 520, hmax: 440, P: H1.P }, [T.test(H1), { t: 'lap', k: 'ab', r: true, p: ['A', 'B', 'C', 'D'], fill: 'sarga' }, { t: 'lap', k: 'ab', r: true, p: ['E', 'F', 'G', 'H'], fill: 'sarga' }, { t: 'lap', k: 'ac', r: true, p: ['A', 'B', 'F', 'E'], fill: 'zold', szin: 'green' }, { t: 'lap', k: 'bc', r: true, p: ['B', 'C', 'G', 'F'], fill: 'lila', szin: 'purple' },
  { t: 'old', a: 'A', b: 'B', nev: '3 dm', tav: -28 }, { t: 'old', a: 'B', b: 'C', nev: '2 dm', tav: -30 }, { t: 'old', a: 'A', b: 'E', nev: '2,5 dm', tav: 24 }]);
// 2. feladat: futballkapu
const H2 = T.teglatest(7.32, 1.5, 2.44);
const F2 = T.ter({ W: 600, hmax: 400, P: H2.P, tilt: 22 }, [T.test(H2, { op: 0 }), { t: 'lap', k: 'ha', r: true, p: ['D', 'C', 'G', 'H'], fill: 'kek', szin: 'blue', op: 0.45 }, { t: 'lap', k: 'ol', r: true, p: ['A', 'D', 'H', 'E'], fill: 'zold', szin: 'green' }, { t: 'lap', k: 'ol', r: true, p: ['B', 'C', 'G', 'F'], fill: 'zold', szin: 'green' }, { t: 'lap', k: 'fe', r: true, p: ['E', 'F', 'G', 'H'], fill: 'sarga' },
  { t: 'szak', a: 'A', b: 'E', szin: 'ink', w: 9 }, { t: 'szak', a: 'E', b: 'F', szin: 'ink', w: 9 }, { t: 'szak', a: 'F', b: 'B', szin: 'ink', w: 9 },
  { t: 'old', a: 'A', b: 'B', nev: '7,32 m', tav: -28 }, { t: 'old', a: 'B', b: 'C', nev: '1,5 m', tav: -28 }, { t: 'old', a: 'A', b: 'E', nev: '2,44 m', tav: 24 }]);
// 3. feladat: isler
const F3 = T.ter({ W: 520, hmax: 440 }, [T.henger(3, 0.5, { fill: 'barna', szin: 'amber', op: 0.9 }), T.henger(2.676, 4, { c: [0, 0, 0.5], fill: 'feher', szin: 'szurke', op: 0.95, takart: false }), T.henger(3, 0.5, { c: [0, 0, 4.5], fill: 'barna', szin: 'amber', op: 0.95, takart: false }),
  { t: 'szak', k: 'd', r: true, a: szel(3, 5, -1), b: szel(3, 5), szin: 'red' }, { t: 'old', k: 'd', r: true, a: szel(3, 5, -1), b: szel(3, 5), nev: '6 cm', szin: 'red', tav: 70 },
  { t: 'meret', a: szel(3, 0), b: szel(3, 5), nev: '5 cm', tav: -26 }, { t: 'old', k: 'h', r: true, a: szel(2.676, 2.5, -1), b: szel(2.676, 2.5), nev: '90 cm³ hab', tav: 1, szin: 'blue', m: 40 }, { t: 'old', k: 'h', r: true, a: szel(3, 0.5, -1), b: szel(3, 4.5, -1), nev: '4 cm', tav: 22, szin: 'blue' }]);
// 4. feladat: ceruzabél (a szál vastagítva)
const F4 = T.ter({ W: 600, hmax: 420, bb: [szel(52, 0)] }, [T.henger(10, 25, { fill: 'szurke', szin: '#43507a', op: 0.9 }), { t: 'szak', a: szel(10, 25, -1), b: szel(10, 25), szin: 'red' }, { t: 'old', a: szel(10, 25, -1), b: szel(10, 25), nev: '20 cm', szin: 'red', tav: 46 }, { t: 'old', a: szel(10, 0, -1), b: szel(10, 25, -1), nev: '25 cm', tav: 22 },
  { t: 'nyil', k: 'sz', r: true, a: szel(13, 13), b: szel(21, 13), szin: 'amber' }, { t: 'forgas', k: 'sz', r: true, c: szel(24, 12), u: [cx, sx, 0], prof: [[0.7, 0], [0.7, 27]], fill: 'szurke', op: 0.9, szin: '#43507a', w: 3, takart: false }, { t: 'old', k: 'sz', r: true, a: szel(24, 12), b: szel(51, 12), nev: 'átmérő: 2 mm', tav: 34, m: 34 }, { t: 'old', k: 'sz', r: true, a: szel(24, 12), b: szel(51, 12), nev: 'h = ?', tav: -30, szin: 'red', m: 38 }]);
// fejtörő: 1 m³-es kocka
const FF = T.ter({ W: 480, hmax: 440 }, [...retegek(6, 6, 6, ['#dbe6ff']).map((e) => ({ ...e, k: 'g', r: false })), { t: 'old', a: [0, 0, 0], b: [6, 0, 0], nev: '1 m', tav: -30, m: 40 }, { t: 'old', a: [6, 0, 0], b: [6, 6, 0], nev: '1 m', tav: -32, m: 40 }, { t: 'old', a: [0, 0, 0], b: [0, 0, 6], nev: '1 m', tav: 26, m: 40 }]);
// 5. feladat: a lyukas párna
const F5 = egyben([T.ter({ W: 540, hmax: 270, pad: 14, tilt: 26 }, [...cso(21, 9, 7), { t: 'forgas', k: 'ku', r: true, prof: [[21, 0], [21, 7]], fill: 'zold', szin: 'green', op: 0.5 }, { t: 'kor', k: 'gy', r: true, c: [0, 0, 7], sug: 21, fill: 'sarga', szin: 'amber', op: 0.95 }, { t: 'kor', c: [0, 0, 7], sug: 9, fill: '#ffffff', szin: 'blue', op: 1 },
    { t: 'kor', k: 'be', r: true, c: [0, 0, 7], sug: 9, fill: 'lila', szin: 'purple', op: 0.8, w: 7 }, { t: 'old', a: szel(21, 0), b: szel(21, 7), nev: '7 cm', tav: -20, m: 34 }]),
  T.sik({ W: 330, hmax: 260, pad: 10 }, [{ t: 'kor', c: [0, 0], sug: 21, fill: 'sarga', szin: 'amber' }, { t: 'kor', c: [0, 0], sug: 9, fill: '#ffffff', op: 1, szin: 'purple' }, { t: 'szak', a: [0, 0], b: [-14.85, 14.85], szin: 'red' }, { t: 'old', a: [-6.4, 6.4], b: [-14.85, 14.85], nev: '21', szin: 'red', tav: 18, m: 34 }, { t: 'szak', a: [0, 0], b: [9, 0], szin: 'blue' }, { t: 'old', a: [0, 0], b: [9, 0], nev: '9', szin: 'blue', tav: -18, m: 34 }])]);
// 6. feladat: a túródesszert
const iv6 = Array.from({ length: 37 }, (_, i) => [10 * Math.cos(i * Math.PI / 36), 10 + 10 * Math.sin(i * Math.PI / 36)]);
const F6 = egyben([T.ter({ W: 540, hmax: 240, pad: 12, yaw: 44 }, [...ivelt({ sz: 20, fal: 10, L: 70, yaw: 44, fill: 'barna', szin: 'amber', op: 0.6 }), { t: 'old', a: [-10, 0, 0], b: [10, 0, 0], nev: '20 mm', tav: -26, m: 32 }, { t: 'old', a: [10, 0, 0], b: [10, 70, 0], nev: '102 mm', tav: -30, m: 34 }]),
  T.sik({ W: 420, hmax: 260, pad: 12 }, [{ t: 'lap', p: [[-10, 0], [10, 0], ...iv6], fill: 'barna', szin: 'amber', op: 1 }, { t: 'kor', c: [0, 10], sug: 9, fill: '#ffffff', op: 1, szin: 'ink', w: 3 }, { t: 'szak', k: 'fel', r: true, a: [-10, 10], b: [10, 10], szin: 'red', szagg: true }, { t: 'szak', k: 'r9', r: true, a: [0, 10], b: [0, 1], szin: 'blue' }, { t: 'old', k: 'r9', r: true, a: [0, 10], b: [0, 1], nev: '9', szin: 'blue', tav: 20 },
    { t: 'tx', p: [0, 14.5], s: 'túró', m: 34 }, { t: 'old', a: [10, 0], b: [10, 10], nev: '10 mm', tav: -22, m: 34 }])]);
// 7. feladat: váza, üvegkockák
const kock = (x, y, z, k) => { const K = T.kocka(2); return { t: 'test', k, r: true, P: Object.fromEntries(Object.entries(K.P).map(([n, p]) => [n, [p[0] + x, p[1] + y, p[2] + z]])), lapok: K.lapok, fill: 'lila', szin: 'purple', w: 3, op: 0.8, atlatszo: false }; };
const F7 = T.ter({ W: 480, hmax: 480 }, [T.henger(6, 20, { k: 'v1', fill: 'viz', szin: 'cyan', w: 3, op: 0.6, takart: false }), T.henger(6, 22.12, { k: 'v2', r: true, fill: 'viz', szin: 'cyan', w: 3, op: 0.6, takart: false }),
  ...[[-3, 1, 0], [0.5, 1.5, 0], [-1, -2, 0], [1.6, -2.4, 0], [-4, -2, 0], [-0.4, -0.6, 2]].map(([x, y, z]) => kock(x, y, z, 'v2')), { t: 'forgas', prof: [[6, 0], [6, 25]], op: 0.08, nyitott: true },
  { t: 'old', a: szel(6, 0, -1), b: szel(6, 25, -1), nev: '25 cm', tav: 24 }, { t: 'old', k: 'v1', a: szel(6, 0), b: szel(6, 20), nev: '20 cm', tav: -24, szin: 'blue' }, { t: 'old', k: 'v2', r: true, a: szel(6, 0), b: szel(6, 22), nev: '22,1 cm', tav: -24, szin: 'red' }, { t: 'old', a: szel(6, 25, -1), b: szel(6, 25), nev: '12 cm', tav: 46, szin: 'red' }]);
// 8. feladat: sátor
const H8 = fekvo([[0, 0], [1.8, 0], [0.9, 1.2]], 2.2);
const F8 = egyben([T.ter({ W: 540, hmax: 250, pad: 14, P: H8.P, yaw: 34 }, [T.test(H8, { fill: 'zold', szin: 'green' }), { t: 'lap', k: 'al', r: true, p: ['A', 'B', 'C'], fill: 'sarga' }, { t: 'old', a: 'A', b: 'B', nev: '1,8 m', tav: -26, m: 34 }, { t: 'old', a: 'B', b: 'E', nev: '2,2 m', tav: -30, m: 34 }]),
  T.sik({ W: 420, hmax: 235, pad: 14, P: { A: [0, 0], B: [1.8, 0], C: [0.9, 1.2], M: [0.9, 0] } }, [{ t: 'lap', p: ['A', 'B', 'C'], fill: 'sarga' }, { t: 'szak', a: 'M', b: 'C', szin: 'red', szagg: true }, { t: 'derek', c: 'M', a: 'B', b: 'C', m: 20 }, { t: 'old', a: 'M', b: 'C', nev: '1,2', szin: 'red', tav: 20, m: 34 }, { t: 'old', a: 'M', b: 'B', nev: '0,9', tav: -20, m: 34 }, { t: 'old', k: 'sz', r: true, a: 'B', b: 'C', nev: '1,5', tav: -26, szin: 'green', m: 36 }])]);

module.exports = {
  id: 'erettsegi_14_2_hasab_henger_feladatmegoldas',
  course: 'Érettségi · 14. Térgeometria',
  lesson: 'Hasáb és henger – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most a hasábot és a hengert gyakoroljuk: hat igazi érettségi feladat jön, összesen 38 pontért, és két gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy 1 méter élű kockát 1 milliméter élű kis kockákra vágsz, és az összeset egymásra rakod egyetlen toronyba. Milyen magas lesz a torony?',
      show: [{ t: 'emojik', e: ['🧊', '🗼'], at: 0.1 }, { t: 'iras', text: '1 m³ ⟶ 1 mm-es kockák', at: 0.4 }] },
    { say: 'Tippelj! A választ a negyedik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.5 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.7 }] },
    { say: 'Lesz futballkapu hálója, sütemény, ceruzabél, lyukas párna és csokis túródesszert is.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Téglatest, futballkapu', szo: 'futballkapu' }, { html: 'Sütemény, ceruzabél', szo: 'sütemény' },
        { html: 'Lyukas párna', szo: 'párna' }, { html: 'Csokis túródesszert', szo: 'csokis' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 14. Térgeometria · 14.2', title: 'Hasáb és henger – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Téglatest felszíne', steps: [
      KARTYA('Az első feladat 2020 májusából való, 2 pontért. Egy téglatest egy csúcsból kiinduló három élének hossza 3 deciméter, 2 deciméter és 2,5 deciméter. Hány négyzetdeciméter a test felszíne?',
        1, 1, '2020. május · I. rész, 1. feladat', 2, 'Egy téglatest egy csúcsból kiinduló három élének hossza: 3 dm, 2 dm és 2,5 dm.\nHány négyzetdeciméter a test felszíne?'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: három pár lap', steps: [
      { say: 'A téglatestnek hat lapja van, páronként egyformák. Az alja és a teteje 3-szor 2, az 6.',
        show: [TR('t', F1, 'a 3 dm, 2 dm, 2,5 dm élű téglatest', 500), cs('t', { mutat: ['ab'] }), sor('amber', '1', 'alul, felül: 3 · 2 = 6')] },
      { say: 'Az eleje és a hátulja 3-szor 2,5, az 7,5.', show: [cs('t', { mutat: ['ac'] }), sor('green', '2', 'elöl, hátul: 3 · 2,5 = 7,5')] },
      { say: 'A két oldala 2-ször 2,5, az 5.', show: [cs('t', { mutat: ['bc'] }), sor('purple', '3', 'két oldalt: 2 · 2,5 = 5')] },
      { say: 'Az összeg 18,5, és mindegyikből kettő van: 37 négyzetdeciméter.', show: [lev('A', '2 · (6 + 7,5 + 5)'), lev('', '2 · 18,5'), valasz('A = <b>37 dm²</b>')] },
      { say: 'Tipikus hiba: lemarad a kétszeres, és 18,5 a válasz. Vagy a térfogatot számolják ki, ami 15 köbdeciméter. A kérdésben a mértékegység is súg: négyzetdeciméter, tehát terület.',
        show: telj(jegyzet('18,5? Csak három lap!      15 dm³? Az a térfogat!')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'A futballkapu hálója', steps: [
      KARTYA('A második 2026 májusából való, 3 pontért. Egy futballkapu szélessége 7,32 méter, magassága 2,44 méter. Felül, hátul és a két oldalon hálót rögzítenek rá. Hány négyzetméter háló kell, ha a kapu egy olyan téglatest, amelynek a harmadik éle 1,5 méter?',
        2, 1, '2026. május · II. rész, 17. d)', 3, 'Egy szabványos futballkapu szélessége 7,32 méter, magassága 2,44 méter. A futballkapukra felül, hátul és a két oldalon hálót rögzítenek az ábrának megfelelően.\nd) Hány négyzetméter területű háló szükséges egy szabványos futballkapuhoz, ha a kaput egy olyan téglatestnek tekintjük, amelynek harmadik éle 1,5 méter hosszú?'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: melyik lapon van háló?', steps: [
      { say: 'Itt nem kell mind a hat lap! Elöl jön be a labda, alul pedig a fű van. Marad négy lap.',
        show: [TR('k', F2, 'a futballkapu mint téglatest', 580), OTLET('6 lapból csak 4 kell')] },
      { say: 'Hátul: 7,32-szer 2,44.', show: [cs('k', { mutat: ['ha'] }), sor('blue', '1', 'hátul: 7,32 · 2,44 ≈ 17,86')] },
      { say: 'Felül: 7,32-szer 1,5, az 10,98.', show: [cs('k', { mutat: ['fe'] }), sor('amber', '2', 'felül: 7,32 · 1,5 = 10,98')] },
      { say: 'A két oldalán 2,44-szer 1,5, és ebből kettő van: 7,32.', show: [cs('k', { mutat: ['ol'] }), sor('green', '3', 'oldalt: 2 · 2,44 · 1,5 = 7,32')] },
      { say: 'Az összeg körülbelül 36,2 négyzetméter. A négy lap összege 2 pont, az eredmény 1 pont. Írd oda mindig, melyik lapokat számolod!',
        show: [lev('A', '17,86 + 10,98 + 7,32', '', { jel: '≈' }), telj(valasz('A ≈ <b>36,2 m²</b>')), telj(pontok('a négy lap területösszege: 2 + eredmény: 1'))] },
    ] },
    // 6
    { kicker: '3. feladat', title: 'A szolnoki habos isler', steps: [
      KARTYA('A harmadik 2024 májusából, 3 plusz 5 pont. A habos isler alja és teteje egy-egy fél centi vastag, 6 centi átmérőjű, henger alakú tésztalap. Közöttük 90 milliliter, szintén henger alakú hab van. a) Hány köbcentiméter a két tésztalap együtt? b) Hány centi a habos rész átmérője, ha a sütemény teljes magassága 5 centi?',
        3, 2, '2024. május · II. rész, 17. a), b)', '3 + 5', 'A habos isler alsó és felső része egy-egy 0,5 centiméter vastagságú, 6 cm átmérőjű henger alakú tésztalap. A két tésztalap között pedig 90 ml henger alakú hab található.\na) Hány cm³ a két tésztalap együttes térfogata?\nb) Hány cm a két tésztalap közötti, habbal kitöltött hengeres rész átmérője, ha a sütemény teljes magassága 5 cm?'),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: tészta és hab', steps: [
      { say: 'a) Az átmérő 6 centi, tehát a sugár 3. Két egyforma, lapos henger van: 2-ször 9 pi-szer 0,5, az 9 pi, körülbelül 28,3 köbcentiméter.',
        show: [TR('i', F3, 'az isler: két lapos henger, közöttük a hab', 500), cs('i', { mutat: ['d'] }), lev('a)   r', '6 : 2 = 3 cm'), lev('V', '2 · 3²π · 0,5', '2 · r²π · m'), lev('', '9π ≈ <b>28,3 cm³</b>')] },
      { say: 'b) Mennyi a hab magassága? Az 5 centiből le kell vonni a két tésztalapot, marad 4 centi. A 90 milliliter pedig pontosan 90 köbcentiméter.', show: [cs('i', { mutat: ['h'] }), lev('b)   m', '5 − 2 · 0,5 = 4 cm', '90 ml = 90 cm³', { uj: true })] },
      { say: 'A térfogat visszafelé: r négyzet pi-szer 4 egyenlő 90. Osztunk 4 pivel: r négyzet körülbelül 7,16. Gyököt vonunk, és r körülbelül 2,68.', show: [lev('r²π · 4', '90', ': 4π'), lev('r²', `${tort(90, '4π')} ≈ 7,16`, '√'), lev('r', '2,68 cm', '', { jel: '≈' })] },
      { say: 'De az átmérő a kérdés! Ez a sugár kétszerese, körülbelül 5,4 centi.', show: valasz('a) <b>28,3 cm³</b>      b) <b>5,4 cm</b>') },
      { say: 'Reális? A hab egy kicsit keskenyebb, mint a 6 centis tészta. Rendben van. Tipikus hiba: 5 centis magassággal számolnak, vagy a sugarat adják meg az átmérő helyett.',
        show: telj(pontok('a) sugár, térfogat, eredmény: 1–1      b) 4 cm, 90 cm³, egyenlet, sugár, átmérő: 1–1')) },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Ceruzabél egyetlen hengerből', steps: [
      KARTYA('A negyedik 2022 októberéből, 6 pontért. A ceruzabél készítésénél egy gép először 20 centi átmérőjű, 25 centi magas hengereket présel. Ezekből hulladék nélkül készül a 2 milliméter átmérőjű, hengeres ceruzabélszál. Hány méter hosszú szál készül egy hengerből?',
        4, 2, '2022. október · II. rész, 17. a)', 6, 'A grafitból, agyagból és koromból álló masszából egy gép először 20 cm átmérőjű, 25 cm magas hengereket présel. A még képlékeny állapotú hengerekből – hulladék keletkezése nélkül – készül a 2 mm átmérőjű hengeres ceruzabélszál.\na) Összesen hány méter hosszú ceruzabélszál készül egy hengerből?'),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: a térfogat nem változik', steps: [
      { say: 'Átgyúrnak egy hengert egy másik, vékony hengerré. Nincs hulladék, tehát a térfogat ugyanannyi marad. Ez az egyenlet kulcsa.',
        show: [TR('c', F4, 'a masszahenger és a belőle készült vékony szál', 580), cs('c', { mutat: ['sz'] }), OTLET('a két henger térfogata egyenlő')] },
      { say: 'Előbb a mértékegység és a sugár! A nagy hengeré 10 centi. A szál átmérője 2 milliméter, a sugara 1 milliméter, vagyis 0,1 centi.', show: MERT('R = 10 cm,   r = 1 mm = 0,1 cm') },
      { say: 'A nagy henger térfogata 100 pi-szer 25, az 2500 pi. A szálé 0,01 pi-szer h. Ne számold ki a pít, mert ki fog esni! Osztunk pivel: 0,01-szer h egyenlő 2500.', show: [lev('0,1² · π · h', '10² · π · 25', ': π'), lev('0,01 · h', '2500', ': 0,01')] },
      { say: 'Osztunk 0,01-dal, ez ugyanaz, mint százzal szorozni. Ebből h egyenlő 250 ezer centi. A kérdés viszont méterben van: ez 2500 méter, vagyis két és fél kilométer!', show: [lev('h', '250 000 cm', ': 100'), valasz('h = <b>2500 m</b>')] },
      { say: 'Más úton: az átmérő századrésze, tehát az alapterület tízezred része. Akkor a hossz tízezerszeres, 25 centiből 250 ezer centi. Tipikus hiba: 0,1 helyett 1-gyel vagy 2-vel számolnak, mert kimarad az átváltás.',
        show: [telj(ELL('átmérő 100-ad része   ⟶   alapterület 10 000-ed része   ⟶   hossz 10 000-szeres')), telj(pontok('R és V: 2 + r és V: 2 + egyenlet: 1 + 2500 m: 1'))] },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a milliméteres torony', steps: [
      { say: 'És itt a videó eleji kérdés! Egy 1 méteres kockát vágunk 1 milliméteres kockákra. Hány darab lesz?',
        show: [TR('f', FF, 'az 1 méter élű kocka beosztva (a valóságban 1000 × 1000 × 1000 részre)', 460), sor('blue', '1', '1 m = 1000 mm')] },
      { say: 'Egy él mentén 1000 fér el, tehát összesen 1000-szer 1000-szer 1000. Ez egymilliárd kis kocka.', show: [lev('darabszám', '1000<sup>3</sup>'), lev('', '10⁹')] },
      { say: 'Egymásra rakva a torony egymilliárd milliméter magas. Ez egymillió méter, vagyis 1000 kilométer!', show: [lev('a torony', '10⁹ mm', '1000 mm = 1 m', { uj: true }), lev('', '10⁶ m', '1000 m = 1 km'), lev('', '1000 km')] },
      { say: 'A Nemzetközi Űrállomás nagyjából 400 kilométer magasan kering. A torony jóval túlérne rajta!', show: valasz('<b>1000 km</b> magas! 🛰️') },
      { say: 'Ez is ugyanaz, mint a ceruzabél: a térfogat marad, de ha a test nagyon vékony, nagyon hosszú lesz. Ezért olyan fontos a váltószám a térfogatnál.', show: telj(jegyzet('1 m³ = 10⁹ mm³:   a térfogat váltószáma mindig köbre emelve!')) },
    ] },
    // 11
    { kicker: '5. feladat', title: 'A lyukas ülőpárna', steps: [
      KARTYA('Az ötödik 2023 októberéből, 4 plusz 8 pont. Egy ülőpárnához szivacsból 42 centi átmérőjű, 7 centi magas hengert vágnak ki, majd a közepéből egy 18 centi átmérőjű kisebb hengert. a) Mekkora a szivacsos rész térfogata? b) Mennyi szövet kell 30 párna befedéséhez, négyzetméterben, egészre kerekítve?',
        5, 3, '2023. október · II. rész, 18. a), b)', '4 + 8', 'A szivacsból először egy 42 cm átmérőjű, 7 cm magasságú körhengert vágnak ki. Ezután a henger közepéből kivágnak egy 18 cm átmérőjű kisebb körhengert. (A két henger alapkörének középpontja egybeesik.)\na) Számítsa ki a párna szivacsos részének térfogatát!\nb) Mennyi szövetre van szükség 30 párna befedéséhez? Válaszát négyzetméterben, egészre kerekítve adja meg! (A veszteségektől itt eltekintünk.)'),
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: a) rész, térfogat', steps: [
      { say: 'Először a sugarak: 42 fele 21, 18 fele 9. A párna egy nagy henger, amiből hiányzik egy kicsi.', show: [TR('p', F5, 'a lyukas párna és a felülnézete', 540), MERT('R = 21 cm,   r = 9 cm,   m = 7 cm')] },
      { say: 'A nagy henger térfogata 441 pi-szer 7, körülbelül 9698 köbcentiméter.', show: [lev('V<sub>nagy</sub>', '21² · π · 7', 'R²π · m'), lev('', '9698 cm³', '', { jel: '≈' })] },
      { say: 'A kicsié 81 pi-szer 7, körülbelül 1781.', show: [lev('V<sub>kis</sub>', '9² · π · 7', 'r²π · m', { uj: true }), lev('', '1781 cm³', '', { jel: '≈' })] },
      { say: 'A nagyból kivonjuk a kicsit. A különbség 7917 köbcentiméter, közel 8 liter.', show: [lev('V', '9698 − 1781', 'nagy − kis', { jel: '≈', uj: true }), valasz('V ≈ <b>7917 cm³</b>')] },
      { say: 'Négy lépés, négy pont. Ha 21 mínusz 9-et emeltél négyzetre, 3167-et kaptál. Az nem ez a test, hanem egy 12 centi sugarú tömör henger!', show: [telj(pontok('sugarak: 1 + nagy: 1 + kis henger: 1 + különbség: 1')), telj(jegyzet('(21 − 9)²π · 7 ≈ 3167? Előbb négyzet, aztán kivonás!'))] },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: b) rész, a szövet', steps: [
      { say: 'Milyen darabokból varrnád össze a huzatot? Fent és lent egy-egy körgyűrű. Egy ilyen területe 441 pi mínusz 81 pi, az 360 pi, a kettőé együtt 720 pi, körülbelül 2262 négyzetcentiméter.',
        show: [TR('p', F5, 'a lyukas párna és a felülnézete', 540), cs('p', { mutat: ['gy'] }), lev('2 körgyűrű', '2 · (21² − 9²)π'), lev('', '720π ≈ 2262 cm²')] },
      { say: 'Kívül körben a külső palást: 2-ször 21 pi-szer 7, az 294 pi, körülbelül 924.', show: [cs('p', { mutat: ['ku'] }), lev('külső palást', '2 · 21π · 7', '2Rπ · m', { uj: true }), lev('', '294π ≈ 924 cm²')] },
      { say: 'És a lyuk belsejét is be kell vonni! A belső palást 2-ször 9 pi-szer 7, az 126 pi, körülbelül 396.', show: [cs('p', { mutat: ['be'] }), lev('belső palást', '2 · 9π · 7', '2rπ · m', { uj: true }), lev('', '126π ≈ 396 cm²')] },
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: egy párnától harmincig', steps: [
      { say: 'Megvan mind a három rész: a két körgyűrű, a külső és a belső palást. Ezeket összeadjuk. Egy párna körülbelül 3582 négyzetcentiméter.',
        show: [TR('p2', F5, 'a lyukas párna és a felülnézete', 540), cs('p2', { mutat: ['gy', 'ku', 'be'] }), lev('egy párna', '2262 + 924 + 396', '', { jel: '≈' }), lev('', '3582 cm²')] },
      { say: '30 párna 107 460. Osztunk 10 ezerrel, mert területet váltunk: 10,7 négyzetméter, kerekítve 11.',
        show: [lev('30 párna', '30 · 3582', '', { jel: '≈', uj: true }), lev('', '107 460 cm²', ': 10 000'), lev('', '10,7 m²', '', { jel: '≈' }), valasz('<b>11 m²</b> szövet')] },
      { say: 'Tipikus hiba: kimarad a belső palást, vagy százzal osztanak tízezer helyett. A kerekítésért külön pont jár, tehát a 10,7 nem elég!', show: telj(pontok('a felszín részei: 1 + körgyűrű: 2 + két palást: 2 + egy párna: 1 + 30 párna: 1 + kerekítés: 1')) },
    ] },
    // 15
    { kicker: '6. feladat', title: 'Mennyi csoki van rajta?', steps: [
      KARTYA('A hatodik 2025 májusából, 7 pontért. Egy 18 milliméter átmérőjű, 100 milliméter hosszú túróhenger köré csokoládét dermesztenek. A kész desszert egy 20-szor 10-szer 102 milliméteres téglatest és egy 20 milliméter átmérőjű, 102 milliméter hosszú félhenger egyesítése. Hány köbcentiméter csokoládé kerül rá?',
        6, 3, '2025. május · II. rész, 17. c)', 7, 'A desszert készítésekor egy 18 mm átmérőjű, 100 mm hosszúságú lehűtött túróhenger köré csokoládébevonatot dermesztenek. A kész desszert alakja egy 20 mm × 10 mm × 102 mm méretű téglatest és egy 20 mm átmérőjű, 102 mm hosszúságú félhenger egyesítésének tekinthető.\nc) Hány cm³ csokoládé kerül egy desszertbe?'),
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: az egész mínusz a túró', steps: [
      { say: 'A csokit közvetlenül nehéz számolni. De a csoki az, ami a kész desszertből marad, ha kiveszed a túrót!',
        show: [TR('d', F6, 'a desszert és a keresztmetszete', 520), cs('d', { mutat: ['r9'] }), OTLET('csoki = kész desszert − túró')] },
      { say: 'A túró henger: a sugara 9, a hossza 100 milliméter. 8100 pi, körülbelül 25 447 köbmilliméter.', show: [lev('túró', '9² · π · 100', 'r²π · m'), lev('', '8100π ≈ 25 447 mm³')] },
      { say: 'A kész desszert alja a téglatest, 20-szor 10-szer 102, az 20 400. A teteje félhenger 10-es sugárral: fél, szorozva 100 pi-vel és 102-vel, az 5100 pi, körülbelül 16 022.', show: [cs('d', { mutat: ['fel'] }), lev('téglatest', '20 · 10 · 102 = 20 400 mm³', '', { uj: true }), lev('félhenger', '0,5 · 10²π · 102'), lev('', '5100π ≈ 16 022 mm³')] },
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás: mennyi a csokoládé?', steps: [
      { say: 'Az egész desszert a téglatest és a félhenger együtt, körülbelül 36 422 köbmilliméter.', show: [TR('d2', F6, 'a desszert és a keresztmetszete', 520), cs('d2', { mutat: ['r9', 'fel'] }), lev('egész', '20 400 + 16 022', 'téglatest + félhenger', { jel: '≈' }), lev('', '36 422 mm³')] },
      { say: 'Ebből kivonod a túrót, a 25 447-et. Marad körülbelül 10 975 köbmilliméter.', show: [lev('csoki', '36 422 − 25 447', 'egész − túró', { jel: '≈', uj: true }), lev('', '10 975 mm³', ': 1000')] },
      { say: 'Köbcentiméter a kérdés, tehát osztunk 1000-rel: körülbelül 11 köbcentiméter. Két buktató van: a félhenger előtt a fél, és a végén az ezres váltószám. Minden lépés 1 pontot ér.',
        show: [telj(valasz('≈ <b>11 cm³</b> csokoládé')), telj(pontok('sugarak: 1 + három térfogat: 3 + összeg: 1 + különbség: 1 + cm³: 1'))] },
    ] },
    // 18
    { kicker: '7. feladat', title: 'Üvegkockák a vázában', steps: [
      KARTYA('A hetedik gyakorló feladat. Egy henger alakú váza belső átmérője 12 centi, a belső magassága 25 centi. 20 centi magasan áll benne a víz. Beleteszünk 30 darab 2 centi élű, tömör üvegkockát, és a víz ellepi őket. a) Milyen magasra emelkedik a víz? b) Legfeljebb hány ilyen kockát tehetünk az eredeti vízbe, hogy ne folyjon ki?',
        7, 2, GY, undefined, 'Egy henger alakú váza belső átmérője 12 cm, belső magassága 25 cm. A vázában 20 cm magasan áll a víz. Beleteszünk 30 darab 2 cm élű, tömör üvegkockát, amelyeket a víz ellep.\na) Milyen magasan áll ekkor a víz?\nb) Legfeljebb hány ilyen kockát tehetünk a 20 cm magasan álló vízbe, hogy a víz ne folyjon ki?'),
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: a kiszorított víz', steps: [
      { say: 'A kockák helyet foglalnak a vízben, és pontosan ennyi víz kerül feljebb. A megemelkedett rész egy lapos henger, a térfogata a kockák térfogata.',
        show: [TR('v', F7, 'a váza a vízzel', 460), OTLET('emelkedés: egy lapos vízhenger')] },
      { say: '30-szor 2 a köbön, az 240 köbcentiméter. Az alapterület 36 pi, körülbelül 113,1.', show: [lev('30 kocka', '30 · 2³ = 240 cm³'), lev('T', '6²π = 36π', 'r²π'), lev('', '113,1 cm²', '', { jel: '≈' })] },
      { say: 'a) A lapos henger térfogata 36 pi szorozva x-szel, ez egyenlő 240-nel. Osztunk 36 pivel: az emelkedés körülbelül 2,1 centi. A víz tehát 22,1 centi magasan áll.', show: [cs('v', { rejt: ['v1'], mutat: ['v2'] }), lev('a)   36π · x', '240', ': 36π', { uj: true }), lev('x', `${tort(240, '36π')} ≈ 2,1 cm`), lev('vízszint', '20 + 2,1 = 22,1 cm', '', { jel: '≈' })] },
      { say: 'b) A víz fölött 5 centi üres hely van. Ennek a térfogata 36 pi-szer 5, körülbelül 565,5 köbcentiméter. Osztva 8-cal 70,7.', show: [lev('b)   üres hely', '36π · 5', '25 − 20 = 5 cm', { uj: true }), lev('', '565,5 cm³', '', { jel: '≈' }), lev('darabszám', '565,5 : 8 ≈ 70,7', 'egy kocka: 8 cm³')] },
      { say: 'Itt lefelé kerekítünk, mert a 71. kockánál már kifolyna. Legfeljebb 70 kocka. Ennyi el is fér a víz alatt: ez csak 560 köbcentiméter a 25 centis vázában.', show: [telj(valasz('a) ≈ <b>22,1 cm</b>      b) legfeljebb <b>70</b> kocka')), telj(jegyzet('„Legfeljebb hány fér?” ⟶ mindig lefelé kerekíts!'))] },
    ] },
    // 20
    { kicker: '8. feladat', title: 'A sátor', steps: [
      KARTYA('A nyolcadik is gyakorló feladat. Egy sátor olyan egyenes hasáb, amelynek az alaplapja egyenlő szárú háromszög. A bejárata 1,8 méter széles és 1,2 méter magas, a sátor 2,2 méter hosszú. a) Hány köbméter a légtere? b) Hány négyzetméter anyag kell hozzá, ha a padlója is ebből készül?',
        8, 3, GY, undefined, 'Egy sátor olyan háromszög alapú egyenes hasáb, amelynek a bejárata egyenlő szárú háromszög: 1,8 m széles és 1,2 m magas. A sátor 2,2 m hosszú.\na) Hány m³ a sátor légtere?\nb) Hány m² anyag kell hozzá, ha elöl és hátul is zárható, és a padlója is ebből az anyagból készül?'),
    ] },
    // 21
    { kicker: '8. feladat', title: '8. megoldás: fekvő hasáb', steps: [
      { say: 'Ez egy fekvő hasáb. Az alaplapja a bejárat háromszöge, a magassága a sátor hossza.', show: [TR('s', F8, 'a sátor és a bejárat háromszöge', 540), cs('s', { mutat: ['al'] }), OTLET('alaplap: a bejárat háromszöge')] },
      { say: 'a) A háromszög területe 1,8-szer 1,2 per 2, az 1,08. Szorozva 2,2-del körülbelül 2,38 köbméter.', show: [lev('a)   T', tort('1,8 · 1,2', 2), 'alap · magasság : 2'), lev('', '1,08 m²'), lev('V', '1,08 · 2,2', 'T · hossz', { uj: true }), valasz('a) V ≈ <b>2,38 m³</b>')] },
    ] },
    // 22
    { kicker: '8. feladat', title: '8. megoldás: mennyi anyag kell?', steps: [
      { say: 'b) A ferde lapokhoz kell a háromszög szára. A magasság felezi az alapot, így a derékszögű háromszög befogói 0,9 és 1,2. A négyzetösszeg 0,81 plusz 1,44, az 2,25. A szár 1,5 méter.', show: [TR('s2', F8, 'a sátor és a bejárat háromszöge', 540), cs('s2', { mutat: ['al', 'sz'] }), lev('b)   szár²', '0,9² + 1,2²', 'Pitagorasz-tétel'), lev('', '0,81 + 1,44'), lev('', '2,25', '√'), lev('szár', '1,5 m')] },
      { say: 'A felszín két háromszög, meg a palást: a kerület 4,8, szorozva 2,2-del. Összesen 2,16 plusz 10,56, az 12,72 négyzetméter.', show: [lev('k', '1,8 + 2 · 1,5 = 4,8 m', '', { uj: true }), lev('A', '2T + k · m'), lev('', '2 · 1,08 + 4,8 · 2,2'), lev('', '2,16 + 10,56')] },
      { say: 'A tipikus hiba: a ferde lapnál a sátor 1,2 méteres magasságával számolnak a szár helyett. A ferde oldal mindig hosszabb!', show: [telj(valasz('a) ≈ <b>2,38 m³</b>      b) <b>12,72 m²</b>')), telj(jegyzet('ferde lap: a szár (1,5 m) kell, nem a magasság (1,2 m)!'))] },
    ] },
    // 23
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Mit tanultunk? Az első mozdulat: írd ki a sugarat, és hozd közös mértékegységre az adatokat.', show: MERT('először: sugár az átmérőből, közös mértékegység') },
      { say: 'Felszínnél sorold fel, milyen darabokból áll a test. Van-e teteje, van-e benne lyuk?', show: sor('green', '1', 'felszín: sorold fel a lapokat! (kapu: 4 lap, párna: belső palást is)') },
      { say: 'Lyukas vagy bevont testnél: az egész mínusz a hiányzó rész.', show: sor('purple', '2', 'térfogat: egész − hiányzó rész') },
      { say: 'Átgyúrásnál, átöntésnél a térfogat marad ugyanaz. A pít ne számold ki, mert kiesik.', show: sor('blue', '3', 'átformálás: a két térfogat egyenlő, a π kiesik') },
      { say: 'A végén nézd meg: a kért mértékegységben, a kért kerekítéssel válaszoltál? Sugár a kérdés, vagy átmérő?', show: sor('red', '4', 'a végén: mértékegység, kerekítés, sugár vagy átmérő?') },
    ] },
    // 24
    { kicker: 'Gyakorlás', title: 'További gyakorlásra', steps: [
      { say: 'Van még néhány hivatalos feladat ebben a témában, amit más videóban már megoldottunk. 2021 októberében egy téglatesttel egyenlő térfogatú kocka élét kérdezték: ezt a 4.2-es feladatvideóban találod.',
        show: sor('blue', '1', '2021. október, 6. (kocka éle, 2 p) – a 4.2-es feladatvideóban') },
      { say: '2022 májusában egy doboz űrtartalma volt a kérdés, ez a 3.4-es feladatvideóban van.', show: sor('green', '2', '2022. május, 15. b) (doboz űrtartalma, 3 p) – a 3.4-es feladatvideóban') },
      { say: '2026 májusában pedig egy kézipoggyász térfogata literben, ez a 3.4-es tananyagvideó példája.', show: sor('purple', '3', '2026. május, 18. a) (poggyász térfogata, 2 p) – a 3.4-es tananyagvideóban') },
      { say: 'Azokat a feladatokat, ahol a henger kúppal vagy gömbbel együtt szerepel, vagy két hasonló testet hasonlítunk össze, a 14.4-es videóban oldjuk meg.', show: sor('amber', '→', 'henger kúppal, gömbbel, hasonló hengerek: a 14.4-es feladatvideóban') },
      { say: 'Ezeket is próbáld meg önállóan, óra mellett! Egy pontra nagyjából másfél-két perced van a vizsgán.', show: eredmeny('Másfél-két perc jut egy pontra ⏱️') },
    ] },
    // 25
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hat érettségi feladat, 38 pont! Jöjjön a házi kihívás. Egy 5 méter hosszú betoncső külső átmérője 60 centi, a fala 10 centi vastag. A beton sűrűsége 2400 kilogramm per köbméter. Hány ilyen csövet vihet egyszerre egy 5 tonna teherbírású teherautó?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Egy 5 m hosszú betoncső külső átmérője 60 cm, a fala 10 cm vastag. A beton sűrűsége 2400 kg/m³.\nLegfeljebb hány ilyen csövet vihet egyszerre egy 5 tonna teherbírású teherautó?' } },
      { say: 'Segítség: válts méterre, és a belső sugárnál vond le a falvastagságot. Ha egy csőre 1,9 tonna körül kapsz, jó úton jársz.', show: jegyzet('Tipp: R = 0,3 m,   r = 0,2 m;   egy cső kb. 1,9 tonna') },
      { say: 'A következő altémában a gúla és a kúp jön. Ügyes voltál, szia!', show: eredmeny('Megvan a hasáb és a henger! 💪') },
    ] },
  ],
};
