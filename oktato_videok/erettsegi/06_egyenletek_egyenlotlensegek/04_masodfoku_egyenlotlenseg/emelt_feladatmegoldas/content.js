// Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek · 6.4 Másodfokú egyenlőtlenségek · EMELT SZINTŰ FELADATMEGOLDÁS
// Négy hivatalos (OH) emelt szintű feladat (2026. május 1. a), 2022. május 7. b), 2023. október 8. b), 2021. október 6. a); 22 pont),
// a pontozás a javítási-értékelési útmutatókból; három saját, emelt szintű gyakorló feladat és a házi kihívás.
// A 2021. október 1. b), c) (szintén másodfokú egyenlőtlenség) már az 1.3 emelt feladatmegoldóban szerepel: arra csak visszautalunk.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { elojel, oszlopok } = require('../abrak64');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;
const T = tort;
const GY = 'Gyakorló feladat';
const X1 = 'x<sub>1</sub>', X2 = 'x<sub>2</sub>', X12 = 'x<sub>1,2</sub>', NAGY = { jel: '&gt;' }, KIS = { jel: '&lt;' }, NE = { jel: '≥' }, KE = { jel: '≤' };
// a másodfokú kifejezés gyökei három sorban: GYOKOK('x² − 5x + 6', 'összeg: 5,   szorzat: 6', 2, 3); o.v: az ismeretlen betűje
const GYOKOK = (kif, muv, a, b, { v = 'x', uj = true, ...o } = {}) => [lev(kif, '0', muv, { uj, ...o }), lev(v + '<sub>1</sub>', a, null, o), lev(v + '<sub>2</sub>', b, null, o)];
const OSSZ = (o, sz) => `összeg: ${o},   szorzat: ${sz}`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 280, axisY: 200, padL: 230, koz: 70, big, ...o });
const TABLA = (id, o, leiras, w) => ({ ...A.abra(id, elojel({ sz: w, ...o }), leiras), w });

// ---- Egyenlő szárú háromszög (2021. október 6. a): alap 18, szár b, magasság m ----
//   kulcsok: h (háromszög, látszik), m (a magasság és a felirata), d (a derékszögű fél háromszög kiemelése)
const HX = 60, HY = 360, HB = 420, HM = 300;
const HAROMSZOG = A.svg(HB + 2 * HX, HY + 70,
  A.resz('d', `<path data-sz="" d="M${HX + HB / 2} ${HY - HM}L${HX + HB} ${HY}L${HX + HB / 2} ${HY}Z" fill="${A.C.sarga}"/>`, true)
  + A.resz('h', `<path d="M${HX} ${HY}L${HX + HB} ${HY}L${HX + HB / 2} ${HY - HM}Z" fill="none" stroke="${A.VON}" stroke-width="6" stroke-linejoin="round"/>`
    + A.tx(HX + HB / 2, HY + 40, '18 cm', 40, { c: A.TON.blue })
    + A.tx(HX + HB / 4 - 34, HY - HM / 2 - 10, 'b', 46, { c: A.TON.purple }) + A.tx(HX + (3 * HB) / 4 + 34, HY - HM / 2 - 10, 'b', 46, { c: A.TON.purple }))
  + A.resz('m', A.huz(`M${HX + HB / 2} ${HY - HM}V${HY}`, A.TON.red, 5)
    + `<path d="M${HX + HB / 2} ${HY - 26}h26v26" fill="none" stroke="${A.TON.red}" stroke-width="4"/>`
    + A.tx(HX + HB / 2 + 30, HY - HM / 2 + 20, 'm', 46, { c: A.TON.red, a: 'start' }) + A.tx(HX + (3 * HB) / 4 - 10, HY - 24, '9', 36, { c: A.TON.red }), true), 470);

