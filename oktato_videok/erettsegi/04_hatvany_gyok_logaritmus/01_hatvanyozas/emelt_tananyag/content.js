// Érettségi · 4. Hatvány, gyök, logaritmus · 4.1 Hatványozás · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/04-hatvany-gyok-logaritmus/01-hatvanyozas (theory.tsx, emelt részek)
// Érettségi feladat nincs benne: az emelt sorok hatványos feladatai sorozatos feladatok részei (9. témakör).
// Fő cél: a szóbeli tétel (a hatványfogalom kiterjesztése, permanencia-elv, bizonyítások), nagy hatványok összehasonlítása.
// A gyökök emelt szintű része külön videó: ../../02_gyokok/emelt_tananyag (2026-12-22-én választva ketté).
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 09.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

// Alap – kitevő – eredmény ábra (a témakör visszatérő ábrája; később egységesítve lesz):
//   aker('2', '5', '32', 'eredmeny') -> bal oldalt nagy alap, jobb felső sarokban a kitevő, „= eredmény”, a hiányzó helyen piros „?”, kék keretes doboz.
//   hianyzik: 'alap' | 'kitevo' | 'eredmeny';  o: { id, sz (megjelenített szélesség) }
const aker = (alap, kitevo, eredmeny, hianyzik, o = {}) => A.abra(o.id || 'ak', A.aker(alap, kitevo, eredmeny, hianyzik, { cimke: true, sz: o.sz }), `${alap} a(z) ${kitevo}. hatványon = ${eredmeny}`);  // engine/abrak.js

// Szorzat a definícióból: (a · a · … · a) · (a · … · a), alatta kapcsos zárójelek; kulcsok: g1, g2 (a két csoport), ossz (a közös zárójel)
const kapcsos = (x1, x2, y, c) => { const xm = (x1 + x2) / 2;
  return A.huz(`M${x1} ${y}Q${x1} ${y + 18} ${x1 + 18} ${y + 18}H${xm - 18}Q${xm} ${y + 18} ${xm} ${y + 36}Q${xm} ${y + 18} ${xm + 18} ${y + 18}H${x2 - 18}Q${x2} ${y + 18} ${x2} ${y}`, c, 5); };
const SZORZAT = A.svg(900, 300,
  A.resz('g1', A.tx(225, 60, '(a · a · … · a)', 56, { c: A.TON.blue }) + kapcsos(60, 390, 100, A.TON.blue) + A.tx(225, 168, 'm darab', 40, { c: A.TON.blue }))
  + A.tx(455, 60, '·', 56)
  + A.resz('g2', A.tx(680, 60, '(a · … · a)', 56, { c: A.TON.purple }) + kapcsos(540, 820, 100, A.TON.purple) + A.tx(680, 168, 'n darab', 40, { c: A.TON.purple }))
  + A.resz('ossz', A.huz('M60 205V222H820V205', A.TON.green, 5) + A.tx(440, 262, 'összesen m + n darab a', 42, { c: A.TON.green }), true), 560);

// Egymásba skatulyázott szakaszok a 2^√2 körül; kulcsok: s1, s2, s3 (a három szakasz), v (a végső pont és felirata)
const X = (v) => Math.round(40 + (v - 2.62) * 2000);
const SZAKASZ = (k, a, b, y, c, la, lb) => A.resz(k, `<rect x="${X(a)}" y="${y - 12}" width="${Math.max(X(b) - X(a), 6)}" height="24" rx="12" fill="${c}"/>`
  + (la ? A.tx(X(a) - 8, y - 36, la, 30, { a: 'end', c }) + A.tx(X(b) + 8, y - 36, lb, 30, { a: 'start', c }) : ''), true);
