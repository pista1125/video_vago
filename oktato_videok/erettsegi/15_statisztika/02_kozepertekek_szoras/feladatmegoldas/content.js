// Érettségi · 15. Statisztika · 15.2 Középértékek és szóródás · FELADATMEGOLDÁS (középszint)
// Nyolc hivatalos (OH) feladat, 46 pont: 2020. máj. 7. (3), 2021. máj. 6. (4), 2020. okt. 11. (3), 2022. máj. 14. b), c) (5 + 4), 2021. okt. 15. a), b) (6 + 3),
// 2026. máj. 6. (4), 2024. máj. 15. c) (4), 2026. okt. 15. a), b) (3 + 7) – a pontozás a javítási-értékelési útmutatókból; házi kihívás, a kimaradók egy „További gyakorlásra” dián.
// Már más videóban szerepel: 2023. okt. 16. a) – 6.1, 2026. máj. 16. b) – 3.4; a 2022. máj. 14. a) – 15.1.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 24. Ábrák: ../abrak152.js és ../../diagram.js.
const { sor, jegyzet, eredmeny, valasz, igaz, hamis, pontok, tort, cs, D, telj, S, KARTYA, TR, SZ, M, ELL, OTLET, MIT, KEZD, lev } = require('../../kozos15');
const { sorK, szorT, halmozott, atul, atulMozg } = require('../abrak152');
const gy = (s) => `√${s}`;

const KOR = [['14 év', 14], ['15 év', 18], ['16 év', 21], ['17 év', 23], ['18 év', 10], ['19 év', 8], ['20 év', 6]];
const F1 = (R) => D.kor({ adatok: KOR.map(([nev, ertek]) => ({ nev, ertek })), R, m: 30 });
const T2 = D.tabla([['órabér (Ft)', 1000, 1200, 1500, 1600], ['állások száma (db)', 9, 4, 5, 7]], { szel: [300, 120, 120, 120, 120] });
const F2 = halmozott('órabér', [1000, 1200, 1500, 1600], [9, 4, 5, 7], { dbnev: 'db', s: 100, elso: 170 });
const F3 = szorT([38, 30, 26, 26], { s: 100, elso: 160 });
const F4 = (W) => D.oszlop({ cimkek: ['12.A', '12.B', '12.C', '12.D'], sorozatok: [{ nev: 'fiúk', ertekek: [18, 24, 18, 12], szin: 'blue' }, { nev: 'lányok', ertekek: [14, 6, 17, 15], szin: 'amber' }], max: 25, lepes: 5, W, r: ['e'] });
const F4t = szorT([14, 6, 17, 15], { s: 100, elso: 160, nev: 'lányok' });
const F5 = D.adatsor([1, 1, 4, 4, 4], { r: ['a'], s: 90 });
const P = [5, 5, 5, 3], Q = [1, 2, 3, 2], FF = atul(P, Q, '9.A', '9.B');
const DO6 = [42, 58, 70, 78, 96], F6 = (r, W) => D.doboz({ min: 40, max: 100, lepes: 10, dobozok: [{ adat: DO6 }], r, W });
const F7 = (W) => D.doboz({ min: 1000, max: 8000, lepes: W > 600 ? 1000 : 2000, x: 'Ft', dobozok: [{ adat: [1500, 2000, 3500, 4000, 7000] }], felirat: false, W, m: 30 });
const L8 = [38, 41, 45, 49, 56, 60, 60, 67, 71, 77, 81, 81, 81, 84, 86, 88, 92, 96];
const F8 = D.adatsor(L8, { r: ['a8', 'a12', 'a17'], s: 72, m: 34 });
const F8d = D.doboz({ min: 30, max: 100, lepes: 10, x: 'pont', dobozok: [{ adat: [38, 56, 74, 84, 96] }], r: true, W: 700 });
const T8 = D.tabla([['minimum', 38], ['alsó kvartilis', 56], ['medián', 74], ['felső kvartilis', 84], ['maximum', 96]], { szel: [260, 120], mag: 56, r: ['c1_1', 'c3_1', 'c4_1'] });

