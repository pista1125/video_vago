// Érettségi · Emelt szint · 14. Térgeometria · 14.3 Gúla, kúp és csonka testek · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/14-tergeometria/03-gula-kup (theory.tsx, examples.tsx, emelt részek); weboldal-kulcs: e-gula-kup.
// Csak elmélet és kidolgozott minták; a hivatalos emelt szintű feladatok a párjában vannak: ../emelt_feladatmegoldas. A középszintű tananyagra (../tananyag) épül.
// A 12.1 emelt tananyag gúlája (12-es alapél, 10-es magasság) és a 11.6 emelt kúpja (540 cm³) itt nem szerepel; a beírt és köré írt gömb a 14.4-é.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../abrak143.js és a közös ../../ter.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, lev, SZUNET } = require('../../../../engine/elemek');
const T = require('../../ter');
const { alatta, gula4, haromszog, koz } = require('../abrak143');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`, K3 = (x) => `${x}<sup>3</sup>`;
const mo = 'm<sub>o</sub>', G3 = (x) => `<sup>3</sup>√${x}`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const TR = (id, svg, leiras, w) => T.TR(id, svg, leiras, w);

// levezetéssor széles bal oldallal (a kártya minden sora ugyanazzal a szélességgel, hogy az egyenlőségjelek egymás alatt maradjanak)
const szl = (w) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;text-align:right;white-space:nowrap">${b}</span>`, j, muv, o);

// 3–4. a csonka kúp kiegészítése: tengelymetszet, R = 6, r = 2,4, m = 6 → a teljes magasság 10
const P3 = { A: [-6, 0], B: [6, 0], C: [2.4, 6], D: [-2.4, 6], S: [0, 10], O: [0, 0], Q: [0, 6] };
const F3 = T.sik({ W: 520, hmax: 480, P: P3 }, [{ t: 'lap', p: ['A', 'B', 'C', 'D'], fill: 'kek', szin: 'blue', op: 0.35 }, { t: 'lap', k: 'kis', r: true, p: ['D', 'C', 'S'], fill: 'sarga', szin: 'amber', op: 0.6 },
  { t: 'szak', k: 'kis', r: true, a: 'Q', b: 'S', szin: 'red', w: 6 }, { t: 'old', k: 'kis', r: true, a: 'Q', b: 'S', nev: 'h', tav: 20, szin: 'red' }, { t: 'pont', k: 'kis', r: true, p: 'S', nev: 'S', d: 'f', pr: 5 },
  { t: 'szak', a: 'O', b: 'Q', szin: 'purple', w: 6 }, { t: 'old', a: 'O', b: 'Q', nev: 'm', tav: 24, szin: 'purple' }, { t: 'szak', a: 'Q', b: 'C', szin: 'green', w: 6 }, { t: 'old', a: 'Q', b: 'C', nev: 'r', tav: -24, szin: 'green' }, { t: 'szak', a: 'O', b: 'B', szin: 'green', w: 6 }, { t: 'old', a: 'O', b: 'B', nev: 'R', tav: -26, szin: 'green' }]);
const F4 = T.ter({ W: 460, hmax: 480, yaw: 0 }, [{ t: 'forgas', prof: [[6, 0], [2.4, 6]] }, { t: 'forgas', k: 'kis', c: [0, 0, 6], prof: [[2.4, 0], [0, 4]], fill: 'sarga', szin: 'amber', op: 0.6 }, { t: 'pont', p: [0, 0, 10], nev: 'S', d: 'f', pr: 5 }]);
// 5. csonkagúla kiegészítve
const X5 = T.csonkaGula(4, 8, 4, 5);
const F5 = T.ter({ W: 520, hmax: 480, P: { ...X5.P, S: [0, 0, 10] } }, [T.test(X5), { t: 'lap', p: ['A', 'B', 'C', 'D'], fill: 'zold', op: 0.4, szin: false }, { t: 'lap', p: ['A1', 'B1', 'C1', 'D1'], fill: 'sarga', op: 0.8, szin: false }, ...['A1', 'B1', 'C1', 'D1'].map((p) => ({ t: 'szak', a: p, b: 'S', szin: 'szurke', w: 4, szagg: true })),
  { t: 'pont', p: 'S', nev: 'S', d: 'f', pr: 5 }, { t: 'tx', p: [-0.4, -2, 0], s: 'T<sub>1</sub>', szin: 'green', m: 40 }, { t: 'tx', p: [0, 0, 5], s: 'T<sub>2</sub>', szin: 'amber', m: 40 }]);
// 6. a csonka kúp palástja kiterítve: körgyűrűcikk (külső sugár x + a, belső x)
const pol = (r, f) => [r * Math.cos(f * Math.PI / 180), r * Math.sin(f * Math.PI / 180)];
const F6 = T.sik({ W: 520, hmax: 460 }, [{ t: 'cikk', c: [0, 0], sug: 10, t1: 205, t2: 335, fill: 'kek', szin: 'blue', op: 0.4, w: 4 }, { t: 'cikk', c: [0, 0], sug: 4, t1: 205, t2: 335, fill: 'feher', szin: 'szurke', op: 0.95, w: 4 },
  { t: 'szak', k: 'x', r: true, a: [0, 0], b: pol(4, 335), szin: 'amber', w: 7 }, { t: 'old', k: 'x', r: true, a: [0, 0], b: pol(4, 335), nev: 'x', tav: 24, szin: 'amber' }, { t: 'szak', k: 'x', r: true, a: pol(4, 335), b: pol(10, 335), szin: 'red', w: 7 }, { t: 'old', k: 'x', r: true, a: pol(4, 335), b: pol(10, 335), nev: 'a', tav: 24, szin: 'red' },
  { t: 'iv', k: 'i', r: true, c: [0, 0], sug: 10, t1: 205, t2: 335, szin: 'green', w: 9 }, { t: 'iv', k: 'i', r: true, c: [0, 0], sug: 4, t1: 205, t2: 335, szin: 'green', w: 9 }, { t: 'tx', k: 'i', r: true, p: [0, -8.6], s: '2Rπ', szin: 'green', m: 42 }, { t: 'tx', k: 'i', r: true, p: [0, -5.2], s: '2rπ', szin: 'green', m: 38 }]);
