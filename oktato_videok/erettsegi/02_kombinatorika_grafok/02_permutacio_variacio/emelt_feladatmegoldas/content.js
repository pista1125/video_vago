// Érettségi · 2. Kombinatorika és gráfok · 2.2 Permutáció és variáció · EMELT SZINTŰ FELADATMEGOLDÁS
// 7 hivatalos (OH) emelt szintű feladat (29 pont, a pontozás a javítási-értékelési útmutatókból) és 1 saját gyakorló feladat; a házi kihívás is gyakorló feladat.
// Párja: ../emelt_tananyag (onnan került ide a 2024. okt. 5. b), a 2022. máj. 5. c), a 2024. máj. 5. c) és a 2024. okt. 7. c)).
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, rekesz, ir, cs, tort, alatt, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const { piros: P, kek: K, zold: Z, sarga: S } = A.C;
const telj = (e) => ({ ...e, teljes: true });
const KULCS = A.kartyak(['A', 'B', 'C', 'D'], { cls: [P, K, Z, S], s: 110, h: 130 });
const FIUK = A.kartyak(['', 'F', '', 'F', '', 'F', '', 'F', '', 'F', '', 'F'], { cls: Array.from({ length: 12 }, (_, i) => (i % 2 ? 'kek' : '#eef3ff')), s: 76, h: 100, g: 14 });
const GY = 'Gyakorló feladat';

