// Érettségi · 4. Hatvány, gyök, logaritmus · 4.2 Négyzetgyök és n-edik gyök · EMELT SZINTŰ FELADATMEGOLDÁS
// Emelt szinten önálló gyökös érettségi feladat nem volt (a 2022. okt. emelt 7. a) az 1.2 E-ben szerepelt, a gyökös egyenletek a 6. témakörbe tartoznak),
// ezért mind a hét feladat és a házi kihívás saját, emelt szintű gyakorló feladat: konjugált, paraméter és abszolútérték, egymásba ágyazott gyök,
// összehasonlítás, teleszkópos összeg, paraméteres egyszerűsítés, köbgyökös azonosság bizonyítása. Az emelt tananyag példái nem ismétlődnek.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 12.
const { sor, jegyzet, eredmeny, valasz, feladat, tort, SZUNET, lev, indok } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;    // hatvány a szövegben
const GY = (n, x) => `<sup>${n}</sup>√${x}`;  // n-edik gyök a szövegben
const GYF = 'Gyakorló feladat';
const KARTYA = (say, n, szint, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, GYF, null, html)), telj({ ...SZUNET().show, eltunik: true })] });
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];

// y = |x + 2| + |x − 1| grafikonja (kulcsok: b = bal ág, k = a vízszintes szakasz, j = jobb ág)
const U = 46, OX = 190, OY = 300;
const P = (x, y) => `${OX + x * U} ${OY - y * U}`;
const ABSZ = A.svg(420, 340,
  A.huz(`M${OX - 4.0 * U} ${OY}H${OX + 4.6 * U}`, A.VON, 4) + A.huz(`M${OX} ${OY + 20}V${OY - 6.2 * U}`, A.VON, 4)
  + [-3, -2, -1, 1, 2, 3].map((x) => A.huz(`M${OX + x * U} ${OY - 8}V${OY + 8}`, A.VON, 4) + A.tx(OX + x * U, OY + 34, String(x).replace('-', '−'), 24, { c: '#5a6788' })).join('')
  + A.tx(OX - 12, OY - 3 * U + 8, '3', 24, { a: 'end', c: '#5a6788' }) + A.huz(`M${OX - 8} ${OY - 3 * U}H${OX + 8}`, A.VON, 4)
  + A.resz('b', A.huz(`M${P(-3.5, 6)}L${P(-2, 3)}`, A.TON.purple, 7), true)
  + A.resz('k', A.huz(`M${P(-2, 3)}L${P(1, 3)}`, A.TON.blue, 7), true)
  + A.resz('j', A.huz(`M${P(1, 3)}L${P(2.5, 6)}`, A.TON.green, 7), true), 400);