// 7–8. gúla: a = 8, az oldallap 60°-os → m = 4√3
const m7 = 4 * Math.sqrt(3);
const F7 = gula4(8, m7, { f: ['4', '', '8'], e: ['4√2', '', ''], a: '8', mag: 'm', eo: { tv: -22, dv: [26, 0] }, fo: { tv: 20, dv: [-6, 0] }, o: { W: 560, hmax: 480 }, plusz: [{ t: 'szog', k: 'al', r: true, c: 'F', a: 'O', b: 'S', nev: 'α', iv: 42, ld: 20 }, { t: 'szog', k: 'be', r: true, c: 'A', a: 'O', b: 'S', nev: 'β', szin: 'blue', iv: 60, ld: 22 }] });
const X8 = T.szabalyosGula(4, 8, m7), P8 = { ...X8.P, P: koz(X8.P.B, X8.P.S, 0.4) };
const F8 = T.ter({ W: 480, hmax: 330, P: P8, yaw: 38 }, [T.test(X8, { op: 0.2 }), { t: 'lap', k: 'h', r: true, p: ['A', 'P', 'C'], fill: 'sarga', szin: false, op: 0.75 }, { t: 'szog', k: 'h', r: true, c: 'P', a: 'A', b: 'C', iv: 30 }, { t: 'szak', k: 'h', r: true, a: 'A', b: 'P', szin: 'red', w: 6 }, { t: 'szak', k: 'h', r: true, a: 'P', b: 'C', szin: 'red', w: 6 }, { t: 'szak', k: 'h', r: true, a: 'A', b: 'C', szin: 'green', w: 5, szagg: true },
  { t: 'szak', k: 'el', r: true, a: 'B', b: 'S', szin: 'purple', w: 8 }, { t: 'pont', k: 'h', r: true, p: 'P', nev: 'P', d: 20, dd: 26, m: 32, pr: 6 }, ...['A', 'B', 'C', 'S'].map((p, i) => ({ t: 'pont', p, nev: p, d: ['b', 'l', 'j', 'f'][i], pr: 5 }))]);
const hh = Math.sqrt(51.2 - 32);
const F8s = T.sik({ W: 440, hmax: 200, pad: 20, P: { A: [-5.657, 0], C: [5.657, 0], P: [0, hh] } }, [{ t: 'lap', p: ['A', 'C', 'P'], fill: 'sarga', szin: false, op: 0.7 }, { t: 'szog', k: 'd', r: true, c: 'P', a: 'A', b: 'C', nev: 'δ', iv: 34, ld: 22 }, { t: 'szak', a: 'A', b: 'P', szin: 'red', w: 6 }, { t: 'szak', a: 'P', b: 'C', szin: 'red', w: 6 }, { t: 'szak', a: 'A', b: 'C', szin: 'green', w: 6 },
  { t: 'old', a: 'A', b: 'C', nev: '8√2', tav: -26, szin: 'green' }, { t: 'old', a: 'A', b: 'P', nev: '√51,2', tav: 28, szin: 'red', d: [-8, 0] }, { t: 'old', a: 'P', b: 'C', nev: '√51,2', tav: 28, szin: 'red', d: [8, 0] }, { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'C', nev: 'C', d: 'j' }, { t: 'pont', p: 'P', nev: 'P', d: 'f' }]);
// 9. szabályos tetraéder: él 6
const X9 = T.szabalyosGula(3, 6, 2 * Math.sqrt(6)), P9 = { ...X9.P, F: koz(X9.P.B, X9.P.C) };
const F9 = T.ter({ W: 520, hmax: 480, P: P9, yaw: 46 }, [T.test(X9, { op: 0.2 }), ...haromszog('e', 'O', 'A', 'S', ['2√3', 'm', ''], { fill: 'zold', bal: true, szin: 'blue', tv: -24, tm: 20 }), ...haromszog('f', 'O', 'F', 'S', ['√3', '', '3√3'], { dv: [-30, 4], da: [62, -6] }), { t: 'szog', k: 'f', r: true, c: 'F', a: 'O', b: 'S', iv: 34 },
  { t: 'old', a: 'A', b: 'S', nev: '6', tav: 26 }, ...['A', 'B', 'C', 'S'].map((p, i) => ({ t: 'pont', p, nev: p, d: ['b', 'l', 'j', 'f'][i], pr: 5 }))]);
// 10. párhuzamos síkkal elmetszett kúp
const F10 = T.ter({ W: 480, hmax: 480, yaw: 0 }, [{ t: 'forgas', prof: [[6, 0], [3.6, 4]] }, { t: 'forgas', k: 'f', c: [0, 0, 4], prof: [[3.6, 0], [0, 6]], fill: 'sarga', szin: 'amber', op: 0.7 }, { t: 'meret', a: [6, 0, 0], b: [6, 0, 10], nev: 'M', tav: -30 }, { t: 'meret', k: 'h', r: true, a: [-3.6, 0, 4], b: [-3.6, 0, 10], nev: 'h', tav: 46, szin: 'amber' }]);
// 11. a fejtörő: három egyenlő magas szelet
const sz11 = (i) => [[6 - 2 * i, 4 * i], [4 - 2 * i, 4 * i + 4]];
const F11 = T.ter({ W: 460, hmax: 500, yaw: 0 }, [[0, 'kek', 'blue'], [1, 'zold', 'green'], [2, 'sarga', 'amber']].map(([i, f, c]) => ({ t: 'forgas', prof: sz11(i), fill: f, szin: c, op: 0.6 })).concat([[0, 0, '19', 'blue'], [1, 4, '7', 'green'], [2, 8, '1', 'amber']].map(([i, z, s, c]) => ({ t: 'tx', k: 's' + i, r: true, p: [6 - 2 * i, 0, z + 1.8], s, szin: c, m: 48, d: [22, 0], a: 'start' }))));
// 12. pohár csúcsával lefelé: M = 12, a vízszint 12/∛2; 13. csúcsával fölfelé: M = 30, x ≈ 7,9
const x12 = 12 / Math.cbrt(2), x13 = 30 * (1 - Math.cbrt(0.4));
const F12 = T.ter({ W: 460, hmax: 500, yaw: 0, tilt: 14 }, [{ t: 'forgas', prof: [[0, 0], [x12 / 2.4, x12]], fill: 'viz', op: 0.85, szin: 'cyan', w: 4 }, { t: 'forgas', prof: [[0, 0], [5, 12]], nyitott: true, op: 0.1 }, { t: 'meret', a: [5, 0, 0], b: [5, 0, 12], nev: '12', tav: -34 }, { t: 'meret', a: [-5, 0, 0], b: [-5, 0, x12], nev: 'x', tav: 20, szin: 'cyan' }]);
const r13 = (z) => 12 * (30 - z) / 30;
const F13 = T.ter({ W: 500, hmax: 500, yaw: 0, tilt: 14 }, [{ t: 'forgas', prof: [[12, 0], [r13(x13), x13]], fill: 'viz', op: 0.85, szin: 'cyan', w: 4 }, { t: 'forgas', prof: [[12, 0], [0, 30]], op: 0.1 }, { t: 'forgas', k: 'l', r: true, c: [0, 0, x13], prof: [[r13(x13), 0], [0, 30 - x13]], fill: 'sarga', szin: 'amber', op: 0.55 }, { t: 'meret', a: [12, 0, 0], b: [12, 0, 30], nev: '30', tav: -34 }, { t: 'meret', a: [-12, 0, 0], b: [-12, 0, x13], nev: 'x', tav: 28, szin: 'cyan' }]);
// 14. élarányok: SA' : SA = 1/2, SB' : SB = 2/3, SC' : SC = 3/4
const X14 = T.gula([[0, 0], [5, -5], [10, 2]], [5, -1, 9]), S14 = X14.P.S, P14 = { ...X14.P, A2: koz(S14, X14.P.A, 1 / 2), B2: koz(S14, X14.P.B, 2 / 3), C2: koz(S14, X14.P.C, 3 / 4) };
const F14 = T.ter({ W: 520, hmax: 480, P: P14, yaw: 10 }, [T.test(X14, { op: 0.2 }), T.test({ P: { S: P14.S, A: P14.A2, B: P14.B2, C: P14.C2 }, lapok: X14.lapok }, { fill: 'sarga', szin: 'amber', op: 0.6 }),
  { t: 'pont', p: 'A', nev: 'A', d: 'b', pr: 5 }, { t: 'pont', p: 'B', nev: 'B', d: 'l', pr: 5 }, { t: 'pont', p: 'C', nev: 'C', d: 'j', pr: 5 }, { t: 'pont', p: 'S', nev: 'S', d: 'f', pr: 5 }, { t: 'pont', p: 'A2', nev: 'A’', d: 'b', szin: 'amber' }, { t: 'pont', p: 'B2', nev: 'B’', d: 'j', szin: 'amber', dd: 32 }, { t: 'pont', p: 'C2', nev: 'C’', d: 'j', szin: 'amber' }]);
