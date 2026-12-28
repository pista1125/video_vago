// Érettségi · Emelt szint · 14. Térgeometria · 14.2 Hasáb és henger · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/14-tergeometria/02-hasab-henger (theory.tsx, examples.tsx emelt részei); weboldal-kulcs: e-hasab-henger.
// Csak elmélet és kidolgozott minták; a hivatalos emelt szintű feladatok a párjában vannak: ../emelt_feladatmegoldas. A középszintű alap: ../tananyag.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17. Ábrák: ../abrak142.js és a közös ../../ter.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET } = require('../../../../engine/elemek');
const T = require('../../ter');
const { egyben, ferde, kv } = require('../abrak142');

const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const OTLET = (html) => sor('amber', '💡', html);
const TR = (id, svg, leiras, w = 560) => T.TR(id, svg, leiras, w);
const g3 = Math.sqrt(3), [cx, sx] = kv();
const szel = (r, z, i = 1) => [i * r * cx, i * r * sx, z];

// 3. ferde hasáb
const H3 = ferde([[0, 0], [4, 0], [4, 3], [0, 3]], [2.6, 0, 4.5]); H3.P.T = [6.6, 0, 0];
const F3 = T.ter({ W: 560, hmax: 440, P: H3.P, yaw: 16 }, [T.test(H3), ...H3.betuk.map((e) => (e.nev === 'D' ? { ...e, d: -50 } : e.nev === 'F' ? { ...e, d: 105 } : e)), { t: 'szak', k: 'm', r: true, a: 'B', b: 'T', szin: 'szurke', szagg: true, w: 4 }, { t: 'szak', k: 'm', r: true, a: 'F', b: 'T', szin: 'red', w: 7 }, { t: 'derek', k: 'm', r: true, c: 'T', a: 'B', b: 'F' }, { t: 'old', k: 'm', r: true, a: 'F', b: 'T', nev: 'm', szin: 'red', tav: 24, m: 42 },
  { t: 'szog', k: 'm', r: true, c: 'B', a: 'T', b: 'F', nev: 'α', iv: 44, ld: 22 }, { t: 'szak', k: 'b', r: true, a: 'B', b: 'F', szin: 'purple', w: 8 }, { t: 'old', k: 'b', r: true, a: 'B', b: 'F', nev: 'b', szin: 'purple', tav: 24, m: 42 }]);
// 4. Cavalieri: egyenes és ferde hasáb, közös magasságban vágva
const elt = (H, d) => ({ ...H, P: Object.fromEntries(Object.entries(H.P).map(([k, p]) => [k, [p[0] + d, p[1], p[2]]])) });
const E4 = T.teglatest(3, 2.4, 4), Fe4 = elt(ferde([[0, 0], [3, 0], [3, 2.4], [0, 2.4]], [2.4, 0, 4]), 5.2), vagas = (H, t) => ['A', 'B', 'C', 'D'].map((k, i) => T.koz(H.P[k], H.P['EFGH'[i]], t));
const F4 = T.ter({ W: 600, hmax: 400 }, [T.test(E4), T.test(Fe4, { fill: 'lila', szin: 'purple' }), { t: 'lap', k: 'v', r: true, p: vagas(E4, 0.55), fill: 'sarga', op: 0.9 }, { t: 'lap', k: 'v', r: true, p: vagas(Fe4, 0.55), fill: 'sarga', op: 0.9 }]);
// 5. szabályos háromszög alapú ferde hasáb
const H5 = ferde([[0, 0], [6, 0], [3, 3 * g3]], [5, 0, 5 * g3]); H5.P.T = [11, 0, 0];
const F5 = T.ter({ W: 560, hmax: 440, P: H5.P, yaw: 16 }, [T.test(H5), { t: 'lap', k: 'al', r: true, p: ['A', 'B', 'C'], fill: 'sarga' }, { t: 'old', a: 'A', b: 'B', nev: '6 cm', tav: -28 }, { t: 'old', a: 'A', b: 'D', nev: '10 cm', tav: 26, szin: 'purple' },
  { t: 'szak', k: 'm', r: true, a: 'B', b: 'T', szin: 'szurke', szagg: true, w: 4 }, { t: 'szak', k: 'm', r: true, a: 'E', b: 'T', szin: 'red', w: 7 }, { t: 'derek', k: 'm', r: true, c: 'T', a: 'B', b: 'E' }, { t: 'old', k: 'm', r: true, a: 'E', b: 'T', nev: 'm', szin: 'red', tav: 24 }, { t: 'szog', c: 'B', a: 'T', b: 'E', nev: '60°', iv: 48, ld: 30 }]);
// 6. négyzet alapú ferde hasáb felszíne
const H6 = ferde([[0, 0], [5, 0], [5, 5], [0, 5]], [4, 0, 4 * g3]);
const F6 = T.ter({ W: 540, hmax: 440, P: H6.P }, [T.test(H6), { t: 'lap', k: 'pa', r: true, p: ['A', 'B', 'F', 'E'], fill: 'zold', szin: 'green' }, { t: 'lap', k: 'te', r: true, p: ['B', 'C', 'G', 'F'], fill: 'sarga' }, { t: 'old', a: 'A', b: 'B', nev: '5', tav: -28, m: 40 }, { t: 'old', a: 'B', b: 'C', nev: '5', tav: -28, m: 40 }, { t: 'old', a: 'A', b: 'E', nev: '8', tav: 26, m: 40 },
  { t: 'szog', c: 'A', a: 'B', b: 'E', iv: 42 }, { t: 'tx', p: [1.95, 0, 0.42], s: '60°', szin: 'amber', m: 32 }]);
