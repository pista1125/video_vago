// Érettségi · 14. Térgeometria · 14.4 Gömb, összetett és hasonló testek · FELADATMEGOLDÁS (középszint)
// Kilenc hivatalos (OH) részfeladat nyolc feladatban: 2025. máj. 7. (2 p), 2023. máj. 11. (2 p), 2020. okt. 8. (3 p), 2024. okt. 17. a) (5 p),
// 2021. okt. 14. b) (4 p), 2021. máj. 16. d) (7 p), 2020. okt. 18. a)–b) (2 + 8 p), 2026. okt. 18. a) (9 p) – összesen 42 pont;
// a házi kihívás is hivatalos: 2020. máj. 14. c) (6 p). További gyakorlásra: 2022. máj. 17. a), b) (6 + 6 p). A pontozás a javítási-értékelési útmutatókból.
// Más videóban: 2021. okt. 14. a) – 14.3; 2021. okt. 14. c) – 2.4; 2024. okt. 17. b) és 2026. okt. 18. b) – 2.1. A tananyag példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 25. Ábrák: ../abrak144.js és a közös ../../ter.js.
const { sor, jegyzet, eredmeny, valasz, pontok, tort, cs, lev: lev0 } = require('../../../../engine/elemek');
const { T, J, racsKocka, telj, N, K, KOB, NB, ELL, OTLET, KARTYA } = require('../abrak144');
// a levezetés jobb oldala ne törjön két sorba, és az egyenlőségjelek maradjanak egymás alatt
const lev = (bal, jobb, muv, o) => lev0(bal, `<span style="display:inline-block;width:0;white-space:nowrap">${jobb}</span>`, muv, o);
const O = [0, 0, 0];

// 1. félgömb, r = 3
const F1 = T.ter({ W: 440, hmax: 330, P: { O, P: J(3) } }, [{ t: 'gomb', c: O, sug: 3, fel: 'fent' }, { t: 'szak', a: 'O', b: 'P', szin: 'red' }, { t: 'pont', p: 'O' }, { t: 'meret', a: 'O', b: 'P', nev: '3 cm', tav: -74, szin: 'red', m: 38 }]);
// 2. gömb
const F2 = T.ter({ W: 400, hmax: 390, P: { O, P: J(5) } }, [{ t: 'gomb', c: O, sug: 5, fill: 'zold', szin: 'green' }, { t: 'szak', a: 'O', b: 'P', szin: 'red' }, { t: 'old', a: 'O', b: 'P', nev: 'r = ?', szin: 'red', tav: -28, m: 40 }, { t: 'pont', p: 'O' }, { t: 'tx', p: [0, 0, 2.6], s: 'V = 1989 cm³', m: 36 }]);
// 3. kockák
const F3 = T.ter({ W: 560, hmax: 400 }, [...racsKocka(1, { fill: 'sarga' }), ...racsKocka(2, { hol: J(2) }),
  { t: 'tx', p: J(0.6, 0), s: 'él: b', d: [0, 52], m: 40 }, { t: 'tx', p: J(3.3, 0), s: 'él: 2b', d: [0, 56], m: 40 }]);
// 4. labdák
const ket = (d1, d2, n1, n2, o = {}) => T.ter({ W: 560, hmax: 380 }, [
  { t: 'gomb', c: J(0, d1 / 2), sug: d1 / 2, fill: 'sarga', szin: 'amber' }, { t: 'gomb', c: J(d1 / 2 + d2 / 2 + 3, d2 / 2), sug: d2 / 2, ...o },
  { t: 'meret', a: J(-d1 / 2, 0), b: J(d1 / 2, 0), nev: n1, tav: -26, szin: 'amber', m: 36 }, { t: 'meret', a: J(d1 / 2 + 3, 0), b: J(d1 / 2 + d2 + 3, 0), nev: n2, tav: -26, szin: 'blue', m: 36 }]);
const F4 = ket(18, 21.5, '18 cm', '21,5 cm');
// fejtörő: dinnyék (átmérő 30, illetve két 22-es)
const FF = T.ter({ W: 600, hmax: 330 }, [{ t: 'gomb', c: J(0, 15), sug: 15, fill: 'zold', szin: 'green', op: 0.6 }, { t: 'gomb', c: J(30, 11), sug: 11, fill: 'zold', szin: 'green', op: 0.6 }, { t: 'gomb', c: J(53, 11), sug: 11, fill: 'zold', szin: 'green', op: 0.6 },
  { t: 'meret', a: J(-15, 0), b: J(15, 0), nev: '30 cm', tav: -24, szin: 'green', m: 36 }, { t: 'meret', a: J(19, 0), b: J(41, 0), nev: '22 cm', tav: -24, szin: 'green', m: 36 }, { t: 'meret', a: J(42, 0), b: J(64, 0), nev: '22 cm', tav: -24, szin: 'green', m: 36 }]);
