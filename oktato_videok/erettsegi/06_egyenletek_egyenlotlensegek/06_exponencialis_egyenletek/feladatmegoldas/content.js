// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.6 Exponenciális egyenletek · FELADATMEGOLDÁS (középszint)
// Öt hivatalos (OH) érettségi feladat (2020. okt. 6., 2025. máj. 15. b), 2020. máj. 17. c), 2020. okt. 15. c), 2024. máj. 18. c);
// a pontozás a javítási-értékelési útmutatóból) és három saját, érettségi szintű gyakorló feladat (pont nélkül). A házi kihívás: 2026. okt. 17. b).
// A tananyagvideó példáit és a 4.1, 4.3 videók feladatait (2021. okt. 8., 2025. máj. 3., 2026. máj. 7., 2022. okt. 7.,
// 2022. máj. 16. c), 2023. máj. 15., 2024. okt. 13., 2025. máj. 18.) nem ismétli. Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 25.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev, indok, ALAPOK } = require('../../../../engine/elemek');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const LILA = { tone: 'purple' }, LILAUJ = { uj: true, tone: 'purple' };   // a második rész sorai
const GY = 'Gyakorló feladat';
// kártya + megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
// a kártya külön dián, a megoldás a következőn
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];
const OTLET = (say, html) => ({ say, show: kiemelt('amber', 'Ötlet', html) });