// 7. henger tengellyel párhuzamos metszete (r = 13, t = 5, m = 20) + felülnézet
const F7 = egyben([T.ter({ W: 420, hmax: 265, pad: 12 }, [T.henger(13, 20, { op: 0.18 }), { t: 'szak', a: [0, 0, 0], b: [0, 0, 20], szin: 'szurke', szagg: true, w: 4 }, { t: 'lap', k: 'me', r: true, p: [[-12, -5, 0], [12, -5, 0], [12, -5, 20], [-12, -5, 20]], fill: 'sarga', op: 0.75 }, { t: 'old', a: szel(13, 0), b: szel(13, 20), nev: '20', tav: -22 }]),
  T.sik({ W: 420, hmax: 265, pad: 10, P: { O: [0, 0], M: [0, -5], P: [12, -5], Q: [-12, -5] } }, [{ t: 'kor', c: 'O', sug: 13, fill: 'kek', op: 0.18 }, { t: 'szak', a: 'Q', b: 'P', szin: 'amber', w: 7 }, { t: 'lap', k: 'h', r: true, p: ['O', 'M', 'P'], fill: 'sarga', szin: false }, { t: 'szak', a: 'O', b: 'M', szin: 'red' }, { t: 'szak', a: 'O', b: 'P', szin: 'blue' }, { t: 'derek', c: 'M', a: 'P', b: 'O', m: 18 },
    { t: 'old', a: 'O', b: 'M', nev: '5', szin: 'red', tav: -18, m: 34 }, { t: 'old', a: 'O', b: 'P', nev: '13', szin: 'blue', tav: 22, m: 34 }, { t: 'old', k: 'h', r: true, a: 'M', b: 'P', nev: '12', szin: 'amber', tav: -20, m: 34 }, { t: 'pont', p: 'O', nev: 'O', d: 'f', dd: 24, m: 32 }])]);
// 8. kocka szabályos hatszög metszete
const K8 = T.kocka(4), h8 = [[2, 0, 0], [4, 2, 0], [4, 4, 2], [2, 4, 4], [0, 2, 4], [0, 0, 2]];
const F8 = T.ter({ W: 520, hmax: 460, P: K8.P, yaw: 32, tilt: 22 }, [T.test(K8), ...h8.map((p) => ({ t: 'pont', k: 'p', r: true, p, pr: 9, szin: 'red' })), { t: 'lap', k: 'h', r: true, p: h8, fill: 'sarga', op: 0.7 }, { t: 'old', a: 'A', b: 'B', nev: '4 cm', tav: -28 }]);
// 9. a megdöntött pohár
const met = Array.from({ length: 72 }, (_, i) => { const t = i * Math.PI / 36; return [2 * Math.cos(t), 2 * Math.sin(t), 3 + 1.5 * 2 * Math.cos(t) / 2 * 2]; });
const dol = (f, [x, y]) => [x * Math.cos(f) - y * Math.sin(f), x * Math.sin(f) + y * Math.cos(f)], fi = -Math.atan(6 / 4), p9 = [[-2, 0], [2, 0], [2, 6], [-2, 6]].map((p) => dol(fi, p));
const F9 = egyben([T.sik({ W: 400, hmax: 260, pad: 12 }, [{ t: 'lap', p: [p9[0], p9[1], p9[2]], fill: 'viz', szin: false, op: 0.9 }, { t: 'szak', a: p9[0], b: p9[2], szin: 'cyan', w: 6 }, { t: 'szak', a: p9[3], b: p9[0] }, { t: 'szak', a: p9[0], b: p9[1] }, { t: 'szak', a: p9[1], b: p9[2] }]),
  T.ter({ W: 400, hmax: 320, pad: 12 }, [T.henger(2, 6, { op: 0.12 }), { t: 'lap', k: 's', r: true, p: met, fill: 'viz', szin: 'cyan', op: 0.75 }])]);
// 10. fekvő hengeres tartály keresztmetszete
const F10 = T.sik({ W: 520, hmax: 460, P: { O: [0, 0], M: [0, -0.5], A: [-g3 / 2, -0.5], B: [g3 / 2, -0.5], L: [0, -1] } }, [{ t: 'cikk', c: 'O', sug: 1, t1: 210, t2: 330, fill: 'viz', szin: false, op: 0.9 }, { t: 'lap', p: ['O', 'A', 'B'], fill: '#ffffff', op: 1, szin: false }, { t: 'lap', k: 'h', r: true, p: ['O', 'A', 'B'], fill: 'sarga', szin: false },
  { t: 'kor', c: 'O', sug: 1 }, { t: 'szak', a: 'A', b: 'B', szin: 'cyan' }, { t: 'szak', a: 'O', b: 'A', szin: 'amber' }, { t: 'szak', a: 'O', b: 'B', szin: 'amber' }, { t: 'szak', a: 'O', b: 'M', szin: 'red' }, { t: 'derek', c: 'M', a: 'B', b: 'O', m: 20 }, { t: 'old', a: 'O', b: 'B', nev: '1 m', szin: 'amber', tav: 26 }, { t: 'old', a: 'O', b: 'M', nev: '0,5', szin: 'red', tav: -20, m: 32 },
  { t: 'old', a: 'M', b: 'L', nev: '0,5 m', tav: 1, d: [-32, 0], m: 32 }, { t: 'pont', p: 'O', nev: 'O', d: 'f' }]);
