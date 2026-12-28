// Érettségi · 14. Térgeometria · 14.3 Gúla, kúp és csonka testek · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/14-tergeometria/03-gula-kup (theory.tsx, examples.tsx); weboldal-kulcs: e-gula-kup.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak143.js és a közös ../../ter.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev: lev0 } = require('../../../../engine/elemek');
const T = require('../../ter');
const { alatta, gula4, kupA, csonkaA, vodorA, dh, trap, eltol } = require('../abrak143');
// a levezetés jobb oldala ne törjön két sorba, és az egyenlőségjelek maradjanak egymás alatt
const lev = (bal, jobb, muv, o) => lev0(bal, `<span style="display:inline-block;width:0;white-space:nowrap">${jobb}</span>`, muv, o);

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const mo = 'm<sub>o</sub>';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);

// 3. a gúla részei
const F3 = gula4(10, 12, { mag: 'm', o: { W: 540, hmax: 450 }, plusz: [
  { t: 'lap', k: 'al', r: true, p: ['A', 'B', 'C', 'D'], fill: 'zold', op: 0.55, szin: 'green' }, { t: 'lap', k: 'ol', r: true, p: ['B', 'C', 'S'], fill: 'sarga', op: 0.7, szin: 'amber' },
  { t: 'szak', k: 'oe', r: true, a: 'A', b: 'S', szin: 'red', w: 9 }, { t: 'szak', k: 'ae', r: true, a: 'A', b: 'B', szin: 'green', w: 9 },
  { t: 'old', k: 'oe', r: true, a: 'A', b: 'S', nev: 'b', tav: 26, szin: 'red' }, { t: 'old', k: 'ae', r: true, a: 'A', b: 'B', nev: 'a', tav: -30, szin: 'green' }] });
// 4. a két derékszögű háromszög
const F4 = gula4(10, 12, { f: ['', '12', ''], e: ['', '', ''], a: '10', fo: { tm: 24 }, o: { W: 480, hmax: 340 } });
const F4f = dh(5, 12, { b: '5', m: '12', c: '13', q: 'c', p: ['O', 'F', 'S'], o: { W: 260, hmax: 245 } });
const F4e = dh(5 * Math.SQRT2, 12, { b: '5√2', m: '12', c: '√194', q: 'c', fill: 'zold', szin: 'blue', p: ['O', 'A', 'S'], o: { W: 290, hmax: 300 } });
// 5. a gúla hálója
const F5 = T.sik({ W: 520, hmax: 480, pad: 20 }, [T.haloGula(4, 10, 13), { t: 'szak', k: 'mo', r: true, a: [0, -5], b: [0, -18], szin: 'red', w: 6 }, { t: 'derek', k: 'mo', r: true, c: [0, -5], a: [5, -5], b: [0, -18], m: 20 }, { t: 'old', k: 'mo', r: true, a: [0, -5], b: [0, -18], nev: '13', tav: 26, szin: 'red' },
  { t: 'old', a: [-5, -5], b: [5, -5], nev: '10', tav: 26 }, { t: 'tx', k: 'al', r: true, p: [0, 1.4], s: '100', szin: 'green', m: 42 }, ...[[9, 0], [-9, 0], [0, 9]].map((p) => ({ t: 'tx', k: 'ol', r: true, p, s: '65', szin: 'blue', m: 42 }))]);
// 6. a kocka három egybevágó gúlája (közös csúcs: G)
const K = T.kocka(3), gl = (al, ...v) => T.test(eltol({ P: K.P, lapok: [al, ...al.map((x, i) => [x, al[(i + 1) % 4], 'G'])] }, v));
const F6 = T.ter({ W: 560, hmax: 480 }, [{ ...T.test(K), k: 'k' },
  { ...gl(['A', 'D', 'H', 'E'], -2.3, 0.3, 0.5), k: 'g1', r: true, fill: 'sarga', szin: 'amber', op: 0.55 }, { ...gl(['A', 'B', 'C', 'D'], 0.7, 0, -2.3), k: 'g2', r: true, fill: 'zold', szin: 'green', op: 0.55 }, { ...gl(['A', 'B', 'F', 'E'], 1.9, 0, 0.6), k: 'g3', r: true, fill: 'piros', szin: 'red', op: 0.55 }]);
// 7. hatszög alapú gúla
const X7 = T.szabalyosGula(6, 6, 13), h7 = 3 * Math.sqrt(3), v7 = T.koz(X7.P.C, X7.P.D);
const F7 = T.ter({ W: 460, hmax: 380, P: { ...X7.P, F: v7 } }, [T.test(X7, { op: 0.22 }), ...[['A', 'D'], ['B', 'E'], ['C', 'F0']].map(([a, b]) => ({ t: 'szak', k: 'hat', r: true, a: X7.P[a], b: b === 'F0' ? X7.P.F : X7.P[b], szin: 'green', w: 3 })),
  { t: 'lap', k: 'h', r: true, p: ['O', 'F', 'S'], fill: 'sarga', szin: false, op: 0.7 }, { t: 'szak', k: 'h', r: true, a: 'O', b: 'F', szin: 'green', w: 6 }, { t: 'szak', k: 'h', r: true, a: 'F', b: 'S', szin: 'red', w: 6 }, { t: 'szak', k: 'h', r: true, a: 'O', b: 'S', szin: 'purple', w: 6 }, { t: 'old', k: 'h', r: true, a: 'O', b: 'S', nev: '13', tav: 26, szin: 'purple' },
  { t: 'old', a: X7.P.A, b: X7.P.B, nev: '6', tav: -26 }, { t: 'pont', p: 'S', nev: 'S', d: 'f', pr: 5 }]);
