// Érettségi · Emelt szint · 14. Térgeometria · 14.1 Térelemek, szögek és távolságok a térben · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/14-tergeometria/01-terelemek (theory.tsx, examples.tsx); weboldal-kulcs: e-terelemek.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok (2020. okt. 7. b), 2023. máj. 6. a), 2024. okt. 7. b)) a párjában vannak: ../emelt_feladatmegoldas.
// Visszautalás: hajlásszög, testátló – 14.1 közép; a kocka testátlóinak szöge (70,5°) – 13.1 E; oldalél vagy oldallap – 12.1 E.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17. Ábrák: ../abrak141.js és a közös ../../ter.js.
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, cs, tort, lev, SZUNET } = require('../../../../engine/elemek');
const { T, test, SZ, LAP, SZOG, DER, OLD, PT, siklap } = require('../abrak141');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const nt = (x) => `<span style="white-space:nowrap">${x}</span>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const OTLET = (html) => sor('amber', '💡', html);
const TR = (id, svg, leiras, w = 540) => T.TR(id, svg, leiras, w);

const K = T.kocka(4), O = [2, 2, 0];
// 3. BD merőleges az ACGE síkra
const F3 = test(K, [
  LAP('s', ['A', 'C', 'G', 'E'], 'sarga'), SZ('ac', 'A', 'C', 'green'), SZ('ae', 'A', 'E', 'red'), SZ(null, 'B', 'D', 'purple', { w: 9 }), SZ('t', 'A', 'G', 'amber', { w: 9 }), DER('ac', O, 'A', 'B', { m: 26 })], { W: 500, yaw: 40, tilt: 24 });
// 4. a három merőleges tétele
const F4 = T.ter({ W: 580, hmax: 440, yaw: 44, tilt: 24, P: { T: [-1.6, 1.2, 0], P: [-1.6, 1.2, 3.8], Q: [-1.6, -1.8, 0], E1: [-5, -1.8, 0], E2: [4.6, -1.8, 0] } }, [
  siklap(10.4, 6.4), LAP('h', ['P', 'T', 'Q'], 'sarga'), SZ(null, 'E1', 'E2', 'blue', { w: 7 }), SZ('pt', 'P', 'T', 'red'), SZ('tq', 'T', 'Q', 'green'), SZ('pq', 'P', 'Q', 'purple', { w: 9 }),
  DER('pt', 'T', 'Q', 'P'), DER('tq', 'Q', 'E2', 'T'), DER('pq', 'Q', 'E1', 'P', { szin: 'purple' }),
  PT(null, 'P', 'P', 'f', { szin: 'red' }), PT('pt', 'T', 'T', 'j'), PT('tq', 'Q', 'Q', 'l'), PT(null, 'E2', 'e', 'f', { pr: 0, szin: 'blue', m: 42 })]);
// 5., 7. téglatest 15 × 20 × 9, az E csúcs és a BD átló
const TL = T.teglatest(15, 20, 9), q = 225 / 625, QP = [15 * (1 - q), 20 * q, 0];
const F5 = test(TL, [
  LAP('s', ['E', 'B', 'D'], 'lila', { op: 0.4 }), LAP('h', ['E', 'A', 'Q'], 'sarga'), SZ(null, 'B', 'D', 'blue', { w: 8 }), SZ('aq', 'A', 'Q', 'green'), SZ('eq', 'A', 'E', 'red'), SZ('eq', 'E', 'Q', 'purple', { w: 9 }), DER('aq', 'Q', 'D', 'A', { m: 26 }), DER('eq', 'A', 'Q', 'E', { m: 24 }),
  SZOG('f', 'Q', 'A', 'E', 'φ', { iv: 62, ld: 22 }), PT('aq', 'Q', 'Q', 'j'), OLD(null, 'A', 'B', '15', { tav: -26, m: 36 }), OLD(null, 'B', 'C', '20', { tav: -28, m: 36 }), OLD(null, 'C', 'G', '9', { tav: -26, m: 36 })], { W: 580, yaw: 62, tilt: 30, P: { Q: QP } });
// 6. két sík hajlásszöge
const s6 = 58 * Math.PI / 180, V6 = [0, 3.4 * Math.cos(s6), 3.4 * Math.sin(s6)];
const F6 = T.ter({ W: 560, hmax: 440, yaw: 40, tilt: 22, P: { P: [0, 0, 0], A: [0, 3, 0], B: V6, M1: [-3.6, 0, 0], M2: [3.6, 0, 0] } }, [
  { t: 'lap', p: [[-3.6, 0, 0], [3.6, 0, 0], [3.6, 4, 0], [-3.6, 4, 0]], fill: 'kek', op: 0.35, szin: 'blue', w: 4 },
  { t: 'lap', p: [[-3.6, 0, 0], [3.6, 0, 0], [3.6, 4 * Math.cos(s6), 4 * Math.sin(s6)], [-3.6, 4 * Math.cos(s6), 4 * Math.sin(s6)]], fill: 'sarga', op: 0.4, szin: 'amber', w: 4 },
  SZ('m', 'M1', 'M2', 'red', { w: 10 }), SZ('a', 'P', 'A', 'green'), SZ('a', 'P', 'B', 'purple'), DER('a', 'P', 'M2', 'A', { m: 24 }), DER('a', 'P', 'M1', 'B', { m: 24 }), SZOG('f', 'P', 'A', 'B', 'φ', { iv: 66, ld: 26, m: 40 }),
  PT('a', 'P', 'P', 'l'), PT('m', 'M2', 'm', 'l', { pr: 0, szin: 'red', m: 42 }), OLD('a', 'P', 'A', 'a', { szin: 'green', tav: -24, m: 38 }), OLD('a', 'P', 'B', 'b', { szin: 'purple', tav: 24, m: 38 })]);
// 8–9. gúla: alapél 10, magasság 12
const GU = T.szabalyosGula(4, 10, 12), k9 = (() => { const A = GU.P.A, S = GU.P.S, B = GU.P.B, v = S.map((x, i) => x - B[i]), t = v.reduce((z, x, i) => z + x * (A[i] - B[i]), 0) / v.reduce((z, x) => z + x * x, 0); return B.map((x, i) => x + v[i] * t); })();
const F8 = test(GU, [
  LAP('l', ['F', 'O', 'S'], 'sarga'), SZ('l', 'F', 'O', 'green'), SZ('l', 'F', 'S', 'purple', { w: 9 }), DER('l', 'O', 'F', 'S'), SZOG('l', 'F', 'O', 'S', 'β', { iv: 44, ld: 24 }), PT('l', 'F', 'F', 'l'),
  LAP('e', ['A', 'O', 'S'], 'zold'), SZ('e', 'A', 'O', 'green'), SZ('e', 'A', 'S', 'red', { w: 9 }), DER('e', 'O', 'A', 'S'), SZOG('e', 'A', 'O', 'S', 'α', { iv: 50, ld: 22, szin: 'red' }),
  SZ(null, 'O', 'S', 'blue', { w: 5 }), OLD(null, 'O', 'S', '12', { tav: -28, m: 34 }), OLD(null, 'B', 'C', '10', { tav: -26, m: 36 }), PT(null, 'O', 'O', 'fj', { pr: 5 })], { W: 480, hmax: 500, yaw: 36, tilt: 22, P: { F: [0, -5, 0] } });
const F9 = test(GU, [
  LAP('h', ['A', 'K', 'C'], 'sarga'), SZ('m', 'B', 'S', 'red', { w: 9 }), SZ('h', 'A', 'K', 'purple'), SZ('h', 'C', 'K', 'purple'), SZ('h', 'A', 'C', 'green'), DER('h', 'K', 'A', 'S', { m: 22 }), DER('h', 'K', 'C', 'S', { m: 22 }), SZOG('d', 'K', 'A', 'C', 'δ', { iv: 40, ld: 24 }),
  PT('h', 'K', 'K', 'fj')], { W: 480, hmax: 500, yaw: 36, tilt: 9, P: { K: k9 } });
// 11. kitérő egyenesek szöge
const F11 = test(K, [
  SZ(null, 'C', 'D', 'red', { w: 9 }), SZ('e', 'A', 'B', 'red', { w: 9, szagg: '16 12' }), LAP('h', ['A', 'B', 'G'], 'sarga'), SZ('h', 'B', 'G', 'green'), DER('h', 'B', 'A', 'G'), SZ(null, 'A', 'G', 'purple', { w: 9 }), SZOG('h', 'A', 'B', 'G', 'φ', { iv: 74, ld: 24, m: 38 })], { W: 500, yaw: 20, tilt: 24 });
// 12. kitérő egyenesek távolsága: három módszer
const F12 = test(K, [
  SZ('a', 'A', 'E', 'purple'), SZ('a', 'B', 'C', 'red'), SZ('a', 'A', 'B', 'green', { w: 10 }),
  LAP('b', ['A', 'B', 'C', 'D'], 'sarga'), LAP('b', ['E', 'F', 'G', 'H'], 'sarga'), SZ('b', 'A', 'C', 'purple'), SZ('b', 'F', 'H', 'red'), SZ('b', O, [2, 2, 4], 'green', { w: 10 }),
  LAP('c', ['A', 'B', 'C', 'D'], 'sarga'), SZ('c', 'A', 'E', 'purple'), SZ('c', 'B', 'D', 'red'), SZ('c', 'A', O, 'green', { w: 10 }), DER('c', O, 'A', 'B', { m: 24 })], { W: 480, yaw: 28, tilt: 24 });
// 13. tetraéder a kockában
const F13 = test(K, [
  LAP('t', ['A', 'C', 'F'], 'sarga', { op: 0.35 }), LAP('t', ['A', 'F', 'H'], 'sarga', { op: 0.35 }), ...[['A', 'C'], ['A', 'F'], ['A', 'H'], ['C', 'F'], ['C', 'H'], ['F', 'H']].map(([a, b]) => SZ('t', a, b, 'amber')),
  SZ('d', 'A', 'C', 'purple', { w: 10 }), SZ('d', 'F', 'H', 'red', { w: 10 }), SZ('d', O, [2, 2, 4], 'green', { w: 10 })], { W: 480, yaw: 28, tilt: 22 });
// 14. a tetraéder lapszöge
const h3 = Math.sqrt(3), TE = T.szabalyosGula(3, 6, 6 * Math.sqrt(2 / 3));
const F14 = test(TE, [
  LAP('h', ['F', 'O', 'S'], 'sarga'), SZ('h', 'F', 'C', 'szurke', { w: 4 }), SZ('h', 'F', 'O', 'green'), SZ('h', 'O', 'S', 'red'), SZ('h', 'F', 'S', 'purple', { w: 9 }), DER('h', 'O', 'F', 'S'), SZOG('h', 'F', 'O', 'S', 'φ', { iv: 40, ld: 24, m: 36 }), PT('h', 'F', 'F', 'l'), PT('h', 'O', 'O', 'j', { pr: 5 })], { W: 480, yaw: 52, tilt: 20, P: { F: [0, -h3, 0] } });
// 15–16. most te jössz: 6 élű kocka, M a CG felezőpontja
const K6 = T.kocka(6);
const F16 = test(K6, [
  LAP(null, ['B', 'D', 'M'], 'sarga'), SZ(null, 'B', 'D', 'blue'), SZ(null, 'B', 'M', 'szurke', { w: 4 }), SZ(null, 'D', 'M', 'szurke', { w: 4 }), PT(null, 'M', 'M', 'j', { szin: 'red' }),
  LAP('h', ['M', 'C', 'O'], 'zold', { op: 0.7 }), SZ('h', 'C', 'O', 'green'), SZ('h', 'C', 'M', 'red'), SZ('h', 'O', 'M', 'purple', { w: 9 }), DER('h', 'C', 'O', 'M', { m: 22 }), SZOG('h', 'O', 'C', 'M', 'φ', { iv: 62, ld: 22 }), PT('h', 'O', 'O', 'b')], { W: 500, yaw: 18, tilt: 26, P: { M: [6, 6, 3], O: [3, 3, 0] } });

module.exports = {
  id: 'erettsegi_14_1_emelt_terelemek',
  course: 'Érettségi · Emelt szint · 14. Térgeometria',
  lesson: 'Térelemek, szögek és távolságok a térben – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az emelt szintű térgeometria első része: két sík szöge és a kitérő egyenesek.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Van hat egyforma gyufaszálad. Rakj ki belőlük négy szabályos háromszöget úgy, hogy minden oldal egy teljes gyufaszál legyen! Törni és keresztezni nem szabad.',
      show: [{ t: 'emojik', e: ['🔥', '🔺'], at: 0.1 }, { t: 'iras', text: '6 gyufa ⟶ 4 háromszög', at: 0.55 }] },
    { say: 'És ha megvan: milyen messze van egymástól két olyan gyufaszál, amelyik nem ér össze? A válasz a videóban lesz!',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Ma ezekről lesz szó: a három merőleges tétele, két sík hajlásszöge, a gúla lapszögei, és a kitérő egyenesek szöge és távolsága.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Három merőleges tétele', szo: 'három' },
        { html: 'Két sík hajlásszöge', szo: 'két sík' },
        { html: 'A gúla lapszögei', szo: 'lapszögei' },
        { html: 'Kitérő egyenesek', szo: 'kitérő' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 14.1', title: 'Térelemek, szögek és távolságok a térben', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Az elmúlt évek 13 emelt szintű feladatsorából 6-ban volt térbeli szög vagy távolság, többnyire egy nagyobb feladat részeként.', show: kiemelt('purple', 'Majdnem minden második feladatsorban', 'A 2020–2026-os 13 emelt szintű feladatsorból 6-ban.') },
      { say: 'Van közte 3 pontos testátló, és van 11 pontos tetőfelület, ahol a sík hajlásszögéből kell elindulni.', show: sor('blue', '1', 'testátló (3 pont) … tetősíkok hajlásszöge (11 pont)') },
      { say: 'A középszintű alapokra építünk: merőlegesség síkra, vetület, testátló. Ha ezek még nem ülnek, nézd meg előbb a 14.1-es tananyagvideót.', show: sor('amber', '2', 'előzmény: merőlegesség síkra, vetület, testátló (14.1)') },
      { say: 'Az emelt szinten az indoklás a különbség. Nem elég, hogy látszik a derékszög: meg kell mondanod, miért derékszög.', show: jegyzet('„Látszik, hogy derékszög” – ezért nem jár pont. Indokold!') },
    ] },
    // 3
    { kicker: 'Merőlegesség', title: 'Kerülőút a síkon át', steps: [
      { say: 'Igazoljuk, hogy a kocka AG testátlója merőleges a BD lapátlóra! Ez a két egyenes kitérő, nem is találkoznak.',
        show: [TR('k', F3, 'az ABCDEFGH kocka, a BD lapátló kiemelve', 500), sor('purple', '?', 'AG ⊥ BD?')] },
      { say: 'A trükk: keress egy síkot, amelyik az egyiket tartalmazza, és a másikra merőleges. A BD merőleges az AC-re, mert egy négyzet két átlója.',
        show: [cs('k', { mutat: ['ac'] }), sor('green', '1', 'BD ⊥ AC (a négyzet átlói)')] },
      { say: 'A BD merőleges az AE-re is, mert az AE merőleges az egész alaplapra.', show: [cs('k', { mutat: ['ae'] }), sor('red', '2', 'BD ⊥ AE (AE ⊥ alaplap)')] },
      { say: 'Az AC és az AE metszők, tehát a BD merőleges az egész ACGE síkra. A síkban minden egyenesre merőleges, így az AG-re is.',
        show: [cs('k', { mutat: ['s', 't'] }), sor('amber', '3', 'BD ⊥ ACGE sík ⟶ BD ⊥ AG')] },
      { say: 'Ez a térbeli bizonyítások alapfogása. Két egyenes merőlegességéhez elég, ha az egyik merőleges egy olyan síkra, amelyben a másik benne van.',
        show: telj(kiemelt('purple', 'Az alapfogás', 'ha f ⊥ S és e benne van az S síkban, akkor f ⊥ e')) },
    ] },
    // 4
    { kicker: 'Merőlegesség', title: 'A három merőleges tétele', steps: [
      { say: 'Adott egy sík, benne egy e egyenes, és a síkon kívül egy P pont. Hogyan állítasz P-ből merőlegest az e egyenesre?',
        show: [TR('h', F4, 'egy sík, benne az e egyenes, és a síkon kívüli P pont', 580), sor('blue', '?', 'P-ből merőleges az e-re: PQ')] },
      { say: 'Két könnyű lépésben. Az első merőleges a P-ből a síkra: a talppontja T.', show: [cs('h', { mutat: ['pt'] }), sor('red', '1', 'PT ⊥ sík')] },
      { say: 'A második már a síkban fut: a T-ből merőlegest állítasz az e-re, a talppont Q.', show: [cs('h', { mutat: ['tq'] }), sor('green', '2', 'TQ ⊥ e, a síkban')] },
      { say: 'Ekkor a harmadik, a PQ automatikusan merőleges az e-re. Miért? Az e merőleges a TQ-ra és a PT-re is, tehát a PTQ síkra, így a PQ-ra is. Ugyanaz a fogás, mint az előbb!',
        show: [cs('h', { mutat: ['h', 'pq'] }), sor('purple', '3', 'e ⊥ TQ és e ⊥ PT\n⟶ e ⊥ PTQ sík ⟶ e ⊥ PQ')] },
      { say: 'Jó tudni, hogy visszafelé is igaz: ha a PQ merőleges az e-re, akkor a TQ is.',
        show: telj(kiemelt('purple', 'A három merőleges tétele', 'ha PT ⊥ sík, akkor     TQ ⊥ e   ⟺   PQ ⊥ e')) },
    ] },
    // 5
    { kicker: 'Távolság', title: 'Pont és egyenes távolsága', steps: [
      { say: 'Egy téglatest élei: AB 15, BC 20, CG 9 centiméter. Milyen messze van az E csúcs az alaplap BD átlójától? Az átló négyzete 15 a négyzeten plusz 20 a négyzeten, az 625. Gyököt vonunk: a BD 25 centi.',
        show: [TR('t', F5, 'az ABCDEFGH téglatest, a BD alapátló kiemelve', 580), lev(N('BD'), '15² + 20² = 625', '√'), lev('BD', '25 cm')] },
      { say: 'Az E vetülete az alaplapon az A. Az A-ból állíts merőlegest a BD-re! Az ABD derékszögű háromszög területének kétszeresét kétféleképpen írom fel: 25-ször AQ egyenlő 15-ször 20, vagyis 300. Osztunk 25-tel: az AQ 12 centi.',
        show: [cs('t', { mutat: ['aq'] }), lev('25 · AQ', '15 · 20 = 300', ': 25', { uj: true }), lev('AQ', '12 cm')] },
      { say: 'A három merőleges tétele miatt az EQ merőleges a BD-re, tehát ez a távolság.', show: [cs('t', { mutat: ['eq'] }), sor('purple', '•', 'EA ⊥ alaplap, AQ ⊥ BD ⟶ EQ ⊥ BD')] },
      { say: 'Az EAQ derékszögű háromszögből: az EQ négyzete 9 a négyzeten plusz 12 a négyzeten, az 225. Ennek a gyöke 15 centiméter.', show: [lev(N('EQ'), '9² + 12² = 225', '√'), valasz('EQ = <b>15 cm</b>')] },
      { say: 'A tipikus hiba: a BD felezőpontjával kötik össze az E-t. A talppont itt nem a felezőpont! Csak négyzet alapnál esik egybe a kettő.',
        show: telj(jegyzet('A Q nem a BD felezőpontja, hanem a merőleges talppontja!')) },
    ] },
    // 6
    { kicker: 'Hajlásszög', title: 'Két sík hajlásszöge', steps: [
      { say: 'Nyiss ki félig egy könyvet! Mekkora szöget zár be a két lap? Két metsző síknál először a metszésvonalat keresd meg, itt ez a gerinc.',
        show: [TR('s', F6, 'két metsző sík', 560), cs('s', { mutat: ['m'] }), sor('red', '1', 'm: a két sík metszésvonala')] },
      { say: 'Vegyél fel rajta egy P pontot, és mindkét síkban állíts merőlegest a metszésvonalra. Ez az a és a b egyenes.',
        show: [cs('s', { mutat: ['a'] }), sor('green', '2', 'a ⊥ m az egyik síkban,\nb ⊥ m a másikban')] },
      { say: 'A két sík hajlásszöge az a és a b szöge.', show: [cs('s', { mutat: ['f'] }), sor('amber', '3', 'a hajlásszög: az a és a b szöge')] },
      { say: 'Ha nem merőlegeseket veszel, hanem ferde egyeneseket, akármilyen kicsi szöget kaphatsz. Ezért kötelező a merőlegesség.', show: telj(jegyzet('Mindkét egyenes legyen merőleges a <b>metszésvonalra</b>, ugyanabban a pontban!')) },
      { say: 'Két sík hajlásszöge legfeljebb 90 fok. Egy test két lapjának a szöge viszont lehet tompa is, ezt lapszögnek hívjuk.', show: telj(sor('blue', '!', 'két <b>sík</b> szöge ≤ 90°,   egy test <b>lapszöge</b> lehet tompaszög is')) },
    ] },
    // 7
    { kicker: 'Hajlásszög', title: 'Példa: az EBD sík és az alaplap', steps: [
      { say: 'Vissza a 15-ször 20-szor 9-es téglatesthez! Vágd el az E, a B és a D csúcson át. Mekkora szöget zár be ez a sík az alaplappal?',
        show: [TR('t', F5, 'az ABCDEFGH téglatest a BD alapátlóval', 580), cs('t', { mutat: ['s'] }), sor('blue', '1', 'metszésvonal: BD')] },
      { say: 'A két merőleges már készen van! Az alaplapon az AQ, az EBD síkban az EQ merőleges a BD-re.', show: [cs('t', { mutat: ['aq', 'eq'] }), sor('green', '2', 'AQ ⊥ BD és EQ ⊥ BD')] },
      { say: 'A szög tehát az EQA. A tangense EA per AQ, vagyis 9 per 12, az 0,75. A szög 36,9 fok.', show: [cs('t', { rejt: ['s'], mutat: ['f'] }), lev('tg φ', tort('EA', 'AQ')), lev('', `${tort(9, 12)} = 0,75`), valasz('φ ≈ <b>36,9°</b>')] },
      { say: 'Hasonlítsd össze: az EB él az alaplappal 31 fokot zár be, mert a tangense 9 per 15. A síkban a metszésvonalra merőleges egyenes a legmeredekebb. Lefelé is arra gurulna el egy golyó.',
        show: telj(eredmeny('A lejtő legmeredekebb iránya ⊥ a metszésvonalra')) },
    ] },
    // 8
    { kicker: 'Gúla', title: 'Oldallap és oldalél hajlásszöge', steps: [
      { say: 'Egy szabályos négyoldalú gúla alapéle 10, magassága 12 centi. Mekkora szöget zár be az oldallap az alaplappal?',
        show: [TR('g', F8, 'szabályos négyoldalú gúla, alapél 10, magasság 12', 480), sor('blue', '•', 'metszésvonal: az AB alapél')] },
      { say: 'Az F az AB felezőpontja. Az OF merőleges az AB-re, tehát a három merőleges tétele miatt az SF is az. Az OF a fél alapél, 5 centi. A tangens SO per OF, vagyis 12 per 5, a szög 67,4 fok.',
        show: [cs('g', { mutat: ['l'] }), lev('tg β', `${tort('SO', 'OF')} = ${tort(12, 5)}`, 'OF = 5'), lev('β', '67,4°', '', { jel: '≈' })] },
      { say: 'Az SA oldalélnél más a háromszög: az OA a fél átló, 5 gyök 2. A tangens SO per OA, vagyis 12 per 5 gyök 2, a szög 59,5 fok.',
        show: [cs('g', { rejt: ['l'], mutat: ['e'] }), lev('tg α', `${tort('SO', 'OA')} = ${tort(12, '5√2')}`, 'OA = 5√2', { uj: true }), lev('α', '59,5°', '', { jel: '≈' })] },
      { say: 'Az oldallap mindig meredekebb, mint az oldalél, mert a fél alapél rövidebb, mint a fél átló.', show: sor('green', '•', 'OF &lt; OA   ⟶   β &gt; α') },
      { say: 'Melyik háromszög kell? Ha a kérdés oldallap, az élfelező pontba menj, ha oldalél, akkor a csúcsba.',
        show: telj(eredmeny('oldallap: élfelező pont      oldalél: csúcs')) },
    ] },
    // 9
    { kicker: 'Gúla', title: 'Két szomszédos oldallap szöge', steps: [
      { say: 'Ugyanebben a gúlában mekkora szöget zár be az ABS és a BCS oldallap? A metszésvonal most az SB oldalél. A négyzete 12 a négyzeten plusz 5 gyök 2 a négyzeten, vagyis 144 plusz 50, az 194. Az SB tehát gyök 194.',
        show: [TR('g', F9, 'szabályos négyoldalú gúla, az SB oldalél kiemelve', 480), cs('g', { mutat: ['m'] }), lev(N('SB'), '12² + (5√2)² = 194', '√'), lev('SB', '√194', 'a metszésvonal')] },
      { say: 'Az A-ból és a C-ből merőlegest állítasz az SB-re. A szimmetria miatt ugyanabba a K pontba érkeznek. A keresett szög az AKC.',
        show: [cs('g', { mutat: ['h', 'd'] }), sor('purple', '•', 'AK ⊥ SB és CK ⊥ SB:   δ = AKC szög')] },
      { say: 'Az AK-t területből kapod. Az oldallap magassága 13, a területe kétszeresen SB-szer AK, de 10-szer 13 is, vagyis 130. Osztunk gyök 194-gyel: az AK körülbelül 9,33.',
        show: [lev('√194 · AK', '10 · 13 = 130', ': √194'), lev('AK', '9,33 cm', '', { jel: '≈' })] },
      { say: 'Az AKC háromszög egyenlő szárú, az alapja 10 gyök 2. A fél szög szinusza 5 gyök 2 osztva 9,33-mal, az 0,7576. A fél szög 49,25 fok, ezt még megkétszerezzük.',
        show: [lev(`sin ${tort('δ', 2)}`, `${tort('5√2', '9,33')} ≈ 0,7576`, '', { uj: true }), lev(tort('δ', 2), '49,25°', '· 2', { jel: '≈' })] },
      { say: 'A lapszög 98,5 fok, tompaszög. A szabályos négyoldalú gúlánál ez mindig így van: minél magasabb a gúla, annál közelebb jut a 90 fokhoz, mint egy toronynál.',
        show: [telj(valasz('δ ≈ <b>98,5°</b>')), telj(jegyzet('Itt az oldallapnak az <b>oldalélhez</b> tartozó magassága kell, nem a 13!'))] },
    ] },
    // 10
    { kicker: 'Csapdák', title: 'Igaz vagy hamis?', steps: [
      { say: 'Négy állítás! Az első: ha két sík merőleges, akkor az egyik minden egyenese merőleges a másikra. A fal merőleges a padlóra, de a falon egy vízszintes csík párhuzamos a padlóval. Hamis.',
        show: hamis('ha S₁ ⊥ S₂, akkor S₁ minden egyenese merőleges S₂-re') },
      { say: 'A második: ha egy sík tartalmaz egy, a másik síkra merőleges egyenest, akkor a két sík merőleges. Ez éppen a síkok merőlegességének a feltétele. Igaz.',
        show: igaz('ha S₁-ben van S₂-re merőleges egyenes, akkor S₁ ⊥ S₂') },
      { say: 'A harmadik: ha két egyenes merőleges ugyanarra a harmadik egyenesre, akkor párhuzamosak. A síkban igen, de a térben nem! Gondolj a szoba sarkában találkozó három élre. Hamis.',
        show: hamis('ha e ⊥ g és f ⊥ g, akkor e ∥ f') },
      { say: 'A negyedik: ha két egyenes merőleges ugyanarra a síkra, akkor párhuzamosak. Mint a sorban álló villanyoszlopok. Igaz.',
        show: igaz('ha e ⊥ S és f ⊥ S, akkor e ∥ f') },
      { say: 'Ha egy ilyen állítást cáfolni akarsz, a kocka élei és lapjai között szinte mindig találsz ellenpéldát.', show: jegyzet('Ellenpéldát keresel? Nézd meg először a kockát!') },
    ] },
    // 11
    { kicker: 'Kitérő egyenesek', title: 'Kitérő egyenesek hajlásszöge', steps: [
      { say: 'Hogyan mérsz szöget, ha a két egyenes nem is találkozik? Nézzük a kocka AG testátlóját és a CD élt!',
        show: [TR('k', F11, 'az ABCDEFGH kocka, az AG testátló és a CD él kiemelve', 500), sor('purple', '1', 'AG és CD kitérő')] },
      { say: 'Told el az egyiket önmagával párhuzamosan, amíg metszi a másikat! A CD párhuzamos az AB-vel, és az AB már az A pontból indul.',
        show: [cs('k', { mutat: ['e'] }), sor('red', '2', 'eltolás: CD ∥ AB')] },
      { say: 'A keresett szög tehát a BAG. Az AB merőleges a jobb oldali lapra, ezért az ABG háromszögben a B-nél derékszög van.',
        show: [cs('k', { mutat: ['h'] }), sor('green', '3', 'AB ⊥ BCGF ⟶ AB ⊥ BG')] },
      { say: 'A tangens BG per AB, vagyis a gyök 2 per a. Egyszerűsítünk a-val: gyök 2. A szög 54,7 fok.', show: [lev('tg φ', `${tort('BG', 'AB')} = ${tort('a√2', 'a')}`, 'egyszerűsítés a-val'), lev('', '√2'), valasz('φ ≈ <b>54,7°</b>')] },
      { say: 'A kitérő egyenesek is lehetnek merőlegesek: a harmadik diánkon az AG és a BD szöge 90 fok volt.', show: telj(kiemelt('purple', 'Kitérő egyenesek szöge', 'párhuzamos eltolással metszővé tett egyenesek szöge, legfeljebb 90°')) },
    ] },
    // 12
    { kicker: 'Kitérő egyenesek', title: 'Kitérő egyenesek távolsága', steps: [
      { say: 'Két kitérő egyenes távolsága a legrövidebb összekötő szakasz, és ez mindkettőre merőleges. Három módszert mutatok az a élű kockán. Az első: keresd meg a közös merőlegest! Az AE és a BC közös merőlegese az AB él.',
        show: [TR('k', F12, 'az a élű ABCDEFGH kocka', 480), cs('k', { mutat: ['a'] }), sor('green', '1', '<b>közös merőleges:</b>\nAE és BC: AB, a távolság a')] },
      { say: 'A második: tedd őket két párhuzamos síkba! Az AC az alsó, az FH a felső lapon van. A távolságuk a két sík távolsága, tehát a.',
        show: [cs('k', { rejt: ['a'], mutat: ['b'] }), sor('blue', '2', '<b>párhuzamos síkok:</b>\nAC és FH: a távolság a')] },
      { say: 'A harmadik: ha az egyik egyenes merőleges egy síkra, vetíts arra a síkra! Az AE vetülete egyetlen pont, az A. A BD távolsága ettől a fél átló, a gyök 2 per 2.',
        show: [cs('k', { rejt: ['b'], mutat: ['c'] }), sor('purple', '3', nt('<b>vetítés:</b>') + '\n' + nt(`AE és BD: ${tort('a√2', 2)} ≈ 0,71a`))] },
      { say: 'Bármelyikkel dolgozol, a végén mondd ki, hogy a szakasz mindkét egyenesre merőleges!', show: telj(jegyzet('Az indoklás része: a szakasz <b>mindkét</b> egyenesre merőleges.')) },
    ] },
    // 13
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: hat gyufaszál', steps: [
      { say: 'És itt a videó eleji kérdés! Síkban nem megy, ki kell lépned a térbe. A hat gyufa egy szabályos tetraéder hat éle: négy lapja van, mindegyik szabályos háromszög.',
        show: [TR('t', F13, 'egy kocka, benne a tetraéder', 480), OTLET('6 él, 4 lap: szabályos tetraéder')] },
      { say: 'Ügyes ábra jön: a tetraéder belefér egy kockába! Vedd a kocka négy csúcsát, minden másodikat. A hat él a hat lap egy-egy átlója.',
        show: [cs('t', { mutat: ['t'] }), sor('amber', '1', 'ACFH: minden éle a kocka lapátlója')] },
      { say: 'Két össze nem érő gyufa, például az AC és az FH, két szemközti lapon van. A távolságuk tehát a kocka éle!',
        show: [cs('t', { mutat: ['d'] }), sor('green', '2', 'AC és FH távolsága: a kocka éle')] },
      { say: 'Legyen a kocka éle a, a gyufa hossza g. A gyufa a kocka lapátlója, tehát a-szor gyök 2 egyenlő g. Osztunk gyök 2-vel: a kocka éle g per gyök 2. Egy 5 centis gyufánál ez 3,54 centi.', show: [lev('a√2', 'g', ': √2'), lev('a', `${tort('g', '√2')} ≈ 0,71g`), valasz(nt('5 cm-es gyufánál <b>3,54 cm</b>'))] },
      { say: 'Ráadásul a szemközti élek merőlegesek, mert egy négyzet két átlójának irányába mutatnak.', show: telj(eredmeny('A szabályos tetraéder szemközti élei merőlegesek')) },
    ] },
    // 14
    { kicker: 'Tetraéder', title: 'A szabályos tetraéder lapszöge', steps: [
      { say: 'Mekkora szöget zár be a tetraéder két lapja? A lapok szabályos háromszögek, a magasságuk legyen h. Az F az AB él felezőpontja.',
        show: [TR('t', F14, 'az ABCS szabályos tetraéder', 480), sor('blue', '•', 'metszésvonal: AB,   SF = CF = h')] },
      { say: 'Az S vetülete az alaplap középpontja, az O. Ez egyben a súlypont, ezért az FO a CF harmada.',
        show: [cs('t', { mutat: ['h'] }), lev('FO', `${tort(1, 3)} CF = ${tort('h', 3)}`, 'súlypont')] },
      { say: 'Az SOF derékszögű háromszögben a koszinusz FO per SF, vagyis h harmad osztva h-val. Egyszerűsítünk h-val: egyharmad. Az élhossz kiesett!', show: [lev('cos φ', `${tort('FO', 'SF')} = ${tort('h : 3', 'h')}`, 'egyszerűsítés h-val', { uj: true }), lev('', tort(1, 3))] },
      { say: 'A lapszög 70,5 fok, minden szabályos tetraéderben.', show: valasz('φ ≈ <b>70,5°</b>') },
      { say: 'Ismerős szám? A 13.1-es emelt videóban a kocka két testátlójának a szöge volt ugyanennyi. Nem véletlen: a tetraéder lapjai merőlegesek a kocka testátlóira.',
        show: telj(sor('indigo', '↺', 'ugyanez a kocka két testátlójának szöge (13.1-es emelt videó)')) },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az ABCDEFGH kocka éle 6 centiméter, az M a CG él felezőpontja. a) Milyen messze van az M pont a BD egyenestől? b) Mekkora szöget zár be a BDM sík az alaplappal? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [TR('m', F16, 'a 6 cm élű kocka, M a CG felezőpontja, a BDM háromszög', 500), { t: 'feladat', n: 0, szint: 2, html: 'A kocka éle 6 cm, M a CG él felezőpontja.\na) Milyen messze van M a BD egyenestől?\nb) Mekkora szöget zár be a BDM sík az alaplappal?' }, telj(SZUNET().show)], pause: 5 },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Megoldás: egy vetület, két válasz', steps: [
      { say: 'Az M vetülete az alaplapon a C. A C-ből a BD-re a merőleges a négyzet átlója mentén fut, a talppont a négyzet középpontja, az O. A CO a fél átló: 6 gyök 2 per 2, az 3 gyök 2.',
        show: [TR('m', F16, 'a 6 cm élű kocka, M a CG felezőpontja, a BDM háromszög', 500), cs('m', { mutat: ['h'] }), lev('CO', `${tort('6√2', 2)} = 3√2`, 'CO ⊥ BD')] },
      { say: 'A három merőleges tétele miatt az MO is merőleges a BD-re. a) Az MO négyzete 3 gyök 2 a négyzeten plusz 3 a négyzeten, vagyis 18 plusz 9, az 27. A távolság gyök 27, körülbelül 5,20 centi.',
        show: [sor('purple', '•', 'MC ⊥ alaplap, CO ⊥ BD ⟶ MO ⊥ BD'), lev(N('MO'), '18 + 9 = 27', '√'), valasz(nt('a) MO = √27 ≈ <b>5,20 cm</b>'))] },
      { say: 'b) A hajlásszög az MOC szög. A szinusza MC per MO, vagyis 3 per gyök 27, az 1 per gyök 3. A szög tehát 35,3 fok.', show: [lev('sin φ', `${tort(3, '√27')} = ${tort(1, '√3')}`, 'MC : MO'), valasz('b) φ ≈ <b>35,3°</b>')] },
      { say: 'Ellenőrzés: a BM hossza gyök 36 plusz 9, vagyis gyök 45, az OB fele az átlónak, gyök 18. 45 mínusz 18 az 27. Stimmel.', show: ELL(nt('MO² = BM² − OB² = 45 − 18 = 27')) },
      { say: 'Ha 26,6 fok jött ki, a BC élt vetted a CO helyett. Az nem merőleges a metszésvonalra!', show: telj(jegyzet(nt(`26,6°? Az a BM <b>egyenes</b> és az alaplap szöge, nem a síké!`))) },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A három merőleges tétele: előbb merőleges a síkra, aztán a síkban az egyenesre, és a harmadik is merőleges lesz.', show: sor('blue', '1', 'PT ⊥ sík, TQ ⊥ e   ⟶   PQ ⊥ e') },
      { say: 'Két sík szögéhez a metszésvonalra kell mindkét síkban merőleges.', show: sor('green', '2', 'két sík szöge: metszésvonal + két rá merőleges egyenes') },
      { say: 'Gúlában az oldallaphoz a fél alapél, az oldalélhez a fél átló, a szomszédos lapokhoz az oldalélre állított magasság kell.', show: sor('amber', '3', 'gúla: oldallap ⟶ élfelező pont;   oldalél ⟶ csúcs') },
      { say: 'Kitérő egyenesek szöge eltolással, távolsága közös merőlegessel, párhuzamos síkokkal vagy vetítéssel.', show: sor('purple', '4', 'kitérő egyenesek: szög eltolással, távolság közös merőlegessel') },
      { say: 'És minden derékszöget indokolj! A következő videóban érettségi feladatok jönnek. Ügyes voltál, szia!', show: eredmeny('Merőleges a síkra ⟶ merőleges mindenre benne! 💪') },
    ] },
  ],
};
