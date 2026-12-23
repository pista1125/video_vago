// Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek · 6.5 Négyzetgyökös és abszolútértékes egyenletek · EMELT FELADATMEGOLDÁS
// Négy hivatalos (OH) emelt szintű feladat: 2021. május 1. a) (5 pont), 2026. május 5. b) (6 pont), 2023. május 8. a) (7 pont),
// 2024. október 3. a) (8 pont); a szöveg a feladatlapról, a pontozás a javítási-értékelési útmutatóból.
// A 2023. máj. 8. a) feladatlap pdf-szövegéből a gyökjel elveszett: g(x) = √x, f(x) = 2x − 1 (az útmutató szerint f(g(x)) = 2√x − 1).
// A többi saját, érettségi szintű gyakorló feladat (pont nélkül). Párja: ../emelt_tananyag (annak példáit nem ismétli).
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. A 7. feladat grafikonja saját svg: ../abrak65.js (koord).
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, fej, tabla, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { koord } = require('../abrak65');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const HAMIS = (html) => sor('red', '✗', 'Ellenőrzés: ' + html);
const KIK = (html, ic) => sor('blue', ic || '≥', '<b>Kikötés:</b>  ' + html);
const GY = 'Gyakorló feladat';
const O4 = '1.2fr 1.6fr 1fr 1fr';
// kártya + megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

// ---- 7. feladat: y = |x − 2| + |x − 6| („kád” alakú grafikon) és y = x; metszéspontok (4; 4) és (8; 8) ----
const KAD = koord({ from: -1, to: 10, lo: -1, hi: 10, w: 600, h: 600, xjel: [2, 4, 6, 8], yjel: [4, 8],
  gorbek: [
    { k: 'f', f: (x) => Math.abs(x - 2) + Math.abs(x - 6), nev: 'y = |x − 2| + |x − 6|', nx: 2.6, ny: 9.3 },
    { k: 'e', f: (x) => x, szin: A.TON.blue, nev: 'y = x', nx: 9.2, ny: 6.9 },
  ],
  pontok: [
    { k: 'P', x: 4, y: 4, szin: A.TON.green, nev: '(4; 4)', dx: 0, dy: -36 },
    { k: 'Q', x: 8, y: 8, szin: A.TON.green, nev: '(8; 8)', dx: 64, dy: 0 },
  ] });

