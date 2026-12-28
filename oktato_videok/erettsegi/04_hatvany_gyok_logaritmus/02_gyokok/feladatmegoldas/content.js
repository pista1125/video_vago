// Érettségi · 4. Hatvány, gyök, logaritmus · 4.2 Négyzetgyök és n-edik gyök · FELADATMEGOLDÁS (középszint)
// Egy hivatalos (OH) feladat: 2021. október, I. rész 6. (2 pont, a pontozás a javítási-értékelési útmutatóból) – korábban a tananyag végén volt.
// A feladattérkép másik gyökös feladata (2023. május 18. b), öl) a 3.4 feladatmegoldásban szerepel, itt csak visszautalunk rá.
// A többi saját gyakorló feladat (gyökvonás, kihozás és bevitel, összevonás, gyöktelenítés, n-edik gyök, gyökös kifejezés értéke).
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;    // hatvány a szövegben
const GY = (n, x) => `<sup>${n}</sup>√${x}`;  // n-edik gyök a szövegben: GY(3, 8)
const GYF = 'Gyakorló feladat';
// egy feladat két dián: az elsőn a kártya és a megállás, a másodikon a megoldás
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];
// kártya + megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });

// Alap – kitevő – eredmény: a 4. témakör közös ábrája (engine/abrak.js); itt az alap hiányzik
const aker = A.aker;

// Téglatest (45 × 120 × 135) és a vele egyenlő térfogatú kocka, ferde nézetben (kulcsok: t = téglatest, k = kocka, kq = az él „?”-e, kv = „90 cm”)
const DOBOZ = (x, y, w, h, d, fill) => `<path d="M${x} ${y}L${x + d} ${y - d * 0.6}H${x + w + d}L${x + w} ${y}Z" fill="#dfe8ff" stroke="${A.VON}" stroke-width="5" stroke-linejoin="round"/>`
  + `<path d="M${x + w} ${y}L${x + w + d} ${y - d * 0.6}V${y + h - d * 0.6}L${x + w} ${y + h}Z" fill="#cdd9f7" stroke="${A.VON}" stroke-width="5" stroke-linejoin="round"/>`
  + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${A.VON}" stroke-width="5"/>`;
const KOCKA = A.svg(980, 420,
  A.resz('t', DOBOZ(30, 120, 300, 225, 70, '#eef3ff') + A.tx(180, 380, '120 cm', 38) + A.tx(415, 270, '135 cm', 38, { a: 'start' }) + A.tx(412, 84, '45 cm', 38, { a: 'start' }))
  + A.resz('k', DOBOZ(640, 140, 200, 200, 70, A.C.sarga), true)
  + A.resz('kq', A.tx(740, 380, 'él = ?', 42, { c: A.TON.red }), true)
  + A.resz('kv', `<rect x="650" y="352" width="190" height="56" fill="#fff"/>` + A.tx(740, 380, '90 cm', 44, { c: A.TON.green }), true), 860);

// A négyzet alakú kert: T = 200 m², az oldal „?”, körben a kerítés (kulcsok: q = „a = ?”, v = „a = 10√2 ≈ 14,14 m”, ker = a kerítés)
const KERT = A.svg(470, 470,
  `<rect x="85" y="40" width="300" height="300" fill="#e6f6e6" stroke="${A.VON}" stroke-width="6"/>`
  + A.tx(235, 160, '🌱', 70) + A.tx(235, 240, 'T = 200 m²', 46, { c: A.TON.blue, halo: true })
  + A.resz('ker', `<rect x="73" y="28" width="324" height="324" fill="none" stroke="${A.TON.amber}" stroke-width="7" stroke-dasharray="16 10"/>`, true)
  + A.resz('q', A.tx(235, 405, 'a = ?', 50, { c: A.TON.red }))
  + A.resz('v', `<rect x="20" y="368" width="430" height="64" fill="#fff"/>` + A.tx(235, 405, 'a = 10√2 ≈ 14,14 m', 44, { c: A.TON.green }), true), 430);

