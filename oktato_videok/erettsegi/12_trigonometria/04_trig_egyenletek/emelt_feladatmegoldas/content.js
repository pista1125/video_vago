// Érettségi · Emelt szint · 12. Trigonometria · 12.4 Trigonometrikus függvények és egyenletek · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2022. máj. 1. b) (5 p), 2022. okt. 2. a) (6 p), 2023. máj. 1. b) (7 p), 2025. máj. 6. d) (5 p),
// 2020. máj. 5. b), c) (3 + 7 p) – összesen 33 pont, a pontozás a javítási-értékelési útmutatókból; két saját gyakorló feladat
// (negyedik hatványok; másodfokú egyenlőtlenség) és a házi kihívás. Más videóban (csak visszautalás): 2024. okt. 3. a) – 6.5 E;
// 2026. okt. 1. b) – 12.5; 2020. máj. 5. a) – 12.2 E; a 2022. máj. 1. a) – 6.6 E, a 2022. okt. 2. b) és a 2023. máj. 1. a) – 6.7 E.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 25. Ábrák: ../abrak124.js.
const { lev, indok, sor, feladat, pontok, kiemelt, jegyzet, eredmeny, valasz, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const T = require('../abrak124');

const PI = Math.PI, telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const NW = (x) => `<span style="display:inline-block;width:0;white-space:nowrap">${x}</span>`;   // a jobb oldal ne törjön két sorba
const K = (x, k) => `${x}<sup>${k}</sup>`;
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 760 });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const HIBA = (html) => jegyzet(html);
const GY = 'Gyakorló feladat', KZ = ',   k ∈ ℤ';
// integráljel határokkal (mint a 10.4-ben, itt csak egyszer kell)
const HAT = (a, b) => `<span style="display:inline-flex;flex-direction:column;vertical-align:middle;font-size:.6em;line-height:1.15;margin:0 .3em 0 .05em"><span>${b}</span><span>${a}</span></span>`;
const INT = (a, b, kif) => `<span style="font-size:1.35em;line-height:.8;vertical-align:middle">∫</span>${HAT(a, b)}${kif}`;
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

const PIO = [[PI / 2, 'π/2'], [PI, 'π'], [3 * PI / 2, '3π/2'], [2 * PI, '2π']];
const F1 = T.graf({ w: 600, h: 440, from: -0.2, to: 2 * PI + 0.9, oszt: PIO.slice(1), gorbek: [{ k: 'f', f: (x) => Math.sin(2 * x - PI / 3), szin: 'lila', from: 0, to: 2 * PI }], szint: [{ k: 'a', y: 0.5, nev: 'y = 1/2' }],
  gyok: [{ k: 'p', x: PI / 4, y: 0.5, nev: 'π/4', dx: -12 }, { k: 'q', x: 7 * PI / 12, y: 0.5, nev: '7π/12', szin: 'kek', dx: 10 }, { k: 'p', x: 5 * PI / 4, y: 0.5, nev: '' }, { k: 'q', x: 19 * PI / 12, y: 0.5, nev: '', szin: 'kek' }] });
// négy pont az egységkörön: ±π/3, ±2π/3
const NEGY = (() => { const W = 560, H = 450, cx = 280, cy = 225, R = 160, P = (f, r = 1) => [cx + r * R * Math.cos(f * PI / 180), cy - r * R * Math.sin(f * PI / 180)], n = (v) => Math.round(v * 10) / 10;
  const L = [[60, 'π/3', 'p'], [240, '4π/3', 'p'], [120, '2π/3', 'q'], [300, '−π/3', 'q']];
  const kor = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#ffffff" stroke="${A.VON}" stroke-width="5"/><path d="M${cx - R - 40} ${cy}H${cx + R + 40}M${cx} ${cy + R + 40}V${cy - R - 40}" stroke="${A.VON}" stroke-width="3"/>`;
  const pont = L.map(([f, s, k]) => { const [x, y] = P(f), [u, v] = P(f, 1.22), c = k === 'p' ? A.TON.red : A.TON.blue;
    return A.resz(k, `<path d="M${cx} ${cy}L${n(x)} ${n(y)}" stroke="${c}" stroke-width="5"/><circle cx="${n(x)}" cy="${n(y)}" r="12" fill="${c}"/>` + A.tx(n(u), n(v), s, 38, { c, halo: true }), true); }).join('');
  const [jx, jy] = P(60), v = (x, c) => `<path d="M${n(x)} ${n(jy - 14)}V${n(2 * cy - jy + 14)}" stroke="${c}" stroke-width="4" stroke-dasharray="11 9"/>`;
  return A.svg(W, H, A.resz('kor', kor) + A.resz('v', v(jx, A.TON.amber) + v(2 * cx - jx, A.TON.amber) + A.tx(n(jx + 16), cy + 24, '1/2', 30, { a: 'start', c: A.TON.amber, halo: true }) + A.tx(n(2 * cx - jx - 14), cy + 24, '−1/2', 30, { a: 'end', c: A.TON.amber, halo: true }), true) + pont, W); })();