module.exports = {
  id: 'erettsegi_6_6_exponencialis_egyenletek_feladatmegoldas',
  course: 'Érettségi · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Exponenciális egyenletek – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megtanultad az exponenciális egyenletek három módszerét. Most nyolc feladaton gyakoroljuk őket.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Előbb egy fejtörő! Reggel 8-kor egyetlen ember tud egy pletykát. Óránként mindenki, aki tudja, két új embernek adja tovább. Hány óra alatt hallja meg egy 10 000 lakosú város minden lakója? Tippelj! Egy hét? Egy nap?',
      show: [{ t: 'emoji', e: '🗣️', at: 0.1 }, { t: 'iras', text: '1 ember → 10 000 lakos ?', at: 0.4 }, { t: 'emoji', e: '🏙️', at: 0.8 }] },
    { say: 'A választ az ötödik feladat után megkapod. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz közös alap, kiemelés, logaritmus, és négy igazi érettségi feladat növekedésről, hőmérsékletről és elektromos autókról.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Közös alap', szo: 'közös alap' }, { html: 'Kiemelés', szo: 'kiemelés' },
        { html: 'Logaritmus', szo: 'logaritmus' }, { html: 'Szöveges feladatok', szo: 'növekedésről' }] } },
    { say: 'Füzetet, tollat, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.6', title: 'Exponenciális egyenletek – feladatok', steps: [] },
    // 2
    { kicker: 'Módszer', title: 'Melyik módszer kell?', steps: [
      { say: 'Mielőtt belevágunk: minden feladatnál ugyanazt kérdezd meg magadtól. Négy eset van.', show: kiemelt('blue', 'Mit látsz?', 'Rendezd úgy, hogy egy oldalon egyetlen hatvány maradjon, és nézd meg a másik oldalt!') },
      { say: 'Ha a jobb oldal nulla vagy negatív, kész is vagy: nincs megoldás.', show: sor('red', '0', `${H('a', 'x')} = b,  b ≤ 0   ⟶   nincs megoldás`) },
      { say: 'Ha mindkét oldal felírható ugyanannak a számnak a hatványaként, a kitevők egyenlők.', show: sor('blue', '1', `közös alap:   ${H('a', 'u')} = ${H('a', 'v')}  ⟹  u = v`) },
      { say: 'Ha összeg van, előbb kiemelünk.', show: sor('green', '2', `összeg:   kiemelés, pl.  ${H('a', 'x + 1')} + ${H('a', 'x')} = ${H('a', 'x')}(a + 1)`) },
      { say: 'Ha nincs közös alap, logaritmus. A végén pedig mindig ellenőrzés.', show: sor('purple', '3', `nincs közös alap:   x = ${T('lg b', 'lg a')}      +  ellenőrzés`) },
    ] },
    // 3
    { kicker: '1. feladat', title: 'Közös alapra hozás', steps: [
      KARTYA('Az első feladatban három rövid egyenlet jön: 25 az x-ediken egyenlő 125; 0,2 az x-ediken egyenlő 25; és 8 az x mínusz egyediken egyenlő 2 az x plusz 5-ödiken.', 1, 1, GY, null,
        `Oldja meg a valós számok halmazán az alábbi egyenleteket!\na)  ${H(25, 'x')} = 125          b)  ${H('0,2', 'x')} = 25          c)  ${H(8, 'x − 1')} = ${H(2, 'x + 5')}`),
      OTLET('Mindhárom egyenletben a számok ugyanannak a kis számnak a hatványai. Melyiknek?', 'a), b): az 5 hatványai          c): a 2 hatványai'),
    ] },
    // 4
    { kicker: '1. feladat', title: '1. megoldás – a) és b)', steps: [
      { say: 'Az a) részben a 25 az 5 a négyzeten, a 125 az 5 a köbön. A bal oldalon a kitevőket összeszorozzuk: 5 a 2x-ediken egyenlő 5 a harmadikon.', show: [lev(H(25, 'x'), '125', `25 = ${H(5, 2)},   125 = ${H(5, 3)}`), lev(H(5, '2x'), H(5, 3))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: 2x egyenlő 3. Osztunk 2-vel: x egyenlő másfél.', show: [indok(ALAPOK), lev('2x', '3', ': 2'), lev('x', '1,5')] },
      { say: 'A b) részben a 0,2 az egy ötöd, vagyis 5 a mínusz elsőn. A 25 az 5 a négyzeten. Így 5 a mínusz x-ediken egyenlő 5 a négyzeten.', show: [lev(H('0,2', 'x'), '25', `0,2 = ${T('1', '5')} = ${H(5, '−1')}`, LILAUJ), lev(H(5, '−x'), H(5, 2), null, LILA)] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: mínusz x egyenlő 2. Szorzunk mínusz 1-gyel: x egyenlő mínusz 2.', show: [indok(ALAPOK), lev('−x', '2', '· (−1)', LILA), lev('x', '−2', null, LILA)] },
    ] },
    // 5
    { kicker: '1. feladat', title: '1. megoldás – c)', steps: [
      { say: 'A c) részben a 8 az 2 a köbön. A zárójel miatt a 3 az egész x mínusz 1-et szorozza: 2 a 3x mínusz 3-adikon egyenlő 2 az x plusz 5-ödiken.', show: [lev(H(8, 'x − 1'), H(2, 'x + 5'), `8 = ${H(2, 3)}`), lev(H(2, '3x − 3'), H(2, 'x + 5'))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: 3x mínusz 3 egyenlő x plusz 5. Kivonunk x-et, hozzáadunk 3-at: 2x egyenlő 8. Osztunk 2-vel: x egyenlő 4.', show: [indok(ALAPOK), lev('3x − 3', 'x + 5', '− x + 3'), lev('2x', '8', ': 2'), lev('x', '4')] },
      { say: 'Ellenőrzés: 25 a másfeledik hatványon 125; 0,2 a mínusz másodikon 25; és 8 a harmadikon 512, ugyanannyi, mint 2 a kilencediken.', show: [valasz('a) x = <b>1,5</b>      b) x = <b>−2</b>      c) x = <b>4</b>'), ELL(`${H(25, '1,5')} = 125,   ${H('0,2', '−2')} = 25,   ${H(8, 3)} = ${H(2, 9)} = 512 ✓`)] },
      { say: 'A tipikus hiba a b) részben: a 0,2-t nem ismerik fel az 5 hatványaként. Írd át törtté: 0,2 az egy ötöd!', show: jegyzet('Tizedes tört? Írd át törtté: 0,2 = 1/5 = 5<sup>−1</sup>,  0,25 = 1/4 = 2<sup>−2</sup>') },
    ] },
    // 6–7
    ...ket({ kicker: '2. feladat', title: 'Függvényérték és helye', steps: [
      KARTYA('A második feladat 2020 októberéből való, 3 pontért. Az f függvény hozzárendelési szabálya: 10 az x negyedediken. Mennyi f 12-ben, és hol veszi fel a függvény a 100-at?', 2, 1, '2020. október · I. rész, 6. feladat', 3,
        `Adott a valós számok halmazán értelmezett f függvény:   f(x) = ${H(10, 'x/4')}.\na) Határozza meg f(12) értékét!\nb) Adja meg azt az x valós számot, amelyre f(x) = 100.`),
      { say: 'Az a) rész behelyettesítés: 12 per 4 az 3, és 10 a harmadikon 1000.', show: [lev('f(12)', H(10, '12/4'), '12 : 4 = 3'), lev('', `${H(10, 3)} = 1000`)] },
      { say: 'A b) rész már egyenlet: 10 az x negyedediken egyenlő 100. A 100 az 10 a négyzeten.', show: [lev(H(10, 'x/4'), '100', `100 = ${H(10, 2)}`, LILAUJ), lev(H(10, 'x/4'), H(10, 2), null, LILA)] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x per 4 egyenlő 2. Szorzunk 4-gyel: x egyenlő 8.', show: [indok(ALAPOK), lev(T('x', '4'), '2', '· 4', LILA), lev('x', '8', null, LILA)] },
      { say: 'Ellenőrzés: f 8-ban 10 a négyzeten, az 100.', show: ELL(`f(8) = ${H(10, 2)} = 100 ✓`) },
    ] }),
    // 8
    { kicker: '2. feladat', title: '2. válasz és pontozás', steps: [
      { say: 'A válasz: f 12-ben 1000, és a függvény a 8 helyen veszi fel a 100-at.', show: valasz('a) f(12) = <b>1000</b>      b) x = <b>8</b>') },
      { say: 'A pontozás: az a) rész 1 pont, a b) rész 2 pont.', show: pontok('a) f(12) = 1000: 1 pont      b) x/4 = 2, x = 8: 2 pont') },
      { say: 'Figyeld meg: az a) részben a hatványt számoljuk ki, a b) részben a kitevőt keressük. Ez a különbség a behelyettesítés és az egyenlet között.', show: jegyzet('f(12): kiszámolás.   f(x) = 100: egyenlet – a kitevő az ismeretlen.') },
    ] },
    // 9–10
    ...ket({ kicker: '3. feladat', title: 'Melyik x-hez rendel 1,25-ot?', steps: [
      KARTYA('A harmadik feladat 2025 májusából való, 3 pontért. A h függvény: x-hez 2 az x-ediken plusz 1-et rendel. Melyik x-hez rendel 1,25-ot?', 3, 1, '2025. május · II. rész, 15. b)', 3,
        `Adott a valós számok halmazán értelmezett h: x ↦ ${H(2, 'x')} + 1 függvény.\nb) Adja meg a h függvény értelmezési tartományának azt az elemét, amelyhez a függvény 1,25-ot rendel!`),
      { say: 'Felírjuk az egyenletet: 2 az x-ediken plusz 1 egyenlő 1,25. Mindkét oldalból kivonunk 1-et.', show: lev(`${H(2, 'x')} + 1`, '1,25', '− 1') },
      { say: '2 az x-ediken egyenlő 0,25. A 0,25 az egy negyed, vagyis 2 a mínusz másodikon.', show: [lev(H(2, 'x'), '0,25', `0,25 = ${T('1', '4')} = ${H(2, '−2')}`), lev(H(2, 'x'), H(2, '−2'))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x egyenlő mínusz 2. Ellenőrzés: 2 a mínusz másodikon egy negyed, plusz 1, az 1,25.', show: [indok(ALAPOK), lev('x', '−2'), valasz('x = <b>−2</b>'), ELL(`h(−2) = ${T('1', '4')} + 1 = 1,25 ✓`)] },
      { say: 'Pontozás: az egyenlet felírása 1 pont, a 2 az x-ediken egyenlő 0,25 1 pont, az x egyenlő mínusz 2 1 pont.', show: pontok(`egyenlet 1 + ${H(2, 'x')} = 0,25: 1 + x = −2: 1 = 3 pont`) },
      { say: 'Tipikus hiba: valaki a 0,25-öt 2 a mínusz negyediknek gondolja. Egy negyed az 2 a mínusz másodikon, mert 2 a négyzeten 4!', show: sor('red', '✗', `0,25 = ${H(2, '−2')},   nem ${H(2, '−4')}`) },
    ] }),
    // 11
    { kicker: '4. feladat', title: 'Kiemelés', steps: [
      KARTYA('A negyedik feladatban összeg áll: 2-szer 3 az x plusz egyediken, mínusz 3 az x-ediken, egyenlő 135.', 4, 2, GY, null,
        `Oldja meg a valós számok halmazán az alábbi egyenletet!\n2 · ${H(3, 'x + 1')} − ${H(3, 'x')} = 135`),
      OTLET('A bal oldalon két tag van, ezért az alapot nem hagyhatjuk el. Mit emelhetünk ki?', `${H(3, 'x + 1')} = 3 · ${H(3, 'x')}   ⟶   emeld ki a ${H(3, 'x')}-t!`),
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Szétbontjuk a kitevőt: 3 az x plusz egyediken az 3-szor 3 az x-ediken. Így a bal oldal 6-szor 3 az x-ediken, mínusz 3 az x-ediken.', show: [lev(`2 · ${H(3, 'x + 1')} − ${H(3, 'x')}`, '135', `${H(3, 'x + 1')} = 3 · ${H(3, 'x')}`), lev(`6 · ${H(3, 'x')} − ${H(3, 'x')}`, '135', `${H(3, 'x')} kiemelése`)] },
      { say: 'Kiemeljük a 3 az x-edikent. A zárójelben 6 mínusz 1, az 5.', show: [lev(`${H(3, 'x')} · (6 − 1)`, '135', 'összevonás'), lev(`5 · ${H(3, 'x')}`, '135', ': 5')] },
      { say: 'Osztunk 5-tel: 3 az x-ediken egyenlő 27, vagyis 3 a harmadikon.', show: [lev(H(3, 'x'), '27', `27 = ${H(3, 3)}`), lev(H(3, 'x'), H(3, 3))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x egyenlő 3.', show: [indok(ALAPOK), lev('x', '3')] },
      { say: 'Ellenőrzés: 2-szer 3 a negyediken 162, mínusz 3 a harmadikon 27, az 135.', show: [valasz('x = <b>3</b>'), ELL(`x = 3 → 2 · 81 − 27 = 162 − 27 = 135 ✓`)] },
      { say: 'Tipikus hiba: a 2-t összeszorozzák a 3-mal az alapban, és 6 az x plusz egyediken lesz belőle. Az nem igaz! A 2 szorzó, nem része a hatvány alapjának.', show: sor('red', '✗', `2 · ${H(3, 'x + 1')} ≠ ${H(6, 'x + 1')}   –   a 2 csak szorzó!`) },
    ] },
    // 13–14
    ...ket({ kicker: '5. feladat', title: 'Kiemelés, aztán logaritmus', steps: [
      KARTYA('Az ötödik feladat: 2 az x plusz egyediken, plusz 2 az x-ediken, egyenlő 15. Add meg a pontos megoldást, és két tizedesjegyre kerekítve is!', 5, 2, GY, null,
        `Oldja meg a valós számok halmazán az alábbi egyenletet! Adja meg a pontos megoldást és két tizedesjegyre kerekített értékét is!\n${H(2, 'x + 1')} + ${H(2, 'x')} = 15`),
      { say: 'A 2 az x plusz egyediken az 2-szer 2 az x-ediken. Kiemeljük a 2 az x-edikent: a zárójelben 2 plusz 1, az 3.', show: [lev(`${H(2, 'x + 1')} + ${H(2, 'x')}`, '15', `${H(2, 'x + 1')} = 2 · ${H(2, 'x')}`), lev(`${H(2, 'x')} · (2 + 1)`, '15', 'összevonás'), lev(`3 · ${H(2, 'x')}`, '15', ': 3')] },
      { say: 'Osztunk 3-mal: 2 az x-ediken egyenlő 5. Az 5 nem egész kitevőjű hatványa a 2-nek, tehát jön a logaritmus: x-szer lg 2 egyenlő lg 5.', show: [lev(H(2, 'x'), '5', 'mindkét oldal lg-ja'), lev('x · lg 2', 'lg 5', ': lg 2')] },
      { say: 'Osztunk lg 2-vel: x egyenlő lg 5 per lg 2. Ez a pontos megoldás. Két tizedesjegyre kerekítve 2,32.', show: [lev('x', T('lg 5', 'lg 2')), lev('x', '2,32', null, { jel: '≈' })] },
      { say: 'Ellenőrzés: 2 a 2,32-ediken kb. 5, a kétszerese 10, összesen 15.', show: [valasz(`x = ${T('lg 5', 'lg 2')} ≈ <b>2,32</b>`), ELL(`x ≈ 2,32 → ${H(2, '3,32')} + ${H(2, '2,32')} ≈ 10 + 5 = 15 ✓`)] },
      { say: 'Ha a feladat a pontos értéket is kéri, a tört alakot is írd le. A 2,32 csak közelítő érték.', show: jegyzet(`Pontos érték: ${T('lg 5', 'lg 2')} vagy log<sub>2</sub> 5.   Közelítő érték: 2,32.`) },
    ] }),
    // 15
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a pletyka', steps: [
      { say: 'És itt a videó eleji kérdés! Egy ember tudja a pletykát, és óránként mindenki két új embernek mondja el. Mikor tudja az egész 10 000 lakosú város?', show: sor('blue', '❓', '1 ember tudja   –   óránként mindenki 2 újnak mondja   –   10 000 lakos') },
      { say: 'Aki tudja, az megmarad, és mellé jön két új ember. Így óránként háromszorosára nő a tudók száma: 1, 3, 9, 27, és így tovább. n óra múlva 3 az n-ediken ember tudja.', show: sor('blue', '•', `1 → 3 → 9 → 27 → …   n óra múlva:   ${H(3, 'n')} ember`) },
      { say: 'Mikor lesz ez legalább 10 000? Felírjuk az egyenlőtlenséget: 3 az n-ediken nagyobb vagy egyenlő, mint 10 000. Vesszük mindkét oldal logaritmusát. A 10 000 az 10 a negyediken, a logaritmusa 4.', show: [lev(H(3, 'n'), '10 000', 'mindkét oldal lg-ja', { jel: '≥' }), lev('n · lg 3', '4', ': lg 3', { jel: '≥' })] },
      { say: 'Osztunk lg 3-mal, ami pozitív, ezért a relációjel marad: n nagyobb vagy egyenlő, mint 4 per lg 3. Ez kb. 8,38.', show: lev('n', `${T('4', 'lg 3')} ≈ 8,38`, null, { jel: '≥' }) },
      { say: 'Egész órákban számolunk, ezért felfelé kerekítünk: 9 óra alatt az egész város hallja! Reggel 8-tól délután 5-ig. Nem egy hét, nem egy nap, csak 9 óra.', show: valasz('<b>9</b> óra alatt (délután 5-re) mindenki hallja!') },
      { say: 'Ellenőrzés: 8 óra múlva 3 a nyolcadikon, 6561 ember tudja, ez még kevés. 9 óra múlva 3 a kilencediken, 19 683, ez már bőven elég.', show: ELL(`n = 8: ${H(3, 8)} = 6561 &lt; 10 000 (kevés)   n = 9: ${H(3, 9)} = 19 683 ≥ 10 000 ✓`) },
    ] },
    // 16
    { kicker: '6. feladat', title: 'Az erdő faállománya', steps: [
      KARTYA('Most jöjjenek a szöveges feladatok! A hatodik 2020 májusából való, 6 pontért. Egy erdő faállománya évről évre 3 százalékkal nő, most 10 000 köbméter. Hány év múlva éri el a 16 000 köbmétert?', 6, 2, '2020. május · II. rész, 17. c)', 6,
        `Egy erdő faállománya az elmúlt időszakban évről évre 3%-kal növekedett. A faállomány most 10 000 m³.\nc) Hány év múlva éri el az erdő faállománya a 16 000 m³-t, ha az továbbra is évről évre 3%-kal növekszik?`),
      OTLET('A 3 százalékos növekedés azt jelenti, hogy minden évben 1,03-szorosára változik a faállomány.', `x év múlva:   10 000 · ${H('1,03', 'x')} m³`),
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'Egy év alatt a faállomány az 1,03-szorosára változik. Ez az első pont.', show: sor('blue', '•', 'egy év alatt:   · 1,03') },
      { say: 'Ha x év múlva lesz 16 000 köbméter, akkor 10 000-szer 1,03 az x-ediken egyenlő 16 000.', show: lev(`10 000 · ${H('1,03', 'x')}`, '16 000', ': 10 000') },
      { say: 'Osztunk 10 000-rel: 1,03 az x-ediken egyenlő 1,6. Vesszük mindkét oldal logaritmusát, a kitevő lejön szorzónak.', show: [lev(H('1,03', 'x'), '1,6', 'mindkét oldal lg-ja'), lev('x · lg 1,03', 'lg 1,6', ': lg 1,03')] },
      { say: 'Osztunk lg 1,03-mal: x egyenlő lg 1,6 per lg 1,03, az kb. 15,9.', show: [lev('x', T('lg 1,6', 'lg 1,03')), lev('x', '15,9', null, { jel: '≈' })] },
      { say: 'Tehát kb. 16 év múlva éri el a 16 000 köbmétert. Ellenőrzés: 15 év után még csak kb. 15 580, 16 év után már kb. 16 050 köbméter.', show: [valasz('kb. <b>16 év</b> múlva'), ELL(`10 000 · ${H('1,03', 15)} ≈ 15 580,   10 000 · ${H('1,03', 16)} ≈ 16 050 ✓`)] },
      { say: 'A pontozás: a szorzó 1 pont, az egyenlet 1, a rendezés 1, a 15,9 2 pont, a válasz 1 pont. Összesen 6.', show: pontok(`szorzó 1,03: 1 + egyenlet 1 + ${H('1,03', 'x')} = 1,6: 1 + x ≈ 15,9: 2 + válasz 1 = 6 pont`) },
    ] },
    // 18
    { kicker: '7. feladat', title: 'A középhőmérséklet', steps: [
      KARTYA('A hetedik 2020 októberéből való, 5 pontért. Egy modell szerint a globális éves középhőmérséklet 2018 után t évvel g t egyenlő 15,92-szer 1,002 a t-ediken. Melyik évben lesz 16,7 fok?', 7, 3, '2020. október · II. rész, 15. c)', 5,
        `A kutató egyik feltételezése szerint 2018 utáni néhány évtizedben a globális éves középhőmérséklet alakulását a következő függvénnyel lehet előre jelezni:   g(t) = 15,92 · ${H('1,002', 't')}.\nEbben a képletben t a 2018 óta eltelt évek számát, g(t) pedig az adott év becsült középhőmérsékletét jelöli Celsius-fokban (0 ≤ t).\nc) Ezt a modellt alkalmazva számítsa ki, hogy melyik évben lesz az éves középhőmérséklet 16,7 °C!`),
      OTLET('A g t értéke adott, a t-t keressük. Az ismeretlen a kitevőben van.', `15,92 · ${H('1,002', 't')} = 16,7   ⟶   t = ?   ⟶   2018 + t`),
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'A megoldandó egyenlet: 15,92-szer 1,002 a t-ediken egyenlő 16,7.', show: lev(`15,92 · ${H('1,002', 't')}`, '16,7', ': 15,92') },
      { say: 'Osztunk 15,92-vel: 1,002 a t-ediken kb. 1,049. Vesszük mindkét oldal logaritmusát.', show: [lev(H('1,002', 't'), '1,049', 'mindkét oldal lg-ja', { jel: '≈' }), lev('t · lg 1,002', 'lg 1,049', ': lg 1,002', { jel: '≈' })] },
      { say: 'Osztunk lg 1,002-del: t kb. 23,94. Ha teheted, a hányadost ne kerekítve írd be, hanem 16,7 per 15,92-ként!', show: [lev('t', T('lg 1,049', 'lg 1,002'), null, { jel: '≈' }), lev('t', '23,94', null, { jel: '≈' })] },
      { say: 'Ez kb. 24 év 2018 után: 2018 plusz 24, az 2042.', show: valasz('<b>2042</b>-ben lesz 16,7 °C') },
      { say: 'Ellenőrzés: t egyenlő 24-nél 15,92-szer 1,002 a huszonnegyediken kb. 16,70.', show: ELL(`g(24) = 15,92 · ${H('1,002', 24)} ≈ 16,70 ✓`) },
      { say: 'A pontozás: egyenlet 1 pont, rendezés 1, a t kiszámítása 2, az évszám 1. Összesen 5. A tipikus hiba: a 23,94 nem évszám! Hozzá kell adni a 2018-hoz.', show: [pontok('egyenlet 1 + rendezés 1 + t ≈ 23,94: 2 + 2042: 1 = 5 pont'), jegyzet('A t az eltelt évek száma, nem az évszám: 2018 + 24 = 2042.')] },
    ] },
    // 20
    { kicker: '8. feladat', title: 'Elektromos autók hatótávolsága', steps: [
      KARTYA('Az utolsó feladat a legnehezebb, 2024 májusából, 7 pontért. Az elektromos autók átlagos hatótávolsága 2011-ben 95 kilométer volt, 2023-ra 425 kilométerre nőtt. Ha évről évre ugyanannyiszorosára nő, melyik évben éri el az 1000 kilométert?', 8, 3, '2024. május · II. rész, 18. c)', 7,
        `Ádám egy újságcikkben azt olvasta, hogy míg 2011-ben átlagosan csak 95 km volt egy elektromos autó hatótávolsága, addig ez az érték 2023-ra 425 km-re nőtt. Ádám arra kíváncsi, hogy ha a 2011 és 2023 között tapasztalható tendencia folytatódik, akkor melyik évben éri el az elektromos autók átlagos hatótávolsága az 1000 km-t. […] A másik esetben úgy számol, hogy évről évre ugyanannyiszorosára nő az átlagos hatótávolság az előző évihez képest.\nc) Ezzel a modellel számolva melyik évben éri el az átlagos hatótávolság az 1000 km-t?`),
      OTLET('Két lépés kell! Előbb a növekedési arányt számold ki: 2011-től 2023-ig 12 év telt el. Utána jön az exponenciális egyenlet.', `1. lépés:  95 · ${H('q', 12)} = 425   ⟶   q      2. lépés:  425 · ${H('q', 'm')} = 1000   ⟶   m`),
    ] },
    // 21
    { kicker: '8. feladat', title: '8. megoldás – a hányados', steps: [
      { say: 'Az évenkénti hatótávolságok egy mértani sorozat tagjai. Az első tag 95, a tizenharmadik 425. Ez az első pont.', show: sor('blue', '•', '2011: 95 km   …   2023: 425 km   –   mértani sorozat, 12 lépés') },
      { say: 'A hányadost q-val jelölve: 95-ször q a tizenkettediken egyenlő 425. Osztunk 95-tel. Itt az ismeretlen az alapban van: tizenkettedik gyököt vonunk. q kb. 1,133.', show: [lev(`95 · ${H('q', 12)}`, '425', ': 95'), lev(H('q', 12), T('425', '95'), '12. gyök   (q &gt; 0)'), lev('q', '1,133', null, { jel: '≈' })] },
    ] },
    // 22
    { kicker: '8. feladat', title: '8. megoldás – az idő', steps: [
      { say: 'Most a kitevő az ismeretlen. Jelölje m a 2023 után eltelt évek számát: 425-ször 1,133 az m-ediken egyenlő 1000. Osztunk 425-tel.', show: [lev(`425 · ${H('1,133', 'm')}`, '1000', ': 425', LILA), lev(H('1,133', 'm'), T('1000', '425'), 'mindkét oldal lg-ja', LILA)] },
      { say: 'Vesszük mindkét oldal logaritmusát, és osztunk lg 1,133-mal: m kb. 6,85.', show: [lev('m · lg 1,133', 'lg (1000/425)', ': lg 1,133', LILA), lev('m', '6,85', null, { jel: '≈', tone: 'purple' })] },
      { say: '6 év után még nincs meg az 1000 kilométer, 7 év után már igen: 2023 plusz 7, az 2030.', show: [valasz('<b>2030</b>-ban éri el az 1000 km-t'), ELL(`6 év után ≈ 899 km,   7 év után ≈ 1019 km ✓`)] },
      { say: 'A pontozás: a mértani sorozat felismerése 1 pont, az egyenlet a hányadosra 1, a q 1, az egyenlet az időre 1, a logaritmus 1, a 6,85 1, és a 2030 1 pont. Összesen 7.', show: pontok('mértani sorozat 1 + 425 = 95q¹² : 1 + q ≈ 1,133: 1 + egyenlet 1 + logaritmus 1 + m ≈ 6,85: 1 + 2030: 1 = 7 pont') },
    ] },
    // 23
    { kicker: '8. feladat', title: 'Két kerekítés, két csapda', steps: [
      { say: 'Ebben a feladatban két helyen lehet hibázni. Az első: a q-t túl durván kerekíted. Ha q-t 1,13-nak veszed, már más év jöhet ki.', show: sor('red', '1', 'q-t legalább 3 tizedesjegyre: 1,133 (vagy a gép memóriájából)') },
      { say: 'A második: a 6,85-öt lefelé kerekíted. 6 év után még csak 899 kilométer a hatótávolság, ezért 7 év kell.', show: sor('red', '2', '6,85 ⟶ 7 év, mert 6 év után még nincs meg') },
      { say: 'Figyeld meg a két lépést is! A q-nál az alap volt ismeretlen, ott gyököt vontunk. Az m-nél a kitevő, ott logaritmust vettünk.', show: kiemelt('purple', 'Alap vagy kitevő?', `${H('q', 12)} = 4,47:  az <b>alap</b> ismeretlen ⟶ gyökvonás          ${H('1,133', 'm')} = 2,35:  a <b>kitevő</b> ismeretlen ⟶ logaritmus`) },
    ] },
    // 24
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Először rendezz: egy oldalon egyetlen hatvány legyen.', show: sor('blue', '1', 'egy oldalon egyetlen hatvány: kiemelés, osztás') },
      { say: 'Tizedes törtet írj át törtté, és keresd a közös alapot.', show: sor('green', '2', `0,2 = ${H(5, '−1')},   0,25 = ${H(2, '−2')}`) },
      { say: 'Szöveges feladatnál osztás a kezdőértékkel, aztán logaritmus.', show: sor('purple', '3', `osztás a kezdőértékkel  ⟶  x = ${T('lg b', 'lg a')}`) },
      { say: 'A végén olvasd el újra a kérdést: hány év, melyik évben, és merre kell kerekíteni.', show: sor('amber', '4', 'eltelt idő vagy évszám?   felfelé vagy lefelé?') },
    ] },
    // 25
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás, 2026 októberéből. Egy influenszer követőinek száma 2025 május végén 1,51 millió, november végén 2,05 millió volt. Ha havonta ugyanannyiszorosára nő, melyik hónapban éri el a 4 milliót?',
        show: telj({ t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: '2026. október · II. rész, 17. b)', pont: 6,
          html: 'Egy népszerű influenszer követőinek száma 2025. május végén 1,51 millió volt, ami 2025. november végére 2,05 millióra emelkedett. Az exponenciális becslési modell szerint a követők száma minden hónapban ugyanannyiszorosára emelkedett ebben az időszakban, és az elkövetkező időszakban is ugyanilyen növekedési ütem várható.\nb) Határozza meg, hogy e modell szerint melyik év melyik hónapjában éri el a követők száma a 4 milliót!' }) },
      { say: 'Segítség: ugyanúgy két lépés, mint az autós feladatban. Május végétől november végéig 6 hónap telt el.', show: jegyzet(`1,51 · ${H('q', 6)} = 2,05   ⟶   q,   aztán   2,05 · ${H('q', 'm')} = 4`) },
      { say: 'A megoldás: 2027 januárjában. Ezzel az exponenciális egyenletek a zsebedben vannak. Szia!', show: eredmeny('Eredmény: 2027. január. Megvannak az exponenciális egyenletek! 💪') },
    ] },
  ],
};
