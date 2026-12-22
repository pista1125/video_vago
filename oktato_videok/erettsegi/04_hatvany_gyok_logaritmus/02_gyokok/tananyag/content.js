// Érettségi · 4. Hatvány, gyök, logaritmus · 4.2 Négyzetgyök és n-edik gyök · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/04-hatvany-gyok-logaritmus/02-gyokok (theory.tsx)
// Érettségi feladat: 2021. okt. 6. (a 14–15. dián). Külön feladatmegoldó videó nincs. Az emelt kiegészítő a 4.1-gyel közös (../../01_hatvanyozas/emelt_tananyag).
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
// egy feladat két dián: az elsőn a kártya és a megállás, a másodikon a megoldás
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];
const H = (a, k) => `${a}<sup>${k}</sup>`;    // hatvány a szövegben
const GY = (n, x) => `<sup>${n}</sup>√${x}`;  // n-edik gyök a szövegben: GY(3, 8)

// Alap – kitevő – eredmény: a 4. témakör közös ábrája (4.1, 4.2, 4.3: mindig más hiányzik).
//   aker(2, 5, 32, 'eredmeny') -> svg;  hianyzik: 'alap' | 'kitevo' | 'eredmeny' | null
//   kulcsok: a, k, e (a három szám; a hiányzó helyén üres), q (a piros „?”), v (a hiányzó érték zölden, rejtve),
//            c (a három kis felirat: alap, kitevő, eredmény – rejtve; o.cimke: true -> rögtön látszik)
//   felfedés: cs(id, { rejt: ['q'], mutat: ['v'] });  feliratok: cs(id, { mutat: ['c'] });  o.sz: megjelenített szélesség
const aker = A.aker;  // engine/abrak.js

// 9 területű négyzet: a terület adott, az oldal a kérdés (kulcsok: r = a rács, q = „a = ?”, v = „a = √9 = 3”)
const NEGYZET = A.svg(460, 450,
  `<rect x="80" y="30" width="300" height="300" fill="#eef3ff" stroke="${A.VON}" stroke-width="6"/>`
  + A.resz('r', [1, 2].map((i) => A.huz(`M${80 + i * 100} 30V330`, '#8a96b8', 3) + A.huz(`M80 ${30 + i * 100}H380`, '#8a96b8', 3)).join(''), true)
  + A.tx(230, 180, 'T = 9', 64, { c: A.TON.blue, halo: true })
  + A.resz('q', A.tx(230, 390, 'a = ?', 52, { c: A.TON.red }))
  + A.resz('v', `<rect x="90" y="358" width="280" height="68" fill="#fff"/>` + A.tx(230, 392, 'a = √9 = 3', 52, { c: A.TON.green }), true), 400);

// A4-es lap és a félbehajtott A5, elforgatva rátéve (kulcsok: hajt = a hajtásvonal, fel = a két „A5” felirat, a5 = az elforgatott fél lap, atlo = a közös átló)
const A4 = (() => {
  const x0 = 110, y0 = 60, w = 300, h = 424, w5 = 212, MUT = '#5a6788';
  return A.svg(560, 560,
    `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#fff" stroke="${A.VON}" stroke-width="6"/>`
    + A.tx(x0 + w / 2, 30, '1', 46, { c: A.TON.blue }) + A.tx(x0 + w + 32, y0 + h / 2, 'x', 50, { c: A.TON.blue })
    + A.resz('hajt', A.huz(`M${x0} ${y0 + h / 2}H${x0 + w}`, A.TON.red, 5), true)
    + A.resz('fel', A.tx(x0 + w / 2, y0 + h / 4, 'A5', 50, { c: MUT }) + A.tx(x0 + w / 2, y0 + 3 * h / 4, 'A5', 50, { c: MUT }), true)
    + A.resz('a5', `<rect x="${x0}" y="${y0 + h - w}" width="${w5}" height="${w}" fill="${A.C.sarga}" fill-opacity=".75" stroke="${A.TON.amber}" stroke-width="6"/>`
      + A.tx(x0 + w5 / 2, y0 + h + 36, 'x/2', 44, { c: A.TON.amber }) + A.tx(x0 - 30, y0 + h - w / 2, '1', 46, { c: A.TON.amber }), true)
    + A.resz('atlo', A.huz(`M${x0} ${y0 + h}L${x0 + w} ${y0}`, A.TON.purple, 5), true), 470);
})();