const F7s = dh(h7, 13, { b: '3√3', m: '13', c: '14', q: 'c', p: ['O', 'F', 'S'], o: { W: 250, hmax: 250 } });
// 8–9. kúp
const F8 = T.ter({ W: 480, hmax: 500, yaw: 0, P: { O: [0, 0, 0], V: [8, 0, 0], S: [0, 0, 15] } }, [{ ...T.kup(8, 15), k: 'kup', r: true },
  { t: 'lap', p: ['O', 'V', 'S'], fill: 'sarga', szin: false, op: 0.75 }, { t: 'szak', a: 'O', b: 'V', szin: 'green', w: 6 }, { t: 'szak', a: 'V', b: 'S', szin: 'red', w: 6 }, { t: 'szak', a: 'O', b: 'S', szin: 'purple', w: 6, ki: [2, 2] }, { t: 'derek', c: 'O', a: 'V', b: 'S', m: 22 },
  { t: 'old', a: 'O', b: 'V', nev: 'r', tav: -26, szin: 'green' }, { t: 'old', a: 'O', b: 'S', nev: 'm', tav: 26, szin: 'purple' }, { t: 'old', a: 'V', b: 'S', nev: 'a', tav: -28, szin: 'red' }]);
const F9 = kupA(8, 15, { h: ['8', '15', '17'], d: '16', dt: 62, o: { W: 440, hmax: 520 } });
// 10. kiterített palást: r = 3, a = 9 → 120°
const F10 = T.sik({ W: 520, hmax: 540, pad: 20 }, [T.haloKup(3, 9), { t: 'szog', k: 'f', r: true, c: [0, 0], a: [-7.794, -4.5], b: [7.794, -4.5], nev: 'φ', iv: 60, ld: 26, m: 40 },
  { t: 'old', k: 'a', r: true, a: [0, 0], b: [7.794, -4.5], nev: 'a', tav: 26, szin: 'red', m: 42 }, { t: 'iv', k: 'i', r: true, c: [0, 0], sug: 9, t1: 210, t2: 330, szin: 'green', w: 9 }, { t: 'kor', k: 'i', r: true, c: [0, -12], sug: 3, szin: 'green', w: 9 }, { t: 'tx', k: 'i', r: true, p: [4.2, -11], s: '2rπ', szin: 'green', m: 42, d: [16, 0], a: 'start' },
  { t: 'szak', k: 'r', r: true, a: [0, -12], b: [3, -12], szin: 'ink', w: 5 }, { t: 'old', k: 'r', r: true, a: [0, -12], b: [3, -12], nev: 'r', tav: 22 }]);
// 11. körcikkből kúp: R = 15, 216°
const F11 = T.sik({ W: 400, hmax: 300, pad: 20 }, [{ t: 'cikk', c: [0, 0], sug: 15, t1: -198, t2: 18, fill: 'kek', szin: 'blue', op: 0.35, w: 4 }, { t: 'szog', c: [0, 0], a: [0, -15], b: [15 * Math.cos(Math.PI / 10), 15 * Math.sin(Math.PI / 10)], iv: 44 }, { t: 'szog', c: [0, 0], a: [0, -15], b: [-15 * Math.cos(Math.PI / 10), 15 * Math.sin(Math.PI / 10)], iv: 44 },
  { t: 'tx', p: [0, -5.6], s: '216°', szin: 'amber', m: 40 }, { t: 'old', a: [0, 0], b: [15 * Math.cos(Math.PI / 10), 15 * Math.sin(Math.PI / 10)], nev: '15', tav: 24, szin: 'red' }]);
const F11k = kupA(9, 12, { h: ['9', '12', '15'], ho: { tv: 22, dv: [16, 0] }, o: { W: 400, hmax: 300 } });
// 12. a fejtörő: r = 6, m = 12
const F12 = T.ter({ W: 480, hmax: 520, yaw: 0, tilt: 14 }, [{ t: 'forgas', k: 'viz', r: true, prof: [[0, 0], [3, 6]], fill: 'viz', op: 0.9, szin: 'cyan', w: 4 }, { t: 'forgas', prof: [[0, 0], [6, 12]], nyitott: true, op: 0.12 },
  { t: 'meret', a: [6, 0, 0], b: [6, 0, 12], nev: 'm', tav: -40 }, { t: 'szak', k: 'viz', r: true, a: [3, 0, 6], b: [6, 0, 6], szagg: true, szin: 'szurke', w: 3 }, { t: 'szak', k: 's', r: true, a: [0, 0, 12], b: [6, 0, 12], szin: 'green', w: 6 }, { t: 'old', k: 's', r: true, a: [0, 0, 12], b: [6, 0, 12], nev: 'r', tav: 24, szin: 'green' },
  { t: 'szak', k: 's', r: true, a: [0, 0, 6], b: [3, 0, 6], szin: 'red', w: 6 }, { t: 'old', k: 's', r: true, a: [0, 0, 6], b: [3, 0, 6], nev: 'r/2', tav: 26, szin: 'red', m: 32 }]);
// 13–14. csonkagúla: 10, 4, m = 4
const X13 = T.csonkaGula(4, 10, 4, 4), P13 = { ...X13.P, F: [5, 0, 0], K: [2, 0, 4], Q: [2, 0, 0], Z: [0, 0, 11] };
const F13 = T.ter({ W: 560, hmax: 480, P: { ...P13, S: [0, 0, 20 / 3] } }, [T.test(X13), ...['A1', 'B1', 'C1', 'D1'].map((p) => ({ t: 'szak', k: 'cs', a: p, b: 'S', szin: 'szurke', w: 4, szagg: true })), { t: 'pont', k: 'cs', p: 'S', nev: 'S', d: 'f', pr: 5, szin: 'szurke' },
  { t: 'lap', k: 't', r: true, p: ['A', 'B', 'C', 'D'], fill: 'zold', op: 0.45, szin: false }, { t: 'lap', k: 't', r: true, p: ['A1', 'B1', 'C1', 'D1'], fill: 'sarga', op: 0.8, szin: false }, { t: 'tx', k: 't', r: true, p: [-0.5, -2.6, 0], s: 'T<sub>1</sub>', szin: 'green', m: 40 }, { t: 'tx', k: 't', r: true, p: [0, 0, 4], s: 'T<sub>2</sub>', szin: 'amber', m: 40 }]);