module.exports = {
  id: 'erettsegi_4_2_emelt_gyokok_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 4. Hatvány, gyök, logaritmus',
  lesson: 'Gyökök – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az emelt szintű gyökös videóban megismerted a konjugáltat és a gyök a gyökben kifejezéseket. Most jöjjenek a feladatok: hét emelt szintű gyakorló feladat.',
      show: [{ t: 'nev', at: 0.1 }, { t: 'cimke', html: '🎓 Emelt szint', at: 0.5 }] },
    { say: 'Itt a fejtörő! Adjuk össze: 1 per 1 plusz gyök 2, meg 1 per gyök 2 plusz gyök 3, és így tovább, egészen 1 per gyök 99 plusz gyök 100-ig. Kilencvenkilenc tört, és egész szám jön ki!',
      show: [{ t: 'cimke', html: `${tort(1, '1 + √2')} + ${tort(1, '√2 + √3')} + … + ${tort(1, '√99 + √100')}`, at: 0.15 }, { t: 'iras', text: 'egész szám!', at: 0.7 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ a videóban kiszámoljuk. Ha megjelenik a megállás jele, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.6 }] },
    { say: 'Lesz konjugált, abszolútérték paraméterrel, gyök a gyökben, összehasonlítás, és egy köbgyökös bizonyítás.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Konjugált', szo: 'konjugált' },
        { html: 'Abszolútérték paraméterrel', szo: 'abszolútérték' },
        { html: 'Gyök a gyökben', szo: 'gyök a gyökben' },
        { html: 'Köbgyökös bizonyítás', szo: 'bizonyítás' }] } },
    { say: 'Papírt, ceruzát elő! Kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 4.2', title: 'Gyökök – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Gyöktelenítés konjugálttal', steps: [
      KARTYA('Bemelegítés: gyökteleníts! Gyök 7 plusz gyök 3, osztva gyök 7 mínusz gyök 3-mal.', 1, 1,
        `Gyökteleníts, és írd a legegyszerűbb alakba!      <b>${tort('√7 + √3', '√7 − √3')}</b>`),
      { say: 'A nevező konjugáltja gyök 7 plusz gyök 3. Ezzel bővítünk: a nevező 7 mínusz 3, vagyis 4.', show: sor('blue', '1', `${tort('√7 + √3', '√7 − √3')} · ${tort('√7 + √3', '√7 + √3')} = ${tort(H('(√7 + √3)', 2), '7 − 3')}`) },
      { say: 'A számláló teljes négyzet: 7 plusz 2 gyök 21 plusz 3, vagyis 10 plusz 2 gyök 21.', show: sor('purple', '2', `${H('(√7 + √3)', 2)} = 7 + 2√21 + 3 = 10 + 2√21`) },
      { say: 'Osztva 4-gyel, és 2-vel egyszerűsítve: 5 plusz gyök 21, per 2. Számológéppel mindkettő kb. 4,79.', show: valasz(`${tort('10 + 2√21', 4)} = <b>${tort('5 + √21', 2)}</b>   ≈ 4,79`) },
      { say: 'A tipikus hiba: a számlálót is kibontani elfelejteni, vagy a 2√21-ből csak az egyik tagot osztani 2-vel.', show: jegyzet('Egyszerűsítésnél a számláló <b>minden</b> tagját osztod: (10 + 2√21) : 2 = 5 + √21.') },
    ] },
    // 3–4
    ...ket({ kicker: '2. feladat', title: 'Gyök és abszolútérték', steps: [
      KARTYA('Paraméteres feladat: írd fel gyökjel nélkül, esetekre bontva: gyök alatt x négyzet plusz 4x plusz 4, plusz gyök alatt x négyzet mínusz 2x plusz 1.', 2, 2,
        `Írd fel gyökjel és abszolútérték nélkül, a valós x különböző értékei szerint!\n<b>√(${H('x', 2)} + 4x + 4) + √(${H('x', 2)} − 2x + 1)</b>`),
      { say: 'Mindkét gyökjel alatt teljes négyzet áll: x plusz 2 a négyzeten, és x mínusz 1 a négyzeten. Gyök a négyzet az abszolútérték!', show: sor('blue', '1', `√(${H('(x + 2)', 2)}) + √(${H('(x − 1)', 2)}) = |x + 2| + |x − 1|`) },
      { say: 'Az abszolútértékek a mínusz 2-nél és az 1-nél váltanak előjelet. Ez három eset. Ha x kisebb, mint mínusz 2, mindkettő negatív: mínusz 2x mínusz 1.',
        show: [{ ...A.abra('g', ABSZ, 'az x plusz 2 és az x mínusz 1 abszolútértékének összege, három ággal'), w: 400, bal: true }, sor('purple', '2', 'x &lt; −2:   −(x + 2) − (x − 1) = <b>−2x − 1</b>'), { t: 'do', id: 'g', mutat: ['b'] }] },
      { say: 'Ha x mínusz 2 és 1 között van, az első pozitív, a második negatív: x plusz 2 mínusz x plusz 1, az 3. Állandó!', show: [sor('blue', '3', '−2 ≤ x &lt; 1:   (x + 2) − (x − 1) = <b>3</b>'), { t: 'do', id: 'g', mutat: ['k'] }] },
      { say: 'Ha x legalább 1, mindkettő nemnegatív: 2x plusz 1.', show: [sor('green', '4', 'x ≥ 1:   (x + 2) + (x − 1) = <b>2x + 1</b>'), { t: 'do', id: 'g', mutat: ['j'] }] },
      { say: 'Ellenőrzés x egyenlő 0-val: gyök 4 plusz gyök 1, az 3. Stimmel. A tipikus hiba: abszolútérték nélkül x plusz 2 plusz x mínusz 1-et írni, az x egyenlő 0-nál 1 lenne.', show: jegyzet('x = 0:   √4 + √1 = 3 ✓      Hibás: √((x + 2)²) = x + 2 – negatív x-nél nem igaz!') },
    ] }),
    // 5
    { kicker: '3. feladat', title: 'Gyök a gyökben', steps: [
      KARTYA('Számold ki számológép nélkül: gyök alatt 6 plusz 2 gyök 5, mínusz gyök alatt 6 mínusz 2 gyök 5.', 3, 2,
        `Számold ki számológép nélkül!      <b>√(6 + 2√5) − √(6 − 2√5)</b>`),
      { say: 'Az ötlet: teljes négyzetet keresünk. Két szám kell, amelyek összege 6, szorzata 5: ez az 5 és az 1. Tehát gyök alatt 6 plusz 2 gyök 5 az gyök 5 plusz 1.', show: lev('√(6 + 2√5)', '√5 + 1', '5 + 1 = 6,   5 · 1 = 5') },
      { say: 'Mínusz esetén a nagyobbikból vonjuk ki a kisebbet: gyök 5 mínusz 1.', show: lev('√(6 − 2√5)', '√5 − 1', '√5 &gt; 1') },
      { say: 'A különbség: gyök 5 plusz 1, mínusz gyök 5, plusz 1, az 2.', show: valasz('(√5 + 1) − (√5 − 1) = <b>2</b>') },
      { say: 'Másik út: legyen a különbség d, és emeljük négyzetre! d négyzet 6 plusz 2 gyök 5, plusz 6 mínusz 2 gyök 5, mínusz a kétszeres szorzat. A két gyökjel alatti szám szorzata 36 mínusz 20.', show: lev(H('d', 2), '6 + 2√5 + 6 − 2√5 − 2√16', '36 − 20 = 16', { tone: 'purple' }) },
      { say: 'Összevonva 12 mínusz 2-szer gyök 16, vagyis 12 mínusz 8, az 4. Gyököt vonunk: d pozitív, tehát d egyenlő 2.', show: [lev(H('d', 2), '12 − 2 · 4 = 4', '√   (d &gt; 0)', { tone: 'purple' }), lev('d', '2', null, { tone: 'purple' })] },
    ] },
    // 6
    { kicker: '4. feladat', title: 'Melyik a nagyobb?', steps: [
      KARTYA('Melyik a nagyobb: gyök 10 mínusz 3, vagy 3 mínusz gyök 8? Számológép nélkül!', 4, 2,
        `Melyik a nagyobb?   <b>√10 − 3</b>   vagy   <b>3 − √8</b>   (Számológép nélkül döntsd el!)`),
      { say: 'Az ötlet: a 3 az gyök 9. Mindkettő két szomszédos gyök különbsége: gyök 10 mínusz gyök 9, és gyök 9 mínusz gyök 8.', show: sor('blue', '1', '√10 − 3 = √10 − √9      3 − √8 = √9 − √8') },
      { say: 'Gyöktelenítsük a különbséget fordítva: a konjugálttal bővítve gyök n plusz 1 mínusz gyök n egyenlő 1 per gyök n plusz 1 plusz gyök n.', show: sor('purple', '2', `√(n + 1) − √n = ${tort('(n + 1) − n', '√(n + 1) + √n')} = ${tort(1, '√(n + 1) + √n')}`) },
      { say: 'Így: gyök 10 mínusz 3 az 1 per gyök 10 plusz 3, a 3 mínusz gyök 8 az 1 per 3 plusz gyök 8. A nagyobb nevezőjű tört a kisebb!', show: sor('purple', '3', `√10 − 3 = ${tort(1, '√10 + 3')}      3 − √8 = ${tort(1, '3 + √8')}      √10 + 3 &gt; 3 + √8`) },
      { say: 'Tehát 3 mínusz gyök 8 a nagyobb. Számológéppel: 0,162 és 0,172.', show: valasz('√10 − 3 &lt; 3 − √8   ⟹   <b>3 − √8 a nagyobb</b>') },
      { say: 'A tanulság: a szomszédos gyökök különbsége egyre kisebb. A tipikus hiba: négyzetre emelni a különbséget, ami itt sokkal hosszabb.', show: jegyzet('√(n + 1) − √n egyre kisebb, ahogy n nő.   Konjugálttal „fordítva” is gyökteleníthetünk!') },
    ] },
    // 7
    { kicker: '5. feladat', title: 'A videó eleji fejtörő: 99 tört', steps: [
      KARTYA('És itt a videó eleji kérdés! Mennyi a kilencvenkilenc tört összege?', 5, 3,
        `Számold ki!      <b>${tort(1, '1 + √2')} + ${tort(1, '√2 + √3')} + ${tort(1, '√3 + √4')} + … + ${tort(1, '√99 + √100')}</b>`),
      { say: 'Az ötlet az előző feladatból jön: minden tört nevezőjében két szomszédos gyök összege áll. Konjugálttal bővítve a nevező 1 lesz!', show: sor('blue', '1', `${tort(1, '√k + √(k + 1)')} = ${tort('√(k + 1) − √k', '(k + 1) − k')} = √(k + 1) − √k`) },
      { say: 'Írjuk ki a tagokat: gyök 2 mínusz 1, plusz gyök 3 mínusz gyök 2, plusz gyök 4 mínusz gyök 3, és így tovább.', show: sor('purple', '2', '(√2 − 1) + (√3 − √2) + (√4 − √3) + … + (√100 − √99)') },
      { say: 'Szinte minden tag kiesik: a gyök 2, a gyök 3, egészen a gyök 99-ig. Csak az első és az utolsó marad: gyök 100 mínusz 1.', show: sor('green', '3', 'minden közbülső tag kiesik:   √100 − 1') },
      { say: 'Az összeg gyök 100 mínusz 1, vagyis 9. Egész szám, ahogy ígértem!', show: valasz('√100 − 1 = 10 − 1 = <b>9</b>') },
      { say: 'Az ilyen összeget teleszkópos összegnek hívjuk: összecsúszik, mint egy távcső. A sorozatoknál még találkozol vele.', show: jegyzet('Teleszkópos összeg: (b₂ − b₁) + (b₃ − b₂) + … + (bₙ − bₙ₋₁) = bₙ − b₁') },
    ] },
    // 8
    { kicker: '6. feladat', title: 'Paraméteres egyszerűsítés', steps: [
      KARTYA('Egyszerűsítsd a kifejezést, ha a és b pozitív és különböző számok!', 6, 3,
        `Egyszerűsítsd, ha a &gt; 0, b &gt; 0 és a ≠ b!\n<b>${tort('a − b', '√a − √b')} − ${tort('a√a + b√b', 'a − √(ab) + b')}</b>`),
      { say: 'Az első tört: az a mínusz b felírható gyök a a négyzeten mínusz gyök b a négyzeten. Ez szorzattá alakítható, és egyszerűsíthetünk gyök a mínusz gyök b-vel.', show: sor('blue', '1', `${tort('a − b', '√a − √b')} = ${tort('(√a − √b)(√a + √b)', '√a − √b')} = √a + √b`) },
      { say: 'A második tört számlálója két köb összege: a gyök a az gyök a a köbön, b gyök b az gyök b a köbön.', show: sor('purple', '2', `a√a + b√b = ${H('(√a)', 3)} + ${H('(√b)', 3)} = (√a + √b)(a − √(ab) + b)`) },
      { say: 'A második zárójel pont a nevező, egyszerűsíthetünk vele. Marad gyök a plusz gyök b.', show: sor('purple', '3', `${tort('a√a + b√b', 'a − √(ab) + b')} = √a + √b`) },
      { say: 'A különbség: gyök a plusz gyök b mínusz gyök a plusz gyök b, az nulla! A kifejezés értéke minden megengedett a-ra és b-re nulla.', show: valasz('(√a + √b) − (√a + √b) = <b>0</b>') },
      { say: 'Miért kell, hogy a ne legyen b? Mert akkor az első tört nevezője nulla. A nevező a mínusz gyök ab plusz b viszont mindig pozitív. A tipikus hiba: a feltételeket nem nézni meg.', show: jegyzet('a ≠ b: különben √a − √b = 0.   Köbök összege: x³ + y³ = (x + y)(x² − xy + y²).') },
    ] },
    // 9–10
    ...ket({ kicker: '7. feladat', title: 'Egy köbgyökös azonosság', steps: [
      KARTYA('Az utolsó feladat a legnehezebb, egy bizonyítás: igazold, hogy köbgyök 2 plusz gyök 5, plusz köbgyök 2 mínusz gyök 5, pontosan 1!', 7, 3,
        `Bizonyítsd be, hogy   <b>${GY(3, '(2 + √5)')} + ${GY(3, '(2 − √5)')} = 1</b>.`),
      { say: 'Az ötlet: nevezzük el a két köbgyököt u-nak és v-nek, az összegüket x-nek. A köbük és a szorzatuk szép szám lesz!', show: sor('blue', '•', `u = ${GY(3, '(2 + √5)')},   v = ${GY(3, '(2 − √5)')},   x = u + v`) },
      { say: 'u köb plusz v köb: 2 plusz gyök 5 meg 2 mínusz gyök 5, az 4. u-szor v: köbgyök alatt 4 mínusz 5, vagyis köbgyök mínusz 1, az mínusz 1.', show: sor('blue', '•', `${H('u', 3)} + ${H('v', 3)} = 4      uv = ${GY(3, '(4 − 5)')} = ${GY(3, '(−1)')} = −1`) },
      { say: 'Az összeg köbe: u plusz v a köbön egyenlő u köb plusz v köb plusz 3uv-szer u plusz v.', show: lev(H('x', 3), `${H('u', 3)} + ${H('v', 3)} + 3uv(u + v)`, 'behelyettesítés') },
      { say: 'Behelyettesítve: x köb egyenlő 4 mínusz 3x. Mindent a bal oldalra rendezünk: hozzáadunk 3x-et, és kivonunk 4-et.', show: lev(H('x', 3), '4 − 3x', '+ 3x − 4') },
      { say: 'Rendezve: x köb plusz 3x mínusz 4 egyenlő nulla. Az x egyenlő 1 megoldás, ezért kiemelhető: x mínusz 1, szor x négyzet plusz x plusz 4.', show: [lev(`${H('x', 3)} + 3x − 4`, '0', 'szorzattá alakítás'), lev(`(x − 1)(${H('x', 2)} + x + 4)`, '0')] },
      { say: 'Egy szorzat akkor nulla, ha valamelyik tényezője nulla. A második tényezőnek nincs valós gyöke, mert a diszkriminánsa 1 mínusz 16, negatív. Marad az x mínusz 1 egyenlő nulla, tehát x egyenlő 1. Kész a bizonyítás!', show: [indok(`${H('x', 2)} + x + 4 ≠ 0, mert D = 1 − 16 &lt; 0, ezért:`), lev('x − 1', '0', '+ 1'), lev('x', '1   ∎')] },
      { say: 'Figyeld meg: 2 mínusz gyök 5 negatív, de köbgyököt negatív számból is vonhatunk. Számológéppel: 1,618 meg mínusz 0,618, az pont 1.', show: jegyzet(`${GY(3, '(2 + √5)')} ≈ 1,618,   ${GY(3, '(2 − √5)')} ≈ −0,618   (páratlan gyökkitevő: negatívból is vonhatunk)`) },
    ] }),
    // 11
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! A konjugált nemcsak a nevezőből, hanem a számlálóból is eltünteti a gyököt: ezzel hasonlítottunk és összegeztünk.', show: sor('blue', '1', `√(n + 1) − √n = ${tort(1, '√(n + 1) + √n')}`) },
      { say: 'Gyök a négyzet abszolútérték: paraméternél esetekre bontunk.', show: sor('purple', '2', `√(${H('(x + 2)', 2)}) = |x + 2|`) },
      { say: 'Gyök a gyökben: két szám adott összeggel és szorzattal.', show: sor('green', '3', '√(6 ± 2√5) = √5 ± 1') },
      { say: 'Köbgyököknél a köbazonosságok kellenek: összeg köbe, köbök összege.', show: sor('amber', '4', `${H('(u + v)', 3)} = ${H('u', 3)} + ${H('v', 3)} + 3uv(u + v)`) },
    ] },
    // 12
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, hét emelt szintű feladat! Jöjjön a házi kihívás: gyökteleníts! 1 per gyök 2 plusz gyök 3 plusz gyök 5. Itt háromtagú a nevező!',
        show: { ...feladat(0, 3, GYF, null, `Gyökteleníts!      <b>${tort(1, '√2 + √3 + √5')}</b>`), cim: '🏠 Házi kihívás' } },
      { say: 'Segítség: csoportosíts! Tekintsd a gyök 2 plusz gyök 3-at egy tagnak, és bővíts gyök 2 plusz gyök 3 mínusz gyök 5-tel. Utána egy gyök marad a nevezőben.', show: jegyzet('(√2 + √3) + √5   ⟶   bővítés: (√2 + √3) − √5   ⟶   a nevező: (√2 + √3)² − 5 = ?') },
      { say: 'Ezzel a gyökök emelt szinten is a kezedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak a gyökök emelt szinten! 💪') },
    ] },
  ],
};
