// Érettségi · 16. Valószínűség · 16.4 Várható érték, geometriai valószínűség · EMELT FELADATMEGOLDÁS
// Hivatalos feladatok: 2021. máj. 8. c) (4 p), 2020. máj. 6. c) (4 p), 2020. máj. 8. b) (3 p), 2020. okt. 8. c) (6 p), 2026. máj. 8. b), c), d) (2 + 6 + 5 p), 2025. máj. 8. c) (7 p); két saját gyakorló.
// További gyakorlásra: 2022. okt. 9. c). Csak visszautalás: 2021. máj. emelt 4. b) (10.4). Párja: ../emelt_tananyag, a példáit nem ismétli.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 25. Ábrák: ../abrak164.js és ../../valszin.js.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, pontok, alatt, V, telj, S, KARTYA, GY, TR, SZ, M, SZIN, P, OSSZ, KEDV, ELL, OTLET, MIT, KEZD } = require('../../kozos16');
const { negyzet } = require('../abrak164');

const T1 = (r) => V.tabla([['nyeremény (Ft)', '0', '2500', '50 000'], ['valószínűség', '0,95', r ? '0,048' : '?', r ? '0,002' : '?']], { szel: [260, 150, 150, 170], mag: 56, r: r ? ['c1_2', 'c1_3'] : [] });
const T2 = V.tabla([['találat', '5', '4', '3', '2'], ['nyertes szelvény', '0', '17', '1617', '62 757'], ['Ft / szelvény', '0', '3 113 255', '34 915', '1970']], { szel: [270, 90, 190, 150, 150], mag: 52 });
const T3 = V.tabla([['költség (Ft)', '1000', '1900', '2800', '3600', '4400', '5200'], ['vendégek (%)', '10', '20', '25', '30', '10', '5']], { szel: [230, 120, 120, 120, 120, 120, 120], mag: 52 });
const W = (o) => V.kerek({ szeletek: [{ nev: '1000', p: 0.4, felirat: '0,4' }, { nev: '2000', p: 0.1, felirat: '0,1' }, { nev: '3000', p: 0.3, felirat: '0,3' }, { nev: '4000', p: 0.2, felirat: '0,2' }], ...o });
const U = V.urna({ golyok: [{ szin: 'green', db: 3, betu: 'Z' }, { szin: 'red', db: 3, betu: 'P' }], oszlop: 3 });
const F8 = V.eloszlas({ ertekek: [3, 4, 5], p: [0.1, 0.3, 0.6], felirat: ['1/10', '3/10', '3/5'], max: 0.8, lepes: 0.2, x: 'húzások száma', E: 4.5, r: true });
const F9 = negyzet({ max: 5, lepes: 1, x: 'cm', reszek: [{ k: 's', p: [[1, 1], [4, 1], [4, 4], [1, 4]], szin: 'green', r: true }], feliratok: [{ k: 'f', p: [2.5, 2.5], s: '3 × 3', r: true }] });
const F10 = negyzet({ max: 1, lepes: 0.5, x: 'első töréspont (x)', y: 'második (y)', vonalak: [{ p: [[0, 0], [1, 1]], szagg: true }], reszek: [{ k: 'a', p: [[0, 0.5], [0.5, 0.5], [0.5, 1]], szin: 'green', r: true }, { k: 'b', p: [[0.5, 0], [0.5, 0.5], [1, 0.5]], szin: 'green', r: true }] });
const E16 = (o) => 'Az ábrán látható szerencsekerék egyszeri megforgatásával 1000, 2000, 3000 vagy 4000 Ft-ot lehet nyerni, rendre 0,4; 0,1; 0,3; 0,2 valószínűséggel.\n' + o;

