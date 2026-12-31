// Érettségi · Emelt szint · 7. Arány, százalék, pénzügyek · 7.1 Egyenes és fordított arányosság, arányos osztás · EMELT SZINTŰ FELADATMEGOLDÁS
// Egy hivatalos (OH) emelt szintű feladatrész (2021. okt. 2. a), 3 pont; a b) rész a 6.1 E feladatmegoldóban van), a pontozás a javítási-értékelési útmutatóból;
// hat saját, emelt szintű gyakorló feladat (pont nélkül) és a házi kihívás. Az emelt tananyag példáit nem ismétli.
// A többi emelt szintű arányos feladat már más videóban van: 2022. máj. 7. a) (6.1 E), 2023. máj. 2. a) és 2024. okt. 8. a) (3.4 E).
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev } = require('../../../../engine/elemek');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
const N2 = (x) => `${x}<sup>2</sup>`, N3 = (x) => `${x}<sup>3</sup>`;

module.exports = {
  id: 'erettsegi_7_1_emelt_aranyossag_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 7. Arány, százalék, pénzügyek',
  lesson: 'Arányosság – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az emelt szintű tananyag után most hét feladaton gyakorolunk: egy hivatalos érettségi feladat és hat emelt szintű gyakorló feladat jön.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Gulliver minden irányban 12-szer akkora, mint egy liliputi. Hány liliputi adag ételt kell neki adni naponta, ha a testtömegével arányosan eszik? A választ a hatodik feladatnál kapod meg.',
      show: [{ t: 'emojik', e: ['🧍', '🍽️'], at: 0.15 }, { t: 'iras', text: '12-szer akkora → hány adag?', at: 0.45 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz fogyasztás, láncolt arány, gyártás, alaprajz, jutalom, makett és egy telek.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Fogyasztás, láncolt arány', szo: 'fogyasztás' }, { html: 'Gyártás, alaprajz', szo: 'gyártás' },
        { html: 'Jutalom, makett', szo: 'jutalom' }, { html: 'Telek', szo: 'telek' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 7.1', title: 'Arányosság – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A fedélzeti számítógép', steps: [
      KARTYA('Az első 2021 októberéből. A fedélzeti számítógép az átlagfogyasztásból számolja ki, hány kilométerre elég még a benzin. Tankolás után 45 liter volt a tartályban, 200 kilométert mentek a városban, 10 literes átlagfogyasztással. Mennyi a hátralévő távolság?', 1, 1, '2021. október · emelt szint, I. rész, 2. a)', 3,
        'Margiték autójában a fedélzeti számítógép kiszámítja, hogy az autó üzemanyagtartályában lévő benzin még hány kilométer megtételéhez elegendő. Nevezzük ezt hátralévő távolságnak. A számításhoz a gép a legutolsó tankolás óta mért átlagos fogyasztást veszi alapul, és úgy számol, hogy az autó a jövőben is ezzel az átlagfogyasztással fog haladni. A legutóbbi tankolás alkalmával teletöltötték az autó üzemanyagtartályát, így 45 liter benzin volt benne. A tankolás óta éppen 200 kilométert tettek meg a városban, ekkor az autó átlagfogyasztása 10 liter volt 100 kilométerenként.\na) Számítsa ki a városi autózás után a hátralévő távolságot!'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'A fogyasztás egyenesen arányos az úttal. 100 kilométeren 10 liter, tehát 200 kilométeren 20 liter fogyott.', show: sor('blue', '1', '200 km · 10 l/100 km = 20 liter fogyott') },
      { say: 'A tartályban 45 mínusz 20, vagyis 25 liter maradt.', show: sor('blue', '2', '45 − 20 = 25 liter maradt') },
      { say: 'A gép ugyanezzel a fogyasztással számol: 10 liter 100 kilométerre elég, 25 liter két és félszer annyira, 250 kilométerre.', show: sor('green', '3', `${T('25', '10')} · 100 km = 250 km`) },
      { say: 'Ellenőrzés másképp: a 45 liter összesen 450 kilométerre elég, ebből 200-at már megtettek, marad 250.', show: ELL('45 l → 450 km;   450 − 200 = 250 km ✓') },
      { say: 'A hátralévő távolság 250 kilométer. Ez 3 pont, minden lépés egy pont.', show: [valasz('hátralévő távolság: <b>250 km</b>'), pontok('20 liter fogyott: 1 + 25 liter maradt: 1 + 250 km: 1')] },
      { say: 'A feladat b) részét, a kirándulás fogyasztását, a 6.1-es emelt feladatmegoldó videóban oldottuk meg. Érdemes ott folytatni!', show: jegyzet('A 2021. októberi 2. b) (6 pont): a 6.1 emelt feladatmegoldó videóban.') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Három évfolyam', steps: [
      KARTYA('A második egy gyakorló feladat. Egy iskolában a 9.-esek és a 10.-esek létszámának aránya 7 a 6-hoz, a 10.-esek és a 11.-esek aránya 4 az 5-höz. A 11.-esek 12-vel többen vannak, mint a 9.-esek. Hány tanuló jár a három évfolyamra összesen?', 2, 2, GY, null,
        'Egy iskolában a 9. és a 10. évfolyam létszámának aránya 7 : 6, a 10. és a 11. évfolyamé 4 : 5. A 11. évfolyamra 12-vel több tanuló jár, mint a 9.-re.\nHány tanuló jár a három évfolyamra összesen?'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Először láncba kapcsoljuk az arányokat. A közös tag a 10. évfolyam: egyszer 6, egyszer 4. A legkisebb közös többszörös 12.', show: sor('blue', '1', '7 : 6 = 14 : 12,      4 : 5 = 12 : 15') },
      { say: 'A közös arány: 14 a 12-höz a 15-höz.', show: sor('blue', '2', '9. : 10. : 11. = 14 : 12 : 15') },
      { say: 'Most a különbség adott. Egy rész legyen x: a 11.-esek 15x-en, a 9.-esek 14x-en vannak, és a különbség 12. Tehát 15x mínusz 14x egyenlő 12, vagyis x egyenlő 12.', show: [lev('15x − 14x', '12', 'összevonás'), lev('x', '12')] },
      { say: 'Az évfolyamok: 168, 144 és 180 tanuló, összesen 41 rész, 492 tanuló.', show: [sor('green', '3', '14 · 12 = 168,   12 · 12 = 144,   15 · 12 = 180'), sor('green', '4', 'összesen:   41x = 41 · 12 = 492')] },
      { say: 'Ellenőrzés: 168 a 144-hez 7 a 6-hoz, 144 a 180-hoz 4 az 5-höz, és 180 mínusz 168 az 12.', show: ELL('168 : 144 = 7 : 6,   144 : 180 = 4 : 5,   180 − 168 = 12 ✓') },
      { say: 'A három évfolyamra összesen 492 tanuló jár.', show: valasz('összesen <b>492</b> tanuló') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Sürgős nyomtatás', steps: [
      KARTYA('A harmadik egy gyakorló feladat. Egy nyomda 3 egyforma gépe napi 6 órás munkával 4 nap alatt 36 ezer szórólapot nyomtat. a) Hány gép kell, hogy napi 8 órában 3 nap alatt 60 ezer szórólap készüljön? b) Ha csak 4 gép van, napi hány órát kell dolgozniuk ugyanehhez?', 3, 2, GY, null,
        'Egy nyomda 3 egyforma gépe napi 6 órás munkával 4 nap alatt 36 000 szórólapot nyomtat.\na) Hány ilyen gép kell ahhoz, hogy napi 8 órás munkával 3 nap alatt 60 000 szórólap készüljön?\nb) Ha csak 4 gép áll rendelkezésre, napi hány órát kell dolgozniuk, hogy 3 nap alatt elkészüljön a 60 000 szórólap?'),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Egységre hozunk: 3 gép, 6 óra, 4 nap, az 72 gépóra. 36 ezer osztva 72-vel: egy gép egy óra alatt 500 szórólapot nyomtat.', show: sor('blue', '1', `3 · 6 · 4 = 72 gépóra   ⟶   ${T('36 000', '72')} = 500 lap/gépóra`) },
      { say: 'Az a) részben legyen a gépek száma G. G gép napi 8 órában, 3 nap alatt, gépóránként 500 lappal 60 ezer lapot nyomtat. Vagyis 12 ezerszer G egyenlő 60 ezer. Osztunk 12 ezerrel: G egyenlő 5.', show: [lev('G · 8 · 3 · 500', '60 000', 'összeszorzás'), lev('12 000 · G', '60 000', ': 12 000'), lev('G', '5')] },
      { say: 'A b) részben a gépek száma adott, 4, és a napi órák számát keressük, legyen ez H. 4-szer H-szor 3-szor 500 egyenlő 60 ezer, vagyis 6000-szer H egyenlő 60 ezer. Osztunk 6000-rel: H egyenlő 10.', show: [lev('4 · H · 3 · 500', '60 000', 'összeszorzás', { uj: true }), lev('6000 · H', '60 000', ': 6000'), lev('H', '10')] },
      { say: 'Ellenőrzés: 5-ször 8-szor 3-szor 500, és 4-szer 10-szer 3-szor 500: mindkettő 60 ezer.', show: ELL('5 · 8 · 3 · 500 = 4 · 10 · 3 · 500 = 60 000 ✓') },
      { say: 'A válasz: 5 gép kell, illetve 4 géppel napi 10 órát kell dolgozni.', show: valasz('a)  <b>5 gép</b>          b)  napi <b>10 óra</b>') },
      { say: 'Ha nem egész szám jönne ki, például 4,2 gép, akkor felfelé kerekíts: 5 gép kell, mert 4 nem elég!', show: jegyzet('Ha a gépek száma nem egész: felfelé kerekíts, mert kevesebb gép nem végez időben.') },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Alaprajz és telek', steps: [
      KARTYA('A negyedik egy gyakorló feladat. Egy lakás alaprajza 1 a 200-hoz méretarányú, rajta a nappali 7,5 négyzetcenti. Hány négyzetméter a nappali? És hány négyzetcenti lesz egy 600 négyzetméteres telek egy 1 az 500-hoz méretarányú helyszínrajzon?', 4, 2, GY, null,
        'a) Egy lakás 1 : 200 méretarányú alaprajzán a nappali területe 7,5 cm<sup>2</sup>. Hány m<sup>2</sup> a nappali valódi alapterülete?\nb) Egy 600 m<sup>2</sup> területű telket 1 : 500 méretarányú helyszínrajzon ábrázolnak. Hány cm<sup>2</sup> a telek területe a rajzon?'),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Az a) részben 1 centi a rajzon 200 centi, vagyis 2 méter a valóságban. Ezért 1 négyzetcenti 2-szer 2, vagyis 4 négyzetméter.', show: sor('blue', '1', `1 : 200:   1 cm ↔ 2 m   ⟶   1 cm${'<sup>2</sup>'} ↔ 4 m${'<sup>2</sup>'}`) },
      { say: 'A nappali 7,5-ször 4, az 30 négyzetméter.', show: sor('green', 'a', `7,5 · 4 = 30 m${'<sup>2</sup>'}`) },
      { say: 'A b) részben 1 centi 500 centi, vagyis 5 méter. 1 négyzetcenti 25 négyzetméter. A rajzon 600 osztva 25-tel, az 24 négyzetcenti.', show: sor('purple', 'b', `1 cm ↔ 5 m   ⟶   1 cm${'<sup>2</sup>'} ↔ 25 m${'<sup>2</sup>'}   ⟶   600 : 25 = 24 cm${'<sup>2</sup>'}`) },
      { say: 'Ellenőrzés más úton: a területarány M négyzet. 7,5 négyzetcenti szorozva 200 a négyzeten, az 300 ezer négyzetcenti, vagyis 30 négyzetméter.', show: ELL(`7,5 · ${N2('200')} = 300 000 cm${'<sup>2</sup>'} = 30 m${'<sup>2</sup>'} ✓`) },
      { say: 'A nappali 30 négyzetméter, a telek a rajzon 24 négyzetcenti.', show: valasz(`a)  <b>30 m${'<sup>2</sup>'}</b>          b)  <b>24 cm${'<sup>2</sup>'}</b>`) },
      { say: 'A tipikus hiba: a területet is csak 200-zal szorozni. Akkor 1500 négyzetcenti, vagyis 0,15 négyzetméter jönne ki: egy nappali nem lehet ekkora!', show: jegyzet('7,5 · 200 = 1500 cm² = 0,15 m²? Rossz: a terület M²-tel változik! Mindig nézd meg, reális-e.') },
    ] },
    // 10
    { kicker: '5. feladat', title: 'Futóverseny jutalma', steps: [
      KARTYA('Az ötödik egy gyakorló feladat. Egy futóversenyen 360 ezer forint jutalmat a három legjobb futó idejével fordítottan arányosan osztanak el. Az idők 40, 48 és 60 perc. Mennyit kap egyenként?', 5, 2, GY, null,
        'Egy futóversenyen 360 000 Ft jutalmat a három legjobb versenyző futásidejével fordítottan arányosan osztanak szét. Az idők: 40 perc, 48 perc és 60 perc.\nMennyi jutalmat kap az egyes versenyző?'),
    ] },
    // 11
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Fordítottan arányos osztás: a reciprokok arányában osztunk. Egy negyvened, egy negyvennyolcad, egy hatvanad.', show: sor('blue', '1', `${T('1', '40')} : ${T('1', '48')} : ${T('1', '60')}`) },
      { say: 'A 40, 48 és 60 legkisebb közös többszöröse 240. Ezzel szorozva: 6 az 5-höz a 4-hez.', show: sor('blue', '2', `lkkt(40; 48; 60) = 240   ⟶   ${T('240', '40')} : ${T('240', '48')} : ${T('240', '60')} = 6 : 5 : 4`) },
      { say: 'Egy rész legyen x: 6x plusz 5x plusz 4x, vagyis 15x egyenlő 360 ezer. Osztunk 15-tel: x egyenlő 24 ezer.', show: [lev('6x + 5x + 4x', '360 000', 'összevonás'), lev('15x', '360 000', ': 15'), lev('x', '24 000')] },
      { say: 'A jutalmak: 6-szor, 5-ször és 4-szer 24 ezer, vagyis 144 ezer, 120 ezer és 96 ezer forint.', show: sor('green', '3', '6x = 144 000 Ft,   5x = 120 000 Ft,   4x = 96 000 Ft') },
      { say: 'Ellenőrzés: a jutalom és az idő szorzata mindegyiknél 5 millió 760 ezer, és a jutalmak összege 360 ezer.', show: ELL('144 000 · 40 = 120 000 · 48 = 96 000 · 60 = 5 760 000;   összeg 360 000 ✓') },
      { say: 'A leggyorsabb 144 ezret, a második 120 ezret, a harmadik 96 ezer forintot kap.', show: valasz('<b>144 000 Ft</b>,   <b>120 000 Ft</b>,   <b>96 000 Ft</b>') },
      { say: 'Ha nálad a leglassabb kapta a legtöbbet, egyenes arányban osztottál. Fordítottan arányosnál a gyorsabb kap többet!', show: jegyzet('Fordítottan arányos: a kisebb idő ⟶ nagyobb jutalom.') },
    ] },
    // 12
    { kicker: '6. feladat', title: 'A víztorony makettje', steps: [
      KARTYA('A hatodik egy gyakorló feladat. Egy víztoronyról 1 a 20-hoz méretarányú makett készül. A makett tartálya 3,5 liter vizet tart. Hány köbméteres a valódi tartály? A makett lefestéséhez 0,15 liter festék kellett. Mennyi kell a valódi toronyhoz?', 6, 3, GY, null,
        'Egy víztoronyról 1 : 20 méretarányú, hű makett készül.\na) A makett tartálya 3,5 liter vizet tart. Hány m<sup>3</sup> a valódi tartály térfogata?\nb) A makett külső felületének lefestéséhez 0,15 liter festék kellett. Hány liter festék kell a valódi torony ugyanilyen vastag festéséhez?'),
    ] },
    // 13
    { kicker: '6. feladat', title: '6. megoldás és a fejtörő', steps: [
      { say: 'Az a) részben térfogatról van szó: a szorzó 20 a köbön, az 8000. 3,5-ször 8000, az 28 ezer liter, vagyis 28 köbméter.', show: sor('blue', 'a', `térfogat: · ${N3('20')} = · 8000   ⟶   3,5 · 8000 = 28 000 l = 28 m${'<sup>3</sup>'}`) },
      { say: 'A b) részben a festék a felülettel arányos: a szorzó 20 a négyzeten, az 400. 0,15-ször 400, az 60 liter.', show: sor('purple', 'b', `felület: · ${N2('20')} = · 400   ⟶   0,15 · 400 = 60 l`) },
      { say: 'Ellenőrzés: 28 ezer osztva 3,5-del 8000, és 60 osztva 0,15-tel 400. A 8000 a 20 köbe, a 400 a 20 négyzete.', show: ELL(`28 000 : 3,5 = 8000 = ${N3('20')},   60 : 0,15 = 400 = ${N2('20')} ✓`) },
      { say: 'A valódi tartály 28 köbméteres, a festés 60 liter festéket igényel.', show: valasz(`a)  <b>28 m${'<sup>3</sup>'}</b>          b)  <b>60 liter</b>`) },
      { say: 'És itt a videó eleji fejtörő! Gulliver minden irányban 12-szer akkora, ezért a térfogata és a tömege 12 a köbön, vagyis 1728-szoros. Neki 1728 liliputi adag jár naponta!', show: sor('green', '🧍', `Gulliver: ${N3('12')} = 1728 liliputi adag`) },
      { say: 'Swift regényében pontosan ennyit kapott! A liliputi matematikusok tudták a köbös szabályt.', show: jegyzet('Swift: Gulliver utazásai – a liliputiak 1728 adagot számoltak neki.') },
    ] },
    // 14
    { kicker: '7. feladat', title: 'Telek fordított arányossággal', steps: [
      KARTYA('A hetedik egy gyakorló feladat. Egy 600 négyzetméteres, téglalap alakú telek tervezésénél a szélesség és a hosszúság szorzata állandó. a) Ha a szélességet 20 százalékkal növelik, hány százalékkal csökken a hosszúság? b) Hány százalékkal kell növelni a szélességet, hogy a hosszúság 25 százalékkal csökkenjen?', 7, 3, GY, null,
        'Egy téglalap alakú telek területe a tervezés során végig 600 m<sup>2</sup>, így szélessége és hosszúsága fordítottan arányos.\na) Ha a szélességet 20%-kal növelik, hány százalékkal csökken a hosszúság?\nb) Hány százalékkal kell növelni a szélességet ahhoz, hogy a hosszúság 25%-kal csökkenjen?'),
    ] },
    // 15
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'Legyen a szélesség x, a hosszúság y, x-szer y egyenlő 600. 20 százalékos növelés: az új szélesség 1,2x. Az új hosszúság legyen z. A terület nem változik, ezért 1,2x-szer z egyenlő x-szer y.', show: [sor('blue', '•', 'új szélesség: 1,2x,   új hosszúság: z,   a terület nem változik'), lev('1,2x · z', 'x · y', ': (1,2x)')] },
      { say: 'Elosztjuk mindkét oldalt 1,2x-szel: z egyenlő y osztva 1,2-vel, az körülbelül 0,833y. A hosszúság a 83,3 százalékára csökken, tehát kb. 16,7 százalékkal. Fontos: nem 20 százalékkal csökken! Fordított arányosságnál a szorzó reciproka jön, nem az ellentett százalék.', show: [lev('z', T('y', '1,2')), lev('z', '0,833y', '<b>16,7%</b>-kal csökken (nem 20%-kal!)', { jel: '≈' })] },
      { say: 'A b) részben az új hosszúság 0,75y, az új szélesség legyen v. Most v-szer 0,75y egyenlő x-szer y. Osztunk 0,75y-nal: v egyenlő x osztva 0,75-tel, az kb. 1,333x. Ez kb. 33,3 százalékos növelés.', show: [lev('v · 0,75y', 'x · y', ': (0,75y)', { uj: true }), lev('v', T('x', '0,75')), lev('v', '1,333x', '33,3%-kal nő', { jel: '≈' })] },
      { say: 'Ellenőrzés: 1,2-szer öthatod az 1, és négyharmadszor 0,75 is 1. A szorzat, vagyis a terület, nem változik.', show: ELL(`1,2 · ${T('5', '6')} = 1,   ${T('4', '3')} · 0,75 = 1 ✓`) },
      { say: 'A hosszúság kb. 16,7 százalékkal csökken, illetve a szélességet kb. 33,3 százalékkal kell növelni.', show: valasz('a)  ≈ <b>16,7%</b>-kal csökken          b)  ≈ <b>33,3%</b>-kal kell növelni') },
    ] },
    // 16
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Láncolt aránynál a közös tagot a legkisebb közös többszörösre hozod.', show: sor('blue', '1', 'láncolt arány: közös tag ⟶ lkkt') },
      { say: 'Összetett arányosságnál egységre hozol, és ha gépek számát keresed, felfelé kerekítesz.', show: sor('green', '2', 'összetett arányosság: egységre hozás; gépek száma: felfelé kerekítés') },
      { say: 'Méretaránynál: terület M négyzet, térfogat M köb. Mindig nézd meg, reális-e az eredmény.', show: sor('amber', '3', `terület · M${'<sup>2</sup>'},   térfogat · M${'<sup>3</sup>'};   reális-e?`) },
      { say: 'Fordított arányosságnál a százalékos változás a szorzó reciprokával számolható.', show: sor('purple', '4', `fordított: szorzó k ⟶ a másik szorzója ${T('1', 'k')}`) },
    ] },
    // 17
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: egy hivatalos és hat gyakorló feladat! Jöjjön a házi kihívás: a az b-hez 2 a 3-hoz, b a c-hez 4 az 5-höz, c a d-hez 6 a 7-hez. Mi a négy szám közös aránya?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'a : b = 2 : 3,   b : c = 4 : 5,   c : d = 6 : 7.\nAdd meg az a : b : c : d arányt a legkisebb egész számokkal!' } },
      { say: 'Segítség: lépésenként haladj! Előbb az a, b, c közös arányát keresd meg, aztán ehhez kapcsold a d-t.', show: jegyzet('Tipp: előbb a : b : c, aztán a c közös értéke az lkkt-ra!') },
      { say: 'Ezzel az emelt szintű arányosság is a zsebedben van. Szia!', show: eredmeny('Megvan az emelt szintű arányosság! 💪') },
    ] },
  ],
};
