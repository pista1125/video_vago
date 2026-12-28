// Érettségi · 14. Térgeometria · 14.3 Gúla, kúp és csonka testek · FELADATMEGOLDÁS (középszint)
// Öt hivatalos (OH) középszintű feladat: 2024. máj. 7. (3 p), 2021. okt. 14. a) (5 p), 2026. okt. 16. d) (6 p), 2023. máj. 17. c) (4 p), 2024. okt. 18. c) (5 p)
// – összesen 23 pont, a pontozás a javítási-értékelési útmutatókból; három saját gyakorló feladat és házi kihívás. A tananyag példáit nem ismétli.
// A 14.4 dolgozza fel: 2021. okt. 14. b), 2022. máj. 17. a)–b), 2020. okt. 18. b).
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. Ábrák: ../abrak143.js és a közös ../../ter.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev: lev0 } = require('../../../../engine/elemek');
const T = require('../../ter');
const { alatta, gula4, kupA, csonkaA, dh, trap } = require('../abrak143');
// a levezetés jobb oldala ne törjön két sorba, és az egyenlőségjelek maradjanak egymás alatt
const lev = (bal, jobb, muv, o) => lev0(bal, `<span style="display:inline-block;width:0;white-space:nowrap">${jobb}</span>`, muv, o);

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const mo = 'm<sub>o</sub>';
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const ME = (html) => sor('green', '✓', 'Mértékegység: ' + html);
const OTLET = (html) => sor('amber', '💡', html);
const TR = (id, svg, leiras, w) => T.TR(id, svg, leiras, w);
const KARTYA = (say, n, szint, forras, pont, html, abra) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [...(abra ? [abra, feladat(n, szint, forras, pont, html)] : [telj(feladat(n, szint, forras, pont, html))]), telj({ ...SZUNET().show, eltunik: true })] });

// 1. hatszög alapú gúla
const X1 = T.szabalyosGula(6, 3, 5.5), h6 = ['A', 'B', 'C', 'D', 'E', 'F'];
const F1 = T.ter({ W: 460, hmax: 400, P: X1.P, tilt: 24 }, [T.test(X1), { t: 'lap', k: 'al', r: true, p: h6, fill: 'sarga', op: 0.5, szin: false },
  ...h6.map((p, i) => ({ t: 'szak', k: 'ae', r: true, a: p, b: h6[(i + 1) % 6], szin: 'green', w: 9 })), ...h6.map((p) => ({ t: 'szak', k: 'oe', r: true, a: p, b: 'S', szin: 'red', w: 7 })),
  ...h6.map((p) => ({ t: 'pont', k: 'cs', r: true, p, pr: 11, szin: 'purple' })), { t: 'pont', k: 'cs', r: true, p: 'S', pr: 11, szin: 'purple' }]);
// 2. gúla: a = 66, m = 56
const F2 = gula4(66, 56, { f: ['33', '56', ''], a: '66', fo: { tv: 20, dv: [8, 0] }, o: { W: 460, hmax: 300 } });
const F2s = dh(33, 56, { b: '33', m: '56', c: '65', q: 'c', p: ['O', 'F', 'S'], o: { W: 250, hmax: 225 } });
// 3. sátor: r = 3, m = 4, a = 5
const F3 = kupA(3, 4, { h: ['3', '4', '5'], d: '6 m', dt: 84, ho: { tv: 24, dv: [18, 0] }, o: { W: 500, hmax: 480 } });
// 4. a trapéz a koordináta-rendszerben, majd a forgástest (tengelye az x tengely)
const F4 = T.sik({ W: 500, hmax: 300, pad: 20, P: { O: [0, 0], A: [8, 0], B: [0, 6], C: [0, 3], D: [4, 3], E: [4, 0] } }, [
  { t: 'nyil', a: [-1.2, 0], b: [9.6, 0], szin: 'szurke', w: 4 }, { t: 'nyil', a: [0, -1], b: [0, 7.2], szin: 'szurke', w: 4 }, { t: 'szak', a: 'A', b: 'B', szin: 'szurke', w: 4 },
  { t: 'lap', k: 'tr', r: true, p: ['O', 'A', 'D', 'C'], fill: 'sarga', op: 0.8 }, { t: 'szak', k: 'ket', r: true, a: 'E', b: 'D', szin: 'red', w: 5, szagg: true },
  { t: 'pont', p: 'A', nev: 'A(8; 0)', d: 'l' }, { t: 'pont', p: 'B', nev: 'B(0; 6)', d: 'b' }, { t: 'pont', p: 'O', nev: 'O', d: 'lb' }, { t: 'pont', p: 'C', nev: 'C(0; 3)', d: 'b' }, { t: 'pont', k: 'tr', r: true, p: 'D', nev: 'D(4; 3)', d: 'fj', dd: 34 }]);
