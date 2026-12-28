// Érettségi · 14. Térgeometria · 14.2 Hasáb és henger · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/14-tergeometria/02-hasab-henger (theory.tsx, examples.tsx); weboldal-kulcs: e-hasab-henger.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak142.js és a közös ../../ter.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, cs, tort, SZUNET, lev: lev0 } = require('../../../../engine/elemek');
const T = require('../../ter');
const { egyben, fekvo, cso, retegek, kv } = require('../abrak142');
// a levezetés jobb oldala ne törjön két sorba, és az egyenlőségjelek maradjanak egymás alatt
const lev = (bal, jobb, muv, o) => lev0(bal, `<span style="display:inline-block;width:0;white-space:nowrap">${jobb}</span>`, muv, o);

const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const MERT = (html) => sor('amber', '📏', html);
const TR = (id, svg, leiras, w = 560) => T.TR(id, svg, leiras, w);

// 3. a hasáb részei
const H3 = T.hasab([[0, 0], [4, 0], [5, 2.4], [2.4, 4], [-0.6, 2.6]], 4.6);
const F3 = T.ter({ W: 560, hmax: 480, P: H3.P }, [T.test(H3),
  { t: 'lap', k: 'alap', r: true, p: ['A', 'B', 'C', 'D', 'E'], fill: 'sarga' }, { t: 'lap', k: 'alap', r: true, p: ['F', 'G', 'H', 'I', 'J'], fill: 'sarga' },
  { t: 'lap', k: 'pal', r: true, p: ['A', 'B', 'G', 'F'], fill: 'zold', szin: 'green' }, { t: 'lap', k: 'pal', r: true, p: ['B', 'C', 'H', 'G'], fill: 'zold', szin: 'green' },
  { t: 'szak', k: 'm', r: true, a: 'A', b: 'F', szin: 'red', w: 8 }, { t: 'old', k: 'm', r: true, a: 'A', b: 'F', nev: 'm', szin: 'red', m: 46 }]);
// 4. rétegek
const F4 = T.ter({ W: 560, hmax: 460 }, [...retegek(5, 4, 3), { t: 'old', a: [0, 0, 0], b: [5, 0, 0], nev: '5', tav: -30, m: 42 }, { t: 'old', a: [5, 0, 0], b: [5, 4, 0], nev: '4', tav: -30, m: 42 }, { t: 'old', k: 'r3', r: true, a: [0, 0, 0], b: [0, 0, 3], nev: '3', tav: 30, m: 42 }]);
// 5. a téglatest hálója (a = 5, b = 3, c = 4)
const H5 = T.teglatest(5, 3, 4), hal = (x, y, w, h, k, fill, szin) => ({ t: 'lap', k, r: true, p: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, szin, op: 0.6, w: 4 });
const F5 = egyben([T.ter({ W: 360, hmax: 230, pad: 14, P: H5.P }, [T.test(H5), { t: 'old', a: 'A', b: 'B', nev: '5', tav: -26 }, { t: 'old', a: 'B', b: 'C', nev: '3', tav: -26 }, { t: 'old', a: 'A', b: 'E', nev: '4', tav: 24 }]),
  T.sik({ W: 500, hmax: 330, pad: 12, bb: [[0, -3], [16, 7]] }, [...T.haloTeglatest(5, 3, 4, { fill: 'feher', op: 1 }),
    hal(0, 4, 5, 3, 'ab', 'sarga', 'amber'), hal(0, -3, 5, 3, 'ab', 'sarga', 'amber'), hal(0, 0, 5, 4, 'ac', 'kek', 'blue'), hal(8, 0, 5, 4, 'ac', 'kek', 'blue'), hal(5, 0, 3, 4, 'bc', 'zold', 'green'), hal(13, 0, 3, 4, 'bc', 'zold', 'green'),
    ...[['ab', 2.5, 5.5, '15'], ['ab', 2.5, -1.5, '15'], ['ac', 2.5, 2, '20'], ['ac', 10.5, 2, '20'], ['bc', 6.5, 2, '12'], ['bc', 14.5, 2, '12']].map(([k, x, y, s]) => ({ t: 'tx', k, r: true, p: [x, y], s, m: 38 }))])]);
// 7. derékszögű háromszög alapú hasáb
const H7 = T.hasab([[0, 0], [4, 0], [4, 3]], 6);
const F7 = T.ter({ W: 520, hmax: 480, P: H7.P }, [T.test(H7), { t: 'lap', k: 'al', r: true, p: ['A', 'B', 'C'], fill: 'sarga' }, { t: 'lap', k: 'al', r: true, p: ['D', 'E', 'F'], fill: 'sarga' }, { t: 'derek', c: 'B', a: 'A', b: 'C', m: 22 }, { t: 'derek', c: 'E', a: 'D', b: 'F', m: 22 },
  { t: 'old', a: 'A', b: 'B', nev: '6 cm', tav: -28 }, { t: 'old', a: 'B', b: 'C', nev: '8 cm', tav: -30 }, { t: 'old', a: 'D', b: 'F', nev: '10 cm', tav: 32 }, { t: 'old', a: 'A', b: 'D', nev: '12 cm', tav: 26 }]);
