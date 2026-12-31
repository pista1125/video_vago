// Érettségi · 16. Valószínűség · 16.4 Várható érték, geometriai valószínűség · EMELT TANANYAG
// Valószínűségi változó, eloszlás, várható érték, igazságos játék, szórás, várható darabszám, geometriai valószínűség szakaszon és területen, a találkozási feladat.
// Hivatalos feladat nincs benne. Párja: ../emelt_feladatmegoldas. Binomiális eloszlás várható értéke: 16.3; geometriai valószínűség integrállal (2021. máj. emelt 4. b): 10.4.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak164.js és ../../valszin.js. Minden játék és ár kitalált.
const { sor, lev, NB, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, SZUNET, V, telj, S, TR, SZ, M, SZIN, P, OSSZ, ELL, OTLET, MIT, KEZD } = require('../../kozos16');
const { celtabla, negyzet } = require('../abrak164');

const F3 = V.kockak({ mezo: (a, b) => Math.max(a, b), sor: '1.', oszlop: '2.' });
const F4 = (o) => V.eloszlas({ ertekek: [1, 2, 3, 4, 5, 6], p: [1, 3, 5, 7, 9, 11].map((k) => k / 36), felirat: ['1/36', '3/36', '5/36', '7/36', '9/36', '11/36'], max: 0.4, lepes: 0.1, x: 'a nagyobbik szám', ...o });
const F6 = V.eloszlas({ ertekek: [1, 2, 3, 4, 5, 6], p: Array(6).fill(1 / 6), felirat: Array(6).fill('1/6'), max: 0.4, lepes: 0.1, x: 'dobott szám', E: 3.5 });
const F7 = V.kerek({ szeletek: [{ nev: '0 Ft', p: 180, felirat: '1/2' }, { nev: '500', p: 90, felirat: '1/4' }, { nev: '1000', p: 90, felirat: '1/4' }] });
const T10 = V.tabla([['', 'nyereség', 'E', 'D'], ['A játék', '±100 Ft', '0', '100 Ft'], ['B játék', '±10 000 Ft', '0', '10 000 Ft']], { fej: 'mind', szel: [150, 200, 90, 180], mag: 62 });
const F12 = V.szakasz({ hossz: 12, lepes: 3, x: 'perc', reszek: [{ k: 'jo', a: 9, b: 12, s: '3 perc', szin: 'green', r: true }] });
const F14 = negyzet({ max: 10, lepes: 2, x: 'első szám (x)', y: 'második szám (y)', reszek: [{ k: 's', p: [[0, 0], [6, 0], [0, 6]], szin: 'green', r: true }], feliratok: [{ k: 'f', p: [2, 1.7], s: 'x + y ≤ 6', r: true }] });
const F15 = negyzet({ max: 60, lepes: 15, x: 'az egyik érkezése (perc)', y: 'a másiké', reszek: [{ k: 's', p: V.talal(60, 15), r: true, szin: 'green' }], pontok: [{ k: 'a', p: [20, 30], nev: 'A', r: true }, { k: 'b', p: [10, 50], nev: 'B', r: true }], feliratok: [{ k: 'f', p: [42, 40], s: 'találkoznak', r: true }] });
const F19 = negyzet({ max: 6, lepes: 1, x: 'első szám', y: 'második szám', reszek: [{ k: 'a', p: [[0, 3], [3, 6], [0, 6]], szin: 'green' }, { k: 'b', p: [[3, 0], [6, 0], [6, 3]], szin: 'green' }] });

