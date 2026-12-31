// Érettségi · 15. Statisztika · 15.2 Középértékek és szóródás · EMELT FELADATMEGOLDÁS
// Nyolc hivatalos (OH) emelt szintű feladat, 45 pont: 2021. máj. 7. a), 2022. máj. 4. a), 2022. okt. 3. a), 2021. okt. 4. c), 2023. máj. 5. d),
// 2023. okt. 3. a)–c), 2025. máj. 5. c), 2026. okt. 4. b) – a pontozás a javítási-értékelési útmutatókból; házi kihívás és két feladat további gyakorlásra.
// Már más videóban szerepel (csak visszautalás): 2020. okt. 2. a) – 6.2 emelt, 2026. máj. 5. a) – 9.2 emelt, 2026. okt. 4. a) – 7.2 emelt.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. Ábrák: ../abrak152.js és ../../diagram.js.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, pontok, feladat, tort, cs, D, telj, S, KARTYA, TR, SZ, M, ELL, OTLET, MIT, KEZD } = require('../../kozos15');
const { szorT, sorK } = require('../abrak152');

const A1 = [6, 3, 7, 6, 4, 7, 8, 7], F1 = D.adatsor(A1);
const T2 = szorT([163, 164, 165, 166], { db: [5, 1, 1, 2], atlag: 164, nev: 'tömeg (g)', dbnev: 'golyó', s: 96, m: 34, mag: 56, elso: 230 });
const KOR3 = [[50, 4, '60°'], [49, 2, '30°'], [54, 2, '30°'], [53, 5, '75°'], [52, 4, '60°'], [51, 7, '105°']].map(([h, ertek, felirat]) => ({ nev: h + ' hónap', ertek, felirat }));
const F3 = D.kor({ adatok: KOR3, R: 150, m: 32 });
const T3 = D.tabla([['hónap', 49, 50, 51, 52, 53, 54], ['darab', 2, 4, 7, 4, 5, 2]], { szel: [140, ...Array(6).fill(74)], r: ['c0_1', 'c0_2', 'c0_3', 'c0_4', 'c0_5', 'c0_6', 'c1_'] });
const T4 = D.tabla([['', 'fő', 'átlag', 'összeg'], ['magyar', 200, 'x', '200x'], ['angol', 70, 44, 3080], ['német', 130, 48, 6240], ['együtt', 400, '45,7', 18280]], { fej: 'mind', szel: [140, 100, 110, 150], r: ['c1_3', 'c2_3', 'c3_3', 'c4_3'] });
const T5 = szorT([1, 9, 10], { db: [46, 1, 36], atlag: 5, nev: 'értékelés', dbnev: 'néző', s: 100, m: 34, mag: 56, elso: 230 });
const FF = D.pontok({ adat: [1, 5, 5, 5, 5, 5, 5, 5, 5, 5], min: 0, max: 6, lepes: 1, atlag: 4.6, W: 560, s: 32, r: ['atlag'] });
const F6 = D.adatsor([6, 8, 6, 2, 8, 8, 6], { s: 66 });
const F7 = D.doboz({ min: 2.5, max: 5, lepes: 0.5, W: 620, x: 'év végi átlag', dobozok: [{ adat: [2.6, 3.3, 4, 4.6, 5] }], r: true });
const TOJ = [[55.29, 58.46, 60.15, 61.38, 63.39, 65.35], [55.91, 58.62, 60.32, 61.41, 63.49, 65.43], [56.35, 58.67, 60.32, 61.64, 63.58, 65.97], [57.06, 58.93, 60.44, 61.66, 63.66, 66.06], [57.35, 59.03, 60.45, 61.98, 63.90, 66.11],
  [57.64, 59.49, 60.58, 62.01, 64.38, 66.14], [57.76, 59.70, 60.60, 62.45, 64.68, 66.47], [58.09, 59.98, 60.74, 62.52, 64.76, 66.55], [58.31, 60.00, 60.94, 62.69, 65.30, 67.51], [58.42, 60.04, 61.03, 62.79, 65.30, 69.59]].map((s) => s.map((x) => x.toFixed(2).replace('.', ',')));
