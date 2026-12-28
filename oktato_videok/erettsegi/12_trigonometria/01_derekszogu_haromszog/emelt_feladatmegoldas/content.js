// Érettségi · Emelt szint · 12. Trigonometria · 12.1 Hegyesszögek szögfüggvényei, derékszögű háromszög · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2022. máj. 6. a)–b) (5 + 3 p), 2023. okt. 2. a) (4 p) – összesen 12 pont, a pontozás a javítási-értékelési útmutatókból.
// Kevés az ide tartozó hivatalos feladat, ezért öt saját, emelt szintű gyakorló feladat (hajó, kilátó antennával, sin α + cos α becslése, szíjhajtás, torony térben),
// fejtörő (szabályos háromszög rácspontokon) és házi kihívás.
// Csak visszautalás: 2022. máj. 3. b), 2023. okt. 5. b) – 11.7 E; 2023. okt. 2. c) – 11.6 E. Más témakörnek (14.): 2020. okt. 7. b), 2022. máj. 6. c), 2023. okt. 2. b), 2026. okt. 3. a).
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak121.js.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET } = require('../../../../engine/elemek');
const D = require('../abrak121');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const AB = D.AB;
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5, show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const FABC = D.harom({ b: 7, a: 4.6, alfa: 'α', also: 'b', jobb: 'a', atfogo: 'c', c: { also: 'zold', jobb: 'kek', atfogo: 'piros' }, sz: 560, pad: 64, hmax: 340 });

