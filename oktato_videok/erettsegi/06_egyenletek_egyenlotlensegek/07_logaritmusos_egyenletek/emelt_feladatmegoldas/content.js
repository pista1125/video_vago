// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.7 Logaritmusos egyenletek · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok, a pontozás a javítási-értékelési útmutatókból (3 feladat, 21 pont):
//   2024. május 1. a) (6 pont), 2023. május 1. a) (7 pont), 2022. október 2. b) (8 pont).
//   A 2021. május 1. b) (log₄ 8⁹ …, x = 8) a 4.3 E feladatmegoldóban szerepel: csak visszautalás.
// Négy saját, emelt szintű gyakorló feladat (új ismeretlen, alapcsere, egyenlőtlenség 0,5-es alappal, logaritmus a kitevőben) és egy gyakorló házi kihívás.
// Párja: ../emelt_tananyag (annak példáit nem ismétli). Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 26.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, lev, indok, SZUNET } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const LOG = (a, x) => `log<sub>${a}</sub> ${x}`;
const T = (a, b) => `<span class="tort"><span>${a}</span><span class="tv">—</span><span>${b}</span></span>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const HAMIS = (html) => sor('red', '✗', 'Ellenőrzés: ' + html);
const KIK = (html) => sor('blue', '&gt;', '<b>Kikötés:</b>  ' + html);
const X12 = 'x<sub>1, 2</sub>', X1 = 'x<sub>1</sub>', X2 = 'x<sub>2</sub>', U12 = 'u<sub>1, 2</sub>', U1 = 'u<sub>1</sub>', U2 = 'u<sub>2</sub>';
const LOGALAP = 'A logaritmusok alapja megegyezik, ezért a számok is megegyeznek:';
const GY = 'Gyakorló feladat';
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 330, axisY: 250, padL: 230, koz: 70, big, ...o });
// kártya + megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

module.exports = {
  id: 'erettsegi_6_7_emelt_logaritmusos_egyenletek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Logaritmusos egyenletek – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az emelt szintű videóban megismerted az összevonást, az új ismeretlent és az egyenlőtlenségeket. Most hét feladat jön, ebből három igazi emelt szintű érettségi feladat, 21 pontért.',
      show: [{ t: 'nev', at: 0.1 }, { t: 'cimke', html: '🎓 Emelt szint', at: 0.5 }] },
    { say: 'Egy kis fejtörő: melyik a nagyobb, 2 a hármas alapú logaritmus 5-ödiken, vagy 5 a hármas alapú logaritmus 2-ediken? Számológép nélkül!',
      show: [{ t: 'cimke', html: '2<sup>log₃ 5</sup>   vagy   5<sup>log₃ 2</sup> ?', at: 0.3 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A választ a hetedik feladat után megkapod. Ha megjelenik a megállás jele, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.6 }] },
    { say: 'Lesz három érettségi egyenlet összevonással, új ismeretlen, alapcsere, egyenlőtlenség, és logaritmus a kitevőben.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Érettségi egyenletek', szo: 'érettségi' }, { html: 'Új ismeretlen, alapcsere', szo: 'alapcsere' },
        { html: 'Egyenlőtlenség', szo: 'egyenlőtlenség' }, { html: 'Logaritmus a kitevőben', szo: 'kitevőben' }] } },
    { say: 'Papírt, ceruzát elő! Kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6.7', title: 'Logaritmusos egyenletek – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Szám és logaritmus egy egyenletben', steps: [
      KARTYA('Az első érettségi feladat a 2024. májusi emelt érettségi 1. a) része, 6 pontért. Oldd meg az egyenletet: 3 plusz kettes alapú logaritmus x mínusz 2 egyenlő kettes alapú logaritmus 2x plusz 8.', 1, 1, '2024. május · 1. a)', 6,
        `Oldja meg az alábbi egyenletet a valós számok halmazán!\n<b>3 + ${LOG('2', '(x − 2)')} = ${LOG('2', '(2x + 8)')}</b>`),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Kikötés: x nagyobb mínusz 4-nél és nagyobb 2-nél, tehát x nagyobb 2-nél.', show: KIK('x &gt; −4  és  x &gt; 2   ⟶   x &gt; 2') },
      { say: 'A trükk: a 3-at is logaritmusként írjuk: 3 egyenlő kettes alapú logaritmus 8.',
        show: lev(`3 + ${LOG('2', '(x − 2)')}`, LOG('2', '(2x + 8)'), `3 = ${LOG('2', '8')}`) },
      { say: 'A bal oldal így egy összeg. Összevonjuk: 8-szor x mínusz 2, az 8x mínusz 16. Tehát kettes alapú logaritmus 8x mínusz 16 egyenlő kettes alapú logaritmus 2x plusz 8.',
        show: [lev(`${LOG('2', '8')} + ${LOG('2', '(x − 2)')}`, LOG('2', '(2x + 8)'), 'összevonás'), lev(LOG('2', '(8x − 16)'), LOG('2', '(2x + 8)'))] },
      { say: 'A logaritmusok alapja megegyezik, és a logaritmusfüggvény kölcsönösen egyértelmű, ezért a számok is megegyeznek: 8x mínusz 16 egyenlő 2x plusz 8.',
        show: [indok(LOGALAP), lev('8x − 16', '2x + 8', '− 2x + 16')] },
      { say: 'Kivonunk 2x-et, és hozzáadunk 16-ot: 6x egyenlő 24. Osztunk 6-tal: x egyenlő 4. Ez nagyobb 2-nél.', show: [lev('6x', '24', ': 6'), lev('x', '4')] },
      { say: 'Ellenőrzés: a bal oldal 3 plusz kettes alapú logaritmus 2, az 4. A jobb oldal kettes alapú logaritmus 16, az is 4.', show: [ELL(`x = 4 → 3 + ${LOG('2', '2')} = 4,   ${LOG('2', '16')} = 4 ✓`), valasz('x = <b>4</b>')] },
      { say: 'A pontozás: értelmezési tartomány 1 pont, a 3 átírása 1, az összevonás 1, a lineáris egyenlet 1, az x egyenlő 4 1, és az ellenőrzés 1. Összesen 6 pont.',
        show: pontok('ÉT 1 + 3 = log<sub>2</sub> 8: 1 + összevonás 1 + 8x − 16 = 2x + 8: 1 + x = 4: 1 + ellenőrzés 1 = 6 pont') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Két logaritmus összege', steps: [
      KARTYA('A második a 2023. májusi emelt érettségi 1. a) része, 7 pontért: hármas alapú logaritmus x plusz hármas alapú logaritmus x plusz 2 egyenlő 1.', 2, 2, '2023. május · 1. a)', 7,
        `Oldja meg a valós számok halmazán az alábbi egyenletet!\n<b>${LOG('3', 'x')} + ${LOG('3', '(x + 2)')} = 1</b>`),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Az értelmezési tartomány: x pozitív, mert akkor x plusz 2 is pozitív.', show: KIK('x &gt; 0  és  x &gt; −2   ⟶   x &gt; 0') },
      { say: 'Az azonossággal összevonunk: hármas alapú logaritmus x-szer x plusz 2 egyenlő 1.',
        show: [lev(`${LOG('3', 'x')} + ${LOG('3', '(x + 2)')}`, '1', 'összevonás'), lev(LOG('3', '[x(x + 2)]'), '1', 'a definíció szerint')] },
      { say: 'A definícióval átírunk: x-szer x plusz 2 egyenlő 3 az elsőn, vagyis 3.', show: lev('x(x + 2)', '3', 'zárójelbontás,  − 3') },
      { say: 'Felbontjuk a zárójelet, és kivonunk 3-at: x négyzet plusz 2x mínusz 3 egyenlő nulla. A megoldóképlet: mínusz 2 plusz-mínusz gyök alatt 4 plusz 12, per 2. Gyök 16 az 4.',
        show: [lev(`${N('x')} + 2x − 3`, '0', 'megoldóképlet'), lev(X12, `${T('−2 ± √(4 + 12)', '2')} = ${T('−2 ± 4', '2')}`)] },
      { say: 'A gyökök: 1 és mínusz 3.', show: [lev(X1, '1'), lev(X2, '−3')] },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: szűrés és pontozás', steps: [
      { say: 'A mínusz 3 nem eleme az értelmezési tartománynak, nem megoldás. Az 1 jó: hármas alapú logaritmus 1 az nulla, hármas alapú logaritmus 3 az 1.',
        show: [sor('indigo', '?', `${LOG('3', 'x')} + ${LOG('3', '(x + 2)')} = 1,   x &gt; 0:      ${X1} = 1,   ${X2} = −3`), HAMIS(`x = −3 → ${LOG('3', '(−3)')} nem létezik ✗`), ELL(`x = 1 → ${LOG('3', '1')} + ${LOG('3', '3')} = 0 + 1 = 1 ✓`)] },
      { say: 'A megoldás az 1.', show: valasz('x = <b>1</b>') },
      { say: 'A pontozás: értelmezési tartomány 1, azonosság 1, definíció 1, a másodfokú egyenlet 1, a két gyök 1, a mínusz 3 kizárása 1, és az 1 elfogadása 1. Összesen 7 pont.',
        show: pontok('ÉT 1 + azonosság 1 + definíció 1 + x<sup>2</sup> + 2x − 3 = 0: 1 + gyökök 1 + a −3 kizárása 1 + az 1 elfogadása 1 = 7 pont') },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Három logaritmus', steps: [
      KARTYA('A harmadik a 2022. októberi emelt érettségi 2. b) része, 8 pontért. Három logaritmus van benne: hármas alapú logaritmus x plusz 8, plusz hármas alapú logaritmus x mínusz 2, mínusz hármas alapú logaritmus x plusz 4, egyenlő 1.', 3, 2, '2022. október · 2. b)', 8,
        `Oldja meg az alábbi egyenletet a valós számok halmazán!\n<b>${LOG('3', '(x + 8)')} + ${LOG('3', '(x − 2)')} − ${LOG('3', '(x + 4)')} = 1</b>`),
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Az értelmezési tartomány: mindhárom argumentum pozitív. A legszigorúbb az x mínusz 2, ezért x nagyobb 2-nél.',
        show: [sor('indigo', '?', `${LOG('3', '(x + 8)')} + ${LOG('3', '(x − 2)')} − ${LOG('3', '(x + 4)')} = 1`), KIK('x &gt; −8,  x &gt; 2,  x &gt; −4   ⟶   x &gt; 2')] },
      { say: 'Összevonunk: az összeg szorzat, a különbség hányados lesz.', show: lev(LOG('3', T('(x + 8)(x − 2)', 'x + 4')), '1', `1 = ${LOG('3', '3')}`) },
      { say: 'A jobb oldalon az 1-et hármas alapú logaritmus 3-ként írjuk.', show: lev(LOG('3', T('(x + 8)(x − 2)', 'x + 4')), LOG('3', '3')) },
      { say: 'A logaritmusok alapja megegyezik, és a logaritmusfüggvény kölcsönösen egyértelmű, ezért a számok is megegyeznek: a tört egyenlő 3.',
        show: [indok(LOGALAP), lev(T('(x + 8)(x − 2)', 'x + 4'), '3')] },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás: a másodfokú egyenlet', steps: [
      { say: 'Innen folytatjuk: a tört egyenlő 3. Szorzunk x plusz 4-gyel, ez pozitív: x plusz 8-szor x mínusz 2 egyenlő 3-szor x plusz 4.',
        show: [lev(T('(x + 8)(x − 2)', 'x + 4'), '3', '· (x + 4)'), lev('(x + 8)(x − 2)', '3(x + 4)', 'zárójelbontás')] },
      { say: 'Kibontva x négyzet plusz 6x mínusz 16 egyenlő 3x plusz 12. Kivonunk 3x-et és 12-t: x négyzet plusz 3x mínusz 28 egyenlő nulla.',
        show: [lev(`${N('x')} + 6x − 16`, '3x + 12', '− 3x − 12'), lev(`${N('x')} + 3x − 28`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképlet: mínusz 3 plusz-mínusz gyök alatt 9 plusz 112, per 2. Gyök 121 az 11. A gyökök 4 és mínusz 7.',
        show: [lev(X12, `${T('−3 ± √(9 + 112)', '2')} = ${T('−3 ± 11', '2')}`), lev(X1, '4'), lev(X2, '−7')] },
    ] },
    // 10
    { kicker: '3. feladat', title: '3. megoldás: szűrés és pontozás', steps: [
      { say: 'Két számot kaptunk: 4 és mínusz 7. Vessük össze az értelmezési tartománnyal: x nagyobb 2-nél!', show: [sor('indigo', '?', `${X1} = 4,   ${X2} = −7`), KIK('x &gt; 2')] },
      { say: 'A mínusz 7 nem nagyobb 2-nél, kiesik. A 4-nél: hármas alapú logaritmus 12 plusz hármas alapú logaritmus 2 mínusz hármas alapú logaritmus 8, az hármas alapú logaritmus 3, vagyis 1.',
        show: [HAMIS('x = −7 → x − 2 = −9 &lt; 0 ✗'), ELL(`x = 4 → ${LOG('3', T('12 · 2', '8'))} = ${LOG('3', '3')} = 1 ✓`)] },
      { say: 'A megoldás a 4. A pontozás: értelmezési tartomány 1, az összevonás 2, a kölcsönös egyértelműség 1, a tört átrendezése 1, a nullára rendezés 1, a gyökök 1, és a 4 kiválasztása ellenőrzéssel 1. Összesen 8 pont.',
        show: [valasz('x = <b>4</b>'), pontok('ÉT 1 + összevonás 2 + kölcsönös egyértelműség 1 + (x + 8)(x − 2) = 3(x + 4): 1 + nullára rendezés 1 + gyökök 1 + csak a 4 (ellenőrzés) 1 = 8 pont')] },
    ] },
    // 11
    { kicker: 'Visszautalás', title: 'Még egy érettségi feladat', steps: [
      { say: 'Volt még egy ilyen érettségi feladat, a 2021. májusi emelt 1. b). Abban négyes alapú logaritmusok voltak, és az x egyenlő 8 jött ki. Azt a 4.3-as emelt feladatmegoldó videóban már megoldottuk.',
        show: kiemelt('blue', '2021. május · emelt 1. b)', `2 ${LOG('4', 'x<sup>2</sup>')} + 3 ${LOG('4', 'x<sup>3</sup>')} = ${LOG('4', 'x<sup>4</sup>')} + ${LOG('4', '8<sup>9</sup>')}   ⟶   x = 8   (4.3 E feladatmegoldó)`) },
      { say: 'A három feladat közös receptje: értelmezési tartomány, a számot logaritmussá írod, összevonsz, elhagyod a logaritmust, és a végén szűrsz.',
        show: eredmeny('ÉT ⟶ szám = log ⟶ összevonás ⟶ log elhagyása ⟶ szűrés') },
      { say: 'Most jöjjenek a gyakorló feladatok, egyre nehezebbek!', show: jegyzet('A következő négy feladat saját, emelt szintű gyakorló feladat.') },
    ] },
    // 12
    { kicker: '4. feladat', title: 'Szorzat, új ismeretlennel', steps: [
      KARTYA('A negyedik feladat: kettes alapú logaritmus x per 2, szorozva kettes alapú logaritmus 4x, egyenlő 4.', 4, 2, GY, null,
        `Oldja meg a valós számok halmazán az alábbi egyenletet!\n<b>${LOG('2', T('x', '2'))} · ${LOG('2', '(4x)')} = 4</b>`),
    ] },
    // 13
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Kikötés: x pozitív. Az ötlet: bontsuk szét mindkét logaritmust! A hányados különbség, a szorzat összeg.',
        show: [KIK('x &gt; 0'), lev(`${LOG('2', T('x', '2'))} · ${LOG('2', '(4x)')}`, '4', 'szétbontás'), lev(`(${LOG('2', 'x')} − 1)(${LOG('2', 'x')} + 2)`, '4', `legyen u = ${LOG('2', 'x')}`)] },
      { say: 'Legyen u a kettes alapú logaritmus x. Az egyenlet: u mínusz 1, szorozva u plusz 2-vel, egyenlő 4. Kibontva u négyzet plusz u mínusz 2 egyenlő 4.',
        show: [lev('(u − 1)(u + 2)', '4', 'zárójelbontás'), lev(`${N('u')} + u − 2`, '4', '− 4')] },
      { say: 'Kivonunk 4-et: u négyzet plusz u mínusz 6 egyenlő nulla. A megoldóképlet: mínusz 1 plusz-mínusz gyök alatt 1 plusz 24, per 2. A gyökök 2 és mínusz 3.',
        show: [lev(`${N('u')} + u − 6`, '0', 'megoldóképlet'), lev(U12, `${T('−1 ± √(1 + 24)', '2')} = ${T('−1 ± 5', '2')}`, `${U1} = 2,   ${U2} = −3`)] },
    ] },
    // 14
    { kicker: '4. feladat', title: '4. megoldás: visszaírás', steps: [
      { say: 'Visszaírás, első ág: kettes alapú logaritmus x egyenlő 2, tehát x egyenlő 2 a négyzeten, vagyis 4.',
        show: [lev(LOG('2', 'x'), '2', `${U1} = 2,  a definíció szerint`), lev('x', '2<sup>2</sup> = 4')] },
      { say: 'Második ág: kettes alapú logaritmus x egyenlő mínusz 3, tehát x egyenlő 2 a mínusz harmadikon, vagyis egy nyolcad. A negatív u is jó!',
        show: [lev(LOG('2', 'x'), '−3', `${U2} = −3,  a definíció szerint`, { uj: true }), lev('x', `2<sup>−3</sup> = ${T('1', '8')}`)] },
      { say: 'Ellenőrzés: a 4-nél kettes alapú logaritmus 2 az 1, kettes alapú logaritmus 16 az 4, a szorzat 4. Az egy nyolcadnál mínusz 4-szer mínusz 1, az is 4.',
        show: ELL(`x = 4 → 1 · 4 = 4 ✓;      x = ${T('1', '8')} → ${LOG('2', T('1', '16'))} · ${LOG('2', T('1', '2'))} = (−4) · (−1) = 4 ✓`) },
      { say: 'Két megoldás van: 4 és egy nyolcad.', show: valasz(`x = <b>4</b>   vagy   x = <b>${T('1', '8')}</b>`) },
      { say: 'Tipikus hiba: a két logaritmust összeszorozni úgy, mintha a belsejük szorzódna. A logaritmusok szorzatára nincs azonosság! Előbb szét kell bontani.', show: jegyzet(`${LOG('2', 'a')} · ${LOG('2', 'b')} ≠ ${LOG('2', '(ab)')}   –   a szorzatra nincs azonosság!`) },
    ] },
    // 15
    { kicker: '5. feladat', title: 'x az alapban is', steps: [
      KARTYA('Az ötödik feladat: négyes alapú logaritmus x plusz 12, szorozva x alapú logaritmus 2, egyenlő 1.', 5, 3, GY, null,
        `Oldja meg a valós számok halmazán az alábbi egyenletet!\n<b>${LOG('4', '(x + 12)')} · ${LOG('x', '2')} = 1</b>`),
    ] },
    // 16
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Kikötés: x az alapban van, tehát x pozitív és x nem 1. Az x plusz 12 ekkor már biztosan pozitív.', show: KIK('x &gt; 0,   x ≠ 1   (és x + 12 &gt; 0)') },
      { say: 'Minden logaritmust kettes alapra írunk. A négyes alapú a kettes alapú fele, az x alapú logaritmus 2 pedig 1 per kettes alapú logaritmus x.',
        show: [lev(`${LOG('4', '(x + 12)')} · ${LOG('x', '2')}`, '1', 'átírás kettes alapra'), lev(`${T('1', '2')} ${LOG('2', '(x + 12)')} · ${T('1', LOG('2', 'x'))}`, '1', `· 2 ${LOG('2', 'x')}`)] },
      { say: 'Szorzunk 2-szer kettes alapú logaritmus x-szel, ez nem nulla: kettes alapú logaritmus x plusz 12 egyenlő 2-szer kettes alapú logaritmus x. A szorzót a kitevőbe visszük: ez kettes alapú logaritmus x négyzet.',
        show: [lev(LOG('2', '(x + 12)'), `2 ${LOG('2', 'x')}`, 'a szorzót a kitevőbe'), lev(LOG('2', '(x + 12)'), LOG('2', N('x')))] },
      { say: 'A logaritmusok alapja megegyezik, és a logaritmusfüggvény kölcsönösen egyértelmű, ezért a számok is megegyeznek: x plusz 12 egyenlő x négyzet.',
        show: [indok(LOGALAP), lev('x + 12', N('x'))] },
    ] },
    // 17
    { kicker: '5. feladat', title: '5. megoldás: a másodfokú egyenlet', steps: [
      { say: 'Kivonunk x-et és 12-t: nulla egyenlő x négyzet mínusz x mínusz 12.', show: [lev('x + 12', N('x'), '− x − 12'), lev('0', `${N('x')} − x − 12`, 'megoldóképlet')] },
      { say: 'A megoldóképlet: 1 plusz-mínusz gyök alatt 1 plusz 48, per 2. Gyök 49 az 7. A gyökök 4 és mínusz 3.',
        show: [lev(X12, `${T('1 ± √(1 + 48)', '2')} = ${T('1 ± 7', '2')}`), lev(X1, '4'), lev(X2, '−3')] },
      { say: 'A mínusz 3 nem lehet alap, kiesik.', show: HAMIS(`x = −3 → ${LOG('−3', '2')}: negatív alap ✗`) },
      { say: 'Ellenőrzés: négyes alapú logaritmus 16 az 2, négyes alapú logaritmus 2 az egy ketted. A szorzat 1.', show: [ELL(`x = 4 → ${LOG('4', '16')} · ${LOG('4', '2')} = 2 · ${T('1', '2')} = 1 ✓`), valasz('x = <b>4</b>')] },
      { say: 'Itt szabad volt 2 log x-ből log x négyzetet írni, mert a kikötés miatt x pozitív.', show: jegyzet('2 log<sub>2</sub> x = log<sub>2</sub> x<sup>2</sup> itt szabad: x &gt; 0 a kikötés miatt.') },
    ] },
    // 18
    { kicker: '6. feladat', title: 'Egyenlőtlenség 1-nél kisebb alappal', steps: [
      KARTYA('A hatodik feladat egyenlőtlenség: 0,5-ös alapú logaritmus x négyzet mínusz 3x nagyobb vagy egyenlő mínusz 2.', 6, 3, GY, null,
        `Oldja meg a valós számok halmazán az alábbi egyenlőtlenséget!\n<b>${LOG('0,5', `(${N('x')} − 3x)`)} ≥ −2</b>`),
    ] },
    // 19
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'Kikötés: x négyzet mínusz 3x pozitív. Ez x-szer x mínusz 3, ami a 0 és a 3 között negatív, kívül pozitív: x kisebb nullánál, vagy nagyobb 3-nál.',
        show: KIK(`${N('x')} − 3x = x(x − 3) &gt; 0   ⟶   x &lt; 0   vagy   x &gt; 3`) },
      { say: 'A mínusz 2 a 0,5-ös alapú logaritmus 4. Az alap kisebb 1-nél, ezért meg fog fordulni a reláció.',
        show: [lev(LOG('0,5', `(${N('x')} − 3x)`), '−2', `−2 = ${LOG('0,5', '4')}`, { jel: '≥' }), lev(LOG('0,5', `(${N('x')} − 3x)`), LOG('0,5', '4'), 'az alap &lt; 1:  a jel megfordul', { jel: '≥' })] },
      { say: 'Tehát x négyzet mínusz 3x legfeljebb 4. Kivonunk 4-et: x négyzet mínusz 3x mínusz 4 legfeljebb nulla.',
        show: [lev(`${N('x')} − 3x`, '4', '− 4', { jel: '≤' }), lev(`${N('x')} − 3x − 4`, '0', 'a gyökök: megoldóképlet', { jel: '≤' })] },
      { say: 'A gyökök: 3 plusz-mínusz gyök alatt 9 plusz 16, per 2, vagyis 4 és mínusz 1.',
        show: [lev(X12, `${T('3 ± √(9 + 16)', '2')} = ${T('3 ± 5', '2')}`), lev(X1, '4'), lev(X2, '−1')] },
      { say: 'A parabola felfelé nyílik, így a két gyök között, a határokkal együtt nem pozitív.', show: sor('purple', '∪', 'felfelé nyíló parabola:   −1 ≤ x ≤ 4') },
    ] },
    // 20
    { kicker: '6. feladat', title: '6. megoldás: a közös rész', steps: [
      { say: 'Tegyük fel a számegyenesre! A kikötés: x kisebb nullánál, vagy nagyobb 3-nál.',
        show: [VONAL('e', -2, 5, [-1, 0, 3, 4]), { t: 'do', id: 'e', szakasz: [{ a: null, b: 0, zb: false, tone: 'blue', szint: 3, nev: 'kikötés' }, { a: 3, b: null, za: false, tone: 'blue', szint: 3 }], delay: 1.5 }] },
      { say: 'Az egyenlőtlenségből x mínusz 1 és 4 közé esik, a határokkal együtt.',
        show: { t: 'do', id: 'e', szakasz: [{ a: -1, b: 4, za: true, zb: true, tone: 'purple', szint: 2, nev: '−1 ≤ x ≤ 4' }] } },
      { say: 'A megoldás a kettő közös része: mínusz 1-től 0-ig, a 0 nélkül, és 3-tól 4-ig, a 3 nélkül.',
        show: [{ t: 'do', id: 'e', szakasz: [{ a: -1, b: 0, za: true, zb: false, tone: 'green', szint: 1, nev: 'M' }, { a: 3, b: 4, za: false, zb: true, tone: 'green', szint: 1 }], seged: [-1, 0, 3, 4] }, valasz('M = [−1; 0[  ∪  ]3; 4]')] },
      { say: 'Ellenőrzés két számmal: a 4-nél a belső kifejezés 4, a 0,5-ös alapú logaritmus 4 pont mínusz 2, ez jó. Az 5-nél a belső 10, a logaritmus kisebb mínusz 2-nél, ez nem jó.',
        show: ELL(`x = 4 → ${LOG('0,5', '4')} = −2 ≥ −2 ✓;      x = 5 → ${LOG('0,5', '10')} ≈ −3,3 ✗ (nincs benne)`) },
    ] },
    // 21
    { kicker: '7. feladat', title: 'Logaritmus a kitevőben', steps: [
      KARTYA('Az utolsó feladat a legnehezebb: x a kettes alapú logaritmus x-ediken egyenlő 16-szor x a köbön.', 7, 3, GY, null,
        'Oldja meg a pozitív valós számok halmazán az alábbi egyenletet!\n<b>x<sup>log<sub>2</sub> x</sup> = 16 · x<sup>3</sup></b>'),
    ] },
    // 22
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'Kikötés: x pozitív, így mindkét oldal pozitív, logaritmálhatunk. Vegyük mindkét oldal kettes alapú logaritmusát!',
        show: [KIK('x &gt; 0'), lev('x<sup>log<sub>2</sub> x</sup>', '16 · x<sup>3</sup>', `mindkét oldal log<sub>2</sub>-je`), lev(LOG('2', '(x<sup>log<sub>2</sub> x</sup>)'), LOG('2', '(16 · x<sup>3</sup>)'), 'azonosságok')] },
      { say: 'A bal oldalon a kitevő előre jön: kettes alapú logaritmus x a négyzeten. A jobb oldal 4 plusz 3-szor kettes alapú logaritmus x.', show: lev(`${LOG('2', 'x')} · ${LOG('2', 'x')}`, `4 + 3 ${LOG('2', 'x')}`, `legyen u = ${LOG('2', 'x')}`) },
      { say: 'Legyen u a kettes alapú logaritmus x: u négyzet egyenlő 4 plusz 3u. Kivonunk 3u-t és 4-et: u négyzet mínusz 3u mínusz 4 egyenlő nulla.',
        show: [lev(N('u'), '4 + 3u', '− 3u − 4'), lev(`${N('u')} − 3u − 4`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképlet: 3 plusz-mínusz gyök alatt 9 plusz 16, per 2. Gyök 25 az 5. A gyökök 4 és mínusz 1.',
        show: [lev(U12, `${T('3 ± √(9 + 16)', '2')} = ${T('3 ± 5', '2')}`), lev(U1, '4'), lev(U2, '−1')] },
    ] },
    // 23
    { kicker: '7. feladat', title: '7. megoldás: visszaírás', steps: [
      { say: 'Visszaírás, első ág: kettes alapú logaritmus x egyenlő 4, tehát x egyenlő 2 a negyediken, vagyis 16.',
        show: [lev(LOG('2', 'x'), '4', `${U1} = 4,  a definíció szerint`), lev('x', '2<sup>4</sup> = 16')] },
      { say: 'Második ág: kettes alapú logaritmus x egyenlő mínusz 1, tehát x egyenlő 2 a mínusz elsőn, vagyis egy ketted.',
        show: [lev(LOG('2', 'x'), '−1', `${U2} = −1,  a definíció szerint`, { uj: true }), lev('x', `2<sup>−1</sup> = ${T('1', '2')}`)] },
      { say: 'Ellenőrzés: 16 a negyediken 65 536, és 16-szor 16 a köbön is annyi. Az egy kettednél: egy ketted a mínusz elsőn 2, és 16-szor egy nyolcad is 2.',
        show: ELL(`x = 16 → 16<sup>4</sup> = 65 536 = 16 · 16<sup>3</sup> ✓;      x = ${T('1', '2')} → 2 = 16 · ${T('1', '8')} ✓`) },
      { say: 'Két megoldás van: 16 és egy ketted.', show: valasz(`x = <b>16</b>   vagy   x = <b>${T('1', '2')}</b>`) },
    ] },
    // 24
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés: 2 a hármas alapú logaritmus 5-ödiken, vagy 5 a hármas alapú logaritmus 2-ediken a nagyobb?', show: sor('indigo', '?', `2<sup>log<sub>3</sub> 5</sup>   vagy   5<sup>log<sub>3</sub> 2</sup>`) },
      { say: 'Ugyanaz a trükk, mint az előbb: vegyük mindkettő hármas alapú logaritmusát! A kitevő előre jön.',
        show: lev(LOG('3', '(2<sup>log<sub>3</sub> 5</sup>)'), `${LOG('3', '5')} · ${LOG('3', '2')}`, 'a kitevő előre jön') },
      { say: 'A másiknál ugyanez a két tényező jön ki, csak fordított sorrendben.',
        show: lev(LOG('3', '(5<sup>log<sub>3</sub> 2</sup>)'), `${LOG('3', '2')} · ${LOG('3', '5')}`, 'ugyanaz a szorzat') },
      { say: 'A két logaritmus egyenlő, és a logaritmusfüggvény kölcsönösen egyértelmű. Tehát a két szám egyenlő! Egyik sem nagyobb.', show: valasz(`2<sup>log<sub>3</sub> 5</sup> = 5<sup>log<sub>3</sub> 2</sup>   – <b>egyenlők</b>`) },
      { say: 'Általában is igaz: a az alapú logaritmus c-ediken egyenlő c az alapú logaritmus a-adikon. Ha két hatványt kell összehasonlítani, logaritmálj!', show: jegyzet(`a<sup>log<sub>b</sub> c</sup> = c<sup>log<sub>b</sub> a</sup>   –   összehasonlításnál logaritmálj!`) },
    ] },
    // 25
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Az értelmezési tartomány az első pont, az ellenőrzés vagy a szűrés az utolsó. Ezeket ingyen kapod, ha leírod.', show: sor('blue', '1', 'ÉT: első pont;   szűrés vagy ellenőrzés: utolsó pont') },
      { say: 'A számot írd logaritmussá, és vonj össze egyetlen logaritmusra.', show: sor('purple', '2', `3 = ${LOG('2', '8')},   1 = ${LOG('3', '3')}   ⟶   egy logaritmus mindkét oldalon`) },
      { say: 'A logaritmusok szorzatára nincs azonosság: bontsd szét őket, és jöhet az új ismeretlen.', show: sor('green', '3', 'szorzat: szétbontás ⟶ u = log x ⟶ másodfokú') },
      { say: 'Egyenlőtlenségnél figyeld az alapot, és a végén vedd a metszetet a kikötéssel.', show: sor('amber', '4', '0 &lt; a &lt; 1: megfordul;   metszet a kikötéssel') },
    ] },
    // 26
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás: a p valós paraméter mely értékeire van az lg négyzet x mínusz 2 lg x plusz p egyenlő nulla egyenletnek két különböző megoldása?',
        show: { ...feladat(0, 3, GY, null, 'A p valós paraméter mely értékeire van az alábbi egyenletnek <b>két különböző</b> valós megoldása?\n<b>lg<sup>2</sup> x − 2 lg x + p = 0</b>'), cim: '🏠 Házi kihívás' } },
      { say: 'Segítség: legyen u egyenlő lg x. Hány megoldás tartozik egy u-hoz? Utána a diszkrimináns dönt.', show: jegyzet('u = lg x: minden u-hoz pontosan egy x tartozik. Utána: diszkrimináns!') },
      { say: 'Ezzel a logaritmusos egyenletek emelt szinten is a zsebedben vannak. Szia!', show: eredmeny('Megvannak a logaritmusos egyenletek emelt szinten! 💪') },
    ] },
  ],
};