// 5. gúla, a = 66, m = 56, felezősík
const G5 = T.szabalyosGula(4, 66, 56), f5 = ['A', 'B', 'C', 'D'].map((n) => T.koz(G5.P[n], G5.P.S));
const F5 = T.ter({ W: 540, hmax: 480, P: { ...G5.P, F: [0, 0, 28] } }, [
  T.test(G5), { t: 'lap', p: f5, fill: 'sarga', szin: 'amber', op: 0.75 },
  { t: 'szak', k: 'm', r: true, a: 'O', b: 'S', szin: 'red', szagg: true, w: 4 }, { t: 'meret', k: 'm', r: true, a: J(-54, 0), b: J(-54, 28), nev: '28', szin: 'red', tav: 6 }, { t: 'meret', k: 'm', r: true, a: J(-54, 28), b: J(-54, 56), nev: '28', szin: 'red', tav: 6 },
  { t: 'old', a: 'A', b: 'B', nev: '66', tav: -30, szin: 'blue' }, { t: 'old', k: 'e', r: true, a: f5[0], b: f5[1], nev: '33', tav: -26, szin: 'amber' }]);
// 6. jégkorongok (nem méretarányos)
const F6 = T.ter({ W: 600, hmax: 360 }, [
  T.henger(1.5, 1, { c: J(0), fill: 'szurke', szin: 'ink', op: 0.8 }), T.henger(4.5, 3, { c: J(8), fill: 'szurke', szin: 'ink', op: 0.8 }),
  { t: 'old', a: J(-1.5, 0), b: J(-1.5, 1), nev: '2,54', tav: 16, szin: 'blue', m: 34 }, { t: 'meret', a: J(-1.5, 0), b: J(1.5, 0), nev: '7,62', tav: -46, szin: 'red', m: 34 },
  { t: 'tx', p: J(8, 0), s: 'V = 1 m³', d: [0, 76], m: 42 }]);
// 7. az acélszög: tengelymetszet (hossz szerint fekve) és térben
const SZ = [[0, 2.5], [1, 1], [26, 1], [28.5, 0]];
const F7a = T.sik({ W: 640, hmax: 260, pad: 30 }, [{ t: 'lap', p: [...SZ, ...SZ.slice(0, 3).reverse().map(([x, y]) => [x, -y])], fill: 'szurke', szin: 'ink', op: 0.8, w: 4 },
  { t: 'szak', a: [1, 1], b: [1, -1], szin: 'ink', w: 3 }, { t: 'szak', a: [26, 1], b: [26, -1], szin: 'ink', w: 3 },
  { t: 'meret', a: [1, -2.5], b: [26, -2.5], nev: '25', tav: -18, szin: 'blue', m: 36 }, { t: 'tx', p: [0.5, 2.5], s: '1', d: [0, -24], szin: 'red' }, { t: 'tx', p: [27.3, 1], s: '2,5', d: [0, -26], szin: 'green' }]);
const nagy = (elem, W = 480, h = 400) => T.ter({ W, hmax: h }, elem);
const F7b = nagy([{ t: 'forgas', k: 'a', prof: [[2.5, 0], [1, 1]], c: J(0, 0), fill: 'piros', szin: 'red' }, { t: 'forgas', k: 'b', r: true, prof: [[1, 0], [1, 6]], c: J(5.2, 0) }, { t: 'forgas', k: 'c', r: true, prof: [[1, 0], [0, 2.5]], c: J(9, 0), fill: 'zold', szin: 'green' },
  { t: 'tx', k: 'a', p: J(0, 0), s: 'fej', d: [0, 62], szin: 'red' }, { t: 'tx', k: 'b', r: true, p: J(5.2, 0), s: 'szár', d: [0, 62], szin: 'blue' }, { t: 'tx', k: 'c', r: true, p: J(9, 0), s: 'hegy', d: [0, 62], szin: 'green' },
  { t: 'old', k: 'b', r: true, a: J(6.2, 0), b: J(6.2, 6), nev: '25', tav: -14, szin: 'blue' }], 560, 380);
// 8. bonbonos doboz
const HAT = [[-3.3, -3], [3.3, -3], [4.9, 0], [3.3, 3], [-3.3, 3], [-4.9, 0]];
const H8 = T.hasab(HAT, 15);
const F8a = T.ter({ W: 340, hmax: 420 }, [T.test(H8, { atlatszo: false }), { t: 'meret', a: H8.P.C, b: H8.P.I, nev: '15', tav: -26, szin: 'red' }]);
const F8b = T.sik({ W: 520, hmax: 400 }, [
  { t: 'lap', p: HAT, fill: 'kek', szin: 'blue', op: 0.35 }, { t: 'szak', a: [-4.9, 0], b: [4.9, 0], szin: 'szurke', w: 4 },
  { t: 'lap', k: 'h', r: true, p: [[3.3, 0], [4.9, 0], [3.3, 3]], fill: 'lila', szin: 'purple' }, { t: 'derek', k: 'h', r: true, c: [3.3, 0], a: [4.9, 0], b: [3.3, 3], m: 18 },
  { t: 'old', k: 'h', r: true, a: [3.3, 0], b: [3.3, 3], nev: 'm', tav: 22, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: [3.3, 0], b: [4.9, 0], nev: 'x', tav: -24, szin: 'purple' },
  { t: 'old', a: [-3.3, 3], b: [3.3, 3], nev: '6,6', tav: 26, d: [-56, 0], szin: 'blue' }, { t: 'szak', a: [0, -3.6], b: [0, 4], szin: 'szurke', w: 3, szagg: true }, { t: 'tx', p: [0, 4], s: 't', d: [20, 6], szin: 'szurke' }, { t: 'old', a: [-4.9, 0], b: [3.3, 0], nev: '9,8', tav: -26, d: [-30, 0], szin: 'ink' }, { t: 'old', a: [3.3, 3], b: [4.9, 0], nev: '3,4', tav: 22, szin: 'blue' }]);

