// Érettségi · 7. Arány, százalék, pénzügyek · 7.1 Egyenes és fordított arányosság, arányos osztás · FELADATMEGOLDÁS (középszint)
// Nyolc hivatalos (OH) érettségi feladat (25 pont), a szöveg a feladatlapokról, a pontozás a javítási-értékelési útmutatókból;
// egy saját gyakorló feladat (méretarány) és a házi kihívás. A tananyag példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
const VON = A.VON;

// ---- a képernyő: 16 : 9 arányú téglalap, 6 oszlop és 4 sor; kulcsok: keret (látszik), c (egy kis téglalap kiemelve), m (16a, 9a), k (16a/6, 9a/4) ----
const SW = 720, SH = 405, SX = 110, SY = 70;
let racs = `<rect x="${SX}" y="${SY}" width="${SW}" height="${SH}" fill="#ffffff" stroke="${VON}" stroke-width="6"/>`;
for (let i = 1; i < 6; i++) racs += `<path d="M${SX + i * SW / 6} ${SY}V${SY + SH}" stroke="${VON}" stroke-width="3"/>`;
for (let j = 1; j < 4; j++) racs += `<path d="M${SX} ${SY + j * SH / 4}H${SX + SW}" stroke="${VON}" stroke-width="3"/>`;
const KEPERNYO = A.svg(SX + SW + 40, SY + SH + 40,
  A.resz('c', `<rect data-sz="" x="${SX}" y="${SY}" width="${SW / 6}" height="${SH / 4}" fill="${A.C.sarga}"/>`, true)
  + A.resz('keret', racs)
  + A.resz('m', A.tx(SX + SW / 2, SY - 36, '16a', 44, { c: A.TON.blue }) + A.tx(SX - 50, SY + SH / 2, '9a', 44, { c: A.TON.blue }), true)
  + A.resz('k', A.tx(SX + SW / 12, SY + SH / 8 - 16, '16a/6', 30, { c: A.TON.purple }) + A.tx(SX + SW / 12, SY + SH / 8 + 18, '9a/4', 30, { c: A.TON.purple }), true), 620);