module.exports = {
  id: 'erettsegi_16_4_emelt_varhato_ertek_geometriai',
  course: 'Érettségi · Emelt szint · 16. Valószínűség',
  lesson: 'Várható érték, geometriai valószínűség – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma két emelt szintű témát nézünk meg: a várható értéket és a geometriai valószínűséget.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Két barát 12 és 13 óra között, véletlenszerű időpontban érkezik egy kávéházba. Aki előbb ér oda, 15 percet vár a másikra, aztán elmegy.', show: [{ t: 'emojik', e: ['☕', '⏰'], at: 0.1 }, { t: 'iras', text: '12 és 13 óra között, 15 perc várakozás', at: 0.6 }] },
    { say: 'Mekkora az esélye, hogy találkoznak? Egynegyed? Több? Kevesebb? Tippelj, a választ a videóban egy rajzról olvassuk le!', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Megnézzük, mi az a várható érték, mikor igazságos egy játék, mit mond a szórás, és hogyan lesz a területből valószínűség.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [{ html: 'Várható érték', szo: 'várható' }, { html: 'Igazságos játék', szo: 'igazságos' }, { html: 'Szórás', szo: 'szórás' }, { html: 'Geometriai valószínűség', szo: 'területből' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 16.4', title: 'Várható érték, geometriai valószínűség', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      S('A várható érték 2020 óta legalább hat emelt feladatsorban szerepelt. Sorsjegy, szerencsekerék, lottó, étterem haszna: ezek a tipikus történetek.', kiemelt('blue', 'Várható érték', 'legalább hat emelt feladatsorban: sorsjegy, szerencsekerék, haszon')),
      S('A legegyszerűbb kérdés 2–4 pont: számítsd ki a várható nyereményt!', sor('green', '1', 'számítsd ki a várható értéket: 2–4 pont')),
      S('A nehezebb fajta visszafelé kérdez: mennyi legyen a tét, vagy a valószínűség, hogy a játék igazságos legyen? Ez 5–6 pont.', sor('purple', '2', 'mikor igazságos a játék? – 5–6 pont')),
      S('A geometriai valószínűség ritkább, de ha előjön, egy jó rajz majdnem a teljes megoldás.', sor('amber', '3', 'geometriai valószínűség: ritkább, de rajzzal könnyű')),
      S('Mindkettőnél igaz: előbb táblázat vagy rajz, és csak utána számolás.', jegyzet('Előbb táblázat vagy rajz, utána számolás!')),
    ] },
    // 3
    { kicker: 'Alapok', title: 'Valószínűségi változó', steps: [
      S('Dobj két kockával, és nézd meg a nagyobbik számot! Ha egyformák, akkor azt az egyet. Jelöljük ezt X-szel.', TR('k', F3, 'két kocka táblázata: a nagyobbik szám', 580), sor('blue', '1', 'X = a két szám közül a nagyobb')),
      S('X egy szám, amely a véletlentől függ. Az ilyet valószínűségi változónak hívjuk.', kiemelt('purple', 'Valószínűségi változó', 'a kísérlet eredményéhez tartozó szám')),
      S('Mikor lesz X egyenlő 4? A 36 mezőből hétben áll 4-es.', SZIN('k', V.jelol((a, b) => Math.max(a, b) === 4)), sor('green', '2', `P(X = 4) = ${P(7, 36)}`)),
      S('Így minden értékhez megkapjuk a valószínűségét. Az 1-eshez egy mező tartozik, a 2-eshez három, a 3-ashoz öt, és így tovább.', telj(MIT('1, 3, 5, 7, 9, 11 mező   ⟶   összesen 36'))),
    ] },
    // 4
    { kicker: 'Alapok', title: 'Az eloszlás', steps: [
      S('Az értékek a valószínűségeikkel együtt: ez az eloszlás. Megadhatod táblázattal vagy diagrammal.', TR('e', F4(), 'eloszlás: 1/36, 3/36, 5/36, 7/36, 9/36, 11/36'), kiemelt('blue', 'Eloszlás', 'az értékek és a hozzájuk tartozó valószínűségek')),
      S('Egy dolog mindig igaz: a valószínűségek összege 1. Itt 1 meg 3 meg 5 meg 7 meg 9 meg 11, az 36.', ELL(`${P('1 + 3 + 5 + 7 + 9 + 11', 36)} = 1`)),
      S('Ezt használd ki! Ha a táblázatból egy érték hiányzik, 1-ből kivonással megkapod.', OTLET('hiányzó valószínűség = 1 − a többi összege')),
      S('És ha az összeg nem 1, akkor valamelyik esetet kihagytad, vagy kétszer számoltad.', telj(jegyzet('Az összeg nem 1? Kihagytál egy esetet!'))),
    ] },
    // 5
    { kicker: 'Várható érték', title: 'Mi a várható érték?', steps: [
      S('Most jön a főszereplő. Minden értéket megszorzol a saját valószínűségével, és összeadod.', kiemelt('blue', 'Várható érték', 'E(X) = x₁ · p₁ + x₂ · p₂ + … + x<sub>n</sub> · p<sub>n</sub>')),
      S('Ez súlyozott átlag, csak a súlyok most valószínűségek. Ami gyakrabban fordul elő, az jobban számít.', MIT('súlyozott átlag, a súlyok a valószínűségek')),
      S('A két kocka nagyobbik számánál: 1-szer 1, meg 2-ször 3, meg 3-szor 5, meg 4-szer 7, meg 5-ször 9, meg 6-szor 11, és mindez osztva 36-tal.', sor('green', '1', `${P('1·1 + 2·3 + 3·5 + 4·7 + 5·9 + 6·11', 36)}`)),
      S('A számláló 161. A várható érték körülbelül 4,47.', valasz(`E(X) = ${P(161, 36)} ≈ <b>4,47</b>`)),
      S('Hihető? Két kocka közül a nagyobbik nyilván nagyobb az átlagos dobásnál, a 3 és félnél. Rendben.', jegyzet('Hihető? Nagyobb, mint egyetlen kocka átlaga (3,5). ✓')),
    ] },
    // 6
    { kicker: 'Várható érték', title: 'Mit jelent valójában?', steps: [
      S('Egyetlen kockánál a várható érték 21 hatod, azaz 3,5.', TR('e', F6, 'egy kocka eloszlása: mind 1/6; a várható érték 3,5'), M('e', 'E'), sor('blue', '1', `E(X) = ${P('1 + 2 + 3 + 4 + 5 + 6', 6)} = 3,5`)),
      S('De hát 3 és felet nem lehet dobni! Akkor mit várunk?', sor('red', '?', '3,5-et sosem dobsz!')),
      S('A várható érték a hosszú távú átlag. Ha 1000-szer dobsz, a dobások átlaga 3,5 közelében lesz.', kiemelt('purple', 'Jelentése', 'sok ismétlésnél ehhez közelít az eredmények átlaga')),
      S('Vagyis 1000 dobás összege nagyjából 3500. Egyetlen dobásról viszont semmit sem ígér.', sor('green', '2', '1000 dobás összege ≈ 1000 · 3,5 = 3500')),
      S('Ezért nem szabad kerekíteni sem! A 3,5 várható érték nem 4.', telj(jegyzet('A várható értéket nem kerekítjük egészre!'))),
    ] },
    // 7
    { kicker: 'Játékok', title: 'Megéri játszani?', steps: [
      S('Egy vásárban szerencsekereket forgathatsz 400 forintért. A kerék felén 0 forint, negyedén 500, negyedén 1000 forint áll.', TR('w', F7, 'szerencsekerék: 0 Ft fél, 500 Ft negyed, 1000 Ft negyed', 440), sor('blue', '1', 'egy forgatás ára: 400 Ft')),
      S('A várható nyeremény: félszer 0, meg negyedszer 500, meg negyedszer 1000. Ez 125 meg 250, azaz 375 forint.', sor('green', '2', `E = ${P(1, 2)} · 0 + ${P(1, 4)} · 500 + ${P(1, 4)} · 1000 = 375 Ft`)),
      S('Fizetsz 400-at, és átlagosan 375-öt kapsz vissza. Forgatásonként átlagosan 25 forintot veszítesz.', valasz('375 − 400 = <b>−25 Ft</b> forgatásonként')),
      S('Egyszer lehet szerencséd. De 1000 forgatásnál már körülbelül 25 000 forint mínuszban vagy. Pontosan ebből él a vásáros.', telj(MIT('1000 forgatás: kb. 25 000 Ft veszteség'))),
      S('Vigyázz a kérdésre! Más a nyeremény várható értéke, és más a nyereségé. A nyereségből a tétet is le kell vonni.', telj(jegyzet('nyereség = nyeremény − tét'))),
    ] },
    // 8
    { kicker: 'Játékok', title: 'Az igazságos játék', steps: [
      S('Egy játékot akkor nevezünk igazságosnak, ha hosszú távon senki sem jár jól: a nyereség várható értéke 0.', kiemelt('blue', 'Igazságos játék', 'a nyereség várható értéke 0,   azaz   a tét = a nyeremény várható értéke')),
      S('A keréknél tehát 375 forint lenne az igazságos ár.', sor('green', '1', 'a szerencsekerék igazságos ára: 375 Ft')),
      S('Fordítsuk meg! 100 forintért dobsz egy kockával, és csak a hatosra kapsz pénzt. Mennyit kellene fizetniük a hatosra, hogy igazságos legyen?', sor('purple', '2', 'tét: 100 Ft,   a hatosra x Ft jár.   x = ?')),
      S('Egyhatod eséllyel kapsz x forintot, a várható nyeremény tehát x hatoda. Ez legyen 100 forint, amennyi a tét. Szorzunk 6-tal: x egyenlő 600 forint.', lev(P('x', 6), '100', '· 6'), lev('x', '600'), valasz('a hatosra <b>600 Ft</b> jár')),
      S('Tipikus hiba, hogy 500 forintot írnak, mert a saját tétedet is visszakapod. A nyereséged valóban 500 forint, de a kifizetett összeg 600.', jegyzet('Kifizetés: 600 Ft, ebből a nyereség 500 Ft. Olvasd el, melyiket kérdezik!')),
    ] },
    // 9
    { kicker: 'Szórás', title: 'Két játék, ugyanaz a várható érték', steps: [
      S('Itt van két játék. Az A játékban érmét dobsz: nyersz 100 forintot, vagy veszítesz 100-at. A B játékban ugyanez, csak 10 000 forinttal.', SZ('t', T10, 'A játék: plusz-mínusz 100 Ft, B játék: plusz-mínusz 10 000 Ft; mindkettő várható értéke 0')),
      S('Mindkettő igazságos, a várható érték 0. Mégis egészen más érzés játszani velük!', sor('blue', '1', 'mindkettőnél E(X) = 0')),
      S('A különbséget a szórás méri: átlagosan mennyire tér el az eredmény a várható értéktől.', kiemelt('purple', 'Szórás', 'D(X) = √<span style="text-decoration:overline">(x₁ − E)² · p₁ + (x₂ − E)² · p₂ + …</span>')),
      S('Az A játéknál a szórás 100, a B-nél 10 000 forint. Nagy szórás, nagy kockázat.', MIT('nagy szórás = nagy kockázat')),
    ] },
    // 10
    { kicker: 'Szórás', title: 'A szerencsekerék szórása', steps: [
      S('Számoljuk ki a szerencsekerékét is! A várható érték 375 volt. Három lépés lesz.', sor('blue', 'E', 'E = 375 Ft;   értékek: 0, 500, 1000 Ft')),
      S('Első: az eltérések. 0-nál mínusz 375, 500-nál 125, 1000-nél 625.', sor('cyan', '1', 'eltérések:   −375,   125,   625')),
      S('Második: a négyzeteik, súlyozva a valószínűségekkel. Az összeg 171 875. Ez a szórásnégyzet.', lev('D²', NB(`<span style="font-size:.82em">${P(1, 2)} · 375² + ${P(1, 4)} · 125² + ${P(1, 4)} · 625²</span>`)), lev('', '171 875', '√')),
      S('Harmadik: gyököt vonunk. A szórás körülbelül 415 forint.', lev('D', '√<span style="text-decoration:overline">171 875</span> ≈ <b>415 Ft</b>')),
      S('Pontosan ugyanaz, mint a statisztikában, csak a relatív gyakoriságok helyén valószínűségek állnak. A gyökvonást ne felejtsd el!', jegyzet('Mint a statisztikában, csak a súlyok valószínűségek. Gyökvonás!')),
    ] },
    // 11
    { kicker: 'Várható darabszám', title: 'Hányadik kulcs nyit?', steps: [
      S('A várható érték nem csak pénzről szól. Négy egyforma kulcsod van, és csak egy nyitja az ajtót. Sorban próbálod őket, a rosszat félreteszed. Átlagosan hányadik próbálkozás sikerül?', kiemelt('blue', 'A kérdés', 'X = hányadik kulcs nyit;   X lehet 1, 2, 3, 4')),
      S('Az első kulcs esélye egynegyed. A másodiké: az első rossz, háromnegyed, és a második jó, egyharmad. A szorzat megint egynegyed.', sor('green', '1', `P(1) = ${P(1, 4)}      P(2) = ${P(3, 4)} · ${P(1, 3)} = ${P(1, 4)}`)),
      S('Ugyanígy a harmadik és a negyedik is egynegyed. A jó kulcs egyforma eséllyel áll bármelyik helyen.', sor('green', '2', `P(3) = P(4) = ${P(1, 4)}`)),
      S('A várható érték 1 meg 2 meg 3 meg 4, osztva 4-gyel: 2,5.', valasz(`E(X) = ${P('1 + 2 + 3 + 4', 4)} = <b>2,5</b> próbálkozás`)),
      S('A recept ugyanaz: írd fel az összes lehetséges darabszámot, mindegyik valószínűségét, ellenőrizd, hogy az összeg 1, és csak utána szorozz!', jegyzet('Értékek ⟶ valószínűségek ⟶ összeg = 1? ⟶ várható érték')),
    ] },
    // 12
    { kicker: 'Geometriai valószínűség', title: 'Amikor nem lehet megszámolni', steps: [
      S('Új téma! Egy busz pontosan 12 percenként jár. Te véletlenszerű időpontban érsz a megállóba. Mennyi az esélye, hogy legfeljebb 3 percet vársz?', SZ('s', F12, '12 perces szakasz, az utolsó 3 perc kiemelve'), sor('blue', '1', 'a busz 12 percenként jár, legfeljebb 3 perc várakozás')),
      S('Az érkezésed bármelyik pillanat lehet. Végtelen sok eset van, nem lehet megszámolni őket. Helyettük hosszúságot mérünk.', OTLET('végtelen sok eset ⟶ mérjünk!')),
      S('Akkor vársz legfeljebb 3 percet, ha az utolsó 3 percben érkezel.', M('s', 'jo'), sor('green', '2', 'kedvező: az utolsó 3 perc')),
      S('A kedvező szakasz hossza osztva a teljes hosszal: 3 a 12-höz, egynegyed.', valasz(`${P(3, 12)} = <b>0,25</b>`)),
    ] },
    // 13
    { kicker: 'Geometriai valószínűség', title: 'Szakasz, terület', steps: [
      S('Általánosan: a kedvező rész mértéke osztva a teljes mértékkel. A mérték lehet hosszúság, terület, vagy akár térfogat.', kiemelt('blue', 'Geometriai valószínűség', `P = ${P('a kedvező rész mértéke', 'a teljes alakzat mértéke')}`)),
      S('Nézzünk egy céltáblát! Három kör, a sugaruk 10, 20 és 30 centiméter. A nyíl véletlenszerűen éri a táblát. Mennyi az esélye a belső körnek?', TR('c', celtabla(), 'céltábla: belső kör 10, középső gyűrű 5, külső gyűrű 1 pont', 470), sor('green', '10', `${P('10²π', '30²π')} = ${P(1, 9)}`)),
      S('Nem egyharmad, hanem egykilenced! A területnél a sugár négyzete számít.', sor('red', '⚠️', '1/3 helyett 1/9: a terület a sugár négyzetével nő')),
      S('A középső gyűrű 3 kilenced, a külső 5 kilenced. Ha 10, 5 és 1 pontot érnek, egy találat várható értéke 30 kilenced, azaz 3 egész 1 harmad pont.', sor('purple', 'E', `${P(1, 9)} · 10 + ${P(3, 9)} · 5 + ${P(5, 9)} · 1 = ${P(30, 9)} ≈ 3,33 pont`)),
    ] },
    // 14
    { kicker: 'Két véletlen szám', title: 'Két számból egy pont', steps: [
      S('Most a legfontosabb ötlet! Választunk két véletlen számot 0 és 10 között. Mennyi az esélye, hogy az összegük legfeljebb 6?', TR('n', F14, '10-szer 10-es négyzet, benne az x + y ≤ 6 háromszög', 500), sor('blue', '?', 'x és y 0 és 10 között;   x + y ≤ 6')),
      S('Két szám, két tengely. A számpár egyetlen pont egy 10-szer 10-es négyzetben. Az összes eset a négyzet területe, 100.', OSSZ('a négyzet területe: 10 · 10 = 100')),
      S('Az x plusz y egyenlő 6 egy egyenes. Alatta vannak a jó pontok: egy derékszögű háromszög, a befogói 6-osok. A területe 18.', M('n', 's', 'f'), sor('green', 'K', `kedvező: háromszög, ${P('6 · 6', 2)} = 18`)),
      S('A hányados 0,18.', valasz(`${P(18, 100)} = <b>0,18</b>`)),
      S('Jegyezd meg: két véletlen szám egy pont a négyzetben. Ez nyitja a találkozási feladatot is.', telj(jegyzet('Két véletlen szám = egy pont a négyzetben!'))),
    ] },
    // 15
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: találkoznak?', steps: [
      S('Itt a videó eleji kérdés! Két barát 12 és 13 óra között érkezik, és 15 percet várnak egymásra. Az egyik érkezése x, a másiké y perccel 12 óra után.', TR('n', F15, '60-szor 60-as négyzet, a találkozás sávja kiemelve', 500), sor('blue', '1', 'x és y 0 és 60 között (perc)')),
      S('Az A pont: 20 és 30 perc. A különbség 10 perc, tehát találkoznak. A B pont: 10 és 50 perc. Ez 40 perc különbség, elkerülik egymást.', M('n', 'a', 'b'), sor('purple', '2', 'A: |20 − 30| = 10 ✓      B: |10 − 50| = 40 ✗')),
      S('A feltétel: a két érkezés különbsége legfeljebb 15 perc. Ez egy sáv az átló körül.', M('n', 's', 'f'), sor('green', '3', 'feltétel: |x − y| ≤ 15')),
    ] },
    // 16
    { kicker: 'A fejtörő', title: 'A találkozás valószínűsége', steps: [
      S('A sáv területét kivonással kapjuk meg a legkönnyebben: a négyzetből levágjuk a két sarkot.', TR('n', F15.replace(/ data-r=""/g, ''), '60-szor 60-as négyzet, a találkozás sávja', 500), OTLET('sáv = négyzet − két háromszög')),
      S('A négyzet 60-szor 60, az 3600.', OSSZ('60² = 3600')),
      S('A sarkok derékszögű háromszögek, 45-ös befogókkal. A kettő együtt éppen egy 45-ször 45-ös négyzet: 2025.', sor('red', '−', `2 · ${P('45 · 45', 2)} = 45² = 2025`)),
      S('A sáv területe 1575. Elosztjuk 3600-zal: 7 tizenhatod, azaz 43,8 százalék.', valasz(`${P('3600 − 2025', 3600)} = ${P(7, 16)} ≈ <b>43,8%</b>`)),
      S('Jóval több, mint az egynegyed! Azért, mert mindegy, melyikük érkezik előbb. Akit az egynegyed csábít, csak az egyik irányra gondol.', telj(jegyzet('Bármelyikük érkezhet előbb: ezért több, mint 1/4!'))),
    ] },
    // 17
    { kicker: 'Fogalmak', title: 'Jól gondolod?', steps: [
      S('Négy állítás jön. Döntsd el te is, melyik igaz és melyik hamis, mielőtt kimondom!', kiemelt('blue', 'Négy állítás', 'várható érték és geometriai valószínűség')),
      S('Az első: a várható érték mindig a lehetséges értékek egyike. Ez hamis, gondolj a kocka 3,5-ére!', hamis('A várható érték mindig a lehetséges értékek egyike.')),
      S('A második: ha minden nyereményt megduplázunk, a várható nyeremény is duplázódik. Ez igaz, minden tagból kiemelhető a kettes.', igaz('Ha minden nyeremény duplázódik, a várható nyeremény is.')),
      S('A harmadik: igazságos játékban a nyerés esélye pontosan egyketted. Ez hamis! A hatosra 600 forintot fizető játék is igazságos, pedig csak egyhatod eséllyel nyersz.', hamis('Igazságos játékban a nyerés esélye pontosan 1/2.')),
      S('A negyedik: fele akkora sugarú körbe negyedakkora eséllyel találsz. Ez igaz, mert a területek aránya egynegyed.', igaz('Fele akkora sugarú körbe negyedakkora eséllyel találsz.')),
    ] },
    // 18
    { kicker: 'Próbáld ki', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) 1000 sorsjegyből 1 darab 100 000 forintot, 10 darab 5000 forintot, 100 darab 500 forintot nyer, a többi semmit. Egy sorsjegy 300 forint. Mennyi a nyereség várható értéke? b) Két véletlen számot választunk 0 és 6 között. Mennyi a valószínűsége, hogy legalább 3 a különbségük? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  1000 sorsjegyből 1 darab 100 000 Ft-ot, 10 darab 5000 Ft-ot, 100 darab 500 Ft-ot nyer, a többi semmit. Egy sorsjegy ára 300 Ft. Mennyi egy sorsjegy nyereségének várható értéke?\nb)  Két számot választunk véletlenszerűen 0 és 6 között. Mennyi a valószínűsége, hogy a különbségük legalább 3?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 19
    { kicker: 'Próbáld ki', title: 'A megoldás', steps: [
      S('Az a rész: a várható nyeremény 100 000 ezrede, 5000 századrésze és 500 tizede. Ez 100 meg 50 meg 50, azaz 200 forint.', TR('n', F19, '6-szor 6-os négyzet, két sarokháromszög', 460), sor('blue', 'a', '0,001 · 100 000 + 0,01 · 5000 + 0,1 · 500 = 200 Ft')),
      S('Levonjuk a 300 forintos árat: a nyereség várható értéke mínusz 100 forint.', valasz('a) 200 − 300 = <b>−100 Ft</b>')),
      S('A b rész: a négyzet területe 36. A különbség a két sarokban legalább 3. Ezek 3-as befogójú háromszögek, együtt 9.', sor('purple', 'b', `36   és   2 · ${P('3 · 3', 2)} = 9`)),
      S('9 a 36-ból egynegyed. Ha mindkettő megvan, ügyes voltál!', valasz(`b) ${P(9, 36)} = <b>0,25</b>`)),
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! A várható érték: érték szorozva valószínűséggel, és összeadva. Előtte ellenőrizd, hogy a valószínűségek összege 1!', sor('blue', '1', 'E(X) = x₁p₁ + x₂p₂ + …      (Σp = 1)')),
      S('Igazságos játékban a nyereség várható értéke 0.', sor('green', '2', 'igazságos játék: a tét = a nyeremény várható értéke')),
      S('A szórás a kockázatot méri: négyzetes eltérések súlyozott átlaga, gyök alatt.', sor('purple', '3', 'szórás: mennyire ingadozik az eredmény')),
      S('Ha végtelen sok eset van, hosszúságot vagy területet mérj! Két véletlen szám egy pont a négyzetben.', sor('amber', '4', 'geometriai valószínűség: kedvező terület : teljes terület')),
      S('A feladatmegoldó videóban hivatalos feladatokon próbáljuk ki. Ügyes voltál, ott találkozunk!', eredmeny('Táblázat vagy rajz – és máris könnyebb! 💪')),
    ] },
  ],
};