const T8 = D.tabla(TOJ, { fej: 'sor', m: 27, mag: 42, szel: 82 }).replace(/#dfe8ff/g, '#ffffff').replace(new RegExp(`fill="${D.TON.blue}"`, 'g'), `fill="${D.TON.ink}"`);
const F8 = D.doboz({ min: 50, max: 75, lepes: 5, W: 640, x: 'tömeg (g)', dobozok: [{ adat: [55, 59, 61, 64, 70] }], r: true });

module.exports = {
  id: 'erettsegi_15_2_emelt_kozepertekek_szoras_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 15. Statisztika',
  lesson: 'Középértékek és szóródás – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most nyolc igazi emelt szintű érettségi feladatot oldunk meg átlagról, szórásról és dobozdiagramról, összesen 45 pontért.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy csoport tanára azt mondja: nálunk a diákok 90 százaléka jobb az átlagnál!', show: [{ t: 'emojik', e: ['👩‍🏫', '🏆'], at: 0.1 }, { t: 'iras', text: '90% az átlag fölött?', at: 0.6 }] },
    { say: 'Lehet ez igaz? Hiszen az átlag középen van, nem? Gondolkodj rajta, a válasz az ötödik feladat után jön.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Lesz kosárlabda, biliárdgolyó, egy film, amit utáltak vagy imádtak, hiányzó értékelések, és hatvan tojás dobozdiagramja.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [{ html: 'Átlag és szórás', szo: 'kosárlabda' }, { html: 'Összevont átlag, megosztó film', szo: 'film' }, { html: 'Hiányzó adatok', szo: 'hiányzó' }, { html: 'Dobozdiagram', szo: 'dobozdiagramja' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 15.2', title: 'Középértékek és szóródás – emelt szintű feladatok', steps: [] },
    // 2–3
    { kicker: '1. feladat', title: 'Hárompontosok', steps: [
      KARTYA('Az első feladat 2021 májusából való, 4 pontért. Egy nyolcfős csapat minden tagja 10-szer kísérelt meg hárompontost dobni. A sikeres dobások száma: 6, 3, 7, 6, 4, 7, 8 és 7. Határozd meg az átlagot, a mediánt és a szórást!',
        1, 1, '2021. május · emelt, II. rész, 7. a)', 4, 'Egy nyolcfős csapat kosárlabdaedzése közben mind a nyolcan 10-szer kíséreltek meg hárompontost dobni. A sikeres dobások számát mind a nyolc főnél felírták: 6, 3, 7, 6, 4, 7, 8 és 7.\na) Határozza meg a sikeres dobások számának átlagát, mediánját és szórását!'),
    ] },
    { kicker: '1. feladat', title: '1. megoldás: a három mutató', steps: [
      S('Az összeg 48, osztva 8-cal, az átlag 6.', SZ('a', F1, 'nyolc szám kártyákon: 6, 3, 7, 6, 4, 7, 8, 7'), sor('blue', '1', 'átlag: 48 : 8 = 6')),
      S('A mediánhoz rendezni kell! A negyedik és az ötödik adat 6 és 7, az átlaguk 6,5.', cs('a', { mozgat: D.rendez(A1) }), M('a', 'med'), sor('red', '2', 'medián: (6 + 7) : 2 = 6,5')),
      S('Az eltérések: mínusz 3, mínusz 2, két nulla, három 1-es és egy 2-es. A négyzetösszeg 9 meg 4 meg 3 meg 4, az 20. Osztunk 8-cal: a szórásnégyzet 2,5.', lev('σ²', tort('9 + 4 + 3 · 1 + 4', 8)), lev('', `${tort(20, 8)} = 2,5`, '√')),
      S('Gyököt vonunk: a szórás gyök 2,5, körülbelül 1,58.', lev('σ', '√2,5 ≈ 1,58'), valasz('átlag: <b>6</b>      medián: <b>6,5</b>      szórás: <b>≈ 1,58</b>')),
      S('A szórást számológéppel is kiszámolhatod, a teljes pont jár érte. Tipikus hiba: a mediánt rendezés nélkül olvassák le, és a 6 meg a 4 átlaga, vagyis 5 jön ki.', pontok('átlag: 1 + medián: 1 + szórás: 2')),
    ] },
    // 4–5
    { kicker: '2. feladat', title: 'Hitelesített biliárdgolyók', steps: [
      KARTYA('A második 2022 májusából, 5 pontért. Kilenc biliárdgolyó tömegét mérték: öt darab 163, egy 164, egy 165 és két 166 grammos van. A készlet akkor hitelesíthető, ha minden golyó 160 és 170 gramm közé esik, a terjedelem legfeljebb 3, a szórás legfeljebb 1 gramm. Hitelesíthető ez a készlet?',
        2, 1, '2022. május · emelt, I. rész, 4. a)', 5, '9 biliárdgolyó tömege (grammban): 163, 163, 163, 163, 163, 164, 165, 166, 166. Egy készletet akkor hitelesítenek, ha az alábbi feltételek mindegyikének megfelel:\n• minden golyó tömege legalább 160 gramm és legfeljebb 170 gramm;\n• a golyók tömegének terjedelme legfeljebb 3 gramm;\n• a golyók tömegének szórása legfeljebb 1 gramm.\na) Hitelesíthető-e ez a készlet?'),
    ] },
    { kicker: '2. feladat', title: '2. megoldás: három feltétel', steps: [
      S('Az első kettő gyors. Minden tömeg 160 és 170 között van, a terjedelem 166 mínusz 163, vagyis 3. Ez még éppen jó.', TR('t', T2, 'szórástáblázat: 163, 164, 165, 166 gramm; 5, 1, 1, 2 darab'), sor('green', '✓', 'tömegek rendben,   terjedelem: 3 ≤ 3')),
      S('Az átlag 1476 osztva 9-cel, az 164 gramm. Kisebb számokkal is mehet: a 160 fölötti részek összege 36, osztva 9-cel 4.', sor('blue', '1', '1476 : 9 = 164      (160 + 36 : 9)')),
      S('Az eltérések mínusz 1, 0, 1 és 2. Négyzetre emeljük, és szorzunk a darabszámmal: 5, 0, 1 és 8.', M('t', sorK(2, 0, 4), sorK(3, 0, 4), sorK(4, 0, 4)), sor('purple', '2', '5 + 0 + 1 + 8 = 14')),
      S('Osztunk a 9 golyóval: a szórásnégyzet 14 kilenced. Gyököt vonunk: a szórás körülbelül 1,25. Ez több, mint 1.', lev('σ²', tort(14, 9), '√'), lev('σ', '√1,556 ≈ 1,25'), sor('red', '✗', '1,25 > 1')),
      S('A készlet nem hitelesíthető. A végén mindig írd le a választ, mert azért külön pont jár! És figyelj: ha 9-cel osztasz, de nem szorzol a darabszámokkal, 0,82 jön ki, és pont fordítva döntesz.', telj(valasz('<b>nem hitelesíthető</b>, mert a szórás nagyobb 1 grammnál')), telj(pontok('első két feltétel: 1 + átlag: 1 + szórás: 2 + döntés: 1'))),
    ] },
    // 6–7
    { kicker: '3. feladat', title: 'Akkumulátortöltők élettartama', steps: [
      KARTYA('A harmadik 2022 októberéből, 5 pontért. 24 akkumulátortöltő élettartamát vizsgálták, az eredményt a kördiagram mutatja, a középponti szögekkel. Töltsd ki a táblázatot, és határozd meg az élettartamok átlagát és szórását!',
        3, 2, '2022. október · emelt, 3. a)', 5, 'Egy napelemes akkumulátortöltőket gyártó cég termékei közül 24 darabnak az élettartamát vizsgálták. A végeredményt a kördiagram szemlélteti.\na) Töltse ki a táblázatot (élettartam, darabszám), és határozza meg a 24 darab töltő élettartamának átlagát és szórását!', TR('k', F3, 'kördiagram: 50 hónap 60°, 49: 30°, 54: 30°, 53: 75°, 52: 60°, 51: 105°', 560)),
    ] },
    { kicker: '3. feladat', title: '3. megoldás: szögből darab', steps: [
      S('Egy töltőre 360 osztva 24-gyel, vagyis 15 fok jut.', TR('t', T3, 'élettartamok: 49–54 hónap, darabszámok: 2, 4, 7, 4, 5, 2'), sor('amber', '1', '360° : 24 = 15°')),
      S('Az élettartamok nagyság szerint 49-től 54-ig. A darabszámok: 30 fok az 2, 60 az 4, 105 az 7, 60 az 4, 75 az 5, és 30 az 2.', M('t', sorK(0, 1, 6), 'c1_0', 'c1_1', 'c1_2', 'c1_3', 'c1_4', 'c1_5', 'c1_6'), ELL('2 + 4 + 7 + 4 + 5 + 2 = 24')),
      S('Az átlag: 2-ször 49, 4-szer 50, és így tovább. Az összeg 1236, osztva 24-gyel 51,5 hónap.', sor('blue', '2', '1236 : 24 = 51,5 hónap')),
      S('Az eltérések 2,5, 1,5 és 0,5. A 2,5-ös négyszer, az 1,5-ös kilencszer, a 0,5-ös tizenegyszer fordul elő. A négyzetösszeg 48.', sor('purple', '3', '4 · 2,5² + 9 · 1,5² + 11 · 0,5² = 48')),
      S('A szórásnégyzet 48 osztva 24-gyel, az 2. Gyököt vonunk: a szórás gyök 2, körülbelül 1,41 hónap.', lev('σ²', '48 : 24 = 2', '√'), lev('σ', '√2 ≈ 1,41'), telj(valasz('átlag: <b>51,5 hónap</b>      szórás: √2 ≈ <b>1,41 hónap</b>')), telj(pontok('15°: 1 + táblázat: 1 + átlag: 1 + szórás: 2'))),
    ] },
    // 8–9
    { kicker: '4. feladat', title: 'Matematikuskonferencia', steps: [
      KARTYA('A negyedik 2021 októberéből, 4 pontért. Egy konferencián 200 magyar, 70 angol és 130 német matematikus vesz részt. Az angolok átlagéletkora 44, a németeké 48, az összes résztvevőé 45,7 év. Mennyi a magyarok életkorának átlaga?',
        4, 2, '2021. október · emelt, I. rész, 4. c)', 4, 'A konferencián 200 magyar, 70 angol és 130 német matematikus vesz részt. Az angolok életkorának átlaga 44 év, a németeké 48 év, az összes résztvevő életkorának átlaga 45,7 év.\nc) Mennyi a magyar résztvevők életkorának átlaga?'),
    ] },
    { kicker: '4. feladat', title: '4. megoldás: átlagból összeg', steps: [
      S('Átlagokat nem adunk össze, összegeket igen. Csináljunk táblázatot!', TR('t', T4, 'csoportok létszáma, átlaga és összege'), OTLET('összeg = létszám · átlag')),
      S('Az angolok életkorának összege 3080, a németeké 6240 év. A magyaroké 200x.', M('t', 'c2_3', 'c3_3', 'c1_3'), sor('blue', '1', '70 · 44 = 3080,   130 · 48 = 6240')),
      S('Mind a 400 emberé együtt 400-szor 45,7, vagyis 18 280.', M('t', 'c4_3'), sor('purple', '2', '400 · 45,7 = 18 280')),
      S('A három csoport összege együtt kiadja a 18 280-at. A két ismert összeg 3080 meg 6240, az 9320. Kivonjuk mindkét oldalból: 200x egyenlő 8960.', lev('200x + 3080 + 6240', '18 280', 'összevonás'), lev('200x + 9320', '18 280', '− 9320'), lev('200x', '8960', ': 200')),
      S('Osztunk 200-zal: x egyenlő 44,8, tehát a magyarok átlaga 44,8 év. Ha a három átlagot egyszerűen átlagolod, 45,1 jön ki. Az rossz, mert a csoportok nem egyforma nagyok!', lev('x', '44,8'), telj(valasz('a magyarok átlagéletkora: <b>44,8 év</b>')), telj(pontok('az egyenlet felírása: 2 + rendezés: 1 + eredmény: 1'))),
    ] },
    // 10–11
    { kicker: '5. feladat', title: 'A megosztó film', steps: [
      KARTYA('Az ötödik 2023 májusából, 5 pontért. Egy filmet 83-an értékeltek 1-től 10-ig egy-egy egész számmal. 46-an 1-est adtak, az értékelések átlaga mégis pontosan 5 lett. Számítsd ki a 83 értékelés szórását!',
        5, 3, '2023. május · emelt, II. rész, 5. d)', 5, 'Egy filmes portálon a Parabola című filmet 83-an értékelték 1-10-ig egy-egy egész számmal. A film erősen megosztotta a nézőket: 46-an 1-essel értékelték azt, ugyanakkor a kapott értékelések átlaga pontosan 5 lett.\nd) Számítsa ki a 83 értékelés szórását!'),
    ] },
    { kicker: '5. feladat', title: '5. megoldás: hol a többi adat?', steps: [
      S('Elsőre úgy tűnik, hiányzik 37 adat. De nézzük az összeget: 83-szor 5, az 415. Ebből 46 az egyesekből jön, marad 369.', TR('t', T5, 'szórástáblázat: 1, 9, 10 értékelés; 46, 1, 36 néző'), sor('blue', '1', '83 · 5 − 46 = 369   (37 nézőtől)')),
      S('37 ember legfeljebb 370 pontot adhat, ha mindenki 10-est ad. Nekünk 369 kell, eggyel kevesebb! Ez csak egyféleképpen lehet: 36 tízes és egy 9-es.', OTLET('37 · 10 = 370   ⟶   36 db 10-es és 1 db 9-es')),
      S('Most már minden adat megvan. Az eltérések mínusz 4, 4 és 5.', M('t', sorK(2, 0, 3), sorK(3, 0, 3)), sor('purple', '2', 'eltérések: −4, 4, 5')),
      S('46-szor 16, meg 16, meg 36-szor 25, az 1652.', M('t', sorK(4, 0, 3)), sor('purple', '3', '736 + 16 + 900 = 1652')),
      S('A szórásnégyzet 1652 osztva 83-mal, körülbelül 19,9. Gyököt vonunk: a szórás körülbelül 4,46. Ez óriási, hiszen a skála csak 9 egység széles. Tényleg megosztó film!', lev('σ²', `${tort(1652, 83)} ≈ 19,9`, '√'), lev('σ', '4,46', null, { jel: '≈' }), telj(valasz('szórás: <b>≈ 4,46</b>')), telj(pontok('összeg: 1 + maradék: 1 + 36 tízes, 1 kilences: 1 + szórás: 2'))),
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 90% az átlag fölött', steps: [
      S('És itt a videó eleji kérdés! Lehet-e a csoport 90 százaléka jobb az átlagnál? Tíz diák van: kilencnek 5-ös a jegye, egynek 1-es.', TR('p', FF, 'pontdiagram: egy 1-es és kilenc 5-ös, átlag 4,6'), sor('blue', '?', '9 db ötös és 1 db egyes')),
      S('Az összeg 46, az átlag 4,6.', M('p', 'atlag'), sor('purple', '1', '(9 · 5 + 1) : 10 = 4,6')),
      S('Az 5 nagyobb, mint a 4,6. Tehát tízből kilenc diák tényleg jobb az átlagnál!', valasz('igen, <b>lehet</b>: 9 diák a 10-ből')),
      S('Az átlagot egyetlen kiugró adat is lehúzhatja. A mediánnál ez nem fordulhat elő: a medián fölött legfeljebb az adatok fele lehet.', sor('green', '2', 'medián: 5,   fölötte senki sincs')),
      S('És mindenki lehet jobb az átlagnál? Nem, mert akkor az összeg is nagyobb lenne az átlag tízszeresénél.', telj(jegyzet('100% nem lehet: valakinek az átlagon vagy alatta kell lennie.'))),
    ] },
    // 13–16
    { kicker: '6. feladat', title: 'Tomi értékelései', steps: [
      KARTYA('A hatodik 2023 októberéből, 3 plusz 7 plusz 3 pont. Tomi az első hét mérkőzésen 6, 8, 6, 2, 8, 8 és 6 értékelést kapott, 1-től 10-ig. a) Mennyi az átlag és a szórás? b) Három mérkőzéssel később az átlag 6,3, a terjedelem 8, és egyetlen módusz van. Mi volt a három új értékelés? c) A 11. értékelés után az átlag az új értékelés tizedével csökkent. Hányas volt?',
        6, 3, '2023. október · emelt, 3. a), b), c)', '3 + 7 + 3', 'Tomi edzője minden meccs után az 1-10-es skálán, egész számmal értékel. Tomi első hét értékelése: 6, 8, 6, 2, 8, 8, 6.\na) Számítsa ki az első hét értékelés átlagát és szórását!\nb) Három mérkőzéssel később a tíz értékelés átlaga 6,3, terjedelme 8, és egyetlen módusza van. Hányas értékeléseket kapott ezen a három mérkőzésen?\nc) A 11. értékelés után az átlaga a kapott értékelés tizedével csökkent a 6,3-hez képest. Hányas volt ez?'),
    ] },
    { kicker: '6. feladat', title: '6. megoldás: a) rész', steps: [
      S('a) Az összeg 44, az átlag 44 heted, körülbelül 6,29.', TR('a', F6, 'hét értékelés: 6, 8, 6, 2, 8, 8, 6'), sor('blue', 'a', `átlag: ${tort(44, 7)} ≈ 6,29`)),
      S('A szóráshoz jól jön a gyorsított képlet, mert az átlag nem egész. A négyzetek összege 304. Osztva 7-tel, mínusz az átlag négyzete: ez a szórásnégyzet, körülbelül 3,92.', lev('σ²', `${tort(304, 7)} − (${tort(44, 7)})²`), lev('', '3,92', '√', { jel: '≈' })),
      S('Gyököt vonunk: a szórás körülbelül 1,98. A törtekkel számolj végig, csak a végén kerekíts!', lev('σ', '1,98', null, { jel: '≈' }), telj(valasz('a) átlag: <b>≈ 6,29</b>      szórás: <b>≈ 1,98</b>')), telj(pontok('átlag: 1 + szórás: 2'))),
    ] },
    { kicker: '6. feladat', title: '6. megoldás: c) rész, egyenlettel', steps: [
      S('c) Ugorjunk előre, mert ez független a b)-től! Tíz értékelés összege 63. A tizenegyedik legyen x. Az új átlag 6,3 mínusz x tized. Szorozzunk 110-zel, a két nevező szorzatával!', lev(tort('63 + x', 11), `6,3 − ${tort('x', 10)}`, '· 110')),
      S('A bal oldalon 10-szer 63 meg x marad, a jobb oldalon 693 mínusz 11x. Felbontjuk a zárójelet: 630 meg 10x.', lev('10 · (63 + x)', '693 − 11x', 'zárójelbontás'), lev('630 + 10x', '693 − 11x', '+ 11x')),
      S('Hozzáadunk 11x-et, majd kivonunk 630-at: 21x egyenlő 63.', lev('630 + 21x', '693', '− 630'), lev('21x', '63', ': 21')),
      S('Osztunk 21-gyel: x egyenlő 3. A tizenegyedik értékelés 3-as volt.', lev('x', '3'), valasz('c) a 11. értékelés: <b>3</b>')),
      S('Ellenőrzés: 66 osztva 11-gyel 6, és 6,3 mínusz 0,3 is 6.', ELL('66 : 11 = 6 = 6,3 − 0,3'), pontok('egyenlet: 1 + rendezés: 1 + x = 3: 1')),
    ] },
    { kicker: '6. feladat', title: '6. megoldás: b) rész, esetekre bontva', steps: [
      S('b) Tíz értékelés összege 63, az első hété 44. A három új összege tehát 19.', sor('blue', '1', '10 · 6,3 − 44 = 19')),
      S('A terjedelem 8. Az 1–10-es skálán ez kétféleképpen lehet: 1 és 9, vagy 2 és 10 a két szélső. 2-es már van.', OTLET('terjedelem 8:   1 és 9,   vagy   2 és 10')),
      S('Első eset: van 1-es és 9-es. A harmadik 19 mínusz 10, az is 9. De ekkor a 6 és a 8 is háromszor szerepel, tehát két módusz van. Nem jó!', sor('red', '✗', '1, 9, 9:   a 6 és a 8 is háromszor   ⟶   két módusz')),
      S('Második eset: van 10-es, és 1-es nincs. A másik kettő összege 9. A 2 meg 7 és a 4 meg 5 mellett megint két módusz lenne. A 3 meg 6 viszont jó: így a 6 négyszer szerepel.', sor('green', '✓', '10 + 3 + 6 = 19:   a 6 négyszer   ⟶   egy módusz'), sor('green', '✓', 'rendezve:   2, 3, 6, 6, 6, 6, 8, 8, 8, 10')),
      S('Az új értékelések tehát 3, 6 és 10, valamilyen sorrendben. Az 1 meg 8 azért nem kell, mert 1-esnél a terjedelem már 9 lenne. Itt a teljes esetvizsgálat ér 7 pontot, a jó tipp önmagában nem!', valasz('<b>3, 6, 10</b>'), pontok('összeg: 2 + terjedelem: 1 + első eset: 2 + második eset: 2')),
    ] },
    // 17–18
    { kicker: '7. feladat', title: 'Túl sok adat', steps: [
      KARTYA('A hetedik 2025 májusából, 3 pontért. Egy iskola 510 tanulójának év végi átlagairól ezt tudjuk: vannak köztük kitűnők, 5,0 átlaggal. A terjedelem 2,4, a módusz 3,8, a medián 4,0, az átlag 4,2, a szórás 0,9, az alsó kvartilis 3,3, a felső 4,6. Készíts sodrófadiagramot!',
        7, 2, '2025. május · emelt, II. rész, 5. c)', 3, 'Egy iskolának 510 tanulója van, közülük 33 kitűnő (5,0 átlagú). Az 510 tanuló év végi tanulmányi átlagairól még a következőket tudjuk: az év végi átlagok terjedelme 2,4; módusza 3,8; mediánja 4,0; átlaga 4,2; szórása 0,9; alsó kvartilise 3,3; felső kvartilise 4,6.\nc) Készítsen a tanulók év végi tanulmányi átlagairól sodrófadiagramot!'),
    ] },
    { kicker: '7. feladat', title: '7. megoldás: melyik öt szám kell?', steps: [
      S('A sodrófadiagramhoz öt szám kell: minimum, alsó kvartilis, medián, felső kvartilis, maximum. A módusz, az átlag és a szórás itt csak elterelés!', TR('d', F7, 'dobozdiagram: 2,6; 3,3; 4; 4,6; 5'), OTLET('nem kell: módusz, átlag, szórás')),
      S('A két kvartilis és a medián adott: 3,3, 4,0 és 4,6.', M('d', 'd0_t+d0_f1+d0_f3', 'd0_m+d0_f2'), sor('blue', '1', 'Q₁ = 3,3,   medián = 4,0,   Q₃ = 4,6')),
      S('A maximum nincs kimondva, de vannak kitűnő tanulók, tehát 5.', sor('purple', '2', 'van kitűnő   ⟶   maximum = 5')),
      S('A minimum a terjedelemből jön: 5 mínusz 2,4, az 2,6.', M('d', 'd0_b+d0_f0+d0_f4'), sor('green', '3', 'minimum = 5 − 2,4 = 2,6')),
      S('A két szélső érték 1 pont, a jó rajz 2 pont. Számegyenes nélkül ne add be, mert akkor az ábra nem mond semmit!', telj(valasz('<b>2,6    3,3    4,0    4,6    5,0</b>')), telj(pontok('minimum és maximum: 1 + helyes diagram: 2'))),
    ] },
    // 19–21
    { kicker: '8. feladat', title: 'Hatvan tojás', steps: [
      KARTYA('A nyolcadik 2026 októberéből, 6 pontért. 60 tojás tömegét látod grammban, növekvő sorrendben, oszloponként lefelé olvasva. Add meg a minimumot, a kvartiliseket, a mediánt és a maximumot, és ábrázold dobozdiagramon! A rajzhoz kerekíthetsz egész grammra.',
        8, 3, '2026. október · emelt, 4. b)', 6, 'A táblázat 60 tojás tömegét tartalmazza, grammban mérve, monoton növekedő sorrendben.\nb) Adja meg a minimumot, az alsó kvartilist, a mediánt, a felső kvartilist és a maximumot, és ábrázolja a tojások tömegének eloszlását dobozdiagramon! (A pontos értékeket írja, de az ábrázolás során az adatokat kerekítheti egész grammra.)', TR('t', T8, 'hatvan tojás tömege tíz sorban és hat oszlopban')),
    ] },
    { kicker: '8. feladat', title: '8. megoldás: hányadik adat kell?', steps: [
      S('Minden oszlopban 10 adat van. A minimum az első, a maximum az utolsó.', TR('t', T8, 'hatvan tojás tömege'), cs('t', { szin: [['h0_0', 'sarga'], ['h9_5', 'sarga']] }), sor('amber', '1', 'minimum: 55,29,   maximum: 69,59')),
      S('60 adat mediánja a 30. és a 31. átlaga. A 30. a harmadik oszlop alja, a 31. a negyedik teteje.', cs('t', { szin: [['h9_2', 'piros'], ['h0_3', 'piros']] }), sor('red', '2', '(61,03 + 61,38) : 2 = 61,205')),
      S('Az alsó fél 30 adat, a mediánja a 15. és a 16. átlaga. A második oszlop ötödik és hatodik száma: 59,26.', cs('t', { szin: [['h4_1', 'zold'], ['h5_1', 'zold']] }), sor('green', '3', '(59,03 + 59,49) : 2 = 59,26')),
      S('A felső félé a 45. és a 46.: 64,14.', cs('t', { szin: [['h4_4', 'lila'], ['h5_4', 'lila']] }), sor('purple', '4', '(63,90 + 64,38) : 2 = 64,14')),
      S('A legfontosabb: ne az értékekkel, hanem a sorszámokkal kezdj! Tipikus hiba: soronként olvassák a táblázatot, pedig oszloponként nő.', telj(jegyzet('Először a sorszám (15–16., 30–31., 45–46.), utána az érték!'))),
    ] },
    { kicker: '8. feladat', title: '8. megoldás: a dobozdiagram', steps: [
      S('Kerekítve: 55, 59, 61, 64 és 70 gramm. Ezt szabad a rajzhoz, de a táblázatba a pontos értékek kellenek.', TR('d', F8, 'dobozdiagram: 55; 59; 61; 64; 70 gramm'), sor('blue', '1', '55,   59,   61,   64,   70')),
      S('Doboz 59-től 64-ig, benne a medián 61-nél.', M('d', 'd0_t+d0_f1+d0_f3', 'd0_m+d0_f2'), sor('purple', '2', 'doboz: 59–64,   medián: 61')),
      S('A két bajusz 55-ig és 70-ig ér.', M('d', 'd0_b+d0_f0+d0_f4'), sor('green', '3', 'bajuszok: 55-ig és 70-ig')),
      S('Mit látsz rajta? A tojások középső fele 59 és 64 gramm közötti, vagyis 5 grammon belül van.', MIT('a tojások kb. fele 59 és 64 g között van')),
      S('Mind az öt érték kiszámítása és a rajz együtt 6 pont.', telj(pontok('szélső értékek: 1 + Q₁: 1 + medián: 1 + Q₃: 1 + diagram: 2'))),
    ] },
    // 22
    { kicker: 'Házi kihívás', title: 'Házi kihívás 🏠', steps: [
      S('A házi kihívás! Tíz adat átlaga 8, szórása 3. Hozzáveszünk egy tizenegyediket, a 19-et. a) Mennyi az új átlag? b) Mennyi az új szórás?',
        telj({ t: 'feladat', n: 0, szint: 3, html: 'Tíz adat átlaga 8, szórása 3. Hozzáveszünk egy tizenegyedik adatot, a 19-et.\na)  Mennyi az új átlag?\nb)  Mennyi az új szórás?' })),
      S('Segítség: az átlagból összeget, a szórásból négyzetösszeget számolj!', telj(OTLET('négyzetösszeg = 10 · (3² + 8²)'))),
      S('Az eredmény itt van, hogy ellenőrizd magad.', telj(jegyzet('Eredmény: a) 9      b) √(1091 : 11 − 81) ≈ 4,26'))),
      S('És két hivatalos feladat, ha még gyakorolnál: 2021 októberéből az 5. a), és 2024 októberéből az 5. a).', telj(sor('blue', '📚', 'További gyakorlásra:\n2021. október 5. a)  ⟶  7;  ≈ 5,02          2024. október 5. a)  ⟶  2,33;  0,745'))),
    ] },
    // 23
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Átlagból mindig összeget csinálj, azzal lehet számolni.', sor('blue', '1', 'átlag ⟶ összeg = darabszám · átlag')),
      S('Szórásnál ne felejtsd el a gyakoriságokat!', sor('purple', '2', 'szórás: minden négyzetet a gyakorisággal szorozz')),
      S('Hiányzó adatnál a terjedelem és a módusz esetekre bontást kér.', sor('amber', '3', 'hiányzó adat: összeg, aztán esetek')),
      S('Dobozdiagramnál előbb számold ki, hányadik adat kell.', sor('green', '4', 'dobozdiagram: öt szám, először a sorszámok')),
      S('Nyolc hivatalos feladat, 45 pont: ez szép munka volt! A következő téma a statisztikai elemzés és a manipuláció. Szia!', eredmeny('45 pont a zsebedben! 💪')),
    ] },
  ],
};
