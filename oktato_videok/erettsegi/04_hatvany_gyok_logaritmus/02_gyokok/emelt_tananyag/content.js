// Érettségi · 4. Hatvány, gyök, logaritmus · 4.2 Négyzetgyök és n-edik gyök · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/04-hatvany-gyok-logaritmus/02-gyokok (theory.tsx, emelt részek)
// Érettségi feladat nincs benne: emelt szinten önálló gyökös feladat nem volt; a 2022. okt. emelt 7. a) az 1.2 E-ben szerepelt.
// Fő cél: a gyökazonosság bizonyítása (szóbeli), √(a²) = |a| paraméterrel, gyöktelenítés konjugálttal és köbgyökös nevezővel, √(a ± 2√b).
// 2026-12-22-én vált ki a 4.1–4.2 közös emelt videóból (a 3., 5. és 7–8. dia magja onnan jön, bővítve).
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 11.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;    // hatvány a szövegben
const GY = (n, x) => `<sup>${n}</sup>√${x}`;  // n-edik gyök a szövegben (a Unicode ³√ a Caveat betűben rosszul jelenik meg)

// Alap – kitevő – eredmény (a témakör közös ábrája, engine/abrak.js): itt az alap hiányzik
const aker = (alap, kitevo, eredmeny, hianyzik, o = {}) => A.abra(o.id || 'ak', A.aker(alap, kitevo, eredmeny, hianyzik, { cimke: true, sz: o.sz }), `kérdőjel a(z) ${kitevo}. hatványon = ${eredmeny}`);

// y = |x − 3| grafikonja: két ág (kulcsok: b = bal ág, 3 − x; j = jobb ág, x − 3)
const U = 62, OX = 50, OY = 290;
const P = (x, y) => `${OX + x * U} ${OY - y * U}`;
const ABSZ = A.svg(500, 340,
  A.huz(`M${OX - 20} ${OY}H${OX + 6.8 * U}`, A.VON, 4) + A.huz(`M${OX} ${OY + 20}V${OY - 4 * U}`, A.VON, 4)
  + [1, 2, 3, 4, 5, 6].map((x) => A.huz(`M${OX + x * U} ${OY - 9}V${OY + 9}`, A.VON, 4) + A.tx(OX + x * U, OY + 40, String(x), 28, { c: '#5a6788' })).join('')
  + A.tx(OX + 6.8 * U, OY - 16, 'x', 32, { a: 'end', c: '#5a6788' }) + A.tx(OX + 14, OY - 4 * U + 10, 'y', 32, { a: 'start', c: '#5a6788' })
  + A.resz('b', A.huz(`M${P(-0.3, 3.3)}L${P(3, 0)}`, A.TON.purple, 7) + A.tx(OX + 0.5 * U, OY - 3.2 * U, '3 − x', 36, { a: 'start', c: A.TON.purple, halo: true }), true)
  + A.resz('j', A.huz(`M${P(3, 0)}L${P(6.3, 3.3)}`, A.TON.green, 7) + A.tx(OX + 5.5 * U, OY - 3.2 * U, 'x − 3', 36, { a: 'end', c: A.TON.green, halo: true }), true), 470);

