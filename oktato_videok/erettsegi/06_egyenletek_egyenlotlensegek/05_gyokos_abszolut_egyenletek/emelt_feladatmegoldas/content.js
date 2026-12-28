// Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek · 6.5 Négyzetgyökös és abszolútértékes egyenletek · EMELT FELADATMEGOLDÁS
// Négy hivatalos (OH) emelt szintű feladat: 2021. május 1. a) (5 pont), 2026. május 5. b) (6 pont), 2023. május 8. a) (7 pont),
// 2024. október 3. a) (8 pont); a szöveg a feladatlapról, a pontozás a javítási-értékelési útmutatóból.
// A 2023. máj. 8. a) feladatlap pdf-szövegéből a gyökjel elveszett: g(x) = √x, f(x) = 2x − 1 (az útmutató szerint f(g(x)) = 2√x − 1).
// A többi saját, érettségi szintű gyakorló feladat (pont nélkül). Párja: ../emelt_tananyag (annak példáit nem ismétli).
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 27. A 7. feladat grafikonja saját svg: ../abrak65.js (koord).
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, fej, tabla, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { koord } = require('../abrak65');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const X12 = 'x<sub>1,2</sub>', X1 = 'x<sub>1</sub>', X2 = 'x<sub>2</sub>', X3 = 'x<sub>3</sub>', X4 = 'x<sub>4</sub>';
const SIN2 = 'sin<sup>2</sup> x';
const LILA = { tone: 'purple' }, LILAUJ = { uj: true, tone: 'purple' };   // a második ág sorai
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const HAMIS = (html) => sor('red', '✗', 'Ellenőrzés: ' + html);
const KIK = (html, ic) => sor('blue', ic || '≥', '<b>Kikötés:</b>  ' + html);
const GY = 'Gyakorló feladat';
const O4 = '1.2fr 1.6fr 1fr 1fr';
// kártya + megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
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
    // 4
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'A gyök értelmezési tartománya miatt mínusz 2x plusz 6 nem negatív: x legfeljebb 3. Az értékkészlete miatt x plusz 1 sem negatív: x legalább mínusz 1.', show: KIK('−2x + 6 ≥ 0 ⟶ x ≤ 3;      x + 1 ≥ 0 ⟶ x ≥ −1      ⟶   −1 ≤ x ≤ 3') },
      { say: 'Négyzetre emelve: mínusz 2x plusz 6 egyenlő x négyzet plusz 2x plusz 1.', show: [lev('√(−2x + 6)', 'x + 1', 'négyzetre emelés'), lev('−2x + 6', `${N('x')} + 2x + 1`, '+ 2x − 6')] },
      { say: 'Hozzáadunk 2x-et, kivonunk 6-ot: nulla egyenlő x négyzet plusz 4x mínusz 5.', show: lev('0', `${N('x')} + 4x − 5`, 'megoldóképlet') },
      { say: 'A megoldóképlet: mínusz 4 plusz-mínusz gyök alatt 16 plusz 20, osztva 2-vel. A gyök alatt 36 van, a gyöke 6.', show: [lev(X12, tort('−4 ± √(16 + 20)', '2'), '√36 = 6'), lev(X12, tort('−4 ± 6', '2'))] },
      { say: 'Mínusszal mínusz 10 per 2, az mínusz 5. Plusszal 2 per 2, az 1.', show: [lev(X1, '−5'), lev(X2, '1')] },
    ] },
    // 5
    { kicker: '1. feladat', title: '1. ellenőrzés és pontozás', steps: [
      { say: 'Két jelöltünk van, a mínusz 5 és az 1. Vessük össze őket a kikötéssel, és helyettesítsünk is be!', show: [sor('indigo', '?', '√(−2x + 6) = x + 1'), KIK('−1 ≤ x ≤ 3')] },
      { say: 'A mínusz 5 nincs a mínusz 1 és 3 közötti intervallumban. Behelyettesítve: gyök alatt 16, az 4, a jobb oldal mínusz 4. Hamis gyök.', show: HAMIS('x = −5 → √16 = 4, jobb oldal: −4 ✗') },
      { say: 'Az 1: gyök alatt 4, az 2, és 1 plusz 1 is 2.', show: ELL('x = 1 → √4 = 2,   1 + 1 = 2 ✓') },
      { say: 'Az egyenlet megoldása az 1. A pontozás: a kikötés 1, a négyzetre emelés 1, a rendezés 1, a gyökök 1, az ellenőrzés 1 pont.', show: [valasz('x = <b>1</b>'), pontok('kikötés (−1 ≤ x ≤ 3) 1 + négyzetre emelés 1 + rendezés 1 + gyökök 1 + ellenőrzés 1 = 5 pont')] },
    ] },
    // 6
    { kicker: '2. feladat', title: 'Két gyökös tag', steps: [
      KARTYA('Gyakorló feladat két gyökkel: gyök alatt 2x plusz 1, mínusz gyök alatt x mínusz 3 egyenlő 2.', 2, 2, GY, null,
        'Oldja meg a valós számok halmazán!\n√(2x + 1) − √(x − 3) = 2'),
    ] },
    // 7
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Értelmezési tartomány: x legalább mínusz egyketted, és x legalább 3. Együtt: x legalább 3.', show: KIK('2x + 1 ≥ 0   és   x − 3 ≥ 0   ⟶   x ≥ 3') },
      { say: 'Szétválasztjuk a két gyököt: mindkét oldalhoz hozzáadunk gyök alatt x mínusz 3-at. Gyök alatt 2x plusz 1 egyenlő 2 plusz gyök alatt x mínusz 3. Mindkét oldal pozitív.', show: [lev('√(2x + 1) − √(x − 3)', '2', '+ √(x − 3)'), lev('√(2x + 1)', '2 + √(x − 3)', 'négyzetre emelés')] },
      { say: 'Négyzetre emelve: 2x plusz 1 egyenlő 4, plusz 4-szer gyök alatt x mínusz 3, plusz x mínusz 3.', show: lev('2x + 1', '4 + 4√(x − 3) + x − 3', '− x − 1') },
      { say: 'Mindkét oldalból kivonunk x-et és 1-et. A jobb oldalon 4 mínusz 3 mínusz 1 az nulla, így x egyenlő 4-szer gyök alatt x mínusz 3.', show: lev('x', '4√(x − 3)') },
    ] },
    // 8
    { kicker: '2. feladat', title: '2. második négyzetre emelés', steps: [
      { say: 'Mindkét oldal nemnegatív, újra négyzetre emelünk: x négyzet egyenlő 16-szor x mínusz 3. A 4-et is négyzetre kell emelni!', show: [lev('x', '4√(x − 3)', 'négyzetre emelés'), lev(N('x'), '16(x − 3)', 'zárójelbontás')] },
      { say: 'Felbontjuk a zárójelet: x négyzet egyenlő 16x mínusz 48. Nullára rendezve: x négyzet mínusz 16x plusz 48 egyenlő nulla.', show: [lev(N('x'), '16x − 48', '− 16x + 48'), lev(`${N('x')} − 16x + 48`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképlet: 16 plusz-mínusz gyök alatt 256 mínusz 192, osztva 2-vel. A gyök alatt 64 van, a gyöke 8.', show: [lev(X12, tort('16 ± √(256 − 192)', '2'), '√64 = 8'), lev(X12, tort('16 ± 8', '2'))] },
      { say: 'Mínusszal 8 per 2, az 4. Plusszal 24 per 2, az 12.', show: [lev(X1, '4'), lev(X2, '12')] },
      { say: 'Ellenőrzés: 4-nél gyök alatt 9 mínusz gyök alatt 1, az 3 mínusz 1, vagyis 2. 12-nél gyök alatt 25 mínusz gyök alatt 9, az 5 mínusz 3, ez is 2.', show: ELL('x = 4 → 3 − 1 = 2 ✓,      x = 12 → 5 − 3 = 2 ✓') },
      { say: 'Most mindkét jelölt megoldás. Ezért kell ellenőrizni, és nem találgatni!', show: valasz('x₁ = <b>4</b>,   x₂ = <b>12</b>') },
    ] },
    // 9
    { kicker: '3. feladat', title: 'Abszolútérték egy sorozatban', steps: [
      KARTYA('A harmadik feladat a 2026. májusi emelt érettségi 5. b) része, 6 pontért. Egy számtani sorozat első tagja 2, a differenciája mínusz 0,2. Az első n tag összegének abszolútértéke éppen n. Határozd meg n lehetséges értékeit!', 3, 2, '2026. május · II. rész, 5. b)', 6,
        'Egy számtani sorozat első tagja 2, differenciája –0,2. Az első n tag összegének abszolútértéke éppen n.\nHatározza meg n lehetséges értékeit!'),
      { say: 'Az ötlet: írd fel az összegképletet, és egy abszolútértékes egyenletet kapsz n-re.', show: kiemelt('amber', 'Ötlet', `S<sub>n</sub> = ${T('2a₁ + (n − 1)d', '2')} · n,      |S<sub>n</sub>| = n`) },
    ] },
    // 10
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Az összegképletbe helyettesítve az egyenlet: abszolútérték 2-szer 2, plusz n mínusz 1-szer mínusz 0,2, per 2, szorozva n-nel, egyenlő n.', show: sor('blue', '•', `|S<sub>n</sub>| = |${T('2 · 2 + (n − 1) · (−0,2)', '2')} · n| = n`) },
      { say: 'Az n pozitív egész, így az abszolútérték belseje vagy n, vagy mínusz n. Első eset: a belseje n. Szorzunk 2-vel, osztunk n-nel: 4 mínusz 0,2-szer n mínusz 1 egyenlő 2.', show: [lev(`${T('4 − 0,2(n − 1)', '2')} · n`, 'n', '· 2,   : n'), lev('4 − 0,2(n − 1)', '2', 'zárójelbontás')] },
      { say: 'Felbontjuk a zárójelet: 4,2 mínusz 0,2n egyenlő 2. Hozzáadunk 0,2n-t, kivonunk 2-t: 2,2 egyenlő 0,2n. Osztunk 0,2-del: n egyenlő 11.', show: [lev('4,2 − 0,2n', '2', '+ 0,2n − 2'), lev('2,2', '0,2n', ': 0,2'), lev('11', 'n')] },
      { say: 'Második eset: a belseje mínusz n. Ugyanígy szorzunk 2-vel, osztunk n-nel: 4 mínusz 0,2-szer n mínusz 1 egyenlő mínusz 2.', show: [lev(`${T('4 − 0,2(n − 1)', '2')} · n`, '−n', '· 2,   : n', LILAUJ), lev('4 − 0,2(n − 1)', '−2', 'zárójelbontás', LILA)] },
      { say: 'Zárójelbontás után 4,2 mínusz 0,2n egyenlő mínusz 2. Hozzáadunk 0,2n-t és 2-t: 6,2 egyenlő 0,2n. Osztunk 0,2-del: n egyenlő 31.', show: [lev('4,2 − 0,2n', '−2', '+ 0,2n + 2', LILA), lev('6,2', '0,2n', ': 0,2', LILA), lev('31', 'n', null, LILA)] },
    ] },
    // 11
    { kicker: '3. feladat', title: '3. ellenőrzés és pontozás', steps: [
      { say: 'Két értéket kaptunk: 11 és 31. Mindkettő pozitív egész szám, tehát lehet tagok száma.', show: sor('blue', '•', 'n = 11   és   n = 31:   pozitív egész számok') },
      { say: 'Ellenőrzés: az első 11 tag összege 11, az első 31 tagé mínusz 31. Mindkettő abszolútértéke éppen n.', show: ELL('S₁₁ = 11,   S₃₁ = −31   ⟶   |S₁₁| = 11 ✓,   |S₃₁| = 31 ✓') },
      { say: 'Az n lehetséges értékei: 11 és 31. A pontozás: az egyenlet felírása 1, a két eset 2-2, az ellenőrzés 1 pont.', show: [valasz('n = <b>11</b>   vagy   n = <b>31</b>'), pontok('egyenlet 1 + 1. eset 1 + n = 11: 1 + 2. eset 1 + n = 31: 1 + ellenőrzés 1 = 6 pont')] },
    ] },
    // 12
    { kicker: '4. feladat', title: 'Másodfokú kifejezés abszolútértéke', steps: [
      KARTYA('Itt a videó eleji kérdés! Gyakorló feladat: abszolútérték x négyzet mínusz 5x egyenlő 6.', 4, 2, GY, null,
        `Oldja meg a valós számok halmazán!\n|${N('x')} − 5x| = 6`),
    ] },
    // 13
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'A jobb oldal pozitív szám, ezért két eset van: a belseje 6, vagy mínusz 6. Nem kell tartományokra bontani! Az első eset: x négyzet mínusz 5x egyenlő 6.', show: [lev(`|${N('x')} − 5x|`, '6', 'két eset'), lev(`${N('x')} − 5x`, '6', '− 6', { uj: true })] },
      { say: 'Kivonunk 6-ot: x négyzet mínusz 5x mínusz 6 egyenlő nulla. A megoldóképlet: 5 plusz-mínusz gyök alatt 25 plusz 24, osztva 2-vel. A gyök alatt 49 van, a gyöke 7.', show: [lev(`${N('x')} − 5x − 6`, '0', 'megoldóképlet'), lev(X12, tort('5 ± √(25 + 24)', '2'), '√49 = 7'), lev(X12, tort('5 ± 7', '2'))] },
      { say: 'Plusszal 12 per 2, az 6. Mínusszal mínusz 2 per 2, az mínusz 1.', show: [lev(X1, '6'), lev(X2, '−1')] },
    ] },
    // 14
    { kicker: '4. feladat', title: '4. megoldás – a második eset', steps: [
      { say: 'Második eset: x négyzet mínusz 5x egyenlő mínusz 6. Hozzáadunk 6-ot: x négyzet mínusz 5x plusz 6 egyenlő nulla.', show: [lev(`${N('x')} − 5x`, '−6', '+ 6', LILA), lev(`${N('x')} − 5x + 6`, '0', 'megoldóképlet', LILA)] },
      { say: 'A megoldóképlet: 5 plusz-mínusz gyök alatt 25 mínusz 24, osztva 2-vel. A gyök alatt 1 van, a gyöke 1.', show: [lev('x<sub>3,4</sub>', tort('5 ± √(25 − 24)', '2'), '√1 = 1', LILA), lev('x<sub>3,4</sub>', tort('5 ± 1', '2'), null, LILA)] },
      { say: 'Mínusszal 4 per 2, az 2. Plusszal 6 per 2, az 3.', show: [lev(X3, '2', null, LILA), lev(X4, '3', null, LILA)] },
      { say: 'Ellenőrzés: 6-nál és mínusz 1-nél a belseje 6, 2-nél és 3-nál mínusz 6. Mindegyik abszolútértéke 6.', show: ELL('x = 6, −1 → |6| = 6 ✓;      x = 2, 3 → |−6| = 6 ✓') },
      { say: 'A videó eleji kérdés válasza: négy megoldás van! Mínusz 1, 2, 3 és 6.', show: valasz('x ∈ { <b>−1;  2;  3;  6</b> }') },
      { say: 'Tipikus hiba: csak az első esetet nézni, és két megoldással megállni. A mínusz 6-os eset is ad két gyököt!', show: sor('red', '!', 'csak a +6-os eset?   Két megoldás elveszett!') },
    ] },
    // 15
    { kicker: '5. feladat', title: 'Összetett függvény', steps: [
      KARTYA('Az ötödik feladat a 2023. májusi emelt érettségi 8. a) része, 7 pontért. Legyen f, x egyenlő 2x mínusz 1, és g, x egyenlő gyök x, mindkettő az 1-től végtelenig tartó intervallumon. Oldd meg az f g x egyenlő g f x egyenletet!', 5, 3, '2023. május · II. rész, 8. a)', 7,
        'Legyen  f: [1; ∞[ → [1; ∞[,  x ↦ 2x − 1,  és  g: [1; ∞[ → [1; ∞[,  x ↦ √x.\nOldja meg az  f(g(x)) = g(f(x))  egyenletet!'),
      { say: 'Az ötlet: írd fel a két összetett függvényt. Két gyökös tagot kapsz, ugyanúgy, mint a második feladatban.', show: kiemelt('amber', 'Ötlet', 'f(g(x)): előbb gyököt vonunk, aztán 2-vel szorzunk és 1-et vonunk le.') },
    ] },
    // 16
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'f g x: előbb g, vagyis gyök x, aztán f: 2-szer gyök x mínusz 1. g f x: előbb f, aztán gyök: gyök alatt 2x mínusz 1.', show: sor('blue', '•', 'f(g(x)) = 2√x − 1,      g(f(x)) = √(2x − 1)      (x ≥ 1)') },
      { say: 'A megoldandó egyenlet: 2 gyök x mínusz 1 egyenlő gyök alatt 2x mínusz 1, ahol x legalább 1. Itt mindkét oldal pozitív. Négyzetre emelve: 4x mínusz 4 gyök x plusz 1 egyenlő 2x mínusz 1.', show: [lev('2√x − 1', '√(2x − 1)', 'négyzetre emelés'), lev('4x − 4√x + 1', '2x − 1', '− 2x + 4√x + 1')] },
      { say: 'Kivonunk 2x-et, hozzáadunk 4 gyök x-et és 1-et: 2x plusz 2 egyenlő 4 gyök x. Osztunk 2-vel: x plusz 1 egyenlő 2 gyök x.', show: [lev('2x + 2', '4√x', ': 2'), lev('x + 1', '2√x', 'négyzetre emelés')] },
      { say: 'Mindkét oldal pozitív, újra négyzetre emelünk: x négyzet plusz 2x plusz 1 egyenlő 4x. Kivonunk 4x-et: x négyzet mínusz 2x plusz 1 egyenlő nulla.', show: [lev(`${N('x')} + 2x + 1`, '4x', '− 4x'), lev(`${N('x')} − 2x + 1`, '0', 'teljes négyzet')] },
      { say: 'Ez egy teljes négyzet: x mínusz 1 a négyzeten egyenlő nulla. Egy négyzet csak akkor nulla, ha az alapja nulla, tehát x egyenlő 1.', show: [lev(N('(x − 1)'), '0', 'x − 1 = 0'), lev('x', '1')] },
    ] },
    // 17
    { kicker: '5. feladat', title: '5. ellenőrzés és pontozás', steps: [
      { say: 'Ellenőrzés: x egyenlő 1-nél a bal oldal 2-szer 1 mínusz 1, az 1. A jobb oldal gyök alatt 1, az is 1.', show: ELL('x = 1 → 2 · 1 − 1 = 1,   √1 = 1 ✓') },
      { say: 'Az egyetlen megoldás az 1. Szép rövidítés: az x plusz 1 egyenlő 2 gyök x átírható így: gyök x mínusz 1 a négyzeten nulla.', show: [valasz('x = <b>1</b>'), jegyzet(`x − 2√x + 1 = 0   ⟺   ${N('(√x − 1)')} = 0   ⟶   √x = 1`)] },
      { say: 'A pontozás: a két összetett függvény 1-1 pont.', show: pontok('f(g(x)) = 2√x − 1: 1 + g(f(x)) = √(2x − 1): 1') },
      { say: 'Az első négyzetre emelés 1, a rendezés 1, a második négyzetre emelés 1, az x egyenlő 1 szintén 1, és az ellenőrzés is 1 pont. Összesen 7.', show: pontok('1. négyzetre emelés 1 + x + 1 = 2√x: 1 + 2. négyzetre emelés 1 + x = 1: 1 + ellenőrzés 1 = 7 pont') },
      { say: 'Tipikus hiba: a két függvényt fordított sorrendben alkalmazni. f g x-nél a g hat először, hiszen az van belül!', show: sor('red', '!', 'f(g(x)): <b>belül</b> a g, tehát előbb gyököt vonunk!') },
    ] },
    // 18
    { kicker: '6. feladat', title: 'Abszolútérték és trigonometria', steps: [
      KARTYA('A hatodik feladat a 2024. októberi emelt érettségi 3. a) része, 8 pontért. Oldd meg a valós számok halmazán: abszolútérték 2 szinusz négyzet x plusz 7 szinusz x plusz 1 egyenlő 5.', 6, 3, '2024. október · I. rész, 3. a)', 8,
        `Oldja meg az alábbi egyenletet a valós számok halmazán!\n|2 sin${'<sup>2</sup>'} x + 7 sin x + 1| = 5`),
      { say: 'Az ötlet: a jobb oldal pozitív szám, tehát két eset van. Mindkét eset sin x-ben másodfokú egyenlet.', show: kiemelt('amber', 'Ötlet', 'Két eset (+5 és −5), mindkettő másodfokú sin x-re.') },
    ] },
    // 19
    { kicker: '6. feladat', title: '6. megoldás – I. eset', steps: [
      { say: 'Az első eset: az abszolútérték belseje 5. Kivonunk 5-öt: 2 szinusz négyzet x plusz 7 szinusz x mínusz 4 egyenlő nulla.', show: [lev(`|2 ${SIN2} + 7 sin x + 1|`, '5', 'két eset'), lev(`2 ${SIN2} + 7 sin x + 1`, '5', '− 5', { uj: true }), lev(`2 ${SIN2} + 7 sin x − 4`, '0', 'megoldóképlet')] },
      { say: 'Ez szinusz x-ben másodfokú. A megoldóképlet: mínusz 7 plusz-mínusz gyök alatt 49 plusz 32, osztva 4-gyel. A gyök alatt 81 van, a gyöke 9.', show: [lev('sin x', tort('−7 ± √(49 + 32)', '4'), '√81 = 9'), lev('sin x', tort('−7 ± 9', '4'))] },
      { say: 'Plusszal 2 per 4, az 0,5. Mínusszal mínusz 16 per 4, az mínusz 4.', show: [lev('sin x', '0,5'), lev('sin x', '−4')] },
    ] },
    // 20
    { kicker: '6. feladat', title: '6. megoldás – II. eset', steps: [
      { say: 'Második eset: a belseje mínusz 5. Hozzáadunk 5-öt: 2 szinusz négyzet x plusz 7 szinusz x plusz 6 egyenlő nulla.', show: [lev(`2 ${SIN2} + 7 sin x + 1`, '−5', '+ 5', LILA), lev(`2 ${SIN2} + 7 sin x + 6`, '0', 'megoldóképlet', LILA)] },
      { say: 'A megoldóképlet: mínusz 7 plusz-mínusz gyök alatt 49 mínusz 48, osztva 4-gyel. A gyök alatt 1 van, a gyöke 1.', show: [lev('sin x', tort('−7 ± √(49 − 48)', '4'), '√1 = 1', LILA), lev('sin x', tort('−7 ± 1', '4'), null, LILA)] },
      { say: 'Plusszal mínusz 6 per 4, az mínusz 1,5. Mínusszal mínusz 8 per 4, az mínusz 2.', show: [lev('sin x', '−1,5', null, LILA), lev('sin x', '−2', null, LILA)] },
    ] },
    // 21
    { kicker: '6. feladat', title: '6. megoldás – a szögek', steps: [
      { say: 'Négy számot kaptunk szinusz x-re. A szinusz értéke mínusz 1 és 1 közé esik, ezért a négy szám közül csak a 0,5 lehetséges.', show: sor('purple', '•', 'sin x:   0,5;   −4;   −1,5;   −2;      de   −1 ≤ sin x ≤ 1') },
      { say: 'Szinusz x egyenlő 0,5. A szinusz 0,5 a pí hatodnál és az öt pí hatodnál, és ezek 2 pí szerint ismétlődnek.', show: [lev('sin x', '0,5'), lev(X1, `${tort('π', '6')} + 2kπ`, 'k ∈ ℤ'), lev(X2, `${tort('5π', '6')} + 2kπ`, 'k ∈ ℤ')] },
      { say: 'Ellenőrzés: ha szinusz x 0,5, akkor 2-szer 0,25, plusz 3,5, plusz 1, az pont 5.', show: ELL('sin x = 0,5 → |0,5 + 3,5 + 1| = 5 ✓') },
      { say: 'A pontozás: a két eset felírása és megoldása 2-2 pont, a 0,5 kiválasztása 1, a megoldások 2, az ellenőrzés 1 pont. Fokban megadva, vagy a periódus nélkül 1-1 pont levonás jár!',
        show: [valasz('x = <b>π/6 + 2kπ</b>   vagy   x = <b>5π/6 + 2kπ</b>,   k ∈ ℤ'), pontok('I. eset 1 + gyökei 1 + II. eset 1 + gyökei 1 + sin x = 0,5: 1 + megoldások 2 + ellenőrzés 1 = 8 pont')] },
    ] },
    // 22
    { kicker: '7. feladat', title: 'Két abszolútérték és egy x', steps: [
      KARTYA('Az utolsó feladat gyakorló feladat: abszolútérték x mínusz 2, plusz abszolútérték x mínusz 6, egyenlő x.', 7, 3, GY, null,
        'Oldja meg a valós számok halmazán!\n|x − 2| + |x − 6| = x'),
    ] },
    // 23
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'A töréspontok: 2 és 6. Három tartományt kapunk.', show: sor('indigo', '?', '|x − 2| + |x − 6| = x;      töréspontok:   x = 2   és   x = 6') },
      { say: '2 előtt mindkét belső negatív: 2 mínusz x plusz 6 mínusz x egyenlő x. Összevonva 8 mínusz 2x egyenlő x.', show: [sor('blue', 'I.', 'x &lt; 2:   (2 − x) + (6 − x) = x'), lev('8 − 2x', 'x', '+ 2x')] },
      { say: 'Hozzáadunk 2x-et: 8 egyenlő 3x. Osztunk 3-mal: x egyenlő nyolc harmad. De az nagyobb, mint 2: nem fogadjuk el.', show: [lev('8', '3x', ': 3'), lev(tort('8', '3'), 'x', '8/3 &lt; 2?   ✗')] },
      { say: '2 és 6 között: x mínusz 2 plusz 6 mínusz x, az 4. Tehát 4 egyenlő x. A 4 benne van a tartományban.', show: [sor('purple', 'II.', '2 ≤ x &lt; 6:   (x − 2) + (6 − x) = x'), lev('4', 'x', '2 ≤ 4 &lt; 6   ✓', LILA)] },
      { say: '6-tól kezdve mindkét belső nemnegatív: összevonva 2x mínusz 8 egyenlő x. Kivonunk x-et, hozzáadunk 8-at: x egyenlő 8. Ez is benne van.', show: [sor('green', 'III.', 'x ≥ 6:   (x − 2) + (x − 6) = x'), lev('2x − 8', 'x', '− x + 8'), lev('x', '8', '8 ≥ 6   ✓')] },
    ] },
    // 24
    { kicker: '7. feladat', title: '7. összegzés és ellenőrzés', steps: [
      { say: 'Foglaljuk táblázatba a három tartományt!', show: [fej(['tartomány', 'felbontva', 'megoldás', 'elfogadjuk?'], O4), tabla(['x &lt; 2', '(2 − x) + (6 − x) = x', 'x = 8/3', '✗  8/3 ∉'], O4), tabla(['2 ≤ x &lt; 6', '(x − 2) + (6 − x) = x', 'x = 4', '✓'], O4), tabla(['x ≥ 6', '(x − 2) + (x − 6) = x', 'x = 8', '✓'], O4)] },
      { say: 'Ellenőrzés: 4-nél 2 plusz 2, az 4. 8-nál 6 plusz 2, az 8. A megoldások: 4 és 8.', show: [ELL('x = 4 → 2 + 2 = 4 ✓,      x = 8 → 6 + 2 = 8 ✓'), valasz('x₁ = <b>4</b>,   x₂ = <b>8</b>')] },
    ] },
    // 25
    { kicker: '7. feladat', title: 'A grafikus kép', steps: [
      { say: 'Nézzük meg grafikonon is! A bal oldal grafikonja egy kád alakú töröttvonal: 2 és 6 között vízszintes, a magassága 4.',
        show: [{ ...A.abra('k', KAD, 'koordináta-rendszer: y = |x − 2| + |x − 6| és y = x grafikonja'), bal: true, w: 600 }, cs('k', { mutat: ['f'] }), sor('purple', '1', 'y = |x − 2| + |x − 6|:   2 és 6 között végig 4')] },
      { say: 'A jobb oldal az y egyenlő x egyenes.', show: [cs('k', { mutat: ['e'] }), sor('blue', '2', 'y = x')] },
      { say: 'Két metszéspontjuk van: a 4; 4 és a 8; 8 pont. Pontosan a két megoldás!', show: [cs('k', { mutat: ['P', 'Q'] }), sor('green', '3', 'metszéspontok:   x = 4   és   x = 8')] },
      { say: 'A bal szár meredeken lejt, és 2 előtt végig az egyenes fölött halad, ezért ott nincs metszéspont. Ezt mutatta a nyolc harmad elvetése is.', show: jegyzet('x &lt; 2: a töröttvonal az egyenes fölött halad, ott nincs metszéspont.') },
    ] },
    // 26
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Az értelmezési tartomány és az értékkészlet együtt adja a kikötést.', show: sor('blue', '1', 'értelmezési tartomány + értékkészlet = kikötés') },
      { say: 'Két négyzetre emelés után mindig ellenőrizz, akkor is, ha minden jónak tűnik.', show: sor('purple', '2', 'kétszeri négyzetre emelés ⟶ mindig ellenőrzés') },
      { say: 'Ha az abszolútérték egy pozitív számmal egyenlő, két esetet kapsz, és mindkettőt végig kell vinni.', show: sor('green', '3', '|A| = 5 ⟶ A = 5 vagy A = −5: mindkét ág!') },
      { say: 'Esetszétválasztásnál csak a saját tartományba eső gyököt fogadd el.', show: sor('amber', '4', 'esetszétválasztás: csak a saját tartomány gyöke') },
    ] },
    // 27
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás: gyök alatt x plusz 5, plusz gyök alatt x mínusz 3 egyenlő 4.',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Oldja meg a valós számok halmazán!\n√(x + 5) + √(x − 3) = 4' } },
      { say: 'Segítség: most összeg van, mindkét oldal pozitív. Négyzetre emelés után a két gyök szorzata marad: izoláld, és emelj még egyszer! Meglepetés: az x négyzet kiesik.', show: jegyzet('Négyzetre emelés után: √((x + 5)(x − 3)) = 7 − x   (x ≤ 7)') },
      { say: 'Az eredmény: x egyenlő 4. Ellenőrzés: 3 plusz 1, az 4. Szia, a következő videóban találkozunk!', show: eredmeny('Megoldás: x = 4   (√9 + √1 = 4)') },
    ] },
  ],
};
