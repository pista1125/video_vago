// Érettségi · 1. Halmazok és logika · 1.1 Halmazműveletek · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok, a pontozás a javítási-értékelési útmutatókból (5 feladat, 27 pont),
// két saját gyakorló feladat és egy gyakorló házi kihívás. Az 1., 3. és 7. feladat korábban az emelt tananyag végén volt.
// Párja: ../emelt_tananyag. Hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, SZUNET, lev } = require('../../../../engine/elemek');
const { harom } = require('../../../../engine/halmazabra');
const K = (x) => `<span class="kom">${x}</span>`;
const GY = 'Gyakorló feladat';

module.exports = {
  id: 'erettsegi_1_1_emelt_halmazmuveletek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 1. Halmazok és logika',
  lesson: 'Halmazműveletek – emelt szintű feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az emelt szintű halmazos videóban megismerted a De Morgan-azonosságokat és a legalább, legfeljebb típusú kérdéseket. Most jöjjenek a feladatok!',
      show: [{ t: 'nev', at: 0.1 }, { t: 'cimke', html: '🎓 Emelt szint', at: 0.5 }] },
    { say: 'Egy kis fejtörő a kezdéshez: egy 30 fős osztályban 24-en fociznak, 22-en kosaraznak és 20-an úsznak. Biztos, hogy van olyan, aki mindhármat csinálja?',
      show: [{ t: 'iras', text: '30 fő:  24 · 22 · 20', at: 0.3 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Hét feladat vár rád, ebből öt igazi emelt szintű érettségi feladat, összesen 27 pontért. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.55 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Lesz szélsőérték, azonosság bizonyítása, oszthatóság szitával, számjegyes halmazok, dobókockás Venn-diagram, és a végén egy egyenletrendszeres nagy feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Legalább, legfeljebb', szo: 'szélsőérték' },
        { html: 'Azonosság bizonyítása', szo: 'azonosság' },
        { html: 'Szita és számjegyek', szo: 'szitával' },
        { html: 'Egyenletrendszer', szo: 'egyenletrendszeres' }] } },
    { say: 'Papírt, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 1.1', title: 'Halmazműveletek – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: 'I. rész', title: '1. feladat: A társasház lakói', steps: [
      { say: 'Az első feladat 2022 májusából való. Egy társasházban 50-en laknak. A lakók 38 százaléka nő, 32 százaléka szemüveges. Legalább, illetve legfeljebb hány nem szemüveges férfi lehet?',
        show: feladat(1, 2, '2022. május · I. rész, 3. a)', 5, 'Egy társasházban 50-en laknak. A lakók 38%-a nő, 32%-a szemüveges.\nLegalább, illetve legfeljebb hányan lehetnek a lakók között a <b>nem szemüveges férfiak</b>?') },
      SZUNET(),
      { say: 'Előbb a létszámok: 19 nő, tehát 31 férfi. 16 szemüveges, tehát 34 nem szemüveges.', show: sor('blue', '1', 'férfi: 50 − 19 = 31      nem szemüveges: 50 − 16 = 34') },
      { say: 'Legfeljebb 31, ha egyik férfi sem szemüveges.', show: sor('purple', '2', 'legfeljebb <b>31</b>:  ha egyik férfi sem szemüveges') },
      { say: 'Legalább 31 mínusz 16, az 15, ha minden szemüveges lakó férfi. A képlettel is ennyi: 31 meg 34 mínusz 50.',
        show: sor('green', '3', 'legalább 31 − 16 = <b>15</b>:  ha minden szemüveges férfi') },
      { say: 'Az öt pontból kettő a létszámokért jár, a többi a két határért és az indoklásukért. Mindkét határnál mondd meg, mikor valósul meg!', show: pontok('létszámok 2 + legfeljebb 1 + legalább 2') },
    ] },
    // 3
    { kicker: 'Bizonyítás', title: '2. feladat: Azonosság három halmazra', steps: [
      { say: 'A második egy gyakorló feladat, de az emelt szóbelin és az írásbelin is előjöhet ilyen. Bizonyítsd be, hogy A mínusz B unió C egyenlő A mínusz B, metszet A mínusz C!',
        show: feladat(2, 2, GY, null, 'Bizonyítsd be, hogy tetszőleges A, B, C halmazokra:\n<b>A \\ (B ∪ C) = (A \\ B) ∩ (A \\ C)</b>') },
      { say: 'Segítségül: válassz egy tetszőleges x elemet, és kövesd végig!', show: jegyzet('Elemmódszer: legyen x tetszőleges elem!') },
      SZUNET(),
    ] },
    // 4
    { kicker: 'Bizonyítás', title: '2. megoldás: mit állítunk?', steps: [
      { say: 'Először nézzük meg ábrán, mit állítunk! A bal oldal: A-nak az a része, amely sem B-be, sem C-be nem lóg bele.',
        show: [harom({ id: 'z', u: 'U', ertek: {} }), { t: 'do', id: 'z', shade: 'A\\(B∪C)', tone: 'purple', delay: 5 }] },
      { say: 'A jobb oldal: A mínusz B és A mínusz C közös része. Az A mínusz B-ből levágjuk azt, ami C-be lóg. Ugyanaz a tartomány marad!',
        show: { t: 'do', id: 'z', shade: '(A\\B)∩(A\\C)', tone: 'amber' } },
      { say: 'Az ábra megmutatja, mit kell bizonyítani, de még nem bizonyítás. Jöjjön az elemmódszer!', show: jegyzet('Egy satírozott ábra <b>nem bizonyítás</b>!') },
    ] },
    // 5
    { kicker: 'Bizonyítás', title: '2. megoldás: elemmódszer', steps: [
      { say: 'Az elemmódszer. x pontosan akkor eleme a bal oldalnak, ha benne van A-ban, és nincs benne B unió C-ben.', show: sor('indigo', '1', 'x ∈ A \\ (B ∪ C)   ⟺   x ∈ A   és   x ∉ B ∪ C') },
      { say: 'Az unióban akkor nincs benne, ha sem B-ben, sem C-ben nincs benne.', show: sor('indigo', '2', '⟺   x ∈ A   és   x ∉ B   és   x ∉ C') },
      { say: 'Az x benne van A-ban kijelentést kétszer is leírhatjuk, és párokba rendezzük: x benne van A-ban, de B-ben nem; és x benne van A-ban, de C-ben nem.', show: sor('indigo', '3', '⟺   (x ∈ A és x ∉ B)   és   (x ∈ A és x ∉ C)') },
      { say: 'Ez pedig éppen azt jelenti, hogy x eleme a két különbség metszetének. Minden lépés oda-vissza igaz, kész a bizonyítás!', show: valasz('⟺   x ∈ (A \\ B) ∩ (A \\ C)   ✓') },
      { say: 'A tipikus hiba, hogy valaki csak egy ábrát rajzol be. Írd le a lépéseket, vagy számozd meg a nyolc tartományt, és sorold fel mindkét oldalét!', show: jegyzet('Bizonyítás: elemmódszer vagy számozott tartományok, nem egy rajz!') },
    ] },
    // 6
    { kicker: 'I. rész', title: '3. feladat: Egyikkel sem osztható', steps: [
      { say: 'A harmadik feladat 2026 májusából való. A 300-nál nem nagyobb pozitív egészek között hány olyan van, amelyik sem 2-vel, sem 3-mal, sem 5-tel nem osztható?',
        show: feladat(3, 2, '2026. május · I. rész, 3. a)', 5, 'Legyen H a 300-nál nem nagyobb pozitív egész számok halmaza.\nHány olyan eleme van H-nak, amely <b>nem osztható sem 2-vel, sem 3-mal, sem 5-tel</b>?') },
      SZUNET(),
      { say: 'De Morgan szerint ez az unió komplementere. Számoljuk meg tehát azokat, amelyek legalább az egyikkel oszthatók! 2-vel 150, 3-mal 100, 5-tel 60.',
        show: sor('blue', '1', '2-vel: 150      3-mal: 100      5-tel: 60') },
      { say: 'A párok: 6-tal 50, 10-zel 30, 15-tel 20. Mindhárommal, vagyis 30-cal 10.', show: sor('indigo', '2', '6-tal: 50      10-zel: 30      15-tel: 20      30-cal: 10') },
      { say: 'Szita: 310 mínusz 100 plusz 10, az 220. A válasz 300 mínusz 220, vagyis 80.', show: valasz('300 − (310 − 100 + 10) = 300 − 220 = <b>80</b>') },
      { say: 'Van egy ügyes gyorsítás is: 30-asával ismétlődik a minta. Az első 30 szám között 8 ilyen van, és 300-ig tízszer ismétlődik. 8-szor 10, az 80.',
        show: jegyzet('Másképp: 1–30 között 8 ilyen szám van,   8 · 10 = 80') },
    ] },
    // 7
    { kicker: 'II. rész', title: '4. feladat: Számjegyes halmazok', steps: [
      { say: 'A negyedik feladat 2020 októberéből való. Az alaphalmaz a háromjegyű pozitív egészek halmaza. A-ban azok vannak, amelyekben van 1-es, B-ben, amelyekben van 2-es, C-ben, amelyekben van 3-as számjegy. Hány eleme van az A mínusz B metszet C halmaznak?',
        show: feladat(4, 2, '2020. október · II. rész, 8. a)', 5, 'Legyen az alaphalmaz a háromjegyű pozitív egész számok halmaza. Az A halmaz elemei azok a háromjegyű számok, amelyekben van 1-es, a B halmaz elemei azok, amelyekben van 2-es, a C halmaz elemei pedig azok, amelyekben van 3-as számjegy.\n<b>Hány eleme van az A \\ (B ∩ C) halmaznak?</b>') },
      SZUNET(),
      { say: 'Kezdjük az A-val! „Van benne 1-es”: ilyenkor könnyebb a komplementert számolni. Háromjegyű szám 900 van.', show: sor('blue', '1', 'háromjegyű számok: 9 · 10 · 10 = 900') },
      { say: 'Amelyikben nincs 1-es: az első jegy nem lehet se 0, se 1, az 8 lehetőség. A másik két helyre 9-9 jegy jöhet. Ez 648.', show: sor('blue', '2', `nincs benne 1-es (${K('A')}): 8 · 9 · 9 = 648`) },
      { say: 'Tehát A-nak 900 mínusz 648, vagyis 252 eleme van.', show: sor('indigo', '3', '|A| = 900 − 648 = 252') },
      { say: 'Ebből kell elhagyni azokat, amelyekben 2-es és 3-as is van. Ezekben 1-es, 2-es és 3-as is van, tehát pontosan az 1, 2, 3 jegyekből állnak. Ez 3 faktoriális, vagyis 6 szám: 123, 132, és így tovább.',
        show: sor('purple', '4', 'A ∩ B ∩ C:   123, 132, 213, 231, 312, 321   ⟶   6 szám') },
      { say: 'A válasz: 252 mínusz 6, az 246.', show: valasz('|A \\ (B ∩ C)| = 252 − 6 = <b>246</b>') },
      { say: 'Az útmutató szerint a 900, a 648, a 252, a 6 és a 246 is egy-egy pont. A tipikus hiba, hogy valaki B metszet C összes elemét vonja le, pedig csak azokat kell, amelyek A-ban is benne vannak!',
        show: pontok('900 · 648 · 252 · 6 · 246 ⟶ 1–1 pont.   Csak az A-beli elemeket vond le!') },
    ] },
    // 8
    { kicker: 'II. rész', title: '5. feladat: Két dobókocka a Venn-diagramon', steps: [
      { say: 'Az ötödik feladat 2024 októberéből való. Egy kék és egy zöld kockával dobunk, a kimenetel egy k, z számpár. A-ban azok a párok vannak, amelyeknél az összeg prím. B-ben, amelyeknél a szorzat prím. C-ben, amelyeknél a két szám egyenlő.',
        show: feladat(5, 2, '2024. október · II. rész, 5. d)', 5, 'Egy kék és egy zöld dobókockával dobunk; (k, z): a kék kockával k-t, a zölddel z-t dobtunk. H: az összes lehetséges (k, z) számpár.\nA = {(k, z) | k + z prím}      B = {(k, z) | k · z prím}      C = {(k, z) | k = z}\nSatírozással jelölje a Venn-diagramon a H-nak azt a részhalmazát, amelyik <b>üres halmaz</b>! A többi tartományba írjon egy-egy megfelelő számpárt!') },
      SZUNET(),
    ] },
    // 9
    { kicker: 'II. rész', title: '5. megoldás: melyik rész üres?', steps: [
      { say: 'Mikor prím egy szorzat? Csak akkor, ha az egyik tényező 1, a másik prím. Ha a két szám egyenlő, a szorzat k négyzet, ami sosem prím. Tehát B metszet C üres!',
        show: [harom({ id: 'k', u: 'H', ertek: { ac: '(1; 1)', ab: '(1; 2)', a: '(2; 3)', b: '(1; 3)', c: '(2; 2)', ki: '(2; 4)' }, size: 46 }),
          { t: 'do', id: 'k', shade: 'B∩C', tone: 'red', delay: 5 }] },
      { say: 'Most minden más tartományba keresünk egy párt. Az 1, 1: az összeg 2, prím, a két szám egyenlő, a szorzat 1, nem prím. Ez az A és C közös része.', show: { t: 'do', id: 'k', put: [0] } },
      { say: 'Az 1, 2: összeg 3, szorzat 2, mindkettő prím. Ez A és B közös része, C-n kívül.', show: { t: 'do', id: 'k', put: [1] } },
      { say: 'Csak A: a 2, 3, az összeg 5, a szorzat 6. Csak B: az 1, 3, a szorzat 3, de az összeg 4.', show: { t: 'do', id: 'k', put: [2, 3] } },
      { say: 'Csak C: a 2, 2, az összeg 4, nem prím. És kívül: a 2, 4, sem az összeg, sem a szorzat nem prím.', show: { t: 'do', id: 'k', put: [4, 5] } },
      { say: 'Itt nem kell indokolni, de egy rossz pár elrontja a tartományt. Nyolc helyes tartomány 5 pont, hét helyes 4 pont, és így tovább lefelé. Az üres részt satírozni kell!',
        show: pontok('8 jó tartomány: 5 p, 7: 4 p, 5–6: 3 p, 3–4: 2 p, 1–2: 1 p') },
    ] },
    // 10
    { kicker: 'Szélsőérték', title: '6. feladat: A videó eleji fejtörő', steps: [
      { say: 'És most a videó eleji kérdés, gyakorló feladatként! 30 fős osztály: 24-en fociznak, 22-en kosaraznak, 20-an úsznak. Legalább hányan csinálják mindhármat? És legfeljebb hányan?',
        show: feladat(6, 3, GY, null, 'Egy 30 fős osztályban 24-en fociznak, 22-en kosaraznak és 20-an úsznak.\n<b>Legalább</b>, illetve <b>legfeljebb</b> hányan űzik mindhárom sportot?') },
      { say: 'Segítségül: nézd azokat, akik valamelyiket nem csinálják! Itt jön elő a De Morgan.', show: jegyzet(`Ötlet: ${K('F ∩ K ∩ Ú')} = ${K('F')} ∪ ${K('K')} ∪ ${K('Ú')}`) },
      SZUNET(),
    ] },
    // 11
    { kicker: 'Szélsőérték', title: '6. megoldás: a kimaradók', steps: [
      { say: 'Aki nem csinálja mindhármat, az valamelyikből kimarad. Focizni 6-an nem fociznak, kosárlabdázni 8-an nem, úszni 10-en nem.', show: sor('blue', '1', `${K('F')}: 30 − 24 = 6      ${K('K')}: 30 − 22 = 8      ${K('Ú')}: 30 − 20 = 10`) },
      { say: 'Ezek uniója legfeljebb 6 meg 8 meg 10, vagyis 24 fő. Ennyien maradhatnak ki valamiből.', show: sor('indigo', '2', `|${K('F')} ∪ ${K('K')} ∪ ${K('Ú')}| ≤ 6 + 8 + 10 = 24`) },
      { say: 'Tehát mindhármat legalább 30 mínusz 24, vagyis 6-an csinálják. Ez meg is valósulhat: ha a 24 kimaradó mind különböző ember.', show: valasz('legalább 30 − 24 = <b>6</b> fő      (ha a 6, 8, 10 kimaradó mind különböző)') },
      { say: 'Legfeljebb pedig 20-an, a legkisebb csoport létszáma. Ez akkor van, ha minden úszó focizik és kosarazik is.', show: sor('purple', '3', 'legfeljebb <b>20</b> fő      (ha minden úszó focizik és kosarazik is)') },
      { say: 'A fejtörőre tehát a válasz: igen, biztosan van ilyen, sőt legalább 6-an vannak.', show: jegyzet('Mindkét határhoz kell egy példa, amikor <b>pont annyi</b>!') },
    ] },
    // 12
    { kicker: 'II. rész', title: '7. feladat: A selejtraktár', steps: [
      { say: 'Az utolsó feladat a legnehezebb, 7 pontért, 2023 májusából. Egy selejtraktárban a termékek háromféle hibakódot kaphatnak: T, H és E. Olvasd el figyelmesen az adatokat!',
        show: feladat(7, 3, '2023. május · II. rész, 7. c)', 7, 'A selejtes termékek T, H és E kódot kaphatnak, akár többfélét is.\n• A csak T, a csak H és a csak E kódú termékek száma megegyezik.\n• Olyan termék nincs, amelynek háromféle kódja is van.\n• T kódja 35, H kódja 40, E kódja 45 terméknek van.\n• T és E kódja kétszer annyi terméknek van, mint T és H kódja.\n<b>Hány selejtes termék van a raktárban?</b>') },
      SZUNET('Rajzolj halmazábrát, és vezess be ismeretleneket! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 13
    { kicker: 'II. rész', title: '7. megoldás: ismeretlenek az ábrán', steps: [
      { say: 'Rajzoljuk fel! Középre 0 kerül, mert háromféle kódja egyik terméknek sincs.',
        show: [harom({ id: 'r', u: 'Selejt', nevek: ['T', 'H', 'E'], cimkek: ['T (35)', 'H (40)', 'E (45)'], ertek: { abc: '0', a: 'x', b: 'x', c: 'x', ab: 'y', ac: '2y', bc: 'z' } }),
          { t: 'do', id: 'r', put: [0], delay: 5.2 }] },
      { say: 'A három külső rész egyenlő, legyen mind a három x.', show: { t: 'do', id: 'r', shade: '(T\\(H∪E))∪(H\\(T∪E))∪(E\\(T∪H))', tone: 'green', put: [1, 2, 3] } },
      { say: 'T és H kódja y darabnak van, akkor T és E kódja 2y darabnak.', show: { t: 'do', id: 'r', shade: '(T∩H\\E)∪(T∩E\\H)', tone: 'amber', put: [4, 5] } },
      { say: 'A H és E közös részéről semmit sem tudunk, legyen z.', show: { t: 'do', id: 'r', shade: '(H∩E)\\T', tone: 'red', put: [6] } },
    ] },
    // 14
    { kicker: 'II. rész', title: '7. megoldás: egyenletrendszer', steps: [
      { say: 'Írjuk fel a három kört! T: x meg y meg 2y, vagyis x meg 3y egyenlő 35.', show: lev('x + 3y', '35', 'T kör') },
      { say: 'H: x meg y meg z, az 40. E: x meg 2y meg z, az 45.', show: [lev('x + y + z', '40', 'H kör'), lev('x + 2y + z', '45', 'E kör')] },
      { say: 'Vond ki a harmadikból a másodikat! Majdnem minden kiesik, marad y egyenlő 5.', show: lev('y', '5', 'E − H', { uj: true }) },
      { say: 'Ezt beírjuk az első egyenletbe: x meg 15 egyenlő 35. Elveszünk 15-öt: x egyenlő 20.', show: [lev('x + 3 · 5', '35', '− 15', { uj: true }), lev('x', '20')] },
      { say: 'Végül a második egyenletből: 20 meg 5 meg z egyenlő 40. Elveszünk 25-öt: z egyenlő 15.', show: [lev('20 + 5 + z', '40', '− 25', { uj: true }), lev('z', '15')] },
      { say: 'Az összes termék: háromszor x, meg y, meg 2y, meg z. 60 meg 15 meg 15, az 90.', show: valasz('3x + 3y + z = 60 + 15 + 15 = <b>90</b> termék') },
      { say: 'Ne állj meg az ismeretleneknél! A kérdés az összes termék száma volt. Az utolsó összeadás is pontot ér.', show: jegyzet('A végén mindig <b>arra</b> válaszolj, amit kérdeztek!') },
    ] },
    // 15
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Ha „egyik sem” vagy „nincs benne” a kérdés, számold a komplementert, és használd a De Morgant.', show: sor('blue', '1', '„egyik sem”, „nincs benne” ⟶ komplementer + De Morgan') },
      { say: 'Legalább és legfeljebb kérdésnél két dolog kell: a határ, és egy példa, amikor éppen annyi.', show: sor('purple', '2', 'szélsőérték: határ <b>+</b> példa, hogy elérhető') },
      { say: 'Sok ismeretlennél tedd őket az ábrába, és körönként írj fel egy egyenletet.', show: sor('green', '3', 'ismeretlenek az ábrába, körönként egy egyenlet') },
      { say: 'Azonosságnál pedig az ábra csak segítség, a bizonyítás az elemmódszer.', show: sor('amber', '4', 'azonosság: elemmódszer vagy számozott tartományok') },
    ] },
    // 16
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, öt emelt szintű érettségi feladat, 27 pont! Jöjjön a házi kihívás: az 1-től 100-ig terjedő egész számok közül hány nem osztható sem 2-vel, sem 3-mal, sem 7-tel?',
        show: { ...feladat(0, 2, GY, null, 'Az 1, 2, 3, …, 100 számok közül hány olyan van, amely <b>nem osztható sem 2-vel, sem 3-mal, sem 7-tel</b>?'), cim: '🏠 Házi kihívás' } },
      { say: 'Vigyázz, itt a 100 nem osztható 3-mal és 7-tel! A hányadosoknak csak az egész részét veheted. A végeredmény 28.', show: jegyzet('Ötlet: 100 : 3 ⟶ 33,   100 : 7 ⟶ 14,   100 : 42 ⟶ 2.   Végeredmény: 28') },
      { say: 'A következő emelt szintű feladatmegoldó videóban a részhalmazokkal és a végtelen halmazokkal folytatjuk. Szia!', show: eredmeny('Folytatjuk a számhalmazokkal! 💪') },
    ] },
  ],
};