module.exports = {
  id: 'erettsegi_4_2_emelt_gyokok',
  course: 'Érettségi · Emelt szint · 4. Hatvány, gyök, logaritmus',
  lesson: 'Gyökök emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a gyökök emelt szintű videója: egy bizonyítás, és néhány nagyon ügyes átalakítás.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Számold ki számológép nélkül: gyök alatt 7 plusz 4 gyök 3, és ebből vonj ki gyök 3-at. Hihetetlen, de egész szám jön ki!',
      show: [{ t: 'cimke', html: '√(7 + 4√3) − √3 = ?', at: 0.15 }, { t: 'iras', text: 'egész szám jön ki!', at: 0.7 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Gondold végig! A videóban kiderül, melyik egész szám ez, és miért.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: hogyan bizonyítjuk a gyökazonosságot, mi köze a gyöknek az abszolútértékhez, mi az a konjugált, és hogyan bontunk ki egy gyök a gyökben kifejezést.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Bizonyítás', szo: 'bizonyítjuk' },
        { html: 'Gyök és abszolútérték', szo: 'abszolútérték' },
        { html: 'Gyöktelenítés konjugálttal', szo: 'konjugált' },
        { html: 'Gyök a gyökben', szo: 'gyök a gyökben' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 4.2', title: 'Gyökök emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Ugyanaz a három szám: alap, kitevő, eredmény. A gyökvonásnál az alap hiányzik: melyik szám négyzete 9?',
        show: { ...aker('3', '2', '9', 'alap', { sz: 400 }), w: 420, bal: true } },
      { say: 'A 3, vagyis gyök 9. Emelt szinten viszont ritkán jön ki ilyen szép szám: gyökös kifejezéseket kell ügyesen átalakítani.', show: cs('ak', { rejt: ['q'], mutat: ['v'] }) },
      { say: 'Az emelt írásbelin önálló gyökös feladat eddig nem volt. A gyökös átalakítás viszont a II. részben bármelyik feladatban előjöhet.',
        show: sor('blue', '1', 'írásbeli: gyökös <b>átalakítás</b> a II. rész feladataiban') },
      { say: 'A szóbelin a gyökazonosság bizonyítása kell, és az, hogy pontosan tudd, mikor érvényes.',
        show: sor('purple', '2', 'szóbeli: √a · √b = √(ab) <b>bizonyítása</b>, a feltételekkel') },
      { say: 'És négy eszköz: gyök és abszolútérték paraméterrel, a konjugált, a köbgyökös nevező, és a gyök a gyökben.',
        show: sor('green', '3', 'eszközök: |a|, <b>konjugált</b>, köbgyökös nevező, √(a ± 2√b)') },
      { say: 'A 2022. októberi gyökös emelt feladatot az 1.2-es emelt videóban már megoldottuk.',
        show: jegyzet('2022. október, emelt 7. a): megoldva az 1.2 emelt videóban.') },
    ] },
    // 3
    { kicker: 'Szóbeli tétel', title: 'A gyökazonosság bizonyítása', steps: [
      { say: 'Bizonyítsuk be: ha a és b nemnegatív, akkor gyök a szor gyök b egyenlő gyök a-szor-b.',
        show: telj(kiemelt('purple', 'Állítás', 'a ≥ 0, b ≥ 0   ⟹   √a · √b = √(ab)')) },
      { say: 'Mit jelent az, hogy egy szám gyök a-szor-b? Két dolgot: a szám nemnegatív, és a négyzete a-szor-b. Ezt a kettőt kell megmutatnunk.',
        show: sor('indigo', '?', 'c = √(ab)   ⟺   c ≥ 0   és   c<sup>2</sup> = ab') },
      { say: 'Legyen x a gyök a, y a gyök b. A definíció szerint x és y nemnegatív, és a négyzetük a, illetve b.',
        show: sor('blue', '1', 'x = √a,  y = √b:     x ≥ 0,  y ≥ 0,     x<sup>2</sup> = a,  y<sup>2</sup> = b') },
      { say: 'Az első feltétel: x-szer y nemnegatív, mert két nemnegatív szám szorzata.',
        show: sor('blue', '2', 'x · y ≥ 0') },
      { say: 'A második: x-szer y a négyzeten, az x négyzet szor y négyzet, vagyis a-szor b.',
        show: sor('blue', '3', '(xy)<sup>2</sup> = x<sup>2</sup> · y<sup>2</sup> = ab') },
      { say: 'Tehát x-szer y egy nemnegatív szám, amelynek a négyzete a-szor b. Ilyen szám csak egy van: a gyök a-szor-b. Kész a bizonyítás!',
        show: valasz('xy ≥ 0 és (xy)<sup>2</sup> = ab   ⟹   <b>xy = √(ab)</b>   ∎') },
      { say: 'Miért kötelező kimondani a nemnegativitást? Mert a mínusz 3 négyzete is 9, mégsem gyök 9. A négyzet egyezése önmagában kevés. A szóbelin erre gyakran rákérdeznek.',
        show: telj(jegyzet(`A „≥ 0” nélkül nem bizonyítás: ${H('(−3)', 2)} = 9, de √9 = 3. Ugyanígy: ${GY('n', 'a')} · ${GY('n', 'b')} = ${GY('n', '(ab)')}, és a hányadosra is.`)) },
    ] },
    // 4
    { kicker: 'Paraméter', title: '√(a²) = |a| paraméterrel', steps: [
      { say: 'A középszintű videóban láttuk: gyök a négyzet egyenlő a abszolútértékével. Emelt szinten ez betűs kifejezésben jön elő.',
        show: telj(kiemelt('purple', 'Emlékeztető', `√(${H('a', 2)}) = |a|      minden valós a-ra   (lásd a 3.3 és a 4.2 videót)`)) },
      { say: 'Egyszerűsítsük: gyök alatt x négyzet mínusz 6x plusz 9! A gyökjel alatt egy teljes négyzet áll: x mínusz 3, a négyzeten.',
        show: sor('blue', '1', `√(${H('x', 2)} − 6x + 9) = √(${H('(x − 3)', 2)}) = <b>|x − 3|</b>`) },
      { say: 'Az abszolútértéket esetekre bontjuk. Ha x legalább 3, akkor x mínusz 3 nemnegatív, és marad x mínusz 3.',
        show: [{ ...A.abra('g', ABSZ, 'az x mínusz 3 abszolútértékének grafikonja, két ággal'), w: 470, bal: true }, sor('green', '2', 'x ≥ 3:   |x − 3| = <b>x − 3</b>'), cs('g', { mutat: ['j'] })] },
      { say: 'Ha x kisebb, mint 3, akkor x mínusz 3 negatív, ezért az ellentettje kell: 3 mínusz x.',
        show: [sor('purple', '3', 'x &lt; 3:   |x − 3| = <b>3 − x</b>'), cs('g', { mutat: ['b'] })] },
      { say: 'Ellenőrzés x egyenlő 1-gyel: gyök alatt 1 mínusz 6 plusz 9, az gyök 4, vagyis 2. És 3 mínusz 1 is 2. Stimmel!',
        show: sor('green', '✓', 'x = 1:   √(1 − 6 + 9) = √4 = 2   és   3 − 1 = 2') },
      { say: 'A tipikus hiba: abszolútérték nélkül x mínusz 3-at írni. x egyenlő 1-nél ez mínusz 2 lenne, pedig a gyök sosem negatív!',
        show: telj(jegyzet('Hibás: √((x − 3)<sup>2</sup>) = x − 3. Az x = 1-nél ez −2 lenne, de a gyök ≥ 0.')) },
    ] },
    // 5
    { kicker: 'Gyöktelenítés', title: 'Gyöktelenítés konjugálttal', steps: [
      { say: 'Mi a helyzet, ha a nevezőben két tag van, például gyök 3 mínusz gyök 2? Ha csak gyök 3-mal bővítünk, a gyök 2 ott marad.',
        show: sor('blue', '1', `${tort('1', '√3 − √2')}   =   ?`) },
      { say: 'Az ötlet a nevezetes azonosság: x mínusz y, szor x plusz y, az x négyzet mínusz y négyzet. A négyzetre emelés eltünteti a gyököket. A párt, vagyis az ellentétes előjelűt, konjugáltnak hívjuk.',
        show: telj(kiemelt('purple', 'Konjugált', '(x − y)(x + y) = x<sup>2</sup> − y<sup>2</sup>:      √3 − √2  párja  √3 + √2')) },
      { say: 'Bővítsünk gyök 3 plusz gyök 2-vel! A nevező: 3 mínusz 2, vagyis 1.',
        show: sor('blue', '2', `${tort('1', '√3 − √2')} · ${tort('√3 + √2', '√3 + √2')} = ${tort('√3 + √2', '(√3)<sup>2</sup> − (√2)<sup>2</sup>')} = ${tort('√3 + √2', '3 − 2')}`) },
      { say: 'Az eredmény gyök 3 plusz gyök 2.',
        show: valasz(`${tort('1', '√3 − √2')} = <b>√3 + √2</b>`) },
      { say: 'Még egy: 4 per 3 plusz gyök 5. A konjugált 3 mínusz gyök 5. A nevező 9 mínusz 5, vagyis 4, és ez egyszerűsödik a számlálóval.',
        show: sor('green', '3', `${tort('4', '3 + √5')} = ${tort('4(3 − √5)', '9 − 5')} = <b>3 − √5</b>`) },
      { say: 'Számológéppel gyorsan ellenőrizheted: mindkét alak 0,764.',
        show: jegyzet('Ellenőrzés: 4 : (3 + √5) ≈ 0,764 és 3 − √5 ≈ 0,764') },
    ] },
    // 6
    { kicker: 'Gyöktelenítés', title: 'Köbgyökös nevező', steps: [
      { say: 'És ha a nevezőben köbgyök van? 1 per köbgyök 2 mínusz 1. Itt a konjugált nem segít: a négyzetre emelés a köbgyököt nem tünteti el.',
        show: sor('blue', '1', `${tort('1', `${GY(3, 2)} − 1`)}   =   ?`) },
      { say: 'Köbre kell emelni! Ehhez a köbök különbségének azonossága kell: a köb mínusz b köb egyenlő a mínusz b, szor a négyzet plusz a-b plusz b négyzet.',
        show: telj(kiemelt('purple', 'Köbök különbsége', `${H('a', 3)} − ${H('b', 3)} = (a − b)(${H('a', 2)} + ab + ${H('b', 2)})`)) },
      { say: 'Most a az köbgyök 2, b az 1. Akkor a négyzet köbgyök 4, a-szor b köbgyök 2, b négyzet 1. Ezzel bővítünk.',
        show: sor('blue', '2', `a = ${GY(3, 2)},  b = 1:      ${H('a', 2)} = ${GY(3, 4)},   ab = ${GY(3, 2)},   ${H('b', 2)} = 1`) },
      { say: 'A nevezőben a köb mínusz b köb jön ki: 2 mínusz 1, vagyis 1.',
        show: sor('green', '3', `${tort('1', `${GY(3, 2)} − 1`)} · ${tort(`${GY(3, 4)} + ${GY(3, 2)} + 1`, `${GY(3, 4)} + ${GY(3, 2)} + 1`)} = ${tort(`${GY(3, 4)} + ${GY(3, 2)} + 1`, '2 − 1')}`) },
      { say: 'Az eredmény köbgyök 4 plusz köbgyök 2 plusz 1. Számológéppel mindkettő körülbelül 3,847.',
        show: valasz(`${tort('1', `${GY(3, 2)} − 1`)} = <b>${GY(3, 4)} + ${GY(3, 2)} + 1</b>   ≈ 3,847`) },
      { say: 'Plusz esetén a köbök összege kell: a köb plusz b köb egyenlő a plusz b, szor a négyzet mínusz a-b plusz b négyzet.',
        show: telj(jegyzet(`Plusz esetén: ${H('a', 3)} + ${H('b', 3)} = (a + b)(${H('a', 2)} − ab + ${H('b', 2)})`)) },
    ] },
    // 7
    { kicker: 'Gyök a gyökben', title: '√(a ± 2√b) egyszerűsítése', steps: [
      { say: 'Most egy furcsa kifejezés: gyök alatt 5 plusz 2 gyök 6. Lehet ezt egyszerűbben írni? A kulcs egy teljes négyzet.',
        show: telj(kiemelt('purple', 'Teljes négyzet', '(√x + √y)<sup>2</sup> = x + y + 2√(xy)')) },
      { say: 'Ha a gyökjel alatt x plusz y plusz 2 gyök x-y áll, akkor a gyöke gyök x plusz gyök y. Itt tehát olyan két szám kell, amelyek összege 5, szorzata 6.',
        show: sor('blue', '1', '√(5 + 2√6):      x + y = 5,   xy = 6') },
      { say: 'Ez a 3 és a 2. Tehát a kifejezés gyök 3 plusz gyök 2.',
        show: valasz('√(5 + 2√6) = <b>√3 + √2</b>') },
      { say: 'Ellenőrzés négyzetre emeléssel: gyök 3 plusz gyök 2 a négyzeten 3 plusz 2 gyök 6 plusz 2, az 5 plusz 2 gyök 6. Stimmel!',
        show: sor('green', '✓', '(√3 + √2)<sup>2</sup> = 3 + 2√6 + 2 = 5 + 2√6') },
      { say: 'Mínusz esetén vigyázz a sorrendre! Gyök alatt 5 mínusz 2 gyök 6 az gyök 3 mínusz gyök 2, és nem fordítva: a nagyobbikból vonjuk ki a kisebbet, mert a gyök nem lehet negatív.',
        show: sor('red', '!', '√(5 − 2√6) = <b>√3 − √2</b>   (nem √2 − √3, mert az negatív!)') },
      { say: 'Ha a gyök előtt nem 2 áll, írd át! Például a 4 gyök 3 az 2 gyök 12. Ha pedig nincs ilyen két szám, a kifejezés így nem egyszerűsíthető.',
        show: telj(jegyzet('Átírás: 4√3 = 2√12,   6√2 = 2√18.   Ha nincs megfelelő x és y, így nem egyszerűsíthető.')) },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Gyök alatt 7 plusz 4 gyök 3, mínusz gyök 3. Először a gyök a gyökben részt egyszerűsítjük.',
        show: telj(kiemelt('purple', 'A fejtörő', '√(7 + 4√3) − √3 = ?')) },
      { say: 'Írjuk át a 4 gyök 3-at 2 gyök 12 alakba! Így olyan két szám kell, amelyek összege 7, szorzata 12.',
        show: lev('√(7 + 4√3)', '√(7 + 2√12)', 'x + y = 7,   xy = 12') },
      { say: 'Ez a 4 és a 3. Tehát a gyök alatt 7 plusz 4 gyök 3 az gyök 4 plusz gyök 3, vagyis 2 plusz gyök 3.',
        show: [lev('', '√4 + √3', '4 + 3 = 7,   4 · 3 = 12'), lev('', '2 + √3')] },
      { say: 'Ellenőrzés: 2 plusz gyök 3 a négyzeten 4 plusz 4 gyök 3 plusz 3, az 7 plusz 4 gyök 3. Stimmel!',
        show: sor('green', '✓', '(2 + √3)<sup>2</sup> = 4 + 4√3 + 3 = 7 + 4√3') },
      { say: 'Most már vonjuk ki a gyök 3-at: 2 plusz gyök 3 mínusz gyök 3, az 2. Tényleg egész szám!',
        show: valasz('√(7 + 4√3) − √3 = 2 + √3 − √3 = <b>2</b>') },
    ] },
    // 9
    { kicker: 'Összehasonlítás', title: 'Összehasonlítás négyzetre emeléssel', steps: [
      { say: 'Melyik nagyobb: gyök 3 plusz gyök 5, vagy gyök 2 plusz gyök 6? Számológép nélkül! Bevinni a gyökjel alá itt nem lehet, mert összegek.',
        show: telj(kiemelt('purple', 'Melyik a nagyobb?', '√3 + √5   vagy   √2 + √6 ?')) },
      { say: 'Emeljük négyzetre mindkettőt! Gyök 3 plusz gyök 5 a négyzeten 3 plusz 5 plusz 2 gyök 15, vagyis 8 plusz 2 gyök 15.',
        show: sor('blue', '1', '(√3 + √5)<sup>2</sup> = 3 + 5 + 2√15 = 8 + 2√15') },
      { say: 'A másik: 2 plusz 6 plusz 2 gyök 12, vagyis 8 plusz 2 gyök 12.',
        show: sor('green', '2', '(√2 + √6)<sup>2</sup> = 2 + 6 + 2√12 = 8 + 2√12') },
      { say: 'A 8 mindkettőben ott van, a gyök 15 pedig nagyobb, mint a gyök 12. Tehát gyök 3 plusz gyök 5 a nagyobb.',
        show: valasz('8 + 2√15 &gt; 8 + 2√12   ⟹   <b>√3 + √5 &gt; √2 + √6</b>') },
      { say: 'De miért szabad négyzetre emelni? Mert mindkét szám pozitív, és pozitív számoknál a nagyobbnak a négyzete is nagyobb. Negatív számoknál ez nem igaz: mínusz 3 kisebb, mint 2, a négyzete mégis nagyobb.',
        show: telj(jegyzet('Csak pozitív számoknál szabad: −3 &lt; 2, de (−3)<sup>2</sup> = 9 &gt; 4 = 2<sup>2</sup>. Ellenőrzés: 3,968 &gt; 3,864.')) },
    ] },
    // 10
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Két feladat. Az a) részben egyszerűsítsd: gyök alatt 11 mínusz 6 gyök 2. A b) részben gyökteleníts: 2 per gyök 5 plusz gyök 3. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj({ t: 'feladat', n: 0, szint: 3, html: `a)   √(11 − 6√2) = ?        b)   ${tort(2, '√5 + √3')} = ?   (gyökteleníts!)` }), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Az a) részben a 6 gyök 2 az 2 gyök 18. Olyan két szám kell, amelyek összege 11, szorzata 18: ez a 9 és a 2.',
        show: lev('√(11 − 6√2)', '√(11 − 2√18)', '9 + 2 = 11,   9 · 2 = 18') },
      { say: 'Mínusz van, ezért a nagyobbikból vonjuk ki a kisebbet: gyök 9 mínusz gyök 2, vagyis 3 mínusz gyök 2.',
        show: [lev('', '√9 − √2', 'nem √2 − √9, mert az negatív'), lev('', '3 − √2')] },
      { say: 'A b) részben a konjugált gyök 5 mínusz gyök 3. A nevező 5 mínusz 3, vagyis 2, és ez egyszerűsödik a számlálóval.',
        show: [lev(tort(2, '√5 + √3'), tort('2(√5 − √3)', '5 − 3'), 'bővítés a konjugálttal', { uj: true, tone: 'green' }), lev('', '√5 − √3', null, { tone: 'green' })] },
      { say: 'Ha mindkettő megvan, ügyes voltál!', show: valasz('a) 3 − √2      b) √5 − √3') },
    ] },
    // 11
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A gyökazonosság bizonyításában két dolgot mutatunk meg: a szám nemnegatív, és a négyzete jó. A nemnegativitás nélkül nem bizonyítás.',
        show: sor('blue', '1', 'bizonyítás: xy ≥ 0 és (xy)<sup>2</sup> = ab   ⟹   √a · √b = √(ab)') },
      { say: 'Gyök a négyzet egyenlő a abszolútértékével, betűs kifejezésnél esetekre bontunk.',
        show: sor('purple', '2', `√(${H('(x − 3)', 2)}) = |x − 3|:   x ≥ 3 és x &lt; 3 külön`) },
      { say: 'A kéttagú nevezőt konjugálttal tüntetjük el, a köbgyököset a köbök különbségével.',
        show: sor('green', '3', `konjugált: (x − y)(x + y)      köbgyök: ${H('a', 3)} − ${H('b', 3)} = (a − b)(${H('a', 2)} + ab + ${H('b', 2)})`) },
      { say: 'A gyök a gyökben teljes négyzetet rejt: két szám kell, adott összeggel és szorzattal. Ezért lett a fejtörő eredménye 2.',
        show: sor('amber', '4', '√(7 + 4√3) = 2 + √3:   x + y = 7,  xy = 12') },
      { say: 'Ezzel a gyökök emelt szintű része is a kezedben van. A feladatmegoldó videóban ezeket a módszereket nehezebb feladatokon gyakoroljuk. Ügyes voltál, szia!', show: eredmeny('Kész vagy a gyökökkel! 💪') },
    ] },
  ],
};
