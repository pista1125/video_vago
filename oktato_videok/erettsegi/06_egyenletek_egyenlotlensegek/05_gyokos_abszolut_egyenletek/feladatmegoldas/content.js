// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.5 Négyzetgyökös és abszolútértékes egyenletek · FELADATMEGOLDÁS (középszint)
// Két hivatalos (OH) érettségi feladat: 2021. május 10. (2 pont) és 2026. október 13. b) (7 pont); a szöveg a feladatlapról,
// a pontozás a javítási-értékelési útmutatóból. A többi saját, érettségi szintű gyakorló feladat (pont nélkül).
// Párja: ../tananyag (annak példáit nem ismétli). Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21.
// A 7. feladat grafikonja saját svg: ../abrak65.js (koord).
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { koord } = require('../abrak65');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const HAMIS = (html) => sor('red', '✗', 'Ellenőrzés: ' + html);
const KIK = (html, ic) => sor('blue', ic || '≥', '<b>Kikötés:</b>  ' + html);
const GY = 'Gyakorló feladat';
// kártya + megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

// ---- 7. feladat: y = √(x + 3) és y = x + 1 metszéspontja; a hamis gyök az alsó ágon (−2; −1) ----
const METSZ = koord({ from: -4, to: 3, lo: -3, hi: 4, w: 600, h: 600, xjel: [-3, 1], yjel: [2],
  gorbek: [
    { k: 'f', f: (x) => Math.sqrt(x + 3), a: -3, nev: 'f', nx: -2.55, ny: 1.35 },
    { k: 'g', f: (x) => x + 1, szin: A.TON.blue, nev: 'g', nx: 2.25, ny: 2.75 },
    { k: 'h', f: (x) => -Math.sqrt(x + 3), a: -3, szin: A.TON.red, szagg: true },
  ],
  pontok: [
    { k: 'P', x: 1, y: 2, szin: A.TON.green, nev: '(1; 2)', dx: -66, dy: -24 },
    { k: 'Q', x: -2, y: -1, szin: A.TON.red, nev: 'x = −2 ✗', dx: 10, dy: 48 },
  ] });

