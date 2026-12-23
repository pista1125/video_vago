// Érettségi · 8. Függvények · 8.1 A függvény fogalma, értelmezési tartomány, értékkészlet · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/08-fuggvenyek/01-fuggveny-fogalma (theory.tsx: emelt szakaszok, examples.tsx)
// Párja: ../emelt_feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
// A 6.4 (√(x² − 3x − 10), √(12 + x − x²), x² − x − 12) és a 4.1 E (x + 1/x ≥ 2) példáit nem ismétli, csak visszautal.
const { sor, kiemelt, jegyzet, eredmeny, valasz, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../grafikon');
const K = require('../abrak81');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const D = 'D<sub>f</sub>', R = 'R<sub>f</sub>';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const KIK = (html, ic) => sor('blue', ic || '≠', '<b>Kikötés:</b>  ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 600 });
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 280, axisY: 215, padL: 230, koz: 62, big, ...o });

// ---- 8. dia: (x² − 1)/(x − 1) és x + 1: a grafikon lyukas ----
const LYUK = G.koord({ from: -3, to: 4, lo: -2, hi: 5, sz: 560,
  gorbek: [{ k: 'f', f: (x) => x + 1, szin: 'lila', nev: 'y = x + 1', nevX: 2.2 }],
  pontok: [{ k: 'l', x: 1, y: 2, ures: true, szin: 'lila', cimke: '(1; 2)', bal: true }] });

// ---- 12. dia: téglalap területe az egyik oldal függvényében ----
const OT = { from: 0, to: 11, lo: 0, hi: 30, lepesX: 1, lepesY: 5, racs: false, xnev: 'x', ynev: 'T', sz: 580 };
const TEGLA = K.bovit(G.koord({ ...OT,
  gorbek: [{ k: 'f', f: (x) => x * (10 - x), from: 0, to: 10, szin: 'lila', nev: 'T(x)', nevX: 7.6 }],
  pontok: [{ k: 'u1', x: 0, y: 0, ures: true, szin: 'lila' }, { k: 'u2', x: 10, y: 0, ures: true, szin: 'lila' }, { k: 'cs', x: 5, y: 25, szin: 'kek', cimke: '(5; 25)' }],
  vonalak: [{ k: 'h', x1: 5, y1: 25, x2: 0, y2: 25, szin: 'lila' }] }),
  K.vetulet(OT, [{ k: 'ry', ten: 'y', a: 0, b: 25, za: false, zb: true, szin: 'lila' }]));

