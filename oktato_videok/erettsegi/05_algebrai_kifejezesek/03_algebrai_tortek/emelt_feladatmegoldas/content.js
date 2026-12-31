// Érettségi · 5. Algebrai kifejezések · 5.3 Algebrai törtek · EMELT SZINTŰ FELADATMEGOLDÁS
// Emelt szintű érettségi feladat ehhez az altémához nem volt: saját, emelt szintű gyakorló feladatok (pont nélkül),
// a II. rész bizonyítós és paraméteres részeinek stílusában. Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, tort, SZUNET, lev } = require('../../../../engine/elemek');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
// levezetés rögzített szélességű bal hasábbal (így a hosszú soroknál is egymás alatt maradnak az egyenlőségjelek)
const HX = (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:560px;white-space:nowrap">${b}</span>`, j, muv, o);
const NAGY = (h) => `<span style="font-size:1.3em">${h}</span>`;
// kifejezés soronkénti átalakítása (üres bal oldal); az eredeti kifejezés sora elé { jel: ' ' } kell
const KI = (j, muv, o) => lev('', `<span style="display:inline-block;min-width:860px;white-space:nowrap">${j}</span>`, muv, o);
const x2 = 'x<sup>2</sup>';
const KIK = (html, ic) => sor('blue', ic || '≠', '<b>Kikötés:</b>  ' + html);
const PROBA = (html) => sor('green', '✓', 'Próba: ' + html);
const BE = (j, muv, o) => lev('', `<span style="display:inline-block;min-width:1180px;white-space:nowrap">${j}</span>`, muv, o);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, GY, null, html)), telj(SZUNET().show)] });