const FI = T.graf({ w: 600, from: -0.2, to: 2 * PI + 0.9, oszt: [PIO[1], PIO[3]], gorbek: [{ k: 'f', f: (x) => 1 - Math.cos(x), szin: 'lila', from: 0, to: 2 * PI, nev: '1 − cos p', nevX: 3.9 }], lo: -0.5, hi: 2.5, h: 440, xnev: 'p', ynev: ' ',
  szint: [{ k: 'a', y: 0.5, nev: 'y = 1/2' }], gyok: [{ k: 'g', x: PI / 3, y: 0.5, nev: 'π/3' }, { k: 'g', x: 5 * PI / 3, y: 0.5, nev: '5π/3' }] });
const gN = (x) => -5.2 * Math.cos((x + 8) / 58) + 11.2;
const NAPO = { from: -8, to: 412, lo: 0, hi: 18.5, w: 860, h: 430, lepesY: 4, xnev: ' ', ynev: ' ', oszt: [[182, '182'], [365, '365']], gorbek: [{ k: 'f', f: gN, szin: 'lila', from: 1, to: 365, latszik: true }],
  szint: [{ k: 'a', y: 12, nev: '12 óra' }], resz: [{ k: 'iv', f: gN, x1: 92.06, x2: 256.36 }], koz: [{ k: 'iv', x1: 92.06, x2: 256.36 }],
  gyok: [{ k: 'g', x: 92.06, y: 12, nev: '92,06' }, { k: 'g', x: 256.36, y: 12, nev: '256,36' }], pontok: [{ k: 'o', x: 50, y: gN(50), szin: 'kek', cimke: '50. nap', fent: false }] };
const NAP = T.graf(NAPO), NAPK = T.graf({ ...NAPO, sz: 680 });
const TIZ = T.graf({ from: -12, to: 12.6, w: 1240, h: 385, lo: -1.5, hi: 1.5, oszt: [[-10, '−10'], [10, '10']], gorbek: [{ k: 'f', f: Math.sin, szin: 'lila', from: -12, to: 12 }, { k: 'e', f: (x) => x / 10, szin: 'kek', from: -12, to: 12 }],
  pontok: [-8.4232, -7.0682, -2.8523, 0, 2.8523, 7.0682, 8.4232].map((x, i) => ({ k: i === 3 ? 'n' : i > 3 ? 'j' : 'b', x, y: x / 10, szin: 'piros' })) });
const EGY = T.egyutt({ fv: 'cos', a: 0.5, aNev: '1/2', gyok: [[60, 'π/3'], [300, '5π/3']], iv: [[60, 300, 1, 1]], H: 365, nevX: 22 });

