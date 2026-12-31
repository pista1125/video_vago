// Érettségi · 5. Algebrai kifejezések · 5.2 Nevezetes azonosságok, szorzattá alakítás · EMELT SZINTŰ FELADATMEGOLDÁS
// Egy hivatalos (OH) emelt szintű feladat (2020. október, 1. c), 6 pont; a pontozás a javítási-értékelési útmutató második megoldása alapján,
// teljes négyzetté alakítással), öt saját, emelt szintű gyakorló feladat és a házi kihívás. Az emelt tananyag példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 12.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, SZUNET, lev } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
// levezetés rögzített szélességű hasábokkal (így a hosszú soroknál is egymás alatt maradnak a jelek)
const HAS = (w, html) => `<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${html}</span>`;
const HX = (b, j, muv, o) => lev(HAS(240, b), HAS(820, j), muv, o);
const EGY = (b, j, muv, o) => lev(HAS(700, b), j, muv, { jel: '≥', ...o });
const LV = (b, j, muv, o) => lev(HAS(540, b), HAS(700, j), muv, o);
const N = (x) => `${x}<sup>2</sup>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;
const GY = 'Gyakorló feladat';

module.exports = {
  id: 'erettsegi_5_2_emelt_nevezetes_azonossagok_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 5. Algebrai kifejezések',
  lesson: 'Nevezetes azonosságok – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megnézted a nevezetes azonosságok emelt szintű eszközeit. Most feladatokon gyakorolunk: öt gyakorló feladat és egy igazi érettségi feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Melyik a nagyobb: 2026-szor 2024, vagy 2025 a négyzeten? Számológép nélkül!',
      show: [{ t: 'iras', text: '2026 · 2024', at: 0.25 }, { t: 'iras', text: 'vagy  2025² ?', at: 0.5 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A második feladat után megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz szorzattá alakítás, összeg és szorzat, oszthatóság, szélsőérték és egy egyenlőtlenség.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Szorzattá alakítás', szo: 'szorzattá' }, { html: 'Oszthatóság', szo: 'oszthatóság' },
        { html: 'Szélsőérték', szo: 'szélsőérték' }, { html: 'Egyenlőtlenség', szo: 'egyenlőtlenség' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 5.2', title: 'Nevezetes azonosságok – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Szorzattá alakítás', steps: [
      { say: 'Alakítsd szorzattá: 27x a köbön mínusz 8, és 2x a köbön mínusz 2x négyzet mínusz 18x plusz 18! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(1, 1, GY, null, `Alakítsd szorzattá a valós számok körében!      a)  27${K('x', 3)} − 8          b)  2${K('x', 3)} − 2${N('x')} − 18x + 18`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Az a) rész két köb különbsége: 3x a köbön mínusz 2 a köbön. Az első zárójel 3x mínusz 2, a második 9x négyzet plusz 6x plusz 4.', show: [LV(`<b>a)</b>   27${K('x', 3)} − 8`, `${K('(3x)', 3)} − ${K('2', 3)}`, 'két köb különbsége'), LV('', `<b>(3x − 2)(9${N('x')} + 6x + 4)</b>`)] },
      { say: 'A b) részben először kiemelem a 2-t. Aztán csoportosítok: x négyzet-szer x mínusz 1, mínusz 9-szer x mínusz 1.', show: [LV(`<b>b)</b>   2${K('x', 3)} − 2${N('x')} − 18x + 18`, `2(${K('x', 3)} − ${N('x')} − 9x + 9)`, 'csoportosítás', { uj: true }), LV('', `2[${N('x')}(x − 1) − 9(x − 1)]`, '(x − 1) kiemelése')] },
      { say: 'Kiemelem az x mínusz 1-et, és a maradék x négyzet mínusz 9 két négyzet különbsége: x mínusz 3-szor x plusz 3.', show: [LV('', `2(x − 1)(${N('x')} − 9)`, 'két négyzet különbsége'), LV('', '<b>2(x − 1)(x − 3)(x + 3)</b>')] },
      { say: 'Próba a b) részre x egyenlő 2-vel: a régi alak 16 mínusz 8 mínusz 36 plusz 18, az mínusz 10. Az új alak 2-szer 1-szer mínusz 1-szer 5, az is mínusz 10. A tipikus hiba az a) részben: a második zárójelbe 12x kerül 6x helyett. Ott nincs kétszeres szorzat, csak 3x-szer 2!',
        show: sor('green', '✓', `Próba: x = 2 → −10 = −10 ✓        <span style="color:#c77700">⚠ a)-ban ab áll, nem 2ab: 9${N('x')} + <b>6x</b> + 4</span>`) },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Összeg és szorzat', steps: [
      { say: 'Az x és az y valós számokra x plusz y egyenlő 4 és xy egyenlő 1. Mennyi az x négyzet plusz y négyzet, az x köb plusz y köb, és az x mínusz y abszolút értéke? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(2, 2, GY, null, `Az x és y valós számokra x + y = 4 és xy = 1. Számítsd ki:\na)  ${N('x')} + ${N('y')}      b)  ${K('x', 3)} + ${K('y', 3)}      c)  |x − y|`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Az a) rész: x plusz y a négyzeten, mínusz 2xy. 16 mínusz 2, az 14.', show: [LV(`<b>a)</b>   ${N('x')} + ${N('y')}`, `${N('(x + y)')} − 2xy`, 'behelyettesítés'), LV('', `${N('4')} − 2 · 1`), LV('', '<b>14</b>')] },
      { say: 'A b) rész: x plusz y a köbön, mínusz 3xy-szor x plusz y. 64 mínusz 12, az 52.', show: [LV(`<b>b)</b>   ${K('x', 3)} + ${K('y', 3)}`, `${K('(x + y)', 3)} − 3xy(x + y)`, 'behelyettesítés', { uj: true }), LV('', `${K('4', 3)} − 3 · 1 · 4`), LV('', '<b>52</b>')] },
    ] },
    // 4
    { kicker: '2. feladat', title: '2. megoldás: a különbség', steps: [
      { say: 'A c) részben a különbség négyzetéből indulunk: x plusz y a négyzeten mínusz 4xy, vagyis 16 mínusz 4, az 12.', show: [LV(`<b>c)</b>   ${N('(x − y)')}`, `${N('(x + y)')} − 4xy`, 'behelyettesítés'), LV(N('(x − y)'), `${N('4')} − 4 · 1`), LV(N('(x − y)'), '12', '√')] },
      { say: 'Mindkét oldalból gyököt vonunk: x mínusz y abszolút értéke gyök 12, vagyis 2 gyök 3.', show: [LV('|x − y|', '√12', '12 = 4 · 3'), LV('|x − y|', '<b>2√3</b>')] },
      { say: 'Az eredmények: 14, 52 és 2 gyök 3. Ellenőrzésnek: x és y a 2 plusz gyök 3 és a 2 mínusz gyök 3, ezekkel minden stimmel.', show: valasz('a) <b>14</b>      b) <b>52</b>      c) <b>2√3</b>') },
      { say: 'Ha a c) részben x mínusz y-t kérnék abszolút érték nélkül, két válasz lenne: plusz és mínusz 2 gyök 3. Ezért kérdeztük az abszolút értéket.', show: jegyzet('x − y = ±2√3: a négyzetgyökvonás előjelet veszít!') },
    ] },
    // 5
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Melyik a nagyobb: 2026-szor 2024, vagy 2025 a négyzeten?', show: sor('blue', '❓', `2026 · 2024   vagy   ${N('2025')} ?`) },
      { say: 'A 2026 és a 2024 a 2025 két oldalán van: 2025 plusz 1 és 2025 mínusz 1. Összeg szorozva különbséggel! Ez 2025 a négyzeten mínusz 1.', show: [LV('2026 · 2024', '(2025 + 1)(2025 − 1)', 'szorzás'), LV('', `${N('2025')} − 1`)] },
      { say: 'Tehát a szorzat pontosan eggyel kisebb, mint 2025 a négyzeten.', show: valasz(`${N('2025')} a nagyobb, pontosan <b>1</b>-gyel`) },
      { say: 'Általában is: két szám szorzata, ha az összegük adott, akkor a legnagyobb, ha egyenlők. Ez a számtani és mértani közép közti egyenlőtlenség egy esete.', show: jegyzet(`(n + 1)(n − 1) = ${N('n')} − 1 < ${N('n')}`) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Oszthatóság szorzattá alakítással', steps: [
      { say: 'Igazold, hogy n a köbön mínusz n minden egész n-re osztható 6-tal! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(3, 2, GY, null, `Igazold, hogy ${K('n', 3)} − n minden egész n esetén osztható 6-tal!`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Alakítsuk szorzattá! Kiemelem az n-et, és n négyzet mínusz 1 marad, ami két négyzet különbsége: n mínusz 1, szorozva n plusz 1-gyel.', show: [LV(`${K('n', 3)} − n`, `n(${N('n')} − 1)`, 'két négyzet különbsége'), LV('', '(n − 1) · n · (n + 1)')] },
      { say: 'Ez három egymást követő egész szám szorzata. Két egymást követő közül az egyik páros, tehát a szorzat osztható 2-vel.', show: sor('purple', '1', 'három egymást követő egész   ⟶   van köztük páros: osztható 2-vel') },
      { say: 'Három egymást követő közül pontosan az egyik osztható 3-mal. Tehát a szorzat 3-mal is osztható.', show: sor('purple', '2', 'van köztük 3-mal osztható: osztható 3-mal') },
      { say: 'A 2 és a 3 relatív prímek, ezért a szorzat osztható 6-tal. Ezt a mondatot ne hagyd ki!', show: valasz('2 | n<sup>3</sup> − n,   3 | n<sup>3</sup> − n,   (2; 3) = 1   ⟶   <b>6 | n<sup>3</sup> − n</b>') },
      { say: 'Próba: n egyenlő 5-nél 125 mínusz 5, az 120, ez osztható 6-tal. De a próba itt nem bizonyítás, csak ellenőrzés!', show: jegyzet('Néhány példa nem bizonyítás: a szorzattá alakítás a bizonyítás!') },
    ] },
    // 7
    { kicker: '4. feladat', title: 'Nagy szám oszthatósága', steps: [
      { say: 'Igazold, hogy 2 a harmincadikon mínusz 1 osztható 7-tel és 31-gyel is! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(4, 2, GY, null, `Igazold, hogy ${K(2, 30)} − 1 osztható 7-tel és 31-gyel is!`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'A 7 az 8 mínusz 1, a 8 pedig 2 a köbön. A 30 osztható 3-mal, ezért 2 a harmincadikon az 8 a tizediken. Az 1 pedig 1 a tizediken.', show: [LV(`${K(2, 30)} − 1`, `${K(`(${K(2, 3)})`, 10)} − 1`, `${K(2, 3)} = 8`), LV('', `${K(8, 10)} − ${K(1, 10)}`)] },
      { say: 'Az a az n-ediken mínusz b az n-ediken osztható a mínusz b-vel, vagyis 8 mínusz 1-gyel, 7-tel.', show: sor('green', '•', 'osztható 8 − 1 = <b>7</b>-tel') },
      { say: 'A 31 az 32 mínusz 1, a 32 pedig 2 az ötödiken. A 30 osztható 5-tel is: 2 a harmincadikon az 32 a hatodikon.', show: [LV(`${K(2, 30)} − 1`, `${K(`(${K(2, 5)})`, 6)} − 1`, `${K(2, 5)} = 32`), LV('', `${K(32, 6)} − ${K(1, 6)}`)] },
      { say: 'Ez osztható 32 mínusz 1-gyel, vagyis 31-gyel. Mindkét állítást igazoltuk.', show: valasz(`osztható 32 − 1 = <b>31</b>-gyel is:   ${K(2, 30)} − 1 osztható <b>7</b>-tel és <b>31</b>-gyel`) },
      { say: 'A kulcs: keresd meg, melyik 2-hatvány van eggyel a keresett osztó felett, és a kitevője osztója-e a 30-nak.', show: jegyzet('7 = 2³ − 1, 31 = 2⁵ − 1, és a 3 meg az 5 is osztója a 30-nak.') },
    ] },
    // 8
    { kicker: '5. feladat', title: 'Érettségi feladat: szélsőérték', steps: [
      { say: 'Most egy igazi emelt szintű érettségi feladat jön. Adott két függvény a nulla, 130 nyílt intervallumon: f x egyenlő 900 mínusz 0,25-ször x mínusz 60 a négyzeten, és g x egyenlő 6,4x. Add meg a h egyenlő f mínusz g függvény szélsőértékét: a típusát, helyét és értékét! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(5, 3, '2020. október · emelt szint, I. rész, 1. c)', 6, `Adott két függvény: f: ]0; 130[ → R; f(x) = 900 − 0,25${N('(x − 60)')}, illetve g: ]0; 130[ → R; g(x) = 6,4x.\nc) Adja meg a h: ]0; 130[ → R; h(x) = f(x) − g(x) függvény szélsőértékét (típusát, helyét és értékét)!`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Először írjuk fel h-t! Bontsuk ki a négyzetet: x négyzet mínusz 120x plusz 3600.', show: [HX('h(x)', `900 − 0,25${N('(x − 60)')} − 6,4x`, 'zárójelbontás'), HX('', `900 − 0,25(${N('x')} − 120x + 3600) − 6,4x`, 'beszorzás')] },
      { say: 'Szorozzunk be mínusz 0,25-tel: mínusz 0,25x négyzet, plusz 30x, mínusz 900. A 900-ak kiesnek.', show: HX('', `900 − 0,25${N('x')} + 30x − 900 − 6,4x`, 'összevonás') },
      { say: 'Összevonva: h x egyenlő mínusz 0,25x négyzet plusz 23,6x.', show: HX('', `<b>−0,25${N('x')} + 23,6x</b>`) },
    ] },
    // 9
    { kicker: '5. feladat', title: '5. megoldás: teljes négyzet', steps: [
      { say: 'Most teljes négyzetté alakítunk. Kiemelem a mínusz 0,25-öt: a zárójelben x négyzet mínusz 94,4x marad.', show: [HX('h(x)', `−0,25${N('x')} + 23,6x`, 'kiemelés'), HX('', `−0,25(${N('x')} − 94,4x)`, 'teljes négyzet')] },
      { say: 'A 94,4 fele 47,2. Az x mínusz 47,2 a négyzeten mínusz 47,2 négyzete, az 2227,84.', show: HX('', `−0,25[${N('(x − 47,2)')} − 2227,84]`, 'beszorzás') },
      { say: 'Beszorozva: mínusz 0,25-ször x mínusz 47,2 a négyzeten, plusz 556,96.', show: HX('', `<b>−0,25${N('(x − 47,2)')} + 556,96</b>`) },
      { say: 'Az első tag soha nem pozitív, és 0, ha x egyenlő 47,2. A 47,2 benne van a nulla, 130 intervallumban. Tehát a függvénynek maximuma van x egyenlő 47,2-nél, az értéke 556,96.',
        show: sor('green', '•', `−0,25${N('(x − 47,2)')} ≤ 0   ⟶   h(x) ≤ 556,96;      47,2 ∈ ]0; 130[`) },
      { say: 'A válasz: maximum, a helye 47,2, az értéke 556,96. Minimuma nincs, mert az intervallum nyílt.', show: valasz('<b>maximum</b>   helye: <b>x = 47,2</b>   értéke: <b>556,96</b>   (minimuma nincs)') },
      { say: 'A feladat 6 pont. Deriválással is megoldható, az útmutató azt is elfogadja. Vigyázz: ha zárt intervallumon vizsgálod, és minimumot is találsz, az egy pont levonás!',
        show: [telj(pontok('h(x) = −0,25x² + 23,6x: 1 + teljes négyzet: 1 + maximum: 1 + helye 47,2 (∈ ]0; 130[): 2 + értéke 556,96: 1')), telj(jegyzet('Nyílt intervallum: minimum nincs! (zárt intervallummal −1 pont)'))] },
    ] },
    // 10
    { kicker: '6. feladat', title: 'Egyenlőtlenség két változóval', steps: [
      { say: 'Igazold, hogy minden valós x-re és y-ra x négyzet plusz y négyzet plusz 5 legalább 4x plusz 2y! Mikor áll fenn egyenlőség? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(6, 3, GY, null, `Igazold, hogy minden valós x és y esetén\n${N('x')} + ${N('y')} + 5 ≥ 4x + 2y.      Mikor áll fenn egyenlőség?`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Rendezzük nullára! Mindkét oldalból kivonunk 4x-et és 2y-t: x négyzet mínusz 4x, plusz y négyzet mínusz 2y, plusz 5, legalább nulla.', show: [EGY(`${N('x')} + ${N('y')} + 5`, '4x + 2y', '− 4x − 2y'), EGY(`${N('x')} − 4x + ${N('y')} − 2y + 5`, '0', '5 = 4 + 1')] },
      { say: 'Az 5-öt szétosztom: 4 meg 1. Az x-es tagok a 4-gyel teljes négyzet, az y-osok az 1-gyel.', show: EGY(`(${N('x')} − 4x + 4) + (${N('y')} − 2y + 1)`, '0', 'teljes négyzetek') },
      { say: 'Ez x mínusz 2 a négyzeten plusz y mínusz 1 a négyzeten. Két négyzet összege sosem negatív. Ezzel igazoltuk.', show: [EGY(`${N('(x − 2)')} + ${N('(y − 1)')}`, '0'), sor('green', '✓', 'két négyzet összege sosem negatív, ezért minden x, y-ra igaz')] },
      { say: 'Egyenlőség akkor van, ha mindkét négyzet 0: x egyenlő 2 és y egyenlő 1.', show: valasz('egyenlőség: <b>x = 2</b> és <b>y = 1</b>') },
      { say: 'Az ilyen bizonyításnál az átalakítások ekvivalensek legyenek. Ha a kiinduló állításból indulsz, írd le: ez ekvivalens a négyzetes alakkal.', show: jegyzet('Ekvivalens átalakítások: az eredeti állítás ⟺ (x − 2)² + (y − 1)² ≥ 0') },
    ] },
    // 11
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Köböknél a második zárójel középső tagja ab, nem 2ab.', show: sor('blue', '1', `${K('a', 3)} ± ${K('b', 3)} = (a ± b)(${N('a')} ∓ ab + ${N('b')})`) },
      { say: 'Oszthatóságnál alakíts szorzattá, vagy használd, hogy a az n-ediken mínusz b az n-ediken osztható a mínusz b-vel. A példák nem bizonyítanak!', show: sor('purple', '2', `oszthatóság: szorzattá alakítás, ${K('a', 'n')} − ${K('b', 'n')} osztható (a − b)-vel`) },
      { say: 'Szélsőértéknél teljes négyzet, és mindig nézd meg, benne van-e a hely az értelmezési tartományban.', show: sor('green', '3', 'szélsőérték: teljes négyzet + a hely benne van az intervallumban?') },
      { say: 'Egyenlőtlenségnél rendezz nullára, és keress négyzetösszeget.', show: sor('amber', '4', 'egyenlőtlenség: nullára rendezés ⟶ négyzetek összege ≥ 0') },
    ] },
    // 12
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás: oldd meg a valós számpárok halmazán az x négyzet mínusz 4x plusz y négyzet plusz 6y plusz 13 egyenlő nulla egyenletet!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Oldd meg a valós számpárok halmazán!\n${N('x')} − 4x + ${N('y')} + 6y + 13 = 0` } },
      { say: 'Segítség: egy egyenlet, két ismeretlen, mégis egyetlen megoldás lesz. Szedd szét a 13-at két részre, ahogy a 6. feladatban!', show: jegyzet('Tipp: 13 = 4 + 9. Mikor 0 két négyzet összege?') },
      { say: 'Ezzel a nevezetes azonosságok emelt szinten is a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak az emelt szintű azonosságok! 💪') },
    ] },
  ],
};
