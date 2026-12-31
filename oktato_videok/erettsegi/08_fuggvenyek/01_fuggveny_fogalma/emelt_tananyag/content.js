// Érettségi · 8. Függvények · 8.1 A függvény fogalma, értelmezési tartomány, értékkészlet · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/08-fuggvenyek/01-fuggveny-fogalma (theory.tsx: emelt szakaszok, examples.tsx)
// Párja: ../emelt_feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21.
// A 6.4 (√(x² − 3x − 10), √(12 + x − x²), x² − x − 12) és a 4.1 E (x + 1/x ≥ 2) példáit nem ismétli, csak visszautal.
const { sor, kiemelt, jegyzet, eredmeny, valasz, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../grafikon');
const K = require('../abrak81');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const XI = (i) => `x<sub>${i}</sub>`;
const rel = (bal, jel, jobb, muv, o) => lev(bal, jobb, muv, { jel, ...o });   // levezetéssor más relációval: ≥, ≤, &lt;, &gt;, ≠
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
      { say: 'Nézzük a receptet egy példán: gyök alatt x plusz 2, per természetes alapú logaritmus 5 mínusz x. Három kikötés van! Írjuk fel, és oldjuk meg őket egyenként!', show: sor('blue', '❓', `f(x) = ${tort('√(x + 2)', 'ln(5 − x)')}`) },
      { say: 'Az első: a gyök miatt x plusz 2 legalább 0. Kivonok 2-t: x legalább mínusz 2.', show: [rel('x + 2', '≥', '0', '− 2          (gyök)'), rel('x', '≥', '−2')] },
      { say: 'A második: a logaritmus miatt 5 mínusz x pozitív. Hozzáadok x-et: 5 nagyobb x-nél, vagyis x kisebb 5-nél.', show: [rel('5 − x', '&gt;', '0', '+ x          (logaritmus)', { uj: true }), rel('5', '&gt;', 'x')] },
      { say: 'A harmadik a rejtett csapda: a nevező nem lehet nulla. A nulla az 1 logaritmusa, ezért 5 mínusz x nem lehet 1.', show: [rel('ln(5 − x)', '≠', '0', '0 = ln 1          (nevező)', { uj: true }), rel('5 − x', '≠', '1', '+ x,  − 1')] },
      { say: 'Hozzáadok x-et, és kivonok 1-et: 4 nem egyenlő x-szel. A 4-et ki kell venni!', show: rel('4', '≠', 'x') },
    ] },
    // 4
    { kicker: 'Összetett képlet', title: 'A kikötések közös része', steps: [
      { say: 'Ábrázoljuk a három feltételt egy közös számegyenesen! A gyök miatt x legalább mínusz 2: a mínusz 2 benne van, teli karika.', show: [sor('blue', '•', 'x ≥ −2,      x &lt; 5,      x ≠ 4'), VONAL('a', -3, 6, [-2, 4, 5]), { t: 'do', id: 'a', szakasz: [{ a: -2, b: null, za: true, tone: 'blue', szint: 2, nev: 'gyök' }], delay: 1.5 }] },
      { say: 'A logaritmus miatt x kisebb 5-nél: az 5-nél üres karika.', show: { t: 'do', id: 'a', szakasz: [{ a: null, b: 5, zb: false, tone: 'purple', szint: 1, nev: 'ln' }] } },
      { say: 'A közös rész: mínusz 2-től 5-ig, a 4 nélkül.', show: [{ t: 'do', id: 'a', seged: [-2, 4, 5], szakasz: [{ a: -2, b: 4, za: true, zb: false, tone: 'green', szint: 0 }, { a: 4, b: 5, za: false, zb: false, tone: 'green', szint: 0 }] },
        valasz(`${D} = [−2; 4[ ∪ ]4; 5[`)] },
    ] },
    // 5
    { kicker: 'Logaritmus', title: 'Logaritmus a nevezőben és az alapban', steps: [
      { say: 'Ha logaritmus áll a nevezőben, két feltétel kell: az argumentum pozitív, és nem egyenlő 1-gyel, mert a logaritmus 1 az nulla.', show: kiemelt('amber', 'Nevezőben logaritmus', `${tort('…', 'log<sub>a</sub> A(x)')}   ⟶   A(x) &gt; 0   <b>és</b>   A(x) ≠ 1`) },
      { say: 'Ha változó van a logaritmus alapjában, három feltétel kell: az alap pozitív, az alap nem 1, és az argumentum pozitív.', show: kiemelt('purple', 'Változó alap', 'log<sub>a(x)</sub> b(x)   ⟶   a(x) &gt; 0,   a(x) ≠ 1,   b(x) &gt; 0') },
      { say: 'Ezeket a feltételeket felejtik el a legtöbben: az emelt útmutató külön pontot ad rájuk.', show: jegyzet('Az alap ≠ 1 és a nevezőben lévő log ≠ 0 feltétel a leggyakrabban elfelejtett kikötés!') },
    ] },
    // 6
    { kicker: 'Logaritmus', title: 'Példa: változó alapú logaritmus', steps: [
      { say: 'Példa: x mínusz 1 alapú logaritmus 6 mínusz x. Az alap pozitív: x mínusz 1 nagyobb 0-nál. Hozzáadok 1-et: x nagyobb 1-nél.', show: [sor('blue', '❓', 'g(x) = log<sub>x − 1</sub>(6 − x)'), rel('x − 1', '&gt;', '0', '+ 1          (az alap pozitív)'), rel('x', '&gt;', '1')] },
      { say: 'Az alap nem 1: x mínusz 1 nem lehet 1. Hozzáadok 1-et: x nem lehet 2.', show: [rel('x − 1', '≠', '1', '+ 1          (az alap nem 1)', { uj: true }), rel('x', '≠', '2')] },
      { say: 'Az argumentum pozitív: 6 mínusz x nagyobb 0-nál. Hozzáadok x-et: 6 nagyobb x-nél, vagyis x kisebb 6-nál.', show: [rel('6 − x', '&gt;', '0', '+ x          (az argumentum pozitív)', { uj: true }), rel('6', '&gt;', 'x')] },
      { say: 'A közös rész: 1-től 6-ig, a 2 nélkül.', show: valasz('D<sub>g</sub> = ]1; 2[ ∪ ]2; 6[') },
      { say: 'Ellenőrzés: x egyenlő 3-nál az alap 2, az argumentum 3, ez értelmes. x egyenlő 2-nél az alap 1 lenne: nincs értelme.', show: ELL('x = 3: log<sub>2</sub> 3 ✓      x = 2: log<sub>1</sub> 4 ✗') },
    ] },
    // 7
    { kicker: 'Másodfokú kikötés', title: 'Másodfokú kifejezés a kikötésben', steps: [
      { say: 'Ha a gyök vagy a logaritmus alatt másodfokú kifejezés áll, a kikötés egy másodfokú egyenlőtlenség. Ezt a 6.4-es videóban tanultad.', show: sor('blue', '❓', `h(x) = √(x + 6) + lg(${N('x')} + 2x − 8)`) },
      { say: 'A gyök miatt x plusz 6 legalább 0. Kivonok 6-ot: x legalább mínusz 6.', show: [rel('x + 6', '≥', '0', '− 6          (gyök)'), rel('x', '≥', '−6')] },
      { say: 'A logaritmus miatt x négyzet plusz 2x mínusz 8 pozitív. Először a zérushelyek kellenek, ezért egyenletet írok: x négyzet plusz 2x mínusz 8 egyenlő nulla.', show: [rel(`${N('x')} + 2x − 8`, '&gt;', '0', 'zérushelyek?          (logaritmus)', { uj: true }), lev(`${N('x')} + 2x − 8`, '0')] },
      { say: 'Megoldóképlet: mínusz 2 plusz-mínusz gyök alatt 4 plusz 32, per 2. A gyök alatt 36, a gyöke 6.', show: [lev('x<sub>1,2</sub>', tort('−2 ± √(4 + 32)', '2')), lev('x<sub>1,2</sub>', tort('−2 ± 6', '2'))] },
      { say: 'A gyökök 2 és mínusz 4. A parabola felfelé nyílik, tehát a gyökökön kívül pozitív: x kisebb mínusz 4-nél, vagy x nagyobb 2-nél.', show: [lev(XI(1), '2'), lev(XI(2), '−4'), sor('purple', '∪', 'felfelé nyíló parabola, a gyökökön kívül pozitív:   x &lt; −4   vagy   x &gt; 2')] },
    ] },
    // 8
    { kicker: 'Másodfokú kikötés', title: 'Másodfokú kikötés: a közös rész', steps: [
      { say: 'Jöjjön a közös számegyenes! A gyök miatt x legalább mínusz 6.', show: [sor('blue', '•', 'x ≥ −6      és      (x &lt; −4   vagy   x &gt; 2)'), VONAL('b', -8, 5, [-6, -4, 2]), { t: 'do', id: 'b', szakasz: [{ a: -6, b: null, za: true, tone: 'blue', szint: 2, nev: 'gyök' }], delay: 1.5 }] },
      { say: 'A logaritmus miatt x kisebb mínusz 4-nél, vagy nagyobb 2-nél.', show: { t: 'do', id: 'b', szakasz: [{ a: null, b: -4, zb: false, tone: 'purple', szint: 1, nev: 'lg' }, { a: 2, b: null, za: false, tone: 'purple', szint: 1 }] } },
      { say: 'A közös rész két darab: mínusz 6-tól mínusz 4-ig, és 2-től végtelenig.', show: [{ t: 'do', id: 'b', seged: [-6, -4, 2], szakasz: [{ a: -6, b: -4, za: true, zb: false, tone: 'green', szint: 0 }, { a: 2, b: null, za: false, tone: 'green', szint: 0 }] },
        valasz('D<sub>h</sub> = [−6; −4[ ∪ ]2; ∞[')] },
      { say: 'Ellenőrzés egy-egy próbaszámmal: mínusz 5-nél gyök 1 és lg 7, értelmes. 0-nál lg mínusz 8 lenne: nincs értelme. Jó a kizárás.', show: ELL('h(−5) = √1 + lg 7 ✓      h(0) = √6 + lg(−8) ✗') },
    ] },
    // 9
    { kicker: 'Paraméter', title: 'Mikor értelmezett minden valós számra?', steps: [
      { say: 'Mely p valós számokra értelmezett az 1 per gyök alatt x négyzet plusz 2px plusz 9 függvény minden valós x-re?', show: sor('blue', '❓', `k(x) = ${tort('1', `√(${N('x')} + 2px + 9)`)}      minden x ∈ ℝ-re?`) },
      { say: 'A gyök a nevezőben van, ezért a gyök alatt minden x-re szigorúan pozitív szám kell.', show: KIK(`${N('x')} + 2px + 9 &gt; 0   minden valós x-re`, '1') },
      { say: 'A felfelé nyíló parabola pontosan akkor van mindenhol az x tengely fölött, ha nincs zérushelye, vagyis a diszkrimináns negatív.', show: sor('purple', '2', 'felfelé nyíló parabola mindenhol pozitív  ⟺  nincs gyöke  ⟺  D &lt; 0') },
      { say: 'A diszkrimináns: 2p a négyzeten mínusz 4-szer 1-szer 9, vagyis 4p négyzet mínusz 36. Ez legyen negatív!', show: [lev('D', `${N('(2p)')} − 4 · 1 · 9`), lev('', `4${N('p')} − 36`), rel(`4${N('p')} − 36`, '&lt;', '0', '+ 36', { uj: true })] },
      { say: 'Hozzáadok 36-ot: 4p négyzet kisebb 36-nál. Osztok 4-gyel: p négyzet kisebb 9-nél.', show: [rel(`4${N('p')}`, '&lt;', '36', ': 4'), rel(N('p'), '&lt;', '9', '√   (p² gyöke |p|)'), ] },
      { say: 'Gyököt vonok: p abszolút értéke kisebb 3-nál. A válasz: p mínusz 3 és 3 között van, a végpontok nélkül.', show: [rel('|p|', '&lt;', '3'), valasz('−3 &lt; p &lt; 3')] },
    ] },
    // 10
    { kicker: 'Paraméter', title: 'Minden valós számra: az esetek', steps: [
      { say: 'Hasonlítsuk össze az eseteket! Ha csak egy négyzetgyök van, és nem a nevezőben, akkor a nulla is megengedett. Ilyenkor a diszkrimináns lehet nulla is, és a végpontok is jók.', show: sor('blue', '1', '√A(x):   A(x) ≥ 0 minden x-re   ⟶   D ≤ 0') },
      { say: 'Ha a gyök a nevezőben van, vagy logaritmusról van szó, akkor szigorúan pozitív kell: a diszkrimináns negatív.', show: sor('purple', '2', `${tort('1', '√A(x)')}   vagy   lg A(x):   A(x) &gt; 0 minden x-re   ⟶   D &lt; 0`) },
      { say: 'Mindkettőhöz felfelé nyíló parabola kell. És ha az x négyzet együtthatója is paraméter, a nullát külön kell megnézni!', show: [sor('green', '3', 'mindkettőhöz:   a &gt; 0   (felfelé nyíló parabola)'), jegyzet('Ha a főegyüttható is paraméter: az a = 0 külön eset!')] },
    ] },
    // 11
    { kicker: 'Trigonometria', title: 'Kikötés trigonometrikus függvénynél', steps: [
      { say: 'Röviden a trigonometrikus kikötésekről, ezeket a trigonometria témakörében részletesen is látod. A tangens ott nincs értelmezve, ahol a koszinusz nulla.', show: sor('blue', '1', 'tg A(x):   A(x) ≠ π/2 + kπ,   k ∈ ℤ') },
      { say: 'Példa: tangens 2x. A 2x nem lehet pí per 2 plusz k pí. Osztok 2-vel. Az egészet, a k pí-t is el kell osztani: x nem lehet pí per 4 plusz k-szor pí per 2.', show: [sor('purple', '2', 'tg(2x)'), rel('2x', '≠', 'π/2 + kπ', ': 2      (minden tagot!)'), rel('x', '≠', 'π/4 + k · π/2', 'k ∈ ℤ')] },
      { say: 'Az 1 per szinusz x ott nincs értelmezve, ahol a szinusz nulla: x nem lehet k pí.', show: sor('green', '3', '1 / sin x:   x ≠ kπ,   k ∈ ℤ') },
      { say: 'Mindig írd ki, hogy k egész szám, és radiánban dolgozz! Ezért is pont jár.', show: jegyzet('A „k ∈ ℤ” kiírása kötelező, és a végeredmény radiánban!') },
    ] },
    // 12
    { kicker: 'Egyenlőség', title: 'Mikor egyenlő két függvény?', steps: [
      { say: 'Két függvény akkor egyenlő, ha két dolog teljesül: ugyanaz az értelmezési tartományuk, és minden helyen ugyanazt az értéket adják.',
        show: [GR('e', LYUK, 'az x + 1 egyenes, lyukkal az (1; 2) pontban', 560), kiemelt('purple', 'Két függvény egyenlő, ha', `${D} = D<sub>g</sub>   <b>és</b>   f(x) = g(x) minden x ∈ ${D}-re`)] },
      { say: 'Az x négyzet mínusz 1 per x mínusz 1 egyszerűsítve x plusz 1. A grafikonjuk mégsem ugyanaz: az elsőnél x nem lehet 1.', show: [cs('e', { mutat: ['f'] }), sor('blue', '1', `${tort(`${N('x')} − 1`, 'x − 1')} = x + 1,  de csak ha x ≠ 1`)] },
      { say: 'Az első függvény grafikonján lyuk van az 1; 2 pontban. A két függvény nem egyenlő.', show: [cs('e', { mutat: ['l'] }), sor('red', '✗', 'a grafikonon lyuk van: (1; 2) ⟶ nem egyenlők')] },
      { say: 'Ugyanígy nem egyenlő az lg x négyzet és a 2 lg x. Az első minden nem nulla számra értelmezett, a második csak pozitívra.', show: sor('purple', '2', `lg ${N('x')}: x ≠ 0;      2 lg x: x &gt; 0   ⟶   nem egyenlők`) },
      { say: 'A gyök alatt x négyzet viszont minden valós számra egyenlő x abszolút értékével. Ez a két függvény egyenlő!', show: sor('green', '3', `√${N('x')} = |x|   minden x ∈ ℝ-re   ⟶   egyenlők`) },
      { say: 'Ha egy függvényt csak az értelmezési tartománya egy részén nézünk, az a szűkítés. Ez új függvény: más az értelmezési tartománya, és az értékkészlete is változhat.', show: jegyzet('Szűkítés: kisebb értelmezési tartomány ⟶ új függvény, az értékkészlet is változhat.') },
    ] },
    // 13
    { kicker: 'Értékkészlet', title: 'Értékkészlet teljes négyzettel', steps: [
      { say: 'Most jön az értékkészlet algebrai úton. Másodfokú függvénynél a teljes négyzet a kulcs. Legyen f x egyenlő mínusz 2x négyzet plusz 8x mínusz 3.', show: sor('blue', '❓', `f(x) = −2${N('x')} + 8x − 3`) },
      { say: 'Az első két tagból kiemelem a mínusz 2-t: a zárójelben x négyzet mínusz 4x marad. Ez x mínusz 2 a négyzeten, mínusz 4.', show: [lev('f(x)', `−2(${N('x')} − 4x) − 3`, 'teljes négyzet'), lev('', `−2[${N('(x − 2)')} − 4] − 3`, 'zárójelbontás')] },
      { say: 'Felbontom a szögletes zárójelet: mínusz 2-szer mínusz 4 az plusz 8. Plusz 8 mínusz 3 az 5. Tehát f x egyenlő mínusz 2-szer x mínusz 2 a négyzeten, plusz 5.', show: lev('', `−2${N('(x − 2)')} + 5`) },
      { say: 'A négyzet legalább 0. Szorzok mínusz 2-vel, ezért a jel megfordul: legfeljebb 0. Hozzáadok 5-öt: f x legfeljebb 5. Az 5-öt x egyenlő 2-nél fel is veszi.', show: [rel(N('(x − 2)'), '≥', '0', '· (−2),  a jel megfordul', { uj: true }), rel(`−2${N('(x − 2)')}`, '≤', '0', '+ 5'), rel('f(x)', '≤', '5', 'f(2) = 5, tehát felveszi')] },
      { say: 'Az értékkészlet mínusz végtelentől 5-ig.', show: valasz(`${R} = ]−∞; 5]`) },
      { say: 'Ha csak a 0-tól 3-ig tartó intervallumon nézzük: a 2 benne van, ott a maximum 5. A végpontok: f 0 mínusz 3, f 3 egyenlő 3. A legkisebb a mínusz 3.', show: sor('green', '•', 'a [0; 3] intervallumon:  f(0) = −3,  f(2) = 5,  f(3) = 3   ⟶   R = [−3; 5]') },
      { say: 'Intervallumon mindig nézd meg, benne van-e a csúcs. Ha igen, ott a szélsőérték, a másikat a végpontokban keresd.', show: jegyzet('Intervallumon: csúcs (ha benne van) + mindkét végpont!') },
    ] },
    // 14
    { kicker: 'Értékkészlet', title: 'Értékkészlet becsléssel', steps: [
      { say: 'Második módszer: indulj ki egy ismert korlátból, és lépésenként építsd fel a függvényt! A gyök sosem negatív.', show: kiemelt('purple', 'Láncmódszer', 'ismert korlát (√ ≥ 0,  2<sup>x</sup> &gt; 0,  −1 ≤ sin x ≤ 1)  ⟶  lépésenként a függvényig') },
      { say: 'f x egyenlő 3 mínusz gyök alatt x plusz 1. A gyök legalább 0. Mínusz 1-gyel szorzok, a jel megfordul: legfeljebb 0. Hozzáadok 3-at: f x legfeljebb 3.', show: [sor('blue', '1', 'f(x) = 3 − √(x + 1)'), rel('√(x + 1)', '≥', '0', '· (−1),  a jel megfordul'), rel('−√(x + 1)', '≤', '0', '+ 3'), rel('f(x)', '≤', '3', `${R} = ]−∞; 3]`)] },
      { say: 'g x egyenlő 2 az x-ediken plusz 1. A 2 az x-ediken minden pozitív számot felvesz, de nullát soha. Hozzáadok 1-et: g x minden 1-nél nagyobb számot felvesz.', show: [sor('green', '2', 'g(x) = 2<sup>x</sup> + 1'), rel('2<sup>x</sup>', '&gt;', '0', '+ 1', { tone: 'green' }), rel('g(x)', '&gt;', '1', 'R<sub>g</sub> = ]1; ∞[', { tone: 'green' })] },
    ] },
    // 15
    { kicker: 'Értékkészlet', title: 'Becslés törtnél', steps: [
      { say: 'h x egyenlő 5 per x négyzet plusz 1. A nevező legalább 1, ezért a tört pozitív, és legfeljebb 5. Az 5-öt x egyenlő 0-nál felveszi, a nullát soha.', show: [sor('purple', '3', `h(x) = ${tort('5', `${N('x')} + 1`)}`), rel(`${N('x')} + 1`, '≥', '1', '5-öt osztjuk vele', { tone: 'purple' }), rel(tort('5', `${N('x')} + 1`), '≤', '5', 'h(0) = 5, tehát felveszi', { tone: 'purple' }), rel(tort('5', `${N('x')} + 1`), '&gt;', '0', 'R<sub>h</sub> = ]0; 5]', { tone: 'purple' })] },
      { say: 'Vigyázz: a becslés csak felső vagy alsó korlátot ad. Azt is meg kell mutatni, hogy a köztes értékeket tényleg felveszi.', show: jegyzet('A korlát még nem elég: a határt felveszi-e, és a köztes értékeket is?') },
    ] },
    // 16
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: x kifejezése', steps: [
      { say: 'És itt a videó eleji kérdés! Melyik számot nem veszi fel a 2x plusz 1 per x mínusz 3? A harmadik módszer: az y benne van az értékkészletben, ha az f x egyenlő y egyenletnek van megoldása.', show: sor('blue', '❓', `y = ${tort('2x + 1', 'x − 3')}   ⟶   mely y-ra van megoldás?`) },
      { say: 'Szorzok x mínusz 3-mal, és felbontom a zárójelet: xy mínusz 3y egyenlő 2x plusz 1.', show: [lev(tort('2x + 1', 'x − 3'), 'y', '· (x − 3)'), lev('2x + 1', 'y(x − 3)', 'zárójelbontás'), lev('2x + 1', 'xy − 3y', '− 2x,  + 3y')] },
      { say: 'Az x-es tagokat egy oldalra rendezem: kivonok 2x-et, és hozzáadok 3y-t. 3y plusz 1 egyenlő xy mínusz 2x. Kiemelem az x-et: 3y plusz 1 egyenlő x-szer y mínusz 2.', show: [lev('3y + 1', 'xy − 2x', 'x kiemelése'), lev('3y + 1', 'x(y − 2)', ': (y − 2),  ha y ≠ 2')] },
      { say: 'Ha y nem 2, el tudok osztani: x egyenlő 3y plusz 1 per y mínusz 2.', show: lev(tort('3y + 1', 'y − 2'), 'x') },
    ] },
    // 17
    { kicker: 'A fejtörő', title: 'A kimaradó érték', steps: [
      { say: 'És mi van, ha y egyenlő 2? Visszaírom a 3y plusz 1 egyenlő x-szer y mínusz 2 egyenletbe: a bal oldal 7, a jobb oldal nulla. Ez ellentmondás, nincs megoldás.', show: [lev('3y + 1', 'x(y − 2)', 'y = 2', { tone: 'red' }), rel('7', '≠', '0', 'nincs megoldás', { tone: 'red' })] },
      { say: 'Még azt kell megnézni, hogy a kapott x nem a tiltott 3-e. Tegyük fel, hogy 3y plusz 1 per y mínusz 2 egyenlő 3! Szorzok y mínusz 2-vel: 3y plusz 1 egyenlő 3y mínusz 6. Kivonok 3y-t: 1 egyenlő mínusz 6 lenne, ez lehetetlen.', show: [sor('green', '✓', 'Ellenőrzés: lehet-e a kapott x a tiltott 3?'), lev(tort('3y + 1', 'y − 2'), '3', '· (y − 2)', { tone: 'green' }), lev('3y + 1', '3y − 6', '− 3y', { tone: 'green' }), rel('1', '≠', '−6', 'x sosem 3', { tone: 'green' })] },
      { say: 'Tehát a függvény a 2-t soha nem veszi fel, minden mást igen. A gyors szabály: ilyen tört esetén a két x-es együttható hányadosa a kimaradó érték.', show: valasz(`${R} = ℝ \\ {2}      (a kimaradó érték: 2 : 1 = 2)`) },
      { say: 'Ugyanígy kapod az x plusz 1 per x értékkészletét: az x négyzet mínusz yx plusz 1 egyenletnek akkor van megoldása, ha a diszkrimináns legalább 0. A 4.1-es emelt videóban láttad, hogy pozitív x-re ez legalább 2.',
        show: jegyzet(`y = x + ${tort('1', 'x')}:  ${N('x')} − yx + 1 = 0,  ${N('y')} − 4 ≥ 0  ⟶  R = ]−∞; −2] ∪ [2; ∞[`) },
    ] },
    // 18
    { kicker: 'Modell', title: 'Függvény szöveges feltételekből', steps: [
      { say: 'Egy téglalap kerülete 20 centiméter. Írd fel a területét az egyik oldal hosszának függvényében! Ha az egyik oldal x, a másik 10 mínusz x.',
        show: [GR('t', TEGLA, 'a T(x) = x(10 − x) parabolaív', 580), sor('blue', '•', 'oldalak: x és 10 − x      T(x) = x(10 − x)')] },
      { say: 'Az értelmezési tartományt a szöveg adja: mindkét oldal pozitív. x nagyobb 0-nál, és 10 mínusz x is nagyobb 0-nál, vagyis x kisebb 10-nél. Tehát x 0 és 10 között van, a végpontok nélkül.', show: [cs('t', { mutat: ['f', 'u1+u2'] }), rel('10 − x', '&gt;', '0', '+ x      (x &gt; 0 is kell)'), rel('10', '&gt;', 'x', 'D<sub>T</sub> = ]0; 10[')] },
      { say: 'Az értékkészlethez teljes négyzet kell. Felbontom a zárójelet: 10x mínusz x négyzet. Ez 25 mínusz x mínusz 5 a négyzeten.', show: [lev('T(x)', `10x − ${N('x')}`, 'teljes négyzet', { uj: true }), lev('', `25 − ${N('(x − 5)')}`)] },
      { say: 'A legnagyobb érték 25, az x egyenlő 5-nél, vagyis a négyzetnél. A nullához tetszőlegesen közel kerül, de a nullát nem veszi fel.', show: [cs('t', { mutat: ['cs', 'h', 'ry'] }), sor('green', 'R', 'R<sub>T</sub> = ]0; 25]')] },
      { say: 'A szöveges feladatban az értelmezési tartomány a szövegből jön. A képlet a valós számokon is értelmes lenne, de a téglalap oldala nem lehet negatív.', show: jegyzet('Szöveges modellnél az értelmezési tartományt a szöveg adja, nem a képlet!') },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Két feladat: egy értelmezési tartomány és egy értékkészlet. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 3, html: `a)  Add meg az  f(x) = ${tort('√(4 − x)', 'lg(x + 2)')}  függvény legbővebb értelmezési tartományát!\nb)  Add meg a  g: [−3; 1] → ℝ,  g(x) = ${N('x')} + 4x + 7  függvény értékkészletét!` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben három kikötés van. A gyök miatt 4 mínusz x legalább 0. Hozzáadok x-et: 4 legalább x, vagyis x legfeljebb 4. A logaritmus miatt x plusz 2 pozitív. Kivonok 2-t: x nagyobb mínusz 2-nél.', show: [rel('4 − x', '≥', '0', '+ x          (gyök)'), rel('4', '≥', 'x'), rel('x + 2', '&gt;', '0', '− 2          (logaritmus)', { uj: true }), rel('x', '&gt;', '−2')] },
      { say: 'És a nevező miatt lg x plusz 2 nem nulla, tehát x plusz 2 nem 1. Kivonok 2-t: x nem lehet mínusz 1. Ha a mínusz 1 nálad nem esett ki, a nevezőben álló logaritmus csapdájába estél.', show: [rel('x + 2', '≠', '1', '− 2          (nevező: lg 1 = 0)', { uj: true }), rel('x', '≠', '−1'), valasz(`a) ${D} = ]−2; −1[ ∪ ]−1; 4]`)] },
    ] },
    // 20
    { kicker: 'Gyakorlás', title: 'Most te jössz! – a b) megoldása', steps: [
      { say: 'A b) részben teljes négyzetté alakítok. x négyzet plusz 4x az x plusz 2 a négyzeten, mínusz 4. Mínusz 4 plusz 7 az 3. Tehát g x egyenlő x plusz 2 a négyzeten, plusz 3.', show: [lev('g(x)', `${N('x')} + 4x + 7`, 'teljes négyzet'), lev('', `${N('(x + 2)')} − 4 + 7`, 'összevonás'), lev('', `${N('(x + 2)')} + 3`)] },
      { say: 'A csúcs, a mínusz 2, benne van a mínusz 3-tól 1-ig tartó intervallumban: ott 3 a legkisebb érték.', show: sor('purple', '1', 'csúcs:   −2 ∈ [−3; 1],   g(−2) = 3   (legkisebb érték)') },
      { say: 'A végpontok: g mínusz 3 egyenlő 4, g 1 egyenlő 12. A legnagyobb a 12. Az értékkészlet 3-tól 12-ig.', show: [sor('green', '2', 'végpontok:   g(−3) = 4,   g(1) = 12   (legnagyobb érték)'), valasz('b) R<sub>g</sub> = [3; 12]')] },
      { say: 'A tipikus hiba: csak a két végpontot helyettesítik be, és 4-től 12-ig tartó intervallumot írnak. A csúcs miatt az érték 3-ig is lemegy!', show: jegyzet('Csak a végpontokból [4; 12] lenne: a csúcs kimaradt!') },
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Összetett képletnél minden kikötést felírsz, és a közös részt veszed, számegyenesen.', show: sor('blue', '1', 'összes kikötés ⟶ közös számegyenes ⟶ metszet') },
      { say: 'Nevezőben a logaritmus argumentuma nem 1, a változó alap pozitív és nem 1.', show: sor('purple', '2', 'nevezőben log: A(x) ≠ 1;   változó alap: a(x) &gt; 0,  a(x) ≠ 1') },
      { say: 'Paraméteresnél a parabola mindenhol pozitív, ha felfelé nyílik és a diszkrimináns negatív.', show: sor('green', '3', 'minden x-re pozitív:  a &gt; 0  és  D &lt; 0') },
      { say: 'Két függvény egyenlő, ha az értelmezési tartomány és a hozzárendelés is egyezik. Az értékkészlet: teljes négyzet, becslés, vagy x kifejezése.', show: sor('amber', '4', 'értékkészlet: teljes négyzet,  láncbecslés,  x kifejezése') },
      { say: 'A következő videóban emelt szintű feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