module.exports = {
  id: 'erettsegi_15_2_kozepertekek_szoras_feladatmegoldas',
  course: 'Érettségi · 15. Statisztika',
  lesson: 'Középértékek és szóródás – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Átlag, medián, szórás, dobozdiagram: nyolc igazi érettségi feladat jön, összesen 46 pontért.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy diák átiratkozik a 9.A-ból a 9.B-be. Az igazgató másnap azt mondja: ettől mindkét osztály átlaga nőtt!',
      show: [{ t: 'emojik', e: ['🏫', '🎒'], at: 0.1 }, { t: 'iras', text: '9.A átlaga ↑   és   9.B átlaga ↑', at: 0.6 }] },
    { say: 'Lehetséges ez? Hiszen egyetlen jegy sem változott meg! A választ az ötödik feladat után kapod meg.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Lesz átlag és medián táblázatból, szórás, hiányzó adatok, és dobozdiagram is. Ha megjelenik a szünet jele, állítsd meg a videót, és oldd meg egyedül!',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [{ html: 'Átlag, medián, módusz', szo: 'medián' }, { html: 'Szórás', szo: 'szórás' }, { html: 'Hiányzó adatok', szo: 'hiányzó' }, { html: 'Dobozdiagram', szo: 'dobozdiagram' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · 15. Statisztika · 15.2', title: 'Középértékek és szóródás – érettségi feladatok', steps: [] },
    // 2–3
    { kicker: '1. feladat', title: 'Hány évesek a diákok?', steps: [
      KARTYA('Az első feladat 2020 májusából való, 3 pontért. Egy gimnázium diákjainak életkorát látod kördiagramon: 14 éves 14 százalék, 15 éves 18, 16 éves 21, 17 éves 23, 18 éves 10, 19 éves 8, 20 éves 6 százalék. Mennyi az életkorok terjedelme, módusza és mediánja?',
        1, 1, '2020. május · I. rész, 7.', 3, 'Egy több száz fős gimnázium diákjai életkorának eloszlását mutatja az alábbi kördiagram. Állapítsa meg a diákok életkorának terjedelmét, móduszát és mediánját!', TR('k', F1(150), 'kördiagram: 14 év 14%, 15 év 18%, 16 év 21%, 17 év 23%, 18 év 10%, 19 év 8%, 20 év 6%')),
    ] },
    { kicker: '1. feladat', title: '1. megoldás: százalékból medián', steps: [
      S('Az adatok az életkorok, nem a százalékok! A legidősebb 20, a legfiatalabb 14 éves, a terjedelem 6 év.', TR('k', F1(170), 'kördiagram az életkorokról'), sor('blue', '1', 'terjedelem: 20 − 14 = 6 év')),
      S('A módusz a leggyakoribb életkor. A legnagyobb cikk 23 százalék, ez a 17 éveseké.', cs('k', { szin: [['c3', 'sarga']] }), sor('purple', '2', 'módusz: 17 év (23%)')),
      S('A mediánhoz a sor felét, az 50 százalékot keressük. 14 meg 18, az 32 százalék: a 15 évesekkel még nem érjük el.', sor('amber', '3', '14% + 18% = 32% < 50%')),
      S('A 16 évesekkel együtt már 53 százalék. Az 50 százalék tehát a 16 éveseknél van.', valasz('32% + 21% = 53%   ⟶   medián: <b>16 év</b>')),
      S('Három válasz, három pont. Tipikus hiba: a módusznál 23-at írnak, a mediánnál pedig a 14 és a 20 közepét, 17-et.', telj(pontok('terjedelem: 1 + módusz: 1 + medián: 1')), telj(jegyzet('módusz = 23? Az a százalék, nem az életkor!'))),
    ] },
    // 4–5
    { kicker: '2. feladat', title: 'Diákmunka órabére', steps: [
      KARTYA('A második 2021 májusából, 4 pontért. Egy cég 25 diákmunkát hirdetett meg. 9 állásnál 1000 forint az órabér, 4-nél 1200, 5-nél 1500, 7-nél 1600. Add meg az órabérek terjedelmét, móduszát, mediánját és átlagát!',
        2, 1, '2021. május · I. rész, 6. feladat', 4, 'Egy diákmunka-közvetítéssel foglalkozó cég 25 állást hirdetett meg. Az állások órabérét és ezek gyakoriságát az alábbi táblázat tartalmazza.\nAdja meg a hirdetésekben szereplő órabérek terjedelmét, móduszát, mediánját és átlagát!', SZ('t', T2, 'órabér: 1000, 1200, 1500, 1600 Ft; állások: 9, 4, 5, 7')),
    ] },
    { kicker: '2. feladat', title: '2. megoldás: négy mutató egy táblázatból', steps: [
      S('Terjedelem: 1600 mínusz 1000, az 600 forint. Módusz: a legtöbb állás, 9 darab, 1000 forintos.', TR('t', F2, 'órabérek gyakorisága és halmozott gyakorisága'), sor('blue', '1', 'terjedelem: 600 Ft      módusz: 1000 Ft')),
      S('A medián: 25 adat közepe a tizenharmadik. Számoljunk halmozva! 9, aztán 13.', M('t', 'c2_0', 'c2_1', 'c2_2', 'c2_3', 'c2_4'), sor('purple', '2', '25 adat   ⟶   a 13. a középső')),
      S('A tizenharmadik pont az utolsó 1200 forintos. A medián 1200 forint.', cs('t', { szin: [['h0_2+h2_2', 'sarga']] }), sor('purple', '3', 'a 10.–13. adat 1200   ⟶   medián: 1200 Ft')),
      S('Az átlag súlyozott: 9-szer 1000, meg 4-szer 1200, meg 5-ször 1500, meg 7-szer 1600, az 32 500. Osztva 25-tel: 1300 forint.', sor('green', '4', `${tort('9000 + 4800 + 7500 + 11 200', 25)} = 1300 Ft`)),
      S('Ha 1325 jött ki, akkor a négy órabért átlagoltad a darabszámok nélkül. Ha a mediánra 1350-et kaptál, akkor a táblázat két középső számát.', telj(valasz('<b>600 Ft,   1000 Ft,   1200 Ft,   1300 Ft</b>')), telj(pontok('mind a négy válasz 1–1 pont'))),
    ] },
    // 6–7
    { kicker: '3. feladat', title: 'Hány perc az út?', steps: [
      KARTYA('A harmadik 2020 októberéből, 3 pontért. Négy osztálytárs megmérte, hány perc alatt ér be az iskolába: 38, 30, 26, 26. Számítsd ki az időtartamok átlagát és szórását!',
        3, 1, '2020. október · I. rész, 11. feladat', 3, 'Négy osztálytárs megmérte, hogy hány perc alatt érnek be kedden reggel az iskolába.\nA kapott adatok: 38, 30, 26, 26.\nSzámítsa ki az időtartamok átlagát és szórását!'),
    ] },
    { kicker: '3. feladat', title: '3. megoldás: a szórás menete', steps: [
      S('Az átlag: az összeg 120, osztva 4-gyel, az 30 perc.', TR('t', F3, 'szórástáblázat: 38, 30, 26, 26'), sor('blue', '1', '120 : 4 = 30 perc')),
      S('Az eltérések: plusz 8, 0, mínusz 4, mínusz 4. Az összegük 0, ez jó ellenőrzés.', M('t', sorK(1, 0, 4)), sor('purple', '2', '+8, 0, −4, −4   (összeg: 0 ✓)')),
      S('A négyzetek: 64, 0, 16, 16, együtt 96. Osztva 4-gyel 24.', M('t', sorK(2, 0, 4)), sor('purple', '3', '96 : 4 = 24')),
      S('Gyököt vonunk: a szórás körülbelül 4,9 perc.', valasz(`átlag: <b>30</b>      szórás: ${gy('24')} ≈ <b>4,9</b> perc`)),
      S('Ha 5,66 jött ki, a gépen a másik gombot nyomtad meg, azt, amelyik 3-mal oszt. Ha 24, akkor lemaradt a gyökvonás.', telj(pontok('átlag: 1 + szórás: 2')), telj(jegyzet('5,66? A gép 3-mal osztott. A σ gomb kell!'))),
    ] },
    // 8–10
    { kicker: '4. feladat', title: 'Lányok négy osztályban', steps: [
      KARTYA('A negyedik 2022 májusából, 5 plusz 4 pont. A diagram a fiúk és a lányok számát mutatja négy osztályban. b) Add meg a lányok létszámát, a négy adat terjedelmét, átlagát és szórását! c) A 12.B-ben a lányok átlaga 4,5, az egész osztályé 4,1. Mennyi a fiúk átlaga?',
        4, 2, '2022. május · II. 14. b), c)', '5 + 4', 'A diagram a fiúk és a lányok számát mutatja.\nb) Töltse ki a táblázatot a lányok létszámával, majd határozza meg a 4 adat terjedelmét, átlagát és szórását!\nA 12.B-ben a lányok matematikajegyeinek átlaga 4,5, az egész osztályé pedig 4,1 volt.\nc) Mennyi volt a 12.B-ben a fiúk átlaga?', TR('o', F4(500), 'oszlopdiagram: fiúk 18, 24, 18, 12; lányok 14, 6, 17, 15')),
    ] },
    { kicker: '4. feladat', title: '4. megoldás: b) rész', steps: [
      S('Leolvassuk a lányokat: 14, 6, 17, 15. A terjedelem 17 mínusz 6, vagyis 11.', TR('t', F4t, 'szórástáblázat: 14, 6, 17, 15'), sor('blue', '1', '17 − 6 = 11')),
      S('Az összeg 52, az átlag 13.', sor('purple', '2', '52 : 4 = 13')),
      S('Az eltérések 1, mínusz 7, 4 és 2. A négyzetek 1, 49, 16, 4, együtt 70.', M('t', sorK(1, 0, 4), sorK(2, 0, 4)), sor('purple', '3', '1 + 49 + 16 + 4 = 70')),
      S('70 osztva 4-gyel 17,5, a gyöke körülbelül 4,18.', valasz(`terjedelem <b>11</b>, átlag <b>13</b>, szórás ${gy('17,5')} ≈ <b>4,18</b>`)),
      S('Nézd meg, mennyit számít egyetlen adat! A 6-os négyzetes eltérése 49, a többi háromé együtt csak 21.', telj(pontok('táblázat: 1 + terjedelem: 1 + átlag: 1 + szórás: 2'))),
    ] },
    { kicker: '4. feladat', title: '4. megoldás: c) rész, a fiúk átlaga', steps: [
      S('A 12.B-ben 24 fiú és 6 lány van, összesen 30-an. Átlagból összeget csinálunk!', TR('o', F4(560), 'oszlopdiagram a négy osztályról'), M('o', 'e0_1+e1_1'), OTLET('összeg = átlag · létszám')),
      S('Az egész osztály jegyeinek összege 30-szor 4,1, az 123.', sor('blue', '1', 'osztály: 30 · 4,1 = 123')),
      S('A lányoké 6-szor 4,5, az 27. Ha a fiúk átlaga x, akkor a 24 fiú jegyeinek összege 24x. A kettő együtt az osztály összege: 27 plusz 24x egyenlő 123.', sor('purple', '2', 'lányok: 6 · 4,5 = 27      fiúk: 24 · x'), lev('27 + 24x', '123', '− 27')),
      S('Kivonunk 27-et: 24x egyenlő 96. Osztunk 24-gyel: x egyenlő 4. A fiúk átlaga pontosan 4.', lev('24x', '96', ': 24'), lev('x', '4'), valasz('a fiúk átlaga <b>4</b>')),
      S('Tipikus hiba: azt mondják, a 4,1 középen van, tehát a fiúké 3,7. De négyszer annyi fiú van, mint lány, ezért az osztályátlag közelebb áll a fiúkéhoz!', telj(jegyzet('3,7? Az csak ugyanannyi fiúnál és lánynál lenne igaz!')), telj(pontok('négy lépés, 1–1 pont'))),
    ] },
    // 11–13
    { kicker: '5. feladat', title: 'János titokzatos jegyei', steps: [
      KARTYA('Az ötödik 2021 októberéből, 6 plusz 3 pont. Dávidnak három 3-asa és két 5-öse van angolból. Jánosnak is öt jegye van: a mediánja 1-gyel nagyobb, az átlaga viszont 1-gyel kisebb, mint Dávidé. a) Mik János jegyei? b) Eszter az első félévben 9 jegyet szerzett, 3-as átlaggal, a másodikban 6 jegyet, 4,5-es átlaggal. Mennyi az egész évi átlaga?',
        5, 3, '2021. október · II. rész, 15. a), b)', '6 + 3', 'Dávidnak három darab 3-as és két darab 5-ös érdemjegye van angolból. Jánosnak is öt jegye van angolból. Az ő jegyeinek mediánja 1-gyel nagyobb, mint Dávid jegyeinek mediánja, az átlaga viszont 1-gyel kisebb Dávid jegyeinek átlagánál.\na) Határozza meg János angoljegyeit! (A jegyek egész számok.)\nEszter az első félévben 9 jegyet szerzett, ezek átlaga pontosan 3. A második félévben 6 jegyet szerzett, ezek átlaga pontosan 4,5.\nb) Mennyi Eszter egész évben szerzett jegyeinek az átlaga?'),
    ] },
    { kicker: '5. feladat', title: '5. megoldás: a) rész, nyomozás', steps: [
      S('Dávid jegyei: 3, 3, 3, 5, 5. A medián 3, az átlag 19 osztva 5-tel, vagyis 3,8. Jánosnál tehát a medián 4, az átlag 2,8.', sor('blue', '1', 'Dávid: 3 és 3,8   ⟶   János: medián 4, átlag 2,8')),
      S('Rajzoljunk öt üres helyet! A középső jegy a medián, tehát 4-es.', SZ('a', F5, 'öt számkártya: 1, 1, 4, 4, 4'), M('a', 'a2')),
      S('János jegyeinek összege 5-ször 2,8, az 14. A 4-es nélkül marad 10 a másik négyre. A két nagyobb jegy legalább 4-es, az együtt legalább 8.', sor('purple', '2', '5 · 2,8 = 14      14 − 4 = 10')),
      S('A két kisebb jegy legalább 1 meg 1, vagyis 2. A 8 meg a 2 pontosan 10: nincs mozgástér! Minden jegy a lehető legkisebb.', M('a', 'a3+a4', 'a0+a1'), sor('green', '3', '4 + 4 + 1 + 1 = 10   ⟶   csak így lehet')),
      S('János jegyei: 1, 1, 4, 4, 4. Az indoklás itt 2 pont, ezért írd le azt is, miért nincs más megoldás!', valasz('<b>1, 1, 4, 4, 4</b>'), pontok('Dávid: 2 + János mutatói: 1 + a két négyes: 2 + a két egyes: 1')),
    ] },
    { kicker: '5. feladat', title: '5. megoldás: b) rész, két félév', steps: [
      S('Csábító azt mondani, hogy a 3 és a 4,5 közepe 3,75. De az első félévben több jegy volt!', sor('red', '✗', '(3 + 4,5) : 2 = 3,75')),
      S('Megint összegekkel dolgozunk. Az első félév: 9-szer 3, az 27.', sor('blue', '1', '9 · 3 = 27')),
      S('A második: 6-szor 4,5, az is 27. Az egész évi összeg 54.', sor('purple', '2', '6 · 4,5 = 27      27 + 27 = 54')),
      S('Összesen 15 jegye van. 54 osztva 15-tel, az 3,6.', valasz(`${tort(54, 15)} = <b>3,6</b>`)),
      S('Hihető? Igen: a 3 és a 4,5 között van, de közelebb a 3-hoz, mert onnan több jegy jött.', MIT('a több jegy felé húz: 3,6 < 3,75'), pontok('összeg: 1 + 15 jegy: 1 + 3,6: 1')),
    ] },
    // 14
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: mindkét átlag nő', steps: [
      S('És itt a videó eleji kérdés! Legyen a kis 9.A-ban négy diák, a jegyeik 5, 5, 5, 3. A 9.B-ben 1, 2, 3, 2.', TR('w', FF, 'két osztály jegykártyái: 5, 5, 5, 3 és 1, 2, 3, 2'), sor('blue', '1', '9.A: 18 : 4 = 4,5      9.B: 8 : 4 = 2')),
      S('Most a hármas átmegy a 9.B-be. Figyeld, mi történik!', cs('w', { mozgat: atulMozg(P, Q, 3) }), sor('amber', '2', 'a 3-as átmegy a B-be')),
      S('A 9.A-ban három ötös maradt: az átlag 5. A 9.B-ben 11 az összeg, öt diákkal: 2,2.', sor('purple', '3', '9.A: 15 : 3 = 5 ↑      9.B: 11 : 5 = 2,2 ↑')),
      S('Mindkettő nőtt! Mert a hármas az A-ban átlag alatti volt, a B-ben viszont átlag fölötti.', valasz('<b>lehetséges</b>, ha 9.B átlaga < a jegy < 9.A átlaga')),
      S('Közben persze senki sem tanult jobban: a nyolc jegy összege ugyanúgy 26. Az átlag változása tehát nem mindig jelent igazi javulást!', telj(jegyzet('A nyolc jegy átlaga közben nem változott: 26 : 8 = 3,25'))),
    ] },
    // 15–16
    { kicker: '6. feladat', title: 'Dobozdiagram leolvasása', steps: [
      KARTYA('A hatodik 2026 májusából, 4 pontért. Egy osztály matematikaérettségi eredményeiről készült ez a dobozdiagram. Add meg az eredmények maximumát, mediánját, alsó kvartilisét és terjedelmét!',
        6, 1, '2026. május · I. rész, 6.', 4, 'Egy végzős osztály diákjainak matematikaérettségi eredményeiről készült a dobozdiagram.\nA diagram alapján adja meg a diákok eredményeinek maximumát, mediánját, alsó kvartilisét és terjedelmét!', TR('d', F6(['d0_f'], 580), 'dobozdiagram 40 és 100 között: 42, 58, 70, 78, 96')),
    ] },
    { kicker: '6. feladat', title: '6. megoldás: négy leolvasás', steps: [
      S('Először a rács: a vizsgalapon két beosztás között öt kis kocka van, tehát egy kocka 2 pontot ér.', TR('d', F6(['d0_f'], 660), 'dobozdiagram'), sor('amber', '1', '10 pont = 5 kocka   ⟶   1 kocka = 2 pont')),
      S('A maximum a jobb szélső vonal: 96. A medián a dobozban lévő vonal: 70.', M('d', 'd0_f4', 'd0_f2'), sor('blue', '2', 'maximum: 96      medián: 70')),
      S('Az alsó kvartilis a doboz bal széle: 58.', M('d', 'd0_f1'), sor('purple', '3', 'alsó kvartilis: 58')),
      S('A terjedelemhez a minimum is kell, az 42. 96 mínusz 42, az 54.', M('d', 'd0_f0', 'd0_te'), sor('green', '4', 'terjedelem: 96 − 42 = 54')),
      S('Tipikus hiba: a terjedelemnek a doboz hosszát veszik, az itt 20 lenne. De a terjedelem a két legszélső vonal távolsága!', telj(valasz('<b>96,   70,   58,   54</b>')), telj(jegyzet('78 − 58 = 20? Az csak a doboz hossza!'))),
    ] },
    // 17–18
    { kicker: '7. feladat', title: 'Mit árul el a sodrófa?', steps: [
      KARTYA('A hetedik 2024 májusából, 4 pontért. Egy étteremben összesítették, mennyit fizettek az asztaloknál üdítőre. Négy állítás van: a terjedelem 7000 forint. Az átlag 3500 forint. A kifizetések körülbelül 25 százaléka legalább 4000 forint. Volt olyan asztal, ahol 2500 forintot fizettek. Melyik igaz, melyik hamis, és melyiket nem lehet eldönteni?',
        7, 2, '2024. május · II. 15. c)', 4, 'Az étterem vezetője összesítette, mennyit fizettek a vendégek az üdítőitalokért. Igaz, hamis, vagy nem lehet eldönteni?\n• Az adatok terjedelme 7000 Ft.\n• A kifizetett összegek átlaga 3500 Ft.\n• Az összegek kb. 25%-a legalább 4000 Ft volt.\n• Volt olyan asztal, ahol 2500 Ft-ot fizettek.', TR('d', F7(540), 'dobozdiagram: 1500, 2000, 3500, 4000, 7000 Ft')),
    ] },
    { kicker: '7. feladat', title: '7. megoldás: amit nem lehet eldönteni', steps: [
      S('Olvassuk le az öt számot: 1500, 2000, 3500, 4000, 7000.', TR('d', F7(680), 'dobozdiagram'), sor('blue', '1', '1500,   2000,   3500,   4000,   7000')),
      S('A terjedelem 7000 mínusz 1500, vagyis 5500. A 7000 csak a maximum. Az első állítás hamis.', hamis('a terjedelem 7000 Ft')),
      S('A 3500 a medián! Az átlagról a diagram nem árul el semmit, ez tehát nem dönthető el.', sor('amber', '?', 'az átlag 3500 Ft', 'Nem dönthető el')),
      S('A felső kvartilis 4000, efölött van az adatok felső negyede. Ez igaz.', igaz('kb. 25% legalább 4000 Ft')),
      S('A 2500 a két szélső érték között van, de hogy pont ennyit fizetett-e valaki, azt nem tudjuk. Ez sem dönthető el.', sor('amber', '?', 'volt 2500 Ft-os asztal', 'Nem dönthető el')),
      S('Négy állítás, négy pont. Dobozdiagramon csak az öt nevezetes számban lehetsz biztos!', telj(pontok('mind a négy válasz 1–1 pont'))),
    ] },
    // 19–21
    { kicker: '8. feladat', title: 'Kihagyott pontszámok', steps: [
      KARTYA('A nyolcadik egészen friss, 2026 októberéből, 3 plusz 7 pont. a) A 12.a-ban 25-en írtak történelem-próbaérettségit, 74 pontos átlaggal, a 12.b-ben 15-en, 66 pontossal. Mennyi a 40 diák átlaga? b) Egy 18 elemű, rendezett sorból három pontszám hiányzik. A terjedelem 58, a medián 74, az egyetlen módusz 81. Add meg a hiányzó számokat és a kvartiliseket, és rajzolj dobozdiagramot!',
        8, 3, '2026. október · II. rész, 15. a), b)', '3 + 7', 'A 12.a-ban 25, a 12.b-ben 15 fő írt történelem-próbaérettségit; az átlag 74, illetve 66 pont lett.\na) Hány pont lett a 40 diák átlageredménye?\n18 matematika-próbaérettségi pontszámai nagyság szerint, három kihagyott adattal:\n38, 41, 45, 49, 56, 60, 60, 67, ___, 77, 81, 81, ___, 84, 86, 88, 92, ___\nA terjedelem 58, a medián 74, az egyetlen módusz 81.\nb) Adja meg a hiányzó pontszámokat, a kvartiliseket, és készítsen dobozdiagramot!'),
    ] },
    { kicker: '8. feladat', title: '8. megoldás: a) és a hiányzó számok', steps: [
      S('a) Összegekkel: 25-ször 74, meg 15-ször 66, az 2840. Osztva 40-nel: 71 pont. Nem 70, mert a 12.a-ban többen vannak.', sor('blue', 'a', `${tort('25 · 74 + 15 · 66', 40)} = ${tort(2840, 40)} = 71 pont`)),
      S('b) Itt a 18 szám, három lyukkal. A legkönnyebb az utolsó, jelöljük z-vel! A terjedelem 58, tehát z mínusz 38 egyenlő 58. Hozzáadunk 38-at: z egyenlő 96.', SZ('a', F8, 'a 18 rendezett pontszám'), M('a', 'a17'), lev('z − 38', '58', '+ 38'), lev('z', '96')),
      S('18 adatnál a kilencedik és a tizedik átlaga a medián. A hiányzó kilencedik legyen x: x meg 77, osztva 2-vel, egyenlő 74. Szorzunk 2-vel: x plusz 77 egyenlő 148. Kivonunk 77-et: x egyenlő 71.', M('a', 'a8', 'med'), lev(tort('x + 77', 2), '74', '· 2', { uj: true }), lev('x + 77', '148', '− 77'), lev('x', '71')),
      S('A tizenharmadik 81 és 84 közé esik. Eddig két 60-as és két 81-es van. Hogy a 81 legyen az egyetlen módusz, ide is 81 kell!', M('a', 'a12'), sor('green', 'b', 'két 60-as, két 81-es   ⟶   kell egy harmadik 81')),
      S('A hiányzó pontszámok tehát 71, 81 és 96.', valasz('a) <b>71 pont</b>      b) <b>71, 81, 96</b>')),
    ] },
    { kicker: '8. feladat', title: '8. megoldás: a dobozdiagram', steps: [
      S('Az alsó fél az első kilenc adat. Ennek a közepe az ötödik: 56.', telj(SZ('a', D.adatsor(L8, { s: 72, m: 34 }), 'a 18 rendezett pontszám')), M('a', 'also', 'q1')),
      S('A felső fél az utolsó kilenc, a közepe a tizennegyedik adat: 84.', M('a', 'felso', 'q3')),
      S('Megvan az öt szám: 38, 56, 74, 84, 96. Rajzoljuk meg! Először a doboz 56-tól 84-ig, benne a medián 74-nél.', TR('d', F8d, 'dobozdiagram: 38, 56, 74, 84, 96'), M('d', 'd0_t+d0_f1+d0_f3', 'd0_m+d0_f2'), sor('purple', '1', 'doboz: 56-tól 84-ig')),
      S('Aztán a két szár a minimumig és a maximumig.', M('d', 'd0_b+d0_f0+d0_f4'), sor('purple', '2', 'szárak: 38-ig és 96-ig')),
      S('A diagram 2 pontot ér. Vonalzóval dolgozz, és nézd meg a beosztást, mielőtt rajzolsz!', pontok('a) 3   b) hiányzó számok: 3 + kvartilisek: 2 + ábra: 2')),
    ] },
    // 22
    { kicker: 'További gyakorlásra', title: 'Ezeket is próbáld ki!', steps: [
      S('Kevés téma van, amiből ennyi hivatalos feladatot találsz. Ezeket oldd meg egyedül! Szórás: négy rövid feladat, az utolsóban gyakorisággal.', sor('blue', 'σ', '2020. máj. 14. b),   2022. okt. 11.,   2024. máj. 11.,   2024. okt. 10.')),
      S('Átlag, medián, módusz és terjedelem, a 2020 októberiben osztályközepekkel.', sor('green', '⌀', '2020. okt. 18. d),   2023. máj. 16. b), c),   2023. okt. 6.,   2025. máj. 4.')),
      S('Súlyozott átlag százalékokból: 2021 májusa.', sor('purple', '⚖️', '2021. máj. 17. c)')),
      S('Dobozdiagram készítése adatsorból, illetve gyakorisági táblázatból.', sor('amber', '▭', '2024. okt. 17. c), d),   2025. máj. 8.')),
      S('A feladatlapok és a megoldások a DiákZónán is megvannak. Hetente egy-kettő, és ez a téma biztos pont lesz!', eredmeny('Heti két rövid feladat = biztos pontok')),
    ] },
    // 23
    { kicker: 'Házi kihívás', title: 'Házi kihívás 🏠', steps: [
      S('A házi kihívás! Hat pozitív egész szám átlaga 8, mediánja 8,5, egyetlen módusza 9, a terjedelme 8. a) Melyik ez a hat szám? b) Mennyi a szórásuk?',
        telj({ t: 'feladat', n: 0, szint: 3, html: 'Hat pozitív egész szám átlaga 8, mediánja 8,5, egyetlen módusza 9, terjedelme 8.\na)  Melyik ez a hat szám?\nb)  Mennyi a hat szám szórása?' })),
      S('Segítség: rajzolj hat üres helyet! A két középső összege 17, és kell legalább két 9-es. Az eredményt itt látod, de előbb próbáld meg egyedül!', telj(OTLET('a két középső szám: 8 és 9')), telj(jegyzet(`Eredmény: a) 4, 6, 8, 9, 9, 12      b) ${gy('(19 : 3)')} ≈ 2,52`))),
    ] },
    // 24
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Átlagos feladatnál az összeggel számolj: átlagszor darabszám.', sor('blue', '1', 'összevont vagy hiányzó átlag ⟶ számolj összegekkel!')),
      S('A mediánt a rendezett sorban keresd, táblázatnál halmozott darabszámmal.', sor('green', '2', 'medián: rendezett sor vagy halmozott darabszám')),
      S('Szórásnál írd le az átlagot, és a gépen a szigma gombot használd!', sor('purple', '3', 'szórás: a σ gomb, a végén gyök')),
      S('Dobozdiagramról öt számot tudsz, az átlagot nem.', sor('amber', '4', 'dobozdiagram: öt szám, átlag nincs')),
      S('Szuper munkát végeztél! A következő témában kiderül, hogyan lehet a statisztikával becsapni valakit. Szia!', eredmeny('Rendezd, összegezd, ellenőrizd! 💪')),
    ] },
  ],
};