module.exports = {
  id: 'erettsegi_5_3_emelt_algebrai_tortek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 5. Algebrai kifejezések',
  lesson: 'Algebrai törtek – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megnézted az algebrai törtek emelt szintű eszközeit. Most hat emelt szintű gyakorló feladaton próbáljuk ki őket.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Add össze: 1 per 1-szer 2, plusz 1 per 2-ször 3, plusz 1 per 3-szor 4, és így tovább, egészen 1 per 99-szer 100-ig. Kilencvenkilenc tört, mégis egy sorban megvan az összeg.',
      show: [{ t: 'iras', text: '1/(1·2) + 1/(2·3) + … + 1/(99·100) = ?', at: 0.3 }, { t: 'jel', text: '?', at: 0.9 }] },
    { say: 'A harmadik feladatnál megmutatom a trükköt. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz egész érték, osztás három kikötéssel, egy bizonyítás, reciprokos hatványok, paraméter és egy törtes egyenlet.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Mikor egész?', szo: 'egész érték' }, { html: 'Bizonyítás', szo: 'bizonyítás' },
        { html: 'Paraméter', szo: 'paraméter' }, { html: 'Törtes egyenlet', szo: 'törtes egyenlet' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 5.3', title: 'Algebrai törtek – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Mikor egész?', steps: [
      KARTYA('Mely n egész számokra lesz egész a 3n plusz 1, per n mínusz 2?', 1, 1, `Mely n egész számok esetén lesz egész szám az alábbi tört értéke?\n${T('3n + 1', 'n − 2')}`),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Válasszuk le az egész részt! A számlálóban kialakítjuk a 3-szor n mínusz 2-t: az 3n mínusz 6, ehhez még 7 kell. Ha elosztjuk n mínusz 2-vel, a tört 3 plusz 7 per n mínusz 2.', show: [lev('3n + 1', '3(n − 2) + 7', ': (n − 2)'), lev(T('3n + 1', 'n − 2'), `3 + ${T('7', 'n − 2')}`)] },
      { say: 'Ez akkor egész, ha n mínusz 2 osztója a 7-nek. A 7 osztói: 1, 7, mínusz 1, mínusz 7.', show: sor('green', '•', 'n − 2 ∈ {1; 7; −1; −7}') },
      { say: 'Mindegyikhez 2-t adunk. A megoldás: 3, 9, 1 és mínusz 5.', show: valasz('n ∈ {<b>−5; 1; 3; 9</b>}') },
      { say: 'Próba: n egyenlő mínusz 5-nél mínusz 14 per mínusz 7, az 2. n egyenlő 9-nél 28 per 7, az 4.', show: PROBA(`n = −5 → ${T('−14', '−7')} = 2;    n = 9 → ${T('28', '7')} = 4 ✓`) },
      { say: 'A tipikus hiba itt is a két negatív osztó elhagyása. Ekkor az 1 és a mínusz 5 lemarad.', show: sor('red', '!', 'a −1 és a −7 osztó nélkül az n = 1 és az n = −5 lemarad!') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Osztás: három kikötés', steps: [
      KARTYA('Végezd el az osztást, és add meg, mely x értékekre van értelme a kifejezésnek!', 2, 2,
        `Végezze el a műveletet! Adja meg, mely valós x értékekre értelmezhető a kifejezés!\n${T(`${x2} − 9`, `${x2} − 4x + 4`)} : ${T('x + 3', 'x − 2')}`),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'A kikötés három részből áll. Az első tört nevezője x mínusz 2 a négyzeten, a második tört nevezője x mínusz 2. Ezekből x nem lehet 2.', show: KIK(`${x2} − 4x + 4 = (x − 2)<sup>2</sup> ≠ 0,   x − 2 ≠ 0   ⟶   x ≠ 2`, '1') },
      { say: 'És a harmadik, a csapda: az osztó számlálója, az x plusz 3 is nevező lesz a reciprokban. Tehát x nem lehet mínusz 3.', show: KIK('az osztó számlálója:   x + 3 ≠ 0   ⟶   x ≠ −3', '2') },
      { say: 'Szorzattá alakítunk, és az osztás helyett a reciprokkal szorzunk. Kiesik az x plusz 3 és egy x mínusz 2.',
        show: [KI(`${T(`${x2} − 9`, `${x2} − 4x + 4`)} : ${T('x + 3', 'x − 2')}`, 'szorzattá alakítás, reciprok', { jel: ' ' }), KI(`${T('(x − 3)<s>(x + 3)</s>', '(x − 2)<s>(x − 2)</s>')} · ${T('<s>x − 2</s>', '<s>x + 3</s>')}`, 'egyszerűsítés'), KI(T('x − 3', 'x − 2'))] },
      { say: 'Az eredmény x mínusz 3 per x mínusz 2, ha x nem 2 és nem mínusz 3. Próba: x egyenlő 4-nél a régi alak 7 per 4, osztva 7 per 2-vel, az egy fél. Az új alak 1 per 2.',
        show: [valasz(`${T('x − 3', 'x − 2')},   ha  x ≠ 2,  x ≠ −3`), PROBA(`x = 4 → régi alak: ${T('1', '2')}, új alak: ${T('1', '2')} ✓`)] },
      { say: 'A tipikus hiba: lemarad az x nem mínusz 3. A végeredményből már nem látszik, pedig az eredeti kifejezésben x egyenlő mínusz 3-nál nullával osztanánk.', show: jegyzet('A végeredményből az x ≠ −3 nem látszik, mégis kell!') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Bizonyítás és a fejtörő', steps: [
      KARTYA('a) Bizonyítsd be, hogy 1 per n-szer n plusz 1 egyenlő 1 per n mínusz 1 per n plusz 1! b) Ennek segítségével számold ki a videó eleji összeget!', 3, 2,
        `a) Igazolja, hogy minden pozitív egész n esetén   ${T('1', 'n(n + 1)')} = ${T('1', 'n')} − ${T('1', 'n + 1')}.\nb) Számítsa ki:   ${T('1', '1 · 2')} + ${T('1', '2 · 3')} + ${T('1', '3 · 4')} + … + ${T('1', '99 · 100')}`),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Az a) részben a jobb oldalból indulunk, mert azt lehet átalakítani. Közös nevezőre hozzuk: n plusz 1 mínusz n, per n-szer n plusz 1. A számláló 1. Kész a bizonyítás.',
        show: [lev(`<b>a)</b>   ${T('1', 'n')} − ${T('1', 'n + 1')}`, T('(n + 1) − n', 'n(n + 1)'), 'összevonás'), lev('', `${T('1', 'n(n + 1)')}   ✓`)] },
      { say: 'Bizonyításnál fontos: mindig az egyik oldalt alakítsd a másikká, ne a kettőt egyszerre, és ne induljon a bizonyítás abból, amit be kell látni.', show: jegyzet('Az egyik oldalból indulj, és alakítsd át a másikká!') },
      { say: 'A b) rész a fejtörő. Minden tagot felírunk különbségként: 1 mínusz egy fél, plusz egy fél mínusz egyharmad, plusz egyharmad mínusz egynegyed, és így tovább.',
        show: [BE(`<b>b)</b>   ${T('1', '1 · 2')} + ${T('1', '2 · 3')} + ${T('1', '3 · 4')} + … + ${T('1', '99 · 100')}`, 'az a) rész szerint', { jel: ' ' }), BE(`(1 − <s>${T('1', '2')}</s>) + (<s>${T('1', '2')}</s> − <s>${T('1', '3')}</s>) + (<s>${T('1', '3')}</s> − …) + … + (<s>${T('1', '99')}</s> − ${T('1', '100')})`, 'összevonás')] },
      { say: 'Látod? Minden tag kiesik a szomszédjával, csak az első és az utolsó marad: 1 mínusz 1 per 100. Ez 99 per 100.', show: [BE(`1 − ${T('1', '100')}`), valasz(`az összeg   <b>${T('99', '100')}</b> = 0,99`)] },
      { say: 'Ez a teleszkópos összeg: az algebrai tört felbontása miatt esik ki szinte minden.', show: sor('purple', '💡', 'teleszkópos összeg: a szomszédos tagok kiejtik egymást') },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Reciprokos hatványok', steps: [
      KARTYA('Tudjuk, hogy x mínusz 1 per x egyenlő 2. Mennyi x négyzet plusz 1 per x négyzet, és mennyi x a negyediken plusz 1 per x a negyediken?', 4, 2,
        `Tudjuk, hogy   x − ${T('1', 'x')} = 2.   Számítsa ki az alábbi kifejezések értékét!\na)   ${x2} + ${T('1', x2)}            b)   x<sup>4</sup> + ${T('1', 'x<sup>4</sup>')}`),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Emeljük négyzetre mindkét oldalt! Most mínusz van a zárójelben, ezért a középső tag mínusz 2 lesz. A jobb oldalon 2 a négyzeten, az 4.', show: [HX(`x − ${T('1', 'x')}`, '2', '( )<sup>2</sup>'), HX(`${x2} − 2 + ${T('1', x2)}`, '4', '+ 2')] },
      { say: 'Mindkét oldalhoz hozzáadunk 2-t. Tehát x négyzet plusz 1 per x négyzet egyenlő 6. Ez az a) rész.', show: HX(`${x2} + ${T('1', x2)}`, '<b>6</b>', 'ez az a) válasz') },
      { say: 'A b) részben ugyanezt a trükköt még egyszer használjuk: most ezt az egyenletet emeljük négyzetre. A középső tag most plusz 2, a jobb oldalon 6 a négyzeten, az 36.',
        show: [HX(`${x2} + ${T('1', x2)}`, '6', '( )<sup>2</sup>', { uj: true }), HX(`x<sup>4</sup> + 2 + ${T('1', 'x<sup>4</sup>')}`, '36', '− 2')] },
      { say: 'Kivonunk 2-t: x a negyediken plusz 1 per x a negyediken egyenlő 34.', show: [HX(`x<sup>4</sup> + ${T('1', 'x<sup>4</sup>')}`, '<b>34</b>'), valasz('a) <b>6</b>          b) <b>34</b>')] },
      { say: 'A tipikus hiba az előjel: mínusznál a középső tag mínusz 2, ezért itt hozzáadunk 2-t, nem levonunk. Az x-et kiszámolni felesleges: 1 plusz-mínusz gyök 2 lenne, azzal sokkal hosszabb.', show: sor('red', '!', `mínusznál a középső tag <b>−2</b>   ⟶   ${x2} + ${T('1', x2)} = 4 <b>+</b> 2`) },
    ] },
    // 10
    { kicker: '5. feladat', title: 'Paraméter: mikor egyszerűsíthető?', steps: [
      KARTYA('Mely p valós számokra egyszerűsíthető az x négyzet plusz px plusz 6, per x négyzet mínusz 9 tört? Add meg ilyenkor az egyszerűsített alakot is!', 5, 3,
        `Mely p valós szám esetén egyszerűsíthető az alábbi tört? Adja meg ezekben az esetekben az egyszerűsített alakot is!\n${T(`${x2} + px + 6`, `${x2} − 9`)}`),
    ] },
    // 11
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'A nevező x mínusz 3, szorozva x plusz 3-mal. Egyszerűsíteni csak akkor lehet, ha a számlálónak is tényezője valamelyik.', show: sor('blue', '•', `${x2} − 9 = (x − 3)(x + 3)   ⟶   közös tényező: x − 3 vagy x + 3`) },
      { say: 'Az x mínusz 3 akkor tényezője a számlálónak, ha a 3 gyöke: 9 plusz 3p plusz 6 egyenlő nulla. Kivonunk 15-öt, aztán osztunk 3-mal: p egyenlő mínusz 5.', show: [lev('9 + 3p + 6', '0', '− 15     (x = 3 gyök)'), lev('3p', '−15', ': 3'), lev('p', '−5')] },
      { say: 'Az x plusz 3 akkor tényező, ha a mínusz 3 gyök: 9 mínusz 3p plusz 6 egyenlő nulla. Kivonunk 15-öt, aztán osztunk mínusz 3-mal: p egyenlő 5.', show: [lev('9 − 3p + 6', '0', '− 15     (x = −3 gyök)', { uj: true }), lev('−3p', '−15', ': (−3)'), lev('p', '5')] },
      { say: 'Ha p mínusz 5, a számláló x mínusz 2-szer x mínusz 3, az egyszerűsített alak x mínusz 2 per x plusz 3. Ha p egyenlő 5, akkor x plusz 2 per x mínusz 3. A kikötés mindkét esetben x nem plusz-mínusz 3.',
        show: valasz(`p = −5:  ${T('x − 2', 'x + 3')};     p = 5:  ${T('x + 2', 'x − 3')}     (x ≠ ±3)`) },
      { say: 'Próba p egyenlő mínusz 5-nél, x egyenlő 4-gyel: a régi alak 2 per 7, az új is 2 per 7. Minden más p-nél a tört nem egyszerűsíthető.', show: PROBA(`p = −5, x = 4 → régi alak: ${T('2', '7')}, új alak: ${T('2', '7')} ✓`) },
    ] },
    // 12
    { kicker: '6. feladat', title: 'Törtes egyenlet', steps: [
      KARTYA('Oldd meg a valós számok halmazán: x per x mínusz 2, plusz 2 per x, egyenlő 4 per x négyzet mínusz 2x!', 6, 3,
        `Oldja meg az alábbi egyenletet a valós számok halmazán!\n${T('x', 'x − 2')} + ${T('2', 'x')} = ${T('4', `${x2} − 2x`)}`),
    ] },
    // 13
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'A kikötés: x nem lehet 2 és 0. A jobb oldali nevező x-szer x mínusz 2, ez egyben a közös nevező is.', show: KIK(`x ≠ 2,   x ≠ 0;     közös nevező:  ${x2} − 2x = x(x − 2)`) },
      { say: 'Megszorozzuk mindkét oldalt x-szer x mínusz 2-vel. Az első törtből x négyzet lesz, a másodikból 2-szer x mínusz 2, a jobb oldalon 4 marad.', show: [lev(`${T('x', 'x − 2')} + ${T('2', 'x')}`, T('4', 'x(x − 2)'), '· x(x − 2)'), lev(`${x2} + 2(x − 2)`, '4', 'zárójelbontás')] },
      { say: 'Felbontjuk a zárójelet: x négyzet plusz 2x mínusz 4 egyenlő 4. Kivonunk 4-et: x négyzet plusz 2x mínusz 8 egyenlő nulla.', show: [lev(`${x2} + 2x − 4`, '4', '− 4'), lev(`${x2} + 2x − 8`, '0')] },
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: melyik gyök jó?', steps: [
      { say: 'Jöhet a megoldóképlet: a egyenlő 1, b egyenlő 2, c egyenlő mínusz 8. A gyök alatt 4 plusz 32, az 36, a gyöke 6.', show: [lev(`${x2} + 2x − 8`, '0', 'megoldóképlet'), lev('x<sub>1,2</sub>', T('−2 ± √(4 + 32)', '2')), lev('x<sub>1,2</sub>', T('−2 ± 6', '2'))] },
      { say: 'Az egyik gyök 4 per 2, az 2. A másik mínusz 8 per 2, az mínusz 4.', show: [lev('x<sub>1</sub>', '2'), lev('x<sub>2</sub>', '−4')] },
      { say: 'De a 2-t kikötöttük! Ez hamis gyök, a szorzásnál jött be. Csak a mínusz 4 megoldás.', show: [sor('red', '✗', 'x = 2: kikötés miatt nem megoldás (hamis gyök)'), valasz('x = <b>−4</b>')] },
      { say: 'Ellenőrzés: a bal oldal mínusz 4 per mínusz 6, plusz 2 per mínusz 4, az kétharmad mínusz egy fél, vagyis egyhatod. A jobb oldal 4 per 24, az is egyhatod.', show: PROBA(`x = −4 → bal oldal: ${T('2', '3')} − ${T('1', '2')} = ${T('1', '6')},   jobb oldal: ${T('4', '24')} = ${T('1', '6')} ✓`) },
    ] },
    // 15
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Egész értéknél válaszd le az egész részt, és a negatív osztókat is vedd számba.', show: sor('blue', '1', 'egész érték: egész rész + osztók, a negatívak is') },
      { say: 'Osztásnál az osztó számlálója is kikötést ad.', show: sor('green', '2', 'osztás: az osztó számlálója is ≠ 0') },
      { say: 'Bizonyításnál az egyik oldalt alakítsd a másikká.', show: sor('purple', '3', 'bizonyítás: az egyik oldalból a másikat') },
      { say: 'Törtes egyenletnél a végén vesd össze a gyököket a kikötéssel: a beszorzás hamis gyököt hozhat.', show: sor('amber', '4', 'egyenlet: a gyököket vesd össze a kikötéssel!') },
    ] },
    // 16
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás: igazold, hogy ez az emeletes tört egyenlő a plusz b-vel! Ne felejtsd el a kikötést sem!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY,
          html: `Igazolja, hogy ha a ≠ 0, b ≠ 0 és a ≠ b, akkor\n${NAGY(T(`${T('a', 'b')} − ${T('b', 'a')}`, `${T('1', 'b')} − ${T('1', 'a')}`))} = a + b.` } },
      { say: 'Segítség: bővítsd felül és alul is a-szor b-vel, aztán jön egy nevezetes azonosság!', show: jegyzet('Bővíts ab-vel, aztán: a² − b² = (a − b)(a + b)') },
      { say: 'Ezzel az algebrai törtek emelt szinten is a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak az emelt szintű algebrai törtek! 💪') },
    ] },
  ],
};