module.exports = {
  id: 'erettsegi_7_1_aranyossag_feladatmegoldas',
  course: 'Érettségi · 7. Arány, százalék, pénzügyek',
  lesson: 'Arányosság – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megismerted az arányosságot. Most nyolc igazi érettségi feladaton gyakorolunk, ez 25 pont, és lesz egy gyakorló feladat is.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy 4 tagú zenekar 12 perc alatt játszik el egy zeneművet. Mennyi idő alatt játssza el ugyanezt egy 8 tagú zenekar? A választ a végén kapod meg.',
      show: [{ t: 'emojik', e: ['🎻', '🎺'], at: 0.15 }, { t: 'iras', text: '4 zenész → 12 perc', at: 0.35 }, { t: 'iras', text: '8 zenész → ?', at: 0.6 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz egyenes és fordított arányosság, arányos osztás, egy térkép, egy képernyő és egy telek.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Egyenes és fordított arányosság', szo: 'egyenes' }, { html: 'Arányos osztás', szo: 'osztás' },
        { html: 'Térkép', szo: 'térkép' }, { html: 'Képernyő, telek', szo: 'képernyő' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 7. Arány, százalék, pénzügyek · 7.1', title: 'Arányosság – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Csokoládé és kalória', steps: [
      KARTYA('Az első 2022 októberéből. Egy 35 grammos csokiszelet csomagolásán az áll, hogy 100 gramm 520 kilokalóriát tartalmaz. Hány kilokalória van a szeletben?', 1, 1, '2022. október · I. rész, 4. feladat', 2,
        'Egy 35 g tömegű csokoládészelet csomagolásán az olvasható, hogy 100 g termék 520 kcal energiát tartalmaz. Hány kcal energiát tartalmaz ez a csokoládészelet?'),
      { say: 'Az energia egyenesen arányos a tömeggel. 1 grammban 5,2 kilokalória van, 35 grammban 35-ször ennyi: 182.', show: sor('blue', '1', '100 g → 520 kcal   ⟶   1 g → 5,2 kcal   ⟶   35 g → 35 · 5,2 = 182 kcal') },
      { say: 'Gyorsabban: a 35 gramm a 100-nak 0,35-szöröse, így 0,35-ször 520, az is 182.', show: [sor('purple', '2', '0,35 · 520 = 182'), ELL(`${T('182', '35')} = 5,2 = ${T('520', '100')} ✓`)] },
      { say: 'A szelet 182 kilokalóriát tartalmaz. Ez 2 pont.', show: valasz('<b>182 kcal</b>          (2 pont)') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Viharjelzés a Balatonon', steps: [
      KARTYA('A második 2024 októberéből. Elsőfokú viharjelzésnél a lámpák percenként 45-ször, másodfokúnál 90-szer villannak fel. Milyen jelzés van érvényben, ha 12 másodperc alatt 9 felvillanást látunk?', 2, 1, '2024. október · II. rész, 18. a)', 2,
        'A viharjelzésnek három fokozata van. Ha a szél sebessége 45–60 km/h között várható, akkor <b>elsőfokú</b> viharjelzés van, a lámpák percenként <b>45-ször</b> villannak fel, egyenlő időközönként. 60 km/h-nál erősebb várható széllökések esetén <b>másodfokú</b> viharjelzés van, a lámpák percenként <b>90-szer</b> villannak fel, egyenlő időközönként.\na) Milyen viharjelzési fokozat van érvényben, ha 12 másodperc alatt 9 felvillanást látunk?'),
      { say: 'Egy perc 60 másodperc, ez a 12 másodperc ötszöröse. A felvillanások száma egyenesen arányos az idővel, így egy perc alatt ötször 9, az 45 felvillanás.', show: sor('blue', '1', '60 s = 5 · 12 s   ⟶   5 · 9 = 45 felvillanás percenként') },
      { say: 'Percenként 45 felvillanás: elsőfokú viharjelzés.', show: [valasz('<b>elsőfokú</b> viharjelzés          (2 pont)'), ELL('45 felvillanás/perc ⟶ 12 s alatt 45 : 5 = 9 ✓')] },
      { say: 'A tipikus hiba: a 12 másodpercet összevetni a perccel, átváltás nélkül. Mindig azonos időegységre hozd!', show: jegyzet('12 másodperc és 1 perc: előbb azonos egységre!') },
    ] },
    // 4
    { kicker: '3. feladat', title: 'Teherautók és fordulók', steps: [
      KARTYA('A harmadik 2023 októberéből. Öt egyforma teherautó mindegyikének nyolcszor kellene fordulnia, hogy az összes homokot odaszállítsák. Hány fordulóval tudná ezt négy ugyanekkora teherautó?', 3, 1, '2023. október · I. rész, 2. feladat', 2,
        'Egy építkezésre teherautókkal szállítják a homokot. Öt egyforma teherautó mindegyikének nyolcszor kellene fordulnia, hogy az összes homokot odaszállítsák. Hány fordulóval tudná odaszállítani ugyanezt a mennyiségű homokot négy ugyanekkora teherautó?'),
      { say: 'Kevesebb teherautónak többször kell fordulnia: ez fordított arányosság. Kezdjük az állandó szorzattal: 5-ször 8, az 40 forduló kell összesen.', show: sor('purple', '1', 'összesen:   5 · 8 = 40 forduló') },
      { say: 'Ezt a 40 fordulót most négy teherautó osztja el: 40 osztva 4-gyel, az 10.', show: [sor('green', '2', '40 : 4 = 10 forduló teherautónként'), ELL('4 · 10 = 40 = 5 · 8 ✓')] },
      { say: 'Négy teherautó mindegyikének 10-szer kell fordulnia. Ez 2 pont. Aki 6,4-et kapott, egyenes arányossággal számolt.', show: valasz('teherautónként <b>10 forduló</b>          (2 pont)') },
    ] },
    // 5
    { kicker: '4. feladat', title: 'Négyszer annyi pont', steps: [
      KARTYA('A negyedik 2024 októberéből. Bélának 4-szer annyi pontja van, mint Andrásnak, és együtt 6500 pontjuk van. Hány pontja van Bélának?', 4, 1, '2024. október · I. rész, 9. feladat', 2,
        'Egy számítógépes játékban Bélának 4-szer annyi pontja van, mint Andrásnak. Hány pontja van Bélának, ha kettejüknek együtt 6500 pontjuk van?'),
      { say: 'Ez rejtett arányos osztás: Béla és András pontjainak aránya 4 az 1-hez. Legyen András pontszáma x, akkor Béláé 4x. Együtt 6500: x plusz 4x egyenlő 6500.', show: [sor('blue', '•', 'András: x,   Béla: 4x'), lev('x + 4x', '6500', 'összevonás')] },
      { say: 'Vagyis 5x egyenlő 6500. Osztunk 5-tel: x egyenlő 1300. Béla 4x-et kap: 4-szer 1300, az 5200.', show: [lev('5x', '6500', ': 5'), lev('x', '1300'), lev('4x', '5200', 'Béla pontjai'), ELL('5200 + 1300 = 6500,   5200 = 4 · 1300 ✓')] },
      { say: 'Bélának 5200 pontja van. A tipikus hiba: 6500-at osztani 4-gyel. A 4-szeres azt jelenti, hogy 5 egyforma rész van!', show: valasz('Bélának <b>5200</b> pontja van          (2 pont)') },
    ] },
    // 6
    { kicker: '5. feladat', title: 'Autóbérlés: csapda!', steps: [
      KARTYA('Az ötödik 2023 októberéből. Legfeljebb 5 napra 7500 forint a napi díj, legalább 6 napra 6300 forint. Mennyivel magasabb a teljes díj, ha 5 helyett 6 napra béreljük az autót?', 5, 1, '2023. október · I. rész, 5. feladat', 2,
        'Egy autók bérbeadásával foglalkozó cég honlapja szerint ha legfeljebb 5 napra bérlünk egy bizonyos típust, akkor a bérlés díja 7500 Ft/nap. Ha legalább 6 napra béreljük ugyanezt a típust, akkor a bérlés díja csak 6300 Ft/nap. Mennyivel magasabb a teljes bérleti díj, ha 5 nap helyett 6 napra béreljük ezt a típust?'),
      { say: 'Itt a teljes díj nem egyenesen arányos a napok számával, mert a napi díj változik! Számoljuk ki külön mindkettőt. 5 nap: 5-ször 7500, az 37 500 forint.', show: sor('blue', '1', '5 nap:   5 · 7500 = 37 500 Ft') },
      { say: '6 nap: 6-szor 6300, az 37 800 forint.', show: sor('blue', '2', '6 nap:   6 · 6300 = 37 800 Ft') },
      { say: 'A különbség csak 300 forint! Egy napot szinte ingyen kapsz.', show: [valasz('<b>300 Ft</b>-tal magasabb          (2 pont)'), ELL('37 500 + 300 = 37 800 ✓')] },
      { say: 'A tipikus hiba: 7500-at mondani, mintha egy nappal több egy napidíjjal lenne drágább. Ha a napi díj változik, nincs egyenes arányosság!', show: jegyzet('Változó egységár ⟶ nem egyenes arányosság: mindkét esetet külön számold ki!') },
    ] },
    // 7
    { kicker: '6. feladat', title: 'Egy négyszög szögei', steps: [
      KARTYA('A hatodik 2021 májusából. Egy négyszög belső szögeinek aránya 1 a 2-höz a 3-hoz a 4-hez. Hány fokos a legnagyobb szög? Indokolj!', 6, 2, '2021. május · I. rész, 4. feladat', 4,
        'Egy négyszög belső szögeinek aránya 1 : 2 : 3 : 4.\nHány fokos a négyszög legnagyobb szöge? Válaszát indokolja!'),
    ] },
    // 8
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'A rejtett összeg: egy négyszög belső szögeinek összege 360 fok. Ezt le kell írnod, mert az indoklás része!', show: sor('blue', '1', 'négyszög belső szögeinek összege:   360°') },
      { say: 'Legyen a legkisebb szög alfa. Akkor a többi 2 alfa, 3 alfa és 4 alfa, és ezek összege 360 fok. Összevonva 10 alfa egyenlő 360 fok.', show: [lev('α + 2α + 3α + 4α', '360°', 'összevonás'), lev('10α', '360°', ': 10')] },
      { say: 'Osztunk 10-zel: alfa egyenlő 36 fok. A legnagyobb szög ennek négyszerese: 144 fok.', show: [lev('α', '36°', '· 4'), lev('4α', '144°')] },
      { say: 'Ellenőrzés: a négy szög 36, 72, 108 és 144 fok. Az összegük 360.', show: ELL('36° + 72° + 108° + 144° = 360° ✓') },
      { say: 'A legnagyobb szög 144 fokos.', show: valasz('a legnagyobb szög <b>144°</b>') },
      { say: 'Ez 4 pont: az egyenlet 2, az alfa 1, a legnagyobb szög 1. Ha csak az eredményt írod le, kevesebbet kapsz, mert indoklást kértek.', show: pontok('α + 2α + 3α + 4α = 360°: 2 pont + α = 36°: 1 pont + 144°: 1 pont') },
    ] },
    // 9
    { kicker: '7. feladat', title: 'Turistatérkép', steps: [
      KARTYA('A hetedik egy gyakorló feladat. Egy 1 a 25 ezerhez méretarányú térképen egy tó hossza 9,6 centi. Hány kilométer a tó valódi hossza? És hány centi lesz a tó egy 1 a 60 ezerhez méretarányú térképen?', 7, 2, GY, null,
        'Egy 1 : 25 000 méretarányú turistatérképen egy tó hossza 9,6 cm.\na) Hány km a tó valódi hossza?\nb) Hány cm hosszú a tó egy 1 : 60 000 méretarányú térképen?'),
    ] },
    // 10
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'Az a) részben térképről valóságra megyünk: szorzunk 25 ezerrel. 9,6-szor 25 ezer, az 240 ezer centi.', show: sor('blue', 'a', '9,6 cm · 25 000 = 240 000 cm') },
      { say: 'Kilométerre öt nullát vágunk le: 2,4 kilométer.', show: sor('blue', '1', '240 000 cm = 2400 m = 2,4 km') },
      { say: 'A b) részben a valóságból térképre megyünk: a centiben kifejezett hosszt osztjuk 60 ezerrel. 240 ezer osztva 60 ezerrel, az 4 centi.', show: sor('purple', 'b', '240 000 cm : 60 000 = 4 cm') },
      { say: 'Ellenőrzés: 4 centi a 60 ezres térképen 240 ezer centi, ugyanannyi, mint a másikon.', show: ELL('4 · 60 000 = 240 000 = 9,6 · 25 000 ✓') },
      { say: 'A tó 2,4 kilométer hosszú, és a másik térképen 4 centi.', show: valasz('a)  <b>2,4 km</b>          b)  <b>4 cm</b>') },
      { say: 'Figyeld meg: a nagyobb M kisebb rajzot ad. Az 1 a 60 ezerhez térkép kisebb méretarányú, ezért lett rövidebb a tó.', show: jegyzet('Nagyobb M ⟶ kisebb rajz: 1 : 60 000-en rövidebb a tó, mint 1 : 25 000-en.') },
    ] },
    // 11
    { kicker: '8. feladat', title: 'Képernyő, 24 kis téglalap', steps: [
      KARTYA('A nyolcadik 2021 októberéből, 5 pontért. Egy online órán 24 egybevágó kis téglalap tölti ki a képernyőt, 4 sorban és 6 oszlopban. A képernyő vízszintes és függőleges oldalának aránya 16 a 9-hez. Mi egy kis téglalap oldalainak aránya?', 8, 3, '2021. október · II. rész, 18. b)', 5,
        'A távoktatás időszakában ennek az osztálynak a tagjai a tanárral együtt 24-en vesznek részt az alap-matematikaórákon. Az órákon használt online alkalmazás 4 sorban és 6 oszlopban rendezi el a résztvevőket megjelenítő egybevágó kis téglalapokat úgy, hogy ezek kitöltik a teljes képernyőt. Stefi számítógépén a képernyő vízszintes és függőleges oldalának aránya 16 : 9.\nb) Adja meg egy kis téglalap vízszintes és függőleges oldalának arányát két egész szám hányadosaként!'),
    ] },
    // 12
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'Rajzoljuk le! A képernyő oldalai legyenek 16a és 9a, így az arányuk biztosan 16 a 9-hez.', show: [{ ...A.abra('kp', KEPERNYO, 'a képernyő 6 oszlopra és 4 sorra osztva'), bal: true, w: 620 }, cs('kp', { mutat: ['m'] }), sor('blue', '1', 'képernyő:   16a  és  9a')] },
      { say: 'Egy kis téglalap vízszintes oldala a 16a hatoda, mert 6 oszlop van. A függőleges oldala a 9a negyede, mert 4 sor van.', show: [cs('kp', { mutat: ['c', 'k'] }), sor('blue', '2', `vízszintes: ${T('16a', '6')},      függőleges: ${T('9a', '4')}`)] },
      { say: 'A kettő aránya: 16a per 6, osztva 9a per 4-gyel. Osztás helyett a reciprokkal szorzunk, és az a kiesik.', show: sor('purple', '3', `${T('16a', '6')} : ${T('9a', '4')} = ${T('16a', '6')} · ${T('4', '9a')} = ${T('64', '54')}`) },
      { say: '64 per 54, egyszerűsítve 32 per 27.', show: sor('green', '4', `${T('64', '54')} = ${T('32', '27')}`) },
      { say: 'Ellenőrzés: 6 kis téglalap egymás mellett 6-szor 32, az 192. 4 egymás alatt 4-szer 27, az 108. 192 a 108-hoz, osztva 12-vel, 16 a 9-hez.', show: ELL('(6 · 32) : (4 · 27) = 192 : 108 = 16 : 9 ✓') },
      { say: 'Egy kis téglalap oldalainak aránya 32 a 27-hez. Ez 5 pont, minden lépés egy pont.', show: [valasz(`${T('32', '27')}   (32 : 27)`), pontok('16a, 9a: 1 + 16a/6: 1 + 9a/4: 1 + arány felírása: 1 + 32/27: 1')] },
    ] },
    // 13
    { kicker: '9. feladat', title: 'Bálint telke', steps: [
      KARTYA('A kilencedik 2022 májusából, 6 pontért. Bálint telke téglalap alakú, a szomszédos oldalak aránya 3 a 4-hez, a területe 1,47 hektár. Mekkora a telek kerülete?', 9, 3, '2022. május · II. rész, 15. c)', 6,
        'Bálint telke téglalap alakú. A telek szomszédos oldalainak aránya 3 : 4, területe 1,47 hektár (1 hektár = 10 000 m<sup>2</sup>).\nc) Mekkora ennek a teleknek a kerülete?'),
    ] },
    // 14
    { kicker: '9. feladat', title: '9. megoldás', steps: [
      { say: 'Először a mértékegység: 1,47 hektár az 14 700 négyzetméter.', show: sor('blue', '1', '1,47 ha = 1,47 · 10 000 m² = 14 700 m²') },
      { say: 'Az oldalak aránya 3 a 4-hez, ezért legyenek az oldalak 3a és 4a méter.', show: sor('blue', '2', 'oldalak:   3a  és  4a   (méterben)') },
      { say: 'Most nem az összeg adott, hanem a szorzat, a terület! 3a-szor 4a egyenlő 14 700, vagyis 12a négyzet egyenlő 14 700.', show: [lev('3a · 4a', '14 700', 'beszorzás'), lev('12a²', '14 700', ': 12')] },
      { say: 'Osztunk 12-vel: a négyzet egyenlő 1225. Gyököt vonunk, és mivel a pozitív, a egyenlő 35.', show: [lev('a²', '1225', '√   (a > 0)'), lev('a', '35')] },
      { say: 'Az oldalak: 3-szor 35, az 105, és 4-szer 35, az 140 méter. A kerület 2-szer 245, az 490 méter.', show: [sor('green', '3', '3a = 3 · 35 = 105 m,   4a = 4 · 35 = 140 m'), sor('green', '4', 'K = 2 · (105 + 140) = 490 m')] },
      { say: 'Ellenőrzés: 105-ször 140 az 14 700 négyzetméter, és 105 a 140-hez, osztva 35-tel, 3 a 4-hez.', show: ELL('105 · 140 = 14 700 m²,   105 : 140 = 3 : 4 ✓') },
      { say: 'A telek kerülete 490 méter.', show: valasz('K = <b>490 m</b>') },
    ] },
    // 15
    { kicker: '9. feladat', title: 'Pontozás és a csapda', steps: [
      { say: 'Ez 6 pont: a két oldal felírása, az egyenlet, az a értéke 2 pont, az oldalak és a kerület egy-egy pont.', show: pontok('3a, 4a: 1 + 3a · 4a = 14 700: 1 + a = 35: 2 + 105 és 140 m: 1 + K = 490 m: 1') },
      { say: 'A tipikus hiba: a területet osztják 7 részre, mintha arányos osztás lenne. De a terület nem az oldalak összege, hanem a szorzata!', show: sor('red', '!', '14 700 : 7 = 2100? ✗ – a terület az oldalak <b>szorzata</b>, nem az összege') },
      { say: 'A másik hiba a hektár: 1,47 hektár nem 1470 négyzetméter. Egy hektár 10 ezer négyzetméter.', show: sor('red', '!', '1 ha = 10 000 m²,   1,47 ha = 14 700 m²') },
      { say: 'A tanulság: az arányból mindig betűs oldalakat írj fel, és a feladat szerint kösd össze őket: összeggel vagy szorzattal.', show: jegyzet('Arányból betűs oldalak: 3a, 4a – utána összeg vagy szorzat, ahogy a feladat kéri.') },
    ] },
    // 16
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a zenekar', steps: [
      { say: 'És itt a videó eleji kérdés! Egy 4 tagú zenekar 12 perc alatt játszik el egy zeneművet. Mennyi idő alatt játssza el egy 8 tagú?', show: sor('blue', '❓', '4 zenész → 12 perc;      8 zenész → ?') },
      { say: 'Aki 6 percet mond, fordított arányosságra gondolt, mint a festőknél. De a zenészek nem osztják fel egymás közt a darabot: mindenki végig játszik!', show: sor('red', '✗', '6 perc? – a zenészek nem osztják fel a munkát') },
      { say: 'Ugyanannyi ideig tart, 12 percig. A zenészek száma és az idő között nincs semmilyen arányosság.', show: valasz('ugyanúgy <b>12 perc</b>') },
      { say: 'A tanulság: mielőtt számolsz, kérdezd meg, tényleg arányos-e a két mennyiség!', show: jegyzet('Számolás előtt: tényleg arányos a két mennyiség?') },
    ] },
    // 17
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Fordított arányosságnál először az állandó szorzatot számold ki: 40 forduló, 36 festőnap.', show: sor('purple', '1', 'fordított: először az állandó szorzat (5 · 8 = 40 forduló)') },
      { say: 'A „négyszer annyi” arányos osztás: 4 a 1-hez, öt rész.', show: sor('blue', '2', '„4-szer annyi” ⟶ 4 : 1 ⟶ 5 rész') },
      { say: 'A rejtett összeg: négyszögnél 360 fok, háromszögnél 180. Írd le, mert az indoklás része.', show: sor('blue', '3', 'szögek összege: háromszög 180°, négyszög 360°') },
      { say: 'Mértékegység: másodperc és perc, hektár és négyzetméter, centi és kilométer.', show: sor('amber', '4', '1 perc = 60 s,   1 ha = 10 000 m²,   1 km = 100 000 cm') },
      { say: 'És ha változik az egységár, vagy van alapdíj, nincs arányosság: számold ki mindkét esetet külön.', show: sor('red', '5', 'változó ár, alapdíj ⟶ nincs arányosság') },
    ] },
    // 18
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: nyolc érettségi feladat, 25 pont, és egy gyakorló feladat! Jöjjön a házi kihívás: egy háromszög kerülete 60 centi, az oldalai 3 a 4-hez az 5-höz aránylanak. Mekkora a területe?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Egy háromszög kerülete 60 cm, oldalainak aránya 3 : 4 : 5.\nMekkora a háromszög területe?' } },
      { say: 'Segítség: először arányos osztással kiszámolod az oldalakat. Utána nézd meg, nem derékszögű-e a háromszög!', show: jegyzet('Tipp: arányos osztás, aztán Pitagorasz-tétel: derékszögű?') },
      { say: 'Ezzel az arányosság a zsebedben van. Szia!', show: eredmeny('Megvan az arányosság! 💪') },
    ] },
  ],
};
