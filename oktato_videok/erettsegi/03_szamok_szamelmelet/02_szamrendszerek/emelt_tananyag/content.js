// Érettségi · 3. Számok és számelmélet · 3.2 Számrendszerek · EMELT SZINTŰ TANANYAG + FELADATOK
// Forrás: skillup-academy/src/components/math/graduation/topics/03-szamok-szamelmelet/02-szamrendszerek (theory.tsx, emelt rész)
// Érettségi feladat: 2021. október, emelt 3. b) (7 pont). A 2024. május, emelt 2. a) a 2.3 E videóban szerepelt, itt csak visszautalás.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 13.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const bal = (id, html, leiras, w) => ({ ...A.abra(id, html, leiras), w, bal: true });

// Bitcsoportok: a 2-es jegyek dobozokban, alattuk jobbról hármas (8-as) és négyes (16-os) csoportok kapcsos vonallal.
//   kulcsok: o0, o1 … (a 8-as csoportok, balról), x0, x1 … (a 16-os csoportok, balról)
function bitek(bits, o8, o16) {
  const s = 96, x0 = 230, n = bits.length, W = x0 + n * s + 20, X = (i) => x0 + i * s;
  let b = A.tx(x0 - 30, 70, '2-es:', 50, { a: 'end', c: A.TON.blue });
  [...bits].forEach((c, i) => { b += `<rect x="${X(i) + 6}" y="20" width="${s - 12}" height="100" rx="14" fill="#fff" stroke="${A.TON.blue}" stroke-width="5"/>` + A.tx(X(i) + s / 2, 72, c, 60); });
  const csop = (L, y, pre, tone, cim) => {
    let h = A.tx(x0 - 30, y + 62, cim, 50, { a: 'end', c: tone });
    let jobb = n;
    const R = [];
    for (let q = L.length - 1; q >= 0; q--) { const [hossz, jegy] = L[q]; const bal = jobb - hossz; R.unshift([bal, jobb, jegy]); jobb = bal; }
    R.forEach(([i1, i2, jegy], q) => { const a = X(i1) + 12, c = X(i2) - 12, m = (a + c) / 2;
      h += A.resz(pre + q, A.huz(`M${a} ${y}V${y + 18}H${c}V${y}M${m} ${y + 18}V${y + 32}`, tone, 5) + A.tx(m, y + 70, jegy, 62, { c: tone }), true); });
    return h;
  };
  b += csop(o8, 140, 'o', A.TON.green, '8-as:') + csop(o16, 250, 'x', A.TON.purple, '16-os:');
  return A.svg(W, 360, b);
}
const BITEK = bitek('11010110', [[2, '3'], [3, '2'], [3, '6']], [[4, 'D'], [4, '6']]);

// Írásbeli művelet oszlopokban: felso, also (jegyek), op ('+' vagy '−'), ered (jegyek), jelek: az oszlopok fölé írt kis számok (jobbról: [egyesek, …]),
//   alap: a szám mögötti index. Kulcsok: e0, e1 … (az eredmény jegyei jobbról), k0, k1 … (a jelek jobbról)
function irasbeli(felso, also, op, ered, jelek, alap) {
  const n = Math.max(felso.length, also.length, ered.length), s = 92, x0 = 110, W = x0 + n * s + 90, X = (j) => x0 + (n - 1 - j) * s + s / 2;
  const sorJegyek = (str, y, pre, rejt, c) => [...str].reverse().map((d, j) => (pre ? A.resz(pre + j, A.tx(X(j), y, d, 70, { c }), rejt) : A.tx(X(j), y, d, 70, { c }))).join('');
  let b = sorJegyek(felso, 130, '', false) + sorJegyek(also, 220, '', false) + A.tx(x0 - 40, 220, op, 70);
  b += A.tx(X(0) + 62, 150, alap, 36, { c: '#43507a' }) + A.tx(X(0) + 62, 240, alap, 36, { c: '#43507a' });
  b += `<path d="M${x0 - 70} 268H${x0 + n * s + 20}" stroke="${A.INK}" stroke-width="6" stroke-linecap="round"/>`;
  b += sorJegyek(ered, 320, 'e', true, A.TON.green) + A.resz('ea', A.tx(X(0) + 62, 340, alap, 36, { c: A.TON.green }), true);
  jelek.forEach((t, j) => { if (t) b += A.resz('k' + j, A.tx(X(j), 50, t, 44, { c: A.TON.red }), true); });
  return A.svg(W, 370, b);
}
const OSSZEAD = irasbeli('432', '244', '+', '1231', ['', '1', '1', '1'], '5');
const KIVON = irasbeli('312', '143', '−', '114', ['2+5', '0+5', '2'], '5');

