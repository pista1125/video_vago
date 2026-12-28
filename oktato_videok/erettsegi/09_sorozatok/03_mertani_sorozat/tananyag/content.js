// Érettségi · 9. Sorozatok · 9.3 Mértani sorozat · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/09-sorozatok/03-mertani-sorozat (theory.tsx, examples.tsx)
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// A pénzügyi (kamatos kamat, megtakarítás, hitel) feladatokat a 7.3 és a 7.4 videó dolgozza fel: itt csak visszautalás.
// Ábrák: ../abrak93.js (szalag, sakktábla), a grafikon: ../../../08_fuggvenyek/grafikon.js.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../../08_fuggvenyek/grafikon');
const M = require('../abrak93');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (x, k) => `${x}<sup>${k}</sup>`;
const a = (i) => `a<sub>${i}</sub>`;
const S = (i) => `S<sub>${i}</sub>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);

// a hányados és a sorozat viselkedése: q = 2 (kék), q = 1/2 (lila), q = −2 (piros) – csak pontok
const pt = (k, x, y, szin) => ({ k, x, y, szin });
const VISELK = G.koord({ from: 0, to: 5, lo: -9, hi: 9, w: 640, h: 540, racs: false, lepesY: 2, xnev: 'n', ynev: 'aₙ',
  pontok: [pt('n1', 1, 1, 'kek'), pt('n2', 2, 2, 'kek'), pt('n3', 3, 4, 'kek'), pt('n4', 4, 8, 'kek'),
    pt('f1', 1, 8, 'lila'), pt('f2', 2, 4, 'lila'), pt('f3', 3, 2, 'lila'), pt('f4', 4, 1, 'lila'),
    pt('v1', 1, 1, 'piros'), pt('v2', 2, -2, 'piros'), pt('v3', 3, 4, 'piros'), pt('v4', 4, -8, 'piros')] });

module.exports = {
  id: 'erettsegi_9_3_mertani_sorozat',
  course: 'Érettségi · 9. Sorozatok',
  lesson: 'Mértani sorozat',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a mértani sorozatról lesz szó.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! A legenda szerint a sakk feltalálója ezt kérte jutalmul: az első mezőre egy búzaszemet, a másodikra kettőt, és minden mezőre kétszer annyit, mint az előzőre. Hány szem van összesen a 64 mezőn?',
      show: [{ t: 'emojik', e: ['♟️', '🌾'], at: 0.1 }, { t: 'iras', text: '1 + 2 + 4 + 8 + … = ?', at: 0.55 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ezer? Egymillió? A válasz a videóban jön, és meg fogsz lepődni.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.6 }] },
    { say: 'Szó lesz a hányadosról, az n-edik tagról, arról, hogyan kapod meg a sorozatot két tagból, az első n tag összegéről, és arról, hányadik tag lépi át a határt.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A hányados', szo: 'hányadosa' },
        { html: 'Az n-edik tag', szo: 'n-edik' },
        { html: 'Két tagból a sorozat', szo: 'két tagból' },
        { html: 'Az első n tag összege', szo: 'összegéről' },
        { html: 'Hányadik tag?', szo: 'hányadik' }] } },
    { say: 'Füzetet, számológépet elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 9. Sorozatok · 9.3', title: 'Mértani sorozat', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A mértani sorozat szinte minden középszintű érettségin előjön: 2020 és 2026 között tizenhárom feladatsorból tizenkettőben.',
        show: kiemelt('blue', 'Szinte minden évben', '13 középszintű feladatsorból <b>12</b>-ben szerepelt (2020–2026).') },
      { say: 'Az első részben rövid feladat: két tagból a hányados és az első tag, egy távolabbi tag, vagy az első néhány tag összege. Ez 2–4 pont.',
        show: sor('green', '1', 'I. rész: hányados, első tag, n-edik tag, összeg – 2–4 pont') },
      { say: 'A második részben szöveges feladat: valami minden évben ugyanannyi százalékkal nő vagy csökken. Sokszor azt kérdezik, hányadik tag lépi át a határt; ehhez logaritmus kell.',
        show: sor('purple', '2', 'II. rész: százalékos növekedés, csökkenés, „hányadik tag?” – logaritmussal') },
      { say: 'A pénzügyi feladatokat, a kamatos kamatot, a megtakarítást és a hitelt a 7.3-as és a 7.4-es videó tanítja. Ma a sorozat oldaláról nézzük meg a dolgot.',
        show: sor('indigo', '3', 'kamatos kamat, megtakarítás, hitel: a 7.3 és a 7.4 videóban') },
      { say: 'A két leggyakoribb pontvesztés: rossz kitevő az n-edik tag képletében, és az elfelejtett negatív hányados. Ma mindkettőt elkerüljük.',
        show: jegyzet(`A leggyakoribb pontvesztés: ${H('q', 'n')} a ${H('q', 'n − 1')} helyett, és az elfelejtett negatív hányados.`) },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mi a mértani sorozat?', steps: [
      { say: 'Nézd ezt a sorozatot: 3, 6, 12, 24, 48. Mi a szabály?',
        show: telj(A.abra('sz', M.szalag(['3', '6', '12', '24', '48'], { d: '· 2' }), 'a 3, 6, 12, 24, 48 sorozat dobozokban')) },
      { say: 'Minden tagot úgy kapsz, hogy az előzőt megszorzod 2-vel. Ezt hívjuk mértani sorozatnak: a második tagtól kezdve minden tag az előző tag ugyanannyiszorosa. Ez a szorzó a hányados, más néven kvóciens, a jele q.',
        show: [cs('sz', { mutat: ['i0+i1+i2+i3'] }),
          kiemelt('blue', 'Mértani sorozat', `A 2. tagtól minden tag az előzőnek <b>q-szorosa</b>:   ${a('n + 1')} = ${a('n')} · q      (${a(1)} ≠ 0,  q ≠ 0)`)] },
      { say: 'Miért hányados? Mert két szomszédos tag hányadosa mindig q. 6 osztva 3-mal 2, 12 osztva 6-tal is 2.',
        show: sor('purple', 'q', `q = ${a('n + 1')} : ${a('n')}:      6 : 3 = 12 : 6 = 24 : 12 = 2`) },
      { say: 'A hányados lehet tört is, és negatív is. 81, 27, 9, 3: itt q egyharmad. 2, mínusz 6, 18, mínusz 54: itt q mínusz 3.',
        show: sor('green', '±', `81, 27, 9, 3, …   q = ${T(1, 3)}            2, −6, 18, −54, …   q = −3`) },
      { say: 'Az 1, 2, 4, 7 nem mértani sorozat. 2 osztva 1-gyel 2, 4 osztva 2-vel is 2, de 7 osztva 4-gyel már nem. A hányados nem állandó.',
        show: sor('red', '✗', '1, 2, 4, 7:   2 : 1 = 2,   4 : 2 = 2,   de 7 : 4 = 1,75   ⟶   nem mértani') },
      { say: 'Az első tag és a hányados sem lehet nulla. Akkor a második tagtól minden tag nulla lenne, és nullával nem lehet osztani.',
        show: jegyzet(`${a(1)} ≠ 0 és q ≠ 0: egy mértani sorozatnak egyik tagja sem lehet 0.`) },
    ] },
    // 4
    { kicker: 'Alapok', title: 'A hányados és a sorozat viselkedése', steps: [
      { say: 'Rajzoljuk fel a tagokat! Vízszintesen a sorszám, függőlegesen a tag értéke. Ha az első tag pozitív, és q nagyobb 1-nél, a sorozat egyre gyorsabban nő: 1, 2, 4, 8.',
        show: [{ ...A.abra('g', VISELK, 'a sorozatok tagjai pontokként'), bal: true, w: 640 }, cs('g', { mutat: ['n1+n2+n3+n4'] }), sor('blue', '1', '<b>q &gt; 1</b>:      1, 2, 4, 8, …   (q = 2):   nő')] },
      { say: 'Ha q 0 és 1 között van, minden tag kisebb az előzőnél: 8, 4, 2, 1. Ez a felére csökkenő sorozat.',
        show: [cs('g', { mutat: ['f1+f2+f3+f4'] }), sor('purple', '2', `<b>0 &lt; q &lt; 1</b>:      8, 4, 2, 1, …   (q = ${T(1, 2)}):   csökken`)] },
      { say: 'Ha q negatív, a tagok előjele váltakozik: 1, mínusz 2, 4, mínusz 8. Ez a sorozat se nem nő, se nem csökken: ugrál a nulla két oldalán.',
        show: [cs('g', { rejt: ['n1', 'n2', 'n3', 'n4', 'f1', 'f2', 'f3', 'f4'], mutat: ['v1+v2+v3+v4'] }), sor('red', '3', '<b>q &lt; 0</b>:      1, −2, 4, −8, …   (q = −2):   váltakozó előjel')] },
      { say: 'Ha q egyenlő 1, minden tag egyenlő: ez egy állandó sorozat.',
        show: sor('indigo', '4', '<b>q = 1</b>:      5, 5, 5, 5, …   állandó') },
      { say: 'Fontos: a grafikon különálló pontokból áll. Nem húzunk közéjük görbét, hiszen csak egész sorszámú tagok vannak.',
        show: jegyzet('A sorozat grafikonja <b>pontok</b>, nem folytonos görbe!') },
    ] },
    // 5
    { kicker: 'Képlet', title: 'Az n-edik tag képlete', steps: [
      { say: 'Hogyan kapod meg a 10. tagot anélkül, hogy mind a tízet kiszámolnád? Nézzük lépésenként!',
        show: telj(A.abra('nt', M.szalag(['a₁', 'a₁q', 'a₁q²', 'a₁q³', 'a₁q⁴'], { s: 160 }), 'a mértani sorozat első öt tagja a₁ és q segítségével')) },
      { say: 'A második tag a₁-szer q. A harmadikhoz még egyszer szorzunk q-val: a₁-szer q négyzet. A negyedik a₁-szer q köb.',
        show: cs('nt', { mutat: ['i0+i1+i2+i3'] }) },
      { say: 'Figyeld a kitevőt! A negyedik tagnál 3, mert az első tagtól a negyedikig 3 lépés van. Az n-edik tagig n mínusz 1 lépés, vagyis n mínusz 1 szorzás q-val.',
        show: [cs('nt', { mutat: ['k3'] }), sor('purple', '1', `${a(4)} = ${a(1)} · ${H('q', 3)}: 3 lépés      ${a('n')}-ig n − 1 lépés`)] },
      { say: 'Ez az n-edik tag képlete: a n egyenlő a₁-szer q az n mínusz egyediken.',
        show: eredmeny(`${a('n')} = ${a(1)} · ${H('q', 'n − 1')}`) },
      { say: 'Példa: az első tag 3, a hányados 2. A tizedik tag 3-szor 2 a kilencediken, az 3-szor 512, vagyis 1536.',
        show: sor('blue', '2', `${a(1)} = 3,  q = 2:      ${a(10)} = 3 · ${H(2, 9)} = 3 · 512 = 1536`) },
      { say: 'Ellenőrzés: a tagok 3, 6, 12, 24, 48, 96, 192, 384, 768, 1536. A tizedik valóban 1536.',
        show: ELL('3, 6, 12, 24, 48, 96, 192, 384, 768, <b>1536</b> ✓') },
      { say: 'Ha nem vagy biztos a kitevőben, nézd meg n egyenlő 1-re: q a nulladikon 1, így valóban az első tagot kapod.',
        show: jegyzet(`Kitevő-próba: n = 1 ⟶ ${a(1)} · ${H('q', 0)} = ${a(1)} ✓      (${H('q', 'n')} esetén nem jönne ki!)`) },
    ] },
    // 6
    { kicker: 'Két tagból', title: 'Két tagból az első tag és a hányados', steps: [
      { say: 'Gyakori érettségi feladat: egy mértani sorozat harmadik tagja 12, hatodik tagja 96. Mennyi az első tag és a hányados?',
        show: [telj(A.abra('kt', M.szalag(['12', '?', '?', '96'], { nev: ['a₃', 'a₄', 'a₅', 'a₆'], lent: [{ k: 'u', a: 0, b: 3, cimke: '· q³' }] }), 'a harmadik és a hatodik tag, köztük két ismeretlen tag')),
          sor('blue', '❓', `${a(3)} = 12,   ${a(6)} = 96:      ${a(1)} = ?,   q = ?`)] },
      { say: 'A harmadik tagtól a hatodikig három lépés van, mindegyik egy szorzás q-val. Tehát a hatodik tag a harmadik tag q köbszerese.',
        show: [cs('kt', { mutat: ['i0+i1+i2', 'u'] }), lev(a(6), `${a(3)} · ${H('q', 3)}`, '6 − 3 = 3 lépés', { tone: 'purple' })] },
    ] },
    // 7
    { kicker: 'Két tagból', title: 'Két tagból: a hányados és az első tag', steps: [
      { say: 'Beírom a két tagot: 96 egyenlő 12-szer q köb. Osztok 12-vel: 8 egyenlő q köb. Köbgyököt vonok: q egyenlő 2. Köbgyöknél csak egy valós megoldás van.',
        show: [lev('96', `12 · ${H('q', 3)}`, ': 12', { tone: 'purple' }), lev('8', H('q', 3), 'köbgyökvonás', { tone: 'purple' }), lev('2', 'q', null, { tone: 'purple' })] },
      { say: 'Az első tag: a harmadik tagtól kétszer lépünk vissza, vagyis kétszer osztunk 2-vel. 12 osztva 4-gyel az 3.',
        show: sor('green', '•', `${a(1)} = ${a(3)} : ${H('q', 2)} = 12 : 4 = 3`) },
      { say: 'Az első tag 3, a hányados 2.', show: valasz(`${a(1)} = <b>3</b>,   q = <b>2</b>`) },
      { say: 'Ellenőrzés: 3, 6, 12, 24, 48, 96. A harmadik tag 12, a hatodik 96.', show: ELL(`3, 6, <b>12</b>, 24, 48, <b>96</b>:   ${a(3)} = 12 ✓   ${a(6)} = 96 ✓`) },
    ] },
    // 8
    { kicker: 'Két tagból', title: 'Vigyázz: két hányados is lehet!', steps: [
      { say: 'Most a második tag 5, a negyedik 45. Két lépés van, tehát 45 egyenlő 5-ször q négyzet. Osztok 5-tel: 9 egyenlő q négyzet.',
        show: [lev(a(4), `${a(2)} · ${H('q', 2)}`, '4 − 2 = 2 lépés'), lev('45', `5 · ${H('q', 2)}`, ': 5'), lev('9', H('q', 2), '√   (két előjel: ±)')] },
      { say: 'Ennek két megoldása van: q egyenlő 3, és q egyenlő mínusz 3! Hiszen mínusz 3 négyzete is 9.',
        show: [lev('q<sub>1</sub>', '3'), lev('q<sub>2</sub>', '−3')] },
      { say: 'Ha q egyenlő 3, az első tag 5 osztva 3-mal, öt harmad. A sorozat: öt harmad, 5, 15, 45.',
        show: sor('green', '1', `q = 3:      ${a(1)} = ${T(5, 3)}      ${T(5, 3)}, 5, 15, 45, …`) },
      { say: 'Ha q egyenlő mínusz 3, az első tag mínusz öt harmad. A sorozat: mínusz öt harmad, 5, mínusz 15, 45. Ennek is 5 a második és 45 a negyedik tagja!',
        show: sor('purple', '2', `q = −3:      ${a(1)} = −${T(5, 3)}      −${T(5, 3)}, 5, −15, 45, …`) },
    ] },
    // 9
    { kicker: 'Két tagból', title: 'Két hányados: a válasz és a szabály', steps: [
      { say: 'Tehát két sorozat felel meg a feltételeknek, és mindkettőt meg kell adni.',
        show: valasz(`${a(1)} = ${T(5, 3)},  q = 3      <b>vagy</b>      ${a(1)} = −${T(5, 3)},  q = −3`) },
      { say: 'A szabály: ha q páros kitevőn áll, két hányados jön ki. Ha csak az egyiket írod le, pontot veszítesz. Páratlan kitevőnél csak egy van. Ha pedig a feladat azt mondja, hogy a sorozat pozitív tagú, csak a pozitív hányados marad.',
        show: kiemelt('amber', 'Páros kitevő ⟶ két hányados', `${H('q', 2)} = 9 ⟶ q = ±3      ${H('q', 4)} = 16 ⟶ q = ±2      de ${H('q', 3)} = 8 ⟶ csak q = 2`) },
    ] },
    // 10
    { kicker: 'Képlet', title: 'Az első n tag összege', steps: [
      { say: 'Ha sok tagot kell összeadni, ne egyenként add össze! Az első n tag összegére képlet van: S n egyenlő a₁-szer q az n-ediken mínusz 1, osztva q mínusz 1-gyel.',
        show: eredmeny(`${S('n')} = ${a(1)} · ${T(`${H('q', 'n')} − 1`, 'q − 1')}      (q ≠ 1)`) },
      { say: 'Honnan jön? Ha az összeget megszorzod q-val, minden tag eggyel arrébb csúszik, és a két összeg különbségéből szinte minden kiesik. A pontos levezetést az emelt szintű videóban nézzük meg.',
        show: sor('purple', '💡', `q · ${S('n')} − ${S('n')} = ${a(1)}${H('q', 'n')} − ${a(1)}      (a többi tag kiesik)`) },
      { say: 'Ha q egyenlő 1, a képlet nem használható, hiszen nullával osztanánk. Ilyenkor minden tag egyenlő, és az összeg egyszerűen n-szer a₁.',
        show: sor('amber', '!', `q = 1 esetén:   ${S('n')} = n · ${a(1)}`) },
      { say: 'Példa: a 3, 6, 12 sorozat első 8 tagjának összege. 3-szor 2 a nyolcadikon mínusz 1, osztva 2 mínusz 1-gyel: 3-szor 255, az 765.',
        show: sor('blue', '1', `3, 6, 12, …:      ${S(8)} = 3 · ${T(`${H(2, 8)} − 1`, '2 − 1')} = 3 · 255 = 765`) },
      { say: 'Ellenőrizd kis n-re! Az első három tag összege 3 plusz 6 plusz 12, az 21. A képlettel: 3-szor 2 a köbön mínusz 1, az 3-szor 7, szintén 21.',
        show: ELL(`${S(3)} = 3 + 6 + 12 = 21,      képlettel: 3 · (${H(2, 3)} − 1) = 21 ✓`) },
      { say: 'A képlet a függvénytáblázatban is megvan. A zárójelet ne hagyd el: a₁-szer, q az n-ediken mínusz 1, zárójelben!',
        show: jegyzet(`${a(1)} · (${H('q', 'n')} − 1), nem ${a(1)} · ${H('q', 'n')} − 1!`) },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a sakktábla', steps: [
      { say: 'És itt a videó eleji kérdés! A sakktábla első mezőjén 1 búzaszem van, a másodikon 2, a harmadikon 4, a negyediken 8.',
        show: [{ ...A.abra('sk', M.sakk(), 'sakktábla, az első mezőkön 1, 2, 4, 8 búzaszem'), bal: true, w: 520 }, cs('sk', { mutat: ['m0+m1+m2+m3'] }),
          sor('blue', '❓', `1 + 2 + 4 + 8 + … = ?`)] },
      { say: 'Ez egy mértani sorozat: az első tag 1, a hányados 2, és 64 tag van. Az utolsó mezőn 2 a hatvanharmadikon szem van.',
        show: [cs('sk', { mutat: ['m63'] }), sor('purple', '1', `${a(1)} = 1,  q = 2,  n = 64:      ${a(64)} = ${H(2, 63)}`)] },
      { say: 'Az összegképlettel: 1-szer 2 a hatvannegyediken mínusz 1, osztva 2 mínusz 1-gyel. Vagyis 2 a hatvannegyediken mínusz 1.',
        show: sor('purple', '2', `${S(64)} = 1 · ${T(`${H(2, 64)} − 1`, '2 − 1')} = ${H(2, 64)} − 1`) },
      { say: 'Ez körülbelül 1,8-szor 10 a tizenkilencediken: körülbelül 18 trillió, egy húszjegyű szám!',
        show: valasz(`${H(2, 64)} − 1 = 18 446 744 073 709 551 615 ≈ <b>1,8 · ${H(10, 19)}</b> szem`) },
      { say: 'Ha egy szem 0,05 gramm, ez körülbelül 920 milliárd tonna búza: a mai világtermés több mint ezerszerese. A király ezer év alatt sem tudta volna kifizetni!',
        show: jegyzet(`≈ 9,2 · ${H(10, 11)} tonna: a mai világtermés (≈ 8 · ${H(10, 8)} t/év) több mint 1000-szerese`) },
      { say: 'Érdekesség: az utolsó mezőn egymagában több szem van, mint az előző 63 mezőn együtt. Ott 2 a hatvanharmadikon, előtte összesen 2 a hatvanharmadikon mínusz 1.',
        show: sor('green', '★', `${a(64)} = ${H(2, 63)} &gt; ${S(63)} = ${H(2, 63)} − 1`) },
    ] },
    // 12
    { kicker: 'Szöveges feladat', title: 'Felére csökkenő sorozat: a teniszverseny', steps: [
      { say: 'Egy teniszversenyre 64 játékos nevez. Egyenes kieséses rendszerben játszanak: minden mérkőzés vesztese kiesik. Hány mérkőzést játszanak összesen?',
        show: kiemelt('blue', 'Példa', '64 játékos, egyenes kieséses verseny: minden mérkőzés vesztese kiesik. Hány mérkőzés lesz összesen?') },
      { say: 'Az első fordulóban 32 mérkőzés van, a másodikban 16, aztán 8, 4, 2, és végül a döntő. Minden fordulóban fele annyi mérkőzés: ez egy mértani sorozat, q egyenlő egyketted.',
        show: telj(A.abra('tn', M.szalag(['32', '16', '8', '4', '2', '1'], { d: '· ½', ivek: true, s: 130, g: 54 }), 'a fordulók mérkőzésszáma: 32, 16, 8, 4, 2, 1')) },
      { say: 'Hat forduló van, tehát az első 6 tag összege kell. Ha q kisebb 1-nél, kényelmesebb az összegképlet másik alakja: 1 mínusz q az n-ediken, osztva 1 mínusz q-val. Ugyanaz a képlet, csak a számlálót és a nevezőt is mínusz 1-gyel szoroztuk, így nincsenek benne negatív számok.',
        show: kiemelt('purple', 'Ha q < 1', `${S('n')} = ${a(1)} · ${T(`1 − ${H('q', 'n')}`, '1 − q')}      (ugyanaz, csak a számláló és a nevező −1-szerese)`) },
      { say: '32-szer, 1 mínusz egyketted a hatodikon, osztva 1 mínusz egyketteddel. A számláló 63 per 64, a nevező egyketted. 32-szer 63 per 64 az 31,5, és ezt osztjuk egyketteddel: 63.',
        show: sor('purple', '1', `${S(6)} = 32 · ${T(`1 − ${H('(1/2)', 6)}`, '1 − 1/2')} = 32 · ${T('63/64', '1/2')} = 63`) },
    ] },
    // 13
    { kicker: 'Szöveges feladat', title: 'A teniszverseny: az eredmény', steps: [
      { say: 'Összesen 63 mérkőzés lesz. Ellenőrzés: 32 plusz 16 plusz 8 plusz 4 plusz 2 plusz 1, az valóban 63.',
        show: [valasz('<b>63</b> mérkőzés'), ELL('32 + 16 + 8 + 4 + 2 + 1 = 63 ✓')] },
      { say: 'Van egy gyorsabb gondolat is: minden mérkőzésen pontosan egy játékos esik ki, és a győztesen kívül mind a 63-nak ki kell esnie.',
        show: sor('blue', '💡', 'mérkőzésenként 1 kieső, és 64 − 1 = 63 játékosnak kell kiesnie') },
      { say: 'Ismerős? Visszafelé olvasva ez 1 plusz 2 plusz 4 plusz 8 plusz 16 plusz 32: ugyanaz, mint a sakktábla első hat mezője. Az összeg 2 a hatodikon mínusz 1.',
        show: sor('green', '★', `1 + 2 + 4 + 8 + 16 + 32 = ${H(2, 6)} − 1 = 63      (mint a sakktáblán)`) },
      { say: 'Ha a sorrendet megfordítod, a hányados reciprokára változik, de az összeg ugyanaz marad. Válaszd azt az irányt, amelyikben könnyebb számolni!',
        show: jegyzet('Fordított sorrend: q helyett 1/q, az összeg ugyanaz. Válaszd a kényelmesebb irányt!') },
    ] },
    // 14
    { kicker: 'Szöveges feladat', title: 'Százalékos növekedés: a könyvtár', steps: [
      { say: 'Egy iskolai könyvtár e-könyveket kölcsönöz. Az első hónapban 200 kölcsönzés volt, és azóta minden hónapban 5 százalékkal több, mint az előző hónapban. Hány kölcsönzés volt a 12. hónapban, és hány összesen az első évben?',
        show: kiemelt('blue', 'Példa', 'Az 1. hónapban 200 kölcsönzés, utána minden hónapban <b>5%-kal több</b>, mint előtte. Hány volt a 12. hónapban, és hány összesen az első 12 hónapban?') },
      { say: 'Az 5 százalékos növekedés azt jelenti, hogy minden hónapban 1,05-szörösére nő. Ez a hányados: q egyenlő 1,05, és nem 0,05!',
        show: sor('purple', '1', `5%-kal több   ⟶   q = 1 + ${T(5, 100)} = <b>1,05</b>`) },
      { say: 'A 12. hónap a sorozat 12. tagja: 200-szor 1,05 a tizenegyediken, ez körülbelül 342.',
        show: sor('blue', '2', `${a(12)} = 200 · ${H('1,05', 11)} ≈ 342`) },
      { say: 'Az első év összesen: 200-szor, 1,05 a tizenkettediken mínusz 1, osztva 0,05-dal. Ez körülbelül 3183.',
        show: sor('blue', '3', `${S(12)} = 200 · ${T(`${H('1,05', 12)} − 1`, '1,05 − 1')} ≈ 3183`) },
      { say: 'A 12. hónapban körülbelül 342 kölcsönzés volt, az első évben összesen körülbelül 3183.',
        show: valasz(`12. hónap: <b>≈ 342</b>      az első évben: <b>≈ 3183</b> kölcsönzés`) },
      { say: 'Ellenőrzés becsléssel: havonta 200 és 342 között, az átlag nagyjából 265. 12-szer 265 körülbelül 3180. Stimmel!',
        show: ELL('12 hónap, havonta 200 és 342 között ⟶ kb. 12 · 265 ≈ 3180 ✓') },
      { say: 'Csökkenésnél ugyanígy: 5 százalékos csökkenésnél q egyenlő 0,95. A kamatos kamatot és a megtakarítást a 7.3-as és a 7.4-es videó részletezi.',
        show: jegyzet('5%-os csökkenés ⟶ q = 0,95.   Pénzügyi feladatok: a 7.3 és a 7.4 videóban.') },
    ] },
    // 15
    { kicker: 'Hányadik tag?', title: 'Hányadik tag? – logaritmussal', steps: [
      { say: 'Egy mértani sorozat első tagja 5, hányadosa 3. Hányadik az első olyan tag, amely nagyobb, mint egymillió?',
        show: sor('blue', '❓', `${a(1)} = 5,  q = 3:   melyik az első tag, amely nagyobb, mint 1 000 000?`) },
      { say: 'Felírjuk az n-edik tagot, és egyenlőtlenséget írunk: 5-ször 3 az n mínusz egyediken nagyobb, mint egymillió. Osztunk 5-tel: 3 az n mínusz egyediken nagyobb, mint 200 ezer.',
        show: [lev(`5 · ${H(3, 'n − 1')}`, '1 000 000', ': 5', { jel: '&gt;', tone: 'purple' }), lev(H(3, 'n − 1'), '200 000', 'mindkét oldal lg-ja', { jel: '&gt;', tone: 'purple' })] },
      { say: 'Vesszük mindkét oldal tízes alapú logaritmusát. A tízes alapú logaritmus szigorúan növő, így a reláció megmarad. A kitevő szorzóként lejön.',
        show: [lev(`lg ${H(3, 'n − 1')}`, 'lg 200 000', 'hatvány logaritmusa', { jel: '&gt;', tone: 'purple' }), lev('(n − 1) · lg 3', 'lg 200 000', ': lg 3   (pozitív)', { jel: '&gt;', tone: 'purple' })] },
      { say: 'Osztunk lg 3-mal, ami pozitív: n mínusz 1 nagyobb, mint körülbelül 11,11. Hozzáadunk 1-et: n nagyobb, mint 12,11.',
        show: [lev('n − 1', `${T('lg 200 000', 'lg 3')} ≈ 11,11`, '+ 1', { jel: '&gt;', tone: 'purple' }), lev('n', '12,11', null, { jel: '&gt;', tone: 'purple' })] },
      { say: 'Az n egész szám, ezért a legkisebb jó érték a 13. Itt felfelé kerekítünk, nem a kerekítés szabályai szerint!',
        show: valasz('a <b>13.</b> tag') },
      { say: 'Ellenőrzés a két szomszédos taggal: a 12. tag 885 735, ez még kevesebb egymilliónál. A 13. tag 2 657 205, ez már több.',
        show: ELL(`${a(12)} = 5 · ${H(3, 11)} = 885 735 &lt; ${H(10, 6)},      ${a(13)} = 5 · ${H(3, 12)} = 2 657 205 &gt; ${H(10, 6)} ✓`) },
      { say: 'A logaritmusról a 4.3-as videóban tanultál. Ilyen feladat után mindig nézd meg a két szomszédos tagot!',
        show: jegyzet('A logaritmus: a 4.3 videóban. Az n mindig egész: kerekíts a feltétel szerint, és ellenőrizd a szomszédos tagokkal!') },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) Egy mértani sorozat első tagja 4, hányadosa mínusz 2. Mennyi a hatodik tag, és mennyi az első hat tag összege? b) Egy mértani sorozat harmadik tagja 20, ötödik tagja 80. Mennyi a hányados és az első tag? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `a)  Egy mértani sorozat első tagja 4, hányadosa −2. Mennyi ${a(6)} és ${S(6)}?\nb)  Egy mértani sorozat harmadik tagja 20, ötödik tagja 80. Mennyi q és ${a(1)}?` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a hatodik tag 4-szer mínusz 2 az ötödiken, vagyis 4-szer mínusz 32, az mínusz 128.',
        show: sor('blue', 'a', `${a(6)} = 4 · ${H('(−2)', 5)} = 4 · (−32) = −128`) },
      { say: 'Az összeg: 4-szer, mínusz 2 a hatodikon mínusz 1, osztva mínusz 2 mínusz 1-gyel. 4-szer 63 osztva mínusz 3-mal, az mínusz 84.',
        show: [lev(S(6), `4 · ${T(`${H('(−2)', 6)} − 1`, '−2 − 1')}`), lev('', `4 · ${T(63, '−3')} = −84`), ELL('4 − 8 + 16 − 32 + 64 − 128 = −84 ✓')] },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz! – b) megoldása', steps: [
      { say: 'A b) részben két lépés van: 80 egyenlő 20-szor q négyzet. Osztok 20-szal: 4 egyenlő q négyzet. Tehát q egyenlő 2 vagy mínusz 2.',
        show: [lev('80', `20 · ${H('q', 2)}`, ': 20', { tone: 'purple' }), lev('4', H('q', 2), '√   (két előjel: ±)', { tone: 'purple' }), lev('q<sub>1</sub>', '2', null, { tone: 'purple' }), lev('q<sub>2</sub>', '−2', null, { tone: 'purple' })] },
      { say: 'Az első tag: 20 egyenlő a₁-szer q négyzet, vagyis a₁-szer 4. Osztok 4-gyel: az első tag mindkét esetben 5.',
        show: [lev('20', `${a(1)} · 4`, ': 4', { uj: true, tone: 'purple' }), lev('5', a(1), null, { tone: 'purple' }), valasz(`a) ${a(6)} = <b>−128</b>, ${S(6)} = <b>−84</b>      b) q = <b>±2</b>, ${a(1)} = <b>5</b>`)] },
      { say: 'Az első tag itt mindkét esetben 5, de a két sorozat különböző: 5, 10, 20, 40, 80, és 5, mínusz 10, 20, mínusz 40, 80.',
        show: jegyzet('Két sorozat: 5, 10, 20, 40, 80, …   és   5, −10, 20, −40, 80, …') },
    ] },
    // 18
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: rossz kitevő. Az n-edik tagnál a kitevő n mínusz 1, nem n.',
        show: sor('red', '1', `${a('n')} = ${a(1)} · ${H('q', 'n − 1')},   nem ${a(1)} · ${H('q', 'n')}`) },
      { say: 'A második: csak a pozitív hányados. Páros kitevőnél a negatív is megoldás!',
        show: sor('red', '2', `${H('q', 2)} = 9   ⟶   q = 3 <b>és</b> q = −3`) },
      { say: 'A harmadik: 5 százalékos növekedésnél a hányados 1,05, nem 0,05. És a százalékokat nem adjuk össze: két év alatt nem 10 százalék a növekedés, hanem 1,05 a négyzeten.',
        show: sor('red', '3', `5%-os növekedés: q = 1,05;   két év alatt ${H('1,05', 2)} = 1,1025, nem 1,10`) },
      { say: 'A negyedik: n lefelé kerekítve. Ha n nagyobb, mint 12,11, akkor a válasz 13.',
        show: sor('red', '4', 'n &gt; 12,11   ⟶   n = 13, nem 12') },
      { say: 'Az ötödik: elmarad a zárójel az összegképletben, vagy q egyenlő 1-nél is a képletet használod.',
        show: sor('red', '5', `${a(1)} · (${H('q', 'n')} − 1) zárójellel;   q = 1 esetén ${S('n')} = n · ${a(1)}`) },
      { say: 'Mindegyiket elkapja egy egyszerű ellenőrzés: írd ki az első néhány tagot!',
        show: jegyzet('Ellenőrzés: írd ki az első néhány tagot, és nézd meg, stimmel-e!') },
    ] },
    // 19
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A mértani sorozatban minden tag az előző q-szorosa, és az n-edik tag a₁-szer q az n mínusz egyediken.',
        show: sor('blue', '1', `${a('n + 1')} = ${a('n')} · q      ${a('n')} = ${a(1)} · ${H('q', 'n − 1')}`) },
      { say: 'Az első n tag összege: a₁-szer, q az n-ediken mínusz 1, osztva q mínusz 1-gyel.',
        show: sor('purple', '2', `${S('n')} = ${a(1)} · ${T(`${H('q', 'n')} − 1`, 'q − 1')}   (q ≠ 1)`) },
      { say: 'Két tagból: a lépések száma a sorszámok különbsége. Páros kitevőnél két hányados is lehet.',
        show: sor('green', '3', `${a('m')} = ${a('k')} · ${H('q', 'm − k')};   páros kitevő ⟶ ±q`) },
      { say: 'Hányadik tag: egyenlőtlenség, logaritmus, és a végén felfelé kerekítünk egész számra.',
        show: sor('amber', '4', 'hányadik tag?   ⟶   egyenlőtlenség, lg, egész n, ellenőrzés') },
      { say: 'A következő videóban érettségi feladatokat oldunk meg. A végtelen sok tag összegéről, a végtelen mértani sorról pedig a 9.5-ös emelt videóban lesz szó. Ügyes voltál, szia!',
        show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
