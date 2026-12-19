// Érettségi · 1. Halmazok és logika · 1.2 Számhalmazok · EMELT SZINTŰ KIEGÉSZÍTŐ (részhalmazok száma, számosság)
// Forrás: skillup-academy …/01-halmazok-logika/02-szamhalmazok-intervallumok (theory.tsx, EMELT részek) + emelt szintű OH-feladatok.
// A középszintű tananyagvideóra épül (../tananyag). Hangfájlok: 02 … 15.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, fej, tabla, tort, SZUNET } = require('../../../../engine/elemek');

const O6 = '1.3fr 1fr 1fr 1fr 1fr 1fr', O7 = '1.4fr 1fr 1fr 1fr 1fr 1fr .7fr', O5 = '1fr 1fr 1fr 1fr 1fr';

module.exports = {
  id: 'erettsegi_1_2_emelt_szamhalmazok',
  course: 'Érettségi · Emelt szint · 1. Halmazok és logika',
  lesson: 'Részhalmazok, végtelen halmazok – emelt szint',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a videó az emelt szintű érettségire készülőknek szól. Ma a végtelennel fogunk játszani!',
      show: [{ t: 'nev', at: 0.1 }, { t: 'cimke', html: '🎓 Emelt szint', at: 0.45 }] },
    { say: 'Képzelj el egy szállodát, amelynek végtelen sok szobája van: 1-es, 2-es, 3-as, és így tovább. Minden szoba foglalt. Ekkor megérkezik egy új vendég. Tudsz neki szobát adni?',
      show: [{ t: 'emojik', e: ['🏨', '🧳'], size: 120, at: 0.1 }, { t: 'iras', text: '1, 2, 3, 4, …  mind foglalt', at: 0.5 }, { t: 'jel', text: '?', at: 0.9 }] },
    { say: 'Gondolkozz rajta, a videó közben megkapod a választ!',
      show: { t: 'emoji', e: '🤔', at: 0.05 } },
    { say: 'Ma bebizonyítjuk, hány részhalmaza van egy halmaznak. Megtanuljuk, hogyan lehet végtelen halmazokat párba állítani, és kiderül, hogy a végtelenek sem egyformák. Közben két érettségi feladatot is megoldunk.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A 2ⁿ bizonyítása', szo: 'részhalmaza' },
        { html: 'Párba állítás', szo: 'párba' },
        { html: 'Kétféle végtelen', szo: 'egyformák' },
        { html: 'Érettségi feladatok', szo: 'érettségi' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 1.2', title: 'Részhalmazok, végtelen halmazok – emelt szint', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mire kell ez az emelt érettségin?', steps: [
      { say: 'Az írásbelin ez a téma ritkábban jön elő, de akkor szép, rövid pontokat ér. Kettőt meg is oldunk belőlük.',
        show: sor('blue', '1', '<b>Írásbeli:</b> részhalmazok száma, számhalmazok – ritkább, de rövid') },
      { say: 'A szóbelin viszont a halmazok számosságáról is lehet beszélni, és ott a bizonyítás a lényeg.',
        show: sor('purple', '2', '<b>Szóbeli:</b> számosság, végtelen halmazok – itt a gondolatmenet számít') },
      { say: 'Ezért ebben a videóban a magyarázatokra figyelj! Próbáld meg a végén a saját szavaiddal elmondani őket!',
        show: jegyzet('Mondd el <b>hangosan</b>, a saját szavaiddal!') },
    ] },
    // 3
    { kicker: 'Részhalmazok', title: 'Miért pont 2ⁿ? – Kódolás', steps: [
      { say: 'Középszinten láttuk: n elemű halmaznak 2 az n-ediken részhalmaza van. Most bizonyítsuk is be! Minden elem mellé írjunk 1-est, ha beválasztjuk, és 0-t, ha nem.',
        show: fej(['részhalmaz', 'a', 'b', 'c', 'd'], O5) },
      { say: 'Például az a, c halmaz kódja 1, 0, 1, 0.', show: tabla(['{a; c}', '1', '0', '1', '0'], O5) },
      { say: 'Az üres halmaz kódja csupa 0, a teljes halmazé csupa 1.', show: [tabla(['∅', '0', '0', '0', '0'], O5), tabla(['{a; b; c; d}', '1', '1', '1', '1'], O5)] },
      { say: 'Minden részhalmazhoz pontosan egy kód tartozik, és minden kódhoz pontosan egy részhalmaz. Elég tehát a kódokat megszámolni!',
        show: sor('indigo', '1', 'részhalmaz   ⟷   0–1 kód      (pontosan párba állnak)') },
      { say: 'Minden helyre kétféle jegy írható, és n hely van. Ez 2-szer 2-szer 2, n-szer.', show: valasz('2 · 2 · … · 2 = <b>2<sup>n</sup></b>      ✓') },
    ] },
    // 4
    { kicker: 'Részhalmazok', title: 'Másik bizonyítás: egy új elem dupláz', steps: [
      { say: 'Van egy másik, nagyon szép gondolat is. Nézzük az a, b halmazt! Négy részhalmaza van.',
        show: sor('blue', 'régi', '∅      {a}      {b}      {a; b}') },
      { say: 'Most vegyünk hozzá egy új elemet, a c-t! A régi négy részhalmaz mind megmarad. És mindegyikbe bele is tehetem a c-t, így kapok még négyet.',
        show: sor('green', '+ c', '{c}      {a; c}      {b; c}      {a; b; c}') },
      { say: 'Négyből nyolc lett. Egy új elem mindig megduplázza a részhalmazok számát.', show: kiemelt('purple', 'Új elem = duplázás', '2<sup>n</sup> + 2<sup>n</sup> = 2 · 2<sup>n</sup> = 2<sup>n+1</sup>') },
      { say: 'Az üres halmaznál indulunk: annak egyetlen részhalmaza van, saját maga. Innen minden új elem dupláz. Ez valójában teljes indukció, arról külön videó is lesz!',
        show: sor('indigo', '0', '0 elem:   2<sup>0</sup> = 1 részhalmaz, maga az ∅') },
    ] },
    // 5
    { kicker: 'Részhalmazok', title: 'Legalább két elemű részhalmazok', steps: [
      { say: 'Egy tipikus kérdés: egy 8 elemű halmaznak hány legalább 2 elemű részhalmaza van?',
        show: kiemelt('blue', 'Kérdés', 'Hány <b>legalább 2 elemű</b> részhalmaza van egy 8 elemű halmaznak?') },
      { say: 'Összeadhatnánk a 2 eleműeket, a 3 eleműeket, és így tovább. De sokkal gyorsabb az összesből kivonni azt, ami nem kell!',
        show: sor('amber', '!', 'Ne add össze mindet! <b>Összes − ami nem kell</b>') },
      { say: 'Összesen 2 a nyolcadikon, vagyis 256 részhalmaz van. Nem kell az üres halmaz, az 1 darab, és nem kellenek az 1 eleműek, azokból 8 van.',
        show: sor('indigo', '1', 'összes: 2<sup>8</sup> = 256      0 elemű: 1      1 elemű: 8') },
      { say: '256 mínusz 1 mínusz 8, az 247.', show: valasz('256 − 1 − 8 = <b>247</b>') },
    ] },
    // 6
    { kicker: 'Érettségi feladat', title: '1. feladat: Belépőkártyák', steps: [
      { say: 'Nézzük, hogyan kérdezték ezt az érettségin! Egy konferencián minden belépőkártyán egy ötszög látható az átlóival. Az oldalak és átlók közül valahányat megvastagítanak, akár egyet sem, akár mindet. 400 résztvevő van. Jut mindenkinek különböző kártya?',
        show: feladat(1, 1, '2021. október · I. rész, 4. a)', 3, 'A belépőkártyán egy konvex ötszög és az átlói láthatók. A szakaszok közül valahányat (akár egyet sem, akár az összeset) megvastagítanak, így különböző kártyák készülnek.\nA konferenciának 400 résztvevője lesz. <b>Jut-e mindenkinek különböző belépőkártya?</b>') },
      SZUNET(),
      { say: 'Az ötszögnek 5 oldala és 5 átlója van, ez 10 szakasz.', show: sor('blue', '1', '5 oldal + 5 átló = 10 szakasz') },
      { say: 'Mindegyik vagy vastag, vagy nem: két lehetőség. Ez pontosan a 0–1 kód! Összesen 2 a tizediken, vagyis 1024 kártya.', show: sor('indigo', '2', '2<sup>10</sup> = 1024 különböző kártya') },
      { say: '1024 több, mint 400, tehát igen, mindenkinek jut.', show: valasz('1024 &gt; 400   ⟹   <b>igen, jut</b>') },
    ] },
    // 7
    { kicker: 'Végtelen', title: 'A végtelen szálloda', steps: [
      { say: 'És most a videó eleji kérdés! Végtelen sok szoba, mind foglalt, és jön egy új vendég. Van megoldás?',
        show: kiemelt('blue', '🏨 A fejtörő', 'Végtelen sok szoba, mind foglalt. Tudsz szobát adni egy új vendégnek?') },
      { say: 'Van! Kérj meg mindenkit, hogy költözzön eggyel nagyobb számú szobába! Az 1-esből a 2-esbe, a 2-esből a 3-asba, és így tovább.',
        show: [tabla(['régi szoba', '1', '2', '3', '4', '5', '…'], O7), tabla(['új szoba', '2', '3', '4', '5', '6', '…'], O7)] },
      { say: 'Mindenkinek jut szoba, mert minden számnál van eggyel nagyobb. Az 1-es szoba pedig felszabadul.', show: valasz('<b>Igen!</b>   n ⟶ n + 1,   és az 1-es szoba üres lesz') },
      { say: 'Véges szállodában ez nem menne, mert az utolsó szobából nincs hová költözni. A végtelen halmazok másképp viselkednek, mint a végesek!',
        show: jegyzet('Ez a Hilbert-szálloda. Véges szállodában az utolsó vendég kint maradna.') },
    ] },
    // 8
    { kicker: 'Végtelen', title: 'Mikor van „ugyanannyi” elem?', steps: [
      { say: 'Honnan tudod, hogy egy teremben ugyanannyi szék van, mint ember? Nem kell megszámolni: ha mindenki ül, és nincs üres szék, akkor ugyanannyi. Ez a párba állítás.',
        show: kiemelt('blue', 'Egyenlő számosság', 'Két halmaz elemei <b>párba állíthatók</b>: mindenkinek pontosan egy párja van, és senki sem marad ki.') },
      { say: 'Ez végtelen halmazokra is működik. Állítsuk párba a természetes számokat a páros természetes számokkal! Minden számhoz a kétszeresét rendeljük.',
        show: [tabla(['ℕ', '0', '1', '2', '3', '4', '…'], O7), tabla(['páros', '0', '2', '4', '6', '8', '…'], O7)] },
      { say: 'Mindenkinek van párja, és senki sem maradt ki. Tehát ugyanannyi páros szám van, mint ahány természetes szám, pedig a párosak csak a felét alkotják!',
        show: sor('green', '✓', 'n ⟷ 2n      <b>ugyanolyan számosságú</b>, pedig valódi részhalmaz!') },
      { say: 'Véges halmazzal ilyet nem lehet csinálni. Végtelennel mindig!', show: jegyzet('Egy végtelen halmaz párba állítható egy valódi részhalmazával.') },
    ] },
    // 9
    { kicker: 'Végtelen', title: 'Egész számból is ugyanannyi van', steps: [
      { say: 'És az egész számokkal mi a helyzet? Azok mindkét irányban végtelenek. Ha először az összes pozitívat sorolnánk fel, sosem jutnánk el a negatívokig.',
        show: sor('red', '✗', '<s>0, 1, 2, 3, 4, …, −1, −2, …</s>      a negatívokig sosem érünk el') },
      { say: 'Ugráljunk inkább felváltva! 0, 1, mínusz 1, 2, mínusz 2, és így tovább.',
        show: [tabla(['sorszám', '0', '1', '2', '3', '4', '…'], O7), tabla(['ℤ', '0', '1', '−1', '2', '−2', '…'], O7)] },
      { say: 'Így minden egész szám sorra kerül, mindegyik pontosan egyszer. Az egész számok is sorba rendezhetők.', show: sor('green', '✓', 'Minden egész szám pontosan egyszer kerül sorra.') },
      { say: 'Az olyan végtelen halmazt, amelynek az elemei így megsorszámozhatók, megszámlálhatóan végtelennek nevezzük.',
        show: kiemelt('purple', 'Megszámlálhatóan végtelen', 'Az elemei <b>sorszámozhatók</b>: párba állítható a természetes számokkal.') },
    ] },
    // 10
    { kicker: 'Végtelen', title: 'A racionális számok is sorba rendezhetők', steps: [
      { say: 'Most valami igazán meglepő! Két tört között mindig végtelen sok másik tört van. Mégis sorba lehet rendezni az összeset! Írjuk a pozitív törteket táblázatba: a sor a számláló, az oszlop a nevező.',
        show: [tabla(['1/1', '1/2', '1/3', '1/4', '…'], O5), tabla(['2/1', '2/2', '2/3', '2/4', '…'], O5), tabla(['3/1', '3/2', '3/3', '3/4', '…'], O5)] },
      { say: 'Ha soronként haladnánk, az első sor végére sosem érnénk el. Haladjunk ezért átlósan! Előbb azok, ahol a számláló és a nevező összege 2, aztán ahol 3, aztán ahol 4.',
        show: sor('indigo', '1', 'átlósan:   1/1  |  1/2,  2/1  |  1/3,  2/2,  3/1  |  …') },
      { say: 'Ami egyszerűsíthető, azt kihagyjuk, mert már szerepelt. A 2 ketted például ugyanaz, mint az 1.', show: sor('amber', '2', 'az ismétlődőket átugorjuk:   <s>2/2</s> = 1/1') },
      { say: 'Minden átló véges, ezért minden tört sorra kerül. A 0-val és a negatívokkal ugyanúgy felváltva bánunk el, mint az egész számoknál.',
        show: valasz('A racionális számok halmaza <b>megszámlálható</b>.') },
    ] },
    // 11
    { kicker: 'Végtelen', title: 'A valós számok viszont nem!', steps: [
      { say: 'Akkor minden végtelen egyforma? Nem! Tegyük fel, hogy a 0 és 1 közötti összes valós számot sikerült listába írni. Mondjuk így kezdődik a lista.',
        show: [sor('blue', '1.', '0,<b class="c-red">5</b>1728…'), sor('blue', '2.', '0,3<b class="c-red">0</b>915…'), sor('blue', '3.', '0,88<b class="c-red">4</b>26…')] },
      { say: 'Készítünk egy új számot. Az első jegye legyen más, mint az első szám első jegye. A második más, mint a második szám második jegye. És így tovább! Ha 5-öst látok, 6-ost írok, különben 5-öst.',
        show: sor('purple', 'új', '0,<b class="c-red">655</b>…      minden jegyét átlósan megváltoztatjuk') },
      { say: 'Rajta van ez a szám a listán? Az elsővel nem egyezik, mert más az első jegye. A másodikkal sem, mert más a második jegye. Egyikkel sem egyezik!',
        show: sor('red', '⚡', 'Az új szám az n. számtól az n. jegyében eltér   ⟹   nincs a listán!') },
      { say: 'Pedig azt állítottuk, hogy mindegyik rajta van. Ez ellentmondás, tehát ilyen lista nem létezhet.',
        show: valasz('A valós számok halmaza <b>nem megszámlálható</b>.') },
    ] },
    // 12
    { kicker: 'Végtelen', title: 'A nagy kép', steps: [
      { say: 'Rakjuk össze! Megszámlálhatóan végtelen a természetes, az egész és a racionális számok halmaza.',
        show: kiemelt('green', 'Megszámlálható', 'ℕ,   ℤ,   ℚ      (a páros számok, a prímszámok is)') },
      { say: 'Nem megszámlálható a valós számok halmaza, és bármelyik intervallum, akármilyen rövid is.',
        show: kiemelt('red', 'Nem megszámlálható', 'ℝ,   bármely ]a; b[ intervallum,   az irracionális számok') },
      { say: 'Az irracionálisok miért? Ha azok is megszámlálhatók lennének, akkor a racionálisokkal együtt, felváltva sorolva, az összes valós számot listába tudnánk írni. Azt pedig most cáfoltuk!',
        show: sor('indigo', '→', 'ℝ = ℚ ∪ (irracionálisok):   ha mindkettő listázható lenne, ℝ is az volna ⚡') },
      { say: 'És ne keverd össze a hosszt a számossággal! A 0 és 1 közötti számok párba állíthatók a 0 és 5 közöttiekkel: mindenkihez az ötszörösét rendeled.',
        show: jegyzet(']0; 1[ ⟷ ]0; 5[      x ⟷ 5x      (a hossz más, a számosság ugyanaz)') },
    ] },
    // 13
    { kicker: 'Érettségi feladat', title: '2. feladat: Hová tartozik?', steps: [
      { say: 'Jöjjön a második érettségi feladat! Az f függvény x-hez a 3 mínusz x-edik hatványát rendeli. Helyezd el a halmazábrán az f mínusz 2, az f 0,5 és az f 5 értékét!',
        show: feladat(2, 2, '2022. október · II. rész, 7. a)', 3, 'f(x) = 3<sup>−x</sup>   (x ∈ ℝ).   Helyezze el a halmazábra (ℕ, ℤ, ℚ, ℝ \\ ℚ) megfelelő részeibe az f(−2), f(0,5) és f(5) függvényértékeket!') },
      SZUNET(),
      { say: 'Az f mínusz 2: a 3 négyzete, az 9. Ez természetes szám.', show: sor('blue', '1', 'f(−2) = 3<sup>2</sup> = 9      ∈ ℕ') },
      { say: 'Az f 0,5: 3 a mínusz egyketted-iken, vagyis 1 per gyök 3. Ez irracionális.', show: sor('purple', '2', `f(0,5) = 3<sup>−0,5</sup> = ${tort('1', '√3')}      ∈ ℝ \\ ℚ`) },
      { say: 'Az f 5: 1 per 3 az ötödiken, vagyis 1 per 243. Racionális, de nem egész.', show: sor('green', '3', `f(5) = 3<sup>−5</sup> = ${tort('1', '243')}      ∈ ℚ \\ ℤ`) },
      { say: 'Írd oda a kiszámolt értékeket is! Indoklás nélkül a 3 pontból legfeljebb 2 jár.', show: pontok('értékenként 1 pont; számolás nélkül legfeljebb 2') },
    ] },
    // 14
    { kicker: 'Érettségi feladat', title: 'Ugyanennek a feladatnak a b) része', steps: [
      { say: 'A b) rész is ide tartozik. Egy ötpontú gráf pontjaihoz öt számot írtak. Két pontot akkor kötünk össze, ha a két szám összege racionális. Hány él van?',
        show: feladat(2, 3, '2022. október · II. rész, 7. b)', 5, `Egy ötpontú egyszerű gráf A, B, C, D, E pontjaihoz rendre a 3<sup>−2</sup>, 3<sup>−7</sup>, 3<sup>−12</sup>, 1 − √2 és ${tort('1', '√2 − 1')} számokat írtuk. Két pont akkor és csak akkor van összekötve, ha a számok <b>összege racionális</b>. Hány éle van a gráfnak?`) },
      SZUNET(),
      { say: 'Az első három szám racionális. Két racionális szám összege is racionális, tehát A, B és C között megvan mind a 3 él.', show: sor('green', '1', 'A, B, C racionális   ⟹   3 él') },
      { say: 'D és E irracionális. Gyöktelenítsük E-t! Gyök 2 plusz 1 lesz belőle. D és E összege 1 mínusz gyök 2 plusz gyök 2 plusz 1, az 2. Racionális! Ez még egy él.',
        show: sor('purple', '2', 'E = √2 + 1   ⟹   D + E = (1 − √2) + (√2 + 1) = 2   ⟹   1 él') },
      { say: 'Racionális és irracionális összege mindig irracionális, tehát több él nincs. Összesen 4.', show: valasz('rac. + irrac. = irrac.   ⟹   összesen <b>4 él</b>') },
    ] },
    // 15
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A 2 az n-ediken bizonyítása: 0–1 kód, vagy az új elem dupláz.', show: sor('blue', '1', '2<sup>n</sup> részhalmaz:   0–1 kód,   vagy „az új elem dupláz”') },
      { say: 'Legalább típusú kérdésnél az összesből vond ki, ami nem kell!', show: sor('indigo', '2', '„legalább”:   összes − ami nem kell') },
      { say: 'Két halmaz számossága egyenlő, ha az elemeik párba állíthatók.', show: sor('purple', '3', 'egyenlő számosság = <b>párba állítás</b>') },
      { say: 'A racionális számok sorba rendezhetők, a valós számok nem.', show: sor('green', '4', 'ℕ, ℤ, ℚ megszámlálható      ℝ <b>nem</b>') },
      { say: 'A következő emelt szintű videóban a logikával folytatjuk. Ügyes voltál, szia!', show: eredmeny('Folytatjuk a logikával! 💪') },
    ] },
  ],
};