const F14 = T.ter({ W: 560, hmax: 330, P: P13 }, [T.test(X13), { t: 'lap', k: 'h', r: true, p: ['Q', 'F', 'K'], fill: 'sarga', szin: false, op: 0.85 }, { t: 'szak', k: 'h', r: true, a: 'Q', b: 'F', szin: 'green', w: 6 }, { t: 'szak', k: 'h', r: true, a: 'Q', b: 'K', szin: 'purple', w: 6 }, { t: 'szak', k: 'h', r: true, a: 'K', b: 'F', szin: 'red', w: 6 },
  { t: 'old', a: 'A', b: 'B', nev: '10', tav: -28 }, { t: 'old', a: 'A1', b: 'B1', nev: '4', tav: 26 }]);
const F14s = trap(5, 2, 4, { d: '3', m: '4', a: '5', R: '', r: '', o: { W: 460, hmax: 260 }, plusz: [{ t: 'meret', a: 'A', b: 'B', nev: '10', tav: -52 }, { t: 'old', a: 'D', b: 'C', nev: '4', tav: 26 }] });
// 15–16. csonka kúp és vödör: R = 17, r = 10, m = 24, a = 25
const F15 = csonkaA(17, 10, 24, { s: ['R', 'r'], h: ['R − r', '', 'a'], m: 'm', ho: { dv: [76, 6] }, o: { W: 500, hmax: 500 } });
const F16 = vodorA(10, 17, 24, { s: ['10', '17'], h: ['7', '24', '25'], o: { W: 500, hmax: 520 } });
// 17–18. Most te jössz: a = 16, b = 17
const F18 = gula4(16, Math.sqrt(161), { f: ['8', '', ''], fo: { tv: 20, dv: [8, 0] }, a: '16', o: { W: 460, hmax: 300 }, plusz: [{ t: 'old', a: 'A', b: 'S', nev: '17', tav: 28, szin: 'blue' }] });
const F18s = dh(8, 15, { b: '8', m: '15', c: '17', q: 'm', p: ['F', 'C', 'S'], o: { W: 240, hmax: 240 } });

const TR = (id, svg, leiras, w) => T.TR(id, svg, leiras, w);