module.exports = {
  id: 'erettsegi_4_2_gyokok_feladatmegoldas',
  course: 'Érettségi · 4. Hatvány, gyök, logaritmus',
  lesson: 'Négyzetgyök és n-edik gyök – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megismerted a gyököket. Most gyakorlunk: egy érettségi feladat és hét gyakorló feladat jön.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy négyzet alakú kert területe 200 négyzetméter. Van 56 méter kerítésed. Elég ez, hogy körbekerítsd a kertet?',
      show: [{ t: 'emojik', e: ['🌱', '🧱'], at: 0.15 }, { t: 'iras', text: 'T = 200 m²,  56 m kerítés: elég?', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Tippelj most, a videóban kiszámoljuk! Ha megjelenik a megállás jele, állítsd meg a videót, és oldd meg egyedül.',
      show: [{ t: 'emoji', e: '⏸️', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Lesz gyökvonás és n-edik gyök, kihozás a gyökjel alól, összevonás, gyöktelenítés, és a végén egy gyökös kifejezés értéke.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Gyökvonás, n-edik gyök', szo: 'gyökvonás' },
        { html: 'Kihozás a gyökjel alól', szo: 'kihozás' },
        { html: 'Összevonás, gyöktelenítés', szo: 'gyöktelenítés' },
        { html: 'Gyökös kifejezés értéke', szo: 'értéke' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 4. Hatvány, gyök, logaritmus · 4.2', title: 'Négyzetgyök és n-edik gyök – feladatok', steps: [] },
    // 2
    { kicker: 'Módszer', title: 'A szerszámosláda', steps: [
      { say: 'Mielőtt belevágunk, nézzük meg a szerszámokat! Ugyanaz a három szám: alap, kitevő, eredmény. A gyökvonásnál az alap hiányzik.',
        show: [{ ...A.abra('h', aker('−4', 3, '−64', 'alap', { cimke: true, sz: 440 }), 'kérdőjel a köbön egyenlő mínusz 64'), bal: true, w: 460 }, sor('blue', '1', `√a ≥ 0      √(${H('a', 2)}) = |a|      páros gyökkitevő: csak a ≥ 0`)] },
      { say: 'Kihozás és bevitel: a legnagyobb négyzetszám-osztót hozzuk ki a gyökjel alól.', show: sor('purple', '2', `kihozás: √(${H('k', 2)} · a) = k√a      bevitel: k√a = √(${H('k', 2)} · a)`) },
      { say: 'Összevonni csak azonos gyököket lehet, mint a betűket.', show: sor('green', '3', 'összevonás: 2√3 + 5√3 = 7√3,   de √(a + b) ≠ √a + √b') },
      { say: 'És a gyöktelenítés: bővíts a nevező gyökével!', show: sor('amber', '4', `gyöktelenítés: ${tort('a', '√b')} = ${tort('a√b', 'b')}`) },
    ] },
    // 3
    { kicker: '1. feladat', title: 'Gyökvonás fejben', steps: [
      KARTYA('Kezdjük egy bemelegítéssel! Számold ki számológép nélkül: gyök 1,44; köbgyök mínusz 64; negyedik gyök egytizenhatod; és gyök alatt mínusz 7 a négyzeten.', 1, 1, GYF, null,
        `Számold ki számológép nélkül!\na)   √1,44        b)   ${GY(3, '(−64)')}        c)   ${GY(4, tort(1, 16))}        d)   √(${H('(−7)', 2)})`),
      { say: 'Az a) részben: 12 a négyzeten 144, ezért 1,2 a négyzeten 1,44. A gyök 1,2.', show: sor('blue', 'a', `√1,44 = <b>1,2</b>,   mert   ${H('1,2', 2)} = 1,44`) },
      { say: 'A b) részben páratlan a gyökkitevő, negatív számból is vonhatunk köbgyököt. Mínusz 4 a köbön mínusz 64.', show: sor('purple', 'b', `${GY(3, '(−64)')} = <b>−4</b>,   mert   ${H('(−4)', 3)} = −64`) },
      { say: 'A c) részben: 2 a negyediken 16, ezért egyketted a negyediken egytizenhatod.', show: sor('green', 'c', `${GY(4, tort(1, 16))} = <b>${tort(1, 2)}</b>,   mert   ${H(`(${tort(1, 2)})`, 4)} = ${tort(1, 16)}`) },
      { say: 'A d) részben jön a csapda! Mínusz 7 a négyzeten 49, és gyök 49 az 7, nem mínusz 7. A gyök sosem negatív.', show: sor('red', 'd', `√(${H('(−7)', 2)}) = √49 = <b>7</b>   (= |−7|),   és nem −7!`) },
    ] },
    // 4–5
    ...ket({ kicker: '2. feladat', title: 'A kőtömb', steps: [
      { say: 'Jöjjön egy igazi érettségi feladat! Egy kocka alakú és egy téglatest alakú kőtömb térfogata egyenlő. A téglatest élei 45, 120 és 135 centiméteresek. Milyen hosszú a kocka éle? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(2, 1, '2021. október · I. rész, 6. feladat', 2, 'Egy kocka alakú és egy téglatest alakú kőtömb térfogata egyenlő. A téglatest alakú kőtömb élei <b>45 cm, 120 cm és 135 cm</b> hosszúak. Hány centiméter hosszú a kocka alakú kőtömb egy éle?')), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Az ötlet: egyenlő térfogat. A téglatest térfogata az élek szorzata: 45-ször 120-szor 135, az 729 ezer köbcentiméter.', show: [A.abra('k', KOCKA, 'a téglatest (120, 135, 45 cm) és mellette a kocka'), sor('blue', '1', 'V = 45 · 120 · 135 = 729 000 cm³'), cs('k', { mutat: ['k', 'kq'] })] },
      { say: 'A kocka térfogata az él köbe: a a köbön egyenlő 729 ezer. Mindkét oldalból köbgyököt vonunk: a egyenlő 90.', show: [lev(H('a', 3), '729 000', 'köbgyökvonás'), lev('a', `${GY(3, '729 000')} = 90`), cs('k', { rejt: ['kq'], mutat: ['kv'] })] },
      { say: 'A kocka éle 90 centiméter. Ellenőrzés: 90 a köbön 729 ezer. Ez 2 pont.', show: [valasz('a kocka éle <b>90 cm</b>'), pontok(`(${GY(3, '729 000')} =) 90 cm: 2 pont`)] },
      { say: 'A tipikus hiba: négyzetgyököt vonni, vagy hárommal osztani. A 3.4-es videó „öl” feladatában területből vontunk négyzetgyököt, itt térfogatból köbgyököt.', show: jegyzet('terület ⟶ √      térfogat ⟶ ³√      (a 3.4-es videó „öl” feladata: terület ⟶ √)') },
    ] }),
    // 6
    { kicker: '3. feladat', title: 'Kihozás és bevitel', steps: [
      KARTYA('Három kérdés. Hozd ki a gyökjel alól: gyök 98 és gyök 48. Vidd be a gyökjel alá: 5 gyök 3. Végül állítsd növekvő sorrendbe: 5, 3 gyök 3 és 2 gyök 7.', 3, 1, GYF, null,
        'a)   Hozd ki a gyökjel alól: √98,   √48\nb)   Vidd be a gyökjel alá: 5√3\nc)   Állítsd növekvő sorrendbe számológép nélkül: <b>5,   3√3,   2√7</b>'),
      { say: 'Az a) részben a legnagyobb négyzetszám-osztó kell. 98 az 49-szer 2, tehát 7 gyök 2. 48 az 16-szor 3, tehát 4 gyök 3.', show: sor('blue', 'a', '√98 = √(49 · 2) = <b>7√2</b>      √48 = √(16 · 3) = <b>4√3</b>') },
      { say: 'Figyelj: a 48 az 4-szer 12 is, de ha csak a 4-et hozod ki, marad 2 gyök 12, és azt még tovább kell egyszerűsíteni.', show: jegyzet('√48 = 2√12 még nem kész: mindig a <b>legnagyobb</b> négyzetszám-osztót keresd!') },
      { say: 'A b) részben az 5-öt négyzetre emelve visszük be: 25-ször 3, az gyök 75.', show: sor('purple', 'b', `5√3 = √(${H(5, 2)} · 3) = <b>√75</b>`) },
      { say: 'A c) részben mindhármat bevisszük! Az 5 az gyök 25, a 3 gyök 3 az gyök 27, a 2 gyök 7 az gyök 28.', show: sor('green', 'c', `5 = √25      3√3 = √27      2√7 = √28`) },
      { say: 'Most már csak a gyökjel alatti számokat kell összehasonlítani.', show: valasz('√25 &lt; √27 &lt; √28   ⟶   <b>5 &lt; 3√3 &lt; 2√7</b>') },
    ] },
    // 7
    { kicker: '4. feladat', title: 'A videó eleji fejtörő: a kert', steps: [
      KARTYA('És itt a videó eleji kérdés! Egy négyzet alakú kert területe 200 négyzetméter. Elég-e 56 méter kerítés, hogy körbekerítsd?', 4, 2, GYF, null,
        'Egy négyzet alakú kert területe <b>200 m²</b>. Elég-e <b>56 m</b> kerítés ahhoz, hogy körbekerítsük?'),
      { say: 'A négyzet területe az oldal négyzete: a négyzet egyenlő 200. Négyzetgyököt vonunk: a egyenlő gyök 200. Hozzuk ki: 200 az 100-szor 2, tehát 10 gyök 2 méter.',
        show: [{ ...A.abra('kt', KERT, 'egy négyzet alakú kert, a területe 200 négyzetméter, az oldala kérdőjel'), bal: true, w: 430 }, lev(H('a', 2), '200', '√   (a &gt; 0)'), lev('a', '√200', '200 = 100 · 2'), lev('a', '10√2'), cs('kt', { rejt: ['q'], mutat: ['v'] })] },
      { say: 'A kerület négyszer az oldal: 40 gyök 2. Ez kb. 56,57 méter.', show: [sor('purple', '•', 'K = 4a = 40√2 ≈ 56,57 m'), cs('kt', { mutat: ['ker'] })] },
      { say: 'Számológép nélkül is eldönthető: 40 gyök 2 az gyök 3200, az 56 pedig gyök 3136. A kerület tehát több, mint 56 méter.', show: sor('green', '•', `40√2 = √3200      56 = √3136   ⟶   40√2 &gt; 56`) },
      { say: 'Nem elég! Kb. fél méter hiányzik. A tipikus hiba: a 200-at osztani néggyel, mintha az a kerület lenne.', show: valasz('K ≈ 56,57 m &gt; 56 m   ⟶   <b>nem elég</b> a kerítés') },
    ] },
    // 8
    { kicker: '5. feladat', title: 'Összevonás és szorzás', steps: [
      KARTYA('Most összevonás és szorzás jön. Számold ki: gyök 12 plusz gyök 27 mínusz gyök 75. Aztán gyök 5 plusz gyök 2, szorozva gyök 5 mínusz gyök 2-vel. Végül gyök 3 plusz 1, a négyzeten.', 5, 2, GYF, null,
        `Végezd el a műveleteket!\na)   √12 + √27 − √75        b)   (√5 + √2)(√5 − √2)        c)   ${H('(√3 + 1)', 2)}`),
      { say: 'Az a) részben így nem vonható össze. Előbb hozzunk ki! Gyök 12 az 2 gyök 3, gyök 27 az 3 gyök 3, gyök 75 az 5 gyök 3. Most már mind gyök 3: 2 meg 3 mínusz 5, az nulla!', show: sor('blue', 'a', '√12 + √27 − √75 = 2√3 + 3√3 − 5√3 = <b>0</b>') },
      { say: 'A b) részben nevezetes azonosság: a plusz b, szor a mínusz b, az a négyzet mínusz b négyzet. 5 mínusz 2, az 3.', show: sor('purple', 'b', `(√5 + √2)(√5 − √2) = ${H('(√5)', 2)} − ${H('(√2)', 2)} = 5 − 2 = <b>3</b>`) },
      { say: 'A c) részben is nevezetes azonosság, de itt a kétszeres szorzat is kell: 3 plusz 2 gyök 3 plusz 1, vagyis 4 plusz 2 gyök 3.', show: sor('green', 'c', `${H('(√3 + 1)', 2)} = 3 + 2√3 + 1 = <b>4 + 2√3</b>`) },
      { say: 'A tipikus hiba a c) részben: a kétszeres szorzatot kihagyni, és 4-et írni. A négyzetre emelés nem tagonként megy!', show: jegyzet(`${H('(√3 + 1)', 2)} ≠ 3 + 1:   ${H('(a + b)', 2)} = ${H('a', 2)} + 2ab + ${H('b', 2)}`) },
    ] },
    // 9
    { kicker: '6. feladat', title: 'Gyöktelenítés', steps: [
      KARTYA('Gyöktelenítés jön, három törttel: 12 per gyök 6; 9 per 2 gyök 3; és gyök 6 plusz 3, osztva gyök 3-mal.', 6, 2, GYF, null,
        `Gyökteleníts, és írd a legegyszerűbb alakba!\na)   ${tort(12, '√6')}        b)   ${tort(9, '2√3')}        c)   ${tort('√6 + 3', '√3')}`),
      { say: 'Az a) részben bővítünk gyök 6-tal: 12 gyök 6 per 6, vagyis 2 gyök 6.', show: sor('blue', 'a', `${tort(12, '√6')} = ${tort('12√6', 6)} = <b>2√6</b>`) },
      { say: 'A b) részben elég gyök 3-mal bővíteni, a 2 maradhat. A nevező 2-szer 3, az 6. 9 gyök 3 per 6, egyszerűsítve 3 gyök 3 per 2.', show: sor('purple', 'b', `${tort(9, '2√3')} = ${tort('9√3', '2 · 3')} = ${tort('9√3', 6)} = <b>${tort('3√3', 2)}</b>`) },
      { say: 'A c) részben is gyök 3-mal bővítünk, a számlálóban mindkét tagot szorozzuk! Gyök 18 plusz 3 gyök 3, osztva 3-mal. Gyök 18 az 3 gyök 2, így 3-mal oszthatunk: gyök 2 plusz gyök 3.',
        show: sor('green', 'c', `${tort('√6 + 3', '√3')} = ${tort('√18 + 3√3', 3)} = ${tort('3√2 + 3√3', 3)} = <b>√2 + √3</b>`) },
      { say: 'A tipikus hiba: a c) részben a számlálónak csak az egyik tagját szorozni. A b) részben pedig elég a gyökös tényezővel bővíteni, így rövidebb.', show: jegyzet('Elég a nevező <b>gyökös</b> tényezőjével bővíteni.   A számláló minden tagját szorozd!') },
    ] },
    // 10
    { kicker: '7. feladat', title: 'n-edik gyökök', steps: [
      KARTYA('Most n-edik gyökök jönnek. Számold ki: köbgyök 16 szor köbgyök 4; negyedik gyök 3 a nyolcadikon; és köbgyök 54 mínusz köbgyök 16.', 7, 2, GYF, null,
        `Számold ki számológép nélkül!\na)   ${GY(3, 16)} · ${GY(3, 4)}        b)   ${GY(4, H(3, 8))}        c)   ${GY(3, 54)} − ${GY(3, 16)}`),
      { say: 'Az a) részben ugyanaz az azonosság, mint a négyzetgyöknél: azonos gyökkitevőnél összeszorozhatjuk a gyökjel alatt. 16-szor 4 az 64, a köbgyöke 4.', show: sor('blue', 'a', `${GY(3, 16)} · ${GY(3, 4)} = ${GY(3, 64)} = <b>4</b>`) },
      { say: 'A b) részben a tört kitevő segít: negyedik gyök 3 a nyolcadikon az 3 a nyolc negyediken, vagyis 3 a négyzeten, 9.', show: sor('purple', 'b', `${GY(4, H(3, 8))} = ${H(3, '8/4')} = ${H(3, 2)} = <b>9</b>`) },
      { say: 'A c) részben köbszámot hozunk ki. 54 az 27-szer 2, 16 az 8-szor 2. Így 3 köbgyök 2 mínusz 2 köbgyök 2, az köbgyök 2.', show: sor('green', 'c', `${GY(3, 54)} − ${GY(3, 16)} = ${GY(3, '(27 · 2)')} − ${GY(3, '(8 · 2)')} = 3 ${GY(3, 2)} − 2 ${GY(3, 2)} = <b>${GY(3, 2)}</b>`) },
      { say: 'Köbgyöknél köbszámot keresünk: 8, 27, 64, 125. A tipikus hiba: négyzetszámot kihozni a köbgyök alól.', show: valasz(`a) 4      b) 9      c) ${GY(3, 2)}`) },
    ] },
    // 11–12
    ...ket({ kicker: '8. feladat', title: 'Gyökös kifejezés értéke', steps: [
      KARTYA('Az utolsó feladat a legnehezebb. Mennyi az x négyzet mínusz 4x plusz 1 kifejezés értéke, ha x egyenlő 2 plusz gyök 3?', 8, 3, GYF, null,
        `Mennyi az <b>${H('x', 2)} − 4x + 1</b> kifejezés értéke, ha <b>x = 2 + √3</b>?`),
      { say: 'Első út: helyettesítünk. x négyzet: 2 plusz gyök 3, a négyzeten, az 4 plusz 4 gyök 3 plusz 3, vagyis 7 plusz 4 gyök 3.', show: [lev(H('x', 2), H('(2 + √3)', 2)), lev('', '4 + 4√3 + 3'), lev('', '7 + 4√3')] },
      { say: 'A 4x az 4-szer 2 plusz gyök 3, vagyis 8 plusz 4 gyök 3.', show: [lev('4x', '4 · (2 + √3)', null, { uj: true }), lev('', '8 + 4√3')] },
      { say: 'Összerakva: 7 plusz 4 gyök 3, mínusz 8 mínusz 4 gyök 3, plusz 1. A gyökös tagok kiesnek, és nulla marad!', show: [lev(`${H('x', 2)} − 4x + 1`, '7 + 4√3 − (8 + 4√3) + 1', null, { uj: true, tone: 'purple' }), lev('', '7 + 4√3 − 8 − 4√3 + 1', null, { tone: 'purple' }), lev('', '0', null, { tone: 'purple' })] },
      { say: 'A tipikus hiba itt a négyzetre emelés: 2 plusz gyök 3 a négyzeten nem 4 plusz 3, a kétszeres szorzat is kell.', show: jegyzet(`${H('(2 + √3)', 2)} ≠ 4 + 3 = 7:   a 4√3 is kell!`) },
    ] }),
    // 13
    { kicker: '8. feladat', title: 'Gyökös kifejezés értéke – ügyesebben', steps: [
      { say: 'Van egy második, ügyesebb út is. x egyenlő 2 plusz gyök 3. Vonjunk ki mindkét oldalból 2-t, hogy a gyök egyedül maradjon!', show: lev('x', '2 + √3', '− 2') },
      { say: 'x mínusz 2 egyenlő gyök 3. Most emeljük négyzetre mindkét oldalt!', show: lev('x − 2', '√3', 'négyzetre emelés') },
      { say: 'A bal oldalon x négyzet mínusz 4x plusz 4, a jobb oldalon 3. Kivonunk mindkét oldalból 3-at.', show: lev(`${H('x', 2)} − 4x + 4`, '3', '− 3') },
      { say: 'A bal oldalon pont a keresett kifejezés áll, a jobb oldalon nulla.', show: lev(`${H('x', 2)} − 4x + 1`, '0') },
      { say: 'A kifejezés értéke nulla. Vagyis a 2 plusz gyök 3 ennek a másodfokú egyenletnek a megoldása. Erről az egyenletes videóban még lesz szó.', show: [valasz(`${H('x', 2)} − 4x + 1 = <b>0</b>`), jegyzet(`A 2 + √3 megoldása az ${H('x', 2)} − 4x + 1 = 0 egyenletnek.`)] },
    ] },
    // 14
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! A gyök mindig nemnegatív: gyök mínusz 7 a négyzeten 7.', show: sor('blue', '1', `√(${H('(−7)', 2)}) = 7      √a ≥ 0`) },
      { say: 'Összevonás előtt hozz ki a gyökjel alól: hátha azonos gyök marad.', show: sor('purple', '2', '√12 + √27 − √75 = 2√3 + 3√3 − 5√3 = 0') },
      { say: 'Összehasonlításhoz vidd be a számokat a gyökjel alá.', show: sor('green', '3', '5 = √25 &lt; 3√3 = √27 &lt; 2√7 = √28') },
      { say: 'Négyzetre emelésnél a kétszeres szorzat is kell. És: területből négyzetgyök, térfogatból köbgyök.', show: sor('amber', '4', `${H('(a + b)', 2)} = ${H('a', 2)} + 2ab + ${H('b', 2)}      terület ⟶ √,   térfogat ⟶ ³√`) },
    ] },
    // 15
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, nyolc feladat a gyökökről! Jöjjön a házi kihívás: egy négyzet átlója 6 centiméter. Mekkora az oldala és a területe? Az oldalt gyöktelenített alakban add meg!',
        show: { ...feladat(0, 2, GYF, null, 'Egy négyzet <b>átlója 6 cm</b>. Mekkora az oldala és a területe?\nAz oldal hosszát gyöktelenített alakban add meg!'), cim: '🏠 Házi kihívás' } },
      { say: 'Segítség: a négyzet átlója az oldal gyök 2-szöröse, tehát a gyök 2 egyenlő 6. Oszd el mindkét oldalt gyök 2-vel, aztán gyökteleníts!', show: [lev('a√2', '6', ': √2'), lev('a', '?')] },
      { say: 'A következő videóban a logaritmus jön: amikor a kitevő hiányzik. Ügyes voltál, szia!', show: eredmeny('Megvannak a gyökök! 💪') },
    ] },
  ],
};
