// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.2 Egyenletrendszerek · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű érettségi feladatok (7 feladat, 46 pont), a pontozás a javítási-értékelési útmutatókból;
// egy saját gyakorló feladat (egyenes és parabola, paraméterrel) és a házi kihívás (gyakorló).
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, SZUNET } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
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
      { say: 'Egy rendezvényen 5 kék és 3 zöld sorsjegy 6700 forint, 3 kék és 2 zöld sorsjegy 4200 forint. Mennyibe kerül egy kék, és mennyibe egy zöld sorsjegy? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(1, 1, '2022. október · 9. a)', 5, 'Egy jótékonysági rendezvényen sorsjegyeket árulnak. 5 kék és 3 zöld sorsjegy 6700 Ft-ba, 3 kék és 2 zöld sorsjegy 4200 Ft-ba kerül.\nMennyibe kerül külön-külön egy kék, illetve egy zöld sorsjegy?')), telj(SZUNET().show)] },
      { say: 'Legyen k a kék, z a zöld sorsjegy ára. 5k plusz 3z egyenlő 6700, és 3k plusz 2z egyenlő 4200.', show: sor('blue', '1', `k: kék,  z: zöld (Ft)      ${R('5k + 3z = 6700', '3k + 2z = 4200')}`) },
      { say: 'Az első egyenlet kétszereséből vond ki a második háromszorosát: a 6z-k kiesnek, és k egyenlő 13 400 mínusz 12 600, az 800.',
        show: sor('purple', '2', '10k + 6z = 13 400,   9k + 6z = 12 600   ⟶   k = 800') },
      { say: 'A másodikból: 2z egyenlő 4200 mínusz 2400, z egyenlő 900. Ellenőrzés: 4000 meg 2700 az 6700, és 2400 meg 1800 az 4200.',
        show: sor('green', '✓', 'z = 900      Ellenőrzés: 4000 + 2700 = 6700 ✓   2400 + 1800 = 4200 ✓') },
      { say: 'Egy kék sorsjegy 800, egy zöld 900 forint. Ez 5 pont. Figyelj: ha a mértékegység lemarad, az egy pontba kerül!',
        show: [valasz('kék sorsjegy <b>800 Ft</b>,   zöld sorsjegy <b>900 Ft</b>'), pontok('egyenletrendszer 1 + k = 800: 2 + z = 900: 1 + ellenőrzés 1;   mértékegység nélkül −1')] },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Részvénycsere', steps: [
      { say: 'Van egy részvénycsomagunk 6600 és 4800 forintos névértékű részvényekkel, összesen 131 400 forint. Ha a 4800-asok harmadát 6600-asra cserélnénk, a névértékek összege 140 400 forint lenne. Hány darab van az egyes fajtákból? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(2, 1, '2021. május · 3. a)', 6, 'Van egy részvénycsomagunk, amely 6600 Ft-os és 4800 Ft-os névértékű részvényeket tartalmaz. A részvényeink névértékének összege 131 400 Ft.\nHa a 4800 Ft-os névértékű részvényeink harmadát 6600 Ft-osra cserélnénk, akkor a névértékek összege 140 400 Ft-ra növekedne.\nHány darab részvényünk van az egyes fajtákból?')), telj(SZUNET().show)] },
      { say: 'Legyen x a 6600-as, y a 4800-as részvények száma. A csere után a 6600-asokból x plusz y harmad, a 4800-asokból y kétharmad darab lesz.',
        show: sor('blue', '1', `${R('6600x + 4800y = 131 400', '6600 · (x + y/3) + 4800 · 2y/3 = 140 400')}`) },
    ] },
    // 4
    { kicker: '2. feladat', title: '2. megoldás: kivonás', steps: [
      { say: 'A másodikból vond ki az elsőt! A 6600x kiesik, marad 2200y mínusz 1600y egyenlő 9000, tehát 600y egyenlő 9000, y egyenlő 15. Ebből x egyenlő 9.',
        show: [sor('blue', '1', `${R('6600x + 4800y = 131 400', '6600x + 2200y + 3200y = 140 400')}`), sor('purple', '2', '2200y − 1600y = 9000 ⟶ y = 15,   6600x = 131 400 − 72 000 ⟶ x = 9')] },
      { say: 'Ellenőrzés: 59 400 meg 72 ezer az 131 400. A csere után 14 darab 6600-as és 10 darab 4800-as: 92 400 meg 48 ezer, az 140 400.',
        show: sor('green', '✓', 'Ellenőrzés: 59 400 + 72 000 = 131 400 ✓   14 · 6600 + 10 · 4800 = 140 400 ✓') },
      { say: '9 darab 6600-as és 15 darab 4800-as részvényünk van. Ez 6 pont.', show: [valasz('<b>9 db</b> 6600 Ft-os és <b>15 db</b> 4800 Ft-os'), pontok('egyenletrendszer 2 + kivonás 1 + y 1 + x 1 + ellenőrzés 1')] },
      { say: 'Fejben is megy: minden csere 1800 forinttal növeli az értéket. 9000 per 1800, az 5 csere, és ez a 4800-asok harmada. Tehát 15 darab van.', show: jegyzet('Rövidebben: 9000 : 1800 = 5 csere = a 4800-asok harmada ⟶ 15 db.') },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Átlagéletkor és létszám', steps: [
      { say: 'Egy csoport tagjainak átlagéletkora 28 év. Az öt legidősebb átlaga 40 év, a többieké 25,6 év. Hány nő és hány férfi van a csoportban, ha másfélszer annyi nő van, mint férfi? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(3, 2, '2020. október · 2. a)', 7, 'Egy továbbképzésen részt vevő csoport tagjai életkorának átlaga 28 év. Az öt legidősebb résztvevő életkorának átlaga 40 év, a többieké 25,6 év.\nHány nő és hány férfi vesz részt a továbbképzésen, ha 1,5-szer annyi nő van a csoportban, mint férfi?')), telj(SZUNET().show)] },
      { say: 'Átlagnál mindig az összeggel számolj! Legyen x a létszám. Az életkorok összege 28x. Az öt legidősebbé 200, a többieké 25,6-szor x mínusz 5.',
        show: sor('blue', '1', 'x fő:   28x = 5 · 40 + 25,6 · (x − 5)') },
      { say: 'Megoldva: 28x egyenlő 200 plusz 25,6x mínusz 128. 2,4x egyenlő 72, x egyenlő 30. A csoport 30 fős.', show: sor('purple', '2', '28x = 25,6x + 72   ⟶   2,4x = 72   ⟶   x = 30') },
    ] },
    // 6
    { kicker: '3. feladat', title: '3. megoldás: a létszámból a rendszer', steps: [
      { say: 'Most jön a rendszer: n plusz f egyenlő 30, és n egyenlő 1,5f. Ebből 2,5f egyenlő 30, f egyenlő 12, n egyenlő 18.', show: sor('purple', '3', `${R('n + f = 30', 'n = 1,5f')}   ⟶   2,5f = 30 ⟶ f = 12,   n = 18`) },
      { say: 'Ellenőrzés: a 30 fő életkorának összege 840. Az öt legidősebb nélkül 640, és 640 osztva 25-tel az 25,6. Stimmel.', show: sor('green', '✓', 'Ellenőrzés: 30 · 28 = 840,   840 − 200 = 640,   640 : 25 = 25,6 ✓') },
      { say: '12 férfi és 18 nő vesz részt a továbbképzésen. Ez 7 pont.', show: [valasz('<b>12 férfi</b> és <b>18 nő</b>'), pontok('életkorok összege kétféleképpen 3 + egyenlet 1 + 30 fő 1 + 12 és 18: 1 + ellenőrzés 1')] },
    ] },
    // 7
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a hordó', steps: [
      { say: 'És itt a videó eleji kérdés! A teli hordó 35, a félig teli 20 kilogramm. Mennyi az üres hordó?', show: sor('blue', '❓', 'tele: 35 kg,   félig: 20 kg,   üresen: ?') },
      { say: 'Legyen h a hordó, v a víz tömege. h plusz v egyenlő 35, és h plusz fél v egyenlő 20.', show: sor('purple', '1', `${R('h + v = 35', 'h + v/2 = 20')}`) },
      { say: 'Kivonva: fél v egyenlő 15, tehát a víz 30 kilogramm. A hordó 5 kilogramm.', show: sor('purple', '2', 'v/2 = 15 ⟶ v = 30,   h = 5') },
      { say: 'Ellenőrzés: 5 meg 30 az 35, és 5 meg 15 az 20.', show: sor('green', '✓', 'Ellenőrzés: 5 + 30 = 35 ✓   5 + 15 = 20 ✓') },
      { say: 'Az üres hordó 5 kilogramm. A kiöntött 15 kilogramm a víz fele: ezt a különbségből azonnal látod.', show: valasz('Az üres hordó <b>5 kg</b>.') },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Felcserélt áfakulcsok', steps: [
      { say: 'Egy étteremben az ételek nettó árához 4, az italokéhoz 30 százalék áfát adnak. Egy nap a program felcserélte a kulcsokat: a hibás számla 8710 forint volt, a helyes 7670. Mennyi volt az ételek és az italok helyes bruttó ára? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(4, 2, '2020. május · 8. a)', 7, 'Egy étteremben az ételek esetében 4%, az italok esetében 30% áfát adtak hozzá a nettó árhoz, és az így kapott bruttó árat kellett a vendégnek kifizetnie. A kísérlet első napján egy programhiba miatt a számlán éppen fordítva adták a nettó árakhoz az áfát: az ételek nettó árához 30%-ot, az italok nettó árához pedig 4%-ot számoltak hozzá. Egy család a hibás program miatt 8710 Ft-os számlát kapott. A hibát észrevették, így végül a helyes összeget, 7670 Ft-ot kellett kifizetniük.\nHány forint volt az elfogyasztott ételek, és hány forint volt az elfogyasztott italok helyes bruttó ára?')), telj(SZUNET().show)] },
      { say: 'A kulcs a jó ismeretlen választása! Legyen x az ételek, y az italok nettó ára. A hibás számlán 1,3x plusz 1,04y, a helyesen 1,04x plusz 1,3y.',
        show: sor('blue', '1', `x: ételek,  y: italok nettó ára (Ft)      ${R('1,3x + 1,04y = 8710', '1,04x + 1,3y = 7670')}`) },
      { say: 'Az együtthatók felcserélve szerepelnek. Ismerős? Ilyenkor összeadunk és kivonunk.', show: jegyzet('Felcserélt együtthatók ⟶ összeadás és kivonás!') },
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: összeg és különbség', steps: [
      { say: 'Összeadva: 2,34-szer x plusz y egyenlő 16 380, tehát x plusz y egyenlő 7000.', show: sor('purple', '1', 'összeadva:   2,34 · (x + y) = 16 380   ⟶   x + y = 7000') },
      { say: 'Kivonva: 0,26-szor x mínusz y egyenlő 1040, tehát x mínusz y egyenlő 4000.', show: sor('purple', '2', 'kivonva:   0,26 · (x − y) = 1040   ⟶   x − y = 4000') },
      { say: 'Az összeg 7000, a különbség 4000: x egyenlő 5500, y egyenlő 1500. De ezek a nettó árak!', show: sor('blue', '3', 'x = 5500,   y = 1500   (nettó)') },
      { say: 'A kérdés a helyes bruttó ár volt: az étel 5500-szor 1,04, az 5720, az ital 1500-szor 1,3, az 1950 forint. Ellenőrzés: 5720 meg 1950 az 7670, és a hibás számla 7150 meg 1560, az 8710.',
        show: sor('green', '✓', 'bruttó: 5720 és 1950      Ellenőrzés: 5720 + 1950 = 7670 ✓   7150 + 1560 = 8710 ✓') },
      { say: 'Az ételek helyes bruttó ára 5720, az italoké 1950 forint. Ez 7 pont.', show: [valasz('ételek <b>5720 Ft</b>,   italok <b>1950 Ft</b>'), pontok('egyenletrendszer 2 + megoldása 3 + bruttó árak 1 + ellenőrzés 1')] },
      { say: 'Ha a bruttó árakat választod ismeretlennek, a hibás számlán az étel bruttó ára osztva 1,04-dal, szorozva 1,3-del: ez 1,25x. Az is jó út, csak több a számolás.', show: jegyzet('Bruttó ismeretlennel: x : 1,04 · 1,3 = 1,25x – ez is jó, csak hosszabb.') },
    ] },
    // 10
    { kicker: '5. feladat', title: 'Függvény a deriváltakból', steps: [
      { say: 'A g x egyenlő px négyzet plusz qx plusz r másodfokú függvényről tudjuk: g egyben 1, a deriváltja egyben 2, a második deriváltja egyben 4. Határozd meg p-t, q-t és r-t! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(5, 2, '2023. október · 4. b)', 6, `A másodfokú g függvény értékét az x ∈ R helyen a g(x) = p${N('x')} + qx + r összefüggés adja meg (p, q, r ∈ R, p ≠ 0).\nHatározza meg p, q és r értékét úgy, hogy g(1) = 1, g′(1) = 2 és g″(1) = 4 teljesüljön!`)), telj(SZUNET().show)] },
      { say: 'Deriváljunk! g vessző x egyenlő 2px plusz q, és g két vessző x egyenlő 2p.', show: sor('blue', '1', 'g′(x) = 2px + q,      g″(x) = 2p') },
      { say: 'Írd be mindhárom feltételbe az 1-et. Három egyenlet, három ismeretlen, de lépcsős: alulról felfelé azonnal megoldható.',
        show: sor('purple', '2', `${R('p + q + r = 1', '2p + q = 2', '2p = 4')}`) },
    ] },
    // 11
    { kicker: '5. feladat', title: '5. megoldás: lépcsős rendszer', steps: [
      { say: 'Az alsóból p egyenlő 2. A középsőből q egyenlő 2 mínusz 4, az mínusz 2. A felsőből r egyenlő 1 mínusz 2 plusz 2, az 1.', show: [sor('blue', '1', `${R('p + q + r = 1', '2p + q = 2', '2p = 4')}`), sor('purple', '2', 'p = 2   ⟶   q = 2 − 4 = −2   ⟶   r = 1 − 2 + 2 = 1')] },
      { say: 'Ellenőrzés: g egyben 2 mínusz 2 plusz 1, az 1. g vessző egyben 4 mínusz 2, az 2. g két vessző 4.', show: sor('green', '✓', `g(x) = 2${N('x')} − 2x + 1:   g(1) = 1 ✓   g′(1) = 2 ✓   g″(1) = 4 ✓`) },
      { say: 'p egyenlő 2, q mínusz 2, r egyenlő 1. Ez 6 pont.', show: [valasz('p = <b>2</b>,   q = <b>−2</b>,   r = <b>1</b>'), pontok('g′ 1 + g″ 1 + egyenletrendszer 2 + megoldás 2')] },
    ] },
    // 12
    { kicker: '6. feladat', title: 'Három pár cipő', steps: [
      { say: 'Három pár cipő novemberben összesen 45 ezer forint. Az akcióban a legolcsóbb 50, a második legolcsóbb 20 százalék kedvezménnyel kapható, így 37 ezer. Utána a legolcsóbb árát 30 százalékkal emelték, így 48 ezer. Mennyi volt a novemberi ár? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(6, 2, '2025. május · 1. a)', 7, 'Egy cipőboltban novemberben három pár cipő összesen 45 000 Ft-ba került. Egy karácsonyi akció keretében, ha valaki három pár cipőt egyszerre vásárolt, akkor a legolcsóbbat 50%, a második legolcsóbbat pedig 20% kedvezménnyel vehette meg (a legdrágább cipőre nem járt kedvezmény). Ebben az akcióban ugyanezért a három pár cipőért így összesen már csak 37 000 Ft-ot kellett fizetni.\nKarácsony elmúltával az akció véget ért, és a legolcsóbb cipő árát – a novemberi árához képest – 30%-kal megemelték, így a három pár cipő ekkor összesen 48 000 Ft-ba került.\nHatározza meg mindhárom pár cipő novemberi árát!')), telj(SZUNET().show)] },
      { say: 'Legyen x a legolcsóbb, y a középső, z a legdrágább cipő novemberi ára. A három helyzet három egyenlet.',
        show: sor('blue', '1', `x &lt; y &lt; z (Ft)      ${R('x + y + z = 45 000', '0,5x + 0,8y + z = 37 000', '1,3x + y + z = 48 000')}`) },
    ] },
    // 13
    { kicker: '6. feladat', title: '6. megoldás: három ismeretlen', steps: [
      { say: 'Nézd meg, melyik egyenletpár a legjobb! A harmadikból az elsőt kivonva az y és a z is kiesik: 0,3x egyenlő 3000, x egyenlő 10 ezer.', show: sor('purple', '1', '(3) − (1):   0,3x = 3000   ⟶   x = 10 000') },
      { say: 'Az elsőből a másodikat kivonva a z esik ki: 0,5x plusz 0,2y egyenlő 8000. Az x-et beírva: 5000 plusz 0,2y egyenlő 8000, y egyenlő 15 ezer.', show: sor('purple', '2', '(1) − (2):   0,5x + 0,2y = 8000   ⟶   0,2y = 3000   ⟶   y = 15 000') },
      { say: 'Végül az elsőből: z egyenlő 45 ezer mínusz 25 ezer, az 20 ezer.', show: sor('blue', '3', 'z = 45 000 − 10 000 − 15 000 = 20 000') },
      { say: 'Ellenőrzés: az akcióban 5000 meg 12 ezer meg 20 ezer, az 37 ezer. Az emelés után 13 ezer meg 15 ezer meg 20 ezer, az 48 ezer.', show: sor('green', '✓', 'Ellenőrzés: 5000 + 12 000 + 20 000 = 37 000 ✓   13 000 + 15 000 + 20 000 = 48 000 ✓') },
      { say: 'A három pár cipő novemberi ára 10 ezer, 15 ezer és 20 ezer forint. Ez 7 pont.', show: [valasz('<b>10 000 Ft</b>,   <b>15 000 Ft</b>   és   <b>20 000 Ft</b>'), pontok('egyenletrendszer 2 + x 1 + y 1 + z 1 + válasz 1 + ellenőrzés 1')] },
    ] },
    // 14
    { kicker: '7. feladat', title: 'Három palacsinta', steps: [
      { say: 'Lali 3 mogyorókrémes, 1 túrós és 2 fahéjas palacsintáért 1500, Pali 4 mogyorókrémes, 2 túrós és 1 fahéjasért 1740, Vali 1 mogyorókrémes, 2 túrós és 2 fahéjasért 1170 forintot fizetett. Mennyibe kerül egy-egy darab? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(7, 3, '2022. május · 5. a)', 8, 'Lali, Pali és Vali egy palacsintázóban ebédelnek. Lali 3 mogyorókrémes, 1 túrós és 2 fahéjas palacsintáért 1500 Ft-ot, Pali 4 mogyorókrémes, 2 túrós és 1 fahéjas palacsintáért 1740 Ft-ot, Vali pedig 1 mogyorókrémes, 2 túrós és 2 fahéjas palacsintáért 1170 Ft-ot fizetett.\nMennyibe kerül 1-1 darab a különböző fajta palacsintákból?')), telj(SZUNET().show)] },
      { say: 'Legyen m a mogyorókrémes, t a túrós, f a fahéjas palacsinta ára. Három ember, három egyenlet.',
        show: sor('blue', '1', `${R('3m + t + 2f = 1500', '4m + 2t + f = 1740', 'm + 2t + 2f = 1170')}      (1)  (2)  (3)`) },
    ] },
    // 15
    { kicker: '7. feladat', title: '7. megoldás: kiejtés két párból', steps: [
      { say: 'A második és a harmadik egyenletben is 2t van: a különbségükből a t kiesik. 3m mínusz f egyenlő 570.', show: sor('purple', '1', '(2) − (3):   3m − f = 570   ⟶   f = 3m − 570') },
      { say: 'Az első és a harmadik egyenletben 2f van: a különbségükből az f esik ki. 2m mínusz t egyenlő 330.', show: sor('purple', '2', '(1) − (3):   2m − t = 330   ⟶   t = 2m − 330') },
      { say: 'Most mindkettőt kifejeztük m-mel. Beírva a harmadikba: m plusz 4m mínusz 660 plusz 6m mínusz 1140 egyenlő 1170. 11m egyenlő 2970, m egyenlő 270.',
        show: sor('blue', '3', 'm + 2(2m − 330) + 2(3m − 570) = 1170 ⟶ 11m = 2970 ⟶ m = 270') },
      { say: 'Ebből t egyenlő 540 mínusz 330, az 210, és f egyenlő 810 mínusz 570, az 240. Ellenőrzés mindhárom emberre: 1500, 1740 és 1170.',
        show: [sor('blue', '4', 't = 2 · 270 − 330 = 210,   f = 3 · 270 − 570 = 240'), sor('green', '✓', 'Ellenőrzés: 810 + 210 + 480 = 1500 ✓   1080 + 420 + 240 = 1740 ✓   270 + 420 + 480 = 1170 ✓')] },
      { say: 'A mogyorókrémes 270, a túrós 210, a fahéjas 240 forint. Ez 8 pont.', show: [valasz('mogyorókrémes <b>270 Ft</b>,   túrós <b>210 Ft</b>,   fahéjas <b>240 Ft</b>'), pontok('egyenletrendszer 2 + két különbség 2 + kifejezés 1 + m, t, f 2 + ellenőrzés 1')] },
      { say: 'Itt két különböző ismeretlent ejtettünk ki, de mindkettőt ugyanazzal, az m-mel fejeztük ki. Így végül egy ismeretlen maradt. Ez is szabályos út!', show: jegyzet('Két ismeretlent kifejezni a harmadikkal: ugyanaz a cél, egy ismeretlen marad.') },
    ] },
    // 16
    { kicker: '8. feladat', title: 'Egyenes és parabola paraméterrel', steps: [
      { say: 'Az utolsó egy gyakorló feladat. Mely m valós számokra van az y egyenlő x négyzet plusz 1, y egyenlő mx egyenletrendszernek két, egy, illetve nulla megoldása? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(8, 3, GY, null, `Az m valós paraméter mely értékeire van az alábbi egyenletrendszernek két, egy, illetve nulla valós megoldása?\n${R(`y = ${N('x')} + 1`, 'y = mx')}\nHa pontosan egy megoldás van, add meg!`)), telj(SZUNET().show)] },
      { say: 'Az y-okat egyenlővé téve: x négyzet plusz 1 egyenlő mx, vagyis x négyzet mínusz mx plusz 1 egyenlő 0. A megoldások száma ennek a gyökeinek a száma.', show: sor('blue', '1', `${N('x')} − mx + 1 = 0`) },
      { say: 'A diszkrimináns: m négyzet mínusz 4. Ez dönt mindenről.', show: sor('purple', '2', `D = ${N('m')} − 4 = (m − 2)(m + 2)`) },
    ] },
    // 17
    { kicker: '8. feladat', title: '8. megoldás: a diszkrimináns előjele', steps: [
      { say: 'Ha m négyzet nagyobb 4-nél, vagyis m nagyobb 2-nél vagy kisebb mínusz 2-nél, két megoldás van.', show: sor('green', '1', `D &gt; 0:   m &lt; −2  vagy  m &gt; 2   ⟶   2 megoldás`) },
      { say: 'Ha m mínusz 2 és 2 között van, a diszkrimináns negatív: nincs megoldás.', show: sor('red', '2', 'D &lt; 0:   −2 &lt; m &lt; 2   ⟶   nincs megoldás') },
      { say: 'Ha m egyenlő 2: x négyzet mínusz 2x plusz 1, ez x mínusz 1 a négyzeten, x egyenlő 1, y egyenlő 2. Ha m egyenlő mínusz 2: x egyenlő mínusz 1, y egyenlő 2.',
        show: sor('amber', '3', `D = 0:   m = 2 ⟶ ${N('(x − 1)')} = 0 ⟶ (1; 2);      m = −2 ⟶ (−1; 2)`) },
      { say: 'Ellenőrzés: 1 négyzet plusz 1 az 2, és 2-szer 1 is 2. Mínusz 1 négyzet plusz 1 az 2, és mínusz 2-szer mínusz 1 is 2.', show: sor('green', '✓', 'Ellenőrzés: (1; 2): 1 + 1 = 2 = 2 · 1 ✓   (−1; 2): 1 + 1 = 2 = (−2) · (−1) ✓') },
      { say: 'Ezek az origón átmenő érintők: m egyenlő 2-nél és mínusz 2-nél az egyenes érinti a parabolát.',
        show: valasz('|m| &gt; 2: <b>2</b>;   m = ±2: <b>1</b> ((1; 2), ill. (−1; 2));   |m| &lt; 2: <b>0</b> megoldás') },
      { say: 'A tipikus hiba: a nulla diszkriminánsnál csak a pozitív m-et adják meg. A négyzetgyökvonásnál mindig két előjel van!', show: jegyzet(`${N('m')} = 4 ⟶ m = 2 <b>vagy</b> m = −2!`) },
    ] },
    // 18
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Emelt szinten az egyenletrendszer ritkán tiszta: a szövegből kell felírnod, gyakran százalékokkal.', show: sor('blue', '1', 'szöveg ⟶ rendszer: a százalék szorzó (20% kedvezmény: 0,8)') },
      { say: 'Válaszd okosan az ismeretleneket! Az áfás feladatban a nettó ár sokkal szebb egyenleteket adott.', show: sor('purple', '2', 'jó ismeretlen: nettó ár, létszám, egységár') },
      { say: 'Három ismeretlennél keresd a szerencsés párt, ahol egyszerre több ismeretlen is kiesik.', show: sor('amber', '3', '3 ismeretlen: keresd a legegyszerűbb különbséget') },
      { say: 'És a végén mindig arra válaszolj, amit kérdeztek: bruttó ár, darabszám, mértékegységgel. Az ellenőrzés a szövegben pontot ér.', show: sor('green', '4', 'válasz a kérdésre, mértékegységgel, ellenőrzés a szövegben') },
    ] },
    // 19
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hét emelt szintű érettségi feladat, 46 pont, és egy gyakorló feladat! Jöjjön a házi kihívás: mely b valós számokra érinti az y egyenlő x plusz b egyenes az x négyzet plusz y négyzet egyenlő 8 kört?',
        show: { ...feladat(0, 3, GY, null, `Mely b valós számokra érinti az   y = x + b   egyenes az   ${N('x')} + ${N('y')} = 8   egyenletű kört?\nAdd meg az érintési pontokat is!`), cim: '🏠 Házi kihívás' } },
      { say: 'Segítség: helyettesítsd be az egyenes egyenletét a körébe, és a kapott másodfokú egyenlet diszkriminánsa legyen nulla. Az eredmény: b egyenlő 4 vagy mínusz 4.',
        show: jegyzet('Tipp: 2x² + 2bx + b² − 8 = 0, D = 0.   Eredmény: b = ±4; érintési pontok (−2; 2) és (2; −2).') },
      { say: 'Ezzel az egyenletrendszerek emelt szinten is a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak az emelt szintű egyenletrendszerek! 💪') },
    ] },
  ],
};
