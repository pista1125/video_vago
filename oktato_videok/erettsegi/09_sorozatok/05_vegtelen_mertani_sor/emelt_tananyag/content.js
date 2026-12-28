// Érettségi · Emelt szint · 9. Sorozatok · 9.5 Sorozat határértéke, végtelen mértani sor (CSAK EMELT) · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/09-sorozatok/05-vegtelen-mertani-sor (theory.tsx, examples.tsx); weboldal-kulcs: e-vegtelen-mertani-sor.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok (2024. máj. 5. a), 2023. okt. 7. c), 2021. okt. 5. b),
// 2026. okt. 7. a), c), 2020. okt. 6. c)) a párjában vannak: ../emelt_feladatmegoldas.
// Visszautalás: monoton és korlátos sorozat – 9.1 E; a 0,999… = 1 és a 100x − x módszer – 3.3; Sₙ képlete – 9.3.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak95.js és ../../01_sorozat_fogalma/abrak91.js (pontsor, harom).
const { sor, kiemelt, jegyzet, eredmeny, valasz, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const S = require('../../01_sorozat_fogalma/abrak91');
const V = require('../abrak95');

const telj = (e) => ({ ...e, teljes: true });
const K = (x, k) => `${x}<sup>${k}</sup>`;
const a = (i) => `a<sub>${i}</sub>`;
const Sn = (i) => `S<sub>${i}</sub>`;
const LIM = (x) => `lim ${x}`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const SZAK = (s) => `<span class="szak">${s}</span>`;
const SZ = (s) => s.split('').map(SZAK).join('');

// ---- ábrák ----
const HAROM1 = S.harom([
  { cim: 'aₙ = 1/n  ⟶  0', szin: 'kek', o: { from: 0, to: 8.6, lo: -0.2, hi: 1.2, lepesY: 1, f: (n) => 1 / n, n2: 8, szin: 'kek' } },
  { cim: 'bₙ = (−1)ⁿ: nincs', szin: 'piros', o: { from: 0, to: 8.6, lo: -1.4, hi: 1.4, lepesY: 1, f: (n) => (n % 2 ? -1 : 1), n2: 8, szin: 'piros' } },
  { cim: 'cₙ = n²  ⟶  ∞', szin: 'zold', o: { from: 0, to: 6.6, lo: -2, hi: 40, lepesY: 10, f: (n) => n * n, n2: 6, szin: 'zold' } },
]);
const EPS = S.pontsor({ from: 0, to: 11, lo: 1.4, hi: 3.2, lepesY: 0.5, racs: false, xnev: 'n', ynev: 'aₙ', f: (n) => 2 + 1 / n, n2: 10, szin: 'lila',
  hsav: { k: 'sav', y1: 1.85, y2: 2.15 }, korlat: [{ k: 'L', y: 2, cimke: 'A = 2', lent: true }] });
const HAROMQ = S.harom([
  { cim: 'q = 0,6  ⟶  0', szin: 'kek', o: { from: 0, to: 8.6, lo: -0.2, hi: 1.2, lepesY: 1, f: (n) => Math.pow(0.6, n), n2: 8, szin: 'kek' } },
  { cim: 'q = −0,6  ⟶  0', szin: 'lila', o: { from: 0, to: 8.6, lo: -1, hi: 1, lepesY: 1, f: (n) => Math.pow(-0.6, n), n2: 8, szin: 'lila' } },
  { cim: 'q = 1,5  ⟶  ∞', szin: 'piros', o: { from: 0, to: 8.6, lo: -2, hi: 27, lepesY: 5, f: (n) => Math.pow(1.5, n), n2: 8, szin: 'piros' } },
]);
const ZENON = V.zenon();
const NEGYZET = V.negyzetek(6);
const LABDA = V.labda(5, 0.6, 6);

module.exports = {
  id: 'erettsegi_9_5_emelt_vegtelen_mertani_sor',
  course: 'Érettségi · Emelt szint · 9. Sorozatok',
  lesson: 'Sorozat határértéke, végtelen mértani sor',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a határértékről és a végtelen mértani sorról lesz szó.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő, egy 2500 éves paradoxon. Akhilleusz 1 kilométert fut. Zénón szerint előbb az út felét kell megtennie, aztán a maradék felét, és így tovább, végtelen sok szakaszt. Odaér-e valaha?',
      show: [{ t: 'iras', text: '1/2 + 1/4 + 1/8 + … = ?', at: 0.3 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A választ a videó közben megmutatom, egy kis animációval.',
      show: [{ t: 'emoji', e: '🏃', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'A témák: a határérték fogalma, számolási trükkök, a végtelen mértani sor és az alkalmazásai.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A határérték', szo: 'fogalma' }, { html: 'Számolási trükkök', szo: 'trükkök' },
        { html: 'Végtelen mértani sor', szo: 'végtelen' }, { html: 'Alkalmazások', szo: 'alkalmazásai' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 9.5', title: 'Sorozat határértéke, végtelen mértani sor', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Ez a téma csak az emelt szintű érettségin szerepel. Legtöbbször egy hosszabb feladat egyik része: számold ki egy sorozat határértékét!',
        show: kiemelt('purple', 'Csak emelt szint', 'Többnyire egy II. részes feladat egyik része, 2–7 pontért.') },
      { say: 'Kérhetik a határértéket törtes sorozatnál, vagy egy modellnél, például egy járvány vagy egy fa növekedésénél.', show: sor('blue', '1', 'határérték: törtes sorozat, exponenciális modell') },
      { say: 'Kérhetik, hogy igazold: a sorozat korlátos, monoton, és ennyi a határértéke.', show: sor('green', '2', 'igazold: korlátos, monoton, és a határértéke …') },
      { say: 'És a végtelen mértani sor: szakaszos tizedes tört, egymásba írt síkidomok, pattogó labda, egyenlet.', show: sor('amber', '3', 'végtelen mértani sor: tizedes tört, síkidomok, labda, egyenlet') },
      { say: 'Két hiba viszi el a legtöbb pontot: elfelejted ellenőrizni, hogy q abszolút értéke kisebb 1-nél, és a területeknél a hasonlósági arány négyzete helyett magát az arányt használod.',
        show: jegyzet('A két nagy hiba: elmarad a |q| &lt; 1 ellenőrzése; területnél λ-t írsz λ² helyett.') },
    ] },
    // 3
    { kicker: 'Határérték', title: 'Hová tart a sorozat?', steps: [
      { say: 'Nézzünk három sorozatot! Az 1 per n tagjai: 1, egy ketted, egy harmad, és így tovább. Egyre közelebb kerülnek a nullához, és ott is maradnak. Azt mondjuk: a határértéke 0.',
        show: [telj(A.abra('h', HAROM1, 'három kis grafikon: 1 per n, mínusz 1 az n-ediken, n négyzet')), cs('h', { mutat: [S.mind('m0_p', 1, 8)] }), sor('blue', '1', `${LIM(tort(1, 'n'))} = 0   (n → ∞)`)] },
      { say: 'A mínusz 1 az n-ediken ugrál: mínusz 1, 1, mínusz 1, 1. Egyik számhoz sem közeledik, nincs határértéke.',
        show: [cs('h', { mutat: [S.mind('m1_p', 1, 8)] }), sor('red', '2', `${K('(−1)', 'n')}:   −1, 1, −1, 1, …   nincs határértéke`)] },
      { say: 'Az n négyzet minden határon túl nő. Ennek sincs véges határértéke, azt mondjuk, végtelenbe tart.',
        show: [cs('h', { mutat: [S.mind('m2_p', 1, 6)] }), sor('green', '3', `${K('n', 2)}:   1, 4, 9, 16, …   ⟶ +∞`)] },
      { say: 'Ha van véges határérték, a sorozat konvergens. Ha nincs, divergens. A második és a harmadik is divergens.',
        show: kiemelt('purple', 'Konvergens és divergens', 'van véges határértéke: <b>konvergens</b>      nincs: <b>divergens</b> (ugrál vagy ±∞-be tart)') },
    ] },
    // 4
    { kicker: 'Határérték', title: 'A pontos definíció: ε és a küszöbindex', steps: [
      { say: 'Mit jelent pontosan, hogy tetszőlegesen közel kerül? Vegyük a 2n plusz 1 per n sorozatot. Ez 2 plusz 1 per n, a tagjai a 2-höz közelednek.',
        show: [GR('e', EPS, 'a sorozat pontjai a 2-es vonal fölött közelednek, körülötte egy keskeny sáv'), cs('e', { mutat: [S.mind('p', 1, 10), 'L+Lc'] }), sor('blue', '•', `${a('n')} = ${tort('2n + 1', 'n')} = 2 + ${tort(1, 'n')}`)] },
      { say: 'Rajzoljunk a 2 köré egy sávot, mondjuk 0,15 szélesen felfelé és lefelé. Ez az epszilon. A sávon belül van a tag, ha 1 per n kisebb 0,15-nél. Szorzok a pozitív n-nel, és osztok 0,15-dal: 6,67 kisebb, mint n. A hetedik tagtól kezdve minden tag a sávon belül van.',
        show: [cs('e', { mutat: ['sav'] }), lev(tort(1, 'n'), '0,15', '· n', { jel: '&lt;', tone: 'purple' }), lev('1', '0,15n', ': 0,15', { jel: '&lt;', tone: 'purple' }), lev('6,67', 'n', 'a 7. tagtól', { jel: '&lt;', tone: 'purple' })] },
    ] },
    // 5
    { kicker: 'Határérték', title: 'A definíció és a küszöbindex kiszámítása', steps: [
      { say: 'A definíció: az A szám a sorozat határértéke, ha bármilyen kicsi epszilonhoz van egy n nulla küszöbindex, hogy utána minden tag az A körüli sávban van.',
        show: kiemelt('purple', 'A határérték definíciója', `minden ε &gt; 0-hoz van n₀, hogy minden n &gt; n₀ esetén   |${a('n')} − A| &lt; ε`) },
      { say: 'A feladatban ez egy egyenlőtlenség. Ha epszilon 0,01, akkor 1 per n kisebb 0,01-nél. Szorzok a pozitív n-nel: 1 kisebb, mint 0,01n. Osztok 0,01-dal: 100 kisebb, mint n. A küszöbindex 100.',
        show: [lev(`|${a('n')} − 2| = ${tort(1, 'n')}`, '0,01', '· n   (n &gt; 0)', { jel: '&lt;', tone: 'green' }), lev('1', '0,01n', ': 0,01', { jel: '&lt;', tone: 'green' }), lev('100', 'n', 'n₀ = 100', { jel: '&lt;', tone: 'green' })] },
      { say: 'Általában: 1 per n kisebb epszilonnál, ha n nagyobb 1 per epszilonnál. Ilyen n nulla minden epszilonhoz van, tehát a határérték valóban 2.',
        show: valasz(`${tort(1, 'n')} &lt; ε  ⟺  n &gt; ${tort(1, 'ε')}   ⟶   ${LIM(a('n'))} = <b>2</b>`) },
    ] },
    // 6
    { kicker: 'Határérték', title: 'Nevezetes határértékek', steps: [
      { say: 'Néhány határértéket fejből kell tudnod. Egy állandó sorozat határértéke önmaga. Az 1 per n, és bármely c per n a k-adikon, pozitív k-ra, a nullához tart.',
        show: sor('blue', '1', `${LIM('c')} = c,      ${LIM(tort(1, 'n'))} = 0,      ${LIM(tort('c', K('n', 'k')))} = 0   (k &gt; 0)`) },
      { say: 'A legfontosabb a q az n-ediken. Ha q abszolút értéke kisebb 1-nél, a nullához tart. Pozitív q-nál csökkenve, negatívnál ugrálva, de mindkettő nullához.',
        show: [telj(A.abra('q', HAROMQ, 'három kis grafikon: 0,6 az n-ediken, mínusz 0,6 az n-ediken, 1,5 az n-ediken')), cs('q', { mutat: [S.mind('m0_p', 1, 8), S.mind('m1_p', 1, 8)] })] },
      { say: 'Ha q nagyobb 1-nél, végtelenbe tart. Ha q egyenlő 1, mindig 1. Ha q mínusz 1 vagy annál kisebb, ugrál, nincs határértéke.',
        show: [cs('q', { mutat: [S.mind('m2_p', 1, 8)] }), sor('purple', '2', `${K('q', 'n')} ⟶ 0, ha |q| &lt; 1;    ⟶ ∞, ha q &gt; 1;    = 1, ha q = 1;    nincs, ha q ≤ −1`)] },
      { say: 'És a műveletek: ha két sorozat konvergens, az összegük, a különbségük, a szorzatuk határértéke a határértékek összege, különbsége, szorzata. A hányadosé is, ha a nevező határértéke nem nulla.',
        show: sor('green', '3', `${LIM(`(${a('n')} ± ${'b<sub>n</sub>'})`)} = A ± B,    ${LIM(`${a('n')}·b<sub>n</sub>`)} = A·B,    ${LIM(tort(a('n'), 'b<sub>n</sub>'))} = ${tort('A', 'B')}  (B ≠ 0)`) },
      { say: 'Vigyázz: ez csak véges határértékekre igaz! A végtelen per végtelen vagy a végtelen mínusz végtelen nem számolható így, azt előbb át kell alakítani.',
        show: jegyzet('∞/∞ és ∞ − ∞: határozatlan! Előbb alakítsd át!') },
    ] },
    // 7
    { kicker: 'Számolás', title: 'Törtes sorozat: osszunk a legnagyobb hatvánnyal!', steps: [
      { say: 'Mennyi a 3n négyzet mínusz 5n, per 2n négyzet plusz 7 határértéke? A számláló is, a nevező is végtelenbe tart. Ez határozatlan.',
        show: sor('blue', '❓', `${a('n')} = ${tort(`3${K('n', 2)} − 5n`, `2${K('n', 2)} + 7`)}   ⟶   ${tort('∞', '∞')} ?`) },
      { say: 'A trükk: osszuk el a számlálót és a nevezőt is a nevező legnagyobb hatványával, az n négyzettel!',
        show: sor('purple', '1', `${a('n')} = ${tort(`3 − ${tort(5, 'n')}`, `2 + ${tort(7, K('n', 2))}`)}`) },
      { say: 'Az 5 per n és a 7 per n négyzet a nullához tart. Marad 3 per 2.',
        show: valasz(`${LIM(a('n'))} = ${tort('3 − 0', '2 + 0')} = <b>${tort(3, 2)}</b>`) },
      { say: 'Ellenőrzés: n egyenlő 1000-nél a tag 1,4975. Tényleg közel van az 1,5-höz.', show: ELL(`n = 1000:   ${a(1000)} ≈ 1,4975 ≈ 1,5 ✓`) },
      { say: 'A szabály: ha a számláló és a nevező foka egyenlő, a határérték a főegyütthatók hányadosa. Ha a nevezőé nagyobb, 0. Ha a számlálóé nagyobb, divergens.',
        show: jegyzet('azonos fok: főegyütthatók hányadosa · nagyobb nevező: 0 · nagyobb számláló: divergens') },
    ] },
    // 8
    { kicker: 'Számolás', title: 'Hatványos és gyökös sorozat', steps: [
      { say: 'Ha hatványok vannak a törtben, a legnagyobb alap n-edik hatványával osztunk. Például 4 az n-ediken mínusz 3 az n-ediken, per 4 az n plusz egyediken plusz 2 az n-ediken.',
        show: sor('blue', '1', `${a('n')} = ${tort(`${K(4, 'n')} − ${K(3, 'n')}`, `${K(4, 'n+1')} + ${K(2, 'n')}`)}   ⟶   osztunk ${K(4, 'n')}-nel`) },
      { say: 'Osztás után a számláló 1 mínusz háromnegyed az n-ediken, a nevező 4 plusz egyketted az n-ediken. A háromnegyed és az egyketted hatványai a nullához tartanak, mert 1-nél kisebbek.',
        show: sor('purple', '2', `${a('n')} = ${tort(`1 − ${K('(3/4)', 'n')}`, `4 + ${K('(1/2)', 'n')}`)}   ⟶   ${tort('1 − 0', '4 + 0')} = ${tort(1, 4)}`) },
      { say: 'Gyökös különbségnél, például gyök alatt n négyzet plusz 4n, mínusz n, végtelen mínusz végtelen jönne. Itt a konjugálttal bővítünk.',
        show: sor('blue', '3', `√(${K('n', 2)} + 4n) − n = ${tort(`(${K('n', 2)} + 4n) − ${K('n', 2)}`, `√(${K('n', 2)} + 4n) + n`)} = ${tort('4n', `√(${K('n', 2)} + 4n) + n`)}`) },
      { say: 'Most osszunk n-nel: 4 per gyök alatt 1 plusz 4 per n, plusz 1. Ez 4 per 2, vagyis 2.',
        show: valasz(`${tort(4, `√(1 + 4/n) + 1`)}   ⟶   ${tort(4, '1 + 1')} = <b>2</b>`) },
      { say: 'Ellenőrzés: n egyenlő 10 000-nél a különbség 1,9998.', show: ELL('n = 10 000:   √(10⁸ + 40 000) − 10 000 ≈ 1,9998 ✓') },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: Akhilleusz célba ér?', steps: [
      { say: 'És itt a videó eleji kérdés! Akhilleusz előbb az út felét futja le.',
        show: [telj(A.abra('z', ZENON, 'az 1 hosszú út, rajta egymás után a fele, a negyede, a nyolcada')), cs('z', { mutat: ['p1'] }), sor('blue', '1', `${Sn(1)} = ${tort(1, 2)}`)] },
      { say: 'Aztán a maradék felét, egy negyedet. Eddig háromnegyed.', show: [cs('z', { mutat: ['p2'] }), sor('blue', '2', `${Sn(2)} = ${tort(1, 2)} + ${tort(1, 4)} = ${tort(3, 4)}`)] },
      { say: 'Aztán egy nyolcadot, egy tizenhatodot, és így tovább. Mindig a maradék fele jön, ezért a hiányzó rész is mindig feleződik.',
        show: [cs('z', { mutat: ['p3', 'p4', 'p5', 'p6', 'p7'] }), sor('purple', '3', `${Sn(3)} = ${tort(7, 8)},   ${Sn(4)} = ${tort(15, 16)},   …,   ${Sn('n')} = 1 − ${tort(1, K(2, 'n'))}`)] },
      { say: 'Az első n szakasz összege 1 mínusz 1 per 2 az n-ediken. Ennek a határértéke 1. A végtelen sok szakasz összegét így értjük: a részösszegek határértéke.',
        show: valasz(`${tort(1, 2)} + ${tort(1, 4)} + ${tort(1, 8)} + … = ${LIM(Sn('n'))} = <b>1</b>`) },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'Akhilleusz és a teknős', steps: [
      { say: 'Tehát végtelen sok szakasz is adhat véges utat. Akhilleusz odaér, ráadásul véges idő alatt, mert a szakaszok ideje is feleződik.',
        show: jegyzet('Végtelen sok tag – véges összeg. Zénón paradoxonát a határérték oldja fel.') },
      { say: 'A híres változat, Akhilleusz és a teknős, ugyanígy működik. Ha Akhilleusz kétszer olyan gyors, és a teknős 1 kilométer előnnyel indul, akkor 1 plusz egy fél plusz egy negyed, és így tovább, vagyis 2 kilométer után éri utol.',
        show: sor('green', '🐢', `Akhilleusz és a teknős:   1 + ${tort(1, 2)} + ${tort(1, 4)} + … = 2 km után utoléri`) },
    ] },
    // 11
    { kicker: 'Végtelen mértani sor', title: 'Az összegképlet', steps: [
      { say: 'Általában: egy mértani sorozat tagjait végtelen sokáig összeadjuk. Ez a végtelen mértani sor. Az első n tag összegét a 9.3-as videóból ismered.',
        show: sor('blue', '1', `${a(1)} + ${a(1)}q + ${a(1)}${K('q', 2)} + …,      ${Sn('n')} = ${a(1)} · ${tort(`1 − ${K('q', 'n')}`, '1 − q')}`) },
      { say: 'A sor összege az S n határértéke. Ha q abszolút értéke kisebb 1-nél, a q az n-ediken a nullához tart, és marad a egy per 1 mínusz q.',
        show: eredmeny(`|q| &lt; 1:      S = ${LIM(Sn('n'))} = ${a(1)} · ${tort('1 − 0', '1 − q')} = ${tort(a(1), '1 − q')}`) },
      { say: 'Ha q abszolút értéke legalább 1, a sor divergens, nincs összege. Ezt mindig ellenőrizd, mielőtt a képletet használod!',
        show: kiemelt('purple', 'Csak ha |q| &lt; 1!', '|q| ≥ 1 esetén a sor <b>divergens</b>, nincs összege.') },
      { say: 'Próbáljuk ki a fejtörőn: a egy egy ketted, q egy ketted. Egy ketted per egy ketted, az 1. Stimmel!', show: ELL(`${tort(1, 2)} : (1 − ${tort(1, 2)}) = 1 ✓`) },
      { say: 'Egy elrettentő példa: 1 plusz 2 plusz 4 plusz 8, és így tovább, a képlettel mínusz 1 lenne. Pozitív számok összege nem lehet negatív! A hiba: q egyenlő 2, a képlet nem használható.',
        show: jegyzet(`1 + 2 + 4 + … ≠ ${tort(1, '1 − 2')} = −1   (q = 2, divergens!)`) },
    ] },
    // 12
    { kicker: 'Végtelen mértani sor', title: 'Konvergens-e? Mennyi az összege?', steps: [
      { say: 'Három sor. Az elsőben 18, 6, 2, és így tovább. A hányados egyharmad, ez kisebb 1-nél. Az összeg 18 per kétharmad, az 27.',
        show: sor('blue', '1', `18 + 6 + 2 + …:   q = ${tort(1, 3)},   S = ${tort(18, `1 − ${tort(1, 3)}`)} = <b>27</b>`) },
      { say: 'A másodikban 8, mínusz 12, 18. A hányados mínusz 1,5. Az abszolút értéke nagyobb 1-nél, a sor divergens, nincs összege.',
        show: sor('red', '2', `8 − 12 + 18 − …:   q = −1,5,   |q| &gt; 1   ⟶   divergens`) },
      { say: 'A harmadikban 10, mínusz 4, 1,6. A hányados mínusz 0,4. Váltakozó előjelű, de konvergens. A nevezőben 1 mínusz mínusz 0,4, vagyis 1,4. Az összeg 50 heted.',
        show: sor('purple', '3', `10 − 4 + 1,6 − …:   q = −0,4,   S = ${tort(10, '1 − (−0,4)')} = ${tort(10, '1,4')} = <b>${tort(50, 7)}</b> ≈ 7,14`) },
      { say: 'Ellenőrzés: váltakozó sornál az összeg az első tag és annak a fele között van. 7,14 tényleg 5 és 10 között van.',
        show: ELL('negatív q-nál:   a₁/2 &lt; S &lt; a₁   ⟶   5 &lt; 7,14 &lt; 10 ✓') },
      { say: 'A tipikus hiba: a mínusz q-nál a nevezőbe 1 mínusz 0,4 kerül. Két mínusz: plusz!', show: jegyzet('1 − (−0,4) = 1,4, nem 0,6!') },
    ] },
    // 13
    { kicker: 'Alkalmazás', title: 'Szakaszos tizedes tört', steps: [
      { say: 'A 3.3-as videóban a 100x mínusz x módszerrel írtunk törtté szakaszos tizedes törtet. Most a végtelen mértani sor adja ugyanezt. Írjuk fel a 0,81 szakaszost!',
        show: sor('blue', '1', `0,${SZ('81')} = 0,81 + 0,0081 + 0,000081 + …`) },
      { say: 'Az első tag 0,81, a hányados 0,01. Ez kisebb 1-nél, tehát az összeg 0,81 per 0,99, vagyis 81 per 99, ami kilenc tizenegyed.',
        show: valasz(`${a(1)} = 0,81,   q = 0,01:   S = ${tort('0,81', '0,99')} = ${tort(81, 99)} = <b>${tort(9, 11)}</b>`) },
      { say: 'Ha a szakasz nem rögtön a vessző után kezdődik, válaszd le az elejét! A 0,3 hat szakaszos az 0,3, plusz 0,06, 0,006, és így tovább.',
        show: sor('purple', '2', `0,3${SZ('6')} = 0,3 + (0,06 + 0,006 + …) = ${tort(3, 10)} + ${tort('0,06', '0,9')} = ${tort(3, 10)} + ${tort(1, 15)} = <b>${tort(11, 30)}</b>`) },
      { say: 'Ellenőrzés számológéppel: 11 osztva 30-cal az 0,3666. Stimmel. És a 0,999 és így tovább egyenlő 1 is innen jön: 0,9 per 0,9.',
        show: [ELL('11 : 30 = 0,3666… ✓'), jegyzet(`0,${SZ('9')} = ${tort('0,9', '1 − 0,1')} = 1   (lásd a 3.3-as videót)`)] },
    ] },
    // 14
    { kicker: 'Alkalmazás', title: 'Egymásba írt négyzetek', steps: [
      { say: 'Egy 6 centiméteres négyzet oldalfelező pontjait összekötjük: új négyzetet kapunk. Ebbe ugyanígy, a végtelenségig. Mennyi a kerületek és a területek összege?',
        show: [GR('n', NEGYZET, 'egymásba írt négyzetek, mindegyik 45 fokkal elforgatva', 520), cs('n', { mutat: ['q1', 'q2', 'q3', 'q4', 'q5'] }), sor('blue', '1', 'a = 6 cm,   a következő négyzet oldala: a sarokháromszög átfogója')] },
      { say: 'A sarokban egy egyenlő szárú derékszögű háromszög van, a befogói 3 centiméteresek. Az átfogó 3 gyök 2. Így az oldal minden lépésben gyök 2 per 2-szeresére változik. Ez a lambda.',
        show: sor('purple', '2', `új oldal: 3√2 = 6 · ${tort('√2', 2)}   ⟶   λ = ${tort('√2', 2)} ≈ 0,707`) },
      { say: 'A kerületek hányadosa is lambda. Az első kerület 24. Az összeg 24 per 1 mínusz gyök 2 per 2, gyöktelenítve 24-szer 2 plusz gyök 2, körülbelül 81,94 centiméter.',
        show: sor('green', '3', `K = ${tort(24, `1 − ${tort('√2', 2)}`)} = ${tort(48, '2 − √2')} = 24(2 + √2) ≈ <b>81,94 cm</b>`) },
      { say: 'A területeknél a hányados lambda négyzet, vagyis egy ketted! Az első terület 36. Az összeg 36 per egy ketted, vagyis 72 négyzetcentiméter.',
        show: valasz(`${'q<sub>T</sub>'} = λ² = ${tort(1, 2)}:   T = ${tort(36, `1 − ${tort(1, 2)}`)} = <b>72 cm²</b>`) },
      { say: 'Szemléletesen is látszik: a második négyzet pontosan az első fele. A tipikus hiba, hogy a területeknél is lambdával számolnak.',
        show: jegyzet('kerület, oldal, sugár: q = λ   ·   terület: q = λ²   ·   térfogat: q = λ³') },
    ] },
    // 15
    { kicker: 'Alkalmazás', title: 'A pattogó labda', steps: [
      { say: 'Egy labdát 5 méter magasról leejtünk. Minden pattanás után az előző magasság 60 százalékára pattan vissza. Mennyi utat tesz meg összesen?',
        show: [telj(A.abra('l', LABDA, 'a labda útja: egy esés, utána egyre kisebb ívek')), cs('l', { mutat: ['ejt'] }), sor('blue', '1', 'h₀ = 5 m,   q = 0,6')] },
      { say: 'Az első esés 5 méter, ez csak egyszer van. Utána a labda 3 métert megy fel, és 3 métert le. Aztán 1,8-at fel, és 1,8-at le. Minden további magasság kétszer számít!',
        show: [cs('l', { mutat: ['b1', 'c0', 'b2', 'c1', 'b3', 'c2', 'b4', 'b5', 'b6', 'tov'] }), sor('purple', '2', 's = 5 + 2 · (3 + 1,8 + 1,08 + …)')] },
      { say: 'A zárójelben egy végtelen mértani sor: első tagja 3, hányadosa 0,6. Az összege 3 per 0,4, az 7,5.',
        show: sor('purple', '3', `3 + 1,8 + … = ${tort(3, '1 − 0,6')} = 7,5`) },
      { say: 'Tehát a labda összesen 5 plusz 2-szer 7,5, vagyis 20 métert tesz meg.', show: valasz('s = 5 + 2 · 7,5 = <b>20 m</b>') },
      { say: 'A két tipikus hiba: az első esést is megduplázzák, vagy elfelejtik a kettes szorzót.', show: jegyzet('az első esés 1-szer, minden pattanás 2-szer (fel + le)') },
    ] },
    // 16
    { kicker: 'Alkalmazás', title: 'Egyenlet végtelen mértani sorral', steps: [
      { say: 'Oldjuk meg: 1 plusz 2x plusz 4x négyzet, és így tovább, egyenlő 2,5. A bal oldal egy végtelen mértani sor, az első tag 1, a hányados 2x.',
        show: sor('blue', '1', `1 + 2x + 4${K('x', 2)} + … = 2,5:      ${a(1)} = 1,   q = 2x`) },
      { say: 'Először a kikötés! Csak akkor van összege, ha 2x abszolút értéke kisebb 1-nél, vagyis x mínusz egy ketted és egy ketted között van.',
        show: sor('red', '!', `kikötés: |2x| &lt; 1   ⟺   −${tort(1, 2)} &lt; x &lt; ${tort(1, 2)}`) },
    ] },
    // 17
    { kicker: 'Alkalmazás', title: 'Az egyenlet megoldása', steps: [
      { say: 'Most a képlet: 1 per 1 mínusz 2x egyenlő 2,5. Szorzok a nevezővel, ami a kikötés miatt nem nulla. Osztok 2,5-del: 0,4 egyenlő 1 mínusz 2x.',
        show: [lev(tort(1, '1 − 2x'), '2,5', '· (1 − 2x)', { tone: 'purple' }), lev('1', '2,5 · (1 − 2x)', ': 2,5', { tone: 'purple' }), lev('0,4', '1 − 2x', '+ 2x − 0,4', { tone: 'purple' })] },
      { say: 'Hozzáadok 2x-et, és kivonok 0,4-et: 2x egyenlő 0,6. Osztok 2-vel: x egyenlő 0,3.',
        show: [lev('2x', '0,6', ': 2', { tone: 'purple' }), lev('x', '0,3', null, { tone: 'purple' })] },
      { say: 'Megfelel a kikötésnek? A 0,3 kisebb egy kettednél, tehát jó.', show: valasz('x = <b>0,3</b>   (|2 · 0,3| = 0,6 &lt; 1 ✓)') },
      { say: 'Ellenőrzés: x egyenlő 0,3-nál a hányados 0,6, és 1 per 0,4 tényleg 2,5.', show: ELL(`${tort(1, '1 − 0,6')} = 2,5 ✓`) },
      { say: 'Ha egy gyök a kikötésen kívül esik, azt el kell dobni. Ilyet a feladatmegoldó videóban látsz.', show: jegyzet('Kikötés → képlet → egyenlet → a gyököket vesd össze a kikötéssel!') },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) Írd fel törtként a 0,54 szakaszost! b) Mennyi a 20 mínusz 10 plusz 5, és így tovább, összege? c) Milyen x-re konvergens az 1 plusz x plusz 2 per 3, plusz ennek a négyzete, és így tovább? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `a)  Írd fel két egész szám hányadosaként: 0,${SZ('54')}\nb)  Mennyi a 20 − 10 + 5 − 2,5 + … végtelen mértani sor összege?\nc)  Mely x-re konvergens az   1 + ${tort('x + 2', 3)} + ${K(`(${tort('x + 2', 3)})`, 2)} + …   sor?` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz! – megoldás', steps: [
      { say: 'Az a) részben az első tag 0,54, a hányados 0,01. 54 per 99, egyszerűsítve hat tizenegyed.', show: sor('blue', 'a', `0,${SZ('54')} = ${tort('0,54', '0,99')} = ${tort(54, 99)} = <b>${tort(6, 11)}</b>`) },
      { say: 'A b) részben a hányados mínusz egy ketted. 20 per 1,5, az 40 harmad, körülbelül 13,33.', show: sor('purple', 'b', `q = −${tort(1, 2)}:   S = ${tort(20, '1,5')} = <b>${tort(40, 3)}</b> ≈ 13,33`) },
      { say: 'A c) részben a hányados x plusz 2 per 3. Ennek abszolút értéke kisebb 1-nél. Szorzok 3-mal: x plusz 2 abszolút értéke kisebb 3-nál, vagyis x plusz 2 mínusz 3 és 3 között van. Kivonok 2-t: x mínusz 5 és 1 között van.',
        show: [lev(`|${tort('x + 2', 3)}|`, '1', 'c)   · 3', { jel: '&lt;', tone: 'green' }), lev('|x + 2|', '3', null, { jel: '&lt;', tone: 'green' }), lev('−3 &lt; x + 2', '3', '− 2', { jel: '&lt;', tone: 'green' }), lev('<b>−5 &lt; x</b>', '<b>1</b>', null, { jel: '&lt;', tone: 'green' })] },
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A határérték: minden epszilonhoz van küszöbindex, ami után minden tag az epszilon sávban van.', show: sor('blue', '1', `|${a('n')} − A| &lt; ε,   ha n &gt; n₀`) },
      { say: 'Törtnél a nevező legnagyobb hatványával osztunk, hatványoknál a legnagyobb alappal, gyökös különbségnél konjugálttal bővítünk.', show: sor('purple', '2', `${tort(1, K('n', 'k'))} → 0,   ${K('q', 'n')} → 0 (|q| &lt; 1);   osztás a legnagyobb taggal, konjugált`) },
      { say: 'A végtelen mértani sor összege a egy per 1 mínusz q, de csak ha q abszolút értéke kisebb 1-nél.', show: sor('green', '3', `S = ${tort(a(1), '1 − q')},   csak ha |q| &lt; 1`) },
      { say: 'Területeknél lambda négyzet a hányados, a labdánál a pattanások kétszer számítanak, egyenletnél pedig a végén vesd össze a gyököket a kikötéssel.', show: sor('amber', '4', 'terület: λ² · labda: h₀ + 2 · (…) · egyenlet: kikötés!') },
      { say: 'A következő videóban igazi emelt szintű érettségi feladatokat oldunk meg. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
