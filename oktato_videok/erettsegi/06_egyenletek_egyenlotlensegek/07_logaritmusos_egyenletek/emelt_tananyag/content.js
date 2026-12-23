// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.7 Logaritmusos egyenletek · EMELT TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/06-egyenletek-egyenlotlensegek/07-logaritmusos-egyenletek (theory.tsx, examples.tsx: EMELT szakaszok)
// Párja: ../emelt_feladatmegoldas (oda kerültek a hivatalos emelt feladatok). Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
// A logaritmus-azonosságok bizonyítása, az alapváltás és a páros kitevő (lg x² = 2 lg |x|) a 4.3 E videóban van: itt csak visszautalás.
// A 2021. máj. emelt 1. b) a 4.3 E feladatmegoldóban szerepel. A középszintű 6.7 példáit nem ismétli.
// Saját ábra: ../abrak67.js (koord: log₂ x és log₁/₂ x grafikonja).
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { koord } = require('../abrak67');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const LOG = (a, x) => `log<sub>${a}</sub> ${x}`;
const LOG2 = (a, x) => `log<sub>${a}</sub><sup>2</sup> ${x}`;   // (log_a x)²
const F = '0,5';                                                 // az 1/2 alap tizedes törttel (a kis tört rosszul olvasható)
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const HAMIS = (html) => sor('red', '✗', 'Ellenőrzés: ' + html);
const KIK = (html) => sor('blue', '&gt;', '<b>Kikötés:</b>  ' + html);
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 330, axisY: 250, padL: 230, koz: 70, big, ...o });

// ---- log₂ x (növekvő) és log₁/₂ x (csökkenő) grafikonja ----
//   kulcsok: n (y = log₂ x), c (y = log₁/₂ x)
const MONOTON = koord({ from: -1, to: 9, lo: -4, hi: 4, w: 640, h: 560, sz: 540, xjel: [1, 2, 4, 8], yjel: [-2, 2],
  gorbek: [
    { k: 'n', f: (x) => Math.log2(x), a: 0.07, szin: A.TON.blue, nev: 'log<tspan dy="8" font-size="22">2</tspan><tspan dy="-8"> x</tspan>', nx: 7.2, ny: 3.55 },
    { k: 'c', f: (x) => -Math.log2(x), a: 0.07, szin: A.TON.red, nev: 'log<tspan dy="8" font-size="22">0,5</tspan><tspan dy="-8"> x</tspan>', nx: 7.0, ny: -2.3 },
  ] });