// 8. árok: fekvő trapéz alapú hasáb
const H8 = fekvo([[0.5, 0], [1.5, 0], [2, 0.8], [0, 0.8]], 3.4);
const F8 = egyben([T.ter({ W: 540, hmax: 270, pad: 14, P: H8.P, yaw: 42 }, [T.test(H8, { fill: 'viz' }), { t: 'lap', k: 'k', r: true, p: ['A', 'B', 'C', 'D'], fill: 'sarga' }, { t: 'old', k: 'h', r: true, a: 'D', b: 'H', nev: '50 m', tav: 26, szin: 'red', m: 38 }, { t: 'szak', k: 'h', r: true, a: 'D', b: 'H', szin: 'red', w: 8 }]),
  T.sik({ W: 480, hmax: 230, pad: 14, P: { A: [0.5, 0], B: [1.5, 0], C: [2, 0.8], D: [0, 0.8] } }, [{ t: 'lap', p: ['A', 'B', 'C', 'D'], fill: 'sarga' }, { t: 'old', a: 'A', b: 'B', nev: '1 m', tav: -26 }, { t: 'old', a: 'D', b: 'C', nev: '2 m', tav: 26 }, { t: 'szak', a: [0.8, 0], b: [0.8, 0.8], szagg: true, szin: 'red' }, { t: 'old', a: [0.8, 0], b: [0.8, 0.8], nev: '0,8 m', tav: -26, szin: 'red' }])]);
// 9. hatszög alapú hasáb
const H9 = T.szabalyosHasab(6, 4, 10);
const F9 = T.ter({ W: 520, hmax: 500, P: H9.P, tilt: 26 }, [T.test(H9), ...['G', 'H', 'I'].map((p, i) => ({ t: 'szak', k: 'h', r: true, a: p, b: ['J', 'K', 'L'][i], szin: 'amber', w: 4 })), { t: 'lap', k: 'e', r: true, p: ['O1', 'G', 'H'], fill: 'sarga' },
  { t: 'old', a: 'A', b: 'B', nev: '4 cm', tav: -28 }, { t: 'old', a: 'C', b: 'I', nev: '10 cm', tav: -24 }]);
// 10. henger és hálója
const F10 = egyben([T.ter({ W: 340, hmax: 215, pad: 12 }, [T.henger(1, 2), { t: 'kor', k: 'al', r: true, c: [0, 0, 2], sug: 1, fill: 'sarga', szin: 'amber' }, { t: 'szak', a: [0, 0, 2], b: [...kv(), 2], szin: 'red' }, { t: 'old', a: [0, 0, 2], b: [...kv(), 2], nev: 'r', szin: 'red', tav: 42 }, { t: 'old', a: [kv()[0], kv()[1], 0], b: [kv()[0], kv()[1], 2], nev: 'm', tav: -24 }]),
  T.sik({ W: 500, hmax: 300, pad: 12 }, [{ t: 'lap', k: 'pal', r: true, p: [[0, 0], [6.283, 0], [6.283, 2], [0, 2]], fill: 'zold', szin: 'green' }, ...[[3], [-1]].map(([y]) => ({ t: 'kor', k: 'al', r: true, c: [3.1416, y], sug: 1, fill: 'sarga', szin: 'amber' })),
    { t: 'old', k: 'pal', r: true, a: [0, 0], b: [6.283, 0], nev: '2rπ', tav: -26, d: [-100, 0], szin: 'green' }, { t: 'old', k: 'pal', r: true, a: [0, 0], b: [0, 2], nev: 'm', tav: -24 }, ...[3, -1].map((y) => ({ t: 'tx', k: 'al', r: true, p: [3.1416, y], s: 'r²π', m: 34 }))])]);
// 11. konzerv
const F11 = T.ter({ W: 440, hmax: 480 }, [T.henger(4, 12), { t: 'szak', a: [-4 * kv()[0], -4 * kv()[1], 12], b: [4 * kv()[0], 4 * kv()[1], 12], szin: 'red' }, { t: 'old', a: [-4 * kv()[0], -4 * kv()[1], 12], b: [4 * kv()[0], 4 * kv()[1], 12], nev: '8 cm', szin: 'red', tav: 52 },
  { t: 'szak', k: 'r', r: true, a: [0, 0, 0], b: [4 * kv()[0], 4 * kv()[1], 0], szin: 'green', w: 7 }, { t: 'old', k: 'r', r: true, a: [0, 0, 0], b: [4 * kv()[0], 4 * kv()[1], 0], nev: 'r = 4', szin: 'green', tav: -17, m: 30 }, { t: 'old', a: [4 * kv()[0], 4 * kv()[1], 0], b: [4 * kv()[0], 4 * kv()[1], 12], nev: '12 cm', tav: -22 }]);
// 12. az A4-es lap két hengere
const s12 = 26, c12 = [s12 * kv()[0], s12 * kv()[1], 0];
const F12 = egyben([T.sik({ W: 520, hmax: 195, pad: 10 }, [{ t: 'lap', p: [[0, 0], [21, 0], [21, 29.7], [0, 29.7]], fill: 'kek', szin: 'blue' }, { t: 'lap', p: [[45, 4], [74.7, 4], [74.7, 25], [45, 25]], fill: 'zold', szin: 'green' },
  { t: 'old', a: [0, 0], b: [21, 0], nev: '21', tav: -22 }, { t: 'old', a: [0, 0], b: [0, 29.7], nev: '29,7', tav: 22 }, { t: 'old', a: [45, 4], b: [74.7, 4], nev: '29,7', tav: -22 }, { t: 'old', a: [45, 4], b: [45, 25], nev: '21', tav: 22 }]),
  T.ter({ W: 520, hmax: 300, pad: 10, bb: [[0, 0, 33], [-5, 0, 0], [32 * kv()[0], 32 * kv()[1], 0]] }, [T.henger(3.342, 29.7, { k: 'h1', r: true }), T.henger(4.727, 21, { k: 'h2', r: true, c: c12, fill: 'zold', szin: 'green' }), { t: 'tx', k: 'v1', r: true, p: [0, 0, 33.5], s: '1042 cm³', m: 34 }, { t: 'tx', k: 'v2', r: true, p: [c12[0], c12[1], 25.5], s: '1474 cm³', m: 34 }])]);