module.exports = {
  id: 'erettsegi_8_1_emelt_fuggveny_fogalma',
  course: 'Érettségi · Emelt szint · 8. Függvények',
  lesson: 'A függvény fogalma – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az emelt szintű videó a függvény fogalmáról. Az alapokat már ismered, most az összetett képletek jönnek.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Az f függvény x-hez 2x plusz 1 per x mínusz 3-at rendel. Van egy szám, amelyet ez a függvény soha nem vesz fel. Melyik az?',
      show: [{ t: 'iras', text: 'f(x) = (2x + 1) / (x − 3)', at: 0.25 }, { t: 'iras', text: 'melyik értéket nem veszi fel?', at: 0.6 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Gondolkozz rajta! A választ a videóban megkapod.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: összetett képletek értelmezési tartománya, paraméteres kikötés, két függvény egyenlősége, és az értékkészlet algebrai úton.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Összetett képletek', szo: 'összetett' },
        { html: 'Paraméteres kikötés', szo: 'paraméteres' },
        { html: 'Függvények egyenlősége', szo: 'egyenlősége' },
        { html: 'Értékkészlet algebrai úton', szo: 'algebrai' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 8. Függvények · 8.1', title: 'A függvény fogalma – emelt szint', steps: [] },
    // 2
    { kicker: 'Emelt szinten', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten egy képletben egyszerre több kikötés is van: gyök, tört, logaritmus, akár változó alapú logaritmus is.', show: kiemelt('purple', 'Összetett képletek', 'gyök + tört + logaritmus egy képletben ⟶ a kikötések <b>metszete</b>') },
      { say: 'Gyakori a paraméteres kérdés: mely p esetén értelmezett a függvény minden valós számra?', show: sor('blue', '1', 'paraméteres: „mely p-re értelmezett minden valós x-re?”') },
      { say: 'Kérdezhetik, egyenlő-e két függvény. És az értékkészletet algebrai úton kell meghatározni.', show: sor('green', '2', 'két függvény egyenlősége;   értékkészlet algebrai úton') },
      { say: 'A második részben sokszor egy szöveges modell függvényét kell felírni, az értelmezési tartománnyal együtt.', show: sor('amber', '3', 'szöveges modell: függvény + értelmezési tartomány') },
      { say: 'Az összetett képletekhez itt a recept: írd fel az összes kikötést, oldd meg őket külön-külön, ábrázold egy közös számegyenesen, és vedd a közös részt. A végén nézd meg a végpontokat!',
        show: kiemelt('amber', 'Recept', '1. minden kikötés   2. külön megoldás   3. közös számegyenes   4. metszet + végpontok') },
    ] },
    // 3
    { kicker: 'Összetett képlet', title: 'Több kikötés egyszerre', steps: [
      { say: 'Nézzük a receptet egy példán: gyök alatt x plusz 2, per természetes alapú logaritmus 5 mínusz x. Három kikötés van!',
        show: [sor('blue', '❓', `f(x) = ${tort('√(x + 2)', 'ln(5 − x)')}`), VONAL('a', -3, 6, [-2, 4, 5])] },
      { say: 'A gyök miatt x plusz 2 legalább 0: x legalább mínusz 2.', show: [KIK('x + 2 ≥ 0  ⟶  x ≥ −2', '1'), { t: 'do', id: 'a', szakasz: [{ a: -2, b: null, za: true, tone: 'blue', szint: 2, nev: 'gyök' }] }] },
      { say: 'A logaritmus miatt 5 mínusz x pozitív: x kisebb 5-nél.', show: [KIK('5 − x &gt; 0  ⟶  x &lt; 5', '2'), { t: 'do', id: 'a', szakasz: [{ a: null, b: 5, zb: false, tone: 'purple', szint: 1, nev: 'ln' }] }] },
      { say: 'És a rejtett csapda: a nevező nem lehet nulla. Az ln 5 mínusz x akkor nulla, ha 5 mínusz x egyenlő 1, vagyis x egyenlő 4. A 4-et ki kell venni!', show: KIK('ln(5 − x) ≠ 0  ⟶  5 − x ≠ 1  ⟶  x ≠ 4', '3') },
      { say: 'A közös rész: mínusz 2-től 5-ig, a 4 nélkül.', show: [{ t: 'do', id: 'a', seged: [-2, 4, 5], szakasz: [{ a: -2, b: 4, za: true, zb: false, tone: 'green', szint: 0 }, { a: 4, b: 5, za: false, zb: false, tone: 'green', szint: 0 }] },
        valasz(`${D} = [−2; 4[ ∪ ]4; 5[`)] },
    ] },
    // 4
    { kicker: 'Logaritmus', title: 'Logaritmus a nevezőben és az alapban', steps: [
      { say: 'Ha logaritmus áll a nevezőben, két feltétel kell: az argumentum pozitív, és nem egyenlő 1-gyel, mert a logaritmus 1 az nulla.', show: kiemelt('amber', 'Nevezőben logaritmus', `${tort('…', 'log<sub>a</sub> A(x)')}   ⟶   A(x) &gt; 0   <b>és</b>   A(x) ≠ 1`) },
      { say: 'Ha változó van a logaritmus alapjában, három feltétel kell: az alap pozitív, az alap nem 1, és az argumentum pozitív.', show: kiemelt('purple', 'Változó alap', 'log<sub>a(x)</sub> b(x)   ⟶   a(x) &gt; 0,   a(x) ≠ 1,   b(x) &gt; 0') },
      { say: 'Ezeket a feltételeket felejtik el a legtöbben: az emelt útmutató külön pontot ad rájuk.', show: jegyzet('Az alap ≠ 1 és a nevezőben lévő log ≠ 0 feltétel a leggyakrabban elfelejtett kikötés!') },
    ] },
    // 5
    { kicker: 'Logaritmus', title: 'Példa: változó alapú logaritmus', steps: [
      { say: 'Példa: x mínusz 1 alapú logaritmus 6 mínusz x. Az alap pozitív: x nagyobb 1-nél.', show: [sor('blue', '❓', 'g(x) = log<sub>x − 1</sub>(6 − x)'), KIK('x − 1 &gt; 0  ⟶  x &gt; 1', '1')] },
      { say: 'Az alap nem 1: x nem 2.', show: KIK('x − 1 ≠ 1  ⟶  x ≠ 2', '2') },
      { say: 'Az argumentum pozitív: x kisebb 6-nál.', show: KIK('6 − x &gt; 0  ⟶  x &lt; 6', '3') },
      { say: 'A közös rész: 1-től 6-ig, a 2 nélkül.', show: valasz('D<sub>g</sub> = ]1; 2[ ∪ ]2; 6[') },
      { say: 'Ellenőrzés: x egyenlő 3-nál az alap 2, az argumentum 3, ez értelmes. x egyenlő 2-nél az alap 1 lenne: nincs értelme.', show: ELL('x = 3: log<sub>2</sub> 3 ✓      x = 2: log<sub>1</sub> 4 ✗') },
    ] },
    // 6
    { kicker: 'Másodfokú kikötés', title: 'Másodfokú kifejezés a kikötésben', steps: [
      { say: 'Ha a gyök vagy a logaritmus alatt másodfokú kifejezés áll, a kikötés egy másodfokú egyenlőtlenség. Ezt a 6.4-es videóban tanultad.',
        show: [sor('blue', '❓', `h(x) = √(x + 6) + lg(${N('x')} + 2x − 8)`), VONAL('b', -8, 5, [-6, -4, 2])] },
      { say: 'A gyök miatt x legalább mínusz 6.', show: [KIK('x + 6 ≥ 0  ⟶  x ≥ −6', '1'), { t: 'do', id: 'b', szakasz: [{ a: -6, b: null, za: true, tone: 'blue', szint: 2, nev: 'gyök' }] }] },
      { say: 'A logaritmus miatt x négyzet plusz 2x mínusz 8 pozitív. A gyökök mínusz 4 és 2, a parabola felfelé nyílik, tehát a gyökökön kívül pozitív.',
        show: [KIK(`${N('x')} + 2x − 8 = (x + 4)(x − 2) &gt; 0  ⟶  x &lt; −4  vagy  x &gt; 2`, '2'),
          { t: 'do', id: 'b', szakasz: [{ a: null, b: -4, zb: false, tone: 'purple', szint: 1, nev: 'lg' }, { a: 2, b: null, za: false, tone: 'purple', szint: 1 }] }] },
      { say: 'A közös rész két darab: mínusz 6-tól mínusz 4-ig, és 2-től végtelenig.',
        show: [{ t: 'do', id: 'b', seged: [-6, -4, 2], szakasz: [{ a: -6, b: -4, za: true, zb: false, tone: 'green', szint: 0 }, { a: 2, b: null, za: false, tone: 'green', szint: 0 }] },
          valasz('D<sub>h</sub> = [−6; −4[ ∪ ]2; ∞[')] },
      { say: 'Ellenőrzés egy-egy próbaszámmal: mínusz 5-nél gyök 1 és lg 7, értelmes. 0-nál lg mínusz 8 lenne: nincs értelme. Jó a kizárás.', show: ELL('h(−5) = √1 + lg 7 ✓      h(0) = √6 + lg(−8) ✗') },
    ] },
    // 7
    { kicker: 'Paraméter', title: 'Mikor értelmezett minden valós számra?', steps: [
      { say: 'Mely p valós számokra értelmezett az 1 per gyök alatt x négyzet plusz 2px plusz 9 függvény minden valós x-re?', show: sor('blue', '❓', `k(x) = ${tort('1', `√(${N('x')} + 2px + 9)`)}      minden x ∈ ℝ-re?`) },
      { say: 'A gyök a nevezőben van, ezért a gyök alatt minden x-re szigorúan pozitív szám kell.', show: KIK(`${N('x')} + 2px + 9 &gt; 0   minden valós x-re`, '1') },
      { say: 'A felfelé nyíló parabola pontosan akkor van mindenhol az x tengely fölött, ha nincs zérushelye, vagyis a diszkrimináns negatív.', show: sor('purple', '2', 'felfelé nyíló parabola mindenhol pozitív  ⟺  nincs gyöke  ⟺  D &lt; 0') },
      { say: 'A diszkrimináns: 2p a négyzeten mínusz 4-szer 9, vagyis 4p négyzet mínusz 36. Ez negatív, ha p négyzet kisebb 9-nél.', show: sor('green', '3', `D = ${N('(2p)')} − 4 · 9 = 4${N('p')} − 36 &lt; 0   ⟶   ${N('p')} &lt; 9`) },
      { say: 'A válasz: p mínusz 3 és 3 között, a végpontok nélkül.', show: valasz('−3 &lt; p &lt; 3') },
      { say: 'Ha nem a nevezőben lenne a gyök, a nulla is megengedett lenne: akkor a diszkrimináns lehet nulla is, és a végpontok is jók. Ha az x négyzet együtthatója is paraméter, a nullát külön kell megnézni!',
        show: jegyzet('√(…) ≥ 0 ⟶ D ≤ 0;   1/√(…) vagy lg(…) ⟶ D &lt; 0;   ha a főegyüttható is paraméter: a = 0 külön eset!') },
    ] },
    // 8
    { kicker: 'Trigonometria', title: 'Kikötés trigonometrikus függvénynél', steps: [
      { say: 'Röviden a trigonometrikus kikötésekről, ezeket a trigonometria témakörében részletesen is látod. A tangens ott nincs értelmezve, ahol a koszinusz nulla.', show: sor('blue', '1', 'tg A(x):   A(x) ≠ π/2 + kπ,   k ∈ ℤ') },
      { say: 'Példa: tangens 2x. A 2x nem lehet pí per 2 plusz k pí. Az egészet, a k pí-t is, el kell osztani 2-vel!', show: sor('purple', '2', 'tg(2x):   2x ≠ π/2 + kπ   ⟶   x ≠ π/4 + k · π/2,   k ∈ ℤ') },
      { say: 'Az 1 per szinusz x ott nincs értelmezve, ahol a szinusz nulla: x nem lehet k pí.', show: sor('green', '3', '1 / sin x:   x ≠ kπ,   k ∈ ℤ') },
      { say: 'Mindig írd ki, hogy k egész szám, és radiánban dolgozz! Ezért is pont jár.', show: jegyzet('A „k ∈ ℤ” kiírása kötelező, és a végeredmény radiánban!') },
    ] },
    // 9
    { kicker: 'Egyenlőség', title: 'Mikor egyenlő két függvény?', steps: [
      { say: 'Két függvény akkor egyenlő, ha két dolog teljesül: ugyanaz az értelmezési tartományuk, és minden helyen ugyanazt az értéket adják.',
        show: [GR('e', LYUK, 'az x + 1 egyenes, lyukkal az (1; 2) pontban', 560), kiemelt('purple', 'f = g, ha', `${D} = D<sub>g</sub>   <b>és</b>   f(x) = g(x) minden x ∈ ${D}-re`)] },
      { say: 'Az x négyzet mínusz 1 per x mínusz 1 egyszerűsítve x plusz 1. A grafikonjuk mégsem ugyanaz: az elsőnél x nem lehet 1.', show: [cs('e', { mutat: ['f'] }), sor('blue', '1', `${tort(`${N('x')} − 1`, 'x − 1')} = x + 1,  de csak ha x ≠ 1`)] },
      { say: 'Az első függvény grafikonján lyuk van az 1; 2 pontban. A két függvény nem egyenlő.', show: [cs('e', { mutat: ['l'] }), sor('red', '✗', 'a grafikonon lyuk van: (1; 2) ⟶ nem egyenlők')] },
      { say: 'Ugyanígy nem egyenlő az lg x négyzet és a 2 lg x. Az első minden nem nulla számra értelmezett, a második csak pozitívra.', show: sor('purple', '2', `lg ${N('x')}: x ≠ 0;      2 lg x: x &gt; 0   ⟶   nem egyenlők`) },
      { say: 'A gyök alatt x négyzet viszont minden valós számra egyenlő x abszolút értékével. Ez a két függvény egyenlő!', show: sor('green', '3', `√${N('x')} = |x|   minden x ∈ ℝ-re   ⟶   egyenlők`) },
      { say: 'Ha egy függvényt csak az értelmezési tartománya egy részén nézünk, az a szűkítés. Ez új függvény: más az értelmezési tartománya, és az értékkészlete is változhat.', show: jegyzet('Szűkítés: kisebb értelmezési tartomány ⟶ új függvény, az értékkészlet is változhat.') },
    ] },
    // 10
    { kicker: 'Értékkészlet', title: 'Értékkészlet teljes négyzettel', steps: [
      { say: 'Most jön az értékkészlet algebrai úton. Másodfokú függvénynél a teljes négyzet a kulcs. Legyen f x egyenlő mínusz 2x négyzet plusz 8x mínusz 3.', show: sor('blue', '❓', `f(x) = −2${N('x')} + 8x − 3`) },
      { say: 'Kiemelem a mínusz 2-t, és teljes négyzetté alakítok: mínusz 2-szer x mínusz 2 a négyzeten, plusz 5.', show: sor('blue', '1', `f(x) = −2(${N('x')} − 4x) − 3 = −2${N('(x − 2)')} + 8 − 3 = −2${N('(x − 2)')} + 5`) },
      { say: 'A négyzet legalább 0, mínusz 2-vel szorozva legfeljebb 0. Tehát f x legfeljebb 5, és az 5-öt x egyenlő 2-nél fel is veszi.', show: sor('purple', '2', `−2${N('(x − 2)')} ≤ 0   ⟶   f(x) ≤ 5,   f(2) = 5`) },
      { say: 'Az értékkészlet mínusz végtelentől 5-ig.', show: valasz(`${R} = ]−∞; 5]`) },
      { say: 'Ha csak a 0-tól 3-ig tartó intervallumon nézzük: a 2 benne van, ott a maximum 5. A végpontok: f 0 mínusz 3, f 3 egyenlő 3. A legkisebb a mínusz 3.', show: sor('green', '3', 'a [0; 3] intervallumon:  f(0) = −3,  f(2) = 5,  f(3) = 3   ⟶   R = [−3; 5]') },
      { say: 'Intervallumon mindig nézd meg, benne van-e a csúcs. Ha igen, ott a szélsőérték, a másikat a végpontokban keresd.', show: jegyzet('Intervallumon: csúcs (ha benne van) + mindkét végpont!') },
    ] },
    // 11
    { kicker: 'Értékkészlet', title: 'Értékkészlet becsléssel', steps: [
      { say: 'Második módszer: indulj ki egy ismert korlátból, és lépésenként építsd fel a függvényt! A gyök sosem negatív.', show: kiemelt('purple', 'Láncmódszer', 'ismert korlát (√ ≥ 0,  2<sup>x</sup> &gt; 0,  −1 ≤ sin x ≤ 1)  ⟶  lépésenként a függvényig') },
      { say: 'f x egyenlő 3 mínusz gyök alatt x plusz 1. A gyök legalább 0, mínusszal legfeljebb 0, hozzáadva 3-at legfeljebb 3.', show: sor('blue', '1', `√(x + 1) ≥ 0  ⟶  −√(x + 1) ≤ 0  ⟶  f(x) ≤ 3      ${R} = ]−∞; 3]`) },
      { say: 'g x egyenlő 2 az x-ediken plusz 1. A 2 az x-ediken minden pozitív számot felvesz, de nullát soha. Így g x minden 1-nél nagyobb számot felvesz.', show: sor('green', '2', '2<sup>x</sup> &gt; 0  ⟶  g(x) = 2<sup>x</sup> + 1 &gt; 1      R<sub>g</sub> = ]1; ∞[') },
      { say: 'h x egyenlő 5 per x négyzet plusz 1. A nevező legalább 1, ezért a tört pozitív, és legfeljebb 5. Az 5-öt x egyenlő 0-nál felveszi, a nullát soha.', show: sor('purple', '3', `${N('x')} + 1 ≥ 1  ⟶  0 &lt; ${tort('5', `${N('x')} + 1`)} ≤ 5      R<sub>h</sub> = ]0; 5]`) },
      { say: 'Vigyázz: a becslés csak felső vagy alsó korlátot ad. Azt is meg kell mutatni, hogy a köztes értékeket tényleg felveszi.', show: jegyzet('A korlát még nem elég: a határt felveszi-e, és a köztes értékeket is?') },
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: x kifejezése', steps: [
      { say: 'És itt a videó eleji kérdés! Melyik számot nem veszi fel a 2x plusz 1 per x mínusz 3? A harmadik módszer: az y benne van az értékkészletben, ha az f x egyenlő y egyenletnek van megoldása.', show: sor('blue', '❓', `y = ${tort('2x + 1', 'x − 3')}   ⟶   mely y-ra van megoldás?`) },
      { say: 'Szorzok x mínusz 3-mal, és x-et kifejezem: xy mínusz 3y egyenlő 2x plusz 1, x-szer y mínusz 2 egyenlő 3y plusz 1.', show: sor('purple', '1', 'y(x − 3) = 2x + 1   ⟶   xy − 2x = 3y + 1   ⟶   x(y − 2) = 3y + 1') },
      { say: 'Ha y nem 2, el tudok osztani: x egyenlő 3y plusz 1 per y mínusz 2. Ha y egyenlő 2, a bal oldal nulla, a jobb oldal 7: nincs megoldás.', show: sor('green', '2', `y ≠ 2:  x = ${tort('3y + 1', 'y − 2')};      y = 2:  0 = 7  ⟶  nincs megoldás`) },
      { say: 'Még azt kell megnézni, hogy a kapott x nem a tiltott 3-e. Ha 3y plusz 1 per y mínusz 2 egyenlő 3 lenne, akkor 1 egyenlő mínusz 6 lenne: ez lehetetlen.', show: ELL(`${tort('3y + 1', 'y − 2')} = 3  ⟶  3y + 1 = 3y − 6  ⟶  1 = −6 ✗,  tehát x ≠ 3 mindig`) },
      { say: 'Tehát a függvény a 2-t soha nem veszi fel, minden mást igen. A gyors szabály: ilyen tört esetén a két x-es együttható hányadosa a kimaradó érték.', show: valasz(`${R} = ℝ \\ {2}      (a kimaradó érték: 2 : 1 = 2)`) },
      { say: 'Ugyanígy kapod az x plusz 1 per x értékkészletét: az x négyzet mínusz yx plusz 1 egyenletnek akkor van megoldása, ha a diszkrimináns legalább 0. A 4.1-es emelt videóban láttad, hogy pozitív x-re ez legalább 2.',
        show: jegyzet(`y = x + ${tort('1', 'x')}:  ${N('x')} − yx + 1 = 0,  ${N('y')} − 4 ≥ 0  ⟶  R = ]−∞; −2] ∪ [2; ∞[`) },
    ] },
    // 13
    { kicker: 'Modell', title: 'Függvény szöveges feltételekből', steps: [
      { say: 'Egy téglalap kerülete 20 centiméter. Írd fel a területét az egyik oldal hosszának függvényében! Ha az egyik oldal x, a másik 10 mínusz x.',
        show: [GR('t', TEGLA, 'a T(x) = x(10 − x) parabolaív', 580), sor('blue', '1', 'oldalak: x és 10 − x      T(x) = x(10 − x)')] },
      { say: 'Az értelmezési tartományt a szöveg adja: mindkét oldal pozitív, tehát x 0 és 10 között van, a végpontok nélkül.', show: [cs('t', { mutat: ['f', 'u1+u2'] }), sor('purple', 'D', 'x &gt; 0  és  10 − x &gt; 0   ⟶   D<sub>T</sub> = ]0; 10[')] },
      { say: 'Az értékkészlethez teljes négyzet: 25 mínusz x mínusz 5 a négyzeten. A legnagyobb érték 25, a négyzetnél. A nullához tetszőlegesen közel kerül, de a nullát nem veszi fel.',
        show: [cs('t', { mutat: ['cs', 'h', 'ry'] }), sor('green', 'R', `T(x) = 25 − ${N('(x − 5)')}   ⟶   R<sub>T</sub> = ]0; 25]`)] },
      { say: 'A szöveges feladatban az értelmezési tartomány a szövegből jön. A képlet a valós számokon is értelmes lenne, de a téglalap oldala nem lehet negatív.', show: jegyzet('Szöveges modellnél az értelmezési tartományt a szöveg adja, nem a képlet!') },
    ] },
    // 14
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Két feladat: egy értelmezési tartomány és egy értékkészlet. Állítsd meg a videót, és próbáld meg!',
        show: [telj({ t: 'feladat', n: 0, szint: 3, html: `a)  Add meg az  f(x) = ${tort('√(4 − x)', 'lg(x + 2)')}  függvény legbővebb értelmezési tartományát!\nb)  Add meg a  g: [−3; 1] → ℝ,  g(x) = ${N('x')} + 4x + 7  függvény értékkészletét!` }), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben: a gyök miatt x legfeljebb 4, a logaritmus miatt x nagyobb mínusz 2-nél, és a nevező miatt x plusz 2 nem 1, vagyis x nem mínusz 1.', show: sor('blue', 'a', 'x ≤ 4,   x &gt; −2,   x + 2 ≠ 1 ⟶ x ≠ −1      ' + `${D} = ]−2; −1[ ∪ ]−1; 4]`) },
      { say: 'A b) részben teljes négyzet: x plusz 2 a négyzeten, plusz 3. A csúcs, a mínusz 2, benne van az intervallumban: ott 3 a legkisebb érték.', show: sor('purple', 'b', `g(x) = ${N('(x + 2)')} + 3:   g(−2) = 3  (csúcs)`) },
      { say: 'A végpontok: g mínusz 3 egyenlő 4, g 1 egyenlő 12. A legnagyobb a 12. Az értékkészlet 3-tól 12-ig.', show: sor('green', 'b', 'g(−3) = 4,   g(1) = 12   ⟶   R<sub>g</sub> = [3; 12]') },
      { say: 'Ha az a) részben a mínusz 1 nem esett ki, a nevezőben álló logaritmus csapdájába estél.', show: jegyzet('lg(x + 2) = 0, ha x + 2 = 1: a −1-et ki kell zárni!') },
    ] },
    // 15
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Összetett képletnél minden kikötést felírsz, és a közös részt veszed, számegyenesen.', show: sor('blue', '1', 'összes kikötés ⟶ közös számegyenes ⟶ metszet') },
      { say: 'Nevezőben a logaritmus argumentuma nem 1, a változó alap pozitív és nem 1.', show: sor('purple', '2', 'nevezőben log: A(x) ≠ 1;   változó alap: a(x) &gt; 0,  a(x) ≠ 1') },
      { say: 'Paraméteresnél a parabola mindenhol pozitív, ha felfelé nyílik és a diszkrimináns negatív.', show: sor('green', '3', 'minden x-re pozitív:  a &gt; 0  és  D &lt; 0') },
      { say: 'Két függvény egyenlő, ha az értelmezési tartomány és a hozzárendelés is egyezik. Az értékkészlet: teljes négyzet, becslés, vagy x kifejezése.', show: sor('amber', '4', 'értékkészlet: teljes négyzet,  láncbecslés,  x kifejezése') },
      { say: 'A következő videóban emelt szintű feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
