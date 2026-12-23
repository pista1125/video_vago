// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.7 Logaritmusos egyenletek · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/06-egyenletek-egyenlotlensegek/07-logaritmusos-egyenletek (theory.tsx, examples.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
// A logaritmus fogalmáról és azonosságairól a 4.3 videó már szólt: itt csak visszautalunk, a példák újak.
// Az egyetlen középszintű érettségi feladatot (2021. május 15. a), kutyaévek) a 4.3 feladatmegoldó dolgozta fel.
// Saját ábra: ../abrak67.js (koord: a log₂ x grafikonja).
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { koord } = require('../abrak67');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const LOG = (a, x) => `log<sub>${a}</sub> ${x}`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const HAMIS = (html) => sor('red', '✗', 'Ellenőrzés: ' + html);
const KIK = (html) => sor('blue', '&gt;', '<b>Kikötés:</b>  ' + html);
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 300, axisY: 220, padL: 230, koz: 70, big, ...o });

// ---- A log₂ x grafikonja: szigorúan növekvő, minden értéket pontosan egyszer vesz fel ----
//   kulcsok: g (y = log₂ x), c (y = 2 vízszintes egyenes, szaggatott), P (4; 2)
const LOG_GRAF = koord({ from: -1, to: 9, lo: -3, hi: 4, w: 640, h: 520, sz: 540, xjel: [1, 2, 4, 8], yjel: [1, 2, 3],
  gorbek: [
    { k: 'g', f: (x) => Math.log2(x), a: 0.12, nev: 'y = log<tspan dy="8" font-size="22">2</tspan><tspan dy="-8"> x</tspan>', nx: 6.2, ny: 3.45 },
    { k: 'c', f: () => 2, a: 0.35, szin: A.TON.blue, szagg: true, nev: 'y = 2', nx: 1.4, ny: 2.6 },
  ],
  pontok: [{ k: 'P', x: 4, y: 2, szin: A.TON.green, nev: '(4; 2)', dx: 40, dy: 34 }] });

