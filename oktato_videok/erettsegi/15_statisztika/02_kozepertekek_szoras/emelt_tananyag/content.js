// Érettségi · 15. Statisztika · 15.2 Középértékek és szóródás · EMELT TANANYAG
// Kvartilisek, dobozdiagram készítése, kiugró érték, a mutatók változása eltoláskor és szorzáskor, a szórásnégyzet gyorsított képlete,
// összevont átlag és szórás, osztályközepek, hiányzó adatok a szórásból. Hivatalos feladat nincs benne (azok: ../emelt_feladatmegoldas).
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak152.js és ../../diagram.js. Minden adat kitalált.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, tort, cs, SZUNET, D, telj, S, TR, SZ, M, ELL, OTLET, MIT } = require('../../kozos15');
const { sorK, transzf } = require('../abrak152');

const F3a = D.adatsor([3, 5, 6, 8, 9, 11, 14], { rendezve: true }), F3b = D.adatsor([2, 4, 5, 7, 9, 10, 12, 15], { rendezve: true });
const F3 = D.egyben([D.elotag(F3a, 'p_'), D.elotag(F3b, 's_').replace(/^(<svg[^>]*>)/, '$1<g data-k="paros" data-r="">').replace(/<\/svg>$/, '</g></svg>')]);
const A4 = [13, 20, 8, 17, 4, 14, 10, 24, 7, 19, 11, 16];
const F4 = D.adatsor(A4), F4d = D.doboz({ min: 0, max: 25, lepes: 5, W: 900, dobozok: [{ adat: [4, 9, 13.5, 18, 24] }], r: true });
const A5 = [10, 11, 12, 12, 13, 14, 15, 16, 30];
const F5 = D.doboz({ min: 5, max: 35, lepes: 5, W: 660, dobozok: [{ adat: [10, 11.5, 13, 15.5, 16], kiugro: [30] }], felirat: false, r: ['d0_k'] });
const F6 = D.tabla([['', '30 nélkül', '30-cal'], ['átlag', '12,9', '14,8'], ['medián', '12,5', '13'], ['terjedelem', 6, 20], ['szórás', '1,9', '5,7']], { fej: 'mind', szel: [190, 170, 150], r: ['c1_', 'c2_', 'c3_', 'c4_'] });
const F7 = transzf([1, 4, 4, 5, 5, 6, 7, 8], 2, 3, 18), F7a = F7.replace(/540/g, '356');
const F9 = D.tabla([['ezer Ft', 'A', 'B', 'C', 'D', 'átlag', 'szórás'], ['most', 250, 300, 350, 700, 400, '176,8'], ['+40 ezer', 290, 340, 390, 740, 440, '176,8'], ['+10%', 275, 330, 385, 770, 440, '194,5']], { fej: 'mind', szel: [180, 110, 110, 110, 110, 130, 140], r: ['c2_', 'c3_'] });
const F11 = D.tabla([['x', 'x²'], [2, 4], [3, 9], [5, 25], [6, 36], [9, 81], ['25', '155']], { fej: 'sor', szel: [120, 150], r: ['c1_1', 'c2_1', 'c3_1', 'c4_1', 'c5_1', 'c6_0', 'c6_1'] });
const F13 = D.tabla([['csoport', 'fő', 'átlag', 'szórás', 'négyzetek átlaga'], ['A', 12, 70, 6, 4936], ['B', 18, 60, 4, 3616]], { fej: 'mind', szel: [160, 90, 120, 130, 290], r: ['c1_4', 'c2_4'] });
const F14 = D.tabla([['pont', 'fő', 'közép'], ['0–20', 4, 10], ['20–40', 8, 30], ['40–60', 14, 50], ['60–80', 10, 70], ['80–100', 4, 90]], { fej: 'mind', szel: [150, 100, 130], r: ['c1_2', 'c2_2', 'c3_2', 'c4_2', 'c5_2'] });
const F18 = D.doboz({ min: 0, max: 16, lepes: 2, W: 640, dobozok: [{ adat: [2, 4, 4.5, 7, 7], kiugro: [14] }], felirat: false, r: ['d0_k'] });

