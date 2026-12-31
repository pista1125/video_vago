// Érettségi · 16. Valószínűség · 16.3 Binomiális eloszlás · EMELT TANANYAG
// Visszatevéses mintavétel, a binomiális képlet, az együttható szerepe, „legalább” és „legfeljebb”, várható érték és szórás, visszatevés nélküli mintavétel, ismeretlen n és p.
// Hivatalos feladat nincs benne. Párja: ../emelt_feladatmegoldas. A várható érték általános fogalma: 16.4.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../abrak163.js és ../../valszin.js.
const { sor, lev, NB, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, alatt, SZUNET, V, telj, S, TR, M, SZIN, P, OSSZ, KEDV, MODELL, OTLET, MIT, KEZD } = require('../../kozos16');
const { oszlopok, sorrendek, sorok } = require('../abrak163');

const U = () => V.urna({ golyok: [{ szin: 'red', db: 2, betu: 'P' }, { szin: 'blue', db: 3, betu: 'K' }] });
const ag = (n, ut) => [{ nev: 'P', p: '0,4', szin: 'red', ...(n ? { gyerek: ag(n - 1, ut + 'P') } : { vege: ut + 'P' }) }, { nev: 'K', p: '0,6', ...(n ? { gyerek: ag(n - 1, ut + 'K') } : { vege: ut + 'K' }) }];
const F4 = V.fa({ gyerek: ag(2, ''), dx: 150, dy: 58 });
const F6 = sorok(sorrendek(4, 2), { r: true });
const F7 = oszlopok(5, 0.4, { max: 0.4, lepes: 0.1, x: 'pirosak száma', tiz: 2 });
const F13 = (o) => oszlopok(10, 0.25, { ig: 6, max: 0.4, lepes: 0.1, x: 'jó válaszok száma', tiz: 2, ...o });

