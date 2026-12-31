// Érettségi · 2. Kombinatorika és gráfok · 2.5 Gráfelméleti bizonyítások · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/02-kombinatorika-grafok/05-graf-bizonyitasok (theory.tsx)
// Párja: ../emelt_feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, alatt, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const G = (id, pontok, o) => ({ t: 'graf', id, w: 560, h: 400, bal: true, r: 30, pontok, ...o });
const FA = { A: [60, 200], B: [180, 200], C: [300, 200], D: [420, 200], E: [530, 200], F: [180, 70], H: [300, 340] }, FA_EL = ['AB', 'BC', 'CD', 'DE', 'BF', 'CH'];
const HAT = A.kor('ABCDEF', 270, 200, 205, 160);
const OT = A.kor('ABCDE', 270, 200, 190, 155);

module.exports = {
  id: 'erettsegi_2_5_emelt_graf_bizonyitasok',
  course: 'Érettségi · Emelt szint · 2. Kombinatorika és gráfok',
  lesson: 'Gráfelméleti bizonyítások',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma bizonyítunk! Ez a téma csak emelt szinten kell, írásbelin és szóbelin is.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Hívj meg hat embert! Állítom, hogy mindig lesz köztük három, akik mind ismerik egymást, vagy három, akik közül senki sem ismeri a másikat. Elhiszed?',
      show: [{ t: 'emojik', e: ['👩', '👨', '👧', '👦', '👵', '👴'], at: 0.1 }, { t: 'iras', text: 'mindig van ilyen három?', at: 0.5 }] },
    { say: 'Kipróbálni nem elég, mert több mint harmincezer eset van. De a bizonyítás csak három lépés, és a videó végén megmutatom!',
      show: { t: 'cimke', html: '🔍 Bizonyítás a videó végén!', at: 0.6 } },
    { say: 'Négy eszközt tanulsz meg: a kétszeres számolást, a skatulyaelvet, a leghosszabb utat, és a teljes indukciót.',
      show: { t: 'temak', cim: '🧰 Négy eszköz', items: [
        { html: 'Kétszeres számolás', szo: 'kétszeres' }, { html: 'Skatulyaelv', szo: 'skatulyaelvet' },
        { html: 'Leghosszabb út', szo: 'leghosszabb' }, { html: 'Teljes indukció', szo: 'indukciót' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 2.5', title: 'Gráfelméleti bizonyítások', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Négy eszköz', steps: [
      { say: 'Szinte minden gráfos bizonyítás négy ötlet valamelyikére épül. Az első a kétszeres számolás: ugyanazt kétféleképpen számolom meg.', show: sor('blue', '1', '<b>kétszeres számolás</b>:   ugyanazt kétféleképpen számolom') },
      { say: 'A második a skatulyaelv: ha több a tárgy, mint a doboz, valamelyikbe kettő jut.', show: sor('green', '2', '<b>skatulyaelv</b>:   több a tárgy, mint a doboz') },
      { say: 'A harmadik: kiválasztom a leghosszabb utat, és megnézem a végét.', show: sor('purple', '3', '<b>leghosszabb út</b>:   mi van a végén?') },
      { say: 'A negyedik a teljes indukció: elhagyok egy pontot, és a kisebb gráfról már tudom az állítást.', show: sor('amber', '4', '<b>teljes indukció</b>:   elhagyok egy pontot') },
      { say: 'A szóbelin az eszköz nevét is mondd ki, azt is értékelik!', show: jegyzet('Szóbelin mondd ki a módszer nevét is!') },
    ] },
    // 3
    { kicker: '1. eszköz', title: 'A fokszámok összege 2e', steps: [
      { say: 'Az első tétel: minden gráfban a fokszámok összege az élek számának kétszerese.', show: { ...kiemelt('blue', 'Tétel', 'Minden gráfban a fokszámok összege az élek számának <b>kétszerese</b>.'), teljes: true } },
      { say: 'Bizonyítás: számoljuk meg az élvégeket kétféleképpen! Itt öt pont van és hat él.', show: G('g', { A: [130, 60], B: [430, 60], C: [500, 220], D: [280, 290], E: [60, 220] }, { elek: ['AB', 'BC', 'CD', 'DE', 'EA', 'BD'], h: 370 }) },
      { say: 'Pontonként számolva minden pontnál annyi élvég van, amennyi a fokszáma. Ez összesen a fokszámok összege.', show: [cs('g', { fok: true }), sor('blue', '1', '<b>pontonként</b>:   a fokszámok összege')] },
      { say: 'Élenként számolva minden élnek pontosan két vége van. Ez összesen 2e.', show: [cs('g', { el: ['AB'], tone: 'red', leir: 'egy él a két végével kiemelve' }), sor('red', '2', '<b>élenként</b>:   minden élnek 2 vége van ⟶ 2e')] },
      { say: 'Ugyanazt számoltuk meg, tehát a kettő egyenlő. Kész a bizonyítás!', show: { ...valasz('ugyanazt számoltuk  ⟶  <b>fokszámok összege = 2e</b> ∎'), teljes: true } },
    ] },
    // 4
    { kicker: '1. eszköz', title: 'Páros sok páratlan fokú pont', steps: [
      { say: 'Ebből rögtön jön a következő: minden gráfban páros számú páratlan fokú pont van.', show: kiemelt('blue', 'Tétel', 'Minden gráfban a <b>páratlan fokú</b> pontok száma <b>páros</b>.') },
      { say: 'Bizonyítás: a fokszámok összege 2e, tehát páros.', show: sor('blue', '1', 'az összes fokszám összege 2e   ⟶   páros') },
      { say: 'A páros fokszámok összege is páros. Ha kivonom, a páratlan fokszámok összege is páros marad.', show: sor('purple', '2', 'páros − (páros fokszámok összege)   =   páros') },
      { say: 'Páratlan számok összege pedig csak akkor páros, ha páros sokan vannak.', show: valasz('páratlanok összege páros  ⟶  <b>páros sokan vannak</b> ∎') },
      { say: 'Ezért nem lehet egy 9 fős társaságban mindenkinek pontosan 3 ismerőse.', show: jegyzet('9 ember, mindenkinek 3 ismerőse: lehetetlen, mert 9 páratlan') },
    ] },
    // 5
    { kicker: '2. eszköz', title: 'Mindig van két egyforma fokszám', steps: [
      { say: 'A következő tétel: minden legalább kétpontú egyszerű gráfban van két pont, amelyeknek egyforma a fokszáma. Vagyis egy társaságban mindig van két ember, akinek ugyanannyi ismerőse van.',
        show: kiemelt('green', 'Tétel', 'Minden legalább kétpontú <b>egyszerű</b> gráfban van két pont, amelynek <b>egyforma</b> a fokszáma.') },
      { say: 'Skatulyaelvet használunk. N pont van. Milyen fokszám lehet? 0-tól n mínusz 1-ig bármi.', show: sor('blue', '1', 'lehetséges fokszámok:   0, 1, 2, …, n − 1') },
      { say: 'Csakhogy ez pont n-féle! N pont, n doboz. Ennyiből még lehetne mindenkinek más a fokszáma.', show: sor('red', '2', 'ez n-féle, és n pont van   ⟶   még nem elég') },
      { say: 'Kell még egy ötlet! Gondolkodj el rajta: előfordulhat egyszerre a 0 és az n mínusz 1? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5, show: SZUNET().show },
    ] },
    // 6
    { kicker: '2. eszköz', title: 'Miért nem lehet egyszerre 0 és n − 1?', steps: [
      { say: 'Nézzük öt ponttal! Ha A foka 4, akkor mindenkivel össze van kötve.', show: [G('g', OT, { fok: true }), cs('g', { pont: ['A'], el: ['AB', 'AC', 'AD', 'AE'], tone: 'red' }), sor('red', '1', 'n − 1 fokú pont:   <b>mindenkivel</b> össze van kötve')] },
      { say: 'Akkor viszont mindenkinek van legalább egy éle, tehát nem lehet 0 fokú pont.', show: sor('red', '2', 'ekkor nincs 0 fokú pont') },
      { say: 'A 0 és az n mínusz 1 közül tehát legfeljebb az egyik fordul elő. Így csak n mínusz 1-féle fokszám marad.', show: sor('green', '3', 'legfeljebb n − 1 féle fokszám') },
      { say: 'N pont, n mínusz 1 doboz: a skatulyaelv miatt valamelyik dobozba két pont kerül. Kész!', show: { ...valasz('n pont, legfeljebb n − 1 féle fokszám  ⟶  <b>kettő egyforma</b> ∎'), teljes: true } },
      { say: 'A szóbelin ez a rész dönt: ha kihagyod, hogy a 0 és az n mínusz 1 kizárja egymást, a bizonyítás nem teljes.', show: { ...jegyzet('A „0 és n − 1 kizárja egymást” lépés nélkül a bizonyítás hiányos!'), teljes: true } },
    ] },
    // 7
    { kicker: '3. eszköz', title: 'Minden fában van levél', steps: [
      { say: 'A fa összefüggő, körmentes gráf. Az 1 fokú pontját levélnek hívjuk. Állítás: minden legalább kétpontú fában van levél, sőt legalább kettő.', show: { ...kiemelt('purple', 'Tétel', 'Minden legalább kétpontú fának van legalább <b>két levele</b> (1 fokú pontja).'), teljes: true } },
      { say: 'Válasszuk ki a fa egyik leghosszabb útját! Itt A-tól E-ig tart.', show: [G('f', FA, { elek: FA_EL, h: 380 }), cs('f', { el: ['AB', 'BC', 'CD', 'DE'], tone: 'red', vastag: true, leir: 'a leghosszabb út: A–B–C–D–E' }), sor('red', '1', 'vegyünk egy <b>leghosszabb utat</b>')] },
      { say: 'Nézzük a végpontját, E-t! Lehet még egy éle? Ha az út egyik pontjához vezetne, kör keletkezne, de fában nincs kör.', show: [cs('f', { pont: ['E'], tone: 'green' }), sor('blue', '2', 'még egy él az út egy pontjához?   <b>kör</b> lenne')] },
      { say: 'Ha egy új ponthoz vezetne, meghosszabbíthatnánk az utat, pedig ez a leghosszabb volt.', show: sor('blue', '3', 'még egy él új ponthoz?   <b>hosszabb út</b> lenne') },
      { say: 'Tehát E-nek csak egy éle van, levél. Ugyanez igaz az út másik végére, A-ra. Megvan a két levél!', show: [cs('f', { pont: ['A'], tone: 'green' }), { ...valasz('az út <b>mindkét vége</b> levél ∎'), teljes: true }] },
    ] },
    // 8
    { kicker: '4. eszköz', title: 'Az n pontú fának n − 1 éle van', steps: [
      { say: 'Ezt már használtuk, most bizonyítjuk is, teljes indukcióval.', show: { ...kiemelt('amber', 'Tétel', 'Minden n pontú fának pontosan <b>n − 1</b> éle van.'), teljes: true } },
      { say: 'Kezdőlépés: az egypontú fának 0 éle van. Ez igaz.', show: [G('f', FA, { elek: FA_EL, h: 380 }), sor('green', '1', 'n = 1:   0 él ✓')] },
      { say: 'Tegyük fel, hogy a k pontú fáknak k mínusz 1 éle van. Vegyünk egy k plusz 1 pontú fát!', show: sor('blue', '2', 'tegyük fel:   k pontú fa ⟶ k − 1 él') },
      { say: 'Az előbb láttuk, hogy van levele. Hagyjuk el a levelet az egyetlen élével együtt!', show: [cs('f', { pont: ['E'], el: ['DE'], tone: 'red', leir: 'az E levél és az éle piros' }), sor('red', '3', 'elhagyok egy <b>levelet</b> az élével')] },
      { say: 'Egy k pontú gráf maradt. Ha ez is fa, akkor k mínusz 1 éle van. Az elhagyottal együtt ez k él, és pontosan ezt akartuk.', show: [cs('f', { torol: ['DE'], leir: 'az E levél éle eltűnik' }), sor('green', '4', 'marad k − 1 él,   az elhagyottal együtt <b>k</b> ✓')] },
    ] },
    // 9
    { kicker: '4. eszköz', title: 'Miért marad fa?', steps: [
      { say: 'Egy dolgot még meg kell indokolni: miért fa az, ami maradt? Ezt sokan kihagyják!', show: kiemelt('red', 'A bizonyítás kényes pontja', 'A levél elhagyása után <b>miért marad fa</b>?') },
      { say: 'Kör nem keletkezhet, hiszen csak elvettünk.', show: sor('green', '1', 'kör nem keletkezik:   csak <b>elvettünk</b>') },
      { say: 'És összefüggő marad. Bármely két megmaradt pont között volt út. Ez nem mehetett át a levélen, mert a levélbe csak egy él vezet: aki bemegy, nem tud másfelé kijönni.', show: sor('green', '2', 'összefüggő marad:   <b>a levélen nem megy át út</b>, mert csak egy éle van') },
      { say: 'Ha egy belső pontot hagynánk el, a fa szét is eshetne. Ezért kellett éppen levelet választani!', show: jegyzet('Belső pontot elhagyva a fa széteshetne, ezért kell levél') },
      { say: 'Ezzel teljes a bizonyítás.', show: valasz('összefüggő és körmentes  ⟶  <b>fa</b> ∎') },
    ] },
    // 10
    { kicker: 'Alkalmazás', title: 'Hány darabból áll?', steps: [
      { say: 'Használjuk a tételt! Egy 12 pontú gráfban nincs kör, és 9 éle van. Hány összefüggő darabból áll?', show: kiemelt('blue', 'Kérdés', '12 pont, 9 él, <b>nincs kör</b>. Hány összefüggő darabból áll a gráf?') },
      { say: 'Minden darab összefüggő és körmentes, vagyis fa. Itt egy ilyen gráf.',
        show: G('e', { A: [60, 70], B: [190, 70], C: [125, 180], D: [125, 300], E: [300, 60], F: [300, 180], H: [240, 300], I: [360, 300], J: [400, 90], K: [510, 70], L: [510, 190], M: [510, 310] }, { elek: ['AC', 'BC', 'CD', 'EF', 'FH', 'FI', 'FJ', 'KL', 'LM'], r: 26, h: 380 }) },
      { say: 'Minden fának eggyel kevesebb éle van, mint pontja. Darabonként egy él hiányzik.', show: sor('purple', '•', 'darabonként:   élek = pontok − 1') },
      { say: 'Ha c darab van, akkor az élek száma 12 mínusz c. Ez egyenlő 9-cel. Hozzáadunk c-t, és elveszünk 9-et: 3 egyenlő c.', show: [lev('12 − c', '9', '+ c,   − 9'), lev('3', 'c')] },
      { say: 'A gráf tehát 3 darabból áll.', show: valasz('<b>3 darab</b>') },
      { say: 'Általában: egy n pontú, körmentes gráfnak pontosan n mínusz c éle van, ha c darabból áll.', show: jegyzet('Körmentes gráf: élek = pontok − darabok') },
    ] },
    // 11
    { kicker: 'Bizonyítás', title: 'G vagy a komplementere összefüggő', steps: [
      { say: 'Egy szép tétel: egy gráf és a komplementere közül legalább az egyik összefüggő.', show: { ...kiemelt('purple', 'Tétel', 'G és a komplementere közül <b>legalább az egyik</b> összefüggő.'), teljes: true } },
      { say: 'Ha G összefüggő, kész. Tegyük fel, hogy nem az: szétesik legalább két részre. Itt az egyik A, B, C, a másik D, E.',
        show: [G('g', { A: [90, 70], B: [90, 310], C: [200, 140], D: [430, 90], E: [430, 300] }, { elek: ['AB', 'BC', 'AC', 'DE'], h: 370 }), sor('blue', '1', 'tegyük fel: G <b>nem</b> összefüggő')] },
      { say: 'Ha két pont külön részben van, például A és D, G-ben nincsenek összekötve. Akkor a komplementerben igen!', show: [cs('g', { el: ['AD'], tone: 'red', leir: 'A–D a komplementerben össze van kötve' }), sor('red', '2', 'külön részben:   a komplementerben <b>közvetlen él</b>')] },
      { say: 'Ha egy részben vannak, például A és B, akkor átmegyek a másik részen: A-ból D-be, D-ből B-be.', show: [cs('g', { el: ['DB'], tone: 'red', leir: 'D–B is megvan: A–D–B út' }), sor('red', '3', 'egy részben:   út a másik részen át, <b>A–D–B</b>')] },
      { say: 'Tehát bármely két pont között van út a komplementerben, vagyis összefüggő.', show: { ...valasz('bármely két pont között van út  ⟶  a komplementer <b>összefüggő</b> ∎'), teljes: true } },
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: hat ember', steps: [
      { say: 'És itt a videó eleji állítás! Hat ember, hat pont. Minden párt összekötünk: pirossal, ha ismerik egymást, zölddel, ha nem. Állítás: mindig lesz egyszínű háromszög.', show: [G('r', HAT, { h: 410 }), sor('blue', '?', 'mindig van <b>egyszínű háromszög</b>?')] },
      { say: 'Nézzük A-t! Öt él indul belőle, két színnel. Ha mindkét színből legfeljebb kettő lenne, az csak négy él volna. Tehát valamelyikből van legalább három.', show: [cs('r', { el: ['AB', 'AC', 'AD'], tone: 'red' }), cs('r', { el: ['AE', 'AF'], tone: 'green' }), sor('purple', '1', 'A-ból 5 él, 2 szín   ⟶   valamelyikből <b>legalább 3</b>')] },
      { say: 'Legyen ez mondjuk a piros, és vezessen B-be, C-be és D-be. Most e három ember egymás közti élei döntenek.', show: sor('blue', '2', 'legyen piros AB, AC, AD.   Milyen a BC, CD, BD?') },
      { say: 'Ha bármelyik piros, például BC, akkor A, B, C piros háromszög. Megvan!', show: [cs('r', { el: ['BC'], tone: 'red', vastag: true, leir: 'BC piros: ABC piros háromszög' }), sor('red', '3', 'ha van köztük piros:   <b>piros háromszög</b> A-val')] },
      { say: 'Ha egyik sem piros, akkor mindhárom zöld, és B, C, D zöld háromszög. Mindkét esetben van egyszínű!', show: [cs('r', { el: ['BC', 'CD', 'BD'], tone: 'green', vastag: true, leir: 'BC, CD, BD zöld: BCD zöld háromszög' }), sor('green', '4', 'ha nincs:   BCD <b>zöld háromszög</b> ∎')] },
    ] },
    // 13
    { kicker: 'A fejtörő', title: 'És öt embernél?', steps: [
      { say: 'Öt emberre már nem igaz! Elég egyetlen ellenpélda.', show: [G('o', OT, {}), sor('blue', '1', 'öt pont:   elég egy <b>ellenpélda</b>')] },
      { say: 'Üljenek körbe, és mindenki csak a két szomszédját ismerje! Ez a piros ötszög.', show: [cs('o', { el: ['AB', 'BC', 'CD', 'DE', 'EA'], tone: 'red' }), sor('red', '2', 'a szomszédok ismerik egymást: ötszög')] },
      { say: 'A többi él zöld, ez egy csillag. Nincs benne sem piros, sem zöld háromszög.', show: [cs('o', { el: ['AC', 'CE', 'EB', 'BD', 'DA'], tone: 'green' }), sor('green', '3', 'a többi nem: csillag')] },
      { say: 'Tehát a hat a legkisebb szám, amelyre az állítás biztosan igaz.', show: { ...valasz('öt emberre nem igaz, <b>hatra már mindig</b>'), teljes: true } },
    ] },
    // 14
    { kicker: 'Szóbeli', title: 'Így mondd el a szóbelin', steps: [
      { say: 'Hogyan add elő a bizonyítást a szóbelin? Először mondd ki pontosan a tételt, a feltételeivel együtt. Egyszerű gráf? Legalább két pont?', show: sor('blue', '1', 'a tétel pontosan, a <b>feltételekkel</b> együtt') },
      { say: 'Aztán nevezd meg a módszert: skatulyaelvvel bizonyítok.', show: sor('purple', '2', 'a <b>módszer neve</b>:   „skatulyaelvvel bizonyítok”') },
      { say: 'Utána jöjjenek a lépések, egy ábra mellett. Minden lépésnél mondd, miért.', show: sor('green', '3', 'lépések rajz mellett, mindegyiknél:   <b>miért?</b>') },
      { say: 'A végén mondj egy saját példát vagy alkalmazást, például a hat ember feladatát.', show: sor('amber', '4', 'saját <b>példa</b> vagy alkalmazás') },
      { say: 'Gyakorold hangosan! Ami fejben világos, kimondva néha meglepően nehéz.', show: jegyzet('Gyakorold hangosan!') },
    ] },
    // 15
    { kicker: 'Csapdák', title: 'Tipikus hibák a bizonyításokban', steps: [
      { say: 'Mi rontja el a legtöbb bizonyítást? Az első: példával bizonyít. Egy jó rajz nem bizonyítja, hogy mindig úgy van.', show: sor('red', '1', 'egy példa <b>nem bizonyítás</b> (de egy ellenpélda cáfolat!)') },
      { say: 'A második: az indukciónál új pontot ragaszt a fához, és nem egy tetszőleges nagyobb fából indul ki.', show: sor('red', '2', 'indukció:   a <b>nagyobbikból</b> indulj, és hagyj el egy levelet') },
      { say: 'A harmadik: elfelejti, hogy a feltétel számít. Nem egyszerű gráfban például nem igaz, hogy van két egyforma fokszám.', show: sor('red', '3', 'kimarad a feltétel:   <b>egyszerű</b> gráf, legalább 2 pont') },
      { say: 'Ellenőrizd mindig: felhasználtam az összes feltételt?', show: jegyzet('Felhasználtam az összes feltételt?') },
    ] },
    // 16
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Kétszeres számolás: a fokszámok összege 2e, és a páratlan fokú pontok száma páros.', show: sor('blue', '1', 'kétszeres számolás:   fokszámösszeg = 2e') },
      { say: 'Skatulyaelv: van két egyforma fokszám, és hat ember között a három.', show: sor('green', '2', 'skatulyaelv:   két egyforma fokszám,   hat ember') },
      { say: 'Leghosszabb út: minden fában van levél.', show: sor('purple', '3', 'leghosszabb út:   van levél') },
      { say: 'Indukció levél elhagyásával: az n pontú fának n mínusz 1 éle van.', show: sor('amber', '4', 'indukció:   n pontú fa, n − 1 él') },
      { say: 'A feladatmegoldó videóban mindezt érettségi és gyakorló feladatokon használjuk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek a bizonyítós feladatok! 💪') },
    ] },
  ],
};