// Téglatest (45 × 120 × 135) és a vele egyenlő térfogatú kocka, ferde nézetben (kulcsok: t = téglatest, k = kocka, kq = az él „?”-e, kv = „90 cm”)
const DOBOZ = (x, y, w, h, d, fill) => `<path d="M${x} ${y}L${x + d} ${y - d * 0.6}H${x + w + d}L${x + w} ${y}Z" fill="#dfe8ff" stroke="${A.VON}" stroke-width="5" stroke-linejoin="round"/>`
  + `<path d="M${x + w} ${y}L${x + w + d} ${y - d * 0.6}V${y + h - d * 0.6}L${x + w} ${y + h}Z" fill="#cdd9f7" stroke="${A.VON}" stroke-width="5" stroke-linejoin="round"/>`
  + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${A.VON}" stroke-width="5"/>`;
const KOCKA = A.svg(980, 420,
  A.resz('t', DOBOZ(30, 120, 300, 225, 70, '#eef3ff') + A.tx(180, 380, '120 cm', 38) + A.tx(415, 270, '135 cm', 38, { a: 'start' }) + A.tx(412, 84, '45 cm', 38, { a: 'start' }))
  + A.resz('k', DOBOZ(640, 140, 200, 200, 70, A.C.sarga), true)
  + A.resz('kq', A.tx(740, 380, 'él = ?', 42, { c: A.TON.red }), true)
  + A.resz('kv', `<rect x="650" y="352" width="190" height="56" fill="#fff"/>` + A.tx(740, 380, '90 cm', 44, { c: A.TON.green }), true), 860);

