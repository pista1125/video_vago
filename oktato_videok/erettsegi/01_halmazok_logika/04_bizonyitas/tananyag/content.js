// Érettségi · 1. Halmazok és logika · 1.4 Tételek és bizonyítások · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/01-halmazok-logika/04-bizonyitas (theory.tsx)
// Külön feladatmegoldó videó nincs hozzá (a 13. dia valódi érettségi feladat). Hangfájlok: 02 … 14.
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, SZUNET } = require('../../../../engine/elemek');

module.exports = {
  id: 'erettsegi_1_4_bizonyitas',
  course: 'Érettségi · 1. Halmazok és logika',
  lesson: 'Tételek és bizonyítások',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a bizonyításokról lesz szó. Ne ijedj meg tőle, sokkal egyszerűbb, mint hinnéd!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Vedd ezt a kifejezést: n a négyzeten, plusz n, plusz 41. Ha n helyére 1-et írsz, 43 jön ki, az prímszám. Ha 2-t, 47, az is prím. És ez így megy tovább, 39-ig minden szám prímet ad!',
      show: [{ t: 'iras', text: 'n² + n + 41', at: 0.2 }, { t: 'cimke', html: '43, 47, 53, 61, … mind prím!', at: 0.75 }] },
    { say: 'Akkor ez mindig prímszám lesz? Gondolkozz rajta, a videó közben megkapod a választ!',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.6 }] },
    { say: 'Ma megnézzük, mi a különbség a definíció és a tétel között, mikor elég egy ellenpélda, hogyan bizonyítunk betűkkel, és megoldunk egy érettségi feladatot is.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Definíció, tétel, sejtés', szo: 'definíció' },
        { html: 'Példa és ellenpélda', szo: 'ellenpélda' },
        { html: 'Bizonyítás betűkkel', szo: 'betűkkel' },
        { html: 'Érettségi feladat', szo: 'érettségi' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 1. Halmazok és logika · 1.4', title: 'Tételek és bizonyítások', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Mit kérhetnek az érettségin?', steps: [
      { say: 'Középszinten nem kell hosszú bizonyításokat írnod. De ezekkel a mondatokkal biztosan találkozol!',
        show: kiemelt('blue', 'Középszinten', 'Rövid, 2–3 lépéses gondolatmenet kell, nem hosszú bizonyítás.') },
      { say: '„Válaszát indokolja!” Ez a leggyakoribb. Itt az indoklás külön pontot ér.', show: sor('green', '1', '„Válaszát indokolja!”') },
      { say: '„Bizonyítsa be!”, „Igazolja!” vagy „Mutassa meg!”. Ez a három ugyanazt jelenti.', show: sor('purple', '2', '„Bizonyítsa be!”   =   „Igazolja!”   =   „Mutassa meg!”') },
      { say: '„Van-e olyan?” Itt vagy mutatsz egyet, vagy megindoklod, hogy miért nincs.', show: sor('indigo', '3', '„Van-e olyan…?”   egy példa, vagy indoklás, hogy miért nincs') },
      { say: 'Ha csak a végeredményt írod le, ezeknél a feladatoknál pontot veszítesz.', show: jegyzet('Az indoklás <b>pontot ér</b>: mindig írd le, amit gondoltál!') },
    ] },
    // 3
    { kicker: 'Fogalmak', title: 'Axióma, definíció, tétel, sejtés', steps: [
      { say: 'Négy fogalmat tisztázzunk! Az axióma olyan alapállítás, amit bizonyítás nélkül elfogadunk. Például: két különböző ponton át pontosan egy egyenes húzható.',
        show: kiemelt('cyan', 'Axióma – elfogadjuk', 'Két különböző ponton át pontosan egy egyenes húzható.') },
      { say: 'A definíció megmondja, mit jelent egy szó. Ezt nem bizonyítjuk, ebben megállapodunk.',
        show: kiemelt('blue', 'Definíció – megállapodunk benne', 'Prímszám: pontosan két pozitív osztója van.') },
      { say: 'A tétel olyan állítás, amit már bebizonyítottak. Ilyen a Pitagorasz-tétel.',
        show: kiemelt('green', 'Tétel – bebizonyították', 'Pitagorasz-tétel: derékszögű háromszögben a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup>') },
      { say: 'A sejtés olyan állítás, amit igaznak gondolunk, de még senki sem bizonyította be. Ilyen a Goldbach-sejtés: minden 2-nél nagyobb páros szám felírható két prímszám összegeként. Több mint 250 éve keresik rá a bizonyítást!',
        show: kiemelt('amber', 'Sejtés – még nem tudjuk', 'Goldbach: minden 2-nél nagyobb páros szám két prím összege.   (10 = 3 + 7)') },
    ] },
    // 4
    { kicker: 'Fogalmak', title: 'Miből indulunk, hová jutunk?', steps: [
      { say: 'A legtöbb tétel „ha, akkor” alakú. A „ha” utáni rész a feltétel: ezt tudjuk, ebből indulunk.',
        show: kiemelt('blue', 'Feltétel (ezt tudjuk)', '<b>Ha</b> egy szám osztható 6-tal, …') },
      { say: 'Az „akkor” utáni rész az állítás: ide kell eljutnunk.',
        show: kiemelt('purple', 'Állítás (ezt kell megmutatni)', '… <b>akkor</b> osztható 3-mal.') },
      { say: 'A bizonyítás a kettő közötti út, biztos lépésekkel. Ha a szám osztható 6-tal, akkor felírható 6-szor k alakban, ahol k egész szám.',
        show: sor('indigo', '1', 'a szám = 6k      (k egész)') },
      { say: 'A 6k pedig 3-szor 2k. Ez 3-nak a többszöröse, tehát osztható 3-mal. Kész a bizonyítás!',
        show: sor('green', '2', '6k = 3 · (2k)   ⟹   osztható 3-mal ✓') },
      { say: 'A tipikus hiba az, ha valaki abból indul ki, amit be kellene bizonyítania. Azt még nem tudjuk!',
        show: jegyzet('Soha ne abból indulj ki, amit <b>bizonyítani</b> kell!') },
    ] },
    // 5
    { kicker: 'Példa, ellenpélda', title: 'A videó eleji fejtörő', steps: [
      { say: 'Térjünk vissza a fejtörőre! n a négyzeten, plusz n, plusz 41. 1-től 39-ig tényleg minden számra prímet ad. Akkor ez bizonyítás?',
        show: kiemelt('blue', '🔍 A fejtörő', 'n<sup>2</sup> + n + 41   minden pozitív egész n-re prímszám?') },
      { say: 'Nézzük meg a 40-et! 40-szer 40, plusz 40, plusz 41.', show: sor('indigo', '1', 'n = 40:   40<sup>2</sup> + 40 + 41 = 1681') },
      { say: 'Emeld ki a 40-et: 40-szer 41, plusz 41. Ez pontosan 41-szer 41! Nem prím!',
        show: sor('red', '2', '40 · 41 + 41 = 41 · 41      nem prím!') },
      { say: 'Az állítás tehát hamis, pedig 39 példa is mellette szólt.', show: hamis('n<sup>2</sup> + n + 41 mindig prímszám.      Ellenpélda: n = 40') },
      { say: 'Ez a nap legfontosabb mondata: akárhány jó példa sem bizonyítás, de egyetlen ellenpélda már cáfolat.',
        show: eredmeny('Sok példa <b>nem bizonyítás</b>. Egy ellenpélda viszont <b>cáfolat</b>!') },
    ] },
    // 6
    { kicker: 'Bizonyítás betűkkel', title: 'Így írd fel betűkkel!', steps: [
      { say: 'Ha minden számra akarunk valamit megmutatni, betűket használunk. Tanuld meg ezt a kis szótárt! Mindenhol k és n egész számot jelöl.',
        show: kiemelt('blue', 'Szótár', 'k és n egész számot jelöl') },
      { say: 'Páros szám: 2k.', show: sor('green', '1', 'páros szám:   <b>2k</b>') },
      { say: 'Páratlan szám: 2k plusz 1. Egy párosnál eggyel nagyobb.', show: sor('purple', '2', 'páratlan szám:   <b>2k + 1</b>') },
      { say: 'Öttel osztható szám: 5k. Ha 5-tel osztva 2 maradékot ad, akkor 5k plusz 2.', show: sor('indigo', '3', '5-tel osztható:   <b>5k</b>      5-tel osztva 2 a maradéka:   <b>5k + 2</b>') },
      { say: 'Három egymást követő egész szám: n mínusz 1, n, n plusz 1. Ha középre teszed az n-et, sokkal kényelmesebb számolni!',
        show: sor('amber', '4', 'három egymást követő egész:   <b>n − 1;  n;  n + 1</b>') },
    ] },
    // 7
    { kicker: 'Bizonyítás betűkkel', title: 'Az első bizonyításunk', steps: [
      { say: 'Bizonyítsuk be: két egymást követő páratlan szám összege mindig osztható 4-gyel!',
        show: kiemelt('blue', 'Állítás', 'Két egymást követő páratlan szám összege osztható 4-gyel.') },
      { say: 'Előbb próbáljuk ki! 3 meg 5 az 8, 7 meg 9 az 16. Működik, de ez még nem bizonyítás.', show: sor('cyan', '🔍', 'Próba:   3 + 5 = 8      7 + 9 = 16      (ez még nem bizonyítás)') },
      { say: 'Írjuk fel betűkkel! A két szám legyen 2k mínusz 1 és 2k plusz 1. Ezek között van a 2k páros szám.',
        show: sor('indigo', '1', 'a két szám:   2k − 1   és   2k + 1') },
      { say: 'Adjuk össze őket! A mínusz 1 és a plusz 1 kiesik, marad 4k.', show: sor('indigo', '2', '(2k − 1) + (2k + 1) = 4k') },
      { say: '4k a 4-nek többszöröse, tehát osztható 4-gyel. Mivel k bármilyen egész lehet, ezzel az összes esetet egyszerre elintéztük!',
        show: valasz('4k osztható 4-gyel, bármilyen egész a k. ✓') },
    ] },
    // 8
    { kicker: 'Csapda', title: 'Két szám, két betű!', steps: [
      { say: 'Most egy csapda! Bizonyítsuk be: két páratlan szám összege páros. Figyelj, itt nincs szó arról, hogy egymást követik!',
        show: kiemelt('blue', 'Állítás', 'Két páratlan szám összege mindig páros.') },
      { say: 'Sokan mindkét számot 2k plusz 1-nek írják. Ez hibás, mert így a két szám egyenlő lenne! Csak azt mutatnád meg, hogy 3 meg 3, 5 meg 5 páros.',
        show: sor('red', '✗', '<s>(2k + 1) + (2k + 1)</s>      ez csak két <b>egyenlő</b> szám', 'Hibás') },
      { say: 'Két különböző számhoz két különböző betű kell: 2a plusz 1 és 2b plusz 1.', show: sor('green', '1', 'a két szám:   2a + 1   és   2b + 1') },
      { say: 'Az összegük 2a meg 2b meg 2, kiemeljük a 2-t: 2-szer a plusz b plusz 1.', show: sor('green', '2', '2a + 1 + 2b + 1 = 2 · (a + b + 1)') },
      { say: 'Ez 2-nek többszöröse, tehát páros. Ezzel bebizonyítottuk!', show: valasz('2 · (a + b + 1) páros. ✓') },
    ] },
    // 9
    { kicker: 'Egyenlőtlenség', title: 'A négyzet sosem negatív', steps: [
      { say: 'Egy másik hasznos eszköz: bármely valós szám négyzete nagyobb vagy egyenlő nullánál. Nézzük, hogyan lehet ezt kihasználni!',
        show: kiemelt('purple', 'Eszköz', 'Minden valós számra:   a<sup>2</sup> ≥ 0') },
      { say: 'Bizonyítsuk be, hogy x a négyzeten, mínusz 6x, plusz 11 minden valós x-re pozitív!',
        show: kiemelt('blue', 'Állítás', 'x<sup>2</sup> − 6x + 11 &gt; 0   minden valós x-re.') },
      { say: 'Alakítsuk teljes négyzetté! x mínusz 3 a négyzeten, az x a négyzeten mínusz 6x plusz 9. A 11-ből így még 2 marad.',
        show: sor('indigo', '1', 'x<sup>2</sup> − 6x + 11 = (x − 3)<sup>2</sup> + 2') },
      { say: 'A négyzet legalább 0, tehát az egész legalább 2.', show: sor('indigo', '2', '(x − 3)<sup>2</sup> ≥ 0      ⟹      (x − 3)<sup>2</sup> + 2 ≥ 2') },
      { say: 'Ami legalább 2, az biztosan pozitív. Kész vagyunk!', show: valasz('(x − 3)<sup>2</sup> + 2 ≥ 2 &gt; 0 ✓') },
    ] },
    // 10
    { kicker: 'Keresd a hibát!', title: 'Hol a hiba? 2 = 1', steps: [
      { say: 'Most bebizonyítom neked, hogy 2 egyenlő 1. Figyelj, és keresd a hibát! Legyen a egyenlő b, és egyik sem nulla.',
        show: sor('blue', '1', 'a = b      (a, b ≠ 0)') },
      { say: 'Szorozzuk meg mindkét oldalt a-val, aztán vonjunk ki b négyzetet!', show: [sor('blue', '2', 'a<sup>2</sup> = ab'), sor('blue', '3', 'a<sup>2</sup> − b<sup>2</sup> = ab − b<sup>2</sup>')] },
      { say: 'Alakítsuk szorzattá mindkét oldalt, és osszunk a mínusz b-vel!', show: [sor('blue', '4', '(a + b)(a − b) = b(a − b)'), sor('blue', '5', 'a + b = b')] },
      { say: 'Mivel a egyenlő b, ez azt jelenti, hogy 2b egyenlő b, tehát 2 egyenlő 1. Na, hol a hiba?', show: sor('amber', '6', '2b = b   ⟹   2 = 1   ???') },
      SZUNET('Állítsd meg a videót, és keresd meg a hibás lépést!'),
      { say: 'Az ötödik lépés a hibás! a egyenlő b, tehát a mínusz b az nulla. Nullával osztottunk, azt pedig sosem szabad!',
        show: valasz('a − b = 0,   az 5. lépésben <b>nullával osztottunk!</b>') },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1. és 2.', steps: [
      { say: 'Most te jössz! Első: igaz-e, hogy ha egy szám osztható 2-vel és 6-tal, akkor osztható 12-vel is? Második: bizonyítsd be, hogy három egymást követő egész szám összege osztható 3-mal!',
        show: { t: 'feladat', n: 0, szint: 2, html: '1) Igaz vagy hamis? Ha egy szám osztható 2-vel és 6-tal, akkor osztható 12-vel is.\n2) Bizonyítsd be: három egymást követő egész szám összege osztható 3-mal!' } },
      SZUNET(),
      { say: 'Az első hamis. Ellenpélda a 6: osztható 2-vel és 6-tal, de 12-vel nem. Itt egyetlen szám elég volt!',
        show: sor('red', '1', 'Hamis.   Ellenpélda: 6') },
      { say: 'A másodiknál betűk kellenek. A három szám: n mínusz 1, n, n plusz 1.', show: sor('indigo', '2', '(n − 1) + n + (n + 1) = 3n') },
      { say: 'Az összegük 3n, ami 3-nak többszöröse. Ezzel bebizonyítottuk!', show: valasz('3n osztható 3-mal, bármilyen egész az n. ✓') },
    ] },
    // 12
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 3.', steps: [
      { say: 'A harmadik feladat: bizonyítsd be, hogy x a négyzeten, mínusz 10x, plusz 27 minden valós x-re pozitív!',
        show: { t: 'feladat', n: 0, szint: 2, html: 'Bizonyítsd be, hogy minden valós x-re:   x<sup>2</sup> − 10x + 27 &gt; 0' } },
      { say: 'Egy segítség: a 10 fele 5.', show: jegyzet('Ötlet: teljes négyzet,   10 : 2 = 5') },
      SZUNET(),
      { say: 'x mínusz 5 a négyzeten az x a négyzeten mínusz 10x plusz 25. A 27-ből még 2 marad.', show: sor('indigo', '1', 'x<sup>2</sup> − 10x + 27 = (x − 5)<sup>2</sup> + 2') },
      { say: 'A négyzet legalább 0, ezért az összeg legalább 2, tehát mindig pozitív.', show: valasz('(x − 5)<sup>2</sup> + 2 ≥ 2 &gt; 0 ✓') },
    ] },
    // 13
    { kicker: 'Érettségi feladat', title: 'Van-e olyan háromjegyű szám?', steps: [
      { say: 'És most egy igazi érettségi feladat 2026 májusából, 3 pontért! Van-e olyan háromjegyű szám, amelyik csupa azonos számjegyből áll, és 2-vel, 3-mal és 5-tel is osztható?',
        show: feladat(0, 2, '2026. május · II. rész, 14. d)', 3, 'Van-e olyan háromjegyű pozitív egész szám, amelyik csupa azonos számjegyből áll, és 2-vel, 3-mal és 5-tel is osztható? Ha van ilyen szám, akkor adjon meg egyet, ha nincs ilyen, akkor pedig bizonyítsa be, hogy nincs!') },
      SZUNET(),
      { say: 'Ha egy szám osztható 2-vel és 5-tel is, akkor osztható 10-zel, tehát 0-ra végződik.', show: sor('indigo', '1', 'osztható 2-vel és 5-tel   ⟹   0-ra végződik') },
      { say: 'De minden számjegye azonos, tehát csak a 000 lehetne. Ez viszont nem háromjegyű szám!', show: sor('indigo', '2', 'azonos számjegyek   ⟹   000,   ez nem háromjegyű') },
      { say: 'Tehát nincs ilyen szám, és be is bizonyítottuk.', show: valasz('<b>Nincs ilyen szám.</b>') },
      { say: 'Az is teljes pontot ért, ha valaki végignézte mind a kilenc számot 111-től 999-ig. Ha kevés eset van, ez is bizonyítás! De ha csak néhányat próbálsz ki, az nem elég.',
        show: pontok('mind a 9 eset (111, 222, …, 999) végignézése is teljes értékű') },
    ] },
    // 14
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Cáfolni egyetlen ellenpélda elég, de akárhány jó példa sem bizonyítás.',
        show: sor('red', '1', 'Egy ellenpélda cáfol, sok példa <b>nem</b> bizonyít.') },
      { say: 'Ha minden számra kell bizonyítani, írd fel betűkkel: páros 2k, páratlan 2k plusz 1. Két számhoz két betű kell!',
        show: sor('indigo', '2', 'páros: 2k      páratlan: 2k + 1      két számhoz <b>két betű</b>!') },
      { say: 'Egyenlőtlenségnél jusson eszedbe a teljes négyzet, ami sosem negatív.', show: sor('purple', '3', 'egyenlőtlenség: teljes négyzet ≥ 0') },
      { say: 'És mindig írd le az indoklást, mert pontot ér!', show: sor('green', '4', 'Az indoklás <b>pontot ér</b>: írd le!') },
      { say: 'Ezzel a halmazok és a logika témakör végére értünk. Ügyes voltál, szia!', show: eredmeny('Kész az első témakör! 🎉') },
    ] },
  ],
};