const F4t = T.ter({ W: 500, hmax: 250, yaw: 20, tilt: 10, P: { O: [0, 0, 0], E: [4, 0, 0], A: [8, 0, 0], C: [0, 0, 3], D: [4, 0, 3] } }, [{ t: 'forgas', u: [1, 0, 0], prof: [[3, 0], [3, 4], [0, 8]], fill: 'kek' },
  { t: 'szak', a: 'O', b: 'A', szin: 'szurke', w: 4 }, { t: 'szak', k: 'm', a: 'O', b: 'E', szin: 'purple', w: 6 }, { t: 'szak', k: 'm', a: 'E', b: 'A', szin: 'red', w: 6 }, { t: 'szak', k: 'm', a: 'E', b: 'D', szin: 'green', w: 6 },
  { t: 'old', k: 'm', a: 'O', b: 'E', nev: '4', tav: -24, szin: 'purple' }, { t: 'old', k: 'm', a: 'E', b: 'A', nev: '4', tav: -24, szin: 'red', d: [-14, 0] }, { t: 'old', k: 'm', a: 'E', b: 'D', nev: '3', tav: 22, szin: 'green' }]);
// a fejtörő: félkör
const FF = T.sik({ W: 460, hmax: 270, pad: 20 }, [{ t: 'cikk', c: [0, 0], sug: 10, t1: 180, t2: 360, fill: 'kek', szin: 'blue', op: 0.35, w: 4 }, { t: 'iv', k: 'i', r: true, c: [0, 0], sug: 10, t1: 180, t2: 360, szin: 'green', w: 9 },
  { t: 'old', a: [0, 0], b: [10, 0], nev: 'R', tav: 24, szin: 'red' }, { t: 'pont', p: [0, 0], pr: 6 }, { t: 'tx', k: 'i', r: true, p: [0, -7.6], s: 'Rπ', szin: 'green', m: 42 }]);
const FFh = T.sik({ W: 360, hmax: 320, pad: 20, P: { A: [-5, 8.66], B: [5, 8.66], S: [0, 0], O: [0, 8.66] } }, [{ t: 'lap', p: ['A', 'B', 'S'], fill: 'sarga', szin: 'blue', op: 0.6 }, { t: 'szog', k: 'sz', r: true, c: 'S', a: 'B', b: 'A', nev: '60°', iv: 62, ld: 28, m: 36 },
  { t: 'old', a: 'A', b: 'S', nev: 'R', tav: -26, szin: 'red' }, { t: 'old', a: 'B', b: 'S', nev: 'R', tav: 26, szin: 'red' }, { t: 'old', k: 'at', r: true, a: 'A', b: 'B', nev: '2r = R', tav: 26, szin: 'green' }]);
// 5. papírtölcsér: R = 12, 240° → r = 8, m = √80
const F5 = T.sik({ W: 360, hmax: 235, pad: 20 }, [{ t: 'cikk', c: [0, 0], sug: 12, t1: -210, t2: 30, fill: 'kek', szin: 'blue', op: 0.35, w: 4 }, ...[1, -1].map((e) => ({ t: 'szog', c: [0, 0], a: [0, -12], b: [e * 10.392, 6], iv: 44 })), { t: 'tx', p: [0, -6.4], s: '240°', szin: 'amber', m: 40 }, { t: 'old', a: [0, 0], b: [10.392, 6], nev: '12', tav: 24, szin: 'red' }]);
const m5 = Math.sqrt(80);
const F5k = T.ter({ W: 340, hmax: 260, yaw: 0, P: { O: [0, 0, m5], V: [8, 0, m5], S: [0, 0, 0] } }, [{ t: 'forgas', prof: [[0, 0], [8, m5]], nyitott: true, op: 0.25 }, { t: 'lap', k: 'h', r: true, p: ['O', 'V', 'S'], fill: 'sarga', szin: false, op: 0.8 },
  { t: 'szog', k: 'sz', r: true, c: 'V', a: 'O', b: 'S', nev: 'α', iv: 50, ld: 22, m: 36 }, { t: 'szak', k: 'h', r: true, a: 'O', b: 'V', szin: 'green', w: 6 }, { t: 'szak', k: 'h', r: true, a: 'V', b: 'S', szin: 'red', w: 6 }, { t: 'szak', k: 'h', r: true, a: 'O', b: 'S', szin: 'purple', w: 6 },
  { t: 'old', k: 'h', r: true, a: 'O', b: 'V', nev: '8', tav: 24, szin: 'green' }, { t: 'old', k: 'h', r: true, a: 'V', b: 'S', nev: '12', tav: 26, szin: 'red' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'S', nev: 'm', tav: -24, szin: 'purple' }]);
