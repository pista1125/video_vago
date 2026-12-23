// Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek · 6.8 Közepek közötti egyenlőtlenségek, paraméteres feladatok · EMELT SZINTŰ FELADATMEGOLDÁS
// Hét hivatalos (OH) emelt szintű feladat (2024. május 6. c), 2024. október 1. c), 2021. május 5. a), 2026. május 5. c),
// 2026. október 6. d), 2021. október 9. a), 2022. október 5. b); összesen 39 pont), a pontozás a javítási-értékelési útmutatókból;
// egy saját, emelt szintű gyakorló feladat és a házi kihívás. Az emelt tananyag példáit nem ismétli.
// Már más videóban szerepel, ezért csak visszautalás: 2024. okt. 1. a), b) és 2026. okt. 6. a) (1.3 E FM), 2026. okt. 6. b), c) (3.1 E FM),
// 2020. máj. 4. c) (6.3 E FM), 2024. máj. 6. b) (6.1 E FM).
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET } = require('../../../../engine/elemek');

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
      { say: 'Az első feladat a 2024. májusi emelt érettségiről való, 2 pontért. Egy futós feladat végén volt. Írd a pontozott helyekre a számtani, a harmonikus és a mértani szót úgy, hogy igaz legyen az állítás! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(1, 1, '2024. május · emelt, II. rész, 6. c)', 2, 'Írja a következő mondatban a pontozott vonalakra a megadottak közül a megfelelő szavakat úgy, hogy az állítás igaz legyen: <b>számtani, harmonikus, mértani</b>.\n„Két különböző pozitív valós szám ………… közepe mindig nagyobb, mint a ………… közepe, de kisebb, mint a ………… közepe.”')), telj(SZUNET().show)] },
      { say: 'A mondatban egy közép két másik között van. A sorrend: harmonikus, mértani, számtani. Középen a mértani áll.', show: sor('blue', '1', 'H &lt; G &lt; A,   ha a két szám különböző') },
      { say: 'Tehát: a mértani közép nagyobb, mint a harmonikus, de kisebb, mint a számtani.', show: valasz('… <b>mértani</b> közepe mindig nagyobb, mint a <b>harmonikus</b> közepe, de kisebb, mint a <b>számtani</b> közepe.') },
      { say: 'Ellenőrzés az 1-gyel és a 9-cel: a harmonikus közepük 18 per 10, az 1,8. A mértani 3, a számtani 5. Stimmel a sorrend.', show: ELL('1 és 9 → H = 1,8 &lt; G = 3 &lt; A = 5 ✓') },
      { say: 'Ez 2 pont. Ha csak az egyik reláció helyes, 1 pont jár. A feladat b) része, az átlagsebesség, a 6.1-es emelt feladatmegoldóban volt.', show: pontok('2 pont; 1 pont jár, ha csak az egyik reláció helyes') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Harmonikus közép', steps: [
      { say: 'A második feladat 2024 októberéből való, 4 pontért. Határozd meg az x pozitív valós számot úgy, hogy a 7-nek és az x-nek a harmonikus közepe 10 legyen! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(2, 1, '2024. október · emelt, I. rész, 1. c)', 4, 'Határozza meg az x pozitív valós szám értékét úgy, hogy a 7-nek és az x-nek a <b>harmonikus közepe 10</b> legyen!')), telj(SZUNET().show)] },
      { say: 'Írjuk fel a harmonikus közepet: 2 per egy heted plusz egy per x. Ez legyen 10. A nevezőt közös nevezőre hozzuk, és a reciprokkal szorzunk: 14x per x plusz 7.',
        show: sor('blue', '1', `${T('2', `${T('1', '7')} + ${T('1', 'x')}`)} = 10   (x &gt; 0)   ⟹   ${T('14x', 'x + 7')} = 10`) },
      { say: 'Beszorzunk x plusz 7-tel, ez pozitív: 14x egyenlő 10x plusz 70. Ebből 4x egyenlő 70, x egyenlő 17,5.', show: sor('purple', '2', '14x = 10x + 70   ⟹   4x = 70   ⟹   x = 17,5') },
      { say: 'Ellenőrzés: 2-szer 7-szer 17,5 az 245, a 7 plusz 17,5 az 24,5. A hányadosuk 10.', show: ELL(`${T('2 · 7 · 17,5', '7 + 17,5')} = ${T('245', '24,5')} = 10 ✓`) },
      { say: 'Az x 17,5. Jó előre gondolni: a harmonikus közép a két szám között van, ezért az x biztosan 10-nél nagyobb.', show: valasz('x = <b>17,5</b>') },
      { say: 'Ez 4 pont: a harmonikus közép felírása 1, az egyszerűbb alak 1, a beszorzás 1, és az eredmény 1. A tipikus hiba: a harmonikus közép helyett a reciprokok számtani közepét írják fel.',
        show: pontok('egyenlet 1 + 14x : (x + 7) = 10: 1 + 14x = 10x + 70: 1 + x = 17,5: 1') },
    ] },
    // 4
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: két áremelés', steps: [
      { say: 'És itt a videó eleji kérdés! Az első bolt az árat 1,1-del, aztán 1,3-mal szorozza. Az eredmény 1,43-szoros ár.', show: sor('blue', '1', '1. bolt:   1,1 · 1,3 = 1,43') },
      { say: 'A második bolt kétszer 1,2-del szoroz: 1,44-szeres ár.', show: sor('purple', '2', `2. bolt:   ${N('1,2')} = 1,44`) },
      { say: 'A második bolt lesz drágább, egy kicsivel.', show: valasz('A második bolt (kétszer 20%) lesz a drágább: 1,44 &gt; 1,43') },
      { say: 'Miért? A két szorzó összege mindkét esetben 2,4. Adott összegnél a szorzat akkor a legnagyobb, ha a két tényező egyenlő. Ez a számtani–mértani egyenlőtlenség.',
        show: sor('green', '3', `√(1,1 · 1,3) &lt; ${T('1,1 + 1,3', '2')} = 1,2   ⟹   1,1 · 1,3 &lt; ${N('1,2')}`) },
      { say: 'Az átlagos növekedés tehát a szorzók mértani közepe, nem a számtani. Az 1,1 és 1,3 átlagosan kicsit kevesebb, mint 20 százalékos emelés.', show: jegyzet('Az átlagos növekedés a szorzók <b>mértani</b> közepe: √1,43 ≈ 1,196, vagyis kb. 19,6%.') },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Paraméter: két különböző gyök', steps: [
      { say: 'A harmadik feladat 2021 májusából való, 6 pontért. Határozd meg az m valós szám összes lehetséges értékét úgy, hogy az x négyzet mínusz 2x plusz 4 egyenlő mx egyenletnek pontosan két különböző valós gyöke legyen! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(3, 2, '2021. május · emelt, II. rész, 5. a)', 6, `Határozza meg az m valós szám összes lehetséges értékét úgy, hogy az alábbi kijelentés igaz legyen!\nAz ${N('x')} − 2x + 4 = mx egyenletnek <b>pontosan két különböző valós gyöke</b> van.`)), telj(SZUNET().show)] },
      { say: 'Rendezzük nullára! Az x-es tagokat összevonjuk: x négyzet mínusz 2 plusz m, szorozva x-szel, plusz 4. A főegyüttható 1, tehát ez mindig másodfokú. Nulla együttható esete itt nincs.',
        show: sor('blue', '1', `${N('x')} − (2 + m)x + 4 = 0      (a = 1 ≠ 0: mindig másodfokú)`) },
      { say: 'Két különböző valós gyök pontosan akkor van, ha a diszkrimináns pozitív. D egyenlő 2 plusz m a négyzeten, mínusz 16.', show: sor('blue', '2', `D = ${N('(2 + m)')} − 16 &gt; 0`) },
      { say: 'Kibontva: m négyzet plusz 4m mínusz 12 nagyobb, mint nulla. Ez egy másodfokú egyenlőtlenség m-re.', show: sor('purple', '3', `${N('m')} + 4m − 12 &gt; 0`) },
    ] },
    // 6
    { kicker: '3. feladat', title: '3. megoldás: a parabola és egy másik út', steps: [
      { say: 'Az m négyzet plusz 4m mínusz 12 egyenlő nulla gyökei mínusz 6 és 2. A parabola felfelé nyílik, ezért a gyökökön kívül pozitív.', show: sor('purple', '4', `${N('m')} + 4m − 12 = 0   ⟹   m = −6   vagy   m = 2;      felfelé nyíló parabola`) },
      { say: 'Ellenőrzés: m egyenlő 3-nál az egyenlet x négyzet mínusz 5x plusz 4 egyenlő 0, a gyökei 1 és 4, kettő. A határon, m egyenlő 2-nél viszont x mínusz 2 a négyzeten: csak egy gyök, tehát a 2 nem jó.',
        show: ELL(`m = 3 → ${N('x')} − 5x + 4 = 0: x = 1; 4 ✓      m = 2 → ${N('(x − 2)')} = 0: egy gyök ✗`) },
      { say: 'Tehát m kisebb, mint mínusz 6, vagy m nagyobb, mint 2.', show: valasz('m &lt; −6   vagy   m &gt; 2') },
      { say: 'Ez 6 pont: a feltétel, hogy D pozitív, 1; a rendezett egyenlet 1; a diszkrimináns 1; az egyenlőtlenség 1; a gyökök 1; és a válasz 1.',
        show: pontok('D &gt; 0 feltétel 1 + rendezés 1 + D 1 + egyenlőtlenség 1 + −6 és 2: 1 + m &lt; −6 vagy m &gt; 2: 1') },
      { say: 'Egy másik út a tananyag grafikus módszerével. Az x nem lehet 0, ezért oszthatunk x-szel: x plusz 4 per x egyenlő m plusz 2. A bal oldal pozitív x-re legalább 4, negatívra legfeljebb mínusz 4. Két megoldás akkor van, ha m plusz 2 abszolút értéke 4-nél nagyobb. Ugyanez jön ki!',
        show: jegyzet(`Másik út: x + ${T('4', 'x')} = m + 2,   |x + ${T('4', 'x')}| ≥ 4   ⟹   |m + 2| &gt; 4   ⟺   m &lt; −6 vagy m &gt; 2`) },
    ] },
    // 7
    { kicker: '4. feladat', title: 'Számtani és harmonikus közép adott', steps: [
      { say: 'A negyedik feladat 2026 májusából való, 7 pontért. Két pozitív szám számtani közepe 5, a harmonikus közepük 4,8. Határozd meg a két szám négyzetes közepét! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(4, 2, '2026. május · emelt, II. rész, 5. c)', 7, 'Két pozitív szám <b>számtani közepe 5</b>, a <b>harmonikus közepük</b> pedig <b>4,8</b>.\nHatározza meg a két szám négyzetes közepét!')), telj(SZUNET().show)] },
      { say: 'Legyen a két szám a és b. A számtani közép 5, tehát a plusz b egyenlő 10.', show: sor('blue', '1', `${T('a + b', '2')} = 5   ⟹   a + b = 10`) },
      { say: 'A harmonikus közép 2ab per a plusz b. A nevező 10, tehát 2ab per 10 egyenlő 4,8, vagyis ab egyenlő 24.', show: sor('blue', '2', `${T('2ab', 'a + b')} = 4,8   ⟹   ${T('2ab', '10')} = 4,8   ⟹   ab = 24`) },
      { say: 'Behelyettesítünk: b egyenlő 10 mínusz a, és a-szor 10 mínusz a egyenlő 24. Rendezve: a négyzet mínusz 10a plusz 24 egyenlő nulla.', show: sor('purple', '3', `b = 10 − a:   a(10 − a) = 24   ⟹   ${N('a')} − 10a + 24 = 0`) },
      { say: 'A gyökök 4 és 6. Tehát a két szám a 4 és a 6.', show: sor('purple', '4', 'a = 4, b = 6      vagy      a = 6, b = 4') },
    ] },
    // 8
    { kicker: '4. feladat', title: '4. megoldás: a négyzetes közép', steps: [
      { say: 'A négyzetes közép: gyök alatt 16 plusz 36 per 2, az gyök 26, kb. 5,1.', show: sor('green', '5', `Q = √${T(`${N('4')} + ${N('6')}`, '2')} = √26 ≈ 5,1`) },
      { say: 'Ellenőrzés: a 4 és a 6 számtani közepe 5. A harmonikus közepük 48 per 10, az 4,8. Mindkettő stimmel.', show: ELL(`A = 5 ✓,   H = ${T('2 · 4 · 6', '10')} = 4,8 ✓`) },
      { say: 'A négyzetes közép gyök 26, kb. 5,1. Nagyobb, mint a számtani, ahogy kell.', show: valasz('Q = <b>√26 ≈ 5,1</b>') },
      { say: 'Ez 7 pont: az egyenletrendszer felírása 2, b kifejezése 1, a behelyettesítés 1, az ab egyenlő 24 1, a két szám 1, és a négyzetes közép 1.',
        show: pontok('egyenletrendszer 2 + b = 10 − a: 1 + behelyettesítés 1 + a(10 − a) = 24: 1 + 4 és 6: 1 + √26: 1') },
      { say: 'Egy gyorsabb út: a két számot ki sem kell számolni! A négyzetösszeg a plusz b a négyzeten mínusz 2ab, vagyis 100 mínusz 48, az 52. A fele 26.',
        show: jegyzet(`Gyorsabban: ${N('a')} + ${N('b')} = ${N('(a + b)')} − 2ab = 100 − 48 = 52   ⟹   Q = √26`) },
    ] },
    // 9
    { kicker: '5. feladat', title: 'A két szám a közepeikből', steps: [
      { say: 'Az ötödik feladat 2026 októberéből való, 6 pontért. Két pozitív valós szám számtani közepe 9, a harmonikus közepük 6,75. Határozd meg ezt a két számot! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(5, 2, '2026. október · emelt, II. rész, 6. d)', 6, `Két pozitív valós szám <b>számtani közepe 9</b>, <b>harmonikus közepük</b> pedig <b>6,75</b>. Határozza meg ezt a két számot!\n(Az x és y pozitív számok harmonikus közepe írható így is: ${T('2xy', 'x + y')}.)`)), telj(SZUNET().show)] },
      { say: 'Az előző feladatból tudod az utat. A számtani közép 9, tehát x plusz y egyenlő 18. A harmonikus közép: 2xy per 18 egyenlő 6,75, ebből xy egyenlő 60,75.',
        show: sor('blue', '1', `x + y = 18,      ${T('2xy', '18')} = 6,75   ⟹   xy = 60,75`) },
      { say: 'Egy szép összefüggés: a számtani és a harmonikus közép szorzata éppen xy, a mértani közép négyzete. 9-szer 6,75 az 60,75.',
        show: sor('purple', '2', `A · H = ${T('x + y', '2')} · ${T('2xy', 'x + y')} = xy = ${N('G')}:      9 · 6,75 = 60,75`) },
      { say: 'Ha két szám összege 18 és szorzata 60,75, akkor ők a t négyzet mínusz 18t plusz 60,75 egyenlő nulla egyenlet gyökei. A diszkrimináns 324 mínusz 243, az 81, a gyöke 9.',
        show: sor('purple', '3', `${N('t')} − 18t + 60,75 = 0:   D = 324 − 243 = 81,   t = ${T('18 ± 9', '2')}`) },
      { say: 'A gyökök 13,5 és 4,5.', show: sor('green', '4', 't₁ = 13,5,      t₂ = 4,5') },
    ] },
    // 10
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
    // 11
    { kicker: '6. feladat', title: 'Összeolvasztott gyertyák', steps: [
      { say: 'A hatodik feladat 2021 októberéből való, 5 pontért. Két henger alakú gyertyánk van. Az egyik alapkörének sugara r, a másiké R, és mindkettő h magas. Összeolvasztjuk őket, és egy szintén h magas hengert öntünk belőlük. Igazold, hogy az új gyertya sugara legalább gyök 2rR! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(6, 2, '2021. október · emelt, II. rész, 9. a)', 5, 'Két forgáshenger alakú viaszgyertyánk van. Az egyik gyertya alapkörének sugara r, magassága h, a másik alapkörének sugara R, magassága szintén h. A két gyertyát összeolvasztjuk, majd a viaszból egy ugyancsak h magasságú, forgáshenger alakú gyertyát öntünk (r, h, R &gt; 0).\nIgazolja, hogy az így kapott gyertya alapkörének sugara legalább <b>√(2rR)</b>! (Az öntés során fellépő anyagveszteségtől eltekinthetünk.)')), telj(SZUNET().show)] },
      { say: 'A térfogatok összeadódnak. Az új gyertya térfogata r négyzet pí h plusz R négyzet pí h.', show: sor('blue', '1', `V = ${N('r')}πh + ${N('R')}πh = (${N('r')} + ${N('R')})πh`) },
      { say: 'Az új sugár legyen x. Az x négyzet pí h egyenlő ezzel, tehát x négyzet egyenlő r négyzet plusz R négyzet, x egyenlő gyök alatt r négyzet plusz R négyzet.', show: sor('blue', '2', `${N('x')}πh = (${N('r')} + ${N('R')})πh   ⟹   x = √(${N('r')} + ${N('R')})`) },
    ] },
    // 12
    { kicker: '6. feladat', title: '6. megoldás: a négyzetes és a mértani közép', steps: [
      { say: 'Bizonyítandó: gyök alatt r négyzet plusz R négyzet legalább gyök 2rR.', show: sor('purple', '3', `bizonyítandó:   √(${N('r')} + ${N('R')}) ≥ √(2rR)`) },
      { say: 'Osszunk mindkét oldalon gyök 2-vel! A bal oldalon az r és az R négyzetes közepe áll, a jobb oldalon a mértani közepük. A négyzetes közép mindig legalább akkora, mint a mértani: kész!',
        show: sor('green', '4', `√${T(`${N('r')} + ${N('R')}`, '2')} ≥ √(rR)      (Q ≥ G: igaz)`) },
      { say: 'Ha nem szeretnéd a közepeket idézni: emeld négyzetre mindkét oldalt, ez pozitív számoknál ekvivalens. Rendezve r mínusz R a négyzeten nagyobb vagy egyenlő nulla, ez mindig igaz.',
        show: sor('green', '5', `vagy:   ${N('r')} + ${N('R')} ≥ 2rR   ⟺   ${N('(r − R)')} ≥ 0:   igaz`) },
      { say: 'Az új sugár tehát valóban legalább gyök 2rR, és egyenlőség csak akkor van, ha a két gyertya sugara egyenlő.', show: valasz('x = √(r² + R²) ≥ √(2rR),   egyenlőség ⟺ r = R   ∎') },
      { say: 'Ez 5 pont: a térfogat 1, az új sugár 1, a bizonyítandó állítás 1, és a közepek közti egyenlőtlenség, vagy az r mínusz R a négyzeten 2.',
        show: pontok('V 1 + új sugár 1 + bizonyítandó 1 + Q ≥ G vagy (r − R)² ≥ 0: 2') },
      { say: 'A tipikus hiba: az új sugár r plusz R. Nem a sugarak adódnak össze, hanem a térfogatok!', show: jegyzet('Az új sugár nem r + R: a <b>térfogatok</b> adódnak össze.') },
    ] },
    // 13
    { kicker: '7. feladat', title: 'A legkevesebb anyag', steps: [
      { say: 'A hetedik egy gyakorló feladat. Egy felül nyitott, négyzet alapú téglatest alakú doboz térfogata 500 köbcentiméter. Milyen méretek esetén lesz a legkisebb a felszíne, vagyis a legkevesebb anyag kell hozzá? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(7, 3, GY, null, 'Egy <b>felül nyitott</b>, négyzet alapú, téglatest alakú doboz térfogata <b>500 cm³</b>.\nMilyen méretek esetén lesz a doboz felszíne (az elkészítéséhez szükséges anyag) a legkisebb? Mekkora ez a felszín?')), telj(SZUNET().show)] },
      { say: 'Legyen az alapél x, a magasság m. A térfogat x négyzet szer m egyenlő 500, ebből m egyenlő 500 per x négyzet.', show: sor('blue', '1', `${N('x')} · m = 500   ⟹   m = ${T('500', N('x'))}`) },
      { say: 'A felszín: az alap x négyzet, és négy oldallap, mindegyik x-szer m. Fedőlap nincs! Behelyettesítve: x négyzet plusz 2000 per x.', show: sor('blue', '2', `F = ${N('x')} + 4xm = ${N('x')} + ${T('2000', 'x')}      (x &gt; 0)`) },
      { say: 'Két taggal a szorzat 2000x lenne, abban marad x. Bontsuk a 2000 per x-et két egyenlő részre, és írjuk fel a három tagra a közepeket! A szorzat 1 millió, a köbgyöke 100.',
        show: sor('purple', '3', `F = ${N('x')} + ${T('1000', 'x')} + ${T('1000', 'x')} ≥ 3 · ∛(${N('x')} · ${T('1000', 'x')} · ${T('1000', 'x')}) = 3 · ∛${K('10', 6)} = 300`) },
    ] },
    // 14
    { kicker: '7. feladat', title: '7. megoldás: az egyenlőség esete', steps: [
      { say: 'Egyenlőség akkor van, ha a három tag egyenlő: x négyzet egyenlő 1000 per x. Ebből x a köbön 1000, x egyenlő 10. A magasság 500 per 100, az 5.',
        show: sor('green', '4', `${N('x')} = ${T('1000', 'x')}   ⟹   ${K('x', 3)} = 1000   ⟹   x = 10 cm,   m = ${T('500', '100')} = 5 cm`) },
      { say: 'Ellenőrzés: a térfogat 10-szer 10-szer 5, az 500. A felszín 100 plusz 4-szer 50, az 300.', show: ELL('V = 10 · 10 · 5 = 500 ✓,   F = 100 + 4 · 50 = 300 ✓') },
      { say: 'A legkisebb felszín 300 négyzetcentiméter, a 10-szer 10-es alapú, 5 centiméter magas doboznál. Érdekes: a magasság az alapél fele.', show: valasz('10 cm × 10 cm × 5 cm,   F<sub>min</sub> = <b>300 cm²</b>') },
      { say: 'A tipikus hiba: két tagra írják fel a közepeket. Akkor x négyzet plusz 2000 per x legalább 2-szer gyök 2000x jön ki, és abban benne maradt az x. Ez nem állandó korlát!',
        show: sor('red', '✗', `${N('x')} + ${T('2000', 'x')} ≥ 2√(2000x):   ebben marad x, nem állandó korlát!`) },
      { say: 'És mindig nézd meg, nyitott-e a doboz! Zárt doboznál a felszínben kétszer x négyzet állna, és más méret jönne ki.', show: jegyzet('Felül nyitott: <b>egy</b> alaplap. Zárt doboznál 2x² + …, és más a megoldás.') },
    ] },
    // 15
    { kicker: '8. feladat', title: 'Hat szám, két közép', steps: [
      { say: 'Az utolsó feladat 2022 októberéből való, 9 pontért. Az A, B, C, D, E és F nem negatív számokról tudjuk: A egyenlő 6, D egyenlő 8. B az A és a C számtani közepe. F a D és az E mértani közepe. F 1-gyel nagyobb B-nél. E 2-vel nagyobb C-nél. Határozd meg az ismeretlen számokat! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(8, 3, '2022. október · emelt, II. rész, 5. b)', 9, 'Az A, B, C, D, E és F <b>nemnegatív</b> számokról a következőket tudjuk:\n(1) A = 6 és D = 8;   (2) B számtani közepe A-nak és C-nek;   (3) F mértani közepe D-nek és E-nek;\n(4) F 1-gyel nagyobb B-nél;   (5) E 2-vel nagyobb C-nél.\nHatározza meg az ismeretlen számok értékét!')), telj(SZUNET().show)] },
      { say: 'Mindent C-vel fejezünk ki. A (2) szerint B egyenlő 6 plusz C per 2. Az (5) szerint E egyenlő C plusz 2.', show: sor('blue', '1', `B = ${T('6 + C', '2')},      E = C + 2`) },
      { say: 'A (3) szerint F a 8 és az E mértani közepe: gyök alatt 8-szor C plusz 2.', show: sor('blue', '2', 'F = √(D · E) = √(8(C + 2))') },
      { say: 'A (4) szerint F egyenlő B plusz 1. A jobb oldal 6 plusz C per 2, plusz 1, vagyis 8 plusz C per 2.', show: sor('purple', '3', `√(8(C + 2)) = ${T('6 + C', '2')} + 1 = ${T('8 + C', '2')}`) },
    ] },
    // 16
    { kicker: '8. feladat', title: '8. megoldás: két számnégyes', steps: [
      { say: 'Mindkét oldal nem negatív, ezért négyzetre emelhetünk. Néggyel szorozva: 32C plusz 64 egyenlő 64 plusz 16C plusz C négyzet. Rendezve C négyzet mínusz 16C egyenlő nulla.',
        show: sor('purple', '4', `8(C + 2) = ${T(`${N('(8 + C)')}`, '4')}   ⟹   32C + 64 = 64 + 16C + ${N('C')}   ⟹   ${N('C')} − 16C = 0`) },
      { say: 'Kiemelve C-szer C mínusz 16 egyenlő nulla: C egyenlő 0, vagy C egyenlő 16.', show: sor('purple', '5', 'C(C − 16) = 0   ⟹   C = 0   vagy   C = 16') },
      { say: 'Ha C egyenlő 0: B egyenlő 3, E egyenlő 2, F egyenlő 4. Ha C egyenlő 16: B egyenlő 11, E egyenlő 18, F egyenlő 12.',
        show: valasz('C = 0:   B = 3,  E = 2,  F = 4            C = 16:   B = 11,  E = 18,  F = 12') },
      { say: 'Ellenőrzés: gyök 8-szor 2 az 4, ez 1-gyel több a 3-nál. Gyök 8-szor 18, az gyök 144, vagyis 12, ez 1-gyel több a 11-nél. Mindkettő jó!', show: ELL('√(8 · 2) = 4 = 3 + 1 ✓      √(8 · 18) = 12 = 11 + 1 ✓') },
      { say: 'Ez 9 pont: B, E és F kifejezése 1-1, az egyenlet 1, a négyzetre emelés 1, a rendezés 1, a gyökök 1, és a két számnégyes 1-1.',
        show: pontok('B 1 + E 1 + F 1 + egyenlet 1 + négyzetre emelés 1 + rendezés 1 + C = 0; 16: 1 + 1. eset 1 + 2. eset 1') },
      { say: 'A tipikus hiba: a C egyenlő 0 megoldást elvetik. De a számok nemnegatívak, a 0 is megengedett, és minden feltétel teljesül!', show: jegyzet('A C = 0 is jó: a feladat <b>nemnegatív</b> számokról szól!') },
    ] },
    // 17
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