module.exports = {
  id: 'erettsegi_6_5_emelt_gyokos_abszolut_egyenletek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Négyzetgyökös és abszolútértékes egyenletek – emelt feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma emelt szintű gyökös és abszolútértékes feladatokat oldunk meg, köztük négy igazi érettségi feladatot.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Egy kérdés indulásnak: hány megoldása lehet egy egyenletnek, amelyben csak egy másodfokú kifejezés abszolútértéke áll? Például: abszolútérték x négyzet mínusz 5x egyenlő 6.',
      show: [{ t: 'iras', text: '|x² − 5x| = 6', at: 0.3 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Kettő? Vagy több? A negyedik feladatban kiderül. Ha megjelenik a megállító jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz gyökös egyenlet, két gyökös tag, sorozat, összetett függvény, trigonometria és a végén egy grafikon.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Gyökös egyenletek', szo: 'gyökös egyenlet' }, { html: 'Sorozat', szo: 'sorozat' },
        { html: 'Összetett függvény', szo: 'összetett' }, { html: 'Trigonometria', szo: 'trigonometria' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek · 6.5', title: 'Négyzetgyökös és abszolútértékes egyenletek – emelt feladatok', steps: [] },
    // 2
    { kicker: 'Módszer', title: 'Az eszköztár', steps: [
      { say: 'Mielőtt belevágunk, nézzük az eszköztárat!', show: kiemelt('purple', 'Gyökös egyenlet', 'értelmezési tartomány + értékkészlet ⟶ izolálás ⟶ négyzetre emelés ⟶ <b>ellenőrzés</b>') },
      { say: 'Két gyöknél: szétválasztás, kétszeri négyzetre emelés. Ha ugyanaz a kifejezés kint és bent is van: új ismeretlen.', show: sor('blue', '1', 'két gyök ⟶ szétválasztás;      f(x) és √(f(x)) ⟶ t = √(f(x)) ≥ 0') },
      { say: 'Abszolútértéknél: ha a jobb oldal pozitív szám, két eset. Ha x is van kívül, esetszétválasztás a töréspontok szerint.', show: sor('green', '2', '|A| = b ⟶ A = ±b;      |ax + b| = cx + d ⟶ tartományok vagy cx + d ≥ 0') },
      { say: 'Az útmutató az ellenőrzést kétféleképpen fogadja el: behelyettesítéssel, vagy hivatkozással arra, hogy egy halmazon ekvivalens átalakításokat végeztél.', show: jegyzet('Ellenőrzés: behelyettesítéssel <b>vagy</b> ekvivalens átalakításokra hivatkozással.') },
    ] },
    // 3
    { kicker: '1. feladat', title: 'Gyökös egyenlet', steps: [
      KARTYA('Az első feladat a 2021. májusi emelt érettségi 1. a) része, 5 pontért. Oldd meg a valós számok halmazán: gyök alatt mínusz 2x plusz 6 egyenlő x plusz 1.', 1, 1, '2021. május · I. rész, 1. a)', 5,
        'Oldja meg a valós számok halmazán az alábbi egyenletet!\n√(−2x + 6) = x + 1'),
    ] },
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'A gyök értelmezési tartománya miatt mínusz 2x plusz 6 nem negatív: x legfeljebb 3. Az értékkészlete miatt x plusz 1 sem negatív: x legalább mínusz 1.', show: KIK('−2x + 6 ≥ 0 ⟶ x ≤ 3;      x + 1 ≥ 0 ⟶ x ≥ −1      ⟶   −1 ≤ x ≤ 3', '1') },
      { say: 'Négyzetre emelve: mínusz 2x plusz 6 egyenlő x négyzet plusz 2x plusz 1.', show: sor('blue', '2', `−2x + 6 = ${N('x')} + 2x + 1`) },
      { say: 'Rendezve: x négyzet plusz 4x mínusz 5 egyenlő nulla. A gyökök: mínusz 5 és 1.', show: sor('blue', '3', `${N('x')} + 4x − 5 = 0   ⟶   x₁ = −5,   x₂ = 1`) },
      { say: 'A mínusz 5 nincs a mínusz 1 és 3 közötti intervallumban. Behelyettesítve: gyök alatt 16, az 4, a jobb oldal mínusz 4. Hamis gyök.', show: HAMIS('x = −5 → √16 = 4, jobb oldal: −4 ✗') },
      { say: 'Az 1: gyök alatt 4, az 2, és 1 plusz 1 is 2.', show: ELL('x = 1 → √4 = 2,   1 + 1 = 2 ✓') },
      { say: 'Az egyenlet megoldása az 1. A pontozás: a kikötés 1, a négyzetre emelés 1, a rendezés 1, a gyökök 1, az ellenőrzés 1 pont.', show: [valasz('x = <b>1</b>'), pontok('kikötés (−1 ≤ x ≤ 3) 1 + négyzetre emelés 1 + rendezés 1 + gyökök 1 + ellenőrzés 1 = 5 pont')] },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Két gyökös tag', steps: [
      KARTYA('Gyakorló feladat két gyökkel: gyök alatt 2x plusz 1, mínusz gyök alatt x mínusz 3 egyenlő 2.', 2, 2, GY, null,
        'Oldja meg a valós számok halmazán!\n√(2x + 1) − √(x − 3) = 2'),
    ] },
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Értelmezési tartomány: x legalább mínusz egyketted, és x legalább 3. Együtt: x legalább 3.', show: KIK('2x + 1 ≥ 0   és   x − 3 ≥ 0   ⟶   x ≥ 3') },
      { say: 'Szétválasztjuk a két gyököt: gyök alatt 2x plusz 1 egyenlő 2 plusz gyök alatt x mínusz 3. Mindkét oldal pozitív.', show: sor('blue', '1', '√(2x + 1) = 2 + √(x − 3)') },
      { say: 'Négyzetre emelve: 2x plusz 1 egyenlő 4, plusz 4-szer gyök alatt x mínusz 3, plusz x mínusz 3. Rendezve: x egyenlő 4-szer gyök alatt x mínusz 3.', show: sor('blue', '2', '2x + 1 = 4 + 4√(x − 3) + x − 3   ⟶   x = 4√(x − 3)') },
      { say: 'Mindkét oldal nemnegatív, újra négyzetre emelünk: x négyzet egyenlő 16x mínusz 48. Rendezve: x négyzet mínusz 16x plusz 48 egyenlő nulla. A gyökök: 4 és 12.', show: sor('purple', '3', `${N('x')} = 16x − 48   ⟶   ${N('x')} − 16x + 48 = 0   ⟶   x₁ = 4,   x₂ = 12`) },
      { say: 'Ellenőrzés: 4-nél gyök alatt 9 mínusz gyök alatt 1, az 3 mínusz 1, vagyis 2. 12-nél gyök alatt 25 mínusz gyök alatt 9, az 5 mínusz 3, ez is 2.', show: ELL('x = 4 → 3 − 1 = 2 ✓,      x = 12 → 5 − 3 = 2 ✓') },
      { say: 'Most mindkét jelölt megoldás. Ezért kell ellenőrizni, és nem találgatni!', show: valasz('x₁ = <b>4</b>,   x₂ = <b>12</b>') },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Abszolútérték egy sorozatban', steps: [
      KARTYA('A harmadik feladat a 2026. májusi emelt érettségi 5. b) része, 6 pontért. Egy számtani sorozat első tagja 2, a differenciája mínusz 0,2. Az első n tag összegének abszolútértéke éppen n. Határozd meg n lehetséges értékeit!', 3, 2, '2026. május · II. rész, 5. b)', 6,
        'Egy számtani sorozat első tagja 2, differenciája –0,2. Az első n tag összegének abszolútértéke éppen n.\nHatározza meg n lehetséges értékeit!'),
      { say: 'Az ötlet: írd fel az összegképletet, és egy abszolútértékes egyenletet kapsz n-re.', show: kiemelt('amber', 'Ötlet', `S<sub>n</sub> = ${T('2a₁ + (n − 1)d', '2')} · n,      |S<sub>n</sub>| = n`) },
    ] },
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Az összegképletbe helyettesítve az egyenlet: abszolútérték 2-szer 2, plusz n mínusz 1-szer mínusz 0,2, per 2, szorozva n-nel, egyenlő n.', show: sor('blue', '1', `|S<sub>n</sub>| = |${T('2 · 2 + (n − 1) · (−0,2)', '2')} · n| = n`) },
      { say: 'Az n pozitív egész, így az abszolútérték belseje vagy n, vagy mínusz n. Első eset: a belseje n. Szorzunk 2-vel, osztunk n-nel: 4 plusz n mínusz 1-szer mínusz 0,2 egyenlő 2.', show: sor('blue', '2', '1. eset:   4 + (n − 1) · (−0,2) = 2') },
      { say: 'Ebből 0,2n egyenlő 2,2, vagyis n egyenlő 11.', show: sor('green', '3', '0,2n = 2,2   ⟶   n = 11') },
      { say: 'Második eset: a belseje mínusz n. Ugyanígy: 4 plusz n mínusz 1-szer mínusz 0,2 egyenlő mínusz 2. Ebből 0,2n egyenlő 6,2, n egyenlő 31.', show: sor('purple', '4', '2. eset:   4 + (n − 1) · (−0,2) = −2   ⟶   0,2n = 6,2   ⟶   n = 31') },
      { say: 'Ellenőrzés: az első 11 tag összege 11, az első 31 tagé mínusz 31. Mindkettő abszolútértéke éppen n.', show: ELL('S₁₁ = 11,   S₃₁ = −31   ⟶   |S₁₁| = 11 ✓,   |S₃₁| = 31 ✓') },
      { say: 'Az n lehetséges értékei: 11 és 31. A pontozás: az egyenlet felírása 1, a két eset 2-2, az ellenőrzés 1 pont.', show: [valasz('n = <b>11</b>   vagy   n = <b>31</b>'), pontok('egyenlet 1 + 1. eset 1 + n = 11: 1 + 2. eset 1 + n = 31: 1 + ellenőrzés 1 = 6 pont')] },
    ] },
    // 6
    { kicker: '4. feladat', title: 'Másodfokú kifejezés abszolútértéke', steps: [
      KARTYA('Itt a videó eleji kérdés! Gyakorló feladat: abszolútérték x négyzet mínusz 5x egyenlő 6.', 4, 2, GY, null,
        `Oldja meg a valós számok halmazán!\n|${N('x')} − 5x| = 6`),
    ] },
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'A jobb oldal pozitív szám, ezért két eset van: a belseje 6, vagy mínusz 6. Nem kell tartományokra bontani!', show: sor('indigo', '?', `${N('x')} − 5x = 6   <b>vagy</b>   ${N('x')} − 5x = −6`) },
      { say: 'Első eset: x négyzet mínusz 5x mínusz 6 egyenlő nulla. Szorzattá alakítva: x mínusz 6, szorozva x plusz 1-gyel. A gyökök: 6 és mínusz 1.', show: sor('blue', '1', `${N('x')} − 5x − 6 = 0   ⟶   (x − 6)(x + 1) = 0   ⟶   6;  −1`) },
      { say: 'Második eset: x négyzet mínusz 5x plusz 6 egyenlő nulla. Ez x mínusz 2, szorozva x mínusz 3-mal. A gyökök: 2 és 3.', show: sor('blue', '2', `${N('x')} − 5x + 6 = 0   ⟶   (x − 2)(x − 3) = 0   ⟶   2;  3`) },
      { say: 'Ellenőrzés: 6-nál és mínusz 1-nél a belseje 6, 2-nél és 3-nál mínusz 6. Mindegyik abszolútértéke 6.', show: ELL('x = 6, −1 → |6| = 6 ✓;      x = 2, 3 → |−6| = 6 ✓') },
      { say: 'A videó eleji kérdés válasza: négy megoldás van! Mínusz 1, 2, 3 és 6.', show: valasz('x ∈ { <b>−1;  2;  3;  6</b> }') },
      { say: 'Tipikus hiba: csak az első esetet nézni, és két megoldással megállni. A mínusz 6-os eset is ad két gyököt!', show: sor('red', '!', 'csak a +6-os eset?   Két megoldás elveszett!') },
    ] },
    // 7
    { kicker: '5. feladat', title: 'Összetett függvény', steps: [
      KARTYA('Az ötödik feladat a 2023. májusi emelt érettségi 8. a) része, 7 pontért. Legyen f, x egyenlő 2x mínusz 1, és g, x egyenlő gyök x, mindkettő az 1-től végtelenig tartó intervallumon. Oldd meg az f g x egyenlő g f x egyenletet!', 5, 3, '2023. május · II. rész, 8. a)', 7,
        'Legyen  f: [1; ∞[ → [1; ∞[,  x ↦ 2x − 1,  és  g: [1; ∞[ → [1; ∞[,  x ↦ √x.\nOldja meg az  f(g(x)) = g(f(x))  egyenletet!'),
      { say: 'Az ötlet: írd fel a két összetett függvényt. Két gyökös tagot kapsz, ugyanúgy, mint a második feladatban.', show: kiemelt('amber', 'Ötlet', 'f(g(x)): előbb gyököt vonunk, aztán 2-vel szorzunk és 1-et vonunk le.') },
    ] },
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'f g x: előbb g, vagyis gyök x, aztán f: 2-szer gyök x mínusz 1. g f x: előbb f, aztán gyök: gyök alatt 2x mínusz 1.', show: sor('blue', '1', 'f(g(x)) = 2√x − 1,      g(f(x)) = √(2x − 1)') },
      { say: 'A megoldandó egyenlet: 2 gyök x mínusz 1 egyenlő gyök alatt 2x mínusz 1, ahol x legalább 1. Itt mindkét oldal pozitív. Négyzetre emelve: 4x mínusz 4 gyök x plusz 1 egyenlő 2x mínusz 1.', show: sor('blue', '2', '2√x − 1 = √(2x − 1)   (x ≥ 1)   ⟶   4x − 4√x + 1 = 2x − 1') },
      { say: 'Rendezve és 2-vel osztva: x plusz 1 egyenlő 2 gyök x.', show: sor('purple', '3', 'x + 1 = 2√x') },
      { say: 'Mindkét oldal pozitív, újra négyzetre emelünk: x négyzet plusz 2x plusz 1 egyenlő 4x. Rendezve: x négyzet mínusz 2x plusz 1 egyenlő nulla, vagyis x mínusz 1 a négyzeten nulla.', show: sor('purple', '4', `${N('x')} + 2x + 1 = 4x   ⟶   ${N('x')} − 2x + 1 = ${N('(x − 1)')} = 0   ⟶   x = 1`) },
      { say: 'Ellenőrzés: x egyenlő 1-nél a bal oldal 2-szer 1 mínusz 1, az 1. A jobb oldal gyök alatt 1, az is 1.', show: ELL('x = 1 → 2 · 1 − 1 = 1,   √1 = 1 ✓') },
      { say: 'Az egyetlen megoldás az 1. Szép rövidítés: az x plusz 1 egyenlő 2 gyök x átírható így: gyök x mínusz 1 a négyzeten nulla.', show: [valasz('x = <b>1</b>'), jegyzet(`x − 2√x + 1 = 0   ⟺   ${N('(√x − 1)')} = 0   ⟶   √x = 1`)] },
    ] },
    { kicker: '5. feladat', title: '5. pontozás', steps: [
      { say: 'A pontozás: a két összetett függvény 1-1 pont.', show: pontok('f(g(x)) = 2√x − 1: 1 + g(f(x)) = √(2x − 1): 1') },
      { say: 'Az első négyzetre emelés 1, a rendezés 1, a második négyzetre emelés 1, az x egyenlő 1 szintén 1, és az ellenőrzés is 1 pont. Összesen 7.', show: pontok('1. négyzetre emelés 1 + x + 1 = 2√x: 1 + 2. négyzetre emelés 1 + x = 1: 1 + ellenőrzés 1 = 7 pont') },
      { say: 'Tipikus hiba: a két függvényt fordított sorrendben alkalmazni. f g x-nél a g hat először, hiszen az van belül!', show: sor('red', '!', 'f(g(x)): <b>belül</b> a g, tehát előbb gyököt vonunk!') },
    ] },
    // 8
    { kicker: '6. feladat', title: 'Abszolútérték és trigonometria', steps: [
      KARTYA('A hatodik feladat a 2024. októberi emelt érettségi 3. a) része, 8 pontért. Oldd meg a valós számok halmazán: abszolútérték 2 szinusz négyzet x plusz 7 szinusz x plusz 1 egyenlő 5.', 6, 3, '2024. október · I. rész, 3. a)', 8,
        `Oldja meg az alábbi egyenletet a valós számok halmazán!\n|2 sin${'<sup>2</sup>'} x + 7 sin x + 1| = 5`),
      { say: 'Az ötlet: a jobb oldal pozitív szám, tehát két eset van. Mindkét eset sin x-ben másodfokú egyenlet.', show: kiemelt('amber', 'Ötlet', 'Két eset (+5 és −5), mindkettő másodfokú sin x-re.') },
    ] },
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'Első eset: a belseje 5. Rendezve: 2 szinusz négyzet x plusz 7 szinusz x mínusz 4 egyenlő nulla. A gyökök sin x-re: 0,5 és mínusz 4.', show: sor('blue', '1', `I.  2 sin${'<sup>2</sup>'} x + 7 sin x − 4 = 0   ⟶   sin x = 0,5   vagy   sin x = −4`) },
      { say: 'Második eset: a belseje mínusz 5. Rendezve: 2 szinusz négyzet x plusz 7 szinusz x plusz 6 egyenlő nulla. A gyökök: mínusz 1,5 és mínusz 2.', show: sor('blue', '2', `II.  2 sin${'<sup>2</sup>'} x + 7 sin x + 6 = 0   ⟶   sin x = −1,5   vagy   sin x = −2`) },
      { say: 'A szinusz értéke mínusz 1 és 1 közé esik. A négy szám közül csak a 0,5 lehetséges.', show: sor('purple', '3', '−1 ≤ sin x ≤ 1   ⟶   csak  sin x = 0,5') },
      { say: 'A szinusz 0,5 a pí hatodnál és az öt pí hatodnál, és ezek 2 pí szerint ismétlődnek.', show: sor('green', '4', 'x = π/6 + 2kπ   vagy   x = 5π/6 + 2kπ,   k ∈ ℤ') },
      { say: 'Ellenőrzés: ha szinusz x 0,5, akkor 2-szer 0,25, plusz 3,5, plusz 1, az pont 5.', show: ELL('sin x = 0,5 → |0,5 + 3,5 + 1| = 5 ✓') },
      { say: 'A pontozás: a két eset felírása és megoldása 2-2 pont, a 0,5 kiválasztása 1, a megoldások 2, az ellenőrzés 1 pont. Fokban megadva, vagy a periódus nélkül 1-1 pont levonás jár!',
        show: [valasz('x = <b>π/6 + 2kπ</b>   vagy   x = <b>5π/6 + 2kπ</b>,   k ∈ ℤ'), pontok('I. eset 1 + gyökei 1 + II. eset 1 + gyökei 1 + sin x = 0,5: 1 + megoldások 2 + ellenőrzés 1 = 8 pont')] },
    ] },
    // 9
    { kicker: '7. feladat', title: 'Két abszolútérték és egy x', steps: [
      KARTYA('Az utolsó feladat gyakorló feladat: abszolútérték x mínusz 2, plusz abszolútérték x mínusz 6, egyenlő x.', 7, 3, GY, null,
        'Oldja meg a valós számok halmazán!\n|x − 2| + |x − 6| = x'),
    ] },
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'A töréspontok: 2 és 6. Három tartományt kapunk, írjuk táblázatba!', show: fej(['tartomány', 'felbontva', 'megoldás', 'elfogadjuk?'], O4) },
      { say: '2 előtt mindkét belső negatív: 2 mínusz x plusz 6 mínusz x egyenlő x. Ebből 3x egyenlő 8, x egyenlő nyolc harmad. De az nagyobb, mint 2: nem fogadjuk el.', show: tabla(['x &lt; 2', '(2 − x) + (6 − x) = x', 'x = 8/3', '✗  8/3 ∉'], O4) },
      { say: '2 és 6 között: x mínusz 2 plusz 6 mínusz x, az 4. Tehát 4 egyenlő x. A 4 benne van a tartományban.', show: tabla(['2 ≤ x &lt; 6', '(x − 2) + (6 − x) = x', 'x = 4', '✓'], O4) },
      { say: '6-tól kezdve mindkét belső nemnegatív: 2x mínusz 8 egyenlő x, x egyenlő 8. Ez is benne van.', show: tabla(['x ≥ 6', '(x − 2) + (x − 6) = x', 'x = 8', '✓'], O4) },
      { say: 'Ellenőrzés: 4-nél 2 plusz 2, az 4. 8-nál 6 plusz 2, az 8. A megoldások: 4 és 8.', show: [ELL('x = 4 → 2 + 2 = 4 ✓,      x = 8 → 6 + 2 = 8 ✓'), valasz('x₁ = <b>4</b>,   x₂ = <b>8</b>')] },
    ] },
    { kicker: '7. feladat', title: 'A grafikus kép', steps: [
      { say: 'Nézzük meg grafikonon is! A bal oldal grafikonja egy kád alakú töröttvonal: 2 és 6 között vízszintes, a magassága 4.',
        show: [{ ...A.abra('k', KAD, 'koordináta-rendszer: y = |x − 2| + |x − 6| és y = x grafikonja'), bal: true, w: 600 }, cs('k', { mutat: ['f'] }), sor('purple', '1', 'y = |x − 2| + |x − 6|:   2 és 6 között végig 4')] },
      { say: 'A jobb oldal az y egyenlő x egyenes.', show: [cs('k', { mutat: ['e'] }), sor('blue', '2', 'y = x')] },
      { say: 'Két metszéspontjuk van: a 4; 4 és a 8; 8 pont. Pontosan a két megoldás!', show: [cs('k', { mutat: ['P', 'Q'] }), sor('green', '3', 'metszéspontok:   x = 4   és   x = 8')] },
      { say: 'A bal szár meredeken lejt, és 2 előtt végig az egyenes fölött halad, ezért ott nincs metszéspont. Ezt mutatta a nyolc harmad elvetése is.', show: jegyzet('x &lt; 2: a töröttvonal az egyenes fölött halad, ott nincs metszéspont.') },
    ] },
    // 10
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Az értelmezési tartomány és az értékkészlet együtt adja a kikötést.', show: sor('blue', '1', 'értelmezési tartomány + értékkészlet = kikötés') },
      { say: 'Két négyzetre emelés után mindig ellenőrizz, akkor is, ha minden jónak tűnik.', show: sor('purple', '2', 'kétszeri négyzetre emelés ⟶ mindig ellenőrzés') },
      { say: 'Ha az abszolútérték egy pozitív számmal egyenlő, két esetet kapsz, és mindkettőt végig kell vinni.', show: sor('green', '3', '|A| = 5 ⟶ A = 5 vagy A = −5: mindkét ág!') },
      { say: 'Esetszétválasztásnál csak a saját tartományba eső gyököt fogadd el.', show: sor('amber', '4', 'esetszétválasztás: csak a saját tartomány gyöke') },
    ] },
    // 11
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás: gyök alatt x plusz 5, plusz gyök alatt x mínusz 3 egyenlő 4.',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Oldja meg a valós számok halmazán!\n√(x + 5) + √(x − 3) = 4' } },
      { say: 'Segítség: most összeg van, mindkét oldal pozitív. Négyzetre emelés után a két gyök szorzata marad: izoláld, és emelj még egyszer! Meglepetés: az x négyzet kiesik.', show: jegyzet('Négyzetre emelés után: √((x + 5)(x − 3)) = 7 − x   (x ≤ 7)') },
      { say: 'Az eredmény: x egyenlő 4. Ellenőrzés: 3 plusz 1, az 4. Szia, a következő videóban találkozunk!', show: eredmeny('Megoldás: x = 4   (√9 + √1 = 4)') },
    ] },
  ],
};