module.exports = {
  id: 'erettsegi_16_3_emelt_binomialis_eloszlas',
  course: 'Érettségi · Emelt szint · 16. Valószínűség',
  lesson: 'Binomiális eloszlás – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a binomiális eloszlásról lesz szó: ugyanazt a kísérletet sokszor megismételjük, és a sikereket számoljuk.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy teszt 10 kérdésből áll, és minden kérdésnél 4 válasz közül pontosan egy jó. Te semmit sem tanultál, mindent tippelsz.', show: [{ t: 'emojik', e: ['📝', '🎲'], at: 0.1 }, { t: 'iras', text: '10 kérdés, 4 válasz', at: 0.6 }] },
    { say: 'Mekkora az esélye, hogy legalább 5 válaszod jó lesz? Tippelj most, a választ a videóban kiszámoljuk!', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Megnézzük a binomiális képletet, a legalább és legfeljebb típusú kérdéseket, a várható értéket, és azt, mikor nem szabad ezt a modellt használni.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [{ html: 'A binomiális képlet', szo: 'képletet' }, { html: 'Legalább, legfeljebb', szo: 'legfeljebb' }, { html: 'Várható érték és szórás', szo: 'várható' }, { html: 'Melyik modell?', szo: 'modellt' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 16.3', title: 'Binomiális eloszlás', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      S('A binomiális eloszlás az egyik legkiszámíthatóbb emelt szintű feladat. 2020 és 2026 között legalább hat feladatsorban ott volt.', kiemelt('blue', 'Visszatérő feladat', '2020–2026: legalább hat emelt feladatsorban szerepelt')),
      S('A szöveg mindig hasonló: hibás érmék, szúrágta fák, rossz töltők, megrepedt tojások. A kérdés: mennyi az esélye, hogy legfeljebb kettő, vagy legalább kettő ilyen lesz?', sor('green', '1', 'hibás érmék, töltők, tojások: legfeljebb 2? legalább 2?')),
      S('Általában 4 vagy 5 pontot ér, és szinte minden pont egy-egy tag kiszámításáért jár.', sor('purple', '2', '4–5 pont: tagonként jár a pont')),
      S('A legnagyobb csapda a modell. Visszatevéssel vagy visszatevés nélkül? Rossz modellel a pontok nagy része elvész.', sor('red', '⚠️', 'visszatevéssel vagy visszatevés nélkül?')),
      S('Ezért ma nemcsak számolni tanulunk, hanem modellt választani is.', jegyzet('Előbb a modell, utána a számológép!')),
    ] },
    // 3
    { kicker: 'A modell', title: 'Visszatevéses mintavétel', steps: [
      S('Egy urnában 2 piros és 3 kék golyó van. Húzunk egyet, megnézzük, és visszatesszük. Ezt háromszor ismételjük.', TR('u', U(), 'urna 2 piros és 3 kék golyóval', 480), sor('blue', '1', '2 piros, 3 kék, három húzás visszatevéssel')),
      S('Mivel mindig visszatesszük, minden húzás előtt ugyanaz van az urnában. A piros esélye mindig kétötöd, azaz 0,4.', sor('red', 'P', `P(piros) = ${P(2, 5)} = 0,4`)),
      S('A kéké pedig mindig 0,6. A húzások függetlenek: az egyik nem befolyásolja a másikat.', sor('cyan', 'K', 'P(kék) = 1 − 0,4 = 0,6')),
      S('Nevezzük a pirosat sikernek! Ugyanez a modell az ismételt kockadobás, a büntetőrúgás vagy a gyártósor is, ha minden próbálkozásnál ugyanakkora a siker esélye.', telj(kiemelt('purple', 'Binomiális modell', 'n független próba, mindegyikben ugyanakkora a siker esélye: p'))),
    ] },
    // 4
    { kicker: 'A modell', title: 'Pontosan két piros', steps: [
      S('Mennyi az esélye, hogy a három húzásból pontosan kettő piros? Rajzoljuk fel a fát!', TR('f', F4, 'háromszintű valószínűségi fa, az ágakon 0,4 és 0,6', 640), sor('blue', '?', 'pontosan 2 piros a 3-ból')),
      S('Az első jó ág: piros, piros, kék. Az ágon szorzunk: 0,4-szer 0,4-szer 0,6, az 0,096.', SZIN('f', [['a0_0_1', 'zold']]), sor('green', '1', 'PPK:  0,4 · 0,4 · 0,6 = 0,096')),
      S('A második: piros, kék, piros. A harmadik: kék, piros, piros. Ugyanaz a három szám, csak más sorrendben, tehát a szorzat is ugyanaz.', SZIN('f', [['a0_1_0', 'zold'], ['a1_0_0', 'zold']]), sor('green', '2', 'PKP és KPP:  szintén 0,096')),
      S('Három egyforma ág van, ezért 3-szor 0,096, az 0,288.', valasz('3 · 0,4² · 0,6 = <b>0,288</b>')),
      S('Figyeld meg a szerkezetet: hányféle sorrend, szorozva egy sorrend valószínűségével. Ez lesz a képlet!', telj(MIT('sorrendek száma · egy sorrend valószínűsége'))),
    ] },
    // 5
    { kicker: 'A képlet', title: 'A binomiális képlet', steps: [
      S('Most általánosan! n-szer próbálkozunk, minden próbálkozás p valószínűséggel sikerül. Mennyi az esélye, hogy pontosan k siker lesz?', kiemelt('blue', 'A kérdés', 'n próba, a siker esélye p, pontosan k siker')),
      S('Kell k darab siker: ez p a k-adikon. A többi, n mínusz k próba kudarc: ez 1 mínusz p az n mínusz k-adikon.', sor('green', '1', 'egy sorrend: p<sup>k</sup> · (1 − p)<sup>n − k</sup>')),
      S('A sorrendek száma: az n helyből kiválasztjuk azt a k-t, ahol siker lesz. Ez n alatt a k.', sor('purple', '2', `sorrendek száma: ${alatt('n', 'k')}`)),
      S('A kettő szorzata a binomiális képlet. Ez a függvénytáblázatban is benne van.', valasz(`P(X = k) = ${alatt('n', 'k')} · p<sup>k</sup> · (1 − p)<sup>n − k</sup>`)),
      S('Gyors ellenőrzés: a két kitevő összege mindig n. Ha nem annyi, elírtál valamit.', jegyzet('k + (n − k) = n: a kitevők összege mindig n!')),
    ] },
    // 6
    { kicker: 'A képlet', title: 'Miért kell az együttható?', steps: [
      S('A leggyakoribb hiba, hogy az n alatt a k lemarad. Nézzük meg, mit veszítesz vele! 4 próba, 2 siker.', TR('s', F6, 'a négy próba két sikerének hat sorrendje', 300), sor('blue', '?', '4 próbából pontosan 2 siker')),
      S('A két siker lehet az elején, vagy az első és a harmadik helyen, vagy az első és a negyediken.', M('s', 's0', 's1', 's2'), sor('green', '1', 'az első próba siker: 3 sorrend')),
      S('Ha az első kudarc, akkor még három lehetőség van. Összesen tehát 6.', M('s', 's3', 's4', 's5'), sor('purple', '2', 'az első próba kudarc: 3 sorrend')),
      S('4 alatt a 2 valóban 6. Ha az együttható lemarad, csak az egyik sorrendet számoltad ki, és a valódi érték hatodát kapod.', valasz(`${alatt(4, 2)} = <b>6</b> sorrend`)),
      S('Számológépen az nCr gombot keresd: 4, nCr, 2.', telj(jegyzet('Számológép: 4 nCr 2 = 6. Az együttható nélkül hatodannyi jönne ki!'))),
    ] },
    // 7
    { kicker: 'Az eloszlás', title: 'Mind a hat lehetőség együtt', steps: [
      S('Vissza az urnához, most öt húzással! A pirosak száma 0-tól 5-ig bármi lehet. Mindegyiknek kiszámoltam a valószínűségét.', TR('e', F7, 'binomiális eloszlás: n = 5, p = 0,4; értékek: 0,08; 0,26; 0,35; 0,23; 0,08; 0,01'), sor('blue', '1', 'n = 5,   p = 0,4,   k = 0, 1, …, 5')),
      S('Például a két piros: 5 alatt a 2, az 10. Szorozva 0,4 a négyzetennel és 0,6 a köbönnel: körülbelül 0,346.', SZIN('e', [['o2', 'zold']]), sor('green', '2', `P(X = 2) = ${alatt(5, 2)} · 0,4² · 0,6³ ≈ 0,346`)),
      S('Ezt a táblázatot vagy diagramot hívjuk eloszlásnak. Az oszlopok összege 1, hiszen valamelyik érték biztosan bekövetkezik.', sor('purple', '3', 'a valószínűségek összege: 1')),
      S('A legmagasabb oszlop a 2-nél van. Nem véletlen: az 5 húzás 40 százaléka éppen 2.', telj(MIT('a legvalószínűbb érték n · p körül van:  5 · 0,4 = 2'))),
    ] },
    // 8
    { kicker: 'Pontosan ennyi', title: 'Az íjász hat lövése', steps: [
      S('Nézzünk egy tiszta példát! Egy íjász minden lövésnél 0,8 valószínűséggel talál. Hatszor lő. Mennyi az esélye, hogy pontosan ötször talál?', kiemelt('blue', 'Példa', 'találat esélye 0,8;   6 lövés;   pontosan 5 találat')),
      S('Írjuk ki a három adatot: n egyenlő 6, p egyenlő 0,8, k egyenlő 5. A mellélövés esélye 0,2.', sor('cyan', '1', 'n = 6,   p = 0,8,   k = 5,   1 − p = 0,2')),
      S('Behelyettesítünk: 6 alatt az 5, szorozva 0,8 az ötödiken, szorozva 0,2 az elsőn.', sor('green', '2', `${alatt(6, 5)} · 0,8<sup>5</sup> · 0,2<sup>1</sup>`)),
      S('6-szor 0,32768-szor 0,2: körülbelül 0,393.', valasz('6 · 0,32768 · 0,2 ≈ <b>0,393</b>')),
      S('Hihető? Hat lövésből átlagosan 4,8 találat várható, tehát az 5 tényleg gyakori eredmény. Rendben van.', jegyzet('Hihető? 6 · 0,8 = 4,8, tehát az 5 találat gyakori. ✓')),
    ] },
    // 9
    { kicker: 'Legfeljebb ennyi', title: 'Legfeljebb egy hibás', steps: [
      S('Egy izzó 2 százalék eséllyel hibás. 30 izzót veszünk. Mennyi a valószínűsége, hogy legfeljebb egy hibás?', kiemelt('blue', 'Példa', 'hibás: 2%;   30 izzó;   legfeljebb 1 hibás')),
      S('Legfeljebb egy, az azt jelenti: nulla vagy egy. Két esetet kell összeadni.', OTLET('legfeljebb 1:   k = 0 vagy k = 1')),
      S('Nulla hibás: mind a 30 jó, 0,98 a harmincadikon. Ez körülbelül 0,545.', sor('green', '0', 'P(0) = 0,98<sup>30</sup> ≈ 0,545')),
      S('Egy hibás: 30-szor 0,02-szer 0,98 a huszonkilencediken, körülbelül 0,334.', sor('green', '1', 'P(1) = 30 · 0,02 · 0,98<sup>29</sup> ≈ 0,334')),
      S('Az összegük 0,879. Figyelj: itt a hibás a siker! A siker csak annyit jelent, hogy azt számoljuk.', valasz('0,545 + 0,334 = <b>0,879</b>')),
      S('Tipikus hiba, hogy a nulla kimarad az összegből. A nulla hibás is legfeljebb egy hibás!', jegyzet('A k = 0 eset is beletartozik!')),
    ] },
    // 10
    { kicker: 'Legalább ennyi', title: 'Legalább: rövidebb úton', steps: [
      S('A legalább típusnál mindig kérdezd meg: melyik oldalon van kevesebb tag?', kiemelt('purple', 'Döntés', 'a kérdezett eset vagy a komplementere a rövidebb?')),
      S('Első példa: egy mag 0,9 valószínűséggel csírázik ki. 10 magból legalább 9? Itt csak két tag van, a 9 és a 10, tehát közvetlenül számolunk.', sor('blue', '1', '10 mag, p = 0,9, legalább 9:   k = 9, 10')),
      S('0,387 meg 0,349, az körülbelül 0,736.', sor('green', '→', '10 · 0,9<sup>9</sup> · 0,1 + 0,9<sup>10</sup> ≈ 0,387 + 0,349 = 0,736')),
      S('Második példa: a 30 izzóból legalább 2 hibás. Ez 2-től 30-ig 29 tag lenne! A komplementer viszont csak kettő: a 0 és az 1.', sor('blue', '2', '30 izzó, p = 0,02, legalább 2:   k = 2, 3, …, 30')),
      S('Azt már tudjuk: 0,879. Tehát 1 mínusz 0,879, az 0,121.', sor('green', '→', '1 − [P(0) + P(1)] ≈ 1 − 0,879 = 0,121')),
      S('A legalább 2 ellentéte a legfeljebb 1, nem a legfeljebb 2. Ezen sokan elcsúsznak.', jegyzet('„legalább 2” ellentéte: „legfeljebb 1”!')),
    ] },
    // 11
    { kicker: 'Fogalmak', title: 'Fordítsd le a szöveget!', steps: [
      S('Gyakoroljuk a fordítást! Négy állítás jön, 10 próbára. Döntsd el, igaz vagy hamis!', kiemelt('blue', '10 próba', 'X a sikerek száma')),
      S('Az első: a legalább 3 siker ellentéte a legfeljebb 2 siker. Ez igaz.', igaz('„legalább 3” ellentéte: „legfeljebb 2”')),
      S('A második: a kevesebb mint 4 siker azt jelenti, hogy k 0-tól 4-ig megy. Ez hamis, mert a 4 már nem kevesebb 4-nél. Csak 3-ig megy.', hamis('„kevesebb mint 4”: k = 0, 1, 2, 3, 4')),
      S('A harmadik: pontosan 3 siker ugyanaz, mint pontosan 7 kudarc. Ez igaz, a 10 próba így oszlik meg.', igaz('pontosan 3 siker = pontosan 7 kudarc')),
      S('A negyedik: ha a siker esélye egyketted, akkor a pontosan 5 siker valószínűsége is egyketted. Ez hamis! Valójában csak körülbelül 0,246.', hamis('p = 0,5 esetén P(X = 5) = 0,5')),
      S('Az 5 a legvalószínűbb érték, mégis csak minden negyedik esetben jön ki.', jegyzet('A legvalószínűbb érték sem biztos: P(X = 5) ≈ 0,246')),
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a tippelt teszt', steps: [
      S('Itt a videó eleji kérdés! 10 kérdés, mindegyiknél egynegyed eséllyel találsz jót. Legalább 5 jó kell.', TR('t', F13(), 'binomiális eloszlás: n = 10, p = 0,25; 0,06; 0,19; 0,28; 0,25; 0,15; 0,06; 0,02'), sor('blue', '1', 'n = 10,   p = 0,25,   k ≥ 5')),
      S('A jó esetek: 5, 6, 7, 8, 9, 10. Ez hat tag. A komplementer 0-tól 4-ig öt tag. Majdnem mindegy, én a komplementert választom.', SZIN('t', [['o0', 'piros'], ['o1', 'piros'], ['o2', 'piros'], ['o3', 'piros'], ['o4', 'piros']]), OTLET('komplementer:   k = 0, 1, 2, 3, 4')),
      S('Az öt tag: 0,056, 0,188, 0,282, 0,250 és 0,146. Az összegük 0,922.', sor('red', '2', '0,056 + 0,188 + 0,282 + 0,250 + 0,146 = 0,922')),
      S('Marad 1 mínusz 0,922, azaz körülbelül 0,078. Nem egészen 8 százalék!', valasz('1 − 0,922 = 0,078 ≈ <b>7,8%</b>')),
      S('Tehát 100 tippelőből csak 8 éri el a felét. Tanulni jobban megéri!', telj(jegyzet('100 tippelőből kb. 8-nak sikerül. Tanulni jobban megéri! 😉'))),
    ] },
    // 13
    { kicker: 'Várható érték', title: 'Várható érték és szórás', steps: [
      S('Hány jó válaszra számíthat a tippelő? 10 kérdés, mindegyik negyed eséllyel jó: átlagosan 2,5.', TR('t', F13({ E: 2.5, felirat: false }), 'a tippelt teszt eloszlása, a várható érték 2,5'), M('t', 'E'), sor('blue', '1', '10 · 0,25 = 2,5')),
      S('Ez a binomiális eloszlás várható értéke: n-szer p. Ennyi lenne a sikerek átlagos száma, ha nagyon sokszor megismételnéd az egészet.', kiemelt('blue', 'Várható érték', 'E(X) = n · p')),
      S('A szórás azt méri, mennyire ingadozik az eredmény a várható érték körül. A képlete: gyök alatt n-szer p-szer 1 mínusz p.', kiemelt('purple', 'Szórás', 'D(X) = √<span style="text-decoration:overline">n · p · (1 − p)</span>')),
      S('A tesztnél gyök alatt 10-szer 0,25-ször 0,75, vagyis gyök 1,875. Ez körülbelül 1,37.', sor('green', '2', '√<span style="text-decoration:overline">10 · 0,25 · 0,75</span> = √<span style="text-decoration:overline">1,875</span> ≈ 1,37')),
      S('A várható értéknek nem kell egésznek lennie. 2,5 jó válasz persze nem lehet, de átlagnak tökéletes.', telj(jegyzet('A 2,5 átlag, nem kerekítjük!'))),
    ] },
    // 14
    { kicker: 'Másik modell', title: 'Visszatevés nélkül', steps: [
      S('Most figyelj, mert itt vész el a legtöbb pont! 20 termék között 4 hibás van. Egyszerre kiveszünk ötöt. Mennyi az esélye, hogy pontosan 1 hibás?', TR('u', V.urna({ golyok: [{ szin: 'red', db: 4, betu: 'H' }, { szin: 'green', db: 16 }], s: 58 }), '20 termék, 4 hibás', 400), sor('blue', '1', '20 termék, 4 hibás, 5-öt kiveszünk')),
      S('Itt nincs visszatevés. Ha egyet kivettél, megváltozik az arány, a húzások nem függetlenek. A binomiális képlet nem jó!', MODELL('nincs visszatevés ⟶ kombinációk hányadosa')),
      S('Összes eset: 20 alatt az 5, az 15 504.', OSSZ(`${alatt(20, 5)} = 15 504`)),
      S('Kedvező: a 4 hibásból 1, és a 16 jóból 4. Ez 4-szer 1820, vagyis 7280.', KEDV(`${alatt(4, 1)} · ${alatt(16, 4)} = 4 · 1820 = 7280`)),
      S('A hányados körülbelül 0,470. Binomiálisan 0,410 jött volna ki: ez már jelentős eltérés.', telj(valasz(`${P('7280', '15 504')} ≈ <b>0,470</b>      (binomiálisan 0,410 lenne: hibás!)`))),
    ] },
    // 15
    { kicker: 'Döntés', title: 'Melyik modell?', steps: [
      S('Hogyan döntsd el? Három jelet keress a szövegben!', kiemelt('purple', 'A kérdés', 'változik-e a siker esélye két próba között?')),
      S('Első: ha azt írják, visszatevéssel, vagy valaminek adott a valószínűsége, például minden dobás 0,3 eséllyel sikerül, az binomiális.', sor('green', '1', '„visszatevéssel” vagy „0,3 valószínűséggel” ⟶ <b>binomiális</b>')),
      S('Második: ha adott a darabszám, például 20 termékből 4 hibás, és kiveszünk néhányat, az visszatevés nélküli. Kombinációk hányadosa.', sor('red', '2', '„20-ból 4 hibás, kiveszünk 5-öt” ⟶ <b>kombinációk</b>')),
      S('Harmadik: ha nagyon nagy tételből veszünk keveset, és csak a százalékot ismerjük, akkor is a binomiális a jó közelítés.', sor('amber', '3', '„több ezer darab 3%-a hibás” ⟶ <b>binomiális</b> közelítés')),
      S('Nézd meg! 2000 termékből 400 hibás, ez is 20 százalék. Ötöt kivéve a pontos érték 0,4101, a binomiális 0,4096. Szinte ugyanaz.', sor('blue', '✓', '2000-ből 400 hibás:   pontos 0,4101,   binomiális 0,4096')),
      S('Nagy tételnél néhány darab kivétele alig változtat az arányon. Ezért szabad közelíteni.', jegyzet('Nagy tétel, kis minta: a két modell majdnem egybeesik.')),
    ] },
    // 16
    { kicker: 'Visszafelé', title: 'Hányszor kell próbálkozni?', steps: [
      S('Hányszor dobjunk egy kockával, hogy legalább 95 százalék eséllyel legyen köztük hatos? Most az n az ismeretlen.', kiemelt('blue', 'Hány próba kell?', 'legalább egy hatos, legalább 0,95 valószínűséggel')),
      S('Legalább egy: ez a komplementer iskolapéldája. 1 mínusz öthatod az n-ediken legyen legalább 0,95. Kivonunk 1-et mindkét oldalból: mínusz öthatod az n-ediken legalább mínusz 0,05.', lev(`1 − (${P(5, 6)})<sup>n</sup>`, '0,95', '− 1', { jel: '≥' }), lev(`−(${P(5, 6)})<sup>n</sup>`, '−0,05', '· (−1),   a jel megfordul', { jel: '≥' })),
      S('Szorzunk mínusz 1-gyel, ezért a jel megfordul: öthatod az n-ediken legfeljebb 0,05. Vesszük mindkét oldal tízes alapú logaritmusát. Ez a függvény szigorúan növő, a jel marad. A kitevő szorzóként előre kerül.', lev(`(${P(5, 6)})<sup>n</sup>`, '0,05', 'lg', { jel: '≤' }), lev(`n · lg ${P(5, 6)}`, 'lg 0,05', `: lg ${P(5, 6)} &lt; 0,   a jel megfordul`, { jel: '≤' })),
      S('Vigyázz: az öthatod logaritmusa negatív, ezért az osztásnál újra megfordul a jel! n legalább 16,43.', lev('n', '16,43…', null, { jel: '≥' })),
      S('Mivel n egész, legalább 17 dobás kell. Ellenőrzés: 17 dobásnál 0,955, 16-nál még csak 0,946.', valasz('n = <b>17</b> dobás      (16: 0,946;   17: 0,955)')),
      S('Itt mindig fölfelé kerekítünk, még akkor is, ha 16,1 jött volna ki.', jegyzet('Negatív számmal osztasz: fordul a jel!   Kerekítés: fölfelé.')),
    ] },
    // 17
    { kicker: 'Visszafelé', title: 'Ismeretlen p', steps: [
      S('Az is előfordul, hogy a p az ismeretlen. Egy játékos 3 dobásból 0,784 valószínűséggel talál legalább egyszer. Mennyi az esélye egyetlen dobásnál?', kiemelt('blue', 'Mekkora a siker esélye?', '3 dobás, legalább 1 találat: 0,784')),
      S('Egy dobás egy mínusz p eséllyel megy mellé, mindhárom egy mínusz p a köbön eséllyel. Ezt levonjuk 1-ből, és ez 0,784. Hozzáadjuk mindkét oldalhoz az egy mínusz p köbét, aztán kivonunk 0,784-et.', lev('1 − (1 − p)<sup>3</sup>', '0,784', '+ (1 − p)<sup>3</sup>'), lev('1', '0,784 + (1 − p)<sup>3</sup>', '− 0,784')),
      S('Marad: 0,216 egyenlő egy mínusz p a köbön. Köbgyököt vonunk: 0,6 egyenlő egy mínusz p.', lev('0,216', '(1 − p)<sup>3</sup>', '<sup>3</sup>√'), lev('0,6', '1 − p', '+ p')),
      S('Hozzáadunk p-t, kivonunk 0,6-ot: p egyenlő 0,4.', lev('0,6 + p', '1', '− 0,6'), lev('p', '<b>0,4</b>')),
      S('Ellenőrzés: 1 mínusz 0,6 a köbön, az 1 mínusz 0,216, tényleg 0,784.', sor('green', '✓', 'Ellenőrzés: 1 − 0,6<sup>3</sup> = 0,784')),
    ] },
    // 18
    { kicker: 'Visszafelé', title: 'Két ismeretlen: n és p', steps: [
      S('Másik változat: egy binomiális eloszlás várható értéke 12, a szórásnégyzete 4,8. Mennyi n és p?', kiemelt('purple', 'Két ismeretlen', 'várható érték: n · p = 12      szórásnégyzet: n · p · (1 − p) = 4,8')),
      S('A második egyenletben ott van az n-szer p, a helyére 12-t írhatunk. 12-szer egy mínusz p egyenlő 4,8.', lev('n · p · (1 − p)', '4,8', 'n · p = 12'), lev('12 · (1 − p)', '4,8', ': 12')),
      S('Osztunk 12-vel: egy mínusz p egyenlő 0,4. Hozzáadunk p-t, kivonunk 0,4-et: p egyenlő 0,6.', lev('1 − p', '0,4', '+ p,   − 0,4'), lev('0,6', 'p')),
      S('Ezt visszaírjuk az elsőbe: n-szer 0,6 egyenlő 12. Osztunk 0,6-del: n egyenlő 20.', lev('n · 0,6', '12', ': 0,6', { uj: true }), lev('n', '20')),
      S('Ellenőrzés: 20-szor 0,6 az 12, és 12-szer 0,4 az 4,8. Mindkettő stimmel.', valasz('p = <b>0,6</b>,   n = <b>20</b>'), sor('green', '✓', 'Ellenőrzés: 20 · 0,6 = 12,      12 · 0,4 = 4,8')),
    ] },
    // 19
    { kicker: 'Próbáld ki', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy gép a termékeket 0,05 valószínűséggel gyártja hibásra. 20 terméket vizsgálunk. a) Mennyi az esélye, hogy pontosan 2 hibás? b) Mennyi az esélye, hogy legalább 2 hibás? c) Mennyi a hibásak számának várható értéke és szórása? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Egy gép minden terméket 0,05 valószínűséggel gyárt hibásra. 20 terméket vizsgálunk meg.\na)  Mennyi a valószínűsége, hogy pontosan 2 hibás?\nb)  Mennyi a valószínűsége, hogy legalább 2 hibás?\nc)  Mennyi a hibásak számának várható értéke és szórása?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 20
    { kicker: 'Próbáld ki', title: 'A megoldás', steps: [
      S('Lássuk! Pontosan kettő: 20 alatt a 2, az 190. Szorozva 0,05 négyzetével és 0,95 a tizennyolcadikonnal: 0,189.', sor('green', 'a', `${alatt(20, 2)} · 0,05² · 0,95<sup>18</sup> ≈ <b>0,189</b>`)),
      S('Legalább kettő: 1-ből levonjuk a nulla és az egy hibás esélyét. Nulla hibás: 0,95 a huszadikon, ez 0,3585. Egy hibás: 20-szor 0,05-ször 0,95 a tizenkilencediken, ez 0,3774. Marad körülbelül 0,264.', lev('b)   P(X ≥ 2)', '1 − P(0) − P(1)'), lev('', NB('<span style="font-size:.82em">1 − 0,95<sup>20</sup> − 20 · 0,05 · 0,95<sup>19</sup></span>')), lev('', NB('<span style="font-size:.82em">1 − 0,3585 − 0,3774 ≈ <b>0,264</b></span>'), null, { jel: '≈' })),
      S('A várható érték 20-szor 0,05, az 1. A szórás gyök 0,95, körülbelül 0,97.', sor('blue', 'c', 'E(X) = 20 · 0,05 = <b>1</b>,      D(X) = √<span style="text-decoration:overline">0,95</span> ≈ <b>0,97</b>')),
      S('Ha a b résznél 0,075 jött ki, akkor a legalább 2 ellentétének a legfeljebb 2-t vetted. Ha minden stimmel, ügyes voltál!', jegyzet('0,075? Akkor a k = 2 esetet is levontad!')),
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Először a modell: ha a siker esélye minden próbánál ugyanaz, akkor binomiális. Ha visszatevés nélkül húzunk, kombinációk hányadosa.', sor('purple', '1', 'visszatevéssel: binomiális;   nélküle: kombinációk')),
      S('A képletben három rész van: a sorrendek száma, a sikerek és a kudarcok.', sor('blue', '2', `P(X = k) = ${alatt('n', 'k')} · p<sup>k</sup> · (1 − p)<sup>n − k</sup>`)),
      S('Legalább és legfeljebb: írd ki a k értékeit, és válaszd a rövidebb oldalt!', sor('green', '3', 'legalább, legfeljebb: írd ki k értékeit!')),
      S('A várható érték n-szer p, a szórás a gyök alatt n-szer p-szer 1 mínusz p.', sor('amber', '4', 'E(X) = n · p,      D(X) = √<span style="text-decoration:overline">n · p · (1 − p)</span>')),
      S('A feladatmegoldó videóban hivatalos érettségi feladatokon próbáljuk ki. Ügyes voltál, ott találkozunk!', eredmeny('Modell – képlet – számolás – hihető-e? 💪')),
    ] },
  ],
};