module.exports = {
  id: 'erettsegi_16_4_emelt_varhato_ertek_geometriai_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 16. Valószínűség',
  lesson: 'Várható érték, geometriai valószínűség – feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most várható értékes és geometriai valószínűségi feladatokat oldunk meg, a legtöbb hivatalos emelt érettségi feladat.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Dobsz egy kockával. Ha hatos, kapsz 500 forintot. Ha nem hatos, te fizetsz 100 forintot.', show: [{ t: 'emojik', e: ['🎲', '💰'], at: 0.1 }, { t: 'iras', text: 'hatos: +500 Ft,  más: −100 Ft', at: 0.6 }] },
    { say: 'Hatból ötször veszítesz. Belemennél ebbe a játékba? A válasz a negyedik feladat után jön.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Lesz sorsjegy és lottó, igazságos játék, szerencsekerék, a végén pedig egy eltört pálca, amiből háromszöget szeretnénk.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [{ html: 'Sorsjegy, lottó', szo: 'sorsjegy' }, { html: 'Igazságos játék', szo: 'igazságos' }, { html: 'Szerencsekerék', szo: 'szerencsekerék' }, { html: 'Az eltört pálca', szo: 'pálca' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 16.4', title: 'Várható érték, geometriai valószínűség – feladatok', steps: [] },
    // 2–3
    { kicker: '1. feladat', title: 'Egy sorsjegy várható nyereménye', steps: [
      KARTYA('Az első feladat. A sorsjegyek 5 százaléka nyerő. Kétféle nyeremény van: 2500 és 50 000 forintos. A 2500-asból pontosan 24-szer annyi van, mint az 50 000-esből. Töltsd ki a táblázatot, és számítsd ki egy sorsjegy nyereményének várható értékét!',
        1, 1, '2021. május · emelt, II. rész, 8. c)', 4, 'Az összes sorsjegy 5%-a nyerő. Kétféle nyeremény van: 2500 Ft-os és 50 000 Ft-os. A 2500 Ft-os nyerő sorsjegyből pontosan 24-szer annyi van, mint az 50 000 Ft-osból.\nTöltse ki a táblázat üres mezőit, majd számítsa ki egy darab sorsjegy nyereményének várható értékét!', SZ('t', T1(), 'a nyeremények és valószínűségek táblázata, két üres mezővel')),
    ] },
    { kicker: '1. feladat', title: '1. megoldás: előbb a táblázat', steps: [
      S('Legyen az 50 000 forintos nyeremény valószínűsége p. Akkor a 2500-asé 24-szer p.', SZ('t', T1(true), 'a kitöltött táblázat: 0,95; 0,048; 0,002'), sor('blue', '1', '50 000 Ft: p,      2500 Ft: 24p')),
      S('A kettő együtt 5 százalék: p meg 24p egyenlő 0,05. Összevonjuk: 25p egyenlő 0,05.', lev('p + 24p', '0,05', 'összevonás'), lev('25p', '0,05', ': 25')),
      S('Osztunk 25-tel: p egyenlő 0,002. A 24-szerese pedig 0,048.', M('t', 'c1_2', 'c1_3'), lev('p', '0,002'), lev('24p', '0,048')),
      S('A várható érték: 0,048-szor 2500 az 120, 0,002-szer 50 000 az 100. Összesen 220 forint.', valasz('0,048 · 2500 + 0,002 · 50 000 = <b>220 Ft</b>')),
      S('A pontozás: a két valószínűség 1-1 pont, a várható érték 2 pont. Tipikus hiba, hogy az 5 százalékot 24 részre osztják. Pedig 24 meg 1, az 25 rész!', pontok('két valószínűség: 1 + 1 p   +   várható érték: 2 p'), jegyzet('24 + 1 = 25 rész, nem 24!')),
    ] },
    // 4–5
    { kicker: '2. feladat', title: 'Mennyit veszít egy lottószelvény?', steps: [
      KARTYA('A második. Egy héten 3 222 831 lottószelvényt játszottak meg. A táblázat a nyertes szelvényeket és a nyereményeket mutatja. Egy szelvény 250 forint. Mennyi volt az egy szelvényre jutó átlagos veszteség?',
        2, 2, '2020. május · emelt, II. rész, 6. c)', 4, 'Az egyik játékhéten összesen 3 222 831 lottószelvényt küldtek játékba a játékosok. A táblázat mutatja a nyertes szelvények számát és nyereményét.\nSzámítsa ki, hogy mennyi volt a játékosok egy lottószelvényre jutó átlagos vesztesége ezen a héten, ha a játékba küldött szelvények egységára 250 Ft!', SZ('t', T2, 'nyertes szelvények: 0, 17, 1617, 62 757; nyeremények: 0, 3 113 255, 34 915, 1970 Ft')),
    ] },
    { kicker: '2. feladat', title: '2. megoldás: a lottó mérlege', steps: [
      S('Először az összes kifizetett pénz! Minden sorban szorzunk: hány szelvény, szorozva mennyi pénzzel.', sor('blue', '1', '17 · 3 113 255 + 1617 · 34 915 + 62 757 · 1970')),
      S('Ez együtt 233 014 180 forint.', sor('blue', '=', '233 014 180 Ft')),
      S('Elosztjuk az összes szelvénnyel, nem csak a nyertesekkel! Egy szelvényre átlagosan 72,3 forint jut.', sor('green', '2', `${P('233 014 180', '3 222 831')} ≈ 72,3 Ft`)),
      S('Egy szelvény 250 forint volt, tehát az átlagos veszteség 177,7 forint.', valasz('250 − 72,3 = <b>177,7 Ft</b>')),
      S('A pontozás: az összes nyeremény 2 pont, az átlag 1 pont, a veszteség 1 pont.', pontok('összes nyeremény: 2 p   +   átlag: 1 p   +   veszteség: 1 p')),
      S('Tipikus hiba: a 72,3-nál megállnak. Pedig nem a nyereményt, hanem a veszteséget kérdezték!', jegyzet('A kérdés a veszteség: a szelvény árát is számold bele!')),
    ] },
    // 6–7
    { kicker: '3. feladat', title: 'Az étterem haszna', steps: [
      KARTYA('A harmadik. Egy étteremben 3900 forintért annyit ehetsz, amennyit szeretnél. A táblázat azt mutatja, hogy a vendégek hány százaléka mennyibe kerül az étteremnek. Számítsd ki az étterem várható hasznát 1000 vendég esetén!',
        3, 2, '2020. május · emelt, II. rész, 8. b)', 3, 'Egy étteremben 3900 Ft befizetéséért annyit eszik és iszik a vendég, amennyit szeretne. A táblázat egy felmérés eredménye: a vendégek hány százaléka hány forintjába került az étteremnek.\nA felmérés eredményét felhasználva számítsa ki, hogy ennek az étteremnek 1000 vendég esetén mekkora a várható haszna!', SZ('t', T3, 'költségek: 1000, 1900, 2800, 3600, 4400, 5200 Ft; arányok: 10, 20, 25, 30, 10, 5 százalék')),
    ] },
    { kicker: '3. feladat', title: '3. megoldás: bevétel mínusz költség', steps: [
      S('Számoljuk ki, egy vendég átlagosan mennyibe kerül! Minden költséget a saját arányával szorzunk.', sor('blue', '1', '0,1·1000 + 0,2·1900 + 0,25·2800 + 0,3·3600 + 0,1·4400 + 0,05·5200')),
      S('100 meg 380 meg 700 meg 1080 meg 440 meg 260: ez 2960 forint.', sor('green', '2', '100 + 380 + 700 + 1080 + 440 + 260 = 2960 Ft')),
      S('Egy vendég 3900 forintot fizet, tehát a várható haszon rajta 940 forint. 1000 vendégnél 940 000 forint.', valasz('1000 · (3900 − 2960) = <b>940 000 Ft</b>')),
      S('A pontozás: a költség 1 pont, a haszon 2 pont.', pontok('összes költség: 1 p   +   várható haszon: 2 p')),
      S('Vedd észre: van olyan vendég, aki veszteséget okoz, a 4400 és az 5200 forintos. A többiek mégis bőven kárpótolják az éttermet.', MIT('néhány vendég veszteség, átlagban mégis nyereség')),
    ] },
    // 8–10
    { kicker: '4. feladat', title: 'Mikor igazságos a játék?', steps: [
      KARTYA('A negyedik. Egy dobókocka három lapján 3-as, két lapján 2-es, egy lapján 1-es van. Ha a dobás 3, Andi fizet Bélának n forintot. Ha 1, Béla fizet Andinak n mínusz 80 forintot. Ha 2, Béla ennek a kétszeresét fizeti. Mennyit fizet Béla az 1-es dobásnál, ha a játék igazságos?',
        4, 3, '2020. október · emelt, II. rész, 8. c)', 6, 'Egy dobókocka három lapján 3-as, két lapján 2-es, egy lapján 1-es szám van. Ha a dobás eredménye 3, akkor Andi fizet Bélának n forintot (n > 80); ha 1, akkor Béla fizet (n – 80) forintot Andinak; ha 2, akkor is Béla fizet Andinak 2(n – 80) forintot.\nMennyit fizet Béla Andinak az 1-es dobása esetén, ha ez a játék igazságos, azaz mindkét játékos nyereményének várható értéke 0?'),
    ] },
    { kicker: '4. feladat', title: '4. megoldás: a várható érték 0', steps: [
      S('Nézzük Andi szemével! Háromhatod eséllyel veszít n forintot.', sor('red', '3', `${P(3, 6)} valószínűséggel:   −n`)),
      S('Egyhatod eséllyel nyer n mínusz 80-at, kéthatod eséllyel a kétszeresét.', sor('green', '1, 2', `${P(1, 6)}:   n − 80      ${P(2, 6)}:   2(n − 80)`)),
      S('A várható értékhez minden összeget szorzunk a valószínűségével, és összeadjuk őket.', sor('blue', 'E', `E = ${P(3, 6)} · (−n) + ${P(1, 6)} · (n − 80) + ${P(2, 6)} · 2(n − 80)`)),
      S('A játék akkor igazságos, ha ez éppen 0. Megvan az egyenlet!', kiemelt('blue', 'Igazságos játék', 'E = 0')),
    ] },
    { kicker: '4. feladat', title: '4. megoldás: az egyenlet', steps: [
      S('A várható érték 0. Mindkét oldalt megszorozzuk 6-tal, így eltűnnek a törtek: mínusz 3n, meg n mínusz 80, meg 4-szer n mínusz 80 egyenlő 0.', lev('−3n + n − 80 + 4(n − 80)', '0', 'zárójelbontás')),
      S('Felbontjuk a zárójeleket, és összevonunk: mínusz 3n, meg n, meg 4n, az 2n. Mínusz 80 mínusz 320, az mínusz 400.', lev('−3n + n − 80 + 4n − 320', '0', 'összevonás'), lev('2n − 400', '0', '+ 400')),
      S('Hozzáadunk 400-at: 2n egyenlő 400. Osztunk 2-vel: n egyenlő 200.', lev('2n', '400', ': 2'), lev('n', '200')),
      S('A kérdés azonban az 1-es dobás: 200 mínusz 80, az 120 forint.', valasz('n − 80 = <b>120 Ft</b>')),
      S('A pontozás: valószínűségek 1, a várható érték 2, az egyenlet, az n és a válasz 1-1 pont. Tipikus hiba, hogy n-nél megállnak, vagy elrontják Andi veszteségének előjelét.', pontok('valószínűségek: 1 p + E: 2 p + „= 0”: 1 p + n: 1 p + válasz: 1 p'), jegyzet('Nem n a kérdés! És a veszteség előjele negatív.')),
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: belemennél?', steps: [
      S('Itt a videó eleji kérdés! Hatosnál kapsz 500 forintot, különben fizetsz 100-at.', TR('k', V.kockasor([1, 2, 3, 4, 5, 6]), 'a dobókocka hat lapja', 680), sor('blue', '?', 'hatos: +500 Ft,   más: −100 Ft')),
      S('Hatos egyhatod eséllyel jön: 500 hatoda. A többi öthatod: ott 100 forintot veszítesz, ez mínusz 500 hatoda.', SZIN('k', [['k5', 'zold']]), sor('green', 'E', `${P(1, 6)} · 500 + ${P(5, 6)} · (−100) = ${P(500, 6)} − ${P(500, 6)}`)),
      S('Az összeg pontosan 0. A játék igazságos!', valasz('E = <b>0 Ft</b>: igazságos játék')),
      S('Hiába veszítesz hatból ötször, a ritka nagy nyeremény éppen kiegyenlíti. A valószínűség önmagában nem elég, az összeg is számít.', telj(jegyzet('Nem csak az esély számít, hanem az összeg is!'))),
    ] },
    // 12–13
    { kicker: '5. feladat', title: 'Szerencsekerék három forgatással', steps: [
      KARTYA('Az ötödik a 2026-os májusi érettségiről való. Egy szerencsekeréken 1000, 2000, 3000 vagy 4000 forintot lehet nyerni, a valószínűségek 0,4, 0,1, 0,3 és 0,2. b) Mennyi a nyeremény várható értéke egy forgatásnál? c) Mennyi a valószínűsége, hogy három forgatással pontosan 6000 forintot nyer a játékos?',
        5, 2, '2026. május · emelt, II. rész, 8. b), c)', 8, E16('b)  Határozza meg a nyeremény várható értékét egy forgatás esetén!\nc)  Mennyi a valószínűsége annak, hogy három forgatással pontosan 6000 Ft-ot nyer a játékos? (Az egyes forgatások kimenetelei függetlenek egymástól.)'), TR('w', W(), 'szerencsekerék: 1000: 0,4; 2000: 0,1; 3000: 0,3; 4000: 0,2', 440)),
    ] },
    { kicker: '5. feladat', title: '5. megoldás: 2300 Ft és három eset', steps: [
      S('A b rész bemelegítés: 400 meg 200 meg 900 meg 800, az 2300 forint.', valasz('b) 1000·0,4 + 2000·0,1 + 3000·0,3 + 4000·0,2 = <b>2300 Ft</b>')),
      S('A c résznél gyűjtsük össze, hogyan lehet három forgatásból 6000! Az első: 2000 háromszor. Ez csak egyféle sorrend.', sor('blue', 'A', '2000 + 2000 + 2000:   0,1³ = 0,001')),
      S('A második: 1000, 2000 és 3000. Három különböző szám, 3 faktoriális, azaz 6 sorrend. Összesen 0,072.', sor('green', 'B', '1000 + 2000 + 3000:   3! · 0,4 · 0,1 · 0,3 = 0,072')),
      S('A harmadik: 4000 és kétszer 1000. A 4000 három helyen állhat. Ez 0,096.', sor('purple', 'C', '4000 + 1000 + 1000:   3 · 0,2 · 0,4² = 0,096')),
      S('A három eset kizárja egymást, összeadjuk: 0,169.', valasz('c) 0,001 + 0,072 + 0,096 = <b>0,169</b>')),
      S('A pontozás: a b rész 2 pont. A c-ben az A eset 1, a B és a C eset 2-2, az összeg 1 pont. A leggyakoribb hiba a sorrendek kihagyása.', pontok('b) 2 p      c) A: 1 p + B: 2 p + C: 2 p + összeg: 1 p')),
    ] },
    // 14–16
    { kicker: '6. feladat', title: 'Legyen igazságos a kerék!', steps: [
      KARTYA('A hatodik ugyanaz a kerék. Egy forgatás 2500 forint. A játék igazságos, ha a befizetett összeg megegyezik a nyeremény várható értékével. Hogyan kell módosítani az 1000 és a 2000 forintos nyeremény valószínűségét, hogy igazságos legyen? A másik kettő ne változzon!',
        6, 3, '2026. május · emelt, II. rész, 8. d)', 5, E16('Egy forgatáshoz 2500 Ft-ot kell befizetni. Egy játék igazságos, ha a befizetett összeg megegyezik a nyeremény várható értékével.\nd)  Hogyan kell módosítani az 1000 és a 2000 Ft-os nyereményösszegekhez tartozó valószínűségeket úgy, hogy ez a játék igazságos legyen? (A másik két valószínűség ne változzon.)'), TR('w', W(), 'szerencsekerék: 1000: 0,4; 2000: 0,1; 3000: 0,3; 4000: 0,2', 430)),
    ] },
    { kicker: '6. feladat', title: '6. megoldás: egy ismeretlen elég', steps: [
      S('A 3000 és a 4000 forint valószínűsége együtt 0,5, ez marad. A másik kettőre tehát 0,5 jut összesen.', OTLET('1 − 0,3 − 0,2 = 0,5 marad a két kisebb nyereményre')),
      S('Legyen az 1000 forint új valószínűsége p. Akkor a 2000-é 0,5 mínusz p.', sor('blue', '1', '1000 Ft: p,      2000 Ft: 0,5 − p')),
      S('Írjuk fel a várható értéket! 1000p, meg 2000-szer 0,5 mínusz p, meg az ismert két tag: 0,3-szer 3000 az 900, és 0,2-szer 4000 az 800.', sor('blue', 'E', 'E = 1000p + 2000(0,5 − p) + 900 + 800')),
      S('A játék akkor igazságos, ha ez éppen a befizetett 2500 forint.', kiemelt('blue', 'Igazságos játék', 'E = 2500 Ft')),
    ] },
    { kicker: '6. feladat', title: '6. megoldás: az egyenlet', steps: [
      S('A várható érték legyen 2500. Az ismert két tag együtt 1700, ezt mindkét oldalból kivonjuk: a jobb oldalon 800 marad. Aztán felbontjuk a zárójelet: 2000-szer 0,5 az 1000, és mínusz 2000p.', lev('1000p + 2000(0,5 − p)', '2500 − 1700', 'zárójelbontás'), lev('1000p + 1000 − 2000p', '800', 'összevonás')),
      S('Összevonva: 1000 mínusz 1000p egyenlő 800. Hozzáadunk 1000p-t, és kivonunk 800-at: 200 egyenlő 1000p.', lev('1000 − 1000p', '800', '+ 1000p'), lev('1000', '800 + 1000p', '− 800'), lev('200', '1000p', ': 1000')),
      S('Osztunk 1000-rel: p egyenlő 0,2.', lev('0,2', 'p')),
      S('Az 1000 forint valószínűsége 0,2, a 2000 forinté 0,3 legyen.', valasz('1000 Ft: <b>0,2</b>      2000 Ft: <b>0,3</b>')),
      S('Ellenőrzés: 200 meg 600 meg 900 meg 800, az 2500. Mind az öt lépés 1 pont.', ELL('200 + 600 + 900 + 800 = 2500 ✓'), pontok('jelölés, egyenlet, rendezés, p, 0,5 − p: 1-1 p')),
    ] },
    // 17–19
    { kicker: '7. feladat', title: 'Meddig húzunk?', steps: [
      KARTYA('A hetedik a legnehezebb hivatalos feladat. Egy dobozban 3 zöld és 3 piros golyó van. Visszatevés nélkül addig húzunk, amíg vagy a zöldek, vagy a pirosak közül mind a hármat kihúztuk. Mennyi a szükséges húzások számának várható értéke?',
        7, 3, '2025. május · emelt, II. rész, 8. c)', 7, 'Egy dobozban 3 zöld és 3 piros golyó van. A dobozból csukott szemmel, visszatevés nélkül addig húzunk egymás után golyókat, amíg vagy a zöld vagy a piros golyók közül kihúzzuk mind a hármat.\nHatározza meg a szükséges húzások számának várható értékét!', TR('u', U, 'doboz 3 zöld és 3 piros golyóval', 380)),
    ] },
    { kicker: '7. feladat', title: '7. megoldás: hány húzás lehet?', steps: [
      S('Legalább 3 húzás kell. És 5 húzás biztosan elég, mert 5 golyó között valamelyik színből már ott a három. X tehát 3, 4 vagy 5.', TR('u', U, 'doboz 3 zöld és 3 piros golyóval', 420), sor('blue', 'X', 'X lehet 3, 4 vagy 5')),
      S('3 húzás: a második és a harmadik golyó színe megegyezik az elsőével. Kétötödször egynegyed, az egytized.', sor('green', '3', `P(3) = ${P(2, 5)} · ${P(1, 4)} = ${P(1, 10)}`)),
      S('4 húzás, és a negyedik zöld: az első háromban két zöld és egy piros van. Ez 3 sorrend, és ugyanennyi van a pirossal. Összesen 6.', sor('green', '4', 'PZZZ, ZPZZ, ZZPZ   és   3 pirossal:   6 sorrend')),
      S('Egy ilyen sorrend valószínűsége egyhuszad. Hatszor ez háromtized.', telj(sor('green', '4', `${P('3 · 3 · 2 · 1', '6 · 5 · 4 · 3')} = ${P(1, 20)}      P(4) = 6 · ${P(1, 20)} = ${P(3, 10)}`))),
      S('5 húzás kell minden más esetben: 1 mínusz egytized mínusz háromtized, az háromötöd.', telj(sor('green', '5', `P(5) = 1 − ${P(1, 10)} − ${P(3, 10)} = ${P(3, 5)}`))),
    ] },
    { kicker: '7. feladat', title: '7. megoldás: a várható érték', steps: [
      S('Megvan az eloszlás: egytized, háromtized, háromötöd.', TR('e', F8, 'a húzások számának eloszlása: 3: 1/10, 4: 3/10, 5: 3/5; várható érték 4,5'), M('e', 'o0+e0', 'o1+e1', 'o2+e2'), sor('blue', '1', 'P(3) = 0,1      P(4) = 0,3      P(5) = 0,6')),
      S('3-szor 0,1, meg 4-szer 0,3, meg 5-ször 0,6. Ez 0,3 meg 1,2 meg 3, azaz 4,5.', M('e', 'E'), valasz('3 · 0,1 + 4 · 0,3 + 5 · 0,6 = <b>4,5</b>')),
      S('Az 5 húzást közvetlenül is ellenőrizheted: az első négy golyó között 2 zöld és 2 piros van. 3-szor 3 a 15-ből, az is háromötöd.', ELL(`${P('3 · 3', 15)} = ${P(3, 5)}`)),
      S('A pontozás: P három 1 pont, P négy 2 pont, P öt 2 pont, a várható érték 2 pont.', telj(pontok('P(3): 1 p   +   P(4): 2 p   +   P(5): 2 p   +   E: 2 p'))),
      S('Tipikus hiba, hogy 6 húzást is számolnak. Az ötödik golyó után azonban már biztosan vége!', telj(jegyzet('6 húzás sosem kell: 5 golyó közt mindig van 3 egyforma!'))),
    ] },
    // 20–21
    { kicker: '8. feladat', title: 'Érme a négyzetrácson', steps: [
      KARTYA('Most geometriai valószínűség! Egy 5 centiméter oldalú négyzetekből álló rácsra véletlenszerűen ledobunk egy 1 centiméter sugarú érmét. Mennyi a valószínűsége, hogy az érme egyetlen rácsvonalhoz sem ér hozzá?',
        8, 2, GY, null, 'Egy nagy lapot 5 cm oldalú négyzetekből álló rács borít. Véletlenszerűen ledobunk rá egy 1 cm sugarú érmét.\nMennyi a valószínűsége, hogy az érme egyetlen rácsvonalhoz sem ér hozzá?'),
    ] },
    { kicker: '8. feladat', title: '8. megoldás: figyeld a középpontot!', steps: [
      S('Az érme egész kör, de elég egyetlen pontját figyelni: a középpontját. Ez valamelyik 5-ször 5-ös négyzetbe esik.', TR('n', F9, '5 cm oldalú négyzet, benne egy 3 cm oldalú négyzet', 460), OTLET('az érme helyett figyeld a középpontját!')),
      S('Az összes lehetőség a négyzet területe, 25.', OSSZ('5 · 5 = 25 cm²')),
      S('Az érme akkor nem ér vonalhoz, ha a középpont minden oldaltól 1 centiméternél távolabb van. Ez egy belső, 3-szor 3-as négyzet.', M('n', 's', 'f'), KEDV('(5 − 2 · 1)² = 9 cm²')),
      S('9 a 25-ből 0,36.', valasz(`${P(9, 25)} = <b>0,36</b>`)),
      S('Tipikus hiba, hogy csak egyszer vonják le az 1 centimétert, és 4-szer 4-es négyzettel számolnak. Mindkét oldalon le kell vonni!', telj(jegyzet('Mindkét oldalról levonunk: 5 − 1 − 1 = 3, nem 4!'))),
    ] },
    // 22–23
    { kicker: '9. feladat', title: 'Az eltört pálca', steps: [
      KARTYA('A kilencedik egy igazi klasszikus. Egy 1 méter hosszú pálcát két véletlenszerűen választott pontban eltörünk. Mennyi a valószínűsége, hogy a három darabból háromszöget lehet összerakni?',
        9, 3, GY, null, 'Egy 1 méter hosszú pálcát két, egymástól függetlenül és véletlenszerűen választott pontban eltörünk.\nMennyi a valószínűsége, hogy a kapott három darabból háromszöget lehet összeállítani?'),
    ] },
    { kicker: '9. feladat', title: '9. megoldás: egy pont a négyzetben', steps: [
      S('Két véletlen szám, x és y 0 és 1 között: egy pont az egységnégyzetben.', TR('n', F10, 'egységnégyzet, benne két háromszög', 500), OSSZ('1 · 1 = 1')),
      S('Háromszög pontosan akkor lesz, ha mindegyik darab rövidebb fél méternél. Különben az egyik hosszabb vagy egyenlő, mint a másik kettő együtt.', OTLET('mindhárom darab < 0,5 m')),
      S('Ha x a kisebb, a darabok: x, y mínusz x és 1 mínusz y. Tehát x kisebb fél, y nagyobb fél, és a különbségük kisebb fél.', sor('blue', '1', 'ha x < y:   x < 0,5;   y > 0,5;   y − x < 0,5')),
      S('Ez egy derékszögű háromszög, fél hosszú befogókkal. Ha y a kisebb, ugyanezt kapjuk a másik oldalon.', M('n', 'a', 'b'), KEDV(`2 · ${P('0,5 · 0,5', 2)} = 0,25`)),
      S('A valószínűség egynegyed. Négy eltört pálcából átlagosan csak egy ad háromszöget.', telj(valasz(`P = <b>${P(1, 4)}</b>`))),
    ] },
    // 24
    { kicker: 'Házi kihívás', title: 'Házi kihívás 🏠', steps: [
      S('A házi kihívás! a) Két érmével dobsz. Két fejnél 800, egy fejnél 200 forintot kapsz, két írásnál te fizetsz x forintot. Mennyi x, ha a játék igazságos? b) Ketten 17 és 18 óra között érkeznek véletlenszerűen. Az egyik 10, a másik 20 percet vár. Mennyi a találkozás esélye?',
        telj({ t: 'feladat', n: 0, szint: 3, html: 'a)  Két érmével dobsz. Két fejnél 800 Ft-ot, egy fejnél 200 Ft-ot kapsz, két írásnál te fizetsz x forintot. Mennyi x, ha a játék igazságos?\nb)  Anna és Bence 17 és 18 óra között véletlenszerű időpontban érkezik a parkba. Anna 10 percet, Bence 20 percet vár a másikra. Mennyi a valószínűsége, hogy találkoznak?' })),
      S('Az eredményt itt látod, hogy ellenőrizni tudd magad. A megoldást írd le lépésről lépésre!', telj(jegyzet('Eredmény: a) x = 1200     b) 31/72 ≈ 0,431'))),
      S('Ha még gyakorolnál, a 2022. októberi emelt feladatsor 9. feladatának c része is egy sorsjegy várható nyereményét kérdezi.', sor('blue', '📚', 'További gyakorlásra: 2022. október, emelt 9. c)')),
    ] },
    // 25
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Várható értéknél először a teljes eloszlás kell, és a valószínűségek összege legyen 1.', sor('blue', '1', 'előbb az eloszlás, összeg = 1, utána E')),
      S('Igazságos játéknál a várható értékből egyenlet lesz.', sor('green', '2', 'igazságos játék ⟶ egyenlet a várható értékre')),
      S('Mindig nézd meg, mit kérdeznek: nyereményt, nyereséget vagy veszteséget!', sor('purple', '3', 'nyeremény, nyereség vagy veszteség?')),
      S('Geometriai valószínűségnél rajzolj, és a területeket hasonlítsd össze!', sor('amber', '4', 'két véletlen szám ⟶ pont a négyzetben ⟶ terület')),
      S('A hét hivatalos feladatból 37 pontot gyűjtöttünk. Ügyes voltál, a következő videóban találkozunk!', eredmeny('37 hivatalos pont – szép munka! 💪')),
    ] },
  ],
};