// 11. edényben álló hasáb (r = 10, rúd 8 × 8)
const R11 = T.hasab([[-4, -4], [4, -4], [4, 4], [-4, 4]], 26);
const F11 = T.ter({ W: 500, hmax: 470 }, [T.henger(10, 12, { k: 'v1', fill: 'viz', szin: 'cyan', w: 3, op: 0.6, takart: false }), T.test(R11, { k: 'v2', r: true, fill: 'barna', szin: 'amber', op: 0.9, w: 4, atlatszo: false }), T.henger(10, 15.07, { k: 'v2', r: true, fill: 'viz', szin: 'cyan', w: 3, op: 0.55, takart: false }),
  { t: 'forgas', prof: [[10, 0], [10, 22]], op: 0.06 }, { t: 'old', k: 'v1', a: szel(10, 0), b: szel(10, 12), nev: '12 cm', tav: -24, szin: 'blue' }, { t: 'old', k: 'v2', r: true, a: szel(10, 0), b: szel(10, 15), nev: 'h', tav: -24, szin: 'red', m: 42 }, { t: 'old', k: 'v2', r: true, a: [-4, -4, 26], b: [4, -4, 26], nev: '8 cm', tav: 40, szin: 'amber' }]);
// 12. hengerbe írt hasábok felülnézetben
const sokszog = (n, r, x0, t0) => Array.from({ length: n }, (_, i) => T.koz([x0 + r * Math.cos((t0 + 360 * i / n) * Math.PI / 180), r * Math.sin((t0 + 360 * i / n) * Math.PI / 180)], [0, 0], 0));
const n12 = sokszog(4, 1, 0, 45), h12 = sokszog(6, 1, 2.5, 0);
const F12 = T.sik({ W: 600, hmax: 360 }, [{ t: 'kor', c: [0, 0], sug: 1, fill: 'kek', op: 0.3 }, { t: 'lap', p: n12, fill: 'sarga' }, { t: 'szak', a: n12[0], b: n12[2], szin: 'red' }, { t: 'old', a: n12[2], b: n12[0], nev: '2r', szin: 'red', tav: 24 }, { t: 'old', k: 'n', r: true, a: n12[2], b: n12[3], nev: 'r√2', tav: 22, m: 34 },
  { t: 'kor', c: [2.5, 0], sug: 1, fill: 'kek', op: 0.3 }, { t: 'lap', p: h12, fill: 'zold', szin: 'green' }, { t: 'szak', a: [2.5, 0], b: h12[0], szin: 'red' }, { t: 'szak', a: [2.5, 0], b: h12[1], szin: 'red' }, { t: 'old', a: [2.5, 0], b: h12[0], nev: 'r', szin: 'red', tav: -20, m: 38 }]);
// 13. átfúrt kocka
const K13 = T.kocka(10);
const F13 = T.ter({ W: 480, hmax: 460, P: K13.P, tilt: 24 }, [T.test(K13), { t: 'forgas', k: 'fu', r: true, c: [5, 5, 0], prof: [[3, 0], [3, 10]], fill: 'lila', szin: 'purple', w: 4, op: 0.5 }, { t: 'kor', c: [5, 5, 10], sug: 3, fill: '#ffffff', szin: 'purple', op: 0.9 }, { t: 'kor', c: [5, 5, 0], sug: 3, szin: 'purple', szagg: true, w: 3 }, { t: 'old', a: 'A', b: 'B', nev: '10 cm', tav: -28 }, { t: 'pont', p: [5, 5, 10], pr: 0, nev: '6 cm', d: 'f', dd: 2, m: 32, szin: 'purple' }]);
// 14. szalaggal átkötött doboz (a = 16, b = 8)
const H14 = T.teglatest(16, 16, 8), sz14 = (L) => L.slice(1).map((q, i) => ({ t: 'szak', a: L[i], b: q, szin: 'red', w: 10 }));
const F14 = T.ter({ W: 540, hmax: 400, P: H14.P, tilt: 26 }, [T.test(H14, { fill: 'zold', szin: 'green' }), ...sz14([[8, 0, 0], [8, 0, 8], [8, 16, 8]]), ...sz14([[0, 8, 8], [16, 8, 8], [16, 8, 0]]), { t: 'old', a: 'A', b: 'B', nev: 'a', tav: -28, m: 42 }, { t: 'old', a: 'B', b: 'C', nev: 'a', tav: -28, m: 42 }, { t: 'old', a: 'A', b: 'E', nev: 'b', tav: 26, m: 42 }]);
// 16. megoldás: két síkbeli háromszög
const F16 = egyben([T.sik({ W: 420, hmax: 240, pad: 12, P: { A: [0, 0], B: [5, 0], C: [5, 12] } }, [{ t: 'lap', p: [[0, 0], [12, 0], [12, 5]], fill: 'sarga' }, { t: 'derek', c: [12, 0], a: [0, 0], b: [12, 5], m: 20 }, { t: 'old', a: [0, 0], b: [12, 0], nev: 'm', tav: -22, szin: 'red' }, { t: 'old', a: [12, 0], b: [12, 5], nev: '5', tav: -20 }, { t: 'old', a: [0, 0], b: [12, 5], nev: '13', tav: 24 }]),
  T.sik({ W: 420, hmax: 290, pad: 10, P: { O: [0, 0], M: [0, -3], P: [4, -3], Q: [-4, -3] } }, [{ t: 'kor', c: 'O', sug: 5, fill: 'kek', op: 0.18 }, { t: 'lap', p: ['O', 'M', 'P'], fill: 'sarga', szin: false }, { t: 'szak', a: 'Q', b: 'P', szin: 'amber', w: 7 }, { t: 'szak', a: 'O', b: 'M', szin: 'red' }, { t: 'szak', a: 'O', b: 'P', szin: 'blue' }, { t: 'old', a: 'O', b: 'M', nev: '3', szin: 'red', tav: -18, m: 34 }, { t: 'old', a: 'O', b: 'P', nev: '5', szin: 'blue', tav: 20, m: 34 }, { t: 'old', a: 'M', b: 'P', nev: '4', tav: -20, m: 34 }])]);