module.exports = {
  id: 'erettsegi_12_1_emelt_derekszogu_haromszog_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 12. Trigonometria',
  lesson: 'Hegyesszögek szögfüggvényei – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban több derékszögű háromszöggel dolgoztunk egyszerre. Most emelt szintű feladatokon próbálhatod ki magad.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Vegyél egy négyzetrácsos lapot! Tudsz rá olyan szabályos háromszöget rajzolni, amelynek mindhárom csúcsa pontosan rácspontba esik?',
      show: [{ t: 'emoji', e: '📐', at: 0.15 }, { t: 'iras', text: 'szabályos háromszög rácspontokon?', at: 0.5 }, { t: 'jel', text: '?', at: 0.9 }] },
    { say: 'A választ az első feladat után megkapod. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz egy majdnem szabályos háromszög, egy háztető, egy hajó és egy kilátó, egy bizonyítás, egy szíjhajtás, a végén pedig egy torony a térben.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Háromszög, háztető', szo: 'majdnem' }, { html: 'Hajó és kilátó', szo: 'hajó' },
        { html: 'Bizonyítás, szíjhajtás', szo: 'bizonyítás' }, { html: 'Torony a térben', szo: 'térben' }] } },
    { say: 'Papírt, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Emelt szint · 12. Trigonometria · 12.1', title: 'Hegyesszögek szögfüggvényei – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Géza majdnem szabályos háromszöge', steps: [
      KARTYA('Az első feladat 2022 májusából, az a) és a b) rész 5 meg 3 pontért. Egy egyenlő szárú háromszög csúcsai: A 0, 0; B 82, 0; és C 41, 71. Géza szerint ez szabályos. Határozd meg a szögeit három tizedesjegyre, majd az AC és AB oldal arányát négy tizedesjegyre kerekítve!',
        1, 1, '2022. május · emelt, II. rész, 6. a)–b)', 8, 'Egy egyenlőszárú háromszög csúcsai a derékszögű koordináta-rendszerben A(0; 0), B(82; 0) és C(41; 71). Géza szerint ez a háromszög szabályos.\na) Határozza meg a háromszög szögeit fokban, három tizedesjegyre kerekítve!\nb) Határozza meg a háromszög AC és AB oldalainak arányát négy tizedesjegyre kerekítve!'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: a szögek és az arány', steps: [
      { say: 'Az ábra: a C-ből húzott magasság talppontja F 41, 0, az AB felezőpontja.', show: [AB('g', D.geza(), 'egyenlő szárú háromszög: A(0; 0), B(82; 0), C(41; 71)', 600), cs('g', { mutat: ['m'] }), sor('blue', '1', 'F(41; 0):   AF = 41,   FC = 71')] },
      { say: 'Az AFC háromszögben a tangens 71 per 41. Az alfa 59,9951 fok, és ennyi a béta is.', show: sor('purple', '2', `tg α = ${tort(71, 41)}   ⟶   α = β ≈ 59,9951°`) },
      { say: 'A harmadik szög 180 mínusz a kettő összege, 60,0098 fok.', show: sor('purple', '3', 'γ = 180° − 2α ≈ 60,0098°') },
      { say: 'A b) részben az AC Pitagorasszal gyök 6722. Osztva 82-vel 0,9999.', show: sor('green', 'b', `${tort('AC', 'AB')} = ${tort('√6722', 82)} ≈ <b>0,9999</b>`) },
      { say: 'A szögek három tizedesre: 59,995, még egyszer 59,995, és 60,010 fok. Gézának nincs igaza, de nagyon közel járt!', show: telj(valasz('a) <b>59,995°</b>, <b>59,995°</b>, <b>60,010°</b>      b) <b>0,9999</b>')) },
      { say: 'A gamma 60,010, a végén nullával: a három tizedesjegyet kiírjuk. Rossz kerekítésért pontot vonnak le.', show: telj(pontok('a) tg α: 2 + β: 1 + γ: 1 + kerekítés: 1      b) AC: 1 + arány: 1 + kerekítés: 1')) },
    ] },
    // 4
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: rácspontokon?', steps: [
      { say: 'És itt a videó eleji kérdés! Géza háromszöge rácspontokon majdnem szabályos. Lehet egy ilyen háromszög pontosan szabályos? Tegyük fel, hogy igen, és az oldala a!', show: sor('blue', '1', 'tegyük fel: szabályos, oldala a, a csúcsai rácspontok') },
      { say: 'Az a négyzet egész szám: Pitagorasz szerint két egész szám négyzetének összege.', show: sor('purple', '2', `${N('a')} = ${N('p')} + ${N('q')}   ⟶   <b>egész</b> szám`) },
      { say: 'A területe a magassággal, a-szor szinusz 60 fokkal: gyök 3 per 4-szer a négyzet. A gyök 3 irracionális, ezért ez a terület is irracionális.',
        show: sor('red', '3', `T = ${tort('a · a · sin 60°', 2)} = ${tort('√3', 4)} · ${N('a')}   ⟶   <b>irracionális</b>`) },
      { say: 'De rajzolj köré egy rácsvonalakra illeszkedő téglalapot! Ha levágod a derékszögű háromszögeket, minden levágott terület egész vagy fél. A maradék is ilyen, tehát racionális.',
        show: sor('green', '4', 'befoglaló téglalap − derékszögű háromszögek   ⟶   <b>racionális</b>') },
      { say: 'Egy szám nem lehet egyszerre racionális és irracionális. Ellentmondás, tehát ilyen háromszög nincs!', show: valasz('<b>Nincs</b> ilyen szabályos háromszög.') },
      { say: 'Géza tehát akármilyen nagy koordinátákkal próbálkozhat, a 60 fokot rácspontokon pontosan sosem éri el.', show: jegyzet('Közelíteni lehet (59,995°), pontosan elérni nem!') },
    ] },
    // 5
    { kicker: '2. feladat', title: 'A háztető felülete', steps: [
      KARTYA('A második feladat 2023 októberéből, 4 pontért. Egy családi ház téglatest alakú földszintből és háromoldalú hasáb alakú tetőtérből áll. A ház 8 méter széles, 8,5 méter hosszú, a tető hajlásszöge mindkét oldalon 42 fok. Mekkora a teljes tetőfelület, egész négyzetméterre kerekítve?',
        2, 1, '2023. október · emelt, I. rész, 2. a)', 4, 'Egy családi ház egy téglatest alakú földszinti részből és a rá illeszkedő, háromoldalú egyenes hasáb alakú tetőtérből áll. [Az ábráról: a ház 8 m széles, 8,5 m hosszú, a tető mindkét oldalon 42°-os.]\na) A teljes tetőfelületet cseréppel fedik. Mekkora ez a felület? Válaszát m²-ben, egészre kerekítve adja meg!'),
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: két téglalap', steps: [
      { say: 'Az ábra az elölnézet: a tető egyenlő szárú háromszög, az alapja 8 méter.', show: [AB('h', D.haz(), 'a ház elölnézete: 8 m széles, a tető 42 fokos', 600), sor('blue', '1', 'a tetőfelület: két egybevágó téglalap')] },
      { say: 'A magasság felezi az alapot: a melletti befogó 4 méter, a tető ferde éle az átfogó.', show: [cs('h', { mutat: ['har'] }), sor('purple', '2', `cos 42° = ${tort(4, 's')}   ⟶   s = ${tort(4, 'cos 42°')} ≈ 5,38 m`)] },
      { say: 'Egy téglalap oldalai s és 8,5 méter. Kettő van belőlük: körülbelül 91,5, kerekítve 92 négyzetméter.', show: sor('green', '3', 'A = 2 · 5,3825 · 8,5 ≈ 91,5') },
      { say: 'A tető 92 négyzetméter.', show: valasz('A ≈ <b>92 m²</b>') },
      { say: 'Tipikus hiba, hogy a 8 méterhez a 42 fokot egy derékszögű háromszögben használod, felezés nélkül. És a két tetősíkból az egyiket ne hagyd ki!',
        show: [telj(pontok('cos 42° = 4 / s: 1 + s: 1 + a két téglalap: 1 + kerekítés: 1')), telj(jegyzet('46 m²? Csak az egyik tetősíkot számoltad!'))] },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Csónak a világítótorony felé', steps: [
      KARTYA('A harmadik egy gyakorló feladat. Egy 60 méter magas parti világítótorony tetejéről egy egyenesen közeledő csónakot figyelünk. Először 12 fokos, másfél perc múlva 20 fokos lejtési szögben látszik. Mennyi a csónak átlagsebessége kilométer per órában?',
        3, 2, GY, null, 'Egy 60 m magas parti világítótorony tetejéről egy egyenesen a torony felé közeledő csónakot figyelünk. Először 12°-os, másfél perc múlva 20°-os lejtési szögben látszik.\nMekkora a csónak átlagsebessége km/h-ban?'),
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: két távolság különbsége', steps: [
      { say: 'Az ábra: a csónak az A pontból a B-be ér. A lejtési szögek váltószögei a csónaknál vannak.', show: [AB('c', D.hajo(), '60 m magas torony, a csónak két helyzete A és B', 820), cs('c', { mutat: ['lejt', 'tav'] })] },
      { say: 'A két távolság: 60 per tangens 12 fok, 282,3 méter, és 60 per tangens 20 fok, 164,8 méter.', show: [sor('blue', '1', `TA = ${tort(60, 'tg 12°')} ≈ 282,3 m`), sor('blue', '2', `TB = ${tort(60, 'tg 20°')} ≈ 164,8 m`)] },
      { say: 'A csónak a különbséget tette meg: 117,4 métert, másfél perc alatt.', show: sor('purple', '3', 'BA ≈ 117,4 m    1,5 perc = 90 s') },
      { say: 'Másodpercenként 1,305 méter. Szorozd 3,6-tal: 4,7 kilométer per óra.', show: valasz(`v ≈ ${tort('117,4', 90)} · 3,6 ≈ <b>4,7 km/h</b>`) },
      { say: 'Ne a két szög különbségével számolj! 8 fokhoz nem tartozik derékszögű háromszög az ábrán.', show: telj(jegyzet('60 : tg(20° − 12°) értelmetlen: a távolságokat vond ki, ne a szögeket!')) },
    ] },
    // 9
    { kicker: '4. feladat', title: 'A kilátó és az antenna', steps: [
      KARTYA('A negyedik is gyakorló feladat. Egy sík terepen álló kilátó csúcsát az A pontból 28 fokos emelkedési szögben látjuk. A torony felé 40 métert sétálva, a B pontból már 43 fokosban. A mérőműszer 1,5 méter magasan van. Milyen magas a kilátó? És ha a tetején egy 6 méteres antenna áll, mekkora szögben látszik az antenna a B pontból?',
        4, 3, GY, null, 'Sík terepen álló kilátó csúcsát az A pontból 28°-os, a kilátóhoz 40 m-rel közelebbi B pontból 43°-os emelkedési szögben látjuk. A mérőműszer 1,5 m magasan van.\na) Milyen magas a kilátó?\nb) A kilátó tetején 6 m magas antenna áll. Mekkora szögben látszik az antenna a B-beli műszerből?'),
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: a magasság', steps: [
      { say: 'Az ábra: a műszer magassága fölötti rész legyen h 1. A rajzon a műszert nagyítva látod.', show: [AB('k', D.kilato(), 'kilátó két mérőpontból: 28 és 43 fok, 40 m', 700), cs('k', { mutat: ['x'] }), sor('blue', '1', `x = ${tort('h<sub>1</sub>', 'tg 43°')}`)] },
      { say: 'A távolabbi pontból 40 plusz x a melletti befogó.', show: sor('blue', '2', `40 + x = ${tort('h<sub>1</sub>', 'tg 28°')}`) },
      { say: 'Kivonva az x kiesik. A h 1 körülbelül 49,48 méter.', show: sor('purple', '3', 'h<sub>1</sub> ≈ 40 : 0,8084 ≈ 49,48 m') },
      { say: 'A műszer magasságát hozzáadjuk: a kilátó körülbelül 51 méter magas.', show: valasz('49,48 + 1,5 ≈ <b>51,0 m</b>') },
      { say: 'Az 1,5 métert csak a végén add hozzá! A két derékszögű háromszögben még nincs benne.', show: telj(jegyzet('A műszer magassága nem része a derékszögű háromszögnek!')) },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: az antenna látószöge', steps: [
      { say: 'Az antenna csúcsa a műszer szintje fölött 49,48 plusz 6, vagyis 55,48 méter magasan van.', show: [AB('k', D.kilato(), 'kilátó, a tetején 6 méteres antenna', 700), cs('k', { mutat: ['x', 'ant'] }), sor('blue', '1', '49,48 + 6 = 55,48 m')] },
      { say: 'A B pont vízszintes távolsága x, 49,48 per tangens 43 fok, 53,06 méter.', show: sor('blue', '2', 'x ≈ 49,48 : tg 43° ≈ 53,06 m') },
      { say: 'Az antenna csúcsához tartozó szög tangense 55,48 per 53,06: ez 46,28 fok.', show: sor('purple', '3', `tg δ = ${tort('55,48', '53,06')}   ⟶   δ ≈ 46,28°`) },
      { say: 'Az antenna a két látósugár közé esik: 46,28 mínusz 43, az 3,3 fok.', show: valasz('46,28° − 43° ≈ <b>3,3°</b>') },
      { say: 'Tipikus hiba: 6 per 53,06-ból visszakeresni 6,5 fokot. Az antenna nem a talajszinten áll, ezért annak a háromszögnek nincs derékszöge!',
        show: telj(jegyzet('6 : 53,06 ⟶ 6,5°? Ott nincs derékszögű háromszög!')) },
    ] },
    // 12
    { kicker: '5. feladat', title: 'Bizonyítás: mekkora lehet az összeg?', steps: [
      KARTYA('Az ötödik gyakorló feladat egy bizonyítás. Igazold, hogy ha alfa hegyesszög, akkor a szinuszának és a koszinuszának összege nagyobb, mint 1, de legfeljebb gyök 2! Mikor lesz pontosan gyök 2?',
        5, 3, GY, null, 'Igazold, hogy ha α hegyesszög, akkor   1 &lt; sin α + cos α ≤ √2 !\nMelyik α esetén áll fenn az egyenlőség?'),
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: egy háromszögből mindkettő', steps: [
      { say: 'Vegyél fel egy derékszögű háromszöget alfa szöggel! Az összeg a per c plusz b per c, vagyis a plusz b per c.', show: [AB('b', FABC, 'derékszögű háromszög a, b befogóval és c átfogóval', 560), sor('blue', '1', `sin α + cos α = ${tort('a + b', 'c')}`)] },
      { say: 'A háromszög-egyenlőtlenség szerint a plusz b nagyobb, mint c. Tehát a hányados nagyobb 1-nél. Az első fele kész!', show: sor('purple', '2', `a + b &gt; c   ⟶   ${tort('a + b', 'c')} &gt; 1  ✓`) },
      { say: 'A második feléhez emeld négyzetre az összeget! A négyzetek összege 1, marad a kétszeres szorzat.', show: sor('green', '3', '(sin α + cos α)<sup>2</sup> = 1 + 2 sin α cos α') },
      { say: 'A kétszeres szorzat legfeljebb 1, mert a szinusz mínusz koszinusz négyzete nem negatív.', show: telj(sor('green', '4', '0 ≤ (sin α − cos α)<sup>2</sup> = 1 − 2 sin α cos α   ⟶   2 sin α cos α ≤ 1')) },
      { say: 'Így az összeg négyzete legfeljebb 2, és mivel az összeg pozitív, maga legfeljebb gyök 2. Egyenlőség akkor van, ha a szinusz és a koszinusz egyenlő: 45 foknál.',
        show: telj(eredmeny('1 &lt; sin α + cos α ≤ √2,   egyenlőség: α = 45°')) },
      { say: 'A gyökvonásnál írd le, hogy az összeg pozitív! Néhány konkrét szög kipróbálása pedig nem bizonyítás.', show: telj(jegyzet('Próbálkozás ≠ bizonyítás; a gyökvonásnál kell: az összeg &gt; 0')) },
    ] },
    // 14
    { kicker: '6. feladat', title: 'A szíjhajtás', steps: [
      KARTYA('A hatodik is gyakorló feladat. Két kerék sugara 8 és 3 centi, a középpontjaik távolsága 13 centi. A kerekeket egy feszes szíj öleli körül, amely nem keresztezi önmagát. Milyen hosszú a szíj?',
        6, 3, GY, null, 'Két kerék sugara 8 cm és 3 cm, a középpontjaik távolsága 13 cm. A két kereket kívülről egy feszes szíj öleli körül.\nMilyen hosszú a szíj?'),
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: az egyenes szakaszok', steps: [
      { say: 'Az ábra: a szíj két egyenes szakaszból és két körívből áll. Az egyenes részek közös érintők, tehát merőlegesek a sugarakra.', show: [AB('s', D.szij(), 'két kerék, sugaruk 8 és 3, a szíj egyenes szakaszaival', 720), cs('s', { mutat: ['tav'] }), sor('blue', '1', 'szíj = 2 szakasz + 2 körív')] },
      { say: 'A kis kerék középpontjából húzz párhuzamost az érintővel! A sárga háromszög befogója 8 mínusz 3, vagyis 5, az átfogója 13.', show: [cs('s', { mutat: ['har'] }), sor('purple', '2', 'befogó: 8 − 3 = 5,   átfogó: 13')] },
      { say: 'A másik befogó 12, ez éppen az egyenes szakasz hossza.', show: sor('purple', '3', `EG = √(${N(13)} − ${N(5)}) = 12 cm`) },
      { say: 'A fí szög szinusza 5 per 13, a szög 22,62 fok.', show: sor('green', '4', `sin φ = ${tort(5, 13)}   ⟶   φ ≈ 22,62°`) },
      { say: 'Ez a fí kell az ívekhez, mert megmondja, mennyivel fordul el az érintési sugár.', show: telj(jegyzet('φ-t ne kerekítsd: az íveknél még kell!')) },
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: a két ív', steps: [
      { say: 'Ha a két kerék egyforma lenne, mindkettőn félkörív lenne. Így a nagy keréken a félkörnél kétszer fí-vel több, a kicsin ugyanennyivel kevesebb szíj fekszik fel.', show: [AB('s', D.szij(), 'a szíj a két körívvel', 720), cs('s', { mutat: ['tav', 'har', 'ivek'] }), sor('blue', '1', 'nagy: 180° + 2φ ≈ 225,24°'), sor('blue', '2', 'kicsi: 180° − 2φ ≈ 134,76°')] },
      { say: 'A nagy ív: a 16 pi centis kerület 225,24 háromszázhatvanad része, 31,45 centi.', show: sor('purple', '3', `${tort('225,24', 360)} · 16π ≈ 31,45 cm`) },
      { say: 'A kis ív a 6 pi centis kerületből 7,06 centi.', show: sor('purple', '4', `${tort('134,76', 360)} · 6π ≈ 7,06 cm`) },
      { say: 'Összesen: kétszer 12, plusz 31,45, plusz 7,06, az 62,5 centi.', show: valasz('L ≈ 24 + 31,45 + 7,06 ≈ <b>62,5 cm</b>') },
      { say: 'Ellenőrzés: a két ív középponti szöge együtt pontosan 360 fok. A hiba, amit sokan elkövetnek: két félkörrel számolnak.', show: telj(jegyzet('225,24° + 134,76° = 360° ✓   Két félkörrel 58,6 cm jönne ki: az rossz!')) },
    ] },
    // 17
    { kicker: '7. feladat', title: 'Torony két irányból', steps: [
      KARTYA('A hetedik, a legnehezebb gyakorló feladat. Egy torony vízszintes terepen áll. A tőle pontosan délre lévő A pontból 45 fokos, a pontosan keletre lévő B pontból 30 fokos emelkedési szögben látszik a csúcsa. Az A és a B távolsága 100 méter. Milyen magas a torony?',
        7, 3, GY, null, 'Egy torony vízszintes terepen áll. A toronytól pontosan délre lévő A pontból 45°-os, a pontosan keletre lévő B pontból 30°-os emelkedési szögben látszik a csúcsa. Az A és B pont távolsága 100 m.\nMilyen magas a torony?'),
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: három derékszögű háromszög', steps: [
      { say: 'Az ábra térbeli: a T talppontnál a déli és a keleti irány merőleges, a zöld háromszög a földön fekszik.', show: [AB('t', D.terbeli(), 'torony a térben, A délre, B keletre, AB = 100 m', 660), sor('green', '1', 'ATB∢ = 90° (dél ⊥ kelet)')] },
      { say: 'Az A felőli függőleges háromszögben 45 fok van, tehát AT egyenlő h.', show: [cs('t', { mutat: ['ah'] }), sor('amber', '2', 'tg 45° = 1   ⟶   AT = h')] },
      { say: 'A B felőliben 30 fok: BT egyenlő h-szor gyök 3.', show: [cs('t', { mutat: ['bh'] }), sor('blue', '3', `BT = ${tort('h', 'tg 30°')} = h√3`)] },
      { say: 'A földön fekvő háromszögre Pitagorasz: h négyzet plusz 3h négyzet egyenlő 10 000.', show: sor('purple', '4', `${N('h')} + 3${N('h')} = ${N(100)}   ⟶   ${N('h')} = 2500`) },
      { say: 'A magasság pontosan 50 méter.', show: valasz('a torony <b>50 m</b> magas') },
      { say: 'A két távolságot itt se kivonni, se összeadni nem szabad: A, T és B nem egy egyenesen van!', show: telj(jegyzet('A, T, B nincs egy egyenesen ⟶ Pitagorasz, nem kivonás!')) },
    ] },
    // 19
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Mindig indokold a derékszöget: magasság, érintési sugár, vagy két merőleges irány.', show: sor('blue', '1', 'derékszög: <b>indoklással</b> (magasság, érintési sugár, szimmetria)') },
      { say: 'Ha egy távolság ismeretlen, írj fel két tangenst a közös magassággal.', show: sor('purple', '2', 'ismeretlen távolság ⟶ két tangens, közös magasság') },
      { say: 'Nézd meg, hogy a pontok egy egyenesen vannak-e! Ettől függ, hogy kivonsz, összeadsz, vagy Pitagorasz jön.', show: sor('green', '3', 'egy egyenes: kivonás / összeadás      merőleges irányok: Pitagorasz') },
      { say: 'Pontosan annyi tizedesjegyre kerekíts, amennyit kérnek, és csak a végén!', show: sor('amber', '4', 'kerekítés: a kért pontosságra, a <b>végén</b> (60,010°)') },
      { say: 'A háztető térfogata, a sátortető cserepei és a kilátó gerendái a térgeometriához tartoznak, azokkal a 14. témakörben találkozol.', show: jegyzet('Tetők, gúlák, kúpok szögei: folytatás a 14. témakörben!') },
    ] },
    // 20
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: két hivatalos és öt gyakorló feladat! Jöjjön a házi kihívás: egy 24 méter széles utca két oldalán egy-egy ház áll. Az alacsonyabb tetejéről a szemközti ház tetejét 35 fokos emelkedési, az alját 40 fokos lejtési szögben látod. Milyen magas a két ház?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Egy 24 m széles utca két oldalán egy-egy ház áll. Az alacsonyabb ház tetejéről a szemközti ház tetejét 35°-os emelkedési, az alját 40°-os lejtési szögben látjuk.\nMilyen magas a két ház?' } },
      { say: 'Segítség: húzz egy vízszintest az alacsonyabb ház tetejéről! Két derékszögű háromszöget kapsz, közös 24 méteres befogóval.', show: jegyzet('Tipp: a vízszintes két derékszögű háromszögre bont, a közös befogó 24 m!') },
      { say: 'A következő videóban az egységkör és az ívmérték jön. Ügyes voltál, szia!', show: eredmeny('Megvan az emelt szintű derékszögű háromszög! 💪') },
    ] },
  ],
};
