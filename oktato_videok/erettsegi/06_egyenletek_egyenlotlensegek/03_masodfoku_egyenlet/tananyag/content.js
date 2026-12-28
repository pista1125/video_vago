// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.3 Másodfokú egyenlet, Viète-formulák · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/06-egyenletek-egyenlotlensegek/03-masodfoku-egyenlet (theory.tsx, examples.tsx)
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const X1 = 'x<sub>1</sub>', X2 = 'x<sub>2</sub>';
const X12 = 'x<sub>1,2</sub>', GY2 = '√   (két előjel: ±)';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);

// ---- A diszkrimináns három esete: három parabola, az x tengelyt 2, 1, 0 pontban metszi ----
//   kulcsok: p0, p1, p2 (a parabolák, a ceruza húzza meg), m0, m1 (a metszéspontok), c0, c1, c2 (a feliratok)
const PU = 58, AY = 250, PW = 320;
const PARA = (i, v, szin) => {
  const ox = 160 + i * PW, pts = [];
  for (let k = -17; k <= 17; k++) { const x = k / 10, y = x * x + v; pts.push(`${(ox + x * PU * 1.25).toFixed(1)} ${(AY - y * PU).toFixed(1)}`); }
  return A.huz('M' + pts.join('L'), szin, 7);
};
const PONT = (x, ox) => `<circle cx="${ox + x * PU * 1.25}" cy="${AY}" r="11" fill="${A.TON.red}"/>`;
const PARABOLAK = A.svg(960, 400,
  [0, 1, 2].map((i) => A.huz(`M${20 + i * PW} ${AY}H${300 + i * PW}`, A.VON, 4) + A.tx(296 + i * PW, AY - 22, 'x', 28, { a: 'end', c: '#5a6788' })).join('')
  + A.resz('p0', PARA(0, -1.2, A.TON.blue), true)
  + A.resz('m0', PONT(-Math.sqrt(1.2), 160) + PONT(Math.sqrt(1.2), 160), true)
  + A.resz('c0', A.tx(160, AY + 118, 'D &gt; 0:  2 gyök', 38, { c: A.TON.blue }), true)
  + A.resz('p1', PARA(1, 0, A.TON.amber), true)
  + A.resz('m1', PONT(0, 160 + PW), true)
  + A.resz('c1', A.tx(160 + PW, AY + 118, 'D = 0:  1 gyök', 38, { c: A.TON.amber }), true)
  + A.resz('p2', PARA(2, 0.8, A.TON.red), true)
  + A.resz('c2', A.tx(160 + 2 * PW, AY + 118, 'D &lt; 0:  nincs gyök', 38, { c: A.TON.red }), true), 900);