// 15. gúlába írt kocka: a = 6, m = 12, x = 4
const K15 = T.szabalyosHasab(4, 4, 4);
const F15 = T.ter({ W: 400, hmax: 310 }, [T.test(T.szabalyosGula(4, 6, 12), { op: 0.15 }), T.test(K15, { fill: 'sarga', szin: 'amber', op: 0.6 })]);
const F15s = T.sik({ W: 340, hmax: 300, pad: 20, P: { A: [-3, 0], B: [3, 0], S: [0, 12], O: [0, 0], Q: [0, 4] } }, [{ t: 'lap', p: ['A', 'B', 'S'], fill: 'kek', szin: 'blue', op: 0.25 }, { t: 'lap', p: [[-2, 0], [2, 0], [2, 4], [-2, 4]], fill: 'sarga', szin: 'amber', op: 0.7 }, { t: 'szak', a: 'O', b: 'S', szin: 'purple', w: 4, szagg: true }, { t: 'meret', a: [3, 4], b: [3, 12], nev: '12 − x', tav: -20, szin: 'purple' }, { t: 'meret', a: [3, 0], b: [3, 4], nev: 'x', tav: -20, szin: 'amber' }, { t: 'old', a: 'A', b: 'B', nev: '6', tav: -26 }]);
// 16. kúpba írt henger: R = 9, M = 12, r = 6, m = 4
const F16 = T.ter({ W: 460, hmax: 280, yaw: 0 }, [T.kup(9, 12, { op: 0.15 }), T.henger(6, 4, { fill: 'sarga', szin: 'amber', op: 0.6 })]);
const F16s = T.sik({ W: 440, hmax: 260, pad: 20, P: { A: [-9, 0], B: [9, 0], S: [0, 12], O: [0, 0], Q: [0, 4], C: [6, 4] } }, [{ t: 'lap', p: ['A', 'B', 'S'], fill: 'kek', szin: 'blue', op: 0.25 }, { t: 'lap', p: [[-6, 0], [6, 0], [6, 4], [-6, 4]], fill: 'sarga', szin: 'amber', op: 0.7 }, { t: 'szak', a: 'O', b: 'S', szin: 'purple', w: 5, szagg: true }, { t: 'szak', a: 'Q', b: 'C', szin: 'red', w: 6 }, { t: 'old', a: 'Q', b: 'C', nev: 'r', tav: 20, szin: 'red', d: [-12, 0] }, { t: 'old', a: 'O', b: 'B', nev: '9', tav: -26 }, { t: 'meret', a: [-9, 0], b: [-9, 12], nev: '12', tav: 20, szin: 'purple' }, { t: 'old', a: [-6, 0], b: [-6, 4], nev: 'm', tav: -24, szin: 'amber' }]);
// 18. Most te jössz: szabályos háromoldalú gúla, a = 6, m = 6
const X18 = T.szabalyosGula(3, 6, 6), P18 = { ...X18.P, F: koz(X18.P.B, X18.P.C) };
const F18 = T.ter({ W: 500, hmax: 420, P: P18, yaw: 46 }, [T.test(X18, { op: 0.2 }), ...haromszog('e', 'O', 'A', 'S', ['2√3', '6', ''], { fill: 'zold', bal: true, szin: 'blue', tv: -24, dv: [14, 0], tm: 20 }), ...haromszog('f', 'O', 'F', 'S', ['√3', '', ''], { dv: [-28, 4] }), { t: 'szog', k: 'f', r: true, c: 'F', a: 'O', b: 'S', iv: 34 }, { t: 'szog', k: 'e', r: true, c: 'A', a: 'O', b: 'S', iv: 46, szin: 'blue' }, ...['A', 'B', 'C', 'S'].map((p, i) => ({ t: 'pont', p, nev: p, d: ['b', 'l', 'j', 'f'][i], pr: 5 }))]);