module.exports = {
  id: 'erettsegi_2_2_emelt_permutacio_variacio_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 2. Kombinatorika és gráfok',
  lesson: 'Sorba rendezés – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Ma sorba rendezős emelt szintű feladatokat oldunk meg: hét érettségi feladatot 29 pontért, és egy gyakorló feladatot.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Ketten pontoztok három filmet: mindketten adtok egy filmnek 1, egy másiknak 2, a harmadiknak 3 pontot. Hányféleképpen lehet, hogy mindhárom film ugyanannyi pontot kap?',
      show: [{ t: 'emojik', e: ['🎬', '🍿'], at: 0.1 }, { t: 'iras', text: '1, 2, 3 pont · kétszer', at: 0.4 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Gondolkodj rajta, a válasz egy érettségi feladatban jön! Lesz még rendszám, dobássorozat, érmék, kockapóker, faktoriálisos egyenlet és kerek asztal.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Rendszám, dobássorozat', szo: 'rendszám' }, { html: 'Érmék, kockapóker', szo: 'kockapóker' },
        { html: 'Faktoriálisos egyenlet', szo: 'faktoriálisos' }, { html: 'Kerek asztal', szo: 'asztal' }] } },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül! Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emoji', e: '⏸️', at: 0.15 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 2.2', title: 'Sorba rendezés – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: '„Prímes” rendszámok', steps: [
      { say: 'A rendszám három betű és három számjegy. A „prímes” rendszámban a PRM betűket három számjegy követi, és ezek szorzata prímszám. Hány ilyen rendszám van?',
        show: feladat(1, 1, '2020. május · 2. a)', 3, 'A rendszámok három betűből és az azokat követő három számjegyből állnak. A <b>„prímes”</b> rendszámoknál a <b>PRM</b> betűket követő három számjegy <b>szorzata prímszám</b>. Hány különböző „prímes” rendszám készíthető?') },
      SZUNET(),
      { say: 'Mikor prím három számjegy szorzata? Ha két jegy 1-es, a harmadik pedig prím. Különben a szorzatnak lenne valódi osztója, vagy 0 lenne.', show: sor('blue', '1', 'szorzat prím   ⟺   két jegy <b>1</b>, a harmadik <b>prím</b>') },
      { say: 'Egyjegyű prím négy van: 2, 3, 5, 7. És a prím három helyen állhat.', show: [rekesz('r', ['prím', 'helye'], { s: 130 }), ir('r', [[0, 4, '2, 3, 5, 7'], [1, 3, '1., 2. vagy 3.']])] },
      { say: '4-szer 3, az 12.', show: valasz('4 · 3 = <b>12</b> rendszám') },
      { say: 'Mindhárom gondolat 1 pont. Ha rendezetten felsorolod mind a 12-t, az is teljes értékű.', show: pontok('két 1-es és egy prím 1 + négy prím 1 + három hely, 12 1') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Hány dobássorozat?', steps: [
      { say: 'Hányféle dobássorozat van, amely egy darab 1-esből, két darab 2-esből és három darab 3-asból áll?',
        show: feladat(2, 1, '2024. október · 5. b)', 3, 'Egy szabályos dobókockával hatszor dobtunk. Hány olyan különböző dobássorozat van, amely <b>egy darab 1-esből, két darab 2-esből és három darab 3-asból</b> áll?') },
      SZUNET(),
      { say: 'Az útmutató így számol: az 1-es helye 6-féle. A maradék öt helyből kettőt választunk a 2-eseknek, ez 10. A többi helyen 3-as áll.', show: sor('blue', '1', `az 1-es helye:  6,      a két 2-es helye:  ${alatt(5, 2)} = 10`) },
      { say: '6-szor 10, az 60.', show: valasz('6 · 10 = <b>60</b> dobássorozat') },
      { say: 'Ismétléses permutációval ugyanez: 6 faktoriális per 2 faktoriálisszor 3 faktoriális.', show: sor('purple', '🔁', `másképp:   ${tort('6!', '2! · 3!')} = ${tort('720', '12')} = 60 ✓`) },
      { say: 'Az 1-es helye 1 pont, a 2-esek helye 1, a végeredmény 1.', show: pontok('az 1-es helye 1 + a 2-esek helye 1 + 60 1') },
    ] },
    // 4
    { kicker: '3. feladat', title: 'A videó eleji fejtörő: filmpontozás', steps: [
      { say: 'És itt a videó eleji kérdés, ahogy az érettségin szerepelt! Pali és Lilla három filmet pontoz 1, 2 és 3 ponttal. Hányféleképpen lehet, hogy mindhárom film pontösszege ugyanannyi?',
        show: feladat(3, 2, '2023. május · 5. b)', 3, 'Pali és Lilla három film közül választ. Pali az egyik filmnek 1, egy másiknak 2, a harmadiknak 3 pontot ad, majd (Palitól függetlenül) ugyanezt teszi Lilla is. Hányféleképpen oszthatják ki a pontokat úgy, hogy <b>mindhárom film pontösszege ugyanannyi</b> legyen?') },
      SZUNET(),
      { say: 'A pontok összege 6 meg 6, az 12. Ha egyenlően oszlik el, mindhárom film 4 pontot kap.', show: sor('blue', '1', '1 + 2 + 3 + 1 + 2 + 3 = 12   ⟶   minden film <b>4</b> pontot kap') },
      { say: 'Ha Pali egy filmnek 1-et adott, Lillának 3-at kell adnia. Ha 2-t, akkor 2-t, ha 3-at, akkor 1-et. Pali pontozása tehát egyértelműen meghatározza Lilláét.', show: sor('purple', '2', 'Pali 1 ⟶ Lilla 3,   Pali 2 ⟶ Lilla 2,   Pali 3 ⟶ Lilla 1') },
      { say: 'Pali 3 faktoriális, vagyis 6-féleképpen oszthatja ki a pontjait. Ez a fejtörő válasza: 6.', show: valasz('3! = <b>6</b> lehetőség') },
      { say: 'A 4 pont 1, a Lilla pontjainak meghatározása 1, a 6 lehetőség 1.', show: pontok('mindegyik 4 pont 1 + Lilla pontjai adottak 1 + 3! = 6 1') },
    ] },
    // 5
    { kicker: '4. feladat', title: 'Lali érméi', steps: [
      { say: 'Lali hat érmével fizet ki 210 forintot, és egyesével veszi elő őket. A három lehetséges érmekészletet a kártyán látod, ezt a 2.1 feladatmegoldó videójában igazoltuk. Hányféle sorrendben veheti elő az érméket?',
        show: feladat(4, 2, '2022. május · 5. c)', 3, 'Hányféle sorrendben vehet elő Lali 6 olyan érmét a zsebéből, amelyek összege 210 Ft, ha egyesével húzza elő őket? (Az azonos címletűeket nem különböztetjük meg.) A három lehetőség: 100-50-20-20-10-10,   50-50-50-50-5-5,   50-50-50-20-20-20.') },
      SZUNET(),
    ] },
    // 6
    { kicker: '4. feladat', title: '4. megoldás: három eset', steps: [
      { say: 'Az első készletben két húszas és két tízes egyforma: 720 osztva 4-gyel, az 180.', show: sor('green', '1', `100, 50, 20, 20, 10, 10:      ${tort('6!', '2! · 2!')} = 180`) },
      { say: 'A másodikban négy ötvenes és két ötös: 15.', show: sor('green', '2', `50, 50, 50, 50, 5, 5:      ${tort('6!', '4! · 2!')} = 15`) },
      { say: 'A harmadikban három ötvenes és három húszas: 20.', show: sor('green', '3', `50, 50, 50, 20, 20, 20:      ${tort('6!', '3! · 3!')} = 20`) },
      { say: 'Vagy az egyik, vagy a másik, vagy a harmadik: összeadunk. 215.', show: valasz('180 + 15 + 20 = <b>215</b> sorrend') },
      { say: 'A három szám 2 pontot ér, az összeg 1-et.', show: pontok('a három sorrendszám 2 + az összeg 1') },
    ] },
    // 7
    { kicker: '5. feladat', title: 'Kockapóker: Sor', steps: [
      { say: 'Öt szabályos dobókockával dobunk. Sor az, ha öt különböző, egymást követő szám jön ki. Mennyi a valószínűsége, hogy az első dobás Sor lesz?',
        show: feladat(5, 2, '2024. május · 3. a)', 5, 'A kockapóker játékot <b>öt szabályos dobókockával</b> játsszák. A <b>Sor</b> számkombináció esetén az öt kockán <b>öt különböző, egymást követő</b> szám szerepel. Számítsa ki annak a valószínűségét, hogy egy játékos első dobása Sor lesz!') },
      SZUNET('Segítség: hányféle Sor van, és hányféle sorrendben jöhet ki? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
      { say: 'Az összes eset: öt kocka, mindegyik 6-féle, 6 az ötödiken, vagyis 7776.', show: sor('blue', '1', 'összes eset:   6<sup>5</sup> = 7776') },
      { say: 'Sor kétféle van: 1, 2, 3, 4, 5, vagy 2, 3, 4, 5, 6. És mindkettő 5 faktoriális, vagyis 120 sorrendben jöhet ki, hiszen a kockák különbözők.', show: sor('green', '2', 'Sor:   12345 vagy 23456,   mindkettő   5! = 120   sorrendben   ⟶   240') },
      { say: 'A valószínűség 240 per 7776, vagyis 5 per 162, körülbelül 0,031.', show: valasz(`${tort('240', '7776')} = ${tort('5', '162')} ≈ <b>0,031</b>`) },
      { say: 'Az összes eset, a kétféle Sor, az 5 faktoriális, a 240 és a valószínűség: mind 1 pont.', show: pontok('összes 1 + kétféle Sor 1 + 5! 1 + 240 1 + valószínűség 1') },
    ] },
    // 8
    { kicker: '6. feladat', title: 'Faktoriálisos egyenlet', steps: [
      { say: 'Mely pozitív egész n számokra igaz, hogy n plusz 4 faktoriális per n faktoriális egyenlő 24-szer n plusz 1-szer n plusz 3?',
        show: feladat(6, 2, '2024. május · 5. c)', 5, `Határozza meg azokat az n pozitív egész számokat, amelyekre teljesül, hogy <span style="white-space:nowrap">${tort('(n + 4)!', 'n!')} = 24(n + 1)(n + 3).</span>`) },
      SZUNET('Segítség: írd ki a felső faktoriális első négy tényezőjét! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 9
    { kicker: '6. feladat', title: '6. megoldás: egyszerűsíts!', steps: [
      { say: 'A számláló első négy tényezője n plusz 4, n plusz 3, n plusz 2, n plusz 1, utána pedig n faktoriális jön. Azzal egyszerűsítünk.', show: [lev(tort('(n + 4)!', 'n!'), '24(n + 1)(n + 3)', 'egyszerűsítés n!-sal'), lev('(n + 4)(n + 3)(n + 2)(n + 1)', '24(n + 1)(n + 3)', ': (n + 1)(n + 3)')] },
      { say: 'Mivel n pozitív, sem n plusz 1, sem n plusz 3 nem nulla, oszthatunk velük. Marad n plusz 4-szer n plusz 2 egyenlő 24.', show: lev('(n + 4)(n + 2)', '24', 'n > 0, ezért oszthattunk') },
      { say: 'Kibontjuk a zárójelet: n négyzet plusz 6n plusz 8 egyenlő 24. Elveszünk 24-et, és nullára rendeztük.', show: [lev('n<sup>2</sup> + 6n + 8', '24', '− 24'), lev('n<sup>2</sup> + 6n − 16', '0', 'megoldóképlet')] },
      { say: 'A megoldóképletbe írva: mínusz 6 plusz-mínusz gyök alatt 36 plusz 64, osztva 2-vel. A gyök alatt 100 van, a gyöke 10.', show: lev('n', `${tort('−6 ± √(36 + 64)', '2')} = ${tort('−6 ± 10', '2')}`) },
      { say: 'Az egyik gyök 4 per 2, vagyis 2. A másik mínusz 16 per 2, vagyis mínusz 8.', show: [lev('n<sub>1</sub>', '2'), lev('n<sub>2</sub>', '−8', 'nem pozitív')] },
      { say: 'A mínusz 8 nem pozitív. Marad az n egyenlő 2. Ellenőrzés: 6 faktoriális per 2 faktoriális 360, és 24-szer 3-szor 5 is 360.', show: valasz('<b>n = 2</b>            ellenőrzés:   360 = 24 · 3 · 5 ✓') },
      { say: 'Pontonként halad: egyszerűsítés, osztás, rendezés, megoldás, ellenőrzés.', show: pontok('egyszerűsítés 1 + osztás 1 + rendezés 1 + a gyök 1 + ellenőrzés 1') },
    ] },
    // 10
    { kicker: '7. feladat', title: 'Kerek asztal, lányok külön', steps: [
      { say: 'Most egy gyakorló feladat, amelyben a tananyagvideó két ötlete találkozik. Hat fiú és három lány ül le egy kerek asztalhoz. Csak az számít, ki kinek a szomszédja. Hányféleképpen ülhetnek le, ha semelyik két lány nem ülhet egymás mellett?',
        show: feladat(7, 3, GY, null, '<b>Hat fiú és három lány</b> leül egy kerek asztal köré (csak az számít, kinek ki ül a jobb és a bal oldalán). Hányféleképpen ülhetnek le, ha <b>semelyik két lány</b> nem ülhet egymás mellett?') },
      SZUNET('Segítség: kerek asztal, aztán rések. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 11
    { kicker: '7. feladat', title: '7. megoldás: előbb a fiúk', steps: [
      { say: 'Előbb a fiúk ülnek le, rájuk nincs feltétel. Hat ember kerek asztalnál: 5 faktoriális, vagyis 120.', show: sor('blue', '1', 'a fiúk körben:   (6 − 1)! = 5! = 120') },
      { say: 'Hány rés van köztük? Körben annyi, ahány fiú: 6. Itt egyenesbe terítettem a kört: az utolsó fiú után újra az első rés jön.',
        show: [A.abra('f', FIUK, 'hat fiú körben, köztük hat rés (egyenesbe terítve)'), cs('f', { szin: [['b0', S], ['b2', S], ['b4', S], ['b6', S], ['b8', S], ['b10', S]], leir: 'a hat rés kiemelve' }), sor('amber', '2', 'körben <b>6 rés</b> van, nem 7!')] },
      { say: 'A lányok különböző résekbe ülnek: 6-szor 5-ször 4, az 120.', show: sor('green', '3', 'a lányok a résekbe:   6 · 5 · 4 = 120') },
      { say: '120-szor 120, az 14 400.', show: valasz('5! · 6 · 5 · 4 = 120 · 120 = <b>14 400</b>') },
      { say: 'Vigyázz: egy sorban hat fiú között és a két szélen 7 rés lenne. Körben nincs szél, ezért csak 6.', show: jegyzet('Sorban: fiúk + 1 rés.   Körben: annyi rés, ahány fiú.') },
    ] },
    // 12
    { kicker: '8. feladat', title: 'Összekevert kulcsok', steps: [
      { say: 'Alíz, Boglárka, Csenge és Dorka szekrénykulcsai összekeveredtek, és véletlenszerűen osztják el egymás közt őket. Mennyi a valószínűsége, hogy legalább két lány a saját kulcsát kapja vissza?',
        show: feladat(8, 3, '2024. október · 7. c)', 7, 'Alíz, Boglárka, Csenge és Dorka szekrénykulcsai összekeveredtek, és a négy lány véletlenszerűen osztja el egymás közt a négy kulcsot. Határozza meg annak a valószínűségét, hogy <b>legalább két lány</b> a <b>saját kulcsát</b> kapja vissza!') },
      SZUNET('Legalább kettő: kettő, három vagy négy. Biztos, hogy mindhárom lehetséges? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 13
    { kicker: '8. feladat', title: '8. megoldás: három eset, de…', steps: [
      { say: 'Az összes eset a négy kulcs sorrendje: 24.', show: [A.abra('k', KULCS, 'a négy kulcs: A, B, C, D'), sor('blue', '1', 'összes:   4! = 24')] },
      { say: 'Mind a négyen a sajátjukat kapják: 1 eset.', show: sor('green', '2', 'mind a négy a sajátját:   1') },
      { say: 'Pontosan hárman? Ez nem lehetséges! Ha három lány a sajátját kapja, a negyediknek is csak a sajátja marad.', show: sor('red', '3', 'pontosan három:   <b>lehetetlen</b>, a negyediknek is a sajátja marad') },
      { say: 'Pontosan ketten: kiválasztom, melyik kettő, ez 4 alatt a 2, vagyis 6. A másik kettő kulcsa felcserélődik, ez egyféle.',
        show: [cs('k', { mozgat: { b2: [136, 0], b3: [-136, 0] }, leir: 'C és D kulcsa felcserélődik' }), sor('green', '4', `pontosan kettő:   ${alatt(4, 2)} = 6   (a másik kettő cserél)`)] },
      { say: 'Kedvező 1 meg 6, az 7. A valószínűség 7 huszonnegyed, nagyjából 0,292.', show: valasz(`${tort('1 + 6', '24')} = ${tort('7', '24')} ≈ <b>0,292</b>`) },
    ] },
    // 14
    { kicker: '8. feladat', title: 'Mire jár a 7 pont?', steps: [
      { say: 'Az összes eset 1 pont, a mind a négy eset szintén 1.', show: sor('green', '1', 'összes eset ⟶ 1 pont,      mind a négy ⟶ 1 pont') },
      { say: 'Arra is jár pont, hogy kimondod: pontosan három nem lehetséges. Ezt ne hagyd ki!', show: sor('amber', '2', '„pontosan három nem lehetséges” ⟶ 1 pont') },
      { say: 'A pontosan kettő esetért 2 pont jár, végül 1 a kedvező esetek összege, és 1 a valószínűség.', show: sor('green', '3', 'pontosan kettő ⟶ 2 pont,      kedvező összesen ⟶ 1,      valószínűség ⟶ 1') },
      { say: 'Ez az emelt szint lényege: a lehetetlen esetet is le kell írni, és meg kell indokolni.', show: jegyzet('A lehetetlen esetet is írd le, indoklással!') },
    ] },
    // 15
    { kicker: 'Összekötés', title: 'Mi volt a kulcs?', steps: [
      { say: 'Nézzük végig, mi segített! Ha egyforma elemek vannak, a helyüket választjuk ki, vagy osztunk az egyformák faktoriálisával.', show: sor('blue', '1', 'egyformák:   helyeket választok, vagy <b>osztok</b>') },
      { say: 'Ha egy döntés meghatározza a másikat, csak az elsőt kell megszámolni. Így volt a filmeknél.', show: sor('purple', '2', 'ha Pali döntése meghatározza Lilláét:   csak az egyiket számolom') },
      { say: 'Valószínűségnél az összes és a kedvező esetet ugyanúgy számold: itt mindkettőnél számított a kockák sorrendje.', show: sor('green', '3', 'valószínűség:   összes és kedvező <b>ugyanúgy</b> (sorrenddel)') },
      { say: 'És feltételek esetén előbb azokat ültesd le, akikre nincs feltétel.', show: sor('amber', '4', 'feltétel:   előbb a <b>szabadok</b>, aztán a rések') },
    ] },
    // 16
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Az első hiba: a kockapókerben az összes esetet sorrenddel, a kedvezőt sorrend nélkül számolja. Így 2 per 7776 jönne ki, ami 120-szor kevesebb.', show: sor('red', '1', 'összes sorrenddel, kedvező sorrend nélkül   ⟶   2 / 7776 ✗') },
      { say: 'A második: kerek asztalnál a rések számát sorban ülőként számolja.', show: sor('red', '2', 'kerek asztal:   6 fiú között <b>6</b> rés, nem 7') },
      { say: 'A harmadik: az egyenletben elfelejti ellenőrizni, hogy a gyök pozitív egész-e.', show: sor('red', '3', 'faktoriálisos egyenlet:   n pozitív <b>egész</b>, a −8 kiesik') },
      { say: 'Mindháromra ugyanaz a válasz: írd le, mit számolsz, és ellenőrizd!', show: jegyzet('Írd le, mit számolsz, és ellenőrizd!') },
    ] },
    // 17
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Ügyes voltál, ez 29 pontnyi emelt szintű érettségi feladat és egy gyakorló feladat volt! És itt a házi kihívás: 3 piros, 3 kék és 2 zöld golyót sorba rakunk, az egyforma színűeket nem különböztetjük meg. Hány sorrend van, ha a két zöld nem kerülhet egymás mellé?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: '<b>3 piros, 3 kék és 2 zöld</b> golyót egy sorba rakunk (az azonos színűeket nem különböztetjük meg). Hány sorrend van, ha a <b>két zöld golyó nem kerülhet egymás mellé</b>?' } },
      { say: 'Segítségül: számold meg az összeset, és vond le azokat, ahol a két zöld egymás mellett van! Itt ez az ellentett tényleg jó, mert csak két zöld golyó van.', show: jegyzet('Összes − a két zöld egymás mellett (egy blokk)') },
      { say: 'Ellenőrzésnek elárulom: 420 jön ki. Ügyes voltál, szia!', show: eredmeny('✓ 420      Ügyes voltál! 💪') },
    ] },
  ],
};
