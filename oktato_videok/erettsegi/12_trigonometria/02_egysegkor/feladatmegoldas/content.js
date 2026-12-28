// Érettségi · 12. Trigonometria · 12.2 Egységkör, ívmérték · FELADATMEGOLDÁS (középszint)
// Középszinten 2020–2026 között nem volt olyan hivatalos feladat, amelynek ez a fő témája, ezért kilenc saját, érettségi szintű gyakorló feladat van itt
// és a házi kihívás. Csak visszautalás: 2021. máj. 11. (eltolt szinuszfüggvény helyettesítési értéke) – 12.4.
// A 6. feladat a fejtörő (Eratoszthenész és a Föld sugara). A tananyag példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../abrak122.js; hinta, Föld: 11.4 abrak114.js (rajz).
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, feladat, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const V = require('../abrak122');
const K = require('../../../11_sikgeometria/04_kor/abrak114');

const telj = (e) => ({ ...e, teljes: true });
const EGY = (s) => `<span style="display:inline-block;width:0;white-space:nowrap">${s}</span>`;   // hosszú jobb oldal egy sorban, az egyenlőségjelek maradnak egymás alatt
const N = (x) => `${x}<sup>2</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const KARTYA = (say, n, szint, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, 'Gyakorló feladat', null, html)), telj(SZUNET().show)] });
const g = V.ek(), gk = V.ek({ W: 600, H: 490, R: 182 }), p = K.polar, O = [0, 0];

// ---- 1. feladat ----
const F1 = g.svg([g.pont('p1', 240, '240°', { szin: 'blue', iv: true, ivszin: 'blue' }), g.pont('p2', 22.5, '22,5°', { szin: 'green' }), g.pont('p3', 100, '100°', { szin: 'purple', dn: [-36, 6] }), g.pont('p4', 330, '330°', { szin: 'red' })]);
// ---- 2. feladat: P(−0,8; 0,6) ----
const f2 = Math.acos(-0.8) / V.RAD, a2 = gk.forgas('a', 0, f2, 11);
const F2 = gk.svg([gk.pont('q0', f2, '', { lathato: true }), a2.html, gk.tx('q', -0.8, 0.6, 'P(−0,8; 0,6)', { lathato: true, d: [-44, -38], m: 32 }), gk.felirat('f', f2, { a: 'α', c: '−0,8', s: '0,6', m: 32 })]);
// ---- 3. feladat: igaz-hamis ----
const F3 = g.svg([g.allas('s', 200, { nev: '200°', szin: 'ink' }), g.allas('k1', 40, { nev: '40°', szin: 'ink' }), g.allas('k2', 140, { nev: '140°', szin: 'purple' }), g.szak('m', [-1.12, 1.2], [1.12, 1.2], { szagg: true, szin: 'amber', w: 5 }), g.tx('m', -0.62, 1.2, '1,2', { szin: 'amber', d: [0, -22], m: 32 })], { egy: false });
// ---- 4. feladat ----
const F4 = g.svg([g.allas('p1', 150, { nev: '150°', szin: 'red' }), g.allas('p2', 120, { nev: '120°', szin: 'blue' }), g.pont('p3', 225, '225°', { szin: 'purple' }), g.pont('p4', 240, '240°', { szin: 'green', dn: [-4, 12] }), g.pont('p5', 330, '330°', { szin: 'amber' })]);
// ---- 5. feladat: hinta (kötél 2,5 m, ív 2 m = 0,8 rad) ----
const fel = 0.4 / V.RAD, H1 = p(O, 2.5, 270 - fel), H2 = p(O, 2.5, 270 + fel);
const F5 = K.rajz({ bb: [-1.75, 1.75, -3.05, 0.35], W: 520 }, [
  { t: 'html', s: V.kartya(520, 505) }, { t: 'szak', a: [-1.3, 0], b: [1.3, 0], szin: '#7a5a2a', w: 12 },
  { k: 'cikk', r: true, t: 'cikk', c: O, r: 2.5, t1: 270 - fel, t2: 270 + fel, fill: 'sarga', op: 0.6 },
  { t: 'szak', a: O, b: H1, szin: 'blue', w: 6 }, { t: 'szak', a: O, b: H2, szin: 'blue', w: 6 }, { t: 'pont', p: O, nev: '' },
  { t: 'tx', p: p(O, 1.3, 270 - fel), s: '2,5 m', d: [-66, 0], szin: 'blue' },
  { k: 'iv', r: true, t: 'iv', c: O, r: 2.5, t1: 270 - fel, t2: 270 + fel, szin: 'green', w: 11 }, { k: 'iv', r: true, t: 'tx', p: [0, -2.5], s: 'i = 2 m', d: [0, 38], szin: 'green' },
  { k: 'a', r: true, t: 'szog', c: O, a: H1, b: H2, r: 74, nev: 'α', szin: 'amber' }, { t: 'pont', p: H1, nev: '', szin: 'ink', pr: 13 }, { t: 'pont', p: H2, nev: '', szin: 'ink', pr: 13 },
]);
// ---- 6. feladat: a Föld (arányos ábra, 7,2°) ----
const AL = p(O, 5, 97.2), RUD = p(O, 5.75, 97.2), SY = [0, 5];
const F6 = K.rajz({ bb: [-3.1, 3.1, -0.45, 6.55], W: 500 }, [
  { t: 'html', s: V.kartya(500, 565) }, { t: 'iv', c: O, r: 5, t1: 58, t2: 122, szin: 'blue', w: 6 },
  { k: 'sug', r: true, t: 'szak', a: O, b: AL, szin: 'ink', w: 4 }, { k: 'sug', r: true, t: 'szak', a: O, b: SY, szin: 'ink', w: 4 }, { t: 'pont', p: O, nev: 'O', d: 'l' },
  { t: 'nyil', a: [0, 6.4], b: [0, 5.05], szin: 'amber', w: 4 }, { t: 'nyil', a: [RUD[0], 6.4], b: [RUD[0], 5.78], szin: 'amber', w: 4 }, { t: 'nyil', a: [0.9, 6.4], b: [0.9, 5.0], szin: 'amber', w: 4 },
  { t: 'tx', p: [1.9, 6.1], s: 'napsugarak', szin: 'amber', m: 30 },
  { t: 'szak', a: AL, b: RUD, szin: 'red', w: 8 }, { t: 'tx', p: [-1.95, 5.6], s: 'Alexandria', szin: 'red', m: 32 }, { t: 'tx', p: [1.15, 4.45], s: 'Szüéné', szin: 'green', m: 32 }, { t: 'pont', p: SY, nev: '', szin: 'green' },
  { k: 'iv', r: true, t: 'iv', c: O, r: 5, t1: 90, t2: 97.2, szin: 'green', w: 13 }, { k: 'iv', r: true, t: 'tx', p: [-1.5, 4.35], s: '800 km', szin: 'green', m: 34 },
  { k: 'sz', r: true, t: 'szog', c: O, a: AL, b: SY, r: 190, szin: 'amber' }, { k: 'sz', r: true, t: 'tx', p: [-1.05, 2.2], s: '7,2°', szin: 'amber', m: 36 }, { k: 'r', r: true, t: 'tx', p: [0.45, 1.6], s: 'r', szin: 'ink', m: 38 },
]);
// ---- 7. feladat: sin α = 7/25 ----
const f7 = 180 - Math.asin(0.28) / V.RAD, a7 = gk.forgas('a', 0, f7, 11);
const F7 = gk.svg([a7.html, gk.felirat('f0', f7, { a: 'α', p: 'P' }), gk.felirat('f', f7, { c: '−24/25', m: 32 }), gk.tx('f', -0.62, 0.3, '7/25', { szin: 'red', d: [0, -28], m: 32 })]);
// ---- 8. feladat: robotkar ----
const a8 = g.forgas('a', 0, 130, 10), b8 = g.forgas('b', 130, 220, 10, { elso: false });
const F8 = g.svg([a8.html, g.felirat('f1', 130, { a: '130°', ar: 36, p: 'P', c: 'x', s: 'y' }), b8.html, g.felirat('f2', 220, { p: 'Q', c: 'x', s: 'y' }), g.tx('r', 1, 0, '50', { d: [30, 26], m: 32, szin: 'szurke', lathato: true })], { egy: false });
// ---- 9. feladat: sorbarendezés ----
const F9 = g.svg([g.allas('c', 160, { nev: '160°', szin: 'blue', vet: false }), g.szak('c', [0, 0], [Math.cos(160 * V.RAD), 0], { szin: 'blue', w: 11 }), g.pont('b', 200, '200°', { szin: 'purple' }), g.szak('b', [Math.cos(200 * V.RAD), 0], [Math.cos(200 * V.RAD), Math.sin(200 * V.RAD)], { szin: 'red', w: 10 }),
  g.pont('e', 100, '100°', { szin: 'green', dn: [-26, 0] }), g.szak('e', [Math.cos(100 * V.RAD), 0], [Math.cos(100 * V.RAD), Math.sin(100 * V.RAD)], { szin: 'red', w: 10 }),
  g.pont('d', 57.3, '1 rad', { szin: 'amber' }), g.szak('d', [Math.cos(1), 0], [Math.cos(1), Math.sin(1)], { szin: 'red', w: 10 }), g.pont('f', 1, '1°', { szin: 'ink', dn: [6, -20] })], { egy: false, xy: false });

module.exports = {
  id: 'erettsegi_12_2_egysegkor_feladatmegoldas',
  course: 'Érettségi · 12. Trigonometria',
  lesson: 'Egységkör, ívmérték – gyakorló feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted az egységkört és a radiánt. Most kilenc érettségi szintű feladaton gyakorolunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Több mint kétezer éve Eratoszthenész egy függőleges rúd árnyékából kiszámolta, mekkora a Föld. Hogyan csinálta, és mennyi jött ki?',
      show: [{ t: 'emoji', e: '🌍', at: 0.1 }, { t: 'iras', text: '7,2° és 800 km → a Föld sugara?', at: 0.5 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Ez lesz a hatodik feladat, és te is ki fogod számolni. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz átváltás, igaz-hamis kérdés, hinta, a Föld mérete, robotkar és egy trükkös sorbarendezés.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Átváltás, leolvasás', szo: 'átváltás' }, { html: 'Igaz vagy hamis?', szo: 'igaz-hamis' },
        { html: 'Hinta és a Föld mérete', szo: 'hinta' }, { html: 'Robotkar, sorbarendezés', szo: 'robotkar' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 12. Trigonometria · 12.2', title: 'Egységkör – gyakorló feladatok', steps: [] },
    // 2
    { kicker: 'Recept', title: 'Így fogj hozzá!', steps: [
      { say: 'Négy lépés, ami minden mai feladatnál segít. Először rajzolj egységkört, és jelöld be a szöget! Tíz másodperc az egész.', show: sor('blue', '1', '<b>Rajzolj</b> egységkört, és jelöld be a szöget!') },
      { say: 'Másodszor nézd meg, melyik negyedben vagy. Ebből tudod az előjelet.', show: sor('purple', '2', 'Melyik negyed? ⟶ <b>előjel</b>') },
      { say: 'Harmadszor írd fel az összefüggést: vagy visszavezeted hegyesszögre, vagy a két alapösszefüggést használod.', show: sor('green', '3', `<b>Összefüggés:</b> visszavezetés hegyesszögre, sin<sup>2</sup> α + cos<sup>2</sup> α = 1, i = r · α`) },
      { say: 'Végül számolj, és ellenőrizd géppel. Előtte nézd meg, fok vagy radián módban van-e!', show: sor('amber', '4', 'Számolj, és ellenőrizd géppel – a <b>megfelelő módban</b>!') },
      { say: 'Ez a téma önállóan ritkán szerepel a középszintű érettségin, a feladatok ezért saját, érettségi szintű gyakorlók. A szinusz- és koszinusztételnél viszont mindegyikre szükséged lesz!',
        show: jegyzet('A mai feladatok sajátok, érettségi szintűek; a módszer a 12.3-ban és a 12.4-ben is kell.') },
    ] },
    // 3
    { kicker: '1. feladat', title: 'Átváltás oda-vissza', steps: [
      KARTYA('Az első feladat bemelegítés. Az a) részben váltsd át radiánba a 240 fokot és a 22 és fél fokot! A b) részben váltsd át fokba az 5 pí kilencedet és a 11 pí hatodot!',
        1, 1, `a) Váltsd át radiánba:   240°,   22,5°!\nb) Váltsd át fokba:   ${tort('5π', 9)},   ${tort('11π', 6)}!`),
      { say: 'Az ötlet: elég egyetlen dolgot tudni. A 180 fok pí radián.', show: sor('blue', '💡', '180° = π radián') },
    ] },
    // 4
    { kicker: '1. feladat', title: '1. megoldás: minden a 180° = π-ből jön', steps: [
      { say: 'A 240 fok a 180-nak négyharmada, tehát 4 pí harmad.', show: [GR('a', F1, 'egységkör, sorban megjelenik a négy szög'), cs('a', { mutat: ['p1'] }), sor('blue', '1', `240° = ${tort(240, 180)}π = <b>${tort('4π', 3)}</b>`)] },
      { say: 'A 22 és fél fok a 180-nak pontosan a nyolcada, tehát pí nyolcad.', show: [cs('a', { mutat: ['p2'] }), sor('green', '2', `22,5° = ${tort('22,5', 180)}π = <b>${tort('π', 8)}</b>`)] },
      { say: 'Az 5 pí kilenced: a pí helyére 180 fokot írunk. 5-ször 20, az 100 fok.', show: [cs('a', { mutat: ['p3'] }), sor('purple', '3', `${tort('5π', 9)} = ${tort('5 · 180°', 9)} = 5 · 20° = <b>100°</b>`)] },
      { say: 'A 11 pí hatod: 11-szer 30, az 330 fok.', show: [cs('a', { mutat: ['p4'] }), sor('red', '4', `${tort('11π', 6)} = 11 · 30° = <b>330°</b>`)] },
      { say: 'Gyors ellenőrzés: a radián körülbelül a fok hatvanadrésze. 240 per 60 az 4, a 4 pí harmad 4,19. Jó nagyságrend!', show: jegyzet(`Becslés: 1 rad ≈ 60°.   ${tort('4π', 3)} ≈ 4,19 ✓`) },
    ] },
    // 5
    { kicker: '2. feladat', title: 'Leolvasás az egységkörről', steps: [
      KARTYA('A második feladat. Az alfa forgásszöghöz az egységkör P pontja tartozik, a koordinátái mínusz 0,8 és 0,6. Alfa 0 és 360 fok között van. Mennyi alfa koszinusza, szinusza és tangense? Hány fokos az alfa? Tized fokra kerekíts!',
        2, 1, 'Az α forgásszöghöz (0° ≤ α &lt; 360°) az egységkör P(−0,8; 0,6) pontja tartozik.\na) Add meg cos α, sin α és tg α értékét!\nb) Hány fokos az α? (Tized fokra kerekíts!)'),
      { say: 'Az ötlet: a pont két koordinátája maga a koszinusz és a szinusz. Az első kérdéshez számolni sem kell!', show: sor('blue', '💡', 'P(<b>cos α</b>; <b>sin α</b>)') },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: a koordináták a szögfüggvények', steps: [
      { say: 'Az ábrán a P pont balra és fent van, vagyis a második negyedben. Alfa tehát tompaszög.',
        show: [GR('a', F2, 'egységkör a P ponttal, a sugár odafordul', 600), cs('a', { mutat: a2.keys, leir: 'a sugár a P pontig fordul' }), sor('blue', '1', 'II. negyed ⟶ α tompaszög')] },
      { say: 'Az első koordináta a koszinusz, mínusz 0,8. A második a szinusz, 0,6.', show: [cs('a', { mutat: ['f'] }), sor('green', '2', 'cos α = <b>−0,8</b>,   sin α = <b>0,6</b>')] },
      { say: 'A tangens a hányadosuk: 0,6 osztva mínusz 0,8-del, az mínusz 0,75.', show: [lev('tg α', tort('0,6', '−0,8')), lev('tg α', '−0,75')] },
      { say: 'A szöget a koszinuszból érdemes visszakeresni, mert a gép tompaszögre is jót ad: koszinusz alfa egyenlő mínusz 0,8, ebből alfa körülbelül 143,1 fok.', show: [lev('cos α', '−0,8', 'cos⁻¹', { uj: true }), valasz('α ≈ <b>143,1°</b>')] },
      { say: 'A tipikus hiba: a szinuszból keresed vissza, és elfogadod a 36,9 fokot. Az az első negyedben van! A helyes szög 180 mínusz 36,9.',
        show: telj(jegyzet('sin⁻¹(0,6) ≈ 36,9° nem jó: az az I. negyed!   180° − 36,9° = 143,1°')) },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Igaz vagy hamis?', steps: [
      KARTYA('A harmadik feladat öt állítás. Döntsd el mindegyikről, igaz-e vagy hamis, számológép nélkül! A: a szinusz 200 fok negatív. B: a koszinusz 40 fok egyenlő a koszinusz 140 fokkal. C: a szinusz 40 fok egyenlő a szinusz 140 fokkal. D: van olyan szög, amelynek a szinusza 1,2. E: van olyan szög, amelynek a tangense 1,2.',
        3, 1, 'Döntsd el számológép nélkül, hogy igaz vagy hamis!\nA: sin 200° negatív.          B: cos 40° = cos 140°          C: sin 40° = sin 140°\nD: Van olyan szög, amelynek a szinusza 1,2.\nE: Van olyan szög, amelynek a tangense 1,2.'),
      { say: 'Az ötlet: minden állítást rajzolj be az egységkörbe!', show: sor('blue', '💡', 'rajzold be mindegyiket az egységkörbe') },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: az ábra dönt', steps: [
      { say: 'Az A állítás: a 200 fok 180 fölött van, a pont lent. A szinusz ott a magasság, tehát negatív. Ez igaz.', show: [GR('a', F3, 'egységkör, sorban megjelennek a szögek'), cs('a', { mutat: ['s'] }), igaz('A: sin 200° negatív')] },
      { say: 'A B állítás: a 40 és a 140 fok egymás tükörképe. A kék szakaszok ellentétes irányúak, a koszinuszok egymás ellentettjei. Ez hamis.', show: [cs('a', { rejt: ['s'], mutat: ['k1', 'k2'] }), hamis('B: cos 40° = cos 140°')] },
      { say: 'A C állítás: a piros szakaszok viszont egyforma magasak. Ez igaz.', show: igaz('C: sin 40° = sin 140°') },
      { say: 'A D állítás: az egységkör legmagasabb pontja 1 magasan van. Az 1,2-es vonal már nem éri el a kört. Ez hamis.', show: [cs('a', { mutat: ['m'] }), hamis('D: van szög, amelynek a szinusza 1,2')] },
      { say: 'Az E állítás: a tangens egy hányados, az bármekkora lehet. Az 50,2 fok tangense például körülbelül 1,2. Ez igaz.', show: igaz('E: van szög, amelynek a tangense 1,2') },
      { say: 'Jegyezd meg: a szinusz és a koszinusz mínusz 1 és 1 közé van zárva, a tangens nem!', show: telj(jegyzet('sin és cos: −1 és 1 között.   tg: bármilyen valós szám lehet!')) },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Pontos érték számológép nélkül', steps: [
      KARTYA('A negyedik feladat: számold ki a pontos értéket, számológép nélkül! Az a) rész: 2-ször szinusz 150 fok, mínusz koszinusz 120 fok, plusz tangens 225 fok. A b) rész: 4-szer szinusz 4 pí harmad, szorozva koszinusz 11 pí hatoddal.',
        4, 2, `Számítsd ki a pontos értéket számológép nélkül!\na)  2 · sin 150° − cos 120° + tg 225°\nb)  4 · sin ${tort('4π', 3)} · cos ${tort('11π', 6)}`),
      { say: 'Az ötlet: mindegyik szöget vezesd vissza hegyesszögre, és az előjelet olvasd le a negyedből!', show: sor('blue', '💡', 'eltérés 180°-tól vagy 360°-tól ⟶ hegyesszög;   negyed ⟶ előjel') },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: szögenként egy sor', steps: [
      { say: 'A 150 fok párja a 30 fok, a szinusz fent pozitív: egy ketted.', show: [GR('a', F4, 'egységkör, sorban megjelennek a feladat szögei'), cs('a', { mutat: ['p1'] }), sor('red', '1', `sin 150° = sin 30° = ${tort(1, 2)}`)] },
      { say: 'A 120 fok párja a 60 fok, a koszinusz balra negatív: mínusz egy ketted. A 225 fok 180 plusz 45, a harmadik negyedben a tangens pozitív: 1.', show: [cs('a', { mutat: ['p2', 'p3'] }), sor('blue', '2', `cos 120° = −${tort(1, 2)},   tg 225° = tg 45° = 1`)] },
      { say: 'Összerakva: 2-ször egy ketted, mínusz mínusz egy ketted, plusz 1. A két mínusz plusz lesz: 2 és fél.', show: sor('green', 'a', '1 − (−0,5) + 1 = <b>2,5</b>') },
      { say: 'A b) részben 4 pí harmad 240 fok, a szinusza mínusz gyök 3 per 2. A 11 pí hatod 330 fok, a koszinusza plusz gyök 3 per 2.', show: [cs('a', { rejt: ['p1', 'p2', 'p3'], mutat: ['p4', 'p5'] }), sor('green', '3', `sin 240° = −${tort('√3', 2)},   cos 330° = ${tort('√3', 2)}`)] },
      { say: 'A szorzat 4-szer mínusz háromnegyed, az mínusz 3.', show: valasz(`b) 4 · (−${tort(3, 4)}) = <b>−3</b>`) },
      { say: 'A tipikus hiba az a) részben: a mínusz mínusz egy ketted. Tedd zárójelbe a negatív értéket, mielőtt beírod!', show: telj(jegyzet('Negatív értéket <b>zárójelben</b> írj be:  1 − (−½) + 1')) },
    ] },
    // 11
    { kicker: '5. feladat', title: 'A hinta', steps: [
      KARTYA('Az ötödik feladat. Egy hinta kötele 2 és fél méter hosszú. Az ülés a két szélső helyzete között 2 méteres ívet tesz meg. Hány radián, és hány fok a kötél két szélső helyzete által bezárt szög? Mekkora területet söpör végig a kötél?',
        5, 2, 'Egy hinta kötele 2,5 m hosszú. Az ülés a két szélső helyzete között 2 m hosszú ívet tesz meg.\na) Hány radián és hány fok (tizedre kerekítve) a kötél elfordulási szöge?\nb) Mekkora területet söpör végig a kötél?'),
      { say: 'Az ötlet: a radián azt mondja meg, hány sugárnyi az ív. A sugár itt a kötél hossza.', show: sor('blue', '💡', `α = ${tort('i', 'r')},   r = a kötél hossza`) },
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: ív osztva sugárral', steps: [
      { say: 'Az ábrán a kötél két szélső helyzete és az ív. A sugár 2,5, az ív 2 méter.', show: [GR('a', F5, 'hinta a két szélső helyzetben', 520), cs('a', { mutat: ['iv', 'a'] }), sor('blue', '1', 'r = 2,5 m,   i = 2 m')] },
      { say: 'A szög az ív osztva a sugárral: 2 per 2,5, vagyis 0,8 radián.', show: [lev('α', `${tort('i', 'r')} = ${tort(2, '2,5')}`), lev('α', '0,8 rad')] },
      { say: 'Fokban: 0,8 szorozva 180 per pível, körülbelül 45,8 fok.', show: lev('α', `0,8 · ${tort('180°', 'π')} ≈ 45,8°`) },
      { say: 'A kötél egy körcikket söpör végig. A területe a sugár négyzete szorozva a szöggel, osztva 2-vel: 6,25-ször 0,8 per 2, az pontosan 2 és fél négyzetméter.',
        show: [cs('a', { mutat: ['cikk'] }), lev('T', tort(`${N('r')} · α`, 2), null, { uj: true, tone: 'amber' }), lev('T', `${tort('6,25 · 0,8', 2)} = 2,5 m²`, null, { tone: 'amber' }), valasz('α = <b>0,8 rad ≈ 45,8°</b>,   T = <b>2,5 m²</b>')] },
      { say: 'A tipikus hiba: a képletbe a 45,8-at írod be, és 143 négyzetméter jön ki. Egy hintánál ez gyanús!', show: telj(jegyzet('i = r · α és T = r²α / 2: az α itt <b>radián</b> (0,8), nem 45,8!')) },
    ] },
    // 13
    { kicker: '6. feladat', title: 'A fejtörő: mekkora a Föld?', steps: [
      KARTYA('A hatodik feladat a videó eleji fejtörő! A nyári napforduló delén Szüénében a Nap pontosan a fejünk fölött állt. Ugyanekkor a tőle 800 kilométerre északra fekvő Alexandriában a napsugarak 7,2 fokos szöget zártak be egy függőleges rúddal. Mekkora ebből a Föld sugara és kerülete? A sugarat egész kilométerre kerekítsd!',
        6, 2, 'A nyári napforduló delén Szüénében a Nap pontosan a zenitben állt. Ugyanekkor a tőle kb. 800 km-re északra fekvő Alexandriában a napsugarak 7,2°-os szöget zártak be egy függőleges rúddal.\nMekkora ebből a Föld sugara (egész km-re kerekítve) és kerülete?\n(A napsugarak párhuzamosak, a Földet tekintsd gömbnek!)'),
      { say: 'Az ötlet: a függőleges rúd a Föld középpontja felé mutat. A párhuzamos napsugarak miatt a középpontban is 7,2 fok van.', show: sor('blue', '💡', 'párhuzamos sugarak ⟶ váltószögek ⟶ a középponti szög is 7,2°') },
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: egy rúd és egy ív', steps: [
      { say: 'Az ábra most arányos: ennyire kicsi a 7,2 fok. Kösd össze a két várost a Föld középpontjával!', show: [GR('a', F6, 'a Föld köríve, két város, függőleges rúd, párhuzamos napsugarak', 500), cs('a', { mutat: ['sug', 'sz', 'iv', 'r'] }), sor('blue', '1', 'középponti szög: 7,2°,   ív: 800 km')] },
      { say: 'Váltsd át radiánba: 7,2 per 180 az egy huszonötöd, tehát pí per 25.', show: sor('purple', '2', `7,2° = ${tort('7,2', 180)}π = ${tort('π', 25)} ≈ 0,1257 rad`) },
      { say: 'A sugár az ív osztva a szöggel: 800 osztva pí per 25-tel. Törttel úgy osztunk, hogy a reciprokával szorzunk: 800-szor 25 per pí.', show: [lev('r', `${tort('i', 'α')} = 800 : ${tort('π', 25)}`, 'szorzás a reciprokkal'), lev('r', `800 · ${tort(25, 'π')}`)] },
      { say: 'Ez 20 000 per pí, körülbelül 6366 kilométer.', show: lev('r', `${tort('20 000', 'π')} ≈ 6366 km`) },
      { say: 'A kerület még egyszerűbb: a 7,2 fok a teljes kör ötvened része, tehát 50-szer 800, az 40 000 kilométer.', show: [sor('amber', '3', '360° : 7,2° = 50   ⟶   K = 50 · 800 km'), valasz('r ≈ <b>6366 km</b>,   K = <b>40 000 km</b>')] },
      { say: 'A Föld valódi közepes sugara 6371 kilométer. Egy rúd, egy árnyék és egy szög: több mint 2200 éve!', show: telj(ELL('a Föld közepes sugara valójában kb. 6371 km ✓')) },
    ] },
    // 15
    { kicker: '7. feladat', title: 'Tompaszög a szinuszából', steps: [
      KARTYA('A hetedik feladat. Alfa tompaszög, és a szinusza 7 huszonötöd. Add meg a koszinuszának és a tangensének a pontos értékét, és magát a szöget tized fokra kerekítve!',
        7, 2, `Az α tompaszögre sin α = ${tort(7, 25)}.\nAdd meg cos α és tg α pontos értékét, és az α szöget tized fokra kerekítve!`),
      { say: 'Az ötlet: az alapösszefüggésből jön a koszinusz négyzete. Az előjelet a negyed adja.', show: sor('blue', '💡', 'sin<sup>2</sup> α + cos<sup>2</sup> α = 1,   tompaszög ⟶ cos α &lt; 0') },
    ] },
    // 16
    { kicker: '7. feladat', title: '7. megoldás: az előjelen múlik', steps: [
      { say: 'Rajzolj! A pont a második negyedben van, alacsonyan, mert a szinusz csak 0,28.', show: [GR('a', F7, 'egységkör, lapos tompaszög', 600), cs('a', { mutat: [...a7.keys, 'f0'], leir: 'a sugár a tompaszögig fordul' }), sor('blue', '1', `sin α = ${tort(7, 25)} = 0,28,   II. negyed`)] },
      { say: 'Az alapösszefüggésbe beírom a szinuszt: 7 huszonötöd négyzete 49 per 625, plusz koszinusz négyzet alfa egyenlő 1. Kivonok 49 per 625-öt: a koszinusz négyzete 576 per 625.', show: [lev(`${tort(49, 625)} + cos<sup>2</sup> α`, '1', `− ${tort(49, 625)}`), lev('cos<sup>2</sup> α', tort(576, 625), '√,  II. negyed: cos α &lt; 0')] },
      { say: 'Gyököt vonok. A második negyedben a koszinusz negatív: mínusz 24 huszonötöd.', show: [cs('a', { mutat: ['f'] }), lev('cos α', `−${tort(24, 25)}`)] },
      { say: 'A tangens a hányados: 7 huszonötöd osztva mínusz 24 huszonötöddel, az mínusz 7 huszonnegyed.', show: [lev('tg α', `${tort(7, 25)} : (−${tort(24, 25)}) = −${tort(7, 24)}`, null, { uj: true }), valasz(`cos α = −${tort(24, 25)},   tg α = −${tort(7, 24)}`)] },
      { say: 'A szög a koszinuszból: körülbelül 163,7 fok.', show: valasz('α ≈ <b>163,7°</b>') },
      { say: 'A tipikus hiba: elmarad a mínusz. Tompaszögnél a koszinusz és a tangens mindig negatív, erre fél másodperc alatt rá tudsz nézni.', show: telj(jegyzet('Tompaszög: cos és tg <b>mindig negatív</b>. Nézz rá, mielőtt továbbmész!')) },
    ] },
    // 17
    { kicker: '8. feladat', title: 'A robotkar', steps: [
      KARTYA('A nyolcadik feladat. Egy robotkar 50 centi hosszú, az egyik vége az origóban van rögzítve. Alaphelyzetben a pozitív x tengely irányába mutat. Először 130 fokot fordul pozitív irányba, majd onnan még 90 fokot. Melyik pontban van a kar vége az első és melyikben a második fordulás után? Tized centire kerekíts!',
        8, 2, 'Egy 50 cm hosszú robotkar egyik vége az origóban van rögzítve. Alaphelyzetben a kar a pozitív x tengely irányába mutat. A kar pozitív irányban 130°-ot fordul, majd onnan még 90°-ot.\nMelyik pontban van a kar vége az első, illetve a második fordulás után?\n(Az egység 1 cm, a koordinátákat tizedre kerekítsd!)'),
      { say: 'Az ötlet: az egységkörön a pont a koszinusz és a szinusz. Ha a kör sugara 50, minden 50-szeresére nő.', show: sor('blue', '💡', 'r sugarú körön:   P( r · cos α ; r · sin α )') },
    ] },
    // 18
    { kicker: '8. feladat', title: '8. megoldás: felnagyított egységkör', steps: [
      { say: 'Az első fordulás után 130 foknál vagyunk. A pont balra és fent: az x negatív, az y pozitív lesz.', show: [GR('a', F8, '50 cm sugarú kör, a kar elfordul'), cs('a', { mutat: [...a8.keys, 'f1'], leir: 'a kar 130 fokig fordul' }), sor('blue', '1', '130°: x &lt; 0, y &gt; 0')] },
      { say: 'Az x: 50-szer koszinusz 130 fok, körülbelül mínusz 32,1. Az y: 50-szer szinusz 130 fok, körülbelül 38,3. Ez a P pont.', show: [lev('x', EGY('50 · cos 130° ≈ <b>−32,1</b>')), lev('y', EGY('50 · sin 130° ≈ <b>38,3</b>'))] },
      { say: 'Még 90 fok, összesen 220. Most balra és lent vagyunk, mindkét koordináta negatív.', show: [cs('a', { rejt: ['f1'], mutat: [...b8.keys, 'f2'], leir: 'a kar 220 fokig fordul' }), sor('blue', '2', '130° + 90° = 220°: x &lt; 0, y &lt; 0')] },
      { say: 'Az x: 50-szer koszinusz 220 fok, körülbelül mínusz 38,3. Az y: 50-szer szinusz 220 fok, körülbelül mínusz 32,1. Ez a Q pont.', show: [lev('x', EGY('50 · cos 220° ≈ <b>−38,3</b>')), lev('y', EGY('50 · sin 220° ≈ <b>−32,1</b>')), valasz('P(<b>−32,1</b>; <b>38,3</b>)      Q(<b>−38,3</b>; <b>−32,1</b>)')] },
      { say: 'Vedd észre: ugyanaz a két szám jött ki, csak helyet cseréltek, és az egyik előjelet váltott. 90 fokos forgatásnál ez mindig így van!', show: telj(ELL('90°-os fordulás: (x; y) ⟶ (−y; x) ✓')) },
    ] },
    // 19
    { kicker: '9. feladat', title: 'Sorbarendezés számológép nélkül', steps: [
      KARTYA('A kilencedik a legnehezebb. Rendezd növekvő sorrendbe számológép nélkül: szinusz 100 fok, koszinusz 160 fok, szinusz 200 fok, szinusz 1 fok, és szinusz 1! Figyelj, az utolsónál nincs fokjel!',
        9, 3, 'Rendezd növekvő sorrendbe számológép nélkül!\n<b>sin 100°</b>,      <b>cos 160°</b>,      <b>sin 200°</b>,      <b>sin 1°</b>,      <b>sin 1</b>'),
      { say: 'Az ötlet: nem kell pontos érték, elég a szakaszok hossza és iránya az egységkörön. A szinusz 1 pedig 1 radián, vagyis körülbelül 57 fok szinusza!', show: sor('blue', '💡', 'sin 1 = sin(1 rad) ≈ sin 57,3°   – nincs fokjel, tehát radián!') },
    ] },
    // 20
    { kicker: '9. feladat', title: '9. megoldás: hossz és irány', steps: [
      { say: 'A két negatív: a koszinusz 160 fok majdnem mínusz 1, hosszú kék szakasz balra. A szinusz 200 fok csak rövid piros szakasz lefelé. Az előbbi a kisebb.',
        show: [GR('a', F9, 'egységkör, sorban megjelennek a szakaszok'), cs('a', { mutat: ['c', 'b'] }), sor('blue', '1', 'negatív:   cos 160° &lt; sin 200° &lt; 0')] },
      { say: 'A szinusz 1 fok parányi, de pozitív. A pont alig emelkedett el a tengelytől.', show: [cs('a', { mutat: ['f'] }), sor('purple', '2', 'sin 1°: alig több 0-nál')] },
      { say: 'A szinusz 1 radián, körülbelül 57 fok: ez már magas. A szinusz 100 fok pedig majdnem a kör tetején van, az a legnagyobb.', show: [cs('a', { mutat: ['d', 'e'] }), sor('red', '3', 'sin 1 ≈ sin 57° &lt; sin 100° (≈ sin 80°)')] },
      { say: 'A sorrend tehát: koszinusz 160 fok, szinusz 200 fok, szinusz 1 fok, szinusz 1, szinusz 100 fok.', show: telj(valasz('cos 160° &lt; sin 200° &lt; sin 1° &lt; sin 1 &lt; sin 100°')) },
      { say: 'Géppel ellenőrizve: mínusz 0,940, mínusz 0,342, 0,017, 0,841 és 0,985. A szinusz 1-hez át kellett kapcsolni radiánba!', show: sor('green', '✓', '−0,940;  −0,342;  0,017;  0,841;  0,985') },
    ] },
    // 21
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, kilenc feladat! Mindegyiknél ugyanaz segített: rajz, negyed, előjel, és csak utána a számolás.', show: sor('blue', '✓', 'rajz ⟶ negyed ⟶ előjel ⟶ számolás ⟶ ellenőrzés a jó módban') },
      { say: 'Jöjjön a házi kihívás! Mennyi a szinusz négyzet 25 fok és a szinusz négyzet 65 fok összege? Számológép nélkül, pontosan!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: 'Gyakorló feladat', html: 'Mennyi számológép nélkül   sin<sup>2</sup> 25° + sin<sup>2</sup> 65°   pontos értéke?' } },
      { say: 'Segítség: 25 meg 65 az 90. Ha az egyik szög szinuszát a másik koszinuszaként írod fel, ismerős összeget kapsz.', show: jegyzet('Tipp: sin 65° = cos 25°') },
      { say: 'Hivatalos érettségi feladat szinuszfüggvénnyel a 12.4-es videókban vár, például a 2021 májusi tizenegyedik. A következő videóban a szinusztétel és a koszinusztétel jön. Szia!', show: eredmeny('Megvan az egységkör! 💪') },
    ] },
  ],
};