module.exports = {
  id: 'erettsegi_12_4_emelt_trig_egyenletek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 12. Trigonometria',
  lesson: 'Trigonometrikus egyenletek – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most öt emelt szintű érettségi feladat jön trigonometrikus egyenletekre, 33 pontért, és két gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Hány megoldása van a szinusz x egyenlő x tized egyenletnek a valós számok halmazán? Kiszámolni nem lehet, megszámolni viszont igen!',
      show: [{ t: 'iras', text: 'sin x = x/10', at: 0.25 }, { t: 'iras', text: 'hány megoldás?', at: 0.55 }] },
    { say: 'A választ a negyedik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz összetett belső, szinusz és koszinusz négyzet együtt, integrálos egyenlet, és a nappalok hossza.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Összetett belső', szo: 'összetett' }, { html: 'sin² x és cos² x együtt', szo: 'négyzet' },
        { html: 'Integrálos egyenlet', szo: 'integrálos' }, { html: 'A nappalok hossza', szo: 'nappalok' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 12.4', title: 'Trigonometrikus egyenletek – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Összetett belső', steps: [
      KARTYA('Az első 2022 májusából, 5 pontért. Oldd meg a valós számok halmazán: egy negyedszer szinusz 2x mínusz pí per 3, mínusz egy nyolcad, egyenlő 0.',
        1, 1, '2022. május · emelt, I. rész, 1. b)', 5, `Oldja meg a valós számok halmazán az alábbi egyenletet!      ${tort(1, 4)} · sin (2x − ${tort('π', 3)}) − ${tort(1, 8)} = 0`),
      { say: 'Az ötlet: rendezd úgy, hogy csak a szinusz maradjon a bal oldalon, és a belsejét kezeld egyetlen szögként! A feladat a) része a 6.6-os emelt feladatvideóban volt.',
        show: kiemelt('amber', 'Ötlet', 'Rendezés → a zárójel egyetlen szög → + 2kπ → a végén x.') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: rendezés', steps: [
      { say: 'Hozzáadunk egy nyolcadot, és szorzunk 4-gyel: a szinusz egy ketted.', show: [GR('a', F1, 'a sin (2x − π/3) grafikonja és az y = 1/2 egyenes', 645), cs('a', { mutat: ['f', 'a'] }), lev('0', NW('1/4 · sin (2x − π/3) − 1/8')), lev('1/8', NW('1/4 · sin (2x − π/3)')), lev('1/2', 'sin (2x − π/3)')] },
      { say: 'A belső szög pí per 6, vagy 5 pí per 6, plusz 2k pí.', show: [lev('2x − π/3', 'π/6 + 2kπ', '1. eset', { uj: true }), lev('2x − π/3', '5π/6 + 2kπ', '2. eset')] },
    ] },
    // 4
    { kicker: '1. feladat', title: '1. megoldás: a két eset', steps: [
      { say: 'Az első esetben hozzáadunk pí per 3-at: 2x egyenlő pí per 2 plusz 2k pí. Osztunk 2-vel: x egyenlő pí per 4 plusz k pí.', show: [GR('a', F1, 'a sin (2x − π/3) grafikonja és az y = 1/2 egyenes', 645), cs('a', { mutat: ['f', 'a', 'p'] }), lev('2x − π/3', 'π/6 + 2kπ', '+ π/3'), lev('2x', 'π/2 + 2kπ', ': 2'), lev('x', 'π/4 + kπ', 'k ∈ ℤ')] },
      { say: 'A második esetben ugyanígy: 2x egyenlő 7 pí per 6 plusz 2k pí, tehát x egyenlő 7 pí per 12 plusz k pí.', show: [cs('a', { mutat: ['q'] }), lev('2x − π/3', '5π/6 + 2kπ', '+ π/3', { uj: true }), lev('2x', '7π/6 + 2kπ', ': 2'), lev('x', '7π/12 + kπ', 'k ∈ ℤ')] },
      { say: 'A végeredmény két sorozat.', show: telj(valasz(`x = <b>π/4 + kπ</b>   vagy   x = <b>7π/12 + kπ</b>${KZ}`)) },
      { say: 'A pontozás: a rendezés 1, a két belső szög 2, a végeredmény 2 pont. Fokban legfeljebb 4, periódus nélkül legfeljebb 3 pont jár!',
        show: telj(pontok('rendezés 1 + belső szög 2 + x 2   (fokban max. 4, periódus nélkül 3)')) },
    ] },
    // 5
    { kicker: '2. feladat', title: 'Szinusz négyzet, koszinusz négyzet', steps: [
      KARTYA('A második 2022 októberéből, 6 pontért. Oldd meg a valós számok halmazán: szinusz négyzet x egyenlő 3 koszinusz négyzet x.',
        2, 1, '2022. október · emelt, I. rész, 2. a)', 6, `Oldja meg az alábbi egyenletet a valós számok halmazán!      ${N('sin')} x = 3 ${N('cos')} x`),
      { say: 'Az ötlet: minden tag másodfokú, tehát ha koszinusz négyzettel osztunk, csak tangens marad. De előbb indokold meg, hogy a koszinusz nem 0! A b) részt, a logaritmusosat, a 6.7-es emelt feladatvideóban találod.',
        show: kiemelt('amber', 'Ötlet', `Ossz ${N('cos')} x-szel – de előbb indokold, hogy cos x ≠ 0!`) },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: osztás után tangens', steps: [
      { say: 'Ha a koszinusz x 0 lenne, a szinusz x is 0 lenne, ez lehetetlen. Oszthatunk koszinusz négyzet x-szel: tangens négyzet x egyenlő 3.', show: [GR('b', NEGY, 'négy pont az egységkörön', 560), sor('blue', '!', 'cos x = 0 esetén sin x = 0 is kellene ✗'), lev(`${N('sin')} x`, `3 ${N('cos')} x`, `: ${N('cos')} x   (≠ 0)`), lev(`${N('tg')} x`, '3', '√   (két eset)')] },
      { say: 'Gyökvonásnál két eset van. Ha tangens x gyök 3, akkor x egyenlő pí per 3 plusz k pí.', show: [cs('b', { mutat: ['p'] }), lev('tg x', '√3', '1. eset', { uj: true }), lev('x', 'π/3 + kπ', 'k ∈ ℤ')] },
      { say: 'Ha tangens x mínusz gyök 3, akkor x egyenlő mínusz pí per 3 plusz k pí.', show: [cs('b', { mutat: ['q'] }), lev('tg x', '−√3', '2. eset', { uj: true }), lev('x', '−π/3 + kπ', 'k ∈ ℤ')] },
      { say: 'Ez a megoldás.', show: telj(valasz(`x = <b>π/3 + kπ</b>   vagy   x = <b>−π/3 + kπ</b>${KZ}`)) },
      { say: 'A pontozás: az indoklás 1, a tangens négyzet 1, a két gyök 2, a megoldások 2 pont. A mínusz gyök 3-at sokan elfelejtik, az a megoldások fele!',
        show: telj(pontok(`cos x ≠ 0: 1 + ${N('tg')} x = 3: 1 + tg x = ±√3: 2 + megoldások: 2`)) },
    ] },
    // 7
    { kicker: '2. feladat', title: '2. megoldás: a másik út', steps: [
      { say: 'Van másik út is: a szinusz négyzet helyére 1 mínusz koszinusz négyzetet írsz.', show: [GR('b', NEGY, 'négy pont az egységkörön', 560), cs('b', { mutat: ['p', 'q'] }), lev(`${N('sin')} x`, `3 ${N('cos')} x`, `${N('sin')} x = 1 − ${N('cos')} x`), lev(`1 − ${N('cos')} x`, `3 ${N('cos')} x`, `+ ${N('cos')} x`)] },
      { say: 'Hozzáadunk koszinusz négyzet x-et, és osztunk 4-gyel: a koszinusz négyzet egy negyed.', show: [lev('1', `4 ${N('cos')} x`, ': 4'), lev('1/4', `${N('cos')} x`, '√   (két eset)')] },
      { say: 'A koszinusz tehát plusz-mínusz egy ketted. Ugyanaz a négy pont!', show: [cs('b', { mutat: ['v'] }), lev('±1/2', 'cos x'), jegyzet('Ugyanaz a négy pont: ±π/3 + kπ')] },
    ] },
    // 8
    { kicker: '3. feladat', title: 'Egy hasonló, konstans taggal', steps: [
      KARTYA('A harmadik 2023 májusából, 7 pontért. Oldd meg a valós számok halmazán: 4 szinusz négyzet x mínusz 16 koszinusz négyzet x egyenlő mínusz 1.',
        3, 2, '2023. május · emelt, I. rész, 1. b)', 7, `Oldja meg a valós számok halmazán az alábbi egyenletet!      4 ${N('sin')} x − 16 ${N('cos')} x = −1`),
      { say: 'Az ötlet: most van egy konstans is, ezért nem oszthatunk rögtön. Írd át mindent koszinuszra! Az a) rész logaritmusos volt, azt is a 6.7-es emelt feladatvideóban találod.',
        show: kiemelt('amber', 'Ötlet', `${N('sin')} x = 1 − ${N('cos')} x:   egyféle szögfüggvény maradjon!`) },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Behelyettesítünk: 4-szer 1 mínusz koszinusz négyzet x, mínusz 16 koszinusz négyzet x egyenlő mínusz 1. Összevonva 4 mínusz 20 koszinusz négyzet x.', show: [GR('c', NEGY, 'négy pont az egységkörön', 560), lev('−1', NW(`4 ${N('sin')} x − 16 ${N('cos')} x`)), lev('−1', NW(`4(1 − ${N('cos')} x) − 16 ${N('cos')} x`)), lev('−1', `4 − 20 ${N('cos')} x`, `+ 20 ${N('cos')} x,  + 1`)] },
      { say: 'Rendezve 20 koszinusz négyzet x egyenlő 5. Osztunk 20-szal: a koszinusz négyzet egy negyed, tehát a koszinusz egy ketted vagy mínusz egy ketted.', show: [cs('c', { mutat: ['v'] }), lev(`20 ${N('cos')} x`, '5', ': 20'), lev(`${N('cos')} x`, '1/4', '√   (két eset)')] },
      { say: 'Az egy kettedhez plusz-mínusz pí per 3, a mínusz egy kettedhez plusz-mínusz 2 pí per 3 tartozik, plusz 2k pí.', show: [cs('c', { mutat: ['p', 'q'] }), lev('cos x', '1/2', '1. eset', { uj: true }), lev('x', '±π/3 + 2kπ', 'k ∈ ℤ'), lev('cos x', '−1/2', '2. eset', { uj: true }), lev('x', '±2π/3 + 2kπ', 'k ∈ ℤ')] },
      { say: 'Ismerős? Ugyanaz a négy pont, mint az előző feladatban! Ezért rövidebben is írhatod: plusz-mínusz pí per 3 plusz k pí.', show: telj(valasz(`x = <b>±π/3 + 2kπ</b>  vagy  x = <b>±2π/3 + 2kπ</b>${KZ}`)) },
      { say: 'A pontozás: az átírás 1, a koszinusz négyzet 1, a két eset 2-2 pont, és 1 pont azért, ha leírod, hogy ekvivalens lépéseket végeztél.',
        show: telj(pontok(`átírás: 1 + ${N('cos')} x = 1/4: 1 + két eset: 2 + 2 + ekvivalencia: 1`)) },
    ] },
    // 10
    { kicker: '4. feladat', title: 'Negyedik hatványok', steps: [
      KARTYA('A negyedik, gyakorló feladat. Oldd meg a valós számok halmazán: szinusz a negyediken x mínusz koszinusz a negyediken x egyenlő egy ketted.',
        4, 2, GY, null, `Oldd meg a valós számok halmazán!      ${K('sin', 4)} x − ${K('cos', 4)} x = ${tort(1, 2)}`),
      { say: 'Az ötlet: a negyedik hatvány a négyzet négyzete, tehát a bal oldal két négyzet különbsége.', show: kiemelt('amber', 'Ötlet', `${N('a')} − ${N('b')} = (a − b)(a + b),   ahol   a = ${N('sin')} x,   b = ${N('cos')} x`) },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Szorzattá alakítva: szinusz négyzet mínusz koszinusz négyzet, szorozva szinusz négyzet plusz koszinusz négyzet. A második zárójel értéke 1!', show: [lev('1/2', `${K('sin', 4)} x − ${K('cos', 4)} x`, 'szorzattá alakítás'), lev('1/2', NW(`(${N('sin')} x − ${N('cos')} x)(${N('sin')} x + ${N('cos')} x)`)), lev('1/2', `${N('sin')} x − ${N('cos')} x`, `${N('cos')} x = 1 − ${N('sin')} x`)] },
      { say: 'A koszinusz négyzet helyére 1 mínusz szinusz négyzetet írunk: 2 szinusz négyzet x mínusz 1 egyenlő egy ketted. Hozzáadunk 1-et, és osztunk 2-vel.', show: [lev('1/2', `2 ${N('sin')} x − 1`, '+ 1'), lev('3/2', `2 ${N('sin')} x`, ': 2'), lev('3/4', `${N('sin')} x`, '√   (két eset)')] },
      { say: 'A szinusz négyzet háromnegyed, tehát a szinusz plusz vagy mínusz gyök 3 per 2.', show: lev('±√3/2', 'sin x') },
      { say: 'Négy pont a körön, és megint ugyanazok: plusz-mínusz pí per 3 plusz k pí.', show: valasz(`x = <b>±π/3 + kπ</b>${KZ}`) },
      { say: 'Ellenőrzés: pí per 3-nál a szinusz a negyediken 9 tizenhatod, a koszinusz a negyediken 1 tizenhatod. A különbség 8 tizenhatod, egy ketted.', show: ELL(`x = π/3:   ${tort(9, 16)} − ${tort(1, 16)} = ${tort(8, 16)} = ${tort(1, 2)} ✓`) },
      { say: 'A tipikus hiba: gyökvonásnál lemarad a mínusz. A szinusz négyzet háromnegyedből két szinuszérték és négy pont lesz.', show: HIBA(`${N('sin')} x = 3/4   ⟶   sin x = <b>±</b>√3/2,   nem csak √3/2!`) },
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: sin x = x/10', steps: [
      { say: 'És itt a videó eleji kérdés! Rajzoljuk közös ábrára a szinuszgörbét és az x tized egyenest!', show: [telj(A.abra('t', TIZ, 'a szinuszgörbe és az y = x/10 egyenes')), cs('t', { mutat: ['f', 'e'] })] },
      { say: 'A szinusz legfeljebb 1, az egyenes pedig 10-nél eléri az 1-et. Ezért csak mínusz 10 és 10 között lehet metszéspont.', show: sor('blue', '1', '|x/10| ≤ 1   ⟶   −10 ≤ x ≤ 10') },
      { say: 'Számoljuk meg! A 0 az egyik. Jobbra három metszéspont van: egy az első hullámon, kettő a másodikon. Balra a szimmetria miatt szintén három.', show: [cs('t', { mutat: ['n', 'j', 'b'] }), valasz('1 + 3 + 3 = <b>7</b> megoldás')] },
      { say: 'A harmadik pozitív hullám már 4 pí után, 12,6-nál kezdődik, ott az egyenes 1 fölött van. Ha a „hány megoldás” a kérdés, a rajz sokszor elég.', show: jegyzet('A következő hullám 4π ≈ 12,6-nál kezdődne: az már 10-en túl van.') },
    ] },
    // 13
    { kicker: '5. feladat', title: 'Egyenlet integrállal', steps: [
      KARTYA('Az ötödik 2025 májusából, 5 pontért. Határozd meg azokat a 0 és 2 pí közötti p értékeket, amelyekre a szinusz x integrálja 0-tól p-ig egy ketted!',
        5, 2, '2025. május · emelt, II. rész, 6. d)', 5, `Határozza meg azokat a p ∈ [0; 2π] értékeket, amelyekre   ${INT('0', 'p', 'sin x dx')} = ${tort(1, 2)}.`),
      { say: 'Az ötlet: számold ki az integrált a Newton–Leibniz-tétellel, és kapsz egy koszinuszos egyenletet. A primitív függvényről a 10.4-es emelt videó szól.', show: kiemelt('amber', 'Ötlet', 'integrálás   ⟶   egy cos p = … típusú egyenlet') },
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'A szinusz primitív függvénye a mínusz koszinusz. Behelyettesítve: mínusz koszinusz p, plusz koszinusz 0, vagyis 1 mínusz koszinusz p.', show: [GR('i', FI, 'az 1 − cos p függvény grafikonja', 640), cs('i', { mutat: ['f'] }), lev(INT('0', 'p', 'sin x dx'), NW('−cos p − (−cos 0)')), lev('', '1 − cos p')] },
      { say: 'Ez egyenlő egy kettednél. Kivonunk 1-et, és szorzunk mínusz 1-gyel: koszinusz p egyenlő egy ketted.', show: [cs('i', { mutat: ['a'] }), lev('1 − cos p', '1/2', '− 1', { uj: true }), lev('−cos p', '−1/2', '· (−1)'), lev('cos p', '1/2')] },
      { say: 'A 0-tól 2 pí-ig tartó intervallumon két megoldás van: pí per 3, és 2 pí mínusz pí per 3, vagyis 5 pí per 3.', show: [cs('i', { mutat: ['g'] }), valasz('p₁ = <b>π/3</b>,   p₂ = <b>5π/3</b>')] },
      { say: 'Miért jó az 5 pí per 3 is? Pí után a görbe az x tengely alatt van, az integrál csökkenni kezd 2-ről, és visszaér az egy kettedhez.', show: telj(sor('purple', '!', 'π után sin x &lt; 0:   az integrál 2-ről csökken, és újra eléri az 1/2-et')) },
      { say: 'A pontozás öt lépés, 1-1 pont, a két megoldás is külön-külön. A tipikus hiba: a koszinusz 0-t nullának veszik. Az 1! Másrészt itt nem kell periódus, mert a p-re intervallum adott.', show: telj(HIBA('cos 0 = <b>1</b>, nem 0!   És itt nem kell a 2kπ: p ∈ [0; 2π].')) },
    ] },
    // 15
    { kicker: '6. feladat', title: 'A nappalok hossza', steps: [
      KARTYA('A hatodik 2020 májusából való, két részlettel, összesen 10 pontért. Az 50. szélességi körön az év n-edik napján a nappal hossza órában: mínusz 5,2-szer koszinusz n plusz 8 per 58, plusz 11,2. A b) rész 3 pont: milyen hosszú a nappal az 50. napon?',
        6, 2, '2020. május · emelt, II. rész, 5. b)', 3, `Az északi félteke 50. szélességi körén egy adott napon a nappal hosszát (a napkelte és a napnyugta között eltelt időt) jó közelítéssel a következő f függvénnyel lehet modellezni:   f(n) = −5,2 cos ${tort('n + 8', 58)} + 11,2,   ahol n az adott nap sorszáma, f(n) a nappal hossza órában (1 ≤ n ≤ 365).\nb)  Számítsa ki a modell alapján, hogy az év 50. napján milyen hosszú a nappal! Válaszát óra:perc formátumban, egész percre kerekítve adja meg!`),
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: b) rész', steps: [
      { say: 'Itt a modell grafikonja: egy lefelé fordított koszinuszhullám. Januárban rövidek a nappalok, nyáron hosszúak.', show: [GR('n', NAPK, 'a nappal hossza a nap sorszámának függvényében', 720), sor('blue', '!', 'fokjel nincs   ⟶   <b>radián</b>')] },
      { say: 'Az 50. napon a koszinusz belsejében 58 per 58, vagyis 1 áll. Ez 1 radián!', show: [cs('n', { mutat: ['o'] }), lev('f(50)', NW(`−5,2 · cos ${tort('50 + 8', 58)} + 11,2`)), lev('', NW('−5,2 · cos 1 + 11,2'))] },
      { say: 'A koszinusz 1 radián 0,5403, így a nappal hossza 8,39 óra.', show: [lev('', NW('−5,2 · 0,5403 + 11,2'), null, { jel: '≈' }), lev('', '8,39 óra', null, { jel: '≈' })] },
      { say: 'A 0,39 óra nem 39 perc! 0,39-szer 60, az 23 perc. A nappal tehát 8 óra 23 perc hosszú.', show: telj(valasz('b)   0,39 · 60 ≈ 23   ⟶   <b>8:23</b>   (8 óra 23 perc)')) },
      { say: 'A pontozás: behelyettesítés, 8,39 óra, és az átváltás percre, 1-1 pont. Az útmutató a hibás kerekítésért pontot von le.', show: telj(pontok('behelyettesítés: 1 + 8,39 óra: 1 + 8:23: 1')) },
    ] },
    // 17
    { kicker: '6. feladat', title: 'A nappalok hossza: 164 nap', steps: [
      KARTYA('Jöjjön ugyanennek a feladatnak a c) része, 7 pontért. Igazold, hogy a modell szerint egy évben 164 olyan nappal van, amelyik 12 óránál hosszabb!',
        6, 3, '2020. május · emelt, II. rész, 5. c)', 7, `f(n) = −5,2 cos ${tort('n + 8', 58)} + 11,2      (1 ≤ n ≤ 365, n ∈ ℕ)\nc)  Igazolja, hogy (a modell szerint) egy évben 164 olyan nappal van, amelyik 12 óránál hosszabb!`),
      { say: 'Az ötlet: keresd meg, mikor éppen 12 óra a nappal. A két időpont között vannak a hosszabb nappalok, és azokat megszámoljuk.', show: kiemelt('amber', 'Ötlet', 'f = 12 megoldása   →   a két hely közötti <b>egész</b> napok megszámolása') },
    ] },
    // 18
    { kicker: '6. feladat', title: '6. megoldás: c) rész, az egyenlet', steps: [
      { say: 'A c) részben először azt keressük, mikor éppen 12 óra a nappal. Ezt a valós számok között oldjuk meg.', show: [GR('m', NAP, 'a nappal hossza és a 12 órás szint', 860), cs('m', { mutat: ['a'] }), sor('blue', '•', 'f(x) = 12,   x ∈ ℝ'), telj(lev(`−5,2 · cos ${tort('x + 8', 58)} + 11,2`, '12', '− 11,2'))] },
      { say: 'Kivonunk 11,2-t, és osztunk mínusz 5,2-vel: a koszinusz körülbelül mínusz 0,1538.', show: [telj(lev(`−5,2 · cos ${tort('x + 8', 58)}`, '0,8', ': (−5,2)')), telj(lev(`cos ${tort('x + 8', 58)}`, '−0,1538', null, { jel: '≈' }))] },
    ] },
    // 19
    { kicker: '6. feladat', title: '6. megoldás: c) rész, a két időpont', steps: [
      { say: 'Radián módban a gép 1,7253-at ad. Szorzunk 58-cal, és kivonunk 8-at: x körülbelül 92,06.', show: [lev(`cos ${tort('x + 8', 58)}`, '−0,1538', 'radián mód!', { jel: '≈' }), lev(tort('x + 8', 58), '1,7253', '· 58,   − 8', { jel: '≈', uj: true }), lev('x', '<b>92,06</b>', null, { jel: '≈' })] },
      { say: 'A párja 2 pí mínusz 1,7253, az 4,5579. Ugyanígy x körülbelül 256,36. Több megoldás nincs, mert a belső szög 0,16 és 6,43 között marad.', show: [lev(tort('x + 8', 58), '2π − 1,7253 ≈ 4,5579', '· 58,   − 8', { jel: '≈', uj: true }), lev('x', '<b>256,36</b>', null, { jel: '≈' })] },
      { say: 'A 6,43 nagyobb 2 pí-nél, ezért nem árt megnézni a következő kört is. De ott a legkisebb megoldás 2 pí plusz 1,7 lenne, az már bőven kívül esik.', show: telj(jegyzet('9/58 ≈ 0,16 ≤ (x + 8)/58 ≤ 373/58 ≈ 6,43:   ebben csak két megoldás van.')) },
    ] },
    // 20
    { kicker: '6. feladat', title: '6. megoldás: c) rész, a napok száma', steps: [
      { say: 'A két hely között a grafikon a 12 órás egyenes fölött van. Az n egész, ezért a 93. naptól a 256. napig hosszabb a nappal 12 óránál.', show: [GR('q', NAP, 'a 12 óránál hosszabb nappalok időszaka kiemelve', 860), cs('q', { mutat: ['a', 'g', 'iv'] }), sor('blue', '5', '92,06 &lt; n &lt; 256,36\n93 ≤ n ≤ 256')] },
      { say: 'Hány nap ez? 256 mínusz 93, plusz 1, mert mindkét szélső nap számít. Ez 164.', show: sor('purple', '6', '256 − 93 + 1 = 164') },
      { say: 'Az állítást igazoltuk.', show: telj(valasz('c)   egy évben valóban <b>164</b> nappal hosszabb 12 óránál')) },
      { say: 'Ellenőrzés a széleken: a 92. napon 11,99 óra, a 93.-on 12,08, a 256.-on 12,03, a 257.-en 11,94 óra.', show: telj(sor('green', '✓', 'f(92) ≈ 11,99;   <b>f(93) ≈ 12,08</b>;   <b>f(256) ≈ 12,03</b>;   f(257) ≈ 11,94 ✓')) },
      { say: 'A c) rész 7 pont, ebből az utolsó kettő a napok kiválasztása és a darabszám. A tipikus hiba, hogy 163 nap jön ki, mert lemarad a plusz 1. A d) rész, a görbe alatti terület, a 10.4-es témához tartozik.', show: HIBA('163? Lemaradt a + 1!') },
    ] },
    // 21
    { kicker: '7. feladat', title: 'Másodfokú egyenlőtlenség koszinusszal', steps: [
      KARTYA('A hetedik, gyakorló feladat. Oldd meg a valós számok halmazán: 2 koszinusz négyzet x plusz koszinusz x mínusz 1 kisebb vagy egyenlő 0.',
        7, 3, GY, null, `Oldd meg a valós számok halmazán!      2 ${N('cos')} x + cos x − 1 ≤ 0`),
      { say: 'Az ötlet: legyen y egyenlő koszinusz x. Először a másodfokú egyenlőtlenséget oldd meg y-ra, utána térj vissza x-re!', show: kiemelt('amber', 'Ötlet', `y = cos x:   2${N('y')} + y − 1 ≤ 0,   és közben   −1 ≤ y ≤ 1`) },
    ] },
    // 22
    { kicker: '7. feladat', title: '7. megoldás: másodfokú rész', steps: [
      { say: 'Először az egyenletet oldjuk meg: 2y négyzet plusz y mínusz 1 egyenlő 0. A megoldóképlettel mínusz 1 plusz-mínusz 3, per 4.', show: [lev(`2${N('y')} + y − 1`, '0', 'megoldóképlet'), lev('y<sub>1,2</sub>', NW(`${tort('−1 ± √(1 + 8)', 4)} = ${tort('−1 ± 3', 4)}`))] },
      { say: 'A gyökök mínusz 1 és egy ketted.', show: [lev('y<sub>1</sub>', '−1'), lev('y<sub>2</sub>', '1/2')] },
      { say: 'Felfelé nyíló parabola, tehát a két gyök között nem pozitív.', show: [sor('blue', '•', 'felfelé nyíló parabola   ⟶   a két gyök között ≤ 0'), eredmeny('−1 ≤ cos x ≤ 1/2')] },
    ] },
    // 23
    { kicker: '7. feladat', title: '7. megoldás: vissza az x-re', steps: [
      { say: 'A mínusz 1-es határ mindig teljesül. Marad: koszinusz x legfeljebb egy ketted. Az egységkörön a függőleges egyenestől balra lévő ív: pí per 3-tól 5 pí per 3-ig.', show: [telj(A.abra('w', EGY, 'egységkör és koszinuszgörbe')), cs('w', { mutat: ['f', 'a', 'p1+g1', 'p2+g2', 'iv', 'ivg'] })] },
      { say: 'Hozzáírjuk a periódust, és kész.', show: valasz(`<b>π/3 + 2kπ ≤ x ≤ 5π/3 + 2kπ</b>${KZ}`) },
      { say: 'Ellenőrzés: pí-nél 2 mínusz 1 mínusz 1, az 0, ez jó. A 0-nál 2 plusz 1 mínusz 1, az 2, ez nem jó, és nincs is benne.', show: sor('green', '✓', 'Ellenőrzés: x = π:   2 − 1 − 1 = 0 ✓      x = 0:   2 &gt; 0, nincs benne ✓') },
    ] },
    // 24
    { kicker: 'Vizsgatipp', title: 'Mire figyelj emelt szinten?', steps: [
      { say: 'Szedjük össze! Kétféle szögfüggvény: írd át egyfélére a négyzetes azonossággal, vagy ossz, és térj át tangensre.', show: sor('blue', '1', `${N('sin')} x és ${N('cos')} x együtt   ⟶   azonosság, vagy osztás ${N('cos')} x-szel (indokolva)`) },
      { say: 'Gyökvonásnál mindig plusz-mínusz.', show: sor('purple', '2', `${N('cos')} x = 1/4   ⟶   cos x = <b>±</b>1/2`) },
      { say: 'A megoldást radiánban add meg, periódussal, és írd oda, hogy k egész szám.', show: sor('green', '3', 'radián,   + 2kπ vagy + kπ,   és   <b>k ∈ ℤ</b>') },
      { say: 'Modellnél, ha nincs fokjel, állítsd a gépet radiánra!', show: sor('amber', '4', 'nincs fokjel   ⟶   a számológép <b>radián</b> módban') },
      { say: 'Két hivatalos feladat más videóban van: a 2024. októberi abszolút értékes egyenlet a 6.5-ös emelt feladatvideóban, a 2026. októberi pedig a 12.5-ösben, mert ahhoz kétszeres szög képlete is kell.',
        show: jegyzet('További gyakorlásra:   2024. október, 3. a)  (6.5)   ·   2026. október, 1. b)  (12.5)') },
    ] },
    // 25
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: öt érettségi feladat, 33 pont, és két gyakorló feladat! Jöjjön a házi kihívás. Az a) rész: abszolút érték 2 koszinusz x mínusz 1, egyenlő 1. A b) rész: hány megoldása van a szinusz x egyenlő tízes alapú logaritmus x egyenletnek?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'a)  Oldd meg a valós számok halmazán!      |2 cos x − 1| = 1\nb)  Hány megoldása van a   sin x = lg x   egyenletnek?' } },
      { say: 'Segítség: az a) részben két eset van. A b) részben rajzolj, és gondold meg, meddig lehet a logaritmus legfeljebb 1!', show: jegyzet('Tipp: a) két eset: +1 és −1      b) lg x ≤ 1, ha x ≤ 10; rajzolj!') },
      { say: 'Írd meg a megoldásodat kommentben! A következő videóban az addíciós tételek jönnek. Ügyes voltál, szia!', show: eredmeny('Megvan a trigonometrikus egyenletek trükktára! 💪') },
    ] },
  ],
};