// 13. akvárium (dm)
const H13 = T.teglatest(6, 3, 4), V13 = T.teglatest(6, 3, 3.5);
const F13 = T.ter({ W: 560, hmax: 440, P: H13.P }, [T.test(V13, { fill: 'viz', op: 0.7, szin: 'cyan', w: 3, atlatszo: false, k: 'v', r: true }), T.test(H13, { op: 0.08 }), { t: 'old', a: 'A', b: 'B', nev: '60 cm', tav: -28 }, { t: 'old', a: 'B', b: 'C', nev: '30 cm', tav: -30 }, { t: 'old', a: 'A', b: 'E', nev: '40 cm', tav: 24 },
  { t: 'old', k: 'v', r: true, a: [0, 0, 0], b: [6, 0, 3.5], nev: '35 cm magasan', tav: 0.1, szin: 'blue', m: 34 }]);
// 14. rézcső (a hossza rövidítve)
const F14 = egyben([T.ter({ W: 360, hmax: 280, pad: 12 }, [...cso(1.5, 1.2, 4.2), { t: 'old', a: [1.5 * kv()[0], 1.5 * kv()[1], 0], b: [1.5 * kv()[0], 1.5 * kv()[1], 4.2], nev: '2 m', tav: -24 }]),
  T.sik({ W: 360, hmax: 260, pad: 12 }, [{ t: 'kor', c: [0, 0], sug: 1.5, fill: 'barna', op: 1, szin: 'amber' }, { t: 'kor', c: [0, 0], sug: 1.2, fill: 'feher', op: 1, szin: 'amber' }, { t: 'szak', a: [0, 0], b: [-1.06, 1.06], szin: 'red' }, { t: 'old', a: [0, 0], b: [-1.06, 1.06], nev: 'R', szin: 'red', tav: 20 },
    { t: 'szak', a: [0, 0], b: [1.2, 0], szin: 'blue' }, { t: 'old', a: [0, 0], b: [1.2, 0], nev: 'r', szin: 'blue', tav: -20 }])]);
// 15. medence
const F15 = T.ter({ W: 560, hmax: 330, tilt: 24 }, [{ t: 'kor', k: 'al', r: true, c: [0, 0, 0], sug: 2, fill: 'sarga', szin: 'amber', op: 0.8 }, { t: 'forgas', prof: [[2, 0], [2, 1.2]], nyitott: true, op: 0.25 }, { t: 'old', a: [-2 * kv()[0], -2 * kv()[1], 1.2], b: [2 * kv()[0], 2 * kv()[1], 1.2], nev: '4 m', szin: 'red', tav: 26 },
  { t: 'szak', a: [-2 * kv()[0], -2 * kv()[1], 1.2], b: [2 * kv()[0], 2 * kv()[1], 1.2], szin: 'red' }, { t: 'old', a: [2 * kv()[0], 2 * kv()[1], 0], b: [2 * kv()[0], 2 * kv()[1], 1.2], nev: '1,2 m', tav: -20 }]);
// 16. gyertya a dobozban
const H16 = T.teglatest(6, 6, 10);
const F16 = T.ter({ W: 480, hmax: 480, P: H16.P }, [T.henger(3, 10, { c: [3, 3, 0], fill: 'sarga', szin: 'amber', w: 4, op: 0.6 }), T.test(H16, { k: 'd', op: 0.08 }), { t: 'old', a: 'A', b: 'B', nev: '6 cm', tav: -28 }, { t: 'old', a: 'A', b: 'E', nev: '10 cm', tav: 22 }]);

