// Érettségi · Emelt szint · 14. Térgeometria · 14.4 Gömb, összetett és hasonló testek · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/14-tergeometria/04-gomb-osszetett-testek (theory.tsx, examples.tsx); weboldal-kulcs: e-gomb-osszetett-testek.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../emelt_feladatmegoldas.
// Visszautalás: gömb, félgömb, összetett és hasonló testek – 14.4 közép; Cavalieri-elv – 14.2 emelt; szélsőérték deriválással, a félgömb alá írt torta – 10.3.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22. Ábrák: ../abrak144.js és a közös ../../ter.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, tort, lev, cs, SZUNET } = require('../../../../engine/elemek');
const { T, J, eltol, ivPontok, telj, N, K, ELL, OTLET } = require('../abrak144');
// levezetéssor széles bal oldallal (a kártya minden sora ugyanazzal a szélességgel, hogy az egyenlőségjelek egymás alatt maradjanak)
const szl = (w) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;text-align:right;white-space:nowrap">${b}</span>`, j, muv, o);
const O = [0, 0, 0], q3 = Math.sqrt(3), q6 = Math.sqrt(6);

// 3. téglatest 2 × 3 × 6 a gömbben (R = 3,5)
const H3 = eltol(T.teglatest(6, 3, 2), [-3, -1.5, -1]);
const F3 = T.ter({ W: 500, hmax: 480, P: { ...H3.P, K: O } }, [{ t: 'gomb', k: 'g', r: true, c: O, sug: 3.5, fill: 'sarga', szin: 'amber', op: 0.25, egyenlito: false }, T.test(H3),
  { t: 'szak', k: 'd', r: true, a: 'D', b: 'F', szin: 'red', w: 7 }, { t: 'pont', k: 'd', r: true, p: 'K', nev: 'O', d: 'f', szin: 'red' }, { t: 'old', a: 'A', b: 'B', nev: '6', tav: -24, szin: 'blue' }, { t: 'old', a: 'B', b: 'C', nev: '3', tav: 22, szin: 'blue' }, { t: 'old', a: 'A', b: 'E', nev: '2', tav: 22, szin: 'blue' }]);
// 4. henger a gömbben: r = 6, m = 16, R = 10
const F4 = T.sik({ W: 480, hmax: 480, P: { O: [0, 0], M: [0, 8], P: [6, 8] } }, [
  { t: 'kor', c: [0, 0], sug: 10, szin: 'amber', fill: 'sarga', op: 0.25 }, { t: 'lap', p: [[-6, -8], [6, -8], [6, 8], [-6, 8]], fill: 'kek', szin: 'blue', op: 0.4 },
  { t: 'lap', k: 'h', r: true, p: ['O', 'M', 'P'], fill: 'lila', szin: 'purple' }, { t: 'derek', k: 'h', r: true, c: 'M', a: 'O', b: 'P', m: 20 }, { t: 'pont', p: 'O', nev: 'O', d: 'l' },
  { t: 'old', k: 'h', r: true, a: 'M', b: 'P', nev: '6', tav: -24, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'M', nev: '8', tav: 24, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'P', nev: 'R', tav: -26, szin: 'purple' }]);
// 5. kúp a gömbben: r = 12, m = 18, illetve m = 8; R = 13
const F5 = T.sik({ W: 500, hmax: 500, P: { O: [0, 0], S: [0, 13], M: [0, -5], P: [12, -5], M2: [0, 5], P2: [12, 5], Q2: [-12, 5], Q: [-12, -5] } }, [
  { t: 'kor', c: [0, 0], sug: 13, szin: 'amber', fill: 'sarga', op: 0.25 }, { t: 'lap', p: ['Q', 'P', 'S'], fill: 'kek', szin: 'blue', op: 0.4 },
  { t: 'lap', k: 'h', r: true, p: ['O', 'M', 'P'], fill: 'lila', szin: 'purple' }, { t: 'derek', k: 'h', r: true, c: 'M', a: 'O', b: 'P', m: 20 }, { t: 'szak', k: 'h', r: true, a: 'O', b: 'S', szin: 'red' },
  { t: 'old', k: 'h', r: true, a: 'M', b: 'P', nev: '12', tav: -24, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'P', nev: 'R', tav: 24, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'S', nev: 'R', tav: 24, szin: 'red' }, { t: 'old', k: 'h', r: true, a: 'M', b: 'O', nev: '18 − R', tav: 22, szin: 'purple', m: 32 },
  { t: 'lap', k: 'l', r: true, p: ['Q2', 'P2', 'S'], fill: 'zold', szin: 'green', op: 0.7 }, { t: 'pont', p: 'S', nev: 'S', d: 'f' }, { t: 'pont', p: 'O' }]);
// 6. négyoldalú gúla: a = 8, m = 8; R = 6
const G6 = T.szabalyosGula(4, 8, 8);
const F6 = T.ter({ W: 480, hmax: 500, P: { ...G6.P, K: [0, 0, 2] } }, [{ t: 'gomb', c: [0, 0, 2], sug: 6, fill: 'sarga', szin: 'amber', op: 0.2, egyenlito: false }, T.test(G6),
  { t: 'lap', k: 'h', r: true, p: ['O', 'C', 'S'], fill: 'lila', szin: 'purple', op: 0.5 }, { t: 'szak', k: 'h', r: true, a: 'K', b: 'C', szin: 'red' }, { t: 'pont', k: 'h', r: true, p: 'K', nev: 'O', d: 'b', szin: 'red' }, { t: 'old', a: 'A', b: 'B', nev: '8', tav: -22, szin: 'blue' }]);
// 7. a beírt gömb középpontjából gúlákra bontva: a = 6, m = 4, mo = 5, ρ = 1,5
const G7 = T.szabalyosGula(4, 6, 4);
const F7 = T.ter({ W: 540, hmax: 400, P: { ...G7.P, K: [0, 0, 1.5] } }, [T.test(G7), { t: 'gomb', c: [0, 0, 1.5], sug: 1.5, fill: 'sarga', szin: 'amber', egyenlito: false },
  ...['A', 'B', 'C', 'D', 'S'].map((n) => ({ t: 'szak', k: 'b', r: true, a: 'K', b: n, szin: 'red', w: 3 })), { t: 'lap', k: 'e', r: true, p: ['A', 'B', 'K'], fill: 'lila', szin: 'purple', op: 0.7 }, { t: 'pont', p: 'K', nev: 'O', d: 'fj' }]);
