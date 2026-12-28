// Érettségi · 1. Halmazok és logika · 1.1 Halmazok, halmazműveletek, Venn-diagram · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/01-halmazok-logika/01-halmazmuveletek (theory.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, SZUNET, lev } = require('../../../../engine/elemek');
const { ket, harom } = require('../../../../engine/halmazabra');

// a végig használt példa: A = {1; 2; 4; 6}, B = {2; 3; 6; 9}, U = {1; …; 10}
const AB = (id) => [ket({ id, ertek: { a: [1, 4], ab: [2, 6], b: [3, 9], ki: [5, 7, 8, 10] }, size: 62 }),
  { t: 'do', id, put: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], delay: 4.2 }];
// a tábor: úszás 22, foci 18, tánc 15
const TABOR = (id) => harom({ id, u: 'Tábor: 40 fő', nevek: ['Ú', 'F', 'T'], cimkek: ['Úszás (22)', 'Foci (18)', 'Tánc (15)'],
  ertek: { abc: 3, ab: 5, ac: 4, bc: 2, a: 10, b: 8, c: 6, ki: 2 } });

module.exports = {
  id: 'erettsegi_1_1_halmazmuveletek',
  course: 'Érettségi · 1. Halmazok és logika',
  lesson: 'Halmazok, halmazműveletek, Venn-diagram',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Üdvözöllek az érettségi felkészítőben! Az első témánk a halmazok.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy fejtörővel! Megkérdeztek 100 embert. 70-en szeretik a kávét, 60-an a teát, és mindenki szereti legalább az egyiket. De 70 meg 60 az 130! Hogy lehet ez? Hányan szeretik mindkettőt?',
      show: [{ t: 'emojik', e: ['☕', '🍵'], size: 120, at: 0.15 }, { t: 'iras', text: '70 + 60 = 130 > 100', at: 0.6 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Gondolkozz rajta, a videó közben megkapod a választ!',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: a négy halmazműveletről, a Venn-diagram kitöltéséről, a logikai szitáról, és arról, hogyan kérdezik ezt az érettségin.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A négy halmazművelet', szo: 'halmazműveletről' },
        { html: 'Venn-diagram kitöltése', szo: 'venn' },
        { html: 'Logikai szita', szo: 'szitáról' },
        { html: 'Így kérdezik az érettségin', szo: 'érettségin' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 1. Halmazok és logika · 1.1', title: 'Halmazok, halmazműveletek, Venn-diagram', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Miért pont ezzel kezdünk? Azért, mert ez az egyik legbiztosabb pontszerző téma! Átnéztem a 2020 óta megírt középszintű feladatsorokat, és amelyik a kezembe került, mindegyikben volt halmazos feladat.',
        show: kiemelt('blue', 'Biztos pontok', 'Minden átnézett középszintű feladatsorban volt <b>halmazos feladat</b>.') },
      { say: 'Az első részben ez rövid, 2–3 pontos feladat: két halmaz metszete, uniója, különbsége.',
        show: sor('green', 'I.', '<b>I. rész:</b> metszet, unió, különbség – 2–3 pont') },
      { say: 'A második részben hosszabb, szöveges feladat jön, sokszor három halmazzal. Ez akár 8 pontot is érhet.',
        show: sor('purple', 'II.', '<b>II. rész:</b> szöveges feladat, gyakran 3 halmazzal – akár 8 pont') },
      { say: 'A videó végére mindkettőre lesz biztos módszered.',
        show: jegyzet('Nem magolni kell: két módszert kell jól begyakorolni!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Halmaz, elem, részhalmaz', steps: [
      { say: 'Gyorsan ismételjük át az alapokat! Legyen A az a halmaz, amelynek elemei 1, 2, 4 és 6. A sorrend nem számít, és minden elemet csak egyszer írunk le.',
        show: sor('blue', 'A', 'A = {1; 2; 4; 6}     |A| = 4') },
      { say: 'A 4 eleme az A halmaznak, az 5 viszont nem eleme. Ezeket a jeleket elemekre használjuk.',
        show: sor('indigo', '∈', '4 ∈ A      5 ∉ A') },
      { say: 'Ha egy halmaz minden eleme benne van A-ban, akkor az a halmaz részhalmaza A-nak. Például a 2, 6 halmaz részhalmaza A-nak.',
        show: sor('purple', '⊆', '{2; 6} ⊆ A') },
      { say: 'Az üres halmaznak egyetlen eleme sincs, és minden halmaznak részhalmaza.',
        show: sor('cyan', '∅', '∅ = { }      ∅ ⊆ A') },
      { say: 'A leggyakoribb hiba a két jel összekeverése. A 2 egy szám, tehát elem. A kapcsos zárójelbe tett 2 viszont már halmaz.',
        show: jegyzet('Elem ⟶ <b>∈</b>      halmaz ⟶ <b>⊆</b>') },
    ] },
    // 4
    { kicker: 'Műveletek', title: 'Metszet és unió', steps: [
      { say: 'Jöjjenek a műveletek! Az alaphalmaz az 1-től 10-ig terjedő egész számok halmaza. A elemei: 1, 2, 4, 6. B elemei: 2, 3, 6, 9. A 2 és a 6 mindkettőben benne van, ezért középre kerül.',
        show: AB('m') },
      { say: 'A metszet a közös rész: azok az elemek, amelyek A-ban is és B-ben is benne vannak. Ez a 2 és a 6.',
        show: [{ t: 'do', id: 'm', shade: 'A∩B', tone: 'indigo' }, sor('indigo', '∩', '<b>Metszet (és):</b>  A ∩ B = {2; 6}')] },
      { say: 'Az unió az egyesítés: minden, ami legalább az egyikben benne van. Tehát 1, 2, 3, 4, 6 és 9. A közös elemeket itt is csak egyszer írjuk le!',
        show: [{ t: 'do', id: 'm', shade: 'A∪B', tone: 'purple' }, sor('purple', '∪', '<b>Unió (vagy):</b>  A ∪ B = {1; 2; 3; 4; 6; 9}')] },
    ] },
    // 5
    { kicker: 'Műveletek', title: 'Különbség', steps: [
      { say: 'A harmadik művelet a különbség. Maradunk ugyanannál a két halmaznál.',
        show: AB('k') },
      { say: 'A mínusz B: ami A-ban benne van, de B-ben nincs. Vagyis A-ból kidobjuk a közös részt. Marad az 1 és a 4.',
        show: [{ t: 'do', id: 'k', shade: 'A\\B', tone: 'red' }, sor('red', '\\', 'A \\ B = {1; 4}     A-ban igen, B-ben nem')] },
      { say: 'És fordítva? B mínusz A: ami B-ben benne van, de A-ban nincs. Ez a 3 és a 9. Egészen más halmaz! Itt tehát számít a sorrend.',
        show: [{ t: 'do', id: 'k', shade: 'B\\A', tone: 'green' }, sor('green', '\\', 'B \\ A = {3; 9}     <b>a sorrend számít!</b>')] },
    ] },
    // 6
    { kicker: 'Műveletek', title: 'Komplementer', steps: [
      { say: 'A negyedik a komplementer, vagyis a kiegészítő halmaz. Itt nagyon fontos, mi az alaphalmaz. Nálunk az 1-től 10-ig terjedő egészek.',
        show: AB('c') },
      { say: 'Az A komplementere minden, ami az alaphalmazban benne van, de A-ban nincs. Ezt felülvonással jelöljük. Besatírozom: az A-n kívüli rész.',
        show: [{ t: 'do', id: 'c', shade: "A'", tone: 'cyan' }, sor('cyan', '′', '<span class="kom">A</span> = U \\ A = {3; 5; 7; 8; 9; 10}')] },
      { say: 'Vigyázz, a 3 és a 9 is beletartozik! Igaz, hogy benne vannak B-ben, de most csak az számít, hogy A-n kívül vannak.',
        show: jegyzet('A komplementerhez mindig nézd meg, mi az <b>alaphalmaz</b>!') },
    ] },
    // 7
    { kicker: 'Műveletek', title: 'Két különleges helyzet', steps: [
      { say: 'Van két különleges helyzet, amit az igaz-hamis kérdéseknél szeretnek. Az első: a két halmaznak nincs közös eleme. Ilyenek például a páros és a páratlan számok. Ezeket diszjunkt halmazoknak nevezzük.',
        show: kiemelt('purple', 'Diszjunkt halmazok', 'Nincs közös elemük:  A ∩ B = ∅   ⟹   |A ∪ B| = |A| + |B|') },
      { say: 'A második: az egyik halmaz teljesen benne van a másikban. Például a négyzetek a téglalapok között.',
        show: kiemelt('blue', 'Egymásba ágyazott halmazok', 'B ⊆ A   (például: négyzetek ⊆ téglalapok)') },
      { say: 'Ilyenkor az unió a nagyobbik halmaz, hiszen a kisebbik nem tesz hozzá semmit.',
        show: sor('purple', '∪', 'A ∪ B = A     a nagyobbik') },
      { say: 'A metszet pedig a kisebbik halmaz.',
        show: sor('indigo', '∩', 'A ∩ B = B     a kisebbik') },
    ] },
    // 8
    { kicker: 'Venn-diagram', title: 'A Venn-diagram négy része', steps: [
      { say: 'Most térjünk át a szöveges feladatokra! Itt már nem az elemeket írjuk a diagramba, hanem azt, hogy hányan vannak. Két halmaz négy részre osztja az alaphalmazt.',
        show: ket({ id: 'n', nevek: ['A', 'B'], ertek: { ab: 'mindkettő', a: 'csak A', b: 'csak B', ki: 'egyik sem' }, size: 54 }) },
      { say: 'Középen vannak azok, akik mindkettőbe beletartoznak.', show: { t: 'do', id: 'n', put: [0], shade: 'A∩B', tone: 'indigo' } },
      { say: 'Bal oldalon azok, akik csak A-ba tartoznak, jobb oldalon azok, akik csak B-be.', show: { t: 'do', id: 'n', put: [1, 2], shade: '(A\\B)∪(B\\A)', tone: 'amber' } },
      { say: 'Kívül pedig azok, akik egyikbe sem.', show: { t: 'do', id: 'n', put: [3], shade: "(A∪B)'", tone: 'cyan' } },
      { say: 'A négy rész nem fedi egymást, ezért ha mind a négyet összeadod, pontosan az alaphalmaz létszámát kapod. Ez lesz a legjobb ellenőrzés!',
        show: jegyzet('A négy rész összege = az <b>egész</b> alaphalmaz. Ezzel ellenőrizz!') },
    ] },
    // 9
    { kicker: 'Logikai szita', title: 'Szita két halmazra', steps: [
      { say: 'Hányan vannak az unióban? Az első ötlet, hogy összeadjuk a két létszámot. De nézd csak: A-t megszámoljuk, ebben benne van a közös rész is.',
        show: [ket({ id: 'sz', ertek: {} }), { t: 'do', id: 'sz', shade: 'A', tone: 'blue', delay: 4.2 }] },
      { say: 'Aztán megszámoljuk B-t, és ebben megint benne van a közös rész!',
        show: { t: 'do', id: 'sz', shade: 'B', tone: 'green' } },
      { say: 'A közös részt tehát kétszer számoltuk. Ezért egyszer le kell vonni.',
        show: { t: 'do', id: 'sz', shade: 'A∩B', tone: 'red', tag: { text: 'kétszer!', x: 840, y: 205, tone: 'red' } } },
      { say: 'Ez a logikai szita: az unió elemszáma egyenlő A elemszáma, plusz B elemszáma, mínusz a metszet elemszáma.',
        show: eredmeny('|A ∪ B| = |A| + |B| − |A ∩ B|') },
    ] },
    // 10
    { kicker: 'Logikai szita', title: 'A videó eleji fejtörő', steps: [
      { say: 'Most már meg tudjuk oldani a videó eleji kérdést! 100 ember, 70 kávés, 60 teás, és mindenki szereti legalább az egyiket. Hányan szeretik mindkettőt?',
        show: kiemelt('blue', '☕ 🍵 A fejtörő', '100 ember, 70 kávés, 60 teás, mindenki szereti legalább az egyiket. Hányan szeretik <b>mindkettőt</b>?') },
      { say: 'Mivel mindenki szeret legalább egyet, az unió maga a 100 ember.',
        show: sor('blue', '•', '|K ∪ T| = 100') },
      { say: 'Írjuk be a szitába: 100 egyenlő 70 meg 60 mínusz a metszet. Vagyis 100 egyenlő 130 mínusz a metszet.',
        show: [lev('100', '70 + 60 − |K ∩ T|', 'összevonás'), lev('100', '130 − |K ∩ T|', '+ |K ∩ T|')] },
      { say: 'Mindkét oldalhoz hozzáadjuk a metszetet: 100 meg a metszet egyenlő 130. Aztán kivonunk 100-at: a metszet 30.',
        show: [lev('100 + |K ∩ T|', '130', '− 100'), lev('|K ∩ T|', '30')] },
      { say: 'Tehát 30 ember szereti mindkettőt. Ennyi embert számoltunk kétszer, ezért jött ki 130.',
        show: valasz('<b>30</b> ember szereti mindkettőt') },
      { say: 'Csak kávét így 40-en, csak teát 30-an szeretnek. Ellenőrizzük: 40 meg 30 meg 30 az pontosan 100.',
        show: sor('green', '✓', 'Ellenőrzés:  40 + 30 + 30 = 100') },
    ] },
    // 11
    { kicker: 'Három halmaz', title: 'Belülről kifelé!', steps: [
      { say: 'És most jön a három halmaz! Ettől sokan félnek, pedig van rá egy biztos módszer. Egy 40 fős táborban 22-en úsznak, 18-an fociznak, 15-en táncolnak.',
        show: TABOR('h1') },
      { say: 'Úszik és focizik 8, úszik és táncol 7, focizik és táncol 5 gyerek. Mindhármat 3-an csinálják. Írd fel magadnak ezeket a számokat!',
        show: sor('blue', '📋', 'Ú és F: 8     Ú és T: 7     F és T: 5     mindhárom: 3') },
      { say: 'Az aranyszabály: mindig belülről kifelé haladj! Először a középső rész jön, ahol mindhárom halmaz találkozik. Ide írjuk a 3-at.',
        show: { t: 'do', id: 'h1', shade: 'Ú∩F∩T', tone: 'red', put: [0] } },
    ] },
    // 12
    { kicker: 'Három halmaz', title: 'A tábor végigszámolva', steps: [
      { say: 'Folytassuk! Középen már ott a 3.', show: [TABOR('h2'), { t: 'do', id: 'h2', put: [0], delay: 4.2 }] },
      { say: 'Úszik és focizik 8 gyerek. De ebben a 8-ban benne van az a 3 is, aki mindhármat csinálja! Tehát ide 8 mínusz 3, azaz 5 kerül.',
        show: { t: 'do', id: 'h2', shade: '(Ú∩F)\\T', tone: 'amber', put: [1] } },
      { say: 'Ugyanígy úszás és tánc: 7 mínusz 3, az 4. Foci és tánc: 5 mínusz 3, az 2.',
        show: { t: 'do', id: 'h2', shade: '(Ú∩T\\F)∪(F∩T\\Ú)', tone: 'amber', put: [2, 3] } },
      { say: 'Most jön a csak úszás. Összesen 22-en úsznak, ebből már beírtunk 5-öt, 3-at és 4-et, az 12. Marad 10.',
        show: { t: 'do', id: 'h2', shade: 'Ú\\(F∪T)', tone: 'blue', put: [4] } },
      { say: 'Csak foci: 18 mínusz 10, az 8. Csak tánc: 15 mínusz 9, az 6.',
        show: { t: 'do', id: 'h2', shade: '(F\\(Ú∪T))∪(T\\(Ú∪F))', tone: 'green', put: [5, 6] } },
      { say: 'Adjuk össze a belső részeket: 38. A tábor 40 fős, tehát 2 gyerek egyiket sem csinálja. Ők kívülre kerülnek.',
        show: { t: 'do', id: 'h2', shade: "(Ú∪F∪T)'", tone: 'cyan', put: [7] } },
    ] },
    // 13
    { kicker: 'Három halmaz', title: 'Szita három halmazra', steps: [
      { say: 'Ugyanez képlettel is megy. Először összeadjuk a három létszámot: 22 meg 18 meg 15, az 55.',
        show: sor('blue', '+', 'egyesek:   22 + 18 + 15 = 55') },
      { say: 'Ebben a páros metszeteket kétszer számoltuk, ezért levonjuk őket: 8 meg 7 meg 5, az 20.',
        show: sor('red', '−', 'párok:   8 + 7 + 5 = 20') },
      { say: 'Csakhogy a középső részt így háromszor adtuk hozzá, és háromszor vontuk le. Teljesen kiesett! Ezért egyszer vissza kell adni.',
        show: sor('green', '+', 'mindhárom:   3') },
      { say: '55 mínusz 20 plusz 3, az 38. Pont annyi, amennyi a diagramból kijött!',
        show: eredmeny('55 − 20 + 3 = <b>38</b>') },
      { say: 'Az előjelek sorrendje: plusz, mínusz, plusz. Ha csak a végeredmény kell, a képlet a gyorsabb. Ha azt is kérdezik, hányan csinálnak pontosan egyet, akkor rajzolj!',
        show: kiemelt('indigo', 'Szita három halmazra', '|A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|') },
    ] },
    // 14
    { kicker: 'Csapdák', title: 'Figyelj a „csak” szóra!', steps: [
      { say: 'Két csapdát mutatok, amin sok pont elúszik. Az első a „csak” szó. Ha azt olvasod, hogy „8-an úsznak és fociznak”, abban azok is benne vannak, akik táncolnak is.',
        show: [{ ...harom({ id: 'cs', nevek: ['Ú', 'F', 'T'], ertek: {} }), h: 640 }, { t: 'do', id: 'cs', shade: 'Ú∩F', tone: 'blue', delay: 5.2 }] },
      { say: 'Itt még le kell vonni a középső részt.', show: sor('blue', '8', '„Úszik és focizik”  ⟶  a középső rész is benne van, le kell vonni!') },
      { say: 'De ha azt olvasod, hogy „5-en úsznak és fociznak, de nem táncolnak”, akkor ez már csak ez a kis rész. Ebből nem szabad még egyszer levonni semmit!',
        show: [{ t: 'do', id: 'cs', shade: '(Ú∩F)\\T', tone: 'amber' }, sor('amber', '5', '„<b>Csak</b> úszik és focizik”  ⟶  ez már a kész szám, azonnal beírható')] },
    ] },
    // 15
    { kicker: 'Csapdák', title: 'Oszthatóság: nem a szorzat kell!', steps: [
      { say: 'A második csapda az oszthatóságnál van. 1-től 100-ig hány szám osztható 6-tal vagy 8-cal?',
        show: kiemelt('blue', 'Kérdés', '1-től 100-ig hány egész szám osztható <b>6-tal vagy 8-cal</b>?') },
      { say: '6-tal osztható 16 szám, 8-cal osztható 12 szám. Ezt egy-egy osztással megkapod, a maradékot eldobod.',
        show: sor('blue', '1', '100 : 6 ⟶ <b>16</b> szám       100 : 8 ⟶ <b>12</b> szám') },
      { say: 'Mi a közös rész? Sokan azt mondják: a 48-cal oszthatók, mert 6-szor 8 az 48. Ez hibás! A 24 is osztható 6-tal is és 8-cal is.',
        show: sor('red', '✗', '<s>6 · 8 = 48-cal oszthatók</s>', 'Hibás') },
      { say: 'A legkisebb közös többszörös kell, az pedig 24. 24-gyel osztható 4 szám van: 24, 48, 72 és 96.',
        show: sor('green', '2', 'legkisebb közös többszörös: 24   ⟶   <b>4</b> szám') },
      { say: 'A szitával: 16 meg 12 mínusz 4, az 24.',
        show: valasz('16 + 12 − 4 = <b>24</b> szám') },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Ez egy igazi érettségi feladat 2024-ből. Egy pékségben az első 30 vevő közül 22-en fehér kenyeret, 17-en rozskenyeret vettek. Hányan vettek mindkettőből, ha mindenki vett legalább az egyikből?',
        show: feladat(0, 1, '2024. október · I. rész, 3.', 2, 'Az első 30 vevő közül 22-en fehér kenyeret, 17-en rozskenyeret vettek. Hányan vettek <b>mindkettőből</b>, ha mind a 30 vevő vett valamelyikből?') },
      SZUNET(),
      { say: 'Mindenki vett kenyeret, tehát az unió 30. A 22 meg a 17 összege 39. Ez 9-cel több, mint 30.',
        show: sor('blue', '1', '22 + 17 = 39,   de csak 30 vevő volt') },
      { say: 'Tehát 9-en vettek mindkét fajtából. Ugyanaz a gondolat, mint a kávénál és a teánál!',
        show: valasz('39 − 30 = <b>9</b> vevő') },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Metszet: mindkettőben benne van. Unió: legalább az egyikben. Különbség: az elsőben igen, a másodikban nem. Komplementer: ami kívül marad.',
        show: sor('indigo', '∩', 'A ∩ B  és      A ∪ B  vagy      A \\ B  csak A      <span class="kom">A</span>  kívül') },
      { say: 'Venn-diagramot mindig belülről kifelé tölts ki!',
        show: sor('purple', '◎', 'Venn-diagram:  <b>belülről kifelé</b>') },
      { say: 'A szita két halmazra: a két létszám összege mínusz a közös rész. Három halmazra: plusz, mínusz, plusz.',
        show: sor('green', '#', 'Szita:  |A ∪ B| = |A| + |B| − |A ∩ B|      három halmaznál:  +  −  +') },
      { say: 'Figyelj a „csak” szóra, és a végén mindig add össze a részeket ellenőrzésnek!',
        show: sor('amber', '!', 'Figyelj a <b>„csak”</b> szóra, és ellenőrizz összeadással!') },
      { say: 'A következő videóban igazi érettségi feladatokat oldunk meg együtt. Ügyes voltál, szia!',
        show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
