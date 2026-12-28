// Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek · 6.8 Közepek közötti egyenlőtlenségek, paraméteres feladatok · EMELT SZINTŰ FELADATMEGOLDÁS
// Hét hivatalos (OH) emelt szintű feladat (2024. május 6. c), 2024. október 1. c), 2021. május 5. a), 2026. május 5. c),
// 2026. október 6. d), 2021. október 9. a), 2022. október 5. b); összesen 39 pont), a pontozás a javítási-értékelési útmutatókból;
// egy saját, emelt szintű gyakorló feladat és a házi kihívás. Az emelt tananyag példáit nem ismétli.
// Már más videóban szerepel, ezért csak visszautalás: 2024. okt. 1. a), b) és 2026. okt. 6. a) (1.3 E FM), 2026. okt. 6. b), c) (3.1 E FM),
// 2020. máj. 4. c) (6.3 E FM), 2024. máj. 6. b) (6.1 E FM).
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, lev, SZUNET } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const T = tort;
const N = (x) => `${x}<sup>2</sup>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);

module.exports = {
  id: 'erettsegi_6_8_emelt_kozepek_parameter_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Közepek és paraméter – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Most hét igazi emelt szintű érettségi feladat jön a közepekről és a paraméterről, összesen 39 pont, és egy gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Két bolt ugyanazt a terméket ugyanannyiért árulja. Az egyik az első évben 10, a második évben 30 százalékkal emeli az árát. A másik mindkét évben 20 százalékkal. Melyik lesz a drágább?',
      show: [{ t: 'emojik', e: ['🏪', '🏪'], at: 0.1 }, { t: 'iras', text: '+10%, +30%   vagy   +20%, +20%', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A második feladat után megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz a közepek sorrendje, közepekből egyenlet, paraméteres egyenlet, bizonyítás és szélsőérték.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'A közepek sorrendje', szo: 'sorrendje' }, { html: 'Közepekből egyenlet', szo: 'egyenlet' },
        { html: 'Paraméter', szo: 'paraméteres' }, { html: 'Bizonyítás, szélsőérték', szo: 'szélsőérték' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6.8', title: 'Közepek és paraméter – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A közepek sorrendje', steps: [
      { say: 'Az első feladat a 2024. májusi emelt érettségiről való, 2 pontért. Egy futós feladat végén volt. Írd a pontozott helyekre a számtani, a harmonikus és a mértani szót úgy, hogy igaz legyen az állítás! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(1, 1, '2024. május · emelt, II. rész, 6. c)', 2, 'Írja a következő mondatban a pontozott vonalakra a megadottak közül a megfelelő szavakat úgy, hogy az állítás igaz legyen: <b>számtani, harmonikus, mértani</b>.\n„Két különböző pozitív valós szám ………… közepe mindig nagyobb, mint a ………… közepe, de kisebb, mint a ………… közepe.”')), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'A mondatban egy közép két másik között van. A sorrend: harmonikus, mértani, számtani. Középen a mértani áll.', show: sor('blue', '1', 'H &lt; G &lt; A,   ha a két szám különböző') },
      { say: 'Tehát: a mértani közép nagyobb, mint a harmonikus, de kisebb, mint a számtani.', show: valasz('… <b>mértani</b> közepe mindig nagyobb, mint a <b>harmonikus</b> közepe, de kisebb, mint a <b>számtani</b> közepe.') },
      { say: 'Ellenőrzés az 1-gyel és a 9-cel: a harmonikus közepük 18 per 10, az 1,8. A mértani 3, a számtani 5. Stimmel a sorrend.', show: ELL('1 és 9 → H = 1,8 &lt; G = 3 &lt; A = 5 ✓') },
      { say: 'Ez 2 pont. Ha csak az egyik reláció helyes, 1 pont jár. A feladat b) része, az átlagsebesség, a 6.1-es emelt feladatmegoldóban volt.', show: pontok('2 pont; 1 pont jár, ha csak az egyik reláció helyes') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Harmonikus közép', steps: [
      { say: 'A második feladat 2024 októberéből való, 4 pontért. Határozd meg az x pozitív valós számot úgy, hogy a 7-nek és az x-nek a harmonikus közepe 10 legyen! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(2, 1, '2024. október · emelt, I. rész, 1. c)', 4, 'Határozza meg az x pozitív valós szám értékét úgy, hogy a 7-nek és az x-nek a <b>harmonikus közepe 10</b> legyen!')), telj({ ...SZUNET().show, eltunik: true })] },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Harmonikus közép – megoldás', steps: [
      { say: 'Írjuk fel a harmonikus közepet: 2 per egy heted plusz egy per x. Ez legyen 10. A nevezőt közös nevezőre hozzuk, x plusz 7 per 7x, és a reciprokkal szorzunk: 14x per x plusz 7.',
        show: [lev(T('2', `${T('1', '7')} + ${T('1', 'x')}`), '10', `${T('1', '7')} + ${T('1', 'x')} = ${T('x + 7', '7x')}`), lev(T('14x', 'x + 7'), '10', '· (x + 7)')] },
      { say: 'Beszorzunk x plusz 7-tel, ez pozitív: 14x egyenlő 10-szer x plusz 7, vagyis 10x plusz 70.', show: lev('14x', '10(x + 7) = 10x + 70', '− 10x') },
      { say: 'Kivonunk 10x-et: 4x egyenlő 70. Osztunk 4-gyel: x egyenlő 17,5.', show: [lev('4x', '70', ': 4'), lev('x', '17,5')] },
      { say: 'Ellenőrzés: 2-szer 7-szer 17,5 az 245, a 7 plusz 17,5 az 24,5. A hányadosuk 10.', show: ELL(`${T('2 · 7 · 17,5', '7 + 17,5')} = ${T('245', '24,5')} = 10 ✓`) },
      { say: 'Az x 17,5. Jó előre gondolni: a harmonikus közép a két szám között van, ezért az x biztosan 10-nél nagyobb.', show: valasz('x = <b>17,5</b>') },
      { say: 'Ez 4 pont: a harmonikus közép felírása 1, az egyszerűbb alak 1, a beszorzás 1, és az eredmény 1. A tipikus hiba: a harmonikus közép helyett a reciprokok számtani közepét írják fel.',
        show: pontok('egyenlet 1 + 14x : (x + 7) = 10: 1 + 14x = 10x + 70: 1 + x = 17,5: 1') },
    ] },
    // 5
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: két áremelés', steps: [
      { say: 'És itt a videó eleji kérdés! Az első bolt az árat 1,1-del, aztán 1,3-mal szorozza. Az eredmény 1,43-szoros ár.', show: sor('blue', '1', '1. bolt:   1,1 · 1,3 = 1,43') },
      { say: 'A második bolt kétszer 1,2-del szoroz: 1,44-szeres ár.', show: sor('purple', '2', `2. bolt:   ${N('1,2')} = 1,44`) },
      { say: 'A második bolt lesz drágább, egy kicsivel.', show: valasz('A második bolt (kétszer 20%) lesz a drágább: 1,44 &gt; 1,43') },
      { say: 'Miért? A két szorzó összege mindkét esetben 2,4. Adott összegnél a szorzat akkor a legnagyobb, ha a két tényező egyenlő. Ez a számtani–mértani egyenlőtlenség.',
        show: [lev('√(1,1 · 1,3)', `${T('1,1 + 1,3', '2')} = 1,2`, 'négyzetre emelés', { jel: '&lt;' }), lev('1,1 · 1,3', N('1,2'), null, { jel: '&lt;' })] },
      { say: 'Az átlagos növekedés tehát a szorzók mértani közepe, nem a számtani. Az 1,1 és 1,3 átlagosan kicsit kevesebb, mint 20 százalékos emelés.', show: jegyzet('Az átlagos növekedés a szorzók <b>mértani</b> közepe: √1,43 ≈ 1,196, vagyis kb. 19,6%.') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Paraméter: két különböző gyök', steps: [
      { say: 'A harmadik feladat 2021 májusából való, 6 pontért. Határozd meg az m valós szám összes lehetséges értékét úgy, hogy az x négyzet mínusz 2x plusz 4 egyenlő mx egyenletnek pontosan két különböző valós gyöke legyen! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(3, 2, '2021. május · emelt, II. rész, 5. a)', 6, `Határozza meg az m valós szám összes lehetséges értékét úgy, hogy az alábbi kijelentés igaz legyen!\nAz ${N('x')} − 2x + 4 = mx egyenletnek <b>pontosan két különböző valós gyöke</b> van.`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Rendezzük nullára! Kivonunk mx-et, és az x-es tagokat összevonjuk: x négyzet mínusz 2 plusz m, szorozva x-szel, plusz 4. A főegyüttható 1, tehát ez mindig másodfokú. Nulla együttható esete itt nincs.',
        show: [lev(`${N('x')} − 2x + 4`, 'mx', '− mx'), lev(`${N('x')} − (2 + m)x + 4`, '0', 'a = 1:  mindig másodfokú')] },
      { say: 'Két különböző valós gyök pontosan akkor van, ha a diszkrimináns pozitív. D egyenlő 2 plusz m a négyzeten, mínusz 16.',
        show: [lev('D', `${N('(2 + m)')} − 4 · 4`, 'két gyök:  D &gt; 0'), lev(`${N('(2 + m)')} − 16`, '0', 'kibontás', { jel: '&gt;' })] },
      { say: 'Kibontva: m négyzet plusz 4m mínusz 12 nagyobb, mint nulla. Ez egy másodfokú egyenlőtlenség m-re.',
        show: lev(`${N('m')} + 4m − 12`, '0', null, { jel: '&gt;' }) },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: a gyökök és a parabola', steps: [
      { say: 'Keressük meg a bal oldal gyökeit! m négyzet plusz 4m mínusz 12 egyenlő nulla. A megoldóképlet: mínusz 4 plusz-mínusz gyök alatt 16 plusz 48, per 2. Gyök 64 az 8.',
        show: [lev(`${N('m')} + 4m − 12`, '0', 'megoldóképlet'), lev('m<sub>1, 2</sub>', `${T('−4 ± √(16 + 48)', '2')} = ${T('−4 ± 8', '2')}`)] },
      { say: 'A gyökök 2 és mínusz 6. A parabola felfelé nyílik, ezért a gyökökön kívül pozitív.',
        show: [lev('m<sub>1</sub>', '2'), lev('m<sub>2</sub>', '−6'), sor('purple', '∪', 'felfelé nyíló parabola: a gyökökön <b>kívül</b> pozitív')] },
      { say: 'Ellenőrzés: m egyenlő 3-nál az egyenlet x négyzet mínusz 5x plusz 4 egyenlő 0, a gyökei 1 és 4, kettő. A határon, m egyenlő 2-nél viszont x mínusz 2 a négyzeten: csak egy gyök, tehát a 2 nem jó.',
        show: ELL(`m = 3 → ${N('x')} − 5x + 4 = 0: x = 1; 4 ✓      m = 2 → ${N('(x − 2)')} = 0: egy gyök ✗`) },
      { say: 'Tehát m kisebb, mint mínusz 6, vagy m nagyobb, mint 2.', show: valasz('m &lt; −6   vagy   m &gt; 2') },
      { say: 'Ez 6 pont: a feltétel, hogy D pozitív, 1; a rendezett egyenlet 1; a diszkrimináns 1; az egyenlőtlenség 1; a gyökök 1; és a válasz 1.',
        show: pontok('D &gt; 0 feltétel 1 + rendezés 1 + D 1 + egyenlőtlenség 1 + −6 és 2: 1 + m &lt; −6 vagy m &gt; 2: 1') },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. feladat: egy másik út', steps: [
      { say: 'Egy másik út a tananyag grafikus módszerével. Az x nem lehet 0, ezért oszthatunk x-szel: x mínusz 2 plusz 4 per x egyenlő m. Hozzáadunk 2-t: x plusz 4 per x egyenlő m plusz 2.',
        show: [lev(`${N('x')} − 2x + 4`, 'mx', ': x   (x ≠ 0)'), lev(`x − 2 + ${T('4', 'x')}`, 'm', '+ 2'), lev(`x + ${T('4', 'x')}`, 'm + 2')] },
      { say: 'A bal oldal pozitív x-re legalább 4, negatívra legfeljebb mínusz 4. Két megoldás akkor van, ha m plusz 2 abszolút értéke 4-nél nagyobb.',
        show: sor('blue', '•', `|x + ${T('4', 'x')}| ≥ 4   ⟹   két megoldás:   |m + 2| &gt; 4`) },
      { say: 'Vagyis m plusz 2 nagyobb 4-nél, tehát m nagyobb 2-nél, vagy m plusz 2 kisebb mínusz 4-nél, tehát m kisebb mínusz 6-nál. Ugyanez jött ki!',
        show: [lev('m + 2', '4', '− 2', { jel: '&gt;' }), lev('m', '2', null, { jel: '&gt;' }), lev('m + 2', '−4', '− 2', { jel: '&lt;', uj: true }), lev('m', '−6', null, { jel: '&lt;' })] },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Számtani és harmonikus közép adott', steps: [
      { say: 'A negyedik feladat 2026 májusából való, 7 pontért. Két pozitív szám számtani közepe 5, a harmonikus közepük 4,8. Határozd meg a két szám négyzetes közepét! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(4, 2, '2026. május · emelt, II. rész, 5. c)', 7, 'Két pozitív szám <b>számtani közepe 5</b>, a <b>harmonikus közepük</b> pedig <b>4,8</b>.\nHatározza meg a két szám négyzetes közepét!')), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Legyen a két szám a és b. A számtani közép 5. Szorzunk 2-vel: a plusz b egyenlő 10.', show: [lev(T('a + b', '2'), '5', '· 2'), lev('a + b', '10')] },
      { say: 'A harmonikus közép 2ab per a plusz b, ez 4,8. A nevező 10, tehát 2ab per 10 egyenlő 4,8.',
        show: [lev(T('2ab', 'a + b'), '4,8', 'a + b = 10', { uj: true }), lev(T('2ab', '10'), '4,8', '· 10')] },
      { say: 'Szorzunk 10-zel: 2ab egyenlő 48. Osztunk 2-vel: ab egyenlő 24.', show: [lev('2ab', '48', ': 2'), lev('ab', '24')] },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: a két szám', steps: [
      { say: 'Van egy egyenletrendszerünk: a plusz b egyenlő 10, és ab egyenlő 24. Az elsőből kifejezzük b-t: b egyenlő 10 mínusz a.',
        show: [sor('blue', '•', 'a + b = 10      és      ab = 24'), lev('a + b', '10', '− a'), lev('b', '10 − a')] },
      { say: 'Beírjuk a másodikba: a-szor 10 mínusz a egyenlő 24. Kibontva 10a mínusz a négyzet egyenlő 24. Mindent a jobb oldalra viszünk: nulla egyenlő a négyzet mínusz 10a plusz 24.',
        show: [lev('a(10 − a)', '24', 'zárójelbontás', { uj: true }), lev(`10a − ${N('a')}`, '24', `− 10a + ${N('a')}`), lev('0', `${N('a')} − 10a + 24`, 'megoldóképlet')] },
      { say: 'A megoldóképlet: 10 plusz-mínusz gyök alatt 100 mínusz 96, per 2. Gyök 4 az 2. A gyökök 6 és 4.',
        show: [lev('a<sub>1, 2</sub>', `${T('10 ± √(100 − 96)', '2')} = ${T('10 ± 2', '2')}`), lev('a<sub>1</sub>', '6', 'b = 10 − 6 = 4'), lev('a<sub>2</sub>', '4', 'b = 10 − 4 = 6')] },
      { say: 'Mindkét esetben ugyanaz a két szám: a 4 és a 6.', show: sor('green', '•', 'a két szám: <b>4</b> és <b>6</b>') },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: a négyzetes közép', steps: [
      { say: 'A négyzetes közép: gyök alatt 16 plusz 36 per 2, az gyök 26, kb. 5,1.',
        show: [lev('Q', `√${T(`${N('4')} + ${N('6')}`, '2')}`, `${N('4')} + ${N('6')} = 52`), lev('Q', '√26'), lev('Q', '5,1', null, { jel: '≈' })] },
      { say: 'Ellenőrzés: a 4 és a 6 számtani közepe 5. A harmonikus közepük 48 per 10, az 4,8. Mindkettő stimmel.', show: ELL(`A = 5 ✓,   H = ${T('2 · 4 · 6', '10')} = 4,8 ✓`) },
      { say: 'A négyzetes közép gyök 26, kb. 5,1. Nagyobb, mint a számtani, ahogy kell.', show: valasz('Q = <b>√26 ≈ 5,1</b>') },
      { say: 'Ez 7 pont: az egyenletrendszer felírása 2, b kifejezése 1, a behelyettesítés 1, az ab egyenlő 24 1, a két szám 1, és a négyzetes közép 1.',
        show: pontok('egyenletrendszer 2 + b = 10 − a: 1 + behelyettesítés 1 + a(10 − a) = 24: 1 + 4 és 6: 1 + √26: 1') },
      { say: 'Egy gyorsabb út: a két számot ki sem kell számolni! A négyzetösszeg a plusz b a négyzeten mínusz 2ab, vagyis 100 mínusz 48, az 52. A fele 26.',
        show: [sor('amber', '⚡', 'Gyorsabban, a két szám nélkül:'), lev(`${N('a')} + ${N('b')}`, `${N('(a + b)')} − 2ab`, 'a + b = 10,   2ab = 48', { tone: 'amber' }), lev('', '100 − 48 = 52', `Q = √${T('52', '2')} = √26`, { tone: 'amber' })] },
    ] },
    // 12
    { kicker: '5. feladat', title: 'A két szám a közepeikből', steps: [
      { say: 'Az ötödik feladat 2026 októberéből való, 6 pontért. Két pozitív valós szám számtani közepe 9, a harmonikus közepük 6,75. Határozd meg ezt a két számot! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(5, 2, '2026. október · emelt, II. rész, 6. d)', 6, `Két pozitív valós szám <b>számtani közepe 9</b>, <b>harmonikus közepük</b> pedig <b>6,75</b>. Határozza meg ezt a két számot!\n(Az x és y pozitív számok harmonikus közepe írható így is: ${T('2xy', 'x + y')}.)`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Az előző feladatból tudod az utat. A számtani közép 9, szorzunk 2-vel: x plusz y egyenlő 18.', show: [lev(T('x + y', '2'), '9', '· 2'), lev('x + y', '18')] },
      { say: 'A harmonikus közép: 2xy per 18 egyenlő 6,75. Szorzunk 18-cal: 2xy egyenlő 121,5. Osztunk 2-vel: xy egyenlő 60,75.',
        show: [lev(T('2xy', '18'), '6,75', '· 18', { uj: true }), lev('2xy', '121,5', ': 2'), lev('xy', '60,75')] },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: összegből és szorzatból', steps: [
      { say: 'Egy szép összefüggés: a számtani és a harmonikus közép szorzata éppen xy, a mértani közép négyzete. 9-szer 6,75 az 60,75.',
        show: sor('purple', '•', `A · H = ${T('x + y', '2')} · ${T('2xy', 'x + y')} = xy = ${N('G')}:      9 · 6,75 = 60,75`) },
      { say: 'Ha két szám összege 18 és szorzata 60,75, akkor ők a t négyzet mínusz 18t plusz 60,75 egyenlő nulla egyenlet gyökei.',
        show: [sor('blue', '•', 'összeg: 18,   szorzat: 60,75'), lev(`${N('t')} − 18t + 60,75`, '0', 'megoldóképlet')] },
      { say: 'A diszkrimináns 324 mínusz 243, az 81, a gyöke 9.', show: lev('t<sub>1, 2</sub>', `${T('18 ± √(324 − 243)', '2')} = ${T('18 ± 9', '2')}`) },
      { say: 'A gyökök 13,5 és 4,5.',
        show: [lev('t<sub>1</sub>', '13,5'), lev('t<sub>2</sub>', '4,5')] },
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: ellenőrzés és pontozás', steps: [
      { say: 'Ellenőrzés: a 4,5 és a 13,5 számtani közepe 18 per 2, az 9. A harmonikus közepük 2-szer 60,75 per 18, az 6,75.',
        show: ELL(`${T('4,5 + 13,5', '2')} = 9 ✓,      ${T('2 · 4,5 · 13,5', '4,5 + 13,5')} = ${T('121,5', '18')} = 6,75 ✓`) },
      { say: 'A két szám a 4,5 és a 13,5.', show: valasz('a két szám: <b>4,5</b> és <b>13,5</b>') },
      { say: 'Ez 6 pont: az x plusz y egyenlő 18 1, a harmonikus közép egyenlete 1, az xy 1, a másodfokú egyenlet és a gyökei 2, és a két szám 1.',
        show: pontok('x + y = 18: 1 + harmonikus közép 1 + xy = 60,75: 1 + egyenlet és gyökei 2 + a két szám 1') },
      { say: 'A tipikus hiba: csak az egyik számot adják meg, például az x egyenlő 13,5-öt. A kérdés a két számra vonatkozik, a párjuk is kell!', show: jegyzet('Két számot kérnek: mindkettőt add meg!') },
      { say: 'A feladat a) része egy állítás volt a mértani és a számtani középről: az az 1.3-as emelt feladatmegoldóban szerepelt. A b) és a c) rész egész számokról szólt: azok a 3.1-es emelt feladatmegoldóban vannak.',
        show: jegyzet('2026. okt. 6. a): 1.3 emelt FM;   6. b), c): 3.1 emelt FM') },
    ] },
    // 15
    { kicker: '6. feladat', title: 'Összeolvasztott gyertyák', steps: [
      { say: 'A hatodik feladat 2021 októberéből való, 5 pontért. Két henger alakú gyertyánk van. Az egyik alapkörének sugara r, a másiké R, és mindkettő h magas. Összeolvasztjuk őket, és egy szintén h magas hengert öntünk belőlük. Igazold, hogy az új gyertya sugara legalább gyök 2rR! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(6, 2, '2021. október · emelt, II. rész, 9. a)', 5, 'Két forgáshenger alakú viaszgyertyánk van. Az egyik gyertya alapkörének sugara r, magassága h, a másik alapkörének sugara R, magassága szintén h. A két gyertyát összeolvasztjuk, majd a viaszból egy ugyancsak h magasságú, forgáshenger alakú gyertyát öntünk (r, h, R &gt; 0).\nIgazolja, hogy az így kapott gyertya alapkörének sugara legalább <b>√(2rR)</b>! (Az öntés során fellépő anyagveszteségtől eltekinthetünk.)')), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'A térfogatok összeadódnak. Az új gyertya térfogata r négyzet pí h plusz R négyzet pí h.',
        show: [lev('V', `${N('r')}πh + ${N('R')}πh`, 'kiemelés'), lev('V', `(${N('r')} + ${N('R')})πh`)] },
      { say: 'Az új sugár legyen x. Az x négyzet pí h egyenlő ezzel a térfogattal. Osztunk pí h-val: x négyzet egyenlő r négyzet plusz R négyzet. Gyököt vonunk, x pozitív.',
        show: [lev(`${N('x')}πh`, `(${N('r')} + ${N('R')})πh`, ': πh', { uj: true }), lev(N('x'), `${N('r')} + ${N('R')}`, '√   (x &gt; 0)'), lev('x', `√(${N('r')} + ${N('R')})`)] },
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: a négyzetes és a mértani közép', steps: [
      { say: 'Bizonyítandó: gyök alatt r négyzet plusz R négyzet legalább gyök 2rR.',
        show: [sor('purple', '❓', 'Bizonyítandó, hogy az új sugár legalább √(2rR):'), lev(`√(${N('r')} + ${N('R')})`, '√(2rR)', ': √2', { jel: '≥' })] },
      { say: 'Osszunk mindkét oldalon gyök 2-vel! A bal oldalon az r és az R négyzetes közepe áll, a jobb oldalon a mértani közepük. A négyzetes közép mindig legalább akkora, mint a mértani: kész!',
        show: lev(`√${T(`${N('r')} + ${N('R')}`, '2')}`, '√(rR)', 'Q ≥ G:  igaz  ✓', { jel: '≥' }) },
      { say: 'Ha nem szeretnéd a közepeket idézni: emeld négyzetre mindkét oldalt, ez pozitív számoknál ekvivalens. r négyzet plusz R négyzet legalább 2rR. Kivonunk 2rR-et: r mínusz R a négyzeten nagyobb vagy egyenlő nulla, ez mindig igaz.',
        show: [lev(`√(${N('r')} + ${N('R')})`, '√(2rR)', 'másik út:  négyzetre emelés', { jel: '≥', uj: true, tone: 'green' }), lev(`${N('r')} + ${N('R')}`, '2rR', '− 2rR', { jel: '≥', tone: 'green' }), lev(N('(r − R)'), '0', 'mindig igaz  ✓', { jel: '≥', tone: 'green' })] },
      { say: 'Az új sugár tehát valóban legalább gyök 2rR, és egyenlőség csak akkor van, ha a két gyertya sugara egyenlő.', show: valasz('x = √(r² + R²) ≥ √(2rR),   egyenlőség ⟺ r = R   ∎') },
      { say: 'Ez 5 pont: a térfogat 1, az új sugár 1, a bizonyítandó állítás 1, és a közepek közti egyenlőtlenség, vagy az r mínusz R a négyzeten 2.',
        show: pontok('V 1 + új sugár 1 + bizonyítandó 1 + Q ≥ G vagy (r − R)² ≥ 0: 2') },
      { say: 'A tipikus hiba: az új sugár r plusz R. Nem a sugarak adódnak össze, hanem a térfogatok!', show: jegyzet('Az új sugár nem r + R: a <b>térfogatok</b> adódnak össze.') },
    ] },
    // 17
    { kicker: '7. feladat', title: 'A legkevesebb anyag', steps: [
      { say: 'A hetedik egy gyakorló feladat. Egy felül nyitott, négyzet alapú téglatest alakú doboz térfogata 500 köbcentiméter. Milyen méretek esetén lesz a legkisebb a felszíne, vagyis a legkevesebb anyag kell hozzá? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(7, 3, GY, null, 'Egy <b>felül nyitott</b>, négyzet alapú, téglatest alakú doboz térfogata <b>500 cm³</b>.\nMilyen méretek esetén lesz a doboz felszíne (az elkészítéséhez szükséges anyag) a legkisebb? Mekkora ez a felszín?')), telj({ ...SZUNET().show, eltunik: true })] },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: a felszín alsó korlátja', steps: [
      { say: 'Legyen az alapél x, a magasság m. A térfogat x négyzet szer m egyenlő 500. Osztunk x négyzettel: m egyenlő 500 per x négyzet.', show: [lev(`${N('x')} · m`, '500', `: ${N('x')}`), lev('m', T('500', N('x')))] },
      { say: 'A felszín: az alap x négyzet, és négy oldallap, mindegyik x-szer m. Fedőlap nincs! Beírjuk az m-et: x négyzet plusz 2000 per x.', show: [lev('F', `${N('x')} + 4xm`, `m = ${T('500', N('x'))}`, { uj: true }), lev('F', `${N('x')} + ${T('2000', 'x')}`, 'szétbontás')] },
      { say: 'Két taggal a szorzat 2000x lenne, abban marad x. Bontsuk a 2000 per x-et két egyenlő részre, és írjuk fel a három tagra a közepeket!',
        show: [lev('F', `${N('x')} + ${T('1000', 'x')} + ${T('1000', 'x')}`, 'három tag közepei'), lev('F', `3 · ∛(${N('x')} · ${T('1000', 'x')} · ${T('1000', 'x')})`, 'az x kiesik', { jel: '≥' })] },
      { say: 'A szorzatból kiesik az x, 1 millió marad. A köbgyöke 100, tehát a felszín legalább 300.', show: lev('F', `3 · ∛${K('10', 6)} = 300`, 'állandó korlát', { jel: '≥' }) },
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: az egyenlőség esete', steps: [
      { say: 'Egyenlőség akkor van, ha a három tag egyenlő: x négyzet egyenlő 1000 per x. Szorzunk x-szel: x a köbön 1000. Köbgyököt vonunk: x egyenlő 10.',
        show: [lev(N('x'), T('1000', 'x'), '· x   (x &gt; 0)'), lev(K('x', 3), '1000', '∛'), lev('x', '10 cm')] },
      { say: 'A magasság 500 per x négyzet, vagyis 500 per 100, az 5.', show: lev('m', `${T('500', N('10'))} = 5 cm`) },
      { say: 'Ellenőrzés: a térfogat 10-szer 10-szer 5, az 500. A felszín 100 plusz 4-szer 50, az 300.', show: ELL('V = 10 · 10 · 5 = 500 ✓,   F = 100 + 4 · 50 = 300 ✓') },
      { say: 'A legkisebb felszín 300 négyzetcentiméter, a 10-szer 10-es alapú, 5 centiméter magas doboznál. Érdekes: a magasság az alapél fele.', show: valasz('10 cm × 10 cm × 5 cm,   F<sub>min</sub> = <b>300 cm²</b>') },
      { say: 'A tipikus hiba: két tagra írják fel a közepeket. Akkor x négyzet plusz 2000 per x legalább 2-szer gyök 2000x jön ki, és abban benne maradt az x. Ez nem állandó korlát!',
        show: sor('red', '✗', `${N('x')} + ${T('2000', 'x')} ≥ 2√(2000x):   ebben marad x, nem állandó korlát!`) },
      { say: 'És mindig nézd meg, nyitott-e a doboz! Zárt doboznál a felszínben kétszer x négyzet állna, és más méret jönne ki.', show: jegyzet('Felül nyitott: <b>egy</b> alaplap. Zárt doboznál 2x² + …, és más a megoldás.') },
    ] },
    // 20
    { kicker: '8. feladat', title: 'Hat szám, két közép', steps: [
      { say: 'Az utolsó feladat 2022 októberéből való, 9 pontért. Az A, B, C, D, E és F nem negatív számokról tudjuk: A egyenlő 6, D egyenlő 8. B az A és a C számtani közepe. F a D és az E mértani közepe. F 1-gyel nagyobb B-nél. E 2-vel nagyobb C-nél. Határozd meg az ismeretlen számokat! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(8, 3, '2022. október · emelt, II. rész, 5. b)', 9, 'Az A, B, C, D, E és F <b>nemnegatív</b> számokról a következőket tudjuk:\n(1) A = 6 és D = 8;   (2) B számtani közepe A-nak és C-nek;   (3) F mértani közepe D-nek és E-nek;\n(4) F 1-gyel nagyobb B-nél;   (5) E 2-vel nagyobb C-nél.\nHatározza meg az ismeretlen számok értékét!')), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Mindent C-vel fejezünk ki. A (2) szerint B egyenlő 6 plusz C per 2. Az (5) szerint E egyenlő C plusz 2.', show: [lev('B', T('6 + C', '2'), '(2)'), lev('E', 'C + 2', '(5)')] },
      { say: 'A (3) szerint F a 8 és az E mértani közepe: gyök alatt 8-szor C plusz 2.',
        show: lev('F', '√(D · E) = √(8(C + 2))', '(3)') },
      { say: 'A (4) szerint F egyenlő B plusz 1. Beírjuk a két kifejezést. A jobb oldal 6 plusz C per 2, plusz 1, vagyis 8 plusz C per 2.',
        show: [lev('F', 'B + 1', '(4)', { uj: true }), lev('√(8(C + 2))', `${T('6 + C', '2')} + 1 = ${T('8 + C', '2')}`)] },
    ] },
    // 21
    { kicker: '8. feladat', title: '8. megoldás: a gyökös egyenlet', steps: [
      { say: 'Mindkét oldal nem negatív, ezért négyzetre emelhetünk: 8-szor C plusz 2 egyenlő 8 plusz C a négyzeten, per 4.',
        show: [lev('√(8(C + 2))', T('8 + C', '2'), 'négyzetre emelés'), lev('8(C + 2)', T(N('(8 + C)'), '4'), '· 4')] },
      { say: 'Szorzunk 4-gyel: 32-szer C plusz 2 egyenlő 8 plusz C a négyzeten. Kibontva: 32C plusz 64 egyenlő 64 plusz 16C plusz C négyzet. Kivonunk 32C-t és 64-et: nulla egyenlő C négyzet mínusz 16C.',
        show: [lev('32(C + 2)', N('(8 + C)'), 'zárójelbontás'), lev('32C + 64', `64 + 16C + ${N('C')}`, '− 32C − 64'), lev('0', `${N('C')} − 16C`, 'kiemelés')] },
      { say: 'Kiemelve: nulla egyenlő C-szer C mínusz 16. Egy szorzat akkor nulla, ha valamelyik tényezője nulla: C egyenlő 0, vagy C egyenlő 16.', show: [lev('0', 'C(C − 16)', 'valamelyik tényező 0'), lev('C<sub>1</sub>', '0'), lev('C<sub>2</sub>', '16')] },
    ] },
    // 22
    { kicker: '8. feladat', title: '8. megoldás: a két számnégyes', steps: [
      { say: 'Ha C egyenlő 0: B egyenlő 3, E egyenlő 2, F egyenlő 4. Ha C egyenlő 16: B egyenlő 11, E egyenlő 18, F egyenlő 12.',
        show: valasz('C = 0:   B = 3,  E = 2,  F = 4            C = 16:   B = 11,  E = 18,  F = 12') },
      { say: 'Ellenőrzés: gyök 8-szor 2 az 4, ez 1-gyel több a 3-nál. Gyök 8-szor 18, az gyök 144, vagyis 12, ez 1-gyel több a 11-nél. Mindkettő jó!', show: ELL('√(8 · 2) = 4 = 3 + 1 ✓      √(8 · 18) = 12 = 11 + 1 ✓') },
      { say: 'Ez 9 pont: B, E és F kifejezése 1-1, az egyenlet 1, a négyzetre emelés 1, a rendezés 1, a gyökök 1, és a két számnégyes 1-1.',
        show: pontok('B 1 + E 1 + F 1 + egyenlet 1 + négyzetre emelés 1 + rendezés 1 + C = 0; 16: 1 + 1. eset 1 + 2. eset 1') },
      { say: 'A tipikus hiba: a C egyenlő 0 megoldást elvetik. De a számok nemnegatívak, a 0 is megengedett, és minden feltétel teljesül!', show: jegyzet('A C = 0 is jó: a feladat <b>nemnegatív</b> számokról szól!') },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Mire figyelj? – és a házi kihívás', steps: [
      { say: 'Nézzük, mit tanultunk! Ha két közép adott, abból megkapod a két szám összegét és szorzatát, és jöhet a másodfokú egyenlet. Jó tudni: a számtani és a harmonikus közép szorzata a mértani közép négyzete.',
        show: sor('blue', '1', 'A és H adott ⟶ a + b és ab ⟶ másodfokú egyenlet;      A · H = G²') },
      { say: 'Szélsőértéknél a három lépés: pozitív tagok, állandó korlát, megvalósuló egyenlőség. Ha kell, bonts szét.', show: sor('green', '2', 'szélsőérték: pozitív · állandó · egyenlőség;   szétbontás, ha marad x') },
      { say: 'Paraméternél nézd meg, lehet-e nulla a főegyüttható, és figyelj a határesetre: két különböző gyöknél a diszkrimináns szigorúan pozitív.', show: sor('amber', '3', 'paraméter: a = 0?   „két különböző” ⟶ D &gt; 0') },
      { say: 'További gyakorlásnak: a 2020. májusi 4. c), egy paraméteres másodfokú egyenlet, a 6.3-as emelt feladatmegoldóban van. A 2024. októberi 1. a) és b), egy állítás a számtani középről, az 1.3-asban.', show: jegyzet('További gyakorlás: 2020. május 4. c) – 6.3 emelt FM;   2024. október 1. a), b) – 1.3 emelt FM') },
      { say: 'Ügyes voltál: hét emelt szintű érettségi feladat, 39 pont! Jöjjön a házi kihívás: mely pozitív a számokra igaz, hogy minden pozitív x-re x plusz a per x legalább 6?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Mely a &gt; 0 számokra igaz, hogy <b>minden</b> x &gt; 0 esetén\nx + ${T('a', 'x')} ≥ 6 ?` } },
      { say: 'Segítség: mennyi az x plusz a per x legkisebb értéke? Ezzel a közepek és a paraméter is a zsebedben van. Szia!', show: eredmeny('Tipp: a legkisebb érték 2√a. Szia! 💪') },
    ] },
  ],
};