// 8. kúpba írt gömb: r = 8, m = 15, a = 17, ρ = 4,8
const F8 = T.sik({ W: 460, hmax: 520, P: { S: [0, 15], A: [-8, 0], B: [8, 0], M: [0, 0], K: [0, 4.8], E: [8 * 9 / 17, 15 - 15 * 9 / 17] } }, [
  { t: 'lap', p: ['A', 'B', 'S'], fill: 'kek', szin: 'blue', op: 0.35 }, { t: 'kor', c: 'K', sug: 4.8, fill: 'sarga', szin: 'amber', op: 0.5 }, { t: 'szak', a: 'S', b: 'M', szin: 'szurke', szagg: true, w: 4 },
  { t: 'lap', k: 'h', r: true, p: ['S', 'K', 'E'], fill: 'lila', szin: 'purple' }, { t: 'derek', k: 'h', r: true, c: 'E', a: 'S', b: 'K', m: 20 }, { t: 'old', k: 'h', r: true, a: 'K', b: 'E', nev: 'ρ', tav: -22, szin: 'purple' }, { t: 'szak', k: 'h', r: true, a: [-4.6, 9.9], b: [0, 9.9], szin: 'szurke', w: 3 }, { t: 'tx', k: 'h', r: true, p: [-4.6, 9.9], s: '15 − ρ', d: [-52, 0], szin: 'purple' },
  { t: 'old', a: 'M', b: 'B', nev: '8', tav: -24, szin: 'blue' }, { t: 'old', a: 'B', b: 'S', nev: '17', tav: -26, szin: 'blue' }, { t: 'pont', p: 'K' }]);
// 9. szabályos tetraéder, a = 12
const G9 = T.szabalyosGula(3, 12, 4 * q6);
const F9 = T.ter({ W: 500, hmax: 480, P: { ...G9.P, K: [0, 0, q6], F: O } }, [T.test(G9), { t: 'lap', k: 'e', r: true, p: ['A', 'B', 'K'], fill: 'sarga', szin: 'amber', op: 0.6 },
  { t: 'szak', a: 'F', b: 'S', szin: 'szurke', szagg: true, w: 4 }, { t: 'szak', k: 'r', r: true, a: 'K', b: 'S', szin: 'red', w: 7 }, { t: 'szak', k: 'r', r: true, a: 'F', b: 'K', szin: 'purple', w: 7 },
  { t: 'old', k: 'r', r: true, a: 'K', b: 'S', nev: 'R', tav: 24, szin: 'red' }, { t: 'old', k: 'r', r: true, a: 'F', b: 'K', nev: 'ρ', tav: 22, szin: 'purple' }, { t: 'pont', p: 'K' }]);
// 10. derékszögű háromszög az átfogó körül: 7, 24, 25
const F10 = T.ter({ W: 380, hmax: 540, P: { A: O, B: [0, 0, 25], C: J(6.72, 1.96) } }, [
  { t: 'forgas', k: 'f', r: true, prof: [[0, 0], [6.72, 1.96], [0, 25]] }, { t: 'lap', p: ['A', 'B', 'C'], fill: 'sarga', szin: 'amber', op: 0.7 }, { t: 'szak', a: 'A', b: 'B', szin: 'red', szagg: true, ki: [2, 2] },
  { t: 'szak', k: 'r', r: true, a: [0, 0, 1.96], b: 'C', szin: 'purple', w: 6 }, { t: 'old', k: 'r', r: true, a: [0, 0, 1.96], b: 'C', nev: 'r', tav: 22, szin: 'purple' },
  { t: 'old', a: 'A', b: 'C', nev: '7', tav: -26, szin: 'amber' }, { t: 'old', a: 'B', b: 'C', nev: '24', tav: 28, szin: 'amber' }, { t: 'old', a: 'A', b: 'B', nev: '25', tav: 26, szin: 'red' }]);
// 11. tompaszögű háromszög: 7, 15, 20 a 7-es oldal körül
const F11 = T.ter({ W: 500, hmax: 520, P: { A: O, B: [0, 0, 7], C: J(12, 16), M: [0, 0, 16] } }, [
  { t: 'forgas', k: 'f', r: true, prof: [[0, 0], [12, 16]] }, { t: 'szak', k: 'f', r: true, a: 'B', b: J(-12, 16), szin: 'green', szagg: true, w: 4 }, { t: 'szak', a: 'A', b: 'M', szin: 'red', szagg: true, ki: [2, 3], w: 4 },
  { t: 'lap', p: ['A', 'B', 'C'], fill: 'sarga', szin: 'amber', op: 0.8 }, { t: 'szak', k: 'r', r: true, a: 'M', b: 'C', szin: 'purple', w: 6 }, { t: 'old', k: 'r', r: true, a: 'M', b: 'C', nev: '12', tav: 22, szin: 'purple' }, { t: 'old', k: 'r', r: true, a: 'B', b: 'M', nev: '9', tav: 22, szin: 'purple' },
  { t: 'old', a: 'A', b: 'B', nev: '7', tav: 24, d: [-54, 10], szin: 'red' }, { t: 'old', a: 'A', b: 'C', nev: '20', tav: -28, szin: 'amber' }, { t: 'old', a: 'B', b: 'C', nev: '15', tav: 24, szin: 'amber' }]);
// 12. Cavalieri: félgömb és henger kúp nélkül (r = 5, h = 3)
const F12 = T.sik({ W: 640, hmax: 330 }, [
  { t: 'lap', p: ivPontok([0, 0], 5, 0, 180), fill: 'sarga', szin: 'amber', op: 0.5 }, { t: 'lap', p: [[8, 0], [13, 0], [8, 5]], fill: 'kek', szin: 'blue', op: 0.4 }, { t: 'lap', p: [[13, 0], [18, 0], [18, 5]], fill: 'kek', szin: 'blue', op: 0.4 },
  { t: 'szak', a: [8, 5], b: [18, 5], szin: 'szurke', w: 3, szagg: true }, { t: 'szak', k: 's', r: true, a: [-5.6, 3], b: [18.6, 3], szin: 'szurke', w: 3, szagg: true },
  { t: 'szak', k: 's', r: true, a: [-4, 3], b: [4, 3], szin: 'red', w: 10 }, { t: 'szak', k: 's', r: true, a: [8, 3], b: [10, 3], szin: 'red', w: 10 }, { t: 'szak', k: 's', r: true, a: [16, 3], b: [18, 3], szin: 'red', w: 10 },
  { t: 'old', k: 's', r: true, a: [0, 0], b: [0, 3], nev: 'h', tav: 18, szin: 'red' }, { t: 'szak', k: 's', r: true, a: [0, 0], b: [4, 3], szin: 'purple', w: 4 }, { t: 'szak', k: 's', r: true, a: [0, 0], b: [0, 3], szin: 'red', w: 4 }, { t: 'old', k: 's', r: true, a: [0, 0], b: [4, 3], nev: 'r', tav: -20, szin: 'purple' }]);