const KOZELITES = A.svg(620, 340,
  `<path d="M${X(2.62)} 300H${X(2.84)}" stroke="${A.VON}" stroke-width="5"/>`
  + [2.65, 2.7, 2.75, 2.8].map((v) => `<path d="M${X(v)} 288V312" stroke="${A.VON}" stroke-width="5"/>` + A.tx(X(v), 330, String(v).replace('.', ','), 26, { c: '#5a6788' })).join('')
  + SZAKASZ('s1', 2.639, 2.828, 80, A.TON.blue, '2,639', '2,828')
  + SZAKASZ('s2', 2.657, 2.676, 160, A.TON.green, '2,657', '2,676')
  + SZAKASZ('s3', 2.6647, 2.6666, 230, A.TON.purple)
  + A.resz('v', `<path d="M${X(2.6651)} 40V300" stroke="${A.TON.red}" stroke-width="4" stroke-dasharray="10 8"/><circle cx="${X(2.6651)}" cy="300" r="11" fill="${A.TON.red}"/>`
    + A.tx(X(2.6651) + 22, 262, `2${A.fel('√2', 34)}≈ 2,665`, 34, { a: 'start', c: A.TON.red, halo: true }), true));

module.exports = {
  id: 'erettsegi_4_1_emelt_hatvanyozas',
  course: 'Érettségi · Emelt szint · 4. Hatvány, gyök, logaritmus',
  lesson: 'Hatványozás emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a hatványozás emelt szintű videója, és benne van egy teljes szóbeli tétel is.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Mennyi 2 a gyök 2-ediken? Egyáltalán, mit jelent az, ha a kitevő irracionális? Kétszer kettő, az világos. De gyök kettőször?',
      show: [{ t: 'cimke', html: '2<sup>√2</sup> = ?', at: 0.15 }, { t: 'iras', text: 'kétszer kettő… gyök kettőször?', at: 0.6 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Gondold végig! A videóban kiderül, hogyan lehet ennek mégis pontos értelmet adni.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: hogyan bizonyítjuk az azonosságokat, miért 1 a nulladik hatvány, mit jelent a tört és az irracionális kitevő, és hogyan hasonlítunk össze óriási hatványokat.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Bizonyítások', szo: 'bizonyítjuk' },
        { html: 'Miért 1 a 2⁰?', szo: 'nulladik' },
        { html: 'Tört és irracionális kitevő', szo: 'irracionális' },
        { html: 'Óriási hatványok összehasonlítása', szo: 'óriási' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 4.1', title: 'Hatványozás emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Mindig ugyanaz a három szám: alap, kitevő, eredmény. Középszinten a kitevő pozitív egész volt. Emelt szinten az a kérdés, mi történik, ha a kitevő nulla, negatív, tört, vagy akár irracionális.',
        show: { ...aker('2', 'n', '?', 'eredmeny', { sz: 400 }), w: 420, bal: true } },
      { say: 'Az írásbelin a hatványozás emelt szinten mindig egy sorozatos feladat része volt. Azokat a sorozatoknál nézzük meg.',
        show: sor('blue', '1', 'írásbeli: a hatvány egy <b>sorozatos feladat</b> része (9. témakör)') },
      { say: 'A szóbelin viszont tétel: a hatványozás fogalmának kiterjesztése, és az azonosságok bizonyítása. Ma ezt rakjuk össze lépésről lépésre.',
        show: sor('purple', '2', 'szóbeli: a hatványfogalom <b>kiterjesztése</b>, bizonyítások') },
      { say: 'A II. részben pedig jól jön egy ügyes fogás: hogyan döntsd el számológép nélkül, melyik nagyobb két óriási hatvány közül.',
        show: sor('green', '3', 'II. rész: óriási hatványok összehasonlítása <b>közös kitevővel</b>') },
      { say: 'A gyökök emelt szintű kérdései, a konjugált és a gyök a gyökben, külön videóban jönnek.',
        show: jegyzet('A gyökök emelt szinten (konjugált, √(a ± 2√b)): a 4.2 emelt videóban.') },
    ] },
    // 3
    { kicker: 'Szóbeli tétel', title: 'Az azonosságok bizonyítása pozitív egész kitevőre', steps: [
      { say: 'Az alap a definíció. Ha n pozitív egész, akkor a az n-ediken n darab a szorzata. Az első hatvány maga az a.',
        show: { ...kiemelt('purple', 'Definíció (n pozitív egész)', 'a<sup>n</sup> = a · a · … · a   (n darab tényező),      a<sup>1</sup> = a'), teljes: true } },
      { say: 'Szorozzuk össze az a az m-ediket és az a az n-ediket! Az első szorzatban m darab a van, a másodikban n darab.',
        show: [{ ...A.abra('sz', SZORZAT, 'két szorzat egymás mellett'), w: 560, bal: true }, sor('blue', '1', 'a<sup>m</sup> · a<sup>n</sup> = (a · … · a) · (a · … · a)')] },
      { say: 'Ha egymás mellé írjuk őket, összesen m plusz n darab a-t szorzunk. Ez éppen a az m plusz n-ediken.',
        show: [cs('sz', { mutat: ['ossz'] }), sor('green', '2', 'm + n darab a   ⟹   a<sup>m</sup> · a<sup>n</sup> = <b>a<sup>m+n</sup></b>')] },
      { say: 'Hatvány hatványa: n darab a az m-ediket szorzunk össze. A kitevők összeadódnak: m-et n-szer adjuk össze, az m-szer n.',
        show: sor('purple', '3', '(a<sup>m</sup>)<sup>n</sup> = a<sup>m</sup> · … · a<sup>m</sup> = a<sup>m + … + m</sup> = <b>a<sup>m·n</sup></b>') },
      { say: 'Szorzat hatványa: n darab a-szor-b. A szorzás felcserélhető és csoportosítható, ezért előre vehetjük az a-kat, utána a b-ket.',
        show: sor('blue', '4', '(ab)<sup>n</sup> = (ab) · … · (ab) = (a · … · a)(b · … · b) = <b>a<sup>n</sup>b<sup>n</sup></b>') },
      { say: 'De figyeld meg: ez csak pozitív egész kitevőre működik. Hogy a 2 a mínusz elsőn hány darab 2 szorzata, annak nincs értelme. Ehhez kell a kiterjesztés.',
        show: { ...jegyzet('„Hány darab 2 a 2<sup>−1</sup>?” – erre a definíció nem felel. Kell a <b>kiterjesztés</b>.'), teljes: true } },
    ] },
    // 4
    { kicker: 'Permanencia-elv', title: 'Miért 1 a 2⁰ és fél a 2⁻¹?', steps: [
      { say: 'Mennyi 2 a nulladikon? Nulla darab 2-t nem lehet összeszorozni. Ezt meg kell határozni, vagyis definiálni.',
        show: { ...aker('2', '0', '?', 'eredmeny', { sz: 380 }), w: 400, bal: true } },
      { say: 'A szabály a permanencia-elv, magyarul állandósági elv: úgy definiáljuk az új kitevőket, hogy a régi azonosságok továbbra is igazak maradjanak.',
        show: kiemelt('purple', 'Permanencia-elv', 'Az új definíciót úgy választjuk, hogy <b>a régi azonosságok megmaradjanak</b>.') },
      { say: 'Ha a az m-edik szorozva a a nulladikkal is a az m plusz nulladik akar lenni, vagyis a az m-edik, akkor osztva a az m-edikkel a nulladik hatvány csak 1 lehet. Ehhez kell, hogy a ne legyen 0.',
        show: sor('blue', '1', `a<sup>m</sup> · a<sup>0</sup> = a<sup>m+0</sup> = a<sup>m</sup>   ⟹   <b>a<sup>0</sup> = 1</b>   (a ≠ 0)`) },
      { say: 'Negatív kitevő: a az n-edik szorozva a a mínusz n-edikkel a a nulladik, vagyis 1. Tehát a a mínusz n-edik csak 1 per a az n-edik lehet.',
        show: sor('green', '2', `a<sup>n</sup> · a<sup>−n</sup> = a<sup>0</sup> = 1   ⟹   <b>a<sup>−n</sup> = ${tort('1', 'a<sup>n</sup>')}</b>`) },
      { say: 'Ez a lényeg, ezt mondd el a szóbelin: a definíció nem önkényes. Ha meg akarjuk tartani az azonosságot, akkor ez az egyetlen lehetséges választás.',
        show: eredmeny('Nem önkényes: ez az <b>egyetlen</b> választás, amellyel az azonosság megmarad.') },
      { say: 'A középszintű videóban a felezéssel láttuk ugyanezt. Az szemléltetés volt, ez pedig az indoklás. A nulla a nulladikont nem értelmezzük.',
        show: jegyzet('Középszinten: 8, 4, 2, 1, ½ felezéssel – az szemléltetés. A 0<sup>0</sup> nincs értelmezve.') },
    ] },
    // 5
    { kicker: 'Kiterjesztés', title: 'Tört kitevő és a pozitív alap', steps: [
      { say: 'Most a tört kitevő. A hatvány hatványa azonosságot akarjuk megtartani: a az egy n-ediken, az egész az n-ediken, az a az első, vagyis a.',
        show: sor('blue', '1', '(a<sup>1/n</sup>)<sup>n</sup> = a<sup>(1/n) · n</sup> = a<sup>1</sup> = a') },
      { say: 'Tehát a az egy n-ediken olyan szám, amelynek az n-edik hatványa a. Ez pontosan az n-edik gyök a.',
        show: sor('blue', '2', 'a<sup>1/n</sup> az a szám, amelynek n-edik hatványa a   ⟹   a<sup>1/n</sup> = <sup>n</sup>√a') },
      { say: 'Ebből pedig a az m per n-ediken az n-edik gyök a, az m-ediken.',
        show: eredmeny(`a<sup>m/n</sup> = (<sup>n</sup>√a)<sup>m</sup> = <sup>n</sup>√a<sup>m</sup>,      <b>a &gt; 0</b>`) },
      { say: 'De miért kell, hogy a pozitív legyen? Próbáljuk ki a mínusz 8-cal! Mínusz 8 az egyharmadikon a köbgyök mínusz 8, vagyis mínusz 2.',
        show: sor('purple', '3', `(−8)<sup>1/3</sup> = <sup>3</sup>√−8 = <b>−2</b>`) },
      { say: 'Csakhogy az egyharmad egyenlő két hatoddal. Mínusz 8 a két hatodikon a hatodik gyök alatt 64, az pedig plusz 2.',
        show: sor('purple', '4', `${tort('1', '3')} = ${tort('2', '6')}  :   (−8)<sup>2/6</sup> = <sup>6</sup>√(−8)<sup>2</sup> = <sup>6</sup>√64 = <b>2</b>`) },
      { say: 'Ugyanaz a kitevő, két különböző eredmény! Ez ellentmondás. Ezért a tört kitevőjű hatványt csak pozitív alapra értelmezzük.',
        show: sor('red', '!', 'ugyanaz a kitevő, két eredmény   ⟹   tört kitevőnél <b>a &gt; 0</b>') },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 2 a √2-ediken', steps: [
      { say: 'És itt a videó eleji kérdés! Mennyi 2 a gyök 2-ediken? A gyök 2 nem írható fel törtként, ezért a gyökös definíció nem segít. De közelíteni tudjuk.',
        show: [{ ...A.abra('k', KOZELITES, 'egymásba skatulyázott szakaszok a 2 a gyök 2-ediken körül'), w: 600, bal: true },
          sor('blue', '1', '√2 = 1,41421…   nem tört, de közelíthető')] },
      { say: 'A gyök 2 1,4 és 1,5 között van. Mivel a 2 hatványai a kitevővel együtt nőnek, 2 a gyök 2-ediken 2 az 1,4-ediken és 2 az 1,5-ödiken között van: 2,639 és 2,828 között.',
        show: [cs('k', { mutat: ['s1'] }), sor('blue', '2', '1,4 &lt; √2 &lt; 1,5   ⟹   2,639 &lt; 2<sup>√2</sup> &lt; 2,828')] },
      { say: 'Pontosabban: 1,41 és 1,42 között. Ekkor 2,657 és 2,676 közé szorul.',
        show: [cs('k', { mutat: ['s2'] }), sor('green', '3', '1,41 &lt; √2 &lt; 1,42   ⟹   2,657 &lt; 2<sup>√2</sup> &lt; 2,676')] },
      { say: 'Még pontosabban: 1,414 és 1,415 között. A szakasz már alig látszik: 2,665 és 2,667 között.',
        show: [cs('k', { mutat: ['s3'] }), sor('purple', '4', '1,414 &lt; √2 &lt; 1,415   ⟹   2,665 &lt; 2<sup>√2</sup> &lt; 2,667')] },
      { say: 'A szakaszok egyre rövidebbek, és egyetlen szám van, amely mindegyikbe beleesik. Ez a 2 a gyök 2-ediken, körülbelül 2,665.',
        show: [cs('k', { mutat: ['v'] }), valasz('2<sup>√2</sup> ≈ <b>2,665</b>: az egyetlen szám, amely minden szakaszba beleesik')] },
      { say: 'És a jó hír: az azonosságok itt is megmaradnak. 2 a gyök 2-ediken, az egész a gyök 2-ediken, az 2 a négyzeten, vagyis 4.',
        show: jegyzet('Az azonosságok megmaradnak: (2<sup>√2</sup>)<sup>√2</sup> = 2<sup>√2 · √2</sup> = 2<sup>2</sup> = 4') },
    ] },
    // 7
    { kicker: 'Szóbeli', title: 'Így mondd el a szóbelin', steps: [
      { say: 'Hogyan mondd el a szóbelin? Először a definíció: pozitív egész kitevőre a hatvány ismételt szorzás, és ebből jönnek az azonosságok.',
        show: sor('blue', '1', 'definíció pozitív egész kitevőre + az azonosságok a definícióból') },
      { say: 'Aztán a kiterjesztés lépései: pozitív egészek, egészek, racionális számok, végül valós számok.',
        show: sor('purple', '2', 'kiterjesztés:   ℕ<sup>+</sup>  ⟶  ℤ  ⟶  ℚ  ⟶  ℝ') },
      { say: 'Mondd ki a permanencia-elvet, és legalább egy lépést vezess is le! A legjobb a nulladik hatvány: miért csak 1 lehet.',
        show: sor('green', '3', 'permanencia-elv + egy levezetés: a<sup>m</sup> · a<sup>0</sup> = a<sup>m</sup> ⟹ a<sup>0</sup> = 1') },
      { say: 'Mondd el a feltételeket is: nulladik és negatív kitevőnél a nem 0, tört kitevőnél a pozitív. És hogy miért!',
        show: sor('red', '4', 'feltételek: a ≠ 0, illetve tört kitevőnél a &gt; 0   (a −8-as ellenpélda)') },
      { say: 'A végén egy saját példa, például a 2 a gyök 2-ediken a közelítő sorozattal. Ebből látszik, hogy érted is, nem csak megtanultad.',
        show: jegyzet('Plusz pont: irracionális kitevő szemléletesen (2<sup>1,4</sup>, 2<sup>1,41</sup>, 2<sup>1,414</sup>, …).') },
    ] },
    // 8
    { kicker: 'Összehasonlítás', title: 'Nagy hatványok összehasonlítása', steps: [
      { say: 'Melyik nagyobb: 2 a háromszázadikon vagy 3 a kétszázadikon? Számológép ezt már nem írja ki.',
        show: sor('blue', '?', '2<sup>300</sup>   vagy   3<sup>200</sup>?') },
      { say: 'Hozzuk őket közös kitevőre! A 300 és a 200 közös osztója a 100.',
        show: sor('blue', '1', '2<sup>300</sup> = (2<sup>3</sup>)<sup>100</sup> = 8<sup>100</sup>      3<sup>200</sup> = (3<sup>2</sup>)<sup>100</sup> = 9<sup>100</sup>') },
      { say: 'Most már azonos a kitevő, csak az alapokat kell összehasonlítani. A 8 kisebb, mint a 9, tehát a 3 a kétszázadikon a nagyobb.',
        show: valasz('8<sup>100</sup> &lt; 9<sup>100</sup>   ⟹   <b>3<sup>200</sup> a nagyobb</b>') },
      { say: 'Most te jössz! Melyik nagyobb: 2 a hetvenediken vagy 5 a harmincadikon? Segítek: itt a 10 a közös osztó. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [sor('purple', '?', '2<sup>70</sup>   vagy   5<sup>30</sup>?'), SZUNET().show] },
      { say: '2 a hetedik 128, 5 a harmadik 125. Tehát 128 a tizediken nagyobb, mint 125 a tizediken: a 2 a hetvenediken a nagyobb, pedig alig.',
        show: valasz('2<sup>70</sup> = 128<sup>10</sup> &gt; 125<sup>10</sup> = 5<sup>30</sup>   ⟹   <b>2<sup>70</sup> a nagyobb</b>') },
      { say: 'Ugyanezt csináltuk a középszintű videó fejtörőjében is a 2 a századikon és a 10 a harmincadikon: ott a 2 a tizedik, 1024, volt nagyobb, mint az 1000.',
        show: jegyzet('Középszinten: 2<sup>100</sup> = (2<sup>10</sup>)<sup>10</sup> &gt; (10<sup>3</sup>)<sup>10</sup> = 10<sup>30</sup>') },
    ] },
    // 9
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Pozitív egész kitevőre az azonosságok a definícióból jönnek: tényezőket számolunk.',
        show: sor('blue', '1', 'a<sup>m</sup> · a<sup>n</sup> = a<sup>m+n</sup>:   m darab + n darab tényező') },
      { say: 'A kiterjesztés szabálya a permanencia-elv: maradjanak meg az azonosságok. Ebből a nulladik hatvány 1, a negatív kitevő reciprok, a tört kitevő gyök.',
        show: sor('purple', '2', `a<sup>0</sup> = 1,   a<sup>−n</sup> = ${tort('1', 'a<sup>n</sup>')},   a<sup>m/n</sup> = <sup>n</sup>√a<sup>m</sup>  (a &gt; 0)`) },
      { say: 'Az irracionális kitevőt egyre pontosabb közelítésekkel értelmezzük: 2 a gyök 2-ediken körülbelül 2,665.',
        show: sor('green', '3', '2<sup>1,4</sup>, 2<sup>1,41</sup>, 2<sup>1,414</sup>, …  ⟶  2<sup>√2</sup> ≈ 2,665') },
      { say: 'Óriási hatványokat közös kitevőre hozva hasonlítunk össze: ekkor már csak az alapokat kell összevetni.',
        show: sor('amber', '4', '2<sup>300</sup> = 8<sup>100</sup> &lt; 9<sup>100</sup> = 3<sup>200</sup>:   közös kitevő, és az alapok döntenek') },
      { say: 'Ezzel a szóbeli tétel a kezedben van. A hatványos emelt szintű feladatokat a feladatmegoldó videóban gyakoroljuk, a gyökök emelt szinten pedig külön videóban jönnek. Ügyes voltál, szia!', show: eredmeny('Kész a szóbeli tétel! 💪') },
    ] },
  ],
};