module.exports = {
  id: 'erettsegi_15_2_emelt_kozepertekek_szoras',
  course: 'Érettségi · Emelt szint · 15. Statisztika',
  lesson: 'Középértékek és szóródás – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma emelt szinten nézzük meg az átlagot, a kvartiliseket és a szórást.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy cégnél emelik a béreket, és két terv van. Az egyik: mindenki 10 százalékkal többet kap. A másik: mindenki 40 ezer forinttal kap többet.',
      show: [{ t: 'emojik', e: ['💰', '📈'], at: 0.1 }, { t: 'iras', text: '+10%   vagy   +40 ezer Ft?', at: 0.6 }] },
    { say: 'Mindkettő ugyanannyiba kerül a cégnek. De melyik növeli a dolgozók közti különbségeket? A válasz a videóban lesz.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Megnézzük a kvartiliseket és a dobozdiagramot, azt, hogyan változnak a mutatók, a szórás gyors képletét, és két csoport összevonását.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [{ html: 'Kvartilisek, dobozdiagram', szo: 'kvartiliseket' }, { html: 'Eltolás és szorzás', szo: 'változnak' }, { html: 'A szórás gyors képlete', szo: 'gyors' }, { html: 'Csoportok összevonása', szo: 'összevonását' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 15.2', title: 'Középértékek és szóródás – emelt szint', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      S('Az elmúlt évek 13 emelt szintű feladatsorából 11-ben volt átlag, szórás vagy medián. Ez a statisztika legfontosabb része!', kiemelt('blue', '13 feladatsorból 11-ben', 'Átlag, medián, szórás vagy dobozdiagram (2020–2026).')),
      S('A leggyakoribb kérdés: számítsd ki az átlagot és a szórást. Ez 3–5 biztos pont.', sor('green', '1', 'átlag és szórás kiszámítása: 3–5 pont')),
      S('A második típus: hiányzó adatot kell megkeresni a mutatókból.', sor('purple', '2', 'hiányzó adatok a mutatókból')),
      S('A harmadik, újabban: dobozdiagram készítése.', sor('amber', '3', 'dobozdiagram készítése')),
      S('Az átlag, a medián és a szórás alapképletét a középszintű videóban vettük át. Itt arra építünk.', jegyzet('Az alapok: a középszintű 15.2 tananyagvideóban.')),
    ] },
    // 3
    { kicker: 'Kvartilisek', title: 'Négy egyenlő rész', steps: [
      S('A medián félbevágja a rendezett adatsort. Itt 7 adat van, a középső a negyedik: a medián 8.', TR('k', F3, 'hét, illetve nyolc rendezett adat a mediánnal és a kvartilisekkel', 700), M('k', 'p_med'), sor('red', '1', '7 adat   ⟶   a medián a 4. adat: 8')),
      S('Az alsó kvartilis az alsó fél mediánja, a felső kvartilis a felső félé. Páratlan elemszámnál a középső adat egyik félbe sem kerül bele. Így Q1 5, Q3 pedig 11.', M('k', 'p_also', 'p_felso', 'p_q1', 'p_q3'), sor('green', '2', 'a 8 kimarad:   Q₁ = 5,   Q₃ = 11')),
      S('Páros elemszámnál két egyforma fél van, semmi sem marad ki. 8 adatnál a medián a negyedik és az ötödik átlaga: 8.', M('k', 'paros', 's_med'), sor('red', '3', `8 adat   ⟶   ${tort('7 + 9', 2)} = 8`)),
      S('Az alsó fél négy adata 2, 4, 5, 7. A mediánjuk 4,5. A felső félé 11.', M('k', 's_also', 's_felso', 's_q1', 's_q3'), sor('purple', '4', `Q₁ = ${tort('4 + 5', 2)} = 4,5,      Q₃ = ${tort('10 + 12', 2)} = 11`)),
      S('Más könyvben vagy programban kicsit eltérő szabályt is láthatsz. Az érettségi útmutatói így számolnak.', telj(jegyzet('Páratlan elemszámnál a középső adat kimarad a két félből.'))),
    ] },
    // 4
    { kicker: 'Dobozdiagram', title: 'Így készül a dobozdiagram', steps: [
      S('Itt van 12 diák pontszáma. Mi az első dolgod? Rendezni!', SZ('a', F4, 'tizenkét pontszám kártyákon'), cs('a', { mozgat: D.rendez(A4) })),
      S('A legkisebb 4, a legnagyobb 24. A medián a hatodik és a hetedik átlaga: 13 és 14 között 13,5.', sor('red', '1', 'minimum: 4,   maximum: 24,   medián: (13 + 14) : 2 = 13,5')),
      S('Az alsó fél közepe 8 és 10, az átlaguk 9. A felső fél közepe 17 és 19, az átlaguk 18.', sor('green', '2', 'Q₁ = (8 + 10) : 2 = 9,      Q₃ = (17 + 19) : 2 = 18')),
      S('Öt szám, és kész a rajz! A doboz Q1-től Q3-ig tart, benne a mediánnál egy vonal, a két bajusz pedig a szélső adatokig ér.', SZ('d', F4d, 'dobozdiagram: 4; 9; 13,5; 18; 24'), M('d', 'd0_t+d0_f1+d0_f3', 'd0_m+d0_f2', 'd0_b+d0_f0+d0_f4')),
      S('Ezt sodrófadiagramnak is hívják. Mindegyik szakaszára az adatok negyede jut: ahol rövid, ott sűrűbbek az adatok.', jegyzet('Minden szakaszra az adatok kb. 25%-a jut: rövid szakasz = sűrű adatok.')),
    ] },
    // 5
    { kicker: 'Kiugró érték', title: 'Mikor lóg ki egy adat?', steps: [
      S('Kilenc adat: 10, 11, 12, 12, 13, 14, 15, 16 és 30. A 30 nagyon messze van a többitől. De mikortól mondjuk, hogy kiugró?', TR('d', F5, 'dobozdiagram: 10; 11,5; 13; 15,5; 16, kiugró érték: 30'), sor('blue', '?', '10, 11, 12, 12, 13, 14, 15, 16, <b>30</b>')),
      S('Q1 11,5, Q3 15,5. A különbségük 4, ezt hívjuk interkvartilis terjedelemnek. Ez a doboz hossza.', M('d', 'd0_iq'), sor('purple', '1', 'Q₃ − Q₁ = 15,5 − 11,5 = 4')),
      S('A szokásos megállapodás: ami a doboztól a doboz hosszának másfélszeresénél távolabb van, az kiugró érték.', kiemelt('blue', 'Kiugró érték (szokásos megállapodás)', 'a doboztól távolabb van, mint 1,5 · (Q₃ − Q₁)')),
      S('Itt 1,5-ször 4 az 6. Fölfelé 15,5 meg 6, vagyis 21,5 a határ. A 30 ezen kívül van, tehát kiugró, és külön ponttal jelöljük.', M('d', 'd0_k'), sor('red', '2', '15,5 + 6 = 21,5 < 30   ⟶   kiugró')),
      S('A bajusz ilyenkor csak a legnagyobb nem kiugró adatig, a 16-ig ér. Az érettségin viszont általában a minimumig és a maximumig rajzolunk, hacsak a feladat nem kéri külön a kiugró értékeket.', telj(jegyzet('Ha a feladat nem említ kiugró értéket: bajusz a minimumtól a maximumig!'))),
    ] },
    // 6
    { kicker: 'Kiugró érték', title: 'Melyik mutató érzékeny rá?', steps: [
      S('Mit tesz ez az egyetlen 30-as a mutatókkal? Számoljuk ki nélküle és vele is!', TR('t', F6, 'mutatók a kiugró érték nélkül és vele'), OTLET('ugyanaz az adatsor, a 30 nélkül és a 30-cal')),
      S('Az átlag 12,9-ről 14,8-ra ugrik. Most már magasabb, mint a kilencből hat adat!', M('t', sorK(1, 0, 2)), sor('red', '1', 'átlag: 12,9 ⟶ 14,8')),
      S('A medián alig mozdul: 12,5 helyett 13.', M('t', sorK(2, 0, 2)), sor('green', '2', 'medián: 12,5 ⟶ 13')),
      S('A terjedelem 6-ról 20-ra, a szórás 1,9-ről 5,7-re nő, vagyis a háromszorosára.', M('t', sorK(3, 0, 2), sorK(4, 0, 2)), sor('red', '3', 'terjedelem: 6 ⟶ 20,   szórás: 1,9 ⟶ 5,7')),
      S('Az átlag, a terjedelem és a szórás tehát érzékeny a kiugró adatra. A medián és a kvartilisek nem.', telj(kiemelt('blue', 'Kire hallgass?', 'érzékeny: átlag, terjedelem, szórás      ellenálló: medián, kvartilisek'))),
    ] },
    // 7
    { kicker: 'Változtatás', title: 'Minden adathoz hozzáadunk', steps: [
      S('Nyolc adat: 1, 4, 4, 5, 5, 6, 7, 8. Az átlaguk 5, a szórásuk 2. Mi történik, ha mindegyikhez hozzáadunk 3-at?', TR('s', F7a, 'ugyanaz az adatsor eredetiben és plusz hárommal'), sor('blue', '?', 'átlag: 5,   szórás: 2')),
      S('Az egész kép arrébb csúszik 3-mal. Az átlag is: 8 lesz.', M('s', 's1'), sor('green', '1', 'átlag: 5 + 3 = 8')),
      S('És a szórás? Az eltérések nem változtak, hiszen az átlag is ugyanannyival ment arrébb. A szórás marad 2.', sor('purple', '2', '(x + 3) − (átlag + 3) = x − átlag')),
      S('Általában: ha minden adathoz hozzáadsz b-t, az átlag, a medián és a módusz b-vel nő, a szórás és a terjedelem nem változik.', telj(kiemelt('blue', 'Eltolás: <span style="text-transform:none">x ⟶ x + b</span>', 'középértékek: + b      szórás, terjedelem: <b>nem változik</b>'))),
      S('Ezt számoláshoz is használhatod! A 163, 164, 166 szórása ugyanannyi, mint a 3, 4, 6 szórása.', telj(MIT('163, 164, 166 szórása = 3, 4, 6 szórása'))),
    ] },
    // 8
    { kicker: 'Változtatás', title: 'Minden adatot megszorzunk', steps: [
      S('Most szorozzuk meg mindegyiket 2-vel!', TR('s', F7, 'ugyanaz az adatsor eredetiben, plusz hárommal és kétszeresére szorozva'), M('s', 's1', 's2'), sor('blue', '?', '2, 8, 8, 10, 10, 12, 14, 16')),
      S('Az átlag a kétszerese: 10. És nézd, a pontok távolabb kerültek egymástól!', sor('green', '1', 'átlag: 2 · 5 = 10')),
      S('Minden eltérés kétszeres, tehát a szórás is: 4.', sor('purple', '2', 'szórás: 2 · 2 = 4')),
      S('A szórásnégyzet viszont négyszeres: 4-ből 16 lett. Itt sokan hibáznak!', sor('red', '3', 'szórásnégyzet: 2² · 4 = 16')),
      S('Negatív számmal szorozva a szórás akkor sem lesz negatív. Ezért a szabályban a szorzó abszolút értéke áll.', telj(kiemelt('blue', '<span style="text-transform:none">x ⟶ a · x + b</span>', 'átlag: a · átlag + b      szórás: |a| · szórás'))),
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 10% vagy 40 ezer?', steps: [
      S('És itt a videó eleji kérdés! Négy dolgozó van, a fizetésük 250, 300, 350 és 700 ezer forint. Az átlag 400 ezer, a szórás körülbelül 176,8 ezer.', SZ('t', F9, 'fizetések: most, 40 ezer forinttal és 10 százalékkal emelve')),
      S('Az első terv: plusz 40 ezer mindenkinek. Az átlag 440 ezer, a szórás pedig ugyanannyi maradt, mert ez eltolás.', M('t', sorK(2, 0, 6)), sor('green', '1', '+40 ezer: eltolás   ⟶   a szórás nem változik')),
      S('A második: plusz 10 százalék, vagyis 1,1-szeres szorzás. Az átlag most is 440 ezer, de a szórás 194,5 ezerre nőtt.', M('t', sorK(3, 0, 6)), sor('red', '2', '· 1,1: szorzás   ⟶   a szórás is 1,1-szeres')),
      S('Tehát a százalékos emelés növeli a különbségeket. A és D között 450 ezer volt, most 495.', valasz('a <b>10%-os emelés</b> növeli a különbségeket')),
      S('Mindkét terv 160 ezer forintba kerül. Csak azért jött ki egyformára, mert az átlag 10 százaléka pont 40 ezer.', jegyzet('400 ezer · 0,1 = 40 ezer: ezért ugyanannyi a két terv költsége.')),
    ] },
    // 10
    { kicker: 'Gyorsított képlet', title: 'A szórásnégyzet másképp', steps: [
      S('Három adattal vezetjük le, de bármennyivel ugyanígy megy. Az adatok a, b, c, az átlaguk m. A szórásnégyzet az eltérések négyzetének átlaga. Ezeket a négyzeteket fogjuk felbontani.', lev('σ²', tort('(a − m)² + (b − m)² + (c − m)²', 3), 'zárójelbontás')),
      S('Lesz a négyzet, b négyzet, c négyzet, aztán mínusz 2m-szer az összeg, és 3-szor m négyzet. Az összeg viszont, a meg b meg c, pont 3m, mert m az átlag.', lev('', tort('a² + b² + c² − 2m(a + b + c) + 3m²', 3), 'a + b + c = 3m')),
      S('Az összeg helyére 3m-et írunk: mínusz 2m-szer 3m, az mínusz 6 m négyzet.', lev('', tort('a² + b² + c² − 6m² + 3m²', 3), 'összevonás')),
      S('Mínusz 6 meg 3, az mínusz 3 m négyzet. Osztva 3-mal: mínusz m négyzet.', lev('', `${tort('a² + b² + c²', 3)} − m²`)),
      S('Szavakkal: a négyzetek átlaga mínusz az átlag négyzete. Ezt jegyezd meg, mert rengeteget spórol!', kiemelt('blue', 'Gyorsított képlet', 'σ² = (a négyzetek átlaga) − (az átlag négyzete)')),
    ] },
    // 11
    { kicker: 'Gyorsított képlet', title: 'Próbáljuk ki!', steps: [
      S('Öt adat: 2, 3, 5, 6, 9. Írjuk mellé a négyzetüket: 4, 9, 25, 36, 81.', TR('t', F11, 'az adatok és a négyzetük: 4, 9, 25, 36, 81'), M('t', 'c1_1', 'c2_1', 'c3_1', 'c4_1', 'c5_1'), sor('blue', '1', '4, 9, 25, 36, 81')),
      S('Az adatok összege 25, a négyzeteké 155.', M('t', 'c6_0', 'c6_1'), sor('purple', '2', 'átlag: 25 : 5 = 5,      négyzetek átlaga: 155 : 5 = 31')),
      S('A szórásnégyzet 31 mínusz 5 a négyzeten, az 6. Gyököt vonunk: a szórás gyök 6, körülbelül 2,45.', lev('σ²', '31 − 5²'), lev('', '6', '√'), lev('σ', '√6 ≈ 2,45')),
      S('Ellenőrizzük a régi módon! Az eltérések mínusz 3, mínusz 2, 0, 1 és 4. A négyzetösszeg 30, osztva 5-tel 6. Stimmel!', ELL('(9 + 4 + 0 + 1 + 16) : 5 = 6')),
      S('Akkor a legjobb, ha az átlag nem egész szám. Tipikus hiba: az összeget emelik négyzetre a négyzetek összege helyett.', telj(jegyzet('155 : 5 = 31 a jó, nem 25² : 5!      Az eredmény sosem negatív.'))),
    ] },
    // 12
    { kicker: 'Összevonás', title: 'Két csoport közös átlaga', steps: [
      S('Az A csoportban 12-en vannak, az átlaguk 70 pont. A B-ben 18-an, az átlaguk 60. Mennyi a közös átlag? 65?', sor('blue', '?', 'A: 12 fő, átlag 70      B: 18 fő, átlag 60')),
      S('Nem! A B csoport nagyobb, tehát jobban húzza maga felé. Az összegekkel számolunk: 12-szer 70 az 840, 18-szor 60 az 1080.', sor('purple', '1', '12 · 70 + 18 · 60 = 840 + 1080 = 1920')),
      S('1920 osztva 30-cal, az 64.', valasz('1920 : 30 = <b>64 pont</b>')),
      S('A kulcs mindig ugyanaz: átlagból összeg. Az összegeket szabad összeadni, az átlagokat nem.', kiemelt('blue', 'A kulcs', 'összeg = darabszám · átlag')),
      S('Visszafelé is működik. Ha a közös átlagot és az egyik csoportét ismered, kivonással megkapod a másikat.', MIT('visszafelé: (1920 − 840) : 18 = 60')),
    ] },
    // 13
    { kicker: 'Összevonás', title: 'És a közös szórás?', steps: [
      S('Az A csoport szórása 6, a B-é 4. A közös szórás talán 5? Vagy a súlyozott átlaguk?', SZ('t', F13, 'két csoport: 12 fő, átlag 70, szórás 6; 18 fő, átlag 60, szórás 4')),
      S('A szórásokat nem szabad átlagolni. A gyorsított képletet fordítjuk meg: a négyzetek átlaga a szórásnégyzet meg az átlag négyzete. Az A-ban 36 meg 4900, a B-ben 16 meg 3600.', M('t', 'c1_4', 'c2_4'), sor('purple', '1', '6² + 70² = 4936,      4² + 60² = 3616')),
      S('A négyzetek átlagát már lehet súlyozni. 12-szer 4936 meg 18-szor 3616, osztva 30-cal, az 4144.', sor('blue', '2', `${tort('12 · 4936 + 18 · 3616', 30)} = 4144`)),
      S('Ebből levonjuk a közös átlag, a 64 négyzetét. Marad 48, ez a szórásnégyzet. Gyököt vonunk: a közös szórás körülbelül 6,93.', lev('σ²', '4144 − 64²'), lev('', '48', '√'), lev('σ', '√48 ≈ <b>6,93</b>')),
      S('Nézd csak: nagyobb, mint mindkét csoporté! Mert a két csoport átlaga is távol van egymástól, és ez is szóródás.', jegyzet('6,93 > 6 > 4: a két átlag távolsága is növeli a szórást!')),
    ] },
    // 14
    { kicker: 'Osztályok', title: 'Szórás osztályközepekkel', steps: [
      S('Ha csak osztályokat ismersz, a pontos adatok elvesztek. Ilyenkor mindenkit az osztály közepével helyettesítünk: 10, 30, 50, 70, 90.', TR('t', F14, 'osztályok 20 pontonként: 4, 8, 14, 10, 4 fő'), M('t', 'c1_2', 'c2_2', 'c3_2', 'c4_2', 'c5_2'), OTLET('osztályközép = a két határ átlaga')),
      S('Az átlag: 4-szer 10, 8-szor 30, 14-szer 50, 10-szer 70 és 4-szer 90. Összesen 2040, osztva 40-nel 51.', sor('blue', '1', '2040 : 40 = 51')),
      S('A négyzetek összege: 4-szer 100, 8-szor 900, 14-szer 2500, 10-szer 4900 és 4-szer 8100. Ez 124 ezer, osztva 40-nel 3100.', sor('purple', '2', '124 000 : 40 = 3100')),
      S('A szórásnégyzet 3100 mínusz 51 a négyzeten, az 499. Gyököt vonunk: a szórás körülbelül 22,3 pont.', lev('σ²', '3100 − 51²'), lev('', '499', '√'), lev('σ', '√499 ≈ <b>22,3</b>')),
      S('Ez csak becslés, hiszen a valódi adatokat nem ismerjük. A gyakoriságokkal szorozni ne felejts el!', telj(jegyzet('Becsült érték! Minden közepet a gyakorisággal szorozz!'))),
    ] },
    // 15
    { kicker: 'Hiányzó adat', title: 'Két ismeretlen, két mutató', steps: [
      S('Öt adatból hármat ismersz: 3, 6 és 7. Az átlag 6, a szórás 2. Mi a másik kettő?', sor('blue', '?', '3,  6,  7,  x,  y      átlag: 6,   szórás: 2')),
      S('Az első egyenletet az átlag adja: az öt adat összege osztva 5-tel, az 6. Szorzunk 5-tel: az összeg 30.', lev(tort('3 + 6 + 7 + x + y', 5), '6', '· 5'), lev('16 + x + y', '30', '− 16')),
      S('Kivonjuk az ismertek összegét, a 16-ot: x meg y egyenlő 14.', lev('x + y', '14')),
      S('A második egyenletet a szórás adja, a gyorsított képlettel: a négyzetek átlaga mínusz 6 a négyzeten, az 2 a négyzeten. Az ismertek négyzete 9, 36 és 49, az összegük 94. Hozzáadunk 36-ot: a négyzetek átlaga 40.', lev(`${tort('94 + x² + y²', 5)} − 6²`, '2²', '+ 36', { uj: true }), lev(tort('94 + x² + y²', 5), '40', '· 5')),
      S('Szorzunk 5-tel: a négyzetösszeg 200. Kivonunk 94-et: x négyzet meg y négyzet egyenlő 106.', lev('94 + x² + y²', '200', '− 94'), lev('x² + y²', '106')),
    ] },
    // 16
    { kicker: 'Hiányzó adat', title: 'Az egyenletrendszer megoldása', steps: [
      S('Két egyenletünk van: x meg y egyenlő 14, és x négyzet meg y négyzet egyenlő 106. Az elsőből y egyenlő 14 mínusz x.', lev('x + y', '14', '− x'), lev('y', '14 − x')),
      S('Ezt beírjuk a másodikba y helyére, és felbontjuk a zárójelet: 196 mínusz 28x meg x négyzet.', lev('x² + (14 − x)²', '106', 'zárójelbontás', { uj: true }), lev('x² + 196 − 28x + x²', '106', '− 106')),
      S('Kivonunk 106-ot, és összevonunk: 2 x négyzet mínusz 28x meg 90 egyenlő 0. Osztunk 2-vel: x négyzet mínusz 14x meg 45 egyenlő 0.', lev('2x² − 28x + 90', '0', ': 2'), lev('x² − 14x + 45', '0')),
      S('Jöhet a megoldóképlet! A gyök alatt 196 mínusz 180, az 16, a gyöke 4. 14 meg 4 fele 9, 14 mínusz 4 fele 5.', lev('x<sub>1,2</sub>', `${tort('14 ± √(14² − 4 · 45)', 2)} = ${tort('14 ± 4', 2)}`), lev('x<sub>1</sub>', '9,      x<sub>2</sub> = 5')),
      S('Ha x egyenlő 9, akkor y 5, és fordítva. A két hiányzó adat tehát 5 és 9. Ellenőrzés: az eltérések négyzete 9, 0, 1, 1 és 9, ez összesen 20, osztva 5-tel 4, és a gyöke 2.', valasz('a hiányzó adatok: <b>5 és 9</b>'), ELL('(9 + 0 + 1 + 1 + 9) : 5 = 4 = 2²')),
    ] },
    // 17
    { kicker: 'Döntsd el!', title: 'Négy állítás a mutatókról', steps: [
      S('Négy állítás jön, dönts te is! Az első: ha minden adatot megszorzunk mínusz 3-mal, a szórás mínusz 3-szoros lesz. A szórás sosem negatív: 3-szoros lesz. Hamis.', hamis('minden adat · (−3)   ⟶   a szórás is · (−3)')),
      S('A második: ha a szórás 0, akkor minden adat egyenlő. Nemnegatív négyzetek összege csak úgy lehet 0, ha mindegyik 0. Igaz.', igaz('a szórás 0   ⟶   minden adat egyenlő')),
      S('A harmadik: a dobozdiagramról leolvasható az átlag. Az öt jelölt érték között nincs ott az átlag. Hamis.', hamis('a dobozdiagramról leolvasható az átlag')),
      S('A negyedik: ha hozzáveszünk egy, az átlaggal egyenlő adatot, az átlag nem változik, a szórás pedig nem nőhet. A négyzetösszeg ugyanannyi, de eggyel többel osztunk. Igaz.', igaz('az átlaggal egyenlő új adat: az átlag marad, a szórás nem nő')),
      S('A harmadikat jegyezd meg! A vizsgán szívesen kérdezik, mi olvasható le a dobozdiagramról és mi nem.', jegyzet('Dobozdiagram: minimum, Q₁, medián, Q₃, maximum. Átlag nincs rajta!')),
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Hat adat: 2, 4, 4, 5, 7, 14. a) Add meg a mediánt és a kvartiliseket! b) Kiugró érték-e a 14? c) Számítsd ki az átlagot és a szórást a gyorsított képlettel! d) Mennyi lesz az átlag és a szórás, ha minden adatot megszorzunk 2-vel, és hozzáadunk 1-et? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Hat adat:  2, 4, 4, 5, 7, 14.\na)  Add meg a mediánt és a kvartiliseket!\nb)  Kiugró érték-e a 14 (az 1,5-szeres szabály szerint)?\nc)  Számítsd ki az átlagot és a szórást a gyorsított képlettel!\nd)  Mennyi lesz az átlag és a szórás, ha minden x adat helyett 2x + 1 áll?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Megoldás: hat adat', steps: [
      S('Nézzük! a) A medián a 4 és az 5 átlaga, 4,5. Az alsó fél 2, 4, 4: Q1 4. A felső fél 5, 7, 14: Q3 7.', TR('d', F18, 'dobozdiagram: 2; 4; 4,5; 7, kiugró érték: 14'), sor('red', 'a', 'medián: 4,5,   Q₁ = 4,   Q₃ = 7')),
      S('b) A doboz hossza 3, a másfélszerese 4,5. A határ 7 meg 4,5, vagyis 11,5. A 14 kiugró.', M('d', 'd0_k'), sor('amber', 'b', '7 + 1,5 · 3 = 11,5 < 14   ⟶   kiugró')),
      S('c) Az átlag 36 osztva 6-tal, 6. A négyzetek összege 306, az átlaguk 51. A szórásnégyzet 51 mínusz 36, az 15. Gyököt vonunk: a szórás körülbelül 3,87.', sor('purple', 'c', 'átlag: 36 : 6 = 6'), lev('σ²', '51 − 6²'), lev('', '15', '√'), lev('σ', '√15 ≈ 3,87')),
      S('d) Nem kell újraszámolni! Az átlag 2-ször 6 meg 1, az 13. A szórás kétszeres, körülbelül 7,75.', sor('green', 'd', '2 · 6 + 1 = 13,      2 · √15 ≈ 7,75')),
      S('Ha d)-ben 8,75-öt kaptál, a szóráshoz is hozzáadtál 1-et. Az eltolás a szórást nem változtatja!', telj(valasz('a) <b>4;  4,5;  7</b>    b) <b>igen</b>    c) <b>6;  ≈ 3,87</b>    d) <b>13;  ≈ 7,75</b>')), telj(jegyzet('A +1 nem változtat a szóráson!'))),
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! A kvartilisek a két fél mediánjai, páratlan elemszámnál a középső kimarad.', sor('blue', '1', 'Q₁, Q₃: az alsó és a felső fél mediánja')),
      S('Eltoláskor a szórás nem változik, szorzáskor a szorzó abszolút értékével szorzódik.', sor('green', '2', 'ax + b:   a szórás |a|-szoros')),
      S('A szórásnégyzet a négyzetek átlaga mínusz az átlag négyzete.', sor('purple', '3', 'σ² = négyzetek átlaga − átlag²')),
      S('Összevonásnál összegekkel és négyzetösszegekkel számolj, ne az átlagokat és szórásokat átlagold!', sor('amber', '4', 'összevonás: összegek és négyzetösszegek')),
      S('A következő videóban nyolc emelt szintű érettségi feladaton gyakorolunk. Ügyes voltál, szia!', eredmeny('Négyzetek átlaga mínusz átlag négyzete 💪')),
    ] },
  ],
};