// 13. gömbszelet: R = 10, m = 4
const a13 = Math.acos(0.6) * 180 / Math.PI;
const F13 = T.sik({ W: 470, hmax: 470, P: { O: [0, 0], M: [0, 6], P: [8, 6], C: [0, 10] } }, [
  { t: 'kor', c: [0, 0], sug: 10, fill: 'kek', op: 0.2 }, { t: 'lap', p: ivPontok([0, 0], 10, 90 - a13, 90 + a13), fill: 'sarga', szin: 'amber', op: 0.8 },
  { t: 'szak', a: 'M', b: 'C', szin: 'red', w: 7 }, { t: 'old', a: 'M', b: 'C', nev: 'm', tav: 24, szin: 'red' }, { t: 'lap', k: 'h', r: true, p: ['O', 'M', 'P'], fill: 'lila', szin: 'purple', op: 0.5 }, { t: 'old', k: 'h', r: true, a: 'O', b: 'P', nev: 'R', tav: -24, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'M', nev: 'R − m', tav: 22, szin: 'purple', m: 32 }, { t: 'old', k: 'h', r: true, a: 'M', b: 'P', nev: 'r', tav: -20, szin: 'purple' }, { t: 'pont', p: 'O', nev: 'O', d: 'l' }]);
// 14. a kifúrt gyöngy: R = 5, a furat sugara 4, a gyűrű magassága 6
const b14 = Math.asin(0.6) * 180 / Math.PI;
const F14 = T.sik({ W: 500, hmax: 470, P: { O: [0, 0], P: [4, 3], Q: [4, 0] } }, [
  { t: 'kor', c: [0, 0], sug: 5, szin: 'szurke', w: 3, szagg: true }, { t: 'lap', p: ivPontok([0, 0], 5, -b14, b14), fill: 'sarga', szin: 'amber' }, { t: 'lap', p: ivPontok([0, 0], 5, 180 - b14, 180 + b14), fill: 'sarga', szin: 'amber' },
  { t: 'szak', a: [-4, 3], b: [4, 3], szin: 'szurke', w: 3 }, { t: 'szak', a: [-4, -3], b: [4, -3], szin: 'szurke', w: 3 }, { t: 'meret', a: [5, -3], b: [5, 3], nev: '6', tav: -26, szin: 'blue' },
  { t: 'lap', k: 'h', r: true, p: ['O', 'Q', 'P'], fill: 'lila', szin: 'purple', op: 0.6 }, { t: 'old', k: 'h', r: true, a: 'O', b: 'P', nev: 'R', tav: 22, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'Q', nev: 'f', tav: -24, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'Q', b: 'P', nev: '3', tav: 18, szin: 'purple' }, { t: 'pont', p: 'O', nev: 'O', d: 'b' }]);
// 15. gömbbe írt kúp: R = 6, m = 8
const F15 = T.sik({ W: 470, hmax: 470, P: { O: [0, 0], S: [0, 6], M: [0, -2], P: [Math.sqrt(32), -2], Q: [-Math.sqrt(32), -2] } }, [
  { t: 'kor', c: [0, 0], sug: 6, fill: 'sarga', szin: 'amber', op: 0.25 }, { t: 'lap', p: ['Q', 'P', 'S'], fill: 'kek', szin: 'blue', op: 0.4 }, { t: 'lap', k: 'h', r: true, p: ['O', 'M', 'P'], fill: 'lila', szin: 'purple', op: 0.7 },
  { t: 'szak', a: 'S', b: 'M', szin: 'red', szagg: true, w: 4 }, { t: 'old', a: 'O', b: 'S', nev: 'm', tav: 22, szin: 'red' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'P', nev: '6', tav: 22, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'M', b: 'O', nev: 'm − 6', tav: 18, szin: 'purple', m: 32 }, { t: 'old', k: 'h', r: true, a: 'M', b: 'P', nev: 'r', tav: -22, szin: 'purple' }, { t: 'pont', p: 'O' }]);
// 17. kocka beírt és köré írt gömbje (a = 2)
const H17 = eltol(T.kocka(2), [-1, -1, -1]);
const F17 = T.ter({ W: 460, hmax: 470 }, [{ t: 'gomb', k: 'k', r: true, c: O, sug: q3, fill: 'sarga', szin: 'amber', op: 0.3, egyenlito: false }, T.test(H17, { op: 0.2 }), { t: 'gomb', k: 'b', r: true, c: O, sug: 1, fill: 'zold', szin: 'green', op: 0.5 },
  { t: 'szak', k: 'k', r: true, a: O, b: H17.P.F, szin: 'red' }, { t: 'old', k: 'k', r: true, a: O, b: H17.P.F, nev: 'R', tav: 24, szin: 'red' }, { t: 'szak', k: 'b', r: true, a: O, b: J(-1, 0), szin: 'green' }, { t: 'old', k: 'b', r: true, a: J(-1, 0), b: O, nev: 'ρ', tav: 22, d: [22, 0], szin: 'green' }]);

