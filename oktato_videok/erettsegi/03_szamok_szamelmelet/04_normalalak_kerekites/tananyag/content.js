// Érettségi · 3. Számok és számelmélet · 3.4 Normálalak, kerekítés, becslés · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/03-szamok-szamelmelet/04-normalalak-kerekites (theory.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const T = (k) => `10<sup>${k}</sup>`;   // tízhatvány a szövegben

// Számegyenes tizedesvesszős címkékkel (a motor számegyenese tizedespontot írna ki).
//   kulcsok: t (tengely), c0, c1 … (címkék, ha o.rejtCimke: rejtve), a szakaszok és a pontok saját kulcsa (rejtve; a ceruza húzza)
//   szak: [{ k, a, b, za, zb, tone }] – za/zb: zárt (teli) vagy nyitott (üres) karika;  pont: [{ k, v, s, tone }]
function egyenes(from, to, o = {}) {
  const W = o.W || 1500, H = o.H || 250, y = o.y || 150, L = 90, R = W - 90, X = (v) => L + (v - from) / (to - from) * (R - L);
  let b = A.resz('t', `<path d="M${L - 50} ${y}H${R + 46}M${R + 22} ${y - 15}L${R + 46} ${y}L${R + 22} ${y + 15}" fill="none" stroke="${A.VON}" stroke-width="5" stroke-linecap="round"/>`
    + (o.jelek || []).map((v) => `<line x1="${X(v)}" x2="${X(v)}" y1="${y - 10}" y2="${y + 10}" stroke="${A.VON}" stroke-width="3"/>`).join(''));
  (o.cimkek || []).forEach(([v, s], i) => { b += A.resz('c' + i, `<line x1="${X(v)}" x2="${X(v)}" y1="${y - 18}" y2="${y + 18}" stroke="${A.VON}" stroke-width="5"/>` + A.tx(X(v), y + 52, s, 40), o.rejtCimke); });
  const kor = (x, z, c) => `<circle cx="${x}" cy="${y}" r="15" fill="${z ? c : '#fff'}" stroke="${c}" stroke-width="6"/>`;
  (o.szak || []).forEach((s) => { const c = A.TON[s.tone || 'blue'];
    b += A.resz(s.k, A.huz(`M${X(s.a)} ${y}H${X(s.b)}`, c, 12, 'stroke-opacity=".8"') + (s.za == null ? '' : kor(X(s.a), s.za, c)) + (s.zb == null ? '' : kor(X(s.b), s.zb, c))
      + (s.s ? A.tx((X(s.a) + X(s.b)) / 2, y - 48, s.s, 38, { c }) : ''), true); });
  (o.pont || []).forEach((p) => { const c = A.TON[p.tone || 'red'];
    b += A.resz(p.k, `<path d="M${X(p.v)} ${y - 34}V${y + 34}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` + A.tx(X(p.v), y - 66, p.s, 44, { c, halo: true }), true); });
  return A.svg(W, H, b, o.sz);
}

// 1 dm² felosztva 100 cm²-re, és 1 dm³ = 1 liter (kocka, az elülső lapja is felosztva)
const RACS = (x, y, a, k) => A.resz(k, Array.from({ length: 9 }, (_, i) => A.huz(`M${x + (i + 1) * a / 10} ${y}V${y + a}`, '#8a96b8', 2) + A.huz(`M${x} ${y + (i + 1) * a / 10}H${x + a}`, '#8a96b8', 2)).join(''), true);
const TERFOGAT = A.svg(1100, 520,
  A.resz('n', `<rect x="170" y="50" width="380" height="380" fill="#eef3ff" stroke="${A.VON}" stroke-width="6"/>` + A.tx(360, 470, '1 dm = 10 cm', 40) + A.tx(360, 22, '1 dm²', 40, { c: A.TON.blue }))
  + RACS(170, 50, 380, 'r')
  + A.resz('k1', `<rect x="170" y="50" width="38" height="38" fill="${A.C.sarga}" stroke="${A.TON.amber}" stroke-width="4"/>` + A.tx(155, 70, '1 cm²', 36, { c: A.TON.amber, a: 'end' }), true)
  + A.resz('kocka', `<path d="M660 170L760 90H1040L940 170Z" fill="#dfe8ff" stroke="${A.VON}" stroke-width="5" stroke-linejoin="round"/><path d="M940 170L1040 90V370L940 450Z" fill="#cdd9f7" stroke="${A.VON}" stroke-width="5" stroke-linejoin="round"/>`
    + `<rect x="660" y="170" width="280" height="280" fill="#eef3ff" stroke="${A.VON}" stroke-width="5"/>` + A.tx(820, 495, '1 dm³ = 1 liter', 40, { c: A.TON.green }), true)
  + RACS(660, 170, 280, 'r2'), 780);

