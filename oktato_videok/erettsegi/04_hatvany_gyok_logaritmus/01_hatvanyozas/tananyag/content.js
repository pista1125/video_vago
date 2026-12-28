// Érettségi · 4. Hatvány, gyök, logaritmus · 4.1 Hatványozás és azonosságai · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/04-hatvany-gyok-logaritmus/01-hatvanyozas (theory.tsx)
// Érettségi feladatok a „Most te jössz!” diákon: 2020. okt. 4. és 2022. okt. 3. (a többi a feladatmegoldó villámkörben).
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, fej, tabla, SZUNET, lev, indok, ALAPOK } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;   // hatvány a szövegben

// Alap – kitevő – eredmény: a 4. témakör közös ábrája (4.1, 4.2, 4.3: mindig más hiányzik).
//   aker(2, 5, 32, 'eredmeny') -> svg;  hianyzik: 'alap' | 'kitevo' | 'eredmeny' | null
//   kulcsok: a, k, e (a három szám; a hiányzó helyén üres), q (a piros „?”), v (a hiányzó érték zölden, rejtve),
//            c (a három kis felirat: alap, kitevő, eredmény – rejtve; o.cimke: true -> rögtön látszik)
//   felfedés: cs(id, { rejt: ['q'], mutat: ['v'] });  feliratok: cs(id, { mutat: ['c'] });  o.sz: megjelenített szélesség
const aker = A.aker;  // engine/abrak.js

// 2³ · 2⁴: hét kettes egy sorban (kulcsok: g0 = az első három, g1 = a másik négy, o = az eredmény)
const CSEMPE = (i, bg) => `<rect x="${20 + i * 150}" y="30" width="100" height="100" rx="18" fill="${bg}" stroke="${A.VON}" stroke-width="5"/>` + A.tx(70 + i * 150, 80, '2', 70);
const PONT = (i) => A.tx(145 + i * 150, 80, '·', 70);
const HET = A.svg(1420, 240,
  A.resz('g0', [0, 1, 2].map((i) => CSEMPE(i, A.C.kek)).join('') + PONT(0) + PONT(1) + A.huz('M20 150V168H370V150', A.TON.blue, 5) + A.tx(195, 208, '2' + A.fel(3, 56), 56, { c: A.TON.blue }), true)
  + A.resz('g1', PONT(2) + [3, 4, 5, 6].map((i) => CSEMPE(i, A.C.sarga)).join('') + PONT(3) + PONT(4) + PONT(5) + A.huz('M470 150V168H1070V150', A.TON.amber, 5) + A.tx(770, 208, '2' + A.fel(4, 56), 56, { c: A.TON.amber }), true)
  + A.resz('o', A.tx(1110, 80, '= 2' + A.fel(7, 80), 80, { a: 'start', c: A.TON.green }) + A.tx(1250, 208, '3 + 4 = 7', 44, { c: A.TON.green }), true), 1250);

// Felezős sor: 2³, 2², 2¹, 2⁰, 2⁻¹, 2⁻² (kulcsok: f0 … f5 a cellák, n1 … n5 a „: 2” ívek; az f3–f5 és az ívek rejtve)
const TORT_SVG = (x, y, a, bb, m) => A.tx(x, y - m * 0.55, a, m) + `<line x1="${x - m * 0.4}" x2="${x + m * 0.4}" y1="${y}" y2="${y}" stroke="${A.INK}" stroke-width="5" stroke-linecap="round"/>` + A.tx(x, y + m * 0.6, bb, m);
const FELEZ = (() => {
  const EXP = ['3', '2', '1', '0', '−1', '−2'], VAL = ['8', '4', '2', '1', ['1', '2'], ['1', '4']], X = (i) => 120 + i * 240;
  let b = '';
  EXP.forEach((e, i) => {
    const v = VAL[i];
    b += A.resz('f' + i, A.tx(X(i), 66, '2' + A.fel(e, 68), 68, { c: i >= 3 ? A.TON.purple : A.INK })
      + `<rect x="${X(i) - 80}" y="130" width="160" height="130" rx="20" fill="#fff" stroke="${A.VON}" stroke-width="5"/>`
      + (Array.isArray(v) ? TORT_SVG(X(i), 195, v[0], v[1], 50) : A.tx(X(i), 195, v, 72)), i >= 3);
  });
  for (let i = 1; i < 6; i++) {
    const x0 = X(i - 1), x1 = X(i), mx = (x0 + x1) / 2;
    b += A.resz('n' + i, A.huz(`M${x0 + 10} 266Q${mx} 336 ${x1 - 10} 266`, A.TON.red, 5)
      + `<path d="M${x1 - 24} 286L${x1 - 10} 266L${x1 - 35} 266" fill="none" stroke="${A.TON.red}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` + A.tx(mx, 338, ': 2', 40, { c: A.TON.red }), true);
  }
  return A.svg(1440, 370, b, 1120);
})();