module.exports = {
  id: 'erettsegi_6_7_emelt_logaritmusos_egyenletek',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Logaritmusos egyenletek emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. A középszintű videóban megtanultad a logaritmusos egyenletek alapjait. Most jöjjenek az emelt szintű fogások!',
      show: [{ t: 'nev', at: 0.1 }, { t: 'cimke', html: '🎓 Emelt szint', at: 0.5 }] },
    { say: 'Itt a fejtörő: x az lg x-ediken egyenlő 10 000. Az x a kitevőben is ott van, és az alapban is. Mennyi lehet az x? Talán nem is csak egy megoldás van!',
      show: [{ t: 'cimke', html: 'x<sup>lg x</sup> = 10 000', at: 0.25 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A választ a videó végén kiszámoljuk.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: összevonás és hamis gyök, új ismeretlen, alapcsere, ismeretlen az alapban, és logaritmusos egyenlőtlenségek.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Összevonás, hamis gyök', szo: 'összevonás' },
        { html: 'Új ismeretlen', szo: 'új ismeretlen' },
        { html: 'Alapcsere, x az alapban', szo: 'alapcsere' },
        { html: 'Egyenlőtlenségek', szo: 'egyenlőtlenségek' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6.7', title: 'Logaritmusos egyenletek emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten a logaritmusos egyenlet szinte minden évben előjön, általában az első feladat egyik részeként, 6-8 pontért.',
        show: kiemelt('purple', 'Emelt szinten', 'Az I. rész 1–2. feladatában gyakori: egy logaritmusos egyenlet, 6–8 pont.') },
      { say: 'Itt már nem egy logaritmus áll az egyenletben, hanem több. Össze kell vonni őket, és ettől jöhet a hamis gyök.', show: sor('blue', '1', 'több logaritmus: összevonás az azonosságokkal ⟶ hamis gyök') },
      { say: 'Jön az új ismeretlen, a különböző alapok, és az, amikor az ismeretlen az alapban van.', show: sor('purple', '2', 'új ismeretlen, alapcsere, ismeretlen az alapban') },
      { say: 'És a logaritmusos egyenlőtlenség, ahol az alap dönti el, megfordul-e a reláció.', show: sor('amber', '3', 'egyenlőtlenség: 1-nél kisebb alapnál megfordul a reláció') },
      { say: 'Az azonosságok bizonyítását és az alapváltást a 4.3-as emelt videóban már láttad. Ma ezeket használjuk egyenletekben.',
        show: jegyzet('Azonosságok, alapváltás, páros kitevő: 4.3 emelt videó.') },
    ] },
    // 3
    { kicker: 'Összevonás', title: 'Az összevonás bővíti a tartományt', steps: [
      { say: 'Kettes alapú logaritmus x mínusz 1, plusz kettes alapú logaritmus x mínusz 3, egyenlő 3. Kikötés: x nagyobb 1-nél és 3-nál, tehát x nagyobb 3-nál.',
        show: KIK(`${LOG('2', '(x − 1)')} + ${LOG('2', '(x − 3)')} = 3:      x &gt; 1  és  x &gt; 3   ⟶   x &gt; 3`) },
      { say: 'Összevonjuk, és a definícióval átírjuk: x mínusz 1-szer x mínusz 3 egyenlő 8.', show: sor('purple', '1', `${LOG('2', '(x − 1)(x − 3)')} = 3   ⟶   (x − 1)(x − 3) = 8`) },
      { say: 'Nullára rendezve x négyzet mínusz 4x mínusz 5 egyenlő nulla. A gyökök: 5 és mínusz 1.', show: sor('purple', '2', `${N('x')} − 4x − 5 = 0   ⟶   x = 5   vagy   x = −1`) },
      { say: 'Az 5 jó: kettes alapú logaritmus 4 az 2, kettes alapú logaritmus 2 az 1, összesen 3.', show: ELL(`x = 5 → ${LOG('2', '4')} + ${LOG('2', '2')} = 2 + 1 = 3 ✓`) },
      { say: 'És a mínusz 1? Ott mindkét tényező negatív: mínusz 2 és mínusz 4. A szorzatuk 8, az összevont alakban működik! Az eredetiben viszont nincs értelme. Hamis gyök.',
        show: HAMIS(`x = −1 → (−2) · (−4) = 8, de ${LOG('2', '(−2)')} nem létezik ✗`) },
      { say: 'Az ok: az összevonás után már elég, hogy a szorzat pozitív legyen, két negatív szám is jó. Az összevont egyenlet csak következmény, ezért kötelező a szűrés.',
        show: kiemelt('red', 'Következményegyenlet', `${LOG('a', 'f')} + ${LOG('a', 'g')} ⟶ ${LOG('a', '(f · g)')}:   f · g &gt; 0 két negatív tényezővel is teljesül!`) },
    ] },
    // 4
    { kicker: 'Összevonás', title: 'Szorzó a logaritmus előtt', steps: [
      { say: 'A szorzót kitevőbe visszük: 2-szer lg x egyenlő lg x négyzet. Példa: 2-szer lg x egyenlő lg x plusz 6. Kikötés: x pozitív és x nagyobb mínusz 6-nál, tehát x pozitív.',
        show: KIK('2 · lg x = lg (x + 6):      x &gt; 0  és  x &gt; −6   ⟶   x &gt; 0') },
      { say: 'Átírva: lg x négyzet egyenlő lg x plusz 6, tehát x négyzet egyenlő x plusz 6.', show: sor('purple', '1', `lg ${N('x')} = lg (x + 6)   ⟶   ${N('x')} − x − 6 = 0`) },
      { say: 'A gyökök: 3 és mínusz 2.', show: sor('purple', '2', 'x = 3   vagy   x = −2') },
      { say: 'A 3 jó: lg 9 mindkét oldalon. A mínusz 2-nél a jobb oldal lg 4, és a lg x négyzet is lg 4 lenne, de az eredeti egyenletben lg mínusz 2 áll. Hamis gyök!',
        show: [ELL('x = 3 → 2 · lg 3 = lg 9 = lg 9 ✓'), HAMIS('x = −2 → 2 · lg (−2) nem létezik ✗')] },
      { say: 'Fordítva is van csapda: ha lg x négyzetből írsz 2 lg x-et, gyököt veszíthetsz. Erről szólt a 4.3-as emelt videó páros kitevős diája.',
        show: jegyzet(`2 · lg x ⟶ lg ${N('x')}: hamis gyök jöhet;   lg ${N('x')} ⟶ 2 · lg x: gyök veszhet el (4.3 E).`) },
    ] },
    // 5
    { kicker: 'Új ismeretlen', title: 'Másodfokú a logaritmusban', steps: [
      { say: 'Lg négyzet x mínusz 3 lg x plusz 2 egyenlő nulla. Az lg négyzet x azt jelenti: lg x a négyzeten. Ez nem ugyanaz, mint lg x négyzet!',
        show: kiemelt('purple', 'Jelölés', `lg<sup>2</sup> x = (lg x)<sup>2</sup>,      de      lg ${N('x')} = 2 · lg x`) },
      { say: 'Kikötés: x pozitív. Legyen u egyenlő lg x. Az egyenlet: u négyzet mínusz 3u plusz 2 egyenlő nulla.',
        show: [KIK('x &gt; 0'), sor('blue', '1', `u = lg x:      ${N('u')} − 3u + 2 = 0`)] },
      { say: 'A gyökök: u egyenlő 1 és u egyenlő 2.', show: sor('purple', '2', 'u = 1   vagy   u = 2') },
      { say: 'Visszaírás: lg x egyenlő 1, tehát x egyenlő 10. Lg x egyenlő 2, tehát x egyenlő 100.', show: sor('purple', '3', 'lg x = 1 ⟶ x = 10;      lg x = 2 ⟶ x = 100') },
      { say: 'Ellenőrzés: x egyenlő 10-nél 1 mínusz 3 plusz 2, az nulla. x egyenlő 100-nál 4 mínusz 6 plusz 2, az is nulla.',
        show: ELL('x = 10 → 1 − 3 + 2 = 0 ✓;      x = 100 → 4 − 6 + 2 = 0 ✓') },
    ] },
    // 6
    { kicker: 'Új ismeretlen', title: 'A negatív u is jó!', steps: [
      { say: 'Most a kettes alapú logaritmus négyzete, plusz a kettes alapú logaritmus x, mínusz 2, egyenlő nulla. Kikötés: x pozitív.',
        show: KIK(`${LOG2('2', 'x')} + ${LOG('2', 'x')} − 2 = 0:      x &gt; 0`) },
      { say: 'Legyen u egyenlő kettes alapú logaritmus x. Az u négyzet plusz u mínusz 2 egyenlő nulla gyökei: 1 és mínusz 2.', show: sor('blue', '1', `${N('u')} + u − 2 = 0   ⟶   u = 1   vagy   u = −2`) },
      { say: 'Az exponenciális egyenleteknél a negatív u-t kidobtuk, mert 2 az x-ediken mindig pozitív. Itt viszont az u egy logaritmus, és az lehet negatív!',
        show: kiemelt('amber', 'Ne dobd ki!', `u = ${LOG('2', 'x')} <b>bármilyen</b> valós szám lehet (az u = 2<sup>x</sup> nem: az mindig pozitív).`) },
      { say: 'Visszaírás: x egyenlő 2 az elsőn, vagyis 2, és x egyenlő 2 a mínusz másodikon, vagyis egy negyed. Mindkettő pozitív.',
        show: sor('purple', '2', `${LOG('2', 'x')} = 1 ⟶ x = 2;      ${LOG('2', 'x')} = −2 ⟶ x = 2<sup>−2</sup> = 0,25`) },
      { say: 'Ellenőrzés: a 2-nél 1 plusz 1 mínusz 2, a 0,25-nél 4 mínusz 2 mínusz 2. Mindkettő nulla.',
        show: [ELL('x = 2 → 1 + 1 − 2 = 0 ✓;      x = 0,25 → 4 − 2 − 2 = 0 ✓'), valasz('x = <b>2</b>   vagy   x = <b>0,25</b>')] },
    ] },
    // 7
    { kicker: 'Alapcsere', title: 'Különböző alapok', steps: [
      { say: 'Ha különböző alapok vannak, közös alapra hozzuk őket. A 4.3-as emelt videóból: a hatványalapnál az alap kitevője osztóként jön ki.',
        show: kiemelt('purple', 'Hatványalap', `${LOG('a<sup>k</sup>', 'x')} = ${'<span class="tort"><span>1</span><span class="tv">—</span><span>k</span></span>'} · ${LOG('a', 'x')}:      ${LOG('9', 'x')} = ${'<span class="tort"><span>1</span><span class="tv">—</span><span>2</span></span>'} ${LOG('3', 'x')},      ${LOG(F, 'x')} = −${LOG('2', 'x')}`) },
      { say: 'Példa: hármas alapú logaritmus x plusz kilences alapú logaritmus x egyenlő 3. Kikötés: x pozitív.', show: KIK(`${LOG('3', 'x')} + ${LOG('9', 'x')} = 3:      x &gt; 0`) },
      { say: 'A kilences alapú logaritmus a hármas alapú fele. Így a bal oldal másfélszer a hármas alapú logaritmus x.',
        show: sor('purple', '1', `${LOG('3', 'x')} + ${'<span class="tort"><span>1</span><span class="tv">—</span><span>2</span></span>'} ${LOG('3', 'x')} = 3   ⟶   ${'<span class="tort"><span>3</span><span class="tv">—</span><span>2</span></span>'} ${LOG('3', 'x')} = 3`) },
      { say: 'Tehát a hármas alapú logaritmus x egyenlő 2, és x egyenlő 9.', show: sor('purple', '2', `${LOG('3', 'x')} = 2   ⟶   x = 9`) },
      { say: 'Ellenőrzés: hármas alapú logaritmus 9 az 2, kilences alapú logaritmus 9 az 1, összesen 3.', show: ELL(`x = 9 → ${LOG('3', '9')} + ${LOG('9', '9')} = 2 + 1 = 3 ✓`) },
      { say: 'Tipp: mindig a legkisebb alapra válts. 2, 4, 8 esetén a kettesre, 3, 9, 27 esetén a hármasra.', show: jegyzet('Közös alapnak a legkisebbet válaszd: 2, 4, 8 ⟶ 2;   3, 9, 27 ⟶ 3.') },
    ] },
    // 8
    { kicker: 'Alapcsere', title: 'Alap és argumentum helyet cserél', steps: [
      { say: 'Ha az alap és az argumentum helyet cserél, a logaritmus a reciprokára vált: x alapú logaritmus 2 egyenlő 1 per kettes alapú logaritmus x.',
        show: kiemelt('purple', 'Reciprok', `${LOG('x', '2')} = <span class="tort"><span>1</span><span class="tv">—</span><span>${LOG('2', 'x')}</span></span>      (x &gt; 0, x ≠ 1)`) },
      { say: 'Példa: kettes alapú logaritmus x mínusz 2-szer x alapú logaritmus 2 egyenlő 1. Kikötés: x pozitív, és x nem 1, mert az x most alap is.',
        show: KIK(`${LOG('2', 'x')} − 2 · ${LOG('x', '2')} = 1:      x &gt; 0,   x ≠ 1`) },
      { say: 'Legyen u a kettes alapú logaritmus x. Ez nem nulla, mert x nem 1. Az egyenlet: u mínusz 2 per u egyenlő 1. Szorzunk u-val.',
        show: sor('blue', '1', `u − <span class="tort"><span>2</span><span class="tv">—</span><span>u</span></span> = 1   ⟶   ${N('u')} − u − 2 = 0   ⟶   u = 2   vagy   u = −1`) },
      { say: 'Visszaírva x egyenlő 4, vagy x egyenlő egy ketted.', show: sor('purple', '2', `${LOG('2', 'x')} = 2 ⟶ x = 4;      ${LOG('2', 'x')} = −1 ⟶ x = 0,5`) },
      { say: 'Ellenőrzés: a 4-nél 2 mínusz 2-szer egy ketted, az 1. A 0,5-nél mínusz 1 mínusz 2-szer mínusz 1, az is 1.',
        show: [ELL(`x = 4 → 2 − 2 · ${'<span class="tort"><span>1</span><span class="tv">—</span><span>2</span></span>'} = 1 ✓;      x = 0,5 → −1 − 2 · (−1) = 1 ✓`), valasz('x = <b>4</b>   vagy   x = <b>0,5</b>')] },
    ] },
    // 9
    { kicker: 'x az alapban', title: 'Ha az ismeretlen az alapban van', steps: [
      { say: 'Ha az ismeretlen az alapban van, a kikötés háromrészes: az alap pozitív, az alap nem 1, és az argumentum pozitív.',
        show: kiemelt('red', 'Hármas kikötés', `${LOG('g(x)', 'f(x)')}:      g(x) &gt; 0,      g(x) ≠ 1,      f(x) &gt; 0`) },
      { say: 'Példa: x alapú logaritmus 6 mínusz x egyenlő 2. Kikötés: x pozitív, x nem 1, és 6 mínusz x pozitív, vagyis x kisebb 6-nál.',
        show: KIK(`${LOG('x', '(6 − x)')} = 2:      0 &lt; x &lt; 6,   x ≠ 1`) },
      { say: 'A definíció most is működik: x a négyzeten egyenlő 6 mínusz x.', show: sor('purple', '1', `${N('x')} = 6 − x   ⟶   ${N('x')} + x − 6 = 0   ⟶   x = 2   vagy   x = −3`) },
      { say: 'A mínusz 3 nem lehet alap, kiesik. A 2 jó: kettes alapú logaritmus 4 az 2.',
        show: [HAMIS(`x = −3 → ${LOG('−3', '9')}: negatív alap ✗`), ELL(`x = 2 → ${LOG('2', '4')} = 2 ✓`)] },
      { say: 'Ha az egyik gyök 1 lenne, azt is ki kellene dobni: 1-es alapú logaritmus nincs.', show: jegyzet('Az x = 1 gyököt is ki kell dobni: 1-es alapú logaritmus nincs!') },
    ] },
    // 10
    { kicker: 'Egyenlőtlenség', title: 'Logaritmusos egyenlőtlenség: a > 1', steps: [
      { say: 'Jöjjenek az egyenlőtlenségek! Nézd a két grafikont. A kettes alapú logaritmus növekvő: nagyobb x-hez nagyobb érték tartozik.',
        show: [{ ...A.abra('m', MONOTON, 'a kettes és a 0,5-es alapú logaritmusfüggvény grafikonja'), bal: true, w: 540 }, cs('m', { mutat: ['n'] }), sor('blue', '↗', `a &gt; 1: növekvő, a reláció <b>marad</b>`)] },
      { say: 'A 0,5-es alapú csökkenő: nagyobb x-hez kisebb érték tartozik. Ezért az 1-nél kisebb alapnál megfordul a reláció.',
        show: [cs('m', { mutat: ['c'] }), sor('red', '↘', `0 &lt; a &lt; 1: csökkenő, a reláció <b>megfordul</b>`)] },
      { say: 'Példa: kettes alapú logaritmus x plusz 1 kisebb, mint 3. Kikötés: x nagyobb mínusz 1-nél.', show: KIK(`${LOG('2', '(x + 1)')} &lt; 3:      x &gt; −1`) },
      { say: 'A 3 az kettes alapú logaritmus 8. Az alap nagyobb 1-nél, a reláció marad: x plusz 1 kisebb 8-nál, x kisebb 7-nél.',
        show: sor('purple', '1', `${LOG('2', '(x + 1)')} &lt; ${LOG('2', '8')}   ⟶   x + 1 &lt; 8   ⟶   x &lt; 7`) },
      { say: 'A kikötéssel együtt: mínusz 1 és 7 között. Ne felejtsd le az alsó határt!', show: valasz('M = ]−1; 7[') },
    ] },
    // 11
    { kicker: 'Egyenlőtlenség', title: 'Ha az alap 1-nél kisebb', steps: [
      { say: '0,5-es alapú logaritmus x plusz 3 nagyobb mínusz 2-nél. Kikötés: x nagyobb mínusz 3-nál.',
        show: [VONAL('e', -5, 3, [-3, 1]), { t: 'do', id: 'e', szakasz: [{ a: -3, b: null, za: false, tone: 'blue', szint: 3, nev: 'kikötés' }], delay: 1.5 }] },
      { say: 'A mínusz 2 az 0,5-es alapú logaritmus 4, mert 0,5 a mínusz másodikon 4. Az alap kisebb 1-nél, a reláció megfordul: x plusz 3 kisebb 4-nél, x kisebb 1-nél.',
        show: [{ t: 'do', id: 'e', szakasz: [{ a: null, b: 1, zb: false, tone: 'purple', szint: 2, nev: 'x &lt; 1' }] }, sor('purple', '1', `${LOG(F, '(x + 3)')} &gt; ${LOG(F, '4')}   ⟶   x + 3 <b>&lt;</b> 4   ⟶   x &lt; 1`)] },
      { say: 'A megoldás a kettő közös része: mínusz 3-tól 1-ig, nyílt intervallum.',
        show: [{ t: 'do', id: 'e', szakasz: [{ a: -3, b: 1, za: false, zb: false, tone: 'green', szint: 1, nev: 'M' }], seged: [-3, 1] }, valasz('M = ]−3; 1[')] },
      { say: 'Próba: x egyenlő 0-nál a 0,5-es alapú logaritmus 3 körülbelül mínusz 1,6, ez nagyobb mínusz 2-nél. Jó!', show: ELL(`x = 0 → ${LOG(F, '3')} ≈ −1,58 &gt; −2 ✓`) },
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: x a kitevőben', steps: [
      { say: 'És itt a videó eleji kérdés: x az lg x-ediken egyenlő 10 000. Kikötés: x pozitív, így mindkét oldal pozitív.', show: KIK('x<sup>lg x</sup> = 10 000:      x &gt; 0') },
      { say: 'A trükk: vegyük mindkét oldal tízes alapú logaritmusát! A hatvány logaritmusánál a kitevő előre jön: lg x szor lg x, vagyis lg négyzet x. A jobb oldal lg 10 000, az 4.',
        show: sor('purple', '1', 'lg (x<sup>lg x</sup>) = lg 10 000   ⟶   lg x · lg x = 4   ⟶   lg<sup>2</sup> x = 4') },
      { say: 'Tehát lg x egyenlő 2, vagy lg x egyenlő mínusz 2.', show: sor('purple', '2', 'lg x = 2   vagy   lg x = −2') },
      { say: 'Az x egyenlő 100, vagy 10 a mínusz másodikon, vagyis 0,01.', show: sor('purple', '3', 'x = 100   vagy   x = 0,01') },
      { say: 'Ellenőrzés: 100 a másodikon 10 000. És 0,01 a mínusz másodikon: 100 a négyzeten, az is 10 000! Két megoldás van.',
        show: [ELL('x = 100 → 100<sup>2</sup> = 10 000 ✓;      x = 0,01 → 0,01<sup>−2</sup> = 10 000 ✓'), valasz('x = <b>100</b>   vagy   x = <b>0,01</b>')] },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Oldd meg az egyenletet és az egyenlőtlenséget! Állítsd meg a videót, és próbáld meg!',
        show: [telj({ t: 'feladat', n: 0, szint: 3, html: `Oldd meg a valós számok halmazán!\na)  ${LOG('2', '(x + 2)')} + ${LOG('2', '(x − 5)')} = 3          b)  ${LOG('⅓', '(x − 2)')} ≥ −1` }), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben a kikötés x nagyobb 5-nél. Összevonva x plusz 2-szer x mínusz 5 egyenlő 8, ebből x négyzet mínusz 3x mínusz 18 egyenlő nulla. A gyökök 6 és mínusz 3, de a mínusz 3 hamis gyök.',
        show: sor('blue', 'a', `x &gt; 5:   ${N('x')} − 3x − 18 = 0   ⟶   x = 6  (a −3 hamis gyök)   ⟶   <b>x = 6</b>`) },
      { say: 'A b) részben a kikötés x nagyobb 2-nél. A mínusz 1 az egyharmad alapú logaritmus 3. Az alap kisebb 1-nél, megfordul a reláció: x mínusz 2 legfeljebb 3, x legfeljebb 5.',
        show: sor('purple', 'b', 'x &gt; 2:   x − 2 <b>≤</b> 3   ⟶   x ≤ 5   ⟶   <b>M = ]2; 5]</b>') },
      { say: 'Ha a b) részben x legalább 5 jött ki, a reláció megfordítása maradt el. Ha x legfeljebb 5, akkor az alsó határ, a 2.', show: jegyzet('x ≥ 5? Elmaradt a fordítás.   x ≤ 5? Lemaradt az alsó határ (x &gt; 2)!') },
    ] },
    // 14
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a kikötést az összevont alakból írod fel, és bent marad a hamis gyök.', show: sor('red', '1', 'kikötés az összevont alakból ⟶ bent marad a hamis gyök') },
      { say: 'A második: lg négyzet x és lg x négyzet összekeverése.', show: sor('red', '2', `lg<sup>2</sup> x ≠ lg ${N('x')}`) },
      { say: 'A harmadik: a negatív u kidobása a logaritmusnál.', show: sor('red', '3', `u = ${LOG('2', 'x')} = −2 is jó:   x = 0,25`) },
      { say: 'A negyedik: ha az x az alapban van, elmarad az x nem egyenlő 1 feltétel.', show: sor('red', '4', 'x az alapban:   x &gt; 0  és  <b>x ≠ 1</b>') },
      { say: 'Az ötödik: 1-nél kisebb alapnál nem fordítod meg a relációt, vagy lemarad az alsó határ.', show: sor('red', '5', '0 &lt; a &lt; 1: megfordul a reláció;   a kikötés adja az alsó határt') },
    ] },
    // 15
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Az összevonás csak következményegyenletet ad: a gyököket mindig szűrd az eredeti kikötéssel.', show: KIK('az eredeti egyenletből; összevonás után szűrés') },
      { say: 'Ha ugyanaz a logaritmus többször előjön, legyen az új ismeretlen. A negatív u is jó.', show: sor('purple', '1', `u = ${LOG('a', 'x')}: másodfokú egyenlet, minden valós u jó`) },
      { say: 'Különböző alapnál közös alapra váltasz, és ha az x az alapban van, hármas a kikötés.', show: sor('purple', '2', `${LOG('9', 'x')} = ${'<span class="tort"><span>1</span><span class="tv">—</span><span>2</span></span>'} ${LOG('3', 'x')},   ${LOG('x', '2')} = <span class="tort"><span>1</span><span class="tv">—</span><span>${LOG('2', 'x')}</span></span>;   x az alapban: x &gt; 0, x ≠ 1`) },
      { say: 'Egyenlőtlenségnél: 1-nél nagyobb alapnál marad, 1-nél kisebbnél megfordul a reláció, és a végén metszet a kikötéssel.', show: sor('amber', '3', 'a &gt; 1: marad;   0 &lt; a &lt; 1: megfordul;   metszet a kikötéssel') },
      { say: 'A következő videóban igazi emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
