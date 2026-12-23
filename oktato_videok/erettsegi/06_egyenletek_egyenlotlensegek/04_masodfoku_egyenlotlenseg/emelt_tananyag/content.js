// Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek · 6.4 Másodfokú egyenlőtlenségek · EMELT TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/06-egyenletek-egyenlotlensegek/04-masodfoku-egyenlotlenseg (theory.tsx: 8–11. szakasz, examples.tsx)
// Párja: ../emelt_feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
// Az előjeltáblázat és a parabolavázlat saját svg: ../abrak64.js (elojel, parabola). A középszintű videó példáit nem ismétli.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { parabola, elojel, oszlopok } = require('../abrak64');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const T = tort;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 300, axisY: 220, padL: 230, koz: 70, big, ...o });
const TABLA = (id, o, leiras, w) => ({ ...A.abra(id, elojel({ sz: w, ...o }), leiras), w });
const PAR = (id, o, leiras) => ({ ...A.abra(id, parabola({ sz: 600, ...o }), leiras), bal: true, w: 620 });

module.exports = {
  id: 'erettsegi_6_4_emelt_masodfoku_egyenlotlenseg',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Másodfokú egyenlőtlenségek – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az emelt szintű videó a másodfokú egyenlőtlenségekről. A parabolamódszert már ismered, most továbblépünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Melyek azok a számok, amelyek nagyobbak a saját reciprokuknál? A 2 jó, hiszen a reciproka fél. De mi a helyzet a negatív számokkal?',
      show: [{ t: 'iras', text: 'x > 1/x', at: 0.2 }, { t: 'iras', text: '2 > 1/2 ✓', at: 0.5 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A választ a videóban megkapod, és lesz benne meglepetés.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: törtes egyenlőtlenség előjeltáblázattal, szorzatalak páros kitevővel, egyenlőtlenségrendszer, és paraméteres feladat.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Törtes egyenlőtlenség', szo: 'törtes' },
        { html: 'Szorzatalak, páros kitevő', szo: 'szorzatalak' },
        { html: 'Egyenlőtlenségrendszer', szo: 'egyenlőtlenségrendszer' },
        { html: 'Paraméteres feladat', szo: 'paraméteres' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek · 6.4', title: 'Másodfokú egyenlőtlenségek – emelt szint', steps: [] },
    // 2
    { kicker: 'Az emelt érettségin', title: 'Hol jön elő emelt szinten?', steps: [
      { say: 'Emelt szinten a másodfokú egyenlőtlenség ritkán áll egyedül. Szinte mindig egy nagyobb feladat része.', show: kiemelt('purple', 'Egy nagyobb feladat része', 'Gyakran 3–6 pontos részfeladat, vagy egy 16 pontos feladat gerince.') },
      { say: 'Jöhet törtes alakban, ahol az ismeretlen a nevezőben is ott van.', show: sor('blue', '1', `törtes: ${T('2x − 1', 'x + 2')} ≥ 1`) },
      { say: 'Jöhet egyenlőtlenségrendszerként, amikor két feltételnek egyszerre kell teljesülnie.', show: sor('green', '2', `rendszer: ${N('x')} − x − 12 ≤ 0   és   ${N('x')} − 4 &gt; 0`) },
      { say: 'És jöhet paraméterrel: mely m értékekre igaz minden x-re?', show: sor('amber', '3', `paraméteres: ${N('x')} − 2mx + m + 6 &gt; 0   minden x-re`) },
      { say: 'Sokszor egy szöveges feladat mélyén bújik meg: mikor nyereséges a termelés, vagy mekkora lehet egy valószínűség. Ezeket a feladatmegoldó videóban nézzük meg.', show: sor('purple', '4', 'szöveges: nyereségfüggvény, valószínűség, geometriai feltétel') },
    ] },
    // 3
    { kicker: 'Törtes egyenlőtlenség', title: 'Miért tilos beszorozni a nevezővel?', steps: [
      { say: 'Nézd ezt: 3 per x nagyobb, mint 1. Csábító, hogy beszorozzunk x-szel, és 3 nagyobb, mint x jöjjön ki.', show: sor('red', '?', `${T('3', 'x')} &gt; 1   | · x   ⟶   3 &gt; x ???`) },
      { say: 'Próbáljuk ki a mínusz 1-et! Az kisebb, mint 3. De 3 per mínusz 1 az mínusz 3, ami nem nagyobb 1-nél. A szorzás elrontotta.', show: sor('red', '✗', `x = −1:   ${T('3', '−1')} = −3 &gt; 1   hamis!`) },
      { say: 'A baj az, hogy az x előjelét nem ismerjük. Ha negatív, a jelnek meg kellene fordulnia, ha nulla, akkor nem is szorozhatunk vele.', show: kiemelt('red', 'Tilos!', 'Ismeretlent tartalmazó nevezővel <b>nem szorzunk</b>: nem tudjuk az előjelét.') },
      { say: 'A helyes út: nullára rendezünk, és közös nevezőre hozunk. 3 per x mínusz 1 nagyobb, mint nulla, vagyis 3 mínusz x per x nagyobb, mint nulla.', show: sor('green', '1', `${T('3', 'x')} − 1 &gt; 0   ⟶   ${T('3 − x', 'x')} &gt; 0`) },
      { say: 'Egy tört akkor pozitív, ha a számláló és a nevező azonos előjelű. Mindkettő pozitív: x nagyobb, mint nulla, és kisebb, mint 3. Mindkettő negatív nem lehet.', show: valasz('0 &lt; x &lt; 3') },
    ] },
    // 4
    { kicker: 'Törtes egyenlőtlenség', title: 'A módszer 4 lépése', steps: [
      { say: 'A törtes egyenlőtlenség receptje négy lépés. Első: kikötés. Hol nulla a nevező? Azok a számok soha nem lehetnek megoldások.', show: sor('blue', '1', '<b>Kikötés:</b>   a nevező ≠ 0') },
      { say: 'Második: rendezz nullára, és hozz közös nevezőre. A cél: egyetlen tört, és vele szemben a nulla.', show: sor('blue', '2', `<b>Nullára rendezés, közös nevező:</b>   ${T('P(x)', 'Q(x)')}  ?  0`) },
      { say: 'Harmadik: bontsd tényezőkre a számlálót és a nevezőt is, elsőfokú tényezőkre.', show: sor('purple', '3', '<b>Szorzattá alakítás:</b>   elsőfokú tényezők') },
      { say: 'Negyedik: előjeltáblázat. Minden tényező előjelét felírod a zérushelyek közötti szakaszokon, és ebből jön a tört előjele.', show: sor('green', '4', '<b>Előjeltáblázat:</b>   a tényezők előjeléből a tört előjele') },
      { say: 'Egy fontos szabály: a nevező gyöke soha nem tartozik a megoldáshoz, akkor sem, ha a jel nagyobb vagy egyenlő. Ott a tört nincs értelmezve.', show: jegyzet('A nevező gyöke <b>mindig</b> kimarad, ≥ és ≤ esetén is!') },
    ] },
    // 5
    { kicker: 'Törtes egyenlőtlenség', title: '1. példa: átalakítás', steps: [
      { say: 'Oldjuk meg: 2x mínusz 1 per x plusz 2 nagyobb vagy egyenlő 1.', show: sor('blue', '❓', `${T('2x − 1', 'x + 2')} ≥ 1`) },
      { say: 'Kikötés: a nevező nem lehet nulla, tehát x nem lehet mínusz 2.', show: sor('blue', '1', 'kikötés:   x ≠ −2') },
      { say: 'Nullára rendezek: kivonok 1-et. Az 1-et x plusz 2 per x plusz 2 alakban írom, így közös a nevező.', show: sor('purple', '2', `${T('2x − 1', 'x + 2')} − ${T('x + 2', 'x + 2')} ≥ 0`) },
      { say: 'A számlálóban 2x mínusz 1 mínusz x mínusz 2, az x mínusz 3. Vigyázz a zárójelre: a teljes x plusz 2-t vonom ki!', show: eredmeny(`${T('x − 3', 'x + 2')} ≥ 0`) },
      { say: 'A tipikus hiba: valaki x plusz 2-vel beszoroz, és 2x mínusz 1 nagyobb vagy egyenlő x plusz 2 jön ki. Ebből x nagyobb vagy egyenlő 3, és elvész az összes negatív megoldás!', show: jegyzet('Beszorzással x ≥ 3 jönne ki: elvész a fél megoldás!') },
    ] },
    // 6
    { kicker: 'Törtes egyenlőtlenség', title: '1. példa: az előjeltáblázat', steps: [
      { say: 'Most jön az előjeltáblázat. A zérushelyek: a számlálóé 3, a nevezőé mínusz 2. Ezek öt oszlopra bontják a számegyenest: három szakasz és két pont.',
        show: TABLA('e', { pontok: ['−2', '3'], sorok: [{ nev: 'x − 3', j: ['−', '−', '−', '0', '+'] }, { nev: 'x + 2', j: ['−', '0', '+', '+', '+'] }],
          ered: { nev: 'a tört', j: ['+', 'n.é.', '−', '0', '+'] } }, 'előjeltáblázat: x mínusz 3 és x plusz 2 előjele, és a hányadosuk', 1200) },
      { say: 'Oszloponként írjuk a jeleket. Mínusz 2 előtt mindkét tényező negatív. A mínusz 2-ben a nevező nulla. Közöttük az x mínusz 3 negatív, az x plusz 2 pozitív. A 3-ban a számláló nulla. Utána mindkettő pozitív.',
        show: cs('e', { mutat: oszlopok(5) }) },
      { say: 'A tört előjele a két jel hányadosa: mínusz per mínusz az plusz, mínusz per plusz az mínusz. A mínusz 2-ben nincs értelmezve, a 3-ban nulla.',
        show: cs('e', { mutat: ['en', ...oszlopok(5, 'e')] }) },
      { say: 'Nagyobb vagy egyenlő nullát keresünk: a két pozitív szakasz, és a 3, ahol nulla. A mínusz 2 kimarad!', show: cs('e', { szin: [['e0+e3+e4', 'zold']] }) },
      { say: 'A megoldás: x kisebb, mint mínusz 2, vagy x nagyobb vagy egyenlő 3.', show: valasz('x &lt; −2   vagy   x ≥ 3          ]−∞; −2[ ∪ [3; +∞[') },
      { say: 'Ellenőrzés az eredeti egyenlőtlenségben: a mínusz 3-nál mínusz 7 per mínusz 1, az 7, és ez nagyobb 1-nél. A 0-nál mínusz fél jön ki, és a 0 nincs is benne.',
        show: ELL(`x = −3 → ${T('−7', '−1')} = 7 ≥ 1 ✓      x = 0 → −0,5 ≥ 1 ✗ (nincs is benne)`) },
    ] },
    // 7
    { kicker: 'Törtes egyenlőtlenség', title: '2. példa: másodfokú számláló', steps: [
      { say: 'Egy nehezebb: x négyzet mínusz x mínusz 6, per x mínusz 1, kisebb, mint nulla. Ez már nullára van rendezve. Kikötés: x nem lehet 1.', show: sor('blue', '1', `${T(`${N('x')} − x − 6`, 'x − 1')} &lt; 0,      x ≠ 1`) },
      { say: 'A számlálót szorzattá alakítom: a gyökei mínusz 2 és 3, tehát x plusz 2-ször x mínusz 3.', show: sor('blue', '2', `${T('(x + 2)(x − 3)', 'x − 1')} &lt; 0`) },
      { say: 'Három tényező, három zérushely: mínusz 2, 1 és 3. Hét oszlop lesz.',
        show: TABLA('g', { pontok: ['−2', '1', '3'], sorok: [{ nev: 'x + 2', j: ['−', '0', '+', '+', '+', '+', '+'] }, { nev: 'x − 3', j: ['−', '−', '−', '−', '−', '0', '+'] }, { nev: 'x − 1', j: ['−', '−', '−', '0', '+', '+', '+'] }],
          ered: { nev: 'a tört', j: ['−', '0', '+', 'n.é.', '−', '0', '+'] } }, 'előjeltáblázat három tényezővel: x plusz 2, x mínusz 3, x mínusz 1', 1500) },
      { say: 'Oszloponként: a legbaloldalibb szakaszon mindhárom negatív. Ahogy jobbra lépünk, mindig egy tényező vált előjelet.', show: cs('g', { mutat: oszlopok(7) }) },
      { say: 'A tört előjele: három negatív szorzata negatív, aztán váltakozik. Az 1-ben nincs értelmezve.', show: cs('g', { mutat: ['en', ...oszlopok(7, 'e')] }) },
      { say: 'Kisebb, mint nulla: a két negatív szakasz. x kisebb, mint mínusz 2, vagy x 1 és 3 között. Ellenőrzés a 2-vel: 4 mínusz 2 mínusz 6 per 1, az mínusz 4, és az negatív.',
        show: [cs('g', { szin: [['e0+e4', 'zold']] }), valasz('x &lt; −2   vagy   1 &lt; x &lt; 3'), ELL('x = 2 → −4 &lt; 0 ✓')] },
    ] },
    // 8
    { kicker: 'Szorzatalak', title: 'Páros kitevő: nincs előjelváltás', steps: [
      { say: 'Az előjeltáblázat bármilyen szorzatra működik. Oldjuk meg: x mínusz 2 a négyzeten, szorozva x plusz 1-gyel, kisebb vagy egyenlő nulla.', show: sor('blue', '❓', `${N('(x − 2)')} · (x + 1) ≤ 0`) },
      { say: 'Az x mínusz 2 a négyzeten soha nem negatív. A 2-ben nulla, de ott nem vált előjelet: a parabola csak érinti a tengelyt.',
        show: TABLA('h', { pontok: ['−1', '2'], sorok: [{ nev: '(x − 2)²', j: ['+', '+', '+', '0', '+'] }, { nev: 'x + 1', j: ['−', '0', '+', '+', '+'] }],
          ered: { nev: 'a szorzat', j: ['−', '0', '+', '0', '+'] } }, 'előjeltáblázat: x mínusz 2 a négyzeten és x plusz 1 előjele, és a szorzatuk', 1200) },
      { say: 'Oszloponként felírom a jeleket, aztán a szorzat előjelét.', show: cs('h', { mutat: [...oszlopok(5), 'en', ...oszlopok(5, 'e')] }) },
      { say: 'Kisebb vagy egyenlő nulla: a mínusz 1-ig tartó szakasz a mínusz 1-gyel együtt, és, figyelem, a 2 is! Ott a szorzat nulla.', show: cs('h', { szin: [['e0+e1+e3', 'zold']] }) },
      { say: 'A megoldás: x kisebb vagy egyenlő mínusz 1, vagy x egyenlő 2. Ez az elszigetelt pont könnyen elveszik!', show: valasz('x ≤ −1   vagy   x = 2          ]−∞; −1] ∪ {2}') },
      { say: 'A szabály: páratlan kitevőjű tényező a zérushelyén előjelet vált, páros kitevőjű nem. Ha a jel szigorú lenne, a 2 kimaradna.', show: jegyzet('Páros kitevő: <b>nincs</b> előjelváltás; ≤, ≥ esetén a gyöke elszigetelt megoldás lehet!') },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a reciprok', steps: [
      { say: 'És itt a videó eleji kérdés! Mely számok nagyobbak a reciprokuknál? Kikötés: x nem lehet nulla. Nullára rendezek, közös nevezőre hozok.',
        show: sor('blue', '1', `x &gt; ${T('1', 'x')}   ⟶   ${T(`${N('x')} − 1`, 'x')} &gt; 0   ⟶   ${T('(x − 1)(x + 1)', 'x')} &gt; 0`) },
      { say: 'Három zérushely: mínusz 1, 0 és 1. Az előjeltáblázat:',
        show: TABLA('r', { pontok: ['−1', '0', '1'], sorok: [{ nev: 'x + 1', j: ['−', '0', '+', '+', '+', '+', '+'] }, { nev: 'x', j: ['−', '−', '−', '0', '+', '+', '+'] }, { nev: 'x − 1', j: ['−', '−', '−', '−', '−', '0', '+'] }],
          ered: { nev: 'a tört', j: ['−', '0', '+', 'n.é.', '−', '0', '+'] } }, 'előjeltáblázat: x plusz 1, x és x mínusz 1 előjele, és a tört előjele', 1500) },
      { say: 'Oszloponként a jelek, és a tört előjele.', show: cs('r', { mutat: [...oszlopok(7), 'en', ...oszlopok(7, 'e')] }) },
      { say: 'A pozitív szakaszok: mínusz 1 és 0 között, és 1 fölött. Ez a meglepetés: a mínusz 1 és 0 közötti negatív számok is nagyobbak a reciprokuknál!', show: [cs('r', { szin: [['e2+e6', 'zold']] }), valasz('−1 &lt; x &lt; 0   vagy   x &gt; 1')] },
      { say: 'Ellenőrzés: a mínusz fél reciproka mínusz 2, és mínusz fél tényleg nagyobb, mint mínusz 2. A fél reciproka 2, ott már nem igaz.', show: ELL('x = −0,5 → −0,5 &gt; −2 ✓      x = 0,5 → 0,5 &gt; 2 ✗') },
    ] },
    // 10
    { kicker: 'Egyenlőtlenségrendszer', title: 'Két feltétel egyszerre: metszet', steps: [
      { say: 'Egyenlőtlenségrendszerben minden egyenlőtlenségnek egyszerre kell teljesülnie. Oldjuk meg: x négyzet mínusz x mínusz 12 kisebb vagy egyenlő nulla, és x négyzet mínusz 4 nagyobb, mint nulla.',
        show: sor('blue', '❓', `${N('x')} − x − 12 ≤ 0      és      ${N('x')} − 4 &gt; 0`) },
      { say: 'Az első: a gyökök mínusz 3 és 4, a megoldás közöttük, zárt intervallum.',
        show: [VONAL('m', -5, 6, [-3, -2, 2, 4]), { t: 'do', id: 'm', szakasz: [{ a: -3, b: 4, za: true, zb: true, tone: 'blue', szint: 2, nev: 'M₁' }], delay: 1.2 }] },
      { say: 'A második: a gyökök mínusz 2 és 2, a megoldás kívül, nyílt félegyenesek.',
        show: { t: 'do', id: 'm', szakasz: [{ a: null, b: -2, zb: false, tone: 'purple', szint: 1, nev: 'M₂' }, { a: 2, b: null, za: false, tone: 'purple', szint: 1 }] } },
      { say: 'A metszet ott van, ahol mindkét sáv fölött van vonal. A mínusz 3 mindkettőben benne van: teli. A mínusz 2 a másodikban nincs: üres. Ugyanígy a 2 üres, a 4 teli.',
        show: { t: 'do', id: 'm', seged: [-3, -2, 2, 4], szakasz: [{ a: -3, b: -2, za: true, zb: false, tone: 'green', szint: 0 }, { a: 2, b: 4, za: false, zb: true, tone: 'green', szint: 0 }] } },
      { say: 'A rendszer megoldása: mínusz 3-tól mínusz 2-ig, és 2-től 4-ig.', show: valasz('M = [−3; −2[ ∪ ]2; 4]') },
      { say: 'A kettős egyenlőtlenség is ilyen rendszer: például mínusz 2 kisebb, mint valami, ami kisebb vagy egyenlő 4, két egyenlőtlenség egyszerre.', show: jegyzet('Kettős egyenlőtlenség = két egyenlőtlenség <b>és</b> kapcsolattal ⟶ metszet') },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) x plusz 1 per 3 mínusz x nagyobb vagy egyenlő nulla. b) 2 kisebb, mint x négyzet mínusz x, ami kisebb vagy egyenlő 6. Állítsd meg a videót, és próbáld meg!',
        show: [telj(feladat(0, 2, null, null, `Oldd meg a valós számok halmazán!\na)  ${T('x + 1', '3 − x')} ≥ 0                    b)  2 &lt; ${N('x')} − x ≤ 6`)), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben a zérushelyek mínusz 1 és 3. A tört mínusz 1 és 3 között pozitív. A mínusz 1-ben nulla, az benne van, a 3 a nevező gyöke, az kimarad.', show: sor('blue', 'a', `${T('x + 1', '3 − x')} ≥ 0   ⟶   −1 ≤ x &lt; 3   ⟶   [−1; 3[`) },
      { say: 'A b) rész két egyenlőtlenség. Az első: x négyzet mínusz x mínusz 2 nagyobb, mint nulla, a gyökök mínusz 1 és 2, a megoldás kívül.', show: sor('purple', 'b', `${N('x')} − x − 2 &gt; 0   ⟶   x &lt; −1   vagy   x &gt; 2`) },
      { say: 'A második: x négyzet mínusz x mínusz 6 kisebb vagy egyenlő nulla, a gyökök mínusz 2 és 3, a megoldás közöttük.', show: sor('purple', '', `${N('x')} − x − 6 ≤ 0   ⟶   −2 ≤ x ≤ 3`) },
      { say: 'A metszet: mínusz 2-től mínusz 1-ig, és 2-től 3-ig. Ellenőrzés a 2,5-tel: 6,25 mínusz 2,5, az 3,75, ez tényleg 2 és 6 között van.', show: [valasz('a) [−1; 3[          b) [−2; −1[ ∪ ]2; 3]'), ELL('b) x = 2,5 → 3,75, és 2 &lt; 3,75 ≤ 6 ✓')] },
    ] },
    // 12
    { kicker: 'Paraméteres feladat', title: 'Minden x-re pozitív', steps: [
      { say: 'Kedvenc emelt szintű kérdés: mely m értékekre igaz minden valós x-re, hogy x négyzet mínusz 2mx plusz m plusz 6 nagyobb, mint nulla?',
        show: [PAR('p', { f: (x) => x * x - 2 * x + 3, from: -1.3, to: 3.3, lo: -1.5, hi: 9, gyok: [] }, 'felfelé nyíló parabola, amely végig az x tengely fölött halad'),
          cs('p', { mutat: ['p'] }), sor('blue', '❓', `${N('x')} − 2mx + m + 6 &gt; 0   minden x ∈ ℝ-re`)] },
      { say: 'Gondold el a parabolát! Akkor van végig a tengely fölött, ha felfelé nyílik, és nem éri el a tengelyt, vagyis nincs gyöke.',
        show: [cs('p', { mutat: ['pos+jp'] }), kiemelt('purple', 'Minden x-re &gt; 0', 'a &gt; 0   <b>és</b>   D &lt; 0')] },
      { say: 'Itt az a egyenlő 1, ez rendben van. A diszkrimináns: 4m négyzet mínusz 4-szer m plusz 6. Ennek negatívnak kell lennie.', show: sor('blue', '1', `D = 4${N('m')} − 4(m + 6) &lt; 0   ⟶   ${N('m')} − m − 6 &lt; 0`) },
      { say: 'Ez egy másodfokú egyenlőtlenség m-re! A gyökök mínusz 2 és 3, a megoldás közöttük.', show: sor('purple', '2', '(m − 3)(m + 2) &lt; 0   ⟶   −2 &lt; m &lt; 3') },
      { say: 'Ellenőrzés: m egyenlő 0-nál x négyzet plusz 6, ez mindig pozitív. m egyenlő 3-nál x mínusz 3 a négyzeten jön ki, ami a 3-ban nulla, tehát a 3 tényleg nem jó.',
        show: [valasz('−2 &lt; m &lt; 3'), ELL(`m = 0 → ${N('x')} + 6 &gt; 0 ✓      m = 3 → ${N("(x − 3)")} = 0, ha x = 3 ✗`)] },
    ] },
    // 13
    { kicker: 'Paraméteres feladat', title: 'A csapda: ha a főegyüttható is paraméter', steps: [
      { say: 'Mely m értékekre igaz minden valós x-re, hogy m x négyzet plusz 4x plusz m mínusz 3 kisebb, mint nulla? Itt az x négyzet együtthatója is m!', show: sor('blue', '❓', `m${N('x')} + 4x + m − 3 &lt; 0   minden x ∈ ℝ-re`) },
      { say: 'Ilyenkor először külön megvizsgálom az m egyenlő 0 esetet. Akkor nem másodfokú: 4x mínusz 3 kisebb, mint nulla. Ez csak az x kisebb, mint 0,75 számokra igaz, nem mindre. Az m egyenlő 0 tehát nem jó.',
        show: sor('red', '0', 'm = 0:   4x − 3 &lt; 0   ⟶   csak x &lt; 0,75 esetén   ⟶   nem jó') },
      { say: 'Ha m nem nulla, a parabolának lefelé kell nyílnia, és nem érheti el a tengelyt: m negatív, és a diszkrimináns negatív.', show: sor('purple', '1', 'm ≠ 0:   m &lt; 0   és   D = 16 − 4m(m − 3) &lt; 0') },
      { say: 'A diszkrimináns feltétele: m négyzet mínusz 3m mínusz 4 nagyobb, mint nulla. A gyökök mínusz 1 és 4, a megoldás kívül: m kisebb, mint mínusz 1, vagy nagyobb, mint 4.',
        show: sor('purple', '2', `${N('m')} − 3m − 4 &gt; 0   ⟶   m &lt; −1   vagy   m &gt; 4`) },
      { say: 'Ezt össze kell vetni az m negatív feltétellel. Csak az m kisebb, mint mínusz 1 marad.', show: valasz('m &lt; −1') },
      { say: 'Az a egyenlő 0 eset vizsgálatáért az érettségin külön pont jár. Itt kiesett, de van, amikor éppen ez is megoldás!', show: jegyzet('Ha a főegyüttható is paraméter: az <b>a = 0</b> esetet külön vizsgáld!') },
    ] },
    // 14
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: beszorzás az ismeretlent tartalmazó nevezővel.', show: sor('red', '1', `${T('2x − 1', 'x + 2')} ≥ 1   | · (x + 2)   ✗`) },
      { say: 'A második: a nevező gyökét beveszik a megoldásba, mert a jel nagyobb vagy egyenlő. A nevező gyöke mindig kimarad.', show: sor('red', '2', 'a nevező gyöke ≥, ≤ esetén is <b>kimarad</b>') },
      { say: 'A harmadik: páros kitevőnél előjelváltást írnak, vagy elveszítik az elszigetelt pontot.', show: sor('red', '3', `${N('(x − 2)')}: nincs előjelváltás;   ≤ 0 esetén x = 2 is megoldás`) },
      { say: 'A negyedik: rendszernél unió a metszet helyett, vagy rossz karika a végpontokon.', show: sor('red', '4', 'rendszer ⟶ <b>metszet</b>; a végpont csak akkor teli, ha mindkettőben benne van') },
      { say: 'Az ötödik: paraméteres feladatnál kimarad az a egyenlő 0 eset.', show: sor('red', '5', 'a főegyüttható is paraméter ⟶ <b>a = 0</b> külön!') },
    ] },
    // 15
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Törtes egyenlőtlenségnél: kikötés, nullára rendezés, közös nevező, szorzattá alakítás, előjeltáblázat.', show: sor('blue', '1', 'törtes: kikötés ⟶ nullára rendezés ⟶ tényezők ⟶ <b>előjeltáblázat</b>') },
      { say: 'Az előjeltáblázatban páratlan kitevőnél vált a jel, páros kitevőnél nem.', show: sor('purple', '2', 'páratlan kitevő: előjelváltás;   páros: nincs váltás') },
      { say: 'Egyenlőtlenségrendszernél a megoldáshalmazok metszetét veszed, egymás alá rajzolt számegyenesen.', show: sor('green', '3', 'rendszer: a megoldáshalmazok <b>metszete</b>') },
      { say: 'Paraméteres feladatnál: minden x-re pozitív, ha a pozitív és D negatív, és az a egyenlő 0 esetet külön nézed.', show: sor('amber', '4', 'minden x-re &gt; 0:   a &gt; 0 és D &lt; 0   (+ az a = 0 eset)') },
      { say: 'A következő videóban emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