// 6. húrtrapéz: 24, 12, 12, 12
const s108 = Math.sqrt(108);
const F6 = trap(12, 6, s108, { d: '6', m: 'm', a: '12', R: '12', r: '6', o: { W: 420, hmax: 240 } });
const F6t = csonkaA(12, 6, s108, { s: ['12', '6'], s1: 40, m: 'm', o: { W: 420, hmax: 290 } });
// 7. virágláda: lent 30, fent 50, mélység 24
const q = (a, z) => [[-a, -a, z], [a, -a, z], [a, a, z], [-a, a, z]], NN = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], P7 = Object.fromEntries([...q(15, 0), ...q(25, 24)].map((p, i) => [NN[i], p]));
const X7 = { P: P7, lapok: [['A', 'B', 'C', 'D'], ['E', 'F', 'G', 'H'], ['A', 'B', 'F', 'E'], ['B', 'C', 'G', 'F'], ['C', 'D', 'H', 'G'], ['D', 'A', 'E', 'H']] };
const F7 = T.ter({ W: 460, hmax: 300, P: P7 }, [T.test(X7, { fill: 'barna', szin: '#8a5a2b', op: 0.45 }), { t: 'lap', p: ['E', 'F', 'G', 'H'], fill: '#0f1b3d', op: 0.1, szin: false }, { t: 'old', a: 'A', b: 'B', nev: '30', tav: -28 }, { t: 'old', a: 'E', b: 'F', nev: '50', tav: 24, d: [70, 4] },
  { t: 'szak', k: 'mo', r: true, a: [15, 0, 0], b: [25, 0, 24], szin: 'red', w: 7 }, { t: 'old', k: 'mo', r: true, a: [15, 0, 0], b: [25, 0, 24], nev: mo, tav: -30, d: [36, 6], szin: 'red' }]);
const F7s = T.sik({ W: 440, hmax: 220, pad: 20, P: { A: [-15, 0], B: [15, 0], C: [25, 24], D: [-25, 24], Q: [15, 24] } }, [{ t: 'lap', p: ['A', 'B', 'C', 'D'], fill: 'barna', szin: '#8a5a2b', op: 0.4 }, { t: 'lap', k: 'h', r: true, p: ['Q', 'C', 'B'], fill: 'sarga', szin: false, op: 0.9 },
  { t: 'szak', k: 'h', r: true, a: 'B', b: 'Q', szin: 'purple', w: 6 }, { t: 'szak', k: 'h', r: true, a: 'Q', b: 'C', szin: 'green', w: 6 }, { t: 'szak', k: 'h', r: true, a: 'B', b: 'C', szin: 'red', w: 6 }, { t: 'old', k: 'h', r: true, a: 'B', b: 'Q', nev: '24', tav: 24, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'Q', b: 'C', nev: '10', tav: 24, szin: 'green' }, { t: 'old', k: 'h', r: true, a: 'B', b: 'C', nev: '26', tav: -26, szin: 'red' }, { t: 'old', a: 'A', b: 'B', nev: '30', tav: -24 }]);
// 8. Badacsony: a rajz magasságban nyújtott vázlat
const F8 = csonkaA(1.75, 0.6, 0.9, { s: ['R', '0,6 km'], s1: 46, m: '330 m', md: [0, 22], o: { W: 560, hmax: 420 }, t: { fill: 'zold', szin: 'green' } });