module.exports = {
  id: 'erettsegi_3_2_emelt_szamrendszerek',
  course: 'Érettségi · Emelt szint · 3. Számok és számelmélet',
  lesson: 'Számrendszerek emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a számrendszerek emelt szintű kiegészítője. Az előző videóra építünk: az átváltás oda és vissza már menjen!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Írd fel a 121-et bármelyik 2-nél nagyobb alapú számrendszerben, és számold ki, mennyi tízesben! Hármasban, ötösben, hetesben. Mindig négyzetszám jön ki. Miért?',
      show: [{ t: 'iras', text: '121₃   121₅   121₇ …', at: 0.3 }, { t: 'iras', text: 'mindig négyzetszám!', at: 0.65 }, { t: 'jel', text: '?', at: 0.9 }] },
    { say: 'Próbáld ki egy-kettőre! A videó közben megmutatom, miért van ez így.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: hány jegyű egy szám, hogyan váltunk gyorsan kettesből nyolcasba, hogyan adunk össze ötös számrendszerben, és mi a helyzet az ismeretlen alappal.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Hány jegyű?', szo: 'jegyű' },
        { html: 'Bitcsoportok: 2 ⟷ 8 ⟷ 16', szo: 'nyolcasba' },
        { html: 'Írásbeli műveletek', szo: 'adunk' },
        { html: 'Ismeretlen alap', szo: 'ismeretlen' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 3.2', title: 'Számrendszerek emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten az átváltás már csak eszköz. Két feladatsorban volt számrendszer, és mindkétszer más témával együtt.',
        show: kiemelt('purple', 'Az átváltás csak eszköz', '13 emelt feladatsorból 2-ben: kombinatorikával és valószínűséggel együtt.') },
      { say: 'Kérdezhetik, hány adott tulajdonságú szám van egy számrendszerben. Ez kombinatorika.', show: sor('blue', '1', 'hány ilyen szám van?   ⟶   kombinatorika, valószínűség') },
      { say: 'Kérhetnek műveletet közvetlenül egy másik számrendszerben, vagy oszthatóságot.', show: sor('green', '2', 'műveletek és oszthatóság más alapban') },
      { say: 'És lehet maga az alapszám az ismeretlen. Ilyenkor egyenletet kell megoldani.', show: sor('amber', '3', 'ismeretlen alap   ⟶   egyenlet, kikötéssel') },
    ] },
    // 3
    { kicker: 'Jegyek száma', title: 'Hány jegyű?', steps: [
      { say: 'Tízesben a háromjegyű számok 100-tól 999-ig tartanak. Vagyis 10 a négyzeten a legkisebb, és 10 a köbön már túl nagy.',
        show: sor('blue', '10', 'háromjegyű:   10<sup>2</sup> = 100 ≤ x &lt; 1000 = 10<sup>3</sup>') },
      { say: 'Ugyanez bármilyen alapban: egy szám pontosan akkor n jegyű az a-as számrendszerben, ha a az n mínusz egyediken legalább akkora, és a az n-ediken már nagyobb nála.',
        show: { ...kiemelt('purple', 'n jegyű az a-as számrendszerben', 'a<sup>n − 1</sup> ≤ x &lt; a<sup>n</sup>'), teljes: true } },
      { say: 'Hány jegyű a 100 kettesben? 64 kisebb nála, a 128 már nagyobb. A 64 a 2 a hatodikon, tehát a 100 hétjegyű.',
        show: sor('green', '1', '2<sup>6</sup> = 64 ≤ 100 &lt; 128 = 2<sup>7</sup>   ⟶   <b>7 jegyű</b>   (1100100<sub>2</sub>)') },
      { say: 'És fordítva: melyek a háromjegyű számok nyolcasban? A legkisebb az 1, 0, 0, az 64. A legnagyobb a 7, 7, 7, ami 1000 mínusz 1 nyolcasban, vagyis 511.',
        show: sor('amber', '2', 'nyolcasban háromjegyű:   100<sub>8</sub> = 64   …   777<sub>8</sub> = 511') },
      { say: 'Ezt jegyezd meg, mert mindjárt egy érettségi feladatban kelleni fog!', show: jegyzet('A legnagyobb n jegyű: a<sup>n</sup> − 1, a legkisebb: a<sup>n − 1</sup>') },
    ] },
    // 4
    { kicker: 'Bitcsoportok', title: 'Kettesből nyolcasba és tizenhatosba', steps: [
      { say: 'A nyolc a 2 a harmadikon, a tizenhat a 2 a negyediken. Ezért ezek között az átváltás tízes számrendszer nélkül megy!',
        show: A.abra('b', BITEK, '11010110 kettesben: hármas és négyes csoportok jobbról') },
      { say: 'Nyolcasba: jobbról hármas csoportokra bontom a jegyeket. 110 az 6, 010 az 2, és a maradék 11 az 3.',
        show: [cs('b', { mutat: ['o2', 'o1', 'o0'] }), sor('green', '8', '11 | 010 | 110   ⟶   <b>326<sub>8</sub></b>')] },
      { say: 'Tizenhatosba: jobbról négyes csoportok. 0110 az 6, 1101 az 13, vagyis D.',
        show: [cs('b', { mutat: ['x1', 'x0'] }), sor('purple', '16', '1101 | 0110   ⟶   <b>D6<sub>16</sub></b>')] },
      { say: 'Ellenőrizzük tízesben! Mindhárom 214.',
        show: valasz('11010110<sub>2</sub> = 3 · 64 + 2 · 8 + 6 = 13 · 16 + 6 = <b>214</b>') },
      { say: 'Mindig jobbról csoportosíts! A bal szélső csoport lehet rövidebb, azt gondolatban nullákkal egészítsd ki.',
        show: jegyzet('Mindig <b>jobbról</b> csoportosíts!') },
    ] },
    // 5
    { kicker: 'Műveletek', title: 'Írásbeli összeadás ötös számrendszerben', steps: [
      { say: 'Adjuk össze ötös számrendszerben a 432-t és a 244-et! Pont úgy, mint az iskolában, egy különbséggel: nem tíznél, hanem ötnél váltunk.',
        show: bal('o', OSSZEAD, '432₅ + 244₅ írásbeli összeadás', 600) },
      { say: 'Egyesek: 2 meg 4 az 6. Ez egy ötös és még 1. Leírom az 1-et, és viszek 1-et.',
        show: [cs('o', { mutat: ['e0', 'k1'] }), sor('blue', '1', '2 + 4 = 6 = 1 · 5 + <b>1</b>   ⟶   írok 1-et, viszek 1-et')] },
      { say: 'Ötösök: 3 meg 4 meg az átvitt 1, az 8. Ez 1 ötös és 3. Leírom a 3-at, viszek 1-et.',
        show: [cs('o', { mutat: ['e1', 'k2'] }), sor('blue', '2', '3 + 4 + 1 = 8 = 1 · 5 + <b>3</b>')] },
      { say: 'Huszonötösök: 4 meg 2 meg 1, az 7. Leírom a 2-t, és az átvitt 1 kerül az elejére.',
        show: [cs('o', { mutat: ['e2', 'k3', 'e3', 'ea'] }), sor('blue', '3', '4 + 2 + 1 = 7 = 1 · 5 + <b>2</b>')] },
      { say: 'Az eredmény 1231 ötösben. Ellenőrzés tízesben: 117 meg 74 az 191, és az 1231 ötösben is 191.',
        show: valasz('1231<sub>5</sub>      117 + 74 = 191 = 125 + 50 + 15 + 1 ✓') },
    ] },
    // 6
    { kicker: 'Műveletek', title: 'Írásbeli kivonás ötös számrendszerben', steps: [
      { say: 'Kivonásnál ugyanígy: ha kölcsönkérsz a szomszédtól, az nem tízet ér, hanem ötöt! Számoljuk ki: 312 mínusz 143 ötösben.',
        show: bal('k', KIVON, '312₅ − 143₅ írásbeli kivonás', 600) },
      { say: 'Egyesek: 2-ből nem vonható ki a 3. Kölcsönkérek egyet a szomszédtól, az itt 5-öt ér: 2 meg 5 az 7, mínusz 3, az 4.',
        show: [cs('k', { mutat: ['k0', 'e0'] }), sor('blue', '1', '2 + 5 = 7,   7 − 3 = <b>4</b>')] },
      { say: 'Ötösök: az 1-ből a kölcsön miatt 0 lett. Ebből sem vonható ki a 4, megint kölcsönkérek: 0 meg 5 az 5, mínusz 4, az 1.',
        show: [cs('k', { mutat: ['k1', 'e1'] }), sor('blue', '2', '0 + 5 = 5,   5 − 4 = <b>1</b>')] },
      { say: 'Huszonötösök: a 3-ból 2 maradt, mínusz 1, az 1.',
        show: [cs('k', { mutat: ['k2', 'e2', 'ea'] }), sor('blue', '3', '2 − 1 = <b>1</b>')] },
      { say: 'Az eredmény 114 ötösben. Tízesben: 82 mínusz 48 az 34, és a 114 ötösben is 34. Stimmel!',
        show: valasz('114<sub>5</sub>      82 − 48 = 34 = 25 + 5 + 4 ✓') },
    ] },
    // 7
    { kicker: 'Oszthatóság', title: 'Oszthatóság más alapban', steps: [
      { say: 'A tízes oszthatósági szabályok nem a tízes számrendszer csodái. Bármilyen alapban működnek, csak más számokra. Három család van.',
        show: kiemelt('purple', 'Az a-as számrendszerben', 'a osztói: <b>utolsó jegy</b>      (a − 1) osztói: <b>jegyösszeg</b>      (a + 1) osztói: <b>váltakozó összeg</b>') },
      { say: 'Az első: az alap osztóinál az utolsó jegy dönt, mert a többi tag mind osztható az alappal. Tízesben így működik a 2-es, 5-ös és 10-es szabály.',
        show: sor('blue', '1', 'a osztói:   az <b>utolsó jegy</b> dönt   (tízesben: 2, 5, 10)') },
      { say: 'A második: az alap mínusz 1 osztóinál a jegyösszeg dönt. Tízesben ez a 9-es és a 3-as szabály.',
        show: sor('green', '2', '(a − 1) osztói:   a <b>jegyösszeg</b> dönt   (tízesben: 3, 9)') },
      { say: 'A harmadik: az alap plusz 1 osztóinál a váltakozó előjelű jegyösszeg. Tízesben ez a 11-es szabály.',
        show: sor('purple', '3', '(a + 1) osztói:   <b>váltakozó összeg</b>   (tízesben: 11)') },
      { say: 'És itt a csapda! A 13 ötösben 3-ra végződik, mégis páros, mert ez a 8. Ötösben ugyanis a 2 az alap mínusz 1-nek, a 4-nek az osztója, tehát a jegyösszeg dönt: 1 meg 3 az 4, páros.',
        show: { ...kiemelt('amber', 'Csapda: páratlan alap', '13<sub>5</sub> = 8 páros, pedig 3-ra végződik!   2 | 4 = 5 − 1   ⟶   jegyösszeg: 1 + 3 = 4'), teljes: true } },
    ] },
    // 8
    { kicker: 'Oszthatóság', title: 'Egy szám, négy kérdés', steps: [
      { say: 'Próbáljuk ki a 231-en ötös számrendszerben! Ez tízesben 50 meg 15 meg 1, vagyis 66.',
        show: sor('blue', '📋', '231<sub>5</sub> = 2 · 25 + 3 · 5 + 1 = <b>66</b>') },
      { say: 'Osztható 5-tel? Az utolsó jegy dönt: 1, tehát nem. Valóban, a 66 nem osztható 5-tel.',
        show: sor('red', '5', 'utolsó jegy: 1   ⟶   nem osztható 5-tel') },
      { say: 'Osztható 4-gyel? A 4 az alap mínusz 1, tehát a jegyösszeg dönt: 2 meg 3 meg 1, az 6. Ez nem osztható 4-gyel, 2 a maradék. A 66 is 2 maradékot ad.',
        show: sor('red', '4', 'jegyösszeg: 6   ⟶   nem osztható 4-gyel, a maradék 2   (66 = 64 + 2)') },
      { say: 'Páros? A 2 osztója a 4-nek, így itt is a jegyösszeg dönt. A 6 páros, tehát a szám is páros.',
        show: sor('green', '2', 'jegyösszeg: 6 páros   ⟶   a szám páros') },
      { say: 'Osztható 6-tal? A 6 az alap plusz 1, a váltakozó összeg dönt, jobbról: 1 mínusz 3 plusz 2, az 0. Az osztható 6-tal, tehát a 66 is. Valóban: 6-szor 11.',
        show: sor('green', '6', 'váltakozó összeg: 1 − 3 + 2 = 0   ⟶   osztható 6-tal   (66 = 6 · 11)') },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 121', steps: [
      { say: 'És itt a videó eleji kérdés! Miért négyzetszám mindig a 121, bármilyen alapban írom fel? Írjuk fel általánosan, a-as alappal!',
        show: sor('blue', '1', '121<sub>a</sub> = 1 · a<sup>2</sup> + 2 · a + 1') },
      { say: 'Ez pont egy nevezetes azonosság: a négyzet plusz 2a plusz 1, az a plusz 1 a négyzeten!',
        show: eredmeny('121<sub>a</sub> = a<sup>2</sup> + 2a + 1 = (a + 1)<sup>2</sup>') },
      { say: 'Hármasban 4 a négyzeten, 16. Ötösben 6 a négyzeten, 36. Hetesben 8 a négyzeten, 64.',
        show: sor('green', '2', '121<sub>3</sub> = 16 = 4<sup>2</sup>      121<sub>5</sub> = 36 = 6<sup>2</sup>      121<sub>7</sub> = 64 = 8<sup>2</sup>') },
      { say: 'Miért kell, hogy az alap 2-nél nagyobb legyen? Mert a számban 2-es jegy van, és kettesben ilyen jegy nincs.',
        show: jegyzet('Kikötés: a &gt; 2, mert a 2 jegy szerepel benne.') },
      { say: 'Sőt, tízesben is igaz: 121 az 11 a négyzeten.', show: valasz('121 = 11<sup>2</sup>   – tízesben is!') },
    ] },
    // 10
    { kicker: 'Ismeretlen alap', title: 'Melyik alapban igaz?', steps: [
      { say: 'Melyik számrendszerben igaz, hogy 23 meg 45 az 101? Első lépés mindig a kikötés! A legnagyobb jegy az 5, tehát az alap legalább 6.',
        show: [{ t: 'feladat', n: 0, szint: 2, html: 'Melyik a alapú számrendszerben igaz:   23<sub>a</sub> + 45<sub>a</sub> = 101<sub>a</sub> ?' }, sor('red', '!', 'kikötés:   a &gt; 5,   a egész')] },
      { say: 'Most mindent tízesbe írunk át, a hatványaival.',
        show: sor('blue', '1', '(2a + 3) + (4a + 5) = a<sup>2</sup> + 1') },
      { say: 'Nullára rendezve: a négyzet mínusz 6a mínusz 7 egyenlő 0. Ennek a gyökei 7 és mínusz 1.',
        show: sor('blue', '2', 'a<sup>2</sup> − 6a − 7 = 0   ⟶   a = 7   vagy   a = −1') },
      { say: 'A mínusz 1 nem lehet alap, a kikötés kizárja. Marad a 7.',
        show: valasz('a = <b>7</b>      ellenőrzés: 17 + 33 = 50 = 49 + 1 ✓') },
      { say: 'Ha a kikötést elhagyod, az az érettségin pontlevonás, akkor is, ha a végeredmény jó!', show: jegyzet('A kikötés pontot ér: mindig írd le!') },
    ] },
    // 11
    { kicker: 'Érettségi feladat', title: 'Nyolcasban és kilencesben is háromjegyű', steps: [
      { say: 'Jöjjön egy érettségi feladat 7 pontért! A nyolcas számrendszerben háromjegyű számok közül választunk egyet. Mennyi a valószínűsége, hogy a kilences számrendszerben is háromjegyű?',
        show: feladat(1, 3, '2021. október · emelt 3. b)', 7, 'A 8-as számrendszerben háromjegyű pozitív egész számok közül véletlenszerűen kiválasztunk egyet. Mennyi a valószínűsége annak, hogy a kiválasztott szám a <b>9-es számrendszerben is háromjegyű</b>?') },
      SZUNET('Állítsd meg a videót, és próbáld meg! Tipp: írd fel a határokat tízesben.'),
      { say: 'A határokat már ismered: nyolcasban a háromjegyűek 64-től 511-ig tartanak. Ez 511 mínusz 63, vagyis 448 szám. Ez az összes eset.',
        show: sor('blue', '1', '8-asban háromjegyű:   100<sub>8</sub> = 64   …   777<sub>8</sub> = 511   ⟶   511 − 63 = <b>448</b>') },
      { say: 'Kilencesben a legkisebb háromjegyű az 1, 0, 0, vagyis 81. Felül nincs gond: az 511 kisebb, mint 729, tehát nem lesz négyjegyű.',
        show: sor('green', '2', '9-esben háromjegyű:   100<sub>9</sub> = 81 ≤ x,   és 511 &lt; 729 = 9<sup>3</sup>') },
      { say: 'A kedvező esetek 81-től 511-ig: 511 mínusz 80, az 431. A valószínűség 431 per 448, nagyjából 0,962.',
        show: valasz(`kedvező: 511 − 80 = 431      P = ${tort('431', '448')} ≈ <b>0,962</b>`) },
      { say: 'A pontozás lépésenként megy, mind a hét lépés 1 pontot ér. A legkisebb és a legnagyobb nyolcas háromjegyű, az összes eset, a kilences alsó és felső határ, a kedvező esetek, végül a valószínűség.',
        show: { ...pontok('64: 1 + 511: 1 + 448 összes eset: 1 + 81: 1 + felső határ (511): 1 + 431 kedvező: 1 + valószínűség: 1'), teljes: true } },
    ] },
    // 12
    { kicker: 'Visszautalás', title: 'Emlékszel még?', steps: [
      { say: 'A másik emelt feladat a kettes számrendszerről a kombinatorikai videóban már szerepelt. Hány hétjegyű kettes számrendszerbeli szám van, amelyben legfeljebb két 0 jegy áll?',
        show: kiemelt('blue', '2024. május · emelt 2. a)', 'Hány olyan hétjegyű szám van a kettes számrendszerben, amelyben legfeljebb két darab 0 számjegy található?') },
      { say: 'Emlékeztetőül: az első jegy biztosan 1. A maradék hat helyre nulla, egy vagy két 0 kerülhet.',
        show: sor('green', '1', `az első jegy 1, a többi 6 helyből 0, 1 vagy 2 helyre kerül 0`) },
      { say: 'Ez 1 meg 6 meg 15, vagyis 22. Ha nem emlékszel rá, nézd meg újra a 2.3-as emelt videót!',
        show: valasz('1 + 6 + 15 = <b>22</b>      (részletesen: a 2.3 emelt videóban)') },
    ] },
    // 13
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Egy szám n jegyű az a-as számrendszerben, ha a az n mínusz egyediken legfeljebb akkora, és a az n-ediken már nagyobb.',
        show: sor('blue', '1', 'n jegyű:   a<sup>n − 1</sup> ≤ x &lt; a<sup>n</sup>') },
      { say: 'Kettes, nyolcas, tizenhatos között: hármas és négyes csoportok, mindig jobbról.', show: sor('green', '2', '2 ⟷ 8: hármas,   2 ⟷ 16: négyes csoportok, jobbról') },
      { say: 'Írásbeli műveleteknél az átvitel és a kölcsön az alapot éri, nem tízet.', show: sor('purple', '3', 'átvitel, kölcsön: az <b>alapot</b> éri') },
      { say: 'Oszthatóság: az alap osztóinál az utolsó jegy, az alap mínusz 1-nél a jegyösszeg, az alap plusz 1-nél a váltakozó összeg dönt.', show: sor('indigo', '4', 'a: utolsó jegy   a − 1: jegyösszeg   a + 1: váltakozó összeg') },
      { say: 'Ismeretlen alapnál pedig a kikötéssel kezdj! Ügyes voltál, szia!', show: eredmeny('Ismeretlen alap: kikötéssel kezdj! 💪') },
    ] },
  ],
};
