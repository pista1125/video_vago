// Érettségi · Emelt szint · 14. Térgeometria · 14.3 Gúla, kúp és csonka testek · EMELT SZINTŰ FELADATMEGOLDÁS
// Hat hivatalos (OH) emelt szintű részfeladat: 2026. okt. 3. a) (4 p), 2022. okt. 6. b) (5 p), 2022. máj. 6. c) (8 p), 2020. máj. 3. a) (6 p), 2024. máj. 7. b) (3 p) és c) (8 p)
// – összesen 34 pont, a pontozás a javítási-értékelési útmutatókból; két saját gyakorló feladat (félig töltött vödör, ferde síkmetszet) és házi kihívás.
// Már más videóban szerepel (csak visszautalás): 2022. okt. 6. c) – 11.6 E, 2024. máj. 7. a) – 3.4 E, 2022. okt. 6. a) – 7.2 E. A 2024. okt. 6. b) a 14.4-ben.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 24. Ábrák: ../abrak143.js és a közös ../../ter.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, lev, cs, SZUNET } = require('../../../../engine/elemek');
const T = require('../../ter');
const { alatta, gula4, csonkaA, trap, dh, koz } = require('../abrak143');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`, K3 = (x) => `${x}<sup>3</sup>`, G3 = (x) => `<sup>3</sup>√${x}`;
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const ME = (html) => sor('green', '✓', 'Mértékegység: ' + html);
const OTLET = (html) => sor('amber', '💡', html);
const TR = (id, svg, leiras, w) => T.TR(id, svg, leiras, w);
const KARTYA = (say, n, szint, forras, pont, html, abra) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [...(abra ? [abra, feladat(n, szint, forras, pont, html)] : [telj(feladat(n, szint, forras, pont, html))]), telj(SZUNET().show)] });

// 1. kilátó: a = 4, m = 10
const F1 = gula4(4, 10, { e: ['', '10', ''], a: '4', o: { W: 420, hmax: 310 } });
const F1s = dh(2 * Math.SQRT2, 10, { b: '2√2', m: '10', c: '', szog: '', szr: true, iv: 30, plusz: [{ t: 'tx', k: 'sz', r: true, p: 'Y', s: 'α', szin: 'amber', d: [24, -28], m: 40 }], fill: 'zold', szin: 'blue', p: ['O', 'A', 'S'], o: { W: 260, hmax: 290 } });
// 2. vályú: vízszintesen, majd megdöntve (a bal vége van magasabban)
const h2 = 19 * Math.sqrt(3), V0 = { A: [0, -19, h2], B: [0, 19, h2], C: [0, 0, 0], D: [72, -19, h2], E: [72, 19, h2], F: [72, 0, 0] }, t2 = Math.atan(h2 / 72);
const V1 = Object.fromEntries(Object.entries(V0).map(([k, [x, y, z]]) => [k, [x * Math.cos(t2) + z * Math.sin(t2), y, z * Math.cos(t2) - x * Math.sin(t2)]])), vl = [['A', 'B', 'C'], ['D', 'E', 'F'], ['A', 'C', 'F', 'D'], ['B', 'C', 'F', 'E']];
const F2 = T.ter({ W: 460, hmax: 230, P: V0, yaw: 26, tilt: 22 }, [T.test({ P: V0, lapok: vl }, { fill: 'viz', op: 0.35 }), { t: 'lap', p: ['A', 'B', 'E', 'D'], fill: 'viz', szin: 'blue', op: 0.8, w: 5 }, { t: 'old', a: 'A', b: 'D', nev: '72', tav: -26 }, { t: 'old', a: 'A', b: 'B', nev: '38', tav: 26 }]);
const F2d = T.ter({ W: 460, hmax: 280, P: V1, yaw: 26, tilt: 14 }, [T.test({ P: V1, lapok: vl }, { fill: 'feher', szin: 'szurke', op: 0.1 }), { ...T.test({ P: V1, lapok: [['D', 'E', 'F'], ['C', 'D', 'E'], ['C', 'D', 'F'], ['C', 'E', 'F']] }, { fill: 'viz', op: 0.75, szin: 'blue' }), k: 'viz', r: true }]);
// 3. csonka kúp: 14, 8, alkotó 10
const F3 = trap(14, 8, 8, { d: '6', m: 'm', a: '10', R: '14', r: '8', o: { W: 460, hmax: 260 }, plusz: [{ t: 'lap', k: 'heng', r: true, p: [[-11, 0], [11, 0], [11, 8], [-11, 8]], fill: 'piros', szin: 'red', op: 0.25 }] });
const F3t = csonkaA(14, 8, 8, { s: ['14', '8'], s1: 40, o: { W: 460, hmax: 300 } });
// a fejtörő: zárt kúp, M = 20, víz 10 cm-ig; megfordítva
const xf = 20 * (1 - Math.cbrt(7 / 8)), rf = (z) => 7 * (20 - z) / 20;
const FF = T.ter({ W: 340, hmax: 285, yaw: 0, tilt: 12 }, [{ t: 'forgas', prof: [[0, 0], [3.5, 10]], fill: 'viz', op: 0.85, szin: 'cyan', w: 4 }, { t: 'forgas', prof: [[0, 0], [7, 20]], op: 0.1 }, { t: 'meret', a: [-7, 0, 0], b: [-7, 0, 10], nev: '10', tav: 16, szin: 'cyan' }]);
const FF2 = T.ter({ W: 340, hmax: 285, yaw: 0, tilt: 12 }, [{ t: 'forgas', prof: [[7, 0], [rf(xf), xf]], fill: 'viz', op: 0.85, szin: 'cyan', w: 4 }, { t: 'forgas', prof: [[7, 0], [0, 20]], op: 0.1 }, { t: 'forgas', k: 'l', r: true, c: [0, 0, xf], prof: [[rf(xf), 0], [0, 20 - xf]], fill: 'sarga', szin: 'amber', op: 0.5 }, { t: 'meret', a: [7, 0, 0], b: [7, 0, 20], nev: '20', tav: -24 }]);
// 4. kereszt és gúlaháló
const negy = (x, y, o) => T.tegl(x, y, 10, 10, { fill: 'szurke', szin: 'szurke', op: 0.7, w: 4, ...o });
const halo4 = (h, k, fill, szin) => [[[-5, -5], [5, -5], [0, -5 - h]], [[5, -5], [5, 5], [5 + h, 0]], [[5, 5], [-5, 5], [0, 5 + h]], [[-5, 5], [-5, -5], [-5 - h, 0]]].map((p) => ({ t: 'lap', k, r: true, p, fill, szin, op: 0.75, w: 5 }));
const kereszt = [negy(-5, -5), negy(5, -5), negy(-15, -5), negy(-5, 5), negy(-5, -15)];
const F4 = T.sik({ W: 380, hmax: 340, pad: 16 }, [kereszt, halo4(10, 'n', 'zold', 'green'), halo4(6.5, 'k', 'sarga', 'amber'), { t: 'szak', k: 'h', r: true, a: [5, 0], b: [11.5, 0], szin: 'red', w: 6 }, { t: 'old', k: 'h', r: true, a: [5, 0], b: [11.5, 0], nev: 'h', tav: 22, szin: 'red', d: [-8, 0] }, { t: 'tx', p: [0, 0], s: '10 × 10', m: 25 }]);
const F4g = gula4(10, 4.2, { f: ['5', '', 'h'], fo: { tv: 18, dv: [-2, 0] }, o: { W: 400, hmax: 230 } });
// 5. vödör: r = 10, R = 15, m = 20; a kiegészítő kúp 40 mély
const x5 = Math.cbrt(140000), w5 = (z) => z / 4;
const F5 = T.ter({ W: 380, hmax: 260, yaw: 0, tilt: 14 }, [{ t: 'forgas', prof: [[10, 0], [w5(x5), x5 - 40]], fill: 'viz', op: 0.85, szin: 'cyan', w: 4 }, { t: 'forgas', prof: [[10, 0], [15, 20]], nyitott: true, op: 0.1 }, { t: 'meret', a: [15, 0, 0], b: [15, 0, 20], nev: '20', tav: -20 }, { t: 'old', a: [-10, 0, 0], b: [10, 0, 0], nev: '10', tav: -46 }, { t: 'old', a: [0, 0, 20], b: [15, 0, 20], nev: '15', tav: 42 }]);
const F5k = T.sik({ W: 420, hmax: 340, pad: 20, P: { S: [0, 0], A: [-10, 40], B: [10, 40], C: [15, 60], D: [-15, 60], E: [w5(x5), x5], G: [-w5(x5), x5] } }, [{ t: 'lap', p: ['S', 'B', 'A'], fill: 'szurke', szin: 'szurke', op: 0.5, w: 4 }, { t: 'lap', p: ['A', 'B', 'E', 'G'], fill: 'viz', szin: false, op: 0.9 }, { t: 'lap', p: ['A', 'B', 'C', 'D'], fill: 'kek', szin: 'blue', op: 0.12 }, { t: 'szak', a: 'G', b: 'E', szin: 'cyan', w: 6 },
  { t: 'meret', a: [15, 0], b: [15, 40], nev: '40', tav: -20 }, { t: 'meret', a: [15, 40], b: [15, 60], nev: '20', tav: -20 }, { t: 'meret', k: 'x', r: true, a: [-15, 0], b: [-15, x5], nev: 'x', tav: 24, szin: 'cyan' }]);
// 6. ferde síkmetszet: a = 8, m = 6; M, N az SC, SD felezőpontja
const X6 = T.szabalyosGula(4, 8, 6), P6 = { ...X6.P, M: koz(X6.P.S, X6.P.C), N: koz(X6.P.S, X6.P.D), E: [0, -4, 0] };
P6.G = koz(P6.M, P6.N);
const F6 = T.ter({ W: 500, hmax: 380, P: P6, yaw: 58, tilt: 20 }, [T.test(X6, { op: 0.15 }), { t: 'lap', k: 'msz', r: true, p: ['A', 'B', 'M', 'N'], fill: 'sarga', szin: 'amber', op: 0.75 }, { t: 'szak', k: 'ac', r: true, a: 'A', b: 'C', szin: 'green', w: 5, szagg: true }, { t: 'szak', k: 'ac', r: true, a: 'A', b: 'M', szin: 'red', w: 5 },
  { t: 'szak', k: 'mag', r: true, a: 'E', b: 'G', szin: 'purple', w: 6 }, ...[['A', 'b'], ['B', 'l'], ['C', 'j'], ['D', 'l'], ['S', 'f']].map(([p, d]) => ({ t: 'pont', p, nev: p, d, pr: 5 })), { t: 'pont', p: 'M', nev: 'M', d: 'j', szin: 'amber' }, { t: 'pont', p: 'N', nev: 'N', d: 'b', szin: 'amber' }, { t: 'pont', k: 'mag', r: true, p: 'E', nev: 'E', d: 'lb', szin: 'purple', pr: 6 }]);
const F6m = T.sik({ W: 440, hmax: 260, pad: 20, P: { D: [-4, 0], E: [4, 0], S: [0, 6], G: [-2, 3], Q: [-2, 0] } }, [{ t: 'lap', p: ['D', 'E', 'S'], fill: 'kek', szin: 'blue', op: 0.25 }, { t: 'lap', p: ['Q', 'E', 'G'], fill: 'sarga', szin: false, op: 0.7 }, { t: 'szak', a: 'G', b: 'E', szin: 'purple', w: 6 }, { t: 'szak', a: 'Q', b: 'G', szin: 'red', w: 5 }, { t: 'szak', a: 'Q', b: 'E', szin: 'green', w: 6 }, { t: 'derek', c: 'Q', a: 'E', b: 'G', m: 20 }, { t: 'old', a: 'Q', b: 'E', nev: '6', tav: -24, szin: 'green' }, { t: 'old', a: 'Q', b: 'G', nev: '3', tav: -20, szin: 'red' }, { t: 'pont', p: 'E', nev: 'E', d: 'j', pr: 5 }, { t: 'pont', p: 'G', nev: 'G', d: 'b', pr: 5 }, { t: 'pont', p: 'S', nev: 'S', d: 'f', pr: 5 }]);
// 7. homokkupac: alkotó 1,8; r = 1,55
const m7 = Math.sqrt(1.8 ** 2 - 1.55 ** 2), homok = { fill: '#e2c79c', szin: '#a8772e', op: 0.7 };
const kupac = (r, m, h, o = {}) => T.ter({ W: 480, hmax: 300, yaw: 0, P: { O: [0, 0, 0], V: [r, 0, 0], S: [0, 0, m], U: [-r, 0, 0] }, ...o }, [T.kup(r, m, homok), { t: 'lap', k: 'h', r: true, p: ['O', 'V', 'S'], fill: 'sarga', szin: false, op: 0.6 }, { t: 'szak', k: 'h', r: true, a: 'O', b: 'V', szin: 'green', w: 6 }, { t: 'szak', k: 'h', r: true, a: 'O', b: 'S', szin: 'purple', w: 6 }, { t: 'szak', k: 'h', r: true, a: 'V', b: 'S', szin: 'red', w: 6 },
  { t: 'old', k: 'h', r: true, a: 'O', b: 'V', nev: h[0], tav: -24, szin: 'green' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'S', nev: h[1], tav: 24, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'V', b: 'S', nev: h[2], tav: -28, szin: 'red' }]);
const F7 = kupac(1.55, m7, ['1,55', 'm', '1,8']), F7c = kupac(Math.sqrt(2.16), Math.sqrt(1.08), ['r', 'm', '1,8']);
// V(m) = π/3 · (3,24m − m³) vázlata: a függőleges egység nyújtva nincs
const Vm = (m) => Math.PI / 3 * (3.24 * m - m ** 3) * 0.55, ut7 = Array.from({ length: 37 }, (_, i) => [i * 0.05, Vm(i * 0.05)]), mx = Math.sqrt(1.08);
const F7g = T.sik({ W: 460, hmax: 300, pad: 20 }, [{ t: 'nyil', a: [-0.15, 0], b: [2.1, 0], szin: 'szurke', w: 4 }, { t: 'nyil', a: [0, -0.12], b: [0, 1.6], szin: 'szurke', w: 4 }, ...ut7.slice(1).map((p, i) => ({ t: 'szak', a: ut7[i], b: p, szin: 'blue', w: 6 })), { t: 'szak', k: 'mx', r: true, a: [mx, 0], b: [mx, Vm(mx)], szin: 'red', w: 4, szagg: true }, { t: 'pont', k: 'mx', r: true, p: [mx, Vm(mx)], szin: 'red' }, { t: 'tx', k: 'mx', r: true, p: [mx, 0], s: '1,04', szin: 'red', d: [0, 26], m: 34 }, { t: 'tx', p: [1.8, 0], s: '1,8', d: [0, 26], m: 34 }, { t: 'tx', p: [2.1, 0], s: 'm', d: [4, -26], m: 34 }, { t: 'tx', p: [0, 1.6], s: 'V', d: [-26, 6], m: 34 }]);

module.exports = alatta({
  id: 'erettsegi_14_3_emelt_gula_kup_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 14. Térgeometria',
  lesson: 'Gúla, kúp, csonka testek – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most emelt szintű gúlás és kúpos feladatok jönnek: hat érettségi feladatrész, összesen 34 pontért, és két gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy zárt, kúp alakú üveg 20 centi magas. A csúcsával lefelé tartod, és 10 centi magasan áll benne a víz. Most megfordítod, a talpára állítod. Milyen magasan áll a víz?',
      show: [{ t: 'emojik', e: ['🧪', '🔄'], at: 0.1 }, { t: 'iras', text: '10 cm víz, megfordítva: ?', at: 0.6 }] },
    { say: 'A választ a harmadik feladat után kapod meg. Előtte tippelj! Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz kilátó és vályú, a közelítés hibája, egy félig töltött vödör, és a legnagyobb homokkupac.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Kilátó, vályú', szo: 'kilátó' }, { html: 'Közelítés, becslés', szo: 'közelítés' },
        { html: 'Vödör, síkmetszet', szo: 'vödör' }, { html: 'A legnagyobb kúp', szo: 'homokkupac' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 14.3', title: 'Gúla, kúp, csonka testek – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A Kinizsi-kilátó gerendái', steps: [
      KARTYA('Az első egészen friss, 2026 októberéből való, 4 pontért. A Kinizsi-kilátó négy tartógerendája egy négyzet alapú szabályos gúla négy oldaléle. A gúla magassága 10, az alapéle 4 méter. Hány fokos szöget zárnak be a gerendák a talajjal?',
        1, 1, '2026. október · emelt, I. rész, 3. a)', 4, 'A Kab-hegyen található Kinizsi-kilátóról egyedülálló kilátás nyílik a Vázsonyi-medencére és a Balatonra. A kilátó négy tartógerendája tekinthető egy négyzet alapú szabályos gúla négy oldalélének. A gúla magassága 10 méter, alapéle 4 méter hosszú.\na) Hány fokos szöget zárnak be a tartógerendák a talajjal?'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: a gerenda vetülete', steps: [
      { say: 'Egyenes és sík szöge: az egyenes és a merőleges vetülete közti szög. A gerenda az A csúcsból indul, a vetülete az AO szakasz.',
        show: [TR('k', F1, 'gúla, alapéle 4, magassága 10 méter', 440), cs('k', { mutat: ['mag', 'e'] }), OTLET('szög: a gerenda és az AO vetület közt')] },
      { say: 'Az AO az alapnégyzet átlójának a fele: 4 gyök 2 per 2, az 2 gyök 2 méter.', show: [TR('s', F1s, 'az OAS derékszögű háromszög', 440), lev('AO', tort('4√2', 2), 'a fél átló'), lev('', '2√2 ≈ 2,83 m')] },
      { say: 'Az OAS háromszög derékszögű. A tangens SO per AO, vagyis 10 per 2 gyök 2, körülbelül 3,536.', show: [cs('s', { mutat: ['sz'] }), lev('tg α', `${tort('SO', 'AO')} = ${tort(10, '2√2')}`, '', { uj: true }), lev('', '3,536', '', { jel: '≈' })] },
      { say: 'A szög körülbelül 74,2 fok.', show: valasz('α ≈ <b>74,2°</b>') },
      { say: 'A fél átló 2 pont, a tangens 1, a szög 1 pont. A tipikus hiba: 2 méterrel számolnak, és 78,7 fokot kapnak. Az az oldallap szöge, de a gerenda a csúcsból indul!',
        show: [telj(pontok('fél átló: 2 + tangens: 1 + szög: 1')), telj(jegyzet('78,7°? Az az <b>oldallap</b> szöge, a fél alapéllel (2 m).'))] },
    ] },
    // 4
    { kicker: '2. feladat', title: 'A megdöntött itatóvályú', steps: [
      KARTYA('A második 2022 októberéből, 5 pontért. Egy vályú háromszög alapú hasáb, tele van vízzel. A két vége 38 centis szabályos háromszög, a hossza 72 centi. Az egyik végét megemeljük, a víz egy része kifolyik. Ekkor a vízfelszín a bal oldali háromszög alsó csúcsától a jobb oldali háromszög felső éléig ér. Igazold, hogy ekkor 15 liter víz van a vályúban!',
        2, 2, '2022. október · emelt, II. rész, 6. b)', 5, 'Egy itatóvályú alakja háromszög alapú egyenes hasáb. […] A szabályos háromszög alakú lemezek oldalai 38 cm hosszúak, a két téglalap alakú oldallap pedig 38 cm × 72 cm-es. A vízszintes helyzetű vályú kezdetben tele van vízzel. A vályú egyik végét megemeljük, ezért a víz egy része kifolyik belőle. A vályúban ekkor a vízfelszín a bal oldali szabályos háromszög alsó csúcsától a jobb oldali szabályos háromszög felső éléig ér […].\nb) Igazolja, hogy ekkor a vályúban (egészre kerekítve) 15 liter víz van!'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: a víz egy gúla', steps: [
      { say: 'Kezdetben a víz hasáb. Nézd meg, mi marad, amikor a bal végét megemelik!', show: [TR('v', F2, 'a vízszintes vályú tele vízzel', 460)] },
      { say: 'A víz a jobb oldali háromszöget teljesen kitölti, bal felé pedig egyetlen ponttá szűkül. Ez egy gúla! Az alapja a szabályos háromszög, a magassága a vályú hossza, 72 centi.',
        show: [TR('d', F2d, 'a megdöntött vályú', 460), cs('d', { mutat: ['viz'] }), sor('blue', '1', 'gúla: alap a háromszög, m = 72 cm')] },
      { say: 'Miért 72 a magasság? Mert a hasáb oldalélei merőlegesek a háromszög síkjára. A döntés ezen nem változtat.', show: sor('green', '2', '72 cm-es él ⊥ háromszög síkja') },
      { say: 'A háromszög területe 38 négyzetszer gyök 3 per 4, körülbelül 625,3 négyzetcenti.', show: [lev('t', `${tort(`${N(38)} · √3`, 4)} ≈ 625,3 cm²`, 'szabályos háromszög')] },
      { say: 'A gúla térfogata t-szer 72 per 3, körülbelül 15 006 köbcenti. Ez egészre kerekítve valóban 15 liter.', show: [lev('V', tort('t · 72', 3), 'gúla', { uj: true }), lev('', '15 006 cm³', '', { jel: '≈' }), valasz('V ≈ <b>15 liter</b>')] },
      { say: 'A gúla felismerése 2 pont, a többi lépés 1-1. Gyorsabban: a gúla a 45 literes hasáb harmada. A c) részt, a visszafektetett vályú vízszintjét a 11.6-os emelt feladatvideóban oldottuk meg.',
        show: [telj(pontok('a víz gúla: 2 + t: 1 + térfogat: 1 + 15 liter: 1')), telj(sor('indigo', '↺', 'c) rész: a 11.6-os emelt feladatvideóban'))] },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Géza közelítése', steps: [
      KARTYA('A harmadik 2022 májusából, 8 pontért. Egy csonka kúp sugarai 14 és 8, az alkotója 10 centi. Géza egy hengerrel közelíti a térfogatát: a henger sugara a két sugár számtani közepe, a magassága ugyanaz. Mekkora a közelítés relatív hibája?',
        3, 2, '2022. május · emelt, II. rész, 6. c)', 8, 'Egy csonkakúp alapkörének sugara 14 cm, fedőkörének sugara 8 cm, alkotója 10 cm hosszú. Géza szeretné gyorsan megbecsülni a csonkakúp térfogatát, ezért azt egy henger térfogatával közelíti. A közelítő henger alapkörének sugara megegyezik a csonkakúp alap- és fedőköre sugarának számtani közepével, magassága pedig egyenlő a csonkakúp magasságával.\nc) Határozza meg Géza közelítésének relatív hibáját! (Relatív hibának nevezzük a közelítő értéknek a pontos értéktől mért százalékos eltérését.)'),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: a két térfogat', steps: [
      { say: 'A tengelymetszet húrtrapéz. A szélső háromszög átfogója 10, a vízszintes befogója 14 mínusz 8, vagyis 6. Így m négyzet plusz 36 egyenlő 100. Kivonunk 36-ot: m négyzet egyenlő 64, a magasság 8 centi.',
        show: [TR('t', F3t, 'csonka kúp, sugarai 14 és 8', 440), cs('t', { mutat: ['s'] }), TR('m', F3, 'a tengelymetszet: húrtrapéz', 440), cs('m', { mutat: ['h'] }), lev(`${N('m')} + ${N(6)}`, N(10), '− 36'), lev(N('m'), '64', '√'), lev('m', '8 cm')] },
      { say: 'A csonka kúp pontos térfogata 8 pí per 3, szorozva 196 plusz 112 plusz 64-gyel. A zárójel értéke 372, így a térfogat 992 pí, körülbelül 3116 köbcenti.', show: [lev('V<sub>cs</sub>', `${tort('8π', 3)} · 372`, '196 + 112 + 64 = 372', { uj: true }), lev('', '992π', '≈ 3116 cm³')] },
      { say: 'A henger sugara 14 plusz 8 per 2, az 11. A térfogata 121-szer 8 pí, vagyis 968 pí, körülbelül 3041.', show: [cs('m', { mutat: ['heng'] }), lev('r', `${tort('14 + 8', 2)} = 11 cm`, 'a henger sugara', { uj: true }), lev('V<sub>h</sub>', `${N(11)}π · 8 = 968π`, '≈ 3041 cm³')] },
      { say: 'A két térfogatot pí-vel hagyd meg, mert az arányból a pí kiesik.', show: telj(jegyzet('Hagyd π-vel! Az arányból kiesik, és nincs kerekítési hiba.')) },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: a relatív hiba', steps: [
      { say: 'A relatív hibánál a pontos értékhez viszonyítasz. 968 pí per 992 pí: a pí kiesik, és körülbelül 0,976 marad. A henger a pontos érték 97,6 százaléka.', show: [lev(tort('V<sub>h</sub>', 'V<sub>cs</sub>'), tort('968π', '992π'), 'egyszerűsítés 8π-vel'), lev('', `${tort(121, 124)} ≈ 0,976`)] },
      { say: 'A pontos érték az 1, vagyis a 100 százalék. A 0,976 mínusz 1 az mínusz 0,024, tehát a relatív hiba mínusz 2,4 százalék. Az útmutató a 2,4 százalékot is elfogadja.', show: [lev('eltérés', '0,976 − 1 = −0,024', '', { uj: true }), valasz('a relatív hiba <b>−2,4%</b>')] },
      { say: 'Géza módszere mindig kisebbet ad, mint a valódi. A csonka kúpnál a sugarak négyzete számít, és a négyzetek átlaga nagyobb az átlag négyzeténél.', show: sor('green', '!', 'a henger mindig <b>kisebb</b>, ha a két sugár különbözik') },
      { say: 'A magasság 2 pont, a csonka kúp 2, a henger sugara és térfogata 1-1, az arány 1, a válasz 1 pont.', show: pontok(`m: 2 + V<sub>cs</sub>: 2 + r: 1 + V<sub>h</sub>: 1 + arány: 1 + hiba: 1`) },
      { say: 'A tipikus hiba: a közelítő értékkel osztanak. Akkor 2,5 százalék jön ki, és az nem a relatív hiba. Mindig a pontos érték a 100 százalék!', show: jegyzet('A nevezőben a <b>pontos</b> érték áll: az a 100%!') },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a megfordított üveg', steps: [
      { say: 'És itt a videó eleji kérdés! Csúcsával lefelé a víz kis kúp, félmagasságig. Az arány egyketted, a térfogata az üveg nyolcada.', show: [TR('a', FF, 'kúp alakú üveg a csúcsával lefelé, félmagasságig vízzel', 400), lev('víz', `(${tort(1, 2)})<sup>3</sup> = ${tort(1, 8)}`)] },
      { say: 'A levegő tehát hétnyolcad. Megfordítva a levegő kerül a csúcshoz, most az a hasonló kúp!', show: [TR('b', FF2, 'a megfordított üveg, alul vékony vízréteg', 400), cs('b', { mutat: ['l'] }), lev('levegő', `1 − ${tort(1, 8)} = ${tort(7, 8)}`, 'ez kúp')] },
      { say: 'Legyen a levegő magassága y. Az y per 20 köbe hétnyolcad, azaz 0,875. Köbgyököt vonunk, és szorzunk 20-szal: az y 20-szor köbgyök 0,875, körülbelül 19,13 centi.', show: [lev(`(${tort('y', 20)})<sup>3</sup>`, '0,875', '<sup>3</sup>√,   · 20', { uj: true }), lev('y', `20 · ${G3('0,875')}`), lev('', '19,13 cm', '', { jel: '≈' })] },
      { say: 'A víznek 20 mínusz 19,13, azaz csak 0,87 centi marad!', show: [lev('x', '20 − 19,13', '', { jel: '≈' }), valasz('x ≈ <b>0,87 cm</b>')] },
      { say: 'Tíz centiből nem egészen egy lett, pedig egy csepp sem veszett el. A kúp alja nagyon széles!', show: telj(eredmeny('10 cm-ből 0,87 cm – ugyanannyi víz!')) },
    ] },
    // 10
    { kicker: '4. feladat', title: 'Gúlaháló a kereszt alakú lemezből', steps: [
      KARTYA('A negyedik 2020 májusából, 6 pontért. Egy kereszt alakú lemez 5 darab 10 centis négyzetből áll. Egy 10 centi alapélű szabályos négyoldalú gúla hálóját vágjuk ki belőle, a középső négyzet az alaplap. Igazold, hogy a hulladék legalább 200, de kevesebb mint 300 négyzetcenti!',
        4, 2, '2020. május · emelt, I. rész, 3. a)', 6, 'A mellékelt ábrán egy kereszt alakú lemez látható, amely 5 db 10 cm oldalú négyzetből áll. A lemezből egy 10 cm alapélű, szabályos négyoldalú gúla hálóját szeretnénk kivágni úgy, hogy a középső négyzet legyen a gúla alaplapja.\na) Igazolja, hogy a lehetséges hálók kivágása során keletkező hulladék legalább 200 cm², de kevesebb 300 cm²-nél!',
        TR('k', F4, 'kereszt alakú lemez öt négyzetből', 420)),
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: meddig változhat a lapmagasság?', steps: [
      { say: 'Az alaplap adott, csak az oldallapok magassága változhat. Legyen ez h. Minél nagyobb a h, annál kevesebb a hulladék.', show: [TR('k', F4, 'a lemez és a háló', 400), cs('k', { mutat: ['k', 'h'] }), OTLET('minden a h lapmagasságon múlik')] },
      { say: 'A hulladék a négy szélső négyzet mínusz a négy háromszög: 400 mínusz négyszer 10h per 2, vagyis 400 mínusz 20h.', show: [lev('H', `400 − 4 · ${tort('10h', 2)}`), lev('', '400 − 20h')] },
      { say: 'A lemezen a h legfeljebb 10 lehet. Szorzunk mínusz 20-szal, ekkor a jel megfordul: mínusz 20h legalább mínusz 200. Hozzáadunk 400-at: a hulladék mindig legalább 200.', show: [cs('k', { rejt: ['k', 'h'], mutat: ['n'] }), lev('h', '10', '· (−20),  a jel megfordul', { jel: '≤', uj: true }), lev('−20h', '−200', '+ 400', { jel: '≥' }), lev('H', '200', '', { jel: '≥' })] },
      { say: 'Milyen kicsi lehet a h? Nézd meg a kész gúlát! A h átfogó, a vetülete a fél alapél, 5 centi. Az átfogó hosszabb a befogónál, tehát h nagyobb, mint 5. Ugyanaz a két lépés: mínusz 20h kisebb mínusz 100-nál, a hulladék pedig kisebb 300-nál.',
        show: [TR('g', F4g, 'lapos gúla, az oldallap magassága h', 400), cs('g', { mutat: ['mag', 'f', 'F'] }), lev('h', '5', '· (−20),  a jel megfordul', { jel: '&gt;', uj: true }), lev('−20h', '−100', '+ 400', { jel: '&lt;' }), lev('H', '300', '', { jel: '&lt;' })] },
      { say: 'A hulladék tehát legalább 200, és kevesebb, mint 300 négyzetcenti.', show: telj(valasz('<b>200 cm² ≤ H &lt; 300 cm²</b>')) },
      { say: 'Mindkét becslés 3 pont. A tipikus hiba: a felső határnál nem indokolják, miért nem lehet a h éppen 5. Akkor a négy háromszög belesimulna az alapba, és nem lenne gúla.',
        show: telj(jegyzet('h = 5 esetén a háromszögek az alapra simulnak: nincs gúla! (6 × 1 pont)')) },
    ] },
    // 12
    { kicker: '5. feladat', title: 'Félig töltött vödör', steps: [
      KARTYA('Az ötödik gyakorló feladat. Egy vödör csonka kúp alakú: alul 10, felül 15 centi sugarú, a magassága 20 centi. a) Hány literes a vödör? b) Milyen magasan áll benne a víz, ha a térfogatának pontosan a feléig töltjük?',
        5, 3, GY, undefined, 'Egy vödör belseje csonka kúp alakú. Az alsó kör sugara 10 cm, a felsőé 15 cm, a magassága 20 cm.\na) Hány literes a vödör?\nb) Milyen magasan áll a víz a vödörben, ha a térfogatának pontosan a feléig töltjük meg?'),
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: a) hány literes?', steps: [
      { say: 'a) A csonka kúp képletébe helyettesítünk. A nagy sugár 15, a kicsi 10. A zárójelbe 225 plusz 150 plusz 100 kerül, ez 475.', show: [TR('v', F5, 'a vödör, benne víz', 400), lev(`${N('R')} + Rr + ${N('r')}`, '225 + 150 + 100'), lev('', '475')] },
      { say: 'Ezt szorozzuk 20 pí per 3-mal, mert a magasság 20 centi. A térfogat körülbelül 9948 köbcenti.', show: [lev('V', `${tort('20π', 3)} · 475`, `${tort('πm', 3)} · zárójel`, { uj: true }), lev('', '9948 cm³', ': 1000', { jel: '≈' })] },
      { say: 'Ez 9,95 liter, tehát majdnem 10 literes a vödör.', show: valasz('a) V ≈ <b>9,95 liter</b>') },
      { say: 'A b) részhez a víz térfogata ennek a fele. De a víz is csonka kúp, ezért közvetlenül nem hasonló a vödörhöz!', show: telj(jegyzet('A víz csonka kúp: nem hasonló a vödörhöz!')) },
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: b) egészítsd ki kúppá!', steps: [
      { say: 'b) Egészítsd ki a vödröt lefelé teljes kúppá! A kiegészítés magassága mr per R mínusz r: 20-szor 10 per 5, az 40 centi.',
        show: [TR('k', F5k, 'a vödör tengelymetszete kúppá kiegészítve', 400), lev('h', `${tort('20 · 10', '15 − 10')} = 40 cm`, tort('mr', 'R − r'))] },
      { say: 'Most minden kúp hasonló, a térfogatuk a magasság köbével arányos. Alul 40 a köbön, fölül 60 a köbön. A félig töltött szint x köbe a kettő átlaga, 140 000.',
        show: [cs('k', { mutat: ['x'] }), lev(K3('x'), tort(`${K3(40)} + ${K3(60)}`, 2), '', { uj: true }), lev('', '140 000', '<sup>3</sup>√')] },
      { say: 'Köbgyököt vonunk: az x körülbelül 51,92. Ebből le kell vonni a 40 centi kiegészítést: 11,92 centi.', show: [lev('x', '51,92', '− 40', { jel: '≈' }), lev('x − 40', '11,92', '', { jel: '≈' }), valasz('b) ≈ <b>11,9 cm</b>')] },
      { say: 'Hihető? Igen: a fél magasság 10 lenne, de a vödör alul keskenyebb, ezért kicsit magasabbra kell tölteni.', show: telj(ELL('11,9 cm &gt; 10 cm, mert a vödör alul keskenyebb')) },
      { say: 'A tipikus hiba, hogy az x-et adják meg válasznak. Az a kiegészített kúp csúcsától mért távolság!', show: telj(jegyzet('Az 51,9 cm a kiegészített csúcstól számít: vond le a 40-et!')) },
    ] },
    // 15
    { kicker: '6. feladat', title: 'Ferde sík vágja ketté a gúlát', steps: [
      KARTYA('A hatodik is gyakorló feladat, ez már nehezebb. Az ABCDS szabályos négyoldalú gúla alapéle 8, a magassága 6 centi. Az SC él felezőpontja M, az SD élé N. A gúlát elvágjuk az A, B, M, N pontokon átmenő síkkal. a) Milyen négyszög a metszet, és mekkora a területe? b) Mekkora a két rész térfogata?',
        6, 3, GY, undefined, 'Az ABCDS szabályos négyoldalú gúla alapéle 8 cm, magassága 6 cm. Az SC él felezőpontja M, az SD élé N. A gúlát elvágjuk az A, B, M és N pontokon átmenő síkkal.\na) Milyen négyszög a metszet, és mekkora a területe?\nb) Mekkora a keletkező két rész térfogata?'),
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: a) a metszet területe', steps: [
      { say: 'Az MN az SCD háromszög középvonala: párhuzamos a CD-vel, tehát az AB-vel is, és a hossza 4. Ezért van a négy pont egy síkban, és a metszet trapéz. A szimmetria miatt húrtrapéz.',
        show: [TR('g', F6, 'az ABCDS gúla, M és N az SC és SD él felezőpontja', 500), cs('g', { mutat: ['msz'] }), sor('amber', '1', 'MN ∥ CD ∥ AB,   MN = 4   ⟶   húrtrapéz')] },
      { say: 'Kell a trapéz magassága. Vágd el a gúlát középen, merőlegesen az AB-re! Az E az AB felezőpontja, a G az MN-é.',
        show: [cs('g', { mutat: ['mag'] }), TR('m', F6m, 'síkmetszet az AB és a CD felezőpontján át', 420), sor('purple', '2', 'a trapéz magassága: EG')] },
      { say: 'A G félmagasságban van, 3 centi magasan. Vízszintesen az E-től 4 plusz 2, vagyis 6 centire. Pitagorasz-tétellel az EG négyzete 36 plusz 9, az 45. Az EG gyök 45, körülbelül 6,71.', show: [lev(N('EG'), `${N(6)} + ${N(3)} = 45`, '√'), lev('EG', '√45 ≈ 6,71 cm')] },
      { say: 'A terület 8 plusz 4 per 2, szorozva gyök 45-tel, körülbelül 40,2 négyzetcenti.', show: [lev('T', `${tort('8 + 4', 2)} · √45`, 'trapéz', { uj: true }), valasz('a) T ≈ <b>40,2 cm²</b>')] },
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás: b) a két térfogat', steps: [
      { say: 'Az egész gúla 64-szer 6 per 3, az 128 köbcenti. A felső részt nem lehet egy lépésben kiszámolni. Bontsd ketté a gúlát az SAC síkkal!',
        show: [TR('g', F6, 'a gúla az ABMN metszettel', 500), cs('g', { mutat: ['msz', 'ac'] }), lev('V', `${tort('64 · 6', 3)} = 128 cm³`, ': 2'), lev('fél gúla', '64 cm³')] },
      { say: 'Az SABC félben a felső rész az SABM. Az SA és az SB él egész, az SC-nek csak a fele van meg. Az arány 1-szer 1-szer egyketted, a térfogat 32.',
        show: lev('V<sub>SABM</sub>', `64 · 1 · 1 · ${tort(1, 2)} = 32`, 'SABC félben', { uj: true }) },
      { say: 'Az SACD félben a felső rész az SAMN. Itt az SA egész, az SC és az SD is feleződik. Az arány egynegyed, a térfogat 16.', show: lev('V<sub>SAMN</sub>', `64 · 1 · ${tort(1, 2)} · ${tort(1, 2)} = 16`, 'SACD félben') },
      { say: 'A felső rész 32 plusz 16, vagyis 48, az alsó 128 mínusz 48, vagyis 80 köbcenti. Az arányuk 3 az 5-höz.', show: [lev('fölül', '32 + 16 = 48', '', { uj: true }), lev('alul', '128 − 48 = 80'), telj(valasz('b) fölül <b>48 cm³</b>, alul <b>80 cm³</b>'))] },
      { say: 'A tipikus hiba: a felezőpontok miatt felezik a térfogatot, vagy nyolcaddal számolnak. Az élarányok szabálya csak háromszög alapú gúlára igaz, ezért kellett kettébontani!', show: telj(jegyzet('Nem 1/2 és nem 1/8! Előbb <b>háromszög</b> alapú gúlákra bonts!')) },
    ] },
    // 18
    { kicker: '7. feladat', title: 'A homokkupac', steps: [
      KARTYA('Az utolsó 2024 májusából, 3 plusz 8 pontért. Egy homokkupac 1,8 méter alkotójú forgáskúpnak tekinthető. b) Mekkora a térfogata, ha az alapkör átmérője 3,1 méter? c) Az 1,8 méter alkotójú forgáskúpok közül mekkora a sugara és a magassága annak, amelyiknek a térfogata maximális? Mekkora ez a térfogat?',
        7, 3, '2024. május · emelt, II. rész, 7. b)–c)', 11, '[…] A homok megérkezett, és lerakás után a homokkupac jó közelítéssel egy 1,8 méter alkotójú forgáskúpnak tekinthető.\nb) Határozza meg a homokkupac térfogatát, ha alapkörének átmérője 3,1 méter!\nc) Határozza meg az 1,8 méter alkotójú forgáskúpok közül annak a sugarát és a magasságát, amelynek a térfogata maximális! Mekkora ez a maximális térfogat?'),
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: b) a kupac térfogata', steps: [
      { say: 'Megint átmérő az adat. A sugár 3,1 fele, 1,55 méter.', show: [TR('k', F7, 'kúp alakú homokkupac', 480), lev('r', '3,1 : 2 = 1,55 m')] },
      { say: 'Az alkotó az átfogó: m négyzet plusz 1,55 négyzete egyenlő 1,8 négyzetével. Kivonunk 2,4025-öt: m négyzet egyenlő 0,8375. Gyököt vonunk, a magasság körülbelül 0,915 méter.', show: [cs('k', { mutat: ['h'] }), lev(`${N('m')} + ${N('1,55')}`, N('1,8'), '− 2,4025', { uj: true }), lev(N('m'), '0,8375', '√'), lev('m', '0,915 m', '', { jel: '≈' })] },
      { say: 'A térfogat 1,55 négyzet pí-szer 0,915 per 3, körülbelül 2,3 köbméter.', show: [lev('V', tort(`${N('1,55')}π · 0,915`, 3), tort('r²π · m', 3), { uj: true, jel: '≈' }), valasz('b) V ≈ <b>2,3 m³</b>')] },
      { say: 'Mindhárom lépés 1 pont. A tipikus hiba: az 1,8-at magasságnak veszik. Az alkotó a kupac oldalán fut le.', show: telj(pontok('sugár: 1 + magasság: 1 + térfogat: 1')) },
      { say: 'A feladat a) részét, a homokszemek számát, a 3.4-es emelt feladatvideóban találod.', show: telj(sor('indigo', '↺', 'a) rész, a homokszemek száma: a 3.4-es emelt feladatvideóban')) },
    ] },
    // 20
    { kicker: '7. feladat', title: '7. megoldás: c) egy változó marad', steps: [
      { say: 'Két ismeretlen van, r és m, de összeköti őket a Pitagorasz-tétel: r négyzet plusz m négyzet egyenlő 3,24.', show: [TR('k', F7c, 'kúp, alkotója 1,8 méter', 480), cs('k', { mutat: ['h'] }), lev(`${N('r')} + ${N('m')}`, `${N('1,8')} = 3,24`)] },
      { say: 'Melyiket fejezd ki? A térfogatban r négyzet szerepel, ezért r négyzetet! Kivonunk m négyzetet: r négyzet egyenlő 3,24 mínusz m négyzet. Így nem lesz gyök a függvényben.', show: [OTLET('r²-et fejezd ki: gyök nélkül megy!'), lev(`${N('r')} + ${N('m')}`, '3,24', `− ${N('m')}`), lev(N('r'), `3,24 − ${N('m')}`)] },
      { say: 'A térfogat r négyzet pí-szer m per 3. Az r négyzet helyére beírjuk, amit kaptunk: pí per 3, szorozva 3,24m mínusz m köbbel. Az m 0 és 1,8 között lehet.', show: [lev('V', tort('r²π · m', 3), '', { uj: true }), lev('V(m)', `${tort('π', 3)}(3,24m − ${K3('m')})`, '0 &lt; m &lt; 1,8')] },
      { say: 'Az értelmezési tartományt mindig írd oda, mert abból derül ki, hogy a negatív gyök kiesik.', show: telj(jegyzet('Értelmezési tartomány nélkül a megoldás hiányos!')) },
    ] },
    // 21
    { kicker: '7. feladat', title: '7. megoldás: c) a maximum', steps: [
      { say: 'Ez a függvény képe. Ott lehet maximuma, ahol a derivált nulla. Pí per 3-szor 3,24 mínusz 3m négyzet egyenlő nulla.', show: [TR('g', F7g, 'a térfogat grafikonja az m függvényében', 460), lev('V’(m)', `${tort('π', 3)}(3,24 − 3${N('m')})`), lev(`${tort('π', 3)}(3,24 − 3${N('m')})`, '0', `: ${tort('π', 3)}`, { uj: true })] },
      { say: 'Osztunk pí harmaddal, és hozzáadunk 3m négyzetet: 3,24 egyenlő 3m négyzet. Osztunk 3-mal: m négyzet 1,08. Az m pozitív, tehát gyök 1,08, körülbelül 1,04 méter.', show: [lev(`3,24 − 3${N('m')}`, '0', `+ 3${N('m')},   : 3`), lev('1,08', N('m'), '√   (m &gt; 0)'), lev('√1,08 ≈ 1,04 m', 'm')] },
      { say: 'Itt a derivált pozitívból negatívba vált, tehát ez valóban maximum. Ezt le kell írni, 1 pontot ér.', show: [cs('g', { mutat: ['mx'] }), sor('amber', '•', 'V’ előjele + ⟶ −,   tehát maximum')] },
      { say: 'Az r négyzet 3,24 mínusz 1,08, az 2,16. Gyököt vonunk: a sugár körülbelül 1,47 méter.', show: [lev(N('r'), '3,24 − 1,08 = 2,16', '√'), lev('r', '√2,16 ≈ 1,47 m')] },
      { say: 'A maximális térfogat pí per 3-szor 2,16-szor gyök 1,08, körülbelül 2,35 köbméter.', show: [lev('V', `${tort('π', 3)} · 2,16 · √1,08`, '', { uj: true }), telj(valasz('c) r ≈ <b>1,47 m</b>,   m ≈ <b>1,04 m</b>,   V ≈ <b>2,35 m³</b>'))] },
    ] },
    // 22
    { kicker: '7. feladat', title: '7. feladat: mire ment el a pont?', steps: [
      { say: 'A c) rész 8 pontja: a Pitagorasz-összefüggés, a térfogat egy változóval, a derivált nullhelyének gondolata, a derivált, az m, a maximum indoklása, az r és a térfogat. Mind 1-1 pont.',
        show: pontok(`r² kifejezve: 1 + V(m): 1 + V’ = 0 elve: 1 + V’: 1 + m: 1 + indoklás: 1 + r: 1 + V: 1`) },
      { say: 'Ellenőrzés: a b) rész kupaca 2,30, a maximum 2,35 köbméter. A maximum valóban nagyobb, de alig. Szabó úr kupaca majdnem a legnagyobb volt.', show: ELL('b) 2,30 m³ &lt; c) 2,35 m³') },
      { say: 'Szép összefüggés: az r négyzet, a 2,16, a duplája az m négyzetnek, az 1,08-nak. Gyököt vonva r egyenlő gyök 2-ször m. Ez bármekkora alkotónál így van.', show: [lev(N('r'), `2 · 1,08 = 2${N('m')}`, '√'), lev('r', '√2 · m', 'mindig így van!')] },
      { say: 'Megoldható az alkotó hajlásszögével is: az útmutató második megoldása így halad. Deriválni viszont az első út könnyebb.', show: sor('indigo', '↺', 'másik út: r = 1,8 cos α,   m = 1,8 sin α') },
      { say: 'A tipikus hiba: a maximum indoklása elmarad, vagy csak az m-et adják meg. Három dolgot kérdeztek!', show: jegyzet('Három adat a válasz: r, m és V. És ne maradjon el az előjelváltás!') },
    ] },
    // 23
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Hajlásszögnél először rajzold meg a merőleges vetületet.', show: sor('blue', '1', 'egyenes és sík szöge: az egyenes és a merőleges <b>vetülete</b>') },
      { say: 'Víznél az első kérdés: milyen test a víz? Gúla, kúp vagy csonka kúp? Csonka testnél egészítsd ki, vagy nézd a levegőt!', show: sor('cyan', '2', 'víz: milyen test?   Csonka ⟶ egészítsd ki, vagy nézd a levegőt') },
      { say: 'Becslésnél mindkét határt külön indokold, és nézd meg, elérhető-e az egyenlőség.', show: sor('amber', '3', 'becslés: mindkét határ indoklása, elérhető-e az egyenlőség') },
      { say: 'Szélsőértéknél a Pitagorasz-tételből azt fejezd ki, ami négyzeten van.', show: sor('green', '4', 'szélsőérték: r²-et fejezd ki, írd oda a tartományt, indokold a maximumot') },
      { say: 'Ebből a témából maradt még egy forgástest a 2024 októberi 6. feladatban, azt a 14.4-es emelt feladatvideóban oldjuk meg. A vályú feladatának a legelős része pedig a 7.2-es emelt videóban van.',
        show: sor('indigo', '↺', '2024. október 6. b): a 14.4-es;   2022. október 6. a): a 7.2-es emelt feladatvideóban') },
    ] },
    // 24
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hat érettségi feladatrész, 34 pont! Jöjjön a házi kihívás. Egy kúp alakú, csúcsával lefelé álló tartály 2 méter mély, a nyílásának sugara 1 méter. a) Hány liter víz van benne, ha 1 méter magasan áll a víz? b) Hány centivel emelkedik a vízszint, ha még 100 liter vizet öntünk bele?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Egy forgáskúp alakú, csúcsával lefelé álló tartály 2 m mély, nyílásának sugara 1 m.\na) Hány liter víz van benne, ha 1 m magasan áll a víz?\nb) Hány centiméterrel emelkedik a vízszint, ha még 100 liter vizet öntünk bele?' } },
      { say: 'Segítség: a víz sugara mindig a fele a vízmagasságnak. Az eredmény körülbelül 262 liter, és körülbelül 11 centi.', show: jegyzet('Tipp:  r = x/2, ezért V = πx³/12.      Eredmény: ≈ 262 liter és ≈ 11,4 cm') },
      { say: 'A következő altémában a gömb és az összetett testek jönnek. Ügyes voltál, szia!', show: eredmeny('Gúla, kúp, csonka test: kész! 💪') },
    ] },
  ],
});
