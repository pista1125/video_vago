// Érettségi · 16. Valószínűség · 16.2 Események, „legalább egy”, függetlenség · TANANYAG (középszint)
// Ellentett esemény, „legalább egy”, egymást kizáró események, független események szorzása, fa-diagram, „melyik modell?”.
// A hivatalos (OH) feladatok a párjában vannak: ../feladatmegoldas. Feltételes valószínűség, Bayes: ../emelt_tananyag.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../../valszin.js, ../abrak162.js.
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, V, telj, S, SZUNET, TR, M, SZIN, OSSZ, KEDV, MODELL, P, ELL, OTLET, MIT, KEZD } = require('../../kozos16');
const { venn2 } = require('../abrak162');
const NEM = (s) => `<span class="kom">${s}</span>`;

const HAT = V.kockak({ mezo: null, sor: '1. dobás', oszlop: '2. dobás' });
const TOBB = V.kockasor([1, 2, 3, 4, 5, 6]);
const DOB = V.fa({ dx: 190, gyerek: [
  { nev: 'be', p: '0,8', szin: 'green', gyerek: [{ nev: 'be', p: '0,8', szin: 'green', vege: '0,64' }, { nev: 'ki', p: '0,2', szin: 'red', vege: '0,16' }] },
  { nev: 'ki', p: '0,2', szin: 'red', gyerek: [{ nev: 'be', p: '0,8', szin: 'green', vege: '0,16' }, { nev: 'ki', p: '0,2', szin: 'red', vege: '0,04' }] }], r: ['l'] });
const HUZ = V.fa({ dx: 190, gyerek: [
  { nev: 'P', p: '3/5', szin: 'red', gyerek: [{ nev: 'P', p: '2/4', szin: 'red', vege: '6/20' }, { nev: 'K', p: '2/4', vege: '6/20' }] },
  { nev: 'K', p: '2/5', gyerek: [{ nev: 'P', p: '3/4', szin: 'red', vege: '6/20' }, { nev: 'K', p: '1/4', vege: '2/20' }] }], r: ['l'] });
const MERE = V.fa({ dx: 200, gyerek: [{ nev: 'hatos', p: '1/6', szin: 'green' }, { nev: 'nem', p: '5/6', szin: 'red', gyerek: [{ nev: 'hatos', p: '1/6', szin: 'green' }, { nev: 'nem', p: '5/6', szin: 'red' }] }] });
const NOV = V.eloszlas({ ertekek: [1, 2, 3, 4, 5, 6], p: [1, 2, 3, 4, 5, 6].map((n) => 1 - (5 / 6) ** n), max: 0.8, lepes: 0.2, x: 'dobások száma', y: 'P(van hatos)', felirat: ['0,17', '0,31', '0,42', '0,52', '0,60', '0,67'], szinek: ['blue', 'blue', 'blue', 'green', 'blue', 'blue'], W: 680 });