module.exports = {
  id: 'erettsegi_14_2_emelt_hasab_henger',
  course: 'Érettségi · Emelt szint · 14. Térgeometria',
  lesson: 'Hasáb és henger',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma emelt szinten folytatjuk a hasábot és a hengert: ferdén is, elvágva is, vízzel töltve is.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Van egy henger alakú poharad, és valaki azt állítja, hogy pontosan félig van vízzel. Nincs nálad se vonalzó, se mérleg.',
      show: [{ t: 'emojik', e: ['🥛', '🚫', '📏'], at: 0.1 }, { t: 'iras', text: 'Pontosan félig van?', at: 0.4 }] },
    { say: 'Hogyan döntöd el, hogy igaza van-e? Gondolkodj, a válasz a videóban lesz!',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.6 }] },
    { say: 'A témák: a ferde hasáb és a Cavalieri-elv, síkmetszetek, folyadékszint, összetett testek, és egy szélsőérték-feladat.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Ferde hasáb, Cavalieri-elv', szo: 'ferde' }, { html: 'Síkmetszetek', szo: 'síkmetszetek' },
        { html: 'Folyadékszint', szo: 'folyadékszint' }, { html: 'Összetett testek, szélsőérték', szo: 'összetett' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 14.2', title: 'Hasáb és henger', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Az elmúlt évek 13 emelt szintű feladatsorából 9-ben volt hasáb vagy henger.', show: kiemelt('purple', 'Szinte mindig ott van', 'A 2020–2026-os 13 emelt szintű feladatsorból 9-ben szerepelt.') },
      { say: 'Ritkán önálló feladat. Általában egy valódi helyzet része: ház, hordó, akvárium, doboz.', show: sor('blue', '1', 'valódi helyzet: ház tetőtérrel, hordók, akvárium, tárolódoboz') },
      { say: 'Gyakran szélsőértékkel együtt kérik: mikor a legkisebb a felszín vagy a legnagyobb a térfogat?', show: sor('purple', '2', 'szélsőértékkel: legkisebb felszín, legnagyobb térfogat') },
      { say: 'És kell hozzá egy jó síkmetszet, amiben már csak egy derékszögű háromszöget látsz.', show: sor('green', '3', 'a kulcs: test ⟶ síkmetszet ⟶ derékszögű háromszög') },
      { say: 'A középszintű képleteket tudottnak veszem. Ha bizonytalan vagy, előbb nézd meg a középszintű videót!', show: jegyzet('Alap: a 14.2-es középszintű tananyagvideó') },
    ] },
    // 3
    { kicker: 'Ferde hasáb', title: 'Ha az oldalél nem merőleges', steps: [
      { say: 'A ferde hasábnak is két egybevágó, párhuzamos alaplapja van, de az oldalélei ferdék. Az oldallapjai paralelogrammák.',
        show: [TR('f', F3, 'ferde hasáb téglalap alappal', 560), cs('f', { mutat: ['b'] }), sor('purple', '1', 'oldalél: b (ferde)')] },
      { say: 'A magasság a két alapsík távolsága. Ez már nem az oldalél! Az F pontból merőlegest állítasz az alapsíkra.', show: [cs('f', { mutat: ['m'] }), sor('red', '2', 'magasság: m, az alapsíkra merőleges')] },
      { say: 'Kaptál egy derékszögű háromszöget. Ha az oldalél alfa szöget zár be az alapsíkkal, akkor m egyenlő b-szer szinusz alfa.', show: sor('green', '3', 'm = b · sin α') },
      { say: 'Az oldalél és a magasság közül mindig a magasság a rövidebb, mert az oldalél az átfogó.', show: ELL('m &lt; b, mert b az átfogó') },
      { say: 'Mekkora a térfogata? Ugyanannyi, mint az egyenes hasábé, csak a valódi magassággal. De miért?', show: telj(kiemelt('purple', 'Ferde hasáb térfogata', 'V = T · m = T · b · sin α')) },
    ] },
    // 4
    { kicker: 'Cavalieri-elv', title: 'Miért ugyanannyi a térfogata?', steps: [
      { say: 'Képzelj el egy pakli kártyát! Ha oldalra tolod a lapokat, ferde lesz, de egyetlen lapot sem vettél el.', show: [TR('c', F4, 'egyenes és ferde hasáb azonos alappal és magassággal', 600), OTLET('eltolt kártyapakli: ugyanannyi lap')] },
      { say: 'Vágd el a két testet bármelyik közös magasságban! Mindkettőből ugyanakkora síkidomot kapsz.', show: [cs('c', { mutat: ['v'] }), sor('amber', '1', 'azonos magasságban egyenlő területű metszetek')] },
      { say: 'Ez a Cavalieri-elv: ha két test minden, az alapsíkkal párhuzamos metszete egyenlő területű, akkor a térfogatuk is egyenlő.',
        show: telj(kiemelt('purple', 'Cavalieri-elv', 'Azonos magasságban mindig egyenlő területű metszetek   ⟶   egyenlő térfogat')) },
      { say: 'Szóbelin is jól jön: ezzel vezetik le a ferde hasáb, a gúla és a gömb térfogatát is.', show: sor('blue', '2', 'szóbeli: hasáb, gúla, gömb térfogata') },
      { say: 'Figyelem: a felszínre ez nem igaz! A pakli oldala megváltozik, amikor eltolod.', show: telj(jegyzet('Csak a térfogat egyezik, a felszín nem!')) },
    ] },
    // 5
    { kicker: 'Ferde hasáb', title: 'Számpélda: háromszög alapú ferde hasáb', steps: [
      { say: 'Egy ferde hasáb alapja 6 centi oldalú szabályos háromszög. Az oldaléle 10 centi, és 60 fokos szöget zár be az alapsíkkal. Mekkora a térfogata?',
        show: [TR('f', F5, 'ferde hasáb szabályos háromszög alappal', 560), sor('blue', '?', 'a = 6,   b = 10,   α = 60°')] },
      { say: 'Az alapterület a négyzetszer gyök 3 per 4, az 9 gyök 3.', show: [cs('f', { mutat: ['al'] }), sor('amber', '1', `T = ${tort('6² · √3', 4)} = 9√3 cm²`)] },
      { say: 'A magasság 10-szer szinusz 60 fok, az 5 gyök 3.', show: [cs('f', { mutat: ['m'] }), sor('red', '2', 'm = 10 · sin 60° = 5√3 cm')] },
      { say: 'A szorzatuk 45-ször 3, az pontosan 135 köbcentiméter.', show: valasz('V = 9√3 · 5√3 = <b>135 cm³</b>') },
      { say: 'Ha az oldalélt írod be magasságnak, 90 gyök 3, körülbelül 156 jön ki. Az túl sok: a ferde hasáb alacsonyabb, mint amilyen hosszú az éle.', show: telj(jegyzet('90√3 ≈ 156? Az oldalél nem magasság!')) },
    ] },
    // 6
    { kicker: 'Ferde hasáb', title: 'A felszín lapról lapra', steps: [
      { say: 'Most egy négyzet alapú ferde hasáb felszíne kell. Az alapél 5, az oldalél 8 centi, és az egyik alapél irányában dől, 60 fokos szögben.',
        show: [TR('s', F6, 'négyzet alapú ferde hasáb', 520), sor('blue', '1', 'két alaplap: 2 · 5² = 50')] },
      { say: 'Az első és a hátsó lap paralelogramma. A területe a két oldal szorzata, szorozva a közbezárt szög szinuszával: 5-ször 8-szor szinusz 60, körülbelül 34,64.', show: [cs('s', { mutat: ['pa'] }), sor('green', '2', '2 · 5 · 8 · sin 60° = 40√3 ≈ 69,28')] },
      { say: 'A jobb és a bal oldali lap viszont téglalap! Az a két alapél ugyanis merőleges a dőlés síkjára, tehát az oldalélre is. Ezek 5-ször 8-asak.', show: [cs('s', { mutat: ['te'] }), sor('amber', '3', '2 · 5 · 8 = 80')] },
      { say: 'Összesen 130 plusz 40 gyök 3, körülbelül 199,3 négyzetcentiméter.', show: valasz('A = 130 + 40√3 ≈ <b>199,3 cm²</b>') },
      { say: 'Ferde hasábnál nincs egyetlen palástképlet az alapkerülettel. Nézd meg külön minden lapot!', show: telj(jegyzet('Ferde hasáb palástja ≠ alapkerület · magasság')) },
    ] },
    // 7
    { kicker: 'Síkmetszet', title: 'Henger a tengelyével párhuzamosan elvágva', steps: [
      { say: 'Egy 13 centi sugarú, 20 centi magas hengert elvágunk a tengelyével párhuzamosan, a tengelytől 5 centire. Mi lesz a metszet?',
        show: [TR('h', F7, 'a henger síkmetszete és a felülnézete', 420), cs('h', { mutat: ['me'] }), sor('amber', '1', 'a metszet téglalap, az egyik oldala 20')] },
      { say: 'A másik oldalát felülnézetből látod: ez az alapkör egy húrja. Rajzold le mindig külön az alapkört!', show: OTLET('felülnézet: a másik oldal egy húr') },
      { say: 'A fél húr, a távolság és a sugár derékszögű háromszöget alkot. 169 mínusz 25 az 144, a fél húr 12.', show: [cs('h', { mutat: ['h'] }), sor('blue', '2', 'fél húr: √(13² − 5²) = 12')] },
      { say: 'A húr 24 centi, a metszet területe 24-szer 20, az 480 négyzetcentiméter.', show: valasz('T = 24 · 20 = <b>480 cm²</b>') },
      { say: 'Általában a t távolságú metszet szélessége kétszer gyök alatt r négyzet mínusz t négyzet. Ha a tengelyen megy át, a legszélesebb: 2r.', show: telj(kiemelt('purple', 'Tengellyel párhuzamos metszet', 'szélesség: 2 · √(r² − t²),      magasság: m')) },
    ] },
    // 8
    { kicker: 'Síkmetszet', title: 'Hatszög a kockában', steps: [
      { say: 'Hány oldalú lehet egy kocka síkmetszete? A kockának hat lapja van, minden lapon legfeljebb egy szakasz keletkezik. Tehát legfeljebb hat.',
        show: [TR('k', F8, 'a 4 cm élű kocka', 500), sor('blue', '1', 'legfeljebb 6 oldalú')] },
      { say: 'És van is ilyen! Jelöld meg ezt a hat élfelező pontot.', show: [cs('k', { mutat: ['p'] }), sor('red', '2', '6 élfelező pont')] },
      { say: 'Egy síkban vannak, és szabályos hatszöget adnak. A szemközti oldalai párhuzamosak, mert egy sík a párhuzamos lapokat mindig párhuzamos szakaszokban metszi.',
        show: [cs('k', { mutat: ['h'] }), sor('amber', '3', 'párhuzamos lapokon párhuzamos oldalak')] },
      { say: 'Mekkora a területe, ha a kocka éle 4 centi? Egy oldala egy 2 centi befogójú, egyenlő szárú derékszögű háromszög átfogója, 2 gyök 2.', show: sor('purple', '4', 'oldal: √(2² + 2²) = 2√2 cm') },
      { say: 'Hat szabályos háromszög, egyenként 2 gyök 3. Összesen 12 gyök 3, körülbelül 20,8 négyzetcentiméter.', show: valasz(`T = 6 · ${tort('(2√2)² · √3', 4)} = 12√3 ≈ <b>20,8 cm²</b>`) },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: pontosan félig van?', steps: [
      { say: 'És itt a videó eleji kérdés! Döntsd meg óvatosan a poharat, amíg a víz éppen eléri a peremét. És nézd meg az alját!',
        show: [TR('p', F9, 'a megdöntött pohár oldalról, és a víz felszíne a pohárhoz képest', 420), OTLET('döntsd, amíg a víz a peremig ér')] },
      { say: 'Ha ekkor a víz felszíne éppen átmegy az alap szélén, akkor pontosan félig van. Miért?', show: [cs('p', { mutat: ['s'] }), sor('blue', '1', 'a víz síkja: az alj szélétől a peremig')] },
      { say: 'A víz síkja átmegy a henger középpontján, és a hengert két egybevágó részre vágja. Fordítsd fejjel lefelé az egyiket, és megkapod a másikat!', show: sor('purple', '2', 'a sík a henger középpontján megy át\n⟶ két egybevágó rész') },
      { say: 'Ha az aljából kilátszik egy darab, kevesebb van benne, mint a fele. Ha az alja még teljesen víz alatt van, akkor több.', show: [sor('red', '&lt;', 'kilátszik az aljából: kevesebb a felénél'), sor('green', '&gt;', 'az alja végig víz alatt: több a felénél')] },
      { say: 'Mérés nélkül, csak szimmetriával! Ez a gondolat egy ferdén levágott hengernél is segíteni fog a feladatvideóban.', show: telj(valasz('Döntsd meg: ha a víz a <b>peremtől az alj széléig</b> ér, félig van')) },
    ] },
    // 10
    { kicker: 'Folyadékszint', title: 'Fekvő tartály', steps: [
      { say: 'Egy 1 méter sugarú, 3 méter hosszú, henger alakú tartály fekszik. A legmélyebb pontján fél méter mély a víz. Hány liter van benne?',
        show: [TR('t', F10, 'a fekvő tartály keresztmetszete', 500), OTLET('a víz is hasáb-szerű test: az alapja körszelet')] },
      { say: 'A víz szintje fél méterre van a középponttól. A derékszögű háromszögben a fél szög koszinusza 0,5, vagyis 60 fok. A teljes középponti szög 120 fok.',
        show: [cs('t', { mutat: ['h'] }), sor('blue', '1', `cos ${tort('α', 2)} = 0,5   ⟶   α = 120°`)] },
      { say: 'A körszelet a körcikk mínusz a háromszög. A körcikk a kör harmada, pi harmad. A háromszög egy ketted szinusz 120 fok.', show: sor('purple', '2', `T = ${tort('π', 3)} − ${tort('√3', 4)} ≈ 0,614 m²`) },
      { say: 'Szorozva a tartály hosszával, 3-mal, körülbelül 1,843 köbméter, vagyis 1843 liter.', show: valasz('V ≈ 0,6142 · 3 ≈ 1,843 m³ ≈ <b>1843 liter</b>') },
      { say: 'Az átmérő negyedéig áll a víz, de a tartálynak csak a 19,5 százaléka van tele. A mélység és a térfogat itt nem egyenesen arányos!', show: telj(jegyzet('mélység: 25%,   térfogat: 1,843 : 9,425 ≈ 19,5%')) },
    ] },
    // 11
    { kicker: 'Folyadékszint', title: 'Ha a test kiáll a vízből', steps: [
      { say: 'Egy 10 centi sugarú, hengeres edényben 12 centi magasan áll a víz. Beleállítunk egy 8-szor 8 centis keresztmetszetű, magas gerendát, ami kilóg a vízből. Milyen magas lesz a víz?',
        show: [TR('e', F11, 'hengeres edény vízzel', 480), sor('blue', '1', 'víz: 10²π · 12 = 1200π cm³')] },
      { say: 'Vigyázz: nem tudod, mennyi van a gerendából a víz alatt, hiszen az épp az új vízszinttől függ! Ezért az új magasság legyen h, az ismeretlen.', show: [cs('e', { rejt: ['v1'], mutat: ['v2'] }), OTLET('ismeretlen: az új vízszint, h')] },
      { say: 'A víz most is egy hasáb-szerű test, csak az alapja kisebb: a körből hiányzik a négyzet. A térfogata viszont nem változott.', show: sor('purple', '2', '(10²π − 8²) · h = 1200π') },
      { say: 'Ebből h egyenlő 1200 pi per 100 pi mínusz 64, körülbelül 15,07 centi.', show: valasz(`h = ${tort('1200π', '100π − 64')} ≈ <b>15,07 cm</b>`) },
      { say: 'Ha a testet teljesen ellepi a víz, elég a test térfogatát osztani az edény alapterületével. Ha kiáll belőle, a víz térfogatára írj egyenletet!', show: telj(jegyzet('elmerül: test térfogata : edény alapterülete      kiáll: egyenlet a víz térfogatára')) },
    ] },
    // 12
    { kicker: 'Beírt testek', title: 'Hengerből faragott hasáb', steps: [
      { say: 'Egy hengeres rönkből a lehető legnagyobb, vele egyforma magas, négyzet alapú gerendát fűrészelik ki. Hány százalék a hulladék? A magasság közös, elég a felülnézet.',
        show: [TR('b', F12, 'körbe írt négyzet és körbe írt szabályos hatszög', 600), OTLET('közös magasság ⟶ elég az alapterület')] },
      { say: 'A négyzet átlója a kör átmérője, 2r. Az oldala r gyök 2, a területe 2r négyzet.', show: [cs('b', { mutat: ['n'] }), sor('amber', '1', 'négyzet: T = (r√2)² = 2r²')] },
      { say: 'Az arány 2 per pi, körülbelül 63,7 százalék. Tehát 36,3 százalék a hulladék.', show: sor('amber', '2', `${tort('2r²', 'r²π')} = ${tort(2, 'π')} ≈ 63,7%`) },
      { say: 'És ha hatszög alapú hasábot faragunk? Annak az oldala éppen r, a területe hat szabályos háromszög. Az arány 3 gyök 3 per 2 pi, 82,7 százalék.', show: sor('green', '3', `hatszög: ${tort('3√3', '2π')} ≈ 82,7%`) },
      { say: 'A hulladék négyzetnél 36,3, hatszögnél 17,3 százalék. A sugár mindkét esetben kiesett.', show: telj(valasz('hulladék: négyzet <b>36,3%</b>,   hatszög <b>17,3%</b>')) },
    ] },
    // 13
    { kicker: 'Összetett test', title: 'Átfúrt kocka: nő vagy csökken?', steps: [
      { say: 'Egy 10 centi élű fakockát átfúrunk, a furat átmérője 6 centi. Hogyan változik a térfogata és a felszíne? Tippelj!', show: [TR('k', F13, 'átfúrt kocka', 470), sor('blue', '?', 'V és A: nő vagy csökken?')] },
      { say: 'A térfogatból kivonjuk a furat hengerét: 1000 mínusz 9 pi-szer 10, körülbelül 717,3 köbcentiméter.', show: [cs('k', { mutat: ['fu'] }), sor('purple', '1', 'V = 1000 − 3²π · 10 ≈ 717,3 cm³')] },
      { say: 'A felszínből eltűnik két körlap, 18 pi. De megjelenik a furat belső palástja: 2-ször 3 pi-szer 10, az 60 pi!', show: sor('amber', '2', 'eltűnik: 2 · 9π = 18π\nmegjelenik: 2 · 3π · 10 = 60π') },
      { say: 'A felszín 600 plusz 42 pi, körülbelül 731,9. A térfogat csökkent, a felszín nőtt!', show: valasz('A = 600 + 42π ≈ <b>731,9 cm²</b>') },
      { say: 'Összetett testnél ezért a felszínt mindig így építsd fel: mi tűnik el, és mi jelenik meg? Ragasztásnál az érintkező lapok kétszer tűnnek el.', show: telj(jegyzet('Térfogat: összead, kivon.      Felszín: mi tűnik el, mi jelenik meg?')) },
    ] },
    // 14
    { kicker: 'Szélsőérték', title: 'A legnagyobb átkötött doboz', steps: [
      { say: 'Egy négyzet alapú ajándékdobozt mindkét irányban szalaggal kötünk át. A masni nélkül 96 centi szalagunk van. Melyik doboz a legnagyobb térfogatú?',
        show: [TR('d', F14, 'szalaggal átkötött, négyzet alapú doboz', 520), sor('red', '1', 'szalag: 4a + 4b = 96   ⟶   b = 24 − a')] },
      { say: 'A módszer ugyanaz, mint a 10.3-as emelt videóban: egy változó, célfüggvény, derivált, előjelváltás. A térfogat a négyzetszer 24 mínusz a, ahol a 0 és 24 közé esik.', show: sor('blue', '2', 'V(a) = a²(24 − a) = 24a² − a³\n0 &lt; a &lt; 24') },
      { say: 'A derivált 48a mínusz 3a négyzet, kiemelve 3a-szor 16 mínusz a. Ez 16-nál nulla.', show: sor('purple', '3', 'V′(a) = 48a − 3a² = 3a(16 − a)') },
      { say: '16 előtt pozitív, utána negatív, tehát itt valóban maximum van. Ekkor b egyenlő 8.', show: sor('green', '4', 'a = 16-nál + ⟶ −, ez maximum') },
      { say: 'A legnagyobb doboz 16-szor 16-szor 8 centis, a térfogata 2048 köbcentiméter. Az előjelváltás indoklása is pontot ér, ne hagyd le!', show: [telj(valasz('<b>16 × 16 × 8 cm</b>,   V = 2048 cm³')), telj(jegyzet('A szélsőérték részletes menete: a 10.3-as emelt tananyagvideóban'))] },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) Egy ferde hasáb alapterülete 40 négyzetcentiméter, az oldaléle 13 centi, és az oldalél merőleges vetülete az alapsíkon 5 centi. Mekkora a térfogata? b) Egy 5 centi sugarú, 10 centi magas hengert a tengelyétől 3 centire, a tengellyel párhuzamosan elvágunk. Mekkora a metszet területe? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  Egy ferde hasáb alapterülete 40 cm², oldaléle 13 cm. Az oldalél merőleges vetülete az alapsíkon 5 cm. Mekkora a térfogata?\nb)  Egy 5 cm sugarú, 10 cm magas hengert a tengelyével párhuzamos síkkal vágunk el, a tengelytől 3 cm-re. Mekkora a metszet területe?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Megoldás: két derékszögű háromszög', steps: [
      { say: 'a) Az oldalél, a vetülete és a magasság derékszögű háromszöget alkot. Az átfogó 13, az egyik befogó 5, a magasság tehát 12.', show: [TR('m', F16, 'a két feladat derékszögű háromszöge', 420), sor('red', 'a', 'm = √(13² − 5²) = 12 cm')] },
      { say: 'A térfogat 40-szer 12, az 480 köbcentiméter.', show: sor('blue', 'a', 'V = 40 · 12 = 480 cm³') },
      { say: 'b) Felülnézetben a fél húr gyök alatt 25 mínusz 9, vagyis 4 centi. A húr 8.', show: sor('amber', 'b', 'húr: 2 · √(5² − 3²) = 8 cm') },
      { say: 'A metszet 8-szor 10-es téglalap, a területe 80 négyzetcentiméter.', show: valasz('a) <b>480 cm³</b>      b) <b>80 cm²</b>') },
      { say: 'Ha a b) részben 40 jött ki, a fél húrral számoltál. Mindkét feladat ugyanaz volt: test, síkmetszet, derékszögű háromszög.', show: telj(jegyzet('40 cm²? A fél húr kétszerese kell!')) },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A ferde hasáb térfogata is alapterület szorozva magassággal, de a magasság az oldalélnél rövidebb: b-szer szinusz alfa.', show: sor('purple', '1', 'ferde hasáb: V = T · b · sin α   (Cavalieri-elv)') },
      { say: 'Henger metszeténél rajzolj felülnézetet: fél húr, távolság, sugár.', show: sor('blue', '2', 'tengellyel párhuzamos metszet: 2 · √(r² − t²) széles téglalap') },
      { say: 'Folyadéknál a víz térfogata állandó. Fekvő hengernél az alap egy körszelet.', show: sor('cyan', '3', 'folyadék: a víz térfogata állandó, erre írj egyenletet') },
      { say: 'Összetett test felszínénél: mi tűnik el, és mi jelenik meg?', show: sor('amber', '4', 'felszín: mi tűnik el, mi jelenik meg?') },
      { say: 'Szélsőértéknél az indoklás is pont. A következő videóban emelt szintű feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Test ⟶ síkmetszet ⟶ háromszög ⟶ válasz 💪') },
    ] },
  ],
};