module.exports = alatta({
  id: 'erettsegi_14_3_emelt_gula_kup',
  course: 'Érettségi · Emelt szint · 14. Térgeometria',
  lesson: 'Csonka testek, hajlásszögek, vízszint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az emelt szintű gúlák és kúpok jönnek: képletek levezetése, szögek a térben, és elmetszett testek.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy kúp alakú jégkrémtortát két vízszintes vágással három egyforma magas szeletre vágunk.',
      show: [{ t: 'emojik', e: ['🍰', '🔪'], at: 0.1 }, { t: 'iras', text: 'három egyforma magas szelet', at: 0.6 }] },
    { say: 'Hányszor annyit eszik, aki a legalsót kapja, mint aki a legfelsőt? Tippelj egy számot, a válasz a videóban lesz!',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.65 }] },
    { say: 'Ma ezekről lesz szó: a csonka testek képleteinek levezetése, hajlásszögek a gúlában, metszetek és vízszintek, végül a beírt testek.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Képletek levezetése', szo: 'levezetése' },
        { html: 'Hajlásszögek a gúlában', szo: 'hajlásszögek' },
        { html: 'Metszetek, vízszintek', szo: 'vízszintek' },
        { html: 'Beírt testek', szo: 'beírt' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 14.3', title: 'Gúla, kúp, csonka testek – emelt szint', steps: [] },
    // 2
    { kicker: 'Az emelt érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Az elmúlt évek 13 emelt szintű feladatsorából 6-ban volt gúla, kúp vagy csonka test.', show: kiemelt('purple', 'Majdnem minden második feladatsorban', 'A 2020–2026-os 13 emelt szintű feladatsorból 6-ban.') },
      { say: 'Kérhetnek hajlásszöget, például egy kilátó gerendái és a talaj között.', show: sor('blue', '1', 'hajlásszögek a térben – 4 pont körül') },
      { say: 'Gyakori a térfogat szokatlan köntösben: megdöntött vályú, homokkupac, közelítés hibája.', show: sor('green', '2', 'térfogat valós helyzetben, közelítés, becslés – 3–8 pont') },
      { say: 'És jöhet szélsőérték is: melyik kúp a legnagyobb?', show: sor('amber', '3', 'szélsőérték deriválással – 8 pont') },
      { say: 'Szóbelin pedig a csonka testek képletének levezetését is kérdezhetik. Ezzel kezdünk!', show: eredmeny('Kiegészítés + hasonlóság') },
    ] },
    // 3
    { kicker: 'Levezetés', title: 'A csonka kúp: egészítsd ki!', steps: [
      { say: 'A csonka kúp egy kúp, amelynek hiányzik a teteje. Rajzold vissza! Ez a tengelymetszet, a hiányzó kis kúp magassága legyen h.',
        show: [TR('m', F3, 'a csonka kúp tengelymetszete: húrtrapéz', 500), cs('m', { mutat: ['kis'] }), sor('blue', '•', 'visszarajzoljuk a levágott csúcsot')] },
      { say: 'A kis kúp hasonló a nagyhoz, mert a vágás párhuzamos az alappal. A magasságok aránya egyenlő a sugarak arányával: h per m plusz h egyenlő r per R.',
        show: lev(tort('h', 'm + h'), tort('r', 'R'), '· R(m + h)') },
      { say: 'Szorozz keresztbe: hR egyenlő mr plusz hr. Vonj ki hr-t, és emelj ki h-t: h-szor R mínusz r egyenlő mr.', show: [lev('hR', 'mr + hr', '− hr'), lev('h(R − r)', 'mr', ': (R − r)')] },
      { say: 'Osztunk R mínusz r-rel: a h egyenlő mr per R mínusz r.', show: lev('h', tort('mr', 'R − r')) },
      { say: 'Az egész kúp magassága m plusz h. Közös nevezőre hozva a számlálóban mR mínusz mr plusz mr áll, tehát az összeg mR per R mínusz r.', show: [lev('m + h', `m + ${tort('mr', 'R − r')}`, 'közös nevező', { uj: true }), lev('', tort('mR', 'R − r'))] },
      { say: 'Ez a két képlet számolásra is jó: így kapod meg, hol volt az eredeti csúcs.', show: telj(jegyzet('Az eredeti csúcs helyét is megadja, nem csak a bizonyításhoz kell!')) },
    ] },
    // 4
    { kicker: 'Levezetés', title: 'A csonka kúp térfogata', steps: [
      { say: 'A csonka kúp térfogata: nagy kúp mínusz kis kúp.', show: [TR('k', F4, 'csonka kúp, fölötte a levágott kis kúp', 440), lev('V', `${tort(`${N('R')}π(m + h)`, 3)} − ${tort(`${N('r')}πh`, 3)}`)] },
      { say: 'Írd be a két magasságot, az mR per R mínusz r-t és az mr per R mínusz r-t! Pí m per 3 kiemelhető, és marad R köb mínusz r köb per R mínusz r.', show: lev('', `${tort('πm', 3)} · ${tort(`${K3('R')} − ${K3('r')}`, 'R − r')}`, 'h és m + h beírva') },
      { say: 'Most jön a nevezetes azonosság: a köbök különbsége szorzattá alakítható.', show: lev('', `${tort('πm', 3)} · ${tort(`(R − r)(${N('R')} + Rr + ${N('r')})`, 'R − r')}`, 'azonosság') },
      { say: 'Az R mínusz r kiesik, és ott a függvénytábla képlete.', show: valasz(`V = ${tort('πm', 3)} · (${N('R')} + Rr + ${N('r')})`) },
      { say: 'Próbáld ki! R 12, r 4, m 10 esetén h 5, a teljes magasság 15. Nagy mínusz kis kúp: 720 pí mínusz 80 pí per 3. A képletből is 2080 pí per 3 jön, körülbelül 2178.',
        show: telj(ELL(`R = 12, r = 4, m = 10:   h = 5,   V = 720π − ${tort('80π', 3)} = ${tort('2080π', 3)} ≈ 2178`)) },
    ] },
    // 5
    { kicker: 'Levezetés', title: 'Ugyanez csonkagúlára', steps: [
      { say: 'A csonkagúla két alaplapja hasonló, az arányuk legyen lambda. A területek aránya lambda négyzet. Gyököt vonunk: a lambda a területek gyökeinek az aránya. És ugyanennyi a h aránya az m plusz h-hoz.',
        show: [TR('g', F5, 'csonkagúla az eredeti csúccsal', 500), lev(N('λ'), tort('T<sub>2</sub>', 'T<sub>1</sub>'), '√'), lev('λ', tort('√T<sub>2</sub>', '√T<sub>1</sub>')), lev(tort('h', 'm + h'), 'λ')] },
      { say: 'Látod a trükköt? Ugyanaz a számolás, csak R helyén gyök T egy, r helyén gyök T kettő áll.', show: sor('amber', '•', 'R helyett √T<sub>1</sub>,   r helyett √T<sub>2</sub>') },
      { say: 'A zárójelben R négyzetből T egy lesz, R r-ből a két gyök szorzata, r négyzetből T kettő.', show: valasz(`V = ${tort('m', 3)}(T<sub>1</sub> + √(T<sub>1</sub>T<sub>2</sub>) + T<sub>2</sub>)`) },
      { say: 'Nézd meg a két szélső esetet! Ha a fedőlap ponttá zsugorodik, T kettő nulla, és a gúla képletét kapod.', show: sor('blue', '•', `T<sub>2</sub> = 0:   V = ${tort('m · T<sub>1</sub>', 3)}   (gúla)`) },
      { say: 'Ha a két lap egyforma, háromszor T egy lesz a zárójelben, ez pedig a hasáb. A képlet mindkettőt tudja.', show: sor('blue', '•', 'T<sub>2</sub> = T<sub>1</sub>:   V = m · T<sub>1</sub>   (hasáb)') },
    ] },
    // 6
    { kicker: 'Levezetés', title: 'A csonka kúp palástja', steps: [
      { say: 'Terítsd ki a palástot! Egy nagy körcikkből hiányzik egy kicsi. A levágott kúp alkotója legyen x, a csonka kúpé a.',
        show: [TR('p', F6, 'a csonka kúp palástja kiterítve: körgyűrűcikk', 500), cs('p', { mutat: ['x'] }), sor('amber', '•', 'nagy körcikk − kis körcikk')] },
      { say: 'Az ívek az alapkörök kerületei. A palást tehát R pí-szer x plusz a, mínusz r pí-szer x.', show: [cs('p', { mutat: ['i'] }), lev('T', 'Rπ(x + a) − rπx', 'felbontás')] },
      { say: 'Bontsd fel, és emelj ki! R pí a, plusz pí x-szer R mínusz r.', show: lev('', 'Rπa + πx(R − r)') },
      { say: 'A hasonlóságból x per x plusz a egyenlő r per R. Keresztbe szorzunk: xR egyenlő rx plusz ar. Kivonunk rx-et, és kiemeljük az x-et: x-szer R mínusz r egyenlő ar.', show: [lev(tort('x', 'x + a'), tort('r', 'R'), '· R(x + a)', { uj: true }), lev('xR', 'rx + ar', '− rx'), lev('x(R − r)', 'ar')] },
      { say: 'Beírva: R pí a plusz pí a r, vagyis pí-szer R plusz r, szorozva a-val.', show: [lev('T', 'Rπa + π · ar', '', { uj: true }), valasz('T<sub>palást</sub> = π(R + r)a')] },
      { say: 'Az előbbi csonka kúpnál az alkotó gyök 100 plusz 64, körülbelül 12,81, a palást 16 pí-szer gyök 164, körülbelül 643,7.', show: telj(sor('green', '✓', `R = 12, r = 4, m = 10:   a = √(${N(10)} + ${N(8)}) = √164,   T = 16π · √164 ≈ 643,7`)) },
    ] },
    // 7
    { kicker: 'Hajlásszögek', title: 'Oldallap és oldalél ugyanabban a gúlában', steps: [
      { say: 'Egy négyzet alapú szabályos gúla alapéle 8, és az oldallapjai 60 fokos szöget zárnak be az alappal. Mekkora szöget zárnak be az oldalélek?',
        show: [TR('g', F7, 'négyzet alapú szabályos gúla, alapéle 8', 540), sor('blue', '?', 'a = 8 cm,   α = 60°,   β = ?')] },
      { say: 'Az oldallap szögét az élfelezőnél méred, a sárga háromszögben. A melletti befogó 4, a szög 60 fok: tangens 60 fok egyenlő m per 4. Szorzunk 4-gyel, a magasság 4 gyök 3. Az oldallap magassága 4 osztva koszinusz 60 fokkal, az 8.',
        show: [cs('g', { mutat: ['mag', 'f', 'F', 'al'] }), lev(tort('m', 4), 'tg 60° = √3', '· 4'), lev('m', '4√3 cm'), lev(mo, `${tort(4, 'cos 60°')} = 8 cm`)] },
      { say: 'Az oldalél szögét a csúcsnál méred, a zöld háromszögben. Itt a fél átló, 4 gyök 2 a befogó. A tangens 4 gyök 3 per 4 gyök 2, vagyis gyök 1,5. A szög körülbelül 50,8 fok.', show: [cs('g', { rejt: ['f', 'al', 'F'], mutat: ['e', 'be'] }), lev('tg β', `${tort('4√3', '4√2')} = √1,5`, '', { uj: true }), lev('β', '<b>50,8°</b>', '', { jel: '≈' })] },
      { say: 'Négyzetes gúlánál ez mindig így van: a két tangens aránya gyök 2, mert a fél átló gyök kétszerese a fél élnek.', show: sor('purple', '•', 'négyzet alapnál:   tg α = √2 · tg β') },
      { say: 'A felszín 64 plusz 4-szer 32, az 192 négyzetcenti. A térfogat 64-szer 4 gyök 3 per 3, körülbelül 147,8 köbcenti.', show: [lev('A', '64 + 4 · 32 = <b>192 cm²</b>'), lev('V', `${tort('64 · 4√3', 3)} ≈ <b>147,8 cm³</b>`)] },
    ] },
    // 8
    { kicker: 'Hajlásszögek', title: 'Két szomszédos oldallap szöge', steps: [
      { say: 'Ugyanennél a gúlánál mekkora szöget zár be két szomszédos oldallap? A metszésvonaluk a közös oldalél. Erre kell merőlegest állítani mindkét lapban, ugyanabban a pontban!',
        show: [TR('g', F8, 'a gúla, kiemelve a közös oldalél', 440), cs('g', { mutat: ['el'] }), OT('az SB élre merőleges mindkét lapban')] },
      { say: 'Legyen ez a P pont. Az AP az oldallap magassága az SB élhez. Az AP és a CP egyenlő, a szárak közti szög a kérdés.', show: [cs('g', { mutat: ['h'] }), sor('amber', '•', 'δ = az APC háromszög P-nél lévő szöge')] },
      { say: 'Az oldalél négyzete az oldallap magasságának és a fél alapélnek a négyzetösszege: 64 plusz 16, az 80. Az oldalél tehát gyök 80.',
        show: [lev(N('SB'), `${N(8)} + ${N(4)} = 80`, '√'), lev('SB', '√80')] },
      { say: 'Az oldallap területének kétszerese kétféleképpen: gyök 80-szor AP egyenlő 8-szor 8, vagyis 64. Négyzetre emelünk, és osztunk 80-nal: az AP négyzete 4096 per 80, az 51,2.',
        show: [lev('√80 · AP', '8 · 8 = 64', '( )²', { uj: true }), lev(`80 · ${N('AP')}`, '4096', ': 80'), lev(N('AP'), '51,2')] },
    ] },
    // 9
    { kicker: 'Hajlásszögek', title: 'Két szomszédos oldallap szöge – koszinusztétel', steps: [
      { say: 'Az APC háromszögben az AP és a CP négyzete is 51,2. Az AC az alap átlója, 8 gyök 2, a négyzete 128.',
        show: [TR('s', F8s, 'az APC egyenlő szárú háromszög', 440), cs('s', { mutat: ['d'] }), szl(400)(N('AC'), '(8√2)² = 128')] },
      { say: 'Koszinusztétel: 51,2 plusz 51,2 mínusz kétszer 51,2-szer koszinusz delta egyenlő 128. A kétszer 51,2 az 102,4. Kivonunk 102,4-et, és osztunk mínusz 102,4-del: a koszinusz delta mínusz 0,25.',
        show: [szl(400)('102,4 − 102,4 · cos δ', '128', '− 102,4', { uj: true }), szl(400)('−102,4 · cos δ', '25,6', ': (−102,4)'), szl(400)('cos δ', '−0,25')] },
      { say: 'A koszinusz negatív, tehát a szög tompa. A delta körülbelül 104,5 fok.', show: valasz('δ ≈ <b>104,5°</b>') },
      { say: 'A tipikus hiba, hogy 90 fokot írnak, mert az alapélek merőlegesek. A lapok szöge más: mindig a metszésvonalra merőlegesen mérd!', show: telj(jegyzet('Nem 90°! A lapszöget a <b>metszésvonalra merőlegesen</b> mérjük.')) },
    ] },
    // 10
    { kicker: 'Nevezetes gúla', title: 'A szabályos tetraéder', steps: [
      { say: 'A szabályos tetraéder minden éle egyenlő, mind a négy lapja szabályos háromszög. Legyen az él 6. A csúcs az alap súlypontja fölött van.',
        show: [TR('t', F9, 'szabályos tetraéder, éle 6', 500), sor('blue', '•', 'O az alap súlypontja')] },
      { say: 'A súlypont a magasságot 2 az 1-hez osztja. Az alap magassága 3 gyök 3, a csúcstól a súlypontig 2 gyök 3, az éltől gyök 3.', show: [cs('t', { mutat: ['e'] }), lev('AO', `${tort(2, 3)} · 3√3 = 2√3`)] },
      { say: 'Pitagorasz-tétellel m négyzet plusz 12 egyenlő 36. Kivonunk 12-t: m négyzet egyenlő 24. A magasság gyök 24, az 2 gyök 6. Általában az él gyök 6 harmada.', show: [lev(`${N('m')} + (2√3)²`, `${N(6)}`, '− 12', { uj: true }), lev(N('m'), '24', '√'), lev('m', '2√6', `általában ${tort('a√6', 3)}`)] },
      { say: 'A térfogat 9 gyök 3-szor 2 gyök 6 per 3, az 18 gyök 2, körülbelül 25,5. Általában a köb gyök 2 per 12.', show: [lev('V', tort('9√3 · 2√6', 3), '', { uj: true }), lev('', '18√2 ≈ 25,5', `általában ${tort('a³√2', 12)}`)] },
      { say: 'A lapok szöge a sárga háromszögben van: a koszinusza gyök 3 per 3 gyök 3, vagyis egyharmad. Körülbelül 70,5 fok.', show: [cs('t', { rejt: ['e'], mutat: ['f'] }), lev('cos φ', `${tort('√3', '3√3')} = ${tort(1, 3)}`, '', { uj: true }), valasz('φ ≈ <b>70,5°</b>')] },
    ] },
    // 11
    { kicker: 'Metszés síkkal', title: 'Hossz, terület, térfogat: három arány', steps: [
      { say: 'Vágj el egy kúpot vagy gúlát az alappal párhuzamosan! A csúcstól a vágás h távolságra van, az egész magasság M. A levágott csúcs hasonló az egészhez, az arány k egyenlő h per M.',
        show: [TR('k', F10, 'kúp, az alappal párhuzamosan elvágva', 460), cs('k', { mutat: ['h'] }), sor('amber', '1', `k = ${tort('h', 'M')}`)] },
      { say: 'A hosszak k-szorosak: a sugár, az alkotó, az alapél.', show: sor('green', '2', 'hosszak (sugár, él, alkotó): k-szoros') },
      { say: 'A területek k négyzetszeresek: a metszet és a levágott palást is.', show: sor('blue', '3', `területek (metszet, palást): ${N('k')}-szeres`) },
      { say: 'A térfogat k köbszörös.', show: sor('purple', '4', `térfogat: ${K3('k')}-szeres`) },
      { say: 'Az alul maradó csonka test térfogata az egésznek 1 mínusz k köb része. Ez gyakran gyorsabb, mint a csonka képlet.', show: telj(eredmeny(`V<sub>csonka</sub> = (1 − ${K3('k')}) · V`)) },
      { say: 'De vigyázz: a csonka test nem hasonló az egészhez, rá nincs k köb!', show: telj(jegyzet('Hasonló: csak a <b>levágott csúcs</b> és az egész.')) },
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: három szelet torta', steps: [
      { say: 'És itt a videó eleji kérdés! A kúp alakú tortát három egyforma magas szeletre vágtuk. A felső szelet kis kúp, legyen a térfogata 1 egység.',
        show: [TR('t', F11, 'kúp három egyenlő magas szeletre vágva', 440), cs('t', { mutat: ['s2'] }), lev('felső', '1 egység')] },
      { say: 'A felső kettő együtt is kúp, kétszer olyan magas. A térfogata 2 a köbön, vagyis 8 egység. A középső szelet 8 mínusz 1, az 7.', show: [cs('t', { mutat: ['s1'] }), lev('felső kettő', `${K3(2)} = 8`, 'kétszer olyan magas', { uj: true }), lev('középső', '8 − 1 = 7')] },
      { say: 'Az egész háromszor olyan magas: 3 a köbön, az 27. Az alsó szelet 27 mínusz 8, az 19.', show: [cs('t', { mutat: ['s0'] }), lev('az egész', `${K3(3)} = 27`, 'háromszor olyan magas', { uj: true }), lev('alsó', '27 − 8 = 19')] },
      { say: 'Az alsó szelet tehát 19-szer akkora, mint a felső! A tipped közel volt?', show: valasz('<b>19-szer</b> annyi   (1 : 7 : 19)') },
      { say: 'A torta több mint kétharmada az alsó harmadban van.', show: ELL(`1 + 7 + 19 = 27,      ${tort(19, 27)} ≈ 70%`) },
    ] },
    // 13
    { kicker: 'Vízszint', title: 'Pohár csúcsával lefelé: meddig töltsd?', steps: [
      { say: 'Egy kúp alakú pohár 12 centi magas, a csúcsa lent van. Milyen magasan áll benne az ital, ha pontosan félig van?', show: [TR('p', F12, 'kúp alakú pohár a csúcsával lefelé, benne ital', 440), sor('blue', '?', 'M = 12 cm,   V fele   ⟶   x = ?')] },
      { say: 'Az ital is kúp, és hasonló a pohárhoz. Az arány x per 12, a térfogatarány ennek a köbe, és ez legyen egyketted.', show: lev(`(${tort('x', 12)})<sup>3</sup>`, tort(1, 2), '<sup>3</sup>√') },
      { say: 'Köbgyököt vonsz: x per 12 egyenlő 1 per köbgyök 2. Szorzol 12-vel: x egyenlő 12 per köbgyök 2, körülbelül 9,52 centi.', show: [lev(tort('x', 12), tort(1, G3(2)), '· 12'), lev('x', tort(12, G3(2))), valasz('x ≈ <b>9,52 cm</b>')] },
      { say: 'A pohár tehát a magasságának 79 százalékánál van félig. A sugár nem is kellett!', show: sor('green', '!', `1 : ${G3(2)} ≈ 0,794   ⟶   79%`) },
      { say: 'A tipikus hiba: négyzetgyököt vonnak köbgyök helyett. A térfogathoz a harmadik hatvány tartozik.', show: telj(jegyzet('Térfogat ⟶ köbgyök!   Négyzetgyök csak területhez való.')) },
    ] },
    // 14
    { kicker: 'Vízszint', title: 'Csúcsával fölfelé: a levegőt nézd!', steps: [
      { say: 'Egy kúp alakú tartály a talpán áll, a magassága 30 centi, és 60 százalékig van tele. Milyen magas a vízszint?', show: [TR('t', F13, 'kúp alakú tartály az alapján állva, alul víz', 480), sor('blue', '?', 'M = 30 cm,   60% víz   ⟶   x = ?')] },
      { say: 'Itt a víz csonka kúp, tehát nem hasonló a tartályhoz. A levegő viszont fölül kis kúp! Az 40 százalék.', show: [cs('t', { mutat: ['l'] }), sor('amber', '•', 'a levegő hasonló:   40%')] },
      { say: 'A levegő magassága 30 mínusz x. Az arány köbe 0,4.', show: lev(`(${tort('30 − x', 30)})<sup>3</sup>`, '0,4', '<sup>3</sup>√') },
      { say: 'Köbgyököt vonunk, majd szorzunk 30-cal. 30 mínusz x egyenlő 30-szor köbgyök 0,4, ez körülbelül 22,1 centi.', show: [lev(tort('30 − x', 30), G3('0,4'), '· 30'), lev('30 − x', `30 · ${G3('0,4')} ≈ 22,1`, '+ x,   − 22,1')] },
      { say: 'Hozzáadunk x-et, és kivonunk 22,1-et: a víz csak 7,9 centi magasan áll, pedig a tartály több mint félig van.', show: [lev('30 − 22,1', 'x', '', { jel: '≈' }), valasz('x ≈ <b>7,9 cm</b>')] },
      { say: 'Az első kérdésed mindig ez legyen: hol van a csúcs, és melyik rész a hasonló?', show: telj(jegyzet('Csúcs lent: a víz a kis kúp.      Csúcs fent: a levegő a kis kúp.')) },
    ] },
    // 15
    { kicker: 'Metszés síkkal', title: 'Ferde metszet: az élarányok szorzata', steps: [
      { say: 'Mi van, ha a vágás ferde? Háromszög alapú gúlánál van egy nagyon hasznos szabály. A sík az S-ből induló éleket az A vessző, B vessző, C vessző pontban metszi.',
        show: [TR('f', F14, 'háromszög alapú gúla, három oldalélén egy-egy pont', 500), sor('blue', '1', 'metszéspontok: A’, B’, C’')] },
      { say: 'Legyen az SAB lap az alap. Az SA vessző B vessző és az SAB háromszög szöge közös, ezért a területarány a két élarány szorzata.', show: sor('amber', '2', `${tort('T<sub>SA’B’</sub>', 'T<sub>SAB</sub>')} = ${tort('SA’', 'SA')} · ${tort('SB’', 'SB')}`) },
      { say: 'A magasság a C-ből, illetve a C vesszőből indul. Az arányuk SC vessző per SC.', show: sor('green', '3', `magasságok aránya: ${tort('SC’', 'SC')}`) },
      { say: 'A térfogatarány tehát a három élarány szorzata.', show: telj(kiemelt('purple', 'Ferde síkkal levágott csúcs', `${tort('V’', 'V')} = ${tort('SA’', 'SA')} · ${tort('SB’', 'SB')} · ${tort('SC’', 'SC')}   (csak <b>háromszög</b> alapú gúlánál!)`)) },
      { say: 'Ha például az arányok egyketted, kétharmad és háromnegyed, a levágott rész az egész negyede. Négyszög alapú gúlát előbb bonts két háromszög alapúra!', show: telj(sor('blue', '✎', `${tort(1, 2)} · ${tort(2, 3)} · ${tort(3, 4)} = ${tort(1, 4)}      Négyszög alap: bontsd ketté!`)) },
    ] },
    // 16
    { kicker: 'Beírt testek', title: 'Kocka a gúlában', steps: [
      { say: 'Egy négyzet alapú szabályos gúla alapéle 6, a magassága 12. Kockát írunk bele: az alja az alapon fekszik, a felső csúcsai az oldaléleken vannak. Mekkora a kocka éle?',
        show: [TR('k', F15, 'gúla, benne kocka', 380), sor('blue', '?', 'a = 6,   m = 12,   x = ?')] },
      { say: 'A kocka fölött egy kis gúla marad. Az alapéle x, a magassága 12 mínusz x, és hasonló a nagyhoz.', show: [TR('s', F15s, 'a gúla metszete: háromszögben négyzet', 380), sor('amber', '•', 'a kocka fölött: hasonló kis gúla')] },
      { say: 'Az arány: x per 6 egyenlő 12 mínusz x per 12. Szorzunk 72-vel, a két nevező szorzatával.', show: lev(tort('x', 6), tort('12 − x', 12), '· 72') },
      { say: '12x egyenlő 6-szor 12 mínusz x, vagyis 72 mínusz 6x. Hozzáadunk 6x-et: 18x egyenlő 72. Osztunk 18-cal, az x egyenlő 4.', show: [lev('12x', '72 − 6x', '+ 6x'), lev('18x', '72', ': 18'), valasz('x = <b>4</b>')] },
      { say: 'A kocka térfogata 64, a gúláé 144, tehát a gúla négykilencedét tölti ki. A recept beírt testnél: keresd meg a fölötte maradó hasonló testet!', show: telj(sor('purple', '•', `kocka: 64,   gúla: ${tort('36 · 12', 3)} = 144   ⟶   a kocka a gúla ${tort(4, 9)} része`)) },
    ] },
    // 17
    { kicker: 'Beírt testek', title: 'A legnagyobb henger a kúpban', steps: [
      { say: 'Egy 9 centi sugarú, 12 centi magas kúpba a lehető legnagyobb térfogatú hengert írjuk. Mekkora a sugara?', show: [TR('h', F16, 'kúp, benne henger', 440), TR('s', F16s, 'a tengelymetszet: egyenlő szárú háromszögben téglalap', 440), sor('blue', '?', 'R = 9,   M = 12,   V maximális')] },
      { say: 'A henger fölött hasonló kis kúp van: 12 mínusz m per 12 egyenlő r per 9. Szorzunk 12-vel: 12 mínusz m egyenlő négyharmad r. Átrendezve az m egyenlő 12 mínusz négyharmad r.', show: [lev(tort('12 − m', 12), tort('r', 9), '· 12'), lev('12 − m', `${tort(4, 3)}r`, `+ m,   − ${tort(4, 3)}r`), lev(`12 − ${tort(4, 3)}r`, 'm')] },
      { say: 'A henger térfogata r négyzet pí-szer m. Az m-et beírva egyváltozós függvényt kapsz: pí-szer 12 r négyzet mínusz négyharmad r köb, ahol r 0 és 9 között van.', show: [lev('V', `${N('r')}π · m`, '', { uj: true }), lev('V(r)', `π(12${N('r')} − ${tort(4, 3)}${K3('r')})`, '0 &lt; r &lt; 9')] },
    ] },
    // 18
    { kicker: 'Beírt testek', title: 'A legnagyobb henger – a derivált', steps: [
      { say: 'Deriválunk: pí-szer 24r mínusz 4r négyzet. Kiemelünk 4r-t: 4 pí r-szer 6 mínusz r.', show: [TR('s', F16s, 'a tengelymetszet: egyenlő szárú háromszögben téglalap', 440), lev('V’(r)', `π(24r − 4${N('r')})`, 'kiemelés'), lev('', '4πr(6 − r)')] },
      { say: 'Hol nulla a derivált? Az r pozitív, tehát oszthatunk 4 pí r-rel: 6 mínusz r egyenlő nulla, az r tehát 6.', show: [lev('4πr(6 − r)', '0', ': 4πr   (r &gt; 0)', { uj: true }), lev('6 − r', '0', '+ r'), lev('6', 'r')] },
      { say: '6 előtt a derivált pozitív, utána negatív, tehát itt maximum van.', show: sor('green', '•', 'V’ előjele r = 6-nál: + ⟶ −, ez maximum') },
      { say: 'A magasság 12 mínusz négyharmadszor 6, az 4. A térfogat 36 pí-szer 4, vagyis 144 pí köbcenti, körülbelül 452,4. Ez mindig a kúp négykilenced része, és r az R kétharmada.', show: [lev('m', `12 − ${tort(4, 3)} · 6 = 4`), lev('V', `${N(6)}π · 4 = 144π`), valasz('r = <b>6 cm</b>,  V ≈ <b>452,4 cm³</b>')] },
      { say: 'A deriválás részletei a 10.3-as emelt videóban vannak. Itt a lényeg a hasonlóság: abból lesz egy változó.', show: telj(jegyzet('Hasonlóságból egy változó, aztán derivált + előjelváltás. (10.3-as videó)')) },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy szabályos háromoldalú gúla alapéle 6 centi, az oldalélei 60 fokos szöget zárnak be az alappal. a) Mekkora a térfogata? b) Mekkora szöget zárnak be az oldallapok az alappal? c) A gúlát félmagasságban, az alappal párhuzamosan elvágjuk. Mekkora a csonkagúla térfogata? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 3, html: 'Egy szabályos háromoldalú gúla alapéle 6 cm, oldalélei 60°-os szöget zárnak be az alap síkjával.\na)  Mekkora a gúla térfogata?\nb)  Mekkora szöget zárnak be az oldallapok az alap síkjával?\nc)  A gúlát félmagasságban, az alappal párhuzamosan elvágjuk. Mekkora a keletkező csonkagúla térfogata?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 20
    { kicker: 'Gyakorlás', title: 'Megoldás: háromoldalú gúla', steps: [
      { say: 'Az oldalélnél a csúcs és a súlypont távolsága kell: kétharmadszor 3 gyök 3, az 2 gyök 3. A tangens 60 fok m per 2 gyök 3. Szorzunk 2 gyök 3-mal: a magasság 6 centi.',
        show: [TR('g', F18, 'szabályos háromoldalú gúla, alapéle 6', 480), cs('g', { mutat: ['e'] }), lev('AO', `${tort(2, 3)} · 3√3 = 2√3`), lev(tort('m', '2√3'), 'tg 60° = √3', '· 2√3'), lev('m', '6 cm')] },
      { say: 'Az alap területe 9 gyök 3. A térfogat 9 gyök 3-szor 6 per 3, az 18 gyök 3, körülbelül 31,2 köbcenti.', show: lev('a)   V', `${tort('9√3 · 6', 3)} = 18√3`, '≈ 31,2 cm³', { uj: true }) },
      { say: 'Az oldallapnál az élfelező és a súlypont távolsága kell, ez gyök 3. A tangens 6 per gyök 3, a szög körülbelül 73,9 fok.', show: [cs('g', { rejt: ['e'], mutat: ['f'] }), lev('b)   tg φ', `${tort(6, '√3')} = 2√3`, 'φ ≈ 73,9°', { uj: true })] },
      { say: 'Félmagasságban k egyketted, a levágott csúcs nyolcad. A csonkagúla hétnyolcad rész, körülbelül 27,3 köbcenti.', show: lev('c)   V<sub>csonka</sub>', `(1 − ${tort(1, 8)}) · 18√3`, '≈ 27,3 cm³', { uj: true }) },
      { say: 'Ha a b) részben 60 foknál kisebb szög jött ki, a két távolságot cserélted fel. Az oldallap mindig meredekebb az oldalélnél!', show: [telj(valasz('a) <b>31,2 cm³</b>      b) <b>73,9°</b>      c) <b>27,3 cm³</b>')), telj(jegyzet('Az oldallap mindig <b>meredekebb</b>, mint az oldalél!'))] },
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A csonka testek képlete kiegészítéssel jön: teljes test mínusz levágott csúcs, és a köbök különbségének azonossága.', show: sor('blue', '1', `kiegészítés:   h = ${tort('mr', 'R − r')},   majd ${K3('R')} − ${K3('r')} szorzattá`) },
      { say: 'Szögeknél az oldallapot az élfelezőnél, az oldalélt a csúcsnál, két lap szögét a metszésvonalra merőlegesen méred.', show: sor('amber', '2', 'oldallap: élfelező;   oldalél: csúcs;   két lap: ⊥ a metszésvonalra') },
      { say: 'Párhuzamos metszésnél az arányok k, k négyzet, k köb. Vízszintnél nézd meg, hol van a csúcs!', show: sor('green', '3', `k, ${N('k')}, ${K3('k')};   csonka rész: 1 − ${K3('k')};   vízszint ⟶ köbgyök`) },
      { say: 'Ferde metszetnél háromszög alapú gúlában az élarányok szorzódnak. Beírt testnél keresd a fölötte maradó hasonló testet!', show: sor('purple', '4', 'ferde vágás: élarányok szorzata;   beírt test: hasonló kis test fölötte') },
      { say: 'A következő videóban emelt szintű érettségi feladatokon használjuk mindezt. Ügyes voltál, szia!', show: eredmeny('Hasonlóság a térben is! 💪') },
    ] },
  ],
});
function OT(html) { return sor('amber', '💡', html); }