module.exports = {
  id: 'erettsegi_16_2_esemenyek',
  course: 'Érettségi · 16. Valószínűség',
  lesson: 'Események, „legalább egy”, függetlenség',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma olyan valószínűségeket számolunk, ahol több dolog történik egymás után.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Négyszer dobsz egy szabályos kockával. A barátod fogadást ajánl: ha lesz köztük legalább egy hatos, te nyersz, ha nem lesz, ő.', show: [{ t: 'emojik', e: ['🎲', '🎲', '🎲', '🎲'], at: 0.1 }, { t: 'iras', text: '4 dobás ⟶ van hatos?', at: 0.6 }] },
    { say: 'Belemennél? Erről már a 17. században is vitatkoztak a francia szerencsejátékosok. A válasz a videóban lesz!', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Megnézzük az ellentett eseményt, a legalább egy típusú kérdéseket, azt, hogy mikor szabad összeadni és mikor szorozni, végül a fa-diagramot.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [{ html: 'Ellentett esemény', szo: 'ellentett' }, { html: '„Legalább egy”', szo: 'legalább' }, { html: 'Összeadás és szorzás', szo: 'összeadni' }, { html: 'Fa-diagram', szo: 'fa-diagramot' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · 16. Valószínűség · 16.2', title: 'Események, „legalább egy”, függetlenség', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      S('Az elmúlt évek 13 középszintű feladatsorából 6-ban volt ilyen kérdés, mindig a második részben.', kiemelt('blue', '13 feladatsorból 6-ban', 'Ellentett esemény vagy független lépések (2020–2026).')),
      S('Általában egy nagyobb szöveges feladat utolsó kérdése, 3–7 pontért.', sor('green', '1', 'II. rész: egy nagyobb feladat egyik kérdése – 3–7 pont')),
      S('Arról ismered fel, hogy valami többször megismétlődik: 30 süteményt sütnek, 30 párnát varrnak, kétszer húznak.', sor('purple', '2', 'ugyanaz a lépés többször: gyártás, húzás, dobás')),
      S('És vannak árulkodó szavak: legalább egy, egyik sem, mindegyik, legfeljebb egy.', sor('amber', '🔍', 'árulkodó szavak: legalább egy, egyik sem, mindegyik, legfeljebb egy')),
      S('A számolás legtöbbször egyetlen sor. A nehéz az, hogy kitaláld, melyik sor. Ma ezt gyakoroljuk.', jegyzet('Kevés számolás, jó modell: ez a kulcs.')),
    ] },
    // 3
    { kicker: 'Ellentett', title: 'Az ellentett esemény', steps: [
      S('Dobsz egy kockával. Az A esemény: hatost dobsz. Az esélye egy hatod.', TR('k', TOBB, 'a kocka hat lapja', 660), SZIN('k', [['k5', 'zold']]), sor('green', 'A', `hatost dobsz:   P(A) = ${P(1, 6)}`)),
      S('Az ellentettje az, hogy A nem következik be: nem hatost dobsz. Ezt felülvonással jelöljük. Öt ilyen lap van, az esélye öt hatod.', sor('red', '✗', `nem hatost dobsz:   P(${NEM('A')}) = ${P(5, 6)}`)),
      S('A kettő közül pontosan az egyik biztosan bekövetkezik. Ezért az esélyük összege mindig 1.', kiemelt('blue', 'Ellentett esemény', `P(A) + P(${NEM('A')}) = 1`)),
      S('Vagyis az egyikből rögtön megvan a másik: egyből kivonod.', telj(eredmeny(`P(A) = 1 − P(${NEM('A')})`))),
      S('Például ha 0,3 eséllyel esik holnap, akkor 0,7 eséllyel nem esik.', telj(sor('amber', '☔', 'P(esik) = 0,3   ⟶   P(nem esik) = 1 − 0,3 = 0,7'))),
    ] },
    // 4
    { kicker: 'Ellentett', title: 'Mi az ellentettje?', steps: [
      S('Itt csúszik el a legtöbb megoldás, ezért gyakoroljuk! Háromszor dobsz. Mi az ellentettje annak, hogy legalább egy hatos van? Az, hogy egy sincs.', sor('blue', '1', 'legalább egy hatos   ⟷   egyetlen hatos sincs')),
      S('Mi az ellentettje annak, hogy mindhárom hatos? Nem az, hogy egyik sem! Elég, ha legalább az egyik nem hatos.', sor('green', '2', 'mindhárom hatos   ⟷   van köztük nem hatos')),
      S('Legfeljebb egy hatos: nulla vagy egy. Az ellentettje: kettő vagy három, tehát legalább kettő.', sor('purple', '3', 'legfeljebb egy hatos   ⟷   legalább két hatos')),
      S('A trükk: sorold fel, hány darab lehet! Három dobásnál 0, 1, 2 vagy 3 hatos. Ami az eseményből kimarad, az az ellentettje.', OTLET('0, 1, 2, 3 közül:   {1; 2; 3}   ⟷   {0}')),
      S('Tipikus hiba: a mindegyik ellentettjének azt írják, hogy egyik sem. A kettő között ott van az egy hatos és a két hatos is!', jegyzet('„mindegyik” ellentettje NEM „egyik sem”!')),
    ] },
    // 5
    { kicker: '„Legalább egy”', title: 'Két dobás, legalább egy hatos', steps: [
      S('Kétszer dobsz. Mekkora eséllyel lesz legalább egy hatos? Mi a kísérlet? Két dobás, ez 36 egyenlő esélyű eset.', TR('h', HAT, 'két dobás 36 esete', 580), OSSZ('6 · 6 = 36')),
      S('A kedvezők: a hatos sor és a hatos oszlop. Nem 12, hanem 11, mert a dupla hatos mindkettőben benne van.', SZIN('h', V.jelol((a, b) => a === 6 || b === 6, 'zold', true)), KEDV('6 + 6 − 1 = 11')),
      S('Most nézd a fehér részt! Ott egyik dobás sem hatos: 5-ször 5, vagyis 25 mező.', SZIN('h', V.jelol((a, b) => a < 6 && b < 6, 'piros', true)), sor('red', 'E', 'egyik sem hatos: 5 · 5 = 25')),
      S('36 mínusz 25, az is 11. Ugyanaz az eredmény, de itt nem kellett a dupla hatosra figyelni.', ELL('36 − 25 = 11')),
      S('A valószínűség 11 harminchatod, körülbelül 0,306. Hihető? Egy dobásnál 0,167, kettőnél majdnem a duplája, de nem egészen.', telj(valasz(`1 − ${P(25, 36)} = ${P(11, 36)} ≈ <b>0,306</b>`))),
    ] },
    // 6
    { kicker: '„Legalább egy”', title: 'A recept', steps: [
      S('Miért jó az ellentett? Tíz dobásnál a legalább egy hatos azt jelenti: egy, kettő, három, és így tovább tízig. Ez tíz külön eset!', sor('red', '✗', 'közvetlenül: 1, 2, 3, …, 10 hatos – tíz külön eset')),
      S('Az ellentettje viszont egyetlen eset: nincs hatos.', sor('green', '✓', 'ellentettel: 0 hatos – egyetlen eset')),
      S('Ezért ha azt olvasod, hogy legalább egy, rögtön írd le: egy mínusz az egyik sem esélye.', kiemelt('blue', '„Legalább egy”', 'P(legalább egy) = 1 − P(egyik sem)')),
      S('Ezt az útmutató is külön pontozza. Ha leírod, hogy az ellentett eseménnyel számolsz, az már pontot ér.', sor('amber', '🎯', 'az ötletért külön pont jár: írd le!')),
      S('De vigyázz: a legalább kettőnél az ellentett már két eset, a nulla és az egy!', jegyzet('„legalább kettő” ellentettje: 0 vagy 1')),
    ] },
    // 7
    { kicker: 'Összeadás', title: 'Egymást kizáró események', steps: [
      S('Húszból húzol egy cédulát, 1-től 20-ig vannak számozva. Mekkora eséllyel lesz 5-tel vagy 7-tel osztható?', TR('v', venn2({ A: '5-tel', B: '7-tel', t: { a: '4 db', ab: '0', b: '2 db', ki: '14 db' }, r: ['ta', 'tab', 'tb', 'tki'] }), 'öttel osztható 4, héttel osztható 2, közös nincs', 600), OSSZ('20')),
      S('Öttel osztható négy van: 5, 10, 15, 20. Héttel kettő: 7 és 14.', M('v', 'ta', 'tb'), SZIN('v', [['a', 'kek'], ['b', 'piros']]), sor('blue', '1', '5, 10, 15, 20      és      7, 14')),
      S('Olyan szám, amelyik mindkettővel osztható, nincs 20-ig, mert az első a 35. A két esemény nem következhet be egyszerre.', M('v', 'tab', 'tki'), kiemelt('blue', 'Egymást kizáró események', 'egyszerre nem következhetnek be')),
      S('Ilyenkor az esélyeket egyszerűen összeadod: négy huszad meg két huszad, az 0,3.', telj(valasz(`${P(4, 20)} + ${P(2, 20)} = ${P(6, 20)} = <b>0,3</b>`))),
      S('Jegyezd meg: a vagy szó összeadást jelent, ha a két esemény kizárja egymást.', telj(jegyzet('„vagy” + kizárják egymást ⟶ összeadás'))),
    ] },
    // 8
    { kicker: 'Összeadás', title: 'És ha van közös rész?', steps: [
      S('Ugyanaz a húsz cédula. Most páros vagy 5-tel osztható számot szeretnél.', TR('v', venn2({ A: 'páros', B: '5-tel', t: { a: '8 db', ab: '2 db', b: '2 db', ki: '8 db' }, r: ['ta', 'tab', 'tb', 'tki'] }), 'páros 10, öttel osztható 4, közös 2', 600), sor('blue', '?', 'páros: 10 db,   5-tel osztható: 4 db')),
      S('10 meg 4 az 14? Nem! A 10 és a 20 páros is, és 5-tel is osztható. Ezt a kettőt kétszer számoltad.', M('v', 'tab'), SZIN('v', [['ab', 'sarga']]), sor('red', '!', 'a 10 és a 20 kétszer szerepel')),
      S('Vond le egyszer: 10 meg 4 mínusz 2, az 12. A Venn-ábrán is látszik: 8, 2 és 2.', M('v', 'ta', 'tb', 'tki'), KEDV('10 + 4 − 2 = 12')),
      S('12 huszad, vagyis 0,6.', valasz(`${P(12, 20)} = <b>0,6</b>`)),
      S('Tehát összeadás előtt mindig kérdezd meg: lehet-e egyszerre a kettő?', telj(jegyzet('Összeadás előtt: lehet egyszerre? Ha igen, a közös részt vond le!'))),
    ] },
    // 9
    { kicker: 'Szorzás', title: 'Független események', steps: [
      S('Feldobsz egy érmét és egy kockát. Mekkora eséllyel lesz fej és hatos?', kiemelt('blue', 'Mi a kísérlet?', 'egy érme 🪙 és egy kocka 🎲')),
      S('Összesen 2-ször 6, vagyis 12 eset van. Ebből egy jó: fej, hatos. Az esély egy tizenketted.', sor('blue', '1', `2 · 6 = 12 eset, ebből 1 jó:   ${P(1, 12)}`)),
      S('Nézd meg a két külön esélyt! Egy ketted és egy hatod. A szorzatuk pontosan egy tizenketted.', sor('green', '2', `${P(1, 2)} · ${P(1, 6)} = ${P(1, 12)}`)),
      S('Ez azért van, mert az érme nem befolyásolja a kockát. Az ilyen események függetlenek, és az együttes esélyük a szorzat.', kiemelt('green', 'Független események', 'P(A és B) = P(A) · P(B)')),
      S('Az és szó tehát szorzást jelent, ha a két esemény független.', jegyzet('„és” + függetlenek ⟶ szorzás')),
    ] },
    // 10
    { kicker: 'Szorzás', title: 'Mikor független?', steps: [
      S('Négy helyzet, döntsd el, független-e! Az első: kétszer dobsz ugyanazzal a kockával. A kocka nem emlékszik, ez független.', sor('green', '1', 'két kockadobás   ⟶   független')),
      S('A második: húzol egy golyót, visszateszed, megkevered, újra húzol. Ugyanaz a helyzet, mint az elején, tehát független.', sor('green', '2', 'húzás visszatevéssel   ⟶   független')),
      S('A harmadik: húzol, és nem teszed vissza. Most már kevesebb golyó van, az első húzás megváltoztatja a másodikat. Nem független.', sor('red', '3', 'húzás visszatevés nélkül   ⟶   nem független')),
      S('A negyedik: egy gyárban minden termék 0,02 valószínűséggel hibás. Ha a szöveg minden egyes darabra ugyanazt a valószínűséget adja, akkor a darabokat függetlennek vesszük.', sor('green', '4', 'gyártás: minden darab p eséllyel hibás   ⟶   független')),
      S('Visszatevés nélkül is szorozhatsz, csak a második tényezőt az új helyzet szerint kell írni. Ezt mutatja meg a fa-diagram.', jegyzet('Nem független? Akkor a 2. lépés esélye megváltozik!')),
    ] },
    // 11
    { kicker: 'Fa-diagram', title: 'Két büntető', steps: [
      S('Egy kosaras 0,8 eséllyel dobja be a büntetőt. Kettőt dob, egymástól függetlenül. Rajzoljuk meg az ágakat!', TR('f', DOB, 'két büntető fája: 0,8 be, 0,2 ki', 560), sor('blue', '1', 'minden elágazásnál az összeg 1:   0,8 + 0,2')),
      S('Egy út mentén szorzunk. Mindkettő bemegy: 0,8-szor 0,8, az 0,64.', M('f', 'l0_0'), sor('green', '2', 'út mentén szorzunk:   0,8 · 0,8 = 0,64')),
      S('A többi út: 0,16, megint 0,16, és 0,04.', M('f', 'l0_1', 'l1_0', 'l1_1'), ELL('0,64 + 0,16 + 0,16 + 0,04 = 1')),
      S('Pontosan egy bemegy: ehhez két út vezet, ezeket összeadjuk. 0,32.', sor('purple', '3', 'több utat összeadunk:   0,16 + 0,16 = 0,32')),
      S('És legalább egy bemegy? Egy mínusz 0,04, vagyis 0,96.', telj(valasz('P(legalább egy) = 1 − 0,2 · 0,2 = <b>0,96</b>'))),
    ] },
    // 12
    { kicker: 'Fa-diagram', title: 'Húzás visszatevés nélkül', steps: [
      S('Egy dobozban 3 piros és 2 kék golyó van. Kettőt húzol, visszatevés nélkül. Mekkora eséllyel lesznek azonos színűek?', TR('f', HUZ, 'visszatevés nélküli húzás fája', 560), sor('blue', '?', '3 piros, 2 kék;   két húzás')),
      S('Az első húzás: három ötöd eséllyel piros. Ha piros volt, 4 golyó marad, köztük 2 piros. Ezért áll ott két negyed.', sor('amber', '1', `piros után 4 golyó marad, 2 piros:   ${P(2, 4)}`)),
      S('Piros-piros: három ötödször két negyed, az hat huszad. Kék-kék: két ötödször egy negyed, az két huszad.', M('f', 'l0_0', 'l1_1'), sor('green', '2', `${P(3, 5)} · ${P(2, 4)} = ${P(6, 20)},      ${P(2, 5)} · ${P(1, 4)} = ${P(2, 20)}`)),
      S('Azonos színű: ez a két út együtt, nyolc huszad, vagyis 0,4.', valasz(`${P(6, 20)} + ${P(2, 20)} = <b>0,4</b>`)),
      S('A különböző színűekre tehát 0,6 marad. Tipikus hiba: a második húzásnál is öt a nevező. Az csak akkor jó, ha visszateszed!', M('f', 'l0_1', 'l1_0'), telj(jegyzet('Visszatevés nélkül a 2. húzásnál a nevező eggyel kisebb.'))),
    ] },
    // 13
    { kicker: 'Sok lépés', title: 'Tíz izzó egy füzérben', steps: [
      S('Egy fényfüzérben 10 izzó van. Mindegyik 0,98 valószínűséggel bírja ki a telet, egymástól függetlenül. Mekkora eséllyel marad ép mind a tíz?', kiemelt('blue', 'A kérdés', 'P(mind a 10 izzó ép) = ?')),
      S('Fát már nem rajzolunk, mert 1024 ága lenne. De csak egyetlen út kell: ép, ép, ép, tízszer. Ez 0,98 a tizediken.', sor('blue', '1', '0,98 · 0,98 · … · 0,98 = 0,98<sup>10</sup>')),
      S('Számológéppel körülbelül 0,817.', sor('green', '2', 'P(mind ép) = 0,98<sup>10</sup> ≈ 0,817')),
      S('Mekkora eséllyel lesz legalább egy hibás? Egy mínusz ez, körülbelül 0,183.', valasz('P(legalább egy hibás) = 1 − 0,98<sup>10</sup> ≈ <b>0,183</b>')),
      S('Tipikus hiba: tízszer 0,02, az 0,2. Közel van, de nem jó! Száz izzónál ez a módszer 2-t adna, ami lehetetlen.', jegyzet('10 · 0,02? Nem! 100 izzónál 2 jönne ki, pedig P ≤ 1.')),
    ] },
    // 14
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: fogadnál?', steps: [
      S('És itt a videó eleji kérdés! Négy dobás, legalább egy hatos. Belemész a fogadásba? A legalább egy szóra már tudod a receptet.', TR('f', MERE, 'hatos vagy nem hatos: a fa első két szintje', 580), MODELL('„legalább egy”   ⟶   ellentett')),
      S('Az ellentett: egyik dobás sem hatos. Egy dobásnál ennek öt hatod az esélye.', sor('red', '1', `egy dobás nem hatos:   ${P(5, 6)}`)),
      S('A dobások függetlenek, ezért négyszer szorzunk: öt hatod a negyediken, körülbelül 0,482.', sor('purple', '2', `egyik sem:   (${P(5, 6)})<sup>4</sup> ≈ 0,482`)),
      S('A legalább egy hatos esélye egy mínusz ez: körülbelül 0,518. Ez több, mint a fele!', telj(valasz(`1 − (${P(5, 6)})<sup>4</sup> ≈ <b>0,518</b>   ⟶   fogadj! 🎲`))),
      S('Hosszú távon tehát te nyersz, bár csak egy hajszállal. Ez de Méré lovag híres fogadása. Ne feledd: ez nem négyszer egy hatod, az 0,667 lenne!', telj(jegyzet(`4 · ${P(1, 6)} ≈ 0,667? Nem! A hatosok egyszerre is jöhetnek, ezért nem adható össze.`))),
    ] },
    // 15
    { kicker: 'Hány dobás kell?', title: 'Ha többször dobsz', steps: [
      S('Hogyan változik az esély, ha többször dobhatsz? Az oszlopok azt mutatják, mekkora eséllyel lesz legalább egy hatos.', TR('o', NOV, 'a legalább egy hatos valószínűsége 1–6 dobásnál', 640), sor('blue', '1', `n dobásnál:   1 − (${P(5, 6)})<sup>n</sup>`)),
      S('Háromnál még csak 0,42, négynél lépi át a felét. De Méré tehát jól választott!', sor('green', '2', '3 dobás: 0,42      4 dobás: 0,52')),
      S('Hat dobásnál sem biztos a hatos: 0,67. Hiába vártál volna 1-et!', sor('amber', '3', '6 dobás: csak 0,67')),
      S('Hány dobás kell, hogy legalább 90 százalék legyen? Próbálgasd számológéppel! 12 dobásnál 0,888, 13-nál 0,907.', telj(valasz('12 dobás: ≈ 0,888      13 dobás: ≈ 0,907   ⟶   <b>13 dobás</b>'))),
      S('Az esély egyre közelebb kerül az 1-hez, de soha nem éri el.', telj(jegyzet('Biztosan sosem lesz hatos, csak egyre valószínűbb.'))),
    ] },
    // 16
    { kicker: 'Összeszámlálás', title: 'Pontosan egy', steps: [
      S('Négy dobásból mekkora eséllyel lesz pontosan egy hatos? Itt nem elég egyetlen út!', kiemelt('blue', 'A kérdés', '4 dobás, pontosan 1 hatos')),
      S('Először egy konkrét sorrend: az első hatos, a többi nem. Ennek az esélye egy hatodszor öt hatod a harmadikon.', sor('purple', '1', `hatos, nem, nem, nem:   ${P(1, 6)} · (${P(5, 6)})<sup>3</sup>`)),
      S('De a hatos lehet a második, a harmadik vagy a negyedik dobás is. Ez 4 sorrend, és mindegyiknek ugyanakkora az esélye.', sor('amber', '2', 'hol lehet a hatos?   4 helyen')),
      S('Tehát négyszer ennyi: körülbelül 0,386.', valasz(`4 · ${P(1, 6)} · (${P(5, 6)})<sup>3</sup> ≈ <b>0,386</b>`)),
      S('Tipikus hiba: elfelejtik a 4-es szorzót. Mindig kérdezd meg: melyik lehet az az egy?', jegyzet('„Pontosan egy”: hány helyen lehet? Ennyivel szorozz!')),
    ] },
    // 17
    { kicker: 'Modellválasztás', title: 'Melyik modell?', steps: [
      S('Foglaljuk egy döntési kártyába! Első: egyenlő esélyű esetek vannak, és meg tudod őket számolni. Kedvező osztva összes.', sor('blue', '1', 'megszámolható, egyenlő esélyű esetek   ⟶   kedvező : összes')),
      S('Második: legalább egy. Ellentett esemény.', sor('green', '2', '„legalább egy”   ⟶   1 − P(egyik sem)')),
      S('Harmadik: egymás utáni lépések, mindegyiknek megvan az esélye. Az út mentén szorzunk.', sor('purple', '3', 'egymás utáni lépések   ⟶   az út mentén szorzunk')),
      S('Negyedik: több út is jó. Ezek kizárják egymást, tehát összeadjuk őket.', sor('amber', '4', 'több jó út   ⟶   az utakat összeadjuk')),
      S('A végén pedig: hihető-e? A valószínűség mindig 0 és 1 között van.', eredmeny('0 ≤ P ≤ 1   –   hihető az eredményed?')),
    ] },
    // 18
    { kicker: 'Ellenőrizd magad', title: 'Négy állítás', steps: [
      S('Négy állítás, döntsd el mindegyikről, igaz-e! Az első: ha P A egyenlő 0,35, akkor az ellentettjének az esélye 0,65. Az összegük 1, tehát ez igaz.', igaz(`P(A) = 0,35   ⟶   P(${NEM('A')}) = 0,65`)),
      S('A második: ötször feldobsz egy érmét, és mind az öt fej. A hatodik dobásnál ezért nagyobb az írás esélye. Az érme nem emlékszik, marad az egy ketted. Ez hamis.', hamis('öt fej után az írás esélye nagyobb, mint a fejé')),
      S('A harmadik: annak, hogy mindenki eljön, az ellentettje az, hogy senki sem jön el. Elég, ha egyvalaki hiányzik! Ez hamis.', hamis('„mindenki eljön” ellentettje: „senki sem jön el”')),
      S('A negyedik: két érménél a legalább egy fej esélye háromnegyed. Egy mínusz egy ketted a négyzeten, az tényleg háromnegyed. Ez igaz.', igaz(`két érme: P(legalább egy fej) = ${P(3, 4)}`)),
      S('Megvolt mind a négy? Akkor jöhet a feladat!', jegyzet('4-ből hány lett jó?')),
    ] },
    // 19
    { kicker: 'Most te jössz!', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy házban két füstjelző van. Tűz esetén az egyik 0,9, a másik 0,7 valószínűséggel szólal meg, egymástól függetlenül. Mekkora eséllyel szólal meg mindkettő? Mekkora eséllyel legalább az egyik? És mekkora eséllyel pontosan az egyik? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Egy házban két füstjelző van. Tűz esetén az egyik 0,9, a másik 0,7 valószínűséggel szólal meg, egymástól függetlenül.\na) Mekkora valószínűséggel szólal meg mindkettő?\nb) Mekkora valószínűséggel szólal meg legalább az egyik?\nc) Mekkora valószínűséggel szólal meg pontosan az egyik?' }), telj(SZUNET().show)] },
    ] },
    // 20
    { kicker: 'Most te jössz!', title: 'Megoldás: két füstjelző', steps: [
      S('a) Mindkettő: függetlenek, tehát szorzunk. 0,9-szer 0,7, az 0,63.', sor('blue', 'a', 'P(mindkettő) = 0,9 · 0,7 = 0,63')),
      S('b) Legalább az egyik: egy mínusz egyik sem. Az elsőre 0,1, a másodikra 0,3 eséllyel nem számíthatsz. A szorzatuk 0,03, tehát 0,97.', sor('green', 'b', 'P(legalább egy) = 1 − 0,1 · 0,3 = 0,97')),
      S('c) Pontosan az egyik: két út. Az első szól, a második nem: 0,27. Fordítva: 0,07. Együtt 0,34.', sor('purple', 'c', '0,9 · 0,3 + 0,1 · 0,7 = 0,27 + 0,07 = 0,34')),
      S('Ellenőrizzünk! Mindkettő, pontosan egy, egyik sem: 0,63 meg 0,34 meg 0,03, az pontosan 1.', ELL('0,63 + 0,34 + 0,03 = 1')),
      S('És nézd meg, mennyit ér a második jelző: 0,9-ről 0,97-re nőtt a biztonság!', valasz('a) <b>0,63</b>      b) <b>0,97</b>      c) <b>0,34</b>')),
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! A legalább egy ellentettje az egyik sem. Vond ki egyből!', sor('blue', '1', 'P(legalább egy) = 1 − P(egyik sem)')),
      S('Egymást kizáró eseményeknél a vagy összeadást jelent.', sor('amber', '2', '„vagy”, kizárják egymást   ⟶   összeadás')),
      S('Független eseményeknél az és szorzást jelent.', sor('green', '3', '„és”, függetlenek   ⟶   szorzás')),
      S('A fán az út mentén szorzunk, a jó utakat összeadjuk.', sor('purple', '4', 'fa: út mentén szorzás, utak között összeadás')),
      S('A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', eredmeny('„Legalább egy”? Gondolj az ellentettre! 💪')),
    ] },
  ],
};