module.exports = {
  id: 'erettsegi_6_5_gyokos_abszolut_egyenletek_feladatmegoldas',
  course: 'Érettségi · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Négyzetgyökös és abszolútértékes egyenletek – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megismerted a gyökös és az abszolútértékes egyenleteket. Most nyolc feladaton gyakoroljuk őket.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Egy kérdés indulásnak: melyik az a pozitív szám, amelyik 6-tal nagyobb a saját négyzetgyökénél? Az ötödik feladatban kiderül.',
      show: [{ t: 'iras', text: 'x − √x = 6', at: 0.3 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Lesz abszolútérték, gyökös egyenlet, két igazi érettségi feladat, egy grafikon, és a végén egy csapda az értelmezési tartománnyal.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Abszolútérték', szo: 'abszolútérték' }, { html: 'Gyökös egyenletek', szo: 'gyökös' },
        { html: 'Érettségi feladatok', szo: 'érettségi' }, { html: 'Grafikon', szo: 'grafikon' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.5', title: 'Négyzetgyökös és abszolútértékes egyenletek – feladatok', steps: [] },
    // 2
    { kicker: 'Módszer', title: 'A recept', steps: [
      { say: 'Mielőtt belevágunk, ismételjük át a receptet!', show: kiemelt('blue', 'Gyökös egyenlet', 'kikötés ⟶ izolálás ⟶ négyzetre emelés ⟶ <b>ellenőrzés</b>') },
      { say: 'A kikötésben két feltétel van: a gyök alatt nem lehet negatív, és a gyökkel egyenlő oldal sem.', show: KIK('f(x) ≥ 0   és   g(x) ≥ 0', '1') },
      { say: 'Az abszolútértéknél is először izolálunk. Ha a jobb oldal pozitív, két eset van, ha negatív, nincs megoldás.', show: kiemelt('green', 'Abszolútérték', '|A| = b:   b > 0 ⟶ A = b vagy A = −b;      b < 0 ⟶ nincs megoldás') },
      { say: 'És mindig a végén: ellenőrzés az eredeti egyenletbe. Ez pontot ér!', show: jegyzet('Ellenőrzés az <b>eredeti</b> egyenletbe: ez pontot ér!') },
    ] },
    // 3
    { kicker: '1. feladat', title: 'Abszolútértékes egyenlet', steps: [
      KARTYA('Az első feladat 2021 májusából való, 2 pontért. Oldd meg a valós számok halmazán: abszolútérték x mínusz 4 egyenlő 1.', 1, 1, '2021. május · I. rész, 10. feladat', 2,
        'Oldja meg az alábbi egyenletet a valós számok halmazán!\n|x − 4| = 1'),
    ] },
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Gondolj a távolságra: mely számok vannak a 4-től pontosan 1 egységre?', show: sor('indigo', '?', '|x − 4| = 1:   a 4-től 1 egységre') },
      { say: 'Egy lépés jobbra: 5. Egy lépés balra: 3.', show: sor('blue', '1', 'x − 4 = 1   ⟶   x = 5;      x − 4 = −1   ⟶   x = 3') },
      { say: 'Ellenőrzés: 5 mínusz 4 az 1, 3 mínusz 4 az mínusz 1, ennek abszolútértéke is 1.', show: ELL('|5 − 4| = 1 ✓,   |3 − 4| = |−1| = 1 ✓') },
      { say: 'A két megoldás: 3 és 5.', show: valasz('x₁ = <b>5</b>,   x₂ = <b>3</b>') },
      { say: 'A pontozás: mindkét megoldás 1-1 pontot ér. Aki csak az 5-öt írja, egy pontot veszít.', show: pontok('x₁ = 5: 1 pont + x₂ = 3: 1 pont = 2 pont') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Izolálás', steps: [
      KARTYA('Gyakorló feladat: gyök alatt 3x mínusz 5, plusz 2 egyenlő 6.', 2, 1, GY, null,
        'Oldja meg a valós számok halmazán!\n√(3x − 5) + 2 = 6'),
    ] },
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Kikötés: 3x mínusz 5 nem lehet negatív, tehát x legalább öt harmad.', show: KIK('3x − 5 ≥ 0   ⟶   x ≥ 5/3') },
      { say: 'Izolálunk: kivonunk 2-t. Gyök alatt 3x mínusz 5 egyenlő 4.', show: sor('blue', '1', '√(3x − 5) = 4') },
      { say: 'A jobb oldal pozitív, négyzetre emelhetünk: 3x mínusz 5 egyenlő 16, 3x egyenlő 21, x egyenlő 7.', show: sor('blue', '2', '3x − 5 = 16   ⟶   3x = 21   ⟶   x = 7') },
      { say: 'Ellenőrzés: 21 mínusz 5 az 16, gyöke 4, plusz 2 az 6.', show: ELL('x = 7 → bal oldal: √16 + 2 = 6, jobb oldal: 6 ✓') },
      { say: 'A megoldás: x egyenlő 7.', show: valasz('x = <b>7</b>') },
      { say: 'Tipikus hiba: rögtön négyzetre emelni, 2-vel együtt. Akkor a 2 négyzete lesz 4, és lemarad a kétszeres szorzat. Mindig izolálj előbb!', show: sor('red', '!', '(√(3x − 5) + 2)² ≠ 3x − 5 + 4   –   előbb izolálj!') },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Két abszolútértékes egyenlet', steps: [
      KARTYA('Gyakorló feladat, két részből: abszolútérték 3x mínusz 6 egyenlő 9, és abszolútérték x plusz 7, plusz 4 egyenlő 1.', 3, 1, GY, null,
        'Oldja meg a valós számok halmazán!\na)  |3x − 6| = 9          b)  |x + 7| + 4 = 1'),
    ] },
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Az a) részben a 9 pozitív, két eset van. Az első: 3x mínusz 6 egyenlő 9, 3x egyenlő 15, x egyenlő 5.', show: sor('blue', '1', '3x − 6 = 9   ⟶   3x = 15   ⟶   x = 5') },
      { say: 'A második: 3x mínusz 6 egyenlő mínusz 9, 3x egyenlő mínusz 3, x egyenlő mínusz 1.', show: sor('blue', '2', '3x − 6 = −9   ⟶   3x = −3   ⟶   x = −1') },
      { say: 'Ellenőrzés: 15 mínusz 6 az 9; mínusz 3 mínusz 6 az mínusz 9, abszolútértéke 9.', show: ELL('x = 5 → |9| = 9 ✓,   x = −1 → |−9| = 9 ✓') },
      { say: 'A b) részben először izolálunk: kivonunk 4-et. Abszolútérték x plusz 7 egyenlő mínusz 3.', show: sor('purple', '3', '|x + 7| = −3') },
      { say: 'Az abszolútérték nem lehet negatív, ennek nincs megoldása. Itt meg is állunk!', show: sor('red', '∅', 'az abszolútérték nem lehet negatív   ⟶   nincs megoldás') },
      { say: 'Összefoglalva: az a) rész megoldásai 5 és mínusz 1, a b) résznek nincs megoldása.', show: valasz('a)  x₁ = <b>5</b>,  x₂ = <b>−1</b>          b)  <b>nincs megoldás</b>') },
    ] },
    // 6
    { kicker: '4. feladat', title: 'Érettségi feladat: gyökös egyenlet', steps: [
      KARTYA('És most egy igazi érettségi feladat, 2026 októberéből, 7 pontért. Oldd meg a valós számok halmazán: gyök alatt 2x plusz 7 egyenlő x mínusz 4.', 4, 2, '2026. október · II. A rész, 13. b)', 7,
        'Oldja meg az alábbi egyenletet a valós számok halmazán!\n√(2x + 7) = x − 4'),
      { say: 'Az ötlet: írd fel mindkét kikötést, aztán emelj négyzetre. A jobb oldal egy kéttag, vigyázz a kétszeres szorzatra!', show: kiemelt('amber', 'Ötlet', 'Két kikötés, aztán négyzetre emelés:   (x − 4)² = x² − 8x + 16') },
    ] },
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'A gyök alatti kifejezés miatt x legalább mínusz 3,5. A jobb oldal miatt x legalább 4. Ez az első pont.', show: KIK('2x + 7 ≥ 0 ⟶ x ≥ −3,5;      x − 4 ≥ 0 ⟶ x ≥ 4', '1') },
      { say: 'Négyzetre emelünk: 2x plusz 7 egyenlő x négyzet mínusz 8x plusz 16. Ez két pont.', show: sor('blue', '2', `2x + 7 = ${N('x')} − 8x + 16`) },
      { say: 'Nullára rendezve: x négyzet mínusz 10x plusz 9 egyenlő nulla.', show: sor('blue', '3', `${N('x')} − 10x + 9 = 0`) },
      { say: 'A gyökök: 1 és 9.', show: sor('purple', '4', 'x₁ = 1,   x₂ = 9') },
      { say: 'Az 1 nem teljesíti az x legalább 4 kikötést. Behelyettesítve: gyök alatt 9, az 3, a jobb oldal mínusz 3. Hamis gyök!', show: HAMIS('x = 1 → bal oldal: √9 = 3, jobb oldal: −3 ✗   hamis gyök') },
      { say: 'A 9: gyök alatt 25, az 5, és 9 mínusz 4 is 5. Ez a megoldás.', show: ELL('x = 9 → bal oldal: √25 = 5, jobb oldal: 5 ✓') },
    ] },
    { kicker: '4. feladat', title: '4. válasz és pontozás', steps: [
      { say: 'Az egyenlet egyetlen megoldása a 9.', show: valasz('x = <b>9</b>') },
      { say: 'A pontozás: a két kikötés 1 pont, a négyzetre emelés 2, a rendezés 1, a két gyök 2, és az 1 kizárása, a 9 elfogadása 1 pont. Összesen 7.',
        show: pontok('kikötés 1 + négyzetre emelés 2 + rendezés 1 + gyökök (1; 9) 2 + az 1 kizárása, x = 9: 1 = 7 pont') },
      { say: 'Az útmutató szerint a kikötés pontja akkor is jár, ha mindkét gyököt behelyettesítéssel ellenőrzöd.', show: jegyzet('A kikötés pontja behelyettesítéses ellenőrzéssel is megszerezhető.') },
      { say: 'A tipikus hiba: mindkét gyököt beírni a válaszba. Az 1 nem megoldás, és ez pontba kerül!', show: sor('red', '✗', 'x = 1 és x = 9?   Az 1 hamis gyök, ez pontvesztés!') },
    ] },
    // 7
    { kicker: '5. feladat', title: 'Szöveges feladat', steps: [
      KARTYA('Itt a videó eleji kérdés! Melyik az a pozitív valós szám, amelyik 6-tal nagyobb a saját négyzetgyökénél? Írd fel az egyenletet, és oldd meg!', 5, 2, GY, null,
        'Melyik az a pozitív valós szám, amely 6-tal nagyobb a saját négyzetgyökénél?\nÍrja fel az egyenletet, és oldja meg!'),
    ] },
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Legyen a szám x. A szám mínusz a gyöke egyenlő 6.', show: sor('indigo', '?', 'x − √x = 6') },
      { say: 'Izoláljuk a gyököt: gyök x egyenlő x mínusz 6. A kikötés: x legalább 6.', show: [sor('blue', '1', '√x = x − 6'), KIK('x ≥ 0   és   x − 6 ≥ 0   ⟶   x ≥ 6')] },
      { say: 'Négyzetre emelve: x egyenlő x négyzet mínusz 12x plusz 36. Rendezve: x négyzet mínusz 13x plusz 36 egyenlő nulla. A gyökök: 4 és 9.', show: sor('blue', '2', `x = ${N('x')} − 12x + 36   ⟶   ${N('x')} − 13x + 36 = 0   ⟶   4;  9`) },
      { say: 'A 4: a gyöke 2, és 4 mínusz 2 csak 2, nem 6. Hamis gyök!', show: HAMIS('x = 4 → 4 − √4 = 2, de 6 kellene ✗') },
      { say: 'A 9: a gyöke 3, és 9 mínusz 3 az 6. Ez a jó!', show: ELL('x = 9 → 9 − √9 = 6 ✓') },
      { say: 'A videó eleji kérdés válasza tehát a 9.', show: valasz('a szám a <b>9</b>') },
    ] },
    // 8
    { kicker: '6. feladat', title: 'Teljes négyzet a gyök alatt', steps: [
      KARTYA('Gyakorló feladat: gyök alatt x négyzet plusz 6x plusz 9, plusz 2 egyenlő 7.', 6, 2, GY, null,
        `Oldja meg a valós számok halmazán!\n√(${N('x')} + 6x + 9) + 2 = 7`),
    ] },
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'Először izolálunk: gyök alatt x négyzet plusz 6x plusz 9 egyenlő 5.', show: sor('blue', '1', `√(${N('x')} + 6x + 9) = 5`) },
      { say: 'A gyök alatt teljes négyzet áll: x plusz 3 a négyzeten. És a gyök alatt egy négyzet az abszolútérték!', show: sor('blue', '2', `√(${N('(x + 3)')}) = |x + 3| = 5`) },
      { say: 'Mínusz 3-tól 5-öt lépünk mindkét irányba: x egyenlő 2, vagy x egyenlő mínusz 8.', show: sor('purple', '3', 'x + 3 = 5 ⟶ x = 2;      x + 3 = −5 ⟶ x = −8') },
      { say: 'Ellenőrzés: x egyenlő 2-nél a gyök alatt 25, az 5, plusz 2 az 7. Mínusz 8-nál 64 mínusz 48 plusz 9, az is 25.', show: ELL('x = 2 → √25 + 2 = 7 ✓,      x = −8 → √25 + 2 = 7 ✓') },
      { say: 'Két megoldás van: 2 és mínusz 8.', show: valasz('x₁ = <b>2</b>,   x₂ = <b>−8</b>') },
      { say: 'Négyzetre emeléssel is kijön, de az hosszabb. Aki pedig a gyököt és a négyzetet egyszerűen kiüti, az elveszíti a mínusz 8-at.', show: sor('red', '!', 'x + 3 = 5 ⟶ csak x = 2?   A −8 elveszett!') },
    ] },
    // 9
    { kicker: '7. feladat', title: 'Két grafikon metszéspontja', steps: [
      KARTYA('Gyakorló feladat egy kis függvénnyel: hol metszi egymást az f, x egyenlő gyök alatt x plusz 3, és a g, x egyenlő x plusz 1 függvény grafikonja?', 7, 2, GY, null,
        'Adja meg az  f(x) = √(x + 3)  (x ≥ −3)  és a  g(x) = x + 1  (x ∈ ℝ)  függvény grafikonjának metszéspontját!'),
    ] },
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'A metszéspontban a két függvényérték egyenlő. Ez egy gyökös egyenlet!',
        show: [{ ...A.abra('m', METSZ, 'koordináta-rendszer: f(x) = √(x + 3) és g(x) = x + 1 grafikonja'), bal: true, w: 600 }, cs('m', { mutat: ['f', 'g'] }), sor('indigo', '?', '√(x + 3) = x + 1')] },
      { say: 'Kikötés: x legalább mínusz 1, a jobb oldal miatt. Négyzetre emelve: x plusz 3 egyenlő x négyzet plusz 2x plusz 1.', show: [KIK('x ≥ −1'), sor('blue', '1', `x + 3 = ${N('x')} + 2x + 1`)] },
      { say: 'Rendezve: x négyzet plusz x mínusz 2 egyenlő nulla. A gyökök: 1 és mínusz 2.', show: sor('blue', '2', `${N('x')} + x − 2 = 0   ⟶   x₁ = 1,   x₂ = −2`) },
      { say: 'A mínusz 2 hamis gyök: gyök alatt 1, az 1, de a jobb oldal mínusz 1. A grafikonon látszik: ez a pont a szaggatott alsó ágon van, nem az f grafikonján.', show: [cs('m', { mutat: ['h', 'Q'] }), HAMIS('x = −2 → √1 = 1, de −2 + 1 = −1 ✗')] },
      { say: 'Az 1 jó: gyök alatt 4, az 2, és 1 plusz 1 is 2. A metszéspont tehát az 1; 2 pont.', show: [cs('m', { mutat: ['P'] }), ELL('x = 1 → √4 = 2,   1 + 1 = 2 ✓')] },
      { say: 'Vigyázz: a kérdés a pont volt, ezért mindkét koordinátát meg kell adni!', show: valasz('M(<b>1; 2</b>)') },
    ] },
    // 10
    { kicker: '8. feladat', title: 'Csapda az értelmezési tartománnyal', steps: [
      KARTYA('Az utolsó feladat egy csapda. Gyök alatt x plusz 5, szorozva gyök alatt x mínusz 3-mal, egyenlő 3.', 8, 3, GY, null,
        'Oldja meg a valós számok halmazán!\n√(x + 5) · √(x − 3) = 3'),
      { say: 'Az ötlet: most az értelmezési tartomány dönt. Mindkét gyök alatt nemnegatív számnak kell állnia!', show: kiemelt('amber', 'Ötlet', 'Mindkét gyökre külön kikötés!') },
    ] },
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'Kikötés: x plusz 5 nem negatív, és x mínusz 3 sem. A kettő együtt: x legalább 3.', show: KIK('x + 5 ≥ 0   és   x − 3 ≥ 0   ⟶   x ≥ 3') },
      { say: 'Négyzetre emelünk. Mindkét oldal nemnegatív, és a bal oldal négyzete a két gyök alatti kifejezés szorzata.', show: sor('blue', '1', `(x + 5)(x − 3) = 9   ⟶   ${N('x')} + 2x − 15 = 9`) },
      { say: 'Rendezve: x négyzet plusz 2x mínusz 24 egyenlő nulla. A gyökök: 4 és mínusz 6.', show: sor('blue', '2', `${N('x')} + 2x − 24 = 0   ⟶   x₁ = 4,   x₂ = −6`) },
      { say: 'A mínusz 6-nál a gyök alatt mínusz 1 és mínusz 9 állna. Ezek nem értelmezhetők! A mínusz 6 kiesik.', show: HAMIS('x = −6 → √(−1) · √(−9): nem értelmezhető ✗') },
      { say: 'A 4: gyök alatt 9 az 3, gyök alatt 1 az 1, a szorzat 3. Jó!', show: ELL('x = 4 → √9 · √1 = 3 · 1 = 3 ✓') },
      { say: 'Az egyetlen megoldás a 4. A csapda: ha valaki rögtön egy gyök alá írja a szorzatot, ott a mínusz 6 is jónak tűnik, mert mínusz 1-szer mínusz 9 az 9. De az eredeti egyenletben nem értelmezhető!',
        show: [valasz('x = <b>4</b>'), sor('red', '!', '√((x + 5)(x − 3)) = 3-ban a −6 jónak tűnik, de az eredetiben nem értelmezhető!')] },
    ] },
    // 11
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Mindig izolálj, mielőtt négyzetre emelsz.', show: sor('blue', '1', 'izolálj, és csak utána emelj négyzetre') },
      { say: 'A kikötést mindig az eredeti egyenletből írd fel, minden gyökre külön.', show: sor('green', '2', 'kikötés az <b>eredeti</b> egyenletből, minden gyökre') },
      { say: 'A végén ellenőrizz behelyettesítéssel, és a hamis gyököt húzd ki a válaszból.', show: sor('purple', '3', 'ellenőrzés: a hamis gyök nem kerül a válaszba') },
      { say: 'Abszolútértéknél: negatív jobb oldal esetén nincs megoldás, pozitívnál két eset van.', show: sor('amber', '4', '|A| = b:   b < 0 ⟶ ∅;      b > 0 ⟶ két eset') },
    ] },
    // 12
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás: gyök alatt x plusz 1, plusz x egyenlő 11.',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Oldja meg a valós számok halmazán!\n√(x + 1) + x = 11' } },
      { say: 'Segítség: előbb izoláld a gyököt! A négyzetre emelés után két gyököt kapsz, de csak az egyik lesz jó.', show: jegyzet('Izolálj: √(x + 1) = 11 − x, és ne felejtsd el az ellenőrzést!') },
      { say: 'Az eredmény: x egyenlő 8. A 15 hamis gyök. A következő videóban az emelt szint jön. Szia!', show: eredmeny('Megoldás: x = 8   (a 15 hamis gyök)') },
    ] },
  ],
};