module.exports = {
  id: 'erettsegi_4_2_gyokok',
  course: 'Érettségi · 4. Hatvány, gyök, logaritmus',
  lesson: 'Négyzetgyök és n-edik gyök',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a gyökökről lesz szó: négyzetgyök, köbgyök, és hogyan számolunk velük.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Hajtsd félbe az A4-es lapot! A fele, az A5-ös lap, pontosan ugyanolyan alakú, mint az egész. Milyen arányú lehet egy ilyen lap két oldala?',
      show: [{ t: 'emojik', e: ['📄', '✂️'], at: 0.15 }, { t: 'iras', text: 'A4 félbe = A5, ugyanolyan alakú', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Ha van kéznél egy lap, hajtsd is félbe! A videó közben megkapod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: mi a négyzetgyök és az n-edik gyök, mik az azonosságok, hogyan hozunk ki a gyökjel alól, és mi az a gyöktelenítés.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Négyzetgyök, n-edik gyök', szo: 'négyzetgyök' },
        { html: 'Azonosságok', szo: 'azonosságok' },
        { html: 'Kihozás a gyökjel alól', szo: 'gyökjel alól' },
        { html: 'Gyöktelenítés', szo: 'gyöktelenítés' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 4. Hatvány, gyök, logaritmus · 4.2', title: 'Négyzetgyök és n-edik gyök', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Önálló gyökös feladat ritkán van az érettségin: 13 középszintű feladatsorból csak kettőben.', show: kiemelt('blue', 'Ritkán önállóan', '13 középszintű feladatsorból 2-ben volt önálló gyökös feladat.') },
      { say: 'Viszont szinte minden geometriai feladatban ott van: a Pitagorasz-tételnél, a kocka élénél, a kör sugaránál.', show: sor('green', '1', 'geometria: Pitagorasz-tétel, kocka éle, négyzet oldala') },
      { say: 'És az egyenleteknél is: a másodfokú egyenlet megoldóképletében is gyök van.', show: sor('purple', '2', 'egyenletek: másodfokú megoldóképlet, gyökös egyenletek') },
      { say: 'Ezért ez a videó a biztos alap: ha a gyökökkel ügyesen bánsz, minden más feladat gyorsabban megy.', show: jegyzet('Ritkán önállóan, de mindenhol ott van!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'A hiányzó alap', steps: [
      { say: 'Emlékszel a kis ábrára a hatványozásos videóból? Ott az eredmény hiányzott. Most az alap hiányzik: melyik szám ötödik hatványa 32?',
        show: [{ ...A.abra('h', aker(2, 5, 32, 'alap', { cimke: true }), 'kérdőjel az ötödiken egyenlő 32'), bal: true, w: 600 }, sor('blue', '1', `${H('?', 5)} = 32`)] },
      { say: 'A 2, mert 2 az ötödiken 32. Ezt így írjuk: ötödik gyök 32 egyenlő 2. Ez a gyökvonás.', show: [cs('h', { rejt: ['q'], mutat: ['v'] }), sor('green', '2', `${GY(5, 32)} = 2,   mert   ${H(2, 5)} = 32`)] },
      { say: 'A leggyakoribb a négyzetgyök: melyik szám négyzete 9? A 3.', show: sor('purple', '3', `√9 = 3,   mert   ${H(3, 2)} = 9`) },
      { say: 'A pontos definíció: gyök a az a nemnegatív szám, amelynek a négyzete a. A gyökjel alatt sem állhat negatív szám.',
        show: telj(kiemelt('blue', 'Négyzetgyök', `√a az a <b>nemnegatív</b> szám, amelynek a négyzete a.      (a ≥ 0)`)) },
      { say: 'Ezért gyök 9 az 3, és nem plusz-mínusz 3! A mínusz 3 négyzete is 9, de a gyök definíció szerint nemnegatív.', show: telj(sor('red', '!', '√9 = 3,   és <b>nem</b> ±3')) },
    ] },
    // 4
    { kicker: 'Alapok', title: 'A négyzetgyök és a négyzet', steps: [
      { say: 'A gyöknek szemléletes jelentése is van. Itt egy négyzet, a területe 9. Milyen hosszú az oldala?',
        show: [{ ...A.abra('n', NEGYZET, 'egy 9 területű négyzet, az oldala kérdőjel'), bal: true, w: 460 }, sor('blue', '1', 'terület: T = 9      oldal: a = ?')] },
      { say: 'Az oldal négyzete a terület: a négyzet egyenlő 9. Tehát az oldal gyök 9, vagyis 3. Kilenc kis négyzet fér bele.', show: [cs('n', { rejt: ['q'], mutat: ['r', 'v'] }), sor('green', '2', `${H('a', 2)} = 9   ⟶   a = √9 = 3`)] },
      { say: 'Ha a terület 2, az oldal gyök 2, kb. 1,414. Ez a szám még ma visszatér!', show: sor('purple', '3', 'T = 2   ⟶   a = √2 ≈ 1,414') },
      { say: 'Ugyanígy kaptuk a 3.4-es videóban az öl hosszát: a négyszögöl területéből vontunk négyzetgyököt.', show: jegyzet('terület ⟶ oldal: négyzetgyök   (a 3.4-es videó „öl” feladata is ilyen)') },
    ] },
    // 5
    { kicker: 'Alapok', title: '√(a²) = |a|', steps: [
      { say: 'Mi történik, ha előbb négyzetre emelünk, és utána vonunk gyököt? 5 a négyzeten 25, gyök 25 az 5. Visszakaptuk.', show: sor('blue', '1', `√(${H(5, 2)}) = √25 = 5`) },
      { say: 'De mínusz 5 négyzete is 25, és gyök 25 megint 5! Nem kapjuk vissza a mínusz 5-öt.', show: sor('red', '2', `√(${H('(−5)', 2)}) = √25 = 5,   és nem −5`) },
      { say: 'A négyzetre emelés eltünteti az előjelet, a gyök pedig mindig nemnegatív. Ezért gyök a négyzet egyenlő a abszolútértékével.', show: kiemelt('purple', 'Fontos azonosság', `√(${H('a', 2)}) = |a|      minden valós a-ra`) },
      { say: 'Az abszolútértékről a 3.3-as videóban volt szó: a szám távolsága a nullától.', show: jegyzet('|a|: a szám távolsága a 0-tól   (lásd a 3.3-as videót)') },
      { say: 'Ezt egyenleteknél is használjuk: x négyzet egyenlő 9-nek két megoldása van, plusz 3 és mínusz 3. De a gyök 9 csak egy szám: 3.', show: sor('green', '3', `${H('x', 2)} = 9   ⟶   |x| = 3   ⟶   x = 3   vagy   x = −3`) },
    ] },
    // 6
    { kicker: 'n-edik gyök', title: 'Az n-edik gyök', steps: [
      { say: 'Köbgyök 8 az a szám, amelynek a köbe 8. Ez a 2.', show: sor('blue', '1', `${GY(3, 8)} = 2,   mert   ${H(2, 3)} = 8`) },
      { say: 'Köbgyököt negatív számból is vonhatunk! Köbgyök mínusz 8 az mínusz 2, mert mínusz 2 a köbön mínusz 8.',
        show: [{ ...A.abra('h', aker('−2', 3, '−8', 'alap', { cimke: true }), 'kérdőjel a köbön egyenlő mínusz 8'), bal: true, w: 640 }, sor('green', '2', `${GY(3, '(−8)')} = −2,   mert   ${H('(−2)', 3)} = −8`), cs('h', { rejt: ['q'], mutat: ['v'] })] },
      { say: 'A negyedik gyök mínusz 16 viszont nem létezik: páros kitevőjű hatvány sosem negatív.', show: sor('red', '3', `${GY(4, '(−16)')}   nincs:   páros kitevőjű hatvány ≥ 0`) },
      { say: 'A szabály: páros gyökkitevőnél csak nemnegatív számból vonhatunk gyököt, és az eredmény is nemnegatív. Páratlan gyökkitevőnél bármilyen számból.',
        show: telj(kiemelt('purple', 'Páros és páratlan gyökkitevő', `páros n:   csak a ≥ 0,   az eredmény ≥ 0        páratlan n:   bármilyen a`)) },
    ] },
    // 7
    { kicker: 'Azonosságok', title: 'A gyökvonás azonosságai', steps: [
      { say: 'Két szám gyökének szorzata a szorzatuk gyöke. Gyök 2-szer gyök 8, az gyök 16, vagyis 4.', show: sor('blue', '1', `√a · √b = √(ab)        √2 · √8 = √16 = 4`) },
      { say: 'Osztásnál ugyanígy: gyök 50 osztva gyök 2-vel, az gyök 25, vagyis 5.', show: sor('green', '2', `${tort('√a', '√b')} = √(${tort('a', 'b')})        ${tort('√50', '√2')} = √25 = 5`) },
      { say: 'A gyök négyzete maga a szám: gyök 7 a négyzeten 7.', show: sor('purple', '3', `${H('(√a)', 2)} = a        ${H('(√7)', 2)} = 7`) },
      { say: 'Miért igazak? Mert a gyök egy tört kitevős hatvány: gyök a az a az egykettediken. Ezek tehát a hatványazonosságok, csak más jelöléssel.', show: sor('indigo', '=', `√a = ${H('a', '1/2')}      ${GY('n', 'a')} = ${H('a', '1/n')}      ${H('(ab)', '1/2')} = ${H('a', '1/2')} · ${H('b', '1/2')}`) },
      { say: 'Ezek az azonosságok nemnegatív a-ra és b-re érvényesek.', show: jegyzet('Feltétel: a ≥ 0, b ≥ 0   (osztásnál b > 0)') },
    ] },
    // 8
    { kicker: 'Csapda', title: 'Amit nem szabad', steps: [
      { say: 'Szorzatból tényezőnként vonhatunk gyököt. De összegből nem!', show: kiemelt('red', 'Összegre nincs azonosság!', '√(a + b) ≠ √a + √b') },
      { say: 'Nézzük számokkal! Gyök 9 meg 16: a gyökjel alatt 25, a gyöke 5.', show: sor('green', '1', '√(9 + 16) = √25 = 5') },
      { say: 'Ha szétbontanánk: gyök 9 meg gyök 16, az 3 meg 4, vagyis 7. Az 5 nem 7!', show: sor('red', '2', '√9 + √16 = 3 + 4 = 7 ≠ 5') },
      { say: 'Ez ugyanaz a hiba, mint a hatványozásnál: összegre ott sincs azonosság. A Pitagorasz-tételnél különösen figyelj: a átfogó gyök a négyzet plusz b négyzet, és nem a plusz b!', show: jegyzet(`Pitagorasz: c = √(${H('a', 2)} + ${H('b', 2)}),   és nem a + b!`) },
    ] },
    // 9
    { kicker: 'Átalakítások', title: 'Kihozás, bevitel, összevonás', steps: [
      { say: 'Gyök 72-t egyszerűbb alakba írhatjuk. Keressük a 72 legnagyobb négyzetszám osztóját: ez a 36.', show: sor('blue', '1', '72 = 36 · 2      (a 36 négyzetszám)') },
      { say: 'Gyök 72 egyenlő gyök 36-szor gyök 2, vagyis 6 gyök 2. Ez a kihozás a gyökjel alól.', show: sor('blue', '2', '√72 = √36 · √2 = <b>6√2</b>') },
      { say: 'Visszafelé ez a bevitel: 3 gyök 2-ben a 3-at négyzetre emelve visszük be. 3 gyök 2 egyenlő gyök 18.', show: sor('purple', '3', `3√2 = √(${H(3, 2)} · 2) = <b>√18</b>`) },
      { say: 'Összevonni csak az azonos gyököket lehet, mint a betűket: 2 gyök 3 meg 5 gyök 3, az 7 gyök 3.', show: sor('green', '4', '2√3 + 5√3 = <b>7√3</b>      (mint 2x + 5x = 7x)') },
      { say: 'De 2 gyök 3 meg 5 gyök 2 nem vonható össze! Előbb érdemes kihozni: hátha azonos gyök marad.', show: sor('red', '5', '2√3 + 5√2   nem vonható össze') },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: az A4-es lap', steps: [
      { say: 'És itt a videó eleji kérdés! Az A4-es lapot félbehajtva ugyanolyan alakú lapot kapunk. Legyen a rövidebb oldala 1, a hosszabb x.',
        show: [{ ...A.abra('p', A4, 'egy álló A4-es lap: a rövidebb oldala 1, a hosszabb x'), bal: true, w: 470 }, sor('blue', '1', 'A4:   rövidebb oldal 1,   hosszabb oldal x')] },
      { say: 'Félbehajtjuk: a hosszabb oldal feleződik. A fél lap oldalai x per 2 és 1. Most az 1 a hosszabb!', show: [cs('p', { mutat: ['hajt', 'fel'] }), sor('purple', '2', `A5:   rövidebb oldal ${tort('x', 2)},   hosszabb oldal 1`)] },
      { say: 'Forgassuk el a fél lapot, és tegyük rá az egészre! Ugyanolyan alakú: a közös sarokból induló átló mindkettőn átmegy. Tehát a hosszabb és a rövidebb oldal aránya ugyanaz.',
        show: [cs('p', { rejt: ['fel'], mutat: ['a5', 'atlo'] }), sor('amber', '3', `hosszabb : rövidebb      x : 1 = 1 : ${tort('x', 2)}`)] },
      { say: 'Az 1 osztva x per 2-vel az 2 per x. Tehát x per 1 egyenlő 2 per x. Keresztbe szorozva: x négyzet egyenlő 2.', show: sor('indigo', '4', `1 : ${tort('x', 2)} = ${tort(2, 'x')}      x : 1 = 2 : x   ⟶   ${H('x', 2)} = 2`) },
      { say: 'x pozitív, tehát x egyenlő gyök 2, kb. 1,414. Az igazi A4-es lap 210-szer 297 milliméteres: 297 osztva 210-zel kb. 1,414. Stimmel!',
        show: valasz('x = <b>√2 ≈ 1,414</b>      (297 : 210 ≈ 1,414)') },
    ] },
    // 11
    { kicker: 'Átalakítások', title: 'Gyöktelenítés', steps: [
      { say: 'A végeredményben a nevezőben nem szokás gyököt hagyni. 6 osztva gyök 3-mal: hogyan tüntetjük el a gyököt a nevezőből?', show: sor('blue', '1', `${tort(6, '√3')} = ?`) },
      { say: 'A trükk: bővítjük a törtet gyök 3-mal. A tört értéke nem változik, hiszen gyök 3 per gyök 3 az 1.', show: sor('purple', '2', `${tort(6, '√3')} · ${tort('√3', '√3')} = ${tort('6√3', '3')}`) },
      { say: 'A nevezőben gyök 3-szor gyök 3 az 3. Egyszerűsítve: 2 gyök 3.', show: valasz(`${tort(6, '√3')} = ${tort('6√3', 3)} = <b>2√3</b>`) },
      { say: 'Ezt hívjuk gyöktelenítésnek. Az eredmény ugyanaz a szám, csak egyszerűbb alakban: kb. 3,46.', show: jegyzet('Gyöktelenítés: bővíts a nevező gyökével!') },
    ] },
    // 12
    { kicker: 'Összehasonlítás', title: 'Melyik a nagyobb?', steps: [
      { say: 'Melyik a nagyobb: 3 gyök 2, vagy 2 gyök 3? Számológép nélkül!', show: kiemelt('purple', 'Melyik a nagyobb?', '3√2   vagy   2√3 ?') },
      { say: 'A trükk: vigyük be a gyökjel alá az előtte álló számot! 3 gyök 2 egyenlő gyök 18.', show: sor('blue', '1', `3√2 = √(${H(3, 2)} · 2) = √18`) },
      { say: '2 gyök 3 pedig gyök 12.', show: sor('green', '2', `2√3 = √(${H(2, 2)} · 3) = √12`) },
      { say: 'A gyök 18 a nagyobb, mert 18 nagyobb, mint 12. Tehát 3 gyök 2 a nagyobb.', show: valasz('√18 > √12   ⟶   <b>3√2 > 2√3</b>') },
      { say: 'Ugyanígy dönthetsz el egészet és gyököt: az 5 az gyök 25, tehát nagyobb, mint gyök 24.', show: jegyzet('5 = √25 > √24: az egész számot is bevihetjük!') },
    ] },
    // 13
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Négy hiba, amit kerülj el! Az első: gyök 9 nem plusz-mínusz 3, hanem 3. A plusz-mínusz az egyenlet megoldásainál jön.', show: sor('red', '✗', `√9 ≠ ±3      √9 = 3      (${H('x', 2)} = 9 ⟶ x = ±3)`) },
      { say: 'A második: összegből nem vonhatunk tagonként gyököt.', show: sor('red', '✗', '√(9 + 16) ≠ √9 + √16') },
      { say: 'A harmadik: gyök x négyzet nem x, hanem x abszolútértéke.', show: sor('red', '✗', `√(${H('x', 2)}) ≠ x      √(${H('x', 2)}) = |x|`) },
      { say: 'A negyedik: különböző gyökök nem vonhatók össze. 2 gyök 3 meg 5 gyök 2 nem 7 gyök 5.', show: sor('red', '✗', '2√3 + 5√2 ≠ 7√5') },
    ] },
    // 14–15
    ...ket({ kicker: 'Érettségi feladat', title: 'A kőtömb', steps: [
      { say: 'Jöjjön egy érettségi feladat! Egy kocka alakú és egy téglatest alakú kőtömb térfogata egyenlő. A téglatest élei 45, 120 és 135 centiméteresek. Milyen hosszú a kocka éle? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(0, 1, '2021. október · I. rész, 6. feladat', 2, 'Egy kocka alakú és egy téglatest alakú kőtömb térfogata egyenlő. A téglatest alakú kőtömb élei <b>45 cm, 120 cm és 135 cm</b> hosszúak. Hány centiméter hosszú a kocka alakú kőtömb egy éle?')), telj(SZUNET().show)] },
      { say: 'A téglatest térfogata az élek szorzata: 45-ször 120-szor 135, az 729 ezer köbcentiméter.', show: [A.abra('k', KOCKA, 'a téglatest (120, 135, 45 cm) és mellette a kocka'), sor('blue', '1', 'V = 45 · 120 · 135 = 729 000 cm³'), cs('k', { mutat: ['k', 'kq'] })] },
      { say: 'A kocka térfogata az él köbe. Az él tehát a térfogat köbgyöke: köbgyök 729 ezer, az 90.', show: [sor('green', '2', `${H('a', 3)} = 729 000   ⟶   a = ${GY(3, '729 000')} = 90`), cs('k', { rejt: ['kq'], mutat: ['kv'] })] },
      { say: 'A kocka éle 90 centiméter. Ellenőrzés: 90 a köbön 729 ezer. Ez 2 pont.', show: [valasz('a kocka éle <b>90 cm</b>'), pontok(`(${GY(3, '729 000')} =) 90 cm: 2 pont`)] },
      { say: 'A 3.4-es videóban a négyszögöl területéből négyzetgyököt vontunk, itt a térfogatból köbgyököt. Területből négyzetgyök, térfogatból köbgyök!', show: jegyzet('terület ⟶ √      térfogat ⟶ ³√') },
    ] }),
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Három rövid feladat: gyök 50 meg gyök 8, aztán 10 osztva gyök 5-tel, végül köbgyök mínusz 27. Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: `a)   √50 + √8 = ?        b)   ${tort(10, '√5')} = ?   (gyökteleníts!)        c)   ${GY(3, '(−27)')} = ?` }), telj(SZUNET().show)] },
      { say: 'Az a) részben előbb kihozunk: gyök 50 az 5 gyök 2, gyök 8 az 2 gyök 2. Így már összevonhatók: 7 gyök 2.', show: sor('blue', 'a', '√50 + √8 = 5√2 + 2√2 = <b>7√2</b>') },
      { say: 'A b) részben bővítünk gyök 5-tel: 10 gyök 5 per 5, vagyis 2 gyök 5.', show: sor('green', 'b', `${tort(10, '√5')} = ${tort('10√5', 5)} = <b>2√5</b>`) },
      { say: 'A c) részben: mínusz 3 a köbön mínusz 27, tehát az eredmény mínusz 3.', show: sor('purple', 'c', `${GY(3, '(−27)')} = <b>−3</b>,   mert   ${H('(−3)', 3)} = −27`) },
      { say: 'Ha mindhárom megvan, ügyes voltál!', show: valasz('a) 7√2      b) 2√5      c) −3') },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Gyök a az a nemnegatív szám, amelynek a négyzete a. Gyök 9 az 3, nem plusz-mínusz 3.', show: sor('blue', '1', '√a ≥ 0,   √9 = 3      páros gyökkitevő: csak a ≥ 0') },
      { say: 'Gyök a négyzet egyenlő a abszolútértékével.', show: sor('purple', '2', `√(${H('a', 2)}) = |a|`) },
      { say: 'Szorzatnál és hányadosnál tényezőnként vonhatunk gyököt, összegnél nem.', show: sor('green', '3', '√(ab) = √a · √b,   de   √(a + b) ≠ √a + √b') },
      { say: 'Kihozás, bevitel, gyöktelenítés: ezekkel írjuk egyszerűbb alakba a gyökös kifejezéseket.', show: sor('amber', '4', `√72 = 6√2      3√2 = √18      ${tort(6, '√3')} = 2√3`) },
      { say: 'A következő videóban a harmadik eset jön: amikor a kitevő hiányzik. Ez a logaritmus. Ügyes voltál, szia!', show: eredmeny('Jöhet a logaritmus! 💪') },
    ] },
  ],
};