module.exports = alatta({
  id: 'erettsegi_14_3_gula_kup_feladatmegoldas',
  course: 'Érettségi · 14. Térgeometria',
  lesson: 'Gúla, kúp, csonka testek – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most a gúlát, a kúpot és a csonka testeket gyakoroljuk: öt igazi érettségi feladat jön, összesen 23 pontért, és három gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Fogsz egy félkör alakú papírlapot, és tölcsért ragasztasz belőle. Mekkora szögben nyílik a tölcsér, ha oldalról nézed?',
      show: [{ t: 'emojik', e: ['📄', '🍦'], at: 0.1 }, { t: 'iras', text: 'félkörből tölcsér: hány fok?', at: 0.6 }] },
    { say: 'A választ a negyedik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz gúla felszíne, sátor és tölcsér, forgatás a koordináta-rendszerben, és a végén egy igazi hegy térfogata.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Gúla részei, felszíne', szo: 'gúla' }, { html: 'Sátor, tölcsér', szo: 'sátor' },
        { html: 'Forgástestek', szo: 'forgatás' }, { html: 'Csonka testek', szo: 'hegy' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 14. Térgeometria · 14.3', title: 'Gúla, kúp, csonka testek – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Egy gúla csúcsai, lapjai, élei', steps: [
      KARTYA('Az első feladat 2024 májusából való, 3 pontért. Hány csúcsa, hány lapja és hány éle van egy hatszög alapú gúlának?',
        1, 1, '2024. május · I. rész, 7. feladat', 3, 'Hány csúcsa, hány lapja és hány éle van egy hatszög alapú gúlának?'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: számolj rendszerezve!', steps: [
      { say: 'Rajzold le vázlatosan, és számolj külön lent, és külön fent!', show: [TR('g', F1, 'hatszög alapú gúla', 500), OTLET('külön az alap, külön a csúcs')] },
      { say: 'Csúcsok: hat az alaplapon, és még egy fent. Összesen 7.', show: [cs('g', { mutat: ['cs'] }), sor('purple', '1', 'csúcsok: 6 + 1 = 7')] },
      { say: 'Lapok: egy alaplap és hat oldallap. Összesen szintén 7.', show: [cs('g', { rejt: ['cs'], mutat: ['al'] }), sor('amber', '2', 'lapok: 1 + 6 = 7')] },
      { say: 'Élek: hat alapél és hat oldalél. Összesen 12.', show: [cs('g', { mutat: ['ae', 'oe'] }), sor('green', '3', 'élek: 6 + 6 = 12')] },
      { say: 'Mindegyik jó válasz 1 pont. Ellenőrzés Euler tételével: csúcsok plusz lapok mínusz élek, 7 plusz 7 mínusz 12, az 2. Ennyinek kell lennie.',
        show: [telj(valasz('<b>7</b> csúcs,   <b>7</b> lap,   <b>12</b> él')), telj(ELL('csúcs + lap − él = 7 + 7 − 12 = 2'))] },
      { say: 'A tipikus hiba: az alaplapot vagy az alapéleket kifelejtik. Az alaplap is lap!', show: telj(jegyzet('Az alaplap is lap, az alapél is él!')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Egy nagy gúla felszíne', steps: [
      KARTYA('A második 2021 októberéből, 5 pontért. Egy négyzet alapú szabályos gúla alapélének hossza 66, a gúla magassága 56 centi. Számítsd ki a gúla felszínét!',
        2, 2, '2021. október · II. rész, 14. a)', 5, 'Egy négyzet alapú szabályos gúla alapélének hossza 66 cm, a gúla magassága 56 cm.\na) Számítsa ki a gúla felszínét!'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: előbb az oldallap magassága', steps: [
      { say: 'A felszínhez az oldallapok területe kell, ahhoz pedig az oldallap magassága. Ezt még nem ismered.', show: [TR('g', F2, 'gúla, alapéle 66, magassága 56', 460), OTLET(`hiányzik: ${mo}`)] },
      { say: 'Keresd a derékszögű háromszöget! A befogói a magasság, 56, és az alapél fele, 33.', show: [cs('g', { mutat: ['mag', 'f', 'F'] }), TR('s', F2s, 'derékszögű háromszög, befogói 33 és 56', 460), sor('amber', '•', 'befogók: 56 és 66 : 2 = 33')] },
      { say: 'Az átfogó négyzete 33 a négyzeten plusz 56 a négyzeten, az 4225. A gyöke 65 centi.', show: [cs('s', { rejt: ['q'], mutat: ['v'] }), lev(`${mo}²`, `${N(33)} + ${N(56)}`, 'Pitagorasz-tétel'), lev('', '1089 + 3136'), lev('', '4225', '√'), lev(mo, '65 cm')] },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: a felszín', steps: [
      { say: 'Most már megvan az oldallap magassága. Egy oldallap területe 66-szor 65 per 2, az 2145 négyzetcenti.', show: [TR('g2', F2, 'gúla, alapéle 66, magassága 56', 460), cs('g2', { mutat: ['mag', 'f', 'F'] }), sor('amber', '•', `${mo} = 65 cm`), lev('egy oldallap', `${tort('66 · 65', 2)}`, 'háromszög'), lev('', '2145 cm²')] },
      { say: 'A felszín 66 a négyzeten plusz 4-szer 2145. Ez 4356 plusz 8580, az 12 936 négyzetcenti.', show: [lev('A', `${N(66)} + 4 · 2145`, 'alaplap + 4 oldallap', { uj: true }), lev('', '4356 + 8580'), valasz('A = <b>12 936 cm²</b>')] },
      { say: 'Az oldallap magassága 2 pont, egy oldallap területe 1, a felszín 2 pont. A tipikus hiba: a 33 helyett 66-tal írják fel a Pitagorasz-tételt. A magasság a négyzet közepébe érkezik!',
        show: [telj(pontok(`${mo}: 2 + egy oldallap: 1 + felszín: 2`)), telj(jegyzet('A befogó az alapél <b>fele</b>, mert a magasság talppontja középen van!'))] },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Vászon a sátorhoz', steps: [
      KARTYA('A harmadik gyakorló feladat. Egy kúp alakú indiánsátor alapkörének átmérője 6, a magassága 4 méter. a) Hány négyzetméter vászon kell hozzá, ha a varrás miatt 10 százalékkal többet kell venni? Alja nincs a sátornak. b) Hány köbméter levegő van a sátorban?',
        3, 2, GY, undefined, 'Egy forgáskúp alakú indiánsátor alapkörének átmérője 6 m, magassága 4 m. A sátornak nincs alja.\na) Hány négyzetméter vásznat kell venni, ha a varrás miatt 10%-kal több kell a sátor palástjának területénél?\nb) Hány köbméter levegő van a sátorban?'),
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: csak a palást kell', steps: [
      { say: 'Átmérőt adtak meg, a sugár tehát 3 méter. A sátornak nincs alja, ezért csak a palást kell, ahhoz pedig az alkotó.', show: [TR('k', F3, 'kúp alakú sátor, átmérője 6, magassága 4 méter', 480), OTLET('r = 6 : 2 = 3 m,   kell: a')] },
      { say: 'Az alkotó négyzete 9 plusz 16, az 25. Az alkotó 5 méter.', show: [cs('k', { mutat: ['h'] }), lev(N('a'), `${N(3)} + ${N(4)} = 25`, '√'), lev('a', '5 m')] },
      { say: 'A palást r pí a, tehát 15 pí, körülbelül 47,1 négyzetméter.', show: [lev('palást', '3 · π · 5', 'rπa', { uj: true }), lev('', '15π ≈ 47,1 m²', '· 1,1')] },
      { say: '10 százalékkal több: szorozd meg 1,1-del! 51,8 négyzetméter.', show: valasz('a) ≈ <b>51,8 m²</b>') },
      { say: 'A térfogat 9 pí-szer 4 per 3, az 12 pí, körülbelül 37,7 köbméter.', show: [lev('V', tort(`${N(3)}π · 4`, 3), tort(`${N('r')}π · m`, 3), { uj: true }), lev('', '12π'), valasz('b) ≈ <b>37,7 m³</b>')] },
      { say: 'A tipikus hiba: a 6-ot sugárnak nézik, vagy hozzáadják a talaj területét is.', show: telj(jegyzet('Sugár vagy átmérő?   Van alja vagy nincs?   Mindig ezzel kezdd!')) },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Forgatás a koordináta-rendszerben', steps: [
      KARTYA('A negyedik egészen friss, 2026 októberéből való, 6 pontért. Az ABO háromszög csúcsai A 8; 0, B 0; 6 és az origó. A C 0; 3 ponton át párhuzamost húzunk az x tengellyel, ez az AB szakaszt D-ben metszi. Az OADC derékszögű trapézt megforgatjuk az x tengely körül. Mekkora a kapott test térfogata?',
        4, 2, '2026. október · II. rész, 16. d)', 6, `Az ABO háromszög csúcsai a koordináta-rendszerben: ${'A(8; 0)'}, ${'B(0; 6)'}, az O csúcs pedig az origó. […]\nA ${'C(0; 3)'} ponton keresztül párhuzamost húzunk az x tengellyel. Ez az egyenes az AB szakaszt a D pontban metszi. Az OADC derékszögű trapézt megforgatjuk az x tengely körül.\nd) Számítsa ki az így kapott forgástest térfogatát!`),
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: milyen test keletkezik?', steps: [
      { say: 'Rajzold le a trapézt! A CD párhuzamos az OA-val, és a C az OB felezőpontja. Ezért CD középvonal, a hossza 8 fele, 4.',
        show: [TR('s', F4, 'az ABO háromszög a koordináta-rendszerben, C(0; 3)', 500), cs('s', { mutat: ['tr'] }), sor('blue', '1', 'CD középvonal: 8 : 2 = 4')] },
      { say: 'Az x tengely körül forog! A CD szakasz 3 távolságra marad a tengelytől: ez egy hengert ad. A DA ferde szakasz egy kúpot.',
        show: [cs('s', { mutat: ['ket'] }), TR('t', F4t, 'a forgástest: henger és kúp közös tengellyel', 500), OTLET('henger + kúp, közös sugár: 3')] },
      { say: 'A henger sugara 3, a magassága 4. A térfogata 9-szer 4 pí, az 36 pí.', show: [lev('V<sub>henger</sub>', `${N(3)}π · 4`, `${N('r')}π · m`), lev('', '36π')] },
      { say: 'A kúp magassága 8 mínusz 4, szintén 4. A térfogata 9-szer 4 pí per 3, az 12 pí.', show: [lev('V<sub>kúp</sub>', tort(`${N(3)}π · 4`, 3), 'm = 8 − 4 = 4', { uj: true }), lev('', '12π')] },
      { say: 'Összesen 48 pí, körülbelül 151 térfogategység.', show: [lev('V', '36π + 12π = 48π', '', { uj: true }), valasz('V ≈ <b>151</b>')] },
      { say: 'Hat lépés, hat pont: a test felismerése, a középvonal, a két térfogat a magasságokkal, és az összeg. A tipikus hiba: csonka kúpnak nézik, mert trapéz forog. Az csak akkor jönne ki, ha a merőleges szár körül forgatnád!',
        show: telj(jegyzet('Trapéz, de nem csonka kúp: a <b>hosszabb alapja</b> körül forog!')) },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: tölcsér félkörből', steps: [
      { say: 'És itt a videó eleji kérdés! A félkör sugara legyen R. Amikor összeragasztod, ez lesz a kúp alkotója.', show: [TR('f', FF, 'félkör alakú papírlap, sugara R', 440), sor('red', '1', 'alkotó: a = R')] },
      { say: 'A félkör íve R pí. Ez veszi körül a kúp nyílását, tehát 2 r pí egyenlő R pí.', show: [cs('f', { mutat: ['i'] }), lev('2rπ', 'Rπ', ': π')] },
      { say: 'Osztunk pível. A nyílás átmérője, a 2 r, éppen R.', show: lev('2r', 'R', 'a nyílás átmérője') },
      { say: 'Oldalról nézve a tölcsér egy háromszög. Két szára R, az alapja is R. Ez szabályos háromszög!', show: [TR('h', FFh, 'a tölcsér tengelymetszete: háromszög', 440), cs('h', { mutat: ['at'] }), sor('purple', '2', 'mindhárom oldal R: szabályos')] },
      { say: 'A tölcsér tehát pontosan 60 fokos szögben nyílik, és ez a papír méretétől nem függ.', show: [cs('h', { mutat: ['sz'] }), valasz('<b>60°</b>, bármekkora a papír')] },
    ] },
    // 12
    { kicker: '5. feladat', title: 'Papírtölcsér szörpnek', steps: [
      KARTYA('Az ötödik gyakorló feladat. Egy 12 centi sugarú, 240 fokos körcikkből tölcsért készítünk. a) Milyen széles és milyen mély a tölcsér? b) Hány deciliter fér bele? c) Mekkora szöget zár be a tölcsér alkotója a nyílás síkjával?',
        5, 2, GY, undefined, 'Egy 12 cm sugarú, 240°-os középponti szögű körcikkből kúp alakú papírtölcsért ragasztunk.\na) Mekkora a tölcsér nyílásának átmérője, és milyen mély a tölcsér?\nb) Hány deciliter fér bele?\nc) Mekkora szöget zár be a tölcsér alkotója a nyílás síkjával?'),
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: a papír sugara az alkotó', steps: [
      { say: 'A papír sugara az alkotó: a egyenlő 12. A 240 fok a teljes kör kétharmada, ezért a sugár 12-ször kétharmad, az 8. A nyílás átmérője 16 centi.',
        show: [TR('c', F5, 'körcikk, sugara 12, szöge 240 fok', 380), lev('r', `12 · ${tort('240°', '360°')} = 8 cm`), lev('átmérő', '2 · 8 = <b>16 cm</b>')] },
      { say: 'A mélység Pitagorasszal: 144 mínusz 64, az 80. Ennek a gyöke körülbelül 8,94 centi.',
        show: [TR('k', F5k, 'a tölcsér: kúp a csúcsával lefelé', 380), cs('k', { mutat: ['h'] }), lev(N('m'), `${N(12)} − ${N(8)} = 80`, '√', { uj: true }), lev('m', '√80 ≈ <b>8,94 cm</b>')] },
      { say: 'A térfogat 64 pí-szer gyök 80 per 3, körülbelül 599,5 köbcenti. Az 0,6 liter, vagyis nagyjából 6 deciliter.',
        show: [lev('V', tort(`${N(8)}π · √80`, 3), tort(`${N('r')}π · m`, 3), { uj: true }), lev('', '599,5 cm³ ≈ <b>6 dl</b>', '', { jel: '≈' })] },
      { say: 'A szög a derékszögű háromszögből: a koszinusza 8 per 12, a szög körülbelül 48,2 fok.', show: [cs('k', { mutat: ['sz'] }), lev('cos α', `${tort(8, 12)} ≈ 0,6667`, 'r : a', { uj: true }), lev('α', '<b>48,2°</b>', '', { jel: '≈' })] },
      { say: 'A válasz: 16 centi széles, 8,94 centi mély, körülbelül 6 deciliter, és 48,2 fok.', show: telj(valasz('a) <b>16 cm</b>, <b>8,94 cm</b>      b) ≈ <b>6 dl</b>      c) ≈ <b>48,2°</b>')) },
      { say: 'Mértékegység-ellenőrzés: 1 deciliter az 100 köbcenti. A térfogatnál a gyök 80-nal számolj tovább, ne a kerekített 8,94-dal!', show: telj(ME('1 dl = 100 cm³;   gyökkel számolj tovább, a végén kerekíts!')) },
    ] },
    // 14
    { kicker: '6. feladat', title: 'Trapéz a szimmetriatengelye körül', steps: [
      KARTYA('A hatodik 2023 májusából, 4 pontért. Az ABCD trapéz AB alapja 24 centi, a többi oldala 12 centi. A trapézt megforgatjuk a szimmetriatengelye körül. Számítsd ki a keletkező forgástest térfogatát!',
        6, 2, '2023. május · II. rész, 17. c)', 4, 'Az ABCD trapéz AB alapja 24 cm, a többi oldala 12 cm hosszú. […]\nA trapézt megforgatjuk a szimmetriatengelye körül.\nc) Számítsa ki a keletkező forgástest térfogatát!'),
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: ez már csonka kúp', steps: [
      { say: 'A szimmetriatengely az alapok felezőpontján megy át. Az alapok fele írja le a két kört: a sugarak 12 és 6.', show: [TR('s', F6, 'húrtrapéz: alapjai 24 és 12, szárai 12', 440), sor('blue', '1', 'csonka kúp:   R = 12,   r = 6 cm')] },
      { say: 'A magassághoz a szélső derékszögű háromszög kell: az átfogója 12, a vízszintes befogója 12 mínusz 6, vagyis 6. A magasság négyzete 144 mínusz 36, az 108, a gyöke körülbelül 10,4 centi.',
        show: [cs('s', { mutat: ['h'] }), lev(N('m'), `${N(12)} − ${N(6)}`, 'Pitagorasz-tétel'), lev('', '144 − 36 = 108', '√'), lev('m', '√108 ≈ 10,4 cm')] },
      { say: 'A csonka kúp térfogata gyök 108 pí per 3, szorozva 144 plusz 72 plusz 36-tal, vagyis 252-vel.', show: [TR('t', F6t, 'a forgástest: csonka kúp', 440), cs('t', { mutat: ['s', 'm'] }), lev('V', `${tort('√108 · π', 3)} · (${N(12)} + 12 · 6 + ${N(6)})`, '', { uj: true }), lev('', `${tort('√108 · π', 3)} · 252`)] },
      { say: 'Ez körülbelül 2742 köbcenti.', show: valasz('V ≈ <b>2742 cm³</b>') },
      { say: 'A test és a sugarak 1 pont, a magasság 1, a térfogat 2 pont. A tipikus hiba: a 24-et és a 12-t írják sugárnak, mert azok az alapok. Akkor négyszeres térfogat jön ki.',
        show: [telj(pontok('test és sugarak: 1 + magasság: 1 + térfogat: 2')), telj(jegyzet('24 és 12 az <b>átmérők</b>! A sugár az alapok fele.'))] },
    ] },
    // 16
    { kicker: '7. feladat', title: 'Virágláda föld nélkül', steps: [
      KARTYA('A hetedik gyakorló feladat. Egy felül nyitott virágláda szabályos négyoldalú csonkagúla alakú. Az alsó négyzet oldala 30, a felsőé 50, a mélysége 24 centi. a) Hány liter föld fér bele? b) Hány négyzetcenti lemez kell az elkészítéséhez?',
        7, 2, GY, undefined, 'Egy felül nyitott virágláda szabályos négyoldalú csonkagúla alakú. Az alsó négyzet oldala 30 cm, a felsőé 50 cm, a láda mélysége 24 cm.\na) Hány liter föld fér a ládába?\nb) Hány négyzetcentiméter lemez kell az elkészítéséhez? (A lemez vastagsága elhanyagolható.)'),
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: két alap, négy trapéz', steps: [
      { say: 'A két alap 900 és 2500, a szorzatuk gyöke 30-szor 50, vagyis 1500. A térfogat 24 per 3, szorozva az összegükkel: 8-szor 4900, az 39 200 köbcenti.',
        show: [TR('l', F7, 'csonkagúla alakú láda, lent 30, fent 50 centi', 460), lev('V', `${tort(24, 3)} · (900 + 1500 + 2500)`), lev('', '8 · 4900'), lev('', '39 200 cm³', ': 1000')] },
      { say: 'Osztva ezerrel 39,2 köbdeciméter, tehát 39,2 liter.', show: valasz('a) <b>39,2 liter</b>') },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: a lemez', steps: [
      { say: 'A lemezhez az oldallap magassága kell. A metszeten a befogók 24 és 50 mínusz 30 fele, vagyis 10. A négyzetösszeg 576 plusz 100, az 676. Az átfogó 26 centi.',
        show: [TR('l2', F7, 'csonkagúla alakú láda, lent 30, fent 50 centi', 460), cs('l2', { mutat: ['mo'] }), TR('s', F7s, 'a láda metszete: húrtrapéz', 460), cs('s', { mutat: ['h'] }), lev(`${mo}²`, `${N(24)} + ${N(10)} = 676`, '√'), lev(mo, '26 cm')] },
      { say: 'Egy oldallap trapéz: 30 plusz 50 per 2, szorozva 26-tal, az 1040. Négy ilyen van, és csak egy négyzet, a 900-as alj.',
        show: lev('egy oldallap', `${tort('30 + 50', 2)} · 26 = 1040 cm²`) },
      { say: 'Összesen 900 plusz 4160, az 5060 négyzetcenti.', show: [lev('lemez', '900 + 4 · 1040', 'alj + 4 oldallap', { uj: true }), lev('', '900 + 4160'), valasz('b) <b>5060 cm²</b>')] },
      { say: 'A tipikus hiba: 24-gyel számolják a trapéz területét, vagy hozzáadják a 2500-as tetőt is.', show: telj(jegyzet('A ferde oldal magassága 26, nem 24!   Felül nyitott: a 2500 nem kell.')) },
    ] },
    // 19
    { kicker: '8. feladat', title: 'Mekkora a Badacsony?', steps: [
      KARTYA('A nyolcadik 2024 októberéből, 5 pontért. A Badacsony hegy közelíthető egy csonka kúppal. Az alapkör kerülete 11 kilométer, a fedőkör sugara 0,6 kilométer, a magassága 330 méter. Igaz-e, hogy a hegy térfogata nagyobb, mint 1,5 köbkilométer?',
        8, 3, '2024. október · II. rész, 18. c)', 5, `A Badacsony hegy térfogatának becsléséhez a hegy közelíthető egy olyan csonkakúppal, melynek alapköre 11 km kerületű, fedőkörének sugara 0,6 km, magassága pedig 330 méter.\nc) Igaz-e, hogy (a becslés alapján) a hegy térfogata nagyobb, mint ${'1,5 km³'}?`),
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: kerületből sugár', steps: [
      { say: 'Itt két csapda is van. A kerületet adták meg, nem a sugarat, és keverednek a méterek a kilométerekkel. Számoljunk végig kilométerben!',
        show: [TR('h', F8, 'a hegy vázlata: csonka kúp', 540), OTLET('minden km-ben: 330 m = 0,33 km')] },
      { say: 'A kerület 2 R pí, ez 11. Osztunk 2 pível: a sugár 11 per 2 pí, körülbelül 1,751 kilométer.', show: [cs('h', { mutat: ['s', 'm'] }), lev('2Rπ', '11', ': 2π'), lev('R', `${tort(11, '2π')} ≈ 1,751 km`)] },
      { say: 'Írd be a képletbe: 0,33 pí per 3, szorozva 1,751 négyzet plusz 1,751-szer 0,6 plusz 0,6 négyzettel.',
        show: lev('V', `${tort('0,33π', 3)} · (${N('1,751')} + 1,751 · 0,6 + ${N('0,6')})`, '', { jel: '≈', uj: true }) },
      { say: 'Ez körülbelül 1,547 köbkilométer.', show: lev('', '1,547 km³ &gt; 1,5 km³', '', { jel: '≈' }) },
      { say: 'A becslés szerint tehát az állítás igaz.', show: valasz('V ≈ <b>1,55 km³</b>, az állítás <b>igaz</b>') },
    ] },
    // 21
    { kicker: '8. feladat', title: '8. feladat: mértékegység és pontozás', steps: [
      { say: 'Az útmutató méterben számol: 1751, 600 és 330 méterrel. Így 1 milliárd 547 millió köbméter jön ki.', show: sor('blue', '1', 'méterben: V ≈ 1 547 000 000 m³') },
      { say: 'Hány köbméter egy köbkilométer? 1000-szer 1000-szer 1000, vagyis egymilliárd. Tehát ez is 1,547 köbkilométer.', show: ME('1 km³ = 1000 · 1000 · 1000 m³ = 1 000 000 000 m³') },
      { say: 'A pontozás: a sugár 1 pont, a képletbe helyettesítés 1, a térfogat 1, az átváltás 1, és a szöveges válasz is 1 pont.', show: pontok('sugár: 1 + behelyettesítés: 1 + térfogat: 1 + átváltás: 1 + válasz: 1') },
      { say: 'A tipikus hiba: ezerrel osztanak egymilliárd helyett. Ha 1,5 millió köbkilométeres hegyet kapsz, az gyanús: az már kontinensnyi lenne!', show: jegyzet('Térfogatnál az átváltás is köbösödik: nem 1000, hanem 1000<sup>3</sup>!') },
      { say: 'Ha igaz-hamis kérdést kapsz, ne felejtsd el a végén leírni, hogy igaz!', show: eredmeny('A válasz mondata is pontot ér!') },
    ] },
    // 22
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Az első lépés: rajz, és rajta a derékszögű háromszög.', show: sor('blue', '1', `először rajz: hol a derékszögű háromszög? (${mo}, a, m)`) },
      { say: 'A második: sugár, átmérő vagy kerület az adat? Mindhármat láttad ma.', show: sor('red', '2', 'az adat: sugár, átmérő vagy kerület?') },
      { say: 'A harmadik: forgatásnál döntsd el, melyik egyenes a tengely, mert ettől függ a test.', show: sor('purple', '3', 'forgatás: melyik a tengely? (henger + kúp vagy csonka kúp)') },
      { say: 'A negyedik: nyitott vagy zárt a test, és literben vagy köbméterben kérik a választ?', show: sor('green', '4', 'nyitott vagy zárt?   liter, dl, km³?') },
      { say: 'Van még néhány hivatalos feladat ebben a témában. A 2. feladat gúlájából készült csonkagúlát és a 2020 októberi acélszöget a 14.4-es feladatvideóban nézzük meg. A 2022 májusi, csonka kúp alakú edényt pedig próbáld ki egyedül!',
        show: sor('indigo', '↺', 'A 14.4-es feladatvideóban: 2021. október 14. b), 2020. október 18. b)<br>Gyakorlásra: 2022. május 17. a)–b)') },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: öt érettségi feladat, 23 pont! Jöjjön a házi kihívás. Egy kúp sugara 6, a magassága 8 centi. A csúcsától 4 centire, az alappal párhuzamosan elvágjuk. Mekkora a keletkező csonka kúp térfogata, és mekkora a palástja?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Egy forgáskúp alapkörének sugara 6 cm, magassága 8 cm. A kúpot a csúcsától 4 cm távolságra, az alaplappal párhuzamosan elvágjuk.\nMekkora a keletkező csonka kúp térfogata és palástjának területe?' } },
      { say: 'Segítség: a vágás éppen félmagasságban van, ezért a felső kör sugara 3 centi. Az eredmény 84 pí köbcenti és 45 pí négyzetcenti. Ha neked is ennyi, nagyon jó vagy!', show: jegyzet('Tipp:  félmagasságban r = 3.      Eredmény: 84π cm³ és 45π cm²') },
      { say: 'A következő altémában a gömb és az összetett testek jönnek. Ügyes voltál, szia!', show: eredmeny('Megvannak a csúcsos testek! 💪') },
    ] },
  ],
});