module.exports = {
  id: 'erettsegi_6_3_masodfoku_egyenlet',
  course: 'Érettségi · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Másodfokú egyenlet, Viète-formulák',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a másodfokú egyenletről lesz szó. Ez az érettségi egyik legtöbb pontot érő eszköze.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy téglalap kerülete 34 méter, az átlója 13 méter. Mekkorák az oldalai?',
      show: [{ t: 'iras', text: 'K = 34 m,  átló = 13 m', at: 0.25 }, { t: 'iras', text: 'oldalak = ?', at: 0.6 }, { t: 'emoji', e: '📐', at: 0.85 }] },
    { say: 'Próbálgatással is rájöhetsz, de a videóban megmutatom, hogyan jön ki biztosan.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: a hiányos egyenletek, a megoldóképlet, a diszkrimináns, a gyöktényezős alak, a Viète-formulák és a szöveges feladatok.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Hiányos egyenletek', szo: 'hiányos' }, { html: 'Megoldóképlet', szo: 'megoldóképlet' },
        { html: 'Diszkrimináns', szo: 'diszkrimináns' }, { html: 'Gyöktényezős alak', szo: 'gyöktényezős' },
        { html: 'Viète-formulák', szo: 'Viète' }, { html: 'Szöveges feladatok', szo: 'szöveges' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.3', title: 'Másodfokú egyenlet, Viète-formulák', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A másodfokú egyenlet szinte minden érettségi feladatsorban előjön. Gyakran nem is egyenletnek látszik: egy terület, egy függvény vagy egy sorozat mögött bújik meg.',
        show: kiemelt('blue', 'Szinte minden feladatsorban', 'Területnél, függvénynél, sorozatnál, szöveges feladatnál: a végén egy másodfokú egyenlet.') },
      { say: 'Az első részben rövid feladat, 2–4 pontért: oldd meg, vagy add meg a gyököket.', show: sor('green', '1', 'I. rész: „Oldja meg a valós számok halmazán!” – 2–4 pont') },
      { say: 'A második részben egy nagyobb feladat része, és ott a szöveg alapján még ki is kell szűrnöd a rossz gyököt.', show: sor('purple', '2', 'II. rész: szöveges, geometriai, függvényes feladat része – 4–8 pont') },
      { say: 'A megoldóképlet és a Viète-formulák benne vannak a függvénytáblázatban. A pontot tehát nem a képlet tudása, hanem az előjelek és az ellenőrzés hozza.',
        show: sor('indigo', '3', 'a képlet a függvénytáblában van ⟶ a pont az <b>előjeleken</b> és az <b>ellenőrzésen</b> múlik') },
      { say: 'Ezért minden megoldás végén lesz egy zöld ellenőrzés sor. Az érettségin az ellenőrzésért külön pont jár!', show: ELL('x = 3 → bal oldal: 7, jobb oldal: 7 ✓') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Az általános alak: ax² + bx + c = 0', steps: [
      { say: 'A másodfokú egyenlet általános alakja: a x négyzet plusz b x plusz c egyenlő nulla. Az a, b, c valós számok, és az a nem lehet nulla, különben nem lenne másodfokú.',
        show: kiemelt('blue', 'Általános alak', `a${N('x')} + bx + c = 0,      a ≠ 0      (a: főegyüttható,  b: x együtthatója,  c: konstans tag)`) },
      { say: 'Az első lépés mindig a nullára rendezés! Itt 3x négyzet mínusz 7x egyenlő 2. Mindkét oldalból kivonok 2-t, így a jobb oldalon nulla marad. Csak ezután olvasd le az a-t, a b-t és a c-t!',
      show: [lev(`3${N('x')} − 7x`, '2', '− 2'), lev(`3${N('x')} − 7x − 2`, '0')] },
      { say: 'Az együtthatókat az előjelükkel együtt olvasd le: a egyenlő 3, b egyenlő mínusz 7, c egyenlő mínusz 2.', show: sor('purple', '•', 'a = 3,      b = <b>−7</b>,      c = <b>−2</b>') },
      { say: 'Ha lehet, egyszerűsíts! Itt van a mínusz 2x négyzet plusz 6x mínusz 4 egyenlő nulla. Mindkét oldalt elosztom mínusz 2-vel: x négyzet mínusz 3x plusz 2 egyenlő nulla. Ugyanazok a gyökök, de kisebb számok és pozitív főegyüttható.',
      show: [lev(`−2${N('x')} + 6x − 4`, '0', ': (−2)', { tone: 'green' }), lev(`${N('x')} − 3x + 2`, '0', null, { tone: 'green' })] },
      { say: 'Ha b vagy c nulla, hiányos egyenletről beszélünk. Ezekre van egy gyorsabb út, nézzük meg!', show: jegyzet('Ha b = 0 vagy c = 0: <b>hiányos</b> egyenlet – van gyorsabb út a képletnél!') },
    ] },
    // 4
    { kicker: 'Hiányos egyenlet', title: 'Ha c = 0: emelj ki!', steps: [
      { say: 'Oldjuk meg: x négyzet egyenlő 5x. Nagy a kísértés, hogy elosszuk x-szel, és kész: x egyenlő 5. De ez csak az egyik gyök!', show: [lev(N('x'), '5x', ': x', { tone: 'red' }), lev('x', '5', 'elveszett egy gyök!', { tone: 'red' })] },
      { say: 'A helyes út: rendezz nullára! Mindkét oldalból kivonok 5x-et: x négyzet mínusz 5x egyenlő nulla. Mindkét tagban van x, ezért kiemelem: x-szer x mínusz 5 egyenlő nulla.',
      show: [lev(N('x'), '5x', '− 5x', { uj: true }), lev(`${N('x')} − 5x`, '0', 'x kiemelése'), lev('x(x − 5)', '0')] },
      { say: 'Egy szorzat akkor nulla, ha valamelyik tényezője nulla. Az első tényező az x: ha ez nulla, megvan az első gyök, a 0. A második tényező az x mínusz 5: ha ez nulla, hozzáadok 5-öt, és x egyenlő 5.',
      show: [lev(X1, '0', 'az első tényező nulla'), lev('x − 5', '0', '+ 5'), lev(X2, '5')] },
      { say: 'Ellenőrzés: x egyenlő 0-nál mindkét oldal 0. x egyenlő 5-nél mindkét oldal 25.', show: ELL('x = 0 → 0 = 0 ✓      x = 5 → 25 = 25 ✓') },
      { say: 'Két megoldás van: a 0 és az 5. Ha c egyenlő nulla, a 0 mindig gyök!', show: valasz(`${X1} = <b>0</b>,      ${X2} = <b>5</b>`) },
      { say: 'Jegyezd meg: ismeretlennel soha ne ossz! Ha mégis kell, előbb vizsgáld meg, hogy az x lehet-e nulla.', show: jegyzet('Ismeretlennel <b>soha ne ossz</b>: elveszítheted az x = 0 gyököt!') },
    ] },
    // 5
    { kicker: 'Hiányos egyenlet', title: 'Ha b = 0: gyökvonás, ± jellel', steps: [
      { say: 'Most a b hiányzik: 2x négyzet mínusz 18 egyenlő nulla. Fejezd ki az x négyzetet! Mindkét oldalhoz hozzáadok 18-at: 2x négyzet egyenlő 18. Osztok 2-vel: x négyzet egyenlő 9.',
      show: [lev(`2${N('x')} − 18`, '0', '+ 18'), lev(`2${N('x')}`, '18', ': 2'), lev(N('x'), '9', GY2)] },
      { say: 'Melyik szám négyzete 9? A 3, de a mínusz 3 is! Ezért a gyökvonásnál mindig plusz-mínusz kell, és két gyök van: a 3 és a mínusz 3.', show: [lev(X1, '3'), lev(X2, '−3')] },
      { say: 'Ellenőrzés: x egyenlő 3-nál 18 mínusz 18, az 0. x egyenlő mínusz 3-nál ugyanígy 0, mert a négyzet eltünteti az előjelet.', show: ELL('x = ±3 → 2 · 9 − 18 = 0 ✓') },
      { say: 'De mi van, ha x négyzet negatív számmal egyenlő? Például x négyzet plusz 4 egyenlő nulla. Kivonok 4-et: x négyzet egyenlő mínusz 4. Valós szám négyzete viszont nem lehet negatív.',
      show: [lev(`${N('x')} + 4`, '0', '− 4', { tone: 'red' }), lev(N('x'), '−4', 'négyzet nem lehet negatív!', { tone: 'red' })] },
      { say: 'Ilyenkor a megoldáshalmaz üres. Ezt le is kell írni: nincs valós megoldás.', show: eredmeny(`${N('x')} = d:      d &gt; 0 ⟶ ±√d;      d = 0 ⟶ x = 0;      d &lt; 0 ⟶ nincs megoldás`) },
    ] },
    // 6
    { kicker: 'Megoldóképlet', title: 'A megoldóképlet', steps: [
      { say: 'Ha egyik együttható sem nulla, jön a megoldóképlet. Ez minden másodfokú egyenletre működik.',
        show: telj(kiemelt('blue', 'Megoldóképlet', `x<sub>1,2</sub> = ${tort('−b ± √(b<sup>2</sup> − 4ac)', '2a')}`)) },
      { say: 'Oldjuk meg: 2x négyzet mínusz 5x egyenlő 3. Az első lépés: nullára rendezek, mindkét oldalból kivonok 3-at. 2x négyzet mínusz 5x mínusz 3 egyenlő nulla. Tehát a egyenlő 2, b egyenlő mínusz 5, c egyenlő mínusz 3.',
      show: [lev(`2${N('x')} − 5x`, '3', '− 3'), lev(`2${N('x')} − 5x − 3`, '0', 'a = 2,  b = −5,  c = −3')] },
      { say: 'Behelyettesítek. Mínusz b az plusz 5, a nevező 2-szer 2, vagyis 4. A gyökjel alatt mínusz 5 a négyzeten, az plusz 25, és mínusz 4-szer 2-szer mínusz 3, az plusz 24. Összesen 49, a gyöke 7.',
      show: [lev(X12, tort('5 ± √(25 + 24)', '4')), lev(X12, tort('5 ± 7', '4'))] },
    ] },
    // 7
    { kicker: 'Megoldóképlet', title: 'A megoldóképlet – a két gyök', steps: [
      { say: 'A plusz ággal 5 plusz 7, az 12, osztva 4-gyel: 3.', show: [lev(X12, tort('5 ± 7', '4')), lev(X1, `${tort('5 + 7', '4')} = 3`)] },
      { say: 'A mínusz ággal 5 mínusz 7, az mínusz 2, osztva 4-gyel: mínusz egyketted.', show: lev(X2, `${tort('5 − 7', '4')} = −${tort('1', '2')}`) },
      { say: 'Ellenőrzés: x egyenlő 3-nál 18 mínusz 15, az 3. x egyenlő mínusz egykettednél fél plusz két és fél, az is 3.', show: ELL('x = 3 → 18 − 15 = 3 ✓      x = −0,5 → 0,5 + 2,5 = 3 ✓') },
      { say: 'A megoldások: 3 és mínusz egyketted.', show: valasz(`${X1} = <b>3</b>,      ${X2} = <b>−0,5</b>`) },
    ] },
    // 8
    { kicker: 'Megoldóképlet', title: 'Előjelcsapdák a képletben', steps: [
      { say: 'A megoldóképletben három helyen csúszik el a legtöbb számolás. Az első: a mínusz b. Ha b egyenlő mínusz 5, akkor mínusz b egyenlő plusz 5!', show: sor('red', '1', '−b:      b = −5  ⟶  −b = −(−5) = <b>+5</b>') },
      { say: 'A második: a b négyzet mindig pozitív. Mínusz 5 a négyzeten plusz 25, nem mínusz 25. A számológépbe zárójellel írd be!', show: sor('red', '2', `${N('b')}:      ${N('(−5)')} = <b>+25</b>,   nem −25`) },
      { say: 'A harmadik: ha a és c ellentétes előjelű, a mínusz 4ac pozitív lesz, és a gyökjel alatt összeadás áll.', show: sor('red', '3', '−4ac:      a = 2,  c = −3  ⟶  −4 · 2 · (−3) = <b>+24</b>') },
      { say: 'Egy tipp negatív főegyütthatóhoz: mínusz x négyzet plusz 2x plusz 8 egyenlő nulla. Szorozd meg mindkét oldalt mínusz 1-gyel: minden tag előjelet vált, és x négyzet mínusz 2x mínusz 8 egyenlő nulla.',
      show: [lev(`−${N('x')} + 2x + 8`, '0', '· (−1)'), lev(`${N('x')} − 2x − 8`, '0')] },
      { say: 'Behelyettesítek: a gyökjel alatt 4 plusz 32, az 36, a gyöke 6.', show: [lev(X12, tort('2 ± √(4 + 32)', '2')), lev(X12, tort('2 ± 6', '2'))] },
      { say: 'A két gyök: 2 plusz 6 per 2, az 4, és 2 mínusz 6 per 2, az mínusz 2.', show: [lev(X1, '4'), lev(X2, '−2')] },
      { say: 'Ellenőrzés az eredeti egyenletbe: x egyenlő 4-nél mínusz 16 plusz 8 plusz 8, az 0. x egyenlő mínusz 2-nél mínusz 4 mínusz 4 plusz 8, az is 0.', show: ELL('x = 4 → −16 + 8 + 8 = 0 ✓      x = −2 → −4 − 4 + 8 = 0 ✓') },
    ] },
    // 9
    { kicker: 'Diszkrimináns', title: 'Hány megoldás van?', steps: [
      { say: 'A gyökjel alatti kifejezés neve diszkrimináns, a jele D. Ez dönti el, hány valós megoldás van.',
        show: [telj(A.abra('d', PARABOLAK, 'három parabola: az első két pontban, a második egy pontban metszi az x tengelyt, a harmadik nem éri el')), sor('blue', 'D', `D = ${N('b')} − 4ac`)] },
      { say: 'A megoldások a parabola és az x tengely metszéspontjai. Ha D pozitív, két gyök van: a parabola két pontban metszi a tengelyt.',
        show: [cs('d', { mutat: ['p0', 'm0', 'c0'] }), sor('blue', '1', 'D &gt; 0  ⟶  <b>két</b> különböző valós gyök')] },
      { say: 'Ha D nulla, a gyökjel alatt nulla van, a plusz és a mínusz ág ugyanazt adja: egy gyök. A parabola csúcsa éppen érinti a tengelyt.',
        show: [cs('d', { mutat: ['p1', 'm1', 'c1'] }), sor('amber', '2', `D = 0  ⟶  <b>egy</b> gyök:   x = −${tort('b', '2a')}`)] },
      { say: 'Ha D negatív, negatív számból nem vonhatunk gyököt: nincs valós megoldás. A parabola el sem éri a tengelyt.',
        show: [cs('d', { mutat: ['p2', 'c2'] }), sor('red', '3', 'D &lt; 0  ⟶  <b>nincs</b> valós gyök')] },
      { say: 'Két példa: x négyzet mínusz 6x plusz 9. D egyenlő 36 mínusz 36, az nulla: egyetlen gyök, a 3. És x négyzet plusz 2x plusz 5. D egyenlő 4 mínusz 20, az mínusz 16: nincs valós megoldás.',
        show: sor('purple', '4', `${N('x')} − 6x + 9 = 0:  D = 0 ⟶ x = 3;      ${N('x')} + 2x + 5 = 0:  D = −16 ⟶ nincs`) },
    ] },
    // 10
    { kicker: 'Diszkrimináns', title: 'Mikor van pontosan egy megoldás?', steps: [
      { say: 'Középszinten kedvelt kérdés: milyen c esetén van az x négyzet mínusz 6x plusz c egyenlő nulla egyenletnek pontosan egy valós megoldása?', show: sor('blue', '❓', `${N('x')} − 6x + c = 0:      c = ?,   ha pontosan egy megoldás van`) },
      { say: 'Pontosan egy megoldás akkor van, ha a diszkrimináns nulla. Írjuk fel: mínusz 6 a négyzeten, mínusz 4-szer 1-szer c, vagyis 36 mínusz 4c.', show: [lev('D', `${N('(−6)')} − 4 · 1 · c`), lev('', '36 − 4c')] },
      { say: 'Ez legyen nulla: 36 mínusz 4c egyenlő nulla. Mindkét oldalhoz hozzáadok 4c-t: 36 egyenlő 4c. Osztok 4-gyel: c egyenlő 9.', show: [lev('36 − 4c', '0', '+ 4c', { uj: true }), lev('36', '4c', ': 4'), lev('9', 'c')] },
      { say: 'Ellenőrzés: c egyenlő 9-nél x négyzet mínusz 6x plusz 9 egyenlő x mínusz 3 a négyzeten. Ez csak x egyenlő 3-nál nulla. Ezt az 5.2-es videóból ismered: teljes négyzet!',
        show: ELL(`${N('x')} − 6x + 9 = ${N('(x − 3)')} = 0  ⟶  csak x = 3 ✓`) },
      { say: 'Tehát c egyenlő 9.', show: valasz('c = <b>9</b>') },
      { say: 'És ha a kérdés az, mikor van két megoldás? Akkor D nagyobb nullánál: c kisebb 9-nél. Ha c nagyobb 9-nél, nincs megoldás.', show: jegyzet('c &lt; 9: két megoldás · c = 9: egy · c &gt; 9: nincs') },
    ] },
    // 11
    { kicker: 'Gyöktényezős alak', title: 'Gyöktényezős alak', steps: [
      { say: 'Ha megvannak a gyökök, a másodfokú kifejezést szorzattá alakíthatod. Ez a gyöktényezős alak: a-szor x mínusz x1, szorozva x mínusz x2-vel.',
        show: kiemelt('blue', 'Gyöktényezős alak', `a${N('x')} + bx + c = <b>a</b>(x − ${X1})(x − ${X2})`) },
      { say: 'A 2x négyzet mínusz 5x mínusz 3 gyökei, ahogy láttuk, 3 és mínusz egyketted. Az a egyenlő 2.', show: sor('blue', '•', `2${N('x')} − 5x − 3:      ${X1} = 3,   ${X2} = −0,5,   a = 2`) },
      { say: 'Negatív gyöknél figyelj: x mínusz mínusz egyketted az x plusz egyketted! Ha a 2-t bevisszük a második zárójelbe, szép egész alakot kapunk.', show: [lev(`2${N('x')} − 5x − 3`, '2(x − 3)(x + 0,5)', 'a 2 a második zárójelbe'), lev('', '(x − 3)(2x + 1)')] },
      { say: 'A leggyakoribb hiba, hogy az a lemarad. Visszaszorzással azonnal kiderül: a főtagnak 2x négyzetnek kell lennie!', show: jegyzet('Az <b>a</b> nem maradhat le! Visszaszorozva a főtag: a·x² legyen.') },
      { say: 'Mire jó ez? Algebrai tört egyszerűsítésére, ahogy az 5.3-as videóban is láttad. 2x négyzet mínusz 5x mínusz 3, per x mínusz 3: a számlálót szorzattá alakítom, és egyszerűsítek x mínusz 3-mal. 2x plusz 1 marad.',
      show: [lev(tort(`2${N('x')} − 5x − 3`, 'x − 3'), tort('(x − 3)(2x + 1)', 'x − 3'), 'egyszerűsítünk   (x ≠ 3)', { tone: 'green' }), lev('', '2x + 1', null, { tone: 'green' })] },
      { say: 'Próba x egyenlő 1-nél: a tört mínusz 6 per mínusz 2, az 3. Az új alak 2 plusz 1, az is 3.', show: sor('green', '✓', 'Próba: x = 1 → régi alak: 3, új alak: 3 ✓') },
    ] },
    // 12
    { kicker: 'Viète-formulák', title: 'Gyökök összege és szorzata', steps: [
      { say: 'A Viète-formulák a gyököket és az együtthatókat kötik össze. A gyökök összege mínusz b per a, a szorzatuk c per a.',
        show: kiemelt('purple', 'Viète-formulák  (D ≥ 0)', `${X1} + ${X2} = −${tort('b', 'a')}          ${X1} · ${X2} = ${tort('c', 'a')}`) },
      { say: 'Ellenőrizzük a 2x négyzet mínusz 5x mínusz 3 egyenleten! A gyökök összege: 3 plusz mínusz egyketted, az két és fél. A képlet szerint mínusz mínusz 5 per 2, az is két és fél.',
        show: sor('blue', '1', `${X1} + ${X2} = 3 + (−0,5) = 2,5      −${tort('b', 'a')} = −${tort('−5', '2')} = 2,5 ✓`) },
      { say: 'A szorzatuk: 3-szor mínusz egyketted, az mínusz másfél. A képlet szerint c per a, mínusz 3 per 2, az is mínusz másfél.',
        show: sor('blue', '2', `${X1} · ${X2} = 3 · (−0,5) = −1,5      ${tort('c', 'a')} = ${tort('−3', '2')} = −1,5 ✓`) },
      { say: 'Ez a leggyorsabb ellenőrzés a megoldóképlet után! Ha az összeg és a szorzat stimmel, jól számoltál.', show: jegyzet('Megoldóképlet után: stimmel az összeg és a szorzat? Akkor jó!') },
      { say: 'Ha a egyenlő 1, a gyököket fejben is megtalálod. x négyzet mínusz 7x plusz 12 egyenlő nulla: két szám kell, amelyek összege plusz 7, szorzata 12.',
      show: [lev(`${N('x')} − 7x + 12`, '0', 'összeg: 7,   szorzat: 12', { tone: 'green' })] },
      { say: 'Melyik két szám ez? A 3 és a 4.', show: [lev(X1, '3', null, { tone: 'green' }), lev(X2, '4', null, { tone: 'green' })] },
      { say: 'Vigyázz az előjelre: az összeg mínusz b, vagyis itt plusz 7, nem mínusz 7!', show: jegyzet(`${X1} + ${X2} = <b>−b</b>/a: itt +7, nem −7!`) },
    ] },
    // 13
    { kicker: 'Viète-formulák', title: 'Egyenlet a gyökökből', steps: [
      { say: 'Visszafelé is megy: ha ismered a gyököket, felírhatod az egyenletet. Például a gyökök 2 és mínusz 5.', show: sor('blue', '❓', `${X1} = 2,   ${X2} = −5:      egyenlet = ?`) },
      { say: 'A gyöktényezős alakból: x mínusz 2, szorozva x plusz 5-tel, egyenlő nulla. Kibontom: x négyzet plusz 5x mínusz 2x mínusz 10. Összevonva x négyzet plusz 3x mínusz 10 egyenlő nulla.',
      show: [lev('(x − 2)(x + 5)', '0', 'zárójelbontás'), lev(`${N('x')} + 5x − 2x − 10`, '0', 'összevonás'), lev(`${N('x')} + 3x − 10`, '0')] },
      { say: 'Ugyanez Viète-vel: az összeg mínusz 3, ennek ellentettje a b, vagyis plusz 3. A szorzat mínusz 10, ez a c.', show: [lev(`${X1} + ${X2}`, '2 + (−5) = −3', 'ezért b = 3', { uj: true, tone: 'purple' }), lev(`${X1} · ${X2}`, '2 · (−5) = −10', 'ezért c = −10', { tone: 'purple' })] },
      { say: 'A főegyüttható bármi lehet, ami nem nulla: ha az egész egyenletet megszorzod 2-vel, a gyökök nem változnak.',
        show: jegyzet('Bármely a ≠ 0 jó: 2x² + 6x − 20 = 0 gyökei is 2 és −5.') },
    ] },
    // 14
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Oldd meg a három egyenletet: 4x négyzet mínusz 12x egyenlő nulla, x négyzet plusz x mínusz 6 egyenlő nulla, és 9x négyzet mínusz 6x plusz 1 egyenlő nulla. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj(feladat(0, 1, 'Most te jössz!', null, `Oldd meg a valós számok halmazán!\na)  4${N('x')} − 12x = 0          b)  ${N('x')} + x − 6 = 0          c)  9${N('x')} − 6x + 1 = 0`)), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben c egyenlő nulla, tehát kiemelek 4x-et: 4x-szer x mínusz 3 egyenlő nulla. Az egyik tényező nulla: a gyökök 0 és 3.', show: [lev(`4${N('x')} − 12x`, '0', '4x kiemelése'), lev('4x(x − 3)', '0'), lev(X1, '0'), lev(X2, '3')] },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz! – b) és c)', steps: [
      { say: 'A b) részben Viète: két szám, amelyek szorzata mínusz 6, összege mínusz 1. Ez a 2 és a mínusz 3.', show: [lev(`${N('x')} + x − 6`, '0', 'összeg: −1,   szorzat: −6', { tone: 'purple' }), lev(X1, '2', null, { tone: 'purple' }), lev(X2, '−3', null, { tone: 'purple' })] },
      { say: 'A c) részben 9x négyzet mínusz 6x plusz 1 egyenlő nulla. A diszkrimináns 36 mínusz 36, az nulla. Egy gyök van: 6 per 18, vagyis egyharmad.', show: [lev(`9${N('x')} − 6x + 1`, '0', 'a = 9,  b = −6,  c = 1', { uj: true, tone: 'green' }), lev('D', '36 − 36 = 0', 'egy gyök van', { tone: 'green' }), lev('x', `${tort('6', '18')} = ${tort('1', '3')}`, null, { tone: 'green' })] },
      { say: 'Ha a c) résznél két különböző gyököt kaptál, nézd meg újra a diszkriminánst!', show: valasz(`a)  0 és 3          b)  2 és −3          c)  ${tort('1', '3')}`) },
    ] },
    // 16
    { kicker: 'Szöveges feladat', title: 'A videó eleji fejtörő: a téglalap', steps: [
      { say: 'És itt a videó eleji kérdés! Egy téglalap kerülete 34 méter, az átlója 13 méter. Mekkorák az oldalai?', show: sor('blue', '❓', 'K = 34 m,   átló = 13 m:      a = ?,   b = ?') },
      { say: 'Az első lépés az ismeretlen. Ha a kerület 34, a két oldal összege 17. Legyen az egyik oldal x méter, a másik 17 mínusz x. És x 0 és 17 közé esik.', show: sor('blue', '•', 'egyik oldal: x,   másik: 17 − x      (0 &lt; x &lt; 17)') },
      { say: 'Az átló a Pitagorasz-tételből jön: x négyzet plusz 17 mínusz x a négyzeten egyenlő 13 a négyzeten, vagyis 169.', show: lev(`${N('x')} + ${N('(17 − x)')}`, '169', 'zárójelbontás') },
      { say: 'Kibontom a zárójelet: x négyzet plusz 289 mínusz 34x plusz x négyzet egyenlő 169. Kivonok 169-et, és összevonok: 2x négyzet mínusz 34x plusz 120 egyenlő nulla. Osztok 2-vel: x négyzet mínusz 17x plusz 60 egyenlő nulla.',
      show: [lev(`${N('x')} + 289 − 34x + ${N('x')}`, '169', '− 169,  összevonás'), lev(`2${N('x')} − 34x + 120`, '0', ': 2'), lev(`${N('x')} − 17x + 60`, '0', 'összeg: 17,   szorzat: 60')] },
      { say: 'Viète-vel fejben: két szám, amelyek összege 17 és szorzata 60. Ez az 5 és a 12! Mindkettő 0 és 17 között van, és a másik oldal éppen a másik gyök.', show: [lev(X1, '5'), lev(X2, '12')] },
      { say: 'Ellenőrzés a szövegben: a kerület 2-szer 17, az 34. Az átló gyök alatt 25 plusz 144, az gyök 169, vagyis 13.', show: ELL('K = 2 · (5 + 12) = 34 ✓      √(25 + 144) = √169 = 13 ✓') },
      { say: 'A téglalap oldalai 5 és 12 méter.', show: valasz('a téglalap oldalai: <b>5 m</b> és <b>12 m</b>') },
    ] },
    // 17
    { kicker: 'Szöveges feladat', title: 'Ha a gyök nem felel meg a szövegnek', steps: [
      { say: 'Egy baráti társaság 120 ezer forintért bérel kisbuszt, és egyenlően fizetnek. Indulás előtt még 2 fő csatlakozik, így egy fő 3000 forinttal kevesebbet fizet. Hányan tervezték a kirándulást?',
        show: telj(kiemelt('blue', 'Kisbusz', 'Bérleti díj 120 000 Ft. Ha 2 fővel többen mennek, egy főre 3000 Ft-tal kevesebb jut. Hányan tervezték eredetileg?')) },
      { say: 'Legyen x az eredeti létszám, x pozitív egész. Eredetileg egy fő 120 ezer per x forintot fizet, végül 120 ezer per x plusz 2 forintot. A különbség 3000.', show: lev(`${tort('120 000', 'x')} − ${tort('120 000', 'x + 2')}`, '3000', ': 3000') },
      { say: 'Osztok 3000-rel, hogy kisebb számokkal dolgozzak: 40 per x mínusz 40 per x plusz 2 egyenlő 1.', show: lev(`${tort('40', 'x')} − ${tort('40', 'x + 2')}`, '1', '· x(x + 2)') },
      { say: 'Beszorzok x-szel és x plusz 2-vel: 40-szer x plusz 2, mínusz 40x egyenlő x-szer x plusz 2.', show: lev('40(x + 2) − 40x', 'x(x + 2)', 'zárójelbontás') },
      { say: 'Kibontom: a bal oldalon a 40x kiesik, marad 80. A jobb oldalon x négyzet plusz 2x. Kivonok 80-at: nulla egyenlő x négyzet plusz 2x mínusz 80.', show: [lev('80', `${N('x')} + 2x`, '− 80'), lev('0', `${N('x')} + 2x − 80`)] },
    ] },
    // 18
    { kicker: 'Szöveges feladat', title: 'Ha a gyök nem felel meg – megoldás', steps: [
      { say: 'Megoldóképlet: mínusz 2 plusz-mínusz gyök alatt 4 plusz 320, per 2. A gyökjel alatt 324, a gyöke 18.', show: [lev(`${N('x')} + 2x − 80`, '0'), lev(X12, tort('−2 ± √(4 + 320)', '2')), lev(X12, tort('−2 ± 18', '2'))] },
      { say: 'A gyökök: 8 és mínusz 10. A mínusz 10 nem lehet létszám, ezt le is kell írni!', show: [lev(X1, '8'), lev(X2, '−10'), sor('red', '✗', `${X2} = −10:  létszám nem lehet negatív, nem megoldás`)] },
      { say: 'Ellenőrzés a szövegben: 8 főnél egy fő 15 ezret fizetne, 10 főnél 12 ezret. A különbség valóban 3000 forint.', show: ELL('120 000 : 8 = 15 000,   120 000 : 10 = 12 000,   különbség: 3000 ✓') },
      { say: 'Eredetileg 8-an tervezték, és így egy fő 12 ezer forintot fizet. Szöveges feladatnál mindig arra válaszolj, amit kérdeztek!', show: valasz('eredetileg <b>8 fő</b>,   egy fő végül <b>12 000 Ft</b>-ot fizet') },
    ] },
    // 19
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: osztás x-szel. Elveszik a nulla gyök.', show: sor('red', '1', `${N('x')} = 5x  | : x  ⟶  csak x = 5?   Elveszett az x = 0!`) },
      { say: 'A második: a mínusz b és a b négyzet előjele. Negatív b-nél zárójelet használj!', show: sor('red', '2', `b = −5:   −b = +5,   ${N('b')} = +25`) },
      { say: 'A harmadik: lemarad az a a gyöktényezős alakból.', show: sor('red', '3', `2${N('x')} − 5x − 3 ≠ (x − 3)(x + 0,5):   hiányzik a 2!`) },
      { say: 'A negyedik: a Viète-formulában az összeg előjele. Az összeg mínusz b per a.', show: sor('red', '4', `${N('x')} − 7x + 12:   ${X1} + ${X2} = +7,   nem −7`) },
      { say: 'Az ötödik: szöveges feladatban benne marad a rossz gyök, vagy elmarad az indoklás, hogy miért nem jó.', show: sor('red', '5', 'negatív hossz, negatív létszám: írd le, hogy <b>nem megoldás</b>!') },
      { say: 'És mindegyiket elkapja az ellenőrzés!', show: jegyzet('Ellenőrzés az eredeti egyenletbe – szöveges feladatnál a szövegbe!') },
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Először rendezz nullára, és olvasd le az a-t, a b-t és a c-t, előjellel együtt.', show: sor('blue', '1', `a${N('x')} + bx + c = 0,   a ≠ 0      (előjellel együtt!)`) },
      { say: 'Hiányos egyenletnél: ha c nulla, emelj ki; ha b nulla, gyököt vonsz, plusz-mínusszal.', show: sor('purple', '2', 'c = 0 ⟶ kiemelés (a 0 gyök);      b = 0 ⟶ ±√') },
      { say: 'A megoldóképletben a diszkrimináns dönti el, hány gyök van: pozitív, nulla, vagy negatív.', show: sor('green', '3', `x<sub>1,2</sub> = ${tort('−b ± √D', '2a')},      D &gt; 0: 2,   D = 0: 1,   D &lt; 0: nincs`) },
      { say: 'A gyöktényezős alakban ott az a, és a Viète-formulák szerint az összeg mínusz b per a, a szorzat c per a.', show: sor('amber', '4', `a(x − ${X1})(x − ${X2});      ${X1} + ${X2} = −${tort('b', 'a')},   ${X1}${X2} = ${tort('c', 'a')}`) },
      { say: 'És minden megoldás végén ellenőrzés! A következő videóban igazi érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Ellenőrzés minden megoldás végén! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