module.exports = {
  id: 'erettsegi_3_4_normalalak',
  course: 'Érettségi · 3. Számok és számelmélet',
  lesson: 'Normálalak, kerekítés, becslés',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a nagyon nagy és a nagyon kicsi számokkal foglalkozunk, és azzal, hogyan kerekítsd a végeredményt.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy papírlap egy tized milliméter vastag. Ha 42-szer félbe tudnád hajtani, milyen vastag lenne a köteg? Egy könyvnyi? Egy háznyi? Vagy még több?',
      show: [{ t: 'emojik', e: ['📄', '📚', '🏠'], at: 0.2 }, { t: 'iras', text: '0,1 mm · 42 hajtás', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Tippelj most! A videó közben kiszámoljuk, és szerintem meg fogsz lepődni.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.55 }] },
    { say: 'Ma ezekről lesz szó: mi a normálalak, hogyan számolj vele, hogyan válts át mértékegységet, és hogyan kerekíts jól.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Normálalak', szo: 'normálalak' },
        { html: 'Számolás normálalakkal', szo: 'számolj' },
        { html: 'Mértékegységek', szo: 'mértékegységet' },
        { html: 'Kerekítés', szo: 'kerekíts' }] } },
    { say: 'Füzetet, tollat, számológépet elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 3. Számok és számelmélet · 3.4', title: 'Normálalak, kerekítés, becslés', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Ez a téma önálló feladatként szinte sosem jön elő, mégis 13 középszintű feladatsorból 8-ban ott volt.', show: kiemelt('blue', 'Rejtett pontok', '13 középszintű feladatsorból <b>8</b>-ban szerepelt, többnyire egy hosszabb feladat részeként.') },
      { say: 'Többnyire egy második részbeli feladat 2-4 pontos része: mértékegységet kell átváltani,', show: sor('green', '1', 'mértékegység-átváltás: tonna, liter, hektár, km/h') },
      { say: 'a végeredményt adott pontosságra kell kerekíteni, például tíz grammra,', show: sor('purple', '2', '„Válaszát <b>tíz grammra kerekítve</b> adja meg!”') },
      { say: 'vagy normálalakban kell megadni egy nagyon nagy számot.', show: sor('indigo', '3', '„Válaszát <b>normálalakban</b> adja meg!”') },
      { say: 'És figyelj! A javítási útmutatóban sokszor ott a mondat: ez a pont nem jár, ha a vizsgázó nem kerekít, vagy rosszul kerekít. Ezeket a pontokat nagyon olcsón el lehet veszíteni.',
        show: jegyzet('„Ez a pont nem jár, ha a vizsgázó nem kerekít, vagy rosszul kerekít.”') },
    ] },
    // 3
    { kicker: 'Normálalak', title: 'Mi a normálalak?', steps: [
      { say: 'Egy pozitív szám normálalakja egy szorzat: elöl egy a szám, utána egy tízhatvány. Az a legalább 1, de 10-nél kisebb. A k kitevő egész szám.',
        show: kiemelt('blue', 'Normálalak', `a · ${T('k')},   ahol   <b>1 ≤ a &lt; 10</b>   és   k egész szám`) },
      { say: 'Ez normálalak: 3,75-ször 10 a hatodikon. Az elöl álló szám 1 és 10 között van.', show: sor('green', '✓', `3,75 · ${T(6)}`, 'normálalak') },
      { say: '12-szer 10 a harmadikon? Ez nem normálalak, mert a 12 nagyobb, mint 10.', show: sor('red', '✗', `12 · ${T(3)}`, 'nem normálalak') },
      { say: '0,5-ször 10 a mínusz másodikon? Ez sem, mert a 0,5 kisebb, mint 1. A nem normálalak itt is a válasz.', show: sor('red', '✗', `0,5 · ${T('−2')}`, 'nem normálalak') },
      { say: 'És a 7,3? Ez is normálalak, csak a kitevő nulla, hiszen 10 a nulladikon 1.', show: sor('green', '✓', `7,3 = 7,3 · ${T(0)}`, 'normálalak') },
      { say: 'Gyors ellenőrzés: a tizedesvessző előtt pontosan egy, nullától különböző számjegy álljon!', show: jegyzet('A vessző előtt <b>pontosan egy</b>, nem nulla számjegy!') },
    ] },
    // 4
    { kicker: 'Átírás', title: 'Nagy számból normálalak', steps: [
      { say: 'A Föld és a Hold távolsága kb. 384 ezer kilométer. Írjuk fel normálalakban! A szám végén ott egy láthatatlan tizedesvessző.',
        show: A.abra('v', A.vesszo('384000', 6, 1, { ered: `384 000 = 3,84 · 10${A.fel(5, 68)}` }), 'a 384000 számjegyei dobozokban, a vessző a szám végén') },
      { say: 'A vesszőt addig toljuk balra, amíg egyetlen jegy marad előtte. Számold velem: egy, kettő, három, négy, öt.',
        show: cs('v', { mutat: ['u1+c1', 'u2+c2', 'u3+c3', 'u4+c4', 'u5+c5'], mozgat: { v: [A.vesszoDx(-5), 0] }, leir: 'a vessző öt helyet ugrik balra' }) },
      { say: 'Ötöt ugrott, ezért a kitevő 5. A végén álló nullák elmaradnak.', show: cs('v', { mutat: ['ered'], szin: [['d3+d4+d5', 'szurke']] }) },
      { say: 'Miért? A 384 ezret ötször osztottuk 10-zel, hogy 3,84 legyen belőle. Ezért ötször vissza kell szorozni 10-zel: ez a 10 az ötödiken.', show: sor('blue', '←', 'a vessző <b>balra</b> ugrik ⟶ a kitevő <b>pozitív</b>') },
    ] },
    // 5
    { kicker: 'Átírás', title: 'Kicsi számból normálalak', steps: [
      { say: 'Most egy nagyon kicsi szám: 0,00072. Itt a vessző a nulla után áll.',
        show: A.abra('k', A.vesszo('000072', 1, 5, { ered: `0,00072 = 7,2 · 10${A.fel('−4', 68)}` }), 'a 0,00072 számjegyei dobozokban, a vessző az első nulla után') },
      { say: 'Most jobbra toljuk, amíg az első nem nulla jegy, a 7 mögé nem ér. Egy, kettő, három, négy.',
        show: cs('k', { mutat: ['u1+c1', 'u2+c2', 'u3+c3', 'u4+c4'], mozgat: { v: [A.vesszoDx(4), 0] }, leir: 'a vessző négy helyet ugrik jobbra' }) },
      { say: 'Négyet ugrott jobbra, ezért a kitevő mínusz 4. Az elöl álló nullák elmaradnak.', show: cs('k', { mutat: ['ered'], szin: [['d0+d1+d2+d3', 'szurke']] }) },
      { say: 'Jobbra ugrik, akkor a kitevő negatív. Egy trükk: ahány nulla áll az első értékes jegy előtt, a vessző előttivel együtt, annyi a kitevő. Itt négy nulla, mínusz 4.',
        show: sor('purple', '→', 'a vessző <b>jobbra</b> ugrik ⟶ a kitevő <b>negatív</b>   (4 nulla ⟶ −4)') },
      { say: 'Visszafelé ugyanez: 2,5-ször 10 a mínusz harmadikon, a vessző hármat ugrik balra, 0,0025.', show: eredmeny(`2,5 · ${T('−3')} = 0,0025`) },
    ] },
    // 6
    { kicker: 'Számológép', title: 'Normálalak a számológépen', steps: [
      { say: 'A számológépen van erre egy külön gomb. Neve típustól függően: szor 10 az x-en, EXP vagy EE.', show: kiemelt('blue', 'A normálalak gombja', '<b>×10<sup>x</sup></b>   vagy   <b>EXP</b>   vagy   <b>EE</b>') },
      { say: 'A 4,2-szer 10 a mínusz ötödiken így megy: 4,2, ez a gomb, mínusz, 5. A gép egyetlen számnak tekinti.', show: sor('green', '✓', '4,2   <b>×10<sup>x</sup></b>   (−)   5   ⟶   egy szám') },
      { say: 'Ha külön szorzásjellel és hatványozással ütöd be, osztásnál könnyen rossz eredményt kapsz, mert a gép a tízhatványt külön tényezőnek nézi.', show: sor('red', '✗', '1 ÷ 4,2 × 10 ^ (−5)   ⟶   a gép <b>szoroz</b> a végén!') },
      { say: 'És ne írd be úgy, hogy 10-szer 5! A 10 az ötödiken százezer, a 10-szer 5 csak 50.', show: sor('red', '!', `${T(5)} = 100 000,   de   10 · 5 = 50`) },
      { say: 'A kijelzőn ilyesmit látsz: 3.6E-4. A dolgozatba ezt rendesen írd le: 3,6-szor 10 a mínusz negyediken.', show: eredmeny(`kijelző: 3.6E−4   ⟶   dolgozat: 3,6 · ${T('−4')}`) },
    ] },
    // 7
    { kicker: 'Műveletek', title: 'Szorzás, osztás normálalakban', steps: [
      { say: 'Szorozzuk össze: 3-szor 10 az ötödiken, és 4-szer 10 a hetediken! Az elöl álló számokat összeszorzom: 12. A tízhatványokat is: a kitevők összeadódnak, 5 meg 7, az 12.',
        show: lev(`(3 · ${T(5)}) · (4 · ${T(7)})`, `12 · ${T(12)}`, '3 · 4 = 12,   5 + 7 = 12') },
      { say: 'Kész? Még nem! A 12 nagyobb, mint 10, ez még nem normálalak. A 12 az 1,2-szer 10, így a kitevő eggyel nő.', show: [lev('', `1,2 · 10 · ${T(12)}`, '12 = 1,2 · 10'), lev('', `<b>1,2 · ${T(13)}</b>`)] },
      { say: 'Osztásnál a kitevőket kivonjuk: 6-szor 10 a nyolcadikon osztva 3-szor 10 a tizenegyediken, az 2-szer 10 a mínusz harmadikon.', show: lev(`(6 · ${T(8)}) : (3 · ${T(11)})`, `<b>2 · ${T('−3')}</b>`, '6 : 3 = 2,   8 − 11 = −3', { uj: true }) },
      { say: 'Összeadásnál vigyázz! Ott a kitevőket nem adjuk össze. Előbb közös tízhatványra hozzuk őket: 6-szor 10 a negyediken, meg 0,3-szor 10 a negyediken, az 6,3-szer 10 a negyediken.',
        show: [lev(`6 · ${T(4)} + 3 · ${T(3)}`, `6 · ${T(4)} + 0,3 · ${T(4)}`, 'közös tízhatvány', { uj: true }), lev('', `<b>6,3 · ${T(4)}</b>`)] },
      { say: 'Szorzásnál összeadod a kitevőket, osztásnál kivonod. A végén mindig nézd meg, hogy az elöl álló szám 1 és 10 között van-e!', show: eredmeny('szorzás: kitevők <b>+</b>   ·   osztás: kitevők <b>−</b>   ·   a végén: 1 ≤ a &lt; 10?') },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 42 hajtás', steps: [
      { say: 'És most a videó eleji kérdés! Minden hajtásnál kétszer olyan vastag lesz a köteg. 42 hajtás után 2 a negyvenkettediken réteg van egymáson.', show: sor('blue', '1', `rétegek száma: 2<sup>42</sup>`) },
      { say: 'Mekkora ez kb.? Egy becslő trükk: 2 a tizediken 1024, ez kb. ezer, vagyis 10 a harmadikon. Akkor 2 a negyvenediken kb. 10 a tizenkettediken.', show: sor('purple', '2', `2<sup>10</sup> = 1024 ≈ ${T(3)}   ⟶   2<sup>40</sup> ≈ ${T(12)}`) },
      { say: 'Számológéppel pontosabban: 2 a negyvenkettediken kb. 4,4-szer 10 a tizenkettediken.', show: sor('purple', '3', `2<sup>42</sup> ≈ 4,4 · ${T(12)}`) },
      { say: 'Egy réteg 0,1 milliméter, tehát a köteg 4,4-szer 10 a tizenegyediken milliméter. Váltsuk át kilométerre! Egy kilométer ezerszer ezer, vagyis 10 a hatodikon milliméter.',
        show: lev(`0,1 · 4,4 · ${T(12)} mm`, `4,4 · ${T(11)} mm`, `1 km = ${T(6)} mm`) },
      { say: 'Osztunk 10 a hatodikonnal: 4,4-szer 10 az ötödiken, vagyis 440 ezer kilométer. Emlékszel? A Hold 384 ezer kilométerre van. A papírköteg túlérne a Holdon!',
        show: [lev(`4,4 · ${T(11)} : ${T(6)} km`, `4,4 · ${T(5)} km`, '11 − 6 = 5'), telj(valasz(`440 000 km   &gt;   384 000 km   🌕 túlér a Holdon!`))] },
    ] },
    // 9
    { kicker: 'Mértékegységek', title: 'Az előtagok tízhatványok', steps: [
      { say: 'A mértékegységek előtagjai valójában tízhatványok. Kilo: ezer, mega: millió, giga: milliárd.', show: sor('blue', '⬆', `kilo (k) = ${T(3)}   ·   mega (M) = ${T(6)}   ·   giga (G) = ${T(9)}`) },
      { say: 'Lefelé: milli, egy ezred. Mikro, egy milliomod. Nano, egy milliárdod.', show: sor('purple', '⬇', `milli (m) = ${T('−3')}   ·   mikro (μ) = ${T('−6')}   ·   nano (n) = ${T('−9')}`) },
      { say: 'Közöttük ott a deci, egy tized, és a centi, egy század.', show: sor('green', '·', `deci (d) = ${T('−1')}   ·   centi (c) = ${T('−2')}`) },
      { say: 'Ami nem előtag, de tudnod kell: egy tonna ezer kilogramm. Egy óra 3600 másodperc.', show: sor('amber', '!', '1 t = 1000 kg   ·   1 óra = 60 perc = 3600 s') },
      { say: 'Az időnél vigyázz, mert ott hatvanas a váltás! 2,5 óra az 2 óra 30 perc, és nem 2 óra 50 perc.', show: jegyzet('2,5 óra = 2 óra <b>30</b> perc, nem 2:50!') },
    ] },
    // 10
    { kicker: 'Mértékegységek', title: 'Terület és térfogat', steps: [
      { say: 'Itt egy négyzet, az oldala 1 deciméter, vagyis 10 centiméter. A területe 1 négyzetdeciméter.', show: { ...A.abra('a', TERFOGAT, '1 dm oldalú négyzet, mellette egy 1 dm élű kocka'), w: 800, bal: true } },
      { say: 'Osszuk fel centiméteres kis négyzetekre! Egy sorban 10 fér el, és 10 sor van. Ez 100 kis négyzet.', show: [cs('a', { mutat: ['r', 'k1'] }), sor('blue', '1', '1 dm² = 10 · 10 = <b>100</b> cm²')] },
      { say: 'Területnél tehát a hosszúság váltószámának a négyzete kell! Egy négyzetméter 100-szor 100, vagyis 10 ezer négyzetcentiméter.', show: sor('blue', '2', '1 m² = 100 · 100 = <b>10 000</b> cm²') },
      { say: 'Térfogatnál a köbe. Egy köbdeciméteres kockába 10 ilyen réteg fér, ez ezer köbcentiméter. És ez pontosan 1 liter!', show: [cs('a', { mutat: ['kocka', 'r2'] }), sor('green', '3', '1 dm³ = 1000 cm³ = <b>1 liter</b>')] },
      { say: 'Ebből jön: egy köbméter ezer liter. És a hektár: egy 100 méter oldalú négyzet területe, vagyis 10 ezer négyzetméter.', show: sor('purple', '4', '1 m³ = 1000 liter   ·   1 ha = 10 000 m²') },
    ] },
    // 11
    { kicker: 'Mértékegységek', title: 'Merre mozdul a szám?', steps: [
      { say: 'Egy gyors ellenőrzés, ami rengeteg hibától megvéd: ha kisebb egységre váltasz, a szám nagyobb lesz. Kisebb egységből több kell ugyanahhoz.',
        show: kiemelt('amber', 'Irány-ellenőrzés', 'kisebb egység ⟶ <b>nagyobb</b> szám      nagyobb egység ⟶ <b>kisebb</b> szám') },
      { say: '2,5 négyzetméter hány négyzetcentiméter? Kisebb egységre váltok, a szám nő: 25 ezer.', show: sor('green', '1', '2,5 m² = 2,5 · 10 000 = <b>25 000</b> cm²   ↑') },
      { say: '3500 köbcentiméter hány liter? Nagyobb egységre váltok, a szám csökken: 3,5 liter.', show: sor('blue', '2', '3500 cm³ = 3500 : 1000 = <b>3,5</b> liter   ↓') },
      { say: '1,47 hektár hány négyzetméter? 14 700.', show: sor('purple', '3', '1,47 ha = 1,47 · 10 000 = <b>14 700</b> m²   ↑') },
      { say: 'Ha nálad négyzetcentiméterben kevesebb jön ki, mint négyzetméterben, akkor rossz irányba váltottál!', show: jegyzet('Rossz irányba nőtt vagy csökkent? Akkor fordítva váltottál!') },
    ] },
    // 12
    { kicker: 'Kerekítés', title: 'A kerekítés szabálya', steps: [
      { say: 'Kerekítsük a 2,447-et tizedekre! A számegyenesen ott van a 2,4 és a 2,5 között. Melyikhez van közelebb?',
        show: A.abra('e', egyenes(2.4, 2.5, { jelek: [2.41, 2.42, 2.43, 2.44, 2.46, 2.47, 2.48, 2.49], cimkek: [[2.4, '2,4'], [2.45, '2,45'], [2.5, '2,5']],
          szak: [{ k: 'le', a: 2.4, b: 2.45, za: true, zb: false, tone: 'blue', s: '⟶ 2,4' }, { k: 'fel', a: 2.45, b: 2.5, za: true, zb: true, tone: 'green', s: '⟶ 2,5' }],
          pont: [{ k: 'p', v: 2.447, s: '2,447' }] }), 'számegyenes 2,4 és 2,5 között, a 2,447 megjelölve') },
      { say: 'A felezőpont a 2,45. Ami alatta van, az 2,4 lesz, ami 2,45 vagy fölötte, az 2,5.', show: cs('e', { mutat: ['le', 'fel'] }) },
      { say: 'A 2,447 a felezőpont alatt van. Tehát 2,4.', show: [cs('e', { mutat: ['p'] }), sor('blue', '1', 'csak a <b>következő jegyet</b> nézd: 0–4 lefelé, 5–9 felfelé')] },
      { say: 'Vigyázz, ne kerekíts kétszer! Ha előbb századra kerekítesz, 2,45 lesz, és abból már 2,5. Ez hiba!', show: sor('red', '✗', '2,447 → 2,45 → 2,5   <b>kétszer kerekítve: hibás!</b>') },
      { say: 'Ugyanígy megy bármelyik helyiértékre. Tíz grammra: 1236,8 gramm, 1240 gramm. Millióra: 9 603 870, ez 10 millió.', show: sor('green', '2', 'tíz grammra: 1236,8 g ≈ 1240 g   ·   millióra: 9 603 870 ≈ 10 millió') },
    ] },
    // 13
    { kicker: 'Kerekítés', title: 'Felfelé vagy lefelé?', steps: [
      { say: 'Szöveges feladatban nem mindig a szabály dönt, hanem a helyzet. 100 diák kirándul, egy buszba 45-en férnek. Hány busz kell?', show: sor('blue', '🚌', '100 : 45 ≈ 2,22') },
      { say: 'Két busz kevés, hiszen valaki otthon maradna. Tehát 3 busz kell. Itt felfelé kerekítünk, pedig a kerekítés szabálya szerint 2 jönne ki.', show: sor('green', '↑', '„hány <b>kell</b>?”   ⟶   <b>felfelé</b>:   3 busz') },
      { say: 'Másik helyzet: 10 ezer forintod van, egy jegy 1300 forint. Hány jegyet veszel?', show: sor('blue', '🎟️', '10 000 : 1300 ≈ 7,69') },
      { say: 'A szabály szerint 8 lenne, de a nyolcadikra már nem futja! Legfeljebb 7 jegyet veszel. Ugyanígy: hány teli tasak lesz, hány teli doboz? Lefelé!', show: sor('purple', '↓', '„hány <b>telik ki</b>?   hány <b>teli</b>?”   ⟶   <b>lefelé</b>:   7 jegy') },
      { say: 'Mindig olvasd vissza a kérdést, és gondold végig, mi történne a valóságban!', show: jegyzet('Olvasd vissza a kérdést: mi történne a valóságban?') },
    ] },
    // 14
    { kicker: 'Kerekítés', title: 'Kerekíts a legvégén!', steps: [
      { say: 'Egy autó 3 óra 20 perc alatt tesz meg 250 kilométert. Mennyi az átlagsebessége?', show: sor('blue', '🚗', '250 km,   3 óra 20 perc = ? óra') },
      { say: '20 perc az egyharmad óra. Ha ezt 3,3 órára kerekítem, és azzal osztok, 75,8 jön ki.', show: sor('red', '✗', '250 : 3,3 ≈ 75,8 km/h') },
      { say: 'Számoljunk inkább a pontos értékkel! Az átlagsebesség az út osztva az idővel. 3 egész egyharmad óra az 10 harmad óra, ezzel osztom a 250-et.', show: [lev('v', tort('s', 't'), 'út : idő'), lev('', `250 : ${tort(10, 3)}`, `3 óra 20 perc = ${tort(10, 3)} óra`)] },
      { say: 'Törttel úgy osztunk, hogy a reciprokával szorzunk: 250-szer 3 tized. Ez pontosan 75 kilométer per óra.', show: [lev('', `250 · ${tort(3, 10)}`, 'szorzás a reciprokkal'), lev('', '<b>75</b> km/h')] },
      { say: 'A részeredményt hagyd a számológépben, vagy tört alakban, és csak a legvégén kerekíts!', show: kiemelt('amber', 'Szabály', 'A részeredményt hagyd a gépben (vagy tört alakban). <b>Csak a végeredményt</b> kerekítsd!') },
      { say: 'Becsülni viszont előtte is érdemes. 250 kilométer, kicsit több mint 3 óra: kb. 80 lesz. A 75 ehhez közel van, tehát nem ütöttem el semmit.', show: jegyzet('Becslés előtte: 250 : 3 ≈ 80 ⟶ a 75 rendben van.') },
    ] },
    // 15
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Négy hiba, amit kerülj el! Az első: rossz irányú átváltás. Nézd meg, merre kell mozdulnia a számnak!', show: sor('red', '1', 'rossz irányú átváltás   –   kisebb egység, nagyobb szám!') },
      { say: 'A második: a terület- és térfogategységeknél nem a négyzettel vagy a köbbel váltasz. Egy négyzetméter nem 100, hanem 10 ezer négyzetcentiméter.', show: sor('red', '2', '1 m² ≠ 100 cm²   –   10 000 cm²!') },
      { say: 'A harmadik: túl korai kerekítés, vagy kétszer kerekítés.', show: sor('red', '3', 'túl korán vagy kétszer kerekítesz') },
      { say: 'A negyedik: a válaszba bemásolod mind a nyolc tizedesjegyet a számológépről. Kerekíts úgy, ahogy a feladat kéri! Ha nem kéri, akkor ésszerűen, nagyjából az adatok pontosságával.', show: sor('red', '4', '13,89244399 cm   ⟶   írd így: ≈ 13,9 cm') },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy légitársaságnál a téglatest alakú kézipoggyász mérete 55-ször 40-szer 23 centiméter. Hány literesnek tekintik, ha tíz literre kerekítve adják meg?',
        show: [telj(feladat(0, 1, '2026. május · II. rész, 18. a)', 2, 'Egy légitársaságnál a (téglatest alakú) szabványos kézipoggyász méretei: <b>55 cm × 40 cm × 23 cm</b>. Hány literesnek tekinti ezt a kézipoggyászt a légitársaság, ha <b>tíz literre kerekítve</b> adják meg az értéket?'))] },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Becslés előtte: kb. 5,5-ször 4-szer 2,3 deciméter, ez 50 körül lesz. A pontos térfogat: 55-ször 40-szer 23, az 50 600 köbcentiméter.', show: [lev('V', '55 · 40 · 23', 'V = a · b · c'), lev('', '50 600 cm³', ': 1000   (1 dm³ = 1000 cm³)')] },
      { say: 'Ezer köbcentiméter egy köbdeciméter, vagyis 1 liter. Osztok ezerrel: 50,6 köbdeciméter, ez 50,6 liter.', show: lev('', '50,6 dm³ = 50,6 liter') },
      { say: 'Tíz literre kerekítve: 50 liter.', show: valasz('50,6 liter ≈ <b>50 liter</b>') },
      { say: 'Az első pont a térfogatért jár, a második a kerekítésért. Ha 51 litert írsz, vagy nem kerekítesz, az a pont elveszett!', show: pontok('térfogat: 1 pont + tíz literre kerekítve: 1 pont') },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A normálalak a-szor 10 a k-adikon, ahol az a 1 és 10 között van. Ahányat ugrik a vessző, annyi a kitevő: balra pozitív, jobbra negatív.', show: sor('blue', '1', `a · ${T('k')},   1 ≤ a &lt; 10   ·   vessző balra: +, jobbra: −`) },
      { say: 'Szorzásnál a kitevők összeadódnak, osztásnál kivonódnak, és a végén igazítsd meg az elöl álló számot.', show: sor('purple', '2', 'szorzás: + ·  osztás: − ·  a végén igazíts!') },
      { say: 'Területnél a váltószám négyzete, térfogatnál a köbe kell. Egy köbdeciméter egy liter.', show: sor('green', '3', '1 m² = 10 000 cm²   ·   1 dm³ = 1 liter') },
      { say: 'Kerekíteni csak egyszer, és csak a legvégén kell, úgy, ahogy a feladat kéri, vagy ahogy a helyzet megkívánja.', show: sor('amber', '4', 'kerekíts egyszer, a végén, a kérdés szerint') },
      { say: 'A következő videóban jönnek az érettségi feladatok. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
