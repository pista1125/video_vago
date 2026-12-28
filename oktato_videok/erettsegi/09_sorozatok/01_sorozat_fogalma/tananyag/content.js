// Érettségi · 9. Sorozatok · 9.1 A sorozat fogalma, megadási módjai · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/09-sorozatok/01-sorozat-fogalma (theory.tsx, examples.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19.
// Ábrák: ../abrak91.js (szalag, pontsor, harom) – a pontsor a közös ../../../08_fuggvenyek/grafikon.js-t használja.
// A számtani (9.2) és a mértani (9.3) sorozat képletei külön videóban jönnek; itt csak a fogalom és a megadási módok.
const { sor, kiemelt, jegyzet, eredmeny, valasz, fej, tabla, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const S = require('../abrak91');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;
const a = (i) => `a<sub>${i}</sub>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });

// ---- ábrák ----
const NEGYZET = S.szalag(['1', '4', '9', '16', '25'], { pont3: true, rejt: true });
const ALT = S.szalag(['−1', '1', '−1', '1', '−1', '1'], { pont3: true });
const OG = { from: 0, to: 7, lo: -1, hi: 20, lepesY: 2, racs: true, xnev: 'n', ynev: 'aₙ' };
const GRAF = S.pontsor({ ...OG, f: (n) => 3 * n - 1, n1: 1, n2: 6, cimkek: true, vonal: { k: 'vonal' } });
const EXPL = S.szalag(['−3', '3', '13', '27', '45'], { rejt: true, pont3: true });
const REK = S.szalag(['3', '5', '9', '17', '33'], { rejt: [1, 2, 3, 4], ny: ['·2 − 1', '·2 − 1', '·2 − 1', '·2 − 1'] });
const INDEX = S.szalag(['4', '6', '10', '16'], { rejt: [1, 2, 3], ny: ['+ 2·1', '+ 2·2', '+ 2·3'], s: 170 });
const FIB = S.szalag(['1', '1', '2', '3', '5', '8', '13', '21'], { rejt: [6, 7], s: 130, pont3: true });
const HAROM = S.harom([
  { cim: 'aₙ = 3n − 1', szin: 'zold', o: { from: 0, to: 6.6, lo: -1, hi: 19, lepesY: 5, f: (n) => 3 * n - 1, n2: 6, szin: 'zold' } },
  { cim: 'bₙ = 6/n', szin: 'kek', o: { from: 0, to: 6.6, lo: -1, hi: 7, lepesY: 2, f: (n) => 6 / n, n2: 6, szin: 'kek' } },
  { cim: 'cₙ = (−1)ⁿ · n', szin: 'piros', o: { from: 0, to: 6.6, lo: -6, hi: 7, lepesY: 2, f: (n) => (n % 2 ? -n : n), n2: 6, szin: 'piros' } },
]);
const VOLGY = S.pontsor({ from: 0, to: 7, lo: -1, hi: 11, racs: true, xnev: 'n', ynev: 'aₙ', f: (n) => n * n - 6 * n + 10, n2: 6, cimkek: true, szin: 'lila' });
const KORLAT = S.pontsor({ from: 0, to: 9, lo: -1.8, hi: 7.5, racs: true, xnev: 'n', ynev: 'aₙ', f: (n) => 6 / n, n2: 8, szin: 'kek',
  hsav: { k: 'sav', y1: 0, y2: 6 }, korlat: [{ k: 'K', y: 6, cimke: 'felső korlát: 6' }, { k: 'k', y: 0, cimke: 'alsó korlát: 0', szin: 'zold', lent: true }] });

module.exports = {
  id: 'erettsegi_9_1_sorozat_fogalma',
  course: 'Érettségi · 9. Sorozatok',
  lesson: 'A sorozat fogalma, megadási módjai',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma elkezdjük a sorozatokat: megnézzük, mi a sorozat, és hogyan lehet megadni.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! 1, 1, 2, 3, 5, 8. Mi a következő szám, és hogyan képződnek a tagok?',
      show: [{ t: 'iras', text: '1, 1, 2, 3, 5, 8, …', at: 0.25 }, { t: 'jel', text: '?', at: 0.75 }] },
    { say: 'Gondolkodj rajta! A választ a videóban megkapod.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: mi a sorozat, hogyan adjuk meg képlettel és rekurzióval, hogyan ábrázoljuk, és mikor monoton vagy korlátos.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Mi a sorozat?', szo: 'mi a sorozat' },
        { html: 'Képlet és rekurzió', szo: 'rekurzióval' },
        { html: 'A sorozat grafikonja', szo: 'ábrázoljuk' },
        { html: 'Monoton, korlátos', szo: 'monoton' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 9. Sorozatok · 9.1', title: 'A sorozat fogalma, megadási módjai', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A sorozat fogalma az egész sorozatos témakör alapja. A számtani és a mértani sorozat is erre épül.', show: kiemelt('blue', 'A 9. témakör alapja', 'A számtani és a mértani sorozat is erre épül.') },
      { say: 'Az első részben gyakran kapsz egy képletet, és ki kell számolnod néhány tagot. Ez 2 pont.', show: sor('green', '1', 'I. rész: tagok kiszámítása képletből vagy rekurzióból – 2–3 pont') },
      { say: 'Kérdezhetik azt is, hogy egy szám tagja-e a sorozatnak, és ha igen, hányadik.', show: sor('blue', '2', '„Tagja-e a 125 a sorozatnak? Ha igen, hányadik?”') },
      { say: 'A második részben a sorozat gyakran egy szöveges modell része: lépésről lépésre változó mennyiség.', show: sor('purple', '3', 'II. rész: lépésről lépésre változó mennyiség, rekurzív modell') },
      { say: 'A leggyakoribb pontvesztés: a sorszám nem pozitív egész, és mégis elfogadják. Ma ezt is rendbe tesszük.', show: jegyzet('A sorszám csak <b>pozitív egész</b> lehet!') },
    ] },
    // 3
    { kicker: 'Fogalom', title: 'Mi a sorozat?', steps: [
      { say: 'Ha számokat írunk egymás után, sorban, és mindegyiknek van sorszáma, akkor sorozatot kapunk. Például a négyzetszámok: 1, 4, 9, 16, 25, és így tovább.',
        show: [telj(A.abra('sz', NEGYZET, 'a négyzetszámok sorozata dobozokban, alattuk a sorszám')), cs('sz', { mutat: ['d0', 'd1', 'd2', 'd3', 'd4', 'veg'] })] },
      { say: 'Minden tagnak van sorszáma. Az első tag a 1, a második a 4, az ötödik a 25. Jelölés: a egy, a kettő, a öt.', show: [cs('sz', { mutat: ['k4'] }), sor('blue', '1', `${a(1)} = 1,   ${a(2)} = 4,   …,   ${a(5)} = 25`)] },
      { say: 'Az n-edik tagot a n-nel jelöljük. Itt a n egyenlő n a négyzeten.', show: sor('purple', '2', `n-edik tag:   ${a('n')} = ${N('n')}`) },
      { say: 'A sorozat valójában egy függvény: minden pozitív egész számhoz, a sorszámhoz, hozzárendel egy valós számot, a tagot.',
        show: telj(kiemelt('blue', 'Sorozat', `Olyan függvény, amely minden <b>pozitív egész</b> számhoz (a sorszámhoz) egy valós számot rendel:   n ⟼ ${a('n')}`)) },
    ] },
    // 4
    { kicker: 'Fogalom', title: 'Sorszám és tag: ne keverd össze!', steps: [
      { say: 'Két dolgot mindig válassz szét! Az n a sorszám: csak pozitív egész lehet, 1, 2, 3, és így tovább. Nem lehet nulla, nem lehet negatív, és nem lehet tört.',
        show: sor('blue', 'n', 'sorszám:   n = 1, 2, 3, …      <b>csak pozitív egész</b>') },
      { say: 'Az a n a tag értéke: ez bármilyen valós szám lehet. Negatív, nulla, tört, akár gyök kettő is.', show: sor('purple', `a<sub>n</sub>`, 'tag:   bármilyen valós szám (negatív, 0, tört, √2 …)') },
      { say: 'Nézd ezt a sorozatot: a n egyenlő mínusz 1 az n-ediken. A tagjai: mínusz 1, 1, mínusz 1, 1, és így tovább.',
        show: [telj(A.abra('alt', ALT, 'a mínusz 1 az n-ediken sorozat: mínusz 1 és 1 váltakozik')), sor('blue', '1', `${a('n')} = ${K('(−1)', 'n')}:   −1, 1, −1, 1, …`)] },
      { say: 'Végtelen sok tagja van, de csak két értéket vesz fel: a mínusz 1-et és az 1-et. Az értékkészlete tehát mínusz 1 és 1.', show: eredmeny('végtelen sok tag, de az értékkészlet:   {−1; 1}') },
      { say: 'Jelölés: a teljes sorozatot a n zárójelben jelöli, a n zárójel nélkül egyetlen tag.', show: jegyzet(`(${a('n')}): a teljes sorozat;      ${a('n')}: az n-edik tag`) },
    ] },
    // 5
    { kicker: 'Grafikon', title: 'A sorozat grafikonja: különálló pontok', steps: [
      { say: 'A sorozat függvény, ezért ábrázolhatjuk is. Vegyük az a n egyenlő 3n mínusz 1 sorozatot! Az első tag 2, a második 5, a harmadik 8.',
        show: [GR('g', GRAF, 'koordináta-rendszer, a vízszintes tengelyen n, a függőlegesen a n'), sor('blue', '1', `${a('n')} = 3n − 1:   ${a(1)} = 2,   ${a(2)} = 5,   ${a(3)} = 8`)] },
      { say: 'Minden taghoz egy pont tartozik: az első pont az 1; 2, a második a 2; 5, és így tovább.', show: [cs('g', { mutat: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'] }), sor('blue', '2', `pontok:   (n; ${a('n')}) = (1; 2),   (2; 5),   (3; 8), …`)] },
      { say: 'A pontokat nem kötjük össze! Két egész szám között, például 2,5-nél, a sorozat nincs értelmezve.', show: [cs('g', { mutat: ['vonal'] }), sor('red', '✗', 'összekötni <b>tilos</b>: n = 2,5 nem sorszám!')] },
      { say: 'A sorozat grafikonja tehát különálló pontokból áll.', show: [cs('g', { rejt: ['vonal'] }), eredmeny('A grafikon: különálló pontok')] },
      { say: 'Figyeld meg: a pontok egy egyenesen vannak, mert a képlet lineáris. Az ilyen sorozat a számtani sorozat, erről szól a következő videó.', show: jegyzet('Egyenesen vannak a pontok? Ez a számtani sorozat (9.2).') },
    ] },
    // 6
    { kicker: 'Megadás', title: '1. megadás: explicit képlettel', steps: [
      { say: 'A sorozatot többféleképpen megadhatjuk. Az első: képlettel. Ilyenkor a képlet közvetlenül az n-ből adja meg a n-et. Ezt explicit képletnek hívjuk.',
        show: kiemelt('blue', 'Explicit (zárt) képlet', `${a('n')} közvetlenül az n-ből számolható, pl.   ${a('n')} = 2${N('n')} − 5`) },
      { say: 'Számoljuk ki az első tagokat! n helyére 1-et írok: 2-szer 1, mínusz 5, az mínusz 3. A második: 8 mínusz 5, az 3.',
        show: [telj(A.abra('e', EXPL, 'az első öt tag dobozokban')), cs('e', { mutat: ['d0', 'd1', 'd2', 'd3', 'd4', 'veg'] }), sor('blue', '1', `${a(1)} = 2 · ${N('1')} − 5 = −3,      ${a(2)} = 2 · ${N('2')} − 5 = 3`)] },
      { say: 'A negyedik tag: 2-szer 16, mínusz 5, az 27.', show: [cs('e', { mutat: ['k3'] }), sor('blue', '2', `${a(4)} = 2 · ${N('4')} − 5 = 32 − 5 = 27`)] },
      { say: 'És a nagy előny: a századik tagot is egyetlen behelyettesítéssel megkapod, nem kell az előző 99-et kiszámolni. 2-szer 10 ezer, mínusz 5, az 19 995.', show: sor('purple', '3', `${a(100)} = 2 · ${N('100')} − 5 = 19 995`) },
      { say: 'Az explicit képlettel bármelyik tag azonnal megvan.', show: eredmeny('Explicit képlet: <b>bármelyik tag</b> egy behelyettesítéssel') },
    ] },
    // 7
    { kicker: 'Megadás', title: 'Tagja-e a sorozatnak?', steps: [
      { say: 'Gyakori kérdés: tagja-e a 125 az a n egyenlő 4n mínusz 7 sorozatnak? Ha igen, hányadik tagja?', show: sor('blue', '❓', `${a('n')} = 4n − 7.   Tagja-e a 125? És a 100?`) },
      { say: 'Megoldjuk az a n egyenlő 125 egyenletet: 4n mínusz 7 egyenlő 125. Mindkét oldalhoz hozzáadok 7-et: 4n egyenlő 132.', show: [lev('4n − 7', '125', '+ 7'), lev('4n', '132', ': 4')] },
      { say: 'Osztok 4-gyel: n egyenlő 33. Ez pozitív egész, tehát a 125 a 33. tag.', show: lev('n', '33', 'pozitív egész ✓') },
      { say: 'Ellenőrzés: 4-szer 33 az 132, mínusz 7, az 125.', show: ELL(`${a(33)} = 4 · 33 − 7 = 125 ✓`) },
      { say: 'Most a 100-zal: 4n mínusz 7 egyenlő 100. Hozzáadok 7-et: 4n egyenlő 107.', show: [lev('4n − 7', '100', '+ 7', { tone: 'red' }), lev('4n', '107', ': 4', { tone: 'red' })] },
      { say: 'Osztok 4-gyel: n egyenlő 26,75. Ez nem egész szám, tehát a 100 nem tagja a sorozatnak.', show: lev('n', '26,75', 'nem egész: <b>nem tag</b>', { tone: 'red' }) },
    ] },
    // 8
    { kicker: 'Megadás', title: 'Másodfokú képletnél két megoldás is lehet', steps: [
      { say: 'Másodfokú képletnél két megoldás is lehet. Nézd az a n egyenlő n négyzet mínusz 7n plusz 10 sorozatot! Tagja-e a mínusz 2?', show: sor('blue', '❓', `${a('n')} = ${N('n')} − 7n + 10.   Tagja-e a −2?`) },
      { say: 'Felírom az egyenletet: n négyzet mínusz 7n plusz 10 egyenlő mínusz 2. Hozzáadok 2-t, hogy a jobb oldalon nulla legyen: n négyzet mínusz 7n plusz 12 egyenlő nulla.',
        show: [lev(`${N('n')} − 7n + 10`, '−2', '+ 2'), lev(`${N('n')} − 7n + 12`, '0', 'megoldóképlet')] },
      { say: 'Megoldóképlet: 7 plusz-mínusz gyök alatt 49 mínusz 48, per 2. A gyökjel alatt 1 marad, a gyöke is 1.', show: [lev('n<sub>1,2</sub>', tort('7 ± √(49 − 48)', '2')), lev('n<sub>1,2</sub>', tort('7 ± 1', '2'))] },
      { say: 'A plusz ággal 8 per 2, az 4. A mínusz ággal 6 per 2, az 3. Mindkettő pozitív egész! A mínusz 2 kétszer is szerepel: ez a harmadik és a negyedik tag.',
        show: [lev('n<sub>1</sub>', '4', 'pozitív egész ✓'), lev('n<sub>2</sub>', '3', 'pozitív egész ✓')] },
      { say: 'A recept: oldd meg az a n egyenlő c egyenletet, és csak a pozitív egész gyököt fogadd el!', show: kiemelt('amber', 'Tagja-e a c?', `Oldd meg:   ${a('n')} = c.   Csak a <b>pozitív egész</b> n jó; negatív vagy tört gyököt indokolással vess el!`) },
    ] },
    // 9
    { kicker: 'Megadás', title: '2. megadás: rekurzióval', steps: [
      { say: 'A második megadási mód a rekurzió. Itt azt mondjuk meg, hogyan kapjuk a következő tagot az előzőből.',
        show: kiemelt('purple', 'Rekurzív megadás', 'kezdőtag   +   szabály: hogyan jön a következő tag az előző(k)ből') },
      { say: 'Két dolog kell hozzá: a kezdőtag, és a képzési szabály. Például: a egy egyenlő 3, és a n plusz egy egyenlő 2-szer a n mínusz 1.',
        show: [telj(A.abra('r', REK, 'a rekurzív sorozat tagjai dobozokban, közöttük nyilak: kétszeres mínusz 1')), sor('blue', '1', `${a(1)} = 3,      ${a('n+1')} = 2 · ${a('n')} − 1`)] },
      { say: 'A következő tag: az előző kétszerese, mínusz 1. 3-ból 5 lesz, 5-ből 9, 9-ből 17, 17-ből 33.', show: cs('r', { mutat: ['y0', 'd1', 'y1', 'd2', 'y2', 'd3', 'y3', 'd4'] }) },
      { say: 'Az a n plusz egy mindig a következő tag, az a n az aktuális. Ugyanezt jelenti: a n egyenlő 2-szer a n mínusz egy, mínusz 1, ha n legalább 2.', show: sor('purple', '2', `${a('n+1')} = 2${a('n')} − 1      ugyanaz, mint      ${a('n')} = 2${a('n−1')} − 1   (n ≥ 2)`) },
      { say: 'A hátránya: a 100. taghoz ki kell számolni az előző 99-et. Ezért szeretünk explicit képletet találni.', show: jegyzet(`Rekurzióval ${a(100)}-hoz kell az összes előző tag!`) },
    ] },
    // 10
    { kicker: 'Megadás', title: 'Figyelj az indexre!', steps: [
      { say: 'Ha a szabályban az n is szerepel, figyelj! Legyen a egy egyenlő 4, és a n plusz egy egyenlő a n plusz 2n.', show: sor('blue', '❓', `${a(1)} = 4,      ${a('n+1')} = ${a('n')} + 2n`) },
      { say: 'A második taghoz n egyenlő 1-et írunk, mert a kettő az a egy plusz egy. a kettő egyenlő a egy plusz 2-szer 1, az 6.',
        show: [telj(A.abra('i', INDEX, 'a tagok dobozokban, közöttük nyilak: plusz 2-szer 1, plusz 2-szer 2, plusz 2-szer 3')), cs('i', { mutat: ['y0', 'd1'] }), sor('green', '1', `n = 1:   ${a(2)} = ${a(1)} + 2 · 1 = 6`)] },
      { say: 'A harmadik taghoz n egyenlő 2: a három egyenlő 6 plusz 4, az 10. A negyedikhez n egyenlő 3: 10 plusz 6, az 16.', show: [cs('i', { mutat: ['y1', 'd2', 'y2', 'd3'] }), sor('green', '2', `n = 2:   ${a(3)} = 6 + 4 = 10;      n = 3:   ${a(4)} = 10 + 6 = 16`)] },
      { say: 'A tipikus hiba: a második taghoz n egyenlő 2-t írnak, és 8 jön ki. Mindig az a n plusz egy indexéből számold vissza az n-et!', show: jegyzet(`${a(2)}-höz n = 1 kell (mert 2 = 1 + 1), nem n = 2!`) },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: Fibonacci', steps: [
      { say: 'És itt a videó eleji kérdés! 1, 1, 2, 3, 5, 8. Mi a következő?', show: telj(A.abra('f', FIB, 'a Fibonacci-sorozat tagjai dobozokban')) },
      { say: 'Nézd meg a 2-t: 1 plusz 1. A 3: 1 plusz 2. Az 5: 2 plusz 3. Minden tag az előző kettő összege!', show: [cs('f', { mutat: ['k3+k4'] }), sor('blue', '1', '1 + 1 = 2,   1 + 2 = 3,   2 + 3 = 5,   3 + 5 = 8')] },
      { say: 'A következő tehát 5 plusz 8, az 13. Utána 8 plusz 13, az 21.', show: [cs('f', { rejt: ['k3', 'k4'], mutat: ['k4+k5', 'd6', 'd7'] }), valasz('A következő tag: 5 + 8 = <b>13</b>, utána 21')] },
      { say: 'Ez a híres Fibonacci-sorozat. Rekurzióval adjuk meg, de most két kezdőtag kell, mert minden tag az előző kettőtől függ.', show: sor('purple', '2', `${a(1)} = 1,   ${a(2)} = 1,      ${a('n+2')} = ${a('n')} + ${a('n+1')}`) },
      { say: 'Ha egy tag az előző kettőtől függ, két kezdőtagot kell megadni. Egy kezdőtagból nem tudnánk elindulni.', show: jegyzet('Az előző kettőből számolunk? Akkor <b>két kezdőtag</b> kell!') },
    ] },
    // 12
    { kicker: 'Képletkeresés', title: 'Képlet az első tagokból', steps: [
      { say: 'Gyakori feladat: adott az első néhány tag, add meg a képletet! Ezeket érdemes felismerni.', show: fej(['Első tagok', 'Mi ez?', 'Képlet'], '1fr 1fr 1fr') },
      { say: 'A páros számok: 2n. A páratlanok: 2n mínusz 1.', show: [tabla(['2, 4, 6, 8, …', 'páros számok', `${a('n')} = 2n`], '1fr 1fr 1fr'), tabla(['1, 3, 5, 7, …', 'páratlan számok', `${a('n')} = 2n − 1`], '1fr 1fr 1fr')] },
      { say: 'A négyzetszámok: n négyzet. A 2 hatványai: 2 az n-ediken.', show: [tabla(['1, 4, 9, 16, …', 'négyzetszámok', `${a('n')} = ${N('n')}`], '1fr 1fr 1fr'), tabla(['2, 4, 8, 16, …', '2 hatványai', `${a('n')} = ${K('2', 'n')}`], '1fr 1fr 1fr')] },
      { say: 'Váltakozó előjel: mínusz 1 az n-ediken, ha mínusszal indul, és mínusz 1 az n plusz egyediken, ha plusszal.', show: tabla(['−1, 1, −1, 1, …', 'váltakozó előjel', `${a('n')} = ${K('(−1)', 'n')}`], '1fr 1fr 1fr') },
      { say: 'Törtnél a számlálót és a nevezőt külön nézd! Egy ketted, kettő ötöd, három nyolcad, négy tizenegyed: a számláló n, a nevező 3n mínusz 1.', show: sor('purple', '💡', `${tort(1, 2)}, ${tort(2, 5)}, ${tort(3, 8)}, ${tort(4, 11)}, …   ⟶   számláló: n,   nevező: 3n − 1   ⟶   ${a('n')} = ${tort('n', '3n − 1')}`) },
      { say: 'És mindig ellenőrizz legalább három taggal! Így kiderül, ha elcsúszott az index.', show: jegyzet('Ellenőrizd a képletet n = 1, 2, 3-ra! (2n + 1 vagy 2n − 1?)') },
    ] },
    // 13
    { kicker: 'Monotonitás', title: 'Növekvő, csökkenő, nem monoton', steps: [
      { say: 'Most nézzük meg, hogyan viselkedik a sorozat! Ha minden tag nagyobb az előzőnél, a sorozat szigorúan monoton növekvő.',
        show: [telj(A.abra('h', HAROM, 'három kis grafikon: egy növekvő, egy csökkenő és egy váltakozó sorozat pontjai')), cs('h', { mutat: [S.mind('m0_p', 1, 6)] }), sor('green', '↗', `szigorúan növekvő:   ${a('n+1')} &gt; ${a('n')}   minden n-re`)] },
      { say: 'Ha minden tag kisebb az előzőnél, szigorúan monoton csökkenő. Ilyen a 6 per n: 6, 3, 2, 1,5, és így tovább.', show: [cs('h', { mutat: [S.mind('m1_p', 1, 6)] }), sor('blue', '↘', `szigorúan csökkenő:   ${a('n+1')} &lt; ${a('n')}   minden n-re`)] },
      { say: 'Ha a tagok hol nőnek, hol csökkennek, a sorozat nem monoton. Ilyen a mínusz 1 az n-ediken szorozva n-nel: mínusz 1, 2, mínusz 3, 4.', show: [cs('h', { mutat: [S.mind('m2_p', 1, 6)] }), sor('red', '↕', 'nem monoton:   hol nő, hol csökken (−1, 2, −3, 4, …)')] },
      { say: 'A 3n mínusz 1-nél ezt számolással is látjuk: a következő tag mínusz az előző mindig 3. Pozitív, tehát a sorozat szigorúan nő.', show: sor('green', '✓', `${a('n+1')} − ${a('n')} = (3n + 2) − (3n − 1) = 3 &gt; 0   ⟶   szigorúan növekvő`) },
    ] },
    // 14
    { kicker: 'Monotonitás', title: 'Nem elég az első három tag!', steps: [
      { say: 'Vigyázz! Nézd az a n egyenlő n négyzet mínusz 6n plusz 10 sorozatot. Az első három tag: 5, 2, 1. Csökkenőnek látszik!',
        show: [GR('v', VOLGY, 'a sorozat pontjai: lefelé, majd felfelé haladnak'), cs('v', { mutat: ['p1', 'p2', 'p3'] }), sor('blue', '1', `${a(1)} = 5,   ${a(2)} = 2,   ${a(3)} = 1   …   csökken?`)] },
      { say: 'De a negyedik tag 2, az ötödik 5, a hatodik 10. Innentől nő! A sorozat tehát nem monoton.', show: [cs('v', { mutat: ['p4', 'p5', 'p6'] }), sor('red', '2', `${a(4)} = 2,   ${a(5)} = 5,   ${a(6)} = 10   ⟶   <b>nem monoton</b>`)] },
      { say: 'A tanulság: a monotonitáshoz minden n-re kell indoklás. Ahhoz, hogy nem monoton, elég egy ellenpélda.', show: kiemelt('amber', 'Indoklás', 'monoton: <b>minden</b> n-re kell indoklás;      nem monoton: <b>egy ellenpélda</b> elég') },
      { say: 'Még egy különleges eset: az állandó sorozat, például 5, 5, 5. Ez monoton növekvő és monoton csökkenő is, de nem szigorúan.', show: sor('purple', '=', `${a('n')} = 5:   ${a('n+1')} = ${a('n')}   ⟶   növekvő és csökkenő is, de nem szigorúan`) },
    ] },
    // 15
    { kicker: 'Korlátosság', title: 'Korlátos sorozat', steps: [
      { say: 'Az utolsó fogalom a korlátosság. Nézd a 6 per n sorozatot: 6, 3, 2, 1,5, és így tovább.', show: [GR('k', KORLAT, 'a hat per n sorozat pontjai, egy vízszintes sávban'), cs('k', { mutat: [S.mind('p', 1, 8)] }), sor('blue', '1', `${a('n')} = ${tort(6, 'n')}:   6, 3, 2, 1,5, 1,2, …`)] },
      { say: 'Egyik tag sem nagyobb 6-nál. A 6 egy felső korlát.', show: [cs('k', { mutat: ['K+Kc'] }), sor('amber', '2', `${a('n')} ≤ 6   ⟶   felső korlát: 6`)] },
      { say: 'És mindegyik tag pozitív: a 0 egy alsó korlát.', show: [cs('k', { mutat: ['k+kc'] }), sor('green', '3', `${a('n')} &gt; 0   ⟶   alsó korlát: 0`)] },
      { say: 'Ha van alsó és felső korlát is, a sorozat korlátos. A grafikonon: minden pont egy vízszintes sávban van.', show: [cs('k', { mutat: ['sav'] }), eredmeny('alulról és felülről is korlátos   ⟶   <b>korlátos</b>')] },
      { say: 'A 3n mínusz 1 sorozat viszont felülről nem korlátos: a tagjai minden határon túl nőnek. Alulról korlátos, hiszen a legkisebb tagja 2.', show: jegyzet('3n − 1: alulról korlátos (≥ 2), felülről <b>nem</b>') },
    ] },
    // 16
    { kicker: 'Összegsorozat', title: 'Tag az összegből', steps: [
      { say: 'Néha nem a tagokat adják meg, hanem az első n tag összegét. Ezt S n-nel jelöljük.', show: kiemelt('blue', 'Az első n tag összege', `S<sub>n</sub> = ${a(1)} + ${a(2)} + … + ${a('n')}`) },
      { say: 'Legyen az összeg S n egyenlő n négyzet plusz 2n. Az első tag maga az első összeg: S egy egyenlő 3, tehát a egy egyenlő 3.', show: sor('blue', '1', `S<sub>n</sub> = ${N('n')} + 2n:      ${a(1)} = S<sub>1</sub> = 3`) },
      { say: 'Az első két tag összege S kettő, az 8. Ebből elveszem az első tagot: a kettő egyenlő 8 mínusz 3, az 5.', show: sor('blue', '2', `${a(2)} = S<sub>2</sub> − S<sub>1</sub> = 8 − 3 = 5`) },
      { say: 'Általában: az n-edik tag az S n mínusz az S n mínusz egy. Az első n tag összegéből elvesszük az első n mínusz 1 tag összegét, és csak az n-edik marad.', show: eredmeny(`${a('n')} = S<sub>n</sub> − S<sub>n−1</sub>   (n ≥ 2),      ${a(1)} = S<sub>1</sub>`) },
      { say: 'Itt például a tizedik tag: S tíz mínusz S kilenc. 120 mínusz 99, az 21.', show: [sor('purple', '3', `${a(10)} = S<sub>10</sub> − S<sub>9</sub> = 120 − 99 = 21`), ELL(`${a(1)} + ${a(2)} = 3 + 5 = 8 = S<sub>2</sub> ✓`)] },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az a n egyenlő n négyzet mínusz 3n sorozatban mennyi az ötödik tag, és tagja-e a 40? A b sorozatban b egy egyenlő 2, és b n plusz egy egyenlő b n négyzet mínusz 1. Mennyi a b négy? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: `a)  ${a('n')} = ${N('n')} − 3n.   Mennyi ${a(5)}?   Tagja-e a 40 a sorozatnak? Ha igen, hányadik?\nb)  b<sub>1</sub> = 2,   b<sub>n+1</sub> = ${N('b<sub>n</sub>')} − 1.   Mennyi b<sub>4</sub>?` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az ötödik tag: 25 mínusz 15, az 10.', show: sor('blue', 'a', `${a(5)} = ${N('5')} − 3 · 5 = 25 − 15 = 10`) },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz! – megoldás', steps: [
      { say: 'Tagja-e a 40? Az egyenlet: n négyzet mínusz 3n egyenlő 40. Kivonok 40-et, hogy a jobb oldalon nulla legyen.', show: [lev(`${N('n')} − 3n`, '40', '− 40'), lev(`${N('n')} − 3n − 40`, '0', 'megoldóképlet')] },
      { say: 'Megoldóképlet: 3 plusz-mínusz gyök alatt 9 plusz 160, per 2. A gyökjel alatt 169, a gyöke 13.', show: [lev('n<sub>1,2</sub>', tort('3 ± √(9 + 160)', '2')), lev('n<sub>1,2</sub>', tort('3 ± 13', '2'))] },
      { say: 'A gyökök: 16 per 2, az 8, és mínusz 10 per 2, az mínusz 5. A mínusz 5 nem lehet sorszám, tehát a 40 a nyolcadik tag.', show: [lev('n<sub>1</sub>', '8', 'pozitív egész ✓'), lev('n<sub>2</sub>', '−5', 'nem sorszám ✗')] },
      { say: 'Ellenőrzés: 64 mínusz 24, az 40.', show: ELL(`${a(8)} = 64 − 24 = 40 ✓`) },
      { say: 'A b részben lépésenként: 2-ből 4 mínusz 1, az 3. 3-ból 9 mínusz 1, az 8. 8-ból 64 mínusz 1, az 63.', show: sor('purple', 'b', 'b<sub>2</sub> = 4 − 1 = 3,   b<sub>3</sub> = 9 − 1 = 8,   b<sub>4</sub> = 64 − 1 = 63') },
      { say: 'Ha a mínusz 5-öt is elfogadtad, ne feledd: a sorszám csak pozitív egész lehet!', show: valasz(`${a(5)} = <b>10</b>;   a 40 a <b>8.</b> tag;   b<sub>4</sub> = <b>63</b>`) },
    ] },
    // 19
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A sorozat függvény: a pozitív egész sorszámokhoz valós számokat rendel. A grafikonja különálló pontokból áll.', show: sor('blue', '1', `sorozat: n ⟼ ${a('n')},   n pozitív egész;   grafikon: különálló pontok`) },
      { say: 'Megadhatjuk explicit képlettel, ilyenkor bármelyik tag azonnal megvan. Vagy rekurzióval: kezdőtag és szabály.', show: sor('purple', '2', `explicit: ${a('n')} = …n…;      rekurzív: ${a(1)} és ${a('n+1')} = …${a('n')}…`) },
      { say: 'Tagja-e: oldd meg az a n egyenlő c egyenletet, és csak a pozitív egész gyök jó.', show: sor('green', '3', `tagja-e?   ${a('n')} = c,   n pozitív egész`) },
      { say: 'Monoton: minden tag nagyobb, vagy minden tag kisebb az előzőnél. Korlátos: minden tag egy sávban van.', show: sor('amber', '4', 'monoton: mindig nő / mindig csökken;      korlátos: minden tag egy sávban') },
      { say: 'A következő videóban érettségi feladatokon gyakorolunk, utána jön a számtani és a mértani sorozat. Ügyes voltál, szia!', show: eredmeny('Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