module.exports = {
  id: 'erettsegi_14_4_gomb_osszetett_testek_feladatmegoldas',
  course: 'Érettségi · 14. Térgeometria',
  lesson: 'Gömb, összetett és hasonló testek – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most gömbökkel, összetett és hasonló testekkel gyakorolunk: nyolc igazi érettségi feladat jön, összesen 42 pontért.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! A piacon ugyanannyiért kapsz egy 30 centi átmérőjű dinnyét, vagy két darab 22 centiset. Melyikkel jársz jobban?',
      show: [{ t: 'emojik', e: ['🍉', '🤔', '🍉🍉'], at: 0.1 }, { t: 'iras', text: '1 × 30 cm  vagy  2 × 22 cm?', at: 0.6 }] },
    { say: 'A választ a negyedik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz gömb és félgömb, focilabda, jégkorong, acélszög, és a végén egy doboz bonbon.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Gömb, félgömb', szo: 'félgömb' }, { html: 'Hasonló testek', szo: 'focilabda' },
        { html: 'Acélszög', szo: 'acélszög' }, { html: 'Bonbonos doboz', szo: 'bonbon' }] } },
    { say: 'Papírt, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 14. Térgeometria · 14.4', title: 'Gömb, összetett és hasonló testek – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Félgömb térfogata', steps: [
      KARTYA('Az első feladat 2025 májusából való, 2 pontért. Hány köbcentiméter egy 3 centiméter sugarú félgömb térfogata?',
        1, 1, '2025. május · I. rész, 7. feladat', 2, 'Hány köbcentiméter egy 3 cm sugarú félgömb térfogata?'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: a gömb fele', steps: [
      { say: 'A félgömb a gömb fele. A gömb képlete négyharmad r köb pi, ennek a felét veszed.', show: [T.TR('f', F1, 'félgömb, a sugara 3 cm', 440), lev('V', `${tort(1, 2)} · ${tort(4, 3)} · ${K(3)} · π`, `${tort(1, 2)} · ${tort(4, 3)}${K('r')}π`)] },
      { say: 'Négyharmadszor 27 az 36, a fele 18. A térfogat 18 pi, körülbelül 56,5 köbcentiméter.', show: [lev('', `${tort(1, 2)} · 36π = 18π`), valasz('V ≈ <b>56,5 cm³</b>')] },
      { say: 'A tipikus hiba: elfelejtik a felezést, és 113-at írnak. Aláhúzod a „félgömb” szót, és nem fordul elő.', show: jegyzet('113 cm³? Az az egész gömb!') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'A gömb sugara a térfogatból', steps: [
      KARTYA('A második 2023 májusából, szintén 2 pont. Számítsd ki az 1989 köbcentiméter térfogatú gömb sugarának hosszát!',
        2, 1, '2023. május · I. rész, 11. feladat', 2, 'Számítsa ki az 1989 cm³ térfogatú gömb sugarának hosszát!'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: köbgyök kell', steps: [
      { say: 'Írd fel a képletet: négyharmad r köb pi egyenlő 1989. Szorozz 3-mal: 4 r köb pi egyenlő 5967.', show: [T.TR('g', F2, 'gömb, a térfogata 1989 köbcentiméter', 380), lev(`${tort(4, 3)}${K('r')}π`, '1989', '· 3'), lev(`4${K('r')}π`, '5967', ': 4π')] },
      { say: 'Osztunk 4 pivel: r köb körülbelül 474,8. A köbgyöke 7,8.', show: [lev(K('r'), `${tort(5967, '4π')} ≈ 474,8`, '∛'), valasz('r ≈ <b>7,8 cm</b>')] },
      { say: 'Ellenőrzés: négyharmadszor 7,8 a köbön szor pi körülbelül 1988. Rendben, a kerekítés miatt nem pontosan 1989.', show: ELL(`${tort(4, 3)} · 7,8<sup>3</sup> · π ≈ 1988`) },
      { say: 'Ha 21,8 jött ki, négyzetgyököt vontál köbgyök helyett.', show: jegyzet('21,8? Az négyzetgyök. Itt <b>köb</b>gyök kell!') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Kétszer akkora élű kocka', steps: [
      KARTYA('A harmadik 2020 októberéből, 3 pontért. Egy b élhosszúságú kocka felszíne 13,5 négyzetcentiméter. Mekkora a felszíne egy 2b élhosszúságú kockának?',
        3, 1, '2020. október · I. rész, 8. feladat', 3, 'Egy b élhosszúságú kocka felszíne 13,5 cm².\nMekkora a felszíne egy 2b élhosszúságú kockának?\nMegoldását részletezze!'),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: aránnyal egy sor', steps: [
      { say: 'Bármely két kocka hasonló. Itt a hosszak aránya 2.', show: [T.TR('k', F3, 'egy b élű és egy 2b élű kocka', 540), sor('blue', '1', 'hasonló testek, λ = 2')] },
      { say: 'A felszínek aránya ennek a négyzete, vagyis 4.', show: sor('purple', '2', `felszínek aránya: ${N(2)} = 4`) },
      { say: 'A nagy kocka felszíne 4-szer 13,5, az 54 négyzetcentiméter.', show: [lev('A<sub>nagy</sub>', '4 · 13,5'), valasz('<b>54 cm²</b>')] },
      { say: 'Ellenőrzés az éllel: 6 b négyzet egyenlő 13,5. Osztunk 6-tal, b négyzet 2,25, ebből b egyenlő 1,5. A nagy éle 3, a felszíne 6-szor 9, az 54. Ez is teljes értékű megoldás.', show: [lev(`6${N('b')}`, '13,5', ': 6', { uj: true }), lev(N('b'), '2,25', '√'), lev('b', '1,5 cm'), telj(ELL(`a nagy kocka éle 3 cm:   6 · ${N(3)} = 54`))] },
      { say: 'A tipikus hiba a 27: csak kétszerezik a felszínt. A pontozás: a hasonlóság 1, a négyzetes arány 1, az eredmény 1 pont.', show: [telj(pontok('hasonlóság aránya: 1 + felszín négyzetes: 1 + 54 cm²: 1')), telj(jegyzet('27 cm²? A felszín nem 2-szeres, hanem 4-szeres!'))] },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Két focilabda', steps: [
      KARTYA('A negyedik 2024 októberéből, 5 pontért. A 8 éveseknek ajánlott 3-as méretű labda átmérője 18 centi, az 5-ös méretűé 21,5 centi. Hány százalékkal nagyobb az 5-ös labda térfogata a 3-as labda térfogatánál?',
        4, 2, '2024. október · II. rész, 17. a)', 5, 'A 8 éveseknek ajánlott 3-as méretű labda átmérője 18 cm, a 12 év felettieknek ajánlott 5-ös méretű labda átmérője 21,5 cm. (A labdákat gömb alakúnak tekintjük.)\na) Hány százalékkal nagyobb az 5-ös méretű labda térfogata a 3-as méretű labda térfogatánál?'),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: térfogat nélkül', steps: [
      { say: 'Kiszámolhatod mindkét térfogatot is, de van gyorsabb út. Bármely két gömb hasonló, az arány az átmérők hányadosa: 21,5 osztva 18-cal, körülbelül 1,194.',
        show: [T.TR('l', F4, 'a 18 cm és a 21,5 cm átmérőjű labda', 540), lev('λ', `${tort('21,5', 18)} ≈ 1,194`, 'átmérők aránya')] },
      { say: 'A térfogatok aránya a köbe. Ez körülbelül 1,704.', show: lev(K('λ'), `(${tort('21,5', 18)})<sup>3</sup> ≈ 1,704`, 'térfogatok aránya') },
      { say: 'Az 1,7-szeres azt jelenti, hogy 170 százalék. A kérdés az volt, mennyivel nagyobb: tehát 70 százalékkal.', show: valasz('kb. <b>70%-kal</b> nagyobb') },
      { say: 'Ellenőrzés a térfogatokkal, a sugarakat 9-nek és 10,75-nek véve: 3054 és 5204 köbcentiméter. A hányadosuk 1,7.', show: telj(ELL('5204 : 3054 ≈ 1,7      (sugarak: 9 cm és 10,75 cm)')) },
      { say: 'Tipikus hiba a 170 százalék, vagy a 19 százalék: az csak az átmérő növekedése. A pontozás: hasonlóság 1, a köbös arány 1, lambda 1, a hányados 1, a válasz 1 pont.', show: [telj(pontok('hasonlók: 1 + köbös arány: 1 + λ: 1 + 1,7: 1 + 70%: 1')), telj(jegyzet('170%-<b>a</b> = 70%-<b>kal</b> több      19%: csak az átmérő nő ennyivel'))] },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a dinnyék', steps: [
      { say: 'És itt a videó eleji kérdés! Egy 30 centis dinnye, vagy két 22 centis? A kettő együtt többnek látszik.', show: [T.TR('d', FF, 'egy 30 cm-es és két 22 cm-es dinnye', 600), sor('amber', '💡', 'gömbök: a térfogat az átmérő köbével nő')] },
      { say: 'Elég az átmérők köbét összehasonlítani, mert a négyharmad és a pi mindenhol ugyanaz. 30 a köbön az 27 000.', show: lev('egy nagy', `${K(30)} = 27 000`) },
      { say: '22 a köbön az 10 648. Ennek a kétszerese 21 296.', show: [lev('két kicsi', `2 · ${K(22)}`), lev('', '2 · 10 648'), lev('', '21 296')] },
      { say: 'Az egy nagy dinnyével jársz jobban: körülbelül 27 százalékkal több. Ráadásul kevesebb rajta a héj is.', show: telj(valasz('Az <b>egy nagy</b> a jobb: kb. 27%-kal több')) },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Félbevágott gúla', steps: [
      KARTYA('Az ötödik 2021 októberéből, 4 pontért. Egy négyzet alapú szabályos gúla alapéle 66 centi, a magassága 56 centi. A gúlát kettévágjuk egy olyan síkkal, amely párhuzamos az alaplappal, és felezi a magasságot. Mekkora a keletkező csonkagúla térfogata?',
        5, 2, '2021. október · II. rész, 14. b)', 4, 'Egy négyzet alapú szabályos gúla alapélének hossza 66 cm, a gúla magassága 56 cm.\nA gúlát két részre vágjuk egy olyan síkkal, amely párhuzamos az alaplappal, és a gúla magasságát felezi.\nb) Számítsa ki az így keletkező csonkagúla térfogatát!'),
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: a kis gúla a nyolcad rész', steps: [
      { say: 'A sík levág egy kis gúlát a tetejéről. Ez hasonló az eredetihez, a magassága a fele, tehát lambda egyketted.',
        show: [T.TR('g', F5, 'négyzet alapú gúla, félmagasságban elvágva', 520), cs('g', { mutat: ['m', 'e'] }), sor('amber', '1', `kis gúla : nagy gúla,   λ = ${tort(1, 2)}`)] },
      { say: 'A térfogata egyketted a köbön, azaz csak a nyolcada. A csonkagúlára hétnyolcad marad.', show: sor('purple', '2', `${tort(1, 8)} levágva,   ${tort(7, 8)} marad`) },
      { say: 'Az eredeti gúla térfogata 66 a négyzeten szor 56 osztva 3-mal, az 81 312 köbcentiméter.', show: [lev('V<sub>gúla</sub>', tort(`${N(66)} · 56`, 3), tort('T<sub>alap</sub> · m', 3)), lev('', '81 312 cm³')] },
      { say: 'A csonkagúla ennek a hétnyolcada: 71 148 köbcentiméter.', show: [lev('V<sub>csonka</sub>', `${tort(7, 8)} · 81 312`), valasz('<b>71 148 cm³</b>')] },
      { say: 'Ellenőrzés a csonkagúla képletével: 28 harmadszor 66 a négyzeten plusz 66-szor 33 plusz 33 a négyzeten, ez is 71 148. A gúla felszíne, az a) rész, a 14.3-as altémához tartozik.',
        show: telj(ELL(`${tort(28, 3)} · (${N(66)} + 66 · 33 + ${N(33)}) = 71 148`)) },
      { say: 'A tipikus hiba: a térfogat felét írják, mert félmagasságban vágtak. A pontozás: hasonlóság, a nyolcad, a teljes gúla, az eredmény 1-1 pont.', show: telj(pontok('λ = 1 : 2: 1 + nyolcad rész: 1 + 81 312: 1 + 71 148: 1')) },
    ] },
    // 13
    { kicker: '6. feladat', title: 'Óriás jégkorong', steps: [
      KARTYA('A hatodik 2021 májusából, 7 pontért. A szabványos jégkorong egy henger, a magassága 2,54 centi, az alapkörének átmérője 7,62 centi. Terveznek hozzá egy hasonló, nagyméretű korongot, amelynek a térfogata 1 köbméter. Mekkora a nagy korong magassága és átmérője?',
        6, 3, '2021. május · II. rész, 16. d)', 7, 'A szabványos jégkorong egy olyan vulkanizált gumihenger, amelynek magassága 2,54 cm (1 inch), alapkörének átmérője 7,62 cm (3 inch). Az egyik csapat a pálya bejáratához egy olyan nagyméretű korongot terveztet, amely (matematikai értelemben) hasonló a szabványos jégkoronghoz. A tervben szereplő nagyméretű korong térfogata 1 m³.\nd) Számítsa ki a nagyméretű korong magasságának és alapköre átmérőjének a hosszát!'),
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: köbgyökkel a nagyításig', steps: [
      { say: 'Mértékegység-ellenőrzés: a kicsi centiben van, a nagy köbméterben. Egy köbméter egymillió köbcentiméter. És a sugár a 7,62 fele, 3,81.',
        show: [T.TR('j', F6, 'a szabványos és a nagyméretű jégkorong (nem méretarányos)', 580), sor('amber', '📏', '1 m³ = 1 000 000 cm³,   r = 3,81 cm')] },
      { say: 'A kis korong térfogata 3,81 a négyzeten szor pi szor 2,54, körülbelül 115,8 köbcentiméter.', show: [lev('V<sub>kicsi</sub>', `${N('3,81')} · π · 2,54`, `${N('r')}π · m`), lev('', '115,8 cm³', '', { jel: '≈' })] },
      { say: 'A térfogatok aránya körülbelül 8636, ez lambda a köbön. A köbgyöke 20,5.', show: [lev(K('λ'), tort('1 000 000', '115,8'), 'térfogatok aránya', { uj: true }), lev('', '8636', '∛', { jel: '≈' }), lev('λ', '20,5', '', { jel: '≈' })] },
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: a két méret', steps: [
      { say: 'Minden méret 20,5-szeres. A magasság 52 centi, az átmérő 156 centi.', show: [T.TR('j2', F6, 'a szabványos és a nagyméretű jégkorong (nem méretarányos)', 580), lev('magasság', '20,5 · 2,54'), lev('', '52 cm', '', { jel: '≈' }), lev('átmérő', '20,5 · 7,62', '', { uj: true }), lev('', '156 cm', '', { jel: '≈' }), telj(valasz('magasság ≈ <b>52 cm</b>,   átmérő ≈ <b>156 cm</b>'))] },
      { say: 'Ellenőrzés: az átmérő mindkét korongnál a magasság háromszorosa. 3-szor 52 tényleg 156.', show: telj(ELL('3 · 52 = 156   (a kicsinél is: 3 · 2,54 = 7,62)')) },
      { say: 'A leggyakoribb hiba, hogy egy köbmétert száz vagy tízezer köbcentinek vesznek. A pontozás: átváltás 1, sugár 1, térfogat 1, egyenlet 1, lambda 1, a két méret 1-1 pont.', show: telj(pontok(`átváltás: 1 + r: 1 + V: 1 + ${K('λ')}: 1 + λ: 1 + magasság: 1 + átmérő: 1`)) },
    ] },
    // 16
    { kicker: '7. feladat', title: 'Az acélszög', steps: [
      KARTYA('A hetedik 2020 októberéből, összesen 10 pontért. Egy acélszög három forgástestből áll. A feje csonkakúp, az alapköre 5, a fedőköre 2 milliméter átmérőjű, a magassága 1 milliméter. A hengeres része 25 milliméter hosszú, az átmérője 2 milliméter. A hegye 2,5 milliméter magas kúp. a) Milyen hosszú a szög? b) Körülbelül hány darab szög van 10 dekagrammban, ha az acél sűrűsége 7,8 gramm per köbcentiméter?',
        7, 3, '2020. október · II. rész, 18. a)–b)', 10, 'Egy huszonnyolcas acélszög három forgástestre bontható. A feje egy olyan csonkakúp, amelynek alapköre 5 mm, fedőköre 2 mm átmérőjű, magassága pedig 1 mm. A szög hengeres része 25 mm hosszú, átmérője szintén 2 mm. Végül a szög hegye egy olyan forgáskúpnak tekinthető, melynek magassága 2,5 mm, alapkörének átmérője pedig 2 mm.\na) Mekkora egy ilyen acélszög teljes hossza?\nA barkácsboltban 10 dkg huszonnyolcas acélszöget kérünk.\nb) Körülbelül hány darab szöget kapunk, ha a szög anyagának sűrűsége 7,8 g/cm³? (Tömeg = sűrűség × térfogat.)'),
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: hossz és vázlat', steps: [
      { say: 'Az eredeti lapon nincs ábra, ezért rajzolj! Bal oldalon a fej, középen a hosszú szár, jobbra a hegy.',
        show: [T.TR('s', F7a, 'az acélszög tengelymetszete', 640), OTLET('vázlat oldalnézetben, méretekkel')] },
      { say: 'Az a) rész csak összeadás: 1 plusz 25 plusz 2,5, az 28,5 milliméter. Ez 2 pont.', show: [lev('hossz', '1 + 25 + 2,5'), valasz('a) <b>28,5 mm</b>')] },
      { say: 'A b) részhez írd ki a sugarakat, mert átmérőket adtak meg! A fejnél 2,5 és 1, a szárnál és a hegynél 1 milliméter.', show: telj(sor('red', '!', 'sugarak:   fej: 2,5 és 1 mm      szár: 1 mm      hegy: 1 mm')) },
      { say: 'És készíts tervet! Egy szög térfogata, abból a tömege, végül hány ilyen van 100 grammban.', show: telj(sor('blue', 'b', 'egy szög térfogata  ⟶  egy szög tömege  ⟶  100 g : egy szög tömege')) },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: egy szög térfogata', steps: [
      { say: 'A fej csonkakúp: a magasság pi harmada szor a két sugár négyzete és a szorzatuk összege. A zárójelben 6,25 plusz 2,5 plusz 1, az 9,75. Körülbelül 10,21 köbmilliméter.',
        show: [T.TR('r', F7b, 'a szög három része: csonkakúp, henger, kúp', 540), lev('fej', `${tort('1 · π', 3)} · (${N('2,5')} + 2,5 · 1 + ${N(1)})`), lev('', `${tort('π', 3)} · 9,75 ≈ 10,21 mm³`)] },
      { say: 'A szár henger: 1 a négyzeten szor pi szor 25, az 25 pi, körülbelül 78,54.', show: [cs('r', { mutat: ['b'] }), lev('szár', `${N(1)} · π · 25`, `${N('r')}π · m`, { uj: true }), lev('', '78,54 mm³', '', { jel: '≈' })] },
      { say: 'A hegy kúp: 1 a négyzeten szor pi szor 2,5 osztva 3-mal, körülbelül 2,62.', show: [cs('r', { mutat: ['c'] }), lev('hegy', tort(`${N(1)} · π · 2,5`, 3), tort(`${N('r')}π · m`, 3), { uj: true }), lev('', '2,62 mm³', '', { jel: '≈' })] },
      { say: 'Összeadjuk a hármat: összesen körülbelül 91,37 köbmilliméter.', show: [lev('V', '10,21 + 78,54 + 2,62', '', { jel: '≈', uj: true }), telj(valasz('V ≈ <b>91,37 mm³</b>'))] },
      { say: 'Hihető? Igen: a szár adja a legnagyobb részt, a fej és a hegy csak keveset tesz hozzá.', show: telj(jegyzet('Itt csak térfogat kell, ezért a közös körlapokkal nincs dolgod.')) },
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: hány darab?', steps: [
      { say: 'Mértékegység-ellenőrzés! A sűrűség gramm per köbcentiméter, a térfogat köbmilliméter. Egy köbcentiméter 1000 köbmilliméter, tehát a térfogat 0,09137 köbcentiméter.',
        show: [sor('amber', '📏', '1 cm³ = 1000 mm³'), lev('V', '91,37 mm³', ': 1000', { jel: '≈' }), lev('', '0,09137 cm³', '', { jel: '≈' })] },
      { say: 'Egy szög tömege 7,8-szor 0,09137, körülbelül 0,713 gramm.', show: [lev('egy szög tömege', '7,8 · 0,09137', 'sűrűség · térfogat', { uj: true }), lev('', '0,713 g', '', { jel: '≈' })] },
      { say: '10 dekagramm az 100 gramm. 100 osztva 0,713-mal körülbelül 140.', show: [lev('darabszám', '100 : 0,713', '10 dkg = 100 g', { uj: true }), lev('', '140,3', '', { jel: '≈' })] },
      { say: 'Tehát körülbelül 140 szöget kapunk.', show: valasz('b) kb. <b>140 darab</b>') },
      { say: 'A pontozás: a három térfogat 3, az összegük 1, az átváltás 1, egy szög tömege 1, a 100 gramm 1, a darabszám 1 pont.', show: pontok('a) 2      b) három térfogat: 3 + összeg: 1 + átváltás: 1 + tömeg: 1 + 100 g: 1 + 140 db: 1') },
      { say: 'Ha 35 darab körül jött ki, átmérővel számoltál sugár helyett. A javítási útmutató ezért csak 1 pontot von le, ha a többi jó. Írj le tehát minden lépést!', show: jegyzet('Átmérő sugár helyett: csak 1 pont a levonás, ha a többi lépés jó. Írj le mindent!') },
    ] },
    // 20
    { kicker: '8. feladat', title: 'Bonbonok a hatszögletű dobozban', steps: [
      KARTYA('A nyolcadik 2026 októberéből, 9 pontért. Egy bonbonos dobozban 15 darab 2,5 centi átmérőjű, gömb alakú csokigolyó van. A doboz hatszög alapú egyenes hasáb, a magassága 15 centi. Az alaplap méreteit az ábrán látod. A doboz térfogatának hány százalékát tölti ki a 15 csokigolyó?',
        8, 3, '2026. október · II. rész, 18. a)', 9, 'Andrea vásárolt egy doboz bonbont, amelyben 15 darab 2,5 cm átmérőjű, gömb alakú csokigolyó van. A bonbonos doboz alakja hatszög alapú egyenes hasáb, melynek magassága 15 cm. A hasáb alaplapjának méretei az ábrán láthatók. A hatszög a t tengelyre szimmetrikus.\na) A doboz térfogatának hány százalékát tölti ki a 15 csokigolyó össztérfogata?',
        T.TR('h', F8b, 'a hatszög alaplap: 6,6; 3,4 és 9,8 cm', 480)),
    ] },
    // 21
    { kicker: '8. feladat', title: '8. megoldás: a doboz térfogata', steps: [
      { say: 'Az alaplap nem szabályos hatszög! A 9,8 centis átló két egyforma húrtrapézra vágja.', show: [T.TR('h', F8b, 'a hatszög alaplap, két trapézra vágva', 500), OTLET('2 egybevágó húrtrapéz')] },
      { say: 'A trapéz magassága egy derékszögű háromszögből jön. Az x a két alap különbségének a fele: 9,8 mínusz 6,6 az 3,2, a fele 1,6.', show: [cs('h', { mutat: ['h'] }), lev('x', `${tort('9,8 − 6,6', 2)} = 1,6 cm`)] },
      { say: 'Pitagorasz-tétellel m négyzet egyenlő 3,4 a négyzeten mínusz 1,6 a négyzeten. Ez 11,56 mínusz 2,56, az 9, tehát m pontosan 3 centi.', show: [lev(N('m'), `${N('3,4')} − ${N('1,6')}`, 'Pitagorasz-tétel', { uj: true }), lev('', '11,56 − 2,56 = 9', '√'), lev('m', '3 cm')] },
      { say: 'Az alapterület kétszer a trapéz: 9,8 plusz 6,6 osztva 2-vel, szorozva 3-mal, és ennek a duplája. Az 49,2 négyzetcentiméter.', show: [lev('T', `2 · ${tort('9,8 + 6,6', 2)} · 3`, '2 trapéz', { uj: true }), lev('', '49,2 cm²')] },
      { say: 'A doboz térfogata 49,2-szer 15, az 738 köbcentiméter.', show: [lev('V', '49,2 · 15', 'T · m', { uj: true }), valasz('V = <b>738 cm³</b>')] },
    ] },
    // 22
    { kicker: '8. feladat', title: '8. megoldás: hány százalék?', steps: [
      { say: 'Most a golyók. Az átmérő 2,5, a sugár 1,25 centi.', show: [T.TR('d', F8a, 'a hatszög alapú hasáb, magassága 15 cm', 340), lev('r', '2,5 : 2 = 1,25 cm')] },
      { say: 'Egy golyó térfogata négyharmadszor 1,25 a köbön szor pi, körülbelül 8,18 köbcentiméter.', show: [lev('egy golyó', `${tort(4, 3)} · ${K('1,25')} · π`, `${tort(4, 3)}${K('r')}π`, { uj: true }), lev('', '8,18 cm³', '', { jel: '≈' })] },
      { say: 'A 15 golyó együtt körülbelül 123 köbcentiméter.', show: lev('15 golyó', '15 · 8,18 ≈ 123 cm³') },
      { say: 'Az arány 123 osztva 738-cal, körülbelül 0,167. Tehát 17 százalék.', show: [lev('arány', '123 : 738 ≈ 0,167', 'golyók : doboz', { uj: true }), valasz('kb. <b>17%</b>')] },
      { say: 'Kevésnek hangzik, de a doboz tényleg jó nagy: a golyók fölött még rengeteg a levegő.', show: jegyzet('Ha 133% jött ki, átmérővel számoltál. 100% fölé sosem mehet!') },
      { say: 'A pontozás: a golyók 3 pont, az alaplap 4 pont, a doboz térfogata és az arány 1-1 pont.', show: telj(pontok('golyók: 3 + alaplap (bontás, x, m, terület): 4 + 738 cm³: 1 + 17%: 1')) },
    ] },
    // 23
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Az első: a feladatok többsége átmérőt ad meg. Írd fel a sugarat rögtön az elején!', show: sor('red', '1', 'átmérőt adtak? Az első sorod legyen: r = …') },
      { say: 'A második: ha két hasonló test szerepel, ne számolj térfogatot, hanem arányt.', show: sor('purple', '2', `hasonló testek: ${N('λ')} a felszínre, ${K('λ')} a térfogatra`) },
      { say: 'A harmadik: ha a térfogatból kell a hossz, köbgyököt vonsz.', show: sor('blue', '3', 'térfogatból hossz: köbgyök') },
      { say: 'A negyedik: a mértékegységek. Egy köbméter egymillió köbcentiméter, egy köbcentiméter ezer köbmilliméter.', show: sor('amber', '4', '1 m³ = 1 000 000 cm³,      1 cm³ = 1000 mm³') },
      { say: 'Az ötödik: a végén gondold át, hihető-e. Egy golyókkal teli doboz nem lehet 133 százalékig tele.', show: sor('green', '5', 'hihető? százalék, darabszám, nagyságrend') },
    ] },
    // 24
    { kicker: 'Gyakorlás', title: 'További gyakorlásra', steps: [
      { say: 'Maradt még egy hivatalos feladat, ezt önállóan oldd meg! 2022 májusából való, 12 pont. Egy edény belseje alul csonkakúp, fölül ugyanolyan magas henger.',
        show: { t: 'feladat', n: 0, szint: 3, forras: '2022. május · II. rész, 17. a)–b)', pont: 12, html: 'Az edény belseje egy csonkakúp alakú és egy ugyanolyan magasságú forgáshenger alakú részből áll. Az edény belső méretei: alapkörének átmérője 14 cm, a hengeres rész átmérője 11 cm, az edény teljes magassága 21 cm.\na) Számítsa ki az edény térfogatát!\nb) Számítsa ki, hogy egy edényen hány cm²-es a zománcozott (belső) felület!' } },
      { say: 'Az a) rész eredménye körülbelül 2293 köbcentiméter: a henger 998, a csonkakúp 1295.', show: sor('blue', 'a', `998 + 1295 ≈ 2293 cm³      (${NB('r = 7 és 5,5 cm, m = 10,5 cm')})`) },
      { say: 'A b) részé körülbelül 933 négyzetcentiméter: két palást és az alapkör. A tető nem számít bele.', show: sor('purple', 'b', '416 + 363 + 154 ≈ 933 cm²      (alkotó: 10,6 cm)') },
      { say: 'Ha elakadsz, a tananyagvideóban a festékes szabálynál nézd meg, mi számít a felszínbe.', show: jegyzet('Belül mi lesz zománcos? Alapkör, csonkakúp palástja, henger palástja.') },
    ] },
    // 25
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: nyolc feladat, 42 pont! Jöjjön a házi kihívás, ez is igazi érettségi feladat, 2020 májusából, 6 pontért. Hány centiméter a 4 kilós sárgaréz súlygolyó átmérője, ha egy köbcentiméter sárgaréz tömege 8,73 gramm?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: '2020. május · II. rész, 14. c)', pont: 6, html: 'c) Hány centiméter a sárgarézből készülő 4 kg-os golyó átmérője, ha 1 cm³ sárgaréz tömege 8,73 gramm?' } },
      { say: 'Segítség: a tömegből számold ki a térfogatot, abból a sugarat, és a végén ne felejtsd el megduplázni!', show: jegyzet('Tipp:   tömeg  ⟶  térfogat  ⟶  sugár  ⟶  átmérő') },
      { say: 'Ellenőrizheted is magad: a szabály szerint az átmérő 9,5 és 11 centi között van.', show: ELL('9,5 cm &lt; átmérő &lt; 11 cm') },
      { say: 'Ezzel a térgeometria középszintű része teljes. Ügyes voltál, szia!', show: eredmeny('Megvan a térgeometria! 💪') },
    ] },
  ],
};
