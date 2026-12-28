// Érettségi · 3. Számok és számelmélet · 3.3 Tizedes törtek, irracionális számok, abszolútérték · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) érettségi feladatok (a tananyagvideó végéről áthelyezve): 2020. máj. 8. és 9., 2022. máj. 3., 2026. máj. 10. – 9 pont,
// a pontozás a javítási-értékelési útmutatókból; mellettük saját gyakorló feladatok. Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const GY = 'Gyakorló feladat';
const SZ = (s) => `<span class="szak">${s}</span>`;
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 300, axisY: 210, koz: 80, big, ...o });
// egy feladat két dián: az elsőn a kártya és a megállás, a másodikon a megoldás
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
// az 5/7 szakaszának jegyei a 97–102. helyen (kulcs: b0 … b5)
const JEGYEK = A.svg(570, 190, ['7', '1', '4', '2', '8', '5'].map((c, i) => A.resz('b' + i, `<rect data-sz="" x="${8 + i * 92}" y="10" width="80" height="100" rx="14" fill="#fff" stroke="${A.VON}" stroke-width="5"/>`
  + A.tx(48 + i * 92, 62, c, 64)) + A.tx(48 + i * 92, 150, (97 + i) + '.', 34, { c: '#5a6788' })).join(''));

module.exports = {
  id: 'erettsegi_3_3_valos_szamok_feladatmegoldas',
  course: 'Érettségi · 3. Számok és számelmélet',
  lesson: 'Tizedes törtek, abszolútérték – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megnézted a tizedes törteket, az irracionális számokat és az abszolútértéket. Most négy igazi érettségi feladat és öt gyakorló feladat jön.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt egy fejtörő! Az öthetedet tizedes törtként felírva: 0,714285, és így tovább. Mi a tizedesvessző utáni századik jegy? Ki kell írni mind a száz jegyet?',
      show: [{ t: 'iras', text: '5/7 = 0,714285…', at: 0.3 }, { t: 'iras', text: 'a 100. jegy = ?', at: 0.6 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Lesz abszolútérték, racionális vagy irracionális döntés, szakaszos tizedes tört, és gyökös számok a számegyenesen.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Abszolútérték', szo: 'abszolútérték' }, { html: 'Racionális vagy irracionális?', szo: 'racionális' },
        { html: 'Szakaszos tizedes tört', szo: 'szakaszos' }, { html: 'Gyökök a számegyenesen', szo: 'gyökös' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 3. Számok és számelmélet · 3.3', title: 'Tizedes törtek, abszolútérték – feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Abszolútérték kisebb 6-nál', steps: [
      KARTYA('Az első 2 pontos: hány olyan egész szám van, amelynek az abszolútértéke kisebb 6-nál?', 1, 1, '2020. május · I. rész, 8. feladat', 2, 'Hány olyan egész szám van, amelynek az abszolút értéke kisebb 6-nál?'),
      { say: 'A 0-tól 6-nál kisebb távolságra lévő egészek kellenek. A 6 és a mínusz 6 már nem jó, mert ott a távolság pont 6.',
        show: [VONAL('a', -7, 7, [-6, 0, 6], { h: 260, axisY: 170 }), { t: 'do', id: 'a', szakasz: [{ a: -6, b: 6, za: false, zb: false, tone: 'green', szint: 1 }] }] },
      { say: 'Mínusz 5-től 5-ig: öt negatív, öt pozitív és a 0. Ez 11.',
        show: valasz('−5, −4, …, 4, 5   ⟶   <b>11</b> egész szám   (a 0 is!)') },
      { say: 'A tipikus hiba: kihagyni a nullát, és 10-et írni. Pedig a nulla abszolútértéke 0, és az kisebb 6-nál! A 2 pont nem bontható: csak a 11 ér pontot.',
        show: pontok('11: 2 pont (nem bontható)') },
    ] },
    // 3
    { kicker: '2. feladat', title: '10-zel kisebb az ellentettjénél', steps: [
      KARTYA('A második szintén 2 pontos: melyik az a szám, amely 10-zel kisebb az ellentettjénél?', 2, 1, '2022. május · I. rész, 3. feladat', 2, 'Melyik az a szám, amely 10-zel kisebb az ellentettjénél?'),
      { say: 'Legyen a szám x. Az ellentettje mínusz x. A szám 10-zel kisebb ennél, tehát x egyenlő mínusz x mínusz 10.',
        show: lev('x', '−x − 10', '+ x') },
      { say: 'Mindkét oldalhoz hozzáadok x-et: 2x egyenlő mínusz 10.', show: lev('2x', '−10', ': 2') },
      { say: 'Osztok 2-vel: x egyenlő mínusz 5.', show: lev('x', '−5') },
      { say: 'Ellenőrzés: a mínusz 5 ellentettje 5, és 5 mínusz 10 tényleg mínusz 5.',
        show: valasz('x = <b>−5</b>      ellenőrzés: 5 − 10 = −5 ✓') },
      { say: 'A tipikus hiba: az ellentettet a reciprokkal összekeverni. Az ellentett az előjelváltás!',
        show: pontok('−5: 2 pont      (ellentett: −x, nem 1/x!)') },
    ] },
    // 4
    { kicker: '3. feladat', title: 'Különbségük 6, abszolútértékük egyenlő', steps: [
      KARTYA('A harmadik 2026-ból, 2 pontért: add meg azt a két egész számot, amelyeknek a különbsége 6, az abszolútértékük pedig egyenlő!', 3, 1, '2026. május · I. rész, 10. feladat', 2, 'Adja meg azt a két egész számot, amelyeknek a különbsége 6, az abszolútértékük pedig egyenlő!'),
      { say: 'Egyenlő az abszolútértékük: tehát ugyanolyan messze vannak a 0-tól. Ha egyenlők lennének, a különbségük 0 lenne. Tehát egymás ellentettjei, a 0 két oldalán.',
        show: [VONAL('c', -5, 5, [-3, 0, 3]), { t: 'do', id: 'c', szakasz: [{ a: -3, b: 3, za: true, zb: true, tone: 'purple', szint: 1 }], tags: [{ x: 0, text: '6', szint: 1, tone: 'purple' }] }] },
      { say: 'A 6 távolság felét kapja mindkét oldal: 3 és mínusz 3.',
        show: valasz('<b>3</b> és <b>−3</b>      3 − (−3) = 6,   |3| = |−3| = 3 ✓') },
      { say: 'A két számért együtt jár a 2 pont.', show: pontok('3 és −3: 2 pont') },
    ] },
    // 5
    { kicker: '4. feladat', title: 'Racionális vagy irracionális?', steps: [
      KARTYA('Most egy gyakorló feladat. Döntsd el mindegyik számról, hogy racionális vagy irracionális!', 4, 1, GY, null,
        `Döntse el, hogy az alábbi számok közül melyik racionális és melyik irracionális!\n√16      √12      0,${SZ('3')}      ${tort('π', '2')}      0,1010010001…      ${tort('22', '7')}`),
      { say: 'A gyök 16 az 4, egész szám, tehát racionális.', show: sor('green', '1', '√16 = 4', 'Racionális') },
      { say: 'A 12 nem négyzetszám, ezért a gyök 12 irracionális. Kétszer gyök 3.', show: sor('purple', '2', '√12 = 2√3', 'Irracionális') },
      { say: 'A 0,3 szakaszos tizedes tört, az egyharmad. Szakaszos, tehát racionális.', show: sor('green', '3', `0,${SZ('3')} = ${tort('1', '3')}`, 'Racionális') },
      { say: 'A pí fele: ha racionális lenne, a kétszerese, a pí is az lenne. Tehát irracionális.', show: sor('purple', '4', `${tort('π', '2')}`, 'Irracionális') },
      { say: 'A 0,1010010001: szabályos, de nincs ismétlődő szakasza, mert a nullák egyre hosszabbak. Irracionális.', show: sor('purple', '5', '0,1010010001…', 'Irracionális') },
      { say: 'A huszonkettő heted pedig tört, tehát racionális, akkor is, ha közel van a píhez.', show: sor('green', '6', `${tort('22', '7')} ≈ 3,1429`, 'Racionális') },
    ] },
    // 6
    { kicker: '5. feladat', title: 'Véges vagy végtelen?', steps: [
      KARTYA('Még egy gyakorló feladat. Számolás nélkül döntsd el, hogy a három tört közül melyiknek véges és melyiknek végtelen a tizedes alakja!', 5, 2, GY, null,
        `Osztás nélkül döntse el, hogy az alábbi törtek tizedes tört alakja véges vagy végtelen szakaszos!\n${tort('7', '40')}      ${tort('11', '30')}      ${tort('21', '28')}`),
      { say: 'A szabály: egyszerűsítés után a nevezőben csak 2 és 5 lehet. A 7 negyvened nem egyszerűsíthető, a 40 az 2 a köbön szorozva 5-tel. Ez véges: 0,175.',
        show: sor('green', '1', `${tort('7', '40')}:   40 = 2<sup>3</sup> · 5   ⟶   0,175`, 'Véges') },
      { say: 'A 11 harmincadban a 30-ban ott a 3, és nem egyszerűsíthető. Ez végtelen: 0,36 hatos szakasszal.',
        show: sor('red', '2', `${tort('11', '30')}:   30 = 2 · 3 · 5   ⟶   0,3${SZ('6')}`, 'Végtelen') },
      { say: 'A 21 huszonnyolcadnál vigyázz! A 28-ban ott a 7, de előbb egyszerűsíts 7-tel: háromnegyed. Ez véges: 0,75.',
        show: sor('green', '3', `${tort('21', '28')} = ${tort('3', '4')}   ⟶   0,75`, 'Véges') },
      { say: 'A tipikus hiba itt is az, hogy valaki egyszerűsítés előtt dönt.', show: jegyzet('Előbb egyszerűsíts, utána nézd a nevezőt!') },
    ] },
    // 7–8
    ...ket({ kicker: '6. feladat', title: 'Szakaszos tizedes tört törtként', steps: [
      KARTYA('Írd fel két egész szám hányadosaként a 0,4 szakaszost és a 0,27 szakaszost!', 6, 2, GY, null,
        `Írja fel két egész szám hányadosaként!\na) 0,${SZ('4')}      b) 0,${SZ('27')}`),
      { say: 'Az a) rész: legyen x a 0,444 és így tovább. Mindkét oldalt megszorzom 10-zel: 10x egyenlő 4,444 és így tovább. A tizedesvessző utáni rész ugyanaz maradt.',
        show: [lev('x', '0,444…', '· 10'), lev('10x', '4,444…', '− x          (x = 0,444…)')] },
      { say: 'Most kivonok x-et, vagyis 0,444-et és így tovább. A végtelen rész kiesik: 9x egyenlő 4. Osztok 9-cel: x egyenlő négykilenced.',
        show: [lev('9x', '4', ': 9'), lev('x', tort('4', '9'))] },
      { say: 'A b) részben a szakasz két jegyű, ezért 100-zal szorzok: 100x egyenlő 27,2727 és így tovább.',
        show: [lev('x', '0,2727…', '· 100', { uj: true, tone: 'purple' }), lev('100x', '27,2727…', '− x          (x = 0,2727…)', { tone: 'purple' })] },
      { say: 'Kivonok x-et: 99x egyenlő 27. Osztok 99-cel: x egyenlő 27 per 99. Ezt 9-cel egyszerűsítem: három tizenegyed.',
        show: [lev('99x', '27', ': 99', { tone: 'purple' }), lev('x', `${tort('27', '99')} = ${tort('3', '11')}`, 'egyszerűsítés 9-cel', { tone: 'purple' })] },
      { say: 'A két válasz: négykilenced és három tizenegyed.',
        show: valasz(`a)   <b>${tort('4', '9')}</b>          b)   <b>${tort('3', '11')}</b>`) },
      { say: 'Ellenőrizd számológéppel: 3 osztva 11-gyel tényleg 0,2727.', show: jegyzet(`Ellenőrzés: 3 : 11 = 0,2727…  ✓   (A módszer részletesen: az emelt videóban.)`) },
    ] }),
    // 9–10
    ...ket({ kicker: '7. feladat', title: 'Gyökök a számegyenesen', steps: [
      KARTYA('Melyik két szomszédos egész szám között van a gyök 90, és melyik között a mínusz gyök 30? És melyik nagyobb: a 3-szor gyök 5 vagy a 7?', 7, 2, GY, null,
        'a) Melyik két szomszédos egész szám között van a <b>√90</b>, illetve a <b>−√30</b>?\nb) Melyik nagyobb: <b>3√5</b> vagy <b>7</b>?'),
      { say: 'A gyök 90-hez a szomszédos négyzetszámok: 81 és 100. Tehát a gyök 90 a 9 és a 10 között van.',
        show: [VONAL('g', -7, 11, [-6, -5, 0, 9, 10]), { t: 'do', id: 'g', szakasz: [{ a: 9, b: 10, za: false, zb: false, tone: 'purple', szint: 1 }], tags: [{ x: 9.5, text: '√90', szint: 1, tone: 'purple' }] },
          sor('purple', '1', '81 &lt; 90 &lt; 100   ⟶   9 &lt; √90 &lt; 10')] },
      { say: 'A gyök 30: 25 és 36 között, tehát 5 és 6 között. A mínusz gyök 30 ennek a tükörképe: mínusz 6 és mínusz 5 között.',
        show: [{ t: 'do', id: 'g', szakasz: [{ a: -6, b: -5, za: false, zb: false, tone: 'green', szint: 1 }], tags: [{ x: -5.5, text: '−√30', szint: 1, tone: 'green' }] },
          sor('green', '2', '5 &lt; √30 &lt; 6   ⟶   −6 &lt; −√30 &lt; −5')] },
      { say: 'Vigyázz a negatív oldalon: a mínusz 6 a kisebb! Sokan írják, hogy mínusz 5 és mínusz 4 között, mert a gyök 30-at lefelé kerekítik.',
        show: jegyzet('−√30 ≈ −5,48: a −6 és a −5 között!') },
      { say: 'A b) részben vigyük be a 3-at a gyök alá: 3-szor gyök 5 az gyök 9-szer 5, vagyis gyök 45. A 7 pedig gyök 49.',
        show: sor('blue', '3', '3√5 = √(9 · 5) = √45      7 = √49') },
      { say: 'A 45 kisebb, mint a 49, tehát a 7 a nagyobb.',
        show: valasz('a) 9 &lt; √90 &lt; 10,   −6 &lt; −√30 &lt; −5      b) √45 &lt; √49, tehát <b>7 &gt; 3√5</b>') },
    ] }),
    // 11–13
    ...ket({ kicker: '8. feladat', title: 'Abszolútértékes egyenlet és egyenlőtlenség', steps: [
      KARTYA('Oldd meg az x plusz 2 abszolútértéke egyenlő 7 egyenletet! És hány egész szám elégíti ki az x mínusz 1 abszolútértéke legfeljebb 3 egyenlőtlenséget?', 8, 2, GY, null,
        'a) Oldja meg az egyenletet:   |x + 2| = 7\nb) Hány egész szám elégíti ki az   |x − 1| ≤ 3   egyenlőtlenséget?'),
      { say: 'Az x plusz 2 az x mínusz mínusz 2. Tehát az x a mínusz 2-től 7 egységre van.',
        show: [VONAL('e', -10, 7, [-9, -2, 5], { h: 270, axisY: 185 }), sor('blue', '•', '|x − (−2)| = 7   ⟺   x távolsága a −2-től: 7')] },
      { say: 'Jobbra 7: 5. Balra 7: mínusz 9.',
        show: [{ t: 'do', id: 'e', szakasz: [{ a: -2, b: 5, za: true, zb: true, tone: 'green', szint: 1 }, { a: -9, b: -2, za: true, zb: true, tone: 'purple', szint: 2 }] }] },
      { say: 'Algebrával is megy, ez két egyenlet. Az első eset: x plusz 2 egyenlő 7. Kivonok 2-t: x egyenlő 5.',
        show: [lev('x + 2', '7', '− 2          (1. eset)'), lev('x<sub>1</sub>', '5')] },
      { say: 'A második eset: x plusz 2 egyenlő mínusz 7. Kivonok 2-t: x egyenlő mínusz 9.',
        show: [lev('x + 2', '−7', '− 2          (2. eset)', { uj: true }), lev('x<sub>2</sub>', '−9')] },
      { say: 'Ellenőrzés: 5 plusz 2 az 7, mínusz 9 plusz 2 az mínusz 7, és mindkettő abszolútértéke 7.',
        show: valasz('a)   x = <b>5</b>   vagy   x = <b>−9</b>') },
    ] }),
    { kicker: '8. feladat', title: 'Az egyenlőtlenség – megoldás', steps: [
      { say: 'A b) részben: az x mínusz 1 abszolútértéke legfeljebb 3. Vagyis az x az 1-től legfeljebb 3 egységre van, és most a végpontok is jók, mert legfeljebb.',
        show: [sor('blue', '•', '|x − 1| ≤ 3   ⟺   x távolsága az 1-től legfeljebb 3'), VONAL('f', -4, 6, [-2, 1, 4]), { t: 'do', id: 'f', szakasz: [{ a: -2, b: 4, za: true, zb: true, tone: 'green', szint: 1 }] }] },
      { say: 'Algebrával: az x mínusz 1 mínusz 3 és 3 között van. Mindhárom részhez hozzáadok 1-et: x mínusz 2 és 4 között van, a végpontokkal együtt.',
        show: [lev('−3 ≤ x − 1', '3', '+ 1', { jel: '≤' }), lev('−2 ≤ x', '4', null, { jel: '≤' })] },
      { say: 'Az egészek: mínusz 2, mínusz 1, 0, 1, 2, 3, 4. Ez 7 darab.',
        show: valasz('b)   −2, −1, 0, 1, 2, 3, 4   ⟶   <b>7</b> egész szám') },
    ] },
    // 14–15
    ...ket({ kicker: '9. feladat', title: 'A videó eleji fejtörő: az 5/7 századik jegye', steps: [
      KARTYA('És itt a videó eleji kérdés, 3 pontért! Az öthetedről tudjuk, hogy 0,714285 szakaszos tizedes tört. Mi a tizedesvessző utáni századik jegy? Az indoklás is kell!', 9, 3, '2020. május · I. rész, 9. feladat', 3,
        `Tudjuk, hogy az ${tort('5', '7')} = 0,${SZ('714285')} végtelen szakaszos tizedes tört. Adja meg a tizedesvessző utáni <b>századik</b> számjegyet! Válaszát indokolja!`),
      { say: 'Nem kell száz jegyet kiírni! A szakasz 6 jegy hosszú. Minden hatodik jegy után újra kezdődik: a 6., a 12., a 96. jegy mind 5-ös, a szakasz vége.',
        show: [{ ...A.abra('j', JEGYEK, '714285: a 97–102. jegy'), w: 600, bal: true }, sor('blue', '1', 'a szakasz hossza: <b>6</b> jegy')] },
      { say: 'A 100-at elosztom 6-tal: 16-szor van meg, és a maradék 4. Tehát 16 teljes szakasz után a szakasz 4. jegye jön.',
        show: [cs('j', { szin: [['b3', 'sarga']] }), sor('blue', '2', '100 = 6 · 16 + <b>4</b>   ⟶   a szakasz 4. jegye')] },
      { say: 'A szakasz negyedik jegye a 2. Ez a századik jegy.',
        show: valasz('a századik jegy: <b>2</b>') },
      { say: 'A pontozás: 1 pont, hogy a szakasz 6 jegyű, 1 pont a maradékos osztásért, és 1 pont a válaszért. Ha a maradék 0 lenne, a szakasz utolsó jegye jönne, nem az első!',
        show: telj(pontok('szakaszhossz 6: 1 + 100 = 6 · 16 + 4: 1 + a 100. jegy a 2: 1')) },
    ] }),
    // 16
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Az abszolútérték távolság: rajzold fel a számegyenesre.', show: sor('blue', '1', '|x − a| = távolság az a-tól   ⟶   számegyenes') },
      { say: 'A nulla is egész szám, és a nulla abszolútértéke 0. Ne hagyd ki!', show: sor('red', '2', 'a 0-t ne hagyd ki!') },
      { say: 'Véges vagy szakaszos: előbb egyszerűsíts, aztán nézd a nevezőt.', show: sor('green', '3', 'egyszerűsítés után csak 2 és 5 ⟶ véges') },
      { say: 'Gyök helye: a szomszédos négyzetszámok közé zárod. Szakaszos jegyeknél pedig maradékos osztás.', show: sor('purple', '4', 'gyök: négyzetszámok közé      n. jegy: n osztva a szakasz hosszával') },
    ] },
    // 17
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, kilenc feladat! Jöjjön a házi kihívás: oldd meg az x mínusz 4 abszolútértéke egyenlő x plusz 2 abszolútértéke egyenletet!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Oldja meg az egyenletet a valós számok halmazán:   |x − 4| = |x + 2|' } },
      { say: 'Segítség: mondd ki szavakkal! Az x ugyanolyan messze van a 4-től, mint a mínusz 2-től. Melyik pont ez a számegyenesen?',
        show: jegyzet('x távolsága a 4-től = x távolsága a −2-től. Hol van ez a pont?') },
      { say: 'Ezzel a tizedes törtek és az abszolútérték a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvan az abszolútérték! 💪') },
    ] },
  ],
};