module.exports = {
  id: 'erettsegi_6_7_logaritmusos_egyenletek',
  course: 'Érettségi · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Logaritmusos egyenletek',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a logaritmusos egyenletekről lesz szó, és arról, hogyan nem veszítesz pontot a kikötésen.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! A citromlé pH-ja körülbelül 2, a tiszta vízé 7. Hányszor nagyobb a citromlében a hidrogénionok koncentrációja? Ötször? Tippelj!',
      show: [{ t: 'emojik', e: ['🍋', '💧'], at: 0.15 }, { t: 'iras', text: 'pH 2  és  pH 7', at: 0.45 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A válasz meglepő lesz, a videóban kiszámoljuk.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: a kikötés, az átírás a definícióval, az azonos alapú logaritmusok, a hamis gyök, és a logaritmikus skálák.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Kikötés (értelmezési tartomány)', szo: 'kikötés' },
        { html: 'Átírás a definícióval', szo: 'definícióval' },
        { html: 'Azonos alapú logaritmusok', szo: 'azonos alapú' },
        { html: 'Hamis gyök', szo: 'hamis gyök' },
        { html: 'Logaritmikus skálák', szo: 'skálák' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.7', title: 'Logaritmusos egyenletek', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A logaritmusos egyenletben az ismeretlen a logaritmus belsejében van. Középszinten ritkán önálló feladat, de egy képletes feladat kulcslépése gyakran ez.',
        show: kiemelt('blue', 'Logaritmusos egyenlet', `Az ismeretlen a logaritmus belsejében áll:   ${LOG('2', 'x')} = 5,    lg (x + 2) = −1`) },
      { say: 'Az első részben 2-3 pontos rövid feladat lehet: oldd meg, add meg x értékét.', show: sor('green', '1', 'I. rész: rövid egyenlet, 2–3 pont') },
      { say: 'A második részben képletes feladatokban jön elő: pH, decibel, földrengés, vagy a kutyaéves feladat 2021 májusából. Azt a 4.3-as videóban már megoldottuk.',
        show: sor('purple', '2', 'II. rész: képletes feladatok (pH, decibel, kutyaévek – 4.3 feladatmegoldó)') },
      { say: 'A pontok jó része két dolgon múlik: a kikötésen és az ellenőrzésen. Ezt a kettőt ma begyakoroljuk.',
        show: jegyzet('A pontok jó része a <b>kikötésen</b> és az <b>ellenőrzésen</b> múlik!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mikor értelmezett a logaritmus?', steps: [
      { say: 'Emlékszel a 4.3-as videóból: negatív számnak és a nullának nincs logaritmusa. A logaritmus belsejében, az argumentumban, csak pozitív szám állhat.',
        show: kiemelt('blue', 'Az argumentum pozitív', `${LOG('a', 'b')} csak akkor létezik, ha   <b>b &gt; 0</b>   (és a &gt; 0, a ≠ 1)`) },
      { say: 'Ezért minden logaritmusos egyenlet egy kikötéssel kezdődik. Például a kettes alapú logaritmus x mínusz 3-nál x mínusz 3 nagyobb nullánál, vagyis x nagyobb 3-nál.',
        show: KIK(`${LOG('2', '(x − 3)')}:   x − 3 &gt; 0   ⟶   x &gt; 3`) },
      { say: 'Az lg 5 mínusz x-nél 5 mínusz x pozitív, vagyis x kisebb 5-nél. Itt vigyázz az irányra!',
        show: KIK('lg (5 − x):   5 − x &gt; 0   ⟶   x &lt; 5') },
      { say: 'Fontos: az argumentumnak kell pozitívnak lennie, nem a logaritmus értékének! A logaritmus értéke lehet nulla vagy negatív is.',
        show: sor('green', '!', `${LOG('2', '1')} = 0,     lg 0,1 = −1,     ${LOG('2', '0,25')} = −2   –   ezek mind léteznek`) },
      { say: 'A kikötést mindig az eredeti egyenletből írd fel, még az átalakítások előtt!',
        show: jegyzet('A kikötés mindig az <b>eredeti</b> egyenletből jön, még az első átalakítás előtt.') },
    ] },
    // 4
    { kicker: 'Módszer', title: 'A négy biztos lépés', steps: [
      { say: 'Minden logaritmusos egyenletet ugyanazzal a recepttel oldunk meg. Négy lépés.',
        show: kiemelt('blue', 'A recept', 'kikötés ⟶ átalakítás ⟶ szűrés ⟶ ellenőrzés') },
      { say: 'Első: a kikötés. Minden logaritmus argumentuma pozitív.', show: KIK('minden argumentum &gt; 0') },
      { say: 'Második: átalakítás. A definícióval, vagy az azonos alap elhagyásával eltüntetjük a logaritmust, és egy első- vagy másodfokú egyenlet marad.',
        show: sor('purple', '2', 'átalakítás: definíció vagy azonos alap ⟶ első- vagy másodfokú egyenlet') },
      { say: 'Harmadik: szűrés. Megnézzük, melyik kapott szám teljesíti a kikötést.', show: sor('amber', '3', 'szűrés: melyik gyök teljesíti a kikötést?') },
      { say: 'Negyedik: ellenőrzés. Behelyettesítünk az eredeti egyenletbe. Az érettségin ez pontot ér!',
        show: ELL('behelyettesítés az <b>eredeti</b> egyenletbe') },
    ] },
    // 5
    { kicker: '1. típus', title: 'Átírás a definícióval', steps: [
      { say: 'A legegyszerűbb típus: egyetlen logaritmus egyenlő egy számmal. A definíció szerint a alapú logaritmus b egyenlő c azt jelenti, hogy a a c-ediken egyenlő b.',
        show: kiemelt('purple', 'Definíció', `${LOG('a', 'f(x)')} = c      ⟺      f(x) = a<sup>c</sup>`) },
      { say: 'Kettes alapú logaritmus x egyenlő 5: x egyenlő 2 az ötödiken, vagyis 32.',
        show: sor('blue', '1', `${LOG('2', 'x')} = 5   ⟶   x = 2<sup>5</sup> = 32`) },
      { say: 'Egy nehezebb: ötös alapú logaritmus 2x plusz 5 egyenlő 2. Kikötés: 2x plusz 5 pozitív, vagyis x nagyobb mínusz 2,5-nél.',
        show: KIK(`${LOG('5', '(2x + 5)')} = 2:      2x + 5 &gt; 0   ⟶   x &gt; −2,5`) },
      { say: 'Átírás: 2x plusz 5 egyenlő 5 a négyzeten, az 25. Tehát 2x egyenlő 20, x egyenlő 10. Ez nagyobb mínusz 2,5-nél.',
        show: sor('purple', '2', `2x + 5 = ${N('5')} = 25   ⟶   2x = 20   ⟶   x = 10`) },
      { say: 'Ellenőrzés: 2-szer 10 plusz 5, az 25. Az ötös alapú logaritmus 25 pont 2.',
        show: ELL(`x = 10 → ${LOG('5', '25')} = 2 ✓`) },
      { say: 'Ennél a típusnál nem lehet hamis gyök, mert az a a c-ediken mindig pozitív. A kikötést mégis írd ki!', show: jegyzet('Itt nem lehet hamis gyök (a<sup>c</sup> &gt; 0), de a kikötést írd ki: pontot ér!') },
    ] },
    // 6
    { kicker: '1. típus', title: 'Ha a jobb oldal negatív vagy nulla', steps: [
      { say: 'Lg x plusz 2 egyenlő mínusz 1. Sokan azt mondják: nincs megoldás, mert a jobb oldal negatív. Ez nem igaz!',
        show: sor('red', '?', 'lg (x + 2) = −1   –   „nincs megoldás, mert negatív”?') },
      { say: 'Az lg a tízes alapú logaritmus. Kikötés: x plusz 2 pozitív, x nagyobb mínusz 2-nél.', show: KIK('x + 2 &gt; 0   ⟶   x &gt; −2') },
      { say: 'Átírás: x plusz 2 egyenlő 10 a mínusz elsőn, vagyis 0,1. Tehát x egyenlő mínusz 1,9.',
        show: sor('purple', '1', 'x + 2 = 10<sup>−1</sup> = 0,1   ⟶   x = −1,9') },
      { say: 'Mínusz 1,9 nagyobb mínusz 2-nél, jó. Ellenőrzés: mínusz 1,9 plusz 2, az 0,1, és lg 0,1 egyenlő mínusz 1.',
        show: ELL('x = −1,9 → lg 0,1 = −1 ✓') },
      { say: 'Ha a jobb oldal nulla, a belső kifejezés 1: kettes alapú logaritmus 3x mínusz 2 egyenlő 0, tehát 3x mínusz 2 egyenlő 1, x egyenlő 1.',
        show: sor('blue', '2', `${LOG('2', '(3x − 2)')} = 0   ⟶   3x − 2 = 2<sup>0</sup> = 1   ⟶   x = 1`) },
      { say: 'Jegyezd meg: a logaritmus értéke bármi lehet, csak az argumentum legyen pozitív.', show: jegyzet('Az <b>argumentum</b> legyen pozitív, a logaritmus <b>értéke</b> bármi lehet.') },
    ] },
    // 7
    { kicker: '1. típus', title: 'Előbb rendezd, aztán írd át!', steps: [
      { say: 'Ha a logaritmus előtt szorzó áll, vagy hozzá van adva valami, előbb rendezd úgy, hogy a logaritmus egyedül álljon!',
        show: kiemelt('blue', 'Előbb rendezés', 'A logaritmus álljon <b>egyedül</b> az egyik oldalon, csak utána jön a definíció!') },
      { say: 'Nézzük: 2-szer hármas alapú logaritmus x plusz 4, plusz 1, egyenlő 5. Kikötés: x nagyobb mínusz 4-nél.',
        show: KIK(`2 · ${LOG('3', '(x + 4)')} + 1 = 5:      x &gt; −4`) },
      { say: 'Kivonunk 1-et, osztunk 2-vel: a logaritmus egyenlő 2. Átírva x plusz 4 egyenlő 9, x egyenlő 5.',
        show: sor('purple', '1', `${LOG('3', '(x + 4)')} = 2   ⟶   x + 4 = ${N('3')} = 9   ⟶   x = 5`) },
      { say: 'Ellenőrzés: a hármas alapú logaritmus 9 az 2, kétszer 2 plusz 1, az 5.', show: ELL(`x = 5 → 2 · ${LOG('3', '9')} + 1 = 2 · 2 + 1 = 5 ✓`) },
      { say: 'Ha a jobb oldal nem egész, a számológép segít. Kettes alapú logaritmus x mínusz 1 egyenlő 2,5: x egyenlő 1 plusz 2 a 2,5-ediken, kerekítve 6,66.',
        show: sor('green', '2', `${LOG('2', '(x − 1)')} = 2,5   ⟶   x = 1 + 2<sup>2,5</sup> ≈ 6,66`) },
    ] },
    // 8
    { kicker: '2. típus', title: 'Azonos alapú logaritmusok', steps: [
      { say: 'Nézd a kettes alapú logaritmus grafikonját! Folyamatosan nő, ezért minden értéket pontosan egyszer vesz fel.',
        show: [{ ...A.abra('g', LOG_GRAF, 'a kettes alapú logaritmusfüggvény grafikonja'), bal: true, w: 540 }, cs('g', { mutat: ['g'] }), sor('blue', '1', 'szigorúan növekvő')] },
      { say: 'Például a 2-t csak a 4-nél veszi fel. Ha két azonos alapú logaritmus egyenlő, akkor a belsejük is egyenlő.',
        show: [cs('g', { mutat: ['c', 'P'] }), kiemelt('purple', 'Azonos alap', `${LOG('a', 'f(x)')} = ${LOG('a', 'g(x)')}   ⟹   f(x) = g(x)`)] },
      { say: 'Példa: hármas alapú logaritmus 2x mínusz 4 egyenlő hármas alapú logaritmus x plusz 1. Kikötés: 2x mínusz 4 pozitív, és x plusz 1 is pozitív.',
        show: KIK(`${LOG('3', '(2x − 4)')} = ${LOG('3', '(x + 1)')}:      x &gt; 2   és   x &gt; −1`) },
      { say: 'Elhagyjuk a logaritmust: 2x mínusz 4 egyenlő x plusz 1, tehát x egyenlő 5. Ez nagyobb 2-nél.', show: sor('purple', '2', '2x − 4 = x + 1   ⟶   x = 5') },
      { say: 'Ellenőrzés: mindkét oldalon hármas alapú logaritmus 6 áll.', show: ELL(`x = 5 → ${LOG('3', '6')} = ${LOG('3', '6')} ✓`) },
    ] },
    // 9
    { kicker: 'Kikötés', title: 'Több kikötés: a közös rész', steps: [
      { say: 'Ha több logaritmus van, mindegyik kikötésnek egyszerre kell teljesülnie. Ezt a számegyenesen látod a legjobban. Nézzük az előző példát!',
        show: [VONAL('n', -3, 5, [-1, 2]), { t: 'do', id: 'n', szakasz: [{ a: -1, b: null, za: false, tone: 'blue', szint: 2, nev: 'x &gt; −1' }], delay: 1.5 }] },
      { say: 'Az egyik feltétel x nagyobb mínusz 1-nél, a másik x nagyobb 2-nél. Mindkettő csak 2-től jobbra teljesül.',
        show: { t: 'do', id: 'n', szakasz: [{ a: 2, b: null, za: false, tone: 'purple', szint: 1, nev: 'x &gt; 2' }], seged: [2] } },
      { say: 'Két nagyobb jelnél a közös rész mindig a nagyobbik számtól indul.', show: jegyzet('x &gt; a  és  x &gt; b   ⟶   a <b>nagyobbiktól</b> indul') },
      { say: 'Ha az egyik nagyobb, a másik kisebb jel, intervallum lesz. Kettes alapú logaritmus x plusz 3 és kettes alapú logaritmus 5 mínusz x: mínusz 3 és 5 között.',
        show: KIK(`${LOG('2', '(x + 3)')} és ${LOG('2', '(5 − x)')}:   x &gt; −3  és  x &lt; 5   ⟶   −3 &lt; x &lt; 5`) },
      { say: 'És ha nincs közös rész? lg x mínusz 5 egyenlő lg 2 mínusz x: x nagyobb 5-nél, és kisebb 2-nél. Ilyen szám nincs, az egyenletnek nincs megoldása, számolni sem kell.',
        show: sor('red', '∅', 'lg (x − 5) = lg (2 − x):   x &gt; 5  és  x &lt; 2   ⟶   nincs közös rész, nincs megoldás') },
    ] },
    // 10
    { kicker: 'Csapda', title: 'A hamis gyök', steps: [
      { say: 'Most jön a legfontosabb csapda. Hármas alapú logaritmus x négyzet mínusz 5 egyenlő hármas alapú logaritmus 2x mínusz 2.',
        show: sor('indigo', '?', `${LOG('3', `(${N('x')} − 5)`)} = ${LOG('3', '(2x − 2)')}`) },
      { say: 'Kikötés: x négyzet mínusz 5 pozitív, és 2x mínusz 2 pozitív, vagyis x nagyobb 1-nél. A másodfokút nem kell megoldani, elég a végén behelyettesíteni.',
        show: KIK(`${N('x')} − 5 &gt; 0   és   2x − 2 &gt; 0  (x &gt; 1)`) },
      { say: 'Elhagyjuk a logaritmust, és nullára rendezünk: x négyzet mínusz 2x mínusz 3 egyenlő nulla. A gyökök: 3 és mínusz 1.',
        show: sor('purple', '1', `${N('x')} − 5 = 2x − 2   ⟶   ${N('x')} − 2x − 3 = 0   ⟶   x = 3   vagy   x = −1`) },
      { say: 'Ellenőrzés. x egyenlő 3: a bal oldalon 9 mínusz 5, az 4, a jobb oldalon 6 mínusz 2, az is 4. Jó!',
        show: ELL(`x = 3 → ${LOG('3', '4')} = ${LOG('3', '4')} ✓`) },
      { say: 'x egyenlő mínusz 1: mindkét oldalon mínusz 4 lenne a logaritmus belsejében. A két oldal egyenlő, de mínusz 4-nek nincs logaritmusa! A mínusz 1 hamis gyök.',
        show: HAMIS(`x = −1 → ${LOG('3', '(−4)')} nem létezik ✗   hamis gyök`) },
      { say: 'Az egyetlen megoldás a 3. Ezért nem maradhat el soha a kikötés és az ellenőrzés!', show: valasz('x = <b>3</b>      (a −1 hamis gyök)') },
    ] },
    // 11
    { kicker: '3. típus', title: 'Összevonás azonossággal', steps: [
      { say: 'Ha egy oldalon két logaritmus áll, előbb vond össze őket! A 4.3-as videóból tudod: a logaritmusok összege a szorzat logaritmusa.',
        show: kiemelt('purple', 'Szorzat logaritmusa', `${LOG('a', 'u')} + ${LOG('a', 'v')} = ${LOG('a', '(u · v)')}`) },
      { say: 'Kettes alapú logaritmus x plusz kettes alapú logaritmus x mínusz 2 egyenlő 3. Kikötés: x pozitív és x mínusz 2 pozitív, a közös rész x nagyobb 2-nél.',
        show: KIK(`${LOG('2', 'x')} + ${LOG('2', '(x − 2)')} = 3:      x &gt; 0  és  x &gt; 2   ⟶   x &gt; 2`) },
      { say: 'Összevonva: kettes alapú logaritmus x-szer x mínusz 2 egyenlő 3. A definícióval x-szer x mínusz 2 egyenlő 8.',
        show: sor('purple', '1', `${LOG('2', 'x(x − 2)')} = 3   ⟶   x(x − 2) = 2<sup>3</sup> = 8`) },
      { say: 'Nullára rendezve x négyzet mínusz 2x mínusz 8 egyenlő nulla. A gyökök: 4 és mínusz 2.',
        show: sor('purple', '2', `${N('x')} − 2x − 8 = 0   ⟶   x = 4   vagy   x = −2`) },
      { say: 'A mínusz 2 nem nagyobb 2-nél, kiesik. A 4 jó: kettes alapú logaritmus 4 az 2, kettes alapú logaritmus 2 az 1, összesen 3.',
        show: [HAMIS(`x = −2 → ${LOG('2', '(−2)')} nem létezik ✗`), ELL(`x = 4 → ${LOG('2', '4')} + ${LOG('2', '2')} = 2 + 1 = 3 ✓`)] },
      { say: 'Tilos így: x plusz x mínusz 2 egyenlő 8! A logaritmust csak akkor hagyhatod el, ha mindkét oldalon egyetlen logaritmus áll.',
        show: jegyzet(`Tilos: x + (x − 2) = 8!   Előbb vond össze: ${LOG('2', 'x(x − 2)')}.`) },
    ] },
    // 12
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Oldd meg a három egyenletet a valós számok halmazán! Ne felejtsd el a kikötést! Állítsd meg a videót, és próbáld meg!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `Oldd meg a valós számok halmazán!\na)  ${LOG('4', '(x − 1)')} = 2          b)  lg (2x) = lg (x + 5)          c)  ${LOG('3', `(${N('x')} − 7)`)} = ${LOG('3', '(6x)')}` }), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben x nagyobb 1-nél. A definícióval x mínusz 1 egyenlő 16, x egyenlő 17.', show: sor('blue', 'a', `x &gt; 1:   x − 1 = ${N('4')} = 16   ⟶   <b>x = 17</b>`) },
      { say: 'A b) részben x pozitív. Elhagyjuk a logaritmust: 2x egyenlő x plusz 5, x egyenlő 5. Mindkét oldalon lg 10 áll, az 1.', show: sor('green', 'b', 'x &gt; 0:   2x = x + 5   ⟶   <b>x = 5</b>   (lg 10 = lg 10)') },
      { say: 'A c) részben x négyzet mínusz 6x mínusz 7 egyenlő nulla, a gyökök 7 és mínusz 1. A mínusz 1-nél a 6x negatív, ez hamis gyök. A megoldás a 7.',
        show: sor('purple', 'c', `${N('x')} − 6x − 7 = 0:   x = 7  vagy  x = −1 (hamis: 6x &lt; 0)   ⟶   <b>x = 7</b>`) },
      { say: 'Ha a c) részben két megoldást adtál, a kikötés maradt le!', show: jegyzet('Két megoldás jött ki a c)-ben? A kikötés maradt le!') },
    ] },
    // 13
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a pH', steps: [
      { say: 'És itt a videó eleji kérdés! A pH a hidrogénion-koncentráció tízes alapú logaritmusának mínusz egyszerese.',
        show: kiemelt('blue', 'Kémhatás', 'pH = −lg [H<sup>+</sup>]      ([H<sup>+</sup>]: a hidrogénion-koncentráció, mol/dm<sup>3</sup>)') },
      { say: 'A citromlé pH-ja 2: mínusz lg c egyenlő 2, tehát lg c egyenlő mínusz 2. A definícióval c egyenlő 10 a mínusz másodikon.',
        show: sor('amber', '🍋', 'citromlé:   −lg c = 2   ⟶   lg c = −2   ⟶   c = 10<sup>−2</sup>') },
      { say: 'A tiszta víz pH-ja 7, így ott a koncentráció 10 a mínusz hetediken.',
        show: sor('blue', '💧', 'víz:   −lg c = 7   ⟶   c = 10<sup>−7</sup>') },
      { say: 'A kettő hányadosa 10 a mínusz második per 10 a mínusz hetediken, az 10 az ötödiken. Százezerszer! Nem ötször.',
        show: valasz(`${'10<sup>−2</sup>'} : 10<sup>−7</sup> = 10<sup>5</sup> = <b>100 000-szer</b> nagyobb`) },
      { say: 'Ez a logaritmikus skála lényege: 1 egységnyi különbség tízszeres arányt jelent. Ugyanígy működik a decibel és a Richter-skála is.',
        show: jegyzet('Logaritmikus skála: 1 egység különbség = tízszeres arány (pH, Richter-skála, decibel: 10 dB).') },
    ] },
    // 14
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: elmarad a kikötés, és bent marad a hamis gyök.', show: sor('red', '1', 'nincs kikötés ⟶ bent marad a hamis gyök') },
      { say: 'A második: a kikötést az átalakított egyenletből írod fel. Mindig az eredetiből!', show: sor('red', '2', 'kikötés az átalakított alakból   –   mindig az <b>eredetiből</b>!') },
      { say: 'A harmadik: azt hiszed, negatív jobb oldalnál nincs megoldás.', show: sor('red', '3', 'lg (x + 2) = −1 „nincs megoldás”   –   dehogynem: x = −1,9') },
      { say: 'A negyedik: összeg mellett hagyod el a logaritmust. Előbb vond össze!', show: sor('red', '4', `${LOG('2', 'x')} + ${LOG('2', '(x − 2)')} = 3 ⟶ x + x − 2 = 8   ✗`) },
      { say: 'Az ötödik: a definíciót fordítva használod, és a két szám helyet cserél. Kettes alapú logaritmus x egyenlő 5-nél x egyenlő 2 az ötödiken, nem 5 a négyzeten.',
        show: sor('red', '5', `${LOG('2', 'x')} = 5   ⟶   x = 2<sup>5</sup>,   nem ${N('5')}`) },
    ] },
    // 15
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Először a kikötés: minden logaritmus belseje pozitív, az eredeti egyenletből.', show: KIK('minden argumentum &gt; 0, az eredeti egyenletből') },
      { say: 'Egy logaritmus egyenlő egy számmal: a definícióval írod át.', show: sor('purple', '1', `${LOG('a', 'f(x)')} = c   ⟶   f(x) = a<sup>c</sup>`) },
      { say: 'Két azonos alapú logaritmus egyenlő: a belsejük is egyenlő. Ha egy oldalon kettő van, előbb összevonod.', show: sor('purple', '2', `${LOG('a', 'f(x)')} = ${LOG('a', 'g(x)')}   ⟶   f(x) = g(x)`) },
      { say: 'A végén szűrés a kikötéssel, és ellenőrzés az eredeti egyenletben. A hamis gyököt kidobod.', show: ELL('minden gyököt az eredeti egyenletben, a hamis gyök kiesik') },
      { say: 'A következő videóban gyakorló feladatokon próbálod ki mindezt. Ügyes voltál, szia!', show: eredmeny('Kikötés, átírás, ellenőrzés! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