module.exports = alatta({
  id: 'erettsegi_14_3_gula_kup',
  course: 'Érettségi · 14. Térgeometria',
  lesson: 'Gúla, kúp és csonka testek',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a csúcsos testek jönnek: a gúla, a kúp, és amit levágással kapsz belőlük.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Van egy kúp alakú poharad, a csúcsával lefelé. Pontosan félmagasságig töltöd üdítővel.',
      show: [{ t: 'emoji', e: '🍸', at: 0.1 }, { t: 'iras', text: 'félmagasságig töltve', at: 0.6 }] },
    { say: 'A pohár hányad részét töltötted meg? A felét, a harmadát, vagy még kevesebbet? Tippelj, a válasz a videóban lesz!',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.65 }] },
    { say: 'Ma ezekről lesz szó: a gúla és a derékszögű háromszögei, a kúp, a kúp palástja kiterítve, végül a csonka testek.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A gúla és a háromszögei', szo: 'gúla' },
        { html: 'A forgáskúp', szo: 'a kúp,' },
        { html: 'A kiterített palást', szo: 'kiterítve' },
        { html: 'Csonkagúla, csonka kúp', szo: 'csonka' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 14. Térgeometria · 14.3', title: 'Gúla, kúp és csonka testek', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az elmúlt évek 13 középszintű feladatsorából 7-ben volt gúla, kúp vagy csonka test.', show: kiemelt('blue', 'Minden második feladatsorban', 'A 2020–2026-os 13 középszintű feladatsorból 7-ben.') },
      { say: 'Az első részben rövid kérdés: hány csúcsa, éle van egy gúlának, vagy mekkora a térfogata.', show: sor('green', '1', 'I. rész: csúcsok, lapok, élek, egyszerű térfogat – 2–3 pont') },
      { say: 'A második részben hosszabb számolás: gúla felszíne, csonka kúp alakú hegy vagy edény térfogata, 4–6 pontért.', show: sor('purple', '2', 'II. rész: felszín, csonka test térfogata, forgástest – 4–6 pont') },
      { say: 'A képleteket megtalálod a függvénytáblában. A pontot az hozza, hogy észreveszed a testben a megfelelő derékszögű háromszöget.', show: sor('amber', '3', 'a kulcs: a testben elbújt <b>derékszögű háromszög</b>') },
      { say: 'A menet mindig ugyanaz lesz: test, síkmetszet, derékszögű háromszög, számolás, válasz.', show: eredmeny('test → metszet → háromszög → számolás → válasz') },
    ] },
    // 3
    { kicker: 'A gúla', title: 'A gúla részei', steps: [
      { say: 'A gúlának egy alaplapja van, ez egy sokszög, és van egy csúcsa, amely nincs az alaplap síkjában. A csúcsot az alaplap minden csúcsával összekötöd.',
        show: [TR('g', F3, 'szabályos négyoldalú gúla, alaplapja ABCD, csúcsa S', 540), cs('g', { mutat: ['al'] }), sor('green', '1', 'alaplap: egy sokszög')] },
      { say: 'Az oldallapok mindig háromszögek, és a csúcsban találkoznak.', show: [cs('g', { rejt: ['al'], mutat: ['ol'] }), sor('amber', '2', 'oldallapok: háromszögek')] },
      { say: 'Kétféle éle van: az alapél, jele a, és az oldalél, jele b.', show: [cs('g', { rejt: ['ol'], mutat: ['ae', 'oe'] }), sor('red', '3', 'alapél (a) és oldalél (b)')] },
      { say: 'A magasság a csúcs távolsága az alaplap síkjától. Merőleges az alaplapra.', show: [cs('g', { mutat: ['mag'] }), sor('purple', '4', 'magasság (m): merőleges az alaplapra')] },
      { say: 'Szabályos a gúla, ha az alaplapja szabályos sokszög, és a magasság pont a középpontba érkezik. Ilyenkor az oldallapok egybevágó, egyenlő szárú háromszögek.',
        show: telj(kiemelt('blue', 'Szabályos gúla', 'Alapja szabályos sokszög, és a magasság talppontja az alap <b>középpontja</b>.')) },
    ] },
    // 4
    { kicker: 'A gúla', title: 'A két fontos derékszögű háromszög', steps: [
      { say: 'Legyen a négyzet alapú szabályos gúla alapéle 10, a magassága 12 centi. Mekkora az oldallap magassága és mekkora az oldalél?',
        show: [TR('g', F4, 'szabályos négyoldalú gúla, alapéle 10, magassága 12', 480), sor('blue', '?', `a = 10 cm,   m = 12 cm`)] },
      { say: 'Az első háromszög a sárga. A befogói a magasság és az alapél fele, vagyis 5. Az átfogója az oldallap magassága.',
        show: [cs('g', { mutat: ['mag', 'f', 'F'] }), TR('f', F4f, 'derékszögű háromszög 5 és 12 befogóval', 480), sor('amber', '1', `oldallap magassága: befogók m és ${tort('a', 2)}`)] },
      { say: 'Pitagorasz-tétellel: 144 plusz 25, az 169. Gyököt vonunk: 13 centi.', show: [cs('f', { rejt: ['q'], mutat: ['v'] }), lev(`${mo}²`, `${N(12)} + ${N(5)} = 169`, '√'), lev(mo, '<b>13 cm</b>')] },
      { say: 'A második a zöld. Ez a csúcshoz megy, ezért itt az alap átlójának a fele kell: 5 gyök 2. Az átfogó az oldalél. A négyzete 144 plusz 50, az 194, a gyöke körülbelül 13,93 centi.',
        show: [cs('g', { rejt: ['f', 'F'], mutat: ['e'] }), sor('green', '2', 'oldalél: befogók m és a fél átló, 5√2'), lev(N('b'), `${N(12)} + (5√2)<sup>2</sup>`), lev('', '144 + 50 = 194', '√'), lev('b', '<b>13,93 cm</b>', '', { jel: '≈' })] },
      { say: 'Jegyezd meg: az élfelezőbe a fél él megy, a csúcsba a fél átló. És az átfogó mindig a leghosszabb: a testmagasság kisebb az oldallap magasságánál.',
        show: telj(jegyzet(`Élfelező ⟶ fél alapél.   Csúcs ⟶ fél átló.   Mindig m &lt; ${mo} &lt; b!`)) },
    ] },
    // 5
    { kicker: 'A gúla', title: 'A gúla felszíne', steps: [
      { say: 'Vágd fel a gúlát az oldalélei mentén, és hajtsd ki! Egy négyzetet és négy egyforma háromszöget látsz.',
        show: [TR('h', F5, 'a négyzet alapú gúla hálója: négyzet és négy háromszög', 520), sor('blue', '1', `A = T<sub>alap</sub> + T<sub>palást</sub>`)] },
      { say: 'Az alaplap 10-szer 10, vagyis 100 négyzetcenti.', show: [cs('h', { mutat: ['al'] }), sor('green', '2', 'alaplap: 10 · 10 = 100 cm²')] },
      { say: 'Egy oldallap háromszög: az alapja 10, a magassága 13. A területe 10-szer 13 per 2, az 65.', show: [cs('h', { mutat: ['mo', 'ol'] }), lev('egy oldallap', tort('10 · 13', 2), `${tort(`a · ${mo}`, 2)}`), lev('', '65 cm²')] },
      { say: 'A felszín 100 plusz 4-szer 65, az 360 négyzetcenti.', show: [lev('A', '100 + 4 · 65', '', { uj: true }), valasz('A = <b>360 cm²</b>')] },
      { say: 'A tipikus hiba: 13 helyett a testmagassággal, 12-vel számolnak. Az oldallap ferdén áll, ezért a saját magassága kell! És figyeld a szöveget: egy sátornál vagy egy tetőnél csak a palást a kérdés.',
        show: telj(jegyzet(`Oldallaphoz ${mo} kell, nem m!   Tető, sátor: csak a palást.`)) },
    ] },
    // 6
    { kicker: 'A gúla', title: 'A térfogat: miért éppen a harmada?', steps: [
      { say: 'Vegyél egy kockát! Kösd össze az egyik csúcsát azzal a három lappal, amelyikhez nem ér hozzá.',
        show: [TR('k', F6, 'kocka', 540), sor('blue', '1', 'közös csúcs + 3 szemközti lap')] },
      { say: 'Három gúlát kapsz. Mindháromnak egy négyzet az alapja és egy kockaél a magassága, tehát egybevágók.',
        show: [cs('k', { rejt: ['k'], mutat: ['g1', 'g2', 'g3'] }), sor('green', '2', '3 egybevágó gúla tölti ki a kockát')] },
      { say: 'Egy gúla térfogata tehát a kocka harmada. Ez minden gúlára igaz: az ugyanolyan alapú és magasságú hasáb harmada.',
        show: kiemelt('purple', 'A gúla térfogata', `V = ${tort('T<sub>alap</sub> · m', 3)}`) },
      { say: 'Az előző gúlánk térfogata 100-szor 12 per 3, az 400 köbcenti. Itt a testmagasság kell, nem az oldallapé!',
        show: [lev('V', tort('100 · 12', 3), 'm = 12 cm'), valasz('V = <b>400 cm³</b>')] },
      { say: 'Felszínhez az oldallap magassága, térfogathoz a testmagasság. Ezt a kettőt cserélik fel a legtöbben.', show: telj(jegyzet(`felszín: ${mo}      térfogat: m`)) },
    ] },
    // 7
    { kicker: 'A gúla', title: 'Hatszög alapú gúla', steps: [
      { say: 'Egy szabályos hatszög alapú gúla alapéle 6, a magassága 13 centi. Mekkora a felszíne és a térfogata?',
        show: [TR('g', F7, 'szabályos hatszög alapú gúla, alapéle 6, magassága 13', 480), sor('blue', '?', 'a = 6 cm,   m = 13 cm')] },
      { say: 'A szabályos hatszög hat darab 6 centis szabályos háromszög. Egynek a magassága 3 gyök 3, a területe 9 gyök 3, a hatszögé 54 gyök 3.',
        show: [cs('g', { mutat: ['hat'] }), lev('T<sub>alap</sub>', `6 · ${tort('6 · 3√3', 2)}`, '6 háromszög'), lev('', '6 · 9√3 = 54√3 cm²')] },
      { say: 'Az oldallap magasságához megint derékszögű háromszög kell. A befogók 13 és 3 gyök 3. A négyzetösszeg 169 plusz 27, vagyis 196, a gyöke 14.',
        show: [cs('g', { rejt: ['hat'], mutat: ['h'] }), TR('s', F7s, 'derékszögű háromszög, befogói 3√3 és 13', 480), cs('s', { rejt: ['q'], mutat: ['v'] }), lev(`${mo}²`, `${N(13)} + (3√3)<sup>2</sup>`, 'Pitagorasz-tétel', { uj: true }), lev('', '169 + 27 = 196', '√'), lev(mo, '14 cm')] },
      { say: 'A felszín: az alaplap plusz hat oldallap. 54 gyök 3 plusz 6-szor 42, vagyis plusz 252. Ez körülbelül 345,5 négyzetcenti.',
        show: [lev('A', `54√3 + 6 · ${tort('6 · 14', 2)}`, '', { uj: true }), lev('', '54√3 + 252 ≈ <b>345,5 cm²</b>')] },
      { say: 'A térfogat 54 gyök 3-szor 13 per 3, az 234 gyök 3, körülbelül 405,3 köbcenti.', show: [lev('V', tort('54√3 · 13', 3), tort('T<sub>alap</sub> · m', 3), { uj: true }), lev('', '234√3 ≈ <b>405,3 cm³</b>')] },
    ] },
    // 8
    { kicker: 'A kúp', title: 'A kúp: egy megforgatott háromszög', steps: [
      { say: 'Fogj egy derékszögű háromszöget, és forgasd meg az egyik befogója körül!', show: [TR('k', F8, 'derékszögű háromszög, befogói r és m, átfogója a', 460), sor('blue', '1', 'derékszögű háromszög')] },
      { say: 'Forgáskúpot kapsz. Az egyik befogó a magasság, a másik az alapkör sugara, az átfogó pedig az alkotó, jele a.',
        show: [cs('k', { mutat: ['kup'] }), sor('green', '2', 'r: sugár,   m: magasság,   a: alkotó')] },
      { say: 'Ezért a kúpnál mindig igaz a Pitagorasz-tétel: a négyzet egyenlő r négyzet plusz m négyzet.', show: eredmeny(`${N('a')} = ${N('r')} + ${N('m')}`) },
      { say: 'A térfogat itt is a harmad: alapterület szorozva magassággal, osztva 3-mal. Olyan, mintha végtelen sok oldalú gúla lenne.', show: sor('purple', 'V', `V = ${tort(`${N('r')}π · m`, 3)}`) },
      { say: 'A felszín az alapkör plusz a palást: r négyzet pí plusz r pí a. Hogy miért ennyi a palást, azt mindjárt megnézzük.', show: sor('amber', 'A', `A = ${N('r')}π + rπa = rπ(r + a)`) },
    ] },
    // 9
    { kicker: 'A kúp', title: 'Számoljunk ki egy kúpot!', steps: [
      { say: 'Egy kúp alapkörének átmérője 16, a magassága 15 centi. Mekkora a felszíne, és belefér-e egy liter?', show: [TR('k', F9, 'kúp, átmérője 16, magassága 15', 440), sor('blue', '?', 'átmérő 16 cm,   m = 15 cm')] },
      { say: 'Az első csapda: az átmérőt adták meg! A sugár 8.', show: sor('red', '1', 'átmérő 16 ⟶ r = 8 cm') },
      { say: 'Az alkotó négyzete 8 a négyzeten plusz 15 a négyzeten: 64 plusz 225, vagyis 289. A gyöke 17 centi.', show: [cs('k', { mutat: ['h'] }), lev(N('a'), `${N(8)} + ${N(15)}`, `${N('r')} + ${N('m')}`), lev('', '64 + 225 = 289', '√'), lev('a', '17 cm')] },
      { say: 'A felszín 8 pí-szer 8 plusz 17, az 200 pí, körülbelül 628,3 négyzetcenti.', show: [lev('A', '8π · (8 + 17)', 'rπ(r + a)', { uj: true }), lev('', '200π ≈ <b>628,3 cm²</b>')] },
      { say: 'A térfogat 64 pí-szer 15 per 3, az 320 pí, körülbelül 1005,3 köbcenti.', show: [lev('V', tort(`${N(8)}π · 15`, 3), tort(`${N('r')}π · m`, 3), { uj: true }), lev('', '320π ≈ <b>1005,3 cm³</b>')] },
      { say: 'Mértékegység-ellenőrzés: 1000 köbcenti egy köbdeciméter, az egy liter. Tehát éppen belefér.', show: telj(sor('green', '✓', 'Mértékegység: 1005,3 cm³ ≈ 1,005 dm³ = 1,005 liter,   tehát belefér')) },
    ] },
    // 10
    { kicker: 'A kúp', title: 'A palást kiterítve: körcikk', steps: [
      { say: 'Vágd fel a kúp palástját egy alkotó mentén, és simítsd ki! Egy körcikket kapsz.', show: [TR('p', F10, 'a kúp hálója: körcikk és alatta az alapkör', 500), sor('blue', '1', 'a palást egy <b>körcikk</b>')] },
      { say: 'A körcikk sugara nem a kúp sugara, hanem az alkotó! Hiszen a csúcstól a perem minden pontja a távolságra van.', show: [cs('p', { mutat: ['a'] }), sor('red', '2', 'a körcikk sugara az <b>alkotó</b> (a)')] },
      { say: 'A körcikk íve pontosan körbeéri az alapkört, tehát a hossza 2 r pí.', show: [cs('p', { mutat: ['i', 'r'] }), sor('green', '3', 'az ív hossza: 2rπ')] },
      { say: 'A körcikk területe ív szorozva sugárral per 2, így a palást r pí a.', show: [lev('T<sub>palást</sub>', tort('2rπ · a', 2), 'ív · sugár : 2'), lev('', '<b>rπa</b>')] },
      { say: 'A középponti szög úgy aránylik a 360 fokhoz, mint az r az a-hoz. Ha például r 3, a 9, akkor a szög 360 harmada, 120 fok.',
        show: [cs('p', { mutat: ['f'] }), kiemelt('amber', 'A középponti szög', `φ = ${tort('r', 'a')} · 360°        r = 3, a = 9:   φ = 120°`)] },
    ] },
    // 11
    { kicker: 'A kúp', title: 'Visszafelé: körcikkből kúp', steps: [
      { say: 'Egy 15 centi sugarú, 216 fokos körcikkből tölcsért hajtasz. Mekkora a térfogata?', show: [TR('c', F11, 'körcikk, sugara 15, középponti szöge 216 fok', 380), sor('blue', '?', 'körcikk: 15 cm, 216°')] },
      { say: 'Az első lépés: a körcikk sugara lesz az alkotó. Tehát a egyenlő 15.', show: sor('red', '1', 'a = 15 cm') },
      { say: 'A második: a sugár a szög arányából jön. 216 a 360-nak a háromötöde, így r 15-ször háromötöd, az 9.', show: [lev('r', `15 · ${tort('216°', '360°')}`), lev('', '9 cm')] },
      { say: 'A harmadik: a magasság Pitagorasszal. 225 mínusz 81, az 144, a gyöke 12.', show: [TR('k', F11k, 'a kész kúp: sugara 9, magassága 12, alkotója 15', 380), cs('k', { mutat: ['h'] }), lev(N('m'), `${N(15)} − ${N(9)}`, 'Pitagorasz-tétel', { uj: true }), lev('', '225 − 81 = 144', '√'), lev('m', '12 cm')] },
      { say: 'A térfogat 81 pí-szer 12 per 3, az 324 pí, körülbelül 1018 köbcenti.', show: [lev('V', tort(`${N(9)}π · 12`, 3), tort(`${N('r')}π · m`, 3), { uj: true }), lev('', '324π ≈ <b>1018 cm³</b>')] },
      { say: 'A tipikus hiba: a 15-öt a kúp sugarának veszik. A papír sugara az alkotó lesz!', show: telj(jegyzet('A körcikk sugara a kúp <b>alkotója</b>, nem az alapkör sugara!')) },
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a félig töltött pohár', steps: [
      { say: 'És itt a videó eleji kérdés! A kúp alakú pohárban félmagasságig áll az üdítő.', show: [TR('p', F12, 'kúp alakú pohár a csúcsával lefelé', 460), cs('p', { mutat: ['viz'] }), sor('blue', '1', `víz magassága: ${tort('m', 2)}`)] },
      { say: 'De félmagasságban a pohár is csak fele olyan széles! A folyadék felszínének sugara r per 2.', show: [cs('p', { mutat: ['s'] }), sor('red', '2', `víz sugara: ${tort('r', 2)}`)] },
      { say: 'Írd fel a térfogatát: r per 2 a négyzeten, szorozva pível és m per 2-vel, osztva 3-mal. A négyzetből egynegyed jön, a magasságból egyketted.',
        show: [lev('V<sub>víz</sub>', `${tort(1, 3)} · (${tort('r', 2)})<sup>2</sup>π · ${tort('m', 2)}`), lev('', `${tort(1, 3)} · ${tort(1, 4)} · ${tort(1, 2)} · ${N('r')}πm`), lev('', `${tort(1, 8)} · ${tort(`${N('r')}πm`, 3)}`)] },
      { say: 'Csak a pohár nyolcadát töltötted meg! A felső fél magasságban van a többi hétnyolcad.', show: valasz(`a pohárnak csak az <b>${tort(1, 8)}</b>-a van tele`) },
      { say: 'Próbáld ki számokkal: r 6, m 12 esetén a pohár 144 pí, az üdítő 18 pí. Tényleg a nyolcada.', show: ELL('r = 6, m = 12:   144π és 18π') },
    ] },
    // 13
    { kicker: 'Csonka testek', title: 'Levágod a csúcsát: csonkagúla', steps: [
      { say: 'Vágd el a gúlát az alaplappal párhuzamosan, és vedd le a tetejét! Ami marad, az a csonkagúla.', show: [TR('c', F13, 'csonkagúla, fölötte szaggatva a levágott csúcs', 540), sor('blue', '1', 'alappal párhuzamos vágás')] },
      { say: 'Két alaplapja van, egymáshoz hasonló sokszögek. A területük T egy és T kettő.', show: [cs('c', { rejt: ['cs'], mutat: ['t'] }), sor('green', '2', '2 hasonló alaplap: T<sub>1</sub> és T<sub>2</sub>')] },
      { say: 'Az oldallapok trapézok. A felszín a két alaplap meg a trapézok területe.', show: sor('amber', '3', 'oldallapok: trapézok') },
      { say: 'A térfogata: magasság per 3, szorozva T egy plusz gyök T egyszer T kettő plusz T kettővel.', show: telj(kiemelt('purple', 'A csonkagúla térfogata', `V = ${tort('m', 3)} · (T<sub>1</sub> + √(T<sub>1</sub> · T<sub>2</sub>) + T<sub>2</sub>)`)) },
      { say: 'A középső tagot, a gyököset sokan kihagyják. Nézd meg a függvénytáblában, ott a helye!', show: telj(jegyzet('Ne hagyd ki a középső, gyökös tagot!')) },
    ] },
    // 14
    { kicker: 'Csonka testek', title: 'Egy csonkagúla számokkal', steps: [
      { say: 'Egy négyzet alapú szabályos csonkagúla alapéle 10, fedőéle 4, magassága 4 centi. A térfogatához minden megvan: a két alap 100 és 16, a szorzatuk gyöke 40.',
        show: [TR('c', F14, 'csonkagúla, alapéle 10, fedőéle 4, magassága 4', 480), lev('V', `${tort(4, 3)} · (100 + √(100 · 16) + 16)`)] },
      { say: 'Négyharmadszor 156, az 208 köbcenti.', show: lev('', `${tort(4, 3)} · 156 = <b>208 cm³</b>`) },
      { say: 'A felszínhez az oldallap magassága kell. Vágd ketté középen: a metszet húrtrapéz. A szélén levágott háromszög befogói 4 és 10 mínusz 4 fele, vagyis 3. Az átfogó 5.',
        show: [cs('c', { mutat: ['h'] }), TR('s', F14s, 'a metszet húrtrapéz, a szélén 3–4–5 oldalú derékszögű háromszög', 480), cs('s', { mutat: ['h'] }), lev(`${mo}²`, `${N(4)} + ${N(3)} = 25`, '√', { uj: true }), lev(mo, '5 cm')] },
      { say: 'Egy trapéz területe 10 plusz 4 per 2, szorozva 5-tel, az 35. Négy ilyen van.', show: [lev('egy oldallap', `${tort('10 + 4', 2)} · 5`, 'trapéz'), lev('', '35 cm²')] },
      { say: 'A felszín 100 plusz 16 plusz 4-szer 35, összesen 256 négyzetcenti.', show: [lev('A', '100 + 16 + 4 · 35', '', { uj: true }), lev('', '<b>256 cm²</b>')] },
    ] },
    // 15
    { kicker: 'Csonka testek', title: 'A csonka kúp', steps: [
      { say: 'Ha a kúp tetejét vágod le, csonka kúpot kapsz. Két sugara van: a nagy R és a kis r.', show: [TR('c', F15, 'csonka kúp', 480), cs('c', { mutat: ['s', 'm'] }), sor('green', '1', 'két sugár: R és r,   magasság: m')] },
      { say: 'Az alkotóhoz itt is van egy derékszögű háromszög. A befogói a magasság és a két sugár különbsége.', show: [cs('c', { mutat: ['h'] }), sor('amber', '2', `a = √(${N('m')} + (R − r)<sup>2</sup>)`)] },
      { say: 'A palást pí-szer a két sugár összege, szorozva az alkotóval. Az alkotónál különbség, a palástnál összeg!', show: sor('red', '3', 'T<sub>palást</sub> = π(R + r) · a') },
      { say: 'A térfogat pí m per 3, szorozva R négyzet plusz R r plusz r négyzettel. Ez ugyanaz, mint a csonkagúláé, csak körökkel.',
        show: telj(kiemelt('purple', 'A csonka kúp térfogata', `V = ${tort('πm', 3)} · (${N('R')} + Rr + ${N('r')})`)) },
      { say: 'Gyors próba: ha R egyenlő r-rel, a zárójel 3 r négyzet, a térfogat r négyzet pí m. Ez a henger, tehát a képlet rendben van.', show: telj(ELL(`R = r esetén:   ${tort('πm', 3)} · 3${N('r')} = ${N('r')}πm,   ez a henger`)) },
    ] },
    // 16
    { kicker: 'Csonka testek', title: 'Hány literes a vödör?', steps: [
      { say: 'Egy vödör alul 10, felül 17 centi sugarú, a magassága 24 centi. Hány liter fér bele, és mennyi lemez kell hozzá?', show: [TR('v', F16, 'felül nyitott, csonka kúp alakú vödör', 480), cs('v', { mutat: ['s'] }), sor('blue', '?', 'r = 10,   R = 17,   m = 24 cm')] },
      { say: 'A térfogat 24 pí per 3, szorozva 289 plusz 170 plusz 100-zal, vagyis 8 pí-szer 559. Körülbelül 14 049 köbcenti.', show: [lev('V', `${tort('24π', 3)} · (${N(17)} + 17 · 10 + ${N(10)})`), lev('', '8π · (289 + 170 + 100)'), lev('', '8π · 559 ≈ 14 049 cm³')] },
      { say: 'Az 14 köbdeciméter, tehát körülbelül 14 liter.', show: valasz('V ≈ 14 dm³ = <b>14 liter</b>') },
    ] },
    // 17
    { kicker: 'Csonka testek', title: 'Mennyi lemez kell a vödörhöz?', steps: [
      { say: 'Az alkotóhoz a sugarak különbsége 7, a magasság 24. A négyzetösszeg 576 plusz 49, az 625, így az alkotó 25.', show: [TR('v2', F16, 'felül nyitott, csonka kúp alakú vödör', 480), cs('v2', { mutat: ['s', 'h'] }), lev(N('a'), `${N(24)} + ${N(7)} = 625`, '√'), lev('a', '25 cm')] },
      { say: 'A vödör felül nyitott, ezért csak a palást és az alsó kör kell. Pí-szer 27-szer 25, az 675 pí, plusz 100 pí, az 775 pí, körülbelül 2435 négyzetcenti.',
        show: [lev('T', 'palást + alsó kör', '', { uj: true }), lev('', `π · (17 + 10) · 25 + ${N(10)}π`), lev('', '675π + 100π = 775π'), lev('', '<b>2435 cm²</b>', '', { jel: '≈' })] },
      { say: 'Mindig döntsd el, hogy zárt vagy nyitott a test! Itt a felső kör nem számít.', show: telj(jegyzet('Nyitott edény: palást + <b>egy</b> kör!   A nagyobb kör itt nincs meg.')) },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy négyzet alapú szabályos gúla alapéle 16, az oldaléle 17 centi. a) Mekkora az oldallap magassága? b) Mekkora a felszíne? c) Mekkora a térfogata? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `Egy négyzet alapú szabályos gúla alapéle 16 cm, oldaléle 17 cm.\na)  Mekkora az oldallap magassága?\nb)  Mekkora a gúla felszíne?      c)  Mekkora a térfogata?` }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Megoldás: amikor az oldalél az adott', steps: [
      { say: 'Az oldallap egyenlő szárú háromszög, a szárai 17, az alapja 16. A magassága megfelezi az alapot. 17 a négyzeten mínusz 8 a négyzeten: 289 mínusz 64, az 225, a gyöke 15.',
        show: [TR('g', F18, 'gúla, alapéle 16, oldaléle 17', 460), TR('s', F18s, 'az oldallap fele: befogója 8, átfogója 17', 460), cs('s', { rejt: ['q'], mutat: ['v'] }), lev(`a)   ${mo}²`, `${N(17)} − ${N(8)}`), lev('', '289 − 64 = 225', '√'), lev(mo, '<b>15 cm</b>')] },
      { say: 'A felszín 256 plusz 4-szer 120, az 736 négyzetcenti.', show: [lev('b)   A', `${N(16)} + 4 · ${tort('16 · 15', 2)}`, '', { uj: true }), lev('', '256 + 480 = <b>736 cm²</b>')] },
      { say: 'A testmagassághoz a sárga háromszög kell: az átfogója 15, az egyik befogója 8. A magasság négyzete 225 mínusz 64, vagyis 161. A magasság gyök 161, körülbelül 12,69.',
        show: [cs('g', { mutat: ['mag', 'f', 'F'] }), lev(`c)   ${N('m')}`, `${N(15)} − ${N(8)} = 161`, '√', { uj: true }), lev('m', '√161 ≈ 12,69 cm')] },
      { say: 'A térfogat 256-szor gyök 161 per 3, körülbelül 1082,8 köbcenti.', show: [lev('V', tort('256 · √161', 3), tort('T<sub>alap</sub> · m', 3)), lev('', '<b>1082,8 cm³</b>', '', { jel: '≈' })] },
      { say: 'Ha neked 1280 jött ki, akkor a 15-öt írtad testmagasságnak. Az az oldallapé!', show: [telj(valasz(`${mo} = <b>15 cm</b>,      A = <b>736 cm²</b>,      V ≈ <b>1082,8 cm³</b>`)), telj(jegyzet('1280 cm³? Akkor az oldallap magasságával szoroztál!'))] },
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A csúcsos testek térfogata az alapterület szorozva magassággal, osztva 3-mal.', show: sor('blue', '1', `gúla, kúp:   V = ${tort('T<sub>alap</sub> · m', 3)}`) },
      { say: 'A gúlánál az oldallaphoz a fél alapél, az oldalélhez a fél átló kell. Felszínhez az oldallap magassága, térfogathoz a testmagasság.', show: sor('amber', '2', `fél alapél ⟶ ${mo} (felszín);   fél átló ⟶ oldalél;   térfogathoz m`) },
      { say: 'A kúp alkotója Pitagorasszal jön, a palástja r pí a. Kiterítve olyan körcikk, amelynek a sugara az alkotó.', show: sor('red', '3', `kúp:   ${N('a')} = ${N('r')} + ${N('m')},   palást: rπa,   φ = ${tort('r', 'a')} · 360°`) },
      { say: 'A csonka kúp alkotójához a sugarak különbsége, a palástjához az összege kell.', show: sor('purple', '4', `csonka kúp:   V = ${tort('πm', 3)}(${N('R')} + Rr + ${N('r')}),   palást: π(R + r)a`) },
      { say: 'A végén mindig jöjjön a mértékegység-ellenőrzés: sugár vagy átmérő, nyitott vagy zárt, liter vagy köbcenti. A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Keresd a derékszögű háromszöget! 💪') },
    ] },
  ],
});
