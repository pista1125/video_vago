// Érettségi · 2. Kombinatorika és gráfok · 2.2 Permutáció és variáció · EMELT SZINTŰ KIEGÉSZÍTŐ (tananyag + feladatok)
// Forrás: skillup-academy …/graduation/topics/02-kombinatorika-grafok/02-permutacio-variacio (emelt rész); hivatalos (OH) feladatok.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, fej, tabla, rekesz, ir, cs, tort, alatt, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const { piros: P, kek: K, zold: Z, sarga: S, lila: L } = A.C;
const FIUK = A.kartyak(['', 'F', '', 'F', '', 'F', '', 'F', ''], { cls: ['#eef3ff', 'kek', '#eef3ff', 'kek', '#eef3ff', 'kek', '#eef3ff', 'kek', '#eef3ff'], s: 110, h: 120, g: 24 });
const ASZTAL = (id) => ({ ...A.abra(id, A.asztal(['A', 'B', 'C', 'D', 'E', 'F'], { r: 100 }), 'kerek asztal hat emberrel: A, B, C, D, E, F'), w: 440, bal: true });
const KULCS = A.kartyak(['A', 'B', 'C', 'D'], { cls: [P, K, Z, S], s: 110, h: 130 });

module.exports = {
  id: 'erettsegi_2_2_emelt_permutacio_variacio',
  course: 'Érettségi · Emelt szint · 2. Kombinatorika és gráfok',
  lesson: 'Sorba rendezés emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a permutáció és a variáció emelt szintű kiegészítője.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Hat barát leül egy kerek asztalhoz. Csak az számít, kinek ki ül a jobb és a bal oldalán. Hányféleképpen ülhetnek le? Elárulom: nem 720.',
      show: [{ t: 'emoji', e: '🍽️', at: 0.1 }, { t: 'iras', text: '6 ember', at: 0.3 }, { t: 'iras', text: '6! = 720 ?', at: 0.85 }] },
    { say: 'Gondolkodj rajta, a videó közben megkapod a választ!', show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: honnan jönnek a képletek, mi van, ha valakik nem ülhetnek egymás mellett, hogyan számolunk kerek asztalnál, és a végén négy érettségi feladat.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Honnan jönnek a képletek?', szo: 'képletek' }, { html: 'Nem ülhetnek egymás mellett', szo: 'mellett' },
        { html: 'Kerek asztal', szo: 'kerek' }, { html: 'Négy érettségi feladat', szo: 'érettségi' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 2.2', title: 'Sorba rendezés emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelten?', steps: [
      { say: 'Miben más az emelt szint? Nem elég tudni a képletet, meg is kell indokolnod, miért azt használod.', show: kiemelt('purple', 'Emelten', 'A képlet mellé <b>indoklás</b> is kell.') },
      { say: 'Itt már előfordul, hogy a blokkok és a tiltások együtt szerepelnek.', show: sor('blue', '1', 'blokkok, tiltott szomszédok, kerek asztal') },
      { say: 'És a faktoriális algebrai kifejezésekben is megjelenik, egyenletet oldasz meg vele.', show: sor('green', '2', 'faktoriálisos egyenlet:   (n + 4)! : n! = …') },
      { say: 'A szóbelin pedig el kell tudnod mondani, honnan jönnek a képletek. Kezdjük ezzel!', show: sor('amber', '3', 'szóbelin:   honnan jönnek a képletek?') },
    ] },
    // 3
    { kicker: 'Képletek', title: 'Variáció: n! osztva (n − k)!-sal', steps: [
      { say: 'N különböző elemből k darabot sorba rakok. Az első helyre n, a másodikra n mínusz 1 lehetőség van, és így tovább, k tényezőn át.', show: sor('blue', '1', 'k darab fogyó tényező:   n · (n − 1) · … · (n − k + 1)') },
      { say: 'Miért egyenlő ez n faktoriális per n mínusz k faktoriálissal? Nézzük számokkal: 8-szor 7-szer 6.', show: sor('purple', '2', `8 · 7 · 6 = ${tort('8 · 7 · 6 · 5 · 4 · 3 · 2 · 1', '5 · 4 · 3 · 2 · 1')} = ${tort('8!', '5!')}`) },
      { say: 'Bővítettem a kimaradó tényezőkkel, 5 faktoriálissal. Ezért az osztó a kimaradók faktoriálisa.', show: kiemelt('green', 'Ismétlés nélküli variáció', `${tort('n!', '(n − k)!')}      (osztunk a <b>kimaradók</b> sorrendjével)`) },
      { say: 'Ha k egyenlő n, akkor a nevezőben 0 faktoriális áll. Ezért állapodtunk meg abban, hogy 0 faktoriális egyenlő 1-gyel.', show: jegyzet('k = n esetén a nevező 0!, ezért kell, hogy 0! = 1 legyen') },
    ] },
    // 4
    { kicker: 'Képletek', title: 'Miért osztunk az egyformákkal?', steps: [
      { say: 'Az ANNA szó betűi: két A és két N. Számozzuk meg őket, mintha különbözők lennének!',
        show: A.abra('n', A.kartyak(['A', 'N', 'N', 'A'], { cls: ['sarga', 'kek', 'kek', 'sarga'], idx: ['1', '1', '2', '2'], s: 110, h: 130 }), 'ANNA betűi, megszámozva') },
      { say: 'Így 4 faktoriális, vagyis 24 sorrend van. Ha most a két A-t felcserélem, ugyanazt a szót olvasod.', show: [cs('n', { mozgat: { b0: [408, 0], b3: [-408, 0] }, leir: 'a két A helyet cserél: a szó ugyanaz' }), sor('blue', '1', 'számozva:   4! = 24')] },
      { say: 'Minden szó annyiszor szerepel, ahányféleképpen az egyformák egymás közt cserélhetők: 2 faktoriálisszor 2 faktoriális, az 4.', show: sor('purple', '2', 'minden szó 2! · 2! = 4-szer szerepel') },
      { say: 'Tehát osztunk: 24 per 4, az 6.', show: valasz(`${tort('4!', '2! · 2!')} = <b>6</b>`) },
      { say: 'Így indokold a dolgozatban is: megszámozom az egyformákat, aztán osztok a cserék számával.', show: jegyzet('Indoklás: megszámozom, aztán osztok a cserék számával') },
    ] },
    // 5
    { kicker: 'Blokkok', title: 'Több blokk egyszerre', steps: [
      { say: 'Három matek- és négy fizikakönyvet teszünk a polcra úgy, hogy az egy tantárgyhoz tartozók egymás mellett legyenek. Mind különböző.',
        show: A.abra('k', A.kartyak(['M', 'M', 'M', 'F', 'F', 'F', 'F'], { cls: ['piros', 'piros', 'piros', 'kek', 'kek', 'kek', 'kek'], idx: ['1', '2', '3', '1', '2', '3', '4'], s: 104, h: 130 }), 'három matek- és négy fizikakönyv') },
      { say: 'Két blokk van. A blokkok sorrendje 2 faktoriális.', show: sor('blue', '1', 'a két blokk sorrendje:   2! = 2') },
      { say: 'A matekkönyvek egymás közt 3 faktoriális, a fizikakönyvek 4 faktoriális módon állhatnak.', show: sor('purple', '2', 'a blokkokon belül:   3! · 4! = 6 · 24') },
      { say: 'Mindhárom döntés kell, szorzunk: 288.', show: valasz('2! · 3! · 4! = 2 · 6 · 24 = <b>288</b>') },
    ] },
    // 6
    { kicker: 'Tiltás', title: 'Nem ülhetnek egymás mellett', steps: [
      { say: 'Négy fiú és három lány ül le egy sorba úgy, hogy semelyik két lány nem ül egymás mellett. Hányféleképpen?', show: kiemelt('blue', 'Feladat', '4 fiú, 3 lány egy sorban, <b>semelyik két lány</b> nem szomszédos') },
      { say: 'Az ötlet: először leültetjük azokat, akikre nincs feltétel. A fiúk 4 faktoriális módon ülhetnek le.', show: [A.abra('f', FIUK, 'négy fiú, köztük és a két szélen öt rés'), sor('blue', '1', 'a fiúk sorrendje:   4! = 24')] },
      { say: 'Közöttük és a két szélen öt rés van. Minden résbe legfeljebb egy lány ülhet.', show: cs('f', { szin: [['b0', S], ['b2', S], ['b4', S], ['b6', S], ['b8', S]], leir: 'az öt rés kiemelése' }) },
      { say: 'Az első lány 5, a második 4, a harmadik 3 rés közül választhat.', show: sor('purple', '2', 'a lányok az 5 résbe:   5 · 4 · 3 = 60') },
      { say: 'Összesen 24-szer 60, az 1440.', show: valasz('4! · 5 · 4 · 3 = 24 · 60 = <b>1440</b>') },
    ] },
    // 7
    { kicker: 'Tiltás', title: 'Egy csábító, de rossz út', steps: [
      { say: 'Sokan így próbálják: az összesből kivonom azt, amikor a három lány egymás mellett van.', show: sor('red', '✗', '7! − 5! · 3! = 5040 − 720 = 4320') },
      { say: 'Miért nem jó? Mert a semelyik kettő ellentéte nem az, hogy mind a három együtt ül, hanem az, hogy van kettő, aki egymás mellett ül.', show: kiemelt('red', 'Mi az ellentéte?', '„semelyik kettő nem szomszédos”  ⟷  „<b>van</b> két szomszédos”') },
      { say: 'Így benne maradtak azok a sorok, ahol két lány egymás mellett ül, a harmadik meg külön.', show: sor('amber', '!', 'benne maradt:   L L F L F F F') },
      { say: 'Jegyezd meg: ha semelyik kettő nem lehet szomszéd, használd a rések módszerét.', show: jegyzet('Semelyik kettő nem szomszédos ⟶ rések módszere') },
    ] },
    // 8
    { kicker: 'Kerek asztal', title: 'A videó eleji fejtörő: kerek asztal', steps: [
      { say: 'És itt a videó eleji kérdés! Hat ember ül egy kerek asztal körül. Ha sorban ülnének, 6 faktoriális, 720 lenne.', show: [ASZTAL('a'), sor('blue', '1', 'sorban:   6! = 720')] },
      { say: 'De most csak az számít, kinek ki a szomszédja. Ha mindenki eggyel arrébb ül, minden szomszédság ugyanaz marad.',
        show: [cs('a', { szin: [['u0', P], ['u1', K], ['u5', Z]], leir: 'A és a két szomszédja kiemelve' }), sor('purple', '2', 'elforgatva minden szomszédság <b>ugyanaz</b>')] },
      { say: 'Hatszor fordulhatunk el így, tehát minden ülésrendet hatszor számoltunk. 720 osztva 6-tal, az 120.', show: sor('green', '3', '720 : 6 = 120') },
      { say: 'Másképp: ültess le valakit bárhová! Hozzá képest a többi öt ember 5 faktoriális módon ülhet le. Ez is 120.', show: { ...valasz('n ember kerek asztalnál:   <b>(n − 1)!</b>            5! = <b>120</b>'), teljes: true } },
    ] },
    // 9
    { kicker: 'Kerek asztal', title: 'Kerek asztal feltétellel', steps: [
      { say: 'Most Anna és Béla mindenképpen egymás mellett akar ülni. Kössük össze őket egy blokkba!', show: [ASZTAL('a'), cs('a', { szin: [['u0', L], ['u1', L]], leir: 'A és B egy blokk' })] },
      { say: 'Így öt ülő van: a blokk és négy ember. Kerek asztalnál ez 4 faktoriális, 24.', show: sor('blue', '1', '5 „ülő” kerek asztalnál:   4! = 24') },
      { say: 'A blokkon belül Anna ülhet Béla jobbján vagy balján, az kétszeres. 48.', show: sor('green', '2', 'a blokkon belül 2!:   24 · 2 = <b>48</b>') },
      { say: 'Vigyázz, ha a székek számozottak, vagy számít, ki ül az ablaknál, akkor a forgatás már más ülésrend! Akkor a fejtörő válasza tényleg 720.', show: { ...kiemelt('amber', 'Olvasd el figyelmesen!', 'Számozott székek ⟶ a forgatás <b>más</b> eset ⟶ 6! = 720'), teljes: true } },
    ] },
    // 10
    { kicker: '1. feladat', title: 'Hány dobássorozat?', steps: [
      { say: 'Jöjjenek az érettségi feladatok! Hány olyan dobássorozat van, amely egy darab 1-esből, két darab 2-esből és három darab 3-asból áll?',
        show: feladat(1, 1, '2024. október · 5. b)', 3, 'Egy szabályos dobókockával hatszor dobtunk. Hány olyan különböző dobássorozat van, amely <b>egy darab 1-esből, két darab 2-esből és három darab 3-asból</b> áll?') },
      SZUNET(),
      { say: 'Hat dobás, két egyforma és három egyforma: 6 faktoriális per 2 faktoriálisszor 3 faktoriális.', show: sor('blue', '1', `${tort('6!', '2! · 3!')} = ${tort('720', '2 · 6')}`) },
      { say: 'Ez 60.', show: valasz('<b>60</b> dobássorozat') },
      { say: 'Az útmutató másik útja: az 1-es helye 6-féle, a maradék 5 helyből kettőt választunk a 2-eseknek, ez 10. 6-szor 10, az is 60.', show: sor('purple', '2', `helyek választásával:   6 · ${alatt(5, 2)} = 6 · 10 = 60 ✓`) },
    ] },
    // 11
    { kicker: '2. feladat', title: 'Lali érméi', steps: [
      { say: 'Lali hat érmével fizet ki 210 forintot, és egyesével veszi elő őket. Azt már igazoltuk a 2.1 feladatmegoldó videójában, hogy háromféle érmekészlet jó. Hányféle sorrendben veheti elő az érméket?',
        show: feladat(2, 2, '2022. május · 5. c)', 3, 'Hányféle sorrendben vehet elő Lali 6 olyan érmét a zsebéből, amelyek összege 210 Ft, ha egyesével húzza elő őket? (Az azonos címletűeket nem különböztetjük meg.) A három lehetőség: 100-50-20-20-10-10,   50-50-50-50-5-5,   50-50-50-20-20-20.') },
      SZUNET(),
    ] },
    // 12
    { kicker: '2. feladat', title: '2. megoldás: három eset', steps: [
      { say: 'Az első készletben két húszas és két tízes egyforma: 720 osztva 4-gyel, az 180.', show: sor('green', '1', `100, 50, 20, 20, 10, 10:      ${tort('6!', '2! · 2!')} = 180`) },
      { say: 'A másodikban négy ötvenes és két ötös: 15.', show: sor('green', '2', `50, 50, 50, 50, 5, 5:      ${tort('6!', '4! · 2!')} = 15`) },
      { say: 'A harmadikban három ötvenes és három húszas: 20.', show: sor('green', '3', `50, 50, 50, 20, 20, 20:      ${tort('6!', '3! · 3!')} = 20`) },
      { say: 'Vagy az egyik, vagy a másik, vagy a harmadik: összeadunk. 215.', show: valasz('180 + 15 + 20 = <b>215</b> sorrend') },
      { say: 'A három szám 2 pontot ér, az összeg 1-et.', show: pontok('a három sorrendszám 2 + az összeg 1') },
    ] },
    // 13
    { kicker: '3. feladat', title: 'Faktoriálisos egyenlet', steps: [
      { say: 'Mely pozitív egész n számokra igaz, hogy n plusz 4 faktoriális per n faktoriális egyenlő 24-szer n plusz 1-szer n plusz 3?',
        show: feladat(3, 3, '2024. május · 5. c)', 5, `Határozza meg azokat az n pozitív egész számokat, amelyekre teljesül, hogy <span style="white-space:nowrap">${tort('(n + 4)!', 'n!')} = 24(n + 1)(n + 3).</span>`) },
      SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Segítség: írd ki a felső faktoriális első négy tényezőjét!'),
    ] },
    // 14
    { kicker: '3. feladat', title: '3. megoldás: egyszerűsíts!', steps: [
      { say: 'A számláló első négy tényezője n plusz 4, n plusz 3, n plusz 2, n plusz 1, utána pedig n faktoriális jön. Azzal egyszerűsítünk.', show: sor('blue', '1', '(n + 4)(n + 3)(n + 2)(n + 1) = 24(n + 1)(n + 3)') },
      { say: 'Mivel n pozitív, sem n plusz 1, sem n plusz 3 nem nulla, oszthatunk velük.', show: sor('purple', '2', '(n + 4)(n + 2) = 24            (n > 0, ezért oszthatunk)') },
      { say: 'Kibontva, rendezve egy másodfokú egyenlet.', show: sor('blue', '3', 'n<sup>2</sup> + 6n − 16 = 0      ⟶      n = 2   vagy   n = −8') },
      { say: 'A mínusz 8 nem pozitív. Marad az n egyenlő 2. Ellenőrzés: 6 faktoriális per 2 faktoriális 360, és 24-szer 3-szor 5 is 360.', show: valasz('<b>n = 2</b>            ellenőrzés:   360 = 24 · 3 · 5 ✓') },
      { say: 'Pontonként halad: egyszerűsítés, osztás, rendezés, megoldás, ellenőrzés.', show: pontok('egyszerűsítés 1 + osztás 1 + rendezés 1 + a gyök 1 + ellenőrzés 1') },
    ] },
    // 15
    { kicker: '4. feladat', title: 'Összekevert kulcsok', steps: [
      { say: 'Alíz, Boglárka, Csenge és Dorka szekrénykulcsai összekeveredtek, és véletlenszerűen osztják el egymás közt őket. Mennyi a valószínűsége, hogy legalább két lány a saját kulcsát kapja vissza?',
        show: feladat(4, 3, '2024. október · 7. c)', 7, 'Alíz, Boglárka, Csenge és Dorka szekrénykulcsai összekeveredtek, és a négy lány véletlenszerűen osztja el egymás közt a négy kulcsot. Határozza meg annak a valószínűségét, hogy <b>legalább két lány</b> a <b>saját kulcsát</b> kapja vissza!') },
      SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Legalább kettő: kettő, három vagy négy. Biztos, hogy mindhárom lehetséges?'),
    ] },
    // 16
    { kicker: '4. feladat', title: '4. megoldás: három eset, de…', steps: [
      { say: 'Az összes eset a négy kulcs sorrendje: 24.', show: [A.abra('k', KULCS, 'a négy kulcs: A, B, C, D'), sor('blue', '1', 'összes:   4! = 24')] },
      { say: 'Mind a négyen a sajátjukat kapják: 1 eset.', show: sor('green', '2', 'mind a négy a sajátját:   1') },
      { say: 'Pontosan hárman? Ez nem lehetséges! Ha három lány a sajátját kapja, a negyediknek is csak a sajátja marad.', show: sor('red', '3', 'pontosan három:   <b>lehetetlen</b>, a negyediknek is a sajátja marad') },
      { say: 'Pontosan ketten: kiválasztom, melyik kettő, ez 4 alatt a 2, vagyis 6. A másik kettő kulcsa felcserélődik, ez egyféle.',
        show: [cs('k', { mozgat: { b2: [136, 0], b3: [-136, 0] }, leir: 'C és D kulcsa felcserélődik' }), sor('green', '4', `pontosan kettő:   ${alatt(4, 2)} = 6   (a másik kettő cserél)`)] },
      { say: 'Kedvező 1 meg 6, az 7. A valószínűség 7 huszonnegyed, nagyjából 0,292.', show: valasz(`${tort('1 + 6', '24')} = ${tort('7', '24')} ≈ <b>0,292</b>`) },
    ] },
    // 17
    { kicker: '4. feladat', title: 'Mire jár a 7 pont?', steps: [
      { say: 'Az összes eset 1 pont, a mind a négy eset szintén 1.', show: sor('green', '1', 'összes eset ⟶ 1 pont,      mind a négy ⟶ 1 pont') },
      { say: 'Arra is jár pont, hogy kimondod: pontosan három nem lehetséges. Ezt ne hagyd ki!', show: sor('amber', '2', '„pontosan három nem lehetséges” ⟶ 1 pont') },
      { say: 'A pontosan kettő esetért 2 pont jár, végül 1 a kedvező esetek összege, és 1 a valószínűség.', show: sor('green', '3', 'pontosan kettő ⟶ 2 pont,      kedvező összesen ⟶ 1,      valószínűség ⟶ 1') },
      { say: 'Ez az emelt szint lényege: a lehetetlen esetet is le kell írni, és meg kell indokolni.', show: jegyzet('A lehetetlen esetet is írd le, indoklással!') },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Minden képletben azzal osztunk, ahányszor ugyanazt számoltuk: a kimaradók, az egyformák vagy a forgatások számával.', show: sor('blue', '1', 'osztok azzal, <b>ahányszor ugyanazt számoltam</b>') },
      { say: 'Egymás mellett: blokk. Semelyik kettő egymás mellett: rések.', show: sor('purple', '2', 'egymás mellett ⟶ blokk,      semelyik kettő ⟶ <b>rések</b>') },
      { say: 'Kerek asztalnál n mínusz 1 faktoriális, ha csak a szomszédok számítanak.', show: sor('green', '3', 'kerek asztal:   (n − 1)!   (ha csak a szomszédok számítanak)') },
      { say: 'Faktoriálisos törtnél írd ki a nagyobbik első néhány tényezőjét, és egyszerűsíts.', show: sor('amber', '4', 'faktoriálisos tört:   írd ki, és <b>egyszerűsíts</b>') },
      { say: 'Ma 18 pontnyi emelt feladatot oldottál meg. Ügyes voltál, szia!', show: eredmeny('Ez 18 pont volt, emelt szinten! 💪') },
    ] },
  ],
};
