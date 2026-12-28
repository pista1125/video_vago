// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.2 Egyenletrendszerek · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű érettségi feladatok (7 feladat, 46 pont), a pontozás a javítási-értékelési útmutatókból;
// egy saját gyakorló feladat (egyenes és parabola, paraméterrel) és a házi kihívás (gyakorló).
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 29.
const { sor, lev, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const MEGALL = { ...SZUNET().show, teljes: true, eltunik: true };   // a megoldásnál eltűnik
// levezetés: új rész (elválasztó), második szín
const UJ = { uj: true }, LI = { tone: 'purple' }, UL = { uj: true, tone: 'purple' };
// széles bal oldalú levezetés (minden sorban ugyanakkora bal hasáb, így az egyenlőségjelek egymás alatt maradnak)
const SZ = (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:580px;white-space:nowrap">${b}</span>`, j, muv, o);
const N = (x) => `${x}<sup>2</sup>`;
const R = (...L) => `<span style="display:inline-flex;align-items:center;vertical-align:middle"><span style="font-size:${L.length > 2 ? 2.7 : 1.9}em;line-height:1;margin-right:.1em">{</span><span style="display:inline-flex;flex-direction:column;line-height:1.15">${L.map((l) => `<span>${l}</span>`).join('')}</span></span>`;
const GY = 'Gyakorló feladat';

module.exports = {
  id: 'erettsegi_6_2_emelt_egyenletrendszerek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Egyenletrendszerek – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Ez az egyenletrendszerek emelt szintű feladatmegoldó videója. Hét igazi érettségi feladat jön, összesen 46 pont, és egy gyakorló feladat a végén.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy vízzel teli hordó 35 kilogramm. Ha a víz felét kiöntjük, 20 kilogramm marad. Mennyi az üres hordó tömege?',
      show: [{ t: 'iras', text: 'tele: 35 kg', at: 0.2 }, { t: 'iras', text: 'félig: 20 kg', at: 0.45 }, { t: 'jel', text: '?', at: 0.8 }] },
    { say: 'A választ a harmadik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz árak és részvények, átlagok, áfa, deriváltak, három ismeretlen, és egy parabola paraméterrel.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Árak, részvények', szo: 'részvények' }, { html: 'Átlagok, áfa', szo: 'átlagok' },
        { html: 'Három ismeretlen', szo: 'három' }, { html: 'Parabola paraméterrel', szo: 'paraméterrel' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6.2', title: 'Egyenletrendszerek – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Kék és zöld sorsjegyek', steps: [
      { say: 'Egy rendezvényen 5 kék és 3 zöld sorsjegy 6700 forint, 3 kék és 2 zöld sorsjegy 4200 forint. Mennyibe kerül egy kék, és mennyibe egy zöld sorsjegy? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(1, 1, '2022. október · 9. a)', 5, 'Egy jótékonysági rendezvényen sorsjegyeket árulnak. 5 kék és 3 zöld sorsjegy 6700 Ft-ba, 3 kék és 2 zöld sorsjegy 4200 Ft-ba kerül.\nMennyibe kerül külön-külön egy kék, illetve egy zöld sorsjegy?')), telj(SZUNET().show)] },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Legyen k a kék, z a zöld sorsjegy ára. 5k plusz 3z egyenlő 6700, és 3k plusz 2z egyenlő 4200. Az elsőt 2-vel, a másodikat 3-mal szorzom.', show: [lev('5k + 3z', '6700', '· 2      (k: kék, z: zöld, Ft)'), lev('3k + 2z', '4200', '· 3')] },
      { say: '10k plusz 6z egyenlő 13 400, és 9k plusz 6z egyenlő 12 600. Kivonom őket egymásból, a 6z-k kiesnek.', show: [lev('10k + 6z', '13 400', null, UL), lev('9k + 6z', '12 600', 'kivonás', LI)] },
      { say: 'k egyenlő 800.', show: lev('k', '800', null, UJ) },
      { say: 'A másodikból: 2400 meg 2z egyenlő 4200. Kivonok 2400-at: 2z egyenlő 1800, z egyenlő 900.', show: [lev('3 · 800 + 2z', '4200', '− 2400', UL), lev('2z', '1800', ': 2', LI), lev('z', '900', null, LI)] },
      { say: 'Ellenőrzés: 4000 meg 2700 az 6700, és 2400 meg 1800 az 4200.',
        show: sor('green', '✓', 'Ellenőrzés: 4000 + 2700 = 6700 ✓   2400 + 1800 = 4200 ✓') },
      { say: 'Egy kék sorsjegy 800, egy zöld 900 forint. Ez 5 pont. Figyelj: ha a mértékegység lemarad, az egy pontba kerül!',
        show: [valasz('kék sorsjegy <b>800 Ft</b>,   zöld sorsjegy <b>900 Ft</b>'), pontok('egyenletrendszer 1 + k = 800: 2 + z = 900: 1 + ellenőrzés 1;   mértékegység nélkül −1')] },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Részvénycsere', steps: [
      { say: 'Van egy részvénycsomagunk 6600 és 4800 forintos névértékű részvényekkel, összesen 131 400 forint. Ha a 4800-asok harmadát 6600-asra cserélnénk, a névértékek összege 140 400 forint lenne. Hány darab van az egyes fajtákból? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(2, 1, '2021. május · 3. a)', 6, 'Van egy részvénycsomagunk, amely 6600 Ft-os és 4800 Ft-os névértékű részvényeket tartalmaz. A részvényeink névértékének összege 131 400 Ft.\nHa a 4800 Ft-os névértékű részvényeink harmadát 6600 Ft-osra cserélnénk, akkor a névértékek összege 140 400 Ft-ra növekedne.\nHány darab részvényünk van az egyes fajtákból?')), MEGALL] },
      { say: 'Legyen x a 6600-as, y a 4800-as részvények száma. A csere után a 6600-asokból x plusz y harmad, a 4800-asokból y kétharmad darab lesz.',
        show: sor('blue', '•', `${R('6600x + 4800y = 131 400', '6600 · (x + y/3) + 4800 · 2y/3 = 140 400')}`) },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: kivonás', steps: [
      { say: 'A második egyenlettel kezdem. Felbontom a zárójelet: 6600-szor y harmad az 2200y, 4800-szor 2y harmad az 3200y.', show: [SZ('6600(x + y/3) + 4800 · 2y/3', '140 400', 'zárójelbontás'), SZ('6600x + 2200y + 3200y', '140 400', 'összevonás')] },
      { say: '6600x plusz 5400y egyenlő 140 400. Ebből kivonom az első egyenletet, a 6600x kiesik.', show: [SZ('6600x + 5400y', '140 400'), SZ('6600x + 4800y', '131 400', 'kivonás')] },
      { say: '600y egyenlő 9000. Osztok 600-zal: y egyenlő 15.', show: [SZ('600y', '9000', ': 600', UL), SZ('y', '15', null, LI)] },
      { say: 'Visszaírom az elsőbe: 4800-szor 15 az 72 ezer, ezt kivonom. 6600x egyenlő 59 400, x egyenlő 9.', show: [SZ('6600x + 4800 · 15', '131 400', '− 72 000', UJ), SZ('6600x', '59 400', ': 6600'), SZ('x', '9')] },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: ellenőrzés és válasz', steps: [
      { say: 'Ellenőrzés: 59 400 meg 72 ezer az 131 400. A csere után 14 darab 6600-as és 10 darab 4800-as: 92 400 meg 48 ezer, az 140 400.',
        show: sor('green', '✓', 'Ellenőrzés: 59 400 + 72 000 = 131 400 ✓   14 · 6600 + 10 · 4800 = 140 400 ✓') },
      { say: '9 darab 6600-as és 15 darab 4800-as részvényünk van. Ez 6 pont.', show: [valasz('<b>9 db</b> 6600 Ft-os és <b>15 db</b> 4800 Ft-os'), pontok('egyenletrendszer 2 + kivonás 1 + y 1 + x 1 + ellenőrzés 1')] },
      { say: 'Fejben is megy: minden csere 1800 forinttal növeli az értéket. 9000 per 1800, az 5 csere, és ez a 4800-asok harmada. Tehát 15 darab van.', show: jegyzet('Rövidebben: 9000 : 1800 = 5 csere = a 4800-asok harmada ⟶ 15 db.') },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Átlagéletkor és létszám', steps: [
      { say: 'Egy csoport tagjainak átlagéletkora 28 év. Az öt legidősebb átlaga 40 év, a többieké 25,6 év. Hány nő és hány férfi van a csoportban, ha másfélszer annyi nő van, mint férfi? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(3, 2, '2020. október · 2. a)', 7, 'Egy továbbképzésen részt vevő csoport tagjai életkorának átlaga 28 év. Az öt legidősebb résztvevő életkorának átlaga 40 év, a többieké 25,6 év.\nHány nő és hány férfi vesz részt a továbbképzésen, ha 1,5-szer annyi nő van a csoportban, mint férfi?')), telj(SZUNET().show)] },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: a létszám', steps: [
      { say: 'Átlagnál mindig az összeggel számolj! Legyen x a létszám. Az életkorok összege 28x. Az öt legidősebbé 5-ször 40, a többieké 25,6-szor x mínusz 5.',
        show: [sor('blue', '•', 'x: a csoport létszáma;      életkorok összege = átlag · létszám'), lev('28x', '5 · 40 + 25,6(x − 5)', 'zárójelbontás')] },
      { say: '5-ször 40 az 200, 25,6-szor 5 az 128. Összevonva a jobb oldal 25,6x plusz 72.', show: [lev('28x', '200 + 25,6x − 128', 'összevonás'), lev('28x', '25,6x + 72', '− 25,6x')] },
      { say: '2,4x egyenlő 72. Osztok 2,4-del: x egyenlő 30. A csoport 30 fős.', show: [lev('2,4x', '72', ': 2,4'), lev('x', '30')] },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás: a létszámból a rendszer', steps: [
      { say: 'Most jön a rendszer: n plusz f egyenlő 30, és n egyenlő 1,5f, mert másfélszer annyi nő van.', show: sor('blue', '•', `n: nők,   f: férfiak      ${R('n + f = 30', 'n = 1,5f')}`) },
      { say: 'Az n helyére beírom az 1,5f-et: 1,5f plusz f egyenlő 30, vagyis 2,5f egyenlő 30.', show: [lev('1,5f + f', '30', 'összevonás'), lev('2,5f', '30', ': 2,5')] },
      { say: 'Osztok 2,5-del: f egyenlő 12. Ebből n egyenlő 1,5-ször 12, az 18.', show: [lev('f', '12'), lev('n', '1,5 · 12 = 18', null, UL)] },
      { say: 'Ellenőrzés: a 30 fő életkorának összege 840. Az öt legidősebb nélkül 640, és 640 osztva 25-tel az 25,6. Stimmel.', show: sor('green', '✓', 'Ellenőrzés: 30 · 28 = 840,   840 − 200 = 640,   640 : 25 = 25,6 ✓') },
      { say: '12 férfi és 18 nő vesz részt a továbbképzésen. Ez 7 pont.', show: [valasz('<b>12 férfi</b> és <b>18 nő</b>'), pontok('életkorok összege kétféleképpen 3 + egyenlet 1 + 30 fő 1 + 12 és 18: 1 + ellenőrzés 1')] },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a hordó', steps: [
      { say: 'És itt a videó eleji kérdés! A teli hordó 35, a félig teli 20 kilogramm. Mennyi az üres hordó?', show: sor('blue', '❓', 'tele: 35 kg,   félig: 20 kg,   üresen: ?') },
      { say: 'Legyen h a hordó, v a víz tömege. h plusz v egyenlő 35, és h plusz fél v egyenlő 20. Az elsőből kivonom a másodikat.', show: [lev('h + v', '35', 'h: hordó,  v: víz (kg)'), lev(`h + ${tort('v', '2')}`, '20', 'kivonás')] },
      { say: 'Fél v egyenlő 15. Szorzok 2-vel: a víz 30 kilogramm.', show: [lev(tort('v', '2'), '15', '· 2', UL), lev('v', '30', null, LI)] },
      { say: 'Az első egyenletből: h plusz 30 egyenlő 35, a hordó 5 kilogramm.', show: [lev('h + 30', '35', '− 30', UJ), lev('h', '5')] },
      { say: 'Ellenőrzés: 5 meg 30 az 35, és 5 meg 15 az 20.', show: sor('green', '✓', 'Ellenőrzés: 5 + 30 = 35 ✓   5 + 15 = 20 ✓') },
      { say: 'Az üres hordó 5 kilogramm. A kiöntött 15 kilogramm a víz fele: ezt a különbségből azonnal látod.', show: valasz('Az üres hordó <b>5 kg</b>.') },
    ] },
    // 11
    { kicker: '4. feladat', title: 'Felcserélt áfakulcsok', steps: [
      { say: 'Egy étteremben az ételek nettó árához 4, az italokéhoz 30 százalék áfát adnak. Egy nap a program felcserélte a kulcsokat: a hibás számla 8710 forint volt, a helyes 7670. Mennyi volt az ételek és az italok helyes bruttó ára? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(4, 2, '2020. május · 8. a)', 7, 'Egy étteremben az ételek esetében 4%, az italok esetében 30% áfát adtak hozzá a nettó árhoz, és az így kapott bruttó árat kellett a vendégnek kifizetnie. A kísérlet első napján egy programhiba miatt a számlán éppen fordítva adták a nettó árakhoz az áfát: az ételek nettó árához 30%-ot, az italok nettó árához pedig 4%-ot számoltak hozzá. Egy család a hibás program miatt 8710 Ft-os számlát kapott. A hibát észrevették, így végül a helyes összeget, 7670 Ft-ot kellett kifizetniük.\nHány forint volt az elfogyasztott ételek, és hány forint volt az elfogyasztott italok helyes bruttó ára?')), MEGALL] },
      { say: 'A kulcs a jó ismeretlen választása! Legyen x az ételek, y az italok nettó ára. A hibás számlán 1,3x plusz 1,04y, a helyesen 1,04x plusz 1,3y.',
        show: sor('blue', '•', `x: ételek,  y: italok nettó ára (Ft)      ${R('1,3x + 1,04y = 8710', '1,04x + 1,3y = 7670')}`) },
      { say: 'Az együtthatók felcserélve szerepelnek. Ismerős? Ilyenkor összeadunk és kivonunk.', show: jegyzet('Felcserélt együtthatók ⟶ összeadás és kivonás!') },
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás: összeg és különbség', steps: [
      { say: 'Összeadom a két egyenletet: 1,3 meg 1,04 az 2,34, mindkét ismeretlennél.', show: [lev('1,3x + 1,04y', '8710'), lev('1,04x + 1,3y', '7670', 'összeadás')] },
      { say: '2,34x plusz 2,34y egyenlő 16 380. Osztok 2,34-dal: x plusz y egyenlő 7000.', show: [lev('2,34x + 2,34y', '16 380', ': 2,34', UL), lev('x + y', '7000', null, LI)] },
      { say: 'Most az elsőből kivonom a másodikat.', show: [lev('1,3x + 1,04y', '8710', null, UJ), lev('1,04x + 1,3y', '7670', 'kivonás')] },
      { say: '0,26x mínusz 0,26y egyenlő 1040. Osztok 0,26-dal: x mínusz y egyenlő 4000.', show: [lev('0,26x − 0,26y', '1040', ': 0,26', UL), lev('x − y', '4000', null, LI)] },
    ] },
    // 13
    { kicker: '4. feladat', title: '4. megoldás: a nettó árak', steps: [
      { say: 'Az összeg 7000, a különbség 4000. Ezt a kettőt is összeadom, az y kiesik.', show: [lev('x + y', '7000'), lev('x − y', '4000', 'összeadás')] },
      { say: '2x egyenlő 11 ezer, x egyenlő 5500.', show: [lev('2x', '11 000', ': 2', UL), lev('x', '5500', null, LI)] },
      { say: '5500 plusz y egyenlő 7000, tehát y egyenlő 1500. De ezek a nettó árak!', show: [lev('5500 + y', '7000', '− 5500', UJ), lev('y', '1500'), jegyzet('Ezek a <b>nettó</b> árak – a kérdés a helyes <b>bruttó</b> ár!')] },
    ] },
    // 14
    { kicker: '4. feladat', title: '4. megoldás: a bruttó árak', steps: [
      { say: 'A kérdés a helyes bruttó ár volt: az étel 5500-szor 1,04, az 5720, az ital 1500-szor 1,3, az 1950 forint.', show: [lev('étel', '5500 · 1,04 = 5720', '4% áfa'), lev('ital', '1500 · 1,3 = 1950', '30% áfa')] },
      { say: 'Ellenőrzés: 5720 meg 1950 az 7670, és a hibás számla 7150 meg 1560, az 8710.',
        show: sor('green', '✓', 'Ellenőrzés: 5720 + 1950 = 7670 ✓   7150 + 1560 = 8710 ✓') },
      { say: 'Az ételek helyes bruttó ára 5720, az italoké 1950 forint. Ez 7 pont.', show: [valasz('ételek <b>5720 Ft</b>,   italok <b>1950 Ft</b>'), pontok('egyenletrendszer 2 + megoldása 3 + bruttó árak 1 + ellenőrzés 1')] },
      { say: 'Ha a bruttó árakat választod ismeretlennek, a hibás számlán az étel bruttó ára osztva 1,04-dal, szorozva 1,3-del: ez 1,25x. Az is jó út, csak több a számolás.', show: jegyzet('Bruttó ismeretlennel: x : 1,04 · 1,3 = 1,25x – ez is jó, csak hosszabb.') },
    ] },
    // 15
    { kicker: '5. feladat', title: 'Függvény a deriváltakból', steps: [
      { say: 'A g x egyenlő px négyzet plusz qx plusz r másodfokú függvényről tudjuk: g egyben 1, a deriváltja egyben 2, a második deriváltja egyben 4. Határozd meg p-t, q-t és r-t! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(5, 2, '2023. október · 4. b)', 6, `A másodfokú g függvény értékét az x ∈ R helyen a g(x) = p${N('x')} + qx + r összefüggés adja meg (p, q, r ∈ R, p ≠ 0).\nHatározza meg p, q és r értékét úgy, hogy g(1) = 1, g′(1) = 2 és g″(1) = 4 teljesüljön!`)), MEGALL] },
      { say: 'Deriváljunk! g vessző x egyenlő 2px plusz q, és g két vessző x egyenlő 2p.', show: sor('blue', '1', 'g′(x) = 2px + q,      g″(x) = 2p') },
      { say: 'Írd be mindhárom feltételbe az 1-et. Három egyenlet, három ismeretlen, de lépcsős: alulról felfelé azonnal megoldható.',
        show: sor('purple', '2', `${R('p + q + r = 1', '2p + q = 2', '2p = 4')}`) },
    ] },
    // 16
    { kicker: '5. feladat', title: '5. megoldás: lépcsős rendszer', steps: [
      { say: 'Alulról indulok. Az utolsó egyenlet: 2p egyenlő 4, tehát p egyenlő 2.', show: [lev('2p', '4', ': 2'), lev('p', '2')] },
      { say: 'A középsőbe beírom: 2-szer 2 plusz q egyenlő 2. Kivonok 4-et: q egyenlő mínusz 2.', show: [lev('2 · 2 + q', '2', '− 4', UL), lev('q', '−2', null, LI)] },
      { say: 'A felső egyenlet: 2 mínusz 2 plusz r egyenlő 1. A 2 és a mínusz 2 kiesik: r egyenlő 1.', show: [lev('2 + (−2) + r', '1', 'összevonás', UJ), lev('r', '1')] },
      { say: 'Ellenőrzés: g egyben 2 mínusz 2 plusz 1, az 1. g vessző egyben 4 mínusz 2, az 2. g két vessző 4.', show: sor('green', '✓', `g(x) = 2${N('x')} − 2x + 1:   g(1) = 1 ✓   g′(1) = 2 ✓   g″(1) = 4 ✓`) },
      { say: 'p egyenlő 2, q mínusz 2, r egyenlő 1. Ez 6 pont.', show: [valasz('p = <b>2</b>,   q = <b>−2</b>,   r = <b>1</b>'), pontok('g′ 1 + g″ 1 + egyenletrendszer 2 + megoldás 2')] },
    ] },
    // 17
    { kicker: '6. feladat', title: 'Három pár cipő', steps: [
      { say: 'Három pár cipő novemberben összesen 45 ezer forint. Az akcióban a legolcsóbb 50, a második legolcsóbb 20 százalék kedvezménnyel kapható, így 37 ezer. Utána a legolcsóbb árát 30 százalékkal emelték, így 48 ezer. Mennyi volt a novemberi ár? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(6, 2, '2025. május · 1. a)', 7, 'Egy cipőboltban novemberben három pár cipő összesen 45 000 Ft-ba került. Egy karácsonyi akció keretében, ha valaki három pár cipőt egyszerre vásárolt, akkor a legolcsóbbat 50%, a második legolcsóbbat pedig 20% kedvezménnyel vehette meg (a legdrágább cipőre nem járt kedvezmény). Ebben az akcióban ugyanezért a három pár cipőért így összesen már csak 37 000 Ft-ot kellett fizetni.\nKarácsony elmúltával az akció véget ért, és a legolcsóbb cipő árát – a novemberi árához képest – 30%-kal megemelték, így a három pár cipő ekkor összesen 48 000 Ft-ba került.\nHatározza meg mindhárom pár cipő novemberi árát!')), MEGALL] },
      { say: 'Legyen x a legolcsóbb, y a középső, z a legdrágább cipő novemberi ára. A három helyzet három egyenlet.',
        show: sor('blue', '•', `x &lt; y &lt; z (Ft)      ${R('x + y + z = 45 000', '0,5x + 0,8y + z = 37 000', '1,3x + y + z = 48 000')}`) },
    ] },
    // 18
    { kicker: '6. feladat', title: '6. megoldás: három ismeretlen', steps: [
      { say: 'Nézd meg, melyik egyenletpár a legjobb! A harmadikból az elsőt kivonva az y és a z is kiesik.', show: [lev('1,3x + y + z', '48 000', '(3)'), lev('x + y + z', '45 000', '(1),   kivonás')] },
      { say: '0,3x egyenlő 3000. Osztok 0,3-del: x egyenlő 10 ezer.', show: [lev('0,3x', '3000', ': 0,3', UL), lev('x', '10 000', null, LI)] },
      { say: 'Az elsőből a másodikat kivonva a z esik ki: 0,5x plusz 0,2y egyenlő 8000.', show: [lev('x + y + z', '45 000', '(1)', UJ), lev('0,5x + 0,8y + z', '37 000', '(2),   kivonás'), lev('0,5x + 0,2y', '8000', 'x = 10 000')] },
      { say: 'Az x-et beírom: 5000 plusz 0,2y egyenlő 8000. 0,2y egyenlő 3000, y egyenlő 15 ezer.', show: [lev('5000 + 0,2y', '8000', '− 5000', UL), lev('0,2y', '3000', ': 0,2', LI), lev('y', '15 000', null, LI)] },
    ] },
    // 19
    { kicker: '6. feladat', title: '6. megoldás: a harmadik ár és a válasz', steps: [
      { say: 'Végül az első egyenletbe írom be a két árat. 10 ezer meg 15 ezer az 25 ezer, ezt kivonom: z egyenlő 20 ezer.', show: [SZ('10 000 + 15 000 + z', '45 000', '− 25 000'), SZ('z', '20 000')] },
      { say: 'Ellenőrzés: az akcióban 5000 meg 12 ezer meg 20 ezer, az 37 ezer. Az emelés után 13 ezer meg 15 ezer meg 20 ezer, az 48 ezer.', show: sor('green', '✓', 'Ellenőrzés: 5000 + 12 000 + 20 000 = 37 000 ✓   13 000 + 15 000 + 20 000 = 48 000 ✓') },
      { say: 'A három pár cipő novemberi ára 10 ezer, 15 ezer és 20 ezer forint. Ez 7 pont.', show: [valasz('<b>10 000 Ft</b>,   <b>15 000 Ft</b>   és   <b>20 000 Ft</b>'), pontok('egyenletrendszer 2 + x 1 + y 1 + z 1 + válasz 1 + ellenőrzés 1')] },
    ] },
    // 20
    { kicker: '7. feladat', title: 'Három palacsinta', steps: [
      { say: 'Lali 3 mogyorókrémes, 1 túrós és 2 fahéjas palacsintáért 1500, Pali 4 mogyorókrémes, 2 túrós és 1 fahéjasért 1740, Vali 1 mogyorókrémes, 2 túrós és 2 fahéjasért 1170 forintot fizetett. Mennyibe kerül egy-egy darab? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(7, 3, '2022. május · 5. a)', 8, 'Lali, Pali és Vali egy palacsintázóban ebédelnek. Lali 3 mogyorókrémes, 1 túrós és 2 fahéjas palacsintáért 1500 Ft-ot, Pali 4 mogyorókrémes, 2 túrós és 1 fahéjas palacsintáért 1740 Ft-ot, Vali pedig 1 mogyorókrémes, 2 túrós és 2 fahéjas palacsintáért 1170 Ft-ot fizetett.\nMennyibe kerül 1-1 darab a különböző fajta palacsintákból?')), MEGALL] },
      { say: 'Legyen m a mogyorókrémes, t a túrós, f a fahéjas palacsinta ára. Három ember, három egyenlet.',
        show: sor('blue', '•', `${R('3m + t + 2f = 1500', '4m + 2t + f = 1740', 'm + 2t + 2f = 1170')}      (1)  (2)  (3)`) },
    ] },
    // 21
    { kicker: '7. feladat', title: '7. megoldás: kiejtés két párból', steps: [
      { say: 'A második és a harmadik egyenletben is 2t van. Kivonom őket egymásból, a t kiesik.', show: [lev('4m + 2t + f', '1740', '(2)'), lev('m + 2t + 2f', '1170', '(3),   kivonás')] },
      { say: '3m mínusz f egyenlő 570. Hozzáadok f-et, kivonok 570-et: 3m mínusz 570 egyenlő f.', show: [lev('3m − f', '570', '+ f,   − 570'), lev('3m − 570', 'f')] },
      { say: 'Az első és a harmadik egyenletben 2f van. Ezeket is kivonom egymásból, az f esik ki.', show: [lev('3m + t + 2f', '1500', '(1)', UL), lev('m + 2t + 2f', '1170', '(3),   kivonás', LI)] },
      { say: '2m mínusz t egyenlő 330. Átrendezve: 2m mínusz 330 egyenlő t.', show: [lev('2m − t', '330', '+ t,   − 330', LI), lev('2m − 330', 't', null, LI)] },
    ] },
    // 22
    { kicker: '7. feladat', title: '7. megoldás: egy ismeretlen marad', steps: [
      { say: 'Most a t-t és az f-et is kifejeztük m-mel. Beírom őket a harmadik egyenletbe, zárójelben.', show: SZ('m + 2(2m − 330) + 2(3m − 570)', '1170', 'zárójelbontás') },
      { say: 'm plusz 4m mínusz 660 plusz 6m mínusz 1140 egyenlő 1170. Összevonok.', show: [SZ('m + 4m − 660 + 6m − 1140', '1170', 'összevonás'), SZ('11m − 1800', '1170', '+ 1800')] },
      { say: 'Hozzáadok 1800-at: 11m egyenlő 2970. Osztok 11-gyel: m egyenlő 270.', show: [SZ('11m', '2970', ': 11'), SZ('m', '270')] },
      { say: 'Ebből t egyenlő 540 mínusz 330, az 210, és f egyenlő 810 mínusz 570, az 240.', show: [SZ('t', '2 · 270 − 330 = 210', null, UL), SZ('f', '3 · 270 − 570 = 240', null, LI)] },
    ] },
    // 23
    { kicker: '7. feladat', title: '7. megoldás: ellenőrzés és válasz', steps: [
      { say: 'Ellenőrzés mindhárom emberre: 1500, 1740 és 1170 forint.', show: [sor('green', '✓', 'Lali:   810 + 210 + 480 = 1500 ✓'), sor('green', '✓', 'Pali:   1080 + 420 + 240 = 1740 ✓'), sor('green', '✓', 'Vali:   270 + 420 + 480 = 1170 ✓')] },
      { say: 'A mogyorókrémes 270, a túrós 210, a fahéjas 240 forint. Ez 8 pont.', show: [valasz('mogyorókrémes <b>270 Ft</b>,   túrós <b>210 Ft</b>,   fahéjas <b>240 Ft</b>'), pontok('egyenletrendszer 2 + két különbség 2 + kifejezés 1 + m, t, f 2 + ellenőrzés 1')] },
      { say: 'Itt két különböző ismeretlent ejtettünk ki, de mindkettőt ugyanazzal, az m-mel fejeztük ki. Így végül egy ismeretlen maradt. Ez is szabályos út!', show: jegyzet('Két ismeretlent kifejezni a harmadikkal: ugyanaz a cél, egy ismeretlen marad.') },
    ] },
    // 24
    { kicker: '8. feladat', title: 'Egyenes és parabola paraméterrel', steps: [
      { say: 'Az utolsó egy gyakorló feladat. Mely m valós számokra van az y egyenlő x négyzet plusz 1, y egyenlő mx egyenletrendszernek két, egy, illetve nulla megoldása? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(8, 3, GY, null, `Az m valós paraméter mely értékeire van az alábbi egyenletrendszernek két, egy, illetve nulla valós megoldása?\n${R(`y = ${N('x')} + 1`, 'y = mx')}\nHa pontosan egy megoldás van, add meg!`)), telj(SZUNET().show)] },
    ] },
    // 25
    { kicker: '8. feladat', title: '8. megoldás: a diszkrimináns', steps: [
      { say: 'Az y-okat egyenlővé téve: x négyzet plusz 1 egyenlő mx. Kivonok mx-et.', show: lev(`${N('x')} + 1`, 'mx', '− mx') },
      { say: 'x négyzet mínusz mx plusz 1 egyenlő 0. A megoldások száma ennek a gyökeinek a száma.', show: lev(`${N('x')} − mx + 1`, '0') },
      { say: 'A diszkrimináns: mínusz m a négyzeten, mínusz 4, vagyis m négyzet mínusz 4. Ez dönt mindenről.', show: [lev('D', `${N('(−m)')} − 4 · 1 · 1`, 'diszkrimináns', UL), lev('D', `${N('m')} − 4`, null, LI)] },
      { say: 'Hol nulla a diszkrimináns? m négyzet mínusz 4 egyenlő 0. Hozzáadok 4-et: m négyzet egyenlő 4.', show: [lev(`${N('m')} − 4`, '0', '+ 4', UJ), lev(N('m'), '4', '√,   két előjel!')] },
      { say: 'Tehát m egyenlő 2, vagy m egyenlő mínusz 2. Mindig két előjel van!', show: lev('m', '2   <b>vagy</b>   −2') },
    ] },
    // 26
    { kicker: '8. feladat', title: '8. megoldás: a diszkrimináns előjele', steps: [
      { say: 'Ha m négyzet nagyobb 4-nél, vagyis m nagyobb 2-nél vagy kisebb mínusz 2-nél, két megoldás van.', show: sor('green', '1', `D &gt; 0:   m &lt; −2  vagy  m &gt; 2   ⟶   2 megoldás`) },
      { say: 'Ha m mínusz 2 és 2 között van, a diszkrimináns negatív: nincs megoldás.', show: sor('red', '2', 'D &lt; 0:   −2 &lt; m &lt; 2   ⟶   nincs megoldás') },
      { say: 'Ha m egyenlő 2 vagy mínusz 2, a diszkrimináns nulla: pontosan egy megoldás van.', show: sor('amber', '3', 'D = 0:   m = 2  vagy  m = −2   ⟶   1 megoldás') },
    ] },
    // 27
    { kicker: '8. feladat', title: '8. megoldás: a két érintő', steps: [
      { say: 'Számoljuk ki az egyetlen megoldást is! Ha m egyenlő 2: x négyzet mínusz 2x plusz 1 egyenlő 0, ez x mínusz 1 a négyzeten.', show: [lev(`${N('x')} − 2x + 1`, '0', 'm = 2'), lev(N('(x − 1)'), '0', '√')] },
      { say: 'Tehát x egyenlő 1, és y egyenlő 2-szer 1, az 2.', show: [lev('x', '1'), lev('y', '2 · 1 = 2', 'y = mx')] },
      { say: 'Ha m egyenlő mínusz 2: x négyzet plusz 2x plusz 1 egyenlő 0, ez x plusz 1 a négyzeten.', show: [lev(`${N('x')} + 2x + 1`, '0', 'm = −2', UL), lev(N('(x + 1)'), '0', '√', LI)] },
      { say: 'x egyenlő mínusz 1, és y egyenlő mínusz 2-szer mínusz 1, az 2.', show: [lev('x', '−1', null, LI), lev('y', '(−2) · (−1) = 2', 'y = mx', LI)] },
      { say: 'Ellenőrzés a parabolán: 1 négyzet plusz 1 az 2, és mínusz 1 négyzet plusz 1 is 2.', show: sor('green', '✓', `Ellenőrzés: (1; 2): ${N('1')} + 1 = 2 ✓      (−1; 2): ${N('(−1)')} + 1 = 2 ✓`) },
      { say: 'Ezek az origón átmenő érintők: m egyenlő 2-nél és mínusz 2-nél az egyenes érinti a parabolát.',
        show: valasz('|m| &gt; 2: <b>2</b>;   m = ±2: <b>1</b> ((1; 2), ill. (−1; 2));   |m| &lt; 2: <b>0</b> megoldás') },
      { say: 'A tipikus hiba: a nulla diszkriminánsnál csak a pozitív m-et adják meg. A négyzetgyökvonásnál mindig két előjel van!', show: jegyzet(`${N('m')} = 4:   m = 2 <b>vagy</b> m = −2!`) },
    ] },
    // 28
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Emelt szinten az egyenletrendszer ritkán tiszta: a szövegből kell felírnod, gyakran százalékokkal.', show: sor('blue', '1', 'szöveg ⟶ rendszer: a százalék szorzó (20% kedvezmény: 0,8)') },
      { say: 'Válaszd okosan az ismeretleneket! Az áfás feladatban a nettó ár sokkal szebb egyenleteket adott.', show: sor('purple', '2', 'jó ismeretlen: nettó ár, létszám, egységár') },
      { say: 'Három ismeretlennél keresd a szerencsés párt, ahol egyszerre több ismeretlen is kiesik.', show: sor('amber', '3', '3 ismeretlen: keresd a legegyszerűbb különbséget') },
      { say: 'És a végén mindig arra válaszolj, amit kérdeztek: bruttó ár, darabszám, mértékegységgel. Az ellenőrzés a szövegben pontot ér.', show: sor('green', '4', 'válasz a kérdésre, mértékegységgel, ellenőrzés a szövegben') },
    ] },
    // 29
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hét emelt szintű érettségi feladat, 46 pont, és egy gyakorló feladat! Jöjjön a házi kihívás: mely b valós számokra érinti az y egyenlő x plusz b egyenes az x négyzet plusz y négyzet egyenlő 8 kört?',
        show: { ...feladat(0, 3, GY, null, `Mely b valós számokra érinti az   y = x + b   egyenes az   ${N('x')} + ${N('y')} = 8   egyenletű kört?\nAdd meg az érintési pontokat is!`), cim: '🏠 Házi kihívás' } },
      { say: 'Segítség: helyettesítsd be az egyenes egyenletét a körébe, és a kapott másodfokú egyenlet diszkriminánsa legyen nulla. Az eredmény: b egyenlő 4 vagy mínusz 4.',
        show: jegyzet('Tipp: 2x² + 2bx + b² − 8 = 0, D = 0.   Eredmény: b = ±4; érintési pontok (−2; 2) és (2; −2).') },
      { say: 'Ezzel az egyenletrendszerek emelt szinten is a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak az emelt szintű egyenletrendszerek! 💪') },
    ] },
  ],
};