module.exports = {
  id: 'erettsegi_14_4_emelt_gomb_osszetett_testek',
  course: 'Érettségi · Emelt szint · 14. Térgeometria',
  lesson: 'Köré írt és beírt gömb, forgástestek, gömbszelet',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az emelt szintű rész: gömb a testek körül, gömb a testekben, és testek, amelyeket forgatással kapsz.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy fagyolyót a közepén átfúrsz, és egy gyűrű marad belőle. A gyűrű pontosan 6 centi magas. A golyó méretét nem árulom el. Mekkora a megmaradt fa térfogata?',
      show: [{ t: 'emojik', e: ['📿', '🪵'], at: 0.1 }, { t: 'iras', text: 'magasság: 6 cm,  térfogat = ?', at: 0.7 }] },
    { say: 'Azt gondolnád, kevés az adat. Pedig nem az! A válasz a videóban lesz.',
      show: [{ t: 'emoji', e: '🤯', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.6 }] },
    { say: 'Ma ezekről lesz szó: a köré írt gömb, a beírt gömb, a forgástestek, és a gömbszelet.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Köré írt gömb', szo: 'köré' }, { html: 'Beírt gömb', szo: 'beírt' },
        { html: 'Forgástestek', szo: 'forgástestek' }, { html: 'Gömbszelet', szo: 'gömbszelet' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 14. Térgeometria · 14.4', title: 'Köré írt és beírt gömb, forgástestek, gömbszelet', steps: [] },
    // 2
    { kicker: 'Emelt szinten', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Az elmúlt évek 13 emelt szintű feladatsorából 4-ben volt gömbös vagy forgástestes feladat.', show: kiemelt('purple', 'Négy feladatsorban', 'A 2020–2026-os 13 emelt szintű feladatsorból 4-ben.') },
      { say: 'Volt már síkidom megforgatása, labdák egy különös dobozban, és félgömb alá írt henger, igazolással.', show: sor('blue', '1', 'forgástest, labdák a dobozban, félgömb alá írt henger – 4–7 pont') },
      { say: 'A közös bennük: a térbeli feladatból síkbelit csinálsz. Keresel egy síkmetszetet a gömb középpontján át, és abban egy derékszögű háromszöget.', show: sor('green', '2', 'módszer: test ⟶ síkmetszet a középponton át ⟶ derékszögű háromszög') },
      { say: 'A gömb képleteit és a hasonló testek arányait a középszintű videóban vettük át. Ha bizonytalan vagy bennük, kezdd azzal!', show: sor('indigo', '↺', 'alapok: a 14.4-es középszintű tananyagvideóban') },
      { say: 'És egy tanács: a térbeli rajz csak segít érteni. Pontot a síkmetszet ér.', show: jegyzet('Rajzolj mindig síkmetszetet, és írd rá az adatokat!') },
    ] },
    // 3
    { kicker: 'Köré írt gömb', title: 'Téglatest és kocka: a testátló', steps: [
      { say: 'Egy test köré írt gömbje minden csúcson átmegy. Itt egy 2-szer 3-szor 6 centis téglatest.',
        show: [T.TR('t', F3, '6 × 3 × 2 cm-es téglatest', 500), sor('blue', '1', 'köré írt gömb: minden csúcs rajta van')] },
      { say: 'A téglatest középpontja minden csúcstól ugyanolyan messze van, tehát ez a gömb középpontja. Az átmérő a testátló.',
        show: [cs('t', { mutat: ['d', 'g'] }), sor('red', '2', '2R = testátló')] },
      { say: 'A testátló négyzete 36 plusz 9 plusz 4, vagyis 49. Gyököt vonunk: a testátló 7. Ez 2R, a fele tehát a sugár: 3,5 centi.', show: [lev(N('(2R)'), `${N(6)} + ${N(3)} + ${N(2)} = 49`, '√'), lev('2R', '7 cm', ': 2'), lev('R', '3,5 cm')] },
      { say: 'Az a élű kocka testátlója a gyök 3, a sugár ennek a fele.', show: telj(kiemelt('purple', 'A köré írt gömb sugara', `téglatest: R = ${tort(`√(${N('a')} + ${N('b')} + ${N('c')})`, 2)}          kocka: R = ${tort('a√3', 2)}`)) },
      { say: 'Fordítva is hasznos: ha egy gömbbe kockát írsz, a kocka éle 2R per gyök 3.', show: telj(jegyzet(`gömbbe írt kocka éle:   a = ${tort('2R', '√3')}`)) },
    ] },
    // 4
    { kicker: 'Köré írt gömb', title: 'Henger a gömbben', steps: [
      { say: 'Most egy henger: a sugara 6, a magassága 16 centi. Vágd el egy olyan síkkal, amely átmegy a tengelyén! A gömbből főkör, a hengerből téglalap lesz.',
        show: [T.TR('h', F4, 'a tengelymetszet: kör, benne 12 × 16-os téglalap', 470), sor('blue', '•', 'tengelymetszet: 12 × 16-os téglalap a körben')] },
      { say: 'A középpont a tengely felénél van, 8 centire az alaplaptól. Kész a derékszögű háromszög: R négyzet egyenlő r négyzet plusz m fele a négyzeten.', show: [cs('h', { mutat: ['h'] }), lev(N('R'), `${N('r')} + ${N(`(${tort('m', 2)})`)}`)] },
      { say: 'Beírva: 36 plusz 64, az 100. Gyököt vonunk, az R 10 centi.', show: [lev('', `${N(6)} + ${N(8)} = 100`, '√'), valasz('R = <b>10 cm</b>')] },
      { say: 'Ellenőrzés: a 12-szer 16-os téglalap átlója 20, ez valóban az átmérő.', show: ELL(`√(${N(12)} + ${N(16)}) = 20 = 2R`) },
      { say: 'Figyelj: a téglalap egyik oldala az átmérő, 2r, nem a sugár! Ez a leggyakoribb elírás.', show: telj(jegyzet('A tengelymetszet oldalai: <b>2r</b> és m, nem r és m!')) },
    ] },
    // 5
    { kicker: 'Köré írt gömb', title: 'Kúp a gömbben', steps: [
      { say: 'Egy kúp alapkörének sugara 12, a magassága 18 centi. A tengelymetszet egy egyenlő szárú háromszög, a gömbé a köré írt kör.',
        show: [T.TR('k', F5, 'a kúp tengelymetszete a köré írt körben', 490), sor('blue', '•', 'r = 12,   m = 18,   R = ?')] },
      { say: 'A középpont a tengelyen van. A csúcstól R-re, tehát az alaplaptól 18 mínusz R-re. Pitagorasz-tétel!',
        show: [cs('k', { mutat: ['h'] }), szl(410)(`${N(12)} + ${N('(18 − R)')}`, N('R'), 'Pitagorasz-tétel')] },
      { say: 'Felbontjuk a zárójelet: 144 plusz 324 mínusz 36R plusz R négyzet. Mindkét oldalból kivonunk R négyzetet, így az R négyzet kiesik.', show: [szl(410)(`144 + 324 − 36R + ${N('R')}`, N('R'), `− ${N('R')}`), szl(410)('468 − 36R', '0', '+ 36R')] },
      { say: 'Hozzáadunk 36R-t: 468 egyenlő 36R. Osztunk 36-tal, az R 13 centi.', show: [szl(410)('468', '36R', ': 36'), valasz('R = <b>13 cm</b>')] },
    ] },
    // 6
    { kicker: 'Köré írt gömb', title: 'Lapos kúp, és az általános képlet', steps: [
      { say: 'És ha a kúp lapos? Sugár 12, magasság 8. Most a középpont a kúpon kívül van, a távolság R mínusz 8. A négyzete ugyanaz, mint a 8 mínusz R-é, ezért ugyanaz az egyenlet jó.',
        show: [T.TR('k', F5, 'a kúp tengelymetszete a köré írt körben', 490), cs('k', { mutat: ['l'] }), lev(`${N(12)} + ${N('(8 − R)')}`, N('R'))] },
      { say: 'Felbontva az R négyzet megint kiesik: 208 mínusz 16R egyenlő nulla. Hozzáadunk 16R-t, osztunk 16-tal: az R megint 13 centi.', show: [lev('144 + 64 − 16R', '0', '+ 16R,   : 16'), lev('13 cm', 'R')] },
      { say: 'Ugyanaz a gömb! A két kúp együtt kiadja az átmérőt: 18 plusz 8 az 26.', show: ELL('18 + 8 = 26 = 2R') },
      { say: 'Általánosan is így megy. Ha az R négyzet kiesett, ez marad: r négyzet plusz m négyzet egyenlő 2mR. Osztunk 2m-mel.',
        show: [lev(`${N('r')} + ${N('m')} − 2mR`, '0', '+ 2mR,   : 2m'), lev(tort(`${N('r')} + ${N('m')}`, '2m'), 'R')] },
      { say: 'A számláló éppen az alkotó négyzete, tehát R egyenlő az alkotó négyzete osztva a magasság kétszeresével.',
        show: telj(kiemelt('purple', 'Kúp köré írt gömb', `R = ${tort(`${N('r')} + ${N('m')}`, '2m')} = ${tort(N('a'), '2m')}`)) },
    ] },
    // 7
    { kicker: 'Köré írt gömb', title: 'Szabályos gúla a gömbben', steps: [
      { say: 'Egy szabályos négyoldalú gúla alapéle 8, a magassága is 8 centi. Mekkora a köré írt gömb sugara? Melyik síkmetszet kell?',
        show: [T.TR('g', F6, 'négyzet alapú gúla a köré írt gömbben', 480), sor('blue', '•', 'a = 8,   m = 8,   R = ?')] },
      { say: 'Olyan, amelyik átmegy a csúcsokon! Az oldalélen és a magasságon át vágj, ne az oldalfelezőn.', show: [cs('g', { mutat: ['h'] }), sor('purple', '•', 'sík: oldalél + magasság')] },
      { say: 'Az alap középpontja és egy csúcs távolsága a négyzet átlójának a fele: 4 gyök 2. A négyzete 32.', show: [lev('r₀', `${tort('8√2', 2)} = 4√2`, '( )²'), lev(N('r₀'), '32')] },
      { say: 'Innen ugyanaz, mint a kúpnál: 32 plusz 8 mínusz R a négyzeten egyenlő R négyzettel. Az R négyzet kiesik: 32 plusz 64 mínusz 16R egyenlő nulla. Hozzáadunk 16R-t, osztunk 16-tal: a sugár 6 centi.', show: [lev(`32 + ${N('(8 − R)')}`, N('R'), 'felbontás', { uj: true }), lev('32 + 64 − 16R', '0', '+ 16R,   : 16'), valasz('R = <b>6 cm</b>')] },
      { say: 'Ellenőrzés: a középpont 2 centire van az alaptól. 32 plusz 4 az 36, ez tényleg 6 a négyzeten.', show: ELL(`${N('r₀')} + ${N('(8 − 6)')} = 32 + 4 = ${N(6)}`) },
      { say: 'A tipikus hiba, hogy r nullának az alapél felét, 4-et írnak. Az a beírt kör sugara, a köré írt gömbhöz a csúcsok kellenek.', show: telj(jegyzet('köré írt gömb: metszet a <b>csúcsokon</b> át          beírt gömb: metszet az <b>oldalfelezőkön</b> át')) },
    ] },
    // 8
    { kicker: 'Beírt gömb', title: 'A legerősebb eszköz: V = A · ρ / 3', steps: [
      { say: 'A beírt gömb belülről minden lapot érint. Tehát a középpontja minden laptól ugyanolyan messze van, éppen a sugárnyira. A sugarat róval jelöljük.',
        show: [T.TR('b', F7, 'gúla a beírt gömbjével', 520), sor('blue', '1', 'O minden laptól ρ távolságra van')] },
      { say: 'Kösd össze a középpontot a csúcsokkal! A test annyi gúlára esik szét, ahány lapja van.', show: [cs('b', { mutat: ['b', 'e'] }), sor('purple', '2', 'laponként egy gúla, csúcsa az O')] },
      { say: 'Mindegyiknek ró a magassága. A térfogatuk tehát egyharmadszor a lap területe szor ró.', show: sor('purple', '3', `egy gúla: ${tort(1, 3)} · T<sub>lap</sub> · ρ`) },
      { say: 'Add össze az összeset! A lapok területének összege a felszín: V egyenlő egyharmad A-szor ró. Szorzunk 3-mal, osztunk A-val, és megvan a ró.',
        show: [lev('V', `${tort(1, 3)} · A · ρ`, '· 3,   : A'), lev(tort('3V', 'A'), 'ρ')] },
      { say: 'Csak olyan testre jó, amelybe tényleg írható minden lapot érintő gömb! Egy lapos téglatestnél például nincs ilyen.', show: telj(jegyzet('Csak akkor használd, ha <b>van</b> beírt gömb! Szabályos gúlába és kúpba mindig írható.')) },
    ] },
    // 9
    { kicker: 'Beírt gömb', title: 'Példa: gömb a szabályos gúlában', steps: [
      { say: 'Példa: egy szabályos négyoldalú gúla alapéle 6, a magassága 4 centi. A térfogata 36-szor 4 per 3, az 48.',
        show: [T.TR('b', F7, 'gúla a beírt gömbjével', 520), sor('blue', '•', 'a = 6,   m = 4,   ρ = ?'), lev('V', `${tort(`${N(6)} · 4`, 3)} = 48 cm³`)] },
      { say: 'A felszínhez az oldallap magassága kell. A négyzete 3 a négyzeten plusz 4 a négyzeten, az 25, tehát a magasság 5.', show: [lev(N('m<sub>o</sub>'), `${N(3)} + ${N(4)} = 25`, '√', { uj: true }), lev('m<sub>o</sub>', '5 cm')] },
      { say: 'A felszín 36 plusz négyszer 6-szor 5 per 2, vagyis 36 plusz 60, az 96.', show: [lev('A', `${N(6)} + 4 · ${tort('6 · 5', 2)}`, '', { uj: true }), lev('', '36 + 60 = 96 cm²')] },
      { say: 'Ró egyenlő 3V per A, vagyis 144 osztva 96-tal, az 1,5 centi.', show: [lev('ρ', `${tort('3 · 48', 96)} = ${tort(144, 96)}`, tort('3V', 'A'), { uj: true }), valasz('ρ = <b>1,5 cm</b>')] },
    ] },
    // 10
    { kicker: 'Beírt gömb', title: 'Gömb a kúpban: két út', steps: [
      { say: 'Egy kúp sugara 8, magassága 15 centi. Az alkotó négyzete 64 plusz 225, az 289, tehát az alkotó 17. Mekkora gömb fér bele?',
        show: [T.TR('c', F8, 'a kúp tengelymetszete a beírt körrel', 440), lev('a', `√(${N(8)} + ${N(15)}) = 17 cm`, 'alkotó')] },
      { say: 'Az első út hasonlósággal megy. Az érintési ponthoz húzott sugár merőleges az alkotóra. A kis háromszög hasonló a nagyhoz, mert a csúcsnál közös a szögük.',
        show: [cs('c', { mutat: ['h'] }), lev(tort('ρ', '15 − ρ'), tort(8, 17), '· 17(15 − ρ)', { uj: true })] },
      { say: 'Átszorozva 17 ró egyenlő 120 mínusz 8 ró. Hozzáadunk 8 rót: 25 ró egyenlő 120. Osztunk 25-tel, a ró 4,8 centi.', show: [lev('17ρ', '120 − 8ρ', '+ 8ρ'), lev('25ρ', '120', ': 25'), lev('ρ', '<b>4,8 cm</b>')] },
      { say: 'A második út a képlet. A kúpra is igaz! A térfogat 64 pi-szer 15 per 3, az 320 pi. A felszín 8 pi szor 8 plusz 17, az 200 pi. A 3V per A 960 pi osztva 200 pi-vel, ez szintén 4,8.',
        show: [lev('V', `${tort(`${N(8)}π · 15`, 3)} = 320π`, '', { uj: true }), lev('A', '8π · (8 + 17) = 200π'), lev('ρ', `${tort('960π', '200π')} = <b>4,8 cm</b>`, tort('3V', 'A'))] },
      { say: 'Kúpnál tehát ró egyenlő r-szer m per r plusz a. Ha a vizsgán használod, írd le, honnan jön!', show: telj(valasz(`kúpba írt gömb:   ρ = ${tort('r · m', 'r + a')} = ${tort('8 · 15', '8 + 17')} = <b>4,8 cm</b>`)) },
    ] },
    // 11
    { kicker: 'Mindkettő', title: 'A szabályos tetraéder két gömbje', steps: [
      { say: 'A szabályos tetraédernél a köré írt és a beírt gömb középpontja ugyanaz a pont. Miért? Mert mind a négy lapja és csúcsa egyforma szerepű.',
        show: [T.TR('t', F9, 'szabályos tetraéder a magasságával és a középpontjával', 480), sor('blue', '•', 'közös középpont')] },
      { say: 'A középpontból négy egyforma kis gúlára bomlik. Egynek a térfogata az egész negyede, és az alapja ugyanaz. Tehát a magassága is negyede a testmagasságnak.',
        show: [cs('t', { mutat: ['e'] }), lev('ρ', tort('m', 4))] },
      { say: 'A középponttól a csúcsig a maradék háromnegyed van. A köré írt gömb sugara tehát háromszorosa a beírténak.',
        show: [cs('t', { mutat: ['r'] }), lev('R', `m − ${tort('m', 4)} = ${tort('3m', 4)}`), lev('', '3ρ')] },
      { say: 'A testmagasság a gyök 6 per 3. Ha az él 12, ez 4 gyök 6. A beírt gömb sugara ennek a negyede: gyök 6, körülbelül 2,45. A köré írté 3 gyök 6, körülbelül 7,35 centi.',
        show: [lev('m', `${tort('12√6', 3)} = 4√6`, 'a = 12 cm', { uj: true }), lev('ρ', '√6 ≈ 2,45 cm'), lev('R', '3√6 ≈ 7,35 cm')] },
      { say: 'Egy vizsgán nem kell kívülről tudnod a két képletet. Elég, ha emlékszel: negyed és háromnegyed.', show: telj(kiemelt('purple', 'Szabályos tetraéder', `m = ${tort('a√6', 3)}          ρ = ${tort('m', 4)}          R = ${tort('3m', 4)}`)) },
    ] },
    // 12
    { kicker: 'Forgástestek', title: 'Derékszögű háromszög az átfogó körül', steps: [
      { say: 'Forgatásnál az első lépés: tükrözd az idomot a tengelyre! Így azonnal látod a test tengelymetszetét. Itt egy 7, 24, 25 oldalú derékszögű háromszög, a tengely az átfogó.',
        show: [T.TR('f', F10, '7, 24, 25 oldalú háromszög, a tengely a 25-ös oldal', 380), cs('f', { mutat: ['f'] }), sor('blue', '•', 'két kúp, közös alapkörrel')] },
      { say: 'A közös sugár az átfogóhoz tartozó magasság. A terület kétszerese kétféleképpen: 25-ször r egyenlő 7-szer 24, vagyis 168. Osztunk 25-tel: az r 6,72 centi.',
        show: [cs('f', { mutat: ['r'] }), lev('25 · r', '7 · 24 = 168', ': 25'), lev('r', '6,72 cm')] },
      { say: 'A két kúp térfogatát összeadjuk, és kiemelünk. A két magasság együtt éppen az átfogó, 25 centi. Ezért nem kell külön kiszámolnod őket!', show: [lev('V', `${tort(1, 3)}${N('r')}π(m₁ + m₂)`, 'két kúp', { uj: true }), lev('', `${tort(1, 3)} · ${N('6,72')}π · 25`)] },
      { say: 'A térfogat körülbelül 1182 köbcentiméter.', show: valasz('V ≈ <b>1182 cm³</b>') },
      { say: 'A felszín a két palást: r pi szor 7, meg r pi szor 24, vagyis 6,72 pi-szer 31. Körülbelül 654,5 négyzetcentiméter. A közös körlap belül van, nem számít.',
        show: [lev('A', 'rπ · 7 + rπ · 24', 'két palást'), lev('', '6,72π · 31'), lev('', '<b>654,5 cm²</b>', '', { jel: '≈' })] },
      { say: 'Ez a trükk bármilyen háromszögre jó, ha a leghosszabb oldala körül forgatod: egyharmad, a magasság négyzete, pi, és az oldal.',
        show: telj(jegyzet(`A leghosszabb oldal körül forgatva:   V = ${tort(1, 3)} · ${N('(magasság)')} · π · oldal`)) },
    ] },
    // 13
    { kicker: 'Forgástestek', title: 'Amikor a forgatás kivájást ad', steps: [
      { say: 'Egy háromszög oldalai 7, 15 és 20 centi. Forgasd meg a 7-es oldala körül! Itt a harmadik csúcs a tengelydarabon túlra esik, mert tompaszögű.',
        show: [T.TR('f', F11, 'tompaszögű háromszög a 7-es oldala mint tengely körül', 490), OTLET('a C csúcs a 7-es szakaszon túl van')] },
      { say: 'A C csúcs távolsága a tengelytől 12, és a talppont 9-re van a B-től. Ellenőrizd: 9, 12, 15, és 16, 12, 20.',
        show: [cs('f', { mutat: ['r'] }), sor('purple', '•', `${N(9)} + ${N(12)} = ${N(15)},   ${N(16)} + ${N(12)} = ${N(20)}`)] },
      { say: 'A test egy 16 magas kúp, amelyből ki van vájva egy 9 magas kúp. Az alapkörük közös. A két térfogatot kivonjuk: egyharmad 144 pi-szer 16 mínusz 9.', show: [cs('f', { mutat: ['f'] }), lev('V', `${tort(1, 3)} · ${N(12)}π · (16 − 9)`, 'különbség'), lev('', '48π · 7 = 336π')] },
      { say: 'A térfogat 336 pi, körülbelül 1055,6 köbcentiméter.', show: valasz('V ≈ <b>1055,6 cm³</b>') },
      { say: 'A felszínnél viszont összeadsz! Kívül a nagy kúp palástja, belül a kicsié. 12 pi szor 20 plusz 15, az 420 pi, körülbelül 1319,5 négyzetcentiméter.',
        show: [lev('A', '12π · 20 + 12π · 15', 'összeg'), lev('', '420π ≈ <b>1319,5 cm²</b>')] },
      { say: 'Körlap itt sincs: a nyílás szélén csak egy körvonal van.', show: telj(jegyzet('Kivájásnál: térfogat <b>különbség</b>, felszín <b>összeg</b>. Körlap nincs!')) },
    ] },
    // 14
    { kicker: 'Gömb térfogata', title: 'Honnan jön a gömb térfogata?', steps: [
      { say: 'A Cavalieri-elv azt mondja: ha két testet minden magasságban egyforma területű síkmetszetekre vágsz, a térfogatuk is egyenlő. A 14.2-es emelt videóban találkozhattál vele.',
        show: [T.TR('c', F12, 'balra félgömb, jobbra henger, amelyből kúp van kivágva', 640), sor('blue', '•', 'félgömb, mellette egy r sugarú, r magas henger, kúp kivágva')] },
      { say: 'Vágd el mindkettőt h magasságban! A félgömb metszete kör, a sugarának négyzete r négyzet mínusz h négyzet.',
        show: [cs('c', { mutat: ['s'] }), lev('félgömb', `(${N('r')} − ${N('h')})π`)] },
      { say: 'A másik testé körgyűrű. A külső sugár r, a belső h, mert a kúp 45 fokos. A területe r négyzet pi mínusz h négyzet pi. Ugyanannyi!',
        show: [lev('körgyűrű', `${N('r')}π − ${N('h')}π`, '', { uj: true }), lev('', `(${N('r')} − ${N('h')})π`, 'egyenlők!')] },
      { say: 'Tehát a félgömb térfogata a henger mínusz a kúp: r köb pi mínusz egyharmad r köb pi. Ez kétharmad r köb pi.',
        show: [lev('V<sub>félgömb</sub>', `${K('r')}π − ${tort(1, 3)}${K('r')}π`, 'henger − kúp', { uj: true }), telj(valasz(`V<sub>félgömb</sub> = <b>${tort(2, 3)}${K('r')}π</b>`))] },
      { say: 'Az egész gömb ennek a kétszerese: négyharmad r köb pi. Ez Arkhimédész kedvenc felfedezése volt.', show: telj(jegyzet('Arkhimédész a sírkövére is ezt kérte: egy gömböt a hengerében.')) },
    ] },
    // 15
    { kicker: 'Gömbszelet', title: 'Gömbszelet és gömbsüveg', steps: [
      { say: 'Ha a gömbből egy síkkal levágsz egy darabot, gömbszeletet kapsz. A magassága m.',
        show: [T.TR('s', F13, 'R sugarú gömb, a tetején m magas gömbszelet', 460), sor('amber', '•', 'gömbszelet: a levágott rész, magassága m')] },
      { say: 'A képletei a függvénytáblázatban vannak. A térfogatban figyelj: a zárójelben 3R mínusz m áll, ahol nagy R a gömb sugara, nem a metszetköré.',
        show: telj(kiemelt('purple', 'Gömbszelet, gömbsüveg', `V = ${tort(`π${N('m')}`, 3)}(3R − m)          A<sub>süveg</sub> = 2Rπm`)) },
      { say: 'Próba: ha m egyenlő R, félgömböt kapsz. Pi R négyzet harmadszor 2R, az tényleg kétharmad R köb pi.', show: telj(ELL(`m = R:   ${tort(`π${N('R')}`, 3)} · 2R = ${tort(2, 3)}${K('R')}π   (félgömb)`)) },
    ] },
    // 16
    { kicker: 'Gömbszelet', title: 'Példa: egy 4 cm magas gömbszelet', steps: [
      { say: 'Legyen a gömb sugara 10, a szelet magassága 4 centi. A térfogat pi szor 16 harmadszor 30 mínusz 4, vagyis 26. Ez körülbelül 435,6 köbcentiméter.',
        show: [T.TR('s', F13, 'R sugarú gömb, a tetején m magas gömbszelet', 460), sor('amber', '•', 'R = 10 cm,   m = 4 cm'), lev('V', `${tort(`π · ${N(4)}`, 3)} · (30 − 4)`), lev('', `${tort('16π', 3)} · 26`, '≈ 435,6 cm³')] },
      { say: 'A süveg, vagyis a görbe felület 2-szer 10-szer pi szer 4, az 80 pi, körülbelül 251,3 négyzetcentiméter.', show: [lev('A<sub>süveg</sub>', '2 · 10 · π · 4', '', { uj: true }), lev('', '80π ≈ 251,3 cm²')] },
      { say: 'A metszetkör sugara a szokásos háromszögből: r négyzet plusz 6 a négyzeten egyenlő 10 a négyzeten. Kivonunk 36-ot: r négyzet egyenlő 64, az r tehát 8 centi.', show: [cs('s', { mutat: ['h'] }), lev(`${N('r')} + ${N(6)}`, N(10), '− 36', { uj: true }), lev(N('r'), '64', '√'), lev('r', '8 cm')] },
    ] },
    // 17
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a kifúrt golyó', steps: [
      { say: 'És itt a videó eleji kérdés! A golyót a közepén átfúrtuk, a maradék gyűrű 6 centi magas. A gömb sugarát nem tudjuk, legyen nagy R. A furaté legyen kis f. A derékszögű háromszögből R négyzet egyenlő f négyzet plusz 9. Kivonunk f négyzetet.',
        show: [T.TR('y', F14, 'a kifúrt golyó metszete, a gyűrű 6 cm magas', 500), cs('y', { mutat: ['h'] }), lev(N('R'), `${N('f')} + ${N(3)}`, `− ${N('f')}`), lev(`${N('R')} − ${N('f')}`, '9')] },
      { say: 'Vágd el a gyűrűt a közepétől h magasságban! Körgyűrűt kapsz: a külső sugár négyzete R négyzet mínusz h négyzet, a belsőé f négyzet.',
        show: [lev('körgyűrű', `(${N('R')} − ${N('h')})π − ${N('f')}π`, '', { uj: true }), lev('', `(${N('R')} − ${N('f')} − ${N('h')})π`)] },
      { say: 'De R négyzet mínusz f négyzet pontosan 9! Marad 9 mínusz h négyzet szer pi. Sem R, sem f nincs benne.', show: lev('', `(9 − ${N('h')})π`, `${N('R')} − ${N('f')} = 9`) },
      { say: 'Ez éppen egy 3 centi sugarú gömb metszete h magasságban. A Cavalieri-elv miatt a térfogatuk is egyenlő.', show: sor('green', '•', 'mint egy 3 cm sugarú gömbé!') },
      { say: 'A térfogat tehát 36 pi, körülbelül 113,1 köbcentiméter, akármekkora volt a golyó. Akár a Földet is átfúrhatnád!', show: [lev('V', `${tort(4, 3)} · ${K(3)}π = 36π`), telj(valasz('V ≈ <b>113,1 cm³</b>'))] },
      { say: 'Ha nagyobb a golyó, a furat is nagyobb, a gyűrű pedig vékonyabb. A kettő pontosan kiegyenlíti egymást.', show: telj(jegyzet('Nagyobb golyó ⟶ nagyobb furat ⟶ vékonyabb gyűrű: ugyanannyi fa.')) },
    ] },
    // 18
    { kicker: 'Szélsőérték', title: 'A legnagyobb kúp a gömbben', steps: [
      { say: 'Egy 6 centi sugarú gömbbe kúpot írunk. Mikor a legnagyobb a térfogata? A módszer a 10.3-ból ismerős: egy változó, derivált, igazolás.',
        show: [T.TR('m', F15, 'a gömb és a beírt kúp tengelymetszete', 460), sor('blue', '•', 'változó: m,   0 &lt; m &lt; 12')] },
      { say: 'A derékszögű háromszögből r négyzet plusz m mínusz 6 a négyzeten egyenlő 36. Kivonjuk a négyzetes tagot, és felbontjuk: 36 mínusz m négyzet plusz 12m mínusz 36. Az r négyzet tehát 12m mínusz m négyzet.',
        show: [cs('m', { mutat: ['h'] }), lev(`${N('r')} + ${N('(m − 6)')}`, '36', `− ${N('(m − 6)')}`), lev(N('r'), `36 − ${N('(m − 6)')}`, 'felbontás'), lev('', `12m − ${N('m')}`)] },
      { say: 'A térfogat egyharmad r négyzet pi m. Az r négyzet helyére beírjuk, amit kaptunk: pi harmadszor 12 m négyzet mínusz m köb.', show: [lev('V', `${tort(1, 3)}${N('r')}π · m`, '', { uj: true }), lev('V(m)', `${tort('π', 3)}(12${N('m')} − ${K('m')})`)] },
    ] },
    // 19
    { kicker: 'Szélsőérték', title: 'A legnagyobb kúp a gömbben – a derivált', steps: [
      { say: 'A derivált pi harmadszor 24m mínusz 3 m négyzet, szorzattá alakítva pi m szer 8 mínusz m.', show: [T.TR('m', F15, 'a gömb és a beírt kúp tengelymetszete', 460), lev('V′(m)', `${tort('π', 3)}(24m − 3${N('m')})`, 'kiemelés'), lev('', 'πm(8 − m)')] },
      { say: 'Hol nulla a derivált? Az m pozitív, tehát oszthatunk pi m-mel: 8 mínusz m egyenlő nulla, az m tehát 8.', show: [lev('πm(8 − m)', '0', ': πm   (m &gt; 0)', { uj: true }), lev('8 − m', '0', '+ m'), lev('8', 'm')] },
      { say: 'Nyolc előtt a derivált pozitív, utána negatív, tehát itt maximum van.', show: sor('green', '•', 'V′ előjele m = 8-nál: + ⟶ −, ez maximum') },
      { say: 'Ekkor r négyzet 12-szer 8 mínusz 64, az 32. A térfogat 32 pi-szer 8 per 3, vagyis 256 pi harmad, körülbelül 268,1 köbcentiméter.',
        show: [lev(N('r'), `12 · 8 − ${N(8)} = 32`), lev('V', `${tort('32π · 8', 3)} = ${tort('256π', 3)}`), telj(valasz('m = <b>8 cm</b>,   V<sub>max</sub> ≈ <b>268,1 cm³</b>'))] },
      { say: 'Három dolog hozza a pontot: az értelmezési tartomány, a derivált nullahelye, és a maximum igazolása. Egyiket se hagyd ki!', show: telj(jegyzet('Kötelező: 0 &lt; m &lt; 2R   ·   V′ = 0   ·   előjelváltás + ⟶ −')) },
    ] },
    // 20
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy kockába beírsz egy gömböt, és köré is írsz egyet. a) Hányszorosa a nagy gömb térfogata a kicsiének? b) A kocka hány százalékát tölti ki a beírt gömb? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Egy kocka beírt gömbje érinti a lapokat, a köré írt gömbje átmegy a csúcsokon.\na) Hányszorosa a köré írt gömb térfogata a beírt gömb térfogatának?\nb) A kocka térfogatának hány százalékát tölti ki a beírt gömb?' }), telj(SZUNET().show)] },
    ] },
    // 21
    { kicker: 'Gyakorlás', title: 'Megoldás: kocka két gömbbel', steps: [
      { say: 'Legyen a kocka éle a. A beírt gömb átmérője az él, tehát ró egyenlő a per 2.', show: [T.TR('k', F17, 'kocka', 440), cs('k', { mutat: ['b'] }), lev('ρ', tort('a', 2), 'átmérő: a')] },
      { say: 'A köré írt gömb átmérője a testátló: R egyenlő a gyök 3 per 2.', show: [cs('k', { mutat: ['k'] }), lev('R', tort('a√3', 2), 'átmérő: a√3')] },
      { say: 'A két gömb hasonló, az arány gyök 3. A térfogatok aránya gyök 3 a köbön, az 3 gyök 3, körülbelül 5,2.', show: [lev('R : ρ', '√3', '( )³', { uj: true }), lev('térfogatarány', `${K('(√3)')} = 3√3`), valasz('a) ≈ <b>5,2-szerese</b>')] },
      { say: 'b) A beírt gömb térfogata négyharmad pi szer a köb per 8, vagyis pi hatodszor a köb. Ez a kocka 52,4 százaléka.', show: [lev('V<sub>beírt</sub>', `${tort(4, 3)}π · ${tort(K('a'), 8)}`), lev('', `${tort('π', 6)}${K('a')} ≈ 0,524${K('a')}`), valasz('b) <b>52,4%</b>')] },
      { say: 'Ha neked 3 jött ki az a) részben, a felszínek arányát számoltad. A térfogathoz köb kell.', show: telj(jegyzet('3? Az a felszínek aránya. A térfogatokhoz a <b>köb</b> kell!')) },
    ] },
    // 22
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Köré írt gömb: a csúcsokon átmenő síkmetszet, és egy derékszögű háromszög, amelynek az átfogója R.', show: sor('blue', '1', `köré írt gömb:  ${N('r₀')} + ${N('(m − R)')} = ${N('R')};   téglatestnél a testátló fele`) },
      { say: 'Beírt gömb: háromszor a térfogat osztva a felszínnel, vagy hasonló háromszögek a tengelymetszetben.', show: sor('green', '2', `beírt gömb:  ρ = ${tort('3V', 'A')}   vagy hasonló háromszögek`) },
      { say: 'Forgástest: tükrözd az idomot a tengelyre. Ami kívül van, összeadódik. Ami kivájt, azt a térfogatból kivonod, a felszínhez hozzáadod.', show: sor('purple', '3', 'forgástest: tükrözés a tengelyre;   kivájás: V −, A +') },
      { say: 'Gömbszelet: a képlet a függvénytáblázatban van, a nagy R a gömb sugara.', show: sor('amber', '4', `gömbszelet:  V = ${tort(`π${N('m')}`, 3)}(3R − m)`) },
      { say: 'A következő videóban ezeket igazi emelt szintű feladatokon használod. Ügyes voltál, szia!', show: eredmeny('Síkmetszet, háromszög, kész! 💪') },
    ] },
  ],
};
