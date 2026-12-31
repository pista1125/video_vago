// Érettségi · Emelt szint · 12. Trigonometria · 12.2 Egységkör, ívmérték · EMELT SZINTŰ FELADATMEGOLDÁS
// Egy hivatalos (OH) emelt szintű feladat: 2020. máj. 5. a) (2 p) – a b)–d) része a 12.4-é; mellette hét saját, érettségi szintű gyakorló feladat
// és a házi kihívás. Más videóban már szerepel (csak visszautalás): 2021. máj. 5. b) – 8.4 emelt feladatmegoldó; 2022. okt. 4. a) – 8.1 emelt feladatmegoldó;
// 2022. okt. 2. a), 2023. máj. 1. b) – 12.4. Az emelt tananyag példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 24. Ábrák: ../abrak122.js; körcikk: 11.4 abrak114.js (rajz).
const { lev, indok, sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const V = require('../abrak122');
const K = require('../../../11_sikgeometria/04_kor/abrak114');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const NW = (x) => `<span style="display:inline-block;width:0;white-space:nowrap">${x}</span>`;   // a jobb oldal ne törjön két sorba
const S2 = 'sin<sup>2</sup> α', C2 = 'cos<sup>2</sup> α', S4 = 'sin<sup>4</sup> α', C4 = 'cos<sup>4</sup> α';
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const g = V.ek(), gk = V.ek({ W: 600, H: 490, R: 182 }), p = K.polar, O = [0, 0], RAD = V.RAD;

// ---- 1. feladat: 9/58 radián ----
const f1 = 9 / 58 / RAD, gn = V.ek({ W: 600, H: 420, R: 460, cx: 70, cy: 300, ivR: 170 });
const F1 = A.svg(600, 420, V.kartya(600, 420) + V.vonal([30, 300], [585, 300], '#8a94ad', 3) + gn.ivresz('k', -12, 34, { szin: 'szurke', w: 5, lathato: true })
  + gn.pont('a', f1, '', { iv: true }) + gn.pont('a', 0, '') + gn.ivresz('iv', 0, f1, { szin: 'green', w: 13 }) + gn.tx('iv', 0.9, 0.08, 'i = 9', { szin: 'green', m: 36, d: [-30, 0] })
  + gn.tx('r', 0.5, 0, 'r = 58', { szin: 'blue', m: 36, d: [0, 32], lathato: true }) + gn.tx('fok', 0.28, 0.17, '9/58 rad ≈ 8,89°', { szin: 'amber', m: 36, d: [30, -10] }));
// ---- 2. feladat: 17π/6, −11π/3, −9π/4 ----
const a2 = g.forgas('a', 0, 510, 17);
const F2 = g.svg([a2.html, g.felirat('f', 510, { p: '150°', s: '1/2', m: 32 }), g.allas('p2', 60, { nev: '60°', szin: 'blue' }), g.allas('p3', -45, { nev: '−45°', szin: 'purple' })]);
// ---- a fejtörő: sin 1, sin 2, sin 3 ----
const FJ = g.svg([1, 2, 3].map((x) => g.pont('p' + x, x / RAD, x + ' rad', { szin: ['green', 'purple', 'amber'][x - 1] }) + g.szak('p' + x, [Math.cos(x), 0], [Math.cos(x), Math.sin(x)], { szin: 'red', w: 10 }))
  .concat([g.pont('d', 90, 'π/2', { szin: 'szurke', dn: [36, 0] })]), { egy: false, xy: false });
// ---- 4. feladat (3.): a redukált szögek α = 35°-ra ----
const F3 = g.svg([g.pont('p0', 35, 'α', { lathato: true, iv: true }), g.pont('p1', 235, '270° − α', { szin: 'blue', dn: [-6, 12], m: 30 }), g.pont('p2', 215, '180° + α', { szin: 'green', dn: [0, -6], m: 28 }), g.pont('p3', 325, '−α', { szin: 'red' }), g.pont('p4', 125, '90° + α', { szin: 'purple', m: 30 })], { egy: false });
// ---- 4. feladat: tg α = −12/5, IV. negyed ----
const f4 = 360 - Math.atan(2.4) / RAD, a4 = gk.forgas('a', 0, f4, 11);
const F4 = gk.svg([a4.html, gk.felirat('f0', f4, { p: 'P' }), gk.felirat('f', f4, { c: '5/13', s: '−12/13', m: 30 })]);
// ---- 5. feladat: tg α + ctg α az érintőn ----
const f5 = 38, c5 = Math.cos(f5 * RAD), s5 = Math.sin(f5 * RAD), g5 = V.ek({ W: 560, H: 540, R: 190, cx: 215, cy: 335 });
const F5 = g5.svg([g5.pont('p', f5, 'P', { lathato: true, iv: true, dn: [2, -8] }), g5.szak('e', [1 / c5, 0], [c5, s5], { szin: 'purple', w: 10 }), g5.szak('e', [c5, s5], [0, 1 / s5], { szin: 'green', w: 10 }),
  g5.tx('e', (1 / c5 + c5) / 2, s5 / 2, 'tg α', { szin: 'purple', d: [14, 0], a: 'start' }), g5.tx('e', c5 / 2, (1 / s5 + s5) / 2, 'ctg α', { szin: 'green', d: [16, -14], a: 'start' }),
  g5.szak('b', [0, 0], [1 / c5, 0], { szin: 'blue', w: 9 }), g5.szak('b', [0, 0], [0, 1 / s5], { szin: 'red', w: 9 }), g5.tx('b', 0.55, 0, '1/cos α', { szin: 'blue', d: [20, 28], m: 32 }), g5.tx('b', 0, 0.85, '1/sin α', { szin: 'red', d: [-14, -100], a: 'end', m: 32 }),
  g5.tx('m', c5 * 0.6, s5 * 0.6, '1', { d: [-14, -18], m: 34, lathato: true })], { egy: false, xy: false });
// ---- 6. feladat: körcikk ----
const a6 = 1 / RAD, F6 = K.rajz({ bb: [-5.6, 5.6, -1.2, 6.6], W: 560 }, [
  { t: 'html', s: V.kartya(560, 390) }, { t: 'cikk', c: O, r: 5, t1: 90 - a6, t2: 90 + a6, fill: 'sarga', op: 0.6 },
  { t: 'szak', a: O, b: p(O, 5, 90 - a6), szin: 'blue', w: 8 }, { t: 'szak', a: O, b: p(O, 5, 90 + a6), szin: 'blue', w: 8 }, { t: 'iv', c: O, r: 5, t1: 90 - a6, t2: 90 + a6, szin: 'green', w: 10 },
  { t: 'tx', p: p(O, 2.5, 90 - a6), s: 'r', d: [16, 26], szin: 'blue', m: 40 }, { t: 'tx', p: p(O, 2.5, 90 + a6), s: 'r', d: [-16, 26], szin: 'blue', m: 40 }, { t: 'tx', p: [0, 5], s: 'i = r · α', d: [0, -34], szin: 'green', m: 40 },
  { t: 'szog', c: O, a: p(O, 5, 90 - a6), b: p(O, 5, 90 + a6), r: 56, nev: 'α', szin: 'amber' }, { t: 'pont', p: O, nev: '' }]);
// ---- 7. feladat: párok 25° és 65° ----
const F7 = g.svg([g.allas('p', 25, { lathato: true, nev: 'k°' }), g.allas('q', 65, { nev: '90° − k°', szin: 'purple', m: 30 }), g.szak('t', [0, 0], [0.98, 0.98], { szagg: true, szin: 'szurke' })], { egy: false });
// ---- 8. feladat: két pont ----
const h1 = Math.atan2(3, 4) / RAD, h2 = 180 + Math.atan2(4, 3) / RAD;
const F8 = gk.svg([gk.allas('p1', h1, { nev: '(0,8; 0,6)', szin: 'green', m: 30, dn: [-20, -20] }), gk.allas('p2', h2, { nev: '(−0,6; −0,8)', szin: 'purple', m: 30, dn: [20, 26] })]);

module.exports = {
  id: 'erettsegi_12_2_emelt_egysegkor_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 12. Trigonometria',
  lesson: 'Egységkör, ívmérték – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Nyolc emelt szintű feladat következik az egységkörről és a radiánról. Az első igazi érettségi feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Szinusz 1, szinusz 2, szinusz 3. Nincs fokjel, tehát radiánban. Melyik a legnagyobb? Vigyázz, nem a szinusz 3!',
      show: [{ t: 'iras', text: 'sin 1,  sin 2,  sin 3 – melyik a legnagyobb?', at: 0.15 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ a második feladat után megkapod. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.4 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.6 }] },
    { say: 'Lesz nappalhossz, egyszerűsítés, azonosság bizonyítása, legnagyobb területű körcikk, egy 90 tagú összeg és egy paraméteres feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Nappalhossz, nagy szögek', szo: 'nappalhossz' }, { html: 'Egyszerűsítés, bizonyítás', szo: 'egyszerűsítés' },
        { html: 'Legnagyobb területű körcikk', szo: 'körcikk' }, { html: '90 tagú összeg, paraméter', szo: '90 tagú' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 12.2', title: 'Egységkör – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A nappalok hossza', steps: [
      KARTYA('Az első 2020 májusából való, 2 pontért. Az északi félteke 50. szélességi körén a nappal hosszát egy koszinuszos függvénnyel modellezik. A koszinusz belsejében n plusz 8 per 58 áll. Ha n egyenlő 1, ez 9 ötvennyolcad. Add meg a 9 ötvennyolcad radián értékét fokban mérve!',
        1, 1, '2020. május · emelt, II. rész, 5. a)', 2, `Az északi félteke 50. szélességi körén egy adott napon a nappal hosszát (a napkelte és a napnyugta között eltelt időt) jó közelítéssel a következő f függvénnyel lehet modellezni:   f(n) = −5,2 cos((n + 8)/58) + 11,2, ahol n az adott nap sorszámát jelöli egy adott éven belül, f(n) pedig a nappal hossza órában számolva (1 ≤ n ≤ 365, n ∈ ℕ). […]\na) Ha x = 1, akkor (x + 8)/58 helyettesítési értéke 9/58. Adja meg a 9/58 radián értékét fokban mérve!`),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: átváltás fokba', steps: [
      { say: 'A hosszú szövegből most egyetlen adat kell, ez egy sima átváltás. Mit jelent 9 ötvennyolcad radián? Egy 58 egység sugarú körben a 9 egység hosszú ívhez tartozó szöget. Kicsi szög lesz.',
        show: [GR('a', F1, '58 sugarú kör íve, rajta 9 egység hosszú rész', 600), cs('a', { mutat: ['a', 'iv'] }), lev('α', `${tort('i', 'r')} = ${tort(9, 58)} rad`, `· ${tort('180°', 'π')}`)] },
      { say: 'Szorozd meg 180 per pível: 9 ötvennyolcad szorozva 180 per pí.', show: lev('α', `${tort(9, 58)} · ${tort('180°', 'π')}`) },
      { say: 'Ez körülbelül 8,89 fok.', show: [cs('a', { mutat: ['fok'] }), valasz('≈ <b>8,89°</b>')] },
      { say: 'Becsléssel ellenőrizve: 9 ötvennyolcad körülbelül 0,155, és 1 radián 57,3 fok. A szorzat 8,9 körül van.', show: ELL('0,155 · 57,3° ≈ 8,9° ✓') },
      { say: 'Ez 2 pont, fél perc alatt. A feladat többi részét, ahol a függvényt is használni kell, a 12.4-es emelt videóban oldjuk meg.', show: telj(pontok('az átváltás a helyes eredménnyel: 2 pont      (a b)–d) rész: 12.4)')) },
      { say: 'A tipikus hiba: ha a gép fok módban van, a koszinusz 9 ötvennyolcad is mást jelent. Ebben a modellben mindenhol radián mód kell!', show: telj(jegyzet('A modellben a koszinusz <b>radiánban</b> számol – állítsd át a gépet!')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Nagy szögek szorzata', steps: [
      KARTYA('A második feladat: számold ki a pontos értéket, számológép nélkül! Szinusz 17 pí hatod, szorozva koszinusz mínusz 11 pí harmaddal, szorozva tangens mínusz 9 pí negyeddel.',
        2, 2, GY, null, `Számítsd ki a pontos értéket számológép nélkül!\nsin ${tort('17π', 6)} · cos(−${tort('11π', 3)}) · tg(−${tort('9π', 4)})`),
      { say: 'Az ötlet: mindegyikből vegyél el, vagy adj hozzá annyiszor 2 pít, hogy kicsi szög maradjon!', show: sor('blue', '💡', '± 2π, ± 4π … ⟶ kis szög ⟶ negyed ⟶ előjel') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: teljes fordulatok le', steps: [
      { say: 'A 17 pí hatodból vonj le 12 pí hatodot, vagyis 2 pít! Marad 5 pí hatod, 150 fok. A szinusza egy ketted.',
        show: [GR('a', F2, 'egységkör, a sugár 510 fokot fordul'), cs('a', { mutat: [...a2.keys, 'f'], leir: 'a sugár 510 fokot fordul' }), lev(`sin ${tort('17π', 6)}`, `sin(${tort('17π', 6)} − 2π)`), lev('', `sin ${tort('5π', 6)} = <b>${tort(1, 2)}</b>`)] },
      { say: 'A mínusz 11 pí harmadhoz adj 12 pí harmadot, vagyis 4 pít! Marad pí harmad, a koszinusza egy ketted.', show: [cs('a', { mutat: ['p2'] }), lev(`cos(−${tort('11π', 3)})`, NW(`cos(−${tort('11π', 3)} + 4π)`), null, { uj: true }), lev('', `cos ${tort('π', 3)} = <b>${tort(1, 2)}</b>`)] },
      { say: 'A mínusz 9 pí negyedhez adj 2 pít! Marad mínusz pí negyed, a tangense mínusz 1.', show: [cs('a', { mutat: ['p3'] }), lev(`tg(−${tort('9π', 4)})`, NW(`tg(−${tort('9π', 4)} + 2π)`), null, { uj: true }), lev('', `tg(−${tort('π', 4)}) = <b>−1</b>`)] },
      { say: 'A szorzat: egy ketted, szorozva egy ketted, szorozva mínusz 1, az mínusz egy negyed.', show: valasz(`${tort(1, 2)} · ${tort(1, 2)} · (−1) = <b>−${tort(1, 4)}</b>`) },
      { say: 'A tipikus hiba: 17 pí hatodból csak pít vonsz le. Az fél fordulat, és a szinusz előjelet váltana!', show: telj(jegyzet('Csak <b>páros</b> számú π vonható le (a tangensnél bármennyi).')) },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: sin 1, sin 2, sin 3', steps: [
      { say: 'És itt a videó eleji kérdés! Szinusz 1, szinusz 2 vagy szinusz 3 a legnagyobb? A pí 3,14, tehát a 3 radián majdnem egy félkör. Ott a pont már alig van a tengely fölött.',
        show: [GR('a', FJ, 'egységkör, 1, 2 és 3 radián, piros magasságokkal'), cs('a', { mutat: ['p3'] }), sor('amber', '1', '3 ≈ π   ⟶   sin 3 kicsi')] },
      { say: 'A szinusz pí ketteden a legnagyobb, ez 1,57. Az a magasabb, amelyik ehhez közelebb van.', show: [cs('a', { mutat: ['d', 'p1', 'p2'] }), sor('blue', '2', `a csúcs: ${tort('π', 2)} ≈ 1,57`)] },
      { say: 'Az 1 távolsága 0,57, a 2 távolsága csak 0,43. Tehát a szinusz 2 a legnagyobb.', show: [sor('purple', '3', '1,57 − 1 = 0,57;   2 − 1,57 = <b>0,43</b>'), valasz('<b>sin 2</b> a legnagyobb')] },
      { say: 'Géppel, radián módban: 0,841, 0,909 és 0,141.', show: ELL('0,841;  <b>0,909</b>;  0,141 ✓') },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Egyszerűsítés', steps: [
      KARTYA('A harmadik feladat: egyszerűsítsd a kifejezést, és add meg, milyen alfára értelmezett! Az első tört számlálója szinusz 270 fok mínusz alfa, szorozva tangens 180 fok plusz alfa, a nevezője szinusz 360 fok mínusz alfa. Ehhez jön: koszinusz 90 fok plusz alfa, per szinusz mínusz alfa.',
        3, 2, GY, null, `Egyszerűsítsd a kifejezést, és add meg, mely α szögekre értelmezett!\nE = ${tort('sin(270° − α) · tg(180° + α)', 'sin(360° − α)')} + ${tort('cos(90° + α)', 'sin(−α)')}`),
      { say: 'Az ötlet: tényezőnként haladj, két kérdéssel! Cserél-e a név, és milyen az előjel?', show: sor('blue', '💡', '90°, 270°: név cserél;   180°, 360°: marad;   előjel a negyedből') },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: tényezőnként', steps: [
      { say: 'Szinusz 270 mínusz alfa: a név cserél, a harmadik negyedben a szinusz negatív. Mínusz koszinusz alfa.',
        show: [GR('a', F3, 'egységkör, alfa és a belőle kapott szögek'), cs('a', { mutat: ['p1'] }), sor('blue', '1', 'sin(270° − α) = <b>−cos α</b>')] },
      { say: 'Tangens 180 plusz alfa: a név marad, az előjel plusz. Tangens alfa.', show: [cs('a', { mutat: ['p2'] }), sor('green', '2', 'tg(180° + α) = <b>tg α</b>')] },
      { say: 'Szinusz 360 mínusz alfa és szinusz mínusz alfa ugyanaz: mínusz szinusz alfa.', show: [cs('a', { mutat: ['p3'] }), sor('red', '3', 'sin(360° − α) = sin(−α) = <b>−sin α</b>')] },
      { say: 'Koszinusz 90 plusz alfa: a név cserél, a második negyedben a koszinusz negatív. Mínusz szinusz alfa.', show: [cs('a', { mutat: ['p4'] }), sor('purple', '4', 'cos(90° + α) = <b>−sin α</b>')] },
      { say: 'Írd be ezeket! A koszinusz szorozva tangens az szinusz. Tehát az első tört mínusz szinusz per mínusz szinusz, az 1. A második tört is 1. Az összeg 2.', show: [telj(lev('E', `${tort('−cos α · tg α', '−sin α')} + ${tort('−sin α', '−sin α')}`, 'cos α · tg α = sin α')), telj(lev('', `${tort('−sin α', '−sin α')} + 1 = 1 + 1 = <b>2</b>`))] },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás: mikor értelmezett?', steps: [
      { say: 'Most a kikötés, az eredeti alakból! A nevezőkben szinusz van: szinusz alfa nem lehet nulla, tehát alfa nem lehet 0, 180, 360 fok, és így tovább.', show: sor('red', '1', 'nevezők: sin α ≠ 0      ⟶      α ≠ k · 180°') },
      { say: 'De van egy rejtett kikötés is! A tangens 180 plusz alfa csak akkor létezik, ha a koszinusz nem nulla. Alfa nem lehet 90, 270 fok sem.', show: sor('purple', '2', 'a tangens miatt: cos α ≠ 0      ⟶      α ≠ 90° + k · 180°') },
      { say: 'A kettő együtt: alfa nem lehet a 90 fok egész számú többszöröse.', show: valasz('E = <b>2</b>,   ha α ≠ k · 90°   (k ∈ ℤ)') },
      { say: 'Ellenőrzés egy konkrét szöggel, mondjuk 20 fokkal: a gép 2-t ad. Egy ilyen próba minden egyszerűsítésnél megéri.', show: ELL('α = 20°:   E = 2 ✓      (egy konkrét szög mindig jó próba)') },
      { say: 'A tipikus hiba: csak a nevezőket nézed. A tangens is tartalmaz nevezőt, a koszinuszt!', show: jegyzet(`A tg-ben is van nevező:   tg α = ${tort('sin α', 'cos α')}`) },
    ] },
    // 10
    { kicker: '4. feladat', title: 'Tangensből a többi', steps: [
      KARTYA('A negyedik feladat. Tangens alfa egyenlő mínusz 12 ötöd, és alfa 3 pí ketted és 2 pí között van. Add meg a koszinuszának és a szinuszának a pontos értékét! Mennyi alfa radiánban, három tizedesjegyre kerekítve?',
        4, 2, GY, null, `Tudjuk, hogy tg α = −${tort(12, 5)} és ${tort('3π', 2)} &lt; α &lt; 2π.\na) Add meg cos α és sin α pontos értékét!\nb) Add meg α értékét radiánban, három tizedesjegyre kerekítve!`),
      { say: 'Az ötlet: a koszinusz négyzete 1 per 1 plusz tangens négyzet. A negyedik negyedben a koszinusz pozitív.', show: sor('blue', '💡', `${C2} = ${tort(1, '1 + tg<sup>2</sup> α')},      IV. negyed: cos α &gt; 0,   sin α &lt; 0`) },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: 5, 12, 13', steps: [
      { say: 'A sugár a negyedik negyedbe fordul: jobbra és lent vagyunk.', show: [GR('a', F4, 'egységkör, a sugár a negyedik negyedben', 600), cs('a', { mutat: [...a4.keys, 'f0'], leir: 'a sugár a negyedik negyedbe fordul' }), sor('blue', '•', 'IV. negyed: cos α &gt; 0,   sin α &lt; 0')] },
      { say: 'A koszinusz négyzete 1 per 1 plusz 144 huszonötöd. A nevező 169 huszonötöd, tehát a koszinusz négyzete 25 per 169. Gyököt vonunk: a koszinusz 5 tizenharmad.', show: [lev(C2, `1 : (1 + ${tort(144, 25)})`), lev(C2, `1 : ${tort(169, 25)} = ${tort(25, 169)}`, '√   (cos α &gt; 0)'), lev('cos α', `<b>${tort(5, 13)}</b>`)] },
      { say: 'A szinusz a tangens szorozva a koszinusszal: mínusz 12 tizenharmad.', show: [cs('a', { mutat: ['f'] }), lev('sin α', 'tg α · cos α', null, { uj: true }), lev('sin α', NW(`−${tort(12, 5)} · ${tort(5, 13)} = <b>−${tort(12, 13)}</b>`))] },
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás: a szög radiánban', steps: [
      { say: 'A gép a tangens mínusz 2,4-ből mínusz 1,176-ot ad vissza. Ez jó irány, de nincs a megadott tartományban.', show: [GR('a', F4, 'egységkör, a sugár a negyedik negyedben', 600), cs('a', { mutat: [...a4.keys, 'f0', 'f'] }), lev('tg α', '−2,4', 'visszakeresés'), lev('α′', '−1,176', '+ 2π', { jel: '≈' })] },
      { say: 'Adj hozzá 2 pít: 5,107. Ez már 3 pí ketted és 2 pí között van.', show: [lev('α', NW('−1,176 + 6,283'), null, { jel: '≈' }), lev('α', '<b>5,107</b>', null, { jel: '≈' })] },
      { say: 'Tehát alfa körülbelül 5,107 radián. Ez 292,6 fok, tényleg a negyedik negyed.', show: telj(valasz(`cos α = ${tort(5, 13)},   sin α = −${tort(12, 13)},   α ≈ <b>5,107</b> rad  (≈ 292,6°)`)) },
    ] },
    // 13
    { kicker: '5. feladat', title: 'Azonosság és alkalmazása', steps: [
      KARTYA('Az ötödik feladat. Az a) részben igazold, hogy ha alfa hegyesszög, akkor tangens alfa plusz kotangens alfa egyenlő 1 per szinusz alfa szorozva koszinusz alfa! A b) részben tudjuk, hogy ez az összeg 4. Mennyi szinusz a negyediken plusz koszinusz a negyediken?',
        5, 2, GY, null, `Legyen α hegyesszög.\na) Igazold, hogy  tg α + ctg α = ${tort(1, 'sin α · cos α')}!\nb) Tudjuk, hogy tg α + ctg α = 4. Mennyi  ${S4} + ${C4}  értéke?`),
      { say: 'Az ötlet: írj mindent szinuszra és koszinuszra! A b) részben a négyzetösszeg négyzetéből indulj ki.', show: sor('blue', '💡', `minden: sin és cos;      b) ${N(`(${S2} + ${C2})`)} = 1`) },
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: a) bizonyítás', steps: [
      { say: 'Írd át mindkettőt, és hozz közös nevezőre! A számlálóban szinusz négyzet plusz koszinusz négyzet lesz, az 1. Készen is vagyunk, mert hegyesszögnél egyik nevező sem nulla.',
        show: [GR('a', F5, 'egységkör, a P pontbeli érintő a tengelyek között', 560), lev('tg α + ctg α', `${tort('sin α', 'cos α')} + ${tort('cos α', 'sin α')}`, 'közös nevező'), lev('', tort(`${S2} + ${C2}`, 'sin α · cos α')), lev('', tort(1, 'sin α · cos α'))] },
      { say: 'De ez az ábrán is látszik! A P pontbeli érintőnek a tengelyek közé eső darabja két részből áll: tangens alfa és kotangens alfa.', show: [cs('a', { mutat: ['e'] }), sor('purple', '•', 'az érintő két darabja: <b>tg α</b> és <b>ctg α</b>')] },
      { say: 'A nagy derékszögű háromszög befogói 1 per koszinusz és 1 per szinusz. Számold ki a területét kétféleképpen: az átfogóhoz tartozó magasság a sugár, vagyis 1.', show: [cs('a', { mutat: ['b'] }), lev('2T', '(tg α + ctg α) · 1', 'átfogó · magasság'), lev('2T', `${tort(1, 'cos α')} · ${tort(1, 'sin α')}`, 'befogó · befogó')] },
      { say: 'Ugyanazt kaptuk. Vizsgán elég az első átalakítás, de így már nem csak betűk vannak előtted.', show: jegyzet('Vizsgán az első átalakítás elég – az ábra a megértésért van.') },
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás: b) a negyedik hatványok', steps: [
      { say: 'Az a) rész miatt 1 per a szinusz és a koszinusz szorzata egyenlő 4. Vegyük mindkét oldal reciprokát: a szorzat egy negyed.', show: [lev(tort(1, 'sin α · cos α'), '4', 'reciprok'), lev('sin α · cos α', tort(1, 4))] },
      { say: 'Emeld négyzetre az alapösszefüggést! Szinusz a negyediken, plusz 2-szer szinusz négyzet koszinusz négyzet, plusz koszinusz a negyediken egyenlő 1.', show: [lev('1', N(`(${S2} + ${C2})`), 'kifejtés', { uj: true }), lev('1', NW(`${S4} + 2 ${S2} · ${C2} + ${C4}`), `− 2 ${S2} · ${C2}`)] },
      { say: 'A kétszeres szorzatot kivonjuk. A szinusz szorozva koszinusz négyzete egy tizenhatod, a kétszerese egy nyolcad. Ezt vonjuk le 1-ből.', show: [lev(`${S4} + ${C4}`, `1 − 2 · ${N('(sin α · cos α)')}`), lev('', `1 − 2 · ${tort(1, 16)} = 1 − ${tort(1, 8)}`)] },
      { say: 'Az eredmény 7 nyolcad.', show: valasz(`${S4} + ${C4} = <b>${tort(7, 8)}</b>`) },
      { say: 'Alfát nem kellett kiszámolni. Egyébként 15 fok az egyik megoldás, azzal géppel ellenőrizheted: 0,875.', show: ELL('α = 15°:   tg α + ctg α = 4,      a negyedik hatványok összege 0,875 ✓') },
    ] },
    // 16
    { kicker: '6. feladat', title: 'A legnagyobb körcikk', steps: [
      KARTYA('A hatodik feladat. Egy 20 centis drótból körcikk alakú keretet hajlítunk: két sugár és egy körív. Mekkora középponti szögnél lesz a körcikk területe a legnagyobb, és mekkora ez a terület?',
        6, 3, GY, null, 'Egy 20 cm hosszú drótból körcikk alakú keretet hajlítunk (két sugár és egy körív).\nHány radián legyen a középponti szög, hogy a körcikk területe a lehető legnagyobb legyen? Mekkora ez a legnagyobb terület?'),
      { say: 'Az ötlet: radiánban az ív r-szer alfa, a terület r négyzet alfa per 2. A kerületből fejezd ki az ívet, és a terület csak r-től függ majd!', show: sor('blue', '💡', `K = 2r + i,      T = ${tort('r · i', 2)}      (i = r · α)`) },
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás: másodfokú kifejezés', steps: [
      { say: 'A drót hossza: két sugár plusz az ív, összesen 20. Kivonunk 2r-et: az ív 20 mínusz 2r.', show: [GR('a', F6, 'körcikk, két sugár és egy ív', 560), lev('2r + i', '20', '− 2r'), lev('i', '20 − 2r')] },
      { say: 'A terület r-szer i per 2. Az i helyére 20 mínusz 2r-et írunk, és egyszerűsítünk 2-vel: 10r mínusz r négyzet.', show: [lev('T', tort('r · i', 2), 'i = 20 − 2r', { uj: true }), lev('T', tort('r(20 − 2r)', 2)), lev('T', `10r − ${N('r')}`)] },
    ] },
    // 18
    { kicker: '6. feladat', title: '6. megoldás: a legnagyobb terület', steps: [
      { say: 'Teljes négyzetté alakítjuk: kiemelünk mínusz 1-et, a zárójelben r mínusz 5 a négyzeten mínusz 25 lesz. Tehát a terület 25 mínusz r mínusz 5 a négyzeten.', show: [lev('T', `−(${N('r')} − 10r)`, 'teljes négyzet'), lev('T', `−(${N('(r − 5)')} − 25)`), lev('T', `25 − ${N('(r − 5)')}`)] },
      { say: 'Egy négyzetet vonunk le 25-ből, ezért a legnagyobb érték 25, ha r egyenlő 5.', show: lev('T', '<b>25</b>', 'egyenlő, ha r = 5', { jel: '≤' }) },
      { say: 'Ekkor az ív 20 mínusz 10, vagyis 10 centi. A szög az ív per sugár, 10 per 5, vagyis pontosan 2 radián!', show: [lev('i', '20 − 2 · 5 = 10', null, { uj: true }), lev('α', `${tort('i', 'r')} = ${tort(10, 5)} = <b>2 rad</b>`)] },
      { say: 'Tehát 2 radiánnál, körülbelül 114,6 foknál a legnagyobb a terület: 25 négyzetcenti. A 2 kisebb 2 pínél, ezért ilyen körcikk létezik.', show: telj(valasz('α = <b>2 rad</b> (≈ 114,6°),   T<sub>max</sub> = <b>25 cm²</b>')) },
      { say: 'Fokban számolva csúnya törtek jönnének. Ezért szeretjük a radiánt!', show: telj(jegyzet('Radiánban nincs π és 360 a képletben – ezért ilyen rövid.')) },
    ] },
    // 19
    { kicker: '7. feladat', title: 'Egy 90 tagú összeg', steps: [
      KARTYA('A hetedik feladat. Mennyi a pontos értéke ennek az összegnek: szinusz négyzet 1 fok, plusz szinusz négyzet 2 fok, és így tovább, plusz szinusz négyzet 90 fok?',
        7, 3, GY, null, 'Mennyi a pontos értéke?\nsin<sup>2</sup> 1° + sin<sup>2</sup> 2° + sin<sup>2</sup> 3° + … + sin<sup>2</sup> 89° + sin<sup>2</sup> 90°'),
      { say: 'Az ötlet: keress párokat! Most a négyzetek miatt nem az ellentettek kellenek, hanem olyan párok, amelyek összege 1.', show: sor('blue', '💡', 'párok, amelyek összege 1:   sin<sup>2</sup> + cos<sup>2</sup>') },
    ] },
    // 20
    { kicker: '7. feladat', title: '7. megoldás: pótszögek párban', steps: [
      { say: 'Tükrözd a k fokos pontot a 45 fokos egyenesre! A 90 mínusz k fokos pontot kapod, a piros és a kék szakasz helyet cserél.', show: [GR('a', F7, 'egységkör, a k fokos és a 90 mínusz k fokos pont'), cs('a', { mutat: ['t', 'q'] }), sor('purple', '1', 'sin(90° − k°) = cos k°')] },
      { say: 'Ezért a szinusz négyzet k fok és a szinusz négyzet 90 mínusz k fok összege 1.', show: sor('blue', '2', 'sin<sup>2</sup> k° + sin<sup>2</sup>(90° − k°) = <b>1</b>') },
      { say: 'Az 1 foktól 44 fokig mindegyiknek van párja 46 és 89 fok között. Ez 44 pár, összesen 44.', show: sor('green', '3', '(1; 89), (2; 88), …, (44; 46):   44 pár = 44') },
      { say: 'Kimaradt a 45 fok, a négyzete egy ketted, és a 90 fok, a négyzete 1.', show: sor('amber', '4', `sin<sup>2</sup> 45° = ${tort(1, 2)},   sin<sup>2</sup> 90° = 1`) },
      { say: 'Összesen 44 plusz egy ketted plusz 1, az 45 és fél.', show: valasz(`44 + ${tort(1, 2)} + 1 = <b>45,5</b>`) },
      { say: 'A tipikus hiba: 45 párt számolsz, vagy elfelejted a 45 fokot. Mindig nézd meg, mi marad középen és a szélén!', show: telj(jegyzet('Mi marad pár nélkül? A <b>középső</b> (45°) és a <b>szélső</b> (90°)!')) },
    ] },
    // 21
    { kicker: '8. feladat', title: 'Van-e ilyen szög?', steps: [
      KARTYA('A nyolcadik feladat. Mely p valós számokra létezik olyan alfa szög, amelyre szinusz alfa egyenlő p ötöd, és koszinusz alfa egyenlő p plusz 1 ötöd? Add meg a hozzájuk tartozó szögeket is 0 és 360 fok között, tized fokra kerekítve!',
        8, 3, GY, null, `Mely p valós számokra létezik olyan α szög, amelyre\nsin α = ${tort('p', 5)}   és   cos α = ${tort('p + 1', 5)} ?\nAdd meg a hozzájuk tartozó α szögeket is a [0°; 360°[ intervallumon, tized fokra kerekítve!`),
      { say: 'Az ötlet: egy x; y számpár akkor és csak akkor koszinusz és szinusz, ha a pont rajta van az egységkörön.', show: sor('blue', '💡', `létezik α   ⟺   ${S2} + ${C2} = 1`) },
    ] },
    // 22
    { kicker: '8. feladat', title: '8. megoldás: rajta van-e a körön?', steps: [
      { say: 'Írd be az alapösszefüggésbe, és szorozz 25-tel: p négyzet plusz p plusz 1 a négyzeten, egyenlő 25.', show: [lev(`${N(`(${tort('p', 5)})`)} + ${N(`(${tort('p + 1', 5)})`)}`, '1', '· 25'), lev(`${N('p')} + ${N('(p + 1)')}`, '25', 'zárójelbontás,  − 25')] },
      { say: 'Felbontjuk a zárójelet, és kivonunk 25-öt: 2 p négyzet plusz 2p mínusz 24 egyenlő 0. Osztunk 2-vel: p négyzet plusz p mínusz 12 egyenlő 0.', show: [lev(`2${N('p')} + 2p − 24`, '0', ': 2'), lev(`${N('p')} + p − 12`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképlettel: mínusz 1 plusz-mínusz gyök 1 plusz 48, per 2. A gyök 49 az 7.', show: lev('p<sub>1,2</sub>', `${tort('−1 ± √(1 + 48)', 2)} = ${tort('−1 ± 7', 2)}`) },
      { say: 'Az egyik gyök 3, a másik mínusz 4.', show: [lev('p<sub>1</sub>', '3'), lev('p<sub>2</sub>', '−4')] },
    ] },
    // 23
    { kicker: '8. feladat', title: '8. megoldás: a két szög', steps: [
      { say: 'Ha p egyenlő 3: a szinusz 0,6, a koszinusz 0,8. Első negyed, alfa körülbelül 36,9 fok.', show: [GR('a', F8, 'egységkör a két megfelelő ponttal', 600), cs('a', { mutat: ['p1'] }), sor('green', '1', 'p = 3:   (0,8; 0,6),   α ≈ <b>36,9°</b>')] },
      { say: 'Ha p egyenlő mínusz 4: a szinusz mínusz 0,8, a koszinusz mínusz 0,6. Harmadik negyed, alfa körülbelül 233,1 fok.', show: [cs('a', { mutat: ['p2'] }), sor('purple', '2', 'p = −4:   (−0,6; −0,8),   α ≈ <b>233,1°</b>')] },
      { say: 'Mindkét p megfelel, és mindkettőhöz pontosan egy szög tartozik egy fordulaton belül.', show: telj(valasz('p = <b>3</b> (α ≈ 36,9°)   vagy   p = <b>−4</b> (α ≈ 233,1°)')) },
      { say: 'A tipikus hiba: csak azt nézed meg, hogy mindkettő mínusz 1 és 1 között van. Az kevés! Például p egyenlő 0-nál is teljesül, mégsincs ilyen szög.', show: telj(jegyzet(`p = 0:  sin α = 0, cos α = ${tort(1, 5)} külön-külön jó, <b>együtt</b> lehetetlen!`)) },
    ] },
    // 24
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, nyolc feladat! Teljes fordulatok le, negyed, előjel, és a kikötés az eredeti alakból: ez a négy lépés vitt végig.', show: sor('blue', '✓', 'fordulatok le ⟶ negyed ⟶ előjel ⟶ kikötés az eredeti alakból') },
      { say: 'További hivatalos feladatok: a 2021 májusi ötödik b) részét a 8.4-es, a 2022 októberi negyedik a) részét a 8.1-es emelt feladatvideóban oldottuk meg. Az egyenletek a 12.4-ben jönnek.',
        show: sor('green', '📌', '2021. máj. 5. b): 8.4;   2022. okt. 4. a): 8.1;   egyenletek: 12.4') },
      { say: 'Jöjjön a házi kihívás! Mennyi a tangens 1 fok, szorozva tangens 2 fok, és így tovább, egészen tangens 89 fokig?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Mennyi a pontos értéke?   tg 1° · tg 2° · tg 3° · … · tg 88° · tg 89°' } },
      { say: 'Segítség: párosíts megint! Mennyi a tangens k fok szorozva tangens 90 mínusz k fok?', show: jegyzet('Tipp: tg(90° − k°) = ctg k°,   és mi marad középen?') },
      { say: 'A következő videóban a szinusztétel és a koszinusztétel jön, bizonyítással együtt. Szia!', show: eredmeny('Megvan az egységkör emelt szinten is! 💪') },
    ] },
  ],
};
