// Érettségi · 2. Kombinatorika és gráfok · 2.3 Kombináció · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok (8 feladat, 41 pont + a házi kihívás 6 pont), a pontozás a javítási-értékelési útmutatókból.
// Párja: ../emelt_tananyag (onnan került ide a 2024. máj. 2., a 2020. okt. 2. b), a 2023. okt. 6. a), a 2026. okt. 2. c) és a 2022. máj. 8. a)).
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, alatt, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
// 2020. október 9. a): szabályos háromszög, oldalanként 3 osztóponttal
const CS = [[260, 24], [20, 440], [500, 440]];
const OSZTO = [0, 1, 2].flatMap((o) => [1, 2, 3].map((j) => { const [p, q] = [CS[o], CS[(o + 1) % 3]]; return [p[0] + (q[0] - p[0]) * j / 4, p[1] + (q[1] - p[1]) * j / 4]; }));
const pont = (i, c) => `<circle cx="${OSZTO[i][0]}" cy="${OSZTO[i][1]}" r="15" fill="${c}" stroke="${A.VON}" stroke-width="4"/>`;
const NEGY = [1, 2, 4, 7];   // egy példa: az AB oldalról kettő, a másik kettőről egy-egy
const HSZOG = A.svg(540, 490, `<path d="M${CS.map((p) => p.join(' ')).join('L')}Z" fill="#fff" stroke="${A.VON}" stroke-width="6" stroke-linejoin="round"/>`
  + A.tx(298, 26, 'A', 36) + A.tx(18, 474, 'B', 36) + A.tx(510, 474, 'C', 36)
  + A.resz('q', `<path d="M${NEGY.map((i) => OSZTO[i].join(' ')).join('L')}Z" fill="${A.C.sarga}" fill-opacity="0.7" stroke="${A.TON.amber}" stroke-width="5"/>`, true)
  + OSZTO.map((_, i) => pont(i, '#fff')).join('')
  + A.resz('o0', [0, 1, 2].map((i) => pont(i, A.C.piros)).join(''), true), 420);

