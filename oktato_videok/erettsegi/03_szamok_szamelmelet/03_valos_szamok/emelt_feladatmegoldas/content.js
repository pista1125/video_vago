// Érettségi · 3. Számok és számelmélet · 3.3 Racionális és irracionális számok · EMELT SZINTŰ FELADATMEGOLDÁS
// Az egyetlen emelt szintű érettségi feladatot (2022. okt. 7. a), b)) az 1.2 E videó dolgozta fel, itt csak visszautalás.
// Ezért ezek saját, emelt szintű gyakorló feladatok (7 feladat + házi kihívás). Párja: ../emelt_tananyag.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const GY = 'Gyakorló feladat';
const SZ = (s) => `<span class="szak">${s}</span>`;
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 300, axisY: 210, koz: 80, big, ...o });
// egy feladat két dián: az elsőn a kártya és a megállás, a másodikon a megoldás
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];
const KARTYA = (say, n, szint, html, eltunik) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, GY, null, html)), telj({ ...SZUNET().show, eltunik })] });

module.exports = {
  id: 'erettsegi_3_3_emelt_valos_szamok_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 3. Számok és számelmélet',
  lesson: 'Racionális és irracionális számok – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Ez a racionális és irracionális számok emelt szintű feladatmegoldó videója. Erről a témáról csak egy emelt érettségi feladat volt, azt egy korábbi videóban már megoldottuk. Ezért most hét gyakorló feladat jön, emelt szinten.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Gyök alatt 9 plusz 4-szer gyök 5. Csúnya szám. Fel lehet írni egyszerűbben, gyökjel a gyökjel alatt nélkül?',
      show: [{ t: 'iras', text: '√(9 + 4√5) = ?', at: 0.35 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Gondold végig! A videóban kiderül.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Lesz szakaszos tört, racionális vagy irracionális döntés, véges tizedes törtek, abszolútértékes egyenletek, és két bizonyítás.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Szakaszos tört ⟶ tört', szo: 'szakaszos' }, { html: 'Racionális vagy irracionális?', szo: 'döntés' },
        { html: 'Abszolútérték', szo: 'abszolútértékes' }, { html: 'Bizonyítások', szo: 'bizonyítás' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 3.3', title: 'Racionális és irracionális számok – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Vegyes szakaszos tört', steps: [
      KARTYA('Írd fel két egész szám hányadosaként, tovább nem egyszerűsíthető alakban: 0,2, és utána a 45 ismétlődik!', 1, 1,
        `Írja fel két egész szám hányadosaként, tovább nem egyszerűsíthető alakban:   <b>0,2${SZ('45')}</b>`, true),
      { say: 'A 2 nem ismétlődik, a 45 igen. Úgy szorzunk, hogy a vessző a szakasz elé kerüljön: tízzel. És egy szakasszal tovább: ezerrel.',
        show: [lev('x', `0,2${SZ('45')}`, '· 10,   illetve · 1000'), lev('10x', `2,${SZ('45')}`), lev('1000x', `245,${SZ('45')}`, '− 10x')] },
      { say: 'A két farok ugyanaz, kivonjuk őket egymásból: 990x egyenlő 243.',
        show: [lev('1000x − 10x', '245,4545… − 2,4545…', 'összevonás', { uj: true }), lev('990x', '243', ': 990')] },
      { say: 'Osztunk 990-nel: x egyenlő 243 per 990. Mindkettő osztható 9-cel: 27 per 110. Ez tovább nem egyszerűsíthető, mert a 27-ben csak 3-as van, a 110-ben nincs.',
        show: valasz(`x = ${tort('243', '990')} = <b>${tort('27', '110')}</b>`) },
      { say: 'Ellenőrizd géppel: 27 osztva 110-zel 0,24545.', show: jegyzet('27 : 110 = 0,24545… ✓') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Racionális vagy irracionális?', steps: [
      KARTYA('Döntsd el a négy számról, hogy racionális vagy irracionális!', 2, 1,
        'Döntse el, hogy az alábbi számok racionálisak vagy irracionálisak!\na) √2 · √18      b) (1 + √2)<sup>2</sup>      c) (√3 − 1)(√3 + 1)      d) √2 + √8'),
      { say: 'Az a): gyök 2-ször gyök 18 az gyök 36, vagyis 6. Ez racionális.', show: sor('green', 'a', '√2 · √18 = √36 = 6', 'Racionális') },
      { say: 'A b): az egy plusz gyök 2 a négyzeten 1 meg 2-szer gyök 2 meg 2, vagyis 3 meg 2 gyök 2. Racionális plusz nem nulla racionális szorozva irracionálissal: irracionális.',
        show: sor('purple', 'b', '(1 + √2)<sup>2</sup> = 3 + 2√2', 'Irracionális') },
      { say: 'A c): nevezetes azonosság, a négyzetek különbsége. 3 mínusz 1, az 2. Racionális.', show: sor('green', 'c', '(√3 − 1)(√3 + 1) = 3 − 1 = 2', 'Racionális') },
      { say: 'A d): a gyök 8 az 2 gyök 2. Összesen 3 gyök 2, és ez irracionális.', show: sor('purple', 'd', '√2 + √8 = √2 + 2√2 = 3√2', 'Irracionális') },
      { say: 'Tanulság: ránézésre nem lehet dönteni. Először hozd a legegyszerűbb alakra!', show: jegyzet('Előbb egyszerűsíts, aztán dönts!') },
    ] },
    // 4
    { kicker: '3. feladat', title: 'Hány véges tizedes tört?', steps: [
      KARTYA('Hány olyan n egész szám van 2 és 100 között, a határokat is beleértve, amelyre az egy per n véges tizedes tört?', 3, 2,
        `Hány olyan n egész szám van, amelyre 2 ≤ n ≤ 100, és az ${tort('1', 'n')} tizedes tört alakja <b>véges</b>?`),
      { say: 'Az egy per n nem egyszerűsíthető, ezért akkor véges, ha az n-ben csak 2-es és 5-ös prímtényező van. Vagyis n egyenlő 2 a k-adikon szorozva 5 az l-ediken.',
        show: kiemelt('purple', 'A feltétel', `${tort('1', 'n')} véges   ⟺   n = 2<sup>k</sup> · 5<sup>l</sup>`) },
      { say: 'Rendezzük az 5-ös kitevő szerint! Ha nincs 5-ös: 2, 4, 8, 16, 32, 64. Ez 6 szám.',
        show: sor('blue', '1', 'l = 0:   2, 4, 8, 16, 32, 64   ⟶   6') },
      { say: 'Egy 5-össel: 5, 10, 20, 40, 80. Ez 5 szám.',
        show: sor('green', '2', 'l = 1:   5, 10, 20, 40, 80   ⟶   5') },
      { say: 'Két 5-össel, vagyis 25-tel: 25, 50, 100. Ez 3 szám. A 125 már túl nagy.',
        show: sor('amber', '3', 'l = 2:   25, 50, 100   ⟶   3') },
      { say: 'Összesen 6 meg 5 meg 3, az 14.',
        show: valasz('6 + 5 + 3 = <b>14</b>') },
    ] },
    // 5
    { kicker: '4. feladat', title: 'Távolságok összege', steps: [
      KARTYA('Oldd meg a valós számok halmazán: az x plusz 1 abszolútértéke meg az x mínusz 3 abszolútértéke egyenlő 4. És hol kisebb ez az összeg 6-nál?', 4, 2,
        'Oldja meg a valós számok halmazán!\na) |x + 1| + |x − 3| = 4      b) |x + 1| + |x − 3| &lt; 6'),
      { say: 'Távolságokkal: az x távolsága a mínusz 1-től, meg a 3-tól. A két pont távolsága éppen 4.',
        show: [VONAL('v', -4, 6, [-1, 3]), sor('blue', '1', 'távolság a −1-től + távolság a 3-tól')] },
      { say: 'Ha x a két pont között van, a két távolság összege mindig pontosan 4. Tehát az a) megoldása a teljes szakasz: végtelen sok megoldás!',
        show: [{ t: 'do', id: 'v', szakasz: [{ a: -1, b: 3, za: true, zb: true, tone: 'purple', szint: 1 }] }, valasz('a)   <b>−1 ≤ x ≤ 3</b>   (végtelen sok megoldás)')] },
      { say: 'A b): kívül a többlet kétszer számít. 4 meg kétszer a kilépés, ez kisebb 6-nál, ha a kilépés kisebb 1-nél. Tehát mínusz 2 és 4 között, a végpontok nélkül.',
        show: [{ t: 'do', id: 'v', szakasz: [{ a: -2, b: 4, za: false, zb: false, tone: 'green', szint: 2 }] }, valasz('b)   <b>−2 &lt; x &lt; 4</b>')] },
      { say: 'Sokan az a) részben csak a két végpontot adják meg. Pedig a két pont között minden szám jó!', show: jegyzet('Ellenőrzés: x = 0 ⟶ 1 + 3 = 4 ✓') },
    ] },
    // 6–7
    ...ket({ kicker: '5. feladat', title: 'Abszolútérték mindkét oldalon x-szel', steps: [
      KARTYA('Oldd meg: a 2x mínusz 6 abszolútértéke egyenlő x plusz 3!', 5, 2, 'Oldja meg a valós számok halmazán:   |2x − 6| = x + 3'),
      { say: 'Itt esetszétválasztás kell. Ha x legalább 3, a belső rész nemnegatív, az abszolútérték elhagyható: 2x mínusz 6 egyenlő x plusz 3.',
        show: [sor('blue', '1', 'ha   x ≥ 3:'), lev('2x − 6', 'x + 3', '− x')] },
      { say: 'Elveszünk x-et, aztán hozzáadunk 6-ot: x egyenlő 9. Ez megfelel, mert 9 legalább 3.',
        show: [lev('x − 6', '3', '+ 6'), lev('x', '9', '9 ≥ 3 ✓')] },
      { say: 'Ha x kisebb 3-nál, a belső rész negatív, ezért az ellentettjét vesszük: 6 mínusz 2x egyenlő x plusz 3. Hozzáadunk 2x-et.',
        show: [sor('green', '2', 'ha   x &lt; 3:'), lev('6 − 2x', 'x + 3', '+ 2x'), lev('6', '3x + 3', '− 3')] },
      { say: 'Elveszünk 3-at: 3 egyenlő 3x. Osztunk 3-mal: x egyenlő 1. Ez is megfelel, mert 1 kisebb 3-nál.',
        show: [lev('3', '3x', ': 3'), lev('1', 'x', '1 &lt; 3 ✓')] },
      { say: 'Mindkét megoldás jó. Ellenőrzés: 12 egyenlő 12, és 4 egyenlő 4.',
        show: valasz('x = <b>9</b>   vagy   x = <b>1</b>      |18 − 6| = 12 = 9 + 3,   |2 − 6| = 4 = 1 + 3 ✓') },
      { say: 'A tipikus hiba: nem ellenőrizni, hogy a kapott megoldás a saját esetébe esik-e. Itt mindkettő beleesett, de nem mindig van így!',
        show: jegyzet('Minden megoldásnál nézd meg: a saját esetébe esik?') },
    ] }),
    // 8–9
    ...ket({ kicker: '6. feladat', title: 'A videó eleji fejtörő: √(9 + 4√5)', steps: [
      KARTYA('És itt a videó eleji kérdés! Keresd meg azokat az a és b racionális számokat, amelyekre a plusz b gyök 5 a négyzeten egyenlő 9 plusz 4 gyök 5, és a pozitív! Ebből írd fel egyszerűbben a gyök alatt 9 plusz 4 gyök 5-öt!', 6, 3,
        'a) Határozza meg azokat az <b>a, b racionális</b> számokat, amelyekre (a + b√5)<sup>2</sup> = 9 + 4√5, és a &gt; 0!\nb) Írja fel egyszerűbb alakban:   √(9 + 4√5)'),
      { say: 'Bontsuk ki a négyzetet: a négyzet meg 2ab gyök 5 meg 5 b négyzet. Külön írjuk a racionális részt és a gyök 5-ös tagot.',
        show: [lev('(a + b√5)<sup>2</sup>', '9 + 4√5', 'zárójelbontás'), lev('(a<sup>2</sup> + 5b<sup>2</sup>) + 2ab · √5', '9 + 4√5')] },
      { say: 'A kulcs: mivel a gyök 5 irracionális, a racionális részek és a gyök 5 együtthatói is egyeznek. Különben a gyök 5-öt ki lehetne fejezni racionális számokból.',
        show: kiemelt('purple', 'Miért szabad?', 'Ha p + q√5 = r + s√5 (p, q, r, s ∈ ℚ) és q ≠ s, akkor √5 = (p − r) : (s − q) racionális lenne.   ⟶   p = r,  q = s') },
      { say: 'Tehát a négyzet meg 5 b négyzet egyenlő 9, és 2ab egyenlő 4, vagyis ab egyenlő 2.',
        show: [lev('a<sup>2</sup> + 5b<sup>2</sup>', '9', 'racionális részek'), lev('2ab', '4', '√5 együtthatói,   : 2', { uj: true }), lev('ab', '2')] },
      ] }),
    // 10
    { kicker: '6. feladat', title: 'A videó eleji fejtörő – az egyenletrendszer', steps: [
      { say: 'Oldjuk meg az egyenletrendszert! A másodikból b egyenlő 2 per a. Ezt beírjuk az elsőbe: a négyzet meg 5-ször 4 per a négyzet egyenlő 9.',
        show: [lev('b', tort('2', 'a')), lev(`a<sup>2</sup> + 5 · ${tort('4', 'a<sup>2</sup>')}`, '9', '· a<sup>2</sup>', { uj: true })] },
      { say: 'Szorzunk a négyzettel, és nullára rendezünk: a negyediken mínusz 9 a négyzet plusz 20 egyenlő 0. Ez a négyzetre nézve másodfokú.',
        show: [lev('a<sup>4</sup> + 20', '9a<sup>2</sup>', '− 9a<sup>2</sup>'), lev('a<sup>4</sup> − 9a<sup>2</sup> + 20', '0', 'megoldóképlet a<sup>2</sup>-re')] },
      { say: 'A gyök alatt 81 mínusz 80, vagyis 1 áll. Tehát a négyzet 9 plusz 1 per 2, vagyis 5, vagy 9 mínusz 1 per 2, vagyis 4.',
        show: lev('a<sup>2</sup>', `${tort('9 ± √(81 − 80)', '2')} = ${tort('9 ± 1', '2')}`) },
      { say: 'Ha a négyzet 5, akkor a gyök 5, és az nem racionális. Ha a négyzet 4, akkor a egyenlő 2, mert a pozitív, és b egyenlő 1.',
        show: [lev('a<sup>2</sup>', '5', 'a = √5 nem racionális'), lev('a<sup>2</sup>', '4', 'a &gt; 0:   a = 2,   b = 1')] },
      { say: 'Tehát a gyök alatt 9 plusz 4 gyök 5 egyenlő 2 plusz gyök 5. Ez pozitív, tehát valóban a négyzetgyök.',
        show: valasz('√(9 + 4√5) = <b>2 + √5</b>      ellenőrzés: (2 + √5)<sup>2</sup> = 4 + 4√5 + 5 = 9 + 4√5 ✓') },
    ] },
    // 11–12
    ...ket({ kicker: '7. feladat', title: 'A √2 + √3 irracionális', steps: [
      KARTYA('Bizonyítsd be, hogy a gyök 2 plusz gyök 3 irracionális! Felhasználhatod, hogy ha n pozitív egész, de nem négyzetszám, akkor a gyök n irracionális.', 7, 3,
        'Bizonyítsa be, hogy <b>√2 + √3</b> irracionális! (Felhasználhatja, hogy ha n pozitív egész, de nem négyzetszám, akkor √n irracionális.)'),
      { say: 'Indirekt bizonyítás! Tegyük fel, hogy a gyök 2 plusz gyök 3 racionális, legyen egyenlő r-rel.',
        show: sor('red', '⚡', 'indirekt feltevés:   √2 + √3 = r,   r racionális') },
      { say: 'Emeljük négyzetre mindkét oldalt: 2 meg 2 gyök 6 meg 3, vagyis 5 meg 2 gyök 6 egyenlő r négyzet.',
        show: [lev('√2 + √3', 'r', 'négyzetre emelés'), lev('2 + 2√6 + 3', 'r<sup>2</sup>', 'összevonás'), lev('5 + 2√6', 'r<sup>2</sup>', '− 5')] },
      { say: 'Fejezzük ki a gyök 6-ot! Elveszünk 5-öt, aztán osztunk 2-vel: r négyzet mínusz 5, osztva 2-vel. Ez racionális számokból áll, tehát racionális.',
        show: [lev('2√6', 'r<sup>2</sup> − 5', ': 2'), lev('√6', tort('r<sup>2</sup> − 5', '2'), 'racionális lenne')] },
      { say: 'De a 6 nem négyzetszám, így a gyök 6 irracionális. Ellentmondás! Tehát a feltevés hamis.',
        show: valasz('√6 irracionális   ⟶   ellentmondás   ⟶   √2 + √3 <b>irracionális</b>   ∎') },
      { say: 'Figyeld: nem elég azt mondani, hogy két irracionális összege irracionális. Az nem igaz! Gyök 2 plusz mínusz gyök 2 az 0.',
        show: jegyzet('„Két irracionális összege irracionális” – HAMIS állítás, erre nem hivatkozhatsz!') },
    ] }),
    // 13
    { kicker: 'Visszautalás', title: 'Emlékszel még?', steps: [
      { say: 'Az egyetlen emelt érettségi feladat ebből a témából 2022 októberében volt: függvényértékeket kellett elhelyezni a számhalmazok ábráján, és egy gráf pontjaihoz írt számokról dönteni.',
        show: kiemelt('blue', '2022. október · emelt 7. a), b)', 'Számhalmazok (ℕ, ℤ, ℚ, ℝ \\ ℚ) és egy gráf, amelynek pontjaihoz számok tartoznak.') },
      { say: 'Ott pont a mai módszerek kellettek: például az egy per gyök 2 mínusz 1 gyöktelenítve gyök 2 plusz 1, ami irracionális. Részletesen az 1.2-es emelt videóban oldottuk meg.',
        show: sor('purple', '↩', `${tort('1', '√2 − 1')} = √2 + 1   – irracionális   (részletesen: az 1.2 emelt videóban)`) },
    ] },
    // 14
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Szakaszos törtnél úgy szorozz, hogy a két farok egyezzen meg.', show: sor('blue', '1', 'szakaszos tört: a két farok egyezzen, aztán kivonás') },
      { say: 'Irracionalitás bizonyítása: indirekt, és a végén egy ismert irracionális számra vezesd vissza.', show: sor('purple', '2', 'indirekt: visszavezetés √n-re (n nem négyzetszám)') },
      { say: 'Racionális együtthatóknál a gyök irracionalitása miatt az együtthatók egyeznek.', show: sor('green', '3', 'p + q√5 = r + s√5   ⟶   p = r,  q = s') },
      { say: 'Abszolútértéknél: távolság, vagy esetszétválasztás, és mindig ellenőrizz.', show: sor('amber', '4', 'abszolútérték: távolság vagy esetek + ellenőrzés') },
    ] },
    // 15
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, hét feladat! Jöjjön a házi kihívás: van-e olyan irracionális szám, amelynek a négyzete is és a köbe is racionális?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Létezik-e olyan <b>irracionális</b> x szám, amelyre <b>x<sup>2</sup></b> és <b>x<sup>3</sup></b> is racionális? Válaszát indokolja!' } },
      { say: 'Segítség: hogyan kapod meg az x-et a köbéből és a négyzetéből? És mi a helyzet a nullával?',
        show: jegyzet(`x = ${tort('x<sup>3</sup>', 'x<sup>2</sup>')}   – ha x ≠ 0 …`) },
      { say: 'Ezzel a racionális és irracionális számok emelt szinten is a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak az irracionális számok! 💪') },
    ] },
  ],
};