module.exports = {
  id: 'erettsegi_6_4_emelt_masodfoku_egyenlotlenseg_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Másodfokú egyenlőtlenségek – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megtanultad az előjeltáblázatot és a paraméteres feladatokat. Most négy igazi emelt szintű érettségi feladat jön, ez 22 pont, és három gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Mely számokra igaz, hogy a negyedik hatványuk kisebb, mint a négyzetük? A 2-re biztosan nem: 16 nem kisebb, mint 4. De van ilyen szám?',
      show: [{ t: 'iras', text: 'x⁴ < x²', at: 0.2 }, { t: 'iras', text: '2: 16 < 4 ✗', at: 0.5 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Az ötödik feladat után megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz törtes egyenlőtlenség, egyenlőtlenségrendszer, nyereség és valószínűség, paraméter, és egy ókori egyiptomi képlet.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Törtes egyenlőtlenség', szo: 'törtes' }, { html: 'Egyenlőtlenségrendszer', szo: 'egyenlőtlenségrendszer' },
        { html: 'Nyereség, valószínűség', szo: 'valószínűség' }, { html: 'Paraméter, geometria', szo: 'egyiptomi' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6.4', title: 'Másodfokú egyenlőtlenségek – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Bemelegítés: törtes egyenlőtlenség', steps: [
      { say: 'Oldd meg a valós számok halmazán: 3x plusz 2 per x mínusz 1 kisebb, mint 2! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(1, 1, GY, null, `Oldd meg a valós számok halmazán!\n${T('3x + 2', 'x − 1')} &lt; 2`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Kikötés: x nem lehet 1. Nem szorzunk be! Mindkét oldalból kivonok 2-t.', show: [lev(T('3x + 2', 'x − 1'), '2', '− 2      (x ≠ 1)', KIS), lev(`${T('3x + 2', 'x − 1')} − 2`, '0', 'közös nevező', KIS)] },
      { say: 'Közös nevezőre hozok: a számlálóban 3x plusz 2, mínusz 2-szer x mínusz 1. Kibontva 3x plusz 2 mínusz 2x plusz 2, az x plusz 4.', show: [lev(T('3x + 2 − 2(x − 1)', 'x − 1'), '0', 'összevonás', KIS), lev(T('x + 4', 'x − 1'), '0', null, KIS)] },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: a tört előjele', steps: [
      { say: 'A tört akkor negatív, ha a számláló és a nevező ellentétes előjelű. A zérushelyek mínusz 4 és 1, és a tört a kettő között negatív.', show: [lev(T('x + 4', 'x − 1'), '0', 'zérushelyek: −4 és 1', KIS), sor('purple', '•', 'a kettő között negatív:   −4 &lt; x &lt; 1')] },
      { say: 'Ellenőrzés az eredeti egyenlőtlenségben: a 0-nál 2 per mínusz 1, az mínusz 2, ez kisebb 2-nél. A 2-nél 8 per 1, az 8, és a 2 nincs is benne.', show: ELL(`x = 0 → ${T('2', '−1')} = −2 &lt; 2 ✓      x = 2 → 8 &lt; 2 ✗ (nincs is benne)`) },
      { say: 'A megoldás: mínusz 4-től 1-ig, nyílt intervallum.', show: valasz('M = ]−4; 1[') },
      { say: 'Aki beszoroz x mínusz 1-gyel, az x kisebb, mint 4-et kap. Ez az 1 és 4 közötti számokra hamis megoldást ad, a nevező előjele miatt.', show: jegyzet('Beszorzással x &lt; 4 jönne ki: pl. x = 2 hamis „megoldás”!') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Egyenlőtlenségrendszer', steps: [
      { say: 'Oldd meg az egyenlőtlenségrendszert a valós számok halmazán! Az első: x négyzet mínusz 2x mínusz 15 kisebb vagy egyenlő x mínusz 2 a négyzeten. A második: 2x négyzet mínusz 9x mínusz 18 nagyobb vagy egyenlő nulla. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(2, 2, '2026. május · 1. a)', 6, `Oldja meg az alábbi egyenlőtlenségrendszert a valós számok halmazán!\n${N('x')} − 2x − 15 ≤ ${N('(x − 2)')}\n2${N('x')} − 9x − 18 ≥ 0`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Az első egyenlőtlenségben kibontom a négyzetet: x négyzet mínusz 4x plusz 4. Mindkét oldalból kivonok x négyzetet, az x négyzetek kiesnek! Hozzáadok 4x-et és 15-öt: 2x kisebb vagy egyenlő 19.',
      show: [lev(`${N('x')} − 2x − 15`, N('(x − 2)'), 'zárójelbontás', KE), lev(`${N('x')} − 2x − 15`, `${N('x')} − 4x + 4`, `− ${N('x')} + 4x + 15`, KE)] },
      { say: 'Osztok 2-vel: x kisebb vagy egyenlő 9,5.', show: [lev('2x', '19', ': 2', KE), lev('x', '9,5', null, KE)] },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: a második egyenlőtlenség', steps: [
      { say: 'A második másodfokú. A gyökök a megoldóképletből: 9 plusz-mínusz gyök alatt 81 plusz 144, osztva 4-gyel. A gyök alatt 225, a gyöke 15.',
      show: [lev(`2${N('x')} − 9x − 18`, '0', null, { tone: 'purple' }), lev(X12, T('9 ± √(81 + 144)', '4'), null, { tone: 'purple' }), lev(X12, T('9 ± 15', '4'), null, { tone: 'purple' })] },
      { say: 'A gyökök: mínusz 6 per 4, az mínusz 1,5, és 24 per 4, az 6.', show: [lev(X1, '−1,5', null, { tone: 'purple' }), lev(X2, '6', null, { tone: 'purple' })] },
      { say: 'A főegyüttható pozitív, a parabola felfelé nyílik, a nem negatív rész kívül van: x kisebb vagy egyenlő mínusz 1,5, vagy nagyobb vagy egyenlő 6.', show: sor('purple', '•', 'a = 2 &gt; 0, ≥ 0: a gyökökön kívül:   x ≤ −1,5   vagy   x ≥ 6') },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: a metszet', steps: [
      { say: 'A két megoldáshalmaz metszete a számegyenesen:',
        show: [VONAL('m', -3, 11, [6]), { t: 'do', id: 'm', szakasz: [{ a: null, b: 9.5, zb: true, tone: 'blue', szint: 2, nev: '1.' }, { a: null, b: -1.5, zb: true, tone: 'purple', szint: 1, nev: '2.' }, { a: 6, b: null, za: true, tone: 'purple', szint: 1 }], delay: 1.0 }] },
      { say: 'Mindkét feltételnek teljesülnie kell. A közös rész: x kisebb vagy egyenlő mínusz 1,5, vagy x 6 és 9,5 között, a végpontokkal együtt.', show: valasz('x ≤ −1,5   vagy   6 ≤ x ≤ 9,5          ]−∞; −1,5] ∪ [6; 9,5]') },
      { say: 'Ellenőrzés a 7-tel: az első egyenlőtlenségben 49 mínusz 14 mínusz 15, az 20, a jobb oldal 25, rendben. A másodikban 98 mínusz 63 mínusz 18, az 17, ez nem negatív.',
        show: ELL('x = 7 → 20 ≤ 25 ✓   és   17 ≥ 0 ✓') },
      { say: 'Egy rossz szám is: a 10-nél az első egyenlőtlenség 65 kisebb vagy egyenlő 64 lenne, ez hamis. A 10 tényleg nincs benne.', show: sor('red', '✗', 'x = 10 → 65 ≤ 64 hamis   (a 10 nincs is benne)') },
      { say: 'Ez 6 pont: a kibontás 1, az x kisebb vagy egyenlő 9,5 1, a gyökök 1, a főegyüttható pozitív, vagy egy jó ábra, 1, a második megoldáshalmaza 1, és a metszet 1.',
        show: telj(pontok('kibontás 1 + x ≤ 9,5: 1 + gyökök 1 + a &gt; 0 (vagy ábra) 1 + x ≤ −1,5 vagy x ≥ 6: 1 + metszet 1')) },
      { say: 'A csapda az első egyenlőtlenség: aki nem bontja ki a négyzetet, és másodfokúként kezdi el oldani, sok időt veszít. Mindig bonts ki, és nézd meg, mi esik ki!', show: jegyzet(`Az ${N('x')} kiesik: az első egyenlőtlenség valójában <b>elsőfokú</b>!`) },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Mikor nyereséges a termelés?', steps: [
      { say: 'Egy cég x tonna lisztet állít elő naponta, x 0 és 5 között van. A napi nyereség tízezer tallérban: n egyenlő 0,8x négyzet-szer x mínusz 3-szor 1,5 mínusz x. Mutasd meg, hogy csak az 1,5 és 3 közötti x esetén nyereséges a napi termelés! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(3, 2, '2022. május · 7. b)', 4, `Ha egy cég x tonna lisztet állít elő egy nap alatt (0 &lt; x &lt; 5), és ezt el is adja, akkor a napi nyereséget (tízezer tallérban) az\nn(x) = 0,8${N('x')}(x − 3)(1,5 − x)   képlet adja meg. (Negatív érték veszteséget jelent.)\nMutassa meg, hogy csak 1,5 &lt; x &lt; 3 esetén nyereséges a napi termelés!`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Nyereség akkor van, ha n pozitív. A 0,8x négyzet pozitív, hiszen x nagyobb, mint nulla. Ez a tényező nem befolyásolja az előjelet.', show: sor('blue', '1', `0 &lt; x &lt; 5   ⟶   0,8${N('x')} &gt; 0`) },
      { say: 'Tehát pontosan akkor van nyereség, ha x mínusz 3-szor 1,5 mínusz x pozitív. Egy szorzat akkor pozitív, ha a két tényező azonos előjelű.', show: sor('blue', '2', 'n(x) &gt; 0   ⟺   (x − 3)(1,5 − x) &gt; 0') },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: előjelvizsgálat', steps: [
      { say: 'Nézzük a két tényező előjelét! Mindkettő pozitív nem lehet: akkor x nagyobb lenne 3-nál és kisebb 1,5-nél. Mindkettő negatív: x kisebb, mint 3, és nagyobb, mint 1,5. Ezzel beláttuk az állítást.',
        show: sor('purple', '3', 'mindkettő pozitív: x &gt; 3 és x &lt; 1,5 – lehetetlen;      mindkettő negatív: 1,5 &lt; x &lt; 3 ✓') },
      { say: 'Másképp is mehet: a szorzat egy lefelé nyíló parabola, a gyökei 1,5 és 3, és a kettő között pozitív.', show: eredmeny('n(x) &gt; 0   ⟺   1,5 &lt; x &lt; 3') },
      { say: 'Ez 4 pont: az x négyzet pozitivitása 1, a szorzat feltétele 1, és az előjelvizsgálat 2. Ellenőrzésként: 2 tonnánál 3,2-szer mínusz 1-szer mínusz 0,5, az 1,6, vagyis 16 ezer tallér nyereség.',
        show: [telj(pontok(`${N('x')} &gt; 0: 1 + (x − 3)(1,5 − x) &gt; 0: 1 + előjelvizsgálat, 1,5 &lt; x &lt; 3: 2`)), ELL('x = 2 → n = 3,2 · (−1) · (−0,5) = 1,6 &gt; 0 ✓')] },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Valószínűség: legfeljebb 0,01', steps: [
      { say: 'Egy játékban a tartományok közötti átjárók egymástól függetlenül p valószínűséggel vannak nyitva, p 0 és 1 között. Az a) részben kiderült: annak valószínűsége, hogy az A tartományból nem lehet kijutni, 1 mínusz 2p plusz p négyzet. Hogyan válasszuk meg p-t, hogy ez legfeljebb 0,01 legyen? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(4, 2, '2023. október · 8. b)', 3, `Az átjárók a többitől függetlenül p valószínűséggel vannak nyitva (0 &lt; p &lt; 1). Az E<sub>0</sub> esemény (az A tartományból nem lehet másik tartományba eljutni) valószínűsége 1&nbsp;−&nbsp;2p&nbsp;+&nbsp;${N('p')}.\nHogyan kell megválasztani a p értékét úgy, hogy az E<sub>0</sub> esemény valószínűsége legfeljebb 0,01 legyen?`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Az egyenlőtlenség: 1 mínusz 2p plusz p négyzet kisebb vagy egyenlő 0,01. Kivonok 0,01-et: p négyzet mínusz 2p plusz 0,99 kisebb vagy egyenlő nulla.', show: [lev(`1 − 2p + ${N('p')}`, '0,01', '− 0,01', KE), lev(`${N('p')} − 2p + 0,99`, '0', null, KE)] },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: a valószínűség korlátja', steps: [
      { say: 'A gyökök: 2 plusz-mínusz gyök alatt 4 mínusz 3,96, osztva 2-vel. A gyök alatt 0,04, a gyöke 0,2.', show: [lev(`${N('p')} − 2p + 0,99`, '0'), lev('p<sub>1,2</sub>', T('2 ± √(4 − 3,96)', '2')), lev('p<sub>1,2</sub>', T('2 ± 0,2', '2'))] },
      { say: 'A gyökök: 0,9 és 1,1. Felfelé nyíló parabola, kisebb vagy egyenlő nulla: a megoldás közöttük van, velük együtt.', show: [lev('p<sub>1</sub>', '0,9'), lev('p<sub>2</sub>', '1,1'), sor('blue', '•', 'a gyökök között:   0,9 ≤ p ≤ 1,1')] },
      { say: 'Itt a csapda: p valószínűség, és a feladat szerint kisebb, mint 1. Ezt össze kell vetni!', show: valasz('0,9 ≤ p &lt; 1') },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: egy gyorsabb út', steps: [
      { say: 'Gyorsabb út: az 1 mínusz 2p plusz p négyzet éppen 1 mínusz p a négyzeten. Ez legfeljebb 0,01.', show: [lev(`1 − 2p + ${N('p')}`, '0,01', 'teljes négyzet', { ...KE, tone: 'green' }), lev(N('(1 − p)'), '0,01', '√   (1 − p &gt; 0)', { ...KE, tone: 'green' })] },
      { say: 'Az 1 mínusz p pozitív, ezért gyököt vonhatok: 1 mínusz p legfeljebb 0,1. Hozzáadok p-t, és kivonok 0,1-et: 0,9 kisebb vagy egyenlő p.', show: [lev('1 − p', '0,1', '+ p − 0,1', { ...KE, tone: 'green' }), lev('0,9', 'p', null, { ...KE, tone: 'green' })] },
      { say: 'Ellenőrzés: p egyenlő 0,9-nél 0,1 a négyzeten, az pont 0,01.', show: ELL(`p = 0,9 → ${N('0,1')} = 0,01 ≤ 0,01 ✓`) },
      { say: 'Ez 3 pont: a felírás 1, a gyökök vagy az 1 mínusz p korlátja 1, és a válasz a p kisebb, mint 1 feltétellel 1.', show: telj(pontok('egyenlőtlenség felírása 1 + gyökök: 0,9 és 1,1 (vagy 1 − p ≤ 0,1) 1 + 0,9 ≤ p &lt; 1: 1')) },
    ] },
    // 12
    { kicker: '5. feladat', title: 'Négyzet a számlálóban', steps: [
      { say: 'Oldd meg a valós számok halmazán: x négyzet mínusz 6x plusz 9, per x négyzet mínusz x mínusz 2, kisebb vagy egyenlő nulla! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(5, 3, GY, null, `Oldd meg a valós számok halmazán!\n${T(`${N('x')} − 6x + 9`, `${N('x')} − x − 2`)} ≤ 0`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'A számláló teljes négyzet: x mínusz 3 a négyzeten. A nevező gyökei mínusz 1 és 2, tehát x plusz 1-szer x mínusz 2.', show: [lev(`${N('x')} − 6x + 9`, N('(x − 3)'), 'teljes négyzet'), lev(`${N('x')} − x − 2`, '(x + 1)(x − 2)', 'gyökök: −1 és 2')] },
      { say: 'Így a tört: x mínusz 3 a négyzeten, per x plusz 1-szer x mínusz 2, kisebb vagy egyenlő nulla. Kikötés: x nem lehet mínusz 1 és 2.', show: lev(T(N('(x − 3)'), '(x + 1)(x − 2)'), '0', 'x ≠ −1,   x ≠ 2', { ...KE, uj: true }) },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: előjeltáblázat', steps: [
      { say: 'Az előjeltáblázat három zérushellyel: mínusz 1, 2 és 3. A négyzet a 3-ban sem vált előjelet.',
        show: TABLA('t', { pontok: ['−1', '2', '3'], sorok: [{ nev: '(x − 3)²', j: ['+', '+', '+', '+', '+', '0', '+'] }, { nev: 'x + 1', j: ['−', '0', '+', '+', '+', '+', '+'] }, { nev: 'x − 2', j: ['−', '−', '−', '0', '+', '+', '+'] }],
          ered: { nev: 'a tört', j: ['+', 'n.é.', '−', 'n.é.', '+', '0', '+'] } }, 'előjeltáblázat: x mínusz 3 a négyzeten, x plusz 1, x mínusz 2, és a tört előjele', 1500) },
      { say: 'Oszloponként a jelek, majd a tört előjele.', show: cs('t', { mutat: [...oszlopok(7), 'en', ...oszlopok(7, 'e')] }) },
      { say: 'Kisebb vagy egyenlő nulla: a mínusz 1 és 2 közötti szakasz, és a 3, ahol a tört nulla. A mínusz 1 és a 2 a nevező gyöke, kimaradnak.',
        show: [cs('t', { szin: [['e2+e5', 'zold']] }), valasz('M = ]−1; 2[ ∪ {3}')] },
      { say: 'Ellenőrzés: a 0-nál 9 per mínusz 2, ez negatív. A 3-nál 0 per 4, az nulla. A 4-nél 1 per 10, pozitív, nincs is benne. A 3 elszigetelt pontját a legtöbben elveszítik!',
        show: ELL(`x = 0 → ${T('9', '−2')} ≤ 0 ✓   x = 3 → 0 ≤ 0 ✓   x = 4 → ${T('1', '10')} ≤ 0 ✗`) },
    ] },
    // 14
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Mikor kisebb x a negyediken, mint x négyzet?', show: sor('blue', '❓', `${K('x', 4)} &lt; ${N('x')}`) },
      { say: 'Nullára rendezek: kivonok x négyzetet, és kiemelem az x négyzetet: x négyzet-szer x négyzet mínusz 1 kisebb, mint nulla. A zárójel két négyzet különbsége: x mínusz 1-szer x plusz 1.',
      show: [lev(K('x', 4), N('x'), `− ${N('x')}`, { ...KIS, tone: 'purple' }), lev(`${K('x', 4)} − ${N('x')}`, '0', `${N('x')} kiemelése`, { ...KIS, tone: 'purple' }), lev(`${N('x')}(${N('x')} − 1)`, '0', 'szorzattá alakítás', { ...KIS, tone: 'purple' }), lev(`${N('x')}(x − 1)(x + 1)`, '0', null, { ...KIS, tone: 'purple' })] },
      { say: 'Az x négyzet páros kitevőjű tényező: a 0-ban nem vált előjelet, de ott nulla, és a nulla nem kisebb, mint nulla. A többi tényező mínusz 1 és 1 között negatív szorzatot ad.',
        show: [VONAL('f', -2, 2, [-1, 0, 1]), { t: 'do', id: 'f', szakasz: [{ a: -1, b: 0, za: false, zb: false, tone: 'green', szint: 1, nev: 'megoldás' }, { a: 0, b: 1, za: false, zb: false, tone: 'green', szint: 1 }], delay: 1.0 }] },
      { say: 'Tehát a mínusz 1 és 1 közötti számok, a nulla kivételével. Ellenőrzés a fél-lel: egy tizenhatod tényleg kisebb, mint egy negyed.',
        show: [valasz('−1 &lt; x &lt; 1,   x ≠ 0          ]−1; 0[ ∪ ]0; 1[') , ELL(`x = 0,5 → ${T('1', '16')} &lt; ${T('1', '4')} ✓`)] },
    ] },
    // 15
    { kicker: '6. feladat', title: 'Paraméter a főegyütthatóban', steps: [
      { say: 'Mely p valós számokra teljesül minden valós x-re, hogy p mínusz 3-szor x négyzet, plusz 2-szer p mínusz 3-szor x, plusz 2 nagyobb, mint nulla? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(6, 3, GY, null, `Mely p valós számokra teljesül <b>minden valós x</b>-re az alábbi egyenlőtlenség?\n(p − 3)${N('x')} + 2(p − 3)x + 2 &gt; 0`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Először az elfajuló eset: p egyenlő 3. Ekkor minden tag eltűnik, csak 2 nagyobb, mint nulla marad. Ez minden x-re igaz! Tehát a 3 jó.', show: sor('green', '•', 'p = 3:   0 + 0 + 2 &gt; 0,   minden x-re igaz:   <b>p = 3 jó</b>') },
      { say: 'Ha p nem 3: a parabolának felfelé kell nyílnia, és nem lehet gyöke. p mínusz 3 pozitív, és a diszkrimináns negatív.', show: sor('blue', '•', 'p ≠ 3:   p − 3 &gt; 0   és   D &lt; 0') },
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: a diszkrimináns', steps: [
      { say: 'A diszkrimináns: 4-szer p mínusz 3 a négyzeten, mínusz 8-szor p mínusz 3. Kiemelek 4-szer p mínusz 3-at: a zárójelben p mínusz 3 mínusz 2, vagyis p mínusz 5 marad.', show: [lev('D', `4${N('(p − 3)')} − 8(p − 3)`, '4(p − 3) kiemelése'), lev('', '4(p − 3)(p − 5)')] },
      { say: 'Ennek negatívnak kell lennie. Osztok 4-gyel, a jel marad. A gyökök 3 és 5, a szorzat a kettő között negatív.', show: [lev('4(p − 3)(p − 5)', '0', ': 4', { ...KIS, uj: true }), lev('(p − 3)(p − 5)', '0', 'gyökök: 3 és 5', KIS), sor('purple', '•', 'a gyökök között:   3 &lt; p &lt; 5')] },
      { say: 'Ez a p nagyobb, mint 3 feltételt is teljesíti. A p egyenlő 3-mal együtt a megoldás: 3-tól 5-ig, a 3 benne van, az 5 nincs.', show: valasz('3 ≤ p &lt; 5          [3; 5[') },
      { say: 'Ellenőrzés: p egyenlő 4-nél x négyzet plusz 2x plusz 2, az x plusz 1 a négyzeten plusz 1, mindig pozitív. p egyenlő 5-nél 2-szer x plusz 1 a négyzeten, ami a mínusz 1-ben nulla, ezért az 5 nem jó.',
        show: ELL(`p = 4 → ${N('(x + 1)')} + 1 &gt; 0 ✓      p = 5 → 2${N('(x + 1)')} = 0, ha x = −1 ✗`) },
    ] },
    // 17
    { kicker: '7. feladat', title: 'Az egyiptomi területképlet', steps: [
      { say: 'Az ókori egyiptomiak az egyenlő szárú háromszög területét úgy közelítették, hogy az alap és a szár szorzatának a felét vették. Egy egyenlő szárú háromszög alapja 18 centiméter. Mekkora lehet a szára, ha a módszer a valódi területet 25 százaléknál kisebb hibával adja meg? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(7, 3, '2021. október · 6. a)', 9, 'Az ókori egyiptomiak az egyenlő szárú háromszög területét (közelítő módszerrel) úgy számolták ki, hogy az alap és a szár szorzatának a felét vették.\nEgy egyenlő szárú háromszög alapja <b>18 cm</b> hosszú. Mekkora lehet a szára, ha az ókori egyiptomiak módszere e háromszög valódi területét <b>25%-nál kisebb hibával</b> adja meg?')), telj({ ...SZUNET().show, eltunik: true })] },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: a két terület', steps: [
      { say: 'Legyen a szár b centiméter. Az egyiptomi közelítés: 18-szor b per 2, vagyis 9b.',
      show: [{ ...A.abra('h', HAROMSZOG, 'egyenlő szárú háromszög, alapja 18 cm, szárai b, a magassága m'), bal: true, w: 470 }, lev('közelítő T', `${T('18 · b', '2')} = 9b`)] },
      { say: 'A valódi területhez a magasság kell. A magasság felezi az alapot, a Pitagorasz-tétel szerint m négyzet plusz 9 a négyzeten egyenlő b négyzet. Kivonok 81-et, és gyököt vonok: m egyenlő gyök alatt b négyzet mínusz 81.',
      show: [cs('h', { mutat: ['m', 'd'] }), lev(`${N('m')} + ${N('9')}`, N('b'), '− 81', { uj: true }), lev(N('m'), `${N('b')} − 81`, '√   (m &gt; 0)'), lev('m', `√(${N('b')} − 81)`)] },
      { say: 'A valódi terület: 18-szor m per 2, vagyis 9-szer gyök alatt b négyzet mínusz 81.', show: [lev('valódi T', T('18 · m', '2'), null, { uj: true }), lev('', `9√(${N('b')} − 81)`)] },
      { say: 'Mivel a magasság kisebb a szárnál, a valódi terület kisebb a közelítőnél. A hiba kisebb, mint 25 százalék: a közelítő érték kisebb, mint a valódi 1,25-szöröse.', show: sor('purple', '•', 'm &lt; b, ezért:   közelítő T &lt; 1,25 · valódi T') },
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: négyzetre emelés', steps: [
      { say: 'Beírom a két területet: 9b kisebb, mint 1,25-ször 9-szer gyök alatt b négyzet mínusz 81. Osztok 9-cel.', show: [lev('9b', `1,25 · 9√(${N('b')} − 81)`, ': 9', KIS), lev('b', `1,25√(${N('b')} − 81)`, 'négyzetre emelés   (b &gt; 0)', KIS)] },
      { say: 'Mindkét oldal pozitív, ezért a négyzetre emelés ekvivalens átalakítás: b négyzet kisebb, mint 1,5625-ször b négyzet mínusz 81.', show: lev(N('b'), `1,5625(${N('b')} − 81)`, 'zárójelbontás', KIS) },
      { say: 'Kibontom: 1,5625-ször 81 az 126,5625. Kivonok b négyzetet, és hozzáadok 126,5625-öt: 126,5625 kisebb, mint 0,5625b négyzet. Osztok 0,5625-del: 225 kisebb, mint b négyzet.', show: [lev(N('b'), `1,5625${N('b')} − 126,5625`, `− ${N('b')} + 126,5625`, KIS), lev('126,5625', `0,5625${N('b')}`, ': 0,5625', KIS), lev('225', N('b'), '√   (b &gt; 0)', KIS)] },
      { say: 'Ez egy másodfokú egyenlőtlenség: b kisebb, mint mínusz 15, vagy nagyobb, mint 15. De b hosszúság, pozitív, tehát 15 kisebb, mint b.', show: lev('15', 'b', null, KIS) },
    ] },
    // 20
    { kicker: '7. feladat', title: '7. megoldás: ellenőrzés', steps: [
      { say: 'Ellenőrzés: b egyenlő 15-nél a magasság 12, a valódi terület 108, a közelítő 135. Ez pontosan 25 százalékkal több, tehát a 15 már nem jó. A 17-nél a hiba kb. 18 százalék.',
        show: ELL('b = 15 → 135 : 108 = 1,25 ✗ (nem kisebb)      b = 17 → 153 : 129,8 ≈ 1,18 ✓') },
      { say: 'A szár tehát 15 centiméternél hosszabb. Ilyen háromszög mindig létezik, hiszen a szár hosszabb az alap felénél.', show: valasz('A szár hosszabb, mint 15 cm.') },
      { say: 'Ez 9 pont: a közelítő terület 1, a magasság 1, a valódi terület 1, hogy a valódi a kisebb 1, az egyenlőtlenség 1, a rendezés 1, a négyzetre emelés és b négyzet nagyobb, mint 225 2, a végeredmény 1.',
        show: telj(pontok(`9b: 1 + m: 1 + valódi T: 1 + T &lt; 9b: 1 + egyenlőtlenség 1 + rendezés 1 + ${N('b')} &gt; 225: 2 + b &gt; 15: 1`)) },
    ] },
    // 21
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Ismeretlent tartalmazó nevezővel nem szorzunk: nullára rendezés, közös nevező, előjeltáblázat.', show: sor('blue', '1', 'törtes: <b>nem szorzunk</b> ⟶ nullára rendezés ⟶ előjeltáblázat') },
      { say: 'Rendszernél metszet. Kibontás után nézd meg, nem esik-e ki az x négyzet.', show: sor('purple', '2', `rendszer: <b>metszet</b>;   kibontás után az ${N('x')} kieshet`) },
      { say: 'Szöveges feladatnál mindig vesd össze a megoldást a feltételekkel: valószínűség 1 alatt, hosszúság pozitív.', show: sor('green', '3', 'szöveges: 0 &lt; p &lt; 1, hosszúság &gt; 0, a modell tartománya') },
      { say: 'Páros kitevőnél keresd az elszigetelt pontot, és paraméteres feladatnál nézd meg külön az a egyenlő 0 esetet.', show: sor('red', '4', 'páros kitevő ⟶ elszigetelt pont;   paraméter ⟶ <b>a = 0</b> külön') },
      { say: 'Ha még egy feladatot szeretnél: az 1.3-as emelt feladatmegoldóban egy állítás és a megfordítása is másodfokú egyenlőtlenségre vezet.', show: jegyzet('További gyakorlás: 2021. október 1. b), c) – az 1.3 emelt feladatmegoldó videóban') },
    ] },
    // 22
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: négy emelt szintű érettségi feladat, 22 pont, és három gyakorló feladat! Jöjjön a házi kihívás: mely m valós számokra van az m x négyzet mínusz 4x plusz m egyenlő nulla egyenletnek két különböző valós gyöke?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Mely m valós számokra van az alábbi egyenletnek két különböző valós gyöke?\nm${N('x')} − 4x + m = 0` } },
      { say: 'Segítség: két különböző gyökhöz másodfokú egyenlet kell, tehát m nem lehet nulla, és a diszkrimináns pozitív. Ez egy másodfokú egyenlőtlenség m-re!', show: jegyzet('Tipp: m ≠ 0   és   D &gt; 0') },
      { say: 'Ezzel a másodfokú egyenlőtlenségek emelt szinten is a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak az emelt szintű egyenlőtlenségek! 💪') },
    ] },
  ],
};
