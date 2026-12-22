// Érettségi · 3. Számok és számelmélet · 3.2 Számrendszerek · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/03-szamok-szamelmelet/02-szamrendszerek (theory.tsx)
// Külön középszintű feladatmegoldó videó nincs hozzá (középszinten 2020 óta nem volt önálló feladat). Párja: ../emelt_tananyag.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 13.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

// két hasáb: az ábra balra
const bal = (id, html, leiras, w) => ({ ...A.abra(id, html, leiras), w, bal: true });

module.exports = {
  id: 'erettsegi_3_2_szamrendszerek',
  course: 'Érettségi · 3. Számok és számelmélet',
  lesson: 'Számrendszerek',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a számrendszerekről lesz szó: arról, hogyan számol a számítógép.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Két kezeden tíz ujj van. Meddig tudsz rajtuk elszámolni? Ha azt mondod, tízig, akkor van egy jó hírem: sokkal tovább!',
      show: [{ t: 'emojik', e: ['✋', '🤚'], at: 0.15 }, { t: 'iras', text: '10 ujj ⟶ meddig?', at: 0.45 }, { t: 'jel', text: '?', at: 0.8 }] },
    { say: 'Tippelj egy számot! A videó közben kiderül, mennyi a helyes válasz.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: a helyiértékről, a kettes számrendszerről, az átváltásról oda és vissza, és a tizenhatos számrendszerről.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A helyiérték', szo: 'helyiértékről' },
        { html: 'Kettes számrendszer', szo: 'kettes' },
        { html: 'Átváltás oda és vissza', szo: 'átváltásról' },
        { html: '16-os számrendszer', szo: 'tizenhatos' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 3. Számok és számelmélet · 3.2', title: 'Számrendszerek', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Őszinte leszek: középszinten 2020 óta egyetlen feladatsorban sem volt önálló számrendszeres feladat.',
        show: kiemelt('blue', 'Középszint', '2020 óta 13 feladatsorból egyikben sem volt önálló feladat.') },
      { say: 'De benne van a követelményben, tehát bármikor előjöhet. Ilyenkor egy rövid, 2-3 pontos átváltás a jellemző.',
        show: sor('green', '1', 'a követelményben benne van: rövid átváltás, 2–3 pont') },
      { say: 'Emelt szinten viszont már két feladatsorban is szerepelt, ott kombinatorikával és valószínűséggel együtt.',
        show: sor('purple', '2', 'emelt szinten: 13-ból 2 feladatsorban') },
      { say: 'A jó hír: egyetlen ötlet van mögötte, a helyiérték. Ha azt érted, minden számrendszer megy.',
        show: jegyzet('Egyetlen ötlet: a helyiérték!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'A helyiérték', steps: [
      { say: 'Kezdjük a jól ismert tízes számrendszerrel! Nézd a 3407-et. Mit ér benne a 3-as? Nem hármat, hanem háromezret, mert az ezresek helyén áll.',
        show: A.abra('t', A.helyiertek('3407', 10, { ertek: true, szorzat: true, osszeg: '3000 + 400 + 0 + 7 = 3407', latszik: ['h', 'j'] }), 'helyiérték-táblázat: 3407, oszlopok 10³, 10², 10¹, 10⁰') },
      { say: 'A helyiértékek a 10 hatványai. Jobbról indulunk, és a jobb szélső hely kitevője 0, mert 10 a nulladikon 1. Ezek az egyesek.',
        show: [cs('t', { mutat: ['e3', 'e2', 'e1', 'e0'], szin: [['h3', 'sarga']] }), sor('blue', '1', 'jobbról indulunk: 10<sup>0</sup> = 1, 10<sup>1</sup> = 10, 10<sup>2</sup> = 100 …')] },
      { say: 'Minden jegyet megszorzunk a helyiértékével, és összeadjuk. A 0 is fontos: azt jelzi, hogy tízes most nincs.',
        show: cs('t', { mutat: ['p0', 'p1', 'p2', 'p3', 'ossz'] }) },
      { say: 'Három szót érdemes megjegyezni. Az alaki érték maga a jegy, a 3. A helyiérték az, ahol áll, ezer. A valódi érték a kettő szorzata, háromezer.',
        show: { ...kiemelt('purple', 'Három fogalom', 'alaki érték: <b>3</b>      helyiérték: <b>1000</b>      valódi érték: 3 · 1000 = <b>3000</b>'), teljes: true } },
    ] },
    // 4
    { kicker: 'Kettes számrendszer', title: 'A kettes számrendszer', steps: [
      { say: 'Most cseréljük ki a 10-et 2-re! A kettes számrendszerben a helyiértékek a 2 hatványai: 1, 2, 4, 8, és így tovább.',
        show: A.abra('k', A.helyiertek('1011', 2, { ertek: true, szorzat: true, osszeg: '8 + 0 + 2 + 1 = 11', latszik: ['h', 'e'] }), 'helyiérték-táblázat kettes számrendszerben: 8, 4, 2, 1') },
      { say: 'Itt csak két jegy van, a 0 és az 1. Az 1 azt jelenti: ez a helyiérték kell. A 0 azt: ez nem kell.',
        show: [cs('k', { mutat: ['j0+j1+j2+j3'] }), sor('blue', '1', 'jegyek: csak <b>0</b> és <b>1</b>')] },
      { say: 'Az 1011 kettes számrendszerben: egy nyolcas, nulla négyes, egy kettes és egy egyes.',
        show: cs('k', { mutat: ['p0', 'p1', 'p2', 'p3'], szin: [['j0+j2+j3', 'sarga']] }) },
      { say: 'Összeadva 8 meg 2 meg 1, az 11. Az alapszámot alul, kis számmal írjuk a szám mögé.',
        show: [cs('k', { mutat: ['ossz'] }), valasz('1011<sub>2</sub> = <b>11</b>')] },
      { say: 'És olvasd így: egy-nulla-egy-egy kettes számrendszerben. Nem ezertizenegy!',
        show: jegyzet('Így olvasd: „egy-nulla-egy-egy kettesben”, nem ezertizenegy!') },
    ] },
    // 5
    { kicker: 'Átváltás', title: 'Más alapról tízesre', steps: [
      { say: 'Ugyanez működik bármilyen alappal. Hármas számrendszerben a helyiértékek: 1, 3, 9, 27. Mennyi az 1201 hármas számrendszerben?',
        show: A.abra('h', A.helyiertek('1201', 3, { ertek: true, szorzat: true, osszeg: '27 + 18 + 0 + 1 = 46', latszik: ['h', 'e', 'j'] }), 'helyiérték-táblázat hármas számrendszerben: 27, 9, 3, 1') },
      { say: 'Egyszer 27, kétszer 9, nullaszor 3 és egyszer 1. Ez 27 meg 18 meg 1, vagyis 46.',
        show: [cs('h', { mutat: ['p0', 'p1', 'p2', 'p3', 'ossz'] }), sor('blue', '1', '1201<sub>3</sub> = <b>46</b>')] },
      { say: 'Ötös számrendszerben a helyiértékek 1, 5, 25. A 243 ötös számrendszerben: kétszer 25, négyszer 5 és 3, az 50 meg 20 meg 3, vagyis 73.',
        show: sor('green', '2', '243<sub>5</sub> = 2 · 25 + 4 · 5 + 3 · 1 = 50 + 20 + 3 = <b>73</b>') },
      { say: 'Fontos szabály: az a-as számrendszerben a jegyek 0-tól a mínusz 1-ig mennek. Ötösben tehát 0, 1, 2, 3, 4. Ötös jegy ott nincs!',
        show: { ...kiemelt('purple', 'Melyik jegyek használhatók?', 'a-as számrendszerben: <b>0, 1, …, a − 1</b>      ötösben: 0, 1, 2, 3, 4'), teljes: true } },
      { say: 'Az alapszám maga mindig így néz ki: 1, 0. Az 5 ötösben 10, a 2 kettesben 10.',
        show: jegyzet('Az alapszám alakja mindig 10:   5 = 10<sub>5</sub>,   2 = 10<sub>2</sub>') },
    ] },
    // 6
    { kicker: 'Átváltás', title: 'Tízesről más alapra', steps: [
      { say: 'Most a fordított irány! Írjuk fel a 45-öt kettes számrendszerben. A módszer: osztogatunk 2-vel, és felírjuk a maradékokat.',
        show: bal('m', A.letra([[45, 1], [22, 0], [11, 1], [5, 1], [2, 0], [1, 1], [0]], { fej: ['szám : 2', 'maradék'], nyil: true, dc: '#0f9d63', m: 46 }), '45 ismételt osztása 2-vel, a maradékok a jobb oszlopban', 560) },
      { say: '45 osztva 2-vel: 22, a maradék 1. 22 osztva 2-vel: 11, a maradék 0. 11-ből 5 lesz, a maradék 1.',
        show: [cs('m', { mutat: ['fej', 'v', 'd0', 'n1+d1', 'n2+d2'] }), sor('blue', '1', '45 = 22 · 2 + <b>1</b>')] },
      { say: '5-ből 2 lesz, a maradék 1. 2-ből 1, a maradék 0. Végül 1-ből 0, a maradék 1. Amikor a hányados 0, megállunk.',
        show: [cs('m', { mutat: ['n3+d3', 'n4+d4', 'n5+d5', 'n6'] }), sor('blue', '2', 'addig osztunk, amíg a hányados <b>0</b> lesz')] },
      { say: 'És most a legfontosabb! A maradékokat alulról felfelé olvassuk ki: 1, 0, 1, 1, 0, 1.',
        show: [cs('m', { mutat: ['nyil'], szin: [['d0+d1+d2+d3+d4+d5', 'zold']] }), sor('green', '3', 'a maradékok <b>alulról felfelé</b>: 1 0 1 1 0 1')] },
      { say: 'Miért alulról? Mert az első maradék az egyesek száma, vagyis az utolsó jegy. A legutolsó maradék lesz a szám eleje.',
        show: valasz('45 = <b>101101<sub>2</sub></b>') },
    ] },
    // 7
    { kicker: 'Átváltás', title: 'Ellenőrzés visszaszámolással', steps: [
      { say: 'Az érettségin öt másodperc ellenőrizni, és ezzel biztosra mész. Számoljuk vissza a 101101-et!',
        show: A.abra('e', A.helyiertek('101101', 2, { ertek: true, szorzat: true, osszeg: '32 + 8 + 4 + 1 = 45', latszik: ['h', 'e', 'j'], s: 140 }), 'helyiérték-táblázat: 101101 kettesben, 32, 16, 8, 4, 2, 1') },
      { say: 'Ahol 1-es áll, azt a helyiértéket összeadom: 32, 8, 4 és 1.',
        show: cs('e', { mutat: ['p0', 'p1', 'p2', 'p3', 'p4', 'p5'], szin: [['j0+j2+j3+j5', 'sarga']] }) },
      { say: '32 meg 8 meg 4 meg 1, az pont 45. Stimmel!',
        show: [cs('e', { mutat: ['ossz'] }), valasz('32 + 8 + 4 + 1 = 45 ✓')] },
      { say: 'Ha felülről olvastad volna a maradékokat, itt rögtön kiderülne, mert egészen más szám jönne ki.',
        show: jegyzet('Rossz sorrend? A visszaszámolás azonnal leleplezi!') },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: tíz ujj', steps: [
      { say: 'És itt a videó eleji kérdés! Meddig lehet elszámolni tíz ujjon? A trükk: minden ujj egy kettes számrendszerbeli jegy. Ha fent van, 1. Ha behajtod, 0.',
        show: [sor('blue', '✋', 'ujj fent = <b>1</b>      ujj behajtva = <b>0</b>'),
          A.abra('u', A.helyiertek('1111111111', 2, { ertek: true, latszik: ['h'], s: 160, m: 50, osszeg: '512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 1023' }), 'tíz ujj mint tíz kettes számrendszerbeli jegy: 512 … 1')] },
      { say: 'A jobb szélső ujj az egyes, a mellette lévő a kettes, aztán a négyes, a nyolcas, egészen az 512-ig.',
        show: cs('u', { mutat: ['e9', 'e8', 'e7', 'e6', 'e5', 'e4', 'e3', 'e2', 'e1', 'e0'] }) },
      { say: 'A legnagyobb szám az, amikor mind a tíz ujj fent van: tíz darab egyes.',
        show: cs('u', { mutat: ['j0+j1+j2+j3+j4+j5+j6+j7+j8+j9'], szin: [['j0+j1+j2+j3+j4+j5+j6+j7+j8+j9', 'sarga']] }) },
      { say: 'Ez összesen 1023. És ha a nullát is számoljuk, amikor minden ujj be van hajtva, akkor ez 1024 különböző szám!',
        show: [cs('u', { mutat: ['ossz'] }), valasz('1111111111<sub>2</sub> = 2<sup>10</sup> − 1 = <b>1023</b>')] },
    ] },
    // 9
    { kicker: '16-os számrendszer', title: 'A tizenhatos számrendszer', steps: [
      { say: 'Az informatikában gyakori a tizenhatos számrendszer. Itt 16 jegy kell, de mi csak tízet ismerünk. Mi legyen a többi?',
        show: { ...kiemelt('blue', '16 jegy kell', '0, 1, 2, …, 9, és utána?'), teljes: true } },
      { say: 'Betűket használunk: az A jelenti a 10-et, a B a 11-et, a C a 12-t, a D a 13-at, az E a 14-et, és az F a 15-öt.',
        show: { ...sor('purple', '🔤', 'A = 10   B = 11   C = 12   D = 13   E = 14   F = 15'), teljes: true } },
      { say: 'Mennyi a 2F tizenhatos számrendszerben? A helyiértékek: 16 és 1.',
        show: bal('x', A.helyiertek(['2', 'F'], 16, { ertek: true, szorzat: true, osszeg: '32 + 15 = 47', s: 200 }), 'helyiérték-táblázat 16-os számrendszerben: 2F', 480) },
      { say: 'Kétszer 16, az 32. Az F 15-öt ér, egyszer. Összesen 47.',
        show: [cs('x', { mutat: ['p0', 'p1', 'ossz'] }), valasz('2F<sub>16</sub> = 2 · 16 + 15 = <b>47</b>')] },
      { say: 'Ugyanaz a módszer, csak a betűket előbb számmá alakítod.', show: jegyzet('Betű ⟶ szám, aztán ugyanúgy szorzol és összeadsz.') },
    ] },
    // 10
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Három hiba, amit kerülj el! Az első: balról kezdi a kitevők számozását. A jobb szélső jegy kitevője mindig 0, nem 1!',
        show: sor('red', '1', 'a kitevőket <b>jobbról, 0-tól</b> számozd: a jobb szélső jegy az egyes') },
      { say: 'A második: felülről lefelé olvassa ki a maradékokat. Alulról felfelé kell! Visszaszámolással ezt el tudod kapni.',
        show: sor('red', '2', 'maradékok: <b>alulról felfelé</b>   –   és ellenőrizz visszaszámolással!') },
      { say: 'A harmadik: olyan jegyet ír, ami nincs is abban a számrendszerben. Például 251 ötös számrendszerben: ilyen szám nincs, mert az 5 nem jegy.',
        show: sor('red', '3', '251<sub>5</sub> nem létezik: ötösben nincs 5-ös jegy') },
      { say: 'És egy bónusz: két különböző alapú számot ne ránézésre hasonlíts össze! Előbb váltsd át mindkettőt tízesbe.',
        show: jegyzet('Különböző alap? Előbb mindkettőt tízesbe!') },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Három kérdés. Írd fel a 2026-ot kettes számrendszerben! Mennyi a 212 hármas számrendszerben tízesben? És melyik nagyobb: a 100 hetes számrendszerben, vagy az 1000 hármasban?',
        show: { t: 'feladat', n: 0, szint: 2, html: '1) Írd fel a 2026-ot kettes számrendszerben!\n2) Mennyi 212<sub>3</sub> tízes számrendszerben?\n3) Melyik nagyobb: 100<sub>7</sub> vagy 1000<sub>3</sub>?' } },
      SZUNET(),
      { say: 'Kezdjük a könnyebbekkel! A második: kétszer 9, egyszer 3, és 2. Az 18 meg 3 meg 2, vagyis 23.',
        show: sor('green', '2', '212<sub>3</sub> = 2 · 9 + 1 · 3 + 2 = <b>23</b>') },
      { say: 'A harmadik: a 100 hetesben 7 a négyzeten, 49. Az 1000 hármasban 3 a köbön, 27. A rövidebb szám a nagyobb!',
        show: sor('green', '3', '100<sub>7</sub> = 49  &gt;  27 = 1000<sub>3</sub>   –   a rövidebb a nagyobb!') },
      { say: 'Az első hosszabb, azt a következő dián nézzük meg együtt.', show: jegyzet('A 2026 átváltása: a következő dián!') },
    ] },
    // 12
    { kicker: 'Gyakorlás', title: 'A 2026 kettes számrendszerben', steps: [
      { say: 'Most a másik módszert mutatom meg: a hatványok levonását. Felírom a 2 hatványait 1024-ig, mert a 2048 már nagyobb, mint 2026.',
        show: A.abra('g', A.helyiertek('11111101010', 2, { ertek: true, latszik: ['h', 'e'], s: 140, m: 46, osszeg: '1024 + 512 + 256 + 128 + 64 + 32 + 8 + 2 = 2026' }), '2026 kettes számrendszerben: helyiérték-táblázat 1024-től 1-ig') },
      { say: 'A 2026-ba belefér az 1024, marad 1002. Abba az 512, marad 490. Aztán 256, 128, 64 és 32: marad 10.',
        show: [cs('g', { mutat: ['j0', 'j1', 'j2', 'j3', 'j4', 'j5'], szin: [['j0+j1+j2+j3+j4+j5', 'sarga']] }), sor('blue', '1', '2026 − 1024 − 512 − 256 − 128 − 64 − 32 = 10')] },
      { say: 'A 16 nem fér bele a 10-be, oda 0 kerül. A 8 belefér, marad 2. A 4 nem, a 2 igen, az 1 megint nem.',
        show: [cs('g', { mutat: ['j6', 'j7', 'j8', 'j9', 'j10'], szin: [['j7+j9', 'sarga']] }), sor('blue', '2', '10 = 8 + 2')] },
      { say: 'Ahol egy hatvány belefért, ott 1-es áll. A 2026 kettesben tizenegy jegyű.',
        show: [cs('g', { mutat: ['ossz'] }), valasz('2026 = <b>11111101010<sub>2</sub></b>')] },
      { say: 'Ha a maradékos osztással csináltad, az is tökéletes. Ugyanez jön ki, csak több sorban.',
        show: jegyzet('Maradékos osztással is ugyanez jön ki.') },
    ] },
    // 13
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A helyiértékek az alap hatványai, jobbról a nulladik hatvánnyal kezdve.',
        show: sor('blue', '1', 'helyiérték: a<sup>0</sup>, a<sup>1</sup>, a<sup>2</sup> … – jobbról, 0-tól') },
      { say: 'Más alapról tízesre: jegy szorozva helyiértékkel, és összeadod.', show: sor('purple', '2', 'a-as ⟶ tízes:   jegy · helyiérték, összeadva') },
      { say: 'Tízesről más alapra: maradékos osztás, és a maradékokat alulról felfelé olvasod.', show: sor('green', '3', 'tízes ⟶ a-as:   maradékos osztás, <b>alulról felfelé</b>') },
      { say: 'Az a-as számrendszerben a jegyek 0-tól a mínusz 1-ig mennek, és mindig ellenőrizz visszaszámolással!', show: sor('amber', '4', 'jegyek: 0 … a − 1      mindig ellenőrizz!') },
      { say: 'Ha emelt szintre készülsz, a következő videóban számolunk is más számrendszerekben. Ügyes voltál, szia!', show: eredmeny('Ennyi a számrendszer! 💪') },
    ] },
  ],
};