module.exports = {
  id: 'erettsegi_2_3_emelt_kombinacio_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 2. Kombinatorika és gráfok',
  lesson: 'Kombináció – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Nyolc emelt szintű kombinációs érettségi feladatot oldunk meg együtt, összesen 41 pontért.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Hat barát három kétfős csapatot alkot. Hányféleképpen tehetik meg? Segítek: a 90 nem jó válasz!',
      show: [{ t: 'emojik', e: ['👫', '👬', '👭'], at: 0.1 }, { t: 'iras', text: '6 ember, 3 pár', at: 0.4 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Gondolkodj rajta, a válasz egy érettségi feladatban jön! Lesz még üdvözlés, csoportok, részhalmazok, fűszerek, négyszögek és egy falmászó verseny.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Üdvözlések, csoportok', szo: 'üdvözlés' }, { html: 'Részhalmazok', szo: 'részhalmazok' },
        { html: 'Négyszögek', szo: 'négyszögek' }, { html: 'Falmászó verseny', szo: 'falmászó' }] } },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül! Papírt, számológépet elő, és kezdjük!', show: [{ t: 'emoji', e: '⏸️', at: 0.15 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 2.3', title: 'Kombináció – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Ölelések', steps: [
      { say: 'Bemelegítésnek: egy összejövetelen 7 fiú és 5 lány van, és mindenki üdvözli a többieket. A fiúk kézfogással köszönnek egymásnak, minden más pár öleléssel. Hány ölelés volt?',
        show: feladat(1, 1, '2022. május · 8. a)', 3, 'Egy baráti összejövetelen 7 fiú és 5 lány vett részt, találkozáskor mindenki üdvözölte a többieket. A fiúk kézfogással köszöntek egymásnak, két lány, illetve egy fiú és egy lány pedig <b>öleléssel</b> köszöntötte egymást. Hány olyan találkozás volt, ahol öleléssel köszöntötték egymást?') },
      SZUNET(),
      { say: 'Két lány 5 alatt a 2, vagyis 10-féleképpen találkozhat. Egy fiú és egy lány 7-szer 5, az 35.', show: sor('blue', '1', `két lány:   ${alatt(5, 2)} = 10,      fiú és lány:   7 · 5 = 35`) },
      { say: 'Összesen 45 ölelés.', show: valasz('10 + 35 = <b>45</b> ölelés') },
      { say: 'Ellentettel is megy: 12 alatt a 2 az 66 találkozás, ebből 7 alatt a 2, vagyis 21 kézfogás. 66 mínusz 21 is 45.', show: sor('purple', '🔁', `másképp:   ${alatt(12, 2)} − ${alatt(7, 2)} = 66 − 21 = 45 ✓`) },
      { say: 'Mindhárom lépés 1 pont.', show: pontok('két lány 1 + fiú és lány 1 + összeg 1') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Kihallgatás hármas csoportokban', steps: [
      { say: 'Az A, B, C, D, E, F társaság tagjait háromfős csoportokban hallgatják ki. Minden olyan háromfős csoportot behívnak, amelyben A és B nincs együtt. Hány kihallgatás lesz?',
        show: feladat(2, 1, '2021. május · 6. c)', 4, 'Az A, B, C, D, E, F hattagú társaság tagjait <b>3 fős csoportokba</b> szervezve hallgatják ki. Minden olyan 3 fős csoport kihallgatását megszervezik, amelyben <b>A és B együtt nincs jelen</b>. Összesen hány ilyen csoportos kihallgatást kell szervezni?') },
      SZUNET(),
      { say: 'Ha A benne van, de B nincs: A mellé a többi négyből kell kettő, 4 alatt a 2, az 6. Ugyanígy 6, ha B van benne, és A nincs.', show: sor('blue', '1', `A igen, B nem:   ${alatt(4, 2)} = 6,      B igen, A nem:   6`) },
      { say: 'Ha egyikük sincs benne: 4 alatt a 3, az 4.', show: sor('purple', '2', `se A, se B:   ${alatt(4, 3)} = 4`) },
      { say: 'Összesen 16 kihallgatás.', show: valasz('6 + 6 + 4 = <b>16</b> kihallgatás') },
      { say: 'Ellentettel: 6 alatt a 3, az 20 csoport, és ebből 4-ben A és B is benne van. 20 mínusz 4 is 16.', show: [sor('green', '🔁', `másképp:   ${alatt(6, 3)} − ${alatt(4, 1)} = 20 − 4 = 16 ✓`), pontok('a három eset 1 + 1 + 1 + összeg 1')] },
    ] },
    // 4
    { kicker: '3. feladat', title: 'Kettes számrendszer és részhalmazok', steps: [
      { say: 'Két rövid kérdés egymás után, összesen 8 pontért.',
        show: feladat(3, 2, '2024. május · 2. a), b)', 8, '<b>a)</b> Hány olyan hétjegyű szám van a <b>kettes számrendszerben</b>, amelyben legfeljebb két darab 0 számjegy található? <b>b)</b> Legyen H az egyjegyű pozitív egész számok halmaza. Hány olyan <b>4 elemű részhalmaza</b> van H-nak, amelynek az 1 <b>vagy</b> a 2 eleme?') },
      SZUNET('Figyelj: az első számjegy nem lehet 0! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 5
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Az a rész: az első jegy biztosan 1, a nullák a másik hat helyre kerülhetnek. Nulla darab nulla: 1. Egy: 6. Kettő: 6 alatt a 2, az 15.', show: sor('blue', 'a)', `${alatt(6, 0)} + ${alatt(6, 1)} + ${alatt(6, 2)} = 1 + 6 + 15`) },
      { say: 'Összesen 22. A három eset és az összeg: 4-szer 1 pont.', show: valasz('<b>a)</b>   22 szám') },
      { say: 'A b rész: H-nak 9 eleme van. A vagy szó miatt az ellentett a legrövidebb: az összes négyelemű részhalmazból elhagyjuk, amiben sem az 1, sem a 2 nincs benne.', show: sor('purple', 'b)', `összes:  ${alatt(9, 4)} = 126,      sem 1, sem 2:  ${alatt(7, 4)} = 35`) },
      { say: '126 mínusz 35, az 91.', show: valasz('<b>b)</b>   126 − 35 = 91 részhalmaz') },
      { say: 'Az útmutató esetekre bont: csak az 1 van benne, az 35, csak a 2, az is 35, mindkettő, az 21. 35 meg 35 meg 21, az is 91. Mindkét rész 4 pont.', show: pontok(`b) esetekkel:   35 + 35 + ${alatt(7, 2)} = 91;      a) 4 pont + b) 4 pont`) },
    ] },
    // 6
    { kicker: '4. feladat', title: 'Kettővel igen, néggyel nem', steps: [
      { say: 'H a 300-nál nem nagyobb pozitív egészek halmaza. Hány olyan háromelemű részhalmaza van, amelyben a három elem szorzata osztható 2-vel, de 4-gyel nem?',
        show: feladat(4, 2, '2026. május · 3. b)', 4, 'Legyen H a 300-nál nem nagyobb pozitív egész számok halmaza. Hány olyan <b>háromelemű részhalmaza</b> van a H halmaznak, amelyben a három elem <b>szorzata 2-vel osztható, de 4-gyel nem</b>?') },
      SZUNET('Segítség: hány 2-es prímtényező lehet a szorzatban? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
      { say: 'A szorzatban pontosan egy 2-es prímtényező van. Ezért pontosan egy szám lehet páros, és az sem osztható 4-gyel. A másik kettő páratlan.', show: sor('blue', '1', 'egy szám: páros, de 4-gyel nem osztható;   a másik kettő: <b>páratlan</b>') },
      { say: 'A 4-gyel nem osztható páros számok: 2, 6, 10, egészen 298-ig. Ez a 150 páros szám fele, 75.', show: sor('purple', '2', '2, 6, 10, …, 298:   150 : 2 = 75') },
      { say: 'A 150 páratlan közül kettőt 150 alatt a 2, vagyis 11 175-féleképpen választhatunk.', show: sor('green', '3', `két páratlan:   ${alatt(150, 2)} = 11 175`) },
      { say: '75-ször 11 175, az 838 125. Minden lépés 1 pont.', show: [valasz('75 · 11 175 = <b>838 125</b>'), pontok('a gondolat 1 + 75 1 + 11 175 1 + szorzat 1')] },
    ] },
    // 7
    { kicker: '5. feladat', title: 'Hatféle fűszer', steps: [
      { say: 'Hatféle fűszer van. Három vagy négyféle használható, de az édes és a keserű együtt nem. Hányféle ízesítés van?',
        show: feladat(5, 2, '2020. október · 2. b)', 6, 'Hatféle fűszer áll rendelkezésre: keserű, savanyú, édes, sós, csípős és fanyar. Hányféleképpen ízesíthetik az ételeiket a résztvevők úgy, hogy a hatból <b>három- vagy négyféle</b> fűszert használhatnak, de az <b>édes és a keserű nem szerepelhet egyszerre</b>?') },
      SZUNET(),
      { say: 'Tiltás nélkül: 6 alatt a 3 meg 6 alatt a 4, vagyis 20 meg 15, az 35.', show: sor('blue', '1', `összes:   ${alatt(6, 3)} + ${alatt(6, 4)} = 20 + 15 = 35`) },
      { say: 'Rossz, ha az édes és a keserű is benne van. Akkor a másik négyből már csak egyet vagy kettőt választunk: 4 meg 6, az 10.', show: sor('red', '2', `édes is, keserű is:   ${alatt(4, 1)} + ${alatt(4, 2)} = 4 + 6 = 10`) },
      { say: '35 mínusz 10, az 25.', show: valasz('35 − 10 = <b>25</b>') },
      { say: 'Az ötlet, hogy a rosszakat vonjuk le, 1 pont. Az összes 2, a rossz esetek 2, a végeredmény 1.', show: pontok('az ötlet 1 + összes 2 + rossz esetek 2 + végeredmény 1') },
    ] },
    // 8
    { kicker: '6. feladat', title: 'A videó eleji fejtörő: három pár', steps: [
      { say: 'És itt a videó eleji kérdés, ahogy az érettségin szerepelt! Hat barát három kétfős csapatot alkot. Igazold, hogy 15-féleképpen tehetik meg!',
        show: feladat(6, 2, '2023. október · 6. a)', 5, 'Egy hatfős baráti társaság (Attila, Boróka, Csaba, Dóra, Emil, Fanni) három, egyenként 2 tagú csapatot alkot, mindenki pontosan egy csapat tagja. <b>Igazolja</b>, hogy <b>15 különböző lehetőség</b> van a három csapat kialakítására!') },
      SZUNET(),
      { say: 'Első csapat: 6 alatt a 2, az 15. Második: 4 alatt a 2, az 6. A harmadik a maradék kettő. Ez 90.', show: sor('blue', '1', `${alatt(6, 2)} · ${alatt(4, 2)} · ${alatt(2, 2)} = 15 · 6 · 1 = 90`) },
      { say: 'De a csapatoknak nincs sorrendje! Ugyanazt a három párt 3 faktoriális, 6-féle sorrendben is megkaptuk. Osztunk 6-tal.', show: sor('red', '2', 'a három csapat sorrendje nem számít:   : 3! = 6') },
      { say: '90 osztva 6-tal, az 15. Aki 90-et ír, az pont ezt az osztást felejtette el.', show: valasz('90 : 6 = <b>15</b> ✓') },
      { say: 'A 15, a 6, a 90, az osztás indoklása és az eredmény: mind 1 pont.', show: pontok('15 1 + 6 1 + 90 1 + az osztás indoklása 1 + 15 1') },
    ] },
    // 9
    { kicker: '6. feladat', title: 'Egy gyorsabb indoklás', steps: [
      { say: 'Van egy gyorsabb út is, szintén az útmutatóból. Attila társa 5-féle lehet.',
        show: [{ t: 'graf', id: 'p', w: 520, h: 360, bal: true, r: 32, pontok: A.kor('ABCDEF', 260, 180, 190, 130), leiras: 'hat pont: A, B, C, D, E, F' }, sor('blue', '1', 'Attila társa:   5-féle'), cs('p', { el: ['AB'], tone: 'red', leir: 'Attila és Boróka párja' })] },
      { say: 'A maradék négyből az egyik társa 3-féle lehet, és az utolsó kettő már adott.', show: [cs('p', { el: ['CE', 'DF'], tone: 'green', leir: 'a másik két pár: CE és DF' }), sor('green', '2', 'a következő ember társa:   3-féle')] },
      { say: '5-ször 3, az 15.', show: valasz('5 · 3 · 1 = <b>15</b>') },
      { say: 'Itt nem kell osztani, mert mindig egy konkrét ember társát választjuk, és így nem keletkezik sorrend.', show: telj(jegyzet('Egy konkrét ember társát választom ⟶ nem keletkezik sorrend, nem kell osztani')) },
    ] },
    // 10
    { kicker: '7. feladat', title: 'Négyszögek a háromszög oldalain', steps: [
      { say: 'Egy szabályos háromszög mindhárom oldalát három osztóponttal négy egyenlő részre osztottuk. Hány olyan négyszög van, amelynek mind a négy csúcsa a 9 osztópont közül való, és a háromszög mindegyik oldalán van legalább egy csúcsa?',
        show: [{ ...A.abra('h', HSZOG, 'szabályos háromszög, oldalanként három osztóponttal'), w: 440, bal: true }, feladat(7, 3, '2020. október · 9. a)', 5, 'Az ABC szabályos háromszög mindhárom oldalát 3-3 osztóponttal négy egyenlő részre osztottuk. Hány olyan <b>négyszög</b> van, melynek mind a négy csúcsa a háromszög oldalain kijelölt <b>9 pont</b> közül való úgy, hogy a négyszögnek a háromszög <b>mindegyik oldalán</b> van legalább egy csúcsa? (Két négyszöget különbözőnek tekintünk, ha legalább egy csúcsukban különböznek.)')] },
      SZUNET('Segítség: négy csúcs, három oldal. Hogyan oszlanak el? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 11
    { kicker: '7. feladat', title: '7. megoldás: melyik oldalról kettő?', steps: [
      { say: 'Négy csúcs, három oldal, mindegyiken legalább egy. Tehát az egyik oldalról kettő, a másik kettőről egy-egy csúcs jön.',
        show: [{ ...A.abra('h', HSZOG, 'szabályos háromszög, oldalanként három osztóponttal'), w: 440, bal: true }, cs('h', { mutat: ['q'], leir: 'egy jó négyszög sárgán' }), sor('blue', '1', 'eloszlás:   <b>2 + 1 + 1</b>')] },
      { say: 'Melyik oldalról jön kettő? Ez 3-féle. Azon az oldalon a három pontból kettőt 3-féleképpen választunk.', show: [cs('h', { mutat: ['o0'], leir: 'az AB oldal három pontja pirossal' }), sor('purple', '2', `melyik oldal:  3,      két pont rajta:  ${alatt(3, 2)} = 3`)] },
      { say: 'A másik két oldalról egy-egy pont: 3-szor 3.', show: sor('green', '3', 'a másik két oldalról:   3 · 3') },
      { say: '3-szor 3-szor 3-szor 3, az 81.', show: valasz('3 · 3 · 3 · 3 = <b>81</b> négyszög') },
      { say: 'Ellentettel is kijön: 9 alatt a 4, az 126. A rossz esetek: egy oldalról három és egy másikról egy, ez 18, vagy két oldalról kettő-kettő, ez 27. 126 mínusz 45 is 81.', show: [sor('amber', '🔁', `másképp:   ${alatt(9, 4)} − 18 − 27 = 126 − 45 = 81 ✓`), pontok('2 + 1 + 1 eloszlás 1 + oldal 1 + két pont 1 + a másik kettő 1 + 81 1')] },
    ] },
    // 12
    { kicker: '8. feladat', title: 'A 218 pontos pontozólap', steps: [
      { say: 'Egy falmászó versenyen 20 út van. Egy sikeres út 10 pont, elsőre teljesítve 12, különben 0. Réka 218 pontot szerzett. Hányféleképpen lehet kitöltve a pontozólapja?',
        show: feladat(8, 3, '2026. október · 2. c)', 6, 'Egy falmászó versenyen <b>20 út</b> van. Minden út sikeres teljesítése 10 pontot ér, és további 2 pontot, ha a versenyző a <b>legelső próbálkozásra</b> teljesíti. (Utanként tehát 0, 10 vagy 12 pont szerezhető.) Hányféleképpen lehet kitöltve egy olyan versenyző pontozólapja, aki <b>218 pontot</b> szerzett?') },
      SZUNET('Hány utat teljesíthetett összesen? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
      { say: 'Segítek elindulni: az a kérdés, hány út nem sikerült.', show: jegyzet('Bontás:   hány út <b>nem</b> sikerült?') },
    ] },
    // 13
    { kicker: '8. feladat', title: '8. megoldás: hány út nem sikerült?', steps: [
      { say: 'Ha mind a 20 sikerült, az 200 pont. A maradék 18 pont 9 elsőre teljesített út. 20 alatt a 9, az 167 960.', show: sor('green', '1', `20 sikeres:   200 + 9 · 2 = 218      ⟶      ${alatt(20, 9)} = 167 960`) },
      { say: 'Ha egy nem sikerült, az 190 pont. A maradék 28 pont 14 elsőre teljesített út a 19-ből.', show: sor('green', '2', `19 sikeres:   190 + 14 · 2 = 218      ⟶      ${alatt(20, 1)} · ${alatt(19, 14)} = 232 560`) },
      { say: 'Ha legalább kettő nem sikerült, legfeljebb 18-szor 12, vagyis 216 pont jöhet össze. Az kevés.', show: sor('red', '3', 'legfeljebb 18 sikeres:   legfeljebb 18 · 12 = 216 &lt; 218') },
      { say: 'Összesen 400 520.', show: valasz('167 960 + 232 560 = <b>400 520</b>') },
      { say: 'Mind a hat lépés 1 pont, a 216-os sor is! Ez indokolja, miért nincs több eset.', show: pontok('1. eset 1 + 1,   2. eset 1 + 1,   216 &lt; 218 1,   összeg 1') },
    ] },
    // 14
    { kicker: 'Összekötés', title: 'Mi volt a kulcs?', steps: [
      { say: 'Nézzük végig, mi segített! Ha a feladatban vagy, vagy legalább szerepel, gondolj az ellentettre: összes mínusz rossz.', show: sor('blue', '1', '„vagy”, „legalább”, „nincs együtt”   ⟶   összes − rossz') },
      { say: 'Ha egy feltétel szétválasztja az eseteket, bonts: hány nulla, melyik oldalról kettő, hány út nem sikerült.', show: sor('purple', '2', 'bontás:   hány 0?   melyik oldalról kettő?   hány út nem sikerült?') },
      { say: 'Ha a csoportoknak nincs sorrendjük, ossz a sorrendjükkel, vagy mindig egy konkrét ember társát válaszd.', show: sor('green', '3', 'egyforma csoportok:   osztok, vagy egy <b>konkrét</b> ember társát választom') },
      { say: 'És ha esetekre bontasz, mindig mondd meg, miért nincs több eset.', show: sor('amber', '4', 'mondd ki, miért <b>nincs több</b> eset') },
    ] },
    // 15
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Az első hiba: a kettes számrendszerben elfelejti, hogy az első jegy nem lehet 0, és 7 helyre teszi a nullákat.', show: sor('red', '1', 'az első jegy nem lehet 0:   6 helyre kerülhetnek a nullák, nem 7-re') },
      { say: 'A második: a párosításnál 90-et ír, mert nem osztja el a csapatok sorrendjével.', show: sor('red', '2', 'csapatok:   90 ✗   ⟶   90 : 3! = 15') },
      { say: 'A harmadik: a falmászásnál nem mondja ki, hogy 18 sikeres úttal már nem jön ki a 218. Ez 1 pont.', show: sor('red', '3', 'kimarad az indoklás:   legfeljebb 216 pont') },
      { say: 'Mindháromra ugyanaz a válasz: írd le, mit számolsz, és miért!', show: jegyzet('Írd le, mit számolsz, és miért!') },
    ] },
    // 16
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Ügyes voltál, ez 41 pontnyi emelt szintű feladat volt! És itt a házi kihívás, 6 pontért, egy kis térgeometriával: egy téglatest csúcsai közül hármat választunk. Hány olyan választás van, amikor a három csúcs síkján nincs rajta a téglatest egyetlen további csúcsa sem?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: '2022. október · 8. c)', pont: 6, html: 'Hányféleképpen választhatunk ki egy <b>téglatest csúcsai</b> közül hármat úgy, hogy a kiválasztott három csúcs által meghatározott sík <b>ne tartalmazza</b> a téglatest egyetlen további csúcsát sem?' } },
      { say: 'Segítségül: számold meg az összes hármast, és vond le a rosszakat! Rossz, ha a három csúcs egy lapon van, vagy egy átlós síkon.', show: jegyzet(`${alatt(8, 3)} − (lapokon lévő hármasok) − (átlós síkokon lévő hármasok)`) },
      { say: 'Ellenőrzésnek elárulom: 8 jön ki. Ügyes voltál, szia!', show: eredmeny('✓ 8      Ügyes voltál! 💪') },
    ] },
  ],
};