module.exports = {
  id: 'erettsegi_4_1_hatvanyozas',
  course: 'Érettségi · 4. Hatvány, gyök, logaritmus',
  lesson: 'Hatványozás és azonosságai',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a hatványozásról lesz szó. Ez az érettségi első részének egyik legbiztosabb két pontja.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Melyik nagyobb: 2 a századikon, vagy 10 a harmincadikon? Számológép nélkül!',
      show: [{ t: 'iras', text: '2¹⁰⁰  vagy  10³⁰ ?', at: 0.3 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Tippelj most, és a videó közben kiderül, igazad volt-e!',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: mi a hatvány, mik az azonosságok, mit jelent a negatív és a tört kitevő, és hogyan hozunk mindent közös alapra.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Mi a hatvány?', szo: 'mi a hatvány' },
        { html: 'Az azonosságok', szo: 'azonosságok' },
        { html: 'Negatív és tört kitevő', szo: 'negatív' },
        { html: 'Közös alapra hozás', szo: 'közös alapra' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 4. Hatvány, gyök, logaritmus · 4.1', title: 'Hatványozás és azonosságai', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A hatványozás az első rész biztos pontja: 13 középszintű feladatsorból 8-ban szerepelt, mindig 2 pontért.',
        show: kiemelt('blue', 'Biztos 2 pont', '13 középszintű feladatsorból 8-ban,   I. rész,   2 pont') },
      { say: 'A kérdés szinte mindig ugyanaz: írd fel 2 hatványaként, vagy mennyi az n.', show: sor('green', '1', '„A 2 hányadik hatványa?”   „Mennyi n értéke?”') },
      { say: 'A második részben is kell: a sorozatoknál, az exponenciális egyenleteknél és a logaritmusnál.', show: sor('purple', '2', 'II. rész: mértani sorozat, exponenciális egyenlet, logaritmus') },
      { say: 'Öt azonosság, néhány fejből tudott szám, és ez a 2 pont a tiéd. Nézzük!', show: jegyzet('Öt azonosság, és a 2 pont a tiéd!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mi a hatvány?', steps: [
      { say: 'Kezdjük az elején! 2 az ötödiken azt jelenti, hogy öt darab kettest szorzunk össze.',
        show: [{ ...A.abra('h', aker(2, 5, 32, 'eredmeny'), '2 az ötödiken egyenlő kérdőjel: alap, kitevő, eredmény'), bal: true, w: 640 }, sor('blue', '1', `${H(2, 5)} = 2 · 2 · 2 · 2 · 2`)] },
      { say: '2-szer 2 az 4, aztán 8, 16, és végül 32.', show: [sor('blue', '2', '= 4 · 2 · 2 · 2 = … = <b>32</b>'), cs('h', { rejt: ['q'], mutat: ['v'] })] },
      { say: 'A neveket is tudnod kell: a 2 az alap, az 5 a kitevő, a 32 a hatványérték, vagyis az eredmény.', show: [cs('h', { mutat: ['c'] }), sor('purple', '3', 'alap: 2      kitevő: 5      eredmény: 32')] },
      { say: 'Általában: a az n-ediken az n darab a szorzata. Az első hatvány maga a szám.',
        show: telj(kiemelt('blue', 'Hatvány', `${H('a', 'n')} = a · a · … · a   (n darab tényező)        ${H('a', 1)} = a`)) },
      { say: 'Ezt a kis ábrát a következő két videóban is látni fogod. Ma az eredmény hiányzik, a gyököknél majd az alap, a logaritmusnál pedig a kitevő.',
        show: telj(jegyzet('Ma az eredmény hiányzik. A gyököknél az alap, a logaritmusnál a kitevő!')) },
    ] },
    // 4
    { kicker: 'Alapok', title: 'Fejből tudd!', steps: [
      { say: 'Ezeket a hatványokat érdemes fejből tudni, mert az érettségin pont ezek jönnek elő.', show: fej(['n', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], '130px repeat(10, 1fr)') },
      { say: 'A 2 hatványai: 2, 4, 8, 16, 32, 64, 128, 256, 512, és a 2 a tizediken 1024.', show: tabla([H(2, 'n'), '2', '4', '8', '16', '32', '64', '128', '256', '512', '<b>1024</b>'], '130px repeat(10, 1fr)') },
      { say: 'A 3 hatványai: 3, 9, 27, 81, 243.', show: tabla([H(3, 'n'), '3', '9', '27', '81', '243', '', '', '', '', ''], '130px repeat(10, 1fr)') },
      { say: 'Az 5 hatványai: 5, 25, 125, 625.', show: tabla([H(5, 'n'), '5', '25', '125', '625', '', '', '', '', '', ''], '130px repeat(10, 1fr)') },
      { say: 'A 2 a tizediken különösen fontos: 1024, ez majdnem pontosan ezer. Ezt jegyezd meg, mert még ma szükségünk lesz rá!', show: jegyzet(`${H(2, 10)} = 1024 ≈ 1000   –   ezt jegyezd meg!`) },
    ] },
    // 5
    { kicker: 'Alapok', title: 'Előjel és zárójel', steps: [
      { say: 'Most figyelj nagyon! Mínusz 2, zárójelben, a negyediken: négy darab mínusz kettest szorzunk össze. Ez plusz 16.', show: sor('blue', '1', `${H('(−2)', 4)} = (−2) · (−2) · (−2) · (−2) = <b>16</b>`) },
      { say: 'Zárójel nélkül viszont más a helyzet: itt csak a 2-t emeljük a negyedikre, és a mínusz utána jön. Ez mínusz 16.', show: sor('red', '2', `${H('−2', 4)} = −(2 · 2 · 2 · 2) = <b>−16</b>`) },
      { say: 'A szabály: a hatványozás erősebb, mint az előjel. A zárójel dönti el, mi az alap.',
        show: kiemelt('purple', 'A zárójel dönti el', 'A hatványozás erősebb, mint az előjel. Zárójel nélkül a mínusz <b>nem</b> az alap része.') },
      { say: 'Páratlan kitevőnél mindkettő negatív: mínusz 2 a harmadikon mínusz 8, zárójellel és zárójel nélkül is.', show: sor('green', '3', `páratlan kitevő:   ${H('(−2)', 3)} = −8   és   ${H('−2', 3)} = −8`) },
      { say: 'És egy tipp: ha negatív számot helyettesítesz be, mindig tegyél zárójelet! Ha x mínusz 3, akkor x négyzet az mínusz 3 a négyzeten, zárójelben, vagyis 9.', show: jegyzet(`x = −3:   ${H('x', 2)} = ${H('(−3)', 2)} = 9   –   behelyettesítésnél mindig zárójel!`) },
    ] },
    // 6
    { kicker: 'Azonosságok', title: 'Azonos alap', steps: [
      { say: 'Mi történik, ha két azonos alapú hatványt szorzunk? Nézzük: 2 a harmadikon, az három kettes. 2 a negyediken, az még négy.',
        show: [A.abra('s', HET, '2 a harmadikon (három kék kettes) szorozva 2 a negyedikennel (négy sárga kettes)'), cs('s', { mutat: ['g0', 'g1'] })] },
      { say: 'Összesen hét kettes, vagyis 2 a hetediken. A kitevők összeadódnak.', show: [cs('s', { mutat: ['o'] }), sor('blue', '1', `<b>szorzás:</b>   ${H('a', 'n')} · ${H('a', 'k')} = ${H('a', 'n + k')}`)] },
      { say: 'Osztásnál a közös tényezők kiesnek. 2 az ötödiken osztva 2 a négyzettel: két kettes kiesik, három marad. A kitevőket kivonjuk.',
        show: sor('green', '2', `<b>osztás:</b>   ${H('a', 'n')} : ${H('a', 'k')} = ${H('a', 'n − k')}        ${H(2, 5)} : ${H(2, 2)} = ${H(2, 3)}`) },
      { say: 'És ha egy hatványt hatványozunk? 2 a harmadikon a négyzeten: kétszer három kettes, az hat kettes. A kitevőket összeszorozzuk.',
        show: sor('purple', '3', `<b>hatvány hatványa:</b>   ${H(`(${H('a', 'n')})`, 'k')} = ${H('a', 'n · k')}        ${H(`(${H(2, 3)})`, 2)} = ${H(2, 6)}`) },
      { say: 'Röviden: szorzásnál összeadunk, osztásnál kivonunk, hatvány hatványánál szorzunk. Az alap mindig marad!', show: jegyzet('szorzás ⟶ +      osztás ⟶ −      hatvány hatványa ⟶ ·      az alap marad!') },
    ] },
    // 7
    { kicker: 'Azonosságok', title: 'Azonos kitevő', steps: [
      { say: 'A másik két azonosságnál a kitevő közös. Ha egy szorzatot hatványozunk, minden tényezőt külön hatványozunk.', show: sor('blue', '4', `<b>szorzat hatványa:</b>   ${H('(a · b)', 'n')} = ${H('a', 'n')} · ${H('b', 'n')}`) },
      { say: 'Például 2-szer 5, a harmadikon: 10 a harmadikon, az ezer. De ugyanannyi 2 a harmadikon szorozva 5 a harmadikonnal is: 8-szor 125, az is ezer.', show: sor('blue', '', `${H('(2 · 5)', 3)} = ${H(10, 3)} = 1000      ${H(2, 3)} · ${H(5, 3)} = 8 · 125 = 1000`) },
      { say: 'Törtnél ugyanígy: a számlálót és a nevezőt is hatványozzuk. Kétharmad a négyzeten az négy kilenced.', show: sor('green', '5', `<b>hányados hatványa:</b>   ${H(`(${tort('a', 'b')})`, 'n')} = ${tort(H('a', 'n'), H('b', 'n'))}        ${H(`(${tort(2, 3)})`, 2)} = ${tort(4, 9)}`) },
      { say: 'Visszafelé is érdemes használni! 2 a tizediken szorozva 5 a tizedikennel: azonos a kitevő, tehát az 10 a tizediken.', show: jegyzet(`Visszafelé is: ${H(2, 10)} · ${H(5, 10)} = ${H('(2 · 5)', 10)} = ${H(10, 10)}`) },
    ] },
    // 8
    { kicker: 'Kitevő', title: 'Nulla és negatív kitevő', steps: [
      { say: 'Mit jelent a 2 a nulladikon? Nulla darab kettest nem tudunk összeszorozni. Nézd ezt a sort: 8, 4, 2. Minden lépésnél a kitevő eggyel csökken, az érték pedig feleződik.',
        show: [A.abra('f', FELEZ, '2 a harmadikon 8, a másodikon 4, az elsőn 2; a lépések között osztás kettővel'), cs('f', { mutat: ['n1', 'n2'] })] },
      { say: 'Folytassuk a sort! A következő a 2 a nulladikon: a 2 fele, vagyis 1.', show: [cs('f', { mutat: ['n3', 'f3'] }), sor('blue', '1', `${H('a', 0)} = 1      (a ≠ 0)`)] },
      { say: 'Aztán 2 a mínusz elsőn: az 1 fele, egy ketted. És 2 a mínusz másodikon: egy negyed.', show: [cs('f', { mutat: ['n4', 'f4', 'n5', 'f5'] }), sor('purple', '2', `${H('a', '−n')} = ${tort(1, H('a', 'n'))}        ${H(2, '−2')} = ${tort(1, H(2, 2))} = ${tort(1, 4)}`)] },
      { say: 'A legfontosabb: a negatív kitevő nem negatív számot ad, hanem reciprokot! 2 a mínusz harmadikon egy nyolcad, és nem mínusz 8.',
        show: kiemelt('red', 'A negatív kitevő NEM negatív szám!', `${H(2, '−3')} = ${tort(1, 8)},   és nem −8.`) },
      { say: 'Törtnél a negatív kitevő megfordítja a törtet: kétharmad a mínusz másodikon az háromketted a négyzeten, vagyis kilenc negyed.', show: sor('green', '3', `${H(`(${tort(2, 3)})`, '−2')} = ${H(`(${tort(3, 2)})`, 2)} = ${tort(9, 4)}`) },
    ] },
    // 9
    { kicker: 'Kitevő', title: 'Tört kitevő', steps: [
      { say: 'És ha a kitevő tört? Az egyketted kitevő a négyzetgyököt jelenti. 9 az egykettediken az gyök 9, vagyis 3.', show: sor('blue', '1', `${H('a', '1/2')} = √a        ${H(9, '1/2')} = √9 = 3`) },
      { say: 'Általában: a tört nevezője a gyökkitevő, a számlálója a hatványkitevő.', show: kiemelt('purple', 'Tört kitevő', `${H('a', 'm/n')} = <sup>n</sup>√${H('a', 'm')}      a nevező: gyökkitevő,   a számláló: hatványkitevő`) },
      { say: 'Mennyi 8 a kétharmadikon? Előbb gyököt vonunk: köbgyök 8 az 2. Aztán négyzetre emelünk: 4.', show: sor('green', '2', `${H(8, '2/3')} = ${H('(<sup>3</sup>√8)', 2)} = ${H(2, 2)} = <b>4</b>`) },
      { say: 'A sorrend tetszőleges, de érdemes a gyökkel kezdeni: így kis számokkal dolgozol. Fordítva 8 a négyzeten 64, és abból kellene köbgyököt vonni.', show: jegyzet('Előbb gyök, aztán hatvány: kisebb számokkal dolgozol!') },
      { say: 'Egy feltétel: tört kitevőnél az alap pozitív szám. A gyökökről a következő videóban részletesen lesz szó.', show: sor('amber', '!', 'tört kitevőnél az alap pozitív:   a > 0') },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Melyik nagyobb: 2 a századikon, vagy 10 a harmincadikon? Ezeket a számokat leírni is sok idő, kiszámolni pedig reménytelen.',
        show: kiemelt('purple', 'A fejtörő', `${H(2, 100)}   vagy   ${H(10, 30)} ?`) },
      { say: 'A kulcs a 2 a tizediken, amit az előbb megjegyeztünk: 1024. Ez egy kicsit több, mint ezer, vagyis 10 a harmadikon.', show: sor('blue', '1', `${H(2, 10)} = 1024 > 1000 = ${H(10, 3)}`) },
      { say: 'A hatvány hatványa azonossággal: 2 a századikon a 2 a tizediken, a tizediken. 10 a harmincadikon pedig a 10 a harmadikon, a tizediken.', show: sor('purple', '2', `${H(2, 100)} = ${H(`(${H(2, 10)})`, 10)}        ${H(10, 30)} = ${H(`(${H(10, 3)})`, 10)}`) },
      { say: 'A nagyobb pozitív szám tizedik hatványa is nagyobb. Tehát a 2 a századikon a nagyobb!', show: valasz(`${H(`(${H(2, 10)})`, 10)} > ${H(`(${H(10, 3)})`, 10)}      tehát   <b>${H(2, 100)} > ${H(10, 30)}</b>`) },
      { say: 'És hány jegyű pontosan a 2 a századikon? Erre a logaritmusos videóban kapsz választ!', show: jegyzet(`Hány jegyű a ${H(2, 100)}? Kiderül a logaritmusos videóban!`) },
    ] },
    // 11
    { kicker: 'Módszer', title: 'Közös alapra hozás', steps: [
      { say: 'Az érettségi feladatokban sokszor különböző alapok vannak: 4, 8, 16. A trükk: ezek mind a 2 hatványai!', show: kiemelt('blue', 'A trükk', `4 = ${H(2, 2)}      8 = ${H(2, 3)}      16 = ${H(2, 4)}      32 = ${H(2, 5)}`) },
      { say: 'Például 4 a harmadikon szorozva 8-cal. A 4 az 2 a négyzeten, ennek a harmadik hatványa 2 a hatodikon. A 8 az 2 a harmadikon. Összesen 2 a kilencediken.', show: sor('green', '1', `${H(4, 3)} · 8 = ${H(`(${H(2, 2)})`, 3)} · ${H(2, 3)} = ${H(2, 6)} · ${H(2, 3)} = <b>${H(2, 9)}</b>`) },
      { say: 'A tizedes törtek is lehetnek a 2 hatványai! 0,5 az egy ketted, vagyis 2 a mínusz elsőn. 0,25 az egy negyed, 2 a mínusz másodikon. 0,125 az egy nyolcad, 2 a mínusz harmadikon.', show: sor('purple', '2', `0,5 = ${H(2, '−1')}      0,25 = ${H(2, '−2')}      0,125 = ${H(2, '−3')}`) },
      { say: 'Így például 16-szor 0,25 az 2 a negyediken szorozva 2 a mínusz másodikonnal, vagyis 2 a négyzeten.', show: sor('purple', '3', `16 · 0,25 = ${H(2, 4)} · ${H(2, '−2')} = ${H(2, 2)}`) },
      { say: 'Ha különbözőek az alapok, először mindent írj át ugyanannak a számnak a hatványára!', show: jegyzet('Különböző alap? Írj át mindent 2 (vagy 3) hatványára!') },
    ] },
    // 12
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Négy hiba, amit kerülj el! Az első: 2 a harmadikon szorozva 2 a negyedikennel nem 4 a hetediken. Az alap marad: 2 a hetediken.', show: sor('red', '✗', `${H(2, 3)} · ${H(2, 4)} ≠ ${H(4, 7)}      helyesen: ${H(2, 7)}   (az alap marad!)`) },
      { say: 'A második: összegre nincs hatványazonosság! 3 meg 4, a négyzeten, az 49. A 3 a négyzeten meg 4 a négyzeten viszont csak 25.', show: sor('red', '✗', `${H('(a + b)', 2)} ≠ ${H('a', 2)} + ${H('b', 2)}      ${H('(3 + 4)', 2)} = 49,   de   ${H(3, 2)} + ${H(4, 2)} = 25`) },
      { say: 'A harmadik: a negatív kitevő nem negatív szám. 2 a mínusz harmadikon egy nyolcad.', show: sor('red', '✗', `${H(2, '−3')} ≠ −8      helyesen: ${tort(1, 8)}`) },
      { say: 'A negyedik: a zárójel. Mínusz 2 a negyediken mínusz 16, de zárójellel plusz 16.', show: sor('red', '✗', `${H('−2', 4)} = −16,   de   ${H('(−2)', 4)} = 16`) },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Ez egy igazi érettségi feladat. Az alábbi számok közül melyik egyenlő a 2 a századikon kétszeresével? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(0, 1, '2020. október · I. rész, 4. feladat', 2, `Az alábbi számok közül melyik az, amelyik a <b>${H(2, 100)}</b> szám <b>kétszeresével</b> egyenlő?\n${H(2, 101)}        ${H(2, 102)}        ${H(2, 200)}        ${H(4, 100)}`)), telj(SZUNET().show)] },
      { say: 'A kétszeres azt jelenti, hogy még egyszer szorzunk 2-vel. A 2 az 2 az elsőn, tehát a kitevőhöz egyet adunk.', show: sor('blue', '1', `2 · ${H(2, 100)} = ${H(2, 1)} · ${H(2, 100)} = ${H(2, 101)}`) },
      { say: 'A helyes válasz: 2 a százegyediken.', show: valasz(`<b>${H(2, 101)}</b>`) },
      { say: 'A 2 a kétszázadikon a négyzete lenne, és a 4 a századikon is ugyanannyi, mert 4 a századikon az 2 a kétszázadikon. Ez 2 pont, és nem bontható.', show: pontok(`${H(2, 101)}: 2 pont (nem bontható)      ${H(4, 100)} = ${H(2, 200)} = ${H(`(${H(2, 100)})`, 2)}`) },
    ] },
    // 14
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'A második feladat is érettségiről való. Mennyi n értéke, ha 2 a hetediken szorozva 2 a hatodikonnal, osztva 2 a harmadikonnal, az 2 az n-ediken? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(0, 1, '2022. október · I. rész, 3. feladat', 2, `Adja meg n értékét úgy, hogy az alábbi egyenlőség igaz legyen!\n${tort(`${H(2, 7)} · ${H(2, 6)}`, H(2, 3))} = ${H(2, 'n')}`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'A számlálóban szorzás van: a kitevők összeadódnak, 7 meg 6 az 13.', show: lev(tort(`${H(2, 7)} · ${H(2, 6)}`, H(2, 3)), H(2, 'n'), 'szorzás: 7 + 6 = 13') },
      { say: 'Aztán osztás: a kitevőket kivonjuk, 13 mínusz 3 az 10.', show: [lev(tort(H(2, 13), H(2, 3)), H(2, 'n'), 'osztás: 13 − 3 = 10'), lev(H(2, 10), H(2, 'n')), indok(ALAPOK)] },
      { say: 'Tehát n egyenlő 10. Ez is 2 pont.', show: [lev('10', 'n'), valasz('n = <b>10</b>      (2 pont)')] },
    ] },
    // 15
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Azonos alapnál: szorzáskor a kitevők összeadódnak, osztáskor kivonódnak, hatvány hatványánál összeszorzódnak.',
        show: sor('blue', '1', `${H('a', 'n')} · ${H('a', 'k')} = ${H('a', 'n + k')}      ${H('a', 'n')} : ${H('a', 'k')} = ${H('a', 'n − k')}      ${H(`(${H('a', 'n')})`, 'k')} = ${H('a', 'nk')}`) },
      { say: 'Azonos kitevőnél tényezőnként hatványozunk.', show: sor('green', '2', `${H('(ab)', 'n')} = ${H('a', 'n')}${H('b', 'n')}      ${H(`(${tort('a', 'b')})`, 'n')} = ${tort(H('a', 'n'), H('b', 'n'))}`) },
      { say: 'A nulladik hatvány 1, a negatív kitevő reciprok, a tört kitevő gyök.', show: sor('purple', '3', `${H('a', 0)} = 1      ${H('a', '−n')} = ${tort(1, H('a', 'n'))}      ${H('a', 'm/n')} = <sup>n</sup>√${H('a', 'm')}`) },
      { say: 'És ha különbözőek az alapok, hozd őket közös alapra!', show: sor('amber', '4', `közös alap:   4 = ${H(2, 2)},   8 = ${H(2, 3)},   0,25 = ${H(2, '−2')}`) },
      { say: 'A következő videóban egy villámkör jön: nyolc érettségi feladat, gyors tempóban. Ügyes voltál, szia!', show: eredmeny('Jöhet a villámkör! ⚡') },
    ] },
  ],
};
