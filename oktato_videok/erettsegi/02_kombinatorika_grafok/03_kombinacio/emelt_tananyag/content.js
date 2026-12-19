// Érettségi · 2. Kombinatorika és gráfok · 2.3 Kombináció · EMELT SZINTŰ KIEGÉSZÍTŐ (tananyag + feladatok)
// Forrás: skillup-academy …/graduation/topics/02-kombinatorika-grafok/03-kombinacio (emelt rész); hivatalos (OH) feladatok.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, fej, tabla, cs, tort, alatt, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const { piros: P, kek: K, zold: Z, sarga: S } = A.C;
const CSAPAT = A.kartyak(['Anna', 'B', 'C', 'D', 'E'], { cls: ['piros'], s: 130, h: 110, m: 52 });
const PASCAL = A.pascal(4, { latszik: true, dx: 100, dy: 72 });

module.exports = {
  id: 'erettsegi_2_3_emelt_kombinacio',
  course: 'Érettségi · Emelt szint · 2. Kombinatorika és gráfok',
  lesson: 'Kombináció emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a kombináció emelt szintű kiegészítője.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Öt gombóc fagyit kérsz tálkába, háromféle ízből választhatsz, és egy ízből többet is kérhetsz. Hányféle adag lehet?',
      show: [{ t: 'emoji', e: '🍨', at: 0.1 }, { t: 'iras', text: '5 gombóc, 3 íz', at: 0.3 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Vigyázz, sem a 3 az ötödiken, sem az 5 alatt a 3 nem jó! A videó közben megkapod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.65 }] },
    { say: 'Ma ezekről lesz szó: a golyókról és pálcikákról, a Pascal-szabály bizonyításáról, a binomiális tételről, és négy érettségi feladatról.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Golyók és pálcikák', szo: 'golyókról' }, { html: 'A Pascal-szabály', szo: 'Pascal' },
        { html: 'Binomiális tétel', szo: 'binomiális' }, { html: 'Négy érettségi feladat', szo: 'érettségi' }] } },
    { say: 'Papírt, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 2.3', title: 'Kombináció emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelten?', steps: [
      { say: 'Mi jön hozzá emelt szinten? Először is: az n alatt a k képlete faktoriálisokkal. N faktoriális osztva k faktoriálisszor n mínusz k faktoriálissal.', show: kiemelt('purple', 'A képlet faktoriálisokkal', `${alatt('n', 'k')} = ${tort('n!', 'k! · (n − k)!')}`) },
      { say: 'Második: választás úgy, hogy ugyanazt többször is elviheted. Ez az ismétléses kombináció.', show: sor('blue', '1', 'ismétléses kombináció:   ugyanabból <b>többet is</b> vihetek') },
      { say: 'Harmadik: a binomiális tétel, és vele egy-egy tag megkeresése.', show: sor('green', '2', 'binomiális tétel:   (a + b)<sup>n</sup>') },
      { say: 'És a szóbelin tudni kell bizonyítani is, például a Pascal-háromszög szabályát.', show: sor('amber', '3', 'bizonyítás:   miért működik a Pascal-háromszög?') },
    ] },
    // 3
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: golyók és pálcikák', steps: [
      { say: 'És itt a videó eleji kérdés! Öt gombóc, háromféle íz: vanília, csoki, eper. A sorrend nem számít, de egy ízből több is lehet.', show: kiemelt('blue', 'Fejtörő', '5 gombóc, 3 íz (vanília, csoki, eper), a sorrend nem számít') },
      { say: 'Rajzoljunk le egy adagot! Minden gombóc egy golyó, az ízeket pedig pálcika választja el. Ez itt 2 vanília, 2 csoki és 1 eper.',
        show: [A.abra('g', A.golyok('oo|oo|o'), 'két golyó, pálcika, két golyó, pálcika, egy golyó'), cs('g', { szin: [['g0', S], ['g1', S], ['g3', '#b98563'], ['g4', '#b98563'], ['g6', P]], leir: 'vanília, csoki, eper színezve' })] },
      { say: 'És ez mit jelent? Öt vanília, csoki és eper nulla.', show: [A.abra('h', A.golyok('ooooo||'), 'öt golyó, utána két pálcika'), cs('h', { szin: [['g0+g1+g2+g3+g4', S]] })] },
      { say: 'Minden adaghoz pontosan egy ilyen rajz tartozik, és minden rajzhoz egy adag.', show: jegyzet('Minden adag ⟷ pontosan egy rajz') },
    ] },
    // 4
    { kicker: 'A fejtörő', title: 'Hány ilyen rajz van?', steps: [
      { say: 'Egy rajzban 5 golyó és 2 pálcika van, összesen 7 hely.', show: sor('blue', '1', '5 golyó + 2 pálcika = 7 hely') },
      { say: 'Elég megmondani, melyik két helyen áll pálcika: 7 alatt a 2, az 21.', show: valasz(`${alatt(7, 2)} = <b>21</b> féle adag`) },
      { say: 'Általánosan: n fajtából k darabot választok, egy fajtából többet is. Kell hozzá n mínusz 1 pálcika.', show: kiemelt('purple', 'Ismétléses kombináció', `n fajtából k darab:      ${alatt('n + k − 1', 'k')}`) },
      { say: 'Itt n egyenlő 3, k egyenlő 5: 7 alatt az 5, ami ugyanannyi, mint 7 alatt a 2. A képlet helyett inkább a rajzot jegyezd meg!', show: jegyzet('A rajzot jegyezd meg: golyók + (fajták − 1) pálcika') },
    ] },
    // 5
    { kicker: 'Golyók, pálcikák', title: 'Mindegyikből legalább egy', steps: [
      { say: 'Mi van, ha mindhárom ízből kérsz legalább egyet? Akkor előre kiosztunk egyet-egyet!',
        show: [A.abra('g', A.golyok('oo|oo|o'), '5 gombóc és 2 pálcika'), cs('g', { szin: [['g0', Z], ['g3', Z], ['g6', Z]], leir: 'minden ízből egy gombóc előre kiosztva (zöld)' })] },
      { say: 'Három gombóc már megvan, marad kettő, amit szabadon osztasz el.', show: sor('blue', '1', '5 − 3 = 2 szabad gombóc') },
      { say: 'Két golyó és két pálcika, az 4 hely: 4 alatt a 2, vagyis 6.', show: valasz(`${alatt(4, 2)} = <b>6</b> féle adag`) },
      { say: 'Ugyanez a kérdés így is szólhat: hányféleképpen írható fel az 5 három pozitív egész szám összegeként, ha a sorrend számít?', show: jegyzet('Ugyanez:   x + y + z = 5 pozitív egész megoldásai') },
    ] },
    // 6
    { kicker: 'Bizonyítás', title: 'A Pascal-szabály: Annával vagy Anna nélkül', steps: [
      { say: 'Most bizonyítunk! Miért adja ki a Pascal-háromszögben két szomszédos szám összege az alattuk lévőt?', show: kiemelt('purple', 'Állítás', `${alatt('n', 'k')} = ${alatt('n − 1', 'k − 1')} + ${alatt('n − 1', 'k')}`) },
      { say: 'Vegyünk n embert, köztük Annát. K embert választunk ki közülük.', show: A.abra('c', CSAPAT, 'öt ember: Anna, B, C, D, E') },
      { say: 'Vagy benne van Anna, és akkor a többi n mínusz 1 emberből kell még k mínusz 1.', show: [cs('c', { szin: [['b0', P], ['b2', K], ['b3', K]], leir: 'Anna, C és D kiválasztva' }), sor('green', '1', `Annával:   ${alatt('n − 1', 'k − 1')}`)] },
      { say: 'Vagy nincs benne Anna, és mind a k embert a többi n mínusz 1 közül választjuk.', show: [cs('c', { szin: [['b0', '#ffffff'], ['b1', K]], leir: 'Anna nélkül: B, C, D kiválasztva' }), sor('green', '2', `Anna nélkül:   ${alatt('n − 1', 'k')}`)] },
      { say: 'Más eset nincs, és a kettő kizárja egymást. Tehát összeadjuk, és kész a bizonyítás.', show: valasz('két egymást kizáró eset, több nincs  ⟶  <b>összeadjuk</b> ∎') },
    ] },
    // 7
    { kicker: 'Bizonyítás', title: 'Ugyanez számolással', steps: [
      { say: 'Képlettel is megy, ha ezt jobban szereted. Írjuk fel a két tagot faktoriálisokkal!', show: sor('blue', '1', `${tort('(n − 1)!', '(k − 1)! · (n − k)!')} + ${tort('(n − 1)!', 'k! · (n − k − 1)!')}`) },
      { say: 'Közös nevező: k faktoriálisszor n mínusz k faktoriális. Az elsőt k-val, a másodikat n mínusz k-val bővítjük.', show: sor('purple', '2', `= ${tort('(n − 1)! · k + (n − 1)! · (n − k)', 'k! · (n − k)!')}`) },
      { say: 'A számlálóban kiemelünk: k meg n mínusz k, az éppen n.', show: sor('purple', '3', `= ${tort('(n − 1)! · n', 'k! · (n − k)!')}`) },
      { say: 'N mínusz 1 faktoriálisszor n, az n faktoriális. Megkaptuk az n alatt a k-t.', show: valasz(`= ${tort('n!', 'k! · (n − k)!')} = ${alatt('n', 'k')} ∎`) },
      { say: 'A szóbelin elég az egyik bizonyítás. Az Annás rövidebb, és nehéz elrontani.', show: jegyzet('Szóbelin elég az egyik!') },
    ] },
    // 8
    { kicker: 'Binomiális tétel', title: 'Mi lesz (a + b)⁴?', steps: [
      { say: 'Bontsuk fel a plusz b a negyediken zárójelét! Négy egyforma zárójelet szorzunk össze.', show: sor('blue', '1', '(a + b)<sup>4</sup> = (a + b)(a + b)(a + b)(a + b)') },
      { say: 'Minden zárójelből választunk egy betűt: a-t vagy b-t. Ha kétszer választunk b-t, a négyzetszer b négyzet jön ki.', show: sor('purple', '2', 'minden zárójelből <b>egy betűt</b> választok:   pl. a · b · b · a = a<sup>2</sup>b<sup>2</sup>') },
      { say: 'Hányszor jön ki? Ahányféleképpen kiválasztjuk, melyik két zárójelből jöjjön a b: 4 alatt a 2, vagyis 6.', show: sor('green', '3', `a<sup>2</sup>b<sup>2</sup> együtthatója:   ${alatt(4, 2)} = 6`) },
      { say: 'Így az együtthatók: 1, 4, 6, 4, 1. Ez a Pascal-háromszög negyedik sora!',
        show: valasz('(a + b)<sup>4</sup> = a<sup>4</sup> + <b>4</b>a<sup>3</sup>b + <b>6</b>a<sup>2</sup>b<sup>2</sup> + <b>4</b>ab<sup>3</sup> + b<sup>4</sup>') },
    ] },
    // 9
    { kicker: 'Binomiális tétel', title: 'A binomiális tétel', steps: [
      { say: 'Itt van a Pascal-háromszög. A második sorban ismerős a négyzet: 1, 2, 1.', show: [{ ...A.abra('p', PASCAL, 'Pascal-háromszög, 0–4. sor'), w: 560, bal: true }, cs('p', { szin: [['p2_0+p2_1+p2_2', S]] }), sor('amber', '2.', '(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>')] },
      { say: 'A negyedik sor adja a negyedik hatványt.', show: [cs('p', { szin: [['p4_0+p4_1+p4_2+p4_3+p4_4', Z]] }), sor('green', '4.', '1, 4, 6, 4, 1')] },
      { say: 'Az a kitevője egyenként csökken, a b-é nő, az összegük mindig n.', show: sor('blue', '!', 'a kitevője csökken, b kitevője nő, az összegük mindig n') },
      { say: 'És íme a tétel: a plusz b az n-ediken olyan tagok összege, hogy n alatt a k, a az n mínusz k-adikon, b a k-adikon. A k nullától n-ig megy.',
        show: { ...kiemelt('purple', 'Binomiális tétel', `(a + b)<sup>n</sup> = ${alatt('n', 0)} a<sup>n</sup> + ${alatt('n', 1)} a<sup>n−1</sup>b + … + ${alatt('n', 'k')} a<sup>n−k</sup>b<sup>k</sup> + … + ${alatt('n', 'n')} b<sup>n</sup>`), teljes: true } },
    ] },
    // 10
    { kicker: 'Binomiális tétel', title: 'Egyetlen tag megkeresése', steps: [
      { say: 'Tipikus kérdés: mennyi az állandó tag, vagyis az x nélküli, ebben a hatodik hatványban?', show: kiemelt('blue', 'Feladat', `Mennyi   (2x − ${tort('1', 'x')})<sup>6</sup>   állandó tagja?`) },
      { say: 'Nem bontjuk ki az egészet! Felírjuk az általános tagot.', show: sor('blue', '1', `általános tag:   ${alatt(6, 'k')} · (2x)<sup>6−k</sup> · (−${tort('1', 'x')})<sup>k</sup>`) },
      { say: 'Az x kitevője 6 mínusz k, mínusz még k, vagyis 6 mínusz 2k. Akkor nulla, ha k egyenlő 3.', show: sor('purple', '2', 'x kitevője:   6 − k − k = 6 − 2k = 0      ⟶      k = 3') },
      { say: 'Behelyettesítünk: 6 alatt a 3, az 20. 2 a harmadikon, az 8. Mínusz 1 a harmadikon, az mínusz 1.', show: sor('green', '3', `${alatt(6, 3)} · 2<sup>3</sup> · (−1)<sup>3</sup> = 20 · 8 · (−1)`) },
      { say: 'Az állandó tag mínusz 160. Az előjelet ne felejtsd le!', show: valasz('az állandó tag:   <b>−160</b>') },
    ] },
    // 11
    { kicker: 'Binomiális tétel', title: 'Két szép következmény', steps: [
      { say: 'Írj a és b helyére is 1-et! A bal oldal 2 az n-ediken, a jobb oldal pedig a sor összege.', show: sor('green', '1', `a = b = 1:      2<sup>n</sup> = ${alatt('n', 0)} + ${alatt('n', 1)} + … + ${alatt('n', 'n')}`) },
      { say: 'Ezért van egy n elemű halmaznak 2 az n-ediken részhalmaza: összeadod a 0, 1, 2 és a többi elemű részhalmazokat.', show: jegyzet('ennyi részhalmaza van egy n elemű halmaznak') },
      { say: 'Most legyen a egyenlő 1, b egyenlő mínusz 1. A bal oldal nulla, ha n legalább 1.', show: sor('purple', '2', `a = 1, b = −1:      0 = ${alatt('n', 0)} − ${alatt('n', 1)} + ${alatt('n', 2)} − …      (n ≥ 1)`) },
      { say: 'Ez azt jelenti, hogy ugyanannyi páros elemszámú részhalmaz van, mint páratlan elemszámú.', show: valasz('páros elemszámú részhalmaz = páratlan elemszámú részhalmaz') },
    ] },
    // 12
    { kicker: '1. feladat', title: 'Kettes számrendszer és részhalmazok', steps: [
      { say: 'Jöjjenek az érettségi feladatok! Két rövid kérdés egymás után, összesen 8 pontért.',
        show: feladat(1, 2, '2024. május · 2. a), b)', 8, '<b>a)</b> Hány olyan hétjegyű szám van a <b>kettes számrendszerben</b>, amelyben legfeljebb két darab 0 számjegy található? <b>b)</b> Legyen H az egyjegyű pozitív egész számok halmaza. Hány olyan <b>4 elemű részhalmaza</b> van H-nak, amelynek az 1 <b>vagy</b> a 2 eleme?') },
      SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Figyelj: az első számjegy nem lehet 0!'),
    ] },
    // 13
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Az a rész: az első jegy biztosan 1, a nullák a másik hat helyre kerülhetnek. Nulla darab nulla: 1. Egy: 6. Kettő: 6 alatt a 2, az 15.', show: sor('blue', 'a)', `${alatt(6, 0)} + ${alatt(6, 1)} + ${alatt(6, 2)} = 1 + 6 + 15`) },
      { say: 'Összesen 22.', show: valasz('<b>a)</b>   22 szám') },
      { say: 'A b rész: H-nak 9 eleme van. A vagy szó miatt az ellentett a legrövidebb: az összes négyelemű részhalmazból elhagyjuk, amiben sem az 1, sem a 2 nincs benne.', show: sor('purple', 'b)', `összes:  ${alatt(9, 4)} = 126,      sem 1, sem 2:  ${alatt(7, 4)} = 35`) },
      { say: '126 mínusz 35, az 91.', show: valasz('<b>b)</b>   126 − 35 = 91 részhalmaz') },
      { say: 'Mindkét rész 4 pontot ér. Az útmutató a b részre három különböző megoldást is elfogad, ez volt a legrövidebb.', show: jegyzet('a) 4 pont + b) 4 pont') },
    ] },
    // 14
    { kicker: '2. feladat', title: 'Hatféle fűszer', steps: [
      { say: 'Hatféle fűszer van. Három vagy négyféle használható, de az édes és a keserű együtt nem. Hányféle ízesítés van?',
        show: feladat(2, 2, '2020. október · 2. b)', 6, 'Hatféle fűszer áll rendelkezésre: keserű, savanyú, édes, sós, csípős és fanyar. Hányféleképpen ízesíthetik az ételeiket a résztvevők úgy, hogy a hatból <b>három- vagy négyféle</b> fűszert használhatnak, de az <b>édes és a keserű nem szerepelhet egyszerre</b>?') },
      SZUNET(),
      { say: 'Tiltás nélkül: 6 alatt a 3 meg 6 alatt a 4, vagyis 20 meg 15, az 35.', show: sor('blue', '1', `összes:   ${alatt(6, 3)} + ${alatt(6, 4)} = 20 + 15 = 35`) },
      { say: 'Rossz, ha az édes és a keserű is benne van. Akkor a másik négyből már csak egyet vagy kettőt választunk: 4 meg 6, az 10.', show: sor('red', '2', `édes is, keserű is:   ${alatt(4, 1)} + ${alatt(4, 2)} = 4 + 6 = 10`) },
      { say: '35 mínusz 10, az 25.', show: valasz('35 − 10 = <b>25</b>      (pontozás: 1 + 2 + 2 + 1)') },
    ] },
    // 15
    { kicker: '3. feladat', title: 'Három pár hat emberből', steps: [
      { say: 'Hat barát három kétfős csapatot alkot. Igazold, hogy 15-féleképpen tehetik meg!',
        show: feladat(3, 3, '2023. október · 6. a)', 5, 'Egy hatfős baráti társaság (Attila, Boróka, Csaba, Dóra, Emil, Fanni) három, egyenként 2 tagú csapatot alkot, mindenki pontosan egy csapat tagja. <b>Igazolja</b>, hogy <b>15 különböző lehetőség</b> van a három csapat kialakítására!') },
      SZUNET(),
      { say: 'Első csapat: 6 alatt a 2, az 15. Második: 4 alatt a 2, az 6. A harmadik a maradék kettő. Ez 90.', show: sor('blue', '1', `${alatt(6, 2)} · ${alatt(4, 2)} · ${alatt(2, 2)} = 15 · 6 · 1 = 90`) },
      { say: 'De a csapatoknak nincs sorrendje! Ugyanazt a három párt 3 faktoriális, 6-féle sorrendben is megkaptuk. Osztunk 6-tal.', show: sor('red', '2', 'a három csapat sorrendje nem számít:   : 3! = 6') },
      { say: '90 osztva 6-tal, az 15. Aki 90-et ír, az pont ezt az osztást felejtette el.', show: valasz('90 : 6 = <b>15</b> ✓') },
    ] },
    // 16
    { kicker: '3. feladat', title: 'Egy gyorsabb indoklás', steps: [
      { say: 'Van egy gyorsabb út is, szintén az útmutatóból. Attila társa 5-féle lehet.',
        show: [{ t: 'graf', id: 'p', w: 520, h: 360, bal: true, r: 32, pontok: A.kor('ABCDEF', 260, 180, 190, 130), leiras: 'hat pont: A, B, C, D, E, F' }, sor('blue', '1', 'Attila társa:   5-féle'), cs('p', { el: ['AB'], tone: 'red', leir: 'Attila és Boróka párja' })] },
      { say: 'A maradék négyből az egyik társa 3-féle lehet, és az utolsó kettő már adott.', show: [cs('p', { el: ['CE', 'DF'], tone: 'green', leir: 'a másik két pár: CE és DF' }), sor('green', '2', 'a következő ember társa:   3-féle')] },
      { say: '5-ször 3, az 15.', show: valasz('5 · 3 · 1 = <b>15</b>') },
      { say: 'Itt nem kell osztani, mert mindig egy konkrét ember társát választjuk, és így nem keletkezik sorrend.', show: { ...jegyzet('Egy konkrét ember társát választom ⟶ nem keletkezik sorrend, nem kell osztani'), teljes: true } },
    ] },
    // 17
    { kicker: '4. feladat', title: 'A 218 pontos pontozólap', steps: [
      { say: 'Egy falmászó versenyen 20 út van. Egy sikeres út 10 pont, elsőre teljesítve 12, különben 0. Réka 218 pontot szerzett. Hányféleképpen lehet kitöltve a pontozólapja?',
        show: feladat(4, 3, '2026. október · 2. c)', 6, 'Egy falmászó versenyen <b>20 út</b> van. Minden út sikeres teljesítése 10 pontot ér, és további 2 pontot, ha a versenyző a <b>legelső próbálkozásra</b> teljesíti. (Utanként tehát 0, 10 vagy 12 pont szerezhető.) Hányféleképpen lehet kitöltve egy olyan versenyző pontozólapja, aki <b>218 pontot</b> szerzett?') },
      SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Hány utat teljesíthetett összesen?'),
      { say: 'Segítek elindulni: az a kérdés, hány út nem sikerült.', show: jegyzet('Bontás:   hány út <b>nem</b> sikerült?') },
    ] },
    // 18
    { kicker: '4. feladat', title: '4. megoldás: hány út nem sikerült?', steps: [
      { say: 'Ha mind a 20 sikerült, az 200 pont. A maradék 18 pont 9 elsőre teljesített út. 20 alatt a 9, az 167 960.', show: sor('green', '1', `20 sikeres:   200 + 9 · 2 = 218      ⟶      ${alatt(20, 9)} = 167 960`) },
      { say: 'Ha egy nem sikerült, az 190 pont. A maradék 28 pont 14 elsőre teljesített út a 19-ből.', show: sor('green', '2', `19 sikeres:   190 + 14 · 2 = 218      ⟶      ${alatt(20, 1)} · ${alatt(19, 14)} = 232 560`) },
      { say: 'Ha legalább kettő nem sikerült, legfeljebb 18-szor 12, vagyis 216 pont jöhet össze. Az kevés.', show: sor('red', '3', 'legfeljebb 18 sikeres:   legfeljebb 18 · 12 = 216 &lt; 218') },
      { say: 'Összesen 400 520.', show: valasz('167 960 + 232 560 = <b>400 520</b>') },
      { say: 'Itt is megmutattuk, miért nincs több eset. Enélkül nem teljes a megoldás!', show: jegyzet('A 216-os sor is kell: ez indokolja, miért nincs több eset') },
    ] },
    // 19
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Ha egy fajtából többet is vihetsz, rajzolj golyókat és pálcikákat.', show: sor('blue', '1', `ismétléssel:   golyók és pálcikák,   ${alatt('n + k − 1', 'k')}`) },
      { say: 'A binomiális tételnél keresd az általános tagot, és nézd a kitevőt.', show: sor('purple', '2', `binomiális tétel:   általános tag   ${alatt('n', 'k')} a<sup>n−k</sup>b<sup>k</sup>`) },
      { say: 'Ha a csoportoknak nincs sorrendjük, ossz a sorrendek számával.', show: sor('green', '3', 'egyforma csoportok ⟶ osztok a sorrendjükkel') },
      { say: 'És itt a házi kihívás, ellenőrzésnek elárulom: 45 jön ki. Ügyes voltál, szia!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 1, forras: '2022. május · 8. a)', pont: 3, html: 'Egy összejövetelen 7 fiú és 5 lány vett részt, találkozáskor mindenki üdvözölte a többieket. A fiúk kézfogással köszöntek egymásnak, két lány, illetve egy fiú és egy lány pedig <b>öleléssel</b>. Hány olyan találkozás volt, ahol öleléssel köszöntötték egymást?      (✓ 45)' } },
    ] },
  ],
};