module.exports = {
  id: 'erettsegi_14_2_hasab_henger',
  course: 'Érettségi · 14. Térgeometria',
  lesson: 'Hasáb és henger',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma dobozokat, hordókat és csöveket számolunk ki: a hasáb és a henger a téma.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Fogj egy A4-es lapot, és tekerd hengerré. Megteheted a hosszabb és a rövidebb oldala mentén is: lesz egy magas, vékony és egy alacsony, vastag henger.',
      show: [{ t: 'emojik', e: ['📄', '🥫'], at: 0.1 }, { t: 'iras', text: '21 cm × 29,7 cm', at: 0.4 }] },
    { say: 'Ugyanaz a papír, ugyanakkora palást. De melyik hengerbe fér több, vagy ugyanannyi fér a kettőbe? Tippelj, a válasz a videóban lesz!',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Ma megnézzük a hasáb és a henger térfogatát, a felszínét a háló segítségével, aztán jön a liter és a tömeg, végül a nyitott tartály és a cső.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Térfogat', szo: 'térfogatát' }, { html: 'Felszín és háló', szo: 'felszínét' },
        { html: 'Liter, tömeg, sűrűség', szo: 'liter' }, { html: 'Nyitott tartály, cső', szo: 'nyitott' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 14. Térgeometria · 14.2', title: 'Hasáb és henger', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az elmúlt évek 13 középszintű feladatsorából 11-ben volt hasáb vagy henger. Ez a térgeometria legbiztosabb pontja.', show: kiemelt('blue', 'Szinte minden évben', 'A 2020–2026-os 13 középszintű feladatsorból 11-ben szerepelt.') },
      { say: 'Az első részben rövid kérdés: egy téglatest felszíne, egy kocka éle.', show: sor('green', '1', 'I. rész: téglatest, kocka felszíne vagy térfogata – 2–3 pont') },
      { say: 'A második részben mindig valami hétköznapi tárgy: sütemény, párna, ceruzabél, futballkapu.', show: sor('purple', '2', 'II. rész: hétköznapi tárgy, mint hasáb vagy henger – 3–8 pont') },
      { say: 'A képletek a függvénytáblában is benne vannak. A pontokat általában nem a képlet viszi el, hanem a mértékegység, vagy az, hogy sugár helyett átmérővel számolnak.',
        show: sor('amber', '📏', 'a pontok itt vesznek el: mértékegység, sugár vagy átmérő, nyitott vagy zárt') },
      { say: 'Ezért ma minden feladatnál tartunk egy mértékegység-ellenőrzést.', show: jegyzet('Minden feladatnál: mértékegység-ellenőrzés 📏') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mi az a hasáb?', steps: [
      { say: 'Itt egy hasáb. Van két egybevágó, párhuzamos lapja: ez az alaplap és a fedőlap.',
        show: [TR('h', F3, 'ötszög alapú egyenes hasáb', 540), cs('h', { mutat: ['alap'] }), sor('amber', '1', 'alaplap és fedőlap: egybevágó, párhuzamos')] },
      { say: 'A többi lapja az oldallap. Az oldallapok együtt alkotják a palástot.', show: [cs('h', { rejt: ['alap'], mutat: ['pal'] }), sor('green', '2', 'palást: az oldallapok együtt')] },
      { say: 'A magasság a két alapsík távolsága. Az egyenes hasábnál az oldalél merőleges az alapra, tehát az oldalél maga a magasság, és minden oldallap téglalap.',
        show: [cs('h', { mutat: ['m'] }), sor('red', '3', 'egyenes hasáb: oldalél = magasság (m)')] },
      { say: 'Ha az alaplap szabályos sokszög, szabályos hasábról beszélünk. Ha az alaplap téglalap, akkor ez téglatest, és ha minden éle egyenlő, akkor kocka.',
        show: sor('blue', '4', 'szabályos hasáb · téglatest · kocka') },
      { say: 'Középszinten csak egyenes hasábbal találkozol.', show: telj(jegyzet('A nevét az alaplapja adja: háromszög alapú, hatszög alapú …')) },
    ] },
    // 4
    { kicker: 'Térfogat', title: 'Térfogat: rétegenként számolunk', steps: [
      { say: 'Mennyi fér egy hasábba? Rakjuk ki egységkockákból! Az alaplap 5-ször 4-es, ezért az alsó rétegben 20 kis kocka van.',
        show: [TR('r', F4, '5×4×3-as téglatest egységkockákból', 540), sor('blue', '1', '1. réteg: 5 · 4 = 20 kocka')] },
      { say: 'Rátesszük a második réteget, ez még 20.', show: [cs('r', { mutat: ['r2'] }), sor('purple', '2', '2. réteg: újabb 20')] },
      { say: 'És a harmadikat. Összesen 3-szor 20, vagyis 60 kocka.', show: [cs('r', { mutat: ['r3'] }), sor('green', '3', '3 réteg: 20 · 3 = 60 kocka')] },
      { say: 'Az első réteg az alapterület, a rétegek száma a magasság. Ez az elv minden hasábra jó, bármilyen az alaplapja, és a hengerre is!',
        show: telj(kiemelt('blue', 'Hasáb és henger térfogata', 'V = alapterület · magasság = T · m')) },
      { say: 'Ezért az első kérdésed mindig ez legyen: mi az alaplap, és mekkora a területe?', show: telj(eredmeny('Mi az alaplap? Mekkora a területe?')) },
    ] },
    // 5
    { kicker: 'Felszín', title: 'Felszín: hajtsd szét a dobozt!', steps: [
      { say: 'A felszín az összes határoló lap területe. Ezt a téglatestet szétvágjuk, és kiterítjük a síkba. Ez a hálója.',
        show: [TR('n', F5, 'az 5, 3 és 4 egység élű téglatest és a hálója', 500), sor('blue', '1', 'felszín = a háló területe')] },
      { say: 'Az alja és a teteje 5-ször 3-as: 15 és 15.', show: [cs('n', { mutat: ['ab'] }), sor('amber', '2', 'alul, felül: 2 · 5 · 3 = 30')] },
      { say: 'Az eleje és a hátulja 5-ször 4-es: 20 és 20. A két oldala 3-szor 4-es: 12 és 12.', show: [cs('n', { mutat: ['ac', 'bc'] }), sor('green', '3', 'elöl, hátul: 2 · 5 · 4 = 40\nkét oldalt: 2 · 3 · 4 = 24')] },
      { say: 'Összeadjuk a három párt: 30 plusz 40 plusz 24, az összesen 94 területegység.', show: [lev('A', '30 + 40 + 24'), valasz('A = <b>94</b>')] },
      { say: 'Általában: kétszer ab plusz bc plusz ac. A térfogat pedig a három él szorzata.', show: telj(kiemelt('blue', 'Téglatest', 'A = 2(ab + bc + ac)          V = a · b · c')) },
    ] },
    // 6
    { kicker: 'Kocka', title: 'Kocka: felszínből térfogat', steps: [
      { say: 'A kocka hat egyforma négyzetből áll. A felszíne 6-szor a négyzet, a térfogata a a köbön.', show: kiemelt('blue', 'Kocka', 'A = 6a²          V = a³') },
      { say: 'Gyakori kérdés: egy kocka felszíne 150 négyzetcentiméter. Mekkora a térfogata?', show: sor('blue', '?', 'A = 150 cm²,   V = ?') },
      { say: 'A kapocs a két képlet között az él. Előbb azt számold ki! 6-szor a négyzet egyenlő 150. Osztunk 6-tal: a négyzet egyenlő 25. Gyököt vonunk, az él 5 centi.', show: [lev('6a²', '150', ': 6'), lev('a²', '25', '√'), lev('a', '5 cm')] },
      { say: 'A térfogat 5 a köbön, 125 köbcentiméter.', show: [lev('V', 'a³ = 5³', '', { uj: true }), valasz('V = <b>125 cm³</b>')] },
      { say: 'Ez a trükk máshol is működik: ha az egyik mennyiségből a másikat kérdezik, keresd meg az élt vagy a sugarat, ami összeköti őket!', show: eredmeny('Felszín ⟶ él ⟶ térfogat') },
    ] },
    // 7
    { kicker: 'Felszín', title: 'Bármilyen hasáb: két alaplap és a palást', steps: [
      { say: 'Az alaplap most egy derékszögű háromszög. A befogói 6 és 8 centi, az átfogója 10, a hasáb magassága 12 centi.',
        show: [TR('h', F7, 'derékszögű háromszög alapú egyenes hasáb', 520), cs('h', { mutat: ['al'] }), lev('T', `${tort('6 · 8', 2)} = 24 cm²`, 'befogók szorzata : 2')] },
      { say: 'A palástot egyetlen téglalappá teríted ki. Az egyik oldala az alaplap kerülete, 24 centi, a másik a magasság. 24-szer 12, az 288 négyzetcentiméter.', show: [lev('palást', '(6 + 8 + 10) · 12', 'kerület · magasság', { uj: true }), lev('', '24 · 12 = 288 cm²')] },
      { say: 'A felszín a két alaplap meg a palást: 48 plusz 288, az 336 négyzetcentiméter.', show: [lev('A', '2 · 24 + 288', '2T + palást', { uj: true }), lev('', '48 + 288 = <b>336 cm²</b>')] },
      { say: 'A térfogat alapterület szorozva a magassággal: 24-szer 12, az 288 köbcentiméter.', show: [lev('V', '24 · 12', 'T · m', { uj: true }), lev('', '<b>288 cm³</b>')] },
      { say: 'Vigyázz: a palást és a térfogat is 288, de az egyik négyzetcentiméter, a másik köbcentiméter! Ez csak véletlen egyezés.', show: telj(kiemelt('blue', 'Egyenes hasáb', 'A = 2T + k · m          V = T · m          (k: az alaplap kerülete)')) },
    ] },
    // 8
    { kicker: 'Hasáb', title: 'Amikor a hasáb fekszik', steps: [
      { say: 'Egy 50 méter hosszú árkot ásnak. A keresztmetszete trapéz: fent 2 méter, lent 1 méter széles, és 80 centi mély. Hány köbméter földet termelnek ki?',
        show: [TR('a', F8, 'trapéz keresztmetszetű árok és a keresztmetszete', 540), sor('blue', '?', 'hány m³ föld?')] },
      { say: 'Ez egy fekvő hasáb. Az alaplapja nem az, amin fekszik, hanem a két egybevágó vége, vagyis a trapéz!', show: [cs('a', { mutat: ['k'] }), sor('amber', '💡', 'alaplap: a trapéz, nem az árok alja!')] },
      { say: 'A trapéz területe 2 plusz 1 per 2, szorozva 0,8-del, az 1,2 négyzetméter.', show: [lev('T', `${tort('2 + 1', 2)} · 0,8`, 'a trapéz területe'), lev('', '1,5 · 0,8 = 1,2 m²')] },
      { say: 'A hasáb magassága itt az árok hossza, 50 méter.', show: [cs('a', { mutat: ['h'] }), sor('red', '•', 'a hasáb magassága: 50 m')] },
      { say: 'A térfogat 1,2-szer 50, azaz 60 köbméter. A mélységet méterben írtuk be, mert minden adatnak egyforma mértékegységben kell lennie.', show: [lev('V', '1,2 · 50', 'T · hossz', { uj: true }), valasz('V = <b>60 m³</b>'), telj(jegyzet('80 cm = 0,8 m. Előbb egyforma mértékegység, utána szorzás! 📏'))] },
    ] },
    // 9
    { kicker: 'Szabályos hasáb', title: 'Hatszög alapú hasáb', steps: [
      { say: 'Egy szabályos hatszög alapú hasáb alapéle 4 centi, a magassága 10 centi. Mekkora a térfogata és a felszíne?',
        show: [TR('h', F9, 'szabályos hatszög alapú hasáb', 460), sor('blue', '?', 'a = 4 cm,   m = 10 cm')] },
      { say: 'A szabályos hatszög hat egyforma szabályos háromszögből áll. Egy ilyen területe a négyzetszer gyök 3 per 4, itt 4 gyök 3.',
        show: [cs('h', { mutat: ['h', 'e'] }), lev('egy háromszög', `${tort('4² · √3', 4)} = 4√3 cm²`)] },
      { say: 'Az alapterület ennek a hatszorosa, 24 gyök 3, körülbelül 41,57 négyzetcentiméter.', show: [lev('T', '6 · 4√3'), lev('', '24√3 ≈ 41,57 cm²')] },
      { say: 'A térfogat ennek a tízszerese, körülbelül 415,7 köbcentiméter.', show: [lev('V', '24√3 · 10', 'T · m', { uj: true }), lev('', '240√3'), valasz('V ≈ <b>415,7 cm³</b>')] },
    ] },
    // 10
    { kicker: 'Szabályos hasáb', title: 'Hatszög alapú hasáb: a felszín', steps: [
      { say: 'Nézzük a felszínt is! Az alapterületet már tudod: 24 gyök 3 négyzetcentiméter.', show: [TR('h2', F9, 'szabályos hatszög alapú hasáb', 460), cs('h2', { mutat: ['h', 'e'] }), sor('blue', '?', 'a = 4 cm,   m = 10 cm,   T = 24√3 cm²')] },
      { say: 'A palásthoz az alaplap kerülete kell: 6-szor 4, az 24 centi. Ezt szorzod a magassággal, így a palást 240 négyzetcentiméter.', show: [lev('k', '6 · 4 = 24 cm'), lev('palást', '24 · 10', 'k · m'), lev('', '240 cm²')] },
      { say: 'Ehhez jön a két alaplap, 48 gyök 3, vagyis 83,1. Összesen körülbelül 323,1 négyzetcentiméter.', show: [lev('A', '2 · 24√3 + 240', '2T + palást', { uj: true }), lev('', '83,1 + 240', '', { jel: '≈' }), valasz('A ≈ <b>323,1 cm²</b>')] },
    ] },
    // 11
    { kicker: 'Henger', title: 'A henger és a hálója', steps: [
      { say: 'A henger ugyanúgy működik, csak az alaplapja kör. A sugara r, a magassága m.', show: [TR('h', F10, 'henger és a kiterített hálója', 500), sor('blue', '1', 'az alaplap r sugarú kör')] },
      { say: 'Az alapterület r négyzet pi, ezért a térfogat r négyzet pi szorozva m-mel.', show: [cs('h', { mutat: ['al'] }), sor('amber', '2', 'T = r²π,   V = r²π · m')] },
      { say: 'Mi lesz a palástból, ha felvágod és kiteríted? Egy téglalap! Gondolj egy konzerv címkéjére. A szélessége az alapkör kerülete, 2r pi, a magassága m.',
        show: [cs('h', { mutat: ['pal'] }), sor('green', '3', 'palást: 2rπ · m   (téglalap!)')] },
      { say: 'A felszín a két kör meg a palást.', show: telj(kiemelt('blue', 'Henger', 'V = r²π · m          A = 2r²π + 2rπ · m')) },
      { say: 'Ne keverd: a kör területe r négyzet pi, a kerülete 2r pi. A palásthoz a kerület kell.', show: jegyzet('kör területe: r²π   ·   kör kerülete: 2rπ') },
    ] },
    // 12
    { kicker: 'Henger', title: 'Konzervdoboz: sugár vagy átmérő?', steps: [
      { say: 'Egy konzervdoboz átmérője 8 centi, a magassága 12 centi. Mennyi fér bele, és mennyi lemez kell hozzá?',
        show: [TR('k', F11, 'henger, átmérője 8 cm, magassága 12 cm', 420), sor('blue', '?', 'd = 8 cm,   m = 12 cm')] },
      { say: 'Az első lépés: felezd meg az átmérőt! A sugár 4 centi. A képletekben mindig sugár van.', show: [cs('k', { mutat: ['r'] }), sor('green', '1', 'r = 8 : 2 = 4 cm')] },
      { say: 'A térfogat r négyzet pi szorozva m-mel. 16 pi szorozva 12-vel, az 192 pi, körülbelül 603,2 köbcentiméter. Ez 6 deci.', show: [lev('V', '4²π · 12', 'r²π · m'), lev('', '192π ≈ 603,2 cm³')] },
      { say: 'A felszín a két kör, 32 pi, meg a palást, 96 pi. Összesen 128 pi, körülbelül 402,1 négyzetcentiméter.', show: [lev('A', '2r²π + 2rπ · m', '', { uj: true }), lev('', '2 · 4²π + 2 · 4π · 12'), lev('', '32π + 96π'), lev('', '128π ≈ 402,1 cm²')] },
      { say: 'Ha az átmérőt írod be sugár helyett, négyszer akkora térfogatot kapsz, mert a sugár négyzeten van. Ez a leggyakoribb hiba!', show: [telj(valasz('V ≈ <b>603,2 cm³</b>,      A ≈ <b>402,1 cm²</b>')), telj(jegyzet('8²π · 12 ≈ 2413 cm³? Négyszer annyi: átmérővel számoltál!'))] },
    ] },
    // 13
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: két henger egy lapból', steps: [
      { say: 'És itt a videó eleji kérdés! Az A4-es lap 21-szer 29,7 centis. Ha a rövidebb oldalát tekered körbe, az lesz az alapkör kerülete, és a henger 29,7 centi magas. 2r pi egyenlő 21, osztunk 2 pivel: a sugár 3,342 centi.',
        show: [TR('l', F12, 'az A4-es lap kétféle állásban, alatta a két henger', 540), cs('l', { mutat: ['h1'] }), lev('2rπ', '21', ': 2π', { tone: 'blue' }), lev('r', '3,342 cm', '', { jel: '≈', tone: 'blue' })] },
      { say: 'A térfogata körülbelül 1042 köbcentiméter.', show: [cs('l', { mutat: ['v1'] }), lev('V<sub>1</sub>', '3,342² · π · 29,7', '', { tone: 'blue' }), lev('', '<b>1042 cm³</b>', '', { jel: '≈', tone: 'blue' })] },
      { say: 'A másiknál a hosszabb oldal a kerület. A sugár 4,727 centi, a magasság 21.', show: [cs('l', { mutat: ['h2'] }), lev('2rπ', '29,7', ': 2π', { uj: true, tone: 'green' }), lev('r', '4,727 cm', '', { jel: '≈', tone: 'green' })] },
      { say: 'Ennek a térfogata körülbelül 1474 köbcentiméter. Tehát az alacsony, vastag hengerbe fér több, 41 százalékkal!', show: [cs('l', { mutat: ['v2'] }), lev('V<sub>2</sub>', '4,727² · π · 21', '', { tone: 'green' }), lev('', '<b>1474 cm³</b>', '', { jel: '≈', tone: 'green' })] },
      { say: 'Miért? A sugár négyzeten szerepel, a magasság csak az első hatványon. A térfogatban a sugár a fontosabb!', show: [telj(valasz('az <b>alacsony, vastag</b> hengerbe fér több')), telj(jegyzet('V = r² · π · m:  a sugár négyzeten van, ezért többet számít'))] },
    ] },
    // 14
    { kicker: 'Űrtartalom', title: 'Hány liter fér bele?', steps: [
      { say: 'Térfogatnál a váltószám 1000, mert három irányban váltasz: 10-szer 10-szer 10. És a legfontosabb: 1 köbdeciméter pontosan 1 liter.',
        show: telj(kiemelt('blue', 'Űrtartalom', '1 dm³ = 1 liter          1 m³ = 1000 liter          1 cm³ = 1 ml')) },
      { say: 'Egy akvárium 60 centi hosszú, 30 széles és 40 magas. A víz 35 centi magasan áll benne. Hány liter víz van benne?',
        show: [TR('a', F13, 'téglatest alakú akvárium', 540), cs('a', { mutat: ['v'] }), sor('blue', '?', 'víz: 60 × 30 × 35 cm,   hány liter?')] },
      { say: 'Az aranyszabály: ha litert kérdeznek, válts deciméterre még a számolás előtt!', show: MERT('6 dm,   3 dm,   3,5 dm') },
      { say: '6-szor 3-szor 3,5, az 63. Köbdeciméter, tehát 63 liter.', show: [lev('V', '6 · 3 · 3,5'), lev('', '63 dm³', '1 dm³ = 1 liter'), valasz('<b>63 liter</b>')] },
      { say: 'Ha centiben számolsz, 63 ezer köbcentimétert kapsz, és osztanod kell 1000-rel. Ugyanaz, csak könnyebb elrontani.', show: ELL('63 000 cm³ : 1000 = 63 dm³') },
    ] },
    // 15
    { kicker: 'Tömeg', title: 'Rézcső: sűrűségből tömeg', steps: [
      { say: 'Egy 2 méteres rézcső külső átmérője 3 centi, a fala 3 milliméter vastag. A réz sűrűsége 8,9 gramm per köbcentiméter. Hány kiló a cső?',
        show: [TR('c', F14, 'rézcső és a körgyűrű keresztmetszete (nem méretarányos)', 380), MERT('R = 1,5 cm,   hossz: 200 cm')] },
      { say: 'A belső sugár: 1,5 mínusz 0,3, az 1,2 centi.', show: lev('r', '1,5 − 0,3 = 1,2 cm') },
      { say: 'A cső egy nagy henger, amiből kivettek egy kisebbet. A keresztmetszete körgyűrű: 1,5 a négyzeten mínusz 1,2 a négyzeten, szorozva pivel, az 0,81 pi. Szorozva 200-zal 162 pi, körülbelül 508,9 köbcentiméter.',
        show: [lev('V', '(R² − r²)π · m', '', { uj: true }), lev('', '(1,5² − 1,2²)π · 200'), lev('', '0,81π · 200 = 162π'), lev('', '508,9 cm³', '', { jel: '≈' })] },
      { say: 'A tömeg sűrűség szorozva térfogattal. Gramm per köbcentiméterhez köbcentiméter kell, és grammot kapsz: 4530 gramm, vagyis körülbelül 4,53 kiló.',
        show: [lev('tömeg', '8,9 · 508,9', 'sűrűség · térfogat', { uj: true }), lev('', '4530 g', ': 1000', { jel: '≈' }), valasz('m ≈ <b>4,53 kg</b>')] },
      { say: 'Tipikus hiba: a sugarak különbségét emelik négyzetre. Előbb négyzet, aztán kivonás!', show: telj(jegyzet('R² − r² = 0,81,   nem (R − r)² = 0,09!')) },
    ] },
    // 16
    { kicker: 'Nyitott tartály', title: 'Medence: van-e teteje?', steps: [
      { say: 'Egy henger alakú kerti medence átmérője 4 méter, a mélysége 1,2 méter. Belül végig fóliával borítják. Mennyi fólia kell?',
        show: [TR('m', F15, 'felül nyitott, henger alakú medence', 540), sor('blue', '1', 'r = 2 m,   m = 1,2 m')] },
      { say: 'Állj meg egy pillanatra: van ennek teteje? Nincs! Csak egy kör van, az alja.', show: [cs('m', { mutat: ['al'] }), lev('alja', '2²π = 4π m²', 'r²π, csak egyszer!')] },
      { say: 'A palást 2r pi szorozva m-mel: 2-ször 2-ször pi-szer 1,2, az 4,8 pi.', show: [lev('palást', '2 · 2π · 1,2', '2rπ · m'), lev('', '4,8π m²')] },
      { say: 'Összesen 8,8 pi, körülbelül 27,6 négyzetméter.', show: [lev('A', '4π + 4,8π = 8,8π', '', { uj: true }), valasz('A ≈ <b>27,6 m²</b>')] },
      { say: 'És hány liter fér bele, ha színültig töltöd? 4 pi-szer 1,2, az 4,8 pi köbméter, körülbelül 15,08. Ez több mint 15 ezer liter.', show: [lev('V', '4π · 1,2 = 4,8π', 'r²π · m', { uj: true }), lev('', '15,08 m³', '1 m³ = 1000 liter', { jel: '≈' }), lev('', '15 080 liter'), telj(jegyzet('Medence, pohár, vödör: egy alaplap. Cső: egy sem!'))] },
    ] },
    // 17
    { kicker: 'Döntsd el!', title: 'Négy állítás hasábról és hengerről', steps: [
      { say: 'Négy állítás jön. Mindegyiknél dönts te is, mielőtt kimondom! Az első: ha egy henger magasságát megduplázod, a térfogata is a duplája lesz. Két egyforma hengert teszel egymásra, tehát ez igaz.',
        show: igaz('kétszeres magasság   ⟶   kétszeres térfogat') },
      { say: 'A második: ha a sugarát duplázod meg, akkor is a duplája lesz a térfogat. Itt 2r a négyzeten lesz, vagyis 4r négyzet. Négyszeres, tehát ez hamis.', show: hamis('kétszeres sugár   ⟶   kétszeres térfogat') },
      { say: 'A harmadik: 1 köbméter az 10 ezer köbcentiméter. A négyzetméternél lenne 10 ezer. Itt 100-szor 100-szor 100, vagyis egymillió. Hamis.', show: hamis('1 m³ = 10 000 cm³') },
      { say: 'A negyedik: ha két téglatest térfogata egyenlő, akkor a felszínük is egyenlő. Nézd meg a 2-ször 2-ször 2-est és az 1-szer 2-ször 4-est! Mindkettő 8 egység. A felszínük viszont 24 és 28. Hamis.', show: hamis('egyenlő térfogat   ⟶   egyenlő felszín') },
      { say: 'Látod, a térfogat és a felszín két külön dolog. Ezért éri meg a kocka alakú csomagolás: ott kevesebb anyag kell ugyanahhoz a térfogathoz.', show: jegyzet('2 × 2 × 2: A = 24          1 × 2 × 4: A = 28') },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy henger alakú gyertya átmérője 6 centi, a magassága 10 centi. A viasz sűrűsége 0,9 gramm per köbcentiméter. a) Hány gramm a gyertya? b) Éppen beleillik egy téglatest alakú, zárt dobozba. Mekkora a doboz felszíne? c) A doboz hány százalékát tölti ki? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Henger alakú gyertya: átmérője 6 cm, magassága 10 cm, a viasz sűrűsége 0,9 g/cm³.\na)  Hány gramm a gyertya?\nb)  Éppen beleillik egy téglatest alakú, zárt dobozba. Mekkora a doboz felszíne?\nc)  A doboz hány százalékát tölti ki a gyertya?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Megoldás: gyertya a dobozban', steps: [
      { say: 'Nézzük! A sugár 3 centi. A térfogat 9 pi-szer 10, az 90 pi, körülbelül 282,7 köbcentiméter. Szorozva 0,9-del körülbelül 254 gramm.',
        show: [TR('g', F16, 'henger alakú gyertya a négyzet alapú dobozban', 400), lev('a)   V', '3²π · 10 = 90π', 'r²π · m'), lev('', '282,7 cm³', '', { jel: '≈' }), lev('tömeg', '0,9 · 282,7', 'sűrűség · térfogat'), lev('', '<b>254 g</b>', '', { jel: '≈' })] },
      { say: 'A doboz 6-szor 6-szor 10-es. A felszíne 2-szer 36 plusz 4-szer 60, az 312 négyzetcentiméter.', show: [lev('b)   A', '2 · 6² + 4 · 6 · 10', '', { uj: true }), lev('', '72 + 240 = <b>312 cm²</b>')] },
      { say: 'A doboz térfogata 360 köbcentiméter. 90 pi osztva 360-nal, az pi negyed, 78,5 százalék.', show: [lev('c)   arány', tort('90π', 360), 'gyertya : doboz', { uj: true }), lev('', `${tort('π', 4)} ≈ <b>0,785</b>`)] },
      { say: 'Érdekes: ez az arány bármilyen méretnél pi negyed. Ha neked 1018 gramm lett, az átmérővel számoltál.', show: valasz('<b>254 g</b>,   <b>312 cm²</b>,   <b>78,5%</b>') },
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A térfogat mindig alapterület szorozva magassággal, hasábnál és hengernél is.', show: sor('blue', '1', 'V = T · m;      henger: V = r²π · m') },
      { say: 'A felszín a két alaplap és a palást. A palást kiterítve téglalap: kerület szorozva magassággal.', show: sor('green', '2', 'A = 2T + k · m;      henger: A = 2r²π + 2rπ · m') },
      { say: 'Fekvő hasábnál az alaplap a két egybevágó vége, nem az, amin fekszik.', show: sor('purple', '3', 'fekvő hasáb: az alaplap a keresztmetszet') },
      { say: 'Mértékegység: 1 köbdeciméter 1 liter, a váltószám 1000. Tömeg egyenlő sűrűség szorozva térfogat.', show: sor('amber', '📏', '1 dm³ = 1 liter;      tömeg = sűrűség · térfogat') },
      { say: 'És mielőtt számolsz, két kérdés: sugár vagy átmérő? Nyitott vagy zárt? A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Sugár vagy átmérő? Nyitott vagy zárt? 💪') },
    ] },
  ],
};
